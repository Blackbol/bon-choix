/** Types des définitions de scènes, pour que les tests TypeScript puissent les importer. */

export interface Hotspot {
  /** Centre de l'appareil, dans le repère 400x200. */
  x: number;
  /** `stall` élargit la zone à la taille d'une cabine. */
  kind?: 'stall';
}

export const hotspots: Record<string, Hotspot[]>;

export const sceneRangee: string;
export const scenePanne: string;
export const sceneVoisin: string;
export const sceneProprete: string;
export const sceneCabine: string;
export const sceneFile: string;
export const scenePartition: string;
export const sceneNocturne: string;

export const illustrations: Record<string, string>;

export const VIEW: { width: number; height: number };