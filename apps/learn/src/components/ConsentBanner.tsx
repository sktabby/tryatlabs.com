import { Link } from 'react-router-dom';
import { adsLive } from '../lib/ads';
import { analyticsLive } from '../lib/analytics';
import { setConsent, useConsent } from '../lib/consent';

// Shown only when ads or analytics are live and the visitor hasn't chosen yet. Accepting
// lets those scripts load; declining keeps them off.
export function ConsentBanner() {
  const consent = useConsent();
  if ((!adsLive && !analyticsLive) || consent !== 'unset') return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0a0e27]/95 px-4 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
        <p className="flex-1 text-sm text-slate-300">
          We use cookies to measure visits and, when ads are on, to keep TryAtLabs free. See our{' '}
          <Link to="/privacy" className="text-violet-300 underline">
            privacy policy
          </Link>
          .
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setConsent('denied')}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
          >
            Decline
          </button>
          <button
            onClick={() => setConsent('granted')}
            className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2 text-sm font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
