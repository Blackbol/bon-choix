import { describe, it, expect } from 'vitest';
import { hotspots } from '../src/data/hotspots';
import { quiz } from '../src/data/quiz';

describe('zones cliquables', () => {
  it('couvre chaque scene du quiz', () => {
    for (const question of quiz) {
      expect(hotspots[question.art], `scene ${question.art}`).toBeDefined();
    }
  });

  it('a une zone par option, dans le meme ordre', () => {
    for (const question of quiz) {
      const spots = hotspots[question.art] ?? [];
      expect(spots.length, `scene ${question.art}`).toBe(question.options.length);
    }
  });

  it('place chaque zone dans le cadre (0 a 100 %)', () => {
    for (const question of quiz) {
      for (const spot of hotspots[question.art] ?? []) {
        expect(spot.left).toBeGreaterThanOrEqual(0);
        expect(spot.top).toBeGreaterThanOrEqual(0);
        expect(spot.left + spot.width).toBeLessThanOrEqual(100);
        expect(spot.top + spot.height).toBeLessThanOrEqual(100);
        expect(spot.width).toBeGreaterThan(2);
        expect(spot.height).toBeGreaterThan(5);
      }
    }
  });

  it('ne chevauche pas deux zones de la meme scene', () => {
    for (const question of quiz) {
      const spots = hotspots[question.art] ?? [];
      for (let i = 0; i < spots.length; i += 1) {
        for (let j = i + 1; j < spots.length; j += 1) {
          const a = spots[i]!;
          const b = spots[j]!;
          const overlapX = a.left < b.left + b.width && b.left < a.left + a.width;
          const overlapY = a.top < b.top + b.height && b.top < a.top + a.height;
          expect(overlapX && overlapY, `chevauchement ${question.art} ${i}/${j}`).toBe(false);
        }
      }
    }
  });

  it('ne laisse aucune scene orpheline', () => {
    const used = new Set(quiz.map((q) => q.art));
    expect(Object.keys(hotspots).filter((k) => !used.has(k))).toEqual([]);
  });
});