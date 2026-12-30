import { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

// ---------------------------------------------------------------------------
// Parallax starfield. Three layers of stars rendered as a single element each
// via a big box-shadow string (very cheap to paint). Far layers drift slower
// than near ones. Respects prefers-reduced-motion (renders static).
// ---------------------------------------------------------------------------

const BAND = 2000; // vertical tile height that the drift animation loops over

function starShadows(count: number, spread: number, maxSize: number): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round(Math.random() * spread);
    const y = Math.round(Math.random() * BAND);
    const bright = 0.5 + Math.random() * 0.5;
    const blur = Math.random() < 0.15 ? 1 : 0;
    // Duplicate one band below so the loop is seamless.
    parts.push(`${x}px ${y}px ${blur}px ${maxSize}px rgba(255,255,255,${bright.toFixed(2)})`);
    parts.push(`${x}px ${y + BAND}px ${blur}px ${maxSize}px rgba(255,255,255,${bright.toFixed(2)})`);
  }
  return parts.join(',');
}

interface LayerProps {
  shadow: string;
  duration: number;
  animate: boolean;
  opacity: number;
}

function StarLayer({ shadow, duration, animate, opacity }: LayerProps) {
  return (
    <div
      aria-hidden
      className="absolute left-0 top-0 h-px w-px rounded-full"
      style={{
        boxShadow: shadow,
        opacity,
        animation: animate ? `drift ${duration}s linear infinite` : undefined,
      }}
    />
  );
}

export function Starfield() {
  const reduce = useReducedMotion();

  // Generated once per mount; the randomness is fine to be non-deterministic.
  const far = useMemo(() => starShadows(90, 1600, 0.4), []);
  const mid = useMemo(() => starShadows(60, 1600, 0.7), []);
  const near = useMemo(() => starShadows(28, 1600, 1.1), []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 120% 80% at 50% -10%, #10123a 0%, #080a1a 45%, #05060f 100%)',
      }}
    >
      {/* faint nebula wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(40% 40% at 78% 18%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0) 70%), radial-gradient(45% 45% at 15% 80%, rgba(59,130,246,0.10) 0%, rgba(59,130,246,0) 70%)',
        }}
      />
      <StarLayer shadow={far} duration={260} animate={!reduce} opacity={0.7} />
      <StarLayer shadow={mid} duration={160} animate={!reduce} opacity={0.85} />
      <StarLayer shadow={near} duration={90} animate={!reduce} opacity={1} />
    </div>
  );
}
