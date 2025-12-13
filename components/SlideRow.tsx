import React, { useState } from 'react';
import { SlideData, SlideStatus } from '../types';
import { useApp } from '../contexts/AppContext';

interface SlideRowProps {
  slide: SlideData;
  onRedraw: (id: string, newPrompt: string, selectedImageBase64: string) => void;
}

const SlideRow: React.FC<SlideRowProps> = ({ slide, onRedraw }) => {
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState(slide.prompt);
  const [selectedSource, setSelectedSource] = useState<'original' | 'processed'>('original');
  const { t } = useApp();

  const handleSend = () => {
    if (inputValue.trim()) {
      const sourceImage = selectedSource === 'processed' && slide.processedImageBase64 
        ? slide.processedImageBase64 
        : slide.originalImageBase64;
      
      onRedraw(slide.id, inputValue, sourceImage);
      setShowInput(false);
    }
  };

  const getStatusColor = (status: SlideStatus) => {
    switch (status) {
      case SlideStatus.COMPLETED: return 'text-green-600 dark:text-green-400 border-green-500/30 bg-green-500/10';
      case SlideStatus.ERROR: return 'text-red-600 dark:text-red-400 border-red-500/30 bg-red-500/10';
      case SlideStatus.PROCESSING: return 'text-yellow-600 dark:text-yellow-400 border-yellow-500/30 bg-yellow-500/10';
      default: return 'text-slate-400 border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800';
    }
  };

  return (
    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur rounded-2xl border border-slate-200 dark:border-white/5 p-4 mb-4 transition-all hover:border-purple-500/30 shadow-sm">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                {t('slide')} {slide.pageIndex}
            </span>
            <span className={`text-xs px-2 py-1 rounded border font-medium flex items-center gap-2 ${getStatusColor(slide.status)}`}>
                {slide.status === SlideStatus.PROCESSING && <i className="fa-solid fa-circle-notch animate-spin text-[10px]"></i>}
                {t(slide.status.toLowerCase() as any) || slide.status}
            </span>
        </div>
        
        {/* Actions */}
        <button 
            onClick={() => setShowInput(!showInput)}
            className={`
                w-8 h-8 rounded-full flex items-center justify-center transition-colors
                ${showInput ? 'bg-purple-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-white'}
            `}
            title={t('redrawPrompt')}
        >
            <i className="fa-solid fa-paintbrush text-xs"></i>
        </button>
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Original */}
        <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('original')}</p>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-inner">
                <img 
                    src={slide.originalImageBase64} 
                    alt={`Original Slide ${slide.pageIndex}`} 
                    className="w-full h-full object-contain"
                />
            </div>
        </div>

        {/* Processed */}
        <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('processed')}</p>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-inner group">
                {slide.status === SlideStatus.COMPLETED && slide.processedImageBase64 ? (
                    <img 
                        src={slide.processedImageBase64} 
                        alt={`Processed Slide ${slide.pageIndex}`} 
                        className="w-full h-full object-contain"
                    />
                ) : slide.status === SlideStatus.PROCESSING ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-10">
                        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                        <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">{t('generating')}</span>
                    </div>
                ) : slide.status === SlideStatus.ERROR ? (
                    <div className="absolute inset-0 flex items-center justify-center text-red-500 dark:text-red-400 flex-col gap-2">
                        <i className="fa-solid fa-triangle-exclamation text-2xl"></i>
                        <span className="text-xs">{t('failed')}</span>
                    </div>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 dark:text-slate-600">
                        <span className="text-xs">{t('waiting')}</span>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Redraw Input Area */}
      {showInput && (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/5 animate-fade-in">
            {/* Source Selection for Redraw */}
            <div className="mb-4">
                 <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">{t('sourceSelect')}</p>
                 <div className="flex gap-4">
                    <div 
                        onClick={() => setSelectedSource('original')}
                        className={`
                            relative cursor-pointer rounded-lg overflow-hidden border-2 w-32 aspect-video transition-all
                            ${selectedSource === 'original' ? 'border-purple-500 ring-2 ring-purple-500/20' : 'border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100'}
                        `}
                    >
                        <img src={slide.originalImageBase64} className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 w-full bg-black/60 text-white text-[10px] text-center py-0.5">
                            {t('original')}
                        </div>
                    </div>

                    {slide.processedImageBase64 && (
                        <div 
                            onClick={() => setSelectedSource('processed')}
                            className={`
                                relative cursor-pointer rounded-lg overflow-hidden border-2 w-32 aspect-video transition-all
                                ${selectedSource === 'processed' ? 'border-purple-500 ring-2 ring-purple-500/20' : 'border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100'}
                            `}
                        >
                            <img src={slide.processedImageBase64} className="w-full h-full object-cover" />
                             <div className="absolute bottom-0 w-full bg-black/60 text-white text-[10px] text-center py-0.5">
                                {t('processed')}
                            </div>
                        </div>
                    )}
                 </div>
            </div>

            <div className="flex gap-2">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <i className="fa-solid fa-magic text-slate-400 dark:text-slate-500 text-xs"></i>
                    </div>
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder={t('redrawPrompt')}
                        className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm rounded-lg py-2.5 pl-9 pr-4 text-slate-900 dark:text-white focus:ring-1 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                    />
                </div>
                <button 
                    onClick={handleSend}
                    disabled={!inputValue.trim() || slide.status === SlideStatus.PROCESSING}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                    <span>{t('generate')}</span>
                    <i className="fa-solid fa-paper-plane text-xs"></i>
                </button>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 ml-1">
                {t('redrawNote')}
            </p>
        </div>
      )}
    </div>
  );
};

export default SlideRow;