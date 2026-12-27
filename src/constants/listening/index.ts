/**
 * The listening exercises (luyện nghe), server side. Light facts (paths, ids) are in `paths.ts`.
 */
import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { ListeningExercise, ListeningLine } from '@/types/listening.ts';
import type { MoraTime } from '@/utils/kana-timing.ts';
import { voicevoxAudioPath } from '@/constants/voicevox.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { N5_LISTENING } from './n5.ts';
import { LISTENING_IDS, type ListeningLevel } from './paths.ts';
import timings from './timings.json';

export * from './paths.ts';

/** The exercises in the order of `LISTENING_IDS`; the data files keep them as they were written. */
function inOrder(
  level: ListeningLevel,
  exercises: ListeningExercise<Bilingual>[]
): ListeningExercise<Bilingual>[] {
  const order = LISTENING_IDS[level];
  const missing = exercises.find((exercise) => !order.includes(exercise.id));

  if (missing) {
    throw new Error(`${missing.id} is not in LISTENING_IDS`);
  }

  return [...exercises].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

const exercisesByLevel: Record<ListeningLevel, ListeningExercise<Bilingual>[]> = {
  n5: inOrder('n5', N5_LISTENING)
};

/** Every exercise of a level in one language, in the order of `LISTENING_IDS`. */
export function listeningExercisesIn(level: ListeningLevel, locale: Locale): ListeningExercise[] {
  return inLocale(exercisesByLevel[level], locale);
}

export function getListeningExercise(
  level: ListeningLevel,
  id: string,
  locale: Locale
): ListeningExercise | undefined {
  return listeningExercisesIn(level, locale).find((exercise) => exercise.id === id);
}

/** The voice of a line: its speaker's fixed voice. */
export function listeningLineVoice(exercise: ListeningExercise, line: ListeningLine): number {
  const speaker = exercise.speakers.find((item) => item.id === line.speakerId);

  if (!speaker) {
    throw new Error(`${exercise.id}: no speaker "${line.speakerId}"`);
  }

  return speaker.voice;
}

/** What the site passes to `speakJapanese` for a line (also what its clip is named after). */
export function listeningLineText(line: ListeningLine): string {
  return rubyPlain(line.ja);
}

const MORA_TIMINGS = timings as unknown as Record<string, MoraTime[]>;

/**
 * Mora timings of each line's clip, in line order (`pnpm voicevox:audio --level listening` writes
 * them to `timings.json`); a line whose clip has not been made yet has none.
 */
export function listeningTimings(exercise: ListeningExercise): (MoraTime[] | undefined)[] {
  return exercise.lines.map(
    (line) =>
      MORA_TIMINGS[voicevoxAudioPath(listeningLineText(line), listeningLineVoice(exercise, line))]
  );
}
