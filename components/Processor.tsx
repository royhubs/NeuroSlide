import React, { useEffect, useRef } from 'react';
import { SlideData, SlideStatus } from '../types';
import SlideRow from './SlideRow';
import { processSlideImage } from '../services/geminiService';
import { exportToPPT } from '../services/pptService';

interface ProcessorProps {
  slides: SlideData[];
  setSlides: React.Dispatch<React.SetStateAction<SlideData[]>>;
}

const Processor: React.FC<ProcessorProps> = ({ slides, setSlides }) => {
  // Helper to check if we are unmounted to prevent state updates
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Logic to process a single slide
  const runSlideProcessing = async (slideId: string, imageBase64: string, prompt: string) => {
    // Update status to processing and CLEAR previous result to ensure no stale data
    setSlides(prev => prev.map(s => 
      s.id === slideId ? { 
        ...s, 
        status: SlideStatus.PROCESSING, 
        prompt,
        processedImageBase64: null // Important: clear old image so export doesn't pick it up by mistake
      } : s
    ));

    try {
      // Add a small delay to be safe with rate limits
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const processedImage = await processSlideImage(imageBase64, prompt);
      
      if (isMounted.current) {
        setSlides(prev => prev.map(s => 
          s.id === slideId 
            ? { ...s, status: SlideStatus.COMPLETED, processedImageBase64: processedImage } 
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
      const nextPending = slides.find(s => s.status === SlideStatus.PENDING);
      if (nextPending) {
        runSlideProcessing(nextPending.id, nextPending.originalImageBase64, nextPending.prompt);
      }
    }
  }, [slides]);

  const handleRedraw = (id: string, newPrompt: string) => {
     const slide = slides.find(s => s.id === id);
     if(slide) {
        // We force run this even if queue is busy.
        // Clearing the image in runSlideProcessing ensures we don't see old data.
        runSlideProcessing(id, slide.originalImageBase64, newPrompt);
     }
  };

  const completedCount = slides.filter(s => s.status === SlideStatus.COMPLETED).length;
  const isAllDone = completedCount === slides.length && slides.length > 0;

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-6">
        <div>
            <h2 className="text-2xl font-bold">Slide Preview</h2>
            <p className="text-sm text-slate-400 mt-1">
                AI is processing your slides sequentially to ensure quality.
            </p>
        </div>
        <div className="text-right">
            <span className="text-sm font-mono text-purple-400 bg-purple-400/10 px-3 py-1 rounded-full">
                {completedCount} / {slides.length} Ready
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
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent z-40 pointer-events-none">
        <div className="max-w-4xl mx-auto pointer-events-auto flex justify-center">
            <button
                onClick={() => exportToPPT(slides)}
                disabled={!isAllDone}
                className={`
                    group relative px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl flex items-center gap-3 transition-all transform
                    ${isAllDone 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 hover:shadow-purple-500/50 text-white cursor-pointer' 
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'}
                `}
            >
                {isAllDone ? (
                    <>
                        <span>Download PPTX</span>
                        <i className="fa-solid fa-download animate-bounce"></i>
                    </>
                ) : (
                    <>
                        <i className="fa-solid fa-spinner animate-spin"></i>
                        <span>Processing...</span>
                    </>
                )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default Processor;