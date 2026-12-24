import type { MetadataRoute } from 'next';
import { routes, SITEMAP_PATHS } from '@/constants/routes.ts';
import { COURSE_SITEMAP_PATHS } from '@/constants/courses/index.ts';
import { KANJI_SITEMAP_PATHS } from '@/constants/kanji/tracks.ts';
import { MOCK_TEST_SITEMAP_PATHS } from '@/constants/mock-tests/paths.ts';
import { LISTENING_SITEMAP_PATHS } from '@/constants/listening/paths.ts';
import { SITE_URL } from '@/constants/site.ts';
import { getPathname } from '@/i18n/navigation.tsx';
import { routing } from '@/i18n/routing.ts';

export const dynamic = 'force-static';

const LOGICAL_PATHS = Array.from(
  new Set([
    ...SITEMAP_PATHS,
    ...COURSE_SITEMAP_PATHS,
    ...KANJI_SITEMAP_PATHS,
    ...MOCK_TEST_SITEMAP_PATHS,
    ...LISTENING_SITEMAP_PATHS
  ])
);

function absoluteUrl(logicalPath: string) {
  const path = getPathname({ href: logicalPath, locale: routing.defaultLocale });

  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

function priorityFor(logicalPath: string) {
  if (logicalPath === routes.home) {
    return 1;
  }

  return logicalPath === routes.alphabet.index ? 0.9 : 0.8;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return LOGICAL_PATHS.map((logicalPath) => ({
    url: absoluteUrl(logicalPath),
    lastModified,
    changeFrequency: logicalPath.startsWith(`${routes.alphabet.exercise.index}/`)
      ? 'monthly'
      : 'weekly',
    priority: priorityFor(logicalPath)
  }));
}
