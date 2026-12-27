import { ClientOnly } from '@/components/client-only';
import { ExercisePageLayout } from '@/features/alphabet/exercise/exercise-page-layout.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import CharacterExercisePage from './_components/character-exercise.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/character');

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return (
    <ClientOnly fallback={<ExercisePageLayout kind="character" />}>
      <SaveCardScope defaults={getLightFlashcardDefaults(locale).collections}>
        <CharacterExercisePage />
      </SaveCardScope>
    </ClientOnly>
  );
}
