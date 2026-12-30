import { notFound } from 'next/navigation';
import { ClientOnly } from '@/components/client-only';
import GrammarPage from './_components/grammar-page.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { lessonGrammarPath } from '@/constants/courses/levels.ts';
import { getLesson } from '@/constants/courses/index.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { courseGrammarParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return courseGrammarParams();
}

export const generateMetadata = createMetadata((p) =>
  lessonGrammarPath(p.jlptLevel as CourseLevel, p.lessonId)
);

export default async function Page({ params }: PageProps<{ jlptLevel: string; lessonId: string }>) {
  const { jlptLevel, lessonId, locale } = await pageParams(params);

  const lesson = getLesson(jlptLevel as CourseLevel, lessonId, locale);

  if (!lesson) {
    notFound();
  }

  return (
    <ClientOnly>
      <GrammarPage
        level={jlptLevel as CourseLevel}
        lesson={lesson}
        defaults={getLightFlashcardDefaults(locale).collections}
      />
    </ClientOnly>
  );
}
