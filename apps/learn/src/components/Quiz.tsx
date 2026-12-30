import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { QuizQuestion } from '../data/types';
import { CheckIcon } from './Icons';

// Interactive quiz with instant feedback. Wrong answers can be retried; the
// planet is considered "passed" once every question is answered correctly.
export function Quiz({
  questions,
  onPassed,
}: {
  questions: QuizQuestion[];
  onPassed: (passed: boolean) => void;
}) {
  // per-question: index of the currently selected option (or null)
  const [selected, setSelected] = useState<Record<string, number | null>>({});
  const [correct, setCorrect] = useState<Record<string, boolean>>({});

  const allCorrect = questions.every((q) => correct[q.id]);

  useEffect(() => {
    onPassed(allCorrect);
  }, [allCorrect, onPassed]);

  function choose(q: QuizQuestion, optionIndex: number) {
    if (correct[q.id]) return; // already solved — leave it locked
    setSelected((s) => ({ ...s, [q.id]: optionIndex }));
    setCorrect((c) => ({ ...c, [q.id]: optionIndex === q.answerIndex }));
  }

  return (
    <div className="space-y-6">
      {questions.map((q, qi) => {
        const sel = selected[q.id];
        const isCorrect = correct[q.id];
        const answered = sel !== undefined && sel !== null;
        return (
          <div key={q.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="mb-3 flex gap-2 font-medium text-white">
              <span className="text-violet-400">Q{qi + 1}.</span>
              <span>{q.prompt}</span>
            </p>
            <div className="grid gap-2">
              {q.options.map((opt, oi) => {
                const chosen = sel === oi;
                const showRight = isCorrect && chosen;
                const showWrong = answered && !isCorrect && chosen;
                return (
                  <button
                    key={oi}
                    onClick={() => choose(q, oi)}
                    disabled={isCorrect}
                    className={[
                      'flex items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition-colors',
                      showRight
                        ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-100'
                        : showWrong
                          ? 'border-rose-400/50 bg-rose-400/15 text-rose-100'
                          : 'border-white/10 bg-white/[0.02] text-slate-200 hover:border-violet-400/40 hover:bg-violet-500/10',
                      isCorrect && !chosen ? 'opacity-50' : '',
                    ].join(' ')}
                  >
                    <span>{opt}</span>
                    {showRight && <CheckIcon className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
            {answered && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-3 text-sm ${isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}
              >
                {isCorrect ? q.feedbackCorrect : q.feedbackWrong}
              </motion.p>
            )}
          </div>
        );
      })}
    </div>
  );
}
