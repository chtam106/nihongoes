import { Suspense } from 'react';
import { routes } from '@/constants/routes.ts';
import { kanjiGlossesFor } from '@/constants/kanji/tracks.ts';
import { getKanjiFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { ReviewPage } from '@/features/flashcards/review-page.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(routes.reviewKanji);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const light = getLightFlashcardDefaults(locale);
  const kanji = getKanjiFlashcards(locale);

  return (
    <Suspense fallback={null}>
      <ReviewPage
        kind="kanji"
        defaults={[...light.collections, ...kanji.collections]}
        extraCards={[...light.cards, ...kanji.cards, ...kanji.wordCards]}
        kanjiGlosses={kanjiGlossesFor(
          kanji.wordCards.map((card) => card.item.kanji),
          locale
        )}
      />
    </Suspense>
  );
}
