import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit23Content } from './content.ts';
import { Unit23 } from './index.tsx';

type Unit23PageProps = {
  locale: Locale;
};

/** The page of Unit 23 in one language. */
export function Unit23Page({ locale }: Unit23PageProps) {
  const unit = getKanjiN4SheetUnit('unit-23', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit23 unit={unit} content={getUnit23Content(locale)} />
    </KanjiN4UnitPage>
  );
}
