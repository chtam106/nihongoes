import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit10Content } from './content.ts';
import { Unit10 } from './index.tsx';

type Unit10PageProps = {
  locale: Locale;
};

/** The page of Unit 10 in one language. */
export function Unit10Page({ locale }: Unit10PageProps) {
  const unit = kanjiN5UnitsIn(locale)[9];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit10 unit={unit} content={getUnit10Content(locale)} />
    </KanjiN5UnitPage>
  );
}
