import {
  CANVAS, rect, circle, ellipse, line, path, room, urinal, outOfOrder,
  partition, stall, person, lamp, sparkle, drop, cross, check, scene, P,
} from './kit.mjs';

/** Zones cliquables par scene, dans l'ordre gauche -> droite des options.
 *  `x` est le centre de la cible dans le repere 400x200 ; `kind: 'stall'`
 *  elargit la zone a la taille d'une cabine. */
export const hotspots = {
  'scene-rangee': [{ x: 70 }, { x: 150 }, { x: 230 }, { x: 320 }],
  'scene-panne': [{ x: 80 }, { x: 180 }, { x: 280 }, { x: 355 }],
  'scene-voisin': [{ x: 70 }, { x: 160 }, { x: 250 }, { x: 340 }],
  'scene-proprete': [{ x: 80 }, { x: 175 }, { x: 280 }, { x: 355 }],
  'scene-cabine': [{ x: 70, kind: 'stall' }, { x: 190 }, { x: 270 }, { x: 350 }],
  'scene-file': [{ x: 70 }, { x: 150 }, { x: 250 }, { x: 340 }],
  'scene-partition': [{ x: 90 }, { x: 140 }, { x: 290 }, { x: 355 }],
  'scene-nocturne': [{ x: 90 }, { x: 200 }, { x: 280 }, { x: 355 }],
};

/** Quatre urinoirs alignes, une porte a l'entree. */
export const sceneRangee = scene({
  children: [
    rect(6, 44, 22, 100, P.wallDeep, 3, `stroke="${P.ink}" stroke-width="1.6"`),
    circle(24, 96, 2.4, P.ink),
    urinal({ x: 70, state: 'clean' }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 230, state: 'clean' }),
    urinal({ x: 320, state: 'clean' }),
  ],
});

/** Un urinoir barre d'un panneau, les autres libres. */
export const scenePanne = scene({
  children: [
    rect(352, 40, 38, 104, P.wallDeep, 3, `stroke="${P.ink}" stroke-width="1.6"`),
    urinal({ x: 80, state: 'blocked' }),
    outOfOrder({ x: 80, y: 58 }),
    urinal({ x: 180, state: 'clean' }),
    urinal({ x: 280, state: 'clean' }),
    urinal({ x: 355, state: 'clean' }),
  ],
});

/** Un voisin deja en place au deuxieme urinoir. */
export const sceneVoisin = scene({
  children: [
    rect(30, 42, 22, 102, P.wallDeep, 3, `stroke="${P.ink}" stroke-width="1.6"`),
    urinal({ x: 70, state: 'clean' }),
    urinal({ x: 160, state: 'clean' }),
    person({ x: 160, y: 146 }),
    urinal({ x: 250, state: 'clean' }),
    urinal({ x: 340, state: 'clean' }),
  ],
});

/** Un urinoir fissure, un entartré, deux propres. */
export const sceneProprete = scene({
  children: [
    urinal({ x: 80, state: 'cracked' }),
    urinal({ x: 175, state: 'clean' }),
    urinal({ x: 280, state: 'stained' }),
    urinal({ x: 355, state: 'clean' }),
    sparkle({ x: 355, y: 68 }),
    drop({ x: 280, y: 60, scale: 0.8 }),
  ],
});

/** Cabine libre a cote d'une rangée neglige. */
export const sceneCabine = scene({
  children: [
    stall({ x: 70, open: true }),
    urinal({ x: 190, state: 'cracked' }),
    urinal({ x: 270, state: 'stained' }),
    urinal({ x: 350, state: 'stained' }),
  ],
});

/** Une personne aux urinoirs, une autre en attente. */
export const sceneFile = scene({
  children: [
    rect(8, 40, 22, 104, P.wallDeep, 3, `stroke="${P.ink}" stroke-width="1.6"`),
    urinal({ x: 70, state: 'clean' }),
    person({ x: 70, y: 146 }),
    person({ x: 150, y: 146 }),
    urinal({ x: 250, state: 'clean' }),
    urinal({ x: 340, state: 'clean' }),
    line(196, 132, 196, 146, P.slate, 2),
    line(186, 146, 206, 146, P.slate, 2),
  ],
});

/** Deux urinoirs colles, puis un isole derriere cloison. */
export const scenePartition = scene({
  children: [
    urinal({ x: 90, state: 'clean' }),
    urinal({ x: 140, state: 'clean' }),
    partition({ x: 250 }),
    urinal({ x: 290, state: 'clean' }),
    partition({ x: 322 }),
    urinal({ x: 355, state: 'clean' }),
  ],
});

/** WC de nuit, eclairage faible pres de la porte. */
export const sceneNocturne = scene({
  dark: true,
  children: [
    lamp({ x: 96, y: 14 }),
    ellipse(96, 122, 54, 20, '#5f6b86', 'opacity="0.55"'),
    urinal({ x: 90, state: 'clean', dark: true }),
    urinal({ x: 200, state: 'clean', dark: true }),
    urinal({ x: 280, state: 'clean', dark: true }),
    urinal({ x: 355, state: 'clean', dark: true }),
    cross({ x: 358, y: 60, size: 13 }),
  ],
});

export const illustrations = {
  'scene-rangee': sceneRangee,
  'scene-panne': scenePanne,
  'scene-voisin': sceneVoisin,
  'scene-proprete': sceneProprete,
  'scene-cabine': sceneCabine,
  'scene-file': sceneFile,
  'scene-partition': scenePartition,
  'scene-nocturne': sceneNocturne,
};

export const VIEW = CANVAS;