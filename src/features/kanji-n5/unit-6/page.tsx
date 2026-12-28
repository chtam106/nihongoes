import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit6Content } from './content.ts';
import { Unit6 } from './index.tsx';

type Unit6PageProps = {
  locale: Locale;
};

/** The page of Unit 6 in one language. */
export function Unit6Page({ locale }: Unit6PageProps) {
  const unit = kanjiN5UnitsIn(locale)[5];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit6 unit={unit} content={getUnit6Content(locale)} />
    </KanjiN5UnitPage>
  );
}
