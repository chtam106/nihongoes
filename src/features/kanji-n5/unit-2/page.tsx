import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit2Content } from './content.ts';
import { Unit2 } from './index.tsx';

type Unit2PageProps = {
  locale: Locale;
};

/** The page of Unit 2 in one language. */
export function Unit2Page({ locale }: Unit2PageProps) {
  return (
    <KanjiN5UnitPage locale={locale} unit={kanjiN5UnitsIn(locale)[1]}>
      <Unit2 content={getUnit2Content(locale)} />
    </KanjiN5UnitPage>
  );
}
