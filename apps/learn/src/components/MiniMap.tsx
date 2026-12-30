import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Status } from '../lib/selectors';
import { MapIcon } from './Icons';
import { Tooltip } from './Tooltip';

export interface MiniNode {
  label: string;
  to?: string;
  status: Status | 'coming-soon';
}

function dotClass(status: MiniNode['status']): string {
  switch (status) {
    case 'completed':
      return 'bg-xp shadow-[0_0_8px_rgba(255,207,92,0.8)]';
    case 'current':
      return 'bg-violet-400 ring-2 ring-violet-300/60 motion-safe:animate-pulse-beacon';
    case 'available':
      return 'bg-violet-500/80';
    default:
      return 'bg-slate-600/60';
  }
}

// A small, collapsible mini-map (bottom-right) showing the sibling nodes of the
// current level — an at-a-glance "where am I" aid for the deep hierarchy.
export function MiniMap({ title, nodes }: { title: string; nodes: MiniNode[] }) {
  const [open, setOpen] = useState(false);
  if (nodes.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 hidden sm:block">
      {open ? (
        <div className="w-56 rounded-2xl border border-white/10 bg-space-panel/90 p-3 shadow-2xl backdrop-blur-xl">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {title}
            </span>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-500 transition-colors hover:text-white"
              aria-label="Collapse mini-map"
            >
              ✕
            </button>
          </div>
          <ul className="space-y-1.5">
            {nodes.map((n, i) => {
              const inner = (
                <span className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass(n.status)}`} />
                  <span
                    className={`truncate text-xs ${
                      n.status === 'current'
                        ? 'font-semibold text-white'
                        : n.status === 'locked' || n.status === 'coming-soon'
                          ? 'text-slate-500'
                          : 'text-slate-300'
                    }`}
                  >
                    {n.label}
                  </span>
                </span>
              );
              return (
                <li key={i}>
                  {n.to && n.status !== 'locked' && n.status !== 'coming-soon' ? (
                    <Link to={n.to} className="block rounded px-1 py-0.5 hover:bg-white/5">
                      {inner}
                    </Link>
                  ) : (
                    <span className="block px-1 py-0.5">{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <Tooltip label="Mini-map">
          <button
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-space-panel/90 text-slate-300 shadow-xl backdrop-blur-xl transition-colors hover:text-white"
            aria-label="Open mini-map"
          >
            <MapIcon className="h-5 w-5" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
