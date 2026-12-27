export interface QuizOption {
  id: string;
  label: string;
  art: string;
  note: number;
}

export interface QuizQuestion {
  id: string;
  scene: string;
  prompt: string;
  options: QuizOption[];
  answerId: string;
  reveal: string;
}