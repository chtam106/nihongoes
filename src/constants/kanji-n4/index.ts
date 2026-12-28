import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';

/**
 * Kanji N4: goes on from Kanji N5 (`src/constants/kanji-n5`), whose units end at 20. A unit keeps
 * the number it has in the workbook (per the user's choice), so from Unit 26 on it is also the
 * number of the N4 lesson it follows.
 */
export const KANJI_N4_PATH = '/kanji-n4';

export type KanjiN4Unit<T = string> = {
  id: string;
  number: number;
  /** What the unit is about, shown after its number. */
  title: T;
  /** The parts of a kanji that a review unit sorts the known kanji by, in order. */
  parts?: string;
  /** The kanji of a unit that is not a review, in order. */
  kanji?: string;
  /** Number of the first kanji, going on from the 220 of Kanji N5. A unit of known kanji has none. */
  firstNumber?: number;
  /** The lesson to finish before this unit: 1 to 25 are N5, 26 to 50 are N4. */
  afterLesson: number;
};

/** Units that have a page. The content of a unit is written in `src/features/kanji-n4/unit-N/`. */
export const kanjiN4Units: readonly KanjiN4Unit<Bilingual>[] = [
  {
    id: 'unit-21',
    number: 21,
    title: {
      vi: 'Ôn kanji N5 theo phần bên trái và bên phải',
      en: 'N5 kanji review: left and right parts'
    },
    parts: '亻彳氵土阝弓女口扌牜木礻方王日月禾矢米糸言車金飠馬力刀刂匕丁斤欠攵寺帚',
    afterLesson: 25
  },
  {
    id: 'unit-22',
    number: 22,
    title: {
      vi: 'Ôn kanji N5 theo phần trên, dưới, bao quanh',
      en: 'N5 kanji review: tops, bottoms and frames'
    },
    parts: '亠𠆢八冖十艹䒑口土宀止耂日罒田立⺍⺌⺶⻗力儿女子木心灬貝ナ广尸疒廴辶走免囗冂門凵匚',
    afterLesson: 25
  },
  {
    id: 'unit-23',
    number: 23,
    title: {
      vi: 'Từ mới với các chữ đã biết',
      en: 'More words with kanji you know'
    },
    kanji: '意見花社長終気日字大切思出食事住足',
    afterLesson: 25
  },
  {
    id: 'unit-24',
    number: 24,
    title: {
      vi: 'Bài thi, sưu tầm và nghiên cứu',
      en: 'Exams, collecting and research'
    },
    kanji: '試験問題答耳用始集研究台',
    firstNumber: 221,
    afterLesson: 25
  },
  {
    id: 'unit-25',
    number: 25,
    title: {
      vi: 'Bữa ăn, tàu tốc hành và các tỉnh',
      en: 'Meals, express trains and prefectures'
    },
    kanji: '飯場正世界急特県低弱不',
    firstNumber: 233,
    afterLesson: 25
  },
  {
    id: 'unit-26',
    number: 26,
    title: {
      vi: 'Cuộc họp, tòa thị chính và đồ bỏ đi',
      en: 'Meetings, city hall and things to throw away'
    },
    kanji: '議駐帽横市役所拾捨遅遠歳',
    firstNumber: 244,
    afterLesson: 26
  },
  {
    id: 'unit-27',
    number: 27,
    title: {
      vi: 'Tiếng nói, giấc mơ và việc nhờ vả',
      en: 'Voices, dreams and requests'
    },
    kanji: '声具鳥夢波末座走登修願階',
    firstNumber: 256,
    afterLesson: 27
  },
  {
    id: 'unit-28',
    number: 28,
    title: {
      vi: 'Hàng hóa, phong cảnh và sự lựa chọn',
      en: 'Goods, scenery and choices'
    },
    kanji: '形品力熱心経景色眠説選通',
    firstNumber: 268,
    afterLesson: 28
  },
  {
    id: 'unit-29',
    number: 29,
    title: {
      vi: 'Đồ bỏ quên, giặt rửa và tra cứu',
      en: 'Lost things, washing and looking things up'
    },
    kanji: '番号袋忘落汚洗付覚調取辺側',
    firstNumber: 280,
    afterLesson: 29
  },
  {
    id: 'unit-30',
    number: 30,
    title: {
      vi: 'Căn phòng ngăn nắp và việc chuẩn bị trước',
      en: 'A tidy room and getting ready ahead'
    },
    kanji: '皿隅机引箱置片復予約並連絡',
    firstNumber: 293,
    afterLesson: 30
  },
  {
    id: 'unit-31',
    number: 31,
    title: {
      vi: 'Sở thú, tương lai và dự định',
      en: 'The zoo, the future and plans'
    },
    kanji: '園飛機将神定顔受決',
    firstNumber: 306,
    afterLesson: 31
  },
  {
    id: 'unit-32',
    number: 32,
    title: {
      vi: 'Bầu trời, trận đấu và luyện tập',
      en: 'The sky, matches and practice'
    },
    kanji: '星雪空夕済合込冷練勝続遊最際',
    firstNumber: 315,
    afterLesson: 32
  },
  {
    id: 'unit-33',
    number: 33,
    title: {
      vi: 'Biển báo, chỗ ngồi và lời nhắn',
      en: 'Signs, seats and messages'
    },
    kanji: '席荷危険禁触投吸伝曲戻',
    firstNumber: 329,
    afterLesson: 33
  },
  {
    id: 'unit-34',
    number: 34,
    title: {
      vi: 'Bánh kẹo, mùi vị và nhảy múa',
      en: 'Sweets, tastes and dancing'
    },
    kanji: '組歯菓甘苦磨浴踊質回次',
    firstNumber: 340,
    afterLesson: 34
  },
  {
    id: 'unit-35',
    number: 35,
    title: {
      vi: 'Hòn đảo, cây cầu và kết hôn',
      en: 'Islands, bridges and marriage'
    },
    kanji: '葉橋向島港活湯昔涼結婚変換押',
    firstNumber: 351,
    afterLesson: 35
  },
  {
    id: 'unit-36',
    number: 36,
    title: {
      vi: 'Rau, bơi lội và thói quen',
      en: 'Vegetables, swimming and habits'
    },
    kanji: '野菜船記泳初別渡過違慣必',
    firstNumber: 365,
    afterLesson: 36
  },
  {
    id: 'unit-37',
    number: 37,
    title: {
      vi: 'Ngôi chùa, dầu mỏ và lời mời',
      en: 'Temples, oil and invitations'
    },
    kanji: '絵寺池石油原輸呼頼注招',
    firstNumber: 377,
    afterLesson: 37
  },
  {
    id: 'unit-38',
    number: 38,
    title: {
      vi: 'Làng quê, nhà máy và nuôi dạy',
      en: 'Villages, factories and raising children'
    },
    kanji: '卵村岸工製冊無難速育負散',
    firstNumber: 388,
    afterLesson: 38
  },
  {
    id: 'unit-39',
    number: 39,
    title: {
      vi: 'Giao thông, tai họa và lúc khó khăn',
      en: 'Traffic, disasters and hard times'
    },
    kanji: '震交代複雑狭恥困死倒勢途',
    firstNumber: 400,
    afterLesson: 39
  },
  {
    id: 'unit-40',
    number: 40,
    title: {
      vi: 'Tiệc tùng, phát biểu và kiểm tra lại',
      en: 'Parties, presentations and checking'
    },
    kanji: '靴都返表発確残数若配以',
    firstNumber: 412,
    afterLesson: 40
  },
  {
    id: 'unit-41',
    number: 41,
    title: {
      vi: 'Quà tặng, gia đình và học tiếng Nhật',
      en: 'Gifts, family and studying Japanese'
    },
    kanji: '祝舞産祖娘息文法宿直替珍',
    firstNumber: 423,
    afterLesson: 41
  },
  {
    id: 'unit-42',
    number: 42,
    title: {
      vi: 'Chính trị, văn hóa và điều cần thiết',
      en: 'Politics, culture and what one needs'
    },
    kanji: '政治化律両緑欲要包沸払全',
    firstNumber: 435,
    afterLesson: 42
  },
  {
    id: 'unit-43',
    number: 43,
    title: {
      vi: 'Thời tiết bốn mùa và sự tăng giảm',
      en: 'The weather, and going up and down'
    },
    kanji: '米辞符暑寒暖咲消増迎枚',
    firstNumber: 447,
    afterLesson: 43
  },
  {
    id: 'unit-44',
    number: 44,
    title: {
      vi: 'Tóc, thuốc và tiếng cười',
      en: 'Hair, medicine and laughter'
    },
    kanji: '頭髪薬洋痛厚薄太静泣笑割倍',
    firstNumber: 458,
    afterLesson: 44
  },
  {
    id: 'unit-45',
    number: 45,
    title: {
      vi: 'Điểm thi, tiền lương và giá cả',
      en: 'Test scores, pay and prices'
    },
    kanji: '点皆資給賃値段風働念',
    firstNumber: 471,
    afterLesson: 45
  },
  {
    id: 'unit-46',
    number: 46,
    title: {
      vi: 'Tốt nghiệp, nguyên nhân và lời khuyên',
      en: 'Graduation, causes and advice'
    },
    kanji: '彼因係卒業相談乾届焼',
    firstNumber: 481,
    afterLesson: 46
  },
  {
    id: 'unit-47',
    number: 47,
    title: {
      vi: 'Lễ hội, khoa học và nỗi sợ',
      en: 'Festivals, science and fears'
    },
    kanji: '祭科庭報実誌億務怖吹失敗亡',
    firstNumber: 491,
    afterLesson: 47
  },
  {
    id: 'unit-48',
    number: 48,
    title: {
      vi: 'Trường học, sự chuẩn bị và công việc',
      en: 'School, getting ready and work'
    },
    kanji: '徒君牛乳柔準備営忙留由',
    firstNumber: 504,
    afterLesson: 48
  },
  {
    id: 'unit-49',
    number: 49,
    title: {
      vi: 'Kính ngữ, công tác và chuyển nhà',
      en: 'Respectful words, work trips and moving'
    },
    kanji: '存様妻首疲勤泊張越格礼',
    firstNumber: 515,
    afterLesson: 49
  },
  {
    id: 'unit-50',
    number: 50,
    title: {
      vi: 'Khiêm nhường ngữ, thăm nhà và lễ cưới',
      en: 'Humble words, visits and weddings'
    },
    kanji: '宅私然式参伺申拝案到優',
    firstNumber: 526,
    afterLesson: 50
  }
];

/** The units with their titles in one language. */
export function kanjiN4UnitsIn(locale: Locale): readonly KanjiN4Unit[] {
  return inLocale(kanjiN4Units, locale);
}

export function kanjiN4UnitPath(id: string): string {
  return `${KANJI_N4_PATH}/${id}`;
}

/** A unit by its id, with its title in one language. */
export function getKanjiN4Unit(id: string, locale: Locale): KanjiN4Unit | undefined {
  return kanjiN4UnitsIn(locale).find((unit) => unit.id === id);
}

/** A unit that lists its kanji (every unit but the reviews), as its page needs it. */
export function getKanjiN4SheetUnit(id: string, locale: Locale) {
  const unit = getKanjiN4Unit(id, locale);

  if (!unit?.kanji) {
    throw new Error(`Kanji N4 has no ${id} with kanji`);
  }

  return {
    ...unit,
    kanji: unit.kanji
  };
}

/** How many new kanji the whole series teaches. */
export const KANJI_N4_KANJI_COUNT = kanjiN4Units
  .filter(({ firstNumber }) => firstNumber !== undefined)
  .reduce((total, { kanji = '' }) => total + kanji.length, 0);

/** The numbers a text about the whole series can name. */
export const KANJI_N4_COUNTS = {
  count: KANJI_N4_KANJI_COUNT,
  units: kanjiN4Units.length,
  first: kanjiN4Units[0].number,
  last: kanjiN4Units[kanjiN4Units.length - 1].number
};

type Translate = (key: string, values: Record<string, string | number>) => string;

/** The meta description of a unit: what it teaches, and the lesson to finish first when there is room. */
export function kanjiN4Description(t: Translate, unit: KanjiN4Unit): string {
  const key =
    unit.firstNumber !== undefined ? 'unitMeta' : unit.kanji ? 'unitMetaKnown' : 'unitMetaReview';
  const short = t(`kanjiN4.${key}`, {
    number: unit.number,
    count: [...(unit.kanji ?? unit.parts ?? '')].length,
    kanji: unit.kanji ?? ''
  });
  const full = `${short} ${t(
    unit.afterLesson > 25 ? 'kanjiN4.unitMetaAfter' : 'kanjiN5.unitMetaAfter',
    { lesson: unit.afterLesson }
  )}`;

  return full.length <= 160 ? full : short;
}

export const KANJI_N4_SITEMAP_PATHS: string[] = [
  KANJI_N4_PATH,
  ...kanjiN4Units.map((unit) => kanjiN4UnitPath(unit.id))
];
