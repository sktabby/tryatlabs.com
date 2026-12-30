// Google Analytics (GA4). Loads only in production and only after the visitor
// accepts the consent banner.
const GA_ID = 'G-C1HLZECVF1';

export const analyticsLive = import.meta.env.PROD;

export function startAnalytics(): void {
  if (!analyticsLive || document.getElementById('ga-js')) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // gtag.js needs the real `arguments` object, not an array.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  gtag('js', new Date());
  gtag('config', GA_ID);
  const s = document.createElement('script');
  s.id = 'ga-js';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}
