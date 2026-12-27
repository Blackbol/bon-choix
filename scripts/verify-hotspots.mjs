// Verifie que chaque zone cliquable contient reellement un urinoir, par les pixels.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ts = readFileSync(resolve(ROOT, 'src/data/hotspots.ts'), 'utf8');
const start = ts.indexOf('Record<string, Spot[]> = {');
const body = ts.slice(ts.indexOf('{', start), ts.lastIndexOf('}') + 1);
const hotspots = JSON.parse(
  body
    .replace(/'/g, '"')
    .replace(/([{,]\s*)([A-Za-z]+)\s*:/g, '$1"$2":')
    .replace(/,(\s*[}\]])/g, '$1'),
);

const W = 1200;
const H = 600;

function lum(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

let failures = 0;

for (const [sceneId, spots] of Object.entries(hotspots)) {
  const { data, info } = await sharp(resolve(ROOT, 'public/illustrations', `${sceneId}.png`))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (info.width !== W || info.height !== H) {
    console.log(`KO ${sceneId}: ${info.width}x${info.height}`);
    failures += 1;
    continue;
  }

  const report = spots.map((spot, i) => {
    const x0 = Math.round((spot.left / 100) * W);
    const y0 = Math.round((spot.top / 100) * H);
    const x1 = Math.round(((spot.left + spot.width) / 100) * W);
    const y1 = Math.round(((spot.top + spot.height) / 100) * H);

    const colors = new Set();
    let dark = 0;
    let total = 0;
    for (let y = y0; y < y1; y += 3) {
      for (let x = x0; x < x1; x += 3) {
        const o = (y * info.width + x) * info.channels;
        colors.add(`${data[o] >> 4},${data[o + 1] >> 4},${data[o + 2] >> 4}`);
        if (lum(data[o], data[o + 1], data[o + 2]) < 130) dark += 1;
        total += 1;
      }
    }
    const darkPct = Math.round((dark / total) * 100);
    return { i, colors: colors.size, darkPct };
  });

  // Un urinoir presente : au moins 6 teintes distinctes et un tracé sombre.
  const ok = report.every((r) => r.colors >= 6 && r.darkPct >= 3);
  if (!ok) failures += 1;
  console.log(
    `${ok ? 'OK' : 'KO'} ${sceneId.padEnd(18)} ` +
      report.map((r) => `[${r.i}] teintes=${String(r.colors).padStart(2)} sombre=${String(r.darkPct).padStart(2)}%`).join(' '),
  );
}

console.log(failures === 0 ? 'TOUT CONFORME' : `${failures} scene(s) a corriger`);
process.exit(failures === 0 ? 0 : 1);