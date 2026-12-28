import { kanjiN5UnitPath } from '@/constants/kanji-n5/index.ts';
import { Unit16Page } from '@/features/kanji-n5/unit-16/page.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(kanjiN5UnitPath('unit-16'));

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <Unit16Page locale={locale} />;
}
