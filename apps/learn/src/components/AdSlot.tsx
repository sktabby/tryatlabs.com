import { useEffect, useRef } from 'react';
import { adsLive, ADS_CLIENT } from '../lib/ads';
import { useConsent } from '../lib/consent';

// A single ad placement. Renders a real AdSense unit only when ads are live and
// the visitor has consented; otherwise a dev-only placeholder (so you can see
// where ads will sit) or nothing in production.
export function AdSlot({ slot, className = '' }: { slot: string; className?: string }) {
  const consent = useConsent();
  const active = adsLive && consent === 'granted';
  const pushed = useRef(false);

  useEffect(() => {
    if (!active || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* adsbygoogle script not ready yet */
    }
  }, [active]);

  if (!active) {
    if (import.meta.env.DEV) {
      return (
        <div
          className={`grid h-24 place-items-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] text-xs uppercase tracking-wider text-slate-500 ${className}`}
        >
          Ad slot · {slot}
        </div>
      );
    }
    return null;
  }

  return (
    <ins
      key={slot}
      className={`adsbygoogle block ${className}`}
      style={{ display: 'block' }}
      data-ad-client={ADS_CLIENT}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
