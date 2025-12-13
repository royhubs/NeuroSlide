import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import Processor from './components/Processor';
import { SlideData, SlideStatus, ViewState } from './types';

const DEFAULT_PROMPT = "Please help me erase all the text from this image.";

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [slides, setSlides] = useState<SlideData[]>([]);

  const handleFilesProcessed = (images: string[]) => {
    // Convert string images to SlideData objects
    const newSlides: SlideData[] = images.map((img, index) => ({
      id: `slide-${Date.now()}-${index}`,
      pageIndex: index + 1,
      originalImageBase64: img,
      processedImageBase64: null,
      status: SlideStatus.PENDING,
      prompt: DEFAULT_PROMPT
    }));

    setSlides(newSlides);
    setCurrentView('PROCESSOR');
  };

  const handleNavigateHome = () => {
    // Optional: Confirm if processing is ongoing
    if (slides.some(s => s.status === SlideStatus.PROCESSING)) {
        if (!confirm("Processing is currently active. Going back will restart the session. Continue?")) {
            return;
        }
    }
    setSlides([]);
    setCurrentView('HOME');
  };

  return (
    <Layout currentView={currentView} onNavigateHome={handleNavigateHome}>
      {currentView === 'HOME' ? (
        <Home onFilesProcessed={handleFilesProcessed} />
      ) : (
        <Processor slides={slides} setSlides={setSlides} />
      )}
    </Layout>
  );
}

export default App;
