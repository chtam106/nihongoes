import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit28Content } from './content.ts';
import { Unit28 } from './index.tsx';

type Unit28PageProps = {
  locale: Locale;
};

/** The page of Unit 28 in one language. */
export function Unit28Page({ locale }: Unit28PageProps) {
  const unit = getKanjiN4SheetUnit('unit-28', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit28 unit={unit} content={getUnit28Content(locale)} />
    </KanjiN4UnitPage>
  );
}
