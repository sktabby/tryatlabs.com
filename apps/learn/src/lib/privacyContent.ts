// Privacy policy content — shared by the /privacy route (Privacy.tsx) and the
// build-time prerender (pages.ts) so both stay identical. This is a practical
// starter, not legal advice; review it and set PRIVACY_CONTACT before serving
// ads. Update the text as the site grows.

export interface PrivacySection {
  heading: string;
  body: string[];
}

/** Public contact address for privacy questions (required for AdSense). */
export const PRIVACY_CONTACT = 'tryatlabs@gmail.com';
export const PRIVACY_UPDATED = 'December 2026';

export const privacyIntro =
  'TryAtLabs Learning Universe is a free, browser-based learning game. This policy explains what data we handle. In short: we do not require an account, your learning progress stays in your own browser, and analytics cookies are used only if you accept them.';

export const privacySections: PrivacySection[] = [
  {
    heading: 'What we store',
    body: [
      'Your progress — completed lessons, XP, badges, streak and your cookie choice — is saved in your browser using localStorage. Your saved progress is not sent to us. Clearing your browser data (or using “Reset progress” on the dashboard) removes it.',
      'We do not ask for your name, email or any personal details to use the site.',
    ],
  },
  {
    heading: 'Advertising & cookies',
    body: [
      'To keep the site free, we may show ads from Google AdSense. Ad providers and their partners may use cookies or similar technologies to serve and measure ads, and — where you allow it — to personalise them.',
      'Where required, we ask for your consent before loading ads, and you can withdraw it by clearing your browser data. You can manage Google’s ad personalisation at https://adssettings.google.com and read more at https://policies.google.com/technologies/ads.',
    ],
  },
  {
    heading: 'Analytics',
    body: [
      'If you accept cookies, we use Google Analytics to understand how many people visit and which pages are useful. It uses cookies and collects information such as pages viewed, device and browser type, and approximate location. If you decline, it does not load.',
    ],
  },
  {
    heading: 'Children',
    body: [
      'The site is intended for a general audience and does not knowingly collect personal information from children.',
    ],
  },
  {
    heading: 'Changes',
    body: [
      `We may update this policy as the site grows. The current version is dated ${PRIVACY_UPDATED}.`,
    ],
  },
  {
    heading: 'Contact',
    body: [`Questions about this policy? Email ${PRIVACY_CONTACT}.`],
  },
];
