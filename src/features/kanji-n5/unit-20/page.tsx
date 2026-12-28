import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit20Content } from './content.ts';
import { Unit20 } from './index.tsx';

type Unit20PageProps = {
  locale: Locale;
};

/** The page of Unit 20 in one language. */
export function Unit20Page({ locale }: Unit20PageProps) {
  const unit = kanjiN5UnitsIn(locale)[19];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit20 unit={unit} content={getUnit20Content(locale)} />
    </KanjiN5UnitPage>
  );
}
