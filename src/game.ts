import type { QuizQuestion } from './data/types';

export type Screen = 'intro' | 'question' | 'result';

export interface GameState {
  screen: Screen;
  index: number;
  score: number;
  answeredId: string | null;
  choices: number[];
}

export interface Game {
  state: GameState;
  current: QuizQuestion | null;
  start(): void;
  answer(optionId: string): void;
  next(): void;
  reset(): void;
  shareHash(): string;
}

export function createGame(questions: QuizQuestion[]): Game {
  const state: GameState = {
    screen: 'intro',
    index: 0,
    score: 0,
    answeredId: null,
    choices: [],
  };

  function current(): QuizQuestion | null {
    return questions[state.index] ?? null;
  }

  function advance(): void {
    if (state.index >= questions.length - 1) {
      state.screen = 'result';
      return;
    }
    state.index += 1;
    state.answeredId = null;
    state.screen = 'question';
  }

  return {
    state,
    get current() {
      return current();
    },
    start() {
      if (questions.length === 0) {
        state.screen = 'result';
        return;
      }
      state.screen = 'question';
      state.index = 0;
      state.answeredId = null;
    },
    answer(optionId) {
      if (state.screen !== 'question') return;
      const question = current();
      if (!question) return;
      if (state.answeredId !== null) return;

      const position = question.options.findIndex((option) => option.id === optionId);
      if (position === -1) return;

      state.answeredId = optionId;
      state.choices.push(position);
      if (optionId === question.answerId) {
        state.score += 1;
      }
    },
    next() {
      if (state.screen !== 'question') return;
      advance();
    },
    reset() {
      state.screen = 'intro';
      state.index = 0;
      state.score = 0;
      state.answeredId = null;
      state.choices = [];
    },
    shareHash() {
      return `#r=${state.choices.join('')}`;
    },
  };
}