import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import type {
  KanjiQuestion,
  MeaningQuestion,
  SentenceQuestion
} from '@/features/kanji-n5/questions.ts';
import type { HintPart } from '@/features/kanji-n5/sheet.tsx';
import { man, person, woman } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { BookWord } from '@/features/kanji-n5/word-card.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';
import type { RubyText } from '@/utils/ruby-text.ts';

/** Unit 2: the numbers one to ten, hundred, thousand, ten thousand and yen. Written for this page only. */

/** Everything the page shows that is not a shared label (`kanjiN5` messages), in one language or both. */
export type Unit2Content<T = string> = {
  labels: Unit2Labels<T>;
  menu: MenuItem<T>[];
  notice: string[];
  coins: Coin[];
  /** Page A as three columns of one table: the numbers, the months, the days. */
  columnsA: BookWord<T>[][];
  notesA: T[];
  usageA: UsageLine<T>[][];
  groupsB: WordGroup<T>[];
  lookAlikes: T[];
  usageB: UsageLine<T>[][];
  placeTables: PlaceTable<T>[];
  dateQuestions: WordQuestion<T>[];
  menuQuestions: WordQuestion<T>[];
  readingQuiz: WordQuestion<T>[];
  kanjiQuiz: KanjiQuestion<T>[];
  meaningQuiz: MeaningQuestion<T>[];
  lookup: LookupKanji<T>[];
};

export type Unit2Labels<T = string> = {
  menuCaption: T;
  noticeCaption: T;
  coinCaption: T;
  kanjiNumbersNote: T;
  /** Column heads of the word table of page A. */
  columnsA: T[];
  summary: T;
  summaryHint: T;
  /** Column heads of a place table: place, digits, kanji, reading. */
  placeColumns: T[];
  dateTask: T;
  dateHint: HintPart<T>[];
  menuTask: T;
  menuHint: HintPart<T>[];
  readingQuestion: T;
  kanjiQuestion: T;
  meaningQuestion: T;
  extraWords: T;
};

/** A line of the cafe menu in the opening picture. */
export type MenuItem<T = string> = {
  name: string;
  /** What the item is, for the table of the price task: three of the four come after Lesson 5. */
  meaning: T;
  price: string;
};

/** A coin of the opening picture: its value in kanji and the color of its metal. */
export type Coin = {
  value: string;
  /** The same value in digits, small under the coin, as on a real coin. */
  digits: string;
  color: string;
};

/** One place of a big number: `万`, `30.000`, `三万`, `さんまん`; no kanji for a place that is 0. */
export type PlaceRow<T = string> = {
  place: string;
  digits: T;
  kanji: string;
  reading: string;
};

/** A big number taken apart place by place, then read as a whole. */
export type PlaceTable<T = string> = {
  rows: PlaceRow<T>[];
  total: BookWord<T>;
};

/** A sentence question whose answer is shown as a full word once solved. */
export type WordQuestion<T = string> = SentenceQuestion<T> & {
  word: BookWord<T>;
};

const b = (vi: string, en: string): Bilingual => ({
  vi,
  en
});

const w = (word: RubyText, vi: string, en: string): BookWord<Bilingual> => ({
  word,
  meaning: b(vi, en)
});

const place = (
  name: string,
  vi: string,
  en: string,
  kanji = '',
  reading = ''
): PlaceRow<Bilingual> => ({
  place: name,
  digits: b(vi, en),
  kanji,
  reading
});

const labels: Unit2Labels<Bilingual> = {
  menuCaption: b('Bảng giá của một quán cà phê', "A cafe's price list"),
  noticeCaption: b('Thông báo lịch thi', 'A notice about an exam'),
  coinCaption: b(
    'Tiền xu Nhật ghi mệnh giá bằng kanji',
    'Japanese coins show their value in kanji'
  ),
  kanjiNumbersNote: b(
    'Người Nhật thường viết số bằng chữ số Ả Rập (１, ２, ３). Còn số viết bằng kanji thì hay gặp ở những chỗ viết dọc (bảng giá của quán ăn, thông báo, thiệp mừng, tiểu thuyết) và trên tiền xu.',
    'Japanese people usually write numbers with Arabic numerals (１, ２, ３). Numbers in kanji are common in vertical writing (restaurant price lists, notices, greeting cards, novels) and on coins.'
  ),
  columnsA: [b('Số', 'Number'), b('Tháng', 'Month'), b('Ngày', 'Day')],
  summary: b('Tóm tắt: ghép số lớn', 'Summary: building big numbers'),
  summaryHint: b(
    'Đọc số lớn theo từng hàng, từ hàng lớn nhất xuống. Hàng nào là 0 thì bỏ qua. Từ mười nghìn trở lên, đếm xem có mấy vạn rồi đọc số đó trước 万: 150.000 là 15 vạn, tức 十五万.',
    'Read a big number one place at a time, from the biggest place down. Skip a place that is 0. From ten thousand up, count how many ten-thousands there are and read that number before 万: 150,000 is 15 ten-thousands, so 十五万.'
  ),
  placeColumns: [
    b('Hàng', 'Place'),
    b('Số', 'Digits'),
    b('Kanji', 'Kanji'),
    b('Cách đọc', 'Reading')
  ],
  dateTask: b('Đọc ngày tháng', 'Reading dates'),
  dateHint: [
    {
      text: b(
        'Chọn cách đọc của ngày gạch chân. Quên thì xem lại ',
        'Choose how the underlined date is read. If you forget, go back to '
      )
    },
    {
      text: b('phần 2-A', 'section 2-A'),
      to: '2-a'
    },
    {
      text: b(' và ', ' and ')
    },
    {
      text: b('phần 2-B', 'section 2-B'),
      to: '2-b'
    },
    {
      text: b('.', '.')
    }
  ],
  menuTask: b('Giá bao nhiêu?', 'How much is it?'),
  menuHint: [
    {
      text: b(
        'Đọc câu hỏi, tìm món trong bảng giá của quán cà phê rồi chọn cách đọc của giá món đó. Quên cách đọc thì xem lại ',
        "Read the question, find the item on the cafe's price list, then choose how its price is read. If you forget a reading, go back to "
      )
    },
    {
      text: b('phần 2-B', 'section 2-B'),
      to: '2-b'
    },
    {
      text: b('.', '.')
    }
  ],
  readingQuestion: b('Từ gạch chân đọc thế nào?', 'How do you read the underlined word?'),
  kanjiQuestion: b('Chọn kanji cho ô trống.', 'Choose the kanji for the empty box.'),
  meaningQuestion: b('Chữ này có nghĩa là gì?', 'What does this kanji mean?'),
  extraWords: b(
    'Các từ nằm dưới đường nét đứt là từ mở rộng, chưa cần nhớ ngay.',
    'Words below the dashed line are extra. You do not need to remember them yet.'
  )
};

/** The cafe of the opening picture; the menu task asks for these prices. */
const menu: MenuItem<Bilingual>[] = [
  {
    name: 'コーヒー',
    meaning: b('cà phê', 'coffee'),
    price: '四百円'
  },
  {
    name: 'ジュース',
    meaning: b('nước hoa quả', 'juice'),
    price: '三百円'
  },
  {
    name: 'サンドイッチ',
    meaning: b('bánh sandwich', 'sandwich'),
    price: '六百円'
  },
  {
    name: 'カレー',
    meaning: b('cà ri', 'curry'),
    price: '八百円'
  }
];

/** The same exam as the one in the sentences of page B. */
const notice: string[] = ['日本語の試験', '十月十日', '九時から十二時まで', 'さくら大学'];

/** The six coins of Japan, each with its value in kanji on it. */
const coins: Coin[] = [
  {
    value: '一円',
    digits: '1',
    color: '#eceff1'
  },
  {
    value: '五円',
    digits: '5',
    color: '#f0d77b'
  },
  {
    value: '十円',
    digits: '10',
    color: '#e2b07c'
  },
  {
    value: '五十円',
    digits: '50',
    color: '#e0e0e0'
  },
  {
    value: '百円',
    digits: '100',
    color: '#e0e0e0'
  },
  {
    value: '五百円',
    digits: '500',
    color: '#ece2b0'
  }
];

const columnsA: BookWord<Bilingual>[][] = [
  [
    w('{一|いち}', 'một', 'one'),
    w('{二|に}', 'hai', 'two'),
    w('{三|さん}', 'ba', 'three'),
    w('{四|よん}', 'bốn', 'four'),
    w('{五|ご}', 'năm (số 5)', 'five'),
    w('{六|ろく}', 'sáu', 'six'),
    w('{七|なな}', 'bảy', 'seven')
  ],
  [
    w('{一|いち}{月|がつ}', 'tháng 1', 'January'),
    w('{二|に}{月|がつ}', 'tháng 2', 'February'),
    w('{三|さん}{月|がつ}', 'tháng 3', 'March'),
    w('{四|し}{月|がつ}', 'tháng 4', 'April'),
    w('{五|ご}{月|がつ}', 'tháng 5', 'May'),
    w('{六|ろく}{月|がつ}', 'tháng 6', 'June'),
    w('{七|しち}{月|がつ}', 'tháng 7', 'July')
  ],
  [
    w('{一日|ついたち}', 'ngày mùng 1', 'the 1st (of the month)'),
    w('{二日|ふつか}', 'ngày mùng 2', 'the 2nd (of the month)'),
    w('{三|みっ}{日|か}', 'ngày mùng 3', 'the 3rd (of the month)'),
    w('{四|よっ}{日|か}', 'ngày mùng 4', 'the 4th (of the month)'),
    w('{五|いつ}{日|か}', 'ngày mùng 5', 'the 5th (of the month)'),
    w('{六|むい}{日|か}', 'ngày mùng 6', 'the 6th (of the month)'),
    w('{七|なの}{日|か}', 'ngày mùng 7', 'the 7th (of the month)')
  ]
];

const notesA = [
  b(
    'Số đếm phần lớn đọc theo âm ON dù đứng một mình (いち, に, さん), khác với điều đã học ở Bài 1 (chữ đứng một mình thường đọc theo âm KUN). Riêng 4 và 7 lại thường đọc theo âm KUN (よん, なな), kể cả khi ghép số lớn (học ở phần 2-B). Âm ON của hai số này (し, しち) chỉ dùng ở vài chỗ, như tên tháng và 7 giờ (しちじ).',
    "Numbers are mostly read with their ON reading even when they stand alone (いち, に, さん), unlike what you learned in Unit 1 (a kanji that stands alone usually has its KUN reading). Four and seven, though, are usually read with their KUN reading (よん, なな), also in bigger numbers (taught in section 2-B). Their ON readings (し, しち) are used only in a few places, such as the months and 7 o'clock (しちじ)."
  ),
  b(
    'Tên tháng là số + 月 (がつ). Tháng 4 đọc là しがつ, tháng 7 đọc là しちがつ, không dùng よん và なな.',
    'Japanese months have no names, only numbers: 一月 is "month 1", January. Each is a number + 月 (がつ). Watch out for 四月 (しがつ) and 七月 (しちがつ): they use し and しち, not よん and なな.'
  ),
  b(
    'Ngày mùng 1 đến mùng 10 không đọc bằng số thường (いち, に, さん) mà bằng cách đếm thuần Nhật (âm KUN). Từ mùng 2 đến mùng 10, chữ 日 đọc là か. Bạn đã gặp các ngày này ở bài 5 của khóa N5, ở đây bạn học cách viết chúng bằng kanji. Từ 二日 đến 十日 còn dùng để đếm số ngày: 二日 (ふつか) cũng là 2 ngày.',
    'The 1st to the 10th of the month are not read with the usual numbers (いち, に, さん) but with the native Japanese ones (KUN readings). From the 2nd to the 10th, 日 is read か. You met these dates in Lesson 5 of the N5 course. Here you learn to write them in kanji. The words from 二日 to 十日 also count days: 二日 (ふつか) is also two days.'
  ),
  b(
    '一日 (ついたち) có cách đọc riêng cho cả từ, không tách được theo từng chữ. Khi có nghĩa là một ngày (khoảng thời gian), 一日 đọc là いちにち. 二日 (ふつか) cũng nên nhớ cả từ: 二 chỉ đọc là ふつ trong từ này.',
    '一日 (ついたち) has a reading for the whole word that cannot be split between the two kanji. When it means "one day" as a length of time, 一日 is read いちにち. Learn 二日 (ふつか) as a whole word too: 二 is read ふつ only here.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: '{誕|たん}{生|じょう}{日|び}はいつですか？',
      meaning: b('Sinh nhật bạn là khi nào?', 'When is your birthday?')
    },
    {
      speaker: person('トム'),
      ja: '__{五|ご}{月|がつ}{三|みっ}{日|か}__です。',
      meaning: b('Ngày 3 tháng 5.', "It's May 3.")
    }
  ],
  [
    {
      ja: '__{七|しち}{月|がつ}{六|むい}{日|か}__に{家|か}{族|ぞく}と{新|しん}{幹|かん}{線|せん}で{東|とう}{京|きょう}へ{行|い}きました。',
      meaning: b(
        'Ngày 6 tháng 7 tôi đã cùng gia đình đi Tokyo bằng tàu Shinkansen.',
        'On July 6 I went to Tokyo by Shinkansen with my family.'
      )
    }
  ],
  [
    {
      ja: '{会|かい}{社|しゃ}は__{一|いち}{月|がつ}{一日|ついたち}__から__{三|みっ}{日|か}__まで{休|やす}みです。',
      meaning: b(
        'Công ty nghỉ từ ngày 1 đến ngày 3 tháng 1.',
        'The company is closed from January 1 to 3.'
      )
    }
  ],
  [
    {
      ja: '__{二|に}{月|がつ}{四|よっ}{日|か}__に{友|とも}{達|だち}と{京|きょう}{都|と}へ{行|い}きます。__{七|なの}{日|か}__に{帰|かえ}ります。',
      meaning: b(
        'Ngày 4 tháng 2 tôi đi Kyoto với một người bạn. Ngày 7 tôi về.',
        "On February 4 I'm going to Kyoto with a friend. I'm coming back on the 7th."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{今日|きょう}は{何|なん}{月|がつ}{何|なん}{日|にち}ですか？',
      meaning: b('Hôm nay là ngày mấy tháng mấy?', "What's the date today?")
    },
    {
      speaker: person('ミラー'),
      ja: '__{四|し}{月|がつ}{二日|ふつか}__です。',
      meaning: b('Ngày 2 tháng 4.', "It's April 2.")
    }
  ]
];

/** Page B: dates first, as on page A, then the big numbers and money. Each group has its notes. */
const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Số 8, 9, 10 và ngày tháng', 'The numbers 8, 9, 10 and dates'),
    words: [
      w('{八|はち}', 'tám', 'eight'),
      w('{九|きゅう}', 'chín', 'nine'),
      w('{十|じゅう}', 'mười', 'ten')
    ],
    notes: [
      b(
        'Số đứng sau 十 thì cộng vào: 十二 (じゅうに) là 12. Số đứng trước 十 thì nhân lên: 二十 (にじゅう) là 20, 五十 (ごじゅう) là 50.',
        'A number after 十 is added to it: 十二 (じゅうに) is 12. A number before 十 multiplies it: 二十 (にじゅう) is 20 and 五十 (ごじゅう) is 50.'
      ),
      b(
        'Số 9 có hai âm ON là きゅう và く. Khi đứng một mình hoặc ghép số lớn thì dùng きゅう: 九十 (きゅうじゅう). く dùng ở tháng 9 (くがつ) và 9 giờ: 九時 (くじ).',
        "Nine has two ON readings, きゅう and く. On its own and in bigger numbers it is きゅう: 九十 (きゅうじゅう). く is used in September (くがつ) and in 9 o'clock: 九時 (くじ)."
      ),
      b(
        'Chữ 時 (じ, giờ) chỉ cần đọc được, chưa cần viết.',
        `You only need to read 時 (じ, "o'clock"), not write it yet.`
      )
    ]
  },
  {
    words: [
      w('{八|はち}{月|がつ}', 'tháng 8', 'August'),
      w('{九|く}{月|がつ}', 'tháng 9', 'September'),
      w('{十|じゅう}{月|がつ}', 'tháng 10', 'October'),
      w('{十|じゅう}{一|いち}{月|がつ}', 'tháng 11', 'November'),
      w('{十|じゅう}{二|に}{月|がつ}', 'tháng 12', 'December')
    ]
  },
  {
    words: [
      w('{八|よう}{日|か}', 'ngày mùng 8', 'the 8th (of the month)'),
      w('{九|ここの}{日|か}', 'ngày mùng 9', 'the 9th (of the month)'),
      w('{十|とお}{日|か}', 'ngày mùng 10', 'the 10th (of the month)'),
      w('{十|じゅう}{四|よっ}{日|か}', 'ngày 14', 'the 14th (of the month)'),
      w('{二十日|はつか}', 'ngày 20', 'the 20th (of the month)'),
      w('{二|に}{十|じゅう}{四|よっ}{日|か}', 'ngày 24', 'the 24th (of the month)')
    ],
    notes: [
      b(
        'Từ ngày 11 trở đi đọc là số + にち: 十一日 (じゅういちにち). Riêng ngày 14 và 24 kết thúc bằng よっか, ngày 20 đọc là はつか.',
        'From the 11th on, the day is a number + にち: 十一日 (じゅういちにち). The exceptions are the 14th and the 24th, which end in よっか, and the 20th, which is はつか.'
      ),
      b(
        'Ở các ngày từ 11 trở đi, số 7 đọc là しち và số 9 đọc là く: 十七日 (じゅうしちにち, ngày 17), 十九日 (じゅうくにち, ngày 19). Mùng 7 và mùng 9 vẫn là なのか, ここのか.',
        'In the days from the 11th on, seven is しち and nine is く: 十七日 (じゅうしちにち, the 17th), 十九日 (じゅうくにち, the 19th). The 7th and the 9th are still なのか and ここのか.'
      ),
      b(
        'Tóm lại, chữ 日 trong ngày tháng đọc là か (mùng 2 đến mùng 10, ngày 14, 20, 24) hoặc にち (các ngày còn lại), riêng 一日 (ついたち) đọc cả từ. Trong 日曜日 (にちようび, chủ nhật), chữ 日 đầu đọc là にち, chữ 日 cuối đọc là び.',
        'To sum up, in a date 日 is か (the 2nd to the 10th, the 14th, 20th and 24th) or にち (the remaining days), except 一日 (ついたち), which is read as a whole word. In 日曜日 (にちようび, Sunday), the first 日 is にち and the last one is び.'
      ),
      b(
        'Dễ nhầm khi đọc: よっか (mùng 4) và ようか (mùng 8). ふつか (mùng 2) và はつか (ngày 20). みっか (mùng 3) và むいか (mùng 6). しがつ (tháng 4) và しちがつ (tháng 7).',
        'Easy to mix up when reading: よっか (the 4th) and ようか (the 8th). ふつか (the 2nd) and はつか (the 20th). みっか (the 3rd) and むいか (the 6th). しがつ (April) and しちがつ (July).'
      )
    ]
  },
  {
    title: b('Số lớn và giá tiền', 'Big numbers and prices'),
    // Hundreds next to thousands: a row shows where the two change their sound and where they do not.
    columns: [
      [
        w('{百|ひゃく}', 'một trăm', 'one hundred'),
        w('{三|さん}{百|びゃく}', 'ba trăm', 'three hundred'),
        w('{六|ろっ}{百|ぴゃく}', 'sáu trăm', 'six hundred'),
        w('{八|はっ}{百|ぴゃく}', 'tám trăm', 'eight hundred')
      ],
      [
        w('{千|せん}', 'một nghìn', 'one thousand'),
        w('{三|さん}{千|ぜん}', 'ba nghìn', 'three thousand'),
        w('{六|ろく}{千|せん}', 'sáu nghìn', 'six thousand'),
        w('{八|はっ}{千|せん}', 'tám nghìn', 'eight thousand')
      ]
    ],
    notes: [
      b(
        'Sau 三, 六 và 八, chữ 百 đổi âm đầu: さんびゃく, ろっぴゃく, はっぴゃく. Ở đây 六 và 八 cũng đọc gọn thành ろっ, はっ. Sau các số còn lại, 百 vẫn đọc là ひゃく: 二百 (にひゃく), 九百 (きゅうひゃく).',
        'After 三, 六 and 八, 百 changes its first sound: さんびゃく, ろっぴゃく, はっぴゃく. Here 六 and 八 change as well: they are shortened to ろっ and はっ. After the other numbers 百 stays ひゃく: 二百 (にひゃく), 九百 (きゅうひゃく).'
      ),
      b(
        'Chữ 千 chỉ đổi âm đầu khi đứng sau 三: 三千 (さんぜん). Trong 八千 thì 八 đọc gọn thành はっ, còn 千 giữ nguyên: はっせん. 六千 vẫn đọc là ろくせん.',
        '千 changes only after 三: 三千 (さんぜん). In 八千 it is 八 that is shortened to はっ and 千 stays the same: はっせん. 六千 is still ろくせん.'
      ),
      b(
        'Số 4 và 7 trước 百, 千 đọc là よん, なな: 四百 (よんひゃく), 七千 (ななせん).',
        'Before 百 and 千, four and seven are よん and なな: 四百 (よんひゃく), 七千 (ななせん).'
      )
    ]
  },
  {
    words: [
      w('{一|いち}{万|まん}', 'mười nghìn', 'ten thousand'),
      w('{十|じゅう}{万|まん}', 'một trăm nghìn', 'one hundred thousand'),
      w('{百|ひゃく}{万|まん}', 'một triệu', 'one million')
    ],
    notes: [
      b(
        'Một trăm và một nghìn chỉ nói 百, 千, không thêm 一. Mười nghìn thì phải nói 一万 (いちまん).',
        'One hundred and one thousand are just 百 and 千, with no 一. Ten thousand does need it: 一万 (いちまん).'
      ),
      b(
        'Tiếng Nhật đếm số lớn theo 万 (vạn, tức mười nghìn): 十万 (10 vạn) là một trăm nghìn, 百万 (100 vạn) là một triệu.',
        'English counts big numbers in thousands, but Japanese counts them in 万 (ten thousand): 十万 (ten 万) is one hundred thousand and 百万 (one hundred 万) is one million.'
      ),
      b(
        'Trước 万, số 4 và 7 cũng đọc là よん, なな: 四万 (よんまん), 七万 (ななまん).',
        'Before 万 too, four and seven are よん and なな: 四万 (よんまん), 七万 (ななまん).'
      )
    ]
  },
  {
    words: [
      w('{十|じゅう}{円|えん}', '10 yên', '10 yen'),
      w('{百|ひゃく}{円|えん}', '100 yên', '100 yen'),
      w('{千|せん}{円|えん}', '1.000 yên', '1,000 yen'),
      w('{一|いち}{万|まん}{円|えん}', '10.000 yên', '10,000 yen')
    ],
    notes: [
      b(
        '4 yên đọc là よえん, không đọc よんえん. 7 yên và 9 yên vẫn là ななえん, きゅうえん.',
        'Four yen is よえん, not よんえん. Seven yen and nine yen are still ななえん and きゅうえん.'
      ),
      b(
        'Tóm tắt cách đọc số 4: よん khi đứng một mình và trong số lớn, し ở tháng 4 (しがつ), よっ ở mùng 4, ngày 14, 24 (よっか), よ ở 4 giờ (よじ) và 4 yên (よえん).',
        "To sum up the readings of four: よん on its own and in bigger numbers, し in April (しがつ), よっ in the 4th, 14th and 24th (よっか), and よ in 4 o'clock (よじ) and 4 yen (よえん)."
      )
    ]
  }
];

/** Under the writing table of page B: kanji that look alike, Unit 1 included. */
const lookAlikes = [
  b(
    'Dễ nhầm: 十 (mười) chỉ có hai nét. 千 (nghìn) có thêm nét xiên ngắn ở trên. 土 (đất, Bài 1) có thêm nét ngang dài ở dưới.',
    'Easy to mix up: 十 (ten) has only two strokes. 千 (thousand) adds a short slanted stroke on top. 土 (earth, Unit 1) adds a long line at the bottom.'
  ),
  b(
    '円 (yên) và 月 (tháng) đều hở đáy. 円 có một nét dọc ngắn và một nét ngang ở giữa, 月 có hai nét ngang bên trong. 日 (ngày) và 田 (ruộng) đóng kín đáy.',
    '円 (yen) and 月 (month) are both open at the bottom. 円 has a short vertical line and one horizontal line in the middle, 月 has two horizontal lines inside. 日 (day) and 田 (rice field) are closed at the bottom.'
  ),
  b(
    '百 (trăm) là chữ 日 thêm 一 và một nét xiên ngắn ở trên.',
    '百 (hundred) is 日 with 一 and a short slanted stroke on top.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マリア'),
      ja: 'この{時計|とけい}はいくらですか？',
      meaning: b('Cái đồng hồ này giá bao nhiêu?', 'How much is this watch?')
    },
    {
      speaker: man('店員'),
      ja: '__{八|はっ}{千|せん}{円|えん}__です。',
      meaning: b('8.000 yên.', "It's 8,000 yen.")
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'すみません、このノートはいくらですか？',
      meaning: b('Xin lỗi, quyển vở này giá bao nhiêu?', 'Excuse me, how much is this notebook?')
    },
    {
      speaker: man('店員'),
      ja: '__{三|さん}{百|びゃく}{円|えん}__です。',
      meaning: b('300 yên.', "It's 300 yen.")
    }
  ],
  [
    {
      ja: '__{八|はち}{月|がつ}{九|ここの}{日|か}__から__{二十日|はつか}__まで{国|くに}へ{帰|かえ}ります。',
      meaning: b(
        'Tôi về nước từ ngày 9 đến ngày 20 tháng 8.',
        "I'm going back to my country from August 9 to 20."
      )
    }
  ],
  [
    {
      ja: '{試|し}{験|けん}は__{十|じゅう}{月|がつ}{十|とお}{日|か}__です。__{九|く}{時|じ}__からです。',
      meaning: b(
        'Kỳ thi diễn ra vào ngày 10 tháng 10. Bắt đầu lúc 9 giờ.',
        "The exam is on October 10. It starts at 9 o'clock."
      )
    }
  ],
  [
    {
      speaker: woman('店員'),
      ja: 'このかばんは__{一|いち}{万|まん}{六|ろく}{千|せん}{円|えん}__です。',
      meaning: b('Cái cặp này giá 16.000 yên.', 'This bag is 16,000 yen.')
    },
    {
      speaker: person('ミラー'),
      ja: 'じゃ、それをください。',
      meaning: b('Vậy cho tôi cái đó.', "Then I'll take it.")
    }
  ]
];

/** 36,825 has every place; 150,300 has places that are 0 and a two-digit number before 万. */
const placeTables: PlaceTable<Bilingual>[] = [
  {
    rows: [
      place('万', '30.000', '30,000', '三万', 'さんまん'),
      place('千', '6.000', '6,000', '六千', 'ろくせん'),
      place('百', '800', '800', '八百', 'はっぴゃく'),
      place('十', '20', '20', '二十', 'にじゅう'),
      place('一', '5', '5', '五', 'ご')
    ],
    total: w(
      '{三|さん}{万|まん}{六|ろく}{千|せん}{八|はっ}{百|ぴゃく}{二|に}{十|じゅう}{五|ご}',
      '36.825',
      '36,825'
    )
  },
  {
    rows: [
      place('万', '150.000', '150,000', '十五万', 'じゅうごまん'),
      place('千', '0', '0'),
      place('百', '300', '300', '三百', 'さんびゃく'),
      place('十', '0', '0'),
      place('一', '0', '0')
    ],
    total: w('{十|じゅう}{五|ご}{万|まん}{三|さん}{百|びゃく}', '150.300', '150,300')
  }
];

const dateQuestions: WordQuestion<Bilingual>[] = [
  {
    ja: '__五月五日__',
    meaning: b('Ngày Thiếu nhi ở Nhật.', "Children's Day in Japan."),
    choices: ['ごがつごにち', 'ごがついつか', 'ごがつむいか'],
    answer: 'ごがついつか',
    word: w('{五|ご}{月|がつ}{五|いつ}{日|か}', 'ngày 5 tháng 5', 'May 5')
  },
  {
    ja: '__七月七日__',
    meaning: b('Lễ Thất tịch (Tanabata) ở Nhật.', 'The Star Festival (Tanabata) in Japan.'),
    choices: ['なながつなのか', 'しちがつなのか', 'しちがつななにち'],
    answer: 'しちがつなのか',
    word: w('{七|しち}{月|がつ}{七|なの}{日|か}', 'ngày 7 tháng 7', 'July 7')
  },
  {
    ja: '__一月一日__',
    meaning: b('Ngày đầu năm mới.', "New Year's Day."),
    choices: ['いちがつついたち', 'いちがついちにち', 'いちがつふつか'],
    answer: 'いちがつついたち',
    word: w('{一|いち}{月|がつ}{一日|ついたち}', 'ngày 1 tháng 1', 'January 1')
  },
  {
    ja: '__三月十四日__',
    meaning: b(
      'Valentine Trắng (White Day), ngày tặng quà đáp lễ cho người đã tặng mình hôm Valentine.',
      "White Day, when people give gifts in return for the ones they got on Valentine's Day."
    ),
    choices: ['さんがつじゅうよんにち', 'さんがつじゅうよっか', 'みっがつじゅうよっか'],
    answer: 'さんがつじゅうよっか',
    word: w('{三|さん}{月|がつ}{十|じゅう}{四|よっ}{日|か}', 'ngày 14 tháng 3', 'March 14')
  },
  {
    ja: '__十二月二十四日__',
    meaning: b('Đêm Giáng sinh.', 'Christmas Eve.'),
    choices: ['じゅうにがつにじゅうよっか', 'じゅうにがつはつか', 'じゅうにがつにじゅうよんにち'],
    answer: 'じゅうにがつにじゅうよっか',
    word: w(
      '{十|じゅう}{二|に}{月|がつ}{二|に}{十|じゅう}{四|よっ}{日|か}',
      'ngày 24 tháng 12',
      'December 24'
    )
  }
];

const menuQuestions: WordQuestion<Bilingual>[] = [
  {
    ja: 'コーヒーはいくらですか？',
    meaning: b('Cà phê giá bao nhiêu?', 'How much is the coffee?'),
    choices: ['よんひゃくえん', 'しひゃくえん', 'さんびゃくえん'],
    answer: 'よんひゃくえん',
    word: w('{四|よん}{百|ひゃく}{円|えん}', '400 yên', '400 yen')
  },
  {
    ja: 'サンドイッチはいくらですか？',
    meaning: b('Bánh sandwich giá bao nhiêu?', 'How much is the sandwich?'),
    choices: ['ろくひゃくえん', 'はっぴゃくえん', 'ろっぴゃくえん'],
    answer: 'ろっぴゃくえん',
    word: w('{六|ろっ}{百|ぴゃく}{円|えん}', '600 yên', '600 yen')
  },
  {
    ja: 'ジュースはいくらですか？',
    meaning: b('Nước hoa quả giá bao nhiêu?', 'How much is the juice?'),
    choices: ['さんひゃくえん', 'さんびゃくえん', 'さんぴゃくえん'],
    answer: 'さんびゃくえん',
    word: w('{三|さん}{百|びゃく}{円|えん}', '300 yên', '300 yen')
  },
  {
    ja: 'カレーはいくらですか？',
    meaning: b('Cà ri giá bao nhiêu?', 'How much is the curry?'),
    choices: ['はっぴゃくえん', 'はちひゃくえん', 'ろっぴゃくえん'],
    answer: 'はっぴゃくえん',
    word: w('{八|はっ}{百|ぴゃく}{円|えん}', '800 yên', '800 yen')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{銀|ぎん}{行|こう}は__四日__から{休|やす}みです。',
    meaning: b('Ngân hàng nghỉ từ ngày mùng 4.', 'The bank is closed from the 4th.'),
    choices: ['よっか', 'ようか', 'よんにち'],
    answer: 'よっか',
    word: w('{四|よっ}{日|か}', 'ngày mùng 4', 'the 4th (of the month)')
  },
  {
    ja: '__八日__に{病|びょう}{院|いん}へ{行|い}きます。',
    meaning: b('Ngày mùng 8 tôi đi bệnh viện.', "I'm going to the hospital on the 8th."),
    choices: ['よっか', 'はちにち', 'ようか'],
    answer: 'ようか',
    word: w('{八|よう}{日|か}', 'ngày mùng 8', 'the 8th (of the month)')
  },
  {
    ja: '__九月二十日__に{国|くに}へ{帰|かえ}ります。',
    meaning: b('Ngày 20 tháng 9 tôi về nước.', "I'm going back to my country on September 20."),
    choices: ['きゅうがつはつか', 'くがつはつか', 'くがつにじゅうにち'],
    answer: 'くがつはつか',
    word: w('{九|く}{月|がつ}{二十日|はつか}', 'ngày 20 tháng 9', 'September 20')
  },
  {
    ja: 'この{辞|じ}{書|しょ}は__三千六百円__です。',
    meaning: b('Quyển từ điển này giá 3.600 yên.', 'This dictionary is 3,600 yen.'),
    choices: ['さんせんろくひゃくえん', 'さんぜんろっぴゃくえん', 'さんぜんろくびゃくえん'],
    answer: 'さんぜんろっぴゃくえん',
    word: w('{三|さん}{千|ぜん}{六|ろっ}{百|ぴゃく}{円|えん}', '3.600 yên', '3,600 yen')
  },
  {
    ja: 'このカメラは__七万円__です。',
    meaning: b('Cái máy ảnh này giá 70.000 yên.', 'This camera is 70,000 yen.'),
    choices: ['しちまんえん', 'ななまんえん', 'ななせんえん'],
    answer: 'ななまんえん',
    word: w('{七|なな}{万|まん}{円|えん}', '70.000 yên', '70,000 yen')
  },
  {
    ja: 'この{靴|くつ}は__六千九百円__です。',
    meaning: b('Đôi giày này giá 6.900 yên.', 'These shoes are 6,900 yen.'),
    choices: ['ろっせんきゅうひゃくえん', 'ろくせんくひゃくえん', 'ろくせんきゅうひゃくえん'],
    answer: 'ろくせんきゅうひゃくえん',
    word: w('{六|ろく}{千|せん}{九|きゅう}{百|ひゃく}{円|えん}', '6.900 yên', '6,900 yen')
  },
  {
    ja: '{今日|きょう}は__十五日__です。',
    meaning: b('Hôm nay là ngày 15.', 'Today is the 15th.'),
    choices: ['じゅういつか', 'じゅうごにち', 'とおごにち'],
    answer: 'じゅうごにち',
    word: w('{十|じゅう}{五|ご}{日|にち}', 'ngày 15', 'the 15th (of the month)')
  },
  {
    ja: '{休|やす}みは__十七日__までです。',
    meaning: b('Kỳ nghỉ kéo dài đến ngày 17.', 'The vacation lasts until the 17th.'),
    choices: ['じゅうななにち', 'じゅうしちにち', 'じゅうなのか'],
    answer: 'じゅうしちにち',
    word: w('{十|じゅう}{七|しち}{日|にち}', 'ngày 17', 'the 17th (of the month)')
  },
  {
    ja: 'これは__四円__です。',
    meaning: b('Cái này giá 4 yên.', 'This is 4 yen.'),
    choices: ['よんえん', 'しえん', 'よえん'],
    answer: 'よえん',
    word: w('{四|よ}{円|えん}', '4 yên', '4 yen')
  },
  {
    ja: 'このテレビは__十二万八千五百円__です。',
    meaning: b('Cái tivi này giá 128.500 yên.', 'This TV is 128,500 yen.'),
    choices: [
      'じゅうにまんはちせんごひゃくえん',
      'じゅうにまんはっせんごひゃくえん',
      'ひゃくにじゅうはっせんごひゃくえん'
    ],
    answer: 'じゅうにまんはっせんごひゃくえん',
    word: w(
      '{十|じゅう}{二|に}{万|まん}{八|はっ}{千|せん}{五|ご}{百|ひゃく}{円|えん}',
      '128.500 yên',
      '128,500 yen'
    )
  }
];

/** The wrong choices are kanji that look like the answer or sit next to it. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'し',
    after: '{月|がつ}',
    choices: ['七', '四', '九', '十'],
    answer: '四',
    word: w('{四|し}{月|がつ}', 'tháng 4', 'April')
  },
  {
    reading: 'とお',
    after: '{日|か}',
    choices: ['千', '土', '十', '七'],
    answer: '十',
    word: w('{十|とお}{日|か}', 'ngày mùng 10', 'the 10th (of the month)')
  },
  {
    reading: 'むい',
    after: '{日|か}',
    choices: ['八', '六', '五', '九'],
    answer: '六',
    word: w('{六|むい}{日|か}', 'ngày mùng 6', 'the 6th (of the month)')
  },
  {
    reading: 'せんえん',
    after: '',
    choices: ['千円', '十円', '一千円', '万円'],
    answer: '千円',
    word: w('{千|せん}{円|えん}', '1.000 yên', '1,000 yen')
  },
  {
    reading: 'いちまんえん',
    after: '',
    choices: ['万円', '十万円', '一万円', '千円'],
    answer: '一万円',
    word: w('{一|いち}{万|まん}{円|えん}', '10.000 yên', '10,000 yen')
  }
];

const meaningChoice = {
  hundred: b('một trăm', 'one hundred'),
  thousand: b('một nghìn', 'one thousand'),
  tenThousand: b('vạn (mười nghìn)', 'ten thousand'),
  yen: b('yên (tiền Nhật)', 'yen (Japanese money)'),
  ten: b('mười', 'ten'),
  seven: b('bảy', 'seven'),
  nine: b('chín', 'nine'),
  six: b('sáu', 'six'),
  eight: b('tám', 'eight'),
  four: b('bốn', 'four')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '千',
    choices: [
      meaningChoice.ten,
      meaningChoice.hundred,
      meaningChoice.thousand,
      meaningChoice.tenThousand
    ],
    answer: meaningChoice.thousand,
    word: w('{千|せん}', 'một nghìn', 'one thousand')
  },
  {
    kanji: '万',
    choices: [
      meaningChoice.tenThousand,
      meaningChoice.thousand,
      meaningChoice.yen,
      meaningChoice.hundred
    ],
    answer: meaningChoice.tenThousand,
    word: w('{万|まん}', 'vạn (mười nghìn)', 'ten thousand')
  },
  {
    kanji: '九',
    choices: [meaningChoice.seven, meaningChoice.nine, meaningChoice.six, meaningChoice.eight],
    answer: meaningChoice.nine,
    word: w('{九|きゅう}', 'chín', 'nine')
  },
  {
    kanji: '百',
    choices: [meaningChoice.thousand, meaningChoice.ten, meaningChoice.yen, meaningChoice.hundred],
    answer: meaningChoice.hundred,
    word: w('{百|ひゃく}', 'một trăm', 'one hundred')
  },
  {
    kanji: '六',
    choices: [meaningChoice.eight, meaningChoice.six, meaningChoice.four, meaningChoice.nine],
    answer: meaningChoice.six,
    word: w('{六|ろく}', 'sáu', 'six')
  },
  {
    kanji: '円',
    choices: [
      meaningChoice.yen,
      meaningChoice.hundred,
      meaningChoice.tenThousand,
      meaningChoice.ten
    ],
    answer: meaningChoice.yen,
    word: w('{円|えん}', 'yên (tiền Nhật)', 'yen (Japanese money)')
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '一',
    hanViet: 'NHẤT',
    meanings: [b('một', 'one')],
    kun: ['ひと'],
    on: ['いち'],
    words: [
      w('{一|いち}{月|がつ}', 'tháng 1', 'January'),
      w('{一日|ついたち}', 'ngày mùng 1', 'the 1st (of the month)'),
      w('{一|いち}{万|まん}', 'mười nghìn', 'ten thousand'),
      w('{一|いち}{日|にち}', 'một ngày', 'one day')
    ],
    extraWords: [
      w('{一|ひと}つ', 'một cái', 'one (thing)'),
      w('{一人|ひとり}', 'một người', 'one person')
    ],
    note: b(
      '一日 đọc là ついたち khi có nghĩa là ngày mùng 1, đọc là いちにち khi có nghĩa là một ngày (khoảng thời gian).',
      '一日 is read ついたち when it means the 1st of the month and いちにち when it means "one day" (a length of time).'
    )
  },
  {
    char: '二',
    hanViet: 'NHỊ',
    meanings: [b('hai', 'two')],
    kun: ['ふた'],
    on: ['に'],
    words: [
      w('{二|に}{月|がつ}', 'tháng 2', 'February'),
      w('{二日|ふつか}', 'ngày mùng 2', 'the 2nd (of the month)'),
      w('{二十日|はつか}', 'ngày 20', 'the 20th (of the month)')
    ],
    extraWords: [
      w('{二|ふた}つ', 'hai cái', 'two (things)'),
      w('{二人|ふたり}', 'hai người', 'two people')
    ],
    note: b(
      '二日 (ふつか) và 二十日 (はつか) có cách đọc riêng, hãy nhớ cả từ.',
      '二日 (ふつか) and 二十日 (はつか) have readings of their own: learn each as a whole word.'
    )
  },
  {
    char: '三',
    hanViet: 'TAM',
    meanings: [b('ba', 'three')],
    kun: ['みっ'],
    on: ['さん'],
    words: [
      w('{三|さん}{月|がつ}', 'tháng 3', 'March'),
      w('{三|みっ}{日|か}', 'ngày mùng 3', 'the 3rd (of the month)'),
      w('{三|さん}{百|びゃく}', 'ba trăm', 'three hundred'),
      w('{三|さん}{千|ぜん}', 'ba nghìn', 'three thousand')
    ],
    extraWords: [w('{三|みっ}つ', 'ba cái', 'three (things)')]
  },
  {
    char: '四',
    hanViet: 'TỨ',
    meanings: [b('bốn', 'four')],
    kun: ['よん', 'よっ', 'よ'],
    on: ['し'],
    words: [
      w('{四|し}{月|がつ}', 'tháng 4', 'April'),
      w('{四|よっ}{日|か}', 'ngày mùng 4', 'the 4th (of the month)'),
      w('{四|よん}{百|ひゃく}', 'bốn trăm', 'four hundred'),
      w('{四|よ}{時|じ}', '4 giờ', "4 o'clock")
    ],
    extraWords: [w('{四|よっ}つ', 'bốn cái', 'four (things)')]
  },
  {
    char: '五',
    hanViet: 'NGŨ',
    meanings: [b('năm (số 5)', 'five')],
    kun: ['いつ'],
    on: ['ご'],
    words: [
      w('{五|ご}{月|がつ}', 'tháng 5', 'May'),
      w('{五|いつ}{日|か}', 'ngày mùng 5', 'the 5th (of the month)'),
      w('{五|ご}{千|せん}', 'năm nghìn', 'five thousand')
    ],
    extraWords: [w('{五|いつ}つ', 'năm cái', 'five (things)')]
  },
  {
    char: '六',
    hanViet: 'LỤC',
    meanings: [b('sáu', 'six')],
    kun: ['むい', 'むっ'],
    on: ['ろく', 'ろっ'],
    words: [
      w('{六|ろく}{月|がつ}', 'tháng 6', 'June'),
      w('{六|むい}{日|か}', 'ngày mùng 6', 'the 6th (of the month)'),
      w('{六|ろっ}{百|ぴゃく}', 'sáu trăm', 'six hundred')
    ],
    extraWords: [w('{六|むっ}つ', 'sáu cái', 'six (things)')]
  },
  {
    char: '七',
    hanViet: 'THẤT',
    meanings: [b('bảy', 'seven')],
    kun: ['なな', 'なの'],
    on: ['しち'],
    words: [
      w('{七|しち}{月|がつ}', 'tháng 7', 'July'),
      w('{七|なの}{日|か}', 'ngày mùng 7', 'the 7th (of the month)'),
      w('{七|なな}{百|ひゃく}', 'bảy trăm', 'seven hundred'),
      w('{七|しち}{時|じ}', '7 giờ', "7 o'clock")
    ],
    extraWords: [w('{七|なな}つ', 'bảy cái', 'seven (things)')]
  },
  {
    char: '八',
    hanViet: 'BÁT',
    meanings: [b('tám', 'eight')],
    kun: ['よう', 'やっ'],
    on: ['はち', 'はっ'],
    words: [
      w('{八|はち}{月|がつ}', 'tháng 8', 'August'),
      w('{八|よう}{日|か}', 'ngày mùng 8', 'the 8th (of the month)'),
      w('{八|はっ}{百|ぴゃく}', 'tám trăm', 'eight hundred'),
      w('{八|はっ}{千|せん}', 'tám nghìn', 'eight thousand')
    ],
    extraWords: [w('{八|やっ}つ', 'tám cái', 'eight (things)')]
  },
  {
    char: '九',
    hanViet: 'CỬU',
    meanings: [b('chín', 'nine')],
    kun: ['ここの'],
    on: ['きゅう', 'く'],
    words: [
      w('{九|く}{月|がつ}', 'tháng 9', 'September'),
      w('{九|ここの}{日|か}', 'ngày mùng 9', 'the 9th (of the month)'),
      w('{九|きゅう}{百|ひゃく}', 'chín trăm', 'nine hundred'),
      w('{九|く}{時|じ}', '9 giờ', "9 o'clock")
    ],
    extraWords: [w('{九|ここの}つ', 'chín cái', 'nine (things)')]
  },
  {
    char: '十',
    hanViet: 'THẬP',
    meanings: [b('mười', 'ten')],
    kun: ['とお'],
    on: ['じゅう'],
    words: [
      w('{十|じゅう}{月|がつ}', 'tháng 10', 'October'),
      w('{十|とお}{日|か}', 'ngày mùng 10', 'the 10th (of the month)'),
      w('{十|じゅう}{円|えん}', '10 yên', '10 yen')
    ],
    extraWords: [w('{十|とお}', 'mười cái', 'ten (things)')],
    note: b(
      'Một đến chín cái có つ ở cuối (一つ, 二つ, ...), riêng mười cái là とお, không thêm つ.',
      'One to nine things end in つ (一つ, 二つ, ...), but ten things is just とお, with no つ.'
    )
  },
  {
    char: '百',
    hanViet: 'BÁCH',
    meanings: [b('một trăm', 'one hundred')],
    kun: [],
    on: ['ひゃく', 'びゃく', 'ぴゃく'],
    words: [
      w('{百|ひゃく}{円|えん}', '100 yên', '100 yen'),
      w('{三|さん}{百|びゃく}', 'ba trăm', 'three hundred'),
      w('{六|ろっ}{百|ぴゃく}', 'sáu trăm', 'six hundred')
    ]
  },
  {
    char: '千',
    hanViet: 'THIÊN',
    meanings: [b('một nghìn', 'one thousand')],
    kun: [],
    on: ['せん', 'ぜん'],
    words: [
      w('{千|せん}{円|えん}', '1.000 yên', '1,000 yen'),
      w('{三|さん}{千|ぜん}', 'ba nghìn', 'three thousand'),
      w('{八|はっ}{千|せん}', 'tám nghìn', 'eight thousand')
    ]
  },
  {
    char: '万',
    hanViet: 'VẠN',
    meanings: [b('vạn (mười nghìn)', 'ten thousand')],
    kun: [],
    on: ['まん'],
    words: [
      w('{一|いち}{万|まん}{円|えん}', '10.000 yên', '10,000 yen'),
      w('{十|じゅう}{万|まん}{円|えん}', '100.000 yên', '100,000 yen'),
      w('{百|ひゃく}{万|まん}{円|えん}', '1.000.000 yên', '1,000,000 yen')
    ]
  },
  {
    char: '円',
    hanViet: 'VIÊN',
    meanings: [b('yên (tiền Nhật)', 'yen (Japanese money)'), b('tròn', 'round')],
    kun: ['まる'],
    on: ['えん'],
    words: [
      w('{百|ひゃく}{円|えん}', '100 yên', '100 yen'),
      w('{千|せん}{円|えん}', '1.000 yên', '1,000 yen')
    ],
    extraWords: [w('{円|まる}い', 'tròn', 'round')]
  }
];

const unit2Content: Unit2Content<Bilingual> = {
  labels,
  menu,
  notice,
  coins,
  columnsA,
  notesA,
  usageA,
  groupsB,
  lookAlikes,
  usageB,
  placeTables,
  dateQuestions,
  menuQuestions,
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. English has no Hán-Việt (per the user's choice). */
export function getUnit2Content(locale: Locale): Unit2Content {
  const content = inLocale(unit2Content, locale);

  return locale === 'vi'
    ? content
    : {
        ...content,
        lookup: content.lookup.map((entry) => ({
          ...entry,
          hanViet: undefined
        }))
      };
}
