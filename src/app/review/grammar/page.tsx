import { Suspense } from 'react';
import { routes } from '@/constants/routes.ts';
import { getKanjiGradeFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { ReviewPage } from '@/features/flashcards/review-page.tsx';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(routes.reviewGrammar);

export default function Page() {
  const light = getLightFlashcardDefaults();
  const kanji = getKanjiGradeFlashcards();

  return (
    <Suspense fallback={null}>
      <ReviewPage
        kind="grammar"
        defaults={[...light.collections, ...kanji.collections]}
        extraCards={[...light.cards, ...kanji.cards]}
      />
    </Suspense>
  );
}
