import { useId } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SUN_COLORS, SUN_GLOW } from '../../lib/palette';

// ---------------------------------------------------------------------------
// A solar system as an icon: a central glowing sun with 2–3 thin orbit rings,
// each carrying a tiny planet that slowly orbits (SMIL rotation, only emitted
// when motion is allowed). Used for solar-system nodes on the System map, and
// (with orbits hidden) as the central sun on the Orbit map.
// ---------------------------------------------------------------------------

export interface SolarSystemIconProps {
  size: number;
  /** Tint for the tiny orbiting planets + rings. */
  colors?: [string, string, string];
  glowColor?: string;
  dim?: boolean;
  /** Show orbit rings + planets (true) or just the sun (false). */
  orbits?: boolean;
}

const RINGS = [
  { r: 24, dur: 26, planetR: 2.6 },
  { r: 34, dur: 40, planetR: 3.2 },
  { r: 44, dur: 58, planetR: 2.2 },
];

export function SolarSystemIcon({
  size,
  colors = ['#c7d2fe', '#a855f7', '#4c1d95'],
  glowColor,
  dim = false,
  orbits = true,
}: SolarSystemIconProps) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const [sunHi, sunMid] = SUN_COLORS;
  const planetC = colors[1];

  return (
    <div
      style={{
        width: size,
        height: size,
        opacity: dim ? 0.5 : 1,
        filter: dim ? 'grayscale(0.55)' : `drop-shadow(0 0 ${size * 0.18}px ${SUN_GLOW}cc)`,
      }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id={`sun-${uid}`} cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor={sunHi} />
            <stop offset="100%" stopColor={sunMid} />
          </radialGradient>
        </defs>

        {orbits &&
          RINGS.map((ring, i) => (
            <g key={i}>
              <circle
                cx="50"
                cy="50"
                r={ring.r}
                fill="none"
                stroke={glowColor ?? planetC}
                strokeOpacity={dim ? 0.15 : 0.3}
                strokeWidth="0.6"
              />
              <g>
                <circle cx={50 + ring.r} cy="50" r={ring.planetR} fill={planetC} />
                {!reduce && (
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from={`${i * 90} 50 50`}
                    to={`${i * 90 + 360} 50 50`}
                    dur={`${ring.dur}s`}
                    repeatCount="indefinite"
                  />
                )}
              </g>
            </g>
          ))}

        {/* sun */}
        <circle cx="50" cy="50" r="13" fill={`url(#sun-${uid})`} />
        <circle cx="50" cy="50" r="13" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.5" />
      </svg>
    </div>
  );
}
