import { notFound } from 'next/navigation';
import { COURSE_LEVELS, isCourseLevel, vocabularyPath } from '@/constants/courses/levels.ts';
import { getCourse, lessonGlossWords } from '@/constants/courses/index.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import { getKanjiGradeFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import { kanjiGlossesFor } from '@/constants/kanji/tracks.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import VocabIndexPage from './_components/vocab-index-page.tsx';

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSE_LEVELS.map((level) => ({ level }));
}

export const generateMetadata = createMetadata((p) => vocabularyPath(p.level as CourseLevel));

/** The words and set phrases of one course: one page a level, so no page is too heavy to crawl. */
export default async function Page({ params }: PageProps<{ level: string }>) {
  const { level, locale } = await pageParams(params);

  if (!isCourseLevel(level)) {
    notFound();
  }

  const defaults = [
    ...getLightFlashcardDefaults(locale).collections,
    ...getKanjiGradeFlashcards(locale).collections
  ];

  const kanjiGlosses = kanjiGlossesFor(
    getCourse(level, locale).lessons.flatMap((lesson) => lessonGlossWords(lesson)),
    locale
  );

  return <VocabIndexPage level={level} defaults={defaults} kanjiGlosses={kanjiGlosses} />;
}
