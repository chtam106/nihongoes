import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit18Content } from './content.ts';
import { Unit18 } from './index.tsx';

type Unit18PageProps = {
  locale: Locale;
};

/** The page of Unit 18 in one language. */
export function Unit18Page({ locale }: Unit18PageProps) {
  const unit = kanjiN5UnitsIn(locale)[17];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit18 unit={unit} content={getUnit18Content(locale)} />
    </KanjiN5UnitPage>
  );
}
