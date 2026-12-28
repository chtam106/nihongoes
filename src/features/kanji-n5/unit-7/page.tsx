import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit7Content } from './content.ts';
import { Unit7 } from './index.tsx';

type Unit7PageProps = {
  locale: Locale;
};

/** The page of Unit 7 in one language. */
export function Unit7Page({ locale }: Unit7PageProps) {
  const unit = kanjiN5UnitsIn(locale)[6];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit7 unit={unit} content={getUnit7Content(locale)} />
    </KanjiN5UnitPage>
  );
}
