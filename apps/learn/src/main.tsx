import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ProgressProvider } from './lib/ProgressContext';
import { App } from './App';
import './index.css';

// BrowserRouter gives clean, crawlable URLs (e.g. /u/ai-ml/python) — essential
// for SEO. On static hosting every path must fall back to index.html; see
// public/.htaccess (Apache/Hostinger) and the README deploy notes.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </BrowserRouter>
  </StrictMode>
);
