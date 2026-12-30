import { findPlanet, getUniverse, getGalaxy, getSystem } from './selectors';

// ---------------------------------------------------------------------------
// SEO: derive a search-optimized <title>, meta description and canonical URL
// for any route. Pure (no DOM) so it is shared by the client <Seo> component
// AND the build-time prerender step. To point at your real domain, change
// SITE_URL (and drop a 1200×630 og-image at that domain root).
// ---------------------------------------------------------------------------

export const SITE_NAME = 'TryAtLabs Learning Universe';
export const SITE_SHORT = 'TryAtLabs';
export const SITE_URL = 'https://learn.tryatlabs.com';
export const OG_IMAGE = `${SITE_URL}/og-image.svg`;

export const DEFAULT_TITLE =
  'Learn to Code & Master AI, Free — TryAtLabs Learning Universe';
export const DEFAULT_DESCRIPTION =
  'Free, gamified coding & AI courses. Master Python and machine learning with interactive, hands-on challenges — earn XP, beat bosses, and level up. No signup.';

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
}

/** Derive SEO for an app path (e.g. "/u/ai-ml/python"). Pure — server-safe. */
export function seoForPath(pathname: string): PageSeo {
  const clean = pathname.replace(/\/+$/, '');
  const parts = clean.split('/').filter(Boolean);

  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESCRIPTION;

  if (parts[0] === 'dashboard') {
    title = `Your progress — ${SITE_SHORT} Learning Universe`;
    description =
      'Track your XP, level, badges, streak and course completion across every universe in TryAtLabs Learning Universe.';
  } else if (parts[0] === 'privacy') {
    title = `Privacy policy — ${SITE_NAME}`;
    description =
      'How TryAtLabs Learning Universe handles your data: no account required, progress stored in your browser, and how ads and cookies are used.';
  } else if (parts[0] === 'planet' && parts[1]) {
    const loc = findPlanet(parts[1]);
    if (loc) {
      title = `${loc.planet.name} — Learn ${loc.galaxy.name} Free | ${SITE_SHORT}`;
      description = loc.planet.intro;
    }
  } else if (parts[0] === 'u' && parts[1]) {
    const universe = getUniverse(parts[1]);
    if (parts.length === 2 && universe) {
      title = `${universe.name}: Free Interactive Course — ${SITE_SHORT}`;
      description = `${universe.tagline} Hands-on lessons, real projects and boss challenges — free.`;
    } else if (parts.length === 3) {
      const galaxy = getGalaxy(parts[1], parts[2]);
      if (galaxy) {
        title = `Learn ${galaxy.name} Free — ${universe?.name ?? SITE_SHORT} | ${SITE_SHORT}`;
        description = galaxy.description;
      }
    } else if (parts.length === 4) {
      const galaxy = getGalaxy(parts[1], parts[2]);
      const system = getSystem(parts[1], parts[2], parts[3]);
      if (system) {
        title = `${system.name}: ${galaxy?.name ?? SITE_SHORT} — ${SITE_SHORT}`;
        description = system.blurb;
      }
    }
  }

  const canonicalPath = clean === '' ? '/' : clean;
  return { title, description, canonical: SITE_URL + canonicalPath };
}
