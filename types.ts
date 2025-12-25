export enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard',
}

export type MathTopic = 'Arithmetic' | 'Algebra' | 'Geometry' | 'Fractions' | 'Trigonometry' | 'Calculus' | 'Statistics';

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizResult {
  questionId: number;
  questionText: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export type AppScreen = 'welcome' | 'practice-setup' | 'loading' | 'quiz' | 'results';

export interface ExplanationResponse {
  explanation: string;
}
