import { notFound } from 'next/navigation';
import { N5IntroPage } from '@/features/course/intro';
import { getN5Intro } from '@/constants/courses/n5/intro.ts';
import { courseIntroPath, isCourseLevel } from '@/constants/courses/levels.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { courseIntroParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return courseIntroParams();
}

export const generateMetadata = createMetadata((p) => courseIntroPath(p.jlptLevel as CourseLevel));

export default async function Page({ params }: PageProps<{ jlptLevel: string }>) {
  const { jlptLevel, locale } = await pageParams(params);

  if (!isCourseLevel(jlptLevel) || jlptLevel !== 'n5') {
    notFound();
  }

  return <N5IntroPage content={getN5Intro(locale)} />;
}
