import { useCallback, useEffect, useRef, useState } from 'react';
import type { Task } from '../data/types';
import { TaskRunner } from './TaskRunner';

// Renders every task on a planet and reports upward once ALL are solved. Bosses
// pass several tasks (a multi-step practical challenge); normal planets pass one.
export function TaskList({
  tasks,
  onAllSolved,
}: {
  tasks: Task[];
  onAllSolved: (allSolved: boolean) => void;
}) {
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});

  // Stable per-task callbacks so TaskRunner effects don't re-fire in a loop.
  const handlers = useRef<Record<string, (v: boolean) => void>>({});
  const getHandler = useCallback((id: string) => {
    if (!handlers.current[id]) {
      handlers.current[id] = (v: boolean) =>
        setSolvedMap((m) => (m[id] === v ? m : { ...m, [id]: v }));
    }
    return handlers.current[id];
  }, []);

  const allSolved = tasks.every((t) => solvedMap[t.id]);

  useEffect(() => {
    onAllSolved(allSolved);
  }, [allSolved, onAllSolved]);

  const solvedCount = tasks.filter((t) => solvedMap[t.id]).length;

  return (
    <div className="space-y-4">
      {tasks.length > 1 && (
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {solvedCount}/{tasks.length} challenges complete
        </p>
      )}
      {tasks.map((task, i) => (
        <TaskRunner key={task.id} task={task} index={i} onSolved={getHandler(task.id)} />
      ))}
    </div>
  );
}
