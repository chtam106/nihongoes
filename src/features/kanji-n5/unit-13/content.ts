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
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';

/** Unit 13: opposites such as bright and dark. Written for this page only. */

export type Unit13Scene =
  | 'bright'
  | 'dark'
  | 'many'
  | 'few'
  | 'long'
  | 'short'
  | 'heavy'
  | 'light'
  | 'good'
  | 'bad'
  | 'wide'
  | 'early';

export type SceneWord<T = string> = {
  scene: Unit13Scene;
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit13Picture<T = string> = {
  caption: T;
  /** Two pictures side by side: opposites, but for the last two words. */
  pairs: {
    opposite: boolean;
    words: SceneWord<T>[];
  }[];
};

export type Unit13Content<T = string> = UnitContent<T> & { picture: Unit13Picture<T> };

const words = {
  bright: w('{明|あか}るい', 'sáng; vui vẻ (tính cách)', 'bright (light); cheerful (personality)'),
  dark: w('{暗|くら}い', 'tối, thiếu ánh sáng; u ám (tính cách)', 'dark; gloomy (personality)'),
  brightRoom: w('{明|あか}るい{部|へ}{屋|や}', 'căn phòng sáng', 'a bright room'),
  darkRoom: w('{暗|くら}い{部|へ}{屋|や}', 'căn phòng tối', 'a dark room'),
  wide: w('{広|ひろ}い', 'rộng', 'spacious, wide'),
  wideShop: w('{広|ひろ}い{店|みせ}', 'cửa hàng rộng', 'a spacious shop'),
  many: w('{多|おお}い', 'nhiều, đông (tả số lượng)', 'many, a lot of (amount)'),
  few: w('{少|すく}ない', 'ít, không nhiều (tả số lượng)', 'few, not many (amount)'),
  manyPeople: w('{人|ひと}が{多|おお}い', 'đông người', 'there are many people'),
  fewPeople: w('{人|ひと}が{少|すく}ない', 'ít người, vắng', 'there are few people'),
  aLittle: w('{少|すこ}し', 'một chút, một ít', 'a little, a few'),
  aLittleMore: w('もう{少|すこ}し', 'thêm một chút nữa', 'a little more'),
  long: w('{長|なが}い', 'dài', 'long'),
  short: w('{短|みじか}い', 'ngắn', 'short'),
  longLetter: w('{長|なが}い{手|て}{紙|がみ}', 'lá thư dài', 'a long letter'),
  shortLetter: w('{短|みじか}い{手|て}{紙|がみ}', 'lá thư ngắn', 'a short letter'),
  president: w('{社|しゃ}{長|ちょう}', 'giám đốc công ty', 'company president'),
  bad: w('{悪|わる}い', 'xấu, tệ (không tốt)', 'bad'),
  badWeather: w('{天|てん}{気|き}が{悪|わる}い', 'thời tiết xấu', 'the weather is bad'),
  heavy: w('{重|おも}い', 'nặng', 'heavy'),
  light: w('{軽|かる}い', 'nhẹ', 'light (weight)'),
  early: w('{早|はや}い', 'sớm', 'early'),
  earlyAdverb: w('{早|はや}く', 'sớm (nói kèm hành động)', 'early (goes with an action)'),
  goHomeEarly: w('{早|はや}く{帰|かえ}ります', 'về nhà sớm', 'to go home early'),
  strong: w('{強|つよ}い', 'mạnh, khỏe (có sức lực)', 'strong'),
  strongDrink: w('{強|つよ}いお{酒|さけ}', 'rượu mạnh', 'a strong alcoholic drink')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Sáng và tối', 'Bright and dark'),
    words: [words.bright, words.dark, words.brightRoom, words.darkRoom],
    notes: [
      b(
        'Chữ 明 ghép từ 日 (mặt trời) và 月 (mặt trăng) của Bài 1. Để dễ nhớ: có cả hai thì rất sáng.',
        '明 is made of 日 (sun) and 月 (moon) from Unit 1. A way to remember it: with both of them, it is very bright.'
      ),
      b(
        '明るい viết thêm るい sau chữ 明, còn các tính từ khác của bài này phần lớn chỉ thêm い: 暗い, 広い.',
        '明るい has るい after the kanji, while most other adjectives of this unit only have い: 暗い, 広い.'
      )
    ]
  },
  {
    title: b('Rộng', 'Spacious'),
    words: [words.wide, words.wideShop],
    notes: [
      b(
        '広い dùng cho phòng, nhà, cửa hàng, công viên, đường phố. Đồ vật lớn như túi, xe thì dùng 大きい (Bài 6).',
        '広い is for rooms, houses, shops, parks and streets. For big things such as a bag or a car, use 大きい (Unit 6).'
      )
    ]
  },
  {
    title: b('Nhiều và ít', 'Many and few'),
    words: [words.many, words.few, words.manyPeople, words.fewPeople],
    notes: [
      b(
        '多い và 少ない đứng sau danh từ và が: đông người là 人が多い, không nói 多い人.',
        '多い and 少ない come after the noun and が: "many people" is 人が多い, not 多い人.'
      ),
      b(
        '少ない nghĩa là "ít". Chữ ない ở đây là một phần của từ, không phải dạng phủ định.',
        '少ない means "few". The ない here is part of the word, not a negative ending.'
      )
    ]
  },
  {
    title: b('Một chút', 'A little'),
    words: [words.aLittle, words.aLittleMore],
    notes: [
      b(
        'Chữ 少 có hai cách đọc. Hãy nhìn hiragana đứng sau: 少ない đọc là すくない, 少し đọc là すこし.',
        '少 has two readings. Look at the hiragana after it: 少ない is すくない and 少し is すこし.'
      )
    ]
  }
];

const formTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: chữ kanji giữ nguyên, phần đuôi thay đổi',
    'Summary: the kanji stays, the ending changes'
  ),
  columns: [b('Từ', 'Word'), b('Nối câu', 'Joining'), b('Quá khứ', 'Past')],
  rows: [
    [{ ja: '{明|あか}るい' }, { ja: '{明|あか}るくて' }, { ja: '{明|あか}るかった' }],
    [{ ja: '{広|ひろ}い' }, { ja: '{広|ひろ}くて' }, { ja: '{広|ひろ}かった' }],
    [{ ja: '{多|おお}い' }, { ja: '{多|おお}くて' }, { ja: '{多|おお}かった' }],
    [{ ja: '{少|すく}ない' }, { ja: '{少|すく}なくて' }, { ja: '{少|すく}なかった' }]
  ],
  notes: [
    b(
      'Chỉ chữ い cuối cùng thay đổi. Cách đọc của kanji không đổi, và các tính từ ở phần 13-B cũng vậy.',
      'Only the last い changes. The reading of the kanji stays the same, and the adjectives of section 13-B work the same way.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 明, 暗, 時 và 晩 (Bài 4) đều có 日 ở bên trái, nên hãy nhìn bên phải: 明 có 月, 暗 có 立 (Bài 12) ở trên và 日 ở dưới.',
    'Easy to mix up: 明, 暗, 時 and 晩 (Unit 4) all have 日 on the left, so look at the right side: 明 has 月, while 暗 has 立 (Unit 12) above 日.'
  ),
  b(
    '広 và 店 (Bài 10) có phần mái che giống nhau. Bên trong 広 chỉ có hai nét, bên trong 店 có một ô vuông nhỏ ở dưới.',
    '広 and 店 (Unit 10) share the same roof. Inside, 広 has only two strokes, while 店 has a small box at the bottom.'
  ),
  b(
    '少 (ít) là chữ 小 (nhỏ, Bài 6) thêm một nét phẩy dài ở dưới. 小さい nói về kích thước, 少ない nói về số lượng.',
    '少 (few) is 小 (small, Unit 6) with a long slanting stroke below. 小さい is about size, 少ない about number.'
  ),
  b(
    '多 là hai phần giống hệt nhau xếp chồng lên nhau. Phần đó cũng là nửa bên trái của 外 (Bài 8).',
    '多 is the same part written twice, one on top of the other. That part is also the left half of 外 (Unit 8).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: 'A',
      ja: '{新|あたら}しい{部|へ}{屋|や}はどうですか？',
      meaning: b('Phòng mới thế nào?', 'How is your new room?')
    },
    {
      speaker: 'B',
      ja: '__{明|あか}るくて__、__{広|ひろ}い__です。でも、{駅|えき}から__{少|すこ}し__{遠|とお}いです。',
      meaning: b(
        'Phòng sáng và rộng. Nhưng hơi xa ga.',
        "It's bright and spacious. But it's a little far from the station."
      )
    }
  ],
  [
    {
      speaker: 'A',
      ja: '__{暗|くら}い__ですね。{電|でん}{気|き}をつけましょうか？',
      meaning: b('Tối nhỉ. Để tôi bật đèn nhé?', "It's dark, isn't it? Shall I turn on the light?")
    },
    {
      speaker: 'B',
      ja: 'ええ、お{願|ねが}いします。',
      meaning: b('Vâng, nhờ anh/chị.', 'Yes, please.')
    }
  ],
  [
    {
      ja: 'この{喫|きっ}{茶|さ}{店|てん}は、{土|ど}{曜|よう}{日|び}は{人|ひと}が__{多|おお}い__ですが、{月|げつ}{曜|よう}{日|び}は__{少|すく}ない__です。',
      meaning: b(
        'Quán cà phê này đông vào thứ bảy nhưng vắng vào thứ hai.',
        'This cafe is crowded on Saturdays, but there are few people on Mondays.'
      )
    }
  ],
  [
    {
      speaker: 'A',
      ja: 'お{茶|ちゃ}、__もう{少|すこ}し__いかがですか？',
      meaning: b('Anh/Chị dùng thêm chút trà nữa nhé?', 'Would you like a little more tea?')
    },
    {
      speaker: 'B',
      ja: 'ありがとうございます。じゃ、__{少|すこ}し__お{願|ねが}いします。',
      meaning: b('Cảm ơn anh/chị. Vậy cho tôi xin một chút.', 'Thank you. Just a little, then.')
    }
  ],
  [
    {
      ja: 'きのう、{海|うみ}へ{行|い}きました。{朝|あさ}は{人|ひと}が__{少|すく}なかった__ですが、{昼|ひる}はとても__{多|おお}かった__です。',
      meaning: b(
        'Hôm qua tôi đi biển. Buổi sáng thì vắng nhưng buổi trưa thì rất đông.',
        'Yesterday I went to the beach. There were few people in the morning, but a lot at noon.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Dài và ngắn', 'Long and short'),
    words: [words.long, words.short, words.longLetter, words.shortLetter],
    notes: [
      b(
        '長い và 短い dùng cho cả đồ vật (tóc, váy, lá thư) và thời gian (kỳ nghỉ, chuyến công tác).',
        '長い and 短い are for things (hair, a skirt, a letter) and for time (a vacation, a business trip).'
      )
    ]
  },
  {
    title: b('Người đứng đầu', 'The head of a group'),
    words: [words.president],
    notes: [
      b(
        'Đứng cuối một từ chỉ chức vụ, 長 nghĩa là người đứng đầu và đọc là ちょう: 社長 (しゃちょう) là người đứng đầu công ty.',
        'At the end of a job title 長 means "head" and is read ちょう: 社長 (しゃちょう) is the head of a company.'
      )
    ]
  },
  {
    title: b('Xấu, tệ', 'Bad'),
    words: [words.bad, words.badWeather],
    notes: [
      b(
        'Từ trái nghĩa với 悪い là いい, thường viết bằng hiragana: 天気がいい, 天気が悪い.',
        'The opposite of 悪い is いい, usually written in hiragana: 天気がいい, 天気が悪い.'
      )
    ]
  },
  {
    title: b('Nặng và nhẹ', 'Heavy and light'),
    words: [words.heavy, words.light]
  },
  {
    title: b('Sớm', 'Early'),
    words: [words.early, words.earlyAdverb, words.goHomeEarly],
    notes: [
      b(
        'Trước động từ thì い đổi thành く: 早く帰ります là về nhà sớm.',
        'Before a verb い becomes く: 早く帰ります is to go home early.'
      ),
      b(
        '早い là sớm (thời gian). "Nhanh" (tốc độ) cũng đọc là はやい nhưng viết bằng chữ khác: 速い.',
        '早い is early (time). "Fast" (speed) is also read はやい but is written with another kanji: 速い.'
      )
    ]
  },
  {
    title: b('Chữ cũ, cách đọc mới', 'A known kanji with a new reading'),
    words: [words.strong, words.strongDrink],
    notes: [
      b(
        'Chữ 強 (Bài 11) đọc là きょう trong 勉強. Đứng trước い nó đọc là つよ: 強い.',
        '強 (Unit 11) is read きょう in 勉強. Before い it is つよ: 強い.'
      )
    ]
  }
];

const oppositeTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cặp trái nghĩa', 'Summary: pairs of opposites'),
  columns: [b('Từ', 'Word'), b('Trái nghĩa', 'Opposite'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{明|あか}るい' }, { ja: '{暗|くら}い' }, b('sáng - tối', 'bright - dark')],
    [{ ja: '{広|ひろ}い' }, { ja: '{狭|せま}い' }, b('rộng - chật, hẹp', 'spacious - cramped')],
    [{ ja: '{多|おお}い' }, { ja: '{少|すく}ない' }, b('nhiều - ít', 'many - few')],
    [{ ja: '{長|なが}い' }, { ja: '{短|みじか}い' }, b('dài - ngắn', 'long - short')],
    [{ ja: '{重|おも}い' }, { ja: '{軽|かる}い' }, b('nặng - nhẹ', 'heavy - light')],
    [{ ja: '{早|はや}い' }, { ja: '{遅|おそ}い' }, b('sớm - muộn', 'early - late')]
  ],
  notes: [
    b('Thêm một cặp: いい (tốt) và 悪い (xấu).', 'One more pair: いい (good) and 悪い (bad).'),
    b(
      'Chữ 狭 và chữ 遅 chỉ cần đọc được, chưa cần viết.',
      'You only need to read 狭 and 遅, not write them yet.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 軽 và 転 (Bài 5) đều có 車 (xe) ở bên trái. Phía dưới bên phải của 軽 là 土 (Bài 1).',
    'Easy to mix up: 軽 and 転 (Unit 5) both have 車 (car) on the left. The bottom right of 軽 is 土 (Unit 1).'
  ),
  b(
    '重 và 車 (Bài 5): 重 có một nét phẩy ở trên cùng, và nhiều hơn 車 một nét ngang ở phần dưới. Nét dọc của 車 chạy xuyên qua nét ngang cuối, nét dọc của 重 thì dừng ở đó.',
    '重 and 車 (Unit 5): 重 has a slanting stroke at the very top and one more line in its lower part. The vertical line of 車 runs through the last horizontal line, while that of 重 stops there.'
  ),
  b(
    '早 có 日 ở trên và 十 (Bài 2) ở dưới. Trong 朝 (Bài 4), nửa bên trái có thêm một chữ 十 nữa ở trên 日.',
    '早 has 日 on top and 十 (Unit 2) below. In 朝 (Unit 4) the left half has one more 十 above 日.'
  ),
  b(
    'Bên trái của 短 cũng là phần nằm trong chữ 医 (Bài 3). Bên phải có một ô vuông nhỏ giữa hai nét ngang dài.',
    'The left side of 短 is also the part inside 医 (Unit 3). The right side has a small box between two long lines.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: 'A',
      ja: 'そのかばんは__{重|おも}い__ですか？',
      meaning: b('Cái cặp đó có nặng không?', 'Is that bag heavy?')
    },
    {
      speaker: 'B',
      ja: 'いいえ、{今日|きょう}は{本|ほん}がありませんから、__{軽|かる}い__です。',
      meaning: b(
        'Không, hôm nay trong cặp không có sách nên nhẹ.',
        "No, there are no books in it today, so it's light."
      )
    }
  ],
  [
    {
      ja: '{去|きょ}{年|ねん}は{髪|かみ}が__{長|なが}かった__ですが、{今|いま}は__{短|みじか}い__です。',
      meaning: b(
        'Năm ngoái tóc tôi dài nhưng bây giờ thì ngắn.',
        "Last year my hair was long, but now it's short."
      )
    }
  ],
  [
    {
      speaker: 'A',
      ja: '{来|らい}{週|しゅう}の{出|しゅっ}{張|ちょう}は__{長|なが}い__ですか？',
      meaning: b(
        'Chuyến công tác tuần sau có dài không?',
        'Is your business trip next week a long one?'
      )
    },
    {
      speaker: 'B',
      ja: 'いいえ、__{短|みじか}い__です。{２日|ふつか}だけです。',
      meaning: b('Không, ngắn thôi. Chỉ 2 ngày.', "No, it's short. Only two days.")
    }
  ],
  [
    {
      ja: '{今日|きょう}は{天|てん}{気|き}が__{悪|わる}い__ですから、うちで{映|えい}{画|が}を{見|み}ます。',
      meaning: b(
        'Hôm nay thời tiết xấu nên tôi xem phim ở nhà.',
        "The weather is bad today, so I'm going to watch a movie at home."
      )
    }
  ],
  [
    {
      ja: 'あしたは{会|かい}{議|ぎ}の{時|じ}{間|かん}が__{早|はや}い__です。ですから、{今|こん}{晩|ばん}は__{早|はや}く__{寝|ね}ます。',
      meaning: b(
        'Ngày mai cuộc họp bắt đầu sớm. Vì vậy tối nay tôi đi ngủ sớm.',
        "Tomorrow's meeting is early. So I'm going to bed early tonight."
      )
    }
  ],
  [
    {
      speaker: 'A',
      ja: 'このお{酒|さけ}は__{強|つよ}い__ですか？',
      meaning: b('Rượu này có mạnh không?', 'Is this drink strong?')
    },
    {
      speaker: 'B',
      ja: 'ええ、とても__{強|つよ}い__です。{水|みず}を{入|い}れて{飲|の}んでください。',
      meaning: b(
        'Vâng, rất mạnh. Anh/Chị pha thêm nước rồi hãy uống.',
        'Yes, very strong. Please add some water before you drink it.'
      )
    }
  ]
];

const oppositeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '__明るい__',
    choices: ['軽い', '暗い', '短い'],
    answer: '暗い',
    word: words.dark,
    why: b('明るい là sáng, 暗い là tối.', '明るい is bright and 暗い is dark.')
  },
  {
    ja: '{人|ひと}が__多い__',
    choices: ['少ない', '広い', '長い'],
    answer: '少ない',
    word: words.few,
    why: b('多い là nhiều, đông, còn 少ない là ít.', '多い is many and 少ない is few.')
  },
  {
    ja: '__長い__',
    choices: ['重い', '広い', '短い'],
    answer: '短い',
    word: words.short,
    why: b('長い là dài, 短い là ngắn.', '長い is long and 短い is short.')
  },
  {
    ja: '__軽い__',
    choices: ['早い', '重い', '悪い'],
    answer: '重い',
    word: words.heavy,
    why: b('軽い là nhẹ, 重い là nặng.', '軽い is light and 重い is heavy.')
  },
  {
    ja: '{天|てん}{気|き}が__いい__',
    choices: ['悪い', '暗い', '軽い'],
    answer: '悪い',
    word: words.bad,
    why: b(
      '天気がいい là thời tiết đẹp, 天気が悪い là thời tiết xấu.',
      '天気がいい is good weather and 天気が悪い is bad weather.'
    )
  },
  {
    ja: '{遅|おそ}い',
    choices: ['少ない', '強い', '早い'],
    answer: '早い',
    word: words.early,
    why: b('遅い là muộn, 早い là sớm.', '遅い is late and 早い is early.')
  }
];

const formQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'もう__少し__',
    choices: ['すくし', 'すこし', 'ちいし'],
    answer: 'すこし',
    word: words.aLittleMore,
    why: b('Trước し, chữ 少 đọc là すこ.', 'Before し, 少 is read すこ.')
  },
  {
    ja: '{店|みせ}が__少なかった__です',
    choices: ['すくなかった', 'すこなかった', 'すくないかった'],
    answer: 'すくなかった',
    word: w('{少|すく}なかった', 'ít (quá khứ)', 'were few'),
    why: b(
      'Trước ない, chữ 少 đọc là すく. Dạng quá khứ bỏ い, thêm かった.',
      'Before ない, 少 is read すく. For the past, drop い and add かった.'
    )
  },
  {
    ja: '__明るくて__、いい{部|へ}{屋|や}です',
    choices: ['あかくて', 'あかるて', 'あかるくて'],
    answer: 'あかるくて',
    word: w('{明|あか}るくて', 'sáng và ...', 'bright and ...'),
    why: b(
      '明 đọc là あか, sau đó đọc cả るくて. あかくて là của 赤い (màu đỏ).',
      '明 is あか, then read るくて in full. あかくて comes from 赤い (red).'
    )
  },
  {
    ja: '__早く__{起|お}きます',
    choices: ['はやい', 'はやく', 'あさく'],
    answer: 'はやく',
    word: words.earlyAdverb,
    why: b('Trước động từ, 早い đổi thành 早く.', 'Before a verb, 早い becomes 早く.')
  },
  {
    ja: '__強い__お{酒|さけ}',
    choices: ['つよい', 'きょうい', 'べんい'],
    answer: 'つよい',
    word: words.strongDrink,
    why: b('Trước い, chữ 強 đọc là つよ.', 'Before い, 強 is read つよ.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'この{喫|きっ}{茶|さ}{店|てん}はちょっと__暗い__です。',
    meaning: b('Quán cà phê này hơi tối.', 'This cafe is a bit dark.'),
    choices: ['くらい', 'くろい', 'かるい'],
    answer: 'くらい',
    word: words.dark
  },
  {
    ja: '{日|にち}{曜|よう}{日|び}、デパートは{人|ひと}が__多い__です。',
    meaning: b(
      'Chủ nhật, cửa hàng bách hóa đông người.',
      'There are many people at the department store on Sundays.'
    ),
    choices: ['とおい', 'おおきい', 'おおい'],
    answer: 'おおい',
    word: words.many
  },
  {
    ja: 'このスカートはちょっと__長い__です。',
    meaning: b('Chiếc váy này hơi dài.', 'This skirt is a bit long.'),
    choices: ['ひろい', 'ながい', 'たかい'],
    answer: 'ながい',
    word: words.long
  },
  {
    ja: '{今年|ことし}の{夏|なつ}{休|やす}みは__短かった__です。',
    meaning: b('Kỳ nghỉ hè năm nay ngắn.', "This year's summer vacation was short."),
    choices: ['みじかかった', 'みじかった', 'みじかいかった'],
    answer: 'みじかかった',
    word: w('{短|みじか}かった', 'ngắn (quá khứ)', 'was short')
  },
  {
    ja: 'きのうは{天|てん}{気|き}が__悪かった__です。',
    meaning: b('Hôm qua thời tiết xấu.', 'The weather was bad yesterday.'),
    choices: ['わかかった', 'わるいかった', 'わるかった'],
    answer: 'わるかった',
    word: w('{悪|わる}かった', 'xấu, tệ (quá khứ)', 'was bad')
  },
  {
    ja: '__広い__{公|こう}{園|えん}を{散|さん}{歩|ぽ}しました。',
    meaning: b('Tôi đã đi dạo trong một công viên rộng.', 'I took a walk in a large park.'),
    choices: ['くろい', 'ひろい', 'ひくい'],
    answer: 'ひろい',
    word: words.wide
  },
  {
    ja: 'この{町|まち}は{店|みせ}が__少ない__です。',
    meaning: b('Thị trấn này ít cửa hàng.', 'There are few shops in this town.'),
    choices: ['すくない', 'すこない', 'ちいない'],
    answer: 'すくない',
    word: words.few
  },
  {
    ja: 'あの{方|かた}は__社長__です。',
    meaning: b('Vị kia là giám đốc công ty.', 'That person is the company president.'),
    choices: ['しゃいん', 'しゃなが', 'しゃちょう'],
    answer: 'しゃちょう',
    word: words.president
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'あか',
    after: 'るい',
    choices: ['時', '暗', '明', '晩'],
    answer: '明',
    word: words.bright
  },
  {
    reading: 'すこ',
    after: 'し',
    choices: ['小', '少', '水', '多'],
    answer: '少',
    word: words.aLittle
  },
  {
    reading: 'おも',
    after: 'い',
    choices: ['重', '車', '軽', '黒'],
    answer: '重',
    word: words.heavy
  },
  {
    reading: 'かる',
    after: 'い',
    choices: ['転', '車', '重', '軽'],
    answer: '軽',
    word: words.light
  },
  {
    reading: 'はや',
    after: 'い',
    choices: ['朝', '早', '昼', '白'],
    answer: '早',
    word: words.early
  },
  {
    reading: 'つよ',
    after: 'い',
    choices: ['勉', '短', '強', '教'],
    answer: '強',
    word: words.strong
  }
];

const meaningChoice = {
  bright: b('sáng', 'bright'),
  dark: b('tối (thiếu ánh sáng)', 'dark'),
  wide: b('rộng', 'wide, spacious'),
  many: b('nhiều', 'many'),
  few: b('ít', 'few, a little'),
  long: b('dài', 'long'),
  short: b('ngắn', 'short'),
  bad: b('xấu, tệ', 'bad'),
  heavy: b('nặng', 'heavy'),
  light: b('nhẹ', 'light (weight)'),
  early: b('sớm', 'early'),
  car: b('xe', 'car, vehicle'),
  morning: b('buổi sáng', 'morning'),
  shop: b('cửa hàng', 'shop'),
  outside: b('bên ngoài', 'outside'),
  doctor: b('chữa bệnh', 'medicine, healing')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '明',
    choices: [meaningChoice.dark, meaningChoice.bright, meaningChoice.light, meaningChoice.many],
    answer: meaningChoice.bright,
    word: words.bright
  },
  {
    kanji: '広',
    choices: [meaningChoice.shop, meaningChoice.long, meaningChoice.bad, meaningChoice.wide],
    answer: meaningChoice.wide,
    word: words.wide
  },
  {
    kanji: '多',
    choices: [meaningChoice.many, meaningChoice.outside, meaningChoice.heavy, meaningChoice.few],
    answer: meaningChoice.many,
    word: words.many
  },
  {
    kanji: '少',
    choices: [meaningChoice.short, meaningChoice.early, meaningChoice.few, meaningChoice.light],
    answer: meaningChoice.few,
    word: words.few
  },
  {
    kanji: '長',
    choices: [meaningChoice.wide, meaningChoice.long, meaningChoice.short, meaningChoice.heavy],
    answer: meaningChoice.long,
    word: words.long
  },
  {
    kanji: '短',
    choices: [meaningChoice.short, meaningChoice.doctor, meaningChoice.few, meaningChoice.bad],
    answer: meaningChoice.short,
    word: words.short
  },
  {
    kanji: '悪',
    choices: [meaningChoice.dark, meaningChoice.heavy, meaningChoice.early, meaningChoice.bad],
    answer: meaningChoice.bad,
    word: words.bad
  },
  {
    kanji: '重',
    choices: [meaningChoice.car, meaningChoice.light, meaningChoice.heavy, meaningChoice.long],
    answer: meaningChoice.heavy,
    word: words.heavy
  },
  {
    kanji: '軽',
    choices: [meaningChoice.car, meaningChoice.light, meaningChoice.few, meaningChoice.wide],
    answer: meaningChoice.light,
    word: words.light
  },
  {
    kanji: '早',
    choices: [meaningChoice.early, meaningChoice.bright, meaningChoice.morning, meaningChoice.dark],
    answer: meaningChoice.early,
    word: words.early
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '明',
    hanViet: 'MINH',
    meanings: [meaningChoice.bright],
    kun: ['あか'],
    on: [],
    words: [words.bright, words.brightRoom]
  },
  {
    char: '暗',
    hanViet: 'ÁM',
    meanings: [meaningChoice.dark],
    kun: ['くら'],
    on: ['あん'],
    words: [words.dark, words.darkRoom],
    extraWords: [
      w('{暗|あん}{証|しょう}{番|ばん}{号|ごう}', 'mã PIN', 'PIN (personal identification number)')
    ]
  },
  {
    char: '広',
    hanViet: 'QUẢNG',
    meanings: [meaningChoice.wide],
    kun: ['ひろ'],
    on: [],
    words: [words.wide, words.wideShop],
    extraWords: [w('{広|ひろ}{島|しま}', 'Hiroshima', 'Hiroshima')]
  },
  {
    char: '多',
    hanViet: 'ĐA',
    meanings: [meaningChoice.many],
    kun: ['おお'],
    on: [],
    words: [words.many, words.manyPeople]
  },
  {
    char: '少',
    hanViet: 'THIẾU',
    meanings: [meaningChoice.few],
    kun: ['すく', 'すこ'],
    on: [],
    words: [words.few, words.aLittle, words.aLittleMore]
  },
  {
    char: '長',
    hanViet: 'TRƯỜNG, TRƯỞNG',
    meanings: [b('dài', 'long'), b('người đứng đầu', 'head, chief')],
    kun: ['なが'],
    on: ['ちょう'],
    words: [words.long, words.president],
    extraWords: [w('{部|ぶ}{長|ちょう}', 'trưởng phòng', 'department manager')]
  },
  {
    char: '短',
    hanViet: 'ĐOẢN',
    meanings: [meaningChoice.short],
    kun: ['みじか'],
    on: [],
    words: [words.short, words.shortLetter]
  },
  {
    char: '悪',
    hanViet: 'ÁC',
    meanings: [meaningChoice.bad],
    kun: ['わる'],
    on: [],
    words: [words.bad, words.badWeather]
  },
  {
    char: '重',
    hanViet: 'TRỌNG',
    meanings: [meaningChoice.heavy],
    kun: ['おも'],
    on: [],
    words: [words.heavy]
  },
  {
    char: '軽',
    hanViet: 'KHINH',
    meanings: [meaningChoice.light],
    kun: ['かる'],
    on: [],
    words: [words.light]
  },
  {
    char: '早',
    hanViet: 'TẢO',
    meanings: [meaningChoice.early],
    kun: ['はや'],
    on: [],
    words: [words.early, words.earlyAdverb, words.goHomeEarly]
  }
];

const unit13Content: Unit13Content<Bilingual> = {
  picture: {
    caption: b(
      'Năm cặp trái nghĩa, thêm 広い (rộng) và 早い (sớm)',
      'Five pairs of opposites, plus 広い (spacious) and 早い (early)'
    ),
    pairs: [
      {
        opposite: true,
        words: [
          {
            scene: 'bright',
            word: '明るい',
            meaning: b('sáng', 'bright')
          },
          {
            scene: 'dark',
            word: '暗い',
            meaning: b('tối', 'dark')
          }
        ]
      },
      {
        opposite: true,
        words: [
          {
            scene: 'many',
            word: '多い',
            meaning: b('nhiều', 'many')
          },
          {
            scene: 'few',
            word: '少ない',
            meaning: b('ít', 'few')
          }
        ]
      },
      {
        opposite: true,
        words: [
          {
            scene: 'long',
            word: '長い',
            meaning: b('dài', 'long')
          },
          {
            scene: 'short',
            word: '短い',
            meaning: b('ngắn', 'short')
          }
        ]
      },
      {
        opposite: true,
        words: [
          {
            scene: 'heavy',
            word: '重い',
            meaning: b('nặng', 'heavy')
          },
          {
            scene: 'light',
            word: '軽い',
            meaning: b('nhẹ', 'light')
          }
        ]
      },
      {
        opposite: true,
        words: [
          {
            scene: 'good',
            word: 'いい',
            meaning: b('tốt, đẹp', 'good')
          },
          {
            scene: 'bad',
            word: '悪い',
            meaning: b('xấu', 'bad')
          }
        ]
      },
      {
        opposite: false,
        words: [
          {
            scene: 'wide',
            word: '広い',
            meaning: b('rộng', 'spacious')
          },
          {
            scene: 'early',
            word: '早い',
            meaning: b('sớm', 'early')
          }
        ]
      }
    ]
  },
  partA: {
    kanji: '明暗広多少',
    groups: groupsA,
    tables: [formTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '長短悪重軽早',
    groups: groupsB,
    tables: [oppositeTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Tìm từ trái nghĩa', 'Find the opposite'),
      hint: taskHint(
        'Chọn từ trái nghĩa với từ trong đề.',
        'Choose the opposite of the word given.',
        '13-A',
        '13-B'
      ),
      questions: oppositeQuestions
    },
    {
      title: b('Từ gạch chân đọc thế nào?', 'How is the underlined word read?'),
      hint: taskHint(
        'Chú ý phần hiragana đứng sau chữ kanji.',
        'Watch the hiragana after the kanji.',
        '13-A',
        '13-B'
      ),
      questions: formQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit13Content(locale: Locale): Unit13Content {
  return unitContentIn(unit13Content, locale);
}
