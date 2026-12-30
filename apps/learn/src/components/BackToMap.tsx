import { Link } from 'react-router-dom';
import { ArrowLeft } from './Icons';

// Persistent "back to map" control shown on every map/lesson screen.
export function BackToMap({ to, label = 'Back to map' }: { to: string; label?: string }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </Link>
  );
}
