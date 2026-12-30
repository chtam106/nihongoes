import { useMemo } from 'react';
import { createFlashcardResolver } from '@/constants/flashcards/catalog.ts';
import { useCourseLessons } from '@/features/course/use-course-lessons.ts';
import { useFlashcardDefaults } from '@/features/flashcards/flashcard-defaults.tsx';

/**
 * Turns stored card ids into cards in the language of the page (see `useCourseLessons`).
 * It carries every lesson, so only the pages that show saved cards use it.
 */
export function useFlashcardResolver() {
  const { extraCards } = useFlashcardDefaults();
  const lessons = useCourseLessons();

  return useMemo(() => createFlashcardResolver(extraCards, lessons), [extraCards, lessons]);
}
