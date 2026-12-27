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

  return kana
    ? {
        digits,
        unit: {
          base: unit,
          reading: kana
        }
      }
    : undefined;
}

/** A number read as it is counted: さんぜんごひゃく, but not the いっ of １か月 or the よっ of ４つ. */
const PLAIN_READING =
  /^(?:ゼロ|れい|いち|に|さん|よん|し|ご|ろく|なな|しち|はち|きゅう|く|じゅう|[ひびぴ]ゃく|[せぜ]ん|まん|おく|いっ(?=せん)|ろっ(?=ぴゃく)|はっ(?=ぴゃく|せん))+$/;

/**
 * The furigana a page shows (per the user's choice): none over a plain number (６月), but the whole
 * reading where it cannot be guessed, over a number and unit the data keeps as one (２日 ふつか,
 * ４時 よじ, １０分 じゅっぷん) or over a number that changes its sound (いっ in １か月). Display only:
 * the data keeps every reading for the voice.
 */
export function shownRuby(ruby: readonly RubySegment[]): RubySegment[] {
  return ruby.filter(
    ({ base, reading }) => !/^[\d０-９,]+$/.test(base) || !PLAIN_READING.test(reading)
  );
}
