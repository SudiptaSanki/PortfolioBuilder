/* Type declarations for koi-pond-engine.js (Living Background #01 — Koi Pond) */

export type KoiPondQuality = 'high' | 'medium' | 'low';
export type KoiPondFishMode = 'scatter' | 'curious';

export interface KoiPondAssets {
  bed: string;
  koi: string[] | string;
  lilyPad: string;
  mapleLeaf: string;
}

export interface KoiPondOptions {
  assets?: Partial<KoiPondAssets> | null;
  /** Simulation speed multiplier. 0.5 / 1 / 2 are the demo presets. @default 1 */
  speed?: number;
  /** Pointer + touch ripples & fish reactions. @default true */
  interactive?: boolean;
  /** 'scatter' — koi flee the pointer; 'curious' — koi glide toward it. @default 'scatter' */
  fishMode?: KoiPondFishMode;
  /** Number of koi on the pond (1–12). @default 6 */
  fishCount?: number;
  /** Sunlight pools & shafts multiplier, 0–1.5. @default 1 */
  sunlight?: number;
  /** Freeze the simulation on the current frame. @default false */
  paused?: boolean;
  /** Render quality preset. @default 'high' */
  quality?: KoiPondQuality;
  /** 'auto' honours prefers-reduced-motion with a calm, slow pond. @default 'auto' */
  reducedMotion?: 'auto' | 'off';
  /** Deterministic scene seed. @default 20261227 */
  seed?: number;
  onReady?: (pond: KoiPondController) => void;
}

export interface KoiPondOptionsState {
  speed: number;
  interactive: boolean;
  fishMode: KoiPondFishMode;
  fishCount: number;
  sunlight: number;
  paused: boolean;
  quality: KoiPondQuality;
}

export interface KoiPondController {
  readonly ready: boolean;
  setOptions(next: Partial<KoiPondOptions>): void;
  getOptions(): KoiPondOptionsState;
  pause(): void;
  play(): void;
  setPaused(paused: boolean): void;
  /** Spawn a multi-ring splash burst at viewport CSS coordinates (relative to the container). */
  splash(x: number, y: number): void;
  /** Feed pointer movement programmatically (e.g. from a custom cursor). */
  pointerMove(x: number, y: number): void;
  resize(): void;
  getState(): Record<string, unknown>;
  destroy(): void;
}

export function createKoiPond(container: HTMLElement, options?: KoiPondOptions): KoiPondController;

export interface KoiPondRock {
  x: number;
  y: number;
  r: number;
  i: number;
  shaft: number;
}

export const ROCKS: ReadonlyArray<KoiPondRock>;
