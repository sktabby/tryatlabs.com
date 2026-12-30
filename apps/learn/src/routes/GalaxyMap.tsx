import { useParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { MapHeader } from '../components/MapHeader';
import { MapNode } from '../components/MapNode';
import { Constellation } from '../components/Constellation';
import { MiniMap, type MiniNode } from '../components/MiniMap';
import { ProgressRing } from '../components/ProgressRing';
import { NotFound } from './NotFound';
import { useProgress } from '../lib/ProgressContext';
import {
  getUniverse,
  galaxyStatus,
  galaxyProgress,
  universeProgress,
  unlockHintForGalaxy,
} from '../lib/selectors';

export function GalaxyMap() {
  const { universe: universeId } = useParams();
  const { completed } = useProgress();
  const universe = universeId ? getUniverse(universeId) : undefined;

  if (!universe) return <NotFound />;

  const uProg = universeProgress(universe, completed);

  const miniNodes: MiniNode[] = universe.galaxies.map((g, i) => {
    const status = galaxyStatus(universe, i, completed);
    return {
      label: g.name,
      to: status === 'coming-soon' || status === 'locked' ? undefined : `/u/${universe.id}/${g.id}`,
      status,
    };
  });

  return (
    <PageTransition warp>
      <MapHeader
        crumbs={[{ label: 'Multiverse', to: '/' }, { label: universe.name }]}
        backTo="/"
        backLabel="Back to multiverse"
      />

      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {/* Universe header card */}
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
          <div className="relative grid place-items-center">
            <ProgressRing size={84} progress={uProg.fraction} color="#c084fc" stroke={5} />
            <div className="absolute text-center">
              <div className="font-display text-lg font-700 text-white">
                {Math.round(uProg.fraction * 100)}%
              </div>
            </div>
          </div>
          <div>
            <h1 className="font-display text-2xl font-700 text-white sm:text-3xl">{universe.name}</h1>
            <p className="mt-1 max-w-xl text-sm text-slate-400">{universe.tagline}</p>
            <p className="mt-2 text-xs text-violet-300">
              {uProg.done}/{uProg.total} planets · {universe.galaxies.filter((g) => !g.comingSoon).length} active
              galaxies
            </p>
          </div>
        </div>

        <p className="mt-10 text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Choose a galaxy
        </p>

        {/* Galaxy constellation */}
        <div className="mt-4">
          <Constellation
            count={universe.galaxies.length}
            renderNode={(i) => {
              const galaxy = universe.galaxies[i];
              const status = galaxyStatus(universe, i, completed);
              const prog = galaxyProgress(galaxy, completed);
              const clickable = status !== 'locked' && status !== 'coming-soon';
              return (
                <MapNode
                  variant="spiral"
                  seed={i + 1}
                  size={100}
                  colors={universe.colors}
                  glowColor="#c084fc"
                  status={status}
                  label={galaxy.name}
                  sublabel={
                    status === 'coming-soon'
                      ? 'Coming soon'
                      : status === 'locked'
                        ? 'Locked'
                        : `${prog.done}/${prog.total} planets`
                  }
                  to={clickable ? `/u/${universe.id}/${galaxy.id}` : undefined}
                  tooltip={
                    status === 'coming-soon'
                      ? 'Coming soon'
                      : status === 'locked'
                        ? unlockHintForGalaxy(universe, i)
                        : undefined
                  }
                  progress={status === 'coming-soon' ? undefined : prog.fraction}
                />
              );
            }}
          />
        </div>
      </main>

      <MiniMap title={universe.name} nodes={miniNodes} />
    </PageTransition>
  );
}
