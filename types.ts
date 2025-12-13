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
}

export type ViewState = 'HOME' | 'PROCESSOR';
