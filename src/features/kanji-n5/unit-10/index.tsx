'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit10Content } from './content.ts';
import { Unit10Picture } from './picture.tsx';

type Unit10Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit10Content;
};

/** Unit 10: drinks, photos, movies and languages. */
export function Unit10({ unit, content }: Unit10Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit10Picture picture={content.picture} />}
    />
  );
}
