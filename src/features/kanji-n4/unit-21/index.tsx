'use client';

import type { KanjiN4Unit } from '@/constants/kanji-n4/index.ts';
import { ReviewSheets } from '@/features/kanji-n4/review-sheets.tsx';
import type { Unit21Content } from './content.ts';
import { Unit21Picture } from './picture.tsx';

type Unit21Props = {
  unit: KanjiN4Unit;
  /** The page in one language, picked by the server page. */
  content: Unit21Content;
};

/** Unit 21: the kanji of Kanji N5 by the part on their left or right. */
export function Unit21({ unit, content }: Unit21Props) {
  return (
    <ReviewSheets
      unit={unit}
      content={content}
      picture={<Unit21Picture picture={content.picture} />}
    />
  );
}
