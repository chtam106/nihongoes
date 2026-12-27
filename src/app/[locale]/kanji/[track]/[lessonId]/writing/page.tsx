import { notFound } from 'next/navigation';
import { ClientOnly } from '@/components/client-only';
import KanjiWritingPage from './_components/kanji-writing.tsx';
import { kanjiWritingPath } from '@/constants/kanji/index.ts';
import { getKanjiLesson, getKanjiTrack } from '@/constants/kanji/tracks.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import { kanjiLessonParams, pageParams, type PageProps } from '@/i18n/route-helpers.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return kanjiLessonParams();
}

export const generateMetadata = createMetadata((p) => kanjiWritingPath(p.track, p.lessonId));

export default async function Page({ params }: PageProps<{ track: string; lessonId: string }>) {
  const { track: trackSlug, lessonId, locale } = await pageParams(params);
  const track = getKanjiTrack(trackSlug, locale);
  const lesson = track ? getKanjiLesson(track.slug, lessonId, locale) : undefined;

  if (!track || !lesson) {
    notFound();
  }

  return (
    <ClientOnly>
      <KanjiWritingPage trackSlug={track.slug} trackName={track.name} lesson={lesson} />
    </ClientOnly>
  );
}
