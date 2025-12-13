import React, { useEffect, useRef } from 'react';
import { SlideData, SlideStatus } from '../types';
import SlideRow from './SlideRow';
import { processSlideImage } from '../services/geminiService';
import { exportToPPT } from '../services/pptService';
import { useApp } from '../contexts/AppContext';

interface ProcessorProps {
  slides: SlideData[];
  setSlides: React.Dispatch<React.SetStateAction<SlideData[]>>;
}

const Processor: React.FC<ProcessorProps> = ({ slides, setSlides }) => {
  const isMounted = useRef(true);
  const { t } = useApp();

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Logic to process a single slide
  // Now accepts specific imageBase64Source to support redrawing from either Original or Processed
  const runSlideProcessing = async (slideId: string, imageBase64Source: string, prompt: string) => {
    // Update status to processing. Note: We do NOT clear processedImageBase64 here immediately 
    // if we want to keep the old one visible until done, but the UI requirements usually imply 
    // showing a loading state. The calling function (useEffect) handles the trigger.
    
    // We double check here to ensure we mark it as PROCESSING if not already (though the queue usually handles it)
    setSlides(prev => prev.map(s => 
      s.id === slideId ? { 
        ...s, 
        status: SlideStatus.PROCESSING, 
      } : s
    ));

    try {
      // Add a small delay to be safe with rate limits (increased to 2000ms to avoid 429)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const processedImage = await processSlideImage(imageBase64Source, prompt);
      
      if (isMounted.current) {
        setSlides(prev => prev.map(s => 
          s.id === slideId 
            ? { 
                ...s, 
                status: SlideStatus.COMPLETED, 
                processedImageBase64: processedImage,
                customSourceImage: undefined // Clear the custom source after use
              } 
            : s
        ));
      }
    } catch (error) {
      console.error(error);
      if (isMounted.current) {
        setSlides(prev => prev.map(s => 
          s.id === slideId ? { ...s, status: SlideStatus.ERROR } : s
        ));
      }
    }
  };

  // Queue Manager: Process slides sequentially to avoid 429 Resource Exhausted
  useEffect(() => {
    const processingSlide = slides.find(s => s.status === SlideStatus.PROCESSING);
    
    // Only start a new one if nothing is currently processing
    if (!processingSlide) {
      // Find the next PENDING slide
      const nextPending = slides.find(s => s.status === SlideStatus.PENDING);
      if (nextPending) {
        // Use customSourceImage if it exists (for redraws), otherwise original
        const sourceImage = nextPending.customSourceImage || nextPending.originalImageBase64;
        runSlideProcessing(nextPending.id, sourceImage, nextPending.prompt);
      }
    }
  }, [slides]);

  // Handle Redraw: Instead of running immediately, queue it as PENDING
  const handleRedraw = (id: string, newPrompt: string, selectedImageBase64: string) => {
     setSlides(prev => prev.map(s => 
       s.id === id ? {
         ...s,
         status: SlideStatus.PENDING, // Put back in queue
         prompt: newPrompt,
         processedImageBase64: null, // Clear current result to show loading state
         customSourceImage: selectedImageBase64 // Store the selected source for the queue to pick up
       } : s
     ));
  };

  const completedCount = slides.filter(s => s.status === SlideStatus.COMPLETED).length;
  const isAllDone = completedCount === slides.length && slides.length > 0;

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-6">
        <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('slidePreview')}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t('queueMessage')}
            </p>
        </div>
        <div className="text-right">
            <span className="text-sm font-mono text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-400/10 px-3 py-1 rounded-full border border-purple-200 dark:border-transparent">
                {completedCount} / {slides.length} {t('ready')}
            </span>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto pr-2 pb-24">
        {slides.map(slide => (
            <SlideRow 
                key={slide.id} 
                slide={slide} 
                onRedraw={handleRedraw} 
            />
        ))}
      </div>

      {/* Floating Bottom Bar for Export */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-white via-white dark:from-slate-900 dark:via-slate-900 to-transparent z-40 pointer-events-none transition-colors duration-300">
        <div className="max-w-4xl mx-auto pointer-events-auto flex justify-center">
            <button
                onClick={() => exportToPPT(slides)}
                disabled={!isAllDone}
                className={`
                    group relative px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl flex items-center gap-3 transition-all transform
                    ${isAllDone 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 hover:shadow-purple-500/50 text-white cursor-pointer' 
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-300 dark:border-slate-700'}
                `}
            >
                {isAllDone ? (
                    <>
                        <span>{t('download')}</span>
                        <i className="fa-solid fa-download animate-bounce"></i>
                    </>
                ) : (
                    <>
                        <i className="fa-solid fa-spinner animate-spin"></i>
                        <span>{t('processing')}</span>
                    </>
                )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default Processor;