import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoForPath, SITE_NAME, OG_IMAGE } from '../lib/seo';

// Keeps <title> and the SEO/social meta tags in sync with the current route as
// the user navigates the SPA. On prerendered pages these tags already exist
// (baked in at build time); here we just update them in place.

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, description, canonical } = seoForPath(pathname);
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertLink('canonical', canonical);
    // Open Graph
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:image', OG_IMAGE);
    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', OG_IMAGE);
  }, [pathname]);
  return null;
}
