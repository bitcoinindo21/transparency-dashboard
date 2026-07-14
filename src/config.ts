/**
 * ────────────────────────────────────────────────────────────────────────────
 *  TRANSPARENCY DASHBOARD — CONFIG
 * ────────────────────────────────────────────────────────────────────────────
 *
 *  This is the ONE file you edit to make the dashboard your own.
 *  Change the values below, drop your logo into `src/assets/`, and you're done.
 *
 *  Prefer not to touch code? Every value can also be set as an environment
 *  variable in Vercel (the VITE_… name shown next to each field). Environment
 *  variables win over the defaults here.
 *
 *  Nothing here is secret — it ships in the public site. The optional password
 *  for the private reports area is set separately (see .env.example).
 * ────────────────────────────────────────────────────────────────────────────
 */

import primaryLogo from '@/assets/bitcoin-indonesia-logo-black.png';
import secondaryLogo from '@/assets/bitcoin-house-bali-logo.png';

const env = import.meta.env;

export const config = {
  /** Your community / organisation. */
  community: {
    // Main name shown in the sidebar and headings.
    name: env.VITE_COMMUNITY_NAME || 'Bitcoin Indonesia',
    // Optional second org (e.g. a hub or venue). Leave '' to hide.
    secondaryName: env.VITE_SECONDARY_NAME ?? 'Bitcoin House Bali',
    // One line under the page title.
    tagline:
      env.VITE_TAGLINE ||
      "Track our impact across education, merchants, and community.",
    // Country/region label used on the map card, e.g. "Indonesia Presence".
    regionLabel: env.VITE_REGION_LABEL || 'Indonesia',
  },

  /** Logos. Replace the two imports at the top of this file with your own
   *  images in src/assets/. Set `secondary` to null if you only have one. */
  logos: {
    primary: primaryLogo,
    secondary: (env.VITE_SECONDARY_NAME ?? 'x') === '' ? null : secondaryLogo,
  },

  /** Links shown around the app. Leave any as '' to hide it. */
  links: {
    website: env.VITE_WEBSITE_URL || 'https://bitcoinindonesia.xyz',
    contactEmail: env.VITE_CONTACT_EMAIL || 'info@bitcoinindonesia.xyz',
    twitter: env.VITE_TWITTER_URL || 'https://x.com/bitcoinindo21',
    // Shown in the sidebar footer.
    footerText: env.VITE_FOOTER_TEXT || 'An open transparency dashboard',
  },

  /**
   *  DATA SOURCE — a published Google Sheet.
   *
   *  Paste the long ID from your sheet's "Publish to web" link. It looks like:
   *    https://docs.google.com/spreadsheets/d/e/2PACX-1vXXXXXXXX.../pubhtml
   *  You want just the `2PACX-1v…` part.
   *
   *  Copy our template sheet (see the README) so the tab names/columns match.
   *  Leave this empty to run on the built-in demo data — great for trying it
   *  out or taking screenshots before your real numbers are ready.
   */
  data: {
    sheetPublishId: env.VITE_SHEET_PUBLISH_ID || '',
  },

  /** Browser tab title + link previews. (Also settable via VITE_… in index.html.) */
  seo: {
    title: env.VITE_COMMUNITY_NAME
      ? `${env.VITE_COMMUNITY_NAME} — Transparency Dashboard`
      : 'Bitcoin Indonesia — Transparency Dashboard',
  },
};

/** True when a real data source is configured (otherwise we show demo data). */
export const hasLiveData = Boolean(config.data.sheetPublishId);

/**
 *  Optional password for the private "Monthly Report" area.
 *  Set VITE_REPORTS_PASSWORD in your environment (never commit it) to turn the
 *  gate on. If it is empty, the reports area is simply open to everyone.
 */
export const reportsPassword = (env.VITE_REPORTS_PASSWORD || '').trim();
export const reportsGateEnabled = reportsPassword.length > 0;

export type AppConfig = typeof config;
