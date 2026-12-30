import { useEffect, useState } from 'react';

// Minimal cookie-consent state (localStorage). Ads only load once consent is
// 'granted'. A full Google-certified CMP is required for EEA/UK personalised
// ads — see README; this is a lightweight starter.

const KEY = 'tryatlabs.consent';
const EVENT = 'tryatlabs:consent';

export type Consent = 'granted' | 'denied' | 'unset';

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : 'unset';
  } catch {
    return 'unset';
  }
}

export function setConsent(value: 'granted' | 'denied'): void {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* ignore storage errors */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useConsent(): Consent {
  const [consent, setState] = useState<Consent>(() => getConsent());
  useEffect(() => {
    const handler = () => setState(getConsent());
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, []);
  return consent;
}
