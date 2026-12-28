import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit48Content } from './content.ts';
import { Unit48 } from './index.tsx';

type Unit48PageProps = {
  locale: Locale;
};

/** The page of Unit 48 in one language. */
export function Unit48Page({ locale }: Unit48PageProps) {
  const unit = getKanjiN4SheetUnit('unit-48', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit48 unit={unit} content={getUnit48Content(locale)} />
    </KanjiN4UnitPage>
  );
}
