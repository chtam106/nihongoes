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

/** Unit 4: the parts of the day and the time. Written for this page only. */

/** What the opening picture says. */
export type Unit4Picture<T = string> = {
  scenesCaption: T;
  boardCaption: T;
  openingNote: T;
  /** What a clock shows, for a screen reader: `Đồng hồ chỉ {time}`. */
  clockLabel: T;
  /** 朝, 昼, 晩 under the three scenes. */
  scenes: DayScene<T>[];
  board: BoardRow<T>[];
};

export type Unit4Content<T = string> = UnitContent<T> & { picture: Unit4Picture<T> };

export type DayScene<T = string> = {
  word: string;
  meaning: T;
};

/** A line of the library's sign: the days, then the hours. */
export type BoardRow<T = string> = {
  days: string;
  hours: string;
  meaning: T;
};

const words = {
  morning: w('{朝|あさ}', 'buổi sáng', 'morning'),
  noon: w('{昼|ひる}', 'buổi trưa', 'noon, midday'),
  evening: w('{晩|ばん}', 'buổi tối', 'evening, night'),
  now: w('{今|いま}', 'bây giờ', 'now'),
  today: w('{今日|きょう}', 'hôm nay', 'today'),
  thisMorning: w('{今朝|けさ}', 'sáng nay', 'this morning'),
  tonight: w('{今|こん}{晩|ばん}', 'tối nay', 'tonight, this evening'),
  thisWeek: w('{今|こん}{週|しゅう}', 'tuần này', 'this week'),
  thisMonth: w('{今|こん}{月|げつ}', 'tháng này', 'this month'),
  thisYear: w('{今年|ことし}', 'năm nay', 'this year'),
  one: w('{１|いち}{時|じ}', '1 giờ', "1 o'clock"),
  four: w('{４時|よじ}', '4 giờ', "4 o'clock"),
  seven: w('{７時|しちじ}', '7 giờ', "7 o'clock"),
  nine: w('{９時|くじ}', '9 giờ', "9 o'clock"),
  fiveMinutes: w('{５|ご}{分|ふん}', '5 phút', '5 minutes'),
  tenMinutes: w('{１０分|じゅっぷん}', '10 phút', '10 minutes'),
  oneHalf: w('{半|はん}{分|ぶん}', 'một nửa', 'half'),
  halfPastTen: w('{１０|じゅう}{時|じ}{半|はん}', '10 giờ rưỡi', 'half past 10'),
  morningHours: w('{午|ご}{前|ぜん}', 'sáng (trước 12 giờ trưa)', 'a.m. (before noon)'),
  afternoonHours: w('{午|ご}{後|ご}', 'chiều, tối (sau 12 giờ trưa)', 'p.m. (after noon)'),
  nineMorning: w('{午|ご}{前|ぜん}{９時|くじ}', '9 giờ sáng', '9 a.m.'),
  threeAfternoon: w('{午|ご}{後|ご}{３|さん}{時|じ}', '3 giờ chiều', '3 p.m.'),
  rest: w('{休|やす}み', 'ngày nghỉ, giờ nghỉ, kỳ nghỉ', 'day off, break, vacation'),
  lunchBreak: w('{昼|ひる}{休|やす}み', 'giờ nghỉ trưa', 'lunch break'),
  toRest: w('{休|やす}みます', 'nghỉ, nghỉ ngơi', 'to rest, take time off'),
  everyDay: w('{毎|まい}{日|にち}', 'hàng ngày, mỗi ngày', 'every day'),
  everyMorning: w('{毎|まい}{朝|あさ}', 'mỗi sáng', 'every morning'),
  everyEvening: w('{毎|まい}{晩|ばん}', 'mỗi tối', 'every night, every evening'),
  everyWeek: w('{毎|まい}{週|しゅう}', 'mỗi tuần', 'every week'),
  everyMonth: w('{毎|まい}{月|つき}', 'mỗi tháng', 'every month'),
  everyYear: w('{毎|まい}{年|とし}', 'mỗi năm', 'every year'),
  what: w('{何|なん}', 'gì, cái gì', 'what'),
  nothing: w(
    '{何|なに}も',
    'không ... gì (đi với động từ phủ định)',
    'nothing (with a negative verb)'
  ),
  whatTime: w('{何|なん}{時|じ}', 'mấy giờ', 'what time'),
  whatMonth: w('{何|なん}{月|がつ}', 'tháng mấy', 'what month'),
  whatDay: w('{何|なん}{日|にち}', 'ngày mấy, mấy ngày', 'what day of the month; how many days'),
  whatWeekday: w(
    '{何|なん}{曜|よう}{日|び}',
    'thứ mấy (hỏi ngày trong tuần)',
    'what day of the week'
  )
};

const scenes: DayScene<Bilingual>[] = [
  {
    word: '{朝|あさ}',
    meaning: b('buổi sáng', 'morning')
  },
  {
    word: '{昼|ひる}',
    meaning: b('buổi trưa', 'noon')
  },
  {
    word: '{晩|ばん}',
    meaning: b('buổi tối', 'evening')
  }
];

/** Agrees with the talk about the library in 4-B. */
const board: BoardRow<Bilingual>[] = [
  {
    days: '火～金',
    hours: '午前９時～午後７時',
    meaning: b(
      'Thứ ba đến thứ sáu: 9 giờ sáng đến 7 giờ tối',
      'Tuesday to Friday: 9 a.m. to 7 p.m.'
    )
  },
  {
    days: '土・日',
    hours: '午前１０時～午後５時半',
    meaning: b(
      'Thứ bảy, chủ nhật: 10 giờ sáng đến 5 giờ rưỡi chiều',
      'Saturday and Sunday: 10 a.m. to 5:30 p.m.'
    )
  },
  {
    days: '休み',
    hours: '月曜日',
    meaning: b('Ngày nghỉ: thứ hai', 'Closed: Monday')
  }
];

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Các buổi trong ngày', 'Parts of the day'),
    words: [words.morning, words.noon, words.evening],
    notes: [
      b(
        'Cả ba chữ 朝, 昼, 晩 đều có chữ 日 (mặt trời, Bài 1) bên trong, vì các buổi được chia theo mặt trời.',
        'All three kanji 朝, 昼 and 晩 have 日 (sun, Unit 1) inside them, since the parts of the day follow the sun.'
      )
    ]
  },
  {
    title: b('Bây giờ, hôm nay, tuần này', 'Now, today, this week'),
    words: [words.now, words.today, words.thisMorning, words.tonight],
    notes: [
      b(
        'Chữ 今 đứng một mình đọc là いま. Ghép với chữ khác nó nghĩa là "này, nay" và thường đọc là こん: 今晩 (こんばん).',
        'On its own 今 is read いま. Joined to another kanji it means "this" and is usually read こん: 今晩 (こんばん).'
      ),
      b(
        '今日 (きょう) và 今朝 (けさ) đọc cả từ, không tách được theo từng chữ. Hãy nhớ nguyên từ.',
        '今日 (きょう) and 今朝 (けさ) are read as whole words that cannot be split between the two kanji. Learn each one as it is.'
      )
    ]
  },
  {
    words: [words.thisWeek, words.thisMonth, words.thisYear],
    notes: [
      b(
        '今週 và 今月 đi cùng cặp với 先週 (tuần trước) và 先月 (tháng trước) ở Bài 3: chỉ đổi chữ đầu. Chữ 月 trong 今月 cũng đọc là げつ.',
        '今週 and 今月 go with 先週 (last week) and 先月 (last month) from Unit 3: only the first kanji changes. In 今月, 月 is read げつ too.'
      ),
      b(
        '今年 (ことし) cũng đọc cả từ. Chữ 週 (しゅう) và chữ 年 chỉ cần đọc được, chưa cần viết.',
        '今年 (ことし) is another word read as a whole. You only need to read 週 (しゅう) and 年, not write them yet.'
      )
    ]
  },
  {
    title: b('Giờ và phút', 'Hours and minutes'),
    words: [words.one, words.four, words.seven, words.nine],
    notes: [
      b(
        'Giờ là số cộng với 時 (じ). Riêng số 4, 7 và 9 trước 時 có cách đọc phải nhớ: 4 giờ là よじ, 7 giờ là しちじ, 9 giờ là くじ, như đã gặp ở Bài 2.',
        'An hour is a number plus 時 (じ). Three numbers have a special reading before 時: 4 is よじ, 7 is しちじ and 9 is くじ, as you saw in Unit 2.'
      )
    ]
  },
  {
    words: [words.fiveMinutes, words.tenMinutes, words.halfPastTen],
    notes: [
      b(
        'Phút là số cộng với 分, đọc là ふん hoặc ぷん tùy theo số đứng trước. Xem bảng tóm tắt bên dưới.',
        'Minutes are a number plus 分, read ふん or ぷん depending on the number. See the summary below.'
      ),
      b(
        '半 (はん) là rưỡi, đứng ngay sau số giờ: １０時半 là 10 giờ rưỡi. Từ 半分 (はんぶん) là một nửa, trong từ này 分 đọc là ぶん.',
        '半 (はん) means "half past" and comes right after the hour: １０時半 is half past ten. The word 半分 (はんぶん) is a half, and there 分 is read ぶん.'
      )
    ]
  }
];

const minuteTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: khi nào đọc ふん, khi nào đọc ぷん',
    'Summary: when to say ふん and when ぷん'
  ),
  columns: [{ ja: '分' }, b('Số phút', 'Minutes'), b('Cách đọc', 'Reading')],
  rows: [
    [{ ja: 'ふん' }, b('2, 5, 7, 9', '2, 5, 7, 9'), { ja: 'にふん、ごふん、ななふん、きゅうふん' }],
    [
      { ja: 'ぷん' },
      b('1, 3, 4, 6, 8, 10', '1, 3, 4, 6, 8, 10'),
      { ja: 'いっぷん、さんぷん、よんぷん、ろっぷん、はっぷん、じゅっぷん' }
    ]
  ],
  notes: [
    b(
      'Số lớn hơn 10 đọc theo phần cuối: 15 phút là じゅうごふん, 20 phút là にじゅっぷん, 30 phút là さんじゅっぷん.',
      'A number above 10 follows its last part: 15 minutes is じゅうごふん, 20 is にじゅっぷん and 30 is さんじゅっぷん.'
    ),
    b(
      'Trước ぷん, các số 1, 6, 8, 10 đổi âm cuối thành っ: いち → いっぷん, ろく → ろっぷん, はち → はっぷん, じゅう → じゅっぷん.',
      'Before ぷん, the last sound of 1, 6, 8 and 10 turns into っ: いち → いっぷん, ろく → ろっぷん, はち → はっぷん, じゅう → じゅっぷん.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 今 và 会 (Bài 3) đều có mái nhọn ở trên. Dưới mái, 今 có một nét ngang ngắn và một nét gập, 会 có hai nét ngang, một nét gập và một nét chấm.',
    'Easy to mix up: 今 and 会 (Unit 3) both have a pointed roof. Under it, 今 has one short line and a bent stroke, while 会 has two lines, a bent stroke and a dot.'
  ),
  b(
    '今 và 金 (Bài 1) cùng có âm Hán Việt là KIM và cùng có mái nhọn, nhưng nghĩa khác hẳn: 今 là bây giờ, 金 là vàng, kim loại. Dưới mái, 金 có nhiều nét hơn.',
    '今 and 金 (Unit 1) both have a pointed roof too, but 今 means now and 金 means gold or metal. Under the roof, 金 has more strokes.'
  ),
  b(
    '今 và 分: hai nét trên của 今 chạm nhau thành mái, hai nét trên của 分 tách rời nhau như chữ 八 (Bài 2).',
    '今 and 分: the top two strokes of 今 meet like a roof, while those of 分 stay apart like 八 (Unit 2).'
  ),
  b(
    '時 và 晩 đều có 日 ở bên trái, nên hãy nhìn bên phải: phía trên bên phải của 時 là chữ 土 (Bài 1).',
    '時 and 晩 both have 日 on the left, so look at the right side: the top right of 時 is 土 (Unit 1).'
  ),
  b(
    '朝 và 昼: 朝 có chữ 月 (Bài 1) ở bên phải, 昼 có chữ 日 ở giữa và một nét ngang dài ở dưới cùng.',
    '朝 and 昼: 朝 has 月 (Unit 1) on the right, while 昼 has 日 in the middle and a long line at the very bottom.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'きのうの__{晩|ばん}__、__{１１|じゅういち}{時|じ}__まで{勉|べん}{強|きょう}しました。__{今朝|けさ}__、__{７時|しちじ}{半|はん}__に{起|お}きました。',
      meaning: b(
        'Tối qua tôi học đến 11 giờ. Sáng nay tôi dậy lúc 7 giờ rưỡi.',
        'Last night I studied until 11. This morning I got up at half past 7.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: '__{今|こん}{週|しゅう}__、{京|きょう}{都|と}へ{行|い}きますか？',
      meaning: b('Tuần này anh có đi Kyoto không?', 'Are you going to Kyoto this week?')
    },
    {
      speaker: person('アレックス'),
      ja: 'いいえ、__{今|こん}{週|しゅう}__は{行|い}きません。{来|らい}{週|しゅう}{行|い}きます。',
      meaning: b(
        'Không, tuần này tôi không đi. Tuần sau tôi mới đi.',
        "No, I'm not going this week. I'm going next week."
      )
    }
  ],
  [
    {
      ja: '__{今日|きょう}__、{友|とも}{達|だち}と{神|こう}{戸|べ}へ{行|い}きます。{電|でん}{車|しゃ}は__{９時|くじ}{１０分|じゅっぷん}__です。',
      meaning: b(
        'Hôm nay tôi đi Kobe với một người bạn. Tàu chạy lúc 9 giờ 10 phút.',
        "Today I'm going to Kobe with a friend. The train is at 9:10."
      )
    }
  ],
  [
    {
      ja: '{中|なか}{川|がわ}さんは__{朝|あさ}__、{大|だい}{学|がく}へ{行|い}きます。__{昼|ひる}__、うちへ{帰|かえ}ります。',
      meaning: b(
        'Buổi sáng chị Nakagawa đến trường đại học. Buổi trưa chị ấy về nhà.',
        'In the morning Ms. Nakagawa goes to the university. At noon she goes home.'
      )
    }
  ],
  [
    {
      ja: 'わたしは__{今年|ことし}__の{３|さん}{月|がつ}に{日|に}{本|ほん}へ{来|き}ました。__{今|こん}{月|げつ}__、{国|くに}へ{帰|かえ}ります。',
      meaning: b(
        'Tôi đến Nhật vào tháng 3 năm nay. Tháng này tôi về nước.',
        "I came to Japan in March this year. This month I'm going back to my country."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Trước và sau 12 giờ trưa', 'Before and after noon'),
    words: [words.morningHours, words.afternoonHours, words.nineMorning, words.threeAfternoon],
    notes: [
      b(
        '午 (ご) là giữa trưa, như trong "giờ ngọ". 前 (ぜん) là trước, 後 (ご) là sau, nên 午前 là trước 12 giờ trưa, 午後 là sau 12 giờ trưa.',
        '午 (ご) is noon, 前 (ぜん) is before and 後 (ご) is after, so 午前 is before noon and 午後 is after noon.'
      ),
      b(
        'Tiếng Nhật nói 午前 hoặc 午後 trước rồi mới đến số giờ, ngược với tiếng Việt: 午前９時 là 9 giờ sáng.',
        'Japanese puts 午前 or 午後 before the hour, unlike a.m. and p.m. in English: 午前９時 is 9 a.m.'
      ),
      b(
        '午後 dùng cho cả buổi chiều và buổi tối: 午後３時 là 3 giờ chiều, 午後８時 là 8 giờ tối.',
        '午後 covers the afternoon and the evening: 午後３時 is 3 p.m. and 午後８時 is 8 p.m.'
      )
    ]
  },
  {
    title: b('Nghỉ', 'Time off'),
    words: [words.rest, words.lunchBreak, words.toRest],
    notes: [
      b(
        'Chữ 休 gồm người (人, Bài 3, viết hẹp lại ở bên trái) và cây (木, Bài 1): một người tựa vào gốc cây để nghỉ.',
        '休 is a person (人, Unit 3, squeezed on the left) next to a tree (木, Unit 1): someone resting against a tree.'
      ),
      b(
        '休み là danh từ (ngày nghỉ, giờ nghỉ), 休みます là động từ (nghỉ). Chữ 休 đọc là やす, phần còn lại viết bằng hiragana.',
        '休み is a noun (a day off, a break) and 休みます is the verb (to rest). 休 is read やす and the rest is written in hiragana.'
      )
    ]
  },
  {
    title: b('Mỗi ngày, mỗi tuần', 'Every day, every week'),
    words: [words.everyDay, words.everyMorning, words.everyEvening],
    notes: [
      b(
        'Chữ 毎 (まい) nghĩa là mỗi, luôn đứng đầu từ: 毎日 là mỗi ngày.',
        '毎 (まい) means "every" and always comes first: 毎日 is every day.'
      )
    ]
  },
  {
    words: [words.everyWeek, words.everyMonth, words.everyYear],
    notes: [
      b(
        'Cẩn thận với 毎月: ở đây 月 đọc là つき, không phải げつ. 毎年 đọc là まいとし, cũng có người đọc là まいねん.',
        'Watch out for 毎月: here 月 is read つき, not げつ. 毎年 is read まいとし, and まいねん is also used.'
      )
    ]
  },
  {
    title: b('Hỏi với 何', 'Asking with 何'),
    words: [words.what, words.whatTime, words.whatMonth, words.whatDay],
    notes: [
      b(
        'Chữ 何 đọc là なん khi đứng trước です, で, の hoặc một đơn vị như 時, 月, 日, 曜日: 何ですか (なんですか), 何の本 (なんのほん), 何曜日 (なんようび).',
        '何 is read なん before です, で, の or a unit such as 時, 月, 日 and 曜日: 何ですか (なんですか), 何の本 (なんのほん), 何曜日 (なんようび).'
      ),
      b(
        'Đứng trước も, chữ 何 đọc là なに: 何も (なにも) nghĩa là "không ... gì", đi với động từ phủ định.',
        'Before も, 何 is read なに: 何も (なにも) means "nothing" and goes with a negative verb.'
      )
    ]
  }
];

const periodTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: từ có 今 và từ có 毎', 'Summary: words with 今 and words with 毎'),
  columns: [b('Nghĩa', 'Meaning'), { ja: '今～' }, { ja: '毎～' }],
  rows: [
    [b('ngày', 'day'), { ja: '{今日|きょう}' }, { ja: '{毎|まい}{日|にち}' }],
    [b('buổi sáng', 'morning'), { ja: '{今朝|けさ}' }, { ja: '{毎|まい}{朝|あさ}' }],
    [b('buổi tối', 'evening'), { ja: '{今|こん}{晩|ばん}' }, { ja: '{毎|まい}{晩|ばん}' }],
    [b('tuần', 'week'), { ja: '{今|こん}{週|しゅう}' }, { ja: '{毎|まい}{週|しゅう}' }],
    [b('tháng', 'month'), { ja: '{今|こん}{月|げつ}' }, { ja: '{毎|まい}{月|つき}' }],
    [b('năm', 'year'), { ja: '{今年|ことし}' }, { ja: '{毎|まい}{年|とし}' }]
  ],
  notes: [
    b(
      '毎 luôn đọc là まい. 今 thì đọc là こん trong 今晩, 今週, 今月, còn 今日, 今朝, 今年 phải nhớ cả từ.',
      '毎 is always まい. 今 is こん in 今晩, 今週 and 今月, while 今日, 今朝 and 今年 have to be learned as whole words.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 午 và 千 (nghìn, Bài 2). 午 có hai nét ngang, 千 chỉ có một.',
    'Easy to mix up: 午 and 千 (thousand, Unit 2). 午 has two horizontal lines, 千 has only one.'
  ),
  b(
    '午 và 半 (phần 4-A) đều có hai nét ngang và một nét dọc. 半 có hai nét chấm ở trên, nét dọc nhô lên khỏi nét ngang đầu tiên.',
    '午 and 半 (section 4-A) both have two horizontal lines and a vertical one. 半 has two dots on top, and its vertical line rises above the first horizontal line.'
  ),
  b(
    '休 và 何 đều có người ở bên trái. Bên phải 休 là 木 (cây). Bên phải 何 có một nét ngang dài ở trên, một nét dọc có móc và một ô vuông nhỏ nằm dưới nét ngang, bên trái nét dọc.',
    '休 and 何 both have a person on the left. On the right, 休 has 木 (tree), while 何 has a long line on top, a hooked vertical line, and a small box under the long line, to the left of the hooked one.'
  ),
  b(
    '休 và 本 (sách, Bài 3): 本 không có phần bên trái, và có thêm một nét ngang ngắn ở gần gốc.',
    '休 and 本 (book, Unit 3): 本 has nothing on the left, and one more short line near the bottom.'
  ),
  b('午, 後 và 五 (số 5, Bài 2) đều đọc là ご.', '午, 後 and 五 (five, Unit 2) are all read ご.'),
  b(
    '前 (ぜん) và 先 (せん, Bài 3) đều dịch là "trước". 前 là trước một mốc thời gian: 午前 là trước 12 giờ trưa. 先 là kỳ vừa qua hoặc người sinh ra trước: 先週 là tuần trước, 先生 là thầy cô.',
    '前 (ぜん) and 先 (せん, Unit 3) can both mean "before". 前 is before a point in time: 午前 is before noon. 先 is the previous one, or someone born before you: 先週 is last week and 先生 is a teacher.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: '{図|と}{書|しょ}{館|かん}は__{何|なん}{時|じ}__から__{何|なん}{時|じ}__までですか？',
      meaning: b('Thư viện mở cửa từ mấy giờ đến mấy giờ?', 'What hours is the library open?')
    },
    {
      speaker: man('係員'),
      ja: '__{午|ご}{前|ぜん}{９時|くじ}__から__{午|ご}{後|ご}{７時|しちじ}__までです。',
      meaning: b('Từ 9 giờ sáng đến 7 giờ tối.', 'From 9 a.m. to 7 p.m.')
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '{図|と}{書|しょ}{館|かん}の__{休|やす}み__は__{何|なん}{曜|よう}{日|び}__ですか？',
      meaning: b('Thư viện nghỉ vào thứ mấy?', 'What day is the library closed?')
    },
    {
      speaker: person('トム'),
      ja: '{月|げつ}{曜|よう}{日|び}です。',
      meaning: b('Thứ hai.', 'Monday.')
    }
  ],
  [
    {
      ja: '__{昼|ひる}{休|やす}み__は{１２|じゅうに}{時|じ}から{１|いち}{時|じ}までです。{今日|きょう}、__{昼|ひる}{休|やす}み__に{郵|ゆう}{便|びん}{局|きょく}へ{行|い}きます。',
      meaning: b(
        'Giờ nghỉ trưa từ 12 giờ đến 1 giờ. Hôm nay tôi đi bưu điện vào giờ nghỉ trưa.',
        "The lunch break is from 12 to 1. Today I'm going to the post office during the lunch break."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__{毎|まい}{朝|あさ}__、__{何|なん}{時|じ}__に{起|お}きますか？',
      meaning: b('Mỗi sáng anh dậy lúc mấy giờ?', 'What time do you get up every morning?')
    },
    {
      speaker: person('ミラー'),
      ja: '{６|ろく}{時|じ}に{起|お}きます。__{休|やす}み__の{日|ひ}は{９時|くじ}に{起|お}きます。',
      meaning: b(
        'Tôi dậy lúc 6 giờ. Ngày nghỉ thì tôi dậy lúc 9 giờ.',
        'I get up at 6. On my days off I get up at 9.'
      )
    }
  ],
  [
    {
      ja: '__{毎|まい}{週|しゅう}__、{土|ど}{曜|よう}{日|び}に{大|だい}{学|がく}へ{行|い}きます。{日|にち}{曜|よう}{日|び}は__{休|やす}みます__。',
      meaning: b(
        'Tuần nào tôi cũng đến trường đại học vào thứ bảy. Chủ nhật thì tôi nghỉ.',
        'Every week I go to the university on Saturday. On Sunday I rest.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'お{誕|たん}{生|じょう}{日|び}は__{何|なん}{月|がつ}{何|なん}{日|にち}__ですか？',
      meaning: b('Sinh nhật anh là ngày mấy tháng mấy?', 'What date is your birthday?')
    },
    {
      speaker: person('鈴木'),
      ja: '{５|ご}{月|がつ}{１５|じゅうご}{日|にち}です。',
      meaning: b('Ngày 15 tháng 5.', 'May 15.')
    }
  ]
];

/** Each clock asks for a reading that has a trap: よじ, しちじ, くじ, ふん or ぷん, はん. */
const clockQuestions: TaskQuestion<Bilingual>[] = [
  {
    figure: '7:00',
    why: b('7 giờ đọc là しちじ, không phải ななじ.', "7 o'clock is しちじ, not ななじ."),
    choices: ['ななじ', 'しちじ', 'いちじ'],
    answer: 'しちじ',
    word: words.seven
  },
  {
    figure: '4:15',
    why: b(
      '4 giờ đọc là よじ. Số phút kết thúc bằng 5 thì đọc là ふん.',
      "4 o'clock is よじ. Minutes that end in 5 are read ふん."
    ),
    choices: ['よじじゅうごふん', 'よんじじゅうごふん', 'よじじゅうごぷん'],
    answer: 'よじじゅうごふん',
    word: w('{４時|よじ}{１５|じゅうご}{分|ふん}', '4 giờ 15 phút', '4:15')
  },
  {
    figure: '1:30',
    why: b(
      'Kim dài chỉ số 6 là 30 phút, tức là rưỡi (半).',
      'The long hand on 6 means 30 minutes, that is, half past (半).'
    ),
    choices: ['にじはん', 'ろくじはん', 'いちじはん'],
    answer: 'いちじはん',
    word: w('{１|いち}{時|じ}{半|はん}', '1 giờ rưỡi', 'half past 1')
  },
  {
    figure: '9:20',
    why: b(
      '9 giờ đọc là くじ. Số phút kết thúc bằng 0 thì đọc là ぷん.',
      "9 o'clock is くじ. Minutes that end in 0 are read ぷん."
    ),
    choices: ['きゅうじにじゅっぷん', 'くじにじゅっぷん', 'くじにじゅうふん'],
    answer: 'くじにじゅっぷん',
    word: w('{９時|くじ}{２０分|にじゅっぷん}', '9 giờ 20 phút', '9:20')
  },
  {
    figure: '11:05',
    why: b('Đứng sau số 5, chữ 分 đọc là ふん.', 'After the number 5, 分 is read ふん.'),
    choices: ['じゅういちじごふん', 'じゅういちじごぷん', 'いちじごふん'],
    answer: 'じゅういちじごふん',
    word: w('{１１|じゅういち}{時|じ}{５|ご}{分|ふん}', '11 giờ 5 phút', '11:05')
  }
];

const minuteReadings: TaskQuestion<Bilingual>[] = [
  {
    ja: '__１分__',
    choices: ['いちふん', 'いっぷん', 'いちぷん'],
    answer: 'いっぷん',
    word: w('{１分|いっぷん}', '1 phút', '1 minute'),
    why: b(
      'Sau số 1, 分 đọc là ぷん, và いち đổi thành いっ.',
      'After 1, 分 is ぷん and いち turns into いっ.'
    )
  },
  {
    ja: '__３分__',
    choices: ['さんぷん', 'さんふん', 'さっぷん'],
    answer: 'さんぷん',
    word: w('{３分|さんぷん}', '3 phút', '3 minutes'),
    why: b('Sau số 3, 分 đọc là ぷん.', 'After 3, 分 is read ぷん.')
  },
  {
    ja: '__４分__',
    choices: ['よぷん', 'しぷん', 'よんぷん'],
    answer: 'よんぷん',
    word: w('{４分|よんぷん}', '4 phút', '4 minutes'),
    why: b(
      'Sau số 4, 分 đọc là ぷん. Số 4 ở đây đọc là よん, không phải よ như trong ４時.',
      'After 4, 分 is read ぷん. Here 4 is よん, not よ as in ４時.'
    )
  },
  {
    ja: '__６分__',
    choices: ['ろっぷん', 'ろくぷん', 'ろくふん'],
    answer: 'ろっぷん',
    word: w('{６分|ろっぷん}', '6 phút', '6 minutes'),
    why: b(
      'Sau số 6, 分 đọc là ぷん, và ろく đổi thành ろっ.',
      'After 6, 分 is ぷん and ろく turns into ろっ.'
    )
  },
  {
    ja: '__７分__',
    choices: ['ななぷん', 'ななふん', 'なっぷん'],
    answer: 'ななふん',
    word: w('{７|なな}{分|ふん}', '7 phút', '7 minutes'),
    why: b('Sau số 7, 分 đọc là ふん.', 'After 7, 分 is read ふん.')
  },
  {
    ja: '__８分__',
    choices: ['はちぷん', 'はっぷん', 'はつふん'],
    answer: 'はっぷん',
    word: w('{８分|はっぷん}', '8 phút', '8 minutes'),
    why: b(
      'Sau số 8, 分 đọc là ぷん, và はち đổi thành はっ.',
      'After 8, 分 is ぷん and はち turns into はっ.'
    )
  },
  {
    ja: '__半分__',
    choices: ['はんぷん', 'はんぶん', 'はんふん'],
    answer: 'はんぶん',
    word: words.oneHalf,
    why: b('Trong 半分, chữ 分 đọc là ぶん.', 'In 半分, 分 is read ぶん.')
  }
];

const wordReadings: TaskQuestion<Bilingual>[] = [
  {
    ja: '__今日__',
    choices: ['こんひ', 'きょう', 'いまひ'],
    answer: 'きょう',
    word: words.today,
    why: b('今日 (hôm nay) đọc cả từ là きょう.', '今日 (today) is read as a whole: きょう.')
  },
  {
    ja: '__今晩__',
    choices: ['いまばん', 'きょうばん', 'こんばん'],
    answer: 'こんばん',
    word: words.tonight,
    why: b('Ghép với 晩, chữ 今 đọc là こん.', 'Joined to 晩, 今 is read こん.')
  },
  {
    ja: '__今朝__',
    choices: ['けさ', 'こんあさ', 'いまあさ'],
    answer: 'けさ',
    word: words.thisMorning,
    why: b('今朝 đọc cả từ là けさ.', '今朝 is read as a whole: けさ.')
  },
  {
    ja: '__今年__',
    choices: ['こんねん', 'いまとし', 'ことし'],
    answer: 'ことし',
    word: words.thisYear,
    why: b('今年 đọc cả từ là ことし.', '今年 is read as a whole: ことし.')
  },
  {
    ja: '__毎月__',
    choices: ['まいげつ', 'まいつき', 'まいがつ'],
    answer: 'まいつき',
    word: words.everyMonth,
    why: b(
      'Trong 毎月, chữ 月 đọc là つき. Trong 今月 nó đọc là げつ.',
      'In 毎月, 月 is read つき. In 今月 it is げつ.'
    )
  },
  {
    ja: '__毎晩__',
    choices: ['まいばん', 'まいよる', 'まいひる'],
    answer: 'まいばん',
    word: words.everyEvening,
    why: b('毎 đọc là まい, 晩 đọc là ばん.', '毎 is まい and 晩 is ばん.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{日|にち}{曜|よう}{日|び}、__昼__まで{寝|ね}ます。',
    meaning: b('Chủ nhật tôi ngủ đến trưa.', 'On Sundays I sleep until noon.'),
    choices: ['ひる', 'あさ', 'ばん'],
    answer: 'ひる',
    word: words.noon
  },
  {
    ja: 'デパートは__午前__{１０|じゅう}{時|じ}からです。',
    meaning: b(
      'Cửa hàng bách hóa mở cửa từ 10 giờ sáng.',
      'The department store is open from 10 a.m.'
    ),
    choices: ['ごご', 'ごぜん', 'ごまえ'],
    answer: 'ごぜん',
    word: words.morningHours
  },
  {
    ja: '__今月__、{国|くに}へ{帰|かえ}ります。',
    meaning: b('Tháng này tôi về nước.', "I'm going back to my country this month."),
    choices: ['こんがつ', 'せんげつ', 'こんげつ'],
    answer: 'こんげつ',
    word: words.thisMonth
  },
  {
    ja: '{電|でん}{車|しゃ}は__７時半__です。',
    meaning: b('Tàu chạy lúc 7 giờ rưỡi.', 'The train is at half past 7.'),
    choices: ['しちじはん', 'ななじはん', 'しちじぶん'],
    answer: 'しちじはん',
    word: w('{７時|しちじ}{半|はん}', '7 giờ rưỡi', 'half past 7')
  },
  {
    ja: 'バスは__９時１０分__です。',
    meaning: b('Xe buýt chạy lúc 9 giờ 10 phút.', 'The bus is at 9:10.'),
    choices: ['きゅうじじゅっぷん', 'くじじゅうふん', 'くじじゅっぷん'],
    answer: 'くじじゅっぷん',
    word: w('{９時|くじ}{１０分|じゅっぷん}', '9 giờ 10 phút', '9:10')
  },
  {
    ja: '{山|やま}{川|かわ}さんは__午後__{５|ご}{時|じ}まで{働|はたら}きます。',
    meaning: b('Anh Yamakawa làm việc đến 5 giờ chiều.', 'Mr. Yamakawa works until 5 p.m.'),
    choices: ['ごご', 'ごぜん', 'ここ'],
    answer: 'ごご',
    word: words.afternoonHours
  },
  {
    ja: 'お{誕|たん}{生|じょう}{日|び}は__何月__ですか？',
    meaning: b('Sinh nhật anh/chị vào tháng mấy?', 'What month is your birthday?'),
    choices: ['なにげつ', 'なんげつ', 'なんがつ'],
    answer: 'なんがつ',
    word: words.whatMonth
  },
  {
    ja: '__今週__、{大|だい}{学|がく}へ{行|い}きません。',
    meaning: b(
      'Tuần này tôi không đến trường đại học.',
      "I'm not going to the university this week."
    ),
    choices: ['せんしゅう', 'こんしゅう', 'いましゅう'],
    answer: 'こんしゅう',
    word: words.thisWeek
  },
  {
    ja: 'きのう、__何も__{勉|べん}{強|きょう}しませんでした。',
    meaning: b('Hôm qua tôi không học gì cả.', "I didn't study anything yesterday."),
    choices: ['だれも', 'なにも', 'いつも'],
    answer: 'なにも',
    word: words.nothing
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'まいあさ',
    after: '',
    choices: ['毎晩', '今朝', '毎朝', '毎昼'],
    answer: '毎朝',
    word: words.everyMorning
  },
  {
    reading: 'いま',
    after: '',
    choices: ['会', '分', '今', '金'],
    answer: '今',
    word: words.now
  },
  {
    reading: 'ひるやすみ',
    after: '',
    choices: ['昼休み', '朝休み', '昼何み', '晩休み'],
    answer: '昼休み',
    word: words.lunchBreak
  },
  {
    reading: 'まいしゅう',
    after: '',
    choices: ['今週', '毎月', '先週', '毎週'],
    answer: '毎週',
    word: words.everyWeek
  },
  {
    reading: 'なんようび',
    after: '',
    choices: ['休曜日', '何曜日', '今曜日', '何時日'],
    answer: '何曜日',
    word: words.whatWeekday
  },
  {
    reading: 'なんにち',
    after: '',
    choices: ['何月', '今日', '何日', '休日'],
    answer: '何日',
    word: words.whatDay
  }
];

const meaningChoice = {
  now: b('bây giờ, này', 'now, this'),
  time: b('giờ, thời gian', "o'clock, time"),
  minute: b('phút, chia', 'minute, divide'),
  half: b('rưỡi, nửa', 'half past, half'),
  noon: b('giữa trưa (12 giờ)', 'noon'),
  before: b('trước', 'before, front'),
  after: b('sau', 'after, back'),
  rest: b('nghỉ', 'rest'),
  every: b('mỗi', 'every'),
  what: b('gì, mấy', 'what, how many'),
  morning: b('buổi sáng', 'morning'),
  evening: b('buổi tối', 'evening'),
  book: b('sách', 'book'),
  meet: b('gặp, họp', 'meet, meeting'),
  thousand: b('nghìn', 'thousand')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '時',
    choices: [
      meaningChoice.evening,
      meaningChoice.time,
      meaningChoice.minute,
      meaningChoice.morning
    ],
    answer: meaningChoice.time,
    word: words.whatTime
  },
  {
    kanji: '半',
    choices: [meaningChoice.half, meaningChoice.noon, meaningChoice.thousand, meaningChoice.after],
    answer: meaningChoice.half,
    word: words.halfPastTen
  },
  {
    kanji: '後',
    choices: [meaningChoice.before, meaningChoice.half, meaningChoice.after, meaningChoice.every],
    answer: meaningChoice.after,
    word: words.afternoonHours
  },
  {
    kanji: '前',
    choices: [meaningChoice.after, meaningChoice.noon, meaningChoice.time, meaningChoice.before],
    answer: meaningChoice.before,
    word: words.morningHours
  },
  {
    kanji: '分',
    choices: [meaningChoice.every, meaningChoice.now, meaningChoice.minute, meaningChoice.half],
    answer: meaningChoice.minute,
    word: words.fiveMinutes
  },
  {
    kanji: '午',
    choices: [meaningChoice.thousand, meaningChoice.noon, meaningChoice.half, meaningChoice.rest],
    answer: meaningChoice.noon,
    word: words.nineMorning
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '今',
    hanViet: 'KIM',
    meanings: [meaningChoice.now],
    kun: ['いま'],
    on: ['こん'],
    words: [words.now, words.tonight, words.thisWeek, words.thisMonth],
    note: b(
      '今日 (きょう), 今朝 (けさ), 今年 (ことし) có cách đọc riêng cho cả từ.',
      '今日 (きょう), 今朝 (けさ) and 今年 (ことし) have readings of their own for the whole word.'
    )
  },
  {
    char: '朝',
    hanViet: 'TRIÊU, TRIỀU',
    meanings: [meaningChoice.morning],
    kun: ['あさ'],
    on: [],
    words: [words.morning, words.everyMorning],
    extraWords: [w('{朝|あさ}ごはん', 'bữa sáng, cơm sáng', 'breakfast')]
  },
  {
    char: '昼',
    hanViet: 'TRÚ',
    meanings: [b('buổi trưa, ban ngày', 'noon, daytime')],
    kun: ['ひる'],
    on: [],
    words: [words.noon, words.lunchBreak],
    extraWords: [w('{昼|ひる}ごはん', 'bữa trưa, cơm trưa', 'lunch')]
  },
  {
    char: '晩',
    hanViet: 'VÃN',
    meanings: [meaningChoice.evening],
    kun: [],
    on: ['ばん'],
    words: [words.evening, words.tonight, words.everyEvening],
    extraWords: [w('{晩|ばん}ごはん', 'bữa tối, cơm tối', 'dinner')]
  },
  {
    char: '時',
    hanViet: 'THỜI',
    meanings: [meaningChoice.time],
    kun: [],
    on: ['じ'],
    words: [words.one, words.seven, words.whatTime],
    extraWords: [w('{時|と}{計|けい}', 'đồng hồ', 'watch, clock')],
    note: b(
      'Trong 時計 (とけい), chữ 時 có cách đọc riêng là と.',
      'In 時計 (とけい), 時 has a special reading, と.'
    )
  },
  {
    char: '分',
    hanViet: 'PHÂN',
    meanings: [meaningChoice.minute],
    kun: [],
    on: ['ふん', 'ぷん', 'ぶん'],
    words: [words.fiveMinutes, words.tenMinutes],
    extraWords: [words.oneHalf]
  },
  {
    char: '半',
    hanViet: 'BÁN',
    meanings: [meaningChoice.half],
    kun: [],
    on: ['はん'],
    words: [words.halfPastTen],
    extraWords: [words.oneHalf]
  },
  {
    char: '午',
    hanViet: 'NGỌ',
    meanings: [meaningChoice.noon],
    kun: [],
    on: ['ご'],
    words: [words.morningHours, words.afternoonHours]
  },
  {
    char: '前',
    hanViet: 'TIỀN',
    meanings: [meaningChoice.before],
    kun: ['まえ'],
    on: ['ぜん'],
    words: [words.morningHours, words.nineMorning],
    extraWords: [
      w('{前|まえ}', 'phía trước, đằng trước', 'in front'),
      w('{名|な}{前|まえ}', 'tên', 'name')
    ]
  },
  {
    char: '後',
    hanViet: 'HẬU',
    meanings: [meaningChoice.after],
    kun: ['うし'],
    on: ['ご'],
    words: [words.afternoonHours, words.threeAfternoon],
    extraWords: [w('{後|うし}ろ', 'phía sau, đằng sau', 'behind')]
  },
  {
    char: '休',
    hanViet: 'HƯU',
    meanings: [meaningChoice.rest],
    kun: ['やす'],
    on: [],
    words: [words.rest, words.lunchBreak, words.toRest]
  },
  {
    char: '毎',
    hanViet: 'MỖI',
    meanings: [meaningChoice.every],
    kun: [],
    on: ['まい'],
    words: [words.everyDay, words.everyWeek, words.everyMonth, words.everyYear]
  },
  {
    char: '何',
    hanViet: 'HÀ',
    meanings: [meaningChoice.what],
    kun: ['なん', 'なに'],
    on: [],
    words: [words.what, words.whatTime, words.whatWeekday],
    extraWords: [words.nothing]
  }
];

const unit4Content: Unit4Content<Bilingual> = {
  picture: {
    scenesCaption: b('Ba buổi trong ngày', 'Three parts of the day'),
    boardCaption: b('Giờ mở cửa của một thư viện', 'The opening hours of a library'),
    openingNote: b(
      'Trên bảng giờ, người Nhật viết số bằng chữ số, còn giờ, phút, sáng, chiều viết bằng kanji. Dấu ～ nghĩa là "đến": 午前９時～午後７時 là từ 9 giờ sáng đến 7 giờ tối. Tên các thứ trong tuần được viết tắt bằng chữ đầu: 火～金 là từ 火曜日 đến 金曜日, 土・日 là 土曜日 và 日曜日.',
      'On a sign with hours, the numbers are digits, while the words for hours, minutes, a.m. and p.m. are kanji. The mark ～ means "to": 午前９時～午後７時 is from 9 a.m. to 7 p.m. The days of the week are shortened to their first kanji: 火～金 is 火曜日 to 金曜日, and 土・日 is 土曜日 and 日曜日.'
    ),
    clockLabel: b('Đồng hồ chỉ', 'The clock shows'),
    scenes,
    board
  },
  partA: {
    kanji: '今朝昼晩時分半',
    groups: groupsA,
    tables: [minuteTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '午前後休毎何',
    groups: groupsB,
    tables: [periodTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Mấy giờ rồi?', 'What time is it?'),
      hint: taskHint(
        'Xem đồng hồ rồi chọn cách đọc đúng.',
        'Look at the clock and choose the right reading.',
        '4-A'
      ),
      questions: clockQuestions
    },
    {
      title: b('Chữ 分 đọc thế nào?', 'How is 分 read?'),
      hint: taskHint('Chọn cách đọc của cả từ.', 'Choose the reading of the whole word.', '4-A'),
      questions: minuteReadings
    },
    {
      title: b('Chữ 今 và chữ 毎 đọc thế nào?', 'How are 今 and 毎 read?'),
      hint: taskHint(
        'Chọn cách đọc của cả từ.',
        'Choose the reading of the whole word.',
        '4-A',
        '4-B'
      ),
      questions: wordReadings
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit4Content(locale: Locale): Unit4Content {
  return unitContentIn(unit4Content, locale);
}
