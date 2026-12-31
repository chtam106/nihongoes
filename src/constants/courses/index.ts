// Every lesson of every level, in both languages: about 1.4 MB. A client component that imports this
// file sends all of it to the browser, so a page hands its lesson down as a prop instead, and takes
// paths, types and helpers from `levels.ts`, `types.ts` and `lesson-helpers.ts`.
import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import { perLocale, type Locale } from '@/i18n/locale.ts';
import { n4Course } from './n4/index.ts';
import { n5Course } from './n5/index.ts';
import type { Course, CourseLevel, Lesson } from './types.ts';
import { lessonHasGrammar, lessonHasReading } from './lesson-helpers.ts';
import { withGrammarLinks } from './grammar-links.ts';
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

export * from './types.ts';
export * from './levels.ts';
export * from './lesson-helpers.ts';
export * from './summaries.ts';
export * from './seo.ts';

// Explanations name other grammar points as `[label](n5-9: pattern)`: turned into page links here.
const courses: Record<CourseLevel, Course<Bilingual>> = withGrammarLinks({
  n5: n5Course,
  n4: n4Course
});

/** A course in one language, with every lesson. */
export function getCourse(level: CourseLevel, locale: Locale): Course {
  return inLocale(courses[level], locale);
}

export function getLesson(level: CourseLevel, id: string, locale: Locale): Lesson | undefined {
  const lesson = courses[level].lessons.find((item) => item.id === id);

  return lesson && inLocale(lesson, locale);
}

export type CourseLessonRef = {
  level: CourseLevel;
  lesson: Lesson;
};

/** Every lesson across JLPT courses, in course then lesson order (N5 1-25, N4 26-50, ...). */
export const getAllCourseLessons = perLocale((locale): CourseLessonRef[] =>
  COURSE_LEVELS.flatMap((level) =>
    getCourse(level, locale).lessons.map((lesson) => ({
      level,
      lesson
    }))
  )
);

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
