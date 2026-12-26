import { ClientOnly } from '@/components/client-only';
import SentenceExercisePage from './_components/sentence-exercise.tsx';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/sentence');

export default function Page() {
  return (
    <ClientOnly>
      <SentenceExercisePage />
    </ClientOnly>
  );
}
