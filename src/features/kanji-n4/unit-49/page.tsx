import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit49Content } from './content.ts';
import { Unit49 } from './index.tsx';

type Unit49PageProps = {
  locale: Locale;
};

/** The page of Unit 49 in one language. */
export function Unit49Page({ locale }: Unit49PageProps) {
  const unit = getKanjiN4SheetUnit('unit-49', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit49 unit={unit} content={getUnit49Content(locale)} />
    </KanjiN4UnitPage>
  );
}
