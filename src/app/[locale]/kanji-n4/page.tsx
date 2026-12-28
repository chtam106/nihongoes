import { KANJI_N4_PATH } from '@/constants/kanji-n4/index.ts';
import { KanjiN4Hub } from '@/features/kanji-n4/hub.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(KANJI_N4_PATH);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <KanjiN4Hub locale={locale} />;
}
