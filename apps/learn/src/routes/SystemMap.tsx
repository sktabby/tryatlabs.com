import { Link, useParams } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { MapHeader } from '../components/MapHeader';
import { MapNode } from '../components/MapNode';
import { OrbitSystem } from '../components/OrbitSystem';
import { SpiralGalaxy } from '../components/cosmic/SpiralGalaxy';
import { MiniMap, type MiniNode } from '../components/MiniMap';
import { GlassPanel } from '../components/GlassPanel';
import { NotFound } from './NotFound';
import { useProgress } from '../lib/ProgressContext';
import {
  getUniverse,
  systemStatus,
  systemProgress,
  galaxyProgress,
  unlockHintForSystem,
} from '../lib/selectors';

// Suns (system nodes) tint their tiny orbiting planets with the universe accent.
const SUN_TINT: [string, string, string] = ['#f5d0fe', '#c084fc', '#6d28d9'];

export function SystemMap() {
  const { universe: universeId, galaxy: galaxyId } = useParams();
  const { completed } = useProgress();
  const reduce = !!useReducedMotion();
  const universe = universeId ? getUniverse(universeId) : undefined;
  const galaxyIndex = universe?.galaxies.findIndex((g) => g.id === galaxyId) ?? -1;
  const galaxy = galaxyIndex >= 0 ? universe!.galaxies[galaxyIndex] : undefined;

  if (!universe || !galaxy) return <NotFound />;

  const gProg = galaxyProgress(galaxy, completed);

  const crumbs = [
    { label: 'Multiverse', to: '/' },
    { label: universe.name, to: `/u/${universe.id}` },
    { label: galaxy.name },
  ];

  // Coming-soon galaxy (no systems authored yet).
  if (galaxy.comingSoon || galaxy.systems.length === 0) {
    return (
      <PageTransition warp>
        <MapHeader crumbs={crumbs} backTo={`/u/${universe.id}`} backLabel="Back to galaxies" />
        <main className="mx-auto max-w-3xl px-4 pb-24 pt-10 text-center sm:px-6">
          <GlassPanel className="p-10">
            <div className="text-5xl">🌌</div>
            <h1 className="mt-4 font-display text-2xl font-700 text-white">{galaxy.name}</h1>
            <p className="mt-2 text-slate-400">{galaxy.description}</p>
            <p className="mt-6 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
              Coming soon
            </p>
            <div className="mt-6">
              <Link to={`/u/${universe.id}`} className="text-sm text-violet-300 hover:text-white">
                ← Back to galaxies
              </Link>
            </div>
          </GlassPanel>
        </main>
      </PageTransition>
    );
  }

  const miniNodes: MiniNode[] = galaxy.systems.map((s, i) => {
    const status = systemStatus(universe, galaxyIndex, i, completed);
    return {
      label: s.name,
      to: status === 'locked' ? undefined : `/u/${universe.id}/${galaxy.id}/${s.id}`,
      status,
    };
  });

  return (
    <PageTransition warp>
      <MapHeader crumbs={crumbs} backTo={`/u/${universe.id}`} backLabel="Back to galaxies" />

      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="text-center">
          <h1 className="font-display text-2xl font-700 text-white sm:text-3xl">{galaxy.name}</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">{galaxy.description}</p>
          <p className="mt-2 text-xs text-violet-300">
            {gProg.done}/{gProg.total} planets across {galaxy.systems.length} solar systems
          </p>
        </div>

        <p className="mt-10 text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Solar systems orbit the galaxy core
        </p>

        {/* Solar systems (suns) orbiting the galaxy core */}
        <div className="mt-4">
          <OrbitSystem
            reduce={reduce}
            count={galaxy.systems.length}
            baseRadiusPct={34}
            ringGapPct={20}
            startAngleDeg={-120}
            angleStepDeg={150}
            maxWidth={620}
            renderCenter={(size) => (
              <SpiralGalaxy
                size={size}
                colors={universe.colors}
                glowColor="#c084fc"
                seed={galaxyIndex + 1}
              />
            )}
            renderItem={(i, base) => {
              const system = galaxy.systems[i];
              const status = systemStatus(universe, galaxyIndex, i, completed);
              const prog = systemProgress(system, completed);
              const clickable = status !== 'locked';
              return (
                <MapNode
                  variant="sun"
                  size={Math.round(base * 1.35)}
                  colors={SUN_TINT}
                  glowColor="#d8b4fe"
                  status={status}
                  label={system.name}
                  sublabel={status === 'locked' ? 'Locked' : `${prog.done}/${prog.total} planets`}
                  to={clickable ? `/u/${universe.id}/${galaxy.id}/${system.id}` : undefined}
                  tooltip={
                    status === 'locked'
                      ? unlockHintForSystem(universe, galaxyIndex, i, completed)
                      : system.blurb
                  }
                  progress={prog.fraction}
                />
              );
            }}
          />
        </div>
      </main>

      <MiniMap title={galaxy.name} nodes={miniNodes} />
    </PageTransition>
  );
}
