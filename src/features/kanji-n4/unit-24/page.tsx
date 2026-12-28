import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit24Content } from './content.ts';
import { Unit24 } from './index.tsx';

type Unit24PageProps = {
  locale: Locale;
};

/** The page of Unit 24 in one language. */
export function Unit24Page({ locale }: Unit24PageProps) {
  const unit = getKanjiN4SheetUnit('unit-24', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit24 unit={unit} content={getUnit24Content(locale)} />
    </KanjiN4UnitPage>
  );
}
