import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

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
  async redirects() {
    return [
      // The site is Vietnamese only, at the root: links from when it had two languages.
      // The bare prefix needs its own rule: an empty `:path*` gives an empty Location.
      { source: '/:locale(vi|en)', destination: '/', permanent: true },
      {
        source: '/:locale(vi|en)/:path+',
        destination: '/:path+',
        permanent: true
      },
      {
        source: '/:level(n5|n4)/vocabulary',
        destination: '/vocabulary',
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
      // Kanji writing practice of a lesson was removed; the kanji track keeps its own.
      {
        source: '/:level(n5|n4)/:lessonId/writing',
        destination: '/:level/:lessonId',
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
  }
  // Runs on a server (Vercel): routes are still statically pre-rendered
  // (`generateStaticParams`), and `proxy.ts` maps root URLs to the
  // `[locale]` segment - so there is no `output: 'export'`.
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
