import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing.ts';

// next-intl serves the root URLs from the internal `[locale]` segment (`/n5` is `/vi/n5`).
// Old `/vi/*` and `/en/*` links never get here: `next.config.ts` redirects them first.
export default createMiddleware(routing);

export const config = {
  // Skip Next internals and any file with an extension (assets, sitemap.xml,
  // robots.txt, etc.); run on all page routes.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
