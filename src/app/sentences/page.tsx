import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { lessonSentencesPath } from '@/constants/courses/levels.ts';
import { redirect } from 'next/navigation';

type SentencesRedirectProps = {
  searchParams: Promise<{ lesson?: string | string[] }>;
};

/** Old shared URL. The exercise now lives on each lesson. */
export default async function Page({ searchParams }: SentencesRedirectProps) {
  const query = await searchParams;
  const raw = Array.isArray(query.lesson) ? query.lesson[0] : query.lesson;
  const number = Number(raw);
  const entries = getAllCourseLessons();
  const match = entries.find((entry) => entry.lesson.number === number) ?? entries[0];

  redirect(lessonSentencesPath(match.level, match.lesson.id));
}
