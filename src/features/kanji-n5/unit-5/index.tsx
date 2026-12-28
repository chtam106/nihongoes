'use client';

import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import { UnitSheets } from '@/features/kanji-n5/unit-sheets.tsx';
import type { Unit5Content } from './content.ts';
import { MayCalendar, Unit5Picture } from './picture.tsx';

type Unit5Props = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: Unit5Content;
};

/** Unit 5: getting around. The one figure is the calendar of the first task. */
export function Unit5({ unit, content }: Unit5Props) {
  return (
    <UnitSheets
      unit={unit}
      content={content}
      picture={<Unit5Picture picture={content.picture} />}
      renderFigure={() => <MayCalendar label={content.picture.calendarLabel} />}
    />
  );
}
