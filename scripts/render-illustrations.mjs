import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { illustrations, hotspots, VIEW } from './illustrations/definitions.mjs';
import { quiz } from '../src/data/quiz.ts';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const SCALE = 3;
const OUT_WIDTH = VIEW.width * SCALE;
const OUT_HEIGHT = VIEW.height * SCALE;

const HERE = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(HERE, '..');

/** Une illustration en PNG 1200x600. Le SVG vide ou invalide echoue. */
export async function renderIllustration(svg) {
  if (typeof svg !== 'string' || svg.trim() === '') {
    throw new Error('définition d’illustration vide');
  }
  return sharp(Buffer.from(svg), { density: 72 * SCALE })
    .flatten({ background: '#ffffff' })
    .resize(OUT_WIDTH, OUT_HEIGHT)
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Rend chaque définition, et echoue si l'une est vide. */
export async function renderAll(definitions) {
  const results = {};
  for (const [id, svg] of Object.entries(definitions)) {
    results[id] = await renderIllustration(svg);
  }
  return results;
}

/**
 * Zone d'un urinoir : pastille numerotee compris, du chiffre au bas de l'appareil.
 * La zone couvre donc l'element que le joueur voit, pas seulement la porcelaine.
 */
export function spotRect(spot) {
  const isStall = spot.kind === 'stall';
  const half = isStall ? 33 : 25;
  const top = isStall ? 8 : 12;
  const bottom = 150;
  return {
    left: ((spot.x - half) / VIEW.width) * 100,
    top: (top / VIEW.height) * 100,
    width: ((half * 2) / VIEW.width) * 100,
    height: ((bottom - top) / VIEW.height) * 100,
  };
}

/** Ecrit les zones en TypeScript, depuis les memes definitions que les dessins. */
export function writeHotspots(target) {
  const lines = Object.entries(hotspots).map(([sceneId, spots]) => {
    const rects = spots.map((spot) => {
      const r = spotRect(spot);
      return `  { left: ${r.left.toFixed(2)}, top: ${r.top.toFixed(2)}, width: ${r.width.toFixed(2)}, height: ${r.height.toFixed(2)} },`;
    });
    return `  '${sceneId}': [\n${rects.join('\n')}\n  ],`;
  });

  const ts = [
    '// Genere par scripts/render-illustrations.mjs. Ne pas editer a la main.',
    '',
    'export interface Spot {',
    '  left: number;',
    '  top: number;',
    '  width: number;',
    '  height: number;',
    '}',
    '',
    '/** Une zone cliquable par scene, dans l\'ordre gauche -> droite des options. */',
    'export const hotspots: Record<string, Spot[]> = {',
    lines.join('\n'),
    '};',
    '',
  ].join('\n');

  writeFileSync(target, ts);
  return Object.keys(hotspots).length;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMain) {
  const needed = new Set(quiz.map((q) => q.art));
  const missing = [...needed].filter((id) => !illustrations[id]);
  if (missing.length > 0) throw new Error(`Aucune illustration pour : ${missing.join(', ')}`);

  const outDir = resolve(PROJECT_ROOT, 'public', 'illustrations');
  mkdirSync(outDir, { recursive: true });

  for (const id of [...needed].sort()) {
    const png = await renderIllustration(illustrations[id]);
    writeFileSync(resolve(outDir, `${id}.png`), png);
    console.log(`${id}: ${OUT_WIDTH}x${OUT_HEIGHT}, ${png.length} octets`);
  }

  const count = writeHotspots(resolve(PROJECT_ROOT, 'src', 'data', 'hotspots.ts'));
  console.log(`src/data/hotspots.ts: ${count} scenes`);
}