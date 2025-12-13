import React, { useRef, useState } from 'react';
import { convertPdfToImages } from '../services/pdfService';
import { useApp } from '../contexts/AppContext';

interface HomeProps {
  onFilesProcessed: (images: string[], prompt: string) => void;
}

const Home: React.FC<HomeProps> = ({ onFilesProcessed }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState("Please help me erase all the text from this image.");
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useApp();

  const processFlow = async () => {
    if (!selectedFile) {
      // If no file selected, trigger file picker
      fileInputRef.current?.click();
      return;
    }

    if (selectedFile.type !== 'application/pdf') {
      alert(t('uploadInvalid'));
      return;
    }

    setIsProcessing(true);
    try {
      const images = await convertPdfToImages(selectedFile);
      onFilesProcessed(images, prompt);
    } catch (error) {
      console.error("Error processing PDF:", error);
      alert(t('errorProcess'));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'application/pdf') {
        setSelectedFile(file);
      } else {
        alert(t('uploadInvalid'));
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && selectedFile && !isProcessing) {
      processFlow();
    }
  };

  return (
    <div className="h-full flex flex-col justify-center items-center px-4">
      {/* Hero Section */}
      <div className="text-center mb-10 animate-fade-in-up w-full max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-slate-900 dark:text-white">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
             {t('appTitle')}
          </span>
          {t('uploadTitle').replace('NeuroSlide', '')}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {t('uploadDesc')}
        </p>
      </div>

      {/* Input Bar Container */}
      <div className="w-full max-w-2xl relative group animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-full p-2 shadow-2xl ring-1 ring-slate-900/5 dark:ring-white/10">
          
          {/* Left: Upload Button */}
          <button 
            onClick={() => fileInputRef.current?.click()}
            className={`
              flex-shrink-0 flex items-center justify-center transition-all duration-200
              ${selectedFile 
                ? 'px-4 py-3 gap-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' 
                : 'w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'}
            `}
            title={t('uploadTooltip')}
          >
            {selectedFile ? (
               <>
                 <i className="fa-solid fa-file-pdf text-lg"></i>
                 <span className="max-w-[100px] truncate text-sm font-medium hidden sm:inline-block">
                   {selectedFile.name}
                 </span>
               </>
            ) : (
               <i className="fa-solid fa-file-pdf text-xl"></i>
            )}
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept=".pdf" 
            className="hidden" 
          />

          {/* Center: Prompt Input */}
          <div className="flex-grow mx-2 relative">
             <input
               type="text"
               value={prompt}
               onChange={(e) => setPrompt(e.target.value)}
               onKeyDown={handleKeyDown}
               placeholder={t('inputPlaceholder')}
               className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder-slate-400 text-base sm:text-lg px-2"
               disabled={isProcessing}
             />
          </div>

          {/* Right: Action Button */}
          <button
            onClick={processFlow}
            disabled={isProcessing}
            className={`
              flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-200
              ${!selectedFile 
                ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 active:scale-95'}
            `}
            title={t('startTooltip')}
          >
            {isProcessing ? (
               <i className="fa-solid fa-circle-notch animate-spin"></i>
            ) : (
               <i className={`fa-solid ${selectedFile ? 'fa-wand-magic-sparkles' : 'fa-arrow-up'}`}></i>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;