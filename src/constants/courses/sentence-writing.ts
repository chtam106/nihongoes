import { n4SentenceWriting } from '@/constants/courses/n4/sentence-writing/index.ts';
import { n5SentenceWriting } from '@/constants/courses/n5/sentence-writing/index.ts';
import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { CourseLevel, LessonSentenceWriting, SentenceWritingItem } from '@/types/course.ts';

const byLevel: Record<CourseLevel, Record<string, LessonSentenceWriting<Bilingual>>> = {
  n5: n5SentenceWriting,
  n4: n4SentenceWriting
};

/**
 * The writing prompts of a lesson. An English one keeps its Vietnamese prompt for the grader,
 * which reads from it what the answer may leave out or add: the answer is the same in both.
 */
export function getSentenceWriting(
  level: CourseLevel,
  lessonId: string,
  locale: Locale
): LessonSentenceWriting | undefined {
  const writing = byLevel[level][lessonId];

  if (!writing || locale === 'vi') {
    return writing && inLocale(writing, locale);
  }

  const withGradingPrompt = (item: SentenceWritingItem<Bilingual>): SentenceWritingItem => ({
    ...inLocale(item, locale),
    gradingPrompt: item.prompt.vi
  });

  return {
    grammar: writing.grammar.map((group) => ({
      ...inLocale(group, locale),
      items: group.items.map(withGradingPrompt)
    })),
    phrases: writing.phrases.map(withGradingPrompt)
  };
}
