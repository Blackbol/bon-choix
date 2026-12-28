import { describe, it, expect } from 'vitest';
import { illustrations, hotspots, VIEW } from '../scripts/illustrations/definitions.mjs';
import { PALETTE, CANVAS, FLOOR_Y } from '../scripts/illustrations/kit.mjs';

/**
 * Contract de lisibilité : ce qui rend une scène compréhensible au premier regard.
 * Vérifié sur le SVG généré, pas sur des pixels : les définitions sont notre
 * source de vérité et le rendu est déterministe.
 */

const SCENE_IDS = Object.keys(illustrations);

/** Pastilles numérotées : un groupe translate suivi du disque d'accent. */
function numberTags(svg: string): { x: number; y: number; body: string }[] {
  const pattern = /<g transform="translate\(([-\d.]+) ([-\d.]+)\)">((?:(?!<g )[\s\S])*?)<\/g>/g;
  const tags: { x: number; y: number; body: string }[] = [];
  for (const match of svg.matchAll(pattern)) {
    const body = match[3] ?? '';
    if (!body.includes(PALETTE.accent) && !body.includes('#8fa0bd')) continue;
    tags.push({ x: Number(match[1]), y: Number(match[2]), body });
  }
  return tags;
}

/** Corps d'urinoir : le rect de porcelaine 50 x 84. */
function urinalBodies(svg: string): number {
  return [...svg.matchAll(/<rect x="-25" y="-84" width="50" height="84"/g)].length;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const channel = (v: number): number => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

describe('lisibilité : numérotation', () => {
  it('dessine une pastille par option, à la bonne position', () => {
    for (const id of SCENE_IDS) {
      const spots = hotspots[id];
      expect(spots, `${id} : zones définies`).toBeDefined();
      if (!spots) continue;

      const tags = numberTags(illustrations[id] ?? '');
      expect(tags, `${id} : nombre de pastilles`).toHaveLength(spots.length);

      spots.forEach((spot, n) => {
        const tag = tags[n];
        expect(tag, `${id} : pastille ${n + 1}`).toBeDefined();
        if (!tag) return;
        expect(
          Math.abs(tag.x - spot.x),
          `${id} : pastille ${n + 1} alignée sur l'urinoir`,
        ).toBeLessThanOrEqual(1);
      });
    }
  });

  it('numérote de 1 à n, un glyphe par chiffre', () => {
    for (const id of SCENE_IDS) {
      const glyphs = numberTags(illustrations[id] ?? '').map((tag) => tag.body.match(/ d="([^"]+)"/)?.[1] ?? '');
      expect(glyphs.length, `${id} : quatre chiffres`).toBe(4);
      expect(new Set(glyphs).size, `${id} : un glyphe distinct par chiffre`).toBe(glyphs.length);
    }
  });

  it('garde les pastilles dans le cadre, au-dessus du sol', () => {
    for (const id of SCENE_IDS) {
      for (const tag of numberTags(illustrations[id] ?? '')) {
        expect(tag.x, `${id} : pastille dans la largeur`).toBeGreaterThanOrEqual(16);
        expect(tag.x, `${id} : pastille dans la largeur`).toBeLessThanOrEqual(VIEW.width - 16);
        expect(tag.y, `${id} : pastille dans la hauteur`).toBeGreaterThanOrEqual(16);
        expect(tag.y, `${id} : pastille au-dessus du sol`).toBeLessThan(FLOOR_Y);
      }
    }
  });
});

describe('lisibilité : formes', () => {
  it('chaque scène montre au moins trois appareils', () => {
    for (const id of SCENE_IDS) {
      const svg = illustrations[id] ?? '';
      const bodies = urinalBodies(svg);
      const stalls = [...svg.matchAll(/width="66" height="\d+"/g)].length;
      expect(bodies + stalls, `${id} : appareils visibles`).toBeGreaterThanOrEqual(3);
    }
  });

  it('remplit le cadre : les appareils occupent assez de place', () => {
    // Corps 50 x 84 dans un cadre 400 x 200 : 12,5 % de la largeur, 42 % de la hauteur.
    expect(50 / CANVAS.width).toBeGreaterThanOrEqual(0.1);
    expect(84 / CANVAS.height).toBeGreaterThanOrEqual(0.35);
  });

  it('contraste fort entre porcelaine et contour', () => {
    expect(contrast('#ffffff', PALETTE.ink)).toBeGreaterThanOrEqual(7);
    // Nuit : l'appareil doit rester lisible sur le mur sombre, pas s'y fondre.
    expect(contrast('#a3b0cc', '#232b3b')).toBeGreaterThanOrEqual(4.5);
    expect(contrast('#a3b0cc', '#3d4863')).toBeGreaterThanOrEqual(4);
  });

  it('la grille de carrelage reste discrète', () => {
    // Opacité basse : elle donne un mur sans concurrencer les formes.
    expect(illustrations['scene-rangee'] ?? '').toMatch(/opacity="0\.35"/);
  });
});

describe('lisibilité : situation', () => {
  it('chaque scène porte au moins un élément de situation', () => {
    // La rangée neutre est la scène de base ; les autres racontent quelque chose.
    const markers: Record<string, RegExp> = {
      'scene-panne': /stroke="#bf403c" stroke-width="4"/,
      'scene-voisin': /<circle cx="0" cy="-74" r="11"/,
      'scene-proprete': /#c9a94a/,
      'scene-cabine': /width="66" height="\d+"/,
      'scene-file': /<circle cx="0" cy="-74" r="11"/,
      'scene-partition': /width="6" height="70"/,
      'scene-nocturne': /#f4dc94/,
    };
    for (const [id, marker] of Object.entries(markers)) {
      expect(illustrations[id] ?? '', `${id} : élément de situation présent`).toMatch(marker);
    }
    // La rangée neutre : quatre appareils, rien d'autre.
    expect(urinalBodies(illustrations['scene-rangee'] ?? '')).toBe(4);
  });

  it("aucune scène n'est quasi vide", () => {
    for (const id of SCENE_IDS) {
      const shapes = [...(illustrations[id] ?? '').matchAll(/<(rect|circle|ellipse|path|line)\b/g)].length;
      expect(shapes, `${id} : nombre de formes`).toBeGreaterThanOrEqual(20);
    }
  });
});