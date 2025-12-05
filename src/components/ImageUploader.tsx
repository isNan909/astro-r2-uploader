import React, { useCallback, useState } from 'react';
import { formatFileSize } from '@/utils';
import { useImageUpload } from '@/hooks/useImageUpload';
import type { UploadedImage } from '@/types';

export const ImageUploader: React.FC = () => {
    const [images, setImages] = useState<UploadedImage[]>([]);
    const [dragActive, setDragActive] = useState(false);
    const { uploadImage, isLoading, error } = useImageUpload();

    const handleFileChange = useCallback(async (files: FileList) => {
        for (let i = 0; i < files.length; i++) {
            const file = files[i];

            if (!file.type.startsWith("image/")) {
                setImages((prev) => [
                    ...prev,
                    {
                        fileName: file.name,
                        url: "",
                        size: 0,
                        uploadedAt: new Date().toISOString(),
                    },
                ]);
                continue;
            }

            const uploadedImage = await uploadImage(file);
            if (uploadedImage) {
                setImages((prev) => [...prev, uploadedImage]);
            }
        }
    }, [uploadImage]);

    const handleDrag = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(e.type === "dragenter" || e.type === "dragover");
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
            setDragActive(false);

            if (e.dataTransfer.files?.length) {
                handleFileChange(e.dataTransfer.files);
            }
        },
        [handleFileChange]
    );

    const removeImage = useCallback((fileName: string) => {
        setImages((prev) => prev.filter((img) => img.fileName !== fileName));
    }, []);

    return (
        <div className="w-full max-w-4xl mx-auto p-6">
            <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors 
            ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50 hover:border-gray-400"}
          `}
            >
                <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => e.target.files && handleFileChange(e.target.files)}
                    className="hidden"
                    id="file-input"
                    disabled={isLoading}
                />

                <label htmlFor="file-input" className="cursor-pointer">
                    <p className="text-lg font-semibold text-gray-700 mb-1">
                        Drop images here or click to upload
                    </p>
                    <p className="text-sm text-gray-500">
                        Supported: PNG, JPG, GIF, WebP
                    </p>
                </label>
            </div>

            {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                </div>
            )}

            {isLoading && (
                <div className="mt-4 flex items-center justify-center text-gray-600">
                    <div className="h-8 w-8 border-4 border-blue-500 border-t-transparent animate-spin rounded-full"></div>
                    <span className="ml-3">Uploading...</span>
                </div>
            )}

            {/* Images after upload */}
            {images.length > 0 && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">
                        Uploaded Images ({images.length})
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {images.map((image) => (
                            <div
                                key={image.fileName}
                                className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow"
                            >
                                {image.url ? (
                                    <img
                                        src={image.url}
                                        alt={image.fileName}
                                        className="w-full h-48 object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-500">
                                        Invalid image
                                    </div>
                                )}

                                <div className="p-4">
                                    <p className="font-mono text-sm text-gray-800 truncate mb-2">{image.fileName}</p>

                                    <p className="text-xs text-gray-500 mb-3">
                                        {formatFileSize(image.size)} •{" "}
                                        {new Date(image.uploadedAt).toLocaleString()}
                                    </p>

                                    {image.url && (
                                        <a
                                            href={image.url}
                                            target="_blank"
                                            className="text-blue-600 hover:text-blue-800 text-sm mb-2 block"
                                        >
                                            View →
                                        </a>
                                    )}

                                    <button
                                        onClick={() => removeImage(image.fileName)}
                                        className="w-full px-3 py-2 bg-red-50 text-red-600 text-sm rounded hover:bg-red-100 transition"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
