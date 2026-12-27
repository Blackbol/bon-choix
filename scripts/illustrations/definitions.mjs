/**
 * Les huit scènes du quiz, dessinées en SVG plat.
 * Une scène par question, au format 2:1.
 */
import {
  scene, urinal, outOfOrder, partition, stall, person, lamp, sparkle, drop,
  cross, check, rect, circle, line, path, P,
} from './kit.mjs';

const illustrations = {};

/* 1. Quatre urinoirs alignés, tous libres. Le fond est le plus isolé. */
illustrations['scene-rangee'] = scene({
  children: [
    urinal({ x: 70, state: 'clean' }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 230, state: 'clean' }),
    urinal({ x: 320, state: 'clean' }),
    partition({ x: 110 }),
    partition({ x: 190 }),
    partition({ x: 275 }),
    // le fond est mis en avant : éclat de propreté et sol dégagé
    sparkle({ x: 320, y: 66, tone: P.accent }),
    drop({ x: 320, y: 150, tone: P.accent }),
    line(300, 176, 344, 176, P.accent, 3),
  ].join(''),
});

/* 2. Un urinoir barré d'un panneau « indisponible ». */
illustrations['scene-panne'] = scene({
  children: [
    urinal({ x: 80, state: 'clean' }),
    urinal({ x: 180, state: 'stained' }),
    urinal({ x: 280, state: 'clean' }),
    urinal({ x: 355, state: 'clean' }),
    outOfOrder({ x: 80, y: 58 }),
    cross({ x: 80, y: 118, size: 16 }),
    // la bonne prise : le suivant, signalé discrètement
    check({ x: 180, y: 62, tone: P.good }),
  ].join(''),
});

/* 3. Voisin déjà en place au milieu : le bout opposé est libre. */
illustrations['scene-voisin'] = scene({
  children: [
    urinal({ x: 70, state: 'clean' }),
    urinal({ x: 160, state: 'clean' }),
    urinal({ x: 250, state: 'clean' }),
    urinal({ x: 340, state: 'clean' }),
    person({ x: 160, y: 148, tone: P.slate }),
    // le bout opposé, libre et isolé
    check({ x: 340, y: 60, tone: P.good }),
    cross({ x: 160, y: 56, size: 14 }),
  ].join(''),
});

/* 4. Un urinoir propre, un autre entartré et fissuré. */
illustrations['scene-proprete'] = scene({
  children: [
    urinal({ x: 95, state: 'cracked' }),
    urinal({ x: 200, state: 'clean' }),
    urinal({ x: 305, state: 'stained' }),
    cross({ x: 95, y: 58, size: 15 }),
    sparkle({ x: 200, y: 62, tone: P.good }),
    cross({ x: 305, y: 58, size: 15 }),
    // flèche vers le propre, même s'il est plus loin
    path('M 60 176 Q 150 190 196 178', 'none', P.accent, 3),
  ].join(''),
});

/* 5. Cabine libre, rangée d'urinoirs négligée. */
illustrations['scene-cabine'] = scene({
  children: [
    stall({ x: 70, y: 148, open: true }),
    urinal({ x: 200, state: 'stained' }),
    urinal({ x: 285, state: 'cracked' }),
    urinal({ x: 355, state: 'stained' }),
    check({ x: 70, y: 52, tone: P.good }),
    cross({ x: 200, y: 58, size: 14 }),
    cross({ x: 285, y: 58, size: 14 }),
  ].join(''),
});

/* 6. Deux personnes attendent près de l'entrée, le fond est vide. */
illustrations['scene-file'] = scene({
  children: [
    urinal({ x: 70, state: 'clean' }),
    urinal({ x: 150, state: 'clean' }),
    urinal({ x: 250, state: 'clean' }),
    urinal({ x: 340, state: 'clean' }),
    person({ x: 70, y: 172, scale: 0.85, tone: P.slate }),
    person({ x: 150, y: 172, scale: 0.85, tone: '#a7b2c1' }),
    cross({ x: 70, y: 60, size: 14 }),
    cross({ x: 150, y: 60, size: 14 }),
    check({ x: 340, y: 60, tone: P.good }),
    path('M 200 182 Q 270 192 330 182', 'none', P.accent, 3),
  ].join(''),
});

/* 7. Deux urinoirs collés sans séparation, plus loin une cloison. */
illustrations['scene-partition'] = scene({
  children: [
    urinal({ x: 90, state: 'clean' }),
    urinal({ x: 140, state: 'clean' }),
    urinal({ x: 300, state: 'clean' }),
    partition({ x: 340, height: 58 }),
    partition({ x: 260, height: 58 }),
    cross({ x: 115, y: 60, size: 15 }),
    check({ x: 300, y: 58, tone: P.good }),
    line(88, 176, 142, 176, P.bad, 3),
  ].join(''),
});

/* 8. Nuit, lumière faible : le mieux éclairé près de la porte. */
illustrations['scene-nocturne'] = scene({
  dark: true,
  children: [
    lamp({ x: 90, y: 18, on: true }),
    urinal({ x: 90, y: 118, dark: true }),
    urinal({ x: 200, y: 118, dark: true }),
    urinal({ x: 320, y: 118, dark: true }),
    check({ x: 90, y: 62, tone: P.good }),
    cross({ x: 320, y: 62, size: 14 }),
    circle(320, 118, 26, '#2c3548', 'opacity="0.55"'),
  ].join(''),
});

export { illustrations };