import { describe, it, expect } from 'vitest';
import { validateQuiz } from '../src/data/validate';
import { quiz } from '../src/data/quiz';

function question(overrides: Partial<Parameters<typeof validateQuiz>[0][0]> = {}) {
  return {
    id: 'q1',
    scene: 'Scène',
    prompt: 'Prompt ?',
    options: [
      { id: 'a', label: 'A', art: 'a', note: 3 },
      { id: 'b', label: 'B', art: 'b', note: 0 },
    ],
    answerId: 'a',
    reveal: 'Commentaire.',
    ...overrides,
  };
}

describe('validateQuiz', () => {
  it('accepte un quiz valide', () => {
    expect(validateQuiz([question()])).toEqual([]);
  });

  it('rejette un quiz vide', () => {
    expect(validateQuiz([])).toHaveLength(1);
  });

  it('rejette une answerId qui ne correspond à aucune option', () => {
    const errors = validateQuiz([question({ answerId: 'zzz' })]);
    expect(errors.some((e) => e.includes('answerId'))).toBe(true);
  });

  it('rejette un identifiant de question dupliqué', () => {
    const errors = validateQuiz([question(), question()]);
    expect(errors.some((e) => e.includes('dupliqué'))).toBe(true);
  });

  it('rejette une note hors plage', () => {
    const errors = validateQuiz([
      question({
        options: [
          { id: 'a', label: 'A', art: 'a', note: 4 },
          { id: 'b', label: 'B', art: 'b', note: 0 },
        ],
      }),
    ]);
    expect(errors.some((e) => e.includes('note hors plage'))).toBe(true);
  });

  it('rejette une illustration manquante', () => {
    const errors = validateQuiz([
      question({
        options: [
          { id: 'a', label: 'A', art: '', note: 3 },
          { id: 'b', label: 'B', art: 'b', note: 0 },
        ],
      }),
    ]);
    expect(errors.some((e) => e.includes('illustration manquante'))).toBe(true);
  });

  it('accepte le contenu réel du quiz', () => {
    expect(validateQuiz(quiz)).toEqual([]);
  });
});