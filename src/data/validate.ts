import type { QuizQuestion } from './types';

const MIN_NOTE = 0;
const MAX_NOTE = 3;

export function validateQuiz(questions: QuizQuestion[]): string[] {
  const errors: string[] = [];
  const seenQuestionIds = new Set<string>();

  if (questions.length === 0) {
    errors.push('Le quiz ne contient aucune question.');
  }

  questions.forEach((question, index) => {
    const at = `question ${index + 1} (${question.id})`;

    if (seenQuestionIds.has(question.id)) {
      errors.push(`${at}: identifiant dupliqué.`);
    }
    seenQuestionIds.add(question.id);

    if (!question.art || !question.art.trim()) {
      errors.push(`${at}: illustration de scène manquante.`);
    }

    if (question.options.length < 2) {
      errors.push(`${at}: il faut au moins deux options.`);
    }

    const seenOptionIds = new Set<string>();
    question.options.forEach((option, optionIndex) => {
      const optionAt = `${at}, option ${optionIndex + 1}`;

      if (seenOptionIds.has(option.id)) {
        errors.push(`${optionAt}: identifiant dupliqué.`);
      }
      seenOptionIds.add(option.id);

      if (
        !Number.isInteger(option.note) ||
        option.note < MIN_NOTE ||
        option.note > MAX_NOTE
      ) {
        errors.push(`${optionAt}: note hors plage ${MIN_NOTE}..${MAX_NOTE}.`);
      }
    });

    const hasAnswer = question.options.some((option) => option.id === question.answerId);
    if (!hasAnswer) {
      errors.push(`${at}: answerId "${question.answerId}" ne correspond à aucune option.`);
    }

    if (!question.reveal.trim()) {
      errors.push(`${at}: commentaire de réponse vide.`);
    }
  });

  return errors;
}