'use client';

import { getAllCourseLessons, type CourseLessonRef } from '@/constants/courses/index.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';

/** Every course lesson in the language of the page. */
export function useCourseLessons(): CourseLessonRef[] {
  return getAllCourseLessons(usePageLocale());
}
