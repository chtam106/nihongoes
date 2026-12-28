import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';

/**
 * Kanji N5: kanji units that follow the N5 course lessons, laid out like a
 * workbook. This data is on its own (per the user's choice): it imports nothing
 * from `src/constants/kanji`, and nothing there reads it.
 */
export const KANJI_N5_PATH = '/kanji-n5';

export type KanjiN5Unit<T = string> = {
  id: string;
  number: number;
  /** What the unit is about, shown after its number: `Bài 1: Các thứ trong tuần`. */
  title: T;
  /** The kanji taught, in order. */
  kanji: string;
  /** Number of the first kanji in the whole series. */
  firstNumber: number;
  /** The N5 lesson to finish before this unit. */
  afterLesson: number;
};

/** Units that have a page. The content of a unit is written in `src/features/kanji-n5/unit-N/`. */
export const kanjiN5Units: readonly KanjiN5Unit<Bilingual>[] = [
  {
    id: 'unit-1',
    number: 1,
    title: {
      vi: 'Các thứ trong tuần',
      en: 'Days of the week'
    },
    kanji: '日月火水木金土山川田',
    firstNumber: 1,
    afterLesson: 5
  },
  {
    id: 'unit-2',
    number: 2,
    title: {
      vi: 'Số đếm, ngày tháng và giá tiền',
      en: 'Numbers, dates and prices'
    },
    kanji: '一二三四五六七八九十百千万円',
    firstNumber: 11,
    afterLesson: 5
  },
  {
    id: 'unit-3',
    number: 3,
    title: {
      vi: 'Nghề nghiệp, đất nước và con người',
      en: 'Jobs, countries and people'
    },
    kanji: '学生先会社員医者本中国人',
    firstNumber: 25,
    afterLesson: 5
  },
  {
    id: 'unit-4',
    number: 4,
    title: {
      vi: 'Giờ giấc và các buổi trong ngày',
      en: 'Time and the parts of the day'
    },
    kanji: '今朝昼晩時分半午前後休毎何',
    firstNumber: 37,
    afterLesson: 5
  },
  {
    id: 'unit-5',
    number: 5,
    title: {
      vi: 'Đi lại và tuần, tháng, năm',
      en: 'Getting around, weeks and years'
    },
    kanji: '行来校週去年駅電車自転',
    firstNumber: 50,
    afterLesson: 5
  },
  {
    id: 'unit-6',
    number: 6,
    title: {
      vi: 'Tính chất và màu sắc',
      en: 'Describing things and colors'
    },
    kanji: '高安大小新古青白赤黒',
    firstNumber: 61,
    afterLesson: 10
  },
  {
    id: 'unit-7',
    number: 7,
    title: {
      vi: 'Bố mẹ và ăn uống',
      en: 'Parents, food and drink'
    },
    kanji: '上下父母子手好主肉魚食飲物',
    firstNumber: 71,
    afterLesson: 10
  },
  {
    id: 'unit-8',
    number: 8,
    title: {
      vi: 'Vị trí, nam và nữ',
      en: 'Positions, men and women'
    },
    kanji: '近間右左外男女犬',
    firstNumber: 84,
    afterLesson: 10
  },
  {
    id: 'unit-9',
    number: 9,
    title: {
      vi: 'Sinh hoạt hàng ngày',
      en: 'Everyday actions'
    },
    kanji: '書聞読見話買起帰友達',
    firstNumber: 92,
    afterLesson: 10
  },
  {
    id: 'unit-10',
    number: 10,
    title: {
      vi: 'Đồ uống, phim ảnh và tiếng Anh',
      en: 'Drinks, photos, movies and English'
    },
    kanji: '茶酒写真紙映画店英語',
    firstNumber: 102,
    afterLesson: 10
  },
  {
    id: 'unit-11',
    number: 11,
    title: {
      vi: 'Học tập, cho mượn và du lịch',
      en: 'Studying, lending and travel'
    },
    kanji: '送切貸借旅教習勉強花',
    firstNumber: 112,
    afterLesson: 15
  },
  {
    id: 'unit-12',
    number: 12,
    title: {
      vi: 'Các hành động thường gặp',
      en: 'Common actions'
    },
    kanji: '歩待立止雨入出売使作',
    firstNumber: 122,
    afterLesson: 15
  },
  {
    id: 'unit-13',
    number: 13,
    title: {
      vi: 'Các cặp tính từ trái nghĩa',
      en: 'Opposites'
    },
    kanji: '明暗広多少長短悪重軽早',
    firstNumber: 132,
    afterLesson: 20
  },
  {
    id: 'unit-14',
    number: 14,
    title: {
      vi: 'Công việc và tàu điện ngầm',
      en: 'Work and the subway'
    },
    kanji: '便利元気親有名地鉄仕事',
    firstNumber: 143,
    afterLesson: 20
  },
  {
    id: 'unit-15',
    number: 15,
    title: {
      vi: 'Phương hướng và cơ thể',
      en: 'Directions and the body'
    },
    kanji: '東西南北京夜料理口目足曜',
    firstNumber: 154,
    afterLesson: 20
  },
  {
    id: 'unit-16',
    number: 16,
    title: {
      vi: 'Suy nghĩ và lời nói',
      en: 'Thinking and saying'
    },
    kanji: '降思寝終言知動同漢字方',
    firstNumber: 166,
    afterLesson: 21
  },
  {
    id: 'unit-17',
    number: 17,
    title: {
      vi: 'Thành phố, quần áo và âm nhạc',
      en: 'Around town, clothes and music'
    },
    kanji: '図館銀町住度服着音楽持',
    firstNumber: 177,
    afterLesson: 22
  },
  {
    id: 'unit-18',
    number: 18,
    title: {
      vi: 'Bốn mùa và các tòa nhà',
      en: 'Seasons and buildings'
    },
    kanji: '春夏秋冬道堂建病院体運乗',
    firstNumber: 188,
    afterLesson: 23
  },
  {
    id: 'unit-19',
    number: 19,
    title: {
      vi: 'Gia đình',
      en: 'Family'
    },
    kanji: '家内族兄弟奥姉妹海計',
    firstNumber: 200,
    afterLesson: 24
  },
  {
    id: 'unit-20',
    number: 20,
    title: {
      vi: 'Căn phòng, cửa hàng và thời tiết',
      en: 'Rooms, shops and the weather'
    },
    kanji: '部屋室窓開閉歌意味天考',
    firstNumber: 210,
    afterLesson: 25
  }
];

/** The units with their titles in one language. */
export function kanjiN5UnitsIn(locale: Locale): readonly KanjiN5Unit[] {
  return inLocale(kanjiN5Units, locale);
}

export function kanjiN5UnitPath(id: string): string {
  return `${KANJI_N5_PATH}/${id}`;
}

/** A unit by its id, with its title in one language. */
export function getKanjiN5Unit(id: string, locale: Locale): KanjiN5Unit | undefined {
  return kanjiN5UnitsIn(locale).find((unit) => unit.id === id);
}

export const KANJI_N5_SITEMAP_PATHS: string[] = [
  KANJI_N5_PATH,
  ...kanjiN5Units.map((unit) => kanjiN5UnitPath(unit.id))
];

/** How many kanji the whole series teaches. */
export const KANJI_N5_KANJI_COUNT = kanjiN5Units.reduce(
  (total, { kanji }) => total + kanji.length,
  0
);
