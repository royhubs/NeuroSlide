import React, { useRef, useState } from 'react';
import { convertPdfToImages } from '../services/pdfService';

interface HomeProps {
  onFilesProcessed: (images: string[]) => void;
}

const Home: React.FC<HomeProps> = ({ onFilesProcessed }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = async (file: File) => {
    if (file && file.type === 'application/pdf') {
      setIsProcessing(true);
      try {
        const images = await convertPdfToImages(file);
        onFilesProcessed(images);
      } catch (error) {
        console.error("Error processing PDF:", error);
        alert("Failed to process PDF. Please try again.");
      } finally {
        setIsProcessing(false);
      }
    } else {
      alert("Please upload a valid PDF file.");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="h-full flex flex-col justify-center items-center">
      <div className="text-center mb-12 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Transform PDF to
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mt-2">
            Clean PPT Slides
          </span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Upload your PDF. Our AI removes text and reconstructs the background, 
          giving you a pristine canvas for your next presentation.
        </p>
      </div>

      <div 
        className={`
          w-full max-w-xl p-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
          transition-transform duration-300 ${isDragging ? 'scale-[1.02]' : 'hover:scale-[1.01]'}
        `}
      >
        <div
          className={`
            relative flex flex-col items-center justify-center w-full h-80 rounded-[22px] 
            bg-slate-900 border-4 border-transparent
            ${isDragging ? 'bg-slate-800' : ''} transition-colors
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isProcessing ? (
             <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-purple-300 font-medium">Extracting slides...</p>
             </div>
          ) : (
            <>
              <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20">
                <i className="fa-solid fa-cloud-arrow-up text-3xl text-purple-400"></i>
              </div>
              <p className="text-xl font-semibold mb-2">Drop your PDF here</p>
              <p className="text-slate-500 text-sm mb-6">or click to browse</p>
              
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-8 py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-purple-50 transition-colors shadow-lg shadow-white/10"
              >
                Choose File
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileSelect} 
                accept=".pdf" 
                className="hidden" 
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
