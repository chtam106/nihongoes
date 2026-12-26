import { ClientOnly } from '@/components/client-only';
import RomajiExercisePage from './_components/romaji-exercise.tsx';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise/romaji');

export default function Page() {
  return (
    <ClientOnly>
      <RomajiExercisePage />
    </ClientOnly>
  );
}
