import { ClientOnly } from '@/components/client-only';
import WritingExercisePage from './_components/writing-exercise.tsx';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/writing');

export default function Page() {
  return (
    <ClientOnly>
      <WritingExercisePage />
    </ClientOnly>
  );
}
