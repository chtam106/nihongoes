import { Suspense } from 'react';
import { routes } from '@/constants/routes.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { ReviewPage } from '@/features/flashcards/review-page.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(routes.reviewKatakana);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  // Kana cards come from the light defaults; the heavy kanji data is not needed here.
  const light = getLightFlashcardDefaults(locale);

  return (
    <Suspense fallback={null}>
      <ReviewPage kind="katakana" defaults={light.collections} extraCards={light.cards} />
    </Suspense>
  );
}
