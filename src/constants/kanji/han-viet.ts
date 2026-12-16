import type { KanjiExample, KanjiLesson, KanjiReadingPart } from '@/types/kanji.ts';

/**
 * Hán-Việt for kanji that appear in example words but have no card of their
 * own (every kanji card already stores its Hán-Việt in `meaning.vi`).
 */
const EXTRA_HAN_VIET: Record<string, string> = {
  吊: 'điếu',
  嗚: 'ô',
  咤: 'trá',
  淘: 'đào',
  謔: 'hước',
  杖: 'trượng',
  茸: 'nhung',
  鼬: 'dứu',
  繍: 'tú',
  鯉: 'lý',
  婪: 'lam',
  膿: 'nùng',
  糊: 'hồ',
  蒙: 'mông',
  玻: 'pha',
  柑: 'cam',
  颯: 'táp',
  煉: 'luyện',
  勒: 'lặc',
  壺: 'hồ',
  怯: 'khiếp',
  祷: 'đảo',
  噌: 'tằng',
  珊: 'san',
  瑚: 'hô',
  訥: 'nột',
  竪: 'thụ',
  禄: 'lộc',
  剽: 'phiêu',
  苟: 'cẩu',
  饉: 'cận',
  祚: 'tộ'
};

/**
 * Words whose Hán-Việt the per-kanji rules below would get wrong (長 read
 * ちょう as "long" rather than "chief", 当 read as đáng).
 */
const WORD_HAN_VIET: Record<string, string> = {
  身長: 'thân trường',
  延長: 'diên trường',
  冗長: 'nhũng trường',
  悠長: 'du trường',
  長官: 'trưởng quan',
  適当: 'thích đáng',
  妥当: 'thỏa đáng'
};

/**
 * Words read with an on reading the kanji card does not list (a customary
 * reading such as 憧 どう or 融通 ずう), so they keep their Hán-Việt.
 */
const ON_READING_WORDS = new Set(['憧憬', '嗚咽', '須要', '較差', '融通']);

/**
 * Kanji with more than one Hán-Việt reading: pick one from the kana the
 * kanji is read as in the word (and, for 長, where it sits in the word).
 */
function pickReading(char: string, part: KanjiReadingPart, isLast: boolean): string | null {
  const reading = part.reading;

  switch (char) {
    case '楽':
      return reading.startsWith('が') ? 'nhạc' : 'lạc';
    case '画':
      return reading === 'かく' ? 'hoạch' : 'họa';
    case '絵':
      return reading === 'かい' ? 'hội' : 'họa';
    case '相':
      return reading === 'しょう' ? 'tướng' : 'tương';
    case '省':
      return 'tỉnh';
    case '当':
      return 'đương';
    case '長':
      return reading === 'ちょう' && isLast ? 'trưởng' : 'trường';
    default:
      return null;
  }
}

const HAN = /\p{Script=Han}/u;

/** The Hán-Việt part of a `hán-việt - nghĩa` kanji meaning. */
function hanVietOfMeaning(vi: string): string | null {
  const index = vi.indexOf(' - ');

  return index === -1 ? null : vi.slice(0, index).trim();
}

/** Katakana to hiragana. */
function toHiragana(text: string): string {
  return text.replace(/[\u30a1-\u30f6]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

const VOICED: Record<string, string> = {
  が: 'か',
  ぎ: 'き',
  ぐ: 'く',
  げ: 'け',
  ご: 'こ',
  ざ: 'さ',
  じ: 'し',
  ず: 'す',
  ぜ: 'せ',
  ぞ: 'そ',
  だ: 'た',
  ぢ: 'ち',
  づ: 'つ',
  で: 'て',
  ど: 'と',
  ば: 'は',
  び: 'ひ',
  ぶ: 'ふ',
  べ: 'へ',
  ぼ: 'ほ',
  ぱ: 'は',
  ぴ: 'ひ',
  ぷ: 'ふ',
  ぺ: 'へ',
  ぽ: 'ほ'
};

/** な-row kana to the vowel it starts with after ん (天皇 のう, 反応 のう). */
const LINKED: Record<string, string> = { な: 'あ', に: 'い', ぬ: 'う', ね: 'え', の: 'お' };

/**
 * Whether a kanji's kana in a word is one of its on readings, allowing the
 * usual sound changes: a voiced first kana (会社 しゃ, 一本 ぽん), a vowel
 * linked to the ん before it (天皇 のう), and a final つ / く / き / ち that
 * becomes っ (学校 がっ, 一緒 いっ).
 */
function isOnReading(reading: string, onyomi: string[], afterN: boolean): boolean {
  const first = reading.charAt(0);
  const rest = reading.slice(1);
  const forms = [
    reading,
    (VOICED[first] ?? first) + rest,
    afterN ? (LINKED[first] ?? first) + rest : reading
  ];

  return onyomi.some((on) =>
    forms.some(
      (form) =>
        form === on ||
        (form.endsWith('っ') && /[つくきち]$/.test(on) && form.slice(0, -1) === on.slice(0, -1))
    )
  );
}

/** Every carded kanji's on readings in hiragana. */
export function buildOnyomiMap(lessons: KanjiLesson[]): Map<string, string[]> {
  const map = new Map<string, string[]>();

  for (const lesson of lessons) {
    for (const entry of lesson.kanji) {
      if (!map.has(entry.char)) {
        map.set(entry.char, entry.onyomi.map(toHiragana));
      }
    }
  }

  return map;
}

/** Every kanji's Hán-Việt, from the kanji cards plus `EXTRA_HAN_VIET`. */
export function buildHanVietMap(lessons: KanjiLesson[]): Map<string, string> {
  const map = new Map<string, string>(Object.entries(EXTRA_HAN_VIET));

  for (const lesson of lessons) {
    for (const entry of lesson.kanji) {
      const hanViet = hanVietOfMeaning(entry.meaning.vi);

      if (hanViet) {
        map.set(entry.char, hanViet);
      }
    }
  }

  return map;
}

/**
 * The Hán-Việt of an example word, one syllable per kanji in surface order
 * (kana is skipped, 々 repeats the kanji before it). Null when the word has no
 * kanji, one of its kanji has no known Hán-Việt, or one of its kanji is not
 * read with an on reading: a native word (手紙 てがみ, 気持ち きもち) or a
 * whole-word reading (今日 きょう) is not a Hán-Việt word.
 */
export function exampleHanViet(
  example: KanjiExample,
  map: Map<string, string>,
  onyomi: Map<string, string[]>
): string | null {
  if (example.hanViet) {
    return example.hanViet;
  }

  const word = example.parts.map((part) => part.text).join('');
  const override = WORD_HAN_VIET[word];

  if (override) {
    return override;
  }

  const kanjiCount = [...word].filter((char) => HAN.test(char) || char === '々').length;
  const syllables: string[] = [];
  let seen = 0;
  let before = '';

  for (const part of example.parts) {
    const partKanji = [...part.text].filter((char) => HAN.test(char));
    const ons = partKanji.length === 1 ? onyomi.get(partKanji[0]) : undefined;
    const notOn = ons !== undefined && !isOnReading(part.reading, ons, before.endsWith('ん'));

    if (!ON_READING_WORDS.has(word) && (partKanji.length > 1 || notOn)) {
      return null;
    }

    before = part.reading;

    for (const char of part.text) {
      if (char === '々') {
        const previous = syllables[syllables.length - 1];

        if (!previous) {
          return null;
        }

        syllables.push(previous);
        seen += 1;
        continue;
      }

      if (!HAN.test(char)) {
        continue;
      }

      seen += 1;
      const known = map.get(char);

      if (!known) {
        return null;
      }

      const picked = /[/,]/.test(known) ? pickReading(char, part, seen === kanjiCount) : known;

      syllables.push(picked ?? known.split(/[/,]/)[0].trim());
    }
  }

  return syllables.length > 0 ? syllables.join(' ') : null;
}

/**
 * Each lesson with `hanViet` filled in on every example word and every
 * component part that has one.
 */
export function withHanViet(
  lessons: KanjiLesson[],
  map: Map<string, string>,
  onyomi: Map<string, string[]>
) {
  return lessons.map((lesson) => ({
    ...lesson,
    kanji: lesson.kanji.map((entry) => ({
      ...entry,
      parts: entry.parts.map((part) => {
        const hanViet = map.get(part.char);

        return hanViet && !part.hanViet ? { ...part, hanViet } : part;
      }),
      examples: entry.examples.map((example) => {
        const hanViet = exampleHanViet(example, map, onyomi);

        return hanViet ? { ...example, hanViet } : example;
      })
    }))
  }));
}
