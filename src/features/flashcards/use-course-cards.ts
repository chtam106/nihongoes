'use client';

import { useEffect, useSyncExternalStore } from 'react';
import type { CourseLessonRef } from '@/constants/courses/index.ts';
import {
  courseCardsFile,
  joinCourseCardLessons,
  type CourseCardPart
} from '@/constants/flashcards/course-cards.ts';
import type { Locale } from '@/i18n/locale.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';

/** What a page needs of the course: one part, both, or nothing (kana, kanji and radical cards). */
export type CourseCardNeed = CourseCardPart | 'all' | 'none';

const NO_LESSONS: CourseLessonRef[] = [];
const loading = new Map<string, Promise<CourseLessonRef[]>>();
const loaded = new Map<string, CourseLessonRef[]>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

async function fetchPart(locale: Locale, part: CourseCardPart): Promise<CourseLessonRef[]> {
  try {
    const response = await fetch(`/course-cards/${courseCardsFile(locale, part)}`);

    if (!response.ok) {
      throw new Error(`Course cards: ${response.status}`);
    }

    return (await response.json()) as CourseLessonRef[];
  } catch {
    // The file did not come: the whole course has the same cards.
    const { getAllCourseLessons } = await import('@/constants/courses/index.ts');

    return getAllCourseLessons(locale);
  }
}

/** The lessons with the part asked for. Each file is taken once per visit. */
export function loadCourseCards(
  locale: Locale,
  need: Exclude<CourseCardNeed, 'none'>
): Promise<CourseLessonRef[]> {
  const key = `${locale}-${need}`;
  let request = loading.get(key);

  if (!request) {
    request = (
      need === 'all'
        ? Promise.all([loadCourseCards(locale, 'words'), loadCourseCards(locale, 'grammar')]).then(
            ([words, grammar]) => joinCourseCardLessons(words, grammar)
          )
        : fetchPart(locale, need)
    ).then((lessons) => {
      loaded.set(key, lessons);
      listeners.forEach((listener) => listener());
      return lessons;
    });
    // Offline: the next page that needs them asks again.
    request.catch(() => loading.delete(key));
    loading.set(key, request);
  }

  return request;
}

/** The lessons the cards of a page come from, in its language; `null` until they are here. */
export function useCourseCards(need: CourseCardNeed): CourseLessonRef[] | null {
  const locale = usePageLocale();
  const lessons = useSyncExternalStore(
    subscribe,
    () => loaded.get(`${locale}-${need}`) ?? null,
    () => null
  );

  useEffect(() => {
    if (need === 'none') {
      return;
    }

    const load = () => void loadCourseCards(locale, need).catch(() => {});

    load();
    window.addEventListener('online', load);
    return () => window.removeEventListener('online', load);
  }, [locale, need]);

  return need === 'none' ? NO_LESSONS : lessons;
}
