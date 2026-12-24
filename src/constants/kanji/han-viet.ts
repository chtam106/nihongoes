import type {
  ViText,
  KanjiExample,
  KanjiExampleKanji,
  KanjiLesson,
  KanjiReadingPart
} from '@/types/kanji.ts';

/**
 * Hán-Việt for kanji that appear in example words but have no card of their
 * own, or that only course vocabulary uses (every kanji card already stores its
 * Hán-Việt in `meaning.vi`).
 */
const EXTRA_HAN_VIET: Record<string, string> = {
  揃: 'tiễn',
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
  祚: 'tộ',
  伊: 'y',
  祇: 'kỳ',
  苑: 'uyển',
  咳: 'khái',
  嘘: 'hư',
  熨: 'uất',
  彦: 'ngạn',
  碗: 'oản',
  牡: 'mẫu',
  炒: 'sao',
  諺: 'ngạn',
  鼠: 'thử',
  叶: 'hiệp'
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

/** Every carded kanji's meaning (the first card wins when a kanji has two). */
/**
 * Meanings for kanji that appear in example or course words but have no kanji card, so
 * a word's kanji list can still show them (stored like a card meaning: `hán-việt - nghĩa`).
 * A kanji card always wins over this list; add a kanji here only when it has no card.
 */
const EXTRA_KANJI_MEANINGS: Record<string, ViText> = {
  吊: { vi: 'điếu - treo, treo lủng lẳng' },
  祷: { vi: 'đảo - cầu nguyện, khấn vái' },
  壺: { vi: 'hồ - cái hũ, cái bình; vực nước sâu' },
  怯: { vi: 'khiếp - sợ hãi, nhút nhát' },
  珊: { vi: 'san - san hô' },
  瑚: { vi: 'hô - san hô' },
  噌: { vi: 'tằng - chữ dùng trong 味噌 (tương miso)' },
  饉: { vi: 'cận - mất mùa, nạn đói' },
  訥: { vi: 'nột - ăn nói chậm chạp, vụng về' },
  竪: { vi: 'thụ - dựng đứng, theo chiều dọc' },
  剽: { vi: 'phiêu - cướp đoạt; nhanh nhẹn' },
  苟: { vi: 'cẩu - tạm bợ, cẩu thả' },
  祚: { vi: 'tộ - phúc lộc; ngôi vua' },
  禄: { vi: 'lộc - bổng lộc, lương bổng' },
  淘: { vi: 'đào - đãi, gạn lọc' },
  茸: { vi: 'nhung - cây nấm' },
  嗚: { vi: 'ô - tiếng than thở, tiếng nấc' },
  杖: { vi: 'trượng - cây gậy' },
  膿: { vi: 'nùng - mủ (ở vết thương)' },
  柑: { vi: 'cam - cây có múi (cam, quýt)' },
  颯: { vi: 'táp - gió thổi vù vù; nhanh nhẹn' },
  鼬: { vi: 'dứu - con chồn' },
  煉: { vi: 'luyện - nung, luyện (kim loại); nhào trộn' },
  玻: { vi: 'pha - thủy tinh (trong 玻璃)' },
  蒙: { vi: 'mông - mờ tối, ngu muội; Mông Cổ' },
  繍: { vi: 'tú - thêu, đồ thêu' },
  鯉: { vi: 'lý - cá chép' },
  謔: { vi: 'hước - đùa cợt, bông đùa' },
  咤: { vi: 'trá - quát mắng' },
  婪: { vi: 'lam - tham lam' },
  糊: { vi: 'hồ - hồ dán; mơ hồ' },
  勒: { vi: 'lặc - dây cương ngựa; kiềm chế' },
  伊: { vi: 'y - người ấy; chữ dùng trong tên (伊藤, nước Ý)' },
  祇: { vi: 'kỳ - thần đất, thần linh' },
  苑: { vi: 'uyển - khu vườn, vườn thượng uyển' },
  咳: { vi: 'khái - ho, cơn ho' },
  嘘: { vi: 'hư - lời nói dối' },
  熨: { vi: 'uất - là, ủi (quần áo)' },
  彦: { vi: 'ngạn - chàng trai tài giỏi (dùng trong tên nam)' },
  碗: { vi: 'oản - cái bát, cái chén' },
  揃: { vi: 'tiễn - đủ bộ, đồng đều, gom cho đủ' },
  牡: { vi: 'mẫu - con đực (động vật)' },
  炒: { vi: 'sao - xào, rang' },
  諺: { vi: 'ngạn - tục ngữ' },
  鼠: { vi: 'thử - con chuột' },
  鋲: { vi: 'đinh ghim, đinh tán' },
  叶: { vi: 'hiệp - (ước mơ) thành hiện thực' }
};

export function buildMeaningMap(lessons: KanjiLesson[]): Map<string, ViText> {
  const map = new Map<string, ViText>();

  for (const lesson of lessons) {
    for (const entry of lesson.kanji) {
      if (!map.has(entry.char)) {
        map.set(entry.char, entry.meaning);
      }
    }
  }

  for (const [char, meaning] of Object.entries(EXTRA_KANJI_MEANINGS)) {
    if (!map.has(char)) {
      map.set(char, meaning);
    }
  }

  return map;
}

/**
 * Every kanji of an example word, the card's own included (per the user's choice), in surface
 * order without repeats (々 is skipped), each with its Hán-Việt and card meaning.
 */
export function exampleKanji(
  example: KanjiExample,
  hanVietMap: Map<string, string>,
  meanings: Map<string, ViText>
): KanjiExampleKanji[] {
  const seen = new Set<string>();
  const result: KanjiExampleKanji[] = [];

  for (const char of example.parts.map((part) => part.text).join('')) {
    if (char === '々' || !HAN.test(char) || seen.has(char)) {
      continue;
    }
    seen.add(char);
    const hanViet = hanVietMap.get(char);
    const meaning = meanings.get(char);

    result.push({
      char,
      ...(hanViet ? { hanViet } : {}),
      ...(meaning ? { meaning } : {})
    });
  }

  return result;
}

/**
 * The Hán-Việt of an example word, one syllable per kanji in surface order
 * (々 repeats the kanji before it), whatever the kanji are read as: 一人
 * ひとり is `nhất nhân`, 今日 きょう `kim nhật` (per the user's choice). Null
 * when the word is not kanji only (気持ち, 大きい) or one of its kanji has no
 * known Hán-Việt.
 */
export function exampleHanViet(example: KanjiExample, map: Map<string, string>): string | null {
  if (example.hanViet) {
    return example.hanViet;
  }

  const word = example.parts.map((part) => part.text).join('');
  const override = WORD_HAN_VIET[word];

  if (override) {
    return override;
  }

  const chars = [...word];

  if (chars.length === 0 || !chars.every((char) => HAN.test(char))) {
    return null;
  }

  const kanjiCount = chars.length;
  const syllables: string[] = [];
  let seen = 0;

  for (const part of example.parts) {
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
 * component part that has one, and `wordKanji` (every kanji of the word) on every example word.
 */
export function withHanViet(
  lessons: KanjiLesson[],
  map: Map<string, string>,
  meanings: Map<string, ViText>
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
        const hanViet = exampleHanViet(example, map);
        const wordKanji = exampleKanji(example, map, meanings);

        return {
          ...example,
          ...(hanViet ? { hanViet } : {}),
          ...(wordKanji.length > 0 ? { wordKanji } : {})
        };
      })
    }))
  }));
}
