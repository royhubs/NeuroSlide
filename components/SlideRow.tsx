import React, { useState } from 'react';
import { SlideData, SlideStatus } from '../types';

interface SlideRowProps {
  slide: SlideData;
  onRedraw: (id: string, newPrompt: string) => void;
}

const SlideRow: React.FC<SlideRowProps> = ({ slide, onRedraw }) => {
  const [showInput, setShowInput] = useState(false);
  // Initialize input with current slide prompt or default
  const [inputValue, setInputValue] = useState(slide.prompt);

  const handleSend = () => {
    if (inputValue.trim()) {
      onRedraw(slide.id, inputValue);
      setShowInput(false);
    }
  };

  const getStatusColor = (status: SlideStatus) => {
    switch (status) {
      case SlideStatus.COMPLETED: return 'text-green-400 border-green-500/30 bg-green-500/10';
      case SlideStatus.ERROR: return 'text-red-400 border-red-500/30 bg-red-500/10';
      case SlideStatus.PROCESSING: return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10';
      default: return 'text-slate-400 border-slate-700 bg-slate-800';
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur rounded-2xl border border-white/5 p-4 mb-4 transition-all hover:border-purple-500/30">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-700 text-slate-300">
                SLIDE {slide.pageIndex}
            </span>
            <span className={`text-xs px-2 py-1 rounded border font-medium flex items-center gap-2 ${getStatusColor(slide.status)}`}>
                {slide.status === SlideStatus.PROCESSING && <i className="fa-solid fa-circle-notch animate-spin text-[10px]"></i>}
                {slide.status}
            </span>
        </div>
        
        {/* Actions */}
        <button 
            onClick={() => setShowInput(!showInput)}
            className={`
                w-8 h-8 rounded-full flex items-center justify-center transition-colors
                ${showInput ? 'bg-purple-500 text-white' : 'bg-slate-700 text-slate-400 hover:text-white hover:bg-slate-600'}
            `}
            title="Redraw with new prompt"
        >
            <i className="fa-solid fa-paintbrush text-xs"></i>
        </button>
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Original */}
        <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Original</p>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-700 shadow-inner">
                <img 
                    src={slide.originalImageBase64} 
                    alt={`Original Slide ${slide.pageIndex}`} 
                    className="w-full h-full object-contain"
                />
            </div>
        </div>

        {/* Processed */}
        <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Processed</p>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-700 shadow-inner group">
                {slide.status === SlideStatus.COMPLETED && slide.processedImageBase64 ? (
                    <img 
                        src={slide.processedImageBase64} 
                        alt={`Processed Slide ${slide.pageIndex}`} 
                        className="w-full h-full object-contain"
                    />
                ) : slide.status === SlideStatus.PROCESSING ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm z-10">
                        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                        <span className="text-xs text-purple-400 font-medium">Generating...</span>
                    </div>
                ) : slide.status === SlideStatus.ERROR ? (
                    <div className="absolute inset-0 flex items-center justify-center text-red-400 flex-col gap-2">
                        <i className="fa-solid fa-triangle-exclamation text-2xl"></i>
                        <span className="text-xs">Generation Failed</span>
                    </div>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-600">
                        <span className="text-xs">Waiting...</span>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Redraw Input Area */}
      {showInput && (
        <div className="mt-4 pt-4 border-t border-white/5 animate-fade-in">
            <div className="flex gap-2">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <i className="fa-solid fa-magic text-slate-500 text-xs"></i>
                    </div>
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Enter prompt (e.g., Remove text, keep logo)"
                        className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg py-2.5 pl-9 pr-4 text-white focus:ring-1 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all placeholder:text-slate-600"
                    />
                </div>
                <button 
                    onClick={handleSend}
                    disabled={!inputValue.trim() || slide.status === SlideStatus.PROCESSING}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                    <span>Generate</span>
                    <i className="fa-solid fa-paper-plane text-xs"></i>
                </button>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 ml-1">
                Changing the prompt will regenerate this specific slide.
            </p>
        </div>
      )}
    </div>
  );
};

export default SlideRow;
