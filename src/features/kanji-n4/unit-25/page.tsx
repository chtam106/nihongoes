import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit25Content } from './content.ts';
import { Unit25 } from './index.tsx';

type Unit25PageProps = {
  locale: Locale;
};

/** The page of Unit 25 in one language. */
export function Unit25Page({ locale }: Unit25PageProps) {
  const unit = getKanjiN4SheetUnit('unit-25', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit25 unit={unit} content={getUnit25Content(locale)} />
    </KanjiN4UnitPage>
  );
}
