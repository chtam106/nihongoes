import type { CourseLessonRef } from '@/constants/courses/index.ts';
import { LOCALES, type Locale } from '@/i18n/locale.ts';
import type { Lesson } from '@/types/course.ts';

/**
 * The part of the course the cards are made from, one file for each language: `words` (vocabulary,
 * phrases, the reference words of the exercises) and `grammar` (the points with their sentences).
 * The browser takes only the file it needs instead of every lesson in both languages.
 */
export const COURSE_CARD_PARTS = ['words', 'grammar'] as const;

export type CourseCardPart = (typeof COURSE_CARD_PARTS)[number];

/** `/course-cards/vi-words.json`, built by `src/app/course-cards/[file]/route.ts`. */
export function courseCardsFile(locale: Locale, part: CourseCardPart) {
  return `${locale}-${part}.json`;
}

export const COURSE_CARD_FILES = LOCALES.flatMap((locale) =>
  COURSE_CARD_PARTS.map((part) => ({
    file: courseCardsFile(locale, part),
    locale,
    part
  }))
);

/** The lessons with only one part of them. */
export function courseCardLessons(
  lessons: readonly CourseLessonRef[],
  part: CourseCardPart
): CourseLessonRef[] {
  return lessons.map(({ level, lesson }) => ({
    level,
    lesson: {
      id: lesson.id,
      number: lesson.number,
      title: lesson.title,
      ...(part === 'words' && {
        vocab: lesson.vocab,
        phrases: lesson.phrases,
        reference: lesson.reference?.filter(
          (block) => block.kind === 'vocab' && block.includeInQuiz !== false
        ),
        grammar: []
      }),
      ...(part === 'grammar' && {
        vocab: [],
        grammar: lesson.grammar
      })
    } as Partial<Lesson> as Lesson
  }));
}

/** The two parts of the same lessons, together again. */
export function joinCourseCardLessons(
  words: readonly CourseLessonRef[],
  grammar: readonly CourseLessonRef[]
): CourseLessonRef[] {
  return words.map(({ level, lesson }, index) => ({
    level,
    lesson: {
      ...lesson,
      grammar: grammar[index].lesson.grammar
    }
  }));
}
