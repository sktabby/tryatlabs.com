import { useId } from 'react';

// ---------------------------------------------------------------------------
// A textured planet: a lit sphere with surface bands + craters (layered SVG
// gradients, not a flat disc) and an optional tilted Saturn ring. Palette and
// ring come from the planet type (see src/lib/palette.ts). No WebGL.
// ---------------------------------------------------------------------------

export interface PlanetSphereProps {
  size: number;
  colors: [string, string, string]; // [highlight, mid, shadow]
  glowColor?: string;
  glow?: number; // 0..1.4
  dim?: boolean;
  ringed?: boolean;
}

export function PlanetSphere({
  size,
  colors,
  glowColor,
  glow = 0.7,
  dim = false,
  ringed = false,
}: PlanetSphereProps) {
  const uid = useId().replace(/:/g, '');
  const [hi, mid, lo] = colors;
  const glowC = glowColor ?? mid;
  const glowPx = dim ? 0 : Math.round(size * glow * 0.5);

  return (
    <div
      style={{
        width: size,
        height: size,
        filter: dim
          ? 'grayscale(0.55) brightness(0.7)'
          : `drop-shadow(0 0 ${glowPx}px ${glowC}aa)`,
        opacity: dim ? 0.5 : 1,
      }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id={`sph-${uid}`} cx="38%" cy="30%" r="75%">
            <stop offset="0%" stopColor={hi} />
            <stop offset="45%" stopColor={mid} />
            <stop offset="100%" stopColor={lo} />
          </radialGradient>
          <linearGradient id={`band-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={hi} stopOpacity="0" />
            <stop offset="50%" stopColor={hi} stopOpacity="0.5" />
            <stop offset="100%" stopColor={lo} stopOpacity="0" />
          </linearGradient>
          <clipPath id={`clip-${uid}`}>
            <circle cx="50" cy="50" r="30" />
          </clipPath>
        </defs>

        {/* Ring — back half, drawn behind the sphere */}
        {ringed && (
          <g transform="rotate(-20 50 50)">
            <ellipse
              cx="50"
              cy="50"
              rx="47"
              ry="15"
              fill="none"
              stroke={glowC}
              strokeWidth="3.5"
              opacity="0.55"
            />
          </g>
        )}

        {/* Planet body */}
        <circle cx="50" cy="50" r="30" fill={`url(#sph-${uid})`} />

        {/* Surface texture — bands + craters, clipped to the sphere */}
        <g clipPath={`url(#clip-${uid})`}>
          <ellipse cx="50" cy="38" rx="34" ry="4.5" fill={`url(#band-${uid})`} opacity="0.7" />
          <ellipse cx="50" cy="52" rx="34" ry="6" fill={`url(#band-${uid})`} opacity="0.6" />
          <ellipse cx="50" cy="64" rx="34" ry="4" fill={`url(#band-${uid})`} opacity="0.5" />
          <circle cx="60" cy="60" r="4.5" fill={lo} opacity="0.35" />
          <circle cx="40" cy="63" r="3" fill={lo} opacity="0.3" />
          <circle cx="63" cy="44" r="2.4" fill={lo} opacity="0.3" />
          {/* terminator shading on the lower-right */}
          <circle cx="62" cy="60" r="30" fill="#000" opacity="0.18" />
        </g>

        {/* Specular highlight */}
        <ellipse cx="40" cy="37" rx="8" ry="5" fill="#ffffff" opacity={dim ? 0.15 : 0.5} />

        {/* Ring — front half (lower arc), drawn over the sphere */}
        {ringed && (
          <g transform="rotate(-20 50 50)" clipPath={`url(#frontclip-${uid})`}>
            <ellipse
              cx="50"
              cy="50"
              rx="47"
              ry="15"
              fill="none"
              stroke={hi}
              strokeWidth="3.5"
              opacity="0.85"
            />
          </g>
        )}
        <defs>
          <clipPath id={`frontclip-${uid}`}>
            <rect x="0" y="50" width="100" height="60" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
