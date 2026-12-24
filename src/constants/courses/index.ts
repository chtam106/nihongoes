import { n4Course } from './n4/index.ts';
import { n5Course } from './n5/index.ts';
import type { Course, CourseLevel, Lesson, ReferenceBlock, VocabItem } from './types.ts';
import {
  COURSE_LEVELS,
  courseIntroPath,
  coursePath,
  courseReferencePath,
  lessonGrammarPath,
  lessonPath,
  lessonReadingPath,
  lessonSentencesPath,
  lessonVocabularyPath
} from './levels.ts';

import { vocabKanji } from '@/utils/ruby-text.ts';

export * from './types.ts';
export * from './levels.ts';
export * from './summaries.ts';
export * from './seo.ts';

const courses: Record<CourseLevel, Course> = {
  n5: n5Course,
  n4: n4Course
};

export function getCourse(level: CourseLevel): Course {
  return courses[level];
}

export function getLesson(level: CourseLevel, id: string): Lesson | undefined {
  return courses[level].lessons.find((lesson) => lesson.id === id);
}

export type CourseLessonRef = {
  level: CourseLevel;
  lesson: Lesson;
};

/** Every lesson across JLPT courses, in course then lesson order (N5 1-25, N4 26-50, ...). */
export function getAllCourseLessons(): CourseLessonRef[] {
  return COURSE_LEVELS.flatMap((level) =>
    getCourse(level).lessons.map((lesson) => ({ level, lesson }))
  );
}

let levelByLesson: Map<number, CourseLevel> | null = null;

/** The course of a lesson, by its number (unique across the JLPT courses). */
export function courseLevelOf(lessonNumber: number): CourseLevel {
  levelByLesson ??= new Map(
    getAllCourseLessons().map(({ level, lesson }) => [lesson.number, level])
  );

  return levelByLesson.get(lessonNumber) ?? 'n5';
}

/** Vocabulary items from reference blocks (vocab groups only). */
export function referenceVocabItems(
  reference?: ReferenceBlock[],
  options?: { quizOnly?: boolean }
): VocabItem[] {
  return (reference ?? []).flatMap((block) => {
    if (block.kind !== 'vocab') {
      return [];
    }

    if (options?.quizOnly && block.includeInQuiz === false) {
      return [];
    }

    return block.items;
  });
}

/** The kanji spellings of a lesson's vocab, phrase and reference vocab cards (for their kanji list). */
export function lessonGlossWords(lesson: Lesson): string[] {
  return [
    ...lesson.vocab,
    ...(lesson.phrases ?? []),
    ...referenceVocabItems(lesson.reference)
  ].flatMap((item) => {
    const kanji = vocabKanji(item);
    return kanji ? [kanji] : [];
  });
}

/** True when the lesson has reference vocab eligible for the optional quiz pool. */
export function lessonHasReferenceQuizVocab(lesson: Lesson): boolean {
  return referenceVocabItems(lesson.reference, { quizOnly: true }).length > 0;
}

export function lessonHasReading(lesson: Lesson): boolean {
  return Boolean(lesson.reading && lesson.reading.length > 0);
}

export function lessonHasGrammar(lesson: Lesson): boolean {
  return lesson.grammar.length > 0;
}

export const COURSE_SITEMAP_PATHS: string[] = COURSE_LEVELS.flatMap((level) => {
  const { lessons } = courses[level];

  return [
    coursePath(level),
    ...(level === 'n5' ? [courseIntroPath(level), courseReferencePath(level)] : []),
    ...lessons.map((lesson) => lessonPath(level, lesson.id)),
    ...lessons.map((lesson) => lessonVocabularyPath(level, lesson.id)),
    ...lessons.filter(lessonHasGrammar).map((lesson) => lessonGrammarPath(level, lesson.id)),
    ...lessons.filter(lessonHasReading).map((lesson) => lessonReadingPath(level, lesson.id)),
    ...lessons.map((lesson) => lessonSentencesPath(level, lesson.id))
  ];
});
