import type { RubySegment } from '@/types/course.ts';
import { splitNumberUnit } from '@/utils/number-ruby.ts';

/** Punctuation and spaces do not decide whether a written sentence is right. */
const IGNORED = /[\s。、，．,.!?！？「」『』（）()〜~・…ー-]/g;

/** Katakana to hiragana, so either script counts for a kana word; the small ヶ of 1ヶ月 is か. */
function toHiragana(text: string) {
  return text
    .replace(/[ヵヶ]/g, 'か')
    .replace(/[ァ-ヴ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

/** Two right ways to write or say one thing: folded to one, so either counts. */
function foldVariants(text: string) {
  return text
    .replace(/一番/g, 'いちばん')
    .replace(/昨日/g, 'きのう')
    .replace(/誰/g, 'だれ')
    .replace(/では(?=ありま|な(?:い|く|かっ))/g, 'じゃ');
}

/** Width-folded, case-folded, script-folded, punctuation-free form used on both sides. */
export function normalizeSentence(text: string) {
  return foldVariants(toHiragana(text.normalize('NFKC').toLowerCase()).replace(IGNORED, ''));
}

const KANJI_DIGITS = '〇一二三四五六七八九';
const KANJI_PLACES = ['', '十', '百', '千'];
/** What a kanji number counts, so 一つ and 一人 may be written 1つ and 1人, but not 一生. */
const COUNTED = /^[つ人年度番杯回台枚階本冊個歳才時分日月週組次か]/;

/** 三百 for 300, up to 9999; undefined for a larger number or one read digit by digit (090). */
function kanjiNumber(digits: string): string | undefined {
  if (!/^[1-9]\d{0,3}$/.test(digits)) {
    return undefined;
  }

  return [...digits]
    .map((digit, index) => {
      const place = digits.length - 1 - index;

      if (digit === '0') {
        return '';
      }

      return (digit === '1' && place > 0 ? '' : KANJI_DIGITS[Number(digit)]) + KANJI_PLACES[place];
    })
    .join('');
}

/** The text as a pattern where every number may be in digits or in kanji (3人 or 三人). */
function textPattern(text: string) {
  return escapeRegExp(normalizeSentence(text)).replace(/\d+/g, (digits) => {
    const kanji = kanjiNumber(digits);

    return kanji ? `(?:${digits}|${kanji})` : digits;
  });
}

/** 1 for the 一 of 一つ, 10 for 十; none for a kanji that is no number here. */
function digitsOfKanji({ base }: RubySegment, after: string, next?: RubySegment) {
  // 十分 read じゅうぶん is "enough", not ten minutes.
  if (next?.base === '分' && next.reading === 'ぶん') {
    return [];
  }

  const value = base === '十' ? 10 : KANJI_DIGITS.indexOf(base);

  return base.length === 1 && value > 0 && COUNTED.test(after) ? [String(value)] : [];
}

/** 9じ for `{9時|くじ}`: the digits kept, the unit in kana. */
function digitsWithKanaUnit(segment: RubySegment): string[] {
  const number = splitNumberUnit(segment);

  return number ? [`${number.digits}${number.unit.reading}`] : [];
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * A pattern for the answer where every rubied kanji may also be written in
 * its kana reading, so 私は学生です, わたしはがくせいです and 私はがくせいです
 * all match. A number written with its unit in kana (9じ) or in kanji (九時) matches too.
 */
function answerPattern(jp: string, ruby: RubySegment[] = []) {
  const parts: string[] = [];
  let rest = jp;

  for (const [index, segment] of ruby.entries()) {
    const at = rest.indexOf(segment.base);

    if (at < 0) {
      continue;
    }

    parts.push(textPattern(rest.slice(0, at)));
    const after = rest.slice(at + segment.base.length);
    const spellings = [
      segment.base,
      segment.reading,
      ...digitsWithKanaUnit(segment),
      ...digitsOfKanji(segment, after, ruby[index + 1])
    ].map(textPattern);
    parts.push(`(?:${spellings.join('|')})`);
    rest = after;
  }

  parts.push(textPattern(rest));

  const pattern = parts.join('');

  // "The most" within a group: 1年の中で and 1年で are both right.
  return new RegExp(
    `^${/いちばん|一番/.test(jp) ? pattern.replaceAll('の(?:中|なか)で', '(?:の(?:中|なか))?で') : pattern}$`
  );
}

/** 私は at the start of a sentence, with the spaces a learner may type. */
const SELF_TOPIC = /^\s*(?:私|わたし)\s*は[\s、]*/;
/** "Tôi ..." or "Tối nay tôi ...": the speaker is the topic. Not "mẹ tôi", "của tôi", "với tôi". */
const SELF_PROMPT =
  /^(?:Tôi|(?:Hôm|Mỗi|Buổi|Sáng|Trưa|Chiều|Tối|Đêm|Thứ|Chủ nhật|Ngày|Tuần|Tháng|Năm|Cuối|Bây giờ)(?: [^.,?]*)?(?<! của| mẹ| bố| trai| gái| bạn| cho| chúng| với| nhà) tôi) /;
/** The prompt itself rules 私は out. */
const NO_SELF_NOTE = 'không dùng 私は';
/** Words holding a は that is not the topic particle. */
const WORDS_WITH_HA = /ごはん|はさみ|はがき|はたち|^はい|はいて|はいた|はずです/g;
/** An offer, an invitation, or a sound or smell noticed: 私は does not open these. */
const NOT_ABOUT_SELF = /(?:ましょうか|ませんか|[音声味]がします|においがします)$/;
/** Greetings and set replies, said as they are. */
const SET_EXPRESSION =
  /^(?:行ってきます|ただいま|いただきます|(?:お先に)?失礼します|これでお願いします|ちょっと駅まで)$/;

/** The answer can open with 私は: the prompt is about "tôi" and its first sentence has no topic yet. */
function canAddSelfTopic(prompt: string, jp: string) {
  const first = jp.replace(/\s/g, '').split(/[。？]/)[0];

  return (
    SELF_PROMPT.test(prompt) &&
    !prompt.includes(NO_SELF_NOTE) &&
    !/^(?:私|わたし)/.test(first) &&
    !NOT_ABOUT_SELF.test(first) &&
    !SET_EXPRESSION.test(first) &&
    !first.replace(WORDS_WITH_HA, '').includes('は')
  );
}

/**
 * True when the learner's sentence matches the answer, in kanji, kana or a mix. Japanese leaves 私は
 * out when it is clear, so a sentence about "tôi" (`prompt`) matches with or without it.
 */
export function isSentenceCorrect(input: string, jp: string, ruby?: RubySegment[], prompt = '') {
  const pattern = answerPattern(jp, ruby);
  const written = normalizeSentence(input);

  if (written.length === 0) {
    return false;
  }

  if (pattern.test(written)) {
    return true;
  }

  if (SELF_TOPIC.test(jp)) {
    return pattern.test(normalizeSentence(`私は${input}`));
  }

  return (
    canAddSelfTopic(prompt, jp) &&
    SELF_TOPIC.test(input) &&
    pattern.test(normalizeSentence(input.replace(SELF_TOPIC, '')))
  );
}
