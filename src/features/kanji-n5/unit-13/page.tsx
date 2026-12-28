import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit13Content } from './content.ts';
import { Unit13 } from './index.tsx';

type Unit13PageProps = {
  locale: Locale;
};

/** The page of Unit 13 in one language. */
export function Unit13Page({ locale }: Unit13PageProps) {
  const unit = kanjiN5UnitsIn(locale)[12];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit13 unit={unit} content={getUnit13Content(locale)} />
    </KanjiN5UnitPage>
  );
}
