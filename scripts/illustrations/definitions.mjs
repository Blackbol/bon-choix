import {
  rect, circle, line, path, figure, register, shelf, bubble, clock,
  arrow, cross, check, bike, car, scene, P,
} from './kit.mjs';

/** Chaque entrée produit un SVG string, clé = id d'option dans src/data/quiz.ts. */
export const illustrations = {
  // --- Caisse express ---
  'caisse-rapide': scene({
    tint: '#eef2f7',
    children: [
      register({ x: 90, y: 118, width: 60, tone: P.paper, screen: P.good }),
      register({ x: 175, y: 118, width: 60, tone: P.paper, screen: P.slate, open: false }),
      figure({ x: 45, tone: P.accent }),
      figure({ x: 140, tone: P.slate }),
      arrow({ x1: 45, y1: 70, x2: 88, y2: 100, tone: P.good, dashed: true }),
      check({ x: 90, y: 60 }),
    ],
  }),
  'caisse-ouverte': scene({
    tint: '#eef2f7',
    children: [
      register({ x: 160, y: 118, width: 60, tone: P.paper, screen: P.good }),
      figure({ x: 70, tone: P.slate }),
      bubble({ x: 200, y: 60, w: 60, h: 26, tone: P.warn }),
      cross({ x: 240, y: 100 }),
    ],
  }),
  'caisse-grande': scene({
    tint: '#eef2f7',
    children: [
      register({ x: 160, y: 112, width: 110, tone: P.paper, screen: P.slate }),
      figure({ x: 60, tone: P.slate }),
      figure({ x: 90, tone: P.slate }),
      figure({ x: 250, tone: P.slate }),
      clock({ x: 280, y: 55, r: 16, tone: P.warn, hand: 'right' }),
    ],
  }),
  'caisse-self': scene({
    tint: '#eef2f7',
    children: [
      rect(140, 100, 40, 54, P.paper, 6),
      rect(146, 108, 28, 20, P.accent, 3),
      figure({ x: 80, tone: P.slate }),
      bubble({ x: 210, y: 70, w: 54, h: 26, tone: P.paper }),
      cross({ x: 250, y: 120 }),
    ],
  }),

  // --- Rayon ---
  'etagerie': scene({
    tint: '#f5f7fb',
    children: [
      shelf({ x: 100, y: 60, width: 100, rows: 3 }),
      rect(210, 60, 70, 90, P.paper, 6),
      line(220, 78, 270, 78, P.slate, 3),
      line(220, 96, 262, 96, P.slate, 3),
      line(220, 114, 270, 114, P.slate, 3),
      figure({ x: 190, tone: P.accent }),
      check({ x: 245, y: 40 }),
    ],
  }),
  'employe': scene({
    tint: '#f5f7fb',
    children: [
      shelf({ x: 100, y: 60, width: 100, rows: 3 }),
      figure({ x: 210, tone: P.accent }),
      rect(197, 116, 26, 10, P.warn, 3),
      bubble({ x: 260, y: 70, w: 46, h: 24, tone: P.paper }),
    ],
  }),
  'autre-marque': scene({
    tint: '#f5f7fb',
    children: [
      shelf({ x: 100, y: 60, width: 100, rows: 3 }),
      rect(225, 80, 44, 60, P.warn, 6),
      figure({ x: 190, tone: P.accent }),
      arrow({ x1: 190, y1: 130, x2: 235, y2: 120, tone: P.warn }),
    ],
  }),
  'attendre': scene({
    tint: '#f5f7fb',
    children: [
      shelf({ x: 100, y: 60, width: 100, rows: 3 }),
      figure({ x: 200, tone: P.slate }),
      clock({ x: 250, y: 60, r: 18, tone: P.bad, hand: 'right' }),
      cross({ x: 200, y: 40 }),
    ],
  }),

  // --- Restaurant ---
  'table-cuisine': scene({
    tint: '#fdf6ee',
    children: [
      rect(40, 110, 100, 10, P.slate, 4),
      rect(80, 120, 12, 30, P.slate, 3),
      figure({ x: 60, tone: P.accent }),
      figure({ x: 115, tone: P.accent }),
      rect(220, 70, 60, 80, P.slate, 6),
      circle(250, 110, 14, P.warn),
      path('M 235 70 q 15 -20 30 0', 'none', P.warn, 3),
    ],
  }),
  'attente-table': scene({
    tint: '#fdf6ee',
    children: [
      rect(40, 110, 100, 10, P.slate, 4),
      figure({ x: 70, tone: P.accent }),
      clock({ x: 200, y: 60, r: 18, tone: P.warn, hand: 'right' }),
      figure({ x: 250, tone: P.slate }),
      bubble({ x: 250, y: 105, w: 40, h: 22, tone: P.paper }),
    ],
  }),
  'negocier': scene({
    tint: '#fdf6ee',
    children: [
      rect(40, 110, 90, 10, P.slate, 4),
      figure({ x: 65, tone: P.accent }),
      bubble({ x: 130, y: 70, w: 56, h: 26, tone: P.good }),
      figure({ x: 235, tone: P.slate }),
      rect(215, 118, 40, 8, P.good, 4),
      check({ x: 235, y: 50 }),
    ],
  }),
  'pleurnicher': scene({
    tint: '#fdf6ee',
    children: [
      rect(40, 110, 90, 10, P.slate, 4),
      figure({ x: 65, tone: P.accent }),
      bubble({ x: 140, y: 60, w: 70, h: 30, tone: P.bad }),
      cross({ x: 140, y: 60, size: 14 }),
      figure({ x: 235, tone: P.slate }),
      figure({ x: 270, tone: P.slate }),
    ],
  }),

  // --- Files ---
  'file-gauche': scene({
    tint: '#eef2f7',
    children: [
      figure({ x: 70, tone: P.accent }),
      figure({ x: 105, tone: P.slate }),
      figure({ x: 140, tone: P.slate }),
      rect(210, 110, 70, 44, P.paper, 6),
      rect(220, 120, 24, 24, P.warn, 3),
      arrow({ x1: 70, y1: 70, x2: 215, y2: 100, tone: P.warn, dashed: true }),
    ],
  }),
  'file-droite': scene({
    tint: '#eef2f7',
    children: [
      figure({ x: 70, tone: P.accent }),
      figure({ x: 110, tone: P.slate }),
      figure({ x: 150, tone: P.good }),
      rect(225, 110, 60, 44, P.paper, 6),
      check({ x: 150, y: 60 }),
      arrow({ x1: 150, y1: 78, x2: 228, y2: 104, tone: P.good, dashed: true }),
    ],
  }),
  'file-milieu': scene({
    tint: '#eef2f7',
    children: [
      figure({ x: 60, tone: P.slate }),
      figure({ x: 95, tone: P.slate }),
      figure({ x: 160, tone: P.accent }),
      figure({ x: 195, tone: P.slate }),
      rect(240, 110, 50, 44, P.paper, 6),
      arrow({ x1: 160, y1: 70, x2: 240, y2: 104, tone: P.slate, dashed: true }),
    ],
  }),
  'file-changeante': scene({
    tint: '#eef2f7',
    children: [
      figure({ x: 60, tone: P.accent }),
      figure({ x: 110, tone: P.slate }),
      arrow({ x1: 60, y1: 60, x2: 130, y2: 60, tone: P.bad }),
      arrow({ x1: 130, y1: 80, x2: 60, y2: 80, tone: P.bad }),
      cross({ x: 200, y: 100, size: 18 }),
      rect(230, 110, 50, 44, P.paper, 6),
    ],
  }),

  // --- Ascenseur ---
  'ascenseur-pousser': scene({
    tint: '#eef2f7',
    children: [
      rect(30, 40, 120, 130, P.paper, 6),
      figure({ x: 60, tone: P.slate }),
      figure({ x: 95, tone: P.slate }),
      figure({ x: 130, tone: P.bad }),
      arrow({ x1: 150, y1: 100, x2: 105, y2: 100, tone: P.bad }),
      rect(200, 60, 80, 110, P.slate, 6),
      circle(240, 115, 22, P.paper),
      line(240, 115, 240, 96, P.bad, 3),
    ],
  }),
  'ascenseur-suivant': scene({
    tint: '#eef2f7',
    children: [
      rect(30, 40, 110, 130, P.paper, 6),
      figure({ x: 60, tone: P.slate }),
      figure({ x: 95, tone: P.slate }),
      rect(190, 40, 110, 130, P.paper, 6),
      figure({ x: 220, tone: P.good }),
      figure({ x: 255, tone: P.good }),
      check({ x: 240, y: 30 }),
      arrow({ x1: 140, y1: 105, x2: 188, y2: 105, tone: P.good, dashed: true }),
    ],
  }),
  'ascenseur-boutons': scene({
    tint: '#eef2f7',
    children: [
      rect(40, 40, 130, 130, P.paper, 6),
      figure({ x: 75, tone: P.slate }),
      figure({ x: 115, tone: P.slate }),
      rect(200, 60, 44, 100, P.slate, 6),
      [0, 1, 2, 3].map((i) => circle(222, 78 + i * 22, 7, i === 2 ? P.bad : P.paper)).join(''),
      clock({ x: 280, y: 60, r: 16, tone: P.bad, hand: 'right' }),
    ],
  }),
  'ascenseur-escalier': scene({
    tint: '#eef2f7',
    children: [
      rect(30, 40, 90, 130, P.paper, 6),
      figure({ x: 65, tone: P.slate }),
      [0, 1, 2, 3, 4].map((i) => rect(150 + i * 24, 150 - i * 20, 24, 12, P.floor, 2)).join(''),
      figure({ x: 250, y: 90, tone: P.good }),
      check({ x: 250, y: 40 }),
    ],
  }),

  // --- Café ---
  'cafe-presser': scene({
    tint: '#fbf7f2',
    children: [
      rect(200, 90, 80, 60, P.slate, 6),
      figure({ x: 70, tone: P.accent }),
      figure({ x: 130, tone: P.warn }),
      arrow({ x1: 70, y1: 70, x2: 128, y2: 90, tone: P.bad }),
      bubble({ x: 130, y: 55, w: 50, h: 24, tone: P.bad }),
    ],
  }),
  'cafe-patienter': scene({
    tint: '#fbf7f2',
    children: [
      rect(200, 90, 80, 60, P.slate, 6),
      figure({ x: 70, tone: P.accent }),
      figure({ x: 125, tone: P.warn }),
      clock({ x: 265, y: 55, r: 16, tone: P.good, hand: 'right' }),
      check({ x: 70, y: 55 }),
    ],
  }),
  'cafe-passage': scene({
    tint: '#fbf7f2',
    children: [
      rect(200, 90, 80, 60, P.slate, 6),
      figure({ x: 70, tone: P.accent }),
      figure({ x: 125, tone: P.warn }),
      arrow({ x1: 60, y1: 130, x2: 195, y2: 130, tone: P.bad }),
      cross({ x: 130, y: 105, size: 16 }),
    ],
  }),
  'cafe-voix': scene({
    tint: '#fbf7f2',
    children: [
      rect(200, 90, 80, 60, P.slate, 6),
      figure({ x: 70, tone: P.accent }),
      figure({ x: 125, tone: P.warn }),
      bubble({ x: 150, y: 60, w: 60, h: 26, tone: P.warn }),
      path('M 250 60 q 10 -14 20 0', 'none', P.warn, 3),
    ],
  }),

  // --- Vélos ---
  'velo-panier': scene({
    tint: '#f0f5f3',
    children: [
      bike({ x: 110, y: 150, scale: 1.1, basket: true }),
      path('M 230 40 q 12 18 0 30', 'none', P.accent, 3),
      path('M 255 35 q 14 20 0 34', 'none', P.accent, 3),
      check({ x: 110, y: 60 }),
    ],
  }),
  'velo-sans': scene({
    tint: '#f0f5f3',
    children: [
      bike({ x: 110, y: 150, scale: 1.1, basket: false }),
      rect(210, 120, 60, 20, P.slate, 6),
      path('M 240 40 q 12 18 0 30', 'none', P.accent, 3),
    ],
  }),
  'velo-deux': scene({
    tint: '#f0f5f3',
    children: [
      bike({ x: 90, y: 155, scale: 0.85, basket: true }),
      bike({ x: 200, y: 155, scale: 0.85, basket: true }),
      cross({ x: 150, y: 60, size: 18 }),
      path('M 250 45 q 12 18 0 30', 'none', P.accent, 3),
    ],
  }),
  'velo-attendre': scene({
    tint: '#f0f5f3',
    children: [
      bike({ x: 100, y: 155, scale: 1, basket: false }),
      figure({ x: 220, tone: P.slate }),
      clock({ x: 220, y: 60, r: 18, tone: P.warn, hand: 'right' }),
      path('M 250 45 q 12 18 0 30', 'none', P.accent, 3),
      path('M 60 50 q 12 18 0 30', 'none', P.accent, 3),
    ],
  }),

  // --- Parking ---
  'parking-entree': scene({
    tint: '#eef2f7',
    children: [
      rect(20, 60, 70, 90, P.paper, 6),
      rect(30, 70, 50, 30, P.accent, 3),
      car({ x: 130, y: 150, scale: 0.9, tone: P.accent }),
      figure({ x: 240, tone: P.slate }),
      arrow({ x1: 130, y1: 100, x2: 92, y2: 100, tone: P.warn, dashed: true }),
    ],
  }),
  'parking-fond': scene({
    tint: '#fdf8ee',
    children: [
      circle(270, 45, 20, P.warn),
      car({ x: 160, y: 150, scale: 0.9, tone: P.slate }),
      figure({ x: 60, tone: P.slate }),
      path('M 40 60 l 14 0 M 47 53 l 0 14', 'none', P.warn, 3),
      cross({ x: 160, y: 60, size: 16 }),
    ],
  }),
  'parking-large': scene({
    tint: '#eef2f7',
    children: [
      rect(60, 90, 200, 70, P.paper, 6),
      line(60, 125, 260, 125, P.slate, 2, 'stroke-dasharray="10 8"'),
      car({ x: 110, y: 145, scale: 0.8, tone: P.good }),
      car({ x: 215, y: 145, scale: 0.8, tone: P.slate }),
      check({ x: 160, y: 60 }),
    ],
  }),
  'parking-double': scene({
    tint: '#eef2f7',
    children: [
      car({ x: 110, y: 150, scale: 0.85, tone: P.bad }),
      car({ x: 110, y: 110, scale: 0.85, tone: P.warn }),
      cross({ x: 210, y: 100, size: 18 }),
      figure({ x: 255, tone: P.slate }),
      clock({ x: 255, y: 60, r: 16, tone: P.bad, hand: 'right' }),
    ],
  }),
};