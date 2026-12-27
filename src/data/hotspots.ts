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
  { left: 11.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 31.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 51.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 73.75, top: 24.00, width: 12.50, height: 51.00 },
  ],
  'scene-panne': [
  { left: 13.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 38.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 63.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 82.50, top: 24.00, width: 12.50, height: 51.00 },
  ],
  'scene-voisin': [
  { left: 11.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 33.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 56.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 78.75, top: 24.00, width: 12.50, height: 51.00 },
  ],
  'scene-proprete': [
  { left: 13.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 37.50, top: 24.00, width: 12.50, height: 51.00 },
  { left: 63.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 82.50, top: 24.00, width: 12.50, height: 51.00 },
  ],
  'scene-cabine': [
  { left: 10.00, top: 23.00, width: 15.00, height: 52.00 },
  { left: 41.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 61.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 81.25, top: 24.00, width: 12.50, height: 51.00 },
  ],
  'scene-file': [
  { left: 11.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 31.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 56.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 78.75, top: 24.00, width: 12.50, height: 51.00 },
  ],
  'scene-partition': [
  { left: 16.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 28.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 66.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 82.50, top: 24.00, width: 12.50, height: 51.00 },
  ],
  'scene-nocturne': [
  { left: 16.25, top: 24.00, width: 12.50, height: 51.00 },
  { left: 43.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 63.75, top: 24.00, width: 12.50, height: 51.00 },
  { left: 82.50, top: 24.00, width: 12.50, height: 51.00 },
  ],
};
