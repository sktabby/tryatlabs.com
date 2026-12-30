import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { Task } from '../data/types';
import { CheckIcon } from './Icons';

// ---------------------------------------------------------------------------
// Renders a single practical task (switch on task.kind). Handles instant
// feedback, retry, a revealable hint + model solution, and reports its solved
// state upward via onSolved. XP is only awarded once every task is solved, so
// "solved" here means a correct answer (input kinds) or self-confirmation
// (build-it). All checking is client-side — no code execution.
// ---------------------------------------------------------------------------

const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.;,]+$/, '');

function matches(input: string, answers: string[]): boolean {
  const a = norm(input);
  if (!a) return false;
  return answers.some((ans) => norm(ans) === a);
}

function CodeSnippet({ code, lang = 'python' }: { code: string; lang?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0a0c1c]">
      <div className="border-b border-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
        {lang}
      </div>
      <pre className="overflow-x-auto px-3 py-2.5 text-sm leading-relaxed">
        <code className="font-mono text-slate-200">{code}</code>
      </pre>
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface TaskRunnerProps {
  task: Task;
  index: number;
  onSolved: (solved: boolean) => void;
}

export function TaskRunner({ task, index, onSolved }: TaskRunnerProps) {
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    onSolved(solved);
  }, [solved, onSolved]);

  return (
    <div
      className={`rounded-xl border p-4 transition-colors sm:p-5 ${
        solved ? 'border-emerald-400/40 bg-emerald-500/[0.06]' : 'border-violet-400/25 bg-violet-500/[0.05]'
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 font-display text-base font-600 text-white">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet-500/20 text-xs text-violet-200">
            {index + 1}
          </span>
          {task.title ?? 'Your task'}
        </h3>
        {solved && (
          <span className="flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-200">
            <CheckIcon className="h-3.5 w-3.5" /> Done
          </span>
        )}
      </div>

      <p className="mb-3 text-sm leading-relaxed text-slate-200">{task.prompt}</p>

      <TaskBody task={task} solved={solved} setSolved={setSolved} showSolution={showSolution} />

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setShowHint((h) => !h)}
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:text-white"
        >
          💡 {showHint ? 'Hide hint' : 'Hint'}
        </button>
        <button
          onClick={() => setShowSolution((s) => !s)}
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:text-white"
        >
          {showSolution ? 'Hide solution' : 'Reveal solution'}
        </button>
      </div>

      {showHint && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-3 py-2 text-sm text-amber-100/90"
        >
          {task.hint}
        </motion.p>
      )}

      {showSolution && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3"
        >
          {task.kind === 'build-it' ? (
            <CodeSnippet code={task.solution} />
          ) : (
            <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
              {task.solution}
            </p>
          )}
          {task.kind === 'build-it' && (
            <button
              onClick={() => setSolved(true)}
              className="mt-3 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20"
            >
              I built this — mark done
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}

// --- Per-kind interactive bodies -------------------------------------------

function TaskBody({
  task,
  solved,
  setSolved,
  showSolution,
}: {
  task: Task;
  solved: boolean;
  setSolved: (v: boolean) => void;
  showSolution: boolean;
}) {
  switch (task.kind) {
    case 'predict-output':
      return (
        <div className="space-y-3">
          <CodeSnippet code={task.code} lang={task.lang} />
          <TextCheck
            answers={task.answers}
            placeholder={task.placeholder ?? 'What does it print?'}
            solved={solved}
            setSolved={setSolved}
          />
        </div>
      );
    case 'short-answer':
      return (
        <div className="space-y-3">
          {task.code && <CodeSnippet code={task.code} lang="text" />}
          <TextCheck
            answers={task.answers}
            placeholder={task.placeholder ?? 'Type your answer'}
            solved={solved}
            setSolved={setSolved}
          />
        </div>
      );
    case 'fill-blank':
      return (
        <div className="space-y-3">
          <CodeSnippet code={task.code} lang="python" />
          {task.options ? (
            <OptionCheck
              options={task.options}
              isCorrect={(opt) => matches(opt, task.answers)}
              solved={solved}
              setSolved={setSolved}
            />
          ) : (
            <TextCheck
              answers={task.answers}
              placeholder={task.placeholder ?? 'Fill in the blank (▢)'}
              solved={solved}
              setSolved={setSolved}
            />
          )}
        </div>
      );
    case 'fix-bug':
      return (
        <div className="space-y-3">
          <CodeSnippet code={task.code} lang="python" />
          <OptionCheck
            options={task.options}
            isCorrect={(_opt, i) => i === task.answerIndex}
            solved={solved}
            setSolved={setSolved}
          />
        </div>
      );
    case 'reorder':
      return <Reorder steps={task.steps} solved={solved} setSolved={setSolved} />;
    case 'build-it':
      return (
        <BuildIt
          requirements={task.requirements}
          starter={task.starter}
          solved={solved}
          setSolved={setSolved}
          showSolution={showSolution}
        />
      );
  }
}

// --- Reusable checkers ------------------------------------------------------

function TextCheck({
  answers,
  placeholder,
  solved,
  setSolved,
}: {
  answers: string[];
  placeholder: string;
  solved: boolean;
  setSolved: (v: boolean) => void;
}) {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'wrong'>('idle');

  function check() {
    if (matches(value, answers)) {
      setSolved(true);
      setStatus('idle');
    } else {
      setStatus('wrong');
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          disabled={solved}
          onChange={(e) => {
            setValue(e.target.value);
            setStatus('idle');
          }}
          onKeyDown={(e) => e.key === 'Enter' && check()}
          placeholder={placeholder}
          className={`flex-1 rounded-lg border bg-black/30 px-3 py-2 font-mono text-sm text-white outline-none transition-colors placeholder:text-slate-600 ${
            solved
              ? 'border-emerald-400/50'
              : status === 'wrong'
                ? 'border-rose-400/50 focus:border-rose-400'
                : 'border-white/15 focus:border-violet-400'
          }`}
        />
        {!solved && (
          <button
            onClick={check}
            className="rounded-lg bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
          >
            Check
          </button>
        )}
      </div>
      {solved ? (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-emerald-300">
          <CheckIcon className="h-4 w-4" /> Correct!
        </p>
      ) : status === 'wrong' ? (
        <p className="mt-2 text-sm text-rose-300">Not quite — try again, or use the hint below.</p>
      ) : null}
    </div>
  );
}

function OptionCheck({
  options,
  isCorrect,
  solved,
  setSolved,
}: {
  options: string[];
  isCorrect: (opt: string, i: number) => boolean;
  solved: boolean;
  setSolved: (v: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);

  function choose(i: number) {
    if (solved) return;
    setPicked(i);
    if (isCorrect(options[i], i)) setSolved(true);
  }

  return (
    <div className="grid gap-2">
      {options.map((opt, i) => {
        const chosen = picked === i;
        const right = solved && chosen;
        const wrong = !solved && chosen;
        return (
          <button
            key={i}
            disabled={solved}
            onClick={() => choose(i)}
            className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-left font-mono text-sm transition-colors ${
              right
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-100'
                : wrong
                  ? 'border-rose-400/50 bg-rose-400/15 text-rose-100'
                  : 'border-white/10 bg-white/[0.02] text-slate-200 hover:border-violet-400/40 hover:bg-violet-500/10'
            }`}
          >
            <span>{opt}</span>
            {right && <CheckIcon className="h-4 w-4 shrink-0" />}
          </button>
        );
      })}
      {picked !== null && !solved && (
        <p className="text-sm text-rose-300">Not that one — try again.</p>
      )}
    </div>
  );
}

function Reorder({
  steps,
  solved,
  setSolved,
}: {
  steps: string[];
  solved: boolean;
  setSolved: (v: boolean) => void;
}) {
  // Shuffle once (guaranteeing it isn't already in the right order).
  const [order, setOrder] = useState<number[]>(() => {
    const idx = steps.map((_, i) => i);
    if (steps.length < 2) return idx;
    let s = shuffle(idx);
    if (s.every((v, i) => v === i)) s = [...s.slice(1), s[0]];
    return s;
  });
  const [checked, setChecked] = useState<'idle' | 'wrong'>('idle');

  function move(pos: number, dir: -1 | 1) {
    if (solved) return;
    const next = [...order];
    const target = pos + dir;
    if (target < 0 || target >= next.length) return;
    [next[pos], next[target]] = [next[target], next[pos]];
    setOrder(next);
    setChecked('idle');
  }

  function check() {
    if (order.every((v, i) => v === i)) setSolved(true);
    else setChecked('wrong');
  }

  return (
    <div>
      <ol className="space-y-2">
        {order.map((stepIdx, pos) => (
          <li
            key={stepIdx}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${
              solved ? 'border-emerald-400/40 bg-emerald-500/10' : 'border-white/10 bg-white/[0.03]'
            }`}
          >
            <span className="w-5 text-center text-xs text-slate-500">{pos + 1}</span>
            <code className="flex-1 font-mono text-sm text-slate-200">{steps[stepIdx]}</code>
            {!solved && (
              <span className="flex flex-col">
                <button
                  onClick={() => move(pos, -1)}
                  disabled={pos === 0}
                  className="px-1 text-slate-400 hover:text-white disabled:opacity-20"
                  aria-label="Move up"
                >
                  ▲
                </button>
                <button
                  onClick={() => move(pos, 1)}
                  disabled={pos === order.length - 1}
                  className="px-1 text-slate-400 hover:text-white disabled:opacity-20"
                  aria-label="Move down"
                >
                  ▼
                </button>
              </span>
            )}
          </li>
        ))}
      </ol>
      {!solved && (
        <div className="mt-3">
          <button
            onClick={check}
            className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
          >
            Check order
          </button>
          {checked === 'wrong' && (
            <p className="mt-2 text-sm text-rose-300">Not the right sequence yet — keep arranging.</p>
          )}
        </div>
      )}
      {solved && (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-emerald-300">
          <CheckIcon className="h-4 w-4" /> Perfect order!
        </p>
      )}
    </div>
  );
}

function BuildIt({
  requirements,
  starter,
  solved,
  setSolved,
  showSolution,
}: {
  requirements: string[];
  starter?: string;
  solved: boolean;
  setSolved: (v: boolean) => void;
  showSolution: boolean;
}) {
  const [ticks, setTicks] = useState<boolean[]>(() => requirements.map(() => false));
  const allTicked = useMemo(() => ticks.every(Boolean), [ticks]);

  useEffect(() => {
    if (allTicked) setSolved(true);
  }, [allTicked, setSolved]);

  function toggle(i: number) {
    setTicks((t) => t.map((v, j) => (j === i ? !v : v)));
  }

  return (
    <div className="space-y-3">
      {starter && <CodeSnippet code={starter} lang="python" />}
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        Requirements — tick each once your solution does it
      </p>
      <ul className="space-y-2">
        {requirements.map((req, i) => (
          <li key={i}>
            <button
              onClick={() => toggle(i)}
              className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                ticks[i]
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100'
                  : 'border-white/10 bg-white/[0.02] text-slate-200 hover:border-violet-400/40'
              }`}
            >
              <span
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border ${
                  ticks[i] ? 'border-emerald-400 bg-emerald-400/20 text-emerald-200' : 'border-white/25'
                }`}
              >
                {ticks[i] && <CheckIcon className="h-3.5 w-3.5" />}
              </span>
              <span>{req}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate-500">
        Work it out in your own editor, then confirm each requirement.
        {!showSolution && ' Stuck? Reveal the model solution below.'}
      </p>
      {solved && (
        <p className="flex items-center gap-1.5 text-sm text-emerald-300">
          <CheckIcon className="h-4 w-4" /> Challenge complete!
        </p>
      )}
    </div>
  );
}
