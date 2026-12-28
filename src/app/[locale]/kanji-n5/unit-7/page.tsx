import { kanjiN5UnitPath } from '@/constants/kanji-n5/index.ts';
import { Unit7Page } from '@/features/kanji-n5/unit-7/page.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(kanjiN5UnitPath('unit-7'));

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <Unit7Page locale={locale} />;
}
