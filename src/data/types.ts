export interface QuizOption {
  id: string;
  label: string;
  note: number;
}

export interface QuizQuestion {
  id: string;
  scene: string;
  prompt: string;
  /** Illustration de la scène, une par question (format large 2:1). */
  art: string;
  options: QuizOption[];
  answerId: string;
  reveal: string;
}