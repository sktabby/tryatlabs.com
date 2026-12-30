import { useState, type ReactNode } from 'react';

interface TooltipProps {
  label: ReactNode;
  children: ReactNode;
  className?: string;
}

// Lightweight hover/focus tooltip — works with pointer and keyboard, and is
// tap-friendly on touch (tap toggles it).
export function Tooltip({ label, children, className = '' }: TooltipProps) {
  const [open, setOpen] = useState(false);
  if (!label) return <>{children}</>;
  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-[15rem] -translate-x-1/2 rounded-lg border border-white/15 bg-space-panel/95 px-3 py-1.5 text-center text-xs font-medium text-slate-200 shadow-xl backdrop-blur"
        >
          {label}
        </span>
      )}
    </span>
  );
}
