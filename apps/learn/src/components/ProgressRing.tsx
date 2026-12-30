interface ProgressRingProps {
  size: number;
  progress: number; // 0..1
  stroke?: number;
  color?: string;
  trackColor?: string;
  className?: string;
}

// A circular progress ring drawn with SVG stroke-dashoffset.
export function ProgressRing({
  size,
  progress,
  stroke = 4,
  color = '#a855f7',
  trackColor = 'rgba(255,255,255,0.12)',
  className = '',
}: ProgressRingProps) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <svg width={size} height={size} className={className} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - clamped)}
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
    </svg>
  );
}
