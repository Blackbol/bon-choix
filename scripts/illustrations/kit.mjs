/**
 * Kit d'illustrations plates pour les scènes de WC.
 * Canevas 400x200 (ratio 2:1), rendu en 1200x600.
 * Volontairement sans <text> : aucune dépendance de police, rendu identique partout.
 */

export const CANVAS = { width: 400, height: 200 };

/** Palette claire et froide, calée sur la luminosité mesurée des visuels sources. */
const PALETTE = {
  wall: '#e9eef4',
  wallDeep: '#dbe3ec',
  tile: '#cfd8e3',
  floor: '#c6d0dc',
  paper: '#f7f9fb',
  ink: '#3a4657',
  slate: '#8d9aab',
  stain: '#d8c98a',
  crack: '#9aa6b5',
  accent: '#3d6fd4',
  good: '#2f8f57',
  bad: '#c4514d',
  warn: '#d99a3c',
  night: '#39435a',
  nightWall: '#4a5670',
};

export { PALETTE };

function rect(x, y, w, h, fill, rx = 4, extra = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
}

function circle(cx, cy, r, fill, extra = '') {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
}

function ellipse(cx, cy, rx, ry, fill, extra = '') {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
}

function line(x1, y1, x2, y2, stroke, width = 2.5, extra = '') {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
}

function path(d, fill = 'none', stroke = PALETTE.ink, width = 2.5, extra = '') {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
}

/** Mur carrelé, plinthe et sol. `dark` bascule sur une ambiance nuit. */
function room({ dark = false } = {}) {
  const wall = dark ? PALETTE.nightWall : PALETTE.wall;
  const floor = dark ? PALETTE.night : PALETTE.floor;
  const tile = dark ? '#3f4a61' : PALETTE.tile;

  const parts = [rect(0, 0, CANVAS.width, 148, wall, 0)];
  for (let x = 0; x <= CANVAS.width; x += 40) {
    parts.push(line(x, 0, x, 148, tile, 1.2, 'opacity="0.55"'));
  }
  for (let y = 0; y <= 148; y += 37) {
    parts.push(line(0, y, CANVAS.width, y, tile, 1.2, 'opacity="0.55"'));
  }
  parts.push(rect(0, 148, CANVAS.width, 52, floor, 0));
  parts.push(rect(0, 144, CANVAS.width, 6, dark ? '#333d52' : PALETTE.wallDeep, 0));
  return parts.join('');
}

/**
 * Un urinoir mural.
 * `state` : clean | stained | cracked | blocked
 */
function urinal({ x, y = 118, scale = 1, state = 'clean', dark = false }) {
  const body = dark ? '#5a6680' : PALETTE.paper;
  const basin = dark ? '#48536b' : PALETTE.wall;
  const ink = dark ? '#2c3548' : PALETTE.ink;

  const parts = [
    // tube de chasse
    rect(-3.5, -62, 7, 26, dark ? '#6b7791' : PALETTE.slate, 3),
    // corps : silhouette arrondie
    path(
      'M -17 -38 Q -21 -38 -21 -22 Q -21 16 0 25 Q 21 16 21 -22 Q 21 -38 17 -38 Z',
      body,
      ink,
      2.2,
    ),
    // cuve intérieure
    ellipse(0, -10, 11.5, 17, basin, `stroke="${ink}" stroke-width="1.6"`),
  ];

  if (state === 'stained') {
    parts.push(ellipse(-6, -2, 5, 7, PALETTE.stain, 'opacity="0.85"'));
    parts.push(ellipse(7, -16, 4, 5, PALETTE.stain, 'opacity="0.7"'));
    parts.push(ellipse(3, 8, 3.5, 4.5, PALETTE.stain, 'opacity="0.6"'));
  }

  if (state === 'cracked') {
    parts.push(path('M -12 -30 L -5 -14 L -9 -2 L -2 12', 'none', PALETTE.crack, 1.8));
    parts.push(path('M 9 -24 L 13 -10', 'none', PALETTE.crack, 1.6));
  }

  if (state === 'stained' || state === 'cracked') {
    parts.push(ellipse(0, 22, 15, 4, dark ? '#2f3849' : '#b9c4d1', 'opacity="0.7"'));
  }

  return `<g transform="translate(${x} ${y}) scale(${scale})">${parts.join('')}</g>`;
}

/** Panneau « indisponible », sans texte : barre oblique dans un cadre. */
function outOfOrder({ x, y = 62, scale = 1, dark = false }) {
  const ink = dark ? '#2c3548' : PALETTE.ink;
  const tone = dark ? '#c4514d' : PALETTE.bad;
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    rect(-16, -11, 32, 22, dark ? '#5a6680' : PALETTE.paper, 4, `stroke="${ink}" stroke-width="1.8"`),
    line(-9, -6, 9, 6, tone, 2.6),
    line(9, -6, -9, 6, tone, 2.6),
    '</g>',
  ].join('');
}

/** Cloison de séparation entre deux urinoirs. */
function partition({ x, y = 118, height = 54, dark = false }) {
  const fill = dark ? '#414c64' : PALETTE.wallDeep;
  const ink = dark ? '#2c3548' : PALETTE.slate;
  return [
    rect(x - 2.5, y - height, 5, height, fill, 2, `stroke="${ink}" stroke-width="1.4"`),
  ].join('');
}

/** Cabine avec porte entrouverte ou fermée. */
function stall({ x, y = 148, width = 54, height = 96, open = false, dark = false }) {
  const wallFill = dark ? '#465271' : PALETTE.wallDeep;
  const ink = dark ? '#2c3548' : PALETTE.ink;
  const parts = [
    rect(x - width / 2, y - height, width, height, wallFill, 3, `stroke="${ink}" stroke-width="2"`),
  ];
  if (open) {
    // porte ouverte : vantail de côté
    parts.push(rect(x + width / 2 - 6, y - height + 8, 8, height - 16, dark ? '#5a6680' : PALETTE.paper, 2, `stroke="${ink}" stroke-width="1.6"`));
    parts.push(rect(x - width / 2 + 6, y - height + 10, width - 16, height - 20, dark ? '#39435a' : '#eef2f7', 2));
  } else {
    parts.push(circle(x + width / 2 - 10, y - height / 2, 2.6, ink));
  }
  return `<g>${parts.join('')}</g>`;
}

/** Personne simplifiée, de dos. `tone` colore le corps. */
function person({ x, y = 148, scale = 1, tone = PALETTE.slate, head = PALETTE.ink, dark = false }) {
  const body = dark ? '#6b7791' : tone;
  const skin = dark ? '#4a5670' : head;
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    circle(0, -54, 10, skin),
    path('M -12 -44 Q -14 -20 -11 -6 L 11 -6 Q 14 -20 12 -44 Z', body, body, 1),
    rect(-10, -6, 7, 22, body, 3),
    rect(3, -6, 7, 22, body, 3),
    '</g>',
  ].join('');
}

/** Ampoule au plafond, pour les scènes de nuit. */
function lamp({ x, y = 16, on = true }) {
  const tone = on ? '#f2d98a' : PALETTE.slate;
  return [
    line(x, 0, x, y - 8, PALETTE.slate, 2),
    circle(x, y, 8, tone, on ? 'opacity="0.95"' : 'opacity="0.5"'),
    on ? circle(x, y, 15, tone, 'opacity="0.18"') : '',
  ].join('');
}

/** Étoile de propreté. */
function sparkle({ x, y, scale = 1, tone = PALETTE.accent }) {
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    path('M 0 -7 L 1.6 -1.6 L 7 0 L 1.6 1.6 L 0 7 L -1.6 1.6 L -7 0 L -1.6 -1.6 Z', tone, tone, 0.8),
    '</g>',
  ].join('');
}

function drop({ x, y, scale = 1, tone = PALETTE.accent }) {
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    path('M 0 -6 Q 4 0 0 4 Q -4 0 0 -6 Z', tone, tone, 0.8),
    '</g>',
  ].join('');
}

function cross({ x, y, size = 12, tone = PALETTE.bad }) {
  return [
    line(x - size / 2, y - size / 2, x + size / 2, y + size / 2, tone, 3),
    line(x + size / 2, y - size / 2, x - size / 2, y + size / 2, tone, 3),
  ].join('');
}

function check({ x, y, size = 14, tone = PALETTE.good }) {
  return path(`M ${x - size / 2} ${y} L ${x - size / 6} ${y + size / 2.4} L ${x + size / 2} ${y - size / 2}`, 'none', tone, 3.5);
}

/** Assemblage final : scène complète 400x200. */
function scene({ dark = false, children }) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CANVAS.width} ${CANVAS.height}" width="${CANVAS.width}" height="${CANVAS.height}">`,
    room({ dark }),
    children,
    '</svg>',
  ].join('\n');
}

export {
  rect, circle, ellipse, line, path, room, urinal, outOfOrder, partition,
  stall, person, lamp, sparkle, drop, cross, check, scene, PALETTE as P,
};