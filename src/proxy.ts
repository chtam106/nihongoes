import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing.ts';

// next-intl picks the language of an address from `routing`: English at the root, Vietnamese
// under `/vi`, `/en/*` redirected to `/*`. The root opens in the language of the cookie, else of
// the browser.
export default createMiddleware(routing);

export const config = {
  // Every page address: not Next's own files, nor any file with an extension.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
