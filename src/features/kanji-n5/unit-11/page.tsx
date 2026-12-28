import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit11Content } from './content.ts';
import { Unit11 } from './index.tsx';

type Unit11PageProps = {
  locale: Locale;
};

/** The page of Unit 11 in one language. */
export function Unit11Page({ locale }: Unit11PageProps) {
  const unit = kanjiN5UnitsIn(locale)[10];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit11 unit={unit} content={getUnit11Content(locale)} />
    </KanjiN5UnitPage>
  );
}
