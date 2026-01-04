export interface AnalysisResult {
  studio_verdict: string;
  attention_score: number;
  first_impression: string;
  performance_factors: {
    element: string;
    status: "Strong" | "Average" | "Weak";
    reasoning: string;
  }[];
  studio_note: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}