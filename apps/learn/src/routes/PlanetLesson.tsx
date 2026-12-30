import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { MapHeader } from '../components/MapHeader';
import { GlassPanel } from '../components/GlassPanel';
import { PlanetSphere } from '../components/cosmic/PlanetSphere';
import { LessonBody, inlineCode } from '../components/LessonBody';
import { Visual } from '../components/Visual';
import { Quiz } from '../components/Quiz';
import { TaskList } from '../components/TaskList';
import { TaskPreview } from '../components/TaskPreview';
import { XPBurst } from '../components/XPBurst';
import { AdSlot } from '../components/AdSlot';
import { AD_SLOTS } from '../lib/ads';
import { FlagIcon, BoltIcon, CheckIcon, LockIcon, ChevronRight } from '../components/Icons';
import { NotFound } from './NotFound';
import { useProgress, type CompleteResult } from '../lib/ProgressContext';
import { findPlanet, planetStatus, planetTypeLabel, unlockHintForPlanet } from '../lib/selectors';
import { planetPalette } from '../lib/palette';

function Pill({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

export function PlanetLesson() {
  const { id } = useParams();
  const { completed, nextId, isCompleted, completePlanet, visitPlanet } = useProgress();

  const loc = id ? findPlanet(id) : undefined;

  // Remember this as the "continue where you left off" target.
  useEffect(() => {
    if (id && loc) visitPlanet(id);
  }, [id, loc, visitPlanet]);

  const planet = loc?.planet;
  const hasQuiz = !!planet?.quiz && planet.quiz.length > 0;
  const hasTasks = !!planet?.tasks && planet.tasks.length > 0;
  const [quizPassed, setQuizPassed] = useState(!hasQuiz);
  const [tasksPassed, setTasksPassed] = useState(!hasTasks);
  const [burst, setBurst] = useState<CompleteResult | null>(null);

  const handlePassed = useCallback((passed: boolean) => setQuizPassed(passed), []);
  const handleTasks = useCallback((solved: boolean) => setTasksPassed(solved), []);

  const done = id ? isCompleted(id) : false;
  const status = useMemo(
    () => (id ? planetStatus(id, completed, nextId) : 'locked'),
    [id, completed, nextId]
  );

  if (!loc || !planet) return <NotFound />;

  const { universe, galaxy, system } = loc;
  const orbitPath = `/u/${universe.id}/${galaxy.id}/${system.id}`;

  const crumbs = [
    { label: 'Multiverse', to: '/' },
    { label: universe.name, to: `/u/${universe.id}` },
    { label: galaxy.name, to: `/u/${universe.id}/${galaxy.id}` },
    { label: system.name, to: orbitPath },
    { label: planet.name },
  ];

  // Locked planets (often opened from a search result) can be read in full; only
  // the interactive tasks and XP wait until the planet is unlocked.
  const locked = status === 'locked';

  const canComplete = !locked && tasksPassed && quizPassed && !done;

  function onComplete() {
    if (!id) return;
    const res = completePlanet(id);
    if (!res.alreadyDone) setBurst(res);
  }

  const typeColor: Record<string, string> = {
    lesson: 'border-violet-400/40 bg-violet-500/10 text-violet-200',
    quiz: 'border-sky-400/40 bg-sky-500/10 text-sky-200',
    practice: 'border-teal-400/40 bg-teal-500/10 text-teal-200',
    project: 'border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-200',
    boss: 'border-rose-400/40 bg-rose-500/10 text-rose-200',
  };

  return (
    <PageTransition warp>
      <MapHeader crumbs={crumbs} backTo={orbitPath} backLabel="Back to orbit" />

      <main className="relative mx-auto max-w-3xl px-4 pb-28 sm:px-6">
        {/* Dimmed planet backdrop — the space view "steps back". */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center" aria-hidden>
          <div className="opacity-25 blur-[2px]">
            <PlanetSphere
              size={280}
              colors={planetPalette(planet.type).colors}
              glow={1.1}
              glowColor={planetPalette(planet.type).glow}
              ringed={planetPalette(planet.type).ringed}
            />
          </div>
        </div>

        <GlassPanel className="relative mt-6 p-6 sm:p-8">
          {/* Header */}
          <header className="border-b border-white/10 pb-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Pill className={typeColor[planet.type]}>{planetTypeLabel(planet.type)}</Pill>
              <Pill className="border-xp/40 bg-xp/10 text-xp">
                <BoltIcon className="h-3.5 w-3.5" /> {planet.xp} XP
              </Pill>
              <Pill className="border-white/15 bg-white/5 text-slate-300">
                ~{planet.estMinutes} min
              </Pill>
              {done ? (
                <Pill className="border-emerald-400/40 bg-emerald-500/10 text-emerald-200">
                  <CheckIcon className="h-3.5 w-3.5" /> Completed
                </Pill>
              ) : status === 'current' ? (
                <Pill className="border-violet-300/50 bg-violet-500/15 text-violet-100">Current</Pill>
              ) : locked ? (
                <Pill className="border-white/15 bg-white/5 text-slate-300">
                  <LockIcon className="h-3.5 w-3.5" /> Reading mode
                </Pill>
              ) : (
                <Pill className="border-white/15 bg-white/5 text-slate-300">Available</Pill>
              )}
            </div>
            <h1 className="font-display text-2xl font-700 text-white sm:text-3xl">{planet.name}</h1>
          </header>

          {/* Intro */}
          <p className="mt-5 text-lg leading-relaxed text-slate-200">{inlineCode(planet.intro)}</p>

          {/* Concept note — brief, not the main event */}
          <div className="mt-6">
            <LessonBody blocks={planet.body} />
          </div>

          {/* Optional visual */}
          {planet.visual && (
            <div className="mt-6">
              <Visual visual={planet.visual} />
            </div>
          )}

          {/* TASK — the main event */}
          {hasTasks && (
            <section className="mt-8">
              <h2 className="mb-1 flex items-center gap-2 font-display text-lg font-600 text-white">
                <FlagIcon className="h-4 w-4 text-violet-300" />
                {locked ? 'Practice exercises' : planet.type === 'boss' ? 'Boss challenge' : 'Your task'}
              </h2>
              <p className="mb-4 text-sm text-slate-400">
                {locked
                  ? 'Read them now. Unlock this planet to answer them, get feedback and earn XP.'
                  : planet.type === 'boss'
                  ? 'Clear every challenge to defeat the boss — instant feedback, retry any time.'
                  : 'Do this to earn your XP. Instant feedback, hints, and retries all included.'}
              </p>
              {locked ? (
                <TaskPreview tasks={planet.tasks} />
              ) : (
                <TaskList tasks={planet.tasks} onAllSolved={handleTasks} />
              )}
            </section>
          )}

          {/* Quiz — secondary check, after the task */}
          {hasQuiz && !locked && (
            <section className="mt-8">
              <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-600 text-white">
                <span className="text-violet-400">✦</span> Quick check
              </h2>
              <Quiz questions={planet.quiz!} onPassed={handlePassed} />
            </section>
          )}

          {/* Completion / actions */}
          <footer className="mt-8 border-t border-white/10 pt-6">
            {locked ? (
              <div className="flex flex-col items-center gap-4 text-center">
                <p className="flex items-center gap-2 text-sm text-slate-400">
                  <LockIcon className="h-4 w-4" /> {unlockHintForPlanet(loc, completed)}.
                </p>
                {nextId && (
                  <Link
                    to={`/planet/${nextId}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white"
                  >
                    Start from your current planet <ChevronRight className="h-4 w-4" />
                  </Link>
                )}
                <Link to={orbitPath} className="text-sm text-slate-400 hover:text-white">
                  ← Back to the orbit map
                </Link>
              </div>
            ) : done ? (
              <div className="flex flex-col items-center gap-4 text-center">
                <p className="flex items-center gap-2 text-emerald-300">
                  <CheckIcon className="h-5 w-5" /> Planet complete — well navigated!
                </p>
                {nextId ? (
                  <Link
                    to={`/planet/${nextId}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(168,85,247,0.8)] transition-transform hover:scale-[1.03]"
                  >
                    Travel to next planet <ChevronRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(168,85,247,0.8)] transition-transform hover:scale-[1.03]"
                  >
                    View your command deck <ChevronRight className="h-4 w-4" />
                  </Link>
                )}
                <Link to={orbitPath} className="text-sm text-slate-400 hover:text-white">
                  ← Back to the orbit map
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={onComplete}
                  disabled={!canComplete}
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all ${
                    canComplete
                      ? 'bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white shadow-[0_0_30px_-6px_rgba(168,85,247,0.8)] hover:scale-[1.03]'
                      : 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-500'
                  }`}
                >
                  <BoltIcon className="h-4 w-4" />
                  Complete planet · +{planet.xp} XP
                </button>
                {!canComplete && (
                  <p className="text-xs text-slate-500">
                    {!tasksPassed
                      ? 'Finish the task above to unlock this.'
                      : 'Answer the quick check to unlock this.'}
                  </p>
                )}
              </div>
            )}
          </footer>
        </GlassPanel>

        <AdSlot slot={AD_SLOTS.planet} className="mt-8" />
      </main>

      <AnimatePresence>
        {burst && (
          <XPBurst xp={burst.xpGained} badges={burst.newBadges} onDone={() => setBurst(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
