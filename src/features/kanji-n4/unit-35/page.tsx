import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit35Content } from './content.ts';
import { Unit35 } from './index.tsx';

type Unit35PageProps = {
  locale: Locale;
};

/** The page of Unit 35 in one language. */
export function Unit35Page({ locale }: Unit35PageProps) {
  const unit = getKanjiN4SheetUnit('unit-35', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit35 unit={unit} content={getUnit35Content(locale)} />
    </KanjiN4UnitPage>
  );
}
