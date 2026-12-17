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
import { buildHanVietMap, buildMeaningMap, withHanViet } from './han-viet.ts';
import { KANJI_TRACK_META, type KanjiTrackMeta, type KanjiTrackSlug } from './track-meta.ts';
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

const authoredLessonsBySlug: Record<KanjiTrackSlug, KanjiLesson[]> = {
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

const authoredLessons = Object.values(authoredLessonsBySlug).flat();
const hanVietMap = buildHanVietMap(authoredLessons);
const meaningMap = buildMeaningMap(authoredLessons);

export const kanjiTracks: KanjiTrack[] = KANJI_TRACK_META.map((meta) => ({
  ...meta,
  lessons: withHanViet(authoredLessonsBySlug[meta.slug], hanVietMap, meaningMap)
}));

/**
 * Hán-Việt and card meaning of every kanji in the given words (course vocab on a
 * lesson page, the vocabulary index), for `KanjiGlossProvider`. Server-only: it
 * reads the whole kanji dataset; the page passes just this small map down.
 */
export function kanjiGlossesFor(words: Iterable<string | undefined>): KanjiGlossMap {
  const glosses: KanjiGlossMap = {};

  for (const word of words) {
    for (const char of word ?? '') {
      if (char === '々' || glosses[char] || !/\p{Script=Han}/u.test(char)) {
        continue;
      }
      const hanViet = hanVietMap.get(char);
      const meaning = meaningMap.get(char);

      if (hanViet || meaning) {
        glosses[char] = { char, ...(hanViet ? { hanViet } : {}), ...(meaning ? { meaning } : {}) };
      }
    }
  }

  return glosses;
}

export function getKanjiTrack(slug: string): KanjiTrack | undefined {
  return kanjiTracks.find((track) => track.slug === slug);
}

export function getKanjiLesson(trackSlug: string, id: string): KanjiLesson | undefined {
  return getKanjiTrack(trackSlug)?.lessons.find((lesson) => lesson.id === id);
}

/** How many kanji across all lessons are headed by each radical (keyed by radical number). */
export function computeRadicalUsage(): Record<number, number> {
  const usage: Record<number, number> = {};

  for (const track of kanjiTracks) {
    for (const lesson of track.lessons) {
      for (const kanji of lesson.kanji) {
        for (const part of kanji.parts) {
          if (part.role === 'radical') {
            usage[part.radical] = (usage[part.radical] ?? 0) + 1;
          }
        }
      }
    }
  }

  return usage;
}

export const KANJI_SITEMAP_PATHS: string[] = [
  KANJI_BASE_PATH,
  KANJI_RADICALS_PATH,
  KANJI_RADICALS_QUIZ_PATH,
  ...kanjiTracks.flatMap((track) => [
    kanjiTrackPath(track.slug),
    ...track.lessons.flatMap((lesson) => [
      kanjiLessonPath(track.slug, lesson.id),
      kanjiQuizPath(track.slug, lesson.id),
      kanjiWritingPath(track.slug, lesson.id)
    ])
  ])
];
