import { motion, useReducedMotion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { Nebula } from '../components/cosmic/Nebula';
import { Constellation } from '../components/Constellation';
import { ProgressRing } from '../components/ProgressRing';
import { Tooltip } from '../components/Tooltip';
import { useProgress } from '../lib/ProgressContext';
import { universes, universeProgress, findPlanet } from '../lib/selectors';
import type { Universe } from '../data/types';

function Float({ children, delay = 0, disabled }: { children: React.ReactNode; delay?: number; disabled: boolean }) {
  if (disabled) return <>{children}</>;
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  );
}

function UniverseBody({ universe, index }: { universe: Universe; index: number }) {
  const reduce = useReducedMotion();
  const { completed } = useProgress();
  const base = 96;
  const size = Math.round(base * universe.scale);
  const active = universe.active;
  const prog = active ? universeProgress(universe, completed) : null;

  const node = (
    <div className="relative flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        {prog && prog.done > 0 && (
          <div className="absolute inset-0 grid place-items-center">
            <ProgressRing size={size + 16} progress={prog.fraction} color="#c084fc" stroke={4} />
          </div>
        )}
        <Nebula size={size} colors={universe.colors} dim={!active} seed={index + 1} />
      </div>
      <div className="mt-3 max-w-[11rem] text-center">
        <p className={`font-display text-sm font-600 ${active ? 'text-white' : 'text-slate-500'}`}>
          {universe.name}
        </p>
        <p className={`mt-0.5 text-xs ${active ? 'text-violet-300' : 'text-slate-600'}`}>
          {active ? (prog && prog.done > 0 ? `${prog.done}/${prog.total} planets` : 'Enter →') : 'Coming soon'}
        </p>
      </div>
    </div>
  );

  return (
    <Float delay={(index % 4) * 0.6} disabled={!!reduce}>
      {active ? (
        <motion.div whileHover={reduce ? undefined : { scale: 1.06 }} whileTap={{ scale: 0.97 }}>
          <Link
            to={`/u/${universe.id}`}
            className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
          >
            {node}
          </Link>
        </motion.div>
      ) : (
        <Tooltip label="This universe is coming soon">{node}</Tooltip>
      )}
    </Float>
  );
}

export function Multiverse() {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const { continueId } = useProgress();
  const continuePlanet = continueId ? findPlanet(continueId) : undefined;

  return (
    <PageTransition>
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <motion.p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-300/80"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            TryAtLabs Learning Universe
          </motion.p>
          <motion.h1
            className="font-display text-4xl font-700 leading-tight text-white sm:text-6xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Explore knowledge as a{' '}
            <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">
              universe
            </span>
          </motion.h1>
          <motion.p
            className="mx-auto mt-5 max-w-xl text-base text-slate-300 sm:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
          >
            Every field is a universe, every topic a galaxy, every lesson a planet. Complete planets
            to earn XP and unlock new worlds. Start with AI &amp; Machine Learning.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => navigate('/u/ai-ml')}
              className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(168,85,247,0.8)] transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              Begin your journey
            </button>
            {continuePlanet && (
              <Link
                to={`/planet/${continuePlanet.planet.id}`}
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
              >
                Continue: {continuePlanet.planet.name}
              </Link>
            )}
          </motion.div>
        </section>

        {/* Universe field — a loose, scattered cosmic spread */}
        <section className="mt-16">
          <Constellation
            count={universes.length}
            connect={false}
            minHeight={540}
            renderNode={(i) => <UniverseBody universe={universes[i]} index={i} />}
          />
          <p className="mt-8 text-center text-sm text-slate-500">
            {reduce ? '' : 'Drifting through deep space · '}8 universes · 1 open for exploration
          </p>
        </section>
      </main>
    </PageTransition>
  );
}
