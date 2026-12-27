'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { createFlashcardResolver } from '@/constants/flashcards/catalog.ts';
import type { ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
import type { DefaultCollection } from '@/constants/flashcards/collections.ts';
import { useCourseLessons } from '@/features/course/use-course-lessons.ts';

type FlashcardDefaultsValue = {
  defaults: readonly DefaultCollection[];
  extraCards: readonly ResolvableFlashcard[];
};

const FlashcardDefaultsContext = createContext<FlashcardDefaultsValue | null>(null);

const NO_CARDS: ResolvableFlashcard[] = [];

type FlashcardDefaultsProviderProps = {
  defaults: readonly DefaultCollection[];
  extraCards?: readonly ResolvableFlashcard[];
  children: ReactNode;
};

export function FlashcardDefaultsProvider({
  defaults,
  extraCards = NO_CARDS,
  children
}: FlashcardDefaultsProviderProps) {
  const value = useMemo(
    () => ({
      defaults,
      extraCards
    }),
    [defaults, extraCards]
  );

  return (
    <FlashcardDefaultsContext.Provider value={value}>{children}</FlashcardDefaultsContext.Provider>
  );
}

export function useFlashcardDefaults() {
  const value = useContext(FlashcardDefaultsContext);

  if (!value) {
    throw new Error('useFlashcardDefaults must be used within FlashcardDefaultsProvider');
  }

  return value;
}

/** Turns stored card ids into cards in the language of the page (see `useCourseLessons`). */
export function useFlashcardResolver() {
  const { extraCards } = useFlashcardDefaults();
  const lessons = useCourseLessons();

  return useMemo(() => createFlashcardResolver(extraCards, lessons), [extraCards, lessons]);
}
