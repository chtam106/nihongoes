'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit14Content } from './content.ts';
import { Unit14Picture } from './picture.tsx';

type Unit14Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit14Content;
};

/** Unit 14: work, names and the subway. */
export function Unit14({ unit, content }: Unit14Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit14Picture picture={content.picture} />}
    />
  );
}
