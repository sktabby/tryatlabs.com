import { universes, badges } from '../data/content';
import type { Universe, Galaxy, System, Planet, BadgeDef } from '../data/types';

// ---------------------------------------------------------------------------
// Pure derivation layer. Everything here takes the content tree + the set of
// completed planet ids and derives status, progress, XP, level and badges.
// No React, no localStorage — just data in, data out.
// ---------------------------------------------------------------------------

export type Status = 'locked' | 'available' | 'current' | 'completed';

export interface PlanetLocation {
  planet: Planet;
  system: System;
  galaxy: Galaxy;
  universe: Universe;
  planetIndex: number;
  systemIndex: number;
  galaxyIndex: number;
}

// Flat index of every planet for O(1) lookups by id.
const planetById = new Map<string, PlanetLocation>();
for (const universe of universes) {
  universe.galaxies.forEach((galaxy, galaxyIndex) => {
    galaxy.systems.forEach((system, systemIndex) => {
      system.planets.forEach((planet, planetIndex) => {
        planetById.set(planet.id, {
          planet,
          system,
          galaxy,
          universe,
          planetIndex,
          systemIndex,
          galaxyIndex,
        });
      });
    });
  });
}

export function findPlanet(id: string): PlanetLocation | undefined {
  return planetById.get(id);
}

export function getUniverse(id: string): Universe | undefined {
  return universes.find((u) => u.id === id);
}

export function getGalaxy(universeId: string, galaxyId: string): Galaxy | undefined {
  return getUniverse(universeId)?.galaxies.find((g) => g.id === galaxyId);
}

export function getSystem(
  universeId: string,
  galaxyId: string,
  systemId: string
): System | undefined {
  return getGalaxy(universeId, galaxyId)?.systems.find((s) => s.id === systemId);
}

// --- Completion helpers -----------------------------------------------------

export function galaxyIsComplete(galaxy: Galaxy, completed: Set<string>): boolean {
  if (galaxy.systems.length === 0) return false;
  return galaxy.systems.every((s) => s.planets.every((p) => completed.has(p.id)));
}

export function systemIsComplete(system: System, completed: Set<string>): boolean {
  if (system.planets.length === 0) return false;
  return system.planets.every((p) => completed.has(p.id));
}

// --- Unlock rules -----------------------------------------------------------

export function isGalaxyUnlocked(
  universe: Universe,
  galaxyIndex: number,
  completed: Set<string>
): boolean {
  const galaxy = universe.galaxies[galaxyIndex];
  if (!galaxy || galaxy.comingSoon) return false;
  if (galaxyIndex === 0) return true;
  const prev = universe.galaxies[galaxyIndex - 1];
  if (!prev || prev.systems.length === 0) return false;
  // "Finishing all systems in a galaxy unlocks the next galaxy."
  return galaxyIsComplete(prev, completed);
}

export function isSystemUnlocked(
  universe: Universe,
  galaxyIndex: number,
  systemIndex: number,
  completed: Set<string>
): boolean {
  if (!isGalaxyUnlocked(universe, galaxyIndex, completed)) return false;
  if (systemIndex === 0) return true;
  const prevSystem = universe.galaxies[galaxyIndex].systems[systemIndex - 1];
  // "Clearing a boss unlocks the next solar system." The boss is the last planet.
  const boss = prevSystem.planets[prevSystem.planets.length - 1];
  return !!boss && completed.has(boss.id);
}

export function isPlanetAvailable(loc: PlanetLocation, completed: Set<string>): boolean {
  if (!isSystemUnlocked(loc.universe, loc.galaxyIndex, loc.systemIndex, completed)) return false;
  // A planet (including the boss) unlocks once every earlier planet in its
  // system is completed.
  for (let i = 0; i < loc.planetIndex; i++) {
    if (!completed.has(loc.system.planets[i].id)) return false;
  }
  return true;
}

/** The single global "next" target — the first available, incomplete planet. */
export function nextPlanetId(completed: Set<string>): string | null {
  for (const universe of universes) {
    if (!universe.active) continue;
    for (let gi = 0; gi < universe.galaxies.length; gi++) {
      const galaxy = universe.galaxies[gi];
      if (galaxy.comingSoon) continue;
      for (let si = 0; si < galaxy.systems.length; si++) {
        const system = galaxy.systems[si];
        for (const planet of system.planets) {
          if (completed.has(planet.id)) continue;
          const loc = planetById.get(planet.id)!;
          if (isPlanetAvailable(loc, completed)) return planet.id;
        }
      }
    }
  }
  return null;
}

// --- Status ----------------------------------------------------------------

export function planetStatus(
  planetId: string,
  completed: Set<string>,
  nextId: string | null
): Status {
  if (completed.has(planetId)) return 'completed';
  const loc = planetById.get(planetId);
  if (!loc) return 'locked';
  if (!isPlanetAvailable(loc, completed)) return 'locked';
  if (planetId === nextId) return 'current';
  return 'available';
}

export function systemStatus(
  universe: Universe,
  galaxyIndex: number,
  systemIndex: number,
  completed: Set<string>
): Status {
  const system = universe.galaxies[galaxyIndex].systems[systemIndex];
  if (systemIsComplete(system, completed)) return 'completed';
  if (!isSystemUnlocked(universe, galaxyIndex, systemIndex, completed)) return 'locked';
  return 'available';
}

export function galaxyStatus(
  universe: Universe,
  galaxyIndex: number,
  completed: Set<string>
): Status | 'coming-soon' {
  const galaxy = universe.galaxies[galaxyIndex];
  if (galaxy.comingSoon) return 'coming-soon';
  if (galaxyIsComplete(galaxy, completed)) return 'completed';
  if (!isGalaxyUnlocked(universe, galaxyIndex, completed)) return 'locked';
  return 'available';
}

// --- Unlock hints (for tooltips) -------------------------------------------

export function unlockHintForPlanet(loc: PlanetLocation, completed: Set<string>): string {
  const { universe, galaxy, galaxyIndex, system, systemIndex, planetIndex } = loc;
  if (!isGalaxyUnlocked(universe, galaxyIndex, completed)) {
    const prev = universe.galaxies[galaxyIndex - 1];
    return prev ? `Complete the ${prev.name} galaxy to unlock` : 'Locked';
  }
  if (!isSystemUnlocked(universe, galaxyIndex, systemIndex, completed)) {
    const prevSystem = galaxy.systems[systemIndex - 1];
    return prevSystem ? `Complete “${prevSystem.name}” to unlock` : 'Locked';
  }
  if (planetIndex > 0) {
    const prevPlanet = system.planets[planetIndex - 1];
    return `Complete “${prevPlanet.name}” to unlock`;
  }
  return 'Locked';
}

export function unlockHintForSystem(
  universe: Universe,
  galaxyIndex: number,
  systemIndex: number,
  completed: Set<string>
): string {
  if (!isGalaxyUnlocked(universe, galaxyIndex, completed)) {
    const prev = universe.galaxies[galaxyIndex - 1];
    return prev ? `Complete the ${prev.name} galaxy to unlock` : 'Locked';
  }
  const prevSystem = universe.galaxies[galaxyIndex].systems[systemIndex - 1];
  return prevSystem ? `Complete “${prevSystem.name}” to unlock` : 'Locked';
}

export function unlockHintForGalaxy(universe: Universe, galaxyIndex: number): string {
  const galaxy = universe.galaxies[galaxyIndex];
  if (galaxy.comingSoon) return 'Coming soon';
  const prev = universe.galaxies[galaxyIndex - 1];
  return prev ? `Complete the ${prev.name} galaxy to unlock` : 'Locked';
}

// --- Progress fractions -----------------------------------------------------

export interface Progress {
  done: number;
  total: number;
  fraction: number;
}

function tally(planetIds: string[], completed: Set<string>): Progress {
  const total = planetIds.length;
  const done = planetIds.filter((id) => completed.has(id)).length;
  return { done, total, fraction: total === 0 ? 0 : done / total };
}

export function universePlanetIds(universe: Universe): string[] {
  return universe.galaxies.flatMap((g) => g.systems.flatMap((s) => s.planets.map((p) => p.id)));
}

export function universeProgress(universe: Universe, completed: Set<string>): Progress {
  return tally(universePlanetIds(universe), completed);
}

export function galaxyProgress(galaxy: Galaxy, completed: Set<string>): Progress {
  return tally(
    galaxy.systems.flatMap((s) => s.planets.map((p) => p.id)),
    completed
  );
}

export function systemProgress(system: System, completed: Set<string>): Progress {
  return tally(
    system.planets.map((p) => p.id),
    completed
  );
}

// --- XP & levels ------------------------------------------------------------

export const XP_PER_LEVEL = 250;

const RANKS = [
  'Cadet',
  'Pilot',
  'Navigator',
  'Voyager',
  'Commander',
  'Captain',
  'Explorer',
  'Pathfinder',
  'Starfarer',
  'Astral Admiral',
];

export interface LevelInfo {
  totalXP: number;
  level: number;
  rank: string;
  xpIntoLevel: number;
  xpForLevel: number;
  fraction: number;
}

export function totalXP(completed: Set<string>): number {
  let xp = 0;
  for (const id of completed) {
    const loc = planetById.get(id);
    if (loc) xp += loc.planet.xp;
  }
  return xp;
}

export function levelInfo(completed: Set<string>): LevelInfo {
  const xp = totalXP(completed);
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = xp - (level - 1) * XP_PER_LEVEL;
  return {
    totalXP: xp,
    level,
    rank: RANKS[Math.min(level - 1, RANKS.length - 1)],
    xpIntoLevel,
    xpForLevel: XP_PER_LEVEL,
    fraction: xpIntoLevel / XP_PER_LEVEL,
  };
}

// --- Badges -----------------------------------------------------------------

export function earnedBadges(completed: Set<string>): BadgeDef[] {
  return badges.filter((b) => b.requires.every((id) => completed.has(id)));
}

export function allBadges(): BadgeDef[] {
  return badges;
}

// --- Breadcrumb + label helpers --------------------------------------------

export function planetTypeLabel(type: Planet['type']): string {
  switch (type) {
    case 'lesson':
      return 'Lesson';
    case 'quiz':
      return 'Quiz';
    case 'project':
      return 'Project';
    case 'practice':
      return 'Practice';
    case 'boss':
      return 'Boss';
  }
}

export { universes, badges };
