import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit33Content } from './content.ts';
import { Unit33 } from './index.tsx';

type Unit33PageProps = {
  locale: Locale;
};

/** The page of Unit 33 in one language. */
export function Unit33Page({ locale }: Unit33PageProps) {
  const unit = getKanjiN4SheetUnit('unit-33', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit33 unit={unit} content={getUnit33Content(locale)} />
    </KanjiN4UnitPage>
  );
}
