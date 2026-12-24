import type { RubySegment } from '@/types/course.ts';

/** Punctuation and spaces do not decide whether a written sentence is right. */
const IGNORED = /[\s。、，．,.!?！？「」『』（）()〜~・…ー-]/g;

/** Katakana to hiragana, so either script counts for a kana word. */
function toHiragana(text: string) {
  return text.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

/** Width-folded, script-folded, punctuation-free form used on both sides. */
export function normalizeSentence(text: string) {
  return toHiragana(text.normalize('NFKC')).replace(IGNORED, '');
}

/** How a unit may sound after a number, for a segment that holds both (`{9時|くじ}`). */
const UNIT_READINGS: Readonly<Record<string, readonly string[]>> = {
  歳: ['さい'],
  時: ['じ'],
  分: ['ふん', 'ぷん'],
  日: ['か', 'にち'],
  人: ['り', 'にん']
};

/** 9じ for `{9時|くじ}`: the digits kept, the unit in kana. */
function digitsWithKanaUnit({ base, reading }: RubySegment): string[] {
  const [, digits, unit] = /^([\d,]+)(\D)$/.exec(base) ?? [];

  return (UNIT_READINGS[unit ?? ''] ?? [])
    .filter((kana) => reading.endsWith(kana))
    .map((kana) => `${digits}${kana}`);
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * A pattern for the answer where every rubied kanji may also be written in
 * its kana reading, so 私は学生です, わたしはがくせいです and 私はがくせいです
 * all match. A number written with its unit in kana (9じ) matches too.
 */
function answerPattern(jp: string, ruby: RubySegment[] = []) {
  const parts: string[] = [];
  let rest = jp;

  for (const segment of ruby) {
    const at = rest.indexOf(segment.base);

    if (at < 0) {
      continue;
    }

    parts.push(escapeRegExp(normalizeSentence(rest.slice(0, at))));
    const spellings = [segment.base, segment.reading, ...digitsWithKanaUnit(segment)].map((text) =>
      escapeRegExp(normalizeSentence(text))
    );
    parts.push(`(?:${spellings.join('|')})`);
    rest = rest.slice(at + segment.base.length);
  }

  parts.push(escapeRegExp(normalizeSentence(rest)));

  return new RegExp(`^${parts.join('')}$`);
}

/** True when the learner's sentence matches the answer, in kanji, kana or a mix. */
export function isSentenceCorrect(input: string, jp: string, ruby?: RubySegment[]) {
  const written = normalizeSentence(input);

  return written.length > 0 && answerPattern(jp, ruby).test(written);
}
