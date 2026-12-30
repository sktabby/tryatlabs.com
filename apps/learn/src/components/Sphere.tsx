import type { CSSProperties, ReactNode } from 'react';

// ---------------------------------------------------------------------------
// The core "2.5D" body. A radial-gradient circle (light offset to upper-left)
// plus a soft outer glow so it reads as a lit sphere — used for universes,
// galaxies, suns and planets alike. No WebGL, just CSS.
// ---------------------------------------------------------------------------

export interface SphereProps {
  size: number;
  /** [highlight, mid, shadow] gradient stops. */
  colors: [string, string, string];
  glow?: number; // 0 = none, 1 = strong
  glowColor?: string;
  dim?: boolean; // locked / coming-soon
  ring?: boolean; // draw a faint orbital ring behind it
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export function Sphere({
  size,
  colors,
  glow = 0.7,
  glowColor,
  dim = false,
  ring = false,
  className = '',
  style,
  children,
}: SphereProps) {
  const [hi, mid, lo] = colors;
  const glowC = glowColor ?? mid;

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      {ring && (
        <span
          aria-hidden
          className="pointer-events-none absolute rounded-full border"
          style={{
            width: size * 1.5,
            height: size * 1.5,
            borderColor: `${glowC}44`,
            transform: 'rotateX(70deg)',
          }}
        />
      )}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle at 32% 28%, ${hi} 0%, ${mid} 45%, ${lo} 100%)`,
          boxShadow: dim
            ? 'inset -8px -10px 24px rgba(0,0,0,0.55)'
            : `inset -${size * 0.08}px -${size * 0.1}px ${size * 0.24}px rgba(0,0,0,0.55), 0 0 ${
                size * glow * 0.9
              }px ${glowC}${dim ? '00' : '77'}`,
          opacity: dim ? 0.4 : 1,
          filter: dim ? 'grayscale(0.5)' : 'none',
        }}
      />
      {/* specular highlight */}
      <span
        aria-hidden
        className="absolute rounded-full"
        style={{
          width: size * 0.28,
          height: size * 0.2,
          top: size * 0.16,
          left: size * 0.2,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)',
          opacity: dim ? 0.15 : 0.8,
          filter: 'blur(1px)',
        }}
      />
      <div className="relative z-10 flex items-center justify-center">{children}</div>
    </div>
  );
}
