import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit1Content } from './content.ts';
import { Unit1 } from './index.tsx';

type Unit1PageProps = {
  locale: Locale;
};

/** The page of Unit 1 in one language. */
export function Unit1Page({ locale }: Unit1PageProps) {
  return (
    <KanjiN5UnitPage locale={locale} unit={kanjiN5UnitsIn(locale)[0]}>
      <Unit1 content={getUnit1Content(locale)} />
    </KanjiN5UnitPage>
  );
}
