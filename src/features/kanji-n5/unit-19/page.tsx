import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit19Content } from './content.ts';
import { Unit19 } from './index.tsx';

type Unit19PageProps = {
  locale: Locale;
};

/** The page of Unit 19 in one language. */
export function Unit19Page({ locale }: Unit19PageProps) {
  const unit = kanjiN5UnitsIn(locale)[18];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit19 unit={unit} content={getUnit19Content(locale)} />
    </KanjiN5UnitPage>
  );
}
