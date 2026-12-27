import { n4SentenceWriting } from '@/constants/courses/n4/sentence-writing/index.ts';
import { n5SentenceWriting } from '@/constants/courses/n5/sentence-writing/index.ts';
import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { CourseLevel, LessonSentenceWriting } from '@/types/course.ts';

const byLevel: Record<CourseLevel, Record<string, LessonSentenceWriting<Bilingual>>> = {
  n5: n5SentenceWriting,
  n4: n4SentenceWriting
};

/** The writing prompts of a lesson, in one language. */
export function getSentenceWriting(
  level: CourseLevel,
  lessonId: string,
  locale: Locale
): LessonSentenceWriting | undefined {
  const writing = byLevel[level][lessonId];

  return writing && inLocale(writing, locale);
}
