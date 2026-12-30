import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from '@/i18n/routing.ts';

const handleLocale = createMiddleware(routing);

function isReadable(pathname: string) {
  try {
    decodeURIComponent(pathname);
    return true;
  } catch {
    return false;
  }
}

// next-intl picks the language of an address from `routing`: English at the root, Vietnamese
// under `/vi`, `/en/*` redirected to `/*`. The root opens in the language of the cookie, else of
// the browser.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // A cut-off address (`/%E0%A4%A`) cannot be read, and Next answers it with a server error, also
  // after a rewrite: send the reader to the "not found" page.
  if (!isReadable(pathname)) {
    return NextResponse.redirect(
      new URL(pathname.startsWith('/vi/') ? '/vi/not-found' : '/not-found', request.url)
    );
  }

  const response = handleLocale(request);

  // The cookie holds only the language picked in the header (`LanguageSwitcher` writes it).
  // next-intl would also write it for every address asked for, so Back to a `/vi` page, or a `/vi`
  // link still being prefetched after a click on EN, undid the choice.
  response.headers.delete('set-cookie');
  response.headers.delete('x-middleware-set-cookie');

  return response;
}

export const config = {
  // Every page address: not Next's own files, nor any file with an extension.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
