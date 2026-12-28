import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit16Content } from './content.ts';
import { Unit16 } from './index.tsx';

type Unit16PageProps = {
  locale: Locale;
};

/** The page of Unit 16 in one language. */
export function Unit16Page({ locale }: Unit16PageProps) {
  const unit = kanjiN5UnitsIn(locale)[15];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit16 unit={unit} content={getUnit16Content(locale)} />
    </KanjiN5UnitPage>
  );
}
