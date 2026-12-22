/**
 * The listening exercises (luyện nghe), server side. Light facts (paths, ids) are in `paths.ts`.
 */
import type { ListeningExercise, ListeningLine } from '@/types/listening.ts';
import type { MoraTime } from '@/utils/kana-timing.ts';
import { voicevoxAudioPath } from '@/constants/voicevox.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { N5_LISTENING } from './n5.ts';
import { type ListeningLevel } from './paths.ts';
import timings from './timings.json';

export * from './paths.ts';

export const LISTENING_EXERCISES: Record<ListeningLevel, ListeningExercise[]> = {
  n5: N5_LISTENING
};

export function getListeningExercise(
  level: ListeningLevel,
  id: string
): ListeningExercise | undefined {
  return LISTENING_EXERCISES[level].find((exercise) => exercise.id === id);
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
