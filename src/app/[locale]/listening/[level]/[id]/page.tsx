import { notFound } from 'next/navigation';
import { ClientOnly } from '@/components/client-only';
import {
  getListeningExercise,
  isListeningLevel,
  LISTENING_EXERCISES,
  listeningLineText,
  listeningLineVoice,
  listeningPath,
  listeningTimings,
  type ListeningLevel
} from '@/constants/listening/index.ts';
import { listeningParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { primePageLocale } from '@/i18n/server.ts';
import { ListeningExercisePage } from './_components/listening-exercise-page.tsx';

export const dynamicParams = false;

export function generateStaticParams() {
  return listeningParams();
}

export const generateMetadata = createMetadata((p) =>
  listeningPath(p.level as ListeningLevel, p.id)
);

export default async function Page({ params }: PageProps<{ level: string; id: string }>) {
  await primePageLocale(params);
  const { level, id } = await params;
  const exercise = isListeningLevel(level) ? getListeningExercise(level, id) : undefined;

  if (!isListeningLevel(level) || !exercise) {
    notFound();
  }

  const all = LISTENING_EXERCISES[level];
  const position = all.indexOf(exercise);
  const neighbour = (offset: number) => {
    const other = all[position + offset];

    return other ? listeningPath(level, other.id) : undefined;
  };

  return (
    <ClientOnly>
      <ListeningExercisePage
        exercise={exercise}
        level={level}
        number={position + 1}
        timings={listeningTimings(exercise)}
        spoken={exercise.lines.map((line) => ({
          text: listeningLineText(line),
          voice: listeningLineVoice(exercise, line)
        }))}
        previousPath={neighbour(-1)}
        nextPath={neighbour(1)}
      />
    </ClientOnly>
  );
}
