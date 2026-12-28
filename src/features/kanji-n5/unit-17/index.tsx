'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit17Content } from './content.ts';
import { Unit17Picture } from './picture.tsx';

type Unit17Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit17Content;
};

/** Unit 17: places in a town, clothes and music. */
export function Unit17({ unit, content }: Unit17Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit17Picture picture={content.picture} />}
    />
  );
}
