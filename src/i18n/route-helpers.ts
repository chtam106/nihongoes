import { getCourse, lessonHasGrammar, lessonHasReading } from '@/constants/courses/index.ts';
import { COURSE_LEVELS } from '@/constants/courses/levels.ts';
import type { Lesson } from '@/constants/courses/types.ts';
import { kanjiTracks } from '@/constants/kanji/tracks.ts';
import { MOCK_LEVELS_WITH_TESTS, MOCK_TEST_IDS } from '@/constants/mock-tests/paths.ts';
import { LISTENING_IDS, LISTENING_LEVELS } from '@/constants/listening/paths.ts';

/**
 * When building only for a Lighthouse sample (`LIGHTHOUSE_SAMPLE=1`, set by
 * `scripts/lighthouse.mjs`), pre-render just the representative pages the audit
 * actually visits - the first course level + lesson, the first
 * kanji track + lesson - instead of the full ~1400-page site. This keeps the
 * audit build fast. Guarded by the env var, so production builds are
 * unaffected; `dynamicParams = false` makes the un-generated pages 404, which
 * the audit script skips.
 */
const LIGHTHOUSE_SAMPLE = process.env.LIGHTHOUSE_SAMPLE === '1';
const sample = <T>(items: readonly T[]): readonly T[] =>
  LIGHTHOUSE_SAMPLE ? items.slice(0, 1) : items;

/**
 * Props for a route `page.tsx` with dynamic segments, e.g.
 * `PageProps<{ jlptLevel: string; lessonId: string }>`.
 */
export type PageProps<Params extends Record<string, string>> = {
  params: Promise<Params>;
};

/** `{ jlptLevel }` for every course level (`[jlptLevel]` segment). */
export function courseLevelParams() {
  return sample(COURSE_LEVELS).map((level) => ({ jlptLevel: level }));
}

/** `{ jlptLevel }` for course intro pages (N5 only for now). */
export function courseIntroParams() {
  return [{ jlptLevel: 'n5' }];
}

/** `{ level, testId }` for each mock test. */
export function mockTestParams() {
  return MOCK_LEVELS_WITH_TESTS.flatMap((level) =>
    MOCK_TEST_IDS[level].map((testId) => ({ level, testId }))
  );
}

/** `{ level, id }` for each listening exercise. */
export function listeningParams() {
  return LISTENING_LEVELS.flatMap((level) => LISTENING_IDS[level].map((id) => ({ level, id })));
}

/** `{ jlptLevel }` for course reference pages (N5 only for now). */
export function courseReferenceParams() {
  return [{ jlptLevel: 'n5' }];
}

function courseLessonParamsWhere(predicate?: (lesson: Lesson) => boolean) {
  return sample(COURSE_LEVELS).flatMap((level) =>
    sample(getCourse(level).lessons.filter((lesson) => (predicate ? predicate(lesson) : true))).map(
      (lesson) => ({ jlptLevel: level, lessonId: lesson.id })
    )
  );
}

/** `{ jlptLevel, lessonId }` for every lesson (detail, vocabulary, etc.). */
export const courseLessonParams = () => courseLessonParamsWhere();
/** Only lessons that have grammar points. */
export const courseGrammarParams = () => courseLessonParamsWhere(lessonHasGrammar);
/** Only lessons that have a reading passage. */
export const courseReadingParams = () => courseLessonParamsWhere(lessonHasReading);

/** `{ track }` for every kanji track. */
export function kanjiTrackParams() {
  return sample(kanjiTracks).map((track) => ({ track: track.slug }));
}

/** `{ track, lessonId }` for every kanji lesson. */
export function kanjiLessonParams() {
  return sample(kanjiTracks).flatMap((track) =>
    sample(track.lessons).map((lesson) => ({ track: track.slug, lessonId: lesson.id }))
  );
}
