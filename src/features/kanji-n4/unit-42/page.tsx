import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit42Content } from './content.ts';
import { Unit42 } from './index.tsx';

type Unit42PageProps = {
  locale: Locale;
};

/** The page of Unit 42 in one language. */
export function Unit42Page({ locale }: Unit42PageProps) {
  const unit = getKanjiN4SheetUnit('unit-42', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit42 unit={unit} content={getUnit42Content(locale)} />
    </KanjiN4UnitPage>
  );
}
