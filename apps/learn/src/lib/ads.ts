// ---------------------------------------------------------------------------
// Google AdSense config. Ads stay OFF until you:
//   1. get an approved AdSense account (needs a live site + the /privacy page),
//   2. set ADS_CLIENT to your publisher id (ca-pub-…),
//   3. put real ad-unit ids in AD_SLOTS,
//   4. set ADS_ENABLED = true, then rebuild + redeploy.
// Until then <AdSlot> shows a labelled placeholder in dev and nothing in prod.
// ---------------------------------------------------------------------------

export const ADS_ENABLED = false;
export const ADS_CLIENT = 'ca-pub-1292393428202090';
export const ADS_CLIENT_VALID = /^ca-pub-\d{16}$/.test(ADS_CLIENT);

/** Ad-unit ids from your AdSense dashboard (one per placement). */
export const AD_SLOTS = {
  dashboard: '0000000000',
  planet: '0000000000',
} as const;

/** True only when ads are fully configured AND switched on. */
export const adsLive = ADS_ENABLED && ADS_CLIENT_VALID;

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}
