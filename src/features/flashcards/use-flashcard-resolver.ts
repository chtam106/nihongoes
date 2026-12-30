import { useMemo } from 'react';
import type { CourseLessonRef } from '@/constants/courses/index.ts';
import { createFlashcardResolver } from '@/constants/flashcards/lesson-cards.ts';
import { useFlashcardDefaults } from '@/features/flashcards/flashcard-defaults.tsx';
import { useCourseCards, type CourseCardNeed } from '@/features/flashcards/use-course-cards.ts';

const NO_LESSONS: CourseLessonRef[] = [];

/**
 * Turns stored card ids into cards in the language of the page. Until `cardsReady` a course card
 * resolves to nothing: never read that as a card the course no longer has.
 */
export function useFlashcardResolver(need: CourseCardNeed) {
  const { extraCards } = useFlashcardDefaults();
  const lessons = useCourseCards(need);
  const resolveCards = useMemo(
    () => createFlashcardResolver(extraCards, lessons ?? NO_LESSONS),
    [extraCards, lessons]
  );

  return {
    resolveCards,
    cardsReady: lessons !== null
  };
}
