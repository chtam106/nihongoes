import type { RubySegment } from '@/types/course.ts';

/** How a unit may sound after a number, for a segment that holds both (`{9時|くじ}`). */
const UNIT_READINGS: Readonly<Record<string, readonly string[]>> = {
  歳: ['さい'],
  時: ['じ'],
  分: ['ふん', 'ぷん'],
  日: ['か', 'にち'],
  月: ['がつ'],
  年: ['ねん'],
  人: ['り', 'にん'],
  回: ['かい'],
  週: ['しゅう'],
  階: ['かい', 'がい']
};

type NumberWithUnit = { digits: string; unit: RubySegment };

/** `{3階|さんがい}` as 3 and `{階|がい}`; undefined when the reading has no unit of its own (ついたち). */
export function splitNumberUnit({ base, reading }: RubySegment): NumberWithUnit | undefined {
  const [, digits, unit] = /^([\d０-９,]+)(\D)$/.exec(base) ?? [];

  if (!digits || !unit) {
    return undefined;
  }

  const kana = UNIT_READINGS[unit]?.find((ending) => reading.endsWith(ending));

  return kana ? { digits, unit: { base: unit, reading: kana } } : undefined;
}

/**
 * The furigana a page shows: none over a number (per the user's choice), whose unit keeps its own
 * (3階 shows がい over 階). Display only: the data keeps every reading for the voice.
 */
export function shownRuby(ruby: readonly RubySegment[]): RubySegment[] {
  return ruby.flatMap((segment) =>
    /^[\d０-９,]+$/.test(segment.base) ? [] : [splitNumberUnit(segment)?.unit ?? segment]
  );
}
