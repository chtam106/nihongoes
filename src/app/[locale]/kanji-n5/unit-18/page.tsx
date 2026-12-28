import { kanjiN5UnitPath } from '@/constants/kanji-n5/index.ts';
import { Unit18Page } from '@/features/kanji-n5/unit-18/page.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(kanjiN5UnitPath('unit-18'));

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <Unit18Page locale={locale} />;
}
