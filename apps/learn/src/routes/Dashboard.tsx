import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { GlassPanel } from '../components/GlassPanel';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BoltIcon, ChevronRight } from '../components/Icons';
import { AdSlot } from '../components/AdSlot';
import { AD_SLOTS } from '../lib/ads';
import { useProgress } from '../lib/ProgressContext';
import {
  universes,
  universeProgress,
  allBadges,
  badges as badgeDefs,
  findPlanet,
} from '../lib/selectors';

function Bar({ fraction, color = '#a855f7' }: { fraction: number; color?: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.round(fraction * 100)}%` }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />
    </div>
  );
}

function achievementLabel(kind: 'planet' | 'badge', id: string): { title: string; sub: string; glyph: string } {
  if (kind === 'badge') {
    const b = badgeDefs.find((x) => x.id === id);
    return { title: b?.name ?? 'Badge', sub: 'Badge unlocked', glyph: b?.glyph ?? '🏅' };
  }
  const loc = findPlanet(id);
  return {
    title: loc?.planet.name ?? 'Planet',
    sub: `+${loc?.planet.xp ?? 0} XP`,
    glyph: '🪐',
  };
}

export function Dashboard() {
  const { level, earned, earnedIds, streak, continueId, completed, history, resetProgress } =
    useProgress();
  const [confirming, setConfirming] = useState(false);

  const continuePlanet = continueId ? findPlanet(continueId) : undefined;
  const recent = [...history].reverse().slice(0, 6);
  const toNext = level.xpForLevel - level.xpIntoLevel;

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Multiverse', to: '/' }, { label: 'Command deck' }]} />
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <h1 className="font-display text-3xl font-700 text-white">Command deck</h1>
        <p className="mt-1 text-sm text-slate-400">Your progress across the known universe.</p>

        {/* Stat cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <GlassPanel className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Level</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-3xl font-700 text-white">{level.level}</span>
              <span className="text-sm text-violet-300">{level.rank}</span>
            </div>
            <div className="mt-3">
              <Bar fraction={level.fraction} />
              <p className="mt-1.5 text-xs text-slate-500">
                {level.xpIntoLevel}/{level.xpForLevel} · {toNext} XP to level {level.level + 1}
              </p>
            </div>
          </GlassPanel>

          <GlassPanel className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total XP</p>
            <div className="mt-1 flex items-center gap-2 text-xp">
              <BoltIcon className="h-6 w-6" />
              <span className="font-display text-3xl font-700 tabular-nums">{level.totalXP}</span>
            </div>
            <p className="mt-3 text-xs text-slate-500">{completed.size} planets completed</p>
          </GlassPanel>

          <GlassPanel className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Streak</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-2xl">🔥</span>
              <span className="font-display text-3xl font-700 text-white">{streak}</span>
              <span className="text-sm text-slate-400">day{streak === 1 ? '' : 's'}</span>
            </div>
            <p className="mt-3 text-xs text-slate-500">Come back daily to keep it alive.</p>
          </GlassPanel>
        </div>

        {/* Continue + Universe progress */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <GlassPanel className="flex flex-col justify-between p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Continue where you left off
              </p>
              {continuePlanet ? (
                <div className="mt-3">
                  <p className="font-display text-lg font-600 text-white">
                    {continuePlanet.planet.name}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {continuePlanet.universe.name} › {continuePlanet.galaxy.name} ›{' '}
                    {continuePlanet.system.name}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-400">
                  You have explored everything available. More universes are coming soon!
                </p>
              )}
            </div>
            {continuePlanet && (
              <Link
                to={`/planet/${continuePlanet.planet.id}`}
                className="mt-4 inline-flex w-max items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-8px_rgba(168,85,247,0.8)] transition-transform hover:scale-[1.03]"
              >
                Resume <ChevronRight className="h-4 w-4" />
              </Link>
            )}
          </GlassPanel>

          <GlassPanel className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Universe progress
            </p>
            <ul className="mt-3 space-y-3">
              {universes.map((u) => {
                const prog = u.active ? universeProgress(u, completed) : { done: 0, total: 0, fraction: 0 };
                return (
                  <li key={u.id}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className={u.active ? 'text-slate-200' : 'text-slate-500'}>
                        {u.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {u.active ? `${prog.done}/${prog.total}` : 'Coming soon'}
                      </span>
                    </div>
                    <Bar fraction={prog.fraction} color={u.active ? '#c084fc' : '#475569'} />
                  </li>
                );
              })}
            </ul>
          </GlassPanel>
        </div>

        {/* Badge shelf */}
        <section className="mt-6">
          <h2 className="font-display text-xl font-600 text-white">Badge shelf</h2>
          <p className="text-sm text-slate-400">
            {earned.length} of {allBadges().length} earned
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {allBadges().map((b) => {
              const has = earnedIds.has(b.id);
              return (
                <div
                  key={b.id}
                  className={`rounded-xl border p-4 text-center transition-colors ${
                    has
                      ? 'border-xp/40 bg-xp/10 shadow-[0_0_24px_-10px_rgba(255,207,92,0.7)]'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <div className={`text-3xl ${has ? '' : 'opacity-30 grayscale'}`}>{b.glyph}</div>
                  <p className={`mt-2 text-sm font-semibold ${has ? 'text-xp' : 'text-slate-500'}`}>
                    {b.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{has ? b.description : 'Locked'}</p>
                </div>
              );
            })}
          </div>
        </section>

        <AdSlot slot={AD_SLOTS.dashboard} className="mt-6" />

        {/* Recent achievements */}
        <section className="mt-6">
          <h2 className="font-display text-xl font-600 text-white">Recent achievements</h2>
          {recent.length === 0 ? (
            <GlassPanel className="mt-3 p-6 text-center text-sm text-slate-400">
              No achievements yet — complete your first planet to begin.
            </GlassPanel>
          ) : (
            <ul className="mt-3 space-y-2">
              {recent.map((h, i) => {
                const a = achievementLabel(h.kind, h.id);
                return (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <span className="text-2xl">{a.glyph}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{a.title}</p>
                      <p className="text-xs text-slate-500">{a.sub}</p>
                    </div>
                    <span className="text-xs text-slate-600">
                      {new Date(h.at).toLocaleDateString()}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Reset */}
        <section className="mt-10 flex flex-col items-center gap-3 border-t border-white/5 pt-8 text-center">
          {confirming ? (
            <div className="flex flex-col items-center gap-3">
              <p className="text-sm text-slate-300">
                Reset all progress, XP and badges? This cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    resetProgress();
                    setConfirming(false);
                  }}
                  className="rounded-full bg-rose-500/90 px-5 py-2 text-sm font-semibold text-white hover:bg-rose-500"
                >
                  Yes, reset everything
                </button>
                <button
                  onClick={() => setConfirming(false)}
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm text-slate-200 hover:bg-white/10"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setConfirming(true)}
              className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-500 transition-colors hover:border-rose-400/40 hover:text-rose-300"
            >
              Reset progress
            </button>
          )}
        </section>
      </main>
    </PageTransition>
  );
}
