
export interface VideoScene {
  timestamp: string;
  description: string;
  translation: string;
  soraPrompt: string;
  veoPrompt: string;
  standardPrompt: string;
}

export interface AnalysisResult {
  overallSummary: string;
  overallStyle: string;
  scenes: VideoScene[];
  keywords: string[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export type VideoDuration = '5s' | '8s' | '10s' | '15s';
