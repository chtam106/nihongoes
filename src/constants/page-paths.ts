import { SITEMAP_PATHS } from '@/constants/routes.ts';
import { COURSE_LEVELS, vocabularyPath } from '@/constants/courses/levels.ts';
import { COURSE_SITEMAP_PATHS } from '@/constants/courses/index.ts';
import { KANJI_SITEMAP_PATHS } from '@/constants/kanji/tracks.ts';
import { KANJI_N4_SITEMAP_PATHS } from '@/constants/kanji-n4/index.ts';
import { KANJI_N5_SITEMAP_PATHS } from '@/constants/kanji-n5/index.ts';
import { MOCK_TEST_SITEMAP_PATHS } from '@/constants/mock-tests/paths.ts';
import { LISTENING_SITEMAP_PATHS } from '@/constants/listening/paths.ts';

/**
 * Every logical path the site lists, home and hubs first. The sitemap is this list without the
 * personal pages, and `pnpm seo:pages` cuts its batches in this order, so a page keeps its batch
 * when it leaves the sitemap.
 */
export const PAGE_PATHS: readonly string[] = Array.from(
  new Set([
    ...SITEMAP_PATHS,
    ...COURSE_LEVELS.map(vocabularyPath),
    ...COURSE_SITEMAP_PATHS,
    ...KANJI_SITEMAP_PATHS,
    ...KANJI_N5_SITEMAP_PATHS,
    ...KANJI_N4_SITEMAP_PATHS,
    ...MOCK_TEST_SITEMAP_PATHS,
    ...LISTENING_SITEMAP_PATHS
  ])
);
