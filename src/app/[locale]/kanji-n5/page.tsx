import { KANJI_N5_PATH } from '@/constants/kanji-n5/index.ts';
import { KanjiN5Hub } from '@/features/kanji-n5/hub.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(KANJI_N5_PATH);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return <KanjiN5Hub locale={locale} />;
}
