import { useParams } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { MapHeader } from '../components/MapHeader';
import { MapNode } from '../components/MapNode';
import { OrbitSystem } from '../components/OrbitSystem';
import { SolarSystemIcon } from '../components/cosmic/SolarSystemIcon';
import { MiniMap, type MiniNode } from '../components/MiniMap';
import { NotFound } from './NotFound';
import { useProgress } from '../lib/ProgressContext';
import {
  getUniverse,
  planetStatus,
  systemProgress,
  unlockHintForPlanet,
  planetTypeLabel,
  findPlanet,
} from '../lib/selectors';
import { planetPalette } from '../lib/palette';

export function OrbitMap() {
  const { universe: universeId, galaxy: galaxyId, system: systemId } = useParams();
  const { completed, nextId } = useProgress();
  const reduce = !!useReducedMotion();

  const universe = universeId ? getUniverse(universeId) : undefined;
  const galaxy = universe?.galaxies.find((g) => g.id === galaxyId);
  const system = galaxy?.systems.find((s) => s.id === systemId);

  if (!universe || !galaxy || !system) return <NotFound />;

  const planets = system.planets;
  const prog = systemProgress(system, completed);

  const crumbs = [
    { label: 'Multiverse', to: '/' },
    { label: universe.name, to: `/u/${universe.id}` },
    { label: galaxy.name, to: `/u/${universe.id}/${galaxy.id}` },
    { label: system.name },
  ];

  const miniNodes: MiniNode[] = planets.map((p) => ({
    label: p.name,
    to: undefined,
    status: planetStatus(p.id, completed, nextId),
  }));

  return (
    <PageTransition warp>
      <MapHeader
        crumbs={crumbs}
        backTo={`/u/${universe.id}/${galaxy.id}`}
        backLabel="Back to systems"
      />

      <main className="mx-auto max-w-4xl px-4 pb-28 sm:px-6">
        <div className="text-center">
          <h1 className="font-display text-2xl font-700 text-white sm:text-3xl">{system.name}</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-400">{system.blurb}</p>
          <p className="mt-2 text-xs text-violet-300">
            {prog.done}/{prog.total} planets · inner orbit first · clear the outer boss to unlock the
            next system
          </p>
        </div>

        {/* Orbiting solar system — planets on concentric rings around the sun */}
        <div className="mt-6">
          <OrbitSystem
            reduce={reduce}
            count={planets.length}
            baseRadiusPct={24}
            ringGapPct={9}
            startAngleDeg={-90}
            angleStepDeg={52}
            renderCenter={(size) => <SolarSystemIcon size={size} orbits={false} />}
            renderItem={(i, base) => {
              const planet = planets[i];
              const status = planetStatus(planet.id, completed, nextId);
              const loc = findPlanet(planet.id)!;
              const isBoss = planet.type === 'boss';
              const pal = planetPalette(planet.type);
              const size = Math.round(isBoss ? base * 1.4 : base);
              return (
                <MapNode
                  variant="planet"
                  size={size}
                  colors={pal.colors}
                  glowColor={pal.glow}
                  ringed={pal.ringed}
                  status={status}
                  isBoss={isBoss}
                  label={planet.name}
                  sublabel={`${planetTypeLabel(planet.type)} · ${planet.xp} XP`}
                  to={status === 'locked' ? undefined : `/planet/${planet.id}`}
                  tooltip={status === 'locked' ? unlockHintForPlanet(loc, completed) : undefined}
                  progress={status === 'completed' ? 1 : undefined}
                  showBeacon
                />
              );
            }}
          />
        </div>
      </main>

      <MiniMap title={system.name} nodes={miniNodes} />
    </PageTransition>
  );
}
