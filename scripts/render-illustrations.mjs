/**
 * Rend chaque SVG source en PNG 2x dans public/illustrations/.
 * Usage: npm run render:art
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const SCALE = 3;
const OUT_WIDTH = 1200;
const OUT_HEIGHT = 600;
const HERE = dirname(fileURLToPath(import.meta.url));
const SVG_DIR = resolve(HERE, '..', 'assets', 'illustrations');
const OUT_DIR = resolve(HERE, '..', 'public', 'illustrations');

export async function renderIllustration(svg) {
  if (typeof svg !== 'string' || svg.trim() === '') {
    throw new Error('SVG vide ou invalide.');
  }
  if (!svg.includes('<svg')) {
    throw new Error('Le contenu ne ressemble pas à du SVG.');
  }
  return sharp(Buffer.from(svg), { density: 96 * SCALE })
    .resize({ width: OUT_WIDTH, height: OUT_HEIGHT, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

export async function renderAll(definitions) {
  const results = {};
  for (const [id, svg] of Object.entries(definitions)) {
    if (!svg || !svg.trim()) {
      throw new Error(`Définition "${id}" vide.`);
    }
    results[id] = await renderIllustration(svg);
  }
  return results;
}

async function main() {
  const { illustrations } = await import('./illustrations/definitions.mjs');
  const { quiz } = await import('../src/data/quiz.ts');

  const needed = new Set(quiz.map((q) => q.art));
  const missing = [...needed].filter((id) => !illustrations[id]);
  if (missing.length > 0) {
    throw new Error(`Illustrations manquantes: ${missing.join(', ')}`);
  }

  await mkdir(OUT_DIR, { recursive: true });
  let count = 0;
  for (const id of needed) {
    const png = await renderIllustration(illustrations[id]);
    await writeFile(resolve(OUT_DIR, `${id}.png`), png);
    count += 1;
  }
  console.log(`${count} illustrations écrites dans public/illustrations/`);
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(HERE, 'render-illustrations.mjs')) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}