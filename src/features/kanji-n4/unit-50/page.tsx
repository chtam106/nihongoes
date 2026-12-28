import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit50Content } from './content.ts';
import { Unit50 } from './index.tsx';

type Unit50PageProps = {
  locale: Locale;
};

/** The page of Unit 50 in one language. */
export function Unit50Page({ locale }: Unit50PageProps) {
  const unit = getKanjiN4SheetUnit('unit-50', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit50 unit={unit} content={getUnit50Content(locale)} />
    </KanjiN4UnitPage>
  );
}
