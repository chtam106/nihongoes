import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit38Content } from './content.ts';
import { Unit38 } from './index.tsx';

type Unit38PageProps = {
  locale: Locale;
};

/** The page of Unit 38 in one language. */
export function Unit38Page({ locale }: Unit38PageProps) {
  const unit = getKanjiN4SheetUnit('unit-38', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit38 unit={unit} content={getUnit38Content(locale)} />
    </KanjiN4UnitPage>
  );
}
