
import React from 'react';
import { SpinnerIcon, DownloadIcon, ResetIcon, ErrorIcon } from './icons';

interface ResultDisplayProps {
  isLoading: boolean;
  imageUrl: string | null;
  error: string | null;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, imageUrl, error, onReset }) => {
  if (!isLoading && !imageUrl && !error) {
    return null; // Don't render anything initially
  }

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'reunify-result.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mt-10 w-full max-w-2xl mx-auto p-6 bg-slate-800/50 rounded-xl">
      {isLoading && (
        <div className="flex flex-col items-center justify-center text-center">
          <SpinnerIcon className="h-12 w-12 text-indigo-400" />
          <p className="mt-4 text-lg text-slate-300 font-medium">Creating your special moment...</p>
          <p className="text-sm text-slate-500">This can take a few moments.</p>
        </div>
      )}
      {error && !isLoading && (
        <div className="flex flex-col items-center justify-center text-center text-red-400">
            <ErrorIcon className="h-12 w-12"/>
            <p className="mt-4 text-lg font-semibold">An Error Occurred</p>
            <p className="mt-1 text-slate-400">{error}</p>
        </div>
      )}
      {imageUrl && !isLoading && (
        <div className="flex flex-col items-center">
          <h3 className="text-2xl font-bold text-center mb-4">Your Reunified Image</h3>
          <div className="w-full aspect-square rounded-lg overflow-hidden shadow-2xl shadow-black/50">
            <img src={imageUrl} alt="Generated image of two people hugging" className="w-full h-full object-contain" />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300"
            >
              <DownloadIcon className="h-5 w-5" />
              Download
            </button>
            <button
              onClick={onReset}
              className="flex items-center gap-2 bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300"
            >
              <ResetIcon className="h-5 w-5" />
              Start Over
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;
