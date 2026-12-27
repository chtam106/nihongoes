import { VOCABULARY_PATH } from '@/constants/courses/levels.ts';
import { getAllCourseLessons, lessonGlossWords } from '@/constants/courses/index.ts';
import { getKanjiGradeFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import { kanjiGlossesFor } from '@/constants/kanji/tracks.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';
import VocabIndexPage from './_components/vocab-index-page.tsx';

export const generateMetadata = createMetadata(VOCABULARY_PATH);

export default async function Page({ params }: PageProps) {
  const { locale } = await pageParams(params);
  const defaults = [
    ...getLightFlashcardDefaults(locale).collections,
    ...getKanjiGradeFlashcards(locale).collections
  ];

  const kanjiGlosses = kanjiGlossesFor(
    getAllCourseLessons(locale).flatMap(({ lesson }) => lessonGlossWords(lesson)),
    locale
  );

  return <VocabIndexPage defaults={defaults} kanjiGlosses={kanjiGlosses} />;
}
