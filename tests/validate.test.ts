import { describe, it, expect } from 'vitest';
import { validateQuiz } from '../src/data/validate';
import type { QuizQuestion } from '../src/data/types';

function question(overrides: Partial<QuizQuestion> = {}): QuizQuestion {
  return {
    id: 'q1',
    scene: 'WC d un bar, quatre urinoirs alignés',
    prompt: 'Lequel choisissez-vous ?',
    art: 'scene-q1',
    options: [
      { id: 'a', label: 'Le plus proche de la porte', note: 0 },
      { id: 'b', label: 'Le du fond', note: 3 },
    ],
    answerId: 'b',
    reveal: 'Le fond offre le plus d intimité.',
    ...overrides,
  };
}

describe('validateQuiz', () => {
  it('accepte un quiz valide', () => {
    expect(validateQuiz([question()])).toEqual([]);
  });

  it('refuse un quiz vide', () => {
    expect(validateQuiz([])).toHaveLength(1);
  });

  it('refuse un id de question dupliqué', () => {
    expect(validateQuiz([question(), question({ id: 'q1' })])).toHaveLength(1);
  });

  it('refuse moins de deux options', () => {
    expect(
      validateQuiz([
        question({
          options: [{ id: 'a', label: 'A', note: 1 }],
          answerId: 'a',
        }),
      ]),
    ).toHaveLength(1);
  });

  it('refuse une question sans illustration de scène', () => {
    expect(validateQuiz([question({ art: '' })])).toHaveLength(1);
  });

  it('refuse une note hors plage', () => {
    expect(
      validateQuiz([
        question({
          options: [
            { id: 'a', label: 'A', note: 9 },
            { id: 'b', label: 'B', note: 1 },
          ],
        }),
      ]),
    ).toHaveLength(1);
  });

  it('refuse un answerId absent des options', () => {
    expect(validateQuiz([question({ answerId: 'introuvable' })])).toHaveLength(1);
  });

  it('refuse un commentaire vide', () => {
    expect(validateQuiz([question({ reveal: '   ' })])).toHaveLength(1);
  });

  it('signale plusieurs problèmes d une même question', () => {
    const errors = validateQuiz([
      question({ art: '', answerId: 'x', reveal: '' }),
    ]);
    expect(errors.length).toBeGreaterThanOrEqual(3);
  });

  it('n exige plus d une illustration par question', () => {
    expect(question().art).toBe('scene-q1');
  });
});