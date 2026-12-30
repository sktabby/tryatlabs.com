import { motion, useReducedMotion } from 'framer-motion';
import type { BadgeDef } from '../data/types';
import { BoltIcon } from './Icons';

interface XPBurstProps {
  xp: number;
  badges: BadgeDef[];
  onDone: () => void;
}

const PARTICLES = 14;

// Celebratory overlay shown when a planet is completed: a gold XP burst plus any
// newly earned badges. Gold/amber is reserved for exactly this — XP & badges.
export function XPBurst({ xp, badges, onDone }: XPBurstProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-space-void/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onDone}
    >
      <div className="relative flex flex-col items-center">
        {/* radiating particles */}
        {!reduce &&
          Array.from({ length: PARTICLES }).map((_, i) => {
            const angle = (i / PARTICLES) * Math.PI * 2;
            const dist = 90 + Math.random() * 60;
            return (
              <motion.span
                key={i}
                className="absolute h-2 w-2 rounded-full bg-xp"
                style={{ boxShadow: '0 0 8px rgba(255,207,92,0.9)' }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(angle) * dist,
                  y: Math.sin(angle) * dist,
                  opacity: 0,
                  scale: 0.3,
                }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            );
          })}

        <motion.div
          className="flex items-center gap-2 rounded-full border border-xp/40 bg-xp/15 px-6 py-3 text-xp shadow-[0_0_50px_-6px_rgba(255,207,92,0.7)]"
          initial={{ scale: reduce ? 1 : 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        >
          <BoltIcon className="h-7 w-7" />
          <span className="font-display text-3xl font-700 tabular-nums">+{xp} XP</span>
        </motion.div>

        <motion.p
          className="mt-4 text-sm text-slate-300"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          Planet complete!
        </motion.p>

        {badges.length > 0 && (
          <motion.div
            className="mt-5 flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {badges.map((b) => (
              <div
                key={b.id}
                className="flex items-center gap-2 rounded-xl border border-xp/30 bg-xp/10 px-3 py-2"
              >
                <span className="text-2xl">{b.glyph}</span>
                <div className="text-left">
                  <p className="text-xs font-semibold text-xp">Badge unlocked</p>
                  <p className="text-sm text-white">{b.name}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        <motion.button
          onClick={onDone}
          className="mt-7 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Continue
        </motion.button>
      </div>
    </motion.div>
  );
}
