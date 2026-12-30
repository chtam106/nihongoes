import { getAllCourseLessons } from '@/constants/courses/index.ts';
import type { FlashcardCard } from '@/constants/flashcards/collections.ts';
import type { CourseLevel } from '@/types/course.ts';
import {
  allFlashcards,
  createFlashcardResolver,
  flashcardRefsForLesson,
  type FlashcardEntry
} from './lesson-cards.ts';

// The cards of the whole course. It carries every lesson: for the server and for tests.

export * from './card-item.ts';
export * from './lesson-cards.ts';

export function flashcardIdsForLevel(level: CourseLevel): string[] {
  return flashcardRefsForLevel(level).map((card) => card.id);
}

export function flashcardRefsForLevel(level: CourseLevel): FlashcardCard[] {
  return getAllCourseLessons('vi')
    .filter((entry) => entry.level === level)
    .flatMap(({ lesson }) => flashcardRefsForLesson(lesson));
}

/** Resolve stored ids to course-vocab cards, dropping unknown or duplicate ids. */
export function flashcardsByIds(ids: readonly string[]): FlashcardEntry[] {
  return createFlashcardResolver(
    [],
    getAllCourseLessons('vi')
  )(ids).flatMap((card) => {
    const entry = allFlashcards(getAllCourseLessons('vi')).find(({ id }) => id === card.id);

    return entry ? [entry] : [];
  });
}
