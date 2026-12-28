import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit9Content } from './content.ts';
import { Unit9 } from './index.tsx';

type Unit9PageProps = {
  locale: Locale;
};

/** The page of Unit 9 in one language. */
export function Unit9Page({ locale }: Unit9PageProps) {
  const unit = kanjiN5UnitsIn(locale)[8];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit9 unit={unit} content={getUnit9Content(locale)} />
    </KanjiN5UnitPage>
  );
}
