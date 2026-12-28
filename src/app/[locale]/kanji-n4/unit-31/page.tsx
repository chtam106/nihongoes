import { kanjiN4UnitPath } from '@/constants/kanji-n4/index.ts';
import { Unit31Page } from '@/features/kanji-n4/unit-31/page.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(kanjiN4UnitPath('unit-31'));

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <Unit31Page locale={locale} />;
}
