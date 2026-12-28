/**
 * Kit d'illustrations plates pour les scènes de WC.
 * Canevas 400x200 (ratio 2:1), rendu en 1200x600.
 * Volontairement sans <text> ni police embarquee : les chiffres sont dessines
 * en tracés vectoriels, le rendu est identique partout.
 *
 * Lisibilité : les urinoirs remplissent une grande partie du cadre, chaque
 * element de situation est gros et contrasté, et la grille de carrelage reste
 * discrète pour ne pas concurrencer les formes.
 */

export const CANVAS = { width: 400, height: 200 };

/** Ligne de sol : tout ce qui touche le sol se cale sur cette hauteur. */
export const FLOOR_Y = 142;

const PALETTE = {
  wall: '#e9eef4',
  wallDeep: '#dbe3ec',
  tile: '#cfd8e3',
  floor: '#c6d0dc',
  floorDeep: '#b6c1cf',
  paper: '#f9fbfd',
  ink: '#2f3a4a',
  slate: '#7d8b9d',
  stain: '#c9a94a',
  crack: '#8e9cad',
  accent: '#2f5fc4',
  good: '#2b8552',
  bad: '#bf403c',
  warn: '#d08a2c',
  night: '#2c3446',
  nightWall: '#3d4863',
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

/**
 * Chiffre dessine en tracé, centre sur l'origine, ~26 px de haut.
 * Aucune police : le glyphe est une geometrie.
 */
function digitPath(n) {
  const glyphs = {
    1: 'M -6 -6 L 1 -12 L 1 12 M -7 12 L 8 12',
    2: 'M -8 -7 Q -8 -13 -1 -13 Q 6 -13 6 -7 Q 6 -2 -8 11 L 8 11',
    3: 'M -8 -11 Q 5 -14 5 -6 Q 5 -1 -1 -1 Q 6 -1 6 6 Q 6 13 -8 11',
    4: 'M 4 12 L 4 -12 L -9 4 L 9 4',
  };
  return glyphs[n] ?? glyphs[1];
}

/** Pastille numerotee, posee au-dessus de l'urinoir qu'elle identifie. */
function numberTag({ x, y, n, tone = PALETTE.accent, dark = false }) {
  const ring = dark ? '#8fa0bd' : '#ffffff';
  return [
    `<g transform="translate(${x} ${y})">`,
    circle(0, 0, 15, ring, `opacity="${dark ? 0.9 : 0.95}"`),
    circle(0, 0, 12.5, tone),
    path(digitPath(n), 'none', dark ? '#e8edf5' : '#ffffff', 3.4),
    '</g>',
  ].join('');
}

/** Mur, plinthe et sol. `dark` bascule sur une ambiance nuit. */
function room({ dark = false } = {}) {
  const wall = dark ? PALETTE.nightWall : PALETTE.wall;
  const floor = dark ? PALETTE.night : PALETTE.floor;
  const tile = dark ? '#333d55' : PALETTE.tile;

  const parts = [rect(0, 0, CANVAS.width, FLOOR_Y, wall, 0)];
  // Grille discrète : assez presente pour donner un mur, assez faible pour ne pas distraire.
  for (let x = 0; x <= CANVAS.width; x += 50) {
    parts.push(line(x, 0, x, FLOOR_Y, tile, 1, 'opacity="0.35"'));
  }
  for (let y = 0; y <= FLOOR_Y; y += 47) {
    parts.push(line(0, y, CANVAS.width, y, tile, 1, 'opacity="0.35"'));
  }
  // Sol avec une bande devant, pour donner de la profondeur.
  parts.push(rect(0, FLOOR_Y, CANVAS.width, CANVAS.height - FLOOR_Y, floor, 0));
  parts.push(rect(0, FLOOR_Y, CANVAS.width, 5, dark ? '#232b3b' : PALETTE.floorDeep, 0));
  parts.push(rect(0, 178, CANVAS.width, 22, dark ? '#232b3b' : PALETTE.floorDeep, 0, 'opacity="0.5"'));
  return parts.join('');
}

/**
 * Un urinoir mural, assez grand pour se lire d'un coup d'oeil.
 * Origine au bas de l'appareil (cale sur le sol).
 * `state` : clean | stained | cracked | blocked
 */
function urinal({ x, y = FLOOR_Y, scale = 1, state = 'clean', dark = false }) {
  // Nuit : porcelaine claire, sinon l'appareil se fond dans le mur et ne se lit pas.
  const porcelain = dark ? '#a3b0cc' : '#ffffff';
  const basin = dark ? '#5d6a86' : PALETTE.wall;
  const basinDeep = dark ? '#4a5670' : '#c3cedd';
  const ink = dark ? '#232b3b' : PALETTE.ink;

  const parts = [
    // ombre au sol, pour ancrer l'appareil
    ellipse(0, 4, 26, 5, dark ? '#1f2634' : PALETTE.floorDeep, 'opacity="0.55"'),
    // tube de chasse
    rect(-4, -96, 8, 16, dark ? '#5d6a86' : PALETTE.slate, 3),
    rect(-9, -100, 18, 6, dark ? '#5d6a86' : PALETTE.slate, 3),
    // corps : porcelaine haute et arrondie
    rect(-25, -84, 50, 84, porcelain, 14, `stroke="${ink}" stroke-width="2.4"`),
    // cuve intérieure, l'ouvert oeil qui dit « urinoir »
    ellipse(0, -56, 16, 24, basin, `stroke="${ink}" stroke-width="2"`),
    ellipse(0, -56, 9, 15, basinDeep),
    // bord avant
    path('M -25 -30 Q 0 -22 25 -30', 'none', ink, 1.8, 'opacity="0.55"'),
  ];

  if (state === 'stained') {
    parts.push(ellipse(-7, -48, 6, 9, PALETTE.stain, 'opacity="0.9"'));
    parts.push(ellipse(8, -66, 5, 6, PALETTE.stain, 'opacity="0.75"'));
    parts.push(ellipse(4, -34, 4, 5, PALETTE.stain, 'opacity="0.7"'));
    parts.push(ellipse(-12, -70, 3.5, 4, PALETTE.stain, 'opacity="0.6"'));
  }

  if (state === 'cracked') {
    parts.push(path('M -14 -78 L -6 -60 L -11 -46 L -3 -30', 'none', PALETTE.crack, 2.2));
    parts.push(path('M 10 -70 L 15 -54', 'none', PALETTE.crack, 2));
    parts.push(path('M 12 -50 L 17 -38', 'none', PALETTE.crack, 1.8));
  }

  if (state === 'blocked') {
    // appareil sourd : pas de cuve luisante, trace morne
    parts.push(rect(-25, -84, 50, 84, dark ? '#6b7894' : '#e4e9f0', 14, `stroke="${ink}" stroke-width="2.4"`));
    parts.push(ellipse(0, -56, 16, 24, dark ? '#4a5670' : '#ccd5e1', `stroke="${ink}" stroke-width="2"`));
  }

  return `<g transform="translate(${x} ${y}) scale(${scale})">${parts.join('')}</g>`;
}

/** Panneau « indisponible » : cadre, croix rouge, ruban. Grosse cible visuelle. */
function outOfOrder({ x, y = 52, scale = 1, dark = false }) {
  const ink = dark ? '#232b3b' : PALETTE.ink;
  const tone = dark ? '#e0625d' : PALETTE.bad;
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    rect(-26, -18, 52, 36, dark ? '#4a5670' : PALETTE.paper, 5, `stroke="${ink}" stroke-width="2.4"`),
    line(-15, -9, 15, 9, tone, 4),
    line(15, -9, -15, 9, tone, 4),
    '</g>',
  ].join('');
}

/** Cloison de séparation entre deux urinoirs. */
function partition({ x, y = FLOOR_Y, height = 70, dark = false }) {
  const fill = dark ? '#4a5670' : PALETTE.wallDeep;
  const ink = dark ? '#232b3b' : PALETTE.slate;
  return [
    rect(x - 3, y - height, 6, height, fill, 3, `stroke="${ink}" stroke-width="1.8"`),
    rect(x - 5, y - height - 4, 10, 5, fill, 2, `stroke="${ink}" stroke-width="1.4"`),
  ].join('');
}

/** Cabine : cimise, porte, et une cuvette visible quand elle est ouverte. */
function stall({ x, y = FLOOR_Y, width = 66, height = 118, open = false, dark = false }) {
  const wallFill = dark ? '#4a5670' : PALETTE.wallDeep;
  const door = dark ? '#5d6a86' : PALETTE.paper;
  const ink = dark ? '#232b3b' : PALETTE.ink;
  const parts = [
    rect(x - width / 2, y - height, width, height, wallFill, 3, `stroke="${ink}" stroke-width="2.4"`),
  ];
  if (open) {
    // interieur : cuvette lisible
    parts.push(rect(x - width / 2 + 8, y - height + 14, width - 16, height - 22, dark ? '#2c3446' : '#eef2f7', 3));
    parts.push(ellipse(x, y - 34, 14, 18, dark ? '#4a5670' : '#ffffff', `stroke="${ink}" stroke-width="2"`));
    parts.push(ellipse(x, y - 36, 8, 11, dark ? '#333d55' : '#c3cedd'));
    parts.push(rect(x - 12, y - 66, 24, 16, dark ? '#5d6a86' : PALETTE.tile, 3, `stroke="${ink}" stroke-width="1.6"`));
    // vantail entrouvert, de bord
    parts.push(rect(x + width / 2 - 7, y - height + 10, 9, height - 20, door, 2, `stroke="${ink}" stroke-width="2"`));
  } else {
    parts.push(rect(x - width / 2 + 7, y - height + 10, width - 14, height - 20, door, 3, `stroke="${ink}" stroke-width="2"`));
    parts.push(circle(x + width / 2 - 13, y - height / 2, 3, ink));
    // barre de verrou
    parts.push(rect(x - width / 2 + 12, y - height / 2 - 3, 16, 6, dark ? '#8fa0bd' : PALETTE.slate, 3));
  }
  return `<g>${parts.join('')}</g>`;
}

/** Personne simplifiée, de dos, assez grande pour être lue immédiatement. */
function person({ x, y = FLOOR_Y, scale = 1, tone = PALETTE.slate, head = PALETTE.ink, dark = false }) {
  const body = dark ? '#66739a' : tone;
  const skin = dark ? '#4a5670' : head;
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    ellipse(0, 3, 16, 4, dark ? '#1f2634' : PALETTE.floorDeep, 'opacity="0.5"'),
    circle(0, -74, 11, skin),
    path('M -15 -62 Q -18 -34 -14 -12 L 14 -12 Q 18 -34 15 -62 Z', body, body, 1),
    rect(-13, -12, 9, 26, body, 4),
    rect(4, -12, 9, 26, body, 4),
    '</g>',
  ].join('');
}

/** Ampoule au plafond, pour les scènes de nuit. */
function lamp({ x, y = 16, on = true }) {
  const tone = on ? '#f4dc94' : PALETTE.slate;
  return [
    line(x, 0, x, y - 9, PALETTE.slate, 2),
    circle(x, y, 9, tone, on ? 'opacity="0.95"' : 'opacity="0.5"'),
    on ? circle(x, y, 18, tone, 'opacity="0.16"') : '',
  ].join('');
}

/** Étoile de propreté. */
function sparkle({ x, y, scale = 1, tone = PALETTE.accent }) {
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    path('M 0 -9 L 2 -2 L 9 0 L 2 2 L 0 9 L -2 2 L -9 0 L -2 -2 Z', tone, tone, 0.8),
    '</g>',
  ].join('');
}

function drop({ x, y, scale = 1, tone = PALETTE.accent }) {
  return [
    `<g transform="translate(${x} ${y}) scale(${scale})">`,
    path('M 0 -8 Q 5 0 0 5 Q -5 0 0 -8 Z', tone, tone, 0.8),
    '</g>',
  ].join('');
}

function cross({ x, y, size = 14, tone = PALETTE.bad }) {
  return [
    line(x - size / 2, y - size / 2, x + size / 2, y + size / 2, tone, 3.4),
    line(x + size / 2, y - size / 2, x - size / 2, y + size / 2, tone, 3.4),
  ].join('');
}

function check({ x, y, size = 16, tone = PALETTE.good }) {
  return path(
    `M ${x - size / 2} ${y} L ${x - size / 6} ${y + size / 2.4} L ${x + size / 2} ${y - size / 2}`,
    'none',
    tone,
    4,
  );
}

/**
 * Assemblage final : scène complète 400x200.
 * `children` peut être une chaîne ou un tableau de morceaux : sans cette
 * normalisation, un tableau passe par String() et se retrouve joint par des
 * virgules, ce que le rendu SVG ignore silencieusement.
 */
function scene({ dark = false, children }) {
  const body = Array.isArray(children) ? children.join('') : children;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CANVAS.width} ${CANVAS.height}" width="${CANVAS.width}" height="${CANVAS.height}">`,
    room({ dark }),
    body,
    '</svg>',
  ].join('\n');
}

export {
  rect, circle, ellipse, line, path, digitPath, numberTag, room, urinal, outOfOrder,
  partition, stall, person, lamp, sparkle, drop, cross, check, scene, PALETTE as P,
};