import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit17Content } from './content.ts';
import { Unit17 } from './index.tsx';

type Unit17PageProps = {
  locale: Locale;
};

/** The page of Unit 17 in one language. */
export function Unit17Page({ locale }: Unit17PageProps) {
  const unit = kanjiN5UnitsIn(locale)[16];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit17 unit={unit} content={getUnit17Content(locale)} />
    </KanjiN5UnitPage>
  );
}
