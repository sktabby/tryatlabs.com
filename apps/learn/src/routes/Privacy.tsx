import { PageTransition } from '../components/PageTransition';
import { MapHeader } from '../components/MapHeader';
import { GlassPanel } from '../components/GlassPanel';
import { privacyIntro, privacySections, PRIVACY_UPDATED } from '../lib/privacyContent';

export function Privacy() {
  const crumbs = [{ label: 'Multiverse', to: '/' }, { label: 'Privacy policy' }];
  return (
    <PageTransition>
      <MapHeader crumbs={crumbs} backTo="/" backLabel="Back to multiverse" />
      <main className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
        <GlassPanel className="mt-6 p-6 sm:p-8">
          <h1 className="font-display text-2xl font-700 text-white sm:text-3xl">Privacy policy</h1>
          <p className="mt-1 text-xs text-slate-500">Last updated {PRIVACY_UPDATED}</p>
          <p className="mt-5 leading-relaxed text-slate-200">{privacyIntro}</p>
          {privacySections.map((s) => (
            <section key={s.heading} className="mt-6">
              <h2 className="font-display text-lg font-600 text-white">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-2 leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </GlassPanel>
      </main>
    </PageTransition>
  );
}
