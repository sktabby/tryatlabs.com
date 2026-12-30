import { useId, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { mulberry32 } from '../../lib/prng';

// ---------------------------------------------------------------------------
// A universe as a REAL-looking nebula / star-forming region: turbulence-
// displaced gas clouds with mottled density, dark dust patches, an embedded
// cluster of hot stars (with diffraction spikes on the brightest), and a deep
// field of faint background stars. Pure SVG filters — no WebGL, no images.
// Deterministic via a seeded PRNG so prerendered HTML hydrates cleanly.
// ---------------------------------------------------------------------------

export interface NebulaProps {
  size: number;
  colors: [string, string, string]; // [highlight, mid, shadow]
  glowColor?: string;
  dim?: boolean;
  /** Vary the cloud shapes + star scatter per instance. */
  seed?: number;
}

function Spike({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  // A hot star with 4-point diffraction spikes.
  return (
    <g>
      <line x1={x - r * 3.2} y1={y} x2={x + r * 3.2} y2={y} stroke={color} strokeWidth={r * 0.35} opacity="0.8" />
      <line x1={x} y1={y - r * 3.2} x2={x} y2={y + r * 3.2} stroke={color} strokeWidth={r * 0.35} opacity="0.8" />
      <circle cx={x} cy={y} r={r * 1.6} fill={color} opacity="0.35" />
      <circle cx={x} cy={y} r={r * 0.8} fill="#ffffff" />
    </g>
  );
}

export function Nebula({ size, colors, glowColor, dim = false, seed = 7 }: NebulaProps) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const [hi, mid, lo] = colors;
  const glowC = glowColor ?? mid;

  const { blobs, dust, stars, cluster, spikes } = useMemo(() => {
    const rnd = mulberry32(seed * 7919 + 13);
    // Gas blobs — layered soft ellipses, displaced by turbulence into clouds.
    const blobs = Array.from({ length: 7 }).map((_, i) => ({
      cx: 30 + rnd() * 40,
      cy: 30 + rnd() * 40,
      rx: 14 + rnd() * 22,
      ry: 10 + rnd() * 18,
      rot: rnd() * 180,
      color: i < 3 ? mid : i < 5 ? hi : lo,
      o: 0.28 + rnd() * 0.3,
    }));
    // Dark dust patches carved into the gas.
    const dust = Array.from({ length: 4 }).map(() => ({
      cx: 28 + rnd() * 44,
      cy: 28 + rnd() * 44,
      rx: 7 + rnd() * 12,
      ry: 4 + rnd() * 8,
      rot: rnd() * 180,
      o: 0.25 + rnd() * 0.25,
    }));
    // Deep-field stars across the whole tile.
    const stars = Array.from({ length: 46 }).map(() => ({
      x: rnd() * 100,
      y: rnd() * 100,
      r: 0.25 + rnd() * 0.85,
      o: 0.35 + rnd() * 0.6,
      tw: rnd() > 0.78, // some twinkle
      delay: rnd() * 4,
    }));
    // Embedded young cluster near the core.
    const cluster = Array.from({ length: 14 }).map(() => {
      const ang = rnd() * Math.PI * 2;
      const rad = rnd() * rnd() * 14;
      return {
        x: 50 + Math.cos(ang) * rad,
        y: 48 + Math.sin(ang) * rad,
        r: 0.5 + rnd() * 1.1,
      };
    });
    // 2–3 bright spiked stars.
    const spikes = Array.from({ length: 2 + Math.floor(rnd() * 2) }).map(() => ({
      x: 36 + rnd() * 30,
      y: 34 + rnd() * 30,
      r: 1.1 + rnd() * 0.9,
    }));
    return { blobs, dust, stars, cluster, spikes };
  }, [seed, hi, mid, lo]);

  return (
    <motion.div
      className="relative"
      style={{
        width: size,
        height: size,
        opacity: dim ? 0.45 : 1,
        filter: dim
          ? 'grayscale(0.6) brightness(0.75)'
          : `drop-shadow(0 0 ${size * 0.14}px ${glowC}66)`,
      }}
      animate={reduce ? undefined : { scale: [1, 1.025, 1] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: 'visible' }}>
        <defs>
          {/* Organic cloud edges: turbulence displaces the soft blobs. */}
          <filter id={`cloud-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.055"
              numOctaves="4"
              seed={seed}
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="26" />
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          {/* Fine mottling for the dust lanes. */}
          <filter id={`dust-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed={seed + 5} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="20" />
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
          <radialGradient id={`halo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={mid} stopOpacity="0.5" />
            <stop offset="60%" stopColor={lo} stopOpacity="0.18" />
            <stop offset="100%" stopColor={lo} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`coreglow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="35%" stopColor={hi} stopOpacity="0.6" />
            <stop offset="100%" stopColor={hi} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Faint outer halo */}
        <circle cx="50" cy="50" r="52" fill={`url(#halo-${uid})`} />

        {/* Gas clouds — displaced into organic shapes */}
        <g filter={`url(#cloud-${uid})`}>
          {blobs.map((b, i) => (
            <ellipse
              key={i}
              cx={b.cx}
              cy={b.cy}
              rx={b.rx}
              ry={b.ry}
              fill={b.color}
              opacity={b.o}
              transform={`rotate(${b.rot} ${b.cx} ${b.cy})`}
            />
          ))}
        </g>

        {/* Dark dust carved into the cloud */}
        <g filter={`url(#dust-${uid})`}>
          {dust.map((d, i) => (
            <ellipse
              key={i}
              cx={d.cx}
              cy={d.cy}
              rx={d.rx}
              ry={d.ry}
              fill="#02030a"
              opacity={d.o}
              transform={`rotate(${d.rot} ${d.cx} ${d.cy})`}
            />
          ))}
        </g>

        {/* Bright star-forming core */}
        <ellipse cx="50" cy="48" rx="16" ry="13" fill={`url(#coreglow-${uid})`} />

        {/* Embedded star cluster */}
        {cluster.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" opacity="0.9" />
        ))}

        {/* Bright spiked stars */}
        {spikes.map((s, i) => (
          <Spike key={i} x={s.x} y={s.y} r={s.r} color={hi} />
        ))}

        {/* Deep-field stars (a few twinkle) */}
        {stars.map((s, i) =>
          s.tw && !reduce ? (
            <motion.circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#ffffff"
              initial={{ opacity: s.o * 0.4 }}
              animate={{ opacity: [s.o * 0.4, s.o, s.o * 0.4] }}
              transition={{ duration: 3 + s.delay, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
            />
          ) : (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" opacity={s.o} />
          )
        )}
      </svg>
    </motion.div>
  );
}
