import { ClientOnly } from '@/components/client-only';
import { ExercisePageLayout } from '@/features/alphabet/exercise/exercise-page-layout.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import ScriptPairExercisePage from './_components/script-pair-exercise.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/script-pair');

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  return (
    <ClientOnly fallback={<ExercisePageLayout kind="scriptPair" />}>
      <SaveCardScope defaults={getLightFlashcardDefaults(locale).collections}>
        <ScriptPairExercisePage />
      </SaveCardScope>
    </ClientOnly>
  );
}
