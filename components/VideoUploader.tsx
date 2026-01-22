
import React, { useState, useRef } from 'react';

interface VideoUploaderProps {
  onVideoSelected: (base64: string, mimeType: string, file: File) => void;
  isLoading: boolean;
}

const VideoUploader: React.FC<VideoUploaderProps> = ({ onVideoSelected, isLoading }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    // Convert to Base64
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      onVideoSelected(base64String, file.type, file);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div 
        onClick={() => !isLoading && fileInputRef.current?.click()}
        className={`w-full max-w-2xl h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${
          isLoading ? 'opacity-50 cursor-not-allowed border-gray-600' : 'border-blue-500/50 hover:border-blue-400 hover:bg-blue-500/5'
        }`}
      >
        {previewUrl ? (
          <video 
            src={previewUrl} 
            className="w-full h-full object-contain rounded-xl"
            controls
          />
        ) : (
          <div className="flex flex-col items-center text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-lg font-medium">Upload Video to Analyze</p>
            <p className="text-sm">MP4, WebM or MOV up to 50MB</p>
          </div>
        )}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="video/*" 
          className="hidden" 
        />
      </div>
      
      {previewUrl && !isLoading && (
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="text-sm text-blue-400 hover:text-blue-300 font-medium underline"
        >
          Select a different video
        </button>
      )}
    </div>
  );
};

export default VideoUploader;
