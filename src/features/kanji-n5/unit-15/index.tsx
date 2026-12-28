'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit15Content } from './content.ts';
import { StationMap, Unit15Picture } from './picture.tsx';

type Unit15Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit15Content;
};

/** Unit 15: the four directions, food and parts of the body. Its only figure is the map of a task. */
export function Unit15({ unit, content }: Unit15Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit15Picture picture={content.picture} />}
      renderFigure={() => <StationMap label={content.picture.mapLabel} />}
    />
  );
}
