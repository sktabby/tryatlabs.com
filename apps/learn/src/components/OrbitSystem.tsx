import { useEffect, useRef, useState, type ReactNode } from 'react';

// ---------------------------------------------------------------------------
// A real orbiting layout: a central body (sun / galaxy core) with child nodes
// placed ON concentric orbit rings, ordered by progression (inner ring = first,
// outward = later). The visible rings ARE the learning path. Nodes sit still on
// their ring (so they stay readable + tappable) while decorative particles
// slowly orbit. On small screens it falls back to a clean vertical stack.
//
// prefers-reduced-motion freezes the orbiting particles (they are gated on
// `reduce`, and the global CSS also disables the animation).
// ---------------------------------------------------------------------------

export interface OrbitSystemProps {
  renderCenter: (size: number) => ReactNode;
  centerCaption?: string;
  count: number;
  /** Builds a node; `base` is the suggested node size (px) for the current width. */
  renderItem: (i: number, base: number) => ReactNode;
  reduce: boolean;
  baseRadiusPct?: number; // innermost ring radius, % of half-size
  ringGapPct?: number; // gap between rings, % of half-size
  startAngleDeg?: number;
  angleStepDeg?: number;
  maxWidth?: number;
}

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export function OrbitSystem({
  renderCenter,
  centerCaption,
  count,
  renderItem,
  reduce,
  baseRadiusPct = 24,
  ringGapPct = 9,
  startAngleDeg = -90,
  angleStepDeg = 52,
  maxWidth = 720,
}: OrbitSystemProps) {
  const [ref, W] = useElementWidth<HTMLDivElement>();
  const half = W / 2;
  const nodeBase = Math.max(44, Math.min(70, W * 0.095));
  const centerSize = Math.max(58, Math.min(120, W * 0.17));

  const items = Array.from({ length: count });

  const positioned = items.map((_, i) => {
    const radius = half * ((baseRadiusPct + i * ringGapPct) / 100);
    const angle = ((startAngleDeg + i * angleStepDeg) * Math.PI) / 180;
    return {
      radius,
      x: half + radius * Math.cos(angle),
      y: half + radius * Math.sin(angle),
    };
  });

  return (
    <>
      {/* Desktop / tablet: orbital layout */}
      <div className="hidden justify-center md:flex">
        <div
          ref={ref}
          className="relative"
          style={{ width: `min(${maxWidth}px, 92vw)`, aspectRatio: '1 / 1' }}
        >
          {W > 0 && (
            <>
              {/* orbit rings */}
              {positioned.map((p, i) => (
                <div
                  key={`ring-${i}`}
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-violet-300/15"
                  style={{
                    width: p.radius * 2,
                    height: p.radius * 2,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {/* decorative particle slowly orbiting this ring */}
                  {!reduce && (
                    <div
                      className="absolute inset-0 motion-safe:animate-spin-slow"
                      style={{ animationDuration: `${34 + i * 12}s` }}
                    >
                      <span
                        className="absolute h-1.5 w-1.5 rounded-full bg-violet-200/60"
                        style={{ top: -3, left: '50%', boxShadow: '0 0 5px rgba(196,181,253,0.8)' }}
                      />
                    </div>
                  )}
                </div>
              ))}

              {/* central body */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ width: centerSize }}
              >
                <div className="flex flex-col items-center">
                  {renderCenter(centerSize)}
                  {centerCaption && (
                    <p className="mt-2 max-w-[9rem] text-center text-xs font-medium text-slate-400">
                      {centerCaption}
                    </p>
                  )}
                </div>
              </div>

              {/* nodes on their rings */}
              {positioned.map((p, i) => (
                <div
                  key={`node-${i}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: p.x, top: p.y }}
                >
                  {renderItem(i, nodeBase)}
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Mobile: vertical stack (same nodes, progression order) */}
      <div className="md:hidden">
        <div className="mx-auto flex max-w-xs flex-col items-center">
          {renderCenter(84)}
          {centerCaption && <p className="mt-2 text-center text-xs text-slate-400">{centerCaption}</p>}
          {items.map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <span aria-hidden className="my-1 h-8 w-px bg-gradient-to-b from-violet-300/40 to-violet-300/10" />
              {renderItem(i, 68)}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
