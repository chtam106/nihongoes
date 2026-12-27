import RadicalQuizPage, { RadicalQuizFallback } from './_components/radical-quiz.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { ClientOnly } from '@/components/client-only';
import { KANJI_RADICALS_QUIZ_PATH } from '@/constants/kanji/index.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(KANJI_RADICALS_QUIZ_PATH);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return (
    <ClientOnly fallback={<RadicalQuizFallback />}>
      <SaveCardScope defaults={getLightFlashcardDefaults(locale).collections}>
        <RadicalQuizPage />
      </SaveCardScope>
    </ClientOnly>
  );
}
