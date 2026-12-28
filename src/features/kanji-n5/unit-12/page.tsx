import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit12Content } from './content.ts';
import { Unit12 } from './index.tsx';

type Unit12PageProps = {
  locale: Locale;
};

/** The page of Unit 12 in one language. */
export function Unit12Page({ locale }: Unit12PageProps) {
  const unit = kanjiN5UnitsIn(locale)[11];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit12 unit={unit} content={getUnit12Content(locale)} />
    </KanjiN5UnitPage>
  );
}
