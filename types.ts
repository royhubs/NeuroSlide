export enum SlideStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface SlideData {
  id: string; // usually index + timestamp
  pageIndex: number; // 1-based index
  originalImageBase64: string;
  processedImageBase64: string | null;
  status: SlideStatus;
  prompt: string;
  customSourceImage?: string; // Optional field to store the specific image source for a redraw
}

export type ViewState = 'HOME' | 'PROCESSOR';