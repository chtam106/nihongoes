import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit8Content } from './content.ts';
import { Unit8 } from './index.tsx';

type Unit8PageProps = {
  locale: Locale;
};

/** The page of Unit 8 in one language. */
export function Unit8Page({ locale }: Unit8PageProps) {
  const unit = kanjiN5UnitsIn(locale)[7];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit8 unit={unit} content={getUnit8Content(locale)} />
    </KanjiN5UnitPage>
  );
}
