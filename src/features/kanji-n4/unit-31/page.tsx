import { getKanjiN4SheetUnit } from '@/constants/kanji-n4/index.ts';
import { KanjiN4UnitPage } from '@/features/kanji-n4/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit31Content } from './content.ts';
import { Unit31 } from './index.tsx';

type Unit31PageProps = {
  locale: Locale;
};

/** The page of Unit 31 in one language. */
export function Unit31Page({ locale }: Unit31PageProps) {
  const unit = getKanjiN4SheetUnit('unit-31', locale);

  return (
    <KanjiN4UnitPage locale={locale} unit={unit}>
      <Unit31 unit={unit} content={getUnit31Content(locale)} />
    </KanjiN4UnitPage>
  );
}
