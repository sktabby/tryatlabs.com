import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { BadgeDef } from '../data/types';
import {
  bumpStreak,
  clearState,
  defaultState,
  loadState,
  saveState,
  type HistoryEntry,
  type ProgressState,
} from './storage';
import {
  earnedBadges,
  findPlanet,
  levelInfo,
  nextPlanetId,
  type LevelInfo,
} from './selectors';

// ---------------------------------------------------------------------------
// React binding around the persisted progress state. Components read derived
// values from `useProgress()`; mutations funnel through the exposed actions,
// which keep localStorage in sync automatically.
// ---------------------------------------------------------------------------

export interface CompleteResult {
  xpGained: number;
  newBadges: BadgeDef[];
  alreadyDone: boolean;
}

interface ProgressContextValue {
  completed: Set<string>;
  isCompleted: (id: string) => boolean;
  completePlanet: (id: string) => CompleteResult;
  visitPlanet: (id: string) => void;
  resetProgress: () => void;
  nextId: string | null;
  continueId: string | null;
  level: LevelInfo;
  earned: BadgeDef[];
  earnedIds: Set<string>;
  streak: number;
  history: HistoryEntry[];
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadState());
  const didInit = useRef(false);

  // Persist on every change.
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Update the daily streak once, on first mount.
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    setState((prev) => ({ ...prev, streak: bumpStreak(prev.streak) }));
  }, []);

  const completed = useMemo(() => new Set(state.completed), [state.completed]);
  const nextId = useMemo(() => nextPlanetId(completed), [completed]);
  const level = useMemo(() => levelInfo(completed), [completed]);
  const earned = useMemo(() => earnedBadges(completed), [completed]);
  const earnedIds = useMemo(() => new Set(earned.map((b) => b.id)), [earned]);

  const isCompleted = useCallback((id: string) => completed.has(id), [completed]);

  const completePlanet = useCallback((id: string): CompleteResult => {
    const loc = findPlanet(id);
    let result: CompleteResult = { xpGained: 0, newBadges: [], alreadyDone: true };

    setState((prev) => {
      if (prev.completed.includes(id)) {
        result = { xpGained: 0, newBadges: [], alreadyDone: true };
        return { ...prev, lastPlanetId: id };
      }
      const before = new Set(prev.completed);
      const after = new Set(prev.completed);
      after.add(id);

      const badgesBefore = new Set(earnedBadges(before).map((b) => b.id));
      const newBadges = earnedBadges(after).filter((b) => !badgesBefore.has(b.id));

      const now = Date.now();
      const history: HistoryEntry[] = [
        ...prev.history,
        { kind: 'planet', id, at: now },
        ...newBadges.map((b) => ({ kind: 'badge' as const, id: b.id, at: now })),
      ];

      result = {
        xpGained: loc ? loc.planet.xp : 0,
        newBadges,
        alreadyDone: false,
      };

      return {
        ...prev,
        completed: [...prev.completed, id],
        lastPlanetId: id,
        streak: bumpStreak(prev.streak),
        history,
      };
    });

    return result;
  }, []);

  const visitPlanet = useCallback((id: string) => {
    setState((prev) => (prev.lastPlanetId === id ? prev : { ...prev, lastPlanetId: id }));
  }, []);

  const resetProgress = useCallback(() => {
    clearState();
    setState({ ...defaultState(), streak: bumpStreak({ count: 0, lastActiveISO: null }) });
  }, []);

  const continueId = nextId ?? state.lastPlanetId;

  const value: ProgressContextValue = {
    completed,
    isCompleted,
    completePlanet,
    visitPlanet,
    resetProgress,
    nextId,
    continueId,
    level,
    earned,
    earnedIds,
    streak: state.streak.count,
    history: state.history,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
}
