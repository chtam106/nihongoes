'use client';

import type { KanjiN4Unit } from '@/constants/kanji-n4/index.ts';
import { ReviewSheets } from '@/features/kanji-n4/review-sheets.tsx';
import type { Unit22Content } from './content.ts';
import { Unit22Picture } from './picture.tsx';

type Unit22Props = {
  unit: KanjiN4Unit;
  /** The page in one language, picked by the server page. */
  content: Unit22Content;
};

/** Unit 22: the kanji of Kanji N5 by their top, bottom or frame. */
export function Unit22({ unit, content }: Unit22Props) {
  return (
    <ReviewSheets
      unit={unit}
      content={content}
      picture={<Unit22Picture picture={content.picture} />}
    />
  );
}
