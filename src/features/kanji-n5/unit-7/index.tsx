'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit7Content } from './content.ts';
import { Unit7Picture } from './picture.tsx';

type Unit7Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit7Content;
};

/** Unit 7: on and under, parents, food and drink. */
export function Unit7({ unit, content }: Unit7Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit7Picture picture={content.picture} />}
    />
  );
}
