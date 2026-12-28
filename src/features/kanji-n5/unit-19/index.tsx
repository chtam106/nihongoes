'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit19Content } from './content.ts';
import { Unit19Picture } from './picture.tsx';

type Unit19Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit19Content;
};

/** Unit 19: the family, the sea, a watch. */
export function Unit19({ unit, content }: Unit19Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit19Picture picture={content.picture} />}
    />
  );
}
