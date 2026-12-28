'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit20Content } from './content.ts';
import { Unit20Picture } from './picture.tsx';

type Unit20Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit20Content;
};

/** Unit 20: rooms and shops, songs, meanings and the weather. */
export function Unit20({ unit, content }: Unit20Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit20Picture picture={content.picture} />}
    />
  );
}
