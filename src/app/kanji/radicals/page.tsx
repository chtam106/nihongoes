import KanjiRadicalsPage from './_components/kanji-radicals.tsx';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';
import { KANJI_RADICALS_PATH } from '@/constants/kanji/index.ts';
import { computeRadicalUsage } from '@/constants/kanji/tracks.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata(KANJI_RADICALS_PATH);

export default async function Page() {
  const usage = computeRadicalUsage();

  return <KanjiRadicalsPage usage={usage} defaults={getLightFlashcardDefaults().collections} />;
}
