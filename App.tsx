
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import { reunifyImages } from './services/geminiService';
import { fileToGenerativePart } from './utils/fileUtils';
import type { UploadedImage } from './types';

const App: React.FC = () => {
  const [image1, setImage1] = useState<UploadedImage | null>(null);
  const [image2, setImage2] = useState<UploadedImage | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = useCallback(async (
    file: File, 
    setter: React.Dispatch<React.SetStateAction<UploadedImage | null>>
  ) => {
    setError(null);
    setResultImage(null);
    try {
      const generativePart = await fileToGenerativePart(file);
      const preview = URL.createObjectURL(file);
      setter({ generativePart, preview });
    } catch (err) {
      setError('Failed to process image. Please try another one.');
      console.error(err);
    }
  }, []);

  const handleReunify = useCallback(async () => {
    if (!image1 || !image2) {
      setError('Please upload two images to reunify.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const generatedImage = await reunifyImages(image1.generativePart, image2.generativePart);
      setResultImage(generatedImage);
    } catch (err) {
      console.error(err);
      setError('Failed to generate image. The model might be unable to process the request. Please try again with different images.');
    } finally {
      setIsLoading(false);
    }
  }, [image1, image2]);

  const handleReset = useCallback(() => {
    setImage1(null);
    setImage2(null);
    setResultImage(null);
    setError(null);
    setIsLoading(false);
    // Revoke object URLs to prevent memory leaks
    if (image1?.preview) URL.revokeObjectURL(image1.preview);
    if (image2?.preview) URL.revokeObjectURL(image2.preview);
  }, [image1, image2]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <Header />
        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <ImageUploader
              id="person1"
              label="Person 1"
              onImageChange={(file) => handleImageChange(file, setImage1)}
              imagePreviewUrl={image1?.preview || null}
            />
            <ImageUploader
              id="person2"
              label="Person 2"
              onImageChange={(file) => handleImageChange(file, setImage2)}
              imagePreviewUrl={image2?.preview || null}
            />
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={handleReunify}
              disabled={!image1 || !image2 || isLoading}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold py-3 px-10 rounded-full text-lg transition-all duration-300 ease-in-out shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
            >
              {isLoading ? 'Reunifying...' : 'Reunify'}
            </button>
          </div>
          
          <ResultDisplay
            isLoading={isLoading}
            imageUrl={resultImage}
            error={error}
            onReset={handleReset}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
