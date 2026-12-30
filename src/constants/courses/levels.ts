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

/** The anchor of a grammar point on its lesson page, by its 0-based index: `grammar-1`, ... */
export function grammarPointAnchor(pointIndex: number): string {
  return `grammar-${pointIndex + 1}`;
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
