import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit37Content } from './content.ts';
import { Unit37 } from './index.tsx';

type Unit37PageProps = {
  locale: Locale;
};

/** The page of Unit 37 in one language. */
export function Unit37Page({ locale }: Unit37PageProps) {
  const unit = getKanjiN4SheetUnit('unit-37', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit37 unit={unit} content={getUnit37Content(locale)} />
    </KanjiN4UnitPage>
  );
}
