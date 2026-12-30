import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-white/5 px-6 py-8 text-xs text-slate-500">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-2 sm:flex-row sm:justify-between">
        <p>© {year} TryAtLabs · Learn to code &amp; master AI, free.</p>
        <nav className="flex gap-4">
          <Link to="/" className="hover:text-slate-300">
            Home
          </Link>
          <Link to="/dashboard" className="hover:text-slate-300">
            Progress
          </Link>
          <Link to="/privacy" className="hover:text-slate-300">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
