'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit11Content } from './content.ts';
import { Unit11Picture } from './picture.tsx';

type Unit11Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit11Content;
};

/** Unit 11: studying, lending and travel. */
export function Unit11({ unit, content }: Unit11Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit11Picture picture={content.picture} />}
    />
  );
}
