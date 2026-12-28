/** Types du kit d'illustrations, pour que les tests TypeScript puissent l'importer. */

export interface Canvas {
  width: number;
  height: number;
}

export interface Palette {
  wall: string;
  wallDeep: string;
  tile: string;
  floor: string;
  floorDeep: string;
  paper: string;
  ink: string;
  slate: string;
  stain: string;
  crack: string;
  accent: string;
  good: string;
  bad: string;
  warn: string;
  night: string;
  nightWall: string;
}

export interface NumberTagOptions {
  x: number;
  y: number;
  n: number;
  tone?: string;
  dark?: boolean;
}

export interface UrinalOptions {
  x: number;
  y?: number;
  scale?: number;
  state?: 'clean' | 'stained' | 'cracked' | 'blocked';
  dark?: boolean;
}

export interface SceneOptions {
  dark?: boolean;
  children: string | string[];
}

export const CANVAS: Canvas;
export const FLOOR_Y: number;
export const PALETTE: Palette;
export { PALETTE as P };

export function rect(x: number, y: number, w: number, h: number, fill: string, rx?: number, extra?: string): string;
export function circle(cx: number, cy: number, r: number, fill: string, extra?: string): string;
export function ellipse(cx: number, cy: number, rx: number, ry: number, fill: string, extra?: string): string;
export function line(x1: number, y1: number, x2: number, y2: number, stroke: string, width?: number, extra?: string): string;
export function path(d: string, fill?: string, stroke?: string, width?: number, extra?: string): string;
export function digitPath(n: number): string;
export function numberTag(options: NumberTagOptions): string;
export function room(options?: { dark?: boolean }): string;
export function urinal(options: UrinalOptions): string;
export function outOfOrder(options: { x: number; y?: number; scale?: number; dark?: boolean }): string;
export function partition(options: { x: number; y?: number; height?: number; dark?: boolean }): string;
export function stall(options: { x: number; y?: number; width?: number; height?: number; open?: boolean; dark?: boolean }): string;
export function person(options: { x: number; y?: number; scale?: number; tone?: string; head?: string; dark?: boolean }): string;
export function lamp(options: { x: number; y?: number; on?: boolean }): string;
export function sparkle(options: { x: number; y: number; scale?: number; tone?: string }): string;
export function drop(options: { x: number; y: number; scale?: number; tone?: string }): string;
export function cross(options: { x: number; y: number; size?: number; tone?: string }): string;
export function check(options: { x: number; y: number; size?: number; tone?: string }): string;
export function scene(options: SceneOptions): string;