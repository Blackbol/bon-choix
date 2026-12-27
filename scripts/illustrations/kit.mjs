/**
 * Petit kit d'illustrations plates. Chaque primitive renvoie du SVG.
 * Volontairement sans <text> : pas de dépendance aux polices, rendu identique partout.
 */

export const CANVAS = { width: 320, height: 200 };

const PALETTE = {
  wall: '#eef2f7',
  floor: '#dbe3ec',
  ink: '#334155',
  slate: '#94a3b8',
  accent: '#2563eb',
  good: '#16a34a',
  bad: '#dc2626',
  warn: '#f59e0b',
  paper: '#f8fafc',
};

export { PALETTE };

function rect(x, y, w, h, fill, rx = 6, extra = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
}

function circle(cx, cy, r, fill, extra = '') {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
}

function line(x1, y1, x2, y2, stroke, width = 3, extra = '') {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
}

function path(d, fill = 'none', stroke = PALETTE.ink, width = 3, extra = '') {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
}

/** Une personne simplifiée : tête, corps, jambes. `tone` colore le corps. */
function figure({ x, y = 150, scale = 1, tone = PALETTE.slate, head = PALETTE.ink }) {
  const s = scale;
  return [
    `<g transform="translate(${x} ${y}) scale(${s})">`,
    circle(0, -46, 11, head),
    rect(-13, -34, 26, 30, tone, 10),
    rect(-11, -4, 8, 20, tone, 4),
    rect(3, -4, 8, 20, tone, 4),
    '</g>',
  ].join('');
}

/** Une caisse : comptoir, écran, bandeau au-dessus. */
function register({ x, y = 120, width = 64, tone = PALETTE.paper, screen = PALETTE.slate, open = true }) {
  const parts = [
    rect(x - width / 2, y, width, 34, tone, 6),
    rect(x - 16, y - 16, 32, 18, screen, 4),
  ];
  if (!open) parts.push(line(x - 22, y + 16, x + 22, y + 16, PALETTE.bad, 4));
  return `<g>${parts.join('')}</g>`;
}

/** Rayonnage : étagère avec quelques articles. */
function shelf({ x, y = 70, width = 90, rows = 3, goods = PALETTE.accent }) {
  const parts = [];
  const rowH = 26;
  parts.push(rect(x - width / 2, y - 8, width, rows * rowH + 8, PALETTE.paper, 6));
  for (let r = 0; r < rows; r += 1) {
    const rowY = y + r * rowH;
    parts.push(line(x - width / 2 + 4, rowY + rowH - 4, x + width / 2 - 4, rowY + rowH - 4, PALETTE.floor, 3));
    for (let c = 0; c < 4; c += 1) {
      const gx = x - width / 2 + 10 + c * ((width - 20) / 4);
      parts.push(rect(gx, rowY + 2, 12, rowH - 10, c % 2 === 0 ? goods : PALETTE.slate, 3));
    }
  }
  return `<g>${parts.join('')}</g>`;
}

/** Voile de dialogue. `tone` indique la couleur du bulle. */
function bubble({ x, y, w = 46, h = 26, tone = PALETTE.paper, tail = 'left' }) {
  const tailX = tail === 'left' ? x - w / 2 + 8 : x + w / 2 - 8;
  return [
    rect(x - w / 2, y - h / 2, w, h, tone, 10),
    `<polygon points="${tailX},${y + h / 2} ${tailX + (tail === 'left' ? -6 : 6)},${y + h / 2 + 8} ${tailX},${y + h / 2 - 2}" fill="${tone}"/>`,
  ].join('');
}

function clock({ x, y, r = 16, tone = PALETTE.accent, hand = 'right' }) {
  const tip = hand === 'right' ? [x + r * 0.6, y] : [x, y - r * 0.6];
  return [
    circle(x, y, r, PALETTE.paper),
    `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${tone}" stroke-width="3"/>`,
    line(x, y, tip[0], tip[1], tone, 3),
  ].join('');
}

function arrow({ x1, y1, x2, y2, tone = PALETTE.accent, dashed = false, width = 3 }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 9;
  const left = [x2 - len * Math.cos(angle - 0.5), y2 - len * Math.sin(angle - 0.5)];
  const right = [x2 - len * Math.cos(angle + 0.5), y2 - len * Math.sin(angle + 0.5)];
  return [
    line(x1, y1, x2, y2, tone, width, dashed ? 'stroke-dasharray="6 5"' : ''),
    `<polygon points="${x2},${y2} ${left[0]},${left[1]} ${right[0]},${right[1]}" fill="${tone}"/>`,
  ].join('');
}

function cross({ x, y, size = 12, tone = PALETTE.bad }) {
  return [
    line(x - size / 2, y - size / 2, x + size / 2, y + size / 2, tone, 3),
    line(x + size / 2, y - size / 2, x - size / 2, y + size / 2, tone, 3),
  ].join('');
}

function check({ x, y, size = 14, tone = PALETTE.good }) {
  return path(`M ${x - size / 2} ${y} L ${x - size / 6} ${y + size / 2.4} L ${x + size / 2} ${y - size / 2}`, 'none', tone, 4);
}

function bike({ x, y = 140, scale = 1, basket = false, tone = PALETTE.ink }) {
  const parts = [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    `<circle cx="-26" cy="0" r="16" fill="none" stroke="${tone}" stroke-width="4"/>`,
    `<circle cx="26" cy="0" r="16" fill="none" stroke="${tone}" stroke-width="4"/>`,
    path('M -26 0 L -4 -22 L 20 -22 L 26 0', 'none', tone, 4),
    line(-4, -22, 10, 0, tone, 4),
    line(20, -22, 28, -34, tone, 4),
  ];
  if (basket) parts.push(rect(22, -50, 22, 16, PALETTE.warn, 4));
  parts.push('</g>');
  return parts.join('');
}

function car({ x, y = 150, scale = 1, tone = PALETTE.accent }) {
  const s = scale;
  return [
    `<g transform="translate(${x} ${y}) scale(${s})">`,
    rect(-34, -22, 68, 20, tone, 6),
    path('M -18 -22 L -12 -34 L 14 -34 L 20 -22', tone, tone, 2),
    circle(-20, 0, 7, PALETTE.ink),
    circle(20, 0, 7, PALETTE.ink),
    '</g>',
  ].join('');
}

/** Fond commun : mur, sol, ombre douce. `tint` accentue le mur. */
function scene({ tint = PALETTE.wall, children }) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CANVAS.width} ${CANVAS.height}" width="${CANVAS.width}" height="${CANVAS.height}">`,
    rect(0, 0, CANVAS.width, CANVAS.height, tint, 0),
    rect(0, 150, CANVAS.width, 50, PALETTE.floor, 0),
    children,
    '</svg>',
  ].join('\n');
}

export { rect, circle, line, path, figure, register, shelf, bubble, clock, arrow, cross, check, bike, car, scene, PALETTE as P };