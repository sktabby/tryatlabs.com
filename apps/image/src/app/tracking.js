// Google Analytics + AdSense for the image site. Both ids are public.
const GA_ID = "G-C1HLZECVF1";
const ADSENSE_CLIENT = "ca-pub-1292393428202090";

function loadScript(src, crossOrigin) {
  const s = document.createElement("script");
  s.async = true;
  if (crossOrigin) s.crossOrigin = crossOrigin;
  s.src = src;
  document.head.appendChild(s);
}

export function startTracking() {
  // Skip in development and while the build is snapshotting pages.
  if (!import.meta.env.PROD || window.__PRERENDER__) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

  loadScript(
    `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`,
    "anonymous"
  );
}
