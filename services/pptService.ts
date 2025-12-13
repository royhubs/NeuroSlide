import PptxGenJS from 'pptxgenjs';
import { SlideData, SlideStatus } from '../types';

export const exportToPPT = async (slides: SlideData[]) => {
  const pptx = new PptxGenJS();
  
  // Set layout
  pptx.layout = 'LAYOUT_16x9';

  slides.forEach((slide) => {
    const pptSlide = pptx.addSlide();
    
    // Use processed image if completed, otherwise fallback to original (or handle as user prefers)
    // Here we use processed image if available.
    const imageSource = slide.status === SlideStatus.COMPLETED && slide.processedImageBase64
      ? slide.processedImageBase64
      : slide.originalImageBase64;

    // Add image filling the slide
    pptSlide.addImage({
      data: imageSource,
      x: 0,
      y: 0,
      w: '100%',
      h: '100%',
    });
  });

  await pptx.writeFile({ fileName: `NeuroSlide_Export_${new Date().getTime()}.pptx` });
};
