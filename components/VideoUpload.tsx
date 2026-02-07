
import React, { useCallback, useState } from 'react';
import { UploadIcon } from './icons';

interface VideoUploadProps {
  onVideoSelect: (file: File) => void;
  videoPreviewUrl: string | null;
}

const VideoUpload: React.FC<VideoUploadProps> = ({ onVideoSelect, videoPreviewUrl }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onVideoSelect(file);
    }
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('video/')) {
      onVideoSelect(file);
    }
  }, [onVideoSelect]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };


  return (
    <div className="space-y-4">
        {!videoPreviewUrl ? (
             <div
                onClick={handleClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                className={`flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
                    ${isDragging ? 'border-cyan-400 bg-slate-700/50' : 'border-slate-600 hover:border-cyan-500 hover:bg-slate-700/30'}`}
            >
                <UploadIcon className="h-12 w-12 text-slate-500 mb-4" />
                <p className="text-lg font-semibold text-slate-300">Drag & Drop your video here</p>
                <p className="text-slate-400">or click to browse</p>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="video/*"
                    className="hidden"
                />
            </div>
        ) : (
            <div className="w-full bg-black rounded-lg overflow-hidden shadow-lg border border-slate-700">
                <video
                    src={videoPreviewUrl}
                    controls
                    className="w-full h-auto max-h-[50vh]"
                >
                    Your browser does not support the video tag.
                </video>
                <div className="p-4 bg-slate-800 text-center">
                    <button onClick={handleClick} className="text-cyan-400 hover:text-cyan-300 font-semibold">
                        Choose a different video
                    </button>
                     <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="video/*"
                        className="hidden"
                    />
                </div>
            </div>
        )}
    </div>
  );
};

export default VideoUpload;
