import { ClientOnly } from '@/components/client-only';
import WritingExercisePage from './_components/writing-exercise.tsx';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/writing');

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  return (
    <ClientOnly>
      <WritingExercisePage />
    </ClientOnly>
  );
}
