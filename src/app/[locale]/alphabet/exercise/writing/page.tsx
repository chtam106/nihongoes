import { ClientOnly } from '@/components/client-only';
import { ExercisePageLayout } from '@/features/alphabet/exercise/exercise-page-layout.tsx';
import WritingExercisePage from './_components/writing-exercise.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/writing');

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  return (
    <ClientOnly fallback={<ExercisePageLayout kind="writing" />}>
      <WritingExercisePage />
    </ClientOnly>
  );
}
