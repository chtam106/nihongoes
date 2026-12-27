import LessonPage from './_components/lesson-page.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { getLesson, lessonGlossWords } from '@/constants/courses/index.ts';
import { lessonPath } from '@/constants/courses/levels.ts';
import { kanjiGlossesFor } from '@/constants/kanji/tracks.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { courseLessonParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return courseLessonParams();
}

export const generateMetadata = createMetadata((p) =>
  lessonPath(p.jlptLevel as CourseLevel, p.lessonId)
);

export default async function Page({ params }: PageProps<{ jlptLevel: string; lessonId: string }>) {
  const { jlptLevel, lessonId, locale } = await pageParams(params);
  const lesson = getLesson(jlptLevel as CourseLevel, lessonId, locale);

  return (
    <LessonPage
      level={jlptLevel as CourseLevel}
      defaults={getLightFlashcardDefaults(locale).collections}
      kanjiGlosses={kanjiGlossesFor(lesson ? lessonGlossWords(lesson) : [], locale)}
    />
  );
}
