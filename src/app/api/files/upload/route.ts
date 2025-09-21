import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-config';
import { userUploadedFiles, uuProfileDataTable } from '../../../../../drizzle/schema';
import { db } from '@/lib/db';
import { eq } from 'drizzle-orm';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const UPLOAD_DIR = path.join(process.cwd(), 'uploads');
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB
const ALLOWED_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

export async function POST(request: NextRequest) {
  try {
    console.log('Upload API called');
    
    // Check authentication
    const session = await getServerSession(authOptions);
    console.log('Session:', session ? 'authenticated' : 'not authenticated');
    
    if (!session?.user?.id) {
      console.log('Authentication failed - no session or user ID');
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    console.log('User ID:', session.user.id);

    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    console.log('Files received:', files.length);

    if (!files || files.length === 0) {
      console.log('No files provided in request');
      return NextResponse.json({ error: 'No files provided' }, { status: 400 });
    }

    // Ensure upload directory exists
    console.log('Creating upload directory:', UPLOAD_DIR);
    await mkdir(UPLOAD_DIR, { recursive: true });

    const uploadedFiles = [];

    for (const file of files) {
      console.log(`Processing file: ${file.name}, size: ${file.size}, type: ${file.type}`);
      
      // Validate file
      if (file.size > MAX_FILE_SIZE) {
        console.log(`File ${file.name} too large: ${file.size} bytes`);
        return NextResponse.json({ 
          error: `File ${file.name} exceeds maximum size of 25MB` 
        }, { status: 400 });
      }

      if (!ALLOWED_TYPES.includes(file.type)) {
        console.log(`File type not supported: ${file.type}`);
        return NextResponse.json({ 
          error: `File type ${file.type} not supported` 
        }, { status: 400 });
      }

      // Generate unique filename
      const fileExtension = path.extname(file.name);
      const fileName = `${uuidv4()}${fileExtension}`;
      const filePath = path.join(UPLOAD_DIR, fileName);

      // Save file
      console.log('Saving file to:', filePath);
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);
      console.log('File saved successfully');

      // Get file type from MIME type
      const fileTypeMap: Record<string, string> = {
        'application/pdf': 'pdf',
        'application/msword': 'doc',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
        'application/vnd.ms-excel': 'xls',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx'
      };

      // Save to database
      console.log('Saving to database...');
      const [uploadRecord] = await db.insert(userUploadedFiles).values({
        userId: session.user.id,
        fileName: file.name,
        fileType: fileTypeMap[file.type] || 'unknown',
        fileSize: file.size,
        filePath: fileName, // Store relative path
        processed: 'false'
      }).returning();
      
      console.log('Database record created:', uploadRecord?.id);

      if (uploadRecord) {
        uploadedFiles.push({
          id: uploadRecord.id,
          fileName: file.name,
          fileType: uploadRecord.fileType,
          fileSize: file.size
        });
      }
    }

    console.log('Upload completed successfully:', uploadedFiles.length, 'files');
    return NextResponse.json({
      success: true,
      files: uploadedFiles,
      message: `${uploadedFiles.length} files uploaded successfully`
    });

  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json({ 
      error: `Failed to upload files: ${error instanceof Error ? error.message : 'Unknown error'}` 
    }, { status: 500 });
  }
}