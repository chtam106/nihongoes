import type { CourseLevel } from './types.ts';

export const COURSE_LEVELS: CourseLevel[] = ['n5', 'n4'];

export function isCourseLevel(value: string): value is CourseLevel {
  return (COURSE_LEVELS as string[]).includes(value);
}

/** The level as it is written: `N5`. */
export function courseCode(level: CourseLevel): string {
  return level.toUpperCase();
}

export function coursePath(level: CourseLevel): string {
  return `/${level}`;
}

export const VOCABULARY_PATH = '/vocabulary';

/** The vocabulary list of one course: `/vocabulary/n5`. `/vocabulary` itself redirects to the first. */
export function vocabularyPath(level: CourseLevel): string {
  return `${VOCABULARY_PATH}/${level}`;
}
export const SENTENCES_PATH = '/sentences';
export const FLASHCARDS_PATH = '/flashcards';

/** The review hub: every review page with its cards due today. */
export const REVIEW_PATH = '/review';
export const REVIEW_VOCABULARY_PATH = '/review/vocabulary';
export const REVIEW_GRAMMAR_PATH = '/review/grammar';
export const REVIEW_KANJI_PATH = '/review/kanji';
export const REVIEW_RADICALS_PATH = '/review/radicals';
export const REVIEW_HIRAGANA_PATH = '/review/hiragana';
export const REVIEW_KATAKANA_PATH = '/review/katakana';

export function flashcardCollectionPath(id: string) {
  return `${FLASHCARDS_PATH}/${encodeURIComponent(id)}`;
}

export function lessonPath(level: CourseLevel, id: string): string {
  return `/${level}/${id}`;
}

type NumberedPoint = {
  subpoint?: boolean;
};

/**
 * The number each grammar point of a lesson shows: `1`, `2`, ..., and `3.1`, `3.2` for the parts
 * of one point split up (a point with `subpoint` continues the one before it).
 */
export function grammarPointNumbers(points: readonly NumberedPoint[]): string[] {
  let main = 0;
  let part = 0;

  return points.map((point, index) => {
    if (point.subpoint && index > 0) {
      part += 1;

      return `${main}.${part}`;
    }

    main += 1;
    part = points[index + 1]?.subpoint ? 1 : 0;

    return part > 0 ? `${main}.1` : `${main}`;
  });
}

/** How many grammar points a lesson has, the parts of a split point counted once. */
export function grammarPointCount(points: readonly NumberedPoint[]): number {
  return points.filter((point, index) => !point.subpoint || index === 0).length;
}

/**
 * The anchor of a grammar point on its lesson page: `grammar-3`, and `grammar-3-2` for a later
 * part of a split point. The first part keeps `grammar-3`, so links made before the split still
 * land on it.
 */
export function grammarPointAnchor(points: readonly NumberedPoint[], pointIndex: number): string {
  const number = grammarPointNumbers(points)[pointIndex] ?? `${pointIndex + 1}`;

  return `grammar-${number.replace(/\.1$/, '').replace('.', '-')}`;
}

export function lessonVocabularyPath(level: CourseLevel, id: string): string {
  return `/${level}/${id}/vocabulary`;
}

export function lessonGrammarPath(level: CourseLevel, id: string): string {
  return `/${level}/${id}/grammar`;
}

export function lessonReadingPath(level: CourseLevel, id: string): string {
  return `/${level}/${id}/reading`;
}

export function lessonSentencesPath(level: CourseLevel, id: string): string {
  return `/${level}/${id}/sentences`;
}

export function courseIntroPath(level: CourseLevel): string {
  return `/${level}/intro`;
}

export function courseReferencePath(level: CourseLevel): string {
  return `/${level}/reference`;
}
