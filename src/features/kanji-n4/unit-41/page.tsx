import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit41Content } from './content.ts';
import { Unit41 } from './index.tsx';

type Unit41PageProps = {
  locale: Locale;
};

/** The page of Unit 41 in one language. */
export function Unit41Page({ locale }: Unit41PageProps) {
  const unit = getKanjiN4SheetUnit('unit-41', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit41 unit={unit} content={getUnit41Content(locale)} />
    </KanjiN4UnitPage>
  );
}
