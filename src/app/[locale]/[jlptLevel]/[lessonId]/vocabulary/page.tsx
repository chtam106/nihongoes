import { notFound } from 'next/navigation';
import { ClientOnly } from '@/components/client-only';
import ExercisePage from './_components/exercise-page.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { lessonVocabularyPath } from '@/constants/courses/levels.ts';
import { getLesson } from '@/constants/courses/index.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { courseLessonParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return courseLessonParams();
}

export const generateMetadata = createMetadata((p) =>
  lessonVocabularyPath(p.jlptLevel as CourseLevel, p.lessonId)
);

export default async function Page({ params }: PageProps<{ jlptLevel: string; lessonId: string }>) {
  const { jlptLevel, lessonId, locale } = await pageParams(params);

  const lesson = getLesson(jlptLevel as CourseLevel, lessonId, locale);

  if (!lesson) {
    notFound();
  }

  return (
    <ClientOnly>
      <ExercisePage
        level={jlptLevel as CourseLevel}
        lesson={lesson}
        defaults={getLightFlashcardDefaults(locale).collections}
      />
    </ClientOnly>
  );
}
