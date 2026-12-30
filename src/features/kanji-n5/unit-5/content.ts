import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import type { KanjiQuestion, MeaningQuestion } from '@/features/kanji-n5/questions.ts';
import {
  b,
  taskHint,
  unitContentIn,
  w,
  type SummaryTable,
  type TaskQuestion,
  type UnitContent,
  type WordQuestion
} from '@/features/kanji-n5/unit-content.ts';
import { man, person } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';

/** Unit 5: going and coming, last and next, trains and cars. Written for this page only. */

/** What the opening picture says. */
export type Unit5Picture<T = string> = {
  sceneCaption: T;
  yearsCaption: T;
  openingNote: T;
  /** What the calendar of the first task shows, for a screen reader. */
  calendarLabel: T;
  /** The words of the street scene, listed under it. */
  scene: SceneWord<T>[];
  years: YearCard<T>[];
};

export type Unit5Content<T = string> = UnitContent<T> & { picture: Unit5Picture<T> };

export type SceneWord<T = string> = { word: string; meaning: T };

/** `fromNow`: how many years from the reader's year, which the card shows. */
export type YearCard<T = string> = { word: string; fromNow: number; meaning: T };

const words = {
  go: w('{行|い}きます', 'đi', 'to go'),
  come: w('{来|き}ます', 'đến, tới (nơi người nói đang ở)', 'to come (to where the speaker is)'),
  bank: w('{銀|ぎん}{行|こう}', 'ngân hàng', 'bank'),
  school: w('{学|がっ}{校|こう}', 'trường học', 'school'),
  lastWeek: w('{先|せん}{週|しゅう}', 'tuần trước', 'last week'),
  thisWeek: w('{今|こん}{週|しゅう}', 'tuần này', 'this week'),
  nextWeek: w('{来|らい}{週|しゅう}', 'tuần sau', 'next week'),
  lastMonth: w('{先|せん}{月|げつ}', 'tháng trước', 'last month'),
  nextMonth: w('{来|らい}{月|げつ}', 'tháng sau', 'next month'),
  lastYear: w('{去|きょ}{年|ねん}', 'năm ngoái', 'last year'),
  thisYear: w('{今年|ことし}', 'năm nay', 'this year'),
  nextYear: w('{来|らい}{年|ねん}', 'sang năm', 'next year'),
  everyYear: w('{毎|まい}{年|とし}', 'mỗi năm', 'every year'),
  station: w('{駅|えき}', 'ga, nhà ga', 'train station'),
  tokyoStation: w('{東|とう}{京|きょう}{駅|えき}', 'ga Tokyo', 'Tokyo Station'),
  train: w('{電|でん}{車|しゃ}', 'tàu điện', 'train'),
  bicycle: w('{自|じ}{転|てん}{車|しゃ}', 'xe đạp', 'bicycle'),
  car: w('{車|くるま}', 'xe hơi', 'car')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Đi và đến', 'Going and coming'),
    words: [words.go, words.come, words.bank, words.school],
    notes: [
      b(
        'Chữ 行 đọc là い trong 行きます. Trong 銀行 (ぎんこう) nó đọc là こう. Chữ 銀 (ぎん) chỉ cần đọc được, chưa cần viết.',
        '行 is read い in 行きます and こう in 銀行 (ぎんこう). You only need to read 銀 (ぎん), not write it yet.'
      ),
      b(
        'Chữ 来 trong 来ます đọc là き. 行きます là đi đến một nơi khác, 来ます là đến nơi người nói đang ở.',
        '来 is read き in 来ます. 行きます is to go somewhere else, 来ます is to come to where the speaker is.'
      ),
      b(
        'Chữ 校 (こう) là trường học, có chữ 木 (cây, Bài 1) ở bên trái. Trong 学校 (がっこう), chữ 学 đọc gọn thành がっ như ở Bài 3.',
        '校 (こう) is a school and has 木 (tree, Unit 1) on the left. In 学校 (がっこう), 学 is shortened to がっ, as in Unit 3.'
      )
    ]
  },
  {
    title: b('Tuần, tháng, năm', 'Weeks, months and years'),
    words: [words.lastWeek, words.thisWeek, words.nextWeek],
    notes: [
      b(
        'Đặt trước chữ chỉ thời gian, 来 nghĩa là "sắp đến" và đọc là らい: 来週 (らいしゅう) là tuần sau.',
        'In front of a word for time, 来 means "coming up" and is read らい: 来週 (らいしゅう) is next week.'
      ),
      b(
        'Chữ 週 (しゅう) là tuần. Muốn nói tuần nào thì chỉ cần đổi chữ đứng trước: 先 (trước), 今 (này), 来 (sau).',
        '週 (しゅう) is a week. To say which week, change the kanji in front of it: 先 (last), 今 (this) or 来 (next).'
      )
    ]
  },
  {
    words: [words.nextMonth, words.lastYear, words.thisYear, words.nextYear],
    notes: [
      b(
        'Năm ngoái là 去年 (きょねん), không ghép với 先 như tuần trước và tháng trước. Chữ 去 (きょ) nghĩa là đã qua, ở trình độ này chỉ gặp trong từ 去年.',
        'Last year is 去年 (きょねん), not a word with 先 like last week and last month. 去 (きょ) means "gone by". At this level you only meet it in 去年.'
      ),
      b(
        'Chữ 年 đọc là ねん trong 去年, 来年 và sau con số: ５年 (ごねん). Trong 毎年 (まいとし) nó đọc là とし. Còn 今年 (ことし) thì nhớ cách đọc của cả từ.',
        '年 is read ねん in 去年 and 来年 and after a number: ５年 (ごねん). In 毎年 (まいとし) it is read とし. As for 今年 (ことし), learn the reading of the whole word.'
      )
    ]
  }
];

const timeTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: trước, này và sau', 'Summary: last, this and next'),
  columns: [b('Nghĩa', 'Time'), b('trước', 'last'), b('này', 'this'), b('sau', 'next')],
  rows: [
    [
      b('tuần', 'week'),
      { ja: '{先|せん}{週|しゅう}' },
      { ja: '{今|こん}{週|しゅう}' },
      { ja: '{来|らい}{週|しゅう}' }
    ],
    [
      b('tháng', 'month'),
      { ja: '{先|せん}{月|げつ}' },
      { ja: '{今|こん}{月|げつ}' },
      { ja: '{来|らい}{月|げつ}' }
    ],
    [
      b('năm', 'year'),
      { ja: '{去|きょ}{年|ねん}' },
      { ja: '{今年|ことし}' },
      { ja: '{来|らい}{年|ねん}' }
    ]
  ],
  notes: [
    b(
      'Chỉ có hai ô ở dòng cuối (năm) là khác quy tắc: 去年 dùng chữ 去, và 今年 đọc là ことし.',
      'The two odd ones out are both in the row for years: 去年 uses 去, and 今年 is read ことし.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 行 và 後 (sau, Bài 4) có phần bên trái giống hệt nhau, gồm hai nét xiên và một nét dọc. Bên phải 行 chỉ có hai nét ngang và một nét móc.',
    'Easy to mix up: 行 and 後 (after, Unit 4) have the same left part, two slanted strokes and a vertical one. The right side of 行 is only two horizontal lines and a hook.'
  ),
  b(
    '行 và 何 (gì, Bài 4): bên trái 行 có hai nét xiên, bên trái 何 chỉ có một.',
    '行 and 何 (what, Unit 4): the left side of 行 has two slanted strokes, that of 何 only one.'
  ),
  b(
    '来 và 木 (cây, Bài 1): 来 có hai nét ngang, ở giữa hai nét đó là hai nét chấm. 木 chỉ có một nét ngang.',
    '来 and 木 (tree, Unit 1): 来 has two horizontal lines with two dots between them. 木 has only one horizontal line.'
  ),
  b(
    '年 và 午 (giữa trưa, Bài 4) mở đầu giống nhau. 年 có ba nét ngang và một nét dọc ngắn ở bên trái, 午 chỉ có hai nét ngang.',
    '年 and 午 (noon, Unit 4) start the same way. 年 has three horizontal lines and a short vertical one on the left, 午 has only two horizontal lines.'
  ),
  b(
    '去 và 会 (gặp, Bài 3) đều kết thúc bằng một nét gập và một nét chấm. Phía trên của 去 là chữ 土 (đất, Bài 1), phía trên của 会 là mái nhọn.',
    '去 and 会 (meet, Unit 3) both end in a bent stroke and a dot. The top of 去 is 土 (earth, Unit 1), the top of 会 is a pointed roof.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マイ'),
      ja: 'アレックスさんは__{今年|ことし}__、{日|に}{本|ほん}へ__{来|き}ました__か？',
      meaning: b('Anh Alex, anh đến Nhật năm nay à?', 'Did you come to Japan this year, Alex?')
    },
    {
      speaker: person('アレックス'),
      ja: 'いいえ、__{去|きょ}{年|ねん}__の{４月|しがつ}に__{来|き}ました__。',
      meaning: b('Không, tôi đến vào tháng 4 năm ngoái.', 'No, I came in April last year.')
    }
  ],
  [
    {
      ja: '__{先|せん}{週|しゅう}__、__{学|がっ}{校|こう}__へ__{行|い}きませんでした__。__{今|こん}{週|しゅう}__は{毎|まい}{日|にち}__{行|い}きます__。',
      meaning: b(
        'Tuần trước tôi không đi học. Tuần này ngày nào tôi cũng đi.',
        "I didn't go to school last week. This week I'm going every day."
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '__{来|らい}{月|げつ}__の{休|やす}みに、どこへ__{行|い}きます__か？',
      meaning: b(
        'Kỳ nghỉ tháng sau anh đi đâu?',
        'Where are you going on your vacation next month?'
      )
    },
    {
      speaker: person('ワン'),
      ja: '{家|か}{族|ぞく}と{中|ちゅう}{国|ごく}へ__{行|い}きます__。',
      meaning: b('Tôi đi Trung Quốc với gia đình.', "I'm going to China with my family.")
    }
  ],
  [
    {
      ja: '{今日|きょう}の{午|ご}{前|ぜん}、__{銀|ぎん}{行|こう}__へ__{行|い}きます__。{午|ご}{後|ご}は{美|び}{術|じゅつ}{館|かん}へ__{行|い}きます__。',
      meaning: b(
        'Hôm nay, buổi sáng tôi sẽ đi ngân hàng. Buổi chiều tôi sẽ đi bảo tàng mỹ thuật.',
        "This morning I'm going to the bank. In the afternoon I'm going to the art museum."
      )
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: 'あした、__{学|がっ}{校|こう}__へ__{行|い}きます__か？',
      meaning: b('Ngày mai bạn có đi học không?', 'Are you going to school tomorrow?')
    },
    {
      speaker: person('トム'),
      ja: 'いいえ、__{行|い}きません__。あしたは{土|ど}{曜|よう}{日|び}ですよ。',
      meaning: b('Không, tôi không đi. Mai là thứ bảy mà.', "No, I'm not. Tomorrow is Saturday!")
    }
  ],
  [
    {
      ja: '{中|なか}{川|がわ}さんは__{今年|ことし}__の{３|さん}{月|がつ}に{京|きょう}{都|と}へ__{行|い}きました__。__{来|らい}{年|ねん}__も__{行|い}きます__。',
      meaning: b(
        'Chị Nakagawa đã đi Kyoto vào tháng 3 năm nay. Sang năm chị ấy cũng đi.',
        'Ms. Nakagawa went to Kyoto in March this year. She is going next year too.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Nhà ga', 'Stations'),
    words: [words.station, words.tokyoStation],
    notes: [
      b(
        'Tên ga đặt trước chữ 駅 (えき), ngược với tiếng Việt: 東京駅 là ga Tokyo. Hai chữ 東京 (とうきょう) chỉ cần đọc được, chưa cần viết.',
        'The name of a station comes before 駅 (えき), as in English: 東京駅 is Tokyo Station. You only need to read 東京 (とうきょう), not write it yet.'
      ),
      b(
        'Phần bên trái của 駅 là chữ 馬 (con ngựa). Ngày xưa 駅 là trạm đổi ngựa dọc đường, ngày nay là ga tàu.',
        'The left part of 駅 is 馬 (horse). Long ago 駅 was a post where travelers changed horses. Today it is a train station.'
      )
    ]
  },
  {
    title: b('Tàu và xe', 'Trains, bicycles and cars'),
    words: [words.train, words.bicycle, words.car],
    notes: [
      b(
        'Chữ 車 là xe. Đứng một mình nó đọc là くるま và chỉ xe hơi. Đứng cuối từ ghép nó đọc là しゃ: 電車 (でんしゃ), 自転車 (じてんしゃ).',
        '車 is a vehicle. On its own it is read くるま and means a car. At the end of a longer word it is read しゃ: 電車 (でんしゃ), 自転車 (じてんしゃ).'
      ),
      b(
        'Chữ 電 (でん) là điện, nên 電車 là "xe chạy bằng điện", tức tàu điện.',
        '電 (でん) is electricity, so 電車 is an "electric vehicle", that is, a train.'
      ),
      b(
        '自 (じ) là tự mình, 転 (てん) là quay, lăn. 自転車 là xe mà người đi tự làm cho bánh quay.',
        '自 (じ) is oneself and 転 (てん) is to turn or roll. A 自転車 is a vehicle whose wheels you turn yourself.'
      )
    ]
  }
];

const readingTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: bốn chữ có nhiều cách đọc trong bài này',
    'Summary: four kanji with more than one reading in this unit'
  ),
  columns: [b('Chữ', 'Kanji'), b('Âm KUN', 'KUN reading'), b('Âm ON', 'ON reading')],
  rows: [
    [{ ja: '行' }, { ja: '{行|い}きます' }, { ja: '{銀|ぎん}{行|こう}' }],
    [
      { ja: '来' },
      { ja: '{来|き}ます' },
      { ja: '{来|らい}{週|しゅう}、{来|らい}{月|げつ}、{来|らい}{年|ねん}' }
    ],
    [{ ja: '年' }, { ja: '{毎|まい}{年|とし}' }, { ja: '{去|きょ}{年|ねん}、{来|らい}{年|ねん}' }],
    [{ ja: '車' }, { ja: '{車|くるま}' }, { ja: '{電|でん}{車|しゃ}、{自|じ}{転|てん}{車|しゃ}' }]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 電 và 転. Bên trái chữ 転 là 車. Chữ 電 không có 車, nó có mái ở trên với bốn nét chấm bên trong.',
    'Easy to mix up: 電 and 転. The left side of 転 is 車. 電 has no 車 in it: it has a roof on top with four dots inside.'
  ),
  b(
    '自 và 日 (mặt trời, Bài 1): 自 có hai nét ngang ở bên trong và một nét xiên nhỏ ở trên. 日 chỉ có một nét ngang ở bên trong.',
    '自 and 日 (sun, Unit 1): 自 has two lines inside and a small slanted stroke on top. 日 has only one line inside.'
  ),
  b(
    '自 và 百 (trăm, Bài 2): 百 có một nét ngang dài ở trên cùng và chỉ một nét ngang ở bên trong.',
    '自 and 百 (hundred, Unit 2): 百 has a long line at the very top and only one line inside.'
  ),
  b(
    '車 và 田 (ruộng, Bài 1): nét dọc giữa của 車 xuyên ra cả trên lẫn dưới, và 車 có thêm một nét ngang ở trên, một nét ngang dài ở dưới.',
    '車 and 田 (rice field, Unit 1): the middle vertical line of 車 goes out at the top and the bottom, and 車 has one more line above and a long one below.'
  ),
  b(
    '自 (tự mình) và 時 (giờ, Bài 4) đều đọc là じ. 校 (trong 学校) và 行 (trong 銀行) ở phần 5-A đều đọc là こう. Hãy phân biệt bằng mặt chữ.',
    '自 (oneself) and 時 (hour, Unit 4) are both read じ. 校 and the 行 of 銀行 (section 5-A) are both read こう. Tell them apart by their shape.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マリア'),
      ja: 'すみません。この__{電|でん}{車|しゃ}__は__{東|とう}{京|きょう}{駅|えき}__へ{行|い}きますか？',
      meaning: b(
        'Xin lỗi, tàu này có đi ga Tokyo không?',
        'Excuse me. Does this train go to Tokyo Station?'
      )
    },
    {
      speaker: man('駅員'),
      ja: 'いいえ、{行|い}きません。{次|つぎ}の__{電|でん}{車|しゃ}__ですよ。',
      meaning: b(
        'Không, tàu này không đi. Chuyến sau mới đi.',
        "No, it doesn't. It's the next train."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{毎|まい}{朝|あさ}、__{自|じ}{転|てん}{車|しゃ}__で{来|き}ますか？',
      meaning: b(
        'Mỗi sáng anh đến đây bằng xe đạp à?',
        'Do you come here by bicycle every morning?'
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、{歩|ある}いて{来|き}ます。',
      meaning: b('Không, tôi đi bộ đến.', 'No, I walk.')
    }
  ],
  [
    {
      ja: 'これは{山|やま}{川|かわ}さんの__{車|くるま}__です。{山|やま}{川|かわ}さんは__{車|くるま}__で{銀|ぎん}{行|こう}へ{行|い}きます。',
      meaning: b(
        'Đây là xe hơi của anh Yamakawa. Anh ấy đến ngân hàng bằng xe hơi.',
        "This is Mr. Yamakawa's car. He goes to the bank by car."
      )
    }
  ],
  [
    {
      ja: '{土|ど}{曜|よう}{日|び}は__{自|じ}{転|てん}{車|しゃ}__でスーパーへ{行|い}きました。{日|にち}{曜|よう}{日|び}は{家|か}{族|ぞく}と__{電|でん}{車|しゃ}__で{美|び}{術|じゅつ}{館|かん}へ{行|い}きました。__{駅|えき}__から{美|び}{術|じゅつ}{館|かん}まで{歩|ある}いて{行|い}きました。',
      meaning: b(
        'Thứ bảy tôi đã đi siêu thị bằng xe đạp. Chủ nhật tôi đã đi bảo tàng mỹ thuật với gia đình bằng tàu điện. Từ ga đến bảo tàng chúng tôi đi bộ.',
        'On Saturday I went to the supermarket by bicycle. On Sunday I went to the art museum with my family by train. We walked from the station to the museum.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{田|た}{中|なか}さんは{何|なん}で{会|かい}{社|しゃ}へ{行|い}きますか？',
      meaning: b('Anh Tanaka đi làm bằng gì?', 'How does Mr. Tanaka get to work?')
    },
    {
      speaker: person('ミラー'),
      ja: '__{電|でん}{車|しゃ}__で{行|い}きます。{休|やす}みの{日|ひ}は__{車|くるま}__でデパートへ{行|い}きます。',
      meaning: b(
        'Anh ấy đi bằng tàu điện. Ngày nghỉ thì anh ấy đi cửa hàng bách hóa bằng xe hơi.',
        'By train. On his days off he goes to the department store by car.'
      )
    }
  ]
];

/** The calendar over the questions: today is Wednesday, May 13, 2026. */
const calendarQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{６|ろく}{月|がつ}は（　　）です。',
    why: b(
      'Tháng 6 đứng sau tháng này nên là 来月. Ở đây chữ 月 đọc là げつ.',
      'June comes after this month, so it is 来月. Here 月 is read げつ.'
    ),
    choices: ['らいがつ', 'せんげつ', 'らいげつ'],
    answer: 'らいげつ',
    word: words.nextMonth
  },
  {
    ja: '{２０２５|にせんにじゅうご}{年|ねん}は（　　）です。',
    why: b(
      'Năm ngoái dùng chữ 去, không dùng chữ 先.',
      'Last year is written with 去, not with 先.'
    ),
    choices: ['きょねん', 'せんねん', 'らいねん'],
    answer: 'きょねん',
    word: words.lastYear
  },
  {
    ja: '{５|ご}{月|がつ}{２０日|はつか}は（　　）の{水|すい}{曜|よう}{日|び}です。',
    why: b(
      'Hôm nay là 13/5. Ngày 20/5 nằm ở hàng dưới, tức là tuần sau.',
      'Today is May 13. May 20 is in the next row, so it is next week.'
    ),
    choices: ['せんしゅう', 'らいしゅう', 'こんしゅう'],
    answer: 'らいしゅう',
    word: words.nextWeek
  },
  {
    ja: '{４月|しがつ}は（　　）です。',
    why: b(
      'Tháng 4 đứng trước tháng này nên là 先月.',
      'April comes before this month, so it is 先月.'
    ),
    choices: ['せんげつ', 'きょげつ', 'こんげつ'],
    answer: 'せんげつ',
    word: words.lastMonth
  },
  {
    ja: '{２０２６|にせんにじゅうろく}{年|ねん}は（　　）です。',
    why: b('今年 đọc cả từ là ことし.', '今年 is read as a whole: ことし.'),
    choices: ['こんねん', 'いまとし', 'ことし'],
    answer: 'ことし',
    word: words.thisYear
  },
  {
    ja: '{２０２７|にせんにじゅうなな}{年|ねん}は（　　）です。',
    why: b('Đứng trước 年, chữ 来 đọc là らい.', 'In front of 年, 来 is read らい.'),
    choices: ['きねん', 'らいねん', 'きょねん'],
    answer: 'らいねん',
    word: words.nextYear
  }
];

/** One kanji inside a word: 行, 来, 年 and 車 change their reading. */
const kanjiReadings: TaskQuestion<Bilingual>[] = [
  {
    ja: '__行__きます',
    choices: ['こう', 'い', 'き'],
    answer: 'い',
    word: words.go,
    why: b('Trong động từ 行きます, chữ 行 đọc là い.', 'In the verb 行きます, 行 is read い.')
  },
  {
    ja: '{銀|ぎん}__行__',
    choices: ['こう', 'い', 'しゃ'],
    answer: 'こう',
    word: words.bank,
    why: b('Trong từ ghép 銀行, chữ 行 đọc là こう.', 'In the compound 銀行, 行 is read こう.')
  },
  {
    ja: '__来__ます',
    choices: ['らい', 'い', 'き'],
    answer: 'き',
    word: words.come,
    why: b('Trong động từ 来ます, chữ 来 đọc là き.', 'In the verb 来ます, 来 is read き.')
  },
  {
    ja: '__来__{週|しゅう}',
    choices: ['き', 'らい', 'こん'],
    answer: 'らい',
    word: words.nextWeek,
    why: b(
      'Đứng trước 週, 月, 年, chữ 来 đọc là らい.',
      'In front of 週, 月 and 年, 来 is read らい.'
    )
  },
  {
    ja: '__車__',
    choices: ['くるま', 'しゃ', 'でん'],
    answer: 'くるま',
    word: words.car,
    why: b('Đứng một mình, chữ 車 đọc là くるま.', 'On its own, 車 is read くるま.')
  },
  {
    ja: '{電|でん}__車__',
    choices: ['くるま', 'てん', 'しゃ'],
    answer: 'しゃ',
    word: words.train,
    why: b('Đứng cuối từ ghép, chữ 車 đọc là しゃ.', 'At the end of a compound, 車 is read しゃ.')
  },
  {
    ja: '{毎|まい}__年__',
    choices: ['つき', 'とし', 'しゅう'],
    answer: 'とし',
    word: words.everyYear,
    why: b(
      'Trong 毎年, chữ 年 đọc là とし. つき là 月 trong 毎月, しゅう là 週 trong 毎週.',
      'In 毎年, 年 is read とし. つき is 月 in 毎月 and しゅう is 週 in 毎週.'
    )
  }
];

/** No 行きます or 来ます here: the next part asks for their kanji. */
const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '__学校__は{９時|くじ}からです。',
    meaning: b('Trường vào học lúc 9 giờ.', 'School starts at 9.'),
    choices: ['がくこう', 'がっこう', 'がっこ'],
    answer: 'がっこう',
    word: words.school
  },
  {
    ja: '__去年__の{８|はち}{月|がつ}、{国|くに}へ{帰|かえ}りました。',
    meaning: b('Tháng 8 năm ngoái tôi về nước.', 'I went back to my country in August last year.'),
    choices: ['きょねん', 'せんねん', 'きょとし'],
    answer: 'きょねん',
    word: words.lastYear
  },
  {
    ja: '{会|かい}{議|ぎ}は__来週__の{木|もく}{曜|よう}{日|び}です。',
    meaning: b('Cuộc họp diễn ra vào thứ năm tuần sau.', 'The meeting is on Thursday next week.'),
    choices: ['せんしゅう', 'きしゅう', 'らいしゅう'],
    answer: 'らいしゅう',
    word: words.nextWeek
  },
  {
    ja: 'すみません。__駅__はどこですか？',
    meaning: b('Xin lỗi, nhà ga ở đâu ạ?', 'Excuse me. Where is the station?'),
    choices: ['えき', 'いえ', 'うち'],
    answer: 'えき',
    word: words.station
  },
  {
    ja: 'ケンさんは__自転車__でうちへ{帰|かえ}ります。',
    meaning: b('Ken về nhà bằng xe đạp.', 'Ken goes home by bicycle.'),
    choices: ['じでんしゃ', 'じどうしゃ', 'じてんしゃ'],
    answer: 'じてんしゃ',
    word: words.bicycle
  },
  {
    ja: '__銀行__は{午|ご}{後|ご}{３|さん}{時|じ}までです。',
    meaning: b('Ngân hàng mở cửa đến 3 giờ chiều.', 'The bank is open until 3 p.m.'),
    choices: ['ぎんい', 'ぎんこう', 'きんこう'],
    answer: 'ぎんこう',
    word: words.bank
  },
  {
    ja: '{友|とも}{達|だち}は__電車__で{帰|かえ}りました。',
    meaning: b('Bạn tôi đã về bằng tàu điện.', 'My friend went home by train.'),
    choices: ['でんしゃ', 'てんしゃ', 'でんくるま'],
    answer: 'でんしゃ',
    word: words.train
  },
  {
    ja: '__来年__、{国|くに}へ{帰|かえ}ります。',
    meaning: b('Sang năm tôi về nước.', "I'm going back to my country next year."),
    choices: ['きねん', 'らいとし', 'らいねん'],
    answer: 'らいねん',
    word: words.nextYear
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'い',
    after: 'きます',
    choices: ['後', '何', '休', '行'],
    answer: '行',
    word: words.go
  },
  {
    reading: 'き',
    after: 'ます',
    choices: ['木', '来', '本', '年'],
    answer: '来',
    word: words.come
  },
  {
    reading: 'くるま',
    after: '',
    choices: ['車', '田', '東', '中'],
    answer: '車',
    word: words.car
  },
  {
    reading: 'こんしゅう',
    after: '',
    choices: ['今月', '先週', '今週', '会週'],
    answer: '今週',
    word: words.thisWeek
  },
  {
    reading: 'ことし',
    after: '',
    choices: ['今年', '今午', '去年', '毎年'],
    answer: '今年',
    word: words.thisYear
  },
  {
    reading: 'らいげつ',
    after: '',
    choices: ['来日', '来月', '木月', '先月'],
    answer: '来月',
    word: words.nextMonth
  }
];

const meaningChoice = {
  go: b('đi', 'go'),
  come: b('đến, tới', 'come'),
  school: b('trường học', 'school'),
  week: b('tuần', 'week'),
  past: b('đã qua', 'gone by, past'),
  year: b('năm (365 ngày)', 'year'),
  station: b('nhà ga', 'train station'),
  electricity: b('điện', 'electricity'),
  vehicle: b('xe', 'vehicle, car'),
  self: b('tự mình, bản thân', 'oneself'),
  turn: b('quay, lăn', 'turn, roll'),
  noon: b('giữa trưa (12 giờ)', 'noon'),
  after: b('sau', 'after, back'),
  tree: b('cây', 'tree'),
  meet: b('gặp, họp', 'meet, meeting'),
  sun: b('mặt trời, ngày', 'sun, day'),
  hundred: b('trăm', 'hundred'),
  field: b('ruộng', 'rice field'),
  month: b('mặt trăng, tháng', 'moon, month'),
  time: b('giờ, thời gian', "o'clock, time")
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '来',
    choices: [meaningChoice.tree, meaningChoice.come, meaningChoice.go, meaningChoice.year],
    answer: meaningChoice.come,
    word: words.come
  },
  {
    kanji: '駅',
    choices: [
      meaningChoice.school,
      meaningChoice.vehicle,
      meaningChoice.station,
      meaningChoice.electricity
    ],
    answer: meaningChoice.station,
    word: words.station
  },
  {
    kanji: '週',
    choices: [meaningChoice.week, meaningChoice.month, meaningChoice.time, meaningChoice.turn],
    answer: meaningChoice.week,
    word: words.lastWeek
  },
  {
    kanji: '電',
    choices: [
      meaningChoice.turn,
      meaningChoice.field,
      meaningChoice.vehicle,
      meaningChoice.electricity
    ],
    answer: meaningChoice.electricity,
    word: words.train
  },
  {
    kanji: '年',
    choices: [meaningChoice.noon, meaningChoice.year, meaningChoice.week, meaningChoice.past],
    answer: meaningChoice.year,
    word: words.lastYear
  },
  {
    kanji: '校',
    choices: [meaningChoice.tree, meaningChoice.station, meaningChoice.school, meaningChoice.go],
    answer: meaningChoice.school,
    word: words.school
  },
  {
    kanji: '自',
    choices: [meaningChoice.self, meaningChoice.sun, meaningChoice.hundred, meaningChoice.time],
    answer: meaningChoice.self,
    word: words.bicycle
  },
  {
    kanji: '去',
    choices: [meaningChoice.meet, meaningChoice.come, meaningChoice.after, meaningChoice.past],
    answer: meaningChoice.past,
    word: words.lastYear
  },
  {
    kanji: '車',
    choices: [
      meaningChoice.vehicle,
      meaningChoice.field,
      meaningChoice.electricity,
      meaningChoice.school
    ],
    answer: meaningChoice.vehicle,
    word: words.car
  },
  {
    kanji: '転',
    choices: [
      meaningChoice.electricity,
      meaningChoice.self,
      meaningChoice.turn,
      meaningChoice.week
    ],
    answer: meaningChoice.turn,
    word: words.bicycle
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '行',
    hanViet: 'HÀNH, HÀNG',
    meanings: [meaningChoice.go],
    kun: ['い'],
    on: ['こう'],
    words: [words.go, words.bank],
    extraWords: [w('{飛|ひ}{行|こう}{機|き}', 'máy bay', 'airplane')]
  },
  {
    char: '来',
    hanViet: 'LAI',
    meanings: [meaningChoice.come],
    kun: ['き'],
    on: ['らい'],
    words: [words.come, words.nextWeek, words.nextMonth, words.nextYear]
  },
  {
    char: '校',
    hanViet: 'HIỆU',
    meanings: [meaningChoice.school],
    kun: [],
    on: ['こう'],
    words: [words.school],
    extraWords: [w('{高|こう}{校|こう}', 'trường cấp ba', 'high school')]
  },
  {
    char: '週',
    hanViet: 'CHU',
    meanings: [meaningChoice.week],
    kun: [],
    on: ['しゅう'],
    words: [words.lastWeek, words.thisWeek, words.nextWeek],
    extraWords: [w('{毎|まい}{週|しゅう}', 'mỗi tuần', 'every week')]
  },
  {
    char: '去',
    hanViet: 'KHỨ',
    meanings: [meaningChoice.past],
    kun: [],
    on: ['きょ'],
    words: [words.lastYear]
  },
  {
    char: '年',
    hanViet: 'NIÊN',
    meanings: [meaningChoice.year],
    kun: ['とし'],
    on: ['ねん'],
    words: [words.lastYear, words.nextYear, words.thisYear],
    extraWords: [words.everyYear],
    note: b(
      '今年 (ことし) có cách đọc riêng cho cả từ.',
      '今年 (ことし) has a reading of its own for the whole word.'
    )
  },
  {
    char: '駅',
    hanViet: 'DỊCH',
    meanings: [meaningChoice.station],
    kun: [],
    on: ['えき'],
    words: [words.station, words.tokyoStation]
  },
  {
    char: '電',
    hanViet: 'ĐIỆN',
    meanings: [meaningChoice.electricity],
    kun: [],
    on: ['でん'],
    words: [words.train],
    extraWords: [w('{電|でん}{話|わ}', 'điện thoại', 'telephone')]
  },
  {
    char: '車',
    hanViet: 'XA',
    meanings: [meaningChoice.vehicle],
    kun: ['くるま'],
    on: ['しゃ'],
    words: [words.car, words.train, words.bicycle],
    extraWords: [
      w('{自|じ}{動|どう}{車|しゃ}', 'ô tô, xe hơi (cách nói trang trọng)', 'automobile (formal)')
    ]
  },
  {
    char: '自',
    hanViet: 'TỰ',
    meanings: [meaningChoice.self],
    kun: [],
    on: ['じ'],
    words: [words.bicycle],
    extraWords: [
      w('{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}', 'máy bán hàng tự động', 'vending machine')
    ]
  },
  {
    char: '転',
    hanViet: 'CHUYỂN',
    meanings: [meaningChoice.turn],
    kun: [],
    on: ['てん'],
    words: [words.bicycle],
    extraWords: [w('{運|うん}{転|てん}します', 'lái (xe)', 'to drive')]
  }
];

const unit5Content: Unit5Content<Bilingual> = {
  picture: {
    sceneCaption: b('Trước nhà ga', 'In front of a station'),
    scene: [
      {
        word: '{駅|えき}',
        meaning: b('nhà ga', 'station')
      },
      {
        word: '{電|でん}{車|しゃ}',
        meaning: b('tàu điện', 'train')
      },
      {
        word: '{自|じ}{転|てん}{車|しゃ}',
        meaning: b('xe đạp', 'bicycle')
      },
      {
        word: '{車|くるま}',
        meaning: b('xe hơi', 'car')
      }
    ],
    yearsCaption: b('Ba năm liền nhau', 'Three years in a row'),
    years: [
      {
        word: '{去|きょ}{年|ねん}',
        fromNow: -1,
        meaning: b('năm ngoái', 'last year')
      },
      {
        word: '{今年|ことし}',
        fromNow: 0,
        meaning: b('năm nay', 'this year')
      },
      {
        word: '{来|らい}{年|ねん}',
        fromNow: 1,
        meaning: b('sang năm', 'next year')
      }
    ],
    openingNote: b(
      'Biển tên ga ở Nhật viết tên ga rồi đến chữ 駅. Khi đi tàu ở Nhật, đây là một trong những chữ hữu ích nhất.',
      'The sign on a Japanese station gives its name, then 駅. If you take trains in Japan, this is one of the most useful kanji to recognize.'
    ),
    calendarLabel: b(
      'Lịch tháng 5 năm 2026, ngày 13, thứ tư, được khoanh tròn',
      'Calendar of May 2026 with Wednesday the 13th circled'
    )
  },
  partA: {
    kanji: '行来校週去年',
    groups: groupsA,
    tables: [timeTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '駅電車自転',
    groups: groupsB,
    tables: [readingTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Trước, này hay sau?', 'Last, this or next?'),
      hint: taskHint(
        'Hôm nay là ngày được khoanh tròn trong lịch. Chọn cách đọc của từ còn thiếu.',
        'Today is the day circled in the calendar. Choose the reading of the missing word.',
        '5-A'
      ),
      figure: 'calendar',
      questions: calendarQuestions
    },
    {
      title: b('Chữ gạch chân đọc thế nào?', 'How is the underlined kanji read?'),
      hint: taskHint(
        'Bốn chữ 行, 来, 年, 車 đổi cách đọc theo từ. Chọn cách đọc đúng.',
        'The kanji 行, 来, 年 and 車 change their reading with the word. Choose the right one.',
        '5-A',
        '5-B'
      ),
      questions: kanjiReadings
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit5Content(locale: Locale): Unit5Content {
  return unitContentIn(unit5Content, locale);
}
