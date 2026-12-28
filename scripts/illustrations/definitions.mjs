import {
  rect, circle, ellipse, line, path, numberTag, urinal, outOfOrder,
  partition, stall, person, lamp, sparkle, drop, cross, check, scene, P,
} from './kit.mjs';

/**
 * Zones cliquables par scene, dans l'ordre gauche -> droite des options.
 * `x` est le centre de l'urinoir dans le repere 400x200 ; `kind: 'stall'`
 * elargit la zone a la taille d'une cabine.
 *
 * Chaque urinoir porte la pastille numerotee correspondante : l'image dit
 * seule quel choix elle propose, sans lire la legendre.
 */
export const hotspots = {
  'scene-rangee': [{ x: 62 }, { x: 150 }, { x: 238 }, { x: 326 }],
  'scene-panne': [{ x: 62 }, { x: 150 }, { x: 238 }, { x: 326 }],
  'scene-voisin': [{ x: 62 }, { x: 150 }, { x: 238 }, { x: 326 }],
  'scene-proprete': [{ x: 62 }, { x: 150 }, { x: 238 }, { x: 326 }],
  'scene-cabine': [{ x: 62, kind: 'stall' }, { x: 150 }, { x: 238 }, { x: 326 }],
  'scene-file': [{ x: 62 }, { x: 150 }, { x: 238 }, { x: 326 }],
  'scene-partition': [{ x: 62 }, { x: 130 }, { x: 250 }, { x: 350 }],
  'scene-nocturne': [{ x: 62 }, { x: 150 }, { x: 238 }, { x: 326 }],
};

/** Quatre urinoirs alignes, numerotes de gauche a droite. */
export const sceneRangee = scene({
  children: [
    numberTag({ x: 62, y: 28, n: 1 }),
    numberTag({ x: 150, y: 28, n: 2 }),
    numberTag({ x: 238, y: 28, n: 3 }),
    numberTag({ x: 326, y: 28, n: 4 }),
    urinal({ x: 62, state: 'clean' }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 238, state: 'clean' }),
    urinal({ x: 326, state: 'clean' }),
  ],
});

/** Le premier est hors service : panneau pose sur l'appareil. */
export const scenePanne = scene({
  children: [
    numberTag({ x: 62, y: 28, n: 1 }),
    numberTag({ x: 150, y: 28, n: 2 }),
    numberTag({ x: 238, y: 28, n: 3 }),
    numberTag({ x: 326, y: 28, n: 4 }),
    urinal({ x: 62, state: 'blocked' }),
    outOfOrder({ x: 62, y: 100 }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 238, state: 'clean' }),
    urinal({ x: 326, state: 'clean' }),
  ],
});

/** Un voisin occupe deja le deuxieme urinoir. */
export const sceneVoisin = scene({
  children: [
    numberTag({ x: 62, y: 28, n: 1 }),
    numberTag({ x: 150, y: 28, n: 2 }),
    numberTag({ x: 238, y: 28, n: 3 }),
    numberTag({ x: 326, y: 28, n: 4 }),
    urinal({ x: 62, state: 'clean' }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 238, state: 'clean' }),
    urinal({ x: 326, state: 'clean' }),
    person({ x: 150, y: 142 }),
  ],
});

/** Fissure, entartrage, propreté : l'etat se lit sur la porcelaine. */
export const sceneProprete = scene({
  children: [
    numberTag({ x: 62, y: 28, n: 1 }),
    numberTag({ x: 150, y: 28, n: 2 }),
    numberTag({ x: 238, y: 28, n: 3 }),
    numberTag({ x: 326, y: 28, n: 4 }),
    urinal({ x: 62, state: 'cracked' }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 238, state: 'stained' }),
    urinal({ x: 326, state: 'clean' }),
    sparkle({ x: 326, y: 46, scale: 1.2 }),
    drop({ x: 238, y: 60, scale: 1.1, tone: P.stain }),
  ],
});

/** Cabine libre a cote d'une rangee neglige. */
export const sceneCabine = scene({
  children: [
    stall({ x: 62, y: 142, height: 96, open: true }),
    numberTag({ x: 62, y: 24, n: 1 }),
    numberTag({ x: 150, y: 28, n: 2 }),
    numberTag({ x: 238, y: 28, n: 3 }),
    numberTag({ x: 326, y: 28, n: 4 }),
    urinal({ x: 150, state: 'cracked' }),
    urinal({ x: 238, state: 'stained' }),
    urinal({ x: 326, state: 'stained' }),
  ],
});

/** Deux urinoirs pris, un troisieme attend son tour. */
export const sceneFile = scene({
  children: [
    numberTag({ x: 62, y: 28, n: 1 }),
    numberTag({ x: 150, y: 28, n: 2 }),
    numberTag({ x: 238, y: 28, n: 3 }),
    numberTag({ x: 326, y: 28, n: 4 }),
    urinal({ x: 62, state: 'clean' }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 238, state: 'clean' }),
    urinal({ x: 326, state: 'clean' }),
    person({ x: 62, y: 142 }),
    person({ x: 150, y: 142 }),
    person({ x: 194, y: 142, scale: 0.9, tone: P.tile }),
  ],
});

/** Deux urinoirs colles, puis un isole derriere cloison. */
export const scenePartition = scene({
  children: [
    numberTag({ x: 62, y: 28, n: 1 }),
    numberTag({ x: 130, y: 28, n: 2 }),
    numberTag({ x: 250, y: 28, n: 3 }),
    numberTag({ x: 350, y: 28, n: 4 }),
    urinal({ x: 62, state: 'clean' }),
    urinal({ x: 130, state: 'clean' }),
    urinal({ x: 250, state: 'clean' }),
    urinal({ x: 350, state: 'clean' }),
    partition({ x: 190 }),
    partition({ x: 300 }),
  ],
});

/** WC de nuit : la lumiere ne porte que jusqu'au troisieme urinoir. */
export const sceneNocturne = scene({
  dark: true,
  children: [
    lamp({ x: 110, y: 18 }),
    ellipse(110, 130, 96, 26, '#4d5a78', 'opacity="0.5"'),
    numberTag({ x: 62, y: 28, n: 1, dark: true }),
    numberTag({ x: 150, y: 28, n: 2, dark: true }),
    numberTag({ x: 238, y: 28, n: 3, dark: true }),
    numberTag({ x: 326, y: 28, n: 4, dark: true }),
    urinal({ x: 62, state: 'clean', dark: true }),
    urinal({ x: 150, state: 'clean', dark: true }),
    urinal({ x: 238, state: 'clean', dark: true }),
    urinal({ x: 326, state: 'clean', dark: true }),
    cross({ x: 326, y: 100, size: 16 }),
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

export const VIEW = { width: 400, height: 200 };