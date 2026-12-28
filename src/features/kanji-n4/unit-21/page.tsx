import { kanjiN4UnitsIn } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit21Content } from './content.ts';
import { Unit21 } from './index.tsx';

type Unit21PageProps = {
  locale: Locale;
};

/** The page of Unit 21 in one language. */
export function Unit21Page({ locale }: Unit21PageProps) {
  const unit = kanjiN4UnitsIn(locale)[0];

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit21 unit={unit} content={getUnit21Content(locale)} />
    </KanjiN4UnitPage>
  );
}
