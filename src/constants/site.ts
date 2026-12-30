export const SITE_NAME = 'Nihongoes';
export const SITE_TAGLINE = 'Learn Japanese with CHT';

/**
 * Canonical origin for absolute URLs (canonical tags, OpenGraph,
 * sitemap). A local Lighthouse audit build (`LIGHTHOUSE_SAMPLE=1`, set by
 * `scripts/lighthouse.mjs`) points it at the local server origin instead, so
 * the canonical matches the audited URL - otherwise it would reference
 * production while the audit runs on localhost, which Lighthouse flags and
 * drops the SEO score. Normal builds use the production origin.
 */
export const SITE_URL =
  process.env.LIGHTHOUSE_SAMPLE === '1'
    ? `http://localhost:${process.env.LIGHTHOUSE_PORT ?? '3210'}`
    : 'https://nihongoes.com';

/**
 * Brand token for persisted names. Kept as its own constant (not derived from
 * SITE_NAME) so renaming the display brand never silently wipes saved data.
 * localStorage keys go through `storageKey` (UPPER_SNAKE_CASE).
 */
export const STORAGE_PREFIX = 'nihongoes';

/** localStorage key: `NIHONGOES_` plus an UPPER_SNAKE_CASE name. */
export function storageKey(name: string): string {
  return `${STORAGE_PREFIX.toUpperCase()}_${name}`;
}

/** The settings menu. Also read by the script in the head (`root-document/early-script.ts`). */
export const USER_PREFERENCES_KEY = storageKey('USER_PREFERENCES');

/** Remembers the language picked with the header button: `en` or `vi`. */
export const LOCALE_COOKIE = 'nihongoes-locale';

/** One year, in seconds. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
