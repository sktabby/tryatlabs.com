import type { CSSProperties, ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

// Frosted-glass content surface used for lesson bodies, cards and HUD panels.
export function GlassPanel({ children, className = '', style }: GlassPanelProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.06] shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
