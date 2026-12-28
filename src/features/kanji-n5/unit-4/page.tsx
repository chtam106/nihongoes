import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit4Content } from './content.ts';
import { Unit4 } from './index.tsx';

type Unit4PageProps = {
  locale: Locale;
};

/** The page of Unit 4 in one language. */
export function Unit4Page({ locale }: Unit4PageProps) {
  const unit = kanjiN5UnitsIn(locale)[3];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit4 unit={unit} content={getUnit4Content(locale)} />
    </KanjiN5UnitPage>
  );
}
