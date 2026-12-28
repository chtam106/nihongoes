import { kanjiN4UnitPath } from '@/constants/kanji-n4/index.ts';
import { Unit28Page } from '@/features/kanji-n4/unit-28/page.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(kanjiN4UnitPath('unit-28'));

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <Unit28Page locale={locale} />;
}
