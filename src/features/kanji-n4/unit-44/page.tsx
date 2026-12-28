import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit44Content } from './content.ts';
import { Unit44 } from './index.tsx';

type Unit44PageProps = {
  locale: Locale;
};

/** The page of Unit 44 in one language. */
export function Unit44Page({ locale }: Unit44PageProps) {
  const unit = getKanjiN4SheetUnit('unit-44', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit44 unit={unit} content={getUnit44Content(locale)} />
    </KanjiN4UnitPage>
  );
}
