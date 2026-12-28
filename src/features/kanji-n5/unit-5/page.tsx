import { kanjiN5UnitsIn } from '@/constants/kanji-n5/index.ts';
import { KanjiN5UnitPage } from '@/features/kanji-n5/unit-page.tsx';
import type { Locale } from '@/i18n/locale.ts';
import { getUnit5Content } from './content.ts';
import { Unit5 } from './index.tsx';

type Unit5PageProps = {
  locale: Locale;
};

/** The page of Unit 5 in one language. */
export function Unit5Page({ locale }: Unit5PageProps) {
  const unit = kanjiN5UnitsIn(locale)[4];

  return (
    <KanjiN5UnitPage locale={locale} unit={unit}>
      <Unit5 unit={unit} content={getUnit5Content(locale)} />
    </KanjiN5UnitPage>
  );
}
