import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit14Content } from './content.ts';
import { Unit14 } from './index.tsx';

type Unit14PageProps = {
  locale: Locale;
};

/** The page of Unit 14 in one language. */
export function Unit14Page({ locale }: Unit14PageProps) {
  const unit = kanjiN5UnitsIn(locale)[13];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit14 unit={unit} content={getUnit14Content(locale)} />
    </KanjiN5UnitPage>
  );
}
