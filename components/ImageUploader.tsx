
import React, { useRef, useCallback } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  id: string;
  label: string;
  imagePreviewUrl: string | null;
  onImageChange: (file: File) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ id, label, imagePreviewUrl, onImageChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageChange(event.target.files[0]);
    }
  };

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  return (
    <div className="w-full">
      <h2 className="text-center text-xl font-semibold text-slate-300 mb-3">{label}</h2>
      <label
        htmlFor={id}
        onClick={handleClick}
        className="cursor-pointer w-full aspect-square bg-slate-800/50 border-2 border-dashed border-slate-600 rounded-xl flex justify-center items-center transition-all duration-300 hover:border-indigo-500 hover:bg-slate-800 relative overflow-hidden group"
      >
        <input
          type="file"
          id={id}
          ref={inputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
        />
        {imagePreviewUrl ? (
          <>
            <img src={imagePreviewUrl} alt={`${label} preview`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-lg font-bold">Change Image</span>
            </div>
          </>
        ) : (
          <div className="text-center text-slate-500">
            <UploadIcon className="mx-auto h-12 w-12 text-slate-500 group-hover:text-indigo-500 transition-colors" />
            <p className="mt-2 font-semibold">Click to upload</p>
            <p className="text-sm">PNG, JPG, or WEBP</p>
          </div>
        )}
      </label>
    </div>
  );
};

export default ImageUploader;
