import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit40Content } from './content.ts';
import { Unit40 } from './index.tsx';

type Unit40PageProps = {
  locale: Locale;
};

/** The page of Unit 40 in one language. */
export function Unit40Page({ locale }: Unit40PageProps) {
  const unit = getKanjiN4SheetUnit('unit-40', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit40 unit={unit} content={getUnit40Content(locale)} />
    </KanjiN4UnitPage>
  );
}
