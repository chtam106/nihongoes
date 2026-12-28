import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit15Content } from './content.ts';
import { Unit15 } from './index.tsx';

type Unit15PageProps = {
  locale: Locale;
};

/** The page of Unit 15 in one language. */
export function Unit15Page({ locale }: Unit15PageProps) {
  const unit = kanjiN5UnitsIn(locale)[14];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit15 unit={unit} content={getUnit15Content(locale)} />
    </KanjiN5UnitPage>
  );
}
