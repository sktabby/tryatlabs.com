import type { ReactNode } from 'react';

export interface Point {
  x: number; // 0..100 (%)
  y: number; // 0..100 (%)
}

// Default scatter positions for up to 8 nodes — a pleasing, non-overlapping
// "constellation". Screens with fewer nodes just use the first N.
export const DEFAULT_POINTS: Point[] = [
  { x: 16, y: 32 },
  { x: 37, y: 62 },
  { x: 55, y: 30 },
  { x: 72, y: 60 },
  { x: 87, y: 33 },
  { x: 28, y: 82 },
  { x: 60, y: 84 },
  { x: 90, y: 66 },
];

interface ConstellationProps {
  count: number;
  renderNode: (i: number) => ReactNode;
  points?: Point[];
  connect?: boolean;
  minHeight?: number;
}

// Lays nodes out as a connected constellation on wider screens (absolute
// positions + faint dashed links) and as a simple centered wrap on mobile.
export function Constellation({
  count,
  renderNode,
  points = DEFAULT_POINTS,
  connect = true,
  minHeight = 460,
}: ConstellationProps) {
  const pts = points.slice(0, count);

  return (
    <>
      {/* Desktop / tablet: constellation */}
      <div className="relative mx-auto hidden w-full sm:block" style={{ minHeight }}>
        {connect && pts.length > 1 && (
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <polyline
              points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="rgba(168,130,255,0.22)"
              strokeWidth="0.3"
              strokeDasharray="1 1.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
        {pts.map((p, i) => (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            {renderNode(i)}
          </div>
        ))}
      </div>

      {/* Mobile: simple centered wrap */}
      <div className="flex flex-wrap items-start justify-center gap-x-8 gap-y-10 sm:hidden">
        {pts.map((_, i) => (
          <div key={i}>{renderNode(i)}</div>
        ))}
      </div>
    </>
  );
}
