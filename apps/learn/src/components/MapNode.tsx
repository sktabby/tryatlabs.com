import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Status } from '../lib/selectors';
import { Sphere } from './Sphere';
import { PlanetSphere } from './cosmic/PlanetSphere';
import { Nebula } from './cosmic/Nebula';
import { SpiralGalaxy } from './cosmic/SpiralGalaxy';
import { SolarSystemIcon } from './cosmic/SolarSystemIcon';
import { ProgressRing } from './ProgressRing';
import { CheckIcon, LockIcon, StarIcon } from './Icons';
import { Tooltip } from './Tooltip';

export type MapNodeVariant = 'sphere' | 'planet' | 'nebula' | 'spiral' | 'sun';

export interface MapNodeProps {
  size: number;
  colors: [string, string, string];
  glowColor?: string;
  status: Status | 'coming-soon';
  label: string;
  sublabel?: string;
  to?: string;
  tooltip?: string;
  progress?: number; // 0..1 — draws a ring around the body
  showBeacon?: boolean; // "you are here"
  isBoss?: boolean;
  orbiting?: boolean; // little moon orbiting the body
  /** Which cosmic body to draw. Defaults to the legacy gradient sphere. */
  variant?: MapNodeVariant;
  /** Saturn-style tilted ring (planet variant). */
  ringed?: boolean;
  /** Varies deterministic star scatter (nebula / spiral variants). */
  seed?: number;
}

// The universal clickable body on every map screen. Composes a cosmic body
// (nebula / spiral galaxy / sun / textured planet) with the status decorations
// the spec calls for: padlock (locked), progress ring + checkmark (completed),
// pulsing beacon (current).
export function MapNode({
  size,
  colors,
  glowColor,
  status,
  label,
  sublabel,
  to,
  tooltip,
  progress,
  showBeacon = false,
  isBoss = false,
  orbiting = false,
  variant = 'sphere',
  ringed = false,
  seed,
}: MapNodeProps) {
  const reduce = useReducedMotion();
  const locked = status === 'locked' || status === 'coming-soon';
  const dim = locked;
  const interactive = !locked && !!to;

  const bodyVisual = (() => {
    switch (variant) {
      case 'planet':
        return (
          <PlanetSphere
            size={size}
            colors={colors}
            glow={isBoss ? 1.1 : 0.7}
            glowColor={glowColor}
            dim={dim}
            ringed={ringed}
          />
        );
      case 'nebula':
        return <Nebula size={size} colors={colors} glowColor={glowColor} dim={dim} seed={seed} />;
      case 'spiral':
        return <SpiralGalaxy size={size} colors={colors} glowColor={glowColor} dim={dim} seed={seed} />;
      case 'sun':
        return <SolarSystemIcon size={size} colors={colors} glowColor={glowColor} dim={dim} />;
      default:
        return (
          <Sphere
            size={size}
            colors={colors}
            glow={isBoss ? 1.1 : 0.7}
            glowColor={glowColor}
            dim={dim}
            ring={isBoss}
          />
        );
    }
  })();

  const body = (
    <div className="relative flex flex-col items-center">
      {/* "You are here" beacon label */}
      {showBeacon && status === 'current' && (
        <motion.div
          className="absolute -top-9 z-20 whitespace-nowrap rounded-full border border-violet-300/50 bg-violet-500/25 px-2.5 py-1 text-[11px] font-semibold text-violet-100 backdrop-blur"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          You are here
        </motion.div>
      )}

      <div className="relative" style={{ width: size, height: size }}>
        {/* pulsing halo for the current target */}
        {status === 'current' && (
          <span
            aria-hidden
            className="absolute inset-0 rounded-full motion-safe:animate-pulse-beacon"
            style={{ boxShadow: `0 0 0 3px ${glowColor ?? colors[1]}66, 0 0 40px ${glowColor ?? colors[1]}` }}
          />
        )}

        {/* progress ring */}
        {progress !== undefined && progress > 0 && (
          <div className="absolute inset-0 grid place-items-center">
            <ProgressRing
              size={size + 14}
              progress={progress}
              stroke={4}
              color={status === 'completed' ? '#ffcf5c' : glowColor ?? colors[1]}
            />
          </div>
        )}

        {/* orbiting moon */}
        {orbiting && !reduce && (
          <div
            className="absolute inset-0 motion-safe:animate-spin-slow"
            style={{ animationDuration: isBoss ? '24s' : '40s' }}
          >
            <span
              className="absolute h-2 w-2 rounded-full bg-white/70"
              style={{ top: -4, left: '50%', boxShadow: '0 0 6px rgba(255,255,255,0.7)' }}
            />
          </div>
        )}

        {bodyVisual}

        {/* status glyph overlay */}
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          {status === 'completed' && (
            <span className="grid h-7 w-7 place-items-center rounded-full bg-black/40 text-xp backdrop-blur-sm">
              <CheckIcon className="h-4 w-4" />
            </span>
          )}
          {locked && <LockIcon className="h-5 w-5 text-white/70" />}
          {isBoss && status !== 'completed' && !locked && (
            <StarIcon className="h-5 w-5 text-white/90 drop-shadow" />
          )}
        </div>
      </div>

      {/* label */}
      <div className="mt-3 max-w-[10rem] text-center">
        <p
          className={`font-display text-sm font-600 leading-tight ${
            locked ? 'text-slate-500' : 'text-white'
          }`}
        >
          {label}
        </p>
        {sublabel && (
          <p className={`mt-0.5 text-xs ${locked ? 'text-slate-600' : 'text-slate-400'}`}>
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );

  const hoverProps =
    reduce || !interactive ? {} : { whileHover: { scale: 1.06 }, whileTap: { scale: 0.97 } };

  if (interactive) {
    return (
      <motion.div {...hoverProps}>
        <Link
          to={to!}
          className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          {body}
        </Link>
      </motion.div>
    );
  }

  // Locked / coming-soon — not navigable, show a tooltip explaining why.
  return <Tooltip label={tooltip ?? ''}>{body}</Tooltip>;
}
