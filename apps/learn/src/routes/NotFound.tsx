import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { GlassPanel } from '../components/GlassPanel';

export function NotFound() {
  return (
    <PageTransition>
      <main className="mx-auto flex max-w-lg flex-col items-center px-4 pb-24 pt-20 text-center sm:px-6">
        <GlassPanel className="w-full p-10">
          <div className="text-6xl">🛰️</div>
          <h1 className="mt-4 font-display text-2xl font-700 text-white">Lost in deep space</h1>
          <p className="mt-2 text-slate-400">
            This coordinate doesn&apos;t map to any known world. Let&apos;s get you back on course.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(168,85,247,0.8)]"
          >
            Return to the Multiverse
          </Link>
        </GlassPanel>
      </main>
    </PageTransition>
  );
}
