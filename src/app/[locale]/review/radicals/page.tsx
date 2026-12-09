import { Suspense } from 'react';
import { routes } from '@/constants/routes.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { ReviewPage } from '@/features/flashcards/review-page.tsx';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { localeParams } from '@/i18n/route-helpers.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return localeParams;
}

export const generateMetadata = createMetadata(routes.reviewRadicals);

export default function Page() {
  // Radical cards come from the light defaults; the heavy kanji data is not needed here.
  const light = getLightFlashcardDefaults();

  return (
    <Suspense fallback={null}>
      <ReviewPage kind="radical" defaults={light.collections} extraCards={light.cards} />
    </Suspense>
  );
}
