import type { MetadataRoute } from 'next';
import { PAGE_PATHS } from '@/constants/page-paths.ts';
import { SITE_URL } from '@/constants/site.ts';
import { LOCALES, pathInLocale } from '@/i18n/locale.ts';
import { isNoindexPage, languageAlternates } from '@/i18n/seo-meta.ts';

export const dynamic = 'force-static';

const LOGICAL_PATHS = PAGE_PATHS.filter((logicalPath) => !isNoindexPage(logicalPath));

// No `lastmod`, `priority` or `changefreq`: the build time is not when a page last changed, and
// search engines ignore the other two.
export default function sitemap(): MetadataRoute.Sitemap {
  const addresses = LOGICAL_PATHS.flatMap((logicalPath) =>
    LOCALES.map((locale) => ({
      logicalPath,
      url: `${SITE_URL}${pathInLocale(logicalPath, locale)}`
    }))
  );

  return addresses.map(({ logicalPath, url }) => ({
    url,
    alternates: { languages: languageAlternates(logicalPath) }
  }));
}
