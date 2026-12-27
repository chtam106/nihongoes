import type { MetadataRoute } from 'next';
import { routes, SITEMAP_PATHS } from '@/constants/routes.ts';
import { COURSE_SITEMAP_PATHS } from '@/constants/courses/index.ts';
import { KANJI_SITEMAP_PATHS } from '@/constants/kanji/tracks.ts';
import { KANJI_N5_SITEMAP_PATHS } from '@/constants/kanji-n5/index.ts';
import { MOCK_TEST_SITEMAP_PATHS } from '@/constants/mock-tests/paths.ts';
import { LISTENING_SITEMAP_PATHS } from '@/constants/listening/paths.ts';
import { SITE_URL } from '@/constants/site.ts';
import { LOCALES, pathInLocale } from '@/i18n/locale.ts';
import { languageAlternates } from '@/i18n/seo-meta.ts';

export const dynamic = 'force-static';

const LOGICAL_PATHS = Array.from(
  new Set([
    ...SITEMAP_PATHS,
    ...COURSE_SITEMAP_PATHS,
    ...KANJI_SITEMAP_PATHS,
    ...KANJI_N5_SITEMAP_PATHS,
    ...MOCK_TEST_SITEMAP_PATHS,
    ...LISTENING_SITEMAP_PATHS
  ])
);

function priorityFor(logicalPath: string) {
  if (logicalPath === routes.home) {
    return 1;
  }

  return logicalPath === routes.alphabet.index ? 0.9 : 0.8;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const addresses = LOGICAL_PATHS.flatMap((logicalPath) =>
    LOCALES.map((locale) => ({
      logicalPath,
      url: `${SITE_URL}${pathInLocale(logicalPath, locale)}`
    }))
  );

  return addresses.map(({ logicalPath, url }) => ({
    url,
    lastModified,
    alternates: { languages: languageAlternates(logicalPath) },
    changeFrequency: logicalPath.startsWith(`${routes.alphabet.exercise.index}/`)
      ? 'monthly'
      : 'weekly',
    priority: priorityFor(logicalPath)
  }));
}
