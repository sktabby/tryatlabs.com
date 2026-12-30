import type { PlanetType } from '../data/types';

// ---------------------------------------------------------------------------
// Per-planet-type palettes for the textured planet spheres. All stay in the
// AI/ML cool violet→magenta→indigo family (gold/amber remains reserved for XP).
// `ringed` gives some types a tilted Saturn ring for variety.
// ---------------------------------------------------------------------------

export interface Palette {
  colors: [string, string, string]; // [highlight, mid, shadow]
  glow: string;
  ringed: boolean;
}

const PALETTES: Record<PlanetType, Palette> = {
  lesson: { colors: ['#e9d5ff', '#a855f7', '#3b0d6b'], glow: '#c084fc', ringed: false },
  practice: { colors: ['#c7d2fe', '#6366f1', '#312e81'], glow: '#a5b4fc', ringed: false },
  quiz: { colors: ['#f5d0fe', '#d946ef', '#701a75'], glow: '#f0abfc', ringed: false },
  project: { colors: ['#ddd6fe', '#8b5cf6', '#4c1d95'], glow: '#c4b5fd', ringed: true },
  boss: { colors: ['#f9a8f0', '#c026d3', '#3b0764'], glow: '#e879f9', ringed: true },
};

export function planetPalette(type: PlanetType): Palette {
  return PALETTES[type];
}

// A bright violet-white sun for solar-system nodes / orbit-map centres.
export const SUN_COLORS: [string, string, string] = ['#fdf4ff', '#e9d5ff', '#a855f7'];
export const SUN_GLOW = '#e9d5ff';
