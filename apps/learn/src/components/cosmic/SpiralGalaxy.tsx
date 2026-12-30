import { useId, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { mulberry32 } from '../../lib/prng';

// ---------------------------------------------------------------------------
// A galaxy as a REAL-looking tilted spiral (think Andromeda at an angle):
// a faint outer halo, a luminous disc, hundreds of jittered star dots tracing
// two log-spiral arms, dark dust lanes hugging the arms' inner edges, and a
// blazing white core. The whole disc slowly rotates INSIDE the tilt transform,
// so it spins like a real inclined disc. Pure SVG — no WebGL, no images.
// Deterministic via a seeded PRNG (prerender/hydration safe).
// ---------------------------------------------------------------------------

export interface SpiralGalaxyProps {
  size: number;
  colors: [string, string, string]; // [highlight, mid, shadow]
  glowColor?: string;
  dim?: boolean;
  /** Vary star scatter + tilt per instance. */
  seed?: number;
}

interface Dot {
  x: number;
  y: number;
  r: number;
  o: number;
  c: string;
}

export function SpiralGalaxy({ size, colors, glowColor, dim = false, seed = 3 }: SpiralGalaxyProps) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const [hi, mid, lo] = colors;
  const glowC = glowColor ?? mid;

  const { dots, dustDots, fieldStars, tilt, squash } = useMemo(() => {
    const rnd = mulberry32(seed * 104729 + 41);
    const tilt = -18 - rnd() * 24; // degrees
    const squash = 0.38 + rnd() * 0.14; // disc inclination

    const ARMS = 2;
    const dots: Dot[] = [];
    const dustDots: Dot[] = [];

    for (let a = 0; a < ARMS; a++) {
      const armOffset = (a / ARMS) * Math.PI * 2;
      for (let i = 0; i < 130; i++) {
        const t = rnd(); // 0..1 along the arm
        const angle = armOffset + t * Math.PI * 2.4;
        const radius = 5 + t * 42;
        // Gaussian-ish jitter that widens with radius
        const jitter = (rnd() + rnd() + rnd() - 1.5) * (1.5 + t * 5);
        const x = (radius + jitter) * Math.cos(angle);
        const y = (radius + jitter) * Math.sin(angle);
        const w = rnd();
        dots.push({
          x,
          y,
          r: 0.25 + rnd() * (t < 0.3 ? 1.0 : 0.7),
          o: 0.85 - t * 0.45 + rnd() * 0.15,
          c: w > 0.82 ? '#ffffff' : w > 0.4 ? hi : mid,
        });
        // dust hugs the inner edge of each arm
        if (rnd() > 0.55 && t > 0.15) {
          const dr = radius - 2.5 + (rnd() - 0.5) * 2;
          dustDots.push({
            x: dr * Math.cos(angle),
            y: dr * Math.sin(angle),
            r: 1.2 + rnd() * 2.2,
            o: 0.16 + rnd() * 0.2,
            c: '#02030a',
          });
        }
      }
    }
    // sparse stars scattered across the whole disc between arms
    for (let i = 0; i < 60; i++) {
      const ang = rnd() * Math.PI * 2;
      const rad = Math.sqrt(rnd()) * 46;
      dots.push({
        x: rad * Math.cos(ang),
        y: rad * Math.sin(ang),
        r: 0.2 + rnd() * 0.5,
        o: 0.2 + rnd() * 0.35,
        c: rnd() > 0.5 ? hi : '#ffffff',
      });
    }
    // foreground field stars (outside the tilted disc)
    const fieldStars = Array.from({ length: 22 }).map(() => ({
      x: rnd() * 100,
      y: rnd() * 100,
      r: 0.25 + rnd() * 0.7,
      o: 0.3 + rnd() * 0.55,
    }));
    return { dots, dustDots, fieldStars, tilt, squash };
  }, [seed, hi, mid]);

  return (
    <div
      style={{
        width: size,
        height: size,
        opacity: dim ? 0.42 : 1,
        filter: dim
          ? 'grayscale(0.6) brightness(0.7)'
          : `drop-shadow(0 0 ${size * 0.13}px ${glowC}77)`,
      }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id={`ghalo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={mid} stopOpacity="0.55" />
            <stop offset="45%" stopColor={mid} stopOpacity="0.22" />
            <stop offset="100%" stopColor={lo} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`gcore-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#fff3fb" stopOpacity="0.95" />
            <stop offset="65%" stopColor={hi} stopOpacity="0.55" />
            <stop offset="100%" stopColor={hi} stopOpacity="0" />
          </radialGradient>
          <filter id={`gblur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
          <filter id={`gblur2-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>

        {/* Everything disc-shaped lives inside the tilt transform. */}
        <g transform={`translate(50 50) rotate(${tilt}) scale(1 ${squash})`}>
          {/* outer halo + luminous disc */}
          <circle r="52" fill={`url(#ghalo-${uid})`} />
          <circle r="34" fill={mid} opacity="0.14" filter={`url(#gblur-${uid})`} />

          {/* rotating disc: arms, dust, inter-arm stars */}
          <g>
            {/* blurred arm underglow */}
            <g filter={`url(#gblur-${uid})`}>
              {dots
                .filter((_, i) => i % 5 === 0)
                .map((d, i) => (
                  <circle key={i} cx={d.x} cy={d.y} r={d.r * 2.6} fill={d.c} opacity={d.o * 0.35} />
                ))}
            </g>
            {/* dust lanes */}
            <g filter={`url(#gblur2-${uid})`}>
              {dustDots.map((d, i) => (
                <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} opacity={d.o} />
              ))}
            </g>
            {/* star dots */}
            {dots.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} opacity={Math.min(1, d.o)} />
            ))}
            {!reduce && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0"
                to="360"
                dur="140s"
                repeatCount="indefinite"
              />
            )}
          </g>

          {/* blazing core (bulge) */}
          <ellipse rx="15" ry="12" fill={`url(#gcore-${uid})`} />
          <circle r="3.4" fill="#ffffff" />
        </g>

        {/* foreground field stars */}
        {fieldStars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" opacity={s.o} />
        ))}
      </svg>
    </div>
  );
}
