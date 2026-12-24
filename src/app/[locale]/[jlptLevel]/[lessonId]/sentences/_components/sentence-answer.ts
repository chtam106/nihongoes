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
  return (
    text
      .replace(/一番/g, 'いちばん')
      .replace(/昨日/g, 'きのう')
      .replace(/明日/g, 'あした')
      .replace(/喉/g, 'のど')
      .replace(/誰/g, 'だれ')
      .replace(/ご飯/g, 'ごはん')
      .replace(/一緒/g, 'いっしょ')
      // つけます, which a keyboard writes 付け (but not in 片付け), or 点け for a light or a machine.
      .replace(/(?<![片受])付け/g, 'つけ')
      .replace(/(?<=(?:電気|でんき|えあこん|冷房|れいぼう)を)点け/g, 'つけ')
      .replace(/では(?=ありま|な(?:い|く|かっ))/g, 'じゃ')
  );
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

/** Marks put in the answer for a particle with another right spelling, and what they match. */
const PARTICLE_MARKS: Record<string, string> = {
  '\uE000': '[へに]',
  '\uE001': '[へに]?',
  '\uE002': 'を?',
  '\uE003': 'が?',
  '\uE004': '(?:[へに]|まで)',
  '\uE005': '(?:うち|家)',
  '\uE006': 'は?'
};
/** 行く, 来る, 帰る, 曲がる, but not 旅行, 銀行 or 来週. */
const MOVING = '(?:(?<![旅銀飛])行|来(?![週月年])|帰|曲が[っりるれろ])';
const TO_SOMEWHERE = new RegExp(`どこか\\s*へ?(?=\\s*${MOVING})`, 'g');
const TOWARDS = new RegExp(`へ(?=[^、。？…]*${MOVING})(?![のんやた])`, 'g');

/** A day at the start of the sentence, with or without は, but not 今日の, 今日も or 今日から. */
const OPENING_DAY =
  /^(今日|きょう|明日|あした|今晩|こんばん|今週|こんしゅう)(?:は|(?![のもまかにでだをが？?]))/;
/** The first sentence ends with a verb, not with a noun or an adjective (今日は休みです). */
const ENDS_WITH_VERB =
  /^[^。？]*(?:ますか?|ましたか?|(?<!(?:く|じゃ|では)あり)ません(?:でした)?か?|ましょう|ください|もいいですか?|(?<!く|じゃ|では|少|すく|危|あぶ|つまら)ない)[よね]?(?:[。？]|$)/;
/** とても right after the day: 今週とても忙しい is as good as 今週はとても忙しい. */
const DAY_THEN_VERY = new RegExp(`${OPENING_DAY.source}とても`);

/**
 * へ may be に before a verb of going, and any of へ, に, まで may stand before どうやって; へ and を
 * may be left out after どこか, 何か, ジョギング and お祈り, が after すみません. うち (home) may be written 家.
 * を may come or go in 掃除(を)します, 洗濯(を)します and 練習(を)します, unless they have an object of their own
 * (部屋を掃除します, 部屋の掃除をします).
 * は after a day that opens the sentence is optional before a verb or とても: 今日(は)会社へ行きます.
 */
function markParticles(jp: string) {
  const dayTopicOptional = ENDS_WITH_VERB.test(jp) || DAY_THEN_VERY.test(jp);
  const text = dayTopicOptional ? jp.replace(OPENING_DAY, '$1\uE006') : jp;

  return text
    .replace(/(?:へ|に|まで)(?=\s*どうやって)/g, '\uE004')
    .replace(TO_SOMEWHERE, 'どこか\uE001')
    .replace(TOWARDS, '\uE000')
    .replace(/何か\s*を?(?=\s*[食飲買見読書聞])/g, '何か\uE002')
    .replace(/(ジョギング|お祈り)\s*を(?=\s*し)/g, '$1\uE002')
    .replace(/(?<!を[^、。？…]*)(?<!の\s*)(掃除|洗濯|練習)\s*を?(?=\s*し)/g, '$1\uE002')
    .replace(/すみませんが(?=、)/g, 'すみません\uE003')
    .replace(/うち(?=\s*[へにでをのは\uE000\uE004])/g, '\uE005');
}

/** どうやって may also open the clause: 駅へどうやって行きますか or どうやって駅へ行きますか. */
function withHowFirst(marked: string) {
  return marked.replace(/([^は、。？…\uE006]*[を\uE004])\s*どうやって/g, 'どうやって$1');
}

/** ぜひ and なかなか may stand before or right after the object or place next to them: 京都へぜひ行きたいです. */
function withAdverbMoved(marked: string) {
  const phrase = '[^はが、。？\\s]+?[をに\uE000]';

  return marked.replace(new RegExp(`(ぜひ|なかなか)\\s*(${phrase})`), '$2$1');
}

/** 趣味は…… may leave out the 私の that opens it. */
function withoutMyHobby(marked: string) {
  return marked.replace(/^私\s*の\s*(?=趣味\s*は)/, '');
}

/**
 * A pattern for the answer where every rubied kanji may also be written in
 * its kana reading, so 私は学生です, わたしはがくせいです and 私はがくせいです
 * all match. A number written with its unit in kana (9じ) or in kanji (九時) matches too.
 */
function answerPattern(jp: string, ruby: RubySegment[] = []) {
  const marked = markParticles(jp);
  const orders = new Set([
    marked,
    withHowFirst(marked),
    withAdverbMoved(marked),
    withoutMyHobby(marked)
  ]);

  return new RegExp(`^(?:${[...orders].map((order) => orderPattern(order, ruby)).join('|')})$`);
}

/** The pattern of one word order, its particles marked by `markParticles`. */
function orderPattern(marked: string, ruby: RubySegment[]) {
  const parts: string[] = [];
  let rest = marked;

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

  const pattern = parts.join('').replace(/[\uE000-\uE006]/g, (mark) => PARTICLE_MARKS[mark]);

  // "The most" within a group: 1年の中で and 1年で are both right.
  return /いちばん|一番/.test(marked)
    ? pattern.replaceAll('の(?:中|なか)で', '(?:の(?:中|なか))?で')
    : pattern;
}

/** 私は, or 僕は (lesson 20), at the start of a sentence, with the spaces a learner may type. */
const SELF_TOPIC = /^\s*(?:私|わたし|僕|ぼく)\s*は[\s、]*/;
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

/** The answer can open with 私は: the prompt is about "tôi" and its first sentence has no topic yet but a day (今日は). */
function canAddSelfTopic(prompt: string, jp: string) {
  const first = jp.replace(/\s/g, '').split(/[。？]/)[0];
  // In "Tôi nghĩ hôm nay ..." the day belongs to the thought, so it stays the topic.
  const afterDay = first.includes('と思') ? first : first.replace(OPENING_DAY, '$1');

  return (
    SELF_PROMPT.test(prompt) &&
    !prompt.includes(NO_SELF_NOTE) &&
    !/^(?:私|わたし|僕|ぼく)/.test(first) &&
    !NOT_ABOUT_SELF.test(first) &&
    !SET_EXPRESSION.test(first) &&
    !afterDay.replace(WORDS_WITH_HA, '').includes('は')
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
    const topic = /^\s*(?:僕|ぼく)/.test(jp) ? '僕は' : '私は';

    return pattern.test(normalizeSentence(`${topic}${input.replace(SELF_TOPIC, '')}`));
  }

  return (
    canAddSelfTopic(prompt, jp) &&
    SELF_TOPIC.test(input) &&
    pattern.test(normalizeSentence(input.replace(SELF_TOPIC, '')))
  );
}
