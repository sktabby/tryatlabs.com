// ---------------------------------------------------------------------------
// localStorage persistence. This is the ONLY place that touches the browser
// store. Everything is versioned so future changes can migrate cleanly.
// ---------------------------------------------------------------------------

export type HistoryKind = 'planet' | 'badge';

export interface HistoryEntry {
  kind: HistoryKind;
  id: string;
  at: number; // epoch ms
}

export interface ProgressState {
  version: number;
  completed: string[]; // planet ids
  lastPlanetId: string | null;
  streak: { count: number; lastActiveISO: string | null };
  history: HistoryEntry[]; // append-only, newest last
}

const STORAGE_KEY = 'tryatlabs.universe.v1';
const CURRENT_VERSION = 1;

export function defaultState(): ProgressState {
  return {
    version: CURRENT_VERSION,
    completed: [],
    lastPlanetId: null,
    streak: { count: 0, lastActiveISO: null },
    history: [],
  };
}

export function loadState(): ProgressState {
  if (typeof localStorage === 'undefined') return defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    // Defensive merge — never trust stored shape completely.
    return {
      ...defaultState(),
      ...parsed,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      streak:
        parsed.streak && typeof parsed.streak.count === 'number'
          ? parsed.streak
          : { count: 0, lastActiveISO: null },
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state: ProgressState): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked (private mode) — fail silently; app still works
    // for the current session from in-memory state.
  }
}

export function clearState(): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

// --- Streak helpers ---------------------------------------------------------

/** Local date as YYYY-MM-DD (streaks are per calendar day, local time). */
export function todayISO(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function daysBetween(aISO: string, bISO: string): number {
  const a = new Date(aISO + 'T00:00:00');
  const b = new Date(bISO + 'T00:00:00');
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

/** Update the streak for "active today". Returns a new streak object. */
export function bumpStreak(streak: ProgressState['streak']): ProgressState['streak'] {
  const today = todayISO();
  if (streak.lastActiveISO === today) return streak; // already counted today
  if (!streak.lastActiveISO) return { count: 1, lastActiveISO: today };
  const gap = daysBetween(streak.lastActiveISO, today);
  if (gap === 1) return { count: streak.count + 1, lastActiveISO: today };
  // Missed one or more days (or clock moved backwards) — restart.
  return { count: 1, lastActiveISO: today };
}
