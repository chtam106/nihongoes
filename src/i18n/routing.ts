import { defineRouting } from 'next-intl/routing';
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE } from '@/constants/site.ts';

/**
 * The languages and their addresses: English (default) at the root, Vietnamese under `/vi`.
 * Read by the proxy, the request config and the static params of `[locale]`.
 */
export const routing = defineRouting({
  locales: ['en', 'vi'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // A session cookie disappears when the window closes, so a chosen language
  // would fall back to the one of the browser on the next visit.
  localeCookie: {
    name: LOCALE_COOKIE,
    maxAge: LOCALE_COOKIE_MAX_AGE
  }
});
