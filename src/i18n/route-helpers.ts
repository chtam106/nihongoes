import { setRequestLocale } from 'next-intl/server';
import { getCourse, lessonHasGrammar, lessonHasReading } from '@/constants/courses/index.ts';
import { COURSE_LEVELS } from '@/constants/courses/levels.ts';
import type { Lesson } from '@/constants/courses/types.ts';
import { kanjiTracksIn } from '@/constants/kanji/tracks.ts';
import { MOCK_LEVELS_WITH_TESTS, MOCK_TEST_IDS } from '@/constants/mock-tests/paths.ts';
import { LISTENING_IDS, LISTENING_LEVELS } from '@/constants/listening/paths.ts';
import { LOCALES, toLocale, type Locale } from '@/i18n/locale.ts';

/**
 * When building only for a Lighthouse sample (`LIGHTHOUSE_SAMPLE=1`, set by
 * `scripts/lighthouse.mjs`), pre-render just the representative pages the audit
 * actually visits - English only, the first course level + lesson, the first
 * kanji track + lesson - instead of the full ~1400-page site. This keeps the
 * audit build fast. Guarded by the env var, so production builds are
 * unaffected; `dynamicParams = false` makes the un-generated pages 404, which
 * the audit script skips.
 */
const LIGHTHOUSE_SAMPLE = process.env.LIGHTHOUSE_SAMPLE === '1';
const sample = <T>(items: readonly T[]): readonly T[] =>
  LIGHTHOUSE_SAMPLE ? items.slice(0, 1) : items;

/**
 * Props for a route `page.tsx`. `locale` is always there; pass the other dynamic segments, e.g.
 * `PageProps<{ jlptLevel: string; lessonId: string }>`.
 */
export type PageProps<Params extends Record<string, string> = Record<never, string>> = {
  params: Promise<Params & { locale: string }>;
};

/**
 * The params of a page, with its language. Every page calls it first: it tells next-intl the
 * language, without which the page would read the request and stop being static.
 */
export async function pageParams<Params extends { locale: string }>(
  params: Promise<Params>
): Promise<Omit<Params, 'locale'> & { locale: Locale }> {
  const { locale: segment, ...others } = await params;
  const locale = toLocale(segment);
  setRequestLocale(locale);

  return {
    ...others,
    locale
  };
}

/** `{ locale }` for the root layout. Next builds each page below for every one of them. */
export function localeParams() {
  return (LIGHTHOUSE_SAMPLE ? (['en'] as const) : LOCALES).map((locale) => ({ locale }));
}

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
    MOCK_TEST_IDS[level].map((testId) => ({
      level,
      testId
    }))
  );
}

/** `{ level, id }` for each listening exercise. */
export function listeningParams() {
  return LISTENING_LEVELS.flatMap((level) =>
    LISTENING_IDS[level].map((id) => ({
      level,
      id
    }))
  );
}

/** `{ jlptLevel }` for course reference pages (N5 only for now). */
export function courseReferenceParams() {
  return [{ jlptLevel: 'n5' }];
}

function courseLessonParamsWhere(predicate?: (lesson: Lesson) => boolean) {
  return sample(COURSE_LEVELS).flatMap((level) =>
    sample(
      getCourse(level, 'en').lessons.filter((lesson) => (predicate ? predicate(lesson) : true))
    ).map((lesson) => ({
      jlptLevel: level,
      lessonId: lesson.id
    }))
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
  return sample(kanjiTracksIn('en')).map((track) => ({ track: track.slug }));
}

/** `{ track, lessonId }` for every kanji lesson. */
export function kanjiLessonParams() {
  return sample(kanjiTracksIn('en')).flatMap((track) =>
    sample(track.lessons).map((lesson) => ({
      track: track.slug,
      lessonId: lesson.id
    }))
  );
}
