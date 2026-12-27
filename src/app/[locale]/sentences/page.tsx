import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { lessonSentencesPath } from '@/constants/courses/levels.ts';
import { pathInLocale } from '@/i18n/locale.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { redirect } from 'next/navigation';

type SentencesRedirectProps = PageProps & {
  searchParams: Promise<{ lesson?: string | string[] }>;
};

/** Old shared URL. The exercise now lives on each lesson. */
export default async function Page({ params, searchParams }: SentencesRedirectProps) {
  const { locale } = await pageParams(params);
  const query = await searchParams;
  const raw = Array.isArray(query.lesson) ? query.lesson[0] : query.lesson;
  const number = Number(raw);
  const entries = getAllCourseLessons(locale);
  const match = entries.find((entry) => entry.lesson.number === number) ?? entries[0];

  redirect(pathInLocale(lessonSentencesPath(match.level, match.lesson.id), locale));
}
