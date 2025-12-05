export interface SignedUrlResponse {
  uploadUrl: string;
  fileUrl: string; 
  key: string;     
}


export interface FileUpload {
  file: File;
  preview: string;
  uploadProgress: number; // 0 to 100
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
  url?: string;
}


export interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicUrl: string; // Base URL for public access
}


export interface UploadedImage {
  fileName: string;
  url: string;
  size: number;
  uploadedAt: string;
}


export interface UploadResponse {
  success: boolean;
  fileName: string;
  url: string;
  size: number;
}