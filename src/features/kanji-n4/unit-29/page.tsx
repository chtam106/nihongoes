import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit29Content } from './content.ts';
import { Unit29 } from './index.tsx';

type Unit29PageProps = {
  locale: Locale;
};

/** The page of Unit 29 in one language. */
export function Unit29Page({ locale }: Unit29PageProps) {
  const unit = getKanjiN4SheetUnit('unit-29', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit29 unit={unit} content={getUnit29Content(locale)} />
    </KanjiN4UnitPage>
  );
}
