import KanjiRadicalsPage from './_components/kanji-radicals.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { KANJI_RADICALS_PATH } from '@/constants/kanji/index.ts';
import { kanjiByRadical, kanjiGlossesFor } from '@/constants/kanji/tracks.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(KANJI_RADICALS_PATH);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const kanji = kanjiByRadical();

  return (
    <KanjiRadicalsPage
      kanji={kanji}
      kanjiGlosses={kanjiGlossesFor(Object.values(kanji).flat(), locale)}
      defaults={getLightFlashcardDefaults(locale).collections}
    />
  );
}
