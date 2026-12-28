import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

type SiteRedirect = { source: string; destination: string; permanent: boolean };

/** Old addresses, the same in both languages (`/vi/...` and the root). */
const OLD_ADDRESSES: SiteRedirect[] = [
  {
    source: '/n5/mock-test',
    destination: '/mock-test',
    permanent: true
  },
  {
    source: '/:level(n5|n4)/vocabulary',
    destination: '/vocabulary/:level',
    permanent: true
  },
  {
    source: '/vocabulary',
    destination: '/vocabulary/n5',
    permanent: true
  },
  {
    source: '/n5/sentences',
    destination: '/n5/lesson-1/sentences',
    permanent: true
  },
  {
    source: '/n4/sentences',
    destination: '/n4/lesson-26/sentences',
    permanent: true
  },
  // Lesson reading was cleared to be rewritten: drop this redirect when it is back.
  {
    source: '/:level(n5|n4)/:lessonId/reading',
    destination: '/:level/:lessonId',
    permanent: false
  },
  // Kanji writing practice of a lesson was removed.
  {
    source: '/:level(n5|n4)/:lessonId/writing',
    destination: '/:level/:lessonId',
    permanent: true
  },
  // The kanji lessons by school grade and Kanken level were removed; the radicals page stays.
  {
    source: '/kanji',
    destination: '/kanji-n5',
    permanent: true
  },
  {
    source: '/kanji/:track((?:grade|kanken)-[^/]+)/:rest*',
    destination: '/kanji-n5',
    permanent: true
  },
  {
    source: '/flashcards/:collection(default-(?:grade|kanken)-[^/]+)',
    destination: '/flashcards',
    permanent: true
  },
  {
    source: '/flashcards/review',
    destination: '/review',
    permanent: true
  },
  {
    source: '/:path(drive|sync)',
    destination: '/',
    permanent: true
  }
];

const nextConfig: NextConfig = {
  // Allow a separate build output dir (e.g. `NEXT_DIST_DIR=.next-prod`) so a
  // production build can run alongside a `next dev` server without both fighting
  // over the same `.next` folder. Defaults to `.next`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // A stray lockfile in the home directory confuses Next's workspace-root
  // inference; pin the root to this project so `app/` resolves correctly.
  turbopack: {
    root: import.meta.dirname
  },
  experimental: {
    // The root layout is under `[locale]`, so an unknown address needs its own document.
    globalNotFound: true
  },
  async redirects() {
    return [
      ...OLD_ADDRESSES,
      ...OLD_ADDRESSES.map(({ source, destination, permanent }) => ({
        source: `/vi${source}`,
        destination: destination === '/' ? '/vi' : `/vi${destination}`,
        permanent
      }))
    ];
  }
  // Runs on a server (Vercel), for `src/proxy.ts`, the redirects above and custom flashcard collection
  // pages; every other route is pre-rendered, so there is no `output: 'export'`.
};

export default withSentryConfig(withNextIntl(nextConfig), {
  org: 'cht-n3',
  project: 'nihongoes',
  // Auth token read from the SENTRY_AUTH_TOKEN env var (set in CI). Without it,
  // source map upload is skipped and the build still succeeds.
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  // Upload source maps for readable stack traces, then delete them so they are
  // never published to the static host.
  sourcemaps: {
    deleteSourcemapsAfterUpload: true
  },
  // No telemetry sent to Sentry about the build itself.
  telemetry: false
});
