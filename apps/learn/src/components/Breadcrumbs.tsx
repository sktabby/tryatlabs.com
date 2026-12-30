import { Link } from 'react-router-dom';
import { ChevronRight } from './Icons';

export interface Crumb {
  label: string;
  to?: string; // last crumb usually has no link
}

// Persistent breadcrumb trail so users never lose their place in the deep
// Multiverse › Universe › Galaxy › System › Planet hierarchy.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1">
              {c.to && !last ? (
                <Link
                  to={c.to}
                  className="rounded px-1.5 py-0.5 text-slate-400 transition-colors hover:text-white focus:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
                >
                  {c.label}
                </Link>
              ) : (
                <span className={`px-1.5 py-0.5 ${last ? 'font-semibold text-white' : 'text-slate-400'}`}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-600" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
