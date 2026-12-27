import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit3Content } from './content.ts';
import { Unit3 } from './index.tsx';

type Unit3PageProps = {
  locale: Locale;
};

/** The page of Unit 3 in one language. */
export function Unit3Page({ locale }: Unit3PageProps) {
  return (
    <KanjiN5UnitPage locale={locale} unit={kanjiN5UnitsIn(locale)[2]}>
      <Unit3 content={getUnit3Content(locale)} />
    </KanjiN5UnitPage>
  );
}
