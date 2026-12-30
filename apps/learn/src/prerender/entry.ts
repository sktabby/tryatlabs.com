// Build-time SSR entry: Vite bundles this to plain JS that scripts/prerender.mjs
// imports in Node. It only pulls in pure data/logic (no React, no DOM).
import { collectPages } from './pages';
import { SITE_URL } from '../lib/seo';

export const pages = collectPages();
export const siteUrl = SITE_URL;
