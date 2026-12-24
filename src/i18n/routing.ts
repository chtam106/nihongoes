import { defineRouting } from 'next-intl/routing';

/**
 * Single source of truth for locale routing. The site is Vietnamese only and
 * lives at the root (`localePrefix: 'as-needed'` hides the prefix); old `/vi`
 * and `/en` links are redirected in `next.config.ts`. With one locale there is
 * nothing to detect or remember, so the cookie, `Accept-Language` detection
 * and hreflang headers are off.
 */
export const routing = defineRouting({
  locales: ['vi'],
  defaultLocale: 'vi',
  localePrefix: 'as-needed',
  localeCookie: false,
  localeDetection: false,
  alternateLinks: false
});
