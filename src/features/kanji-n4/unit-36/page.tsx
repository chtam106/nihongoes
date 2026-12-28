import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit36Content } from './content.ts';
import { Unit36 } from './index.tsx';

type Unit36PageProps = {
  locale: Locale;
};

/** The page of Unit 36 in one language. */
export function Unit36Page({ locale }: Unit36PageProps) {
  const unit = getKanjiN4SheetUnit('unit-36', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit36 unit={unit} content={getUnit36Content(locale)} />
    </KanjiN4UnitPage>
  );
}
