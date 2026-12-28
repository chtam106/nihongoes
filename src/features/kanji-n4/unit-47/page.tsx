import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit47Content } from './content.ts';
import { Unit47 } from './index.tsx';

type Unit47PageProps = {
  locale: Locale;
};

/** The page of Unit 47 in one language. */
export function Unit47Page({ locale }: Unit47PageProps) {
  const unit = getKanjiN4SheetUnit('unit-47', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit47 unit={unit} content={getUnit47Content(locale)} />
    </KanjiN4UnitPage>
  );
}
