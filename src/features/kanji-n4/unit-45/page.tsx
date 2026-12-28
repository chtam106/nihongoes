import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit45Content } from './content.ts';
import { Unit45 } from './index.tsx';

type Unit45PageProps = {
  locale: Locale;
};

/** The page of Unit 45 in one language. */
export function Unit45Page({ locale }: Unit45PageProps) {
  const unit = getKanjiN4SheetUnit('unit-45', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit45 unit={unit} content={getUnit45Content(locale)} />
    </KanjiN4UnitPage>
  );
}
