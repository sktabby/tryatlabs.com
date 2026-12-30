import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Starfield } from './components/Starfield';
import { TopBar } from './components/TopBar';
import { Seo } from './components/Seo';
import { Footer } from './components/Footer';
import { ConsentBanner } from './components/ConsentBanner';
import { Multiverse } from './routes/Multiverse';
import { GalaxyMap } from './routes/GalaxyMap';
import { SystemMap } from './routes/SystemMap';
import { OrbitMap } from './routes/OrbitMap';
import { PlanetLesson } from './routes/PlanetLesson';
import { Dashboard } from './routes/Dashboard';
import { Privacy } from './routes/Privacy';
import { NotFound } from './routes/NotFound';
import { adsLive, ADS_CLIENT } from './lib/ads';
import { useConsent } from './lib/consent';
import { startAnalytics } from './lib/analytics';

// Scroll to top whenever the route changes (maps and lessons vary in length).
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

// Load the AdSense script once — only after ads are live AND the visitor has
// accepted the consent banner.
function useAdsense() {
  const consent = useConsent();
  useEffect(() => {
    if (!adsLive || consent !== 'granted') return;
    if (document.getElementById('adsbygoogle-js')) return;
    const s = document.createElement('script');
    s.id = 'adsbygoogle-js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CLIENT}`;
    document.head.appendChild(s);
  }, [consent]);
}

// Load Google Analytics once the visitor has accepted the consent banner.
function useAnalytics() {
  const consent = useConsent();
  useEffect(() => {
    if (consent === 'granted') startAnalytics();
  }, [consent]);
}

export function App() {
  const location = useLocation();
  useAdsense();
  useAnalytics();
  return (
    <div className="relative min-h-screen">
      <Starfield />
      <TopBar />
      <ScrollToTop />
      <Seo />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Multiverse />} />
          <Route path="/u/:universe" element={<GalaxyMap />} />
          <Route path="/u/:universe/:galaxy" element={<SystemMap />} />
          <Route path="/u/:universe/:galaxy/:system" element={<OrbitMap />} />
          <Route path="/planet/:id" element={<PlanetLesson />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <ConsentBanner />
    </div>
  );
}
