import { useCallback, useState } from "react";
import type { UploadedImage, UploadResponse } from "@/types/index";

export const useImageUpload = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
  
    const uploadImage = useCallback(
      async (file: File): Promise<UploadedImage | null> => { 
        setIsLoading(true);
        setError(null);
  
        try {
          const formData = new FormData();
          formData.append('file', file);
  
          const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
          });
  
          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Upload failed');
          }
  
          // ✨ Type assertion added for response data
          const data: UploadResponse = await response.json(); 
  
          return {
            fileName: data.fileName,
            url: data.url,
            size: data.size,
            uploadedAt: new Date().toISOString(),
          };
        } catch (err) {
          const errorMsg = err instanceof Error ? err.message : 'Unknown error';
          setError(errorMsg);
          return null;
        } finally {
          setIsLoading(false);
        }
      },
      []
    );
  
    return { uploadImage, isLoading, error };
  };
  