import type { Task } from '../data/types';
import { LessonBody } from './LessonBody';
import type { Block } from '../data/types';

/** Read-only version of a task: the question without its answer, hint or solution. */
export function taskPreviewBlocks(task: Task): Block[] {
  const blocks: Block[] = [{ kind: 'p', text: task.prompt }];
  if ('code' in task && task.code) blocks.push({ kind: 'code', lang: 'python', code: task.code });
  if (task.kind === 'build-it') {
    blocks.push({ kind: 'list', items: task.requirements });
    if (task.starter) blocks.push({ kind: 'code', lang: 'python', code: task.starter });
  } else if (task.kind === 'reorder') {
    // `steps` is stored in the correct order, so list them alphabetically here.
    blocks.push({ kind: 'list', items: [...task.steps].sort() });
  } else if ('options' in task && task.options) {
    blocks.push({ kind: 'list', items: task.options });
  }
  return blocks;
}

/** Shown on locked planets so visitors can read the exercises before unlocking them. */
export function TaskPreview({ tasks }: { tasks: Task[] }) {
  return (
    <div className="space-y-6">
      {tasks.map((t, i) => (
        <section key={t.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="mb-3 font-display text-base font-600 text-white">
            {t.title ?? `Exercise ${i + 1}`}
          </h3>
          <LessonBody blocks={taskPreviewBlocks(t)} />
        </section>
      ))}
    </div>
  );
}
