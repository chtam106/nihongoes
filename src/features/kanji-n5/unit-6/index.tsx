'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit6Content } from './content.ts';
import { TaskFigure, Unit6Picture } from './picture.tsx';

type Unit6Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit6Content;
};

/** Unit 6: describing things. The figures of the first task are shirts and boxes. */
export function Unit6({ unit, content }: Unit6Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit6Picture picture={content.picture} />}
      renderFigure={(name) => <TaskFigure name={name} />}
    />
  );
}
