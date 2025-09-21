'use client';

import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FileText, Upload, CheckCircle, AlertCircle } from 'lucide-react';

// Temporary Alert components until module resolution is fixed
const Alert = ({ children, variant, className = "" }: { children: React.ReactNode; variant?: string; className?: string }) => (
  <div className={`relative w-full rounded-lg border p-4 ${variant === 'destructive' ? 'border-red-500/50 text-red-400 bg-red-950/20' : 'border-white/20 text-white bg-white/5'} ${className}`}>
    {children}
  </div>
);

const AlertDescription = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`text-sm [&_p]:leading-relaxed ${className}`}>
    {children}
  </div>
);

interface UploadedFile {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
}

interface CVUploaderProps {
  onDataExtracted: (data: {
    uuProfileId: string;
    extractedData: any;
    processedFiles: number;
  }) => void;
}

export function CVUploader({ onDataExtracted }: CVUploaderProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    maxSize: 25 * 1024 * 1024, // 25MB
    onDrop: (acceptedFiles) => {
      setFiles(prev => [...prev, ...acceptedFiles]);
      setError(null);
    },
    onDropRejected: (rejectedFiles) => {
      const errors = rejectedFiles.map(file => 
        file.errors.map(error => error.message).join(', ')
      );
      setError(`File rejected: ${errors.join(', ')}`);
    }
  });

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setUploading(true);
    setError(null);
    setProgress(10);

    try {
      // Upload files
      const formData = new FormData();
      files.forEach(file => {
        formData.append('files', file);
      });

      const uploadResponse = await fetch('/api/files/upload', {
        method: 'POST',
        body: formData
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const uploadResult = await uploadResponse.json();
      setUploadedFiles(uploadResult.files);
      setProgress(50);

      // Process files
      setProcessing(true);
      const processResponse = await fetch('/api/files/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fileIds: uploadResult.files.map((f: UploadedFile) => f.id)
        })
      });

      if (!processResponse.ok) {
        const errorData = await processResponse.json();
        throw new Error(errorData.error || 'Processing failed');
      }

      const processResult = await processResponse.json();
      setProgress(100);

      // Call callback with extracted data
      onDataExtracted({
        uuProfileId: processResult.uuProfileId,
        extractedData: processResult.extractedData,
        processedFiles: processResult.processedFiles
      });

      // Reset form
      setFiles([]);
      setUploadedFiles([]);

    } catch (error) {
      console.error('Upload/processing error:', error);
      setError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setUploading(false);
      setProcessing(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Upload Your CV/Resume</h3>
        <p className="text-gray-600">
          Upload PDF, DOC, DOCX, XLS, or XLSX files to automatically extract your profile information
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Upload Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
          ${isDragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
          }
          ${(uploading || processing) ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        {isDragActive ? (
          <p className="text-blue-600">Drop the files here...</p>
        ) : (
          <div>
            <p className="text-gray-600 mb-2">
              Drag and drop your files here, or click to select
            </p>
            <p className="text-sm text-gray-500">
              Supports PDF, DOC, DOCX, XLS, XLSX (max 25MB each)
            </p>
          </div>
        )}
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium">Selected Files:</h4>
          {files.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeFile(index)}
                disabled={uploading || processing}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Progress */}
      {(uploading || processing) && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              {uploading ? 'Uploading files...' : 'Processing and extracting data...'}
            </span>
            <span className="text-sm text-gray-500">{progress}%</span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>
      )}

      {/* Uploaded Files Success */}
      {uploadedFiles.length > 0 && !processing && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            Successfully uploaded {uploadedFiles.length} file(s) and extracted profile data!
          </AlertDescription>
        </Alert>
      )}

      {/* Upload Button */}
      <Button 
        onClick={handleUpload}
        disabled={files.length === 0 || uploading || processing}
        className="w-full"
        size="lg"
      >
        {uploading 
          ? 'Uploading...' 
          : processing 
          ? 'Processing...' 
          : `Process ${files.length} File${files.length !== 1 ? 's' : ''}`
        }
      </Button>
    </div>
  );
}