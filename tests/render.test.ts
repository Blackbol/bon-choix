import { describe, it, expect } from 'vitest';
import { renderIllustration, renderAll } from '../scripts/render-illustrations.mjs';

describe('renderIllustration', () => {
  it('produit un PNG non vide', async () => {
    const png = await renderIllustration('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="#123456"/></svg>');
    expect(png).toBeInstanceOf(Buffer);
    expect(png.length).toBeGreaterThan(0);
  });

  it('rend au format large 2:1 (1200x600)', async () => {
    const sharp = (await import('sharp')).default;
    const png = await renderIllustration('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="#123456"/></svg>');
    const meta = await sharp(png).metadata();
    expect(meta.width).toBe(1200);
    expect(meta.height).toBe(600);
  });

  it('rejette un SVG invalide', async () => {
    await expect(renderIllustration('ceci n\'est pas du svg')).rejects.toThrow();
  });

  it('rejette un SVG vide', async () => {
    await expect(renderIllustration('')).rejects.toThrow();
  });
});

describe('renderAll', () => {
  it('rend une image pour chaque entrée des définitions', async () => {
    const results = await renderAll({ a: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>' });
    expect(Object.keys(results)).toEqual(['a']);
    expect(results.a).toBeInstanceOf(Buffer);
  });

  it('échoue si une définition est vide', async () => {
    await expect(renderAll({ broken: '' })).rejects.toThrow();
  });
});