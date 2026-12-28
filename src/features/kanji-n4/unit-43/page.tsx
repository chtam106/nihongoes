import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit43Content } from './content.ts';
import { Unit43 } from './index.tsx';

type Unit43PageProps = {
  locale: Locale;
};

/** The page of Unit 43 in one language. */
export function Unit43Page({ locale }: Unit43PageProps) {
  const unit = getKanjiN4SheetUnit('unit-43', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit43 unit={unit} content={getUnit43Content(locale)} />
    </KanjiN4UnitPage>
  );
}
