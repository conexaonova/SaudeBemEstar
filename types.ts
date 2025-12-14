
export interface CheckinData {
  stressLevel: number;
  sleepHours: number;
  mainGoal: string;
}

export interface AnalysisCategory {
  evaluation: string;
  explanation: string;
  contributingFactor?: string;
  recommendations: string[];
  isUrgent: boolean;
}

export interface CorrectiveExercise {
  deviation: string;
  exercise: string;
}

export interface PostureAnalysisCategory extends AnalysisCategory {
  posturalDeviations?: string[];
  correctiveExercises?: CorrectiveExercise[];
}

export interface AnalysisResult {
  id: string;
  timestamp: number;
  checkinData?: CheckinData;
  fatigue: AnalysisCategory;
  anxiety: AnalysisCategory;
  skinHealth: AnalysisCategory;
  posture: PostureAnalysisCategory;
  hydration: AnalysisCategory;
  stress: AnalysisCategory;
  eyeHealth: AnalysisCategory;
  disclaimer: string;
}
