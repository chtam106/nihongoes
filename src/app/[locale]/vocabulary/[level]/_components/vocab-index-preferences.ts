import { storageKey } from '@/constants/site.ts';

export type VocabIndexPreferences = {
  from: number;
  to: number;
};

/**
 * The From/To range of each course's page. N5 keeps the key the one page for every course had;
 * its stored range is cut to the N5 lessons when read.
 */
export function vocabIndexStorageKey(level: string) {
  return level === 'n5'
    ? storageKey('VOCAB_INDEX')
    : storageKey(`VOCAB_INDEX_${level.toUpperCase()}`);
}

function nearestLessonNumber(value: number, lessonNumbers: number[]): number {
  if (lessonNumbers.includes(value)) {
    return value;
  }

  const next = lessonNumbers.find((number) => number >= value);

  return next ?? lessonNumbers[lessonNumbers.length - 1] ?? value;
}

export function defaultVocabIndexPreferences(lessonNumbers: number[]): VocabIndexPreferences {
  const from = lessonNumbers[0] ?? 1;
  const to = lessonNumbers[lessonNumbers.length - 1] ?? from;

  return {
    from,
    to
  };
}

export function sanitizeVocabIndexPreferences(
  value: unknown,
  lessonNumbers: number[]
): VocabIndexPreferences {
  const fallback = defaultVocabIndexPreferences(lessonNumbers);

  if (!value || typeof value !== 'object') {
    return fallback;
  }

  const record = value as Record<string, unknown>;
  const from = nearestLessonNumber(
    typeof record.from === 'number' ? record.from : fallback.from,
    lessonNumbers
  );
  let to = nearestLessonNumber(
    typeof record.to === 'number' ? record.to : fallback.to,
    lessonNumbers
  );

  if (from > to) {
    to = from;
  }

  return {
    from,
    to
  };
}
