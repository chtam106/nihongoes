import { notFound } from 'next/navigation';
import { ClientOnly } from '@/components/client-only';
import {
  getListeningExercise,
  isListeningLevel,
  listeningExercisesIn,
  listeningLineText,
  listeningLineVoice,
  listeningPath,
  listeningTimings,
  type ListeningLevel
} from '@/constants/listening/index.ts';
import { listeningParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import {
  ListeningExerciseFallback,
  ListeningExercisePage
} from './_components/listening-exercise-page.tsx';

export const dynamicParams = false;

export function generateStaticParams() {
  return listeningParams();
}

export const generateMetadata = createMetadata((p) =>
  listeningPath(p.level as ListeningLevel, p.id)
);

export default async function Page({ params }: PageProps<{ level: string; id: string }>) {
  const { level, id, locale } = await pageParams(params);
  const exercise = isListeningLevel(level) ? getListeningExercise(level, id, locale) : undefined;

  if (!isListeningLevel(level) || !exercise) {
    notFound();
  }

  const all = listeningExercisesIn(level, locale);
  const position = all.indexOf(exercise);
  const neighbour = (offset: number) => {
    const other = all[position + offset];

    return other ? listeningPath(level, other.id) : undefined;
  };

  const spoken = exercise.lines.map((line) => ({
    text: listeningLineText(line),
    voice: listeningLineVoice(exercise, line)
  }));

  return (
    <ClientOnly
      fallback={
        <ListeningExerciseFallback
          exercise={exercise}
          level={level}
          number={position + 1}
          spoken={spoken}
        />
      }
    >
      <ListeningExercisePage
        exercise={exercise}
        level={level}
        number={position + 1}
        timings={listeningTimings(exercise)}
        spoken={spoken}
        previousPath={neighbour(-1)}
        nextPath={neighbour(1)}
      />
    </ClientOnly>
  );
}
