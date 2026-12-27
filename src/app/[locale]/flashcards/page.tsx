import { Suspense } from 'react';
import { FLASHCARDS_PATH } from '@/constants/courses/levels.ts';
import { getKanjiGradeFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import FlashcardsPage from './_components/flashcards-page.tsx';

export const generateMetadata = createMetadata(FLASHCARDS_PATH);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const light = getLightFlashcardDefaults(locale);
  const kanji = getKanjiGradeFlashcards(locale);

  return (
    <Suspense fallback={null}>
      <FlashcardsPage
        defaults={[...light.collections, ...kanji.collections]}
        extraCards={[...light.cards, ...kanji.cards]}
      />
    </Suspense>
  );
}
