import { Link } from 'react-router-dom';
import { useProgress } from '../lib/ProgressContext';
import { BoltIcon } from './Icons';

// Minimal persistent top bar: logo (home) + XP readout / "My progress".
export function TopBar() {
  const { level } = useProgress();
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-space-void/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5 focus:outline-none">
          <span className="relative grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-fuchsia-300 via-violet-500 to-violet-900 shadow-[0_0_18px_-2px_rgba(168,85,247,0.8)]">
            <span className="absolute h-2 w-2 rounded-full bg-white/80" style={{ top: 6, left: 7 }} />
          </span>
          <span className="font-display text-base font-600 tracking-tight text-white">
            TryAtLabs
            <span className="ml-1 hidden text-slate-400 sm:inline">Learning Universe</span>
          </span>
        </Link>

        <Link
          to="/dashboard"
          className="flex items-center gap-2 rounded-full border border-xp/30 bg-xp/10 px-3 py-1.5 text-sm font-medium text-xp transition-colors hover:bg-xp/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-xp/50"
        >
          <BoltIcon className="h-4 w-4" />
          <span className="tabular-nums">{level.totalXP} XP</span>
          <span className="hidden text-xp/70 sm:inline">· Lvl {level.level}</span>
          <span className="ml-1 hidden text-slate-300 sm:inline">My progress</span>
        </Link>
      </div>
    </header>
  );
}
