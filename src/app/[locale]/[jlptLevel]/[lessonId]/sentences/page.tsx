import { notFound } from 'next/navigation';
import SentenceWritingPage from './_components/sentence-writing-page.tsx';
import { getSentenceWriting } from '@/constants/courses/sentence-writing.ts';
import { isCourseLevel, lessonSentencesPath } from '@/constants/courses/levels.ts';
import { getLesson } from '@/constants/courses/index.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { courseLessonParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return courseLessonParams();
}

export const generateMetadata = createMetadata((p) =>
  lessonSentencesPath(p.jlptLevel as CourseLevel, p.lessonId)
);

export default async function Page({ params }: PageProps<{ jlptLevel: string; lessonId: string }>) {
  const { jlptLevel, lessonId, locale } = await pageParams(params);
  const level = jlptLevel as CourseLevel;
  const writing = isCourseLevel(jlptLevel)
    ? getSentenceWriting(level, lessonId, locale)
    : undefined;

  const lesson = getLesson(level, lessonId, locale);

  if (!lesson) {
    notFound();
  }

  // Nothing here is random or read from the browser, so the whole list is in the server HTML.
  return <SentenceWritingPage level={level} lesson={lesson} writing={writing} />;
}
