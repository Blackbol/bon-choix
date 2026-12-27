import { describe, it, expect } from 'vitest';
import { buildProfile, scorePercent, parseSharedState } from '../src/scoring';

describe('scorePercent', () => {
  it('renvoie un pourcentage entier', () => {
    expect(scorePercent(3, 8)).toBe(38);
  });

  it('renvoie 0 quand le score est nul', () => {
    expect(scorePercent(0, 8)).toBe(0);
  });

  it('renvoie 100 au maximum', () => {
    expect(scorePercent(8, 8)).toBe(100);
  });

  it('ne dépasse jamais 100 ni ne descend sous 0', () => {
    expect(scorePercent(-5, 8)).toBe(0);
    expect(scorePercent(99, 8)).toBe(100);
  });

  it('renvoie 0 quand il n\'y a aucune question', () => {
    expect(scorePercent(0, 0)).toBe(0);
  });
});

describe('buildProfile', () => {
  it('donne un titre et un texte pour un score parfait', () => {
    const profile = buildProfile(8, 8);
    expect(profile.title).toBeTruthy();
    expect(profile.blurb).toBeTruthy();
  });

  it('donne un titre différent pour un score faible', () => {
    expect(buildProfile(0, 8).title).not.toBe(buildProfile(8, 8).title);
  });

  it('ne plante jamais quand il n\'y a aucune question', () => {
    expect(buildProfile(0, 0).title).toBeTruthy();
  });

  it('borne un score hors plage', () => {
    expect(buildProfile(-3, 8).title).toBeTruthy();
    expect(buildProfile(500, 8).title).toBeTruthy();
  });
});

describe('parseSharedState', () => {
  it('lit une suite de choix depuis le hash', () => {
    expect(parseSharedState('#r=2031')).toEqual([2, 0, 3, 1]);
  });

  it('retourne null sur un hash vide', () => {
    expect(parseSharedState('')).toBeNull();
  });

  it('retourne null sur un hash malformé', () => {
    expect(parseSharedState('#r=abc')).toBeNull();
  });

  it('retourne null quand un choix sort de la plage 0-3', () => {
    expect(parseSharedState('#r=2091')).toBeNull();
  });

  it('retourne null sur une autre clé de hash', () => {
    expect(parseSharedState('#x=2031')).toBeNull();
  });
});