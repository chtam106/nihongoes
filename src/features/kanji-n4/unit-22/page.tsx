import { kanjiN4UnitsIn } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit22Content } from './content.ts';
import { Unit22 } from './index.tsx';

type Unit22PageProps = {
  locale: Locale;
};

/** The page of Unit 22 in one language. */
export function Unit22Page({ locale }: Unit22PageProps) {
  const unit = kanjiN4UnitsIn(locale)[1];

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit22 unit={unit} content={getUnit22Content(locale)} />
    </KanjiN4UnitPage>
  );
}
