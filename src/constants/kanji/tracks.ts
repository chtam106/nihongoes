import {
  grade1Lessons,
  grade2Lessons,
  grade3Lessons,
  grade4Lessons,
  grade5Lessons,
  grade6Lessons,
  kanken4Lessons,
  kanken3Lessons,
  kankenPre2Lessons,
  kanken2Lessons
} from './lessons.ts';
import type { KanjiGlossMap, KanjiLesson } from './types.ts';
import { buildHanVietMap, buildMeaningMap, exampleKanji, withHanViet } from './han-viet.ts';
import { kanjiTrackMetaIn, type KanjiTrackMeta, type KanjiTrackSlug } from './track-meta.ts';
import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import { perLocale, type Locale } from '@/i18n/locale.ts';
import {
  kanjiLessonPath,
  kanjiQuizPath,
  kanjiTrackPath,
  kanjiWritingPath,
  KANJI_BASE_PATH,
  KANJI_RADICALS_PATH,
  KANJI_RADICALS_QUIZ_PATH
} from './index.ts';

/**
 * A named collection of kanji lessons (e.g. the Grade 1 Jōyō kanji): the
 * lightweight `KanjiTrackMeta` plus its full lesson data. This module pulls in
 * the entire kanji dataset (`lessons.ts`), so it must only be imported from
 * SERVER code (route params, sitemap, and server page components). Client
 * components receive the specific lesson they need as props instead.
 */
export type KanjiTrack = KanjiTrackMeta & {
  lessons: KanjiLesson[];
};

const authoredLessonsBySlug: Record<KanjiTrackSlug, KanjiLesson<Bilingual>[]> = {
  'grade-1': grade1Lessons,
  'grade-2': grade2Lessons,
  'grade-3': grade3Lessons,
  'grade-4': grade4Lessons,
  'grade-5': grade5Lessons,
  'grade-6': grade6Lessons,
  'kanken-4': kanken4Lessons,
  'kanken-3': kanken3Lessons,
  'kanken-pre-2': kankenPre2Lessons,
  'kanken-2': kanken2Lessons
};

const authoredIn = (locale: Locale) =>
  Object.values(authoredLessonsBySlug).flatMap((lessons) => inLocale(lessons, locale));
const hanVietMap = buildHanVietMap(authoredIn('vi'));
const meaningsIn = perLocale((locale) => buildMeaningMap(authoredIn(locale), locale));

/** English lessons have no Hán-Việt anywhere: an English reader has none (per the user's choice). */
function withoutHanViet(lessons: KanjiLesson[], meanings: Map<string, string>): KanjiLesson[] {
  const noHanViet = new Map<string, string>();

  return lessons.map((lesson) => ({
    ...lesson,
    kanji: lesson.kanji.map((entry) => ({
      ...entry,
      parts: entry.parts.map((part) => ({
        ...part,
        hanViet: undefined
      })),
      examples: entry.examples.map((example) => ({
        ...example,
        hanViet: undefined,
        wordKanji: exampleKanji(example, noHanViet, meanings)
      }))
    }))
  }));
}

/** Every kanji track in one language. */
export const kanjiTracksIn = perLocale((locale): KanjiTrack[] =>
  kanjiTrackMetaIn(locale).map((meta) => {
    const lessons = inLocale(authoredLessonsBySlug[meta.slug], locale);
    const meanings = meaningsIn(locale);

    return {
      ...meta,
      lessons:
        locale === 'en'
          ? withoutHanViet(lessons, meanings)
          : withHanViet(lessons, hanVietMap, meanings)
    };
  })
);

/**
 * Card meaning (and Hán-Việt, in Vietnamese only) of every kanji in the given words (course vocab on a
 * lesson page, the vocabulary index), for `KanjiGlossProvider`. Server-only: it
 * reads the whole kanji dataset; the page passes just this small map down.
 */
export function kanjiGlossesFor(
  words: Iterable<string | undefined>,
  locale: Locale
): KanjiGlossMap {
  const meanings = meaningsIn(locale);
  const glosses: KanjiGlossMap = {};

  for (const word of words) {
    for (const char of word ?? '') {
      if (char === '々' || glosses[char] || !/\p{Script=Han}/u.test(char)) {
        continue;
      }
      const hanViet = locale === 'en' ? undefined : hanVietMap.get(char);
      const meaning = meanings.get(char);

      if (hanViet || meaning) {
        glosses[char] = {
          char,
          ...(hanViet ? { hanViet } : {}),
          ...(meaning ? { meaning } : {})
        };
      }
    }
  }

  return glosses;
}

export function getKanjiTrack(slug: string, locale: Locale): KanjiTrack | undefined {
  return kanjiTracksIn(locale).find((track) => track.slug === slug);
}

export function getKanjiLesson(
  trackSlug: string,
  id: string,
  locale: Locale
): KanjiLesson | undefined {
  return getKanjiTrack(trackSlug, locale)?.lessons.find((lesson) => lesson.id === id);
}

/**
 * The kanji filed under each radical (keyed by radical number), in the order the site teaches
 * them: grade 1 first, the Kanken levels last.
 */
export function kanjiByRadical(): Record<number, string[]> {
  const byRadical: Record<number, string[]> = {};

  for (const track of kanjiTracksIn('vi')) {
    for (const lesson of track.lessons) {
      for (const kanji of lesson.kanji) {
        for (const part of kanji.parts) {
          if (part.role === 'radical') {
            const list = (byRadical[part.radical] ??= []);

            if (!list.includes(kanji.char)) {
              list.push(kanji.char);
            }
          }
        }
      }
    }
  }

  return byRadical;
}

/** How many kanji across all lessons are headed by each radical (keyed by radical number). */
export function computeRadicalUsage(): Record<number, number> {
  return Object.fromEntries(
    Object.entries(kanjiByRadical()).map(([number, kanji]) => [number, kanji.length])
  );
}

export const KANJI_SITEMAP_PATHS: string[] = [
  KANJI_BASE_PATH,
  KANJI_RADICALS_PATH,
  KANJI_RADICALS_QUIZ_PATH,
  ...kanjiTracksIn('vi').flatMap((track) => [
    kanjiTrackPath(track.slug),
    ...track.lessons.flatMap((lesson) => [
      kanjiLessonPath(track.slug, lesson.id),
      kanjiQuizPath(track.slug, lesson.id),
      kanjiWritingPath(track.slug, lesson.id)
    ])
  ])
];
