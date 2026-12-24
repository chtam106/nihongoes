import type { RubySegment } from '@/types/course.ts';
import { splitNumberUnit } from '@/utils/number-ruby.ts';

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
