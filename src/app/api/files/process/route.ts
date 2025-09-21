import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-config';
import { userUploadedFiles, uuProfileDataTable } from '../../../../../drizzle/schema';
import { db } from '@/lib/db';
import { eq, inArray } from 'drizzle-orm';
import { extractDataFromFile } from '@/lib/fileExtractors';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { fileIds } = await request.json();

    if (!fileIds || !Array.isArray(fileIds) || fileIds.length === 0) {
      return NextResponse.json({ error: 'No file IDs provided' }, { status: 400 });
    }

    // Get uploaded files for this user
    const files = await db
      .select()
      .from(userUploadedFiles)
      .where(
        eq(userUploadedFiles.userId, session.user.id) &&
        inArray(userUploadedFiles.id, fileIds)
      );

    if (files.length === 0) {
      return NextResponse.json({ error: 'No files found' }, { status: 404 });
    }

    console.log('Found files from database:', JSON.stringify(files, null, 2));

    let consolidatedData = {
      personal: {
        name: '',
        title: '',
        summary: '',
        email: '',
        phone: '',
        location: '',
        photo: '',
        initials: '',
        tagline: ''
      },
      experience: [] as Array<{
        company: string;
        position: string;
        duration: string;
        description: string;
        location?: string;
      }>,
      education: [] as Array<{
        institution: string;
        degree: string;
        year: string;
        location?: string;
      }>,
      skills: [] as string[],
      projects: [] as Array<{
        title: string;
        description: string;
        technologies?: string[];
        url?: string;
      }>,
      contact: {
        email: '',
        phone: '',
        linkedin: '',
        github: '',
        website: ''
      }
    };

    // Process each file
    for (const file of files) {
      try {
        console.log('Processing file:', JSON.stringify(file, null, 2));
        const extractedData = await extractDataFromFile(file);
        consolidatedData = mergeProfileData(consolidatedData, extractedData);

        // Mark file as processed
        await db
          .update(userUploadedFiles)
          .set({ processed: 'true' })
          .where(eq(userUploadedFiles.id, file.id));

      } catch (error) {
        console.error(`Error processing file ${file.fileName}:`, error);
        // Continue with other files
      }
    }

    // Generate initials from name
    if (consolidatedData.personal.name) {
      const nameParts = consolidatedData.personal.name.split(' ');
      consolidatedData.personal.initials = nameParts
        .map(part => part.charAt(0).toUpperCase())
        .join('')
        .substring(0, 2);
    }

    // Save consolidated data
    const [profileRecord] = await db.insert(uuProfileDataTable).values({
      userId: session.user.id,
      sourceFiles: JSON.stringify(fileIds),
      extractedData: JSON.stringify(consolidatedData)
    }).returning();

    if (!profileRecord) {
      return NextResponse.json({ error: 'Failed to create profile record' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      uuProfileId: profileRecord.id,
      extractedData: consolidatedData,
      processedFiles: files.length
    });

  } catch (error) {
    console.error('File processing error:', error);
    return NextResponse.json({ 
      error: 'Failed to process files' 
    }, { status: 500 });
  }
}

function mergeProfileData(existing: any, newData: any) {
  return {
    personal: { 
      ...existing.personal, 
      ...newData.personal,
      // Keep existing values if new ones are empty
      name: newData.personal?.name || existing.personal.name,
      email: newData.personal?.email || existing.personal.email,
      phone: newData.personal?.phone || existing.personal.phone
    },
    experience: [...existing.experience, ...newData.experience || []],
    education: [...existing.education, ...newData.education || []],
    skills: [...new Set([...existing.skills, ...newData.skills || []])], // Remove duplicates
    projects: [...existing.projects, ...newData.projects || []],
    contact: { 
      ...existing.contact, 
      ...newData.contact,
      // Merge contact info, keeping non-empty values
      email: newData.contact?.email || existing.contact.email,
      phone: newData.contact?.phone || existing.contact.phone
    }
  };
}