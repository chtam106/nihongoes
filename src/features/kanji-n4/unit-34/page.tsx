import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit34Content } from './content.ts';
import { Unit34 } from './index.tsx';

type Unit34PageProps = {
  locale: Locale;
};

/** The page of Unit 34 in one language. */
export function Unit34Page({ locale }: Unit34PageProps) {
  const unit = getKanjiN4SheetUnit('unit-34', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit34 unit={unit} content={getUnit34Content(locale)} />
    </KanjiN4UnitPage>
  );
}
