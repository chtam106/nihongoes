import { ClientOnly } from '@/components/client-only';
import { ExercisePageLayout } from '@/features/alphabet/exercise/exercise-page-layout.tsx';
import RomajiExercisePage from './_components/romaji-exercise.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/romaji');

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  return (
    <ClientOnly fallback={<ExercisePageLayout kind="romaji" />}>
      <RomajiExercisePage />
    </ClientOnly>
  );
}
