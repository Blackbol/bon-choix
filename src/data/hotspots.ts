// Genere par scripts/render-illustrations.mjs. Ne pas editer a la main.

export interface Spot {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Une zone cliquable par scene, dans l'ordre gauche -> droite des options. */
export const hotspots: Record<string, Spot[]> = {
  'scene-rangee': [
  { left: 9.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 31.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 53.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 75.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
  'scene-panne': [
  { left: 9.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 31.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 53.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 75.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
  'scene-voisin': [
  { left: 9.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 31.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 53.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 75.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
  'scene-proprete': [
  { left: 9.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 31.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 53.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 75.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
  'scene-cabine': [
  { left: 7.25, top: 4.00, width: 16.50, height: 71.00 },
  { left: 31.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 53.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 75.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
  'scene-file': [
  { left: 9.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 31.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 53.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 75.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
  'scene-partition': [
  { left: 9.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 26.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 56.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 81.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
  'scene-nocturne': [
  { left: 9.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 31.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 53.25, top: 6.00, width: 12.50, height: 69.00 },
  { left: 75.25, top: 6.00, width: 12.50, height: 69.00 },
  ],
};
