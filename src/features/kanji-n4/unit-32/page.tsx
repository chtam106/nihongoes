import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit32Content } from './content.ts';
import { Unit32 } from './index.tsx';

type Unit32PageProps = {
  locale: Locale;
};

/** The page of Unit 32 in one language. */
export function Unit32Page({ locale }: Unit32PageProps) {
  const unit = getKanjiN4SheetUnit('unit-32', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit32 unit={unit} content={getUnit32Content(locale)} />
    </KanjiN4UnitPage>
  );
}
