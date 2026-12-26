import RadicalQuizPage from './_components/radical-quiz.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { ClientOnly } from '@/components/client-only';
import { KANJI_RADICALS_QUIZ_PATH } from '@/constants/kanji/index.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(KANJI_RADICALS_QUIZ_PATH);

export default async function Page() {
  return (
    <ClientOnly>
      <SaveCardScope defaults={getLightFlashcardDefaults().collections}>
        <RadicalQuizPage />
      </SaveCardScope>
    </ClientOnly>
  );
}
