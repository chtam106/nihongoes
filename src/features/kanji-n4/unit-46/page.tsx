import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit46Content } from './content.ts';
import { Unit46 } from './index.tsx';

type Unit46PageProps = {
  locale: Locale;
};

/** The page of Unit 46 in one language. */
export function Unit46Page({ locale }: Unit46PageProps) {
  const unit = getKanjiN4SheetUnit('unit-46', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit46 unit={unit} content={getUnit46Content(locale)} />
    </KanjiN4UnitPage>
  );
}
