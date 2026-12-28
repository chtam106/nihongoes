import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit27Content } from './content.ts';
import { Unit27 } from './index.tsx';

type Unit27PageProps = {
  locale: Locale;
};

/** The page of Unit 27 in one language. */
export function Unit27Page({ locale }: Unit27PageProps) {
  const unit = getKanjiN4SheetUnit('unit-27', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit27 unit={unit} content={getUnit27Content(locale)} />
    </KanjiN4UnitPage>
  );
}
