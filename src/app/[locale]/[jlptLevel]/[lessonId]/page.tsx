import { notFound } from 'next/navigation';
import LessonPage from './_components/lesson-page.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { getCourse, lessonGlossWords } from '@/constants/courses/index.ts';
import { lessonPath } from '@/constants/courses/levels.ts';
import { kanjiGlossesFor } from '@/constants/kanji/tracks.ts';
import type { CourseLevel, Lesson } from '@/constants/courses/types.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { courseLessonParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';

/** Only what a link needs: the page's data goes to the browser. */
const lessonLink = (item: Lesson | undefined) =>
  item && {
    id: item.id,
    number: item.number
  };

export const dynamicParams = false;

export function generateStaticParams() {
  return courseLessonParams();
}

export const generateMetadata = createMetadata((p) =>
  lessonPath(p.jlptLevel as CourseLevel, p.lessonId)
);

export default async function Page({ params }: PageProps<{ jlptLevel: string; lessonId: string }>) {
  const { jlptLevel, lessonId, locale } = await pageParams(params);
  const level = jlptLevel as CourseLevel;
  const { lessons } = getCourse(level, locale);
  const index = lessons.findIndex((item) => item.id === lessonId);
  const lesson = lessons[index];

  if (!lesson) {
    notFound();
  }

  return (
    <LessonPage
      level={level}
      lesson={lesson}
      previousLesson={lessonLink(lessons[index - 1])}
      nextLesson={lessonLink(lessons[index + 1])}
      defaults={getLightFlashcardDefaults(locale).collections}
      kanjiGlosses={kanjiGlossesFor(lessonGlossWords(lesson), locale)}
    />
  );
}
