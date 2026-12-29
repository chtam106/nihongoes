import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import { man, person, woman } from '@/features/kanji-n5/people.ts';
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

/** Unit 43: the weather of the four seasons, tickets, flowers and fire, what goes up, down or out. Written for this page only. */

/** What the opening picture says. */
export type Unit43Picture<T = string> = {
  seasonsCaption: T;
  seasonsNote: T;
  seasons: {
    id: 'spring' | 'summer' | 'autumn' | 'winter';
    word: string;
    meaning: T;
  }[];
  /** The words of the drawing, listed under it. */
  words: { word: string; meaning: T }[];
  scenesCaption: T;
  scenes: { id: 'tickets' | 'candle' | 'meet'; word: string; meaning: T }[];
};

export type Unit43Content<T = string> = UnitContent<T> & { picture: Unit43Picture<T> };

const words = {
  rice: w('{米|こめ}', 'gạo', 'rice (uncooked)'),
  dictionary: w('{辞|じ}{書|しょ}', 'từ điển', 'dictionary'),
  ticket: w('{切|きっ}{符|ぷ}', 'vé tàu xe', 'ticket (for a train, a bus, ...)'),
  hot: w('{暑|あつ}い', 'nóng (thời tiết)', 'hot (weather)'),
  cold: w('{寒|さむ}い', 'lạnh, rét (thời tiết)', 'cold (weather)'),
  warm: w('{暖|あたた}かい', 'ấm (thời tiết, căn phòng, ...)', 'warm (weather, a room, ...)'),
  strange: w('{変|へん} [な]', 'lạ, kỳ quặc', 'strange, odd'),
  easy: w('{楽|らく} [な]', 'nhàn, nhàn nhã', 'easy, not tiring'),
  depart: w('{出|しゅっ}{発|ぱつ}します', 'xuất phát', 'to depart, to set off'),
  bloom: w('{咲|さ}きます', 'nở (hoa)', 'to bloom'),
  goOut: w(
    '{消|き}えます',
    'tắt (lửa, đèn, ...), biến mất',
    'to go out (a fire, a light), to disappear'
  ),
  increase: w('{増|ふ}えます', 'tăng lên, nhiều lên', 'to increase, to grow in number'),
  meet: w('{迎|むか}えます', 'đón', 'to welcome, to pick up (a person)'),
  sheets: w(
    '〜{枚|まい}',
    'đơn vị đếm vật mỏng (giấy, vé, áo sơ mi, ...)',
    'counter for flat, thin things (paper, tickets, shirts, ...)'
  ),
  fire: w('{火|ひ}', 'lửa', 'fire, flame'),
  rise: w(
    '{上|あ}がります',
    'tăng, lên cao (giá, nhiệt độ, ...)',
    'to rise, to go up (a price, a temperature)'
  ),
  drop: w(
    '{下|さ}がります',
    'giảm, hạ (giá, nhiệt độ, ...)',
    'to go down (a price, a temperature)'
  ),
  fall: w('{落|お}ちます', 'rơi, rụng', 'to fall, to drop')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Thời tiết', 'The weather'),
    words: [words.hot, words.cold, words.warm],
    notes: [
      b(
        'Đồ vật nóng thì viết là 熱い (Bài 28), cũng đọc là あつい. 暑い chỉ dùng cho thời tiết hoặc chỗ mình đang ở.',
        'A hot thing is written 熱い (Unit 28), also read あつい. 暑い is only for the weather or the place you are in.'
      ),
      b(
        'Trái nghĩa của 寒い là 暑い. Ở giữa có 暖かい (ấm) và 涼しい (mát, Bài 35).',
        'The opposite of 寒い is 暑い. In between are 暖かい (warm) and 涼しい (cool, Unit 35).'
      )
    ]
  },
  {
    title: b('Gạo, từ điển và vé tàu', 'Rice, dictionaries and tickets'),
    words: [words.rice, words.dictionary, words.ticket],
    notes: [
      b(
        '米 là gạo, khi nói thường thêm お: お米. Nấu chín rồi thì gọi là ご飯 (Bài 25).',
        '米 is rice before cooking, and people usually say お米. Once cooked it is ご飯 (Unit 25).'
      ),
      b(
        '辞 là lời, từ ngữ, nên 辞書 là quyển sách về từ ngữ. Chữ 書 (Bài 9) ở đây đọc là しょ.',
        '辞 is "word", so 辞書 is a book of words. 書 (Unit 9) is read しょ here.'
      ),
      b(
        'Chữ 切 (Bài 11) trong 切符 đọc là きっ, giống như trong 切手 (tem thư). Chữ 符 ở đây đọc là ぷ.',
        '切 (Unit 11) in 切符 is read きっ, as in 切手 (postage stamp). 符 is read ぷ here.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.strange, words.easy, words.depart],
    notes: [
      b(
        '変 (Bài 35) đọc là へん trong 変な và 大変な, đọc là か trong 変わります (thay đổi).',
        '変 (Unit 35) is へん in 変な and 大変な, and か in 変わります (to change).'
      ),
      b(
        '楽な (らくな) là nhàn, không mệt. 楽しい (たのしい) là vui. Hai từ dùng chung chữ 楽 (Bài 17) nhưng nghĩa khác nhau.',
        '楽な (らくな) is easy, not tiring. 楽しい (たのしい) is fun. They share 楽 (Unit 17) but mean different things.'
      ),
      b(
        'Trong 出発, chữ 出 (Bài 12) đọc là しゅっ và 発 (Bài 40) đọc là ぱつ. Nơi xuất phát đi với を: 東京を出発します.',
        'In 出発, 出 (Unit 12) is しゅっ and 発 (Unit 40) is ぱつ. The place you leave takes を: 東京を出発します.'
      )
    ]
  }
];

const seasonTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: thời tiết bốn mùa', 'Summary: the weather in the four seasons'),
  columns: [b('Mùa', 'Season'), b('Thời tiết', 'Weather'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{春|はる}' }, { ja: '{暖|あたた}かい' }, b('mùa xuân ấm', 'a warm spring')],
    [{ ja: '{夏|なつ}' }, { ja: '{暑|あつ}い' }, b('mùa hè nóng', 'a hot summer')],
    [{ ja: '{秋|あき}' }, { ja: '{涼|すず}しい' }, b('mùa thu mát', 'a cool autumn')],
    [{ ja: '{冬|ふゆ}' }, { ja: '{寒|さむ}い' }, b('mùa đông lạnh', 'a cold winter')]
  ]
};

const lookAlikesA = [
  b(
    '米 và 来 (Bài 5) rất giống nhau. 来 có thêm một nét ngang ở trên cùng. 米 cũng là phần bên trái của 料 (Bài 15).',
    '米 and 来 (Unit 5) are very close. 来 has one more horizontal line at the top. 米 is also the left side of 料 (Unit 15).'
  ),
  b(
    '暑 và 者 (Bài 3): 暑 là 者 thêm 日 (mặt trời) ở trên.',
    '暑 and 者 (Unit 3): 暑 is 者 with 日 (the sun) on top.'
  ),
  b(
    '寒 và 冬 (Bài 18) đều có hai nét chấm ở dưới cùng. Phía trên của 寒 là mái nhà.',
    '寒 and 冬 (Unit 18) both end in two short strokes at the bottom. 寒 has a roof on top.'
  ),
  b(
    '暖 và 映 (Bài 10) đều có 日 ở bên trái. Phần dưới bên phải của 暖 là 友 (Bài 9).',
    '暖 and 映 (Unit 10) both have 日 on the left. The lower right of 暖 is 友 (Unit 9).'
  ),
  b(
    '辞 và 話 (Bài 9) đều có phần 舌 (cái lưỡi): 辞 ở bên trái, 話 ở bên phải.',
    '辞 and 話 (Unit 9) both have the part 舌 (tongue): 辞 on the left, 話 on the right.'
  ),
  b(
    '符 và 答 (Bài 24) có phần trên giống nhau (cây tre). Phần dưới của 符 là 付 (Bài 29), phần dưới của 答 là 合 (Bài 32).',
    '符 and 答 (Unit 24) have the same top (bamboo). Below it 符 has 付 (Unit 29) and 答 has 合 (Unit 32).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('キム'),
      ja: '{外|そと}は__{寒|さむ}い__ですね。',
      meaning: b('Ngoài trời lạnh nhỉ.', "It's cold outside, isn't it?")
    },
    {
      speaker: person('トム'),
      ja: 'ええ。{早|はや}く__{暖|あたた}かい__{部屋|へや}に{入|はい}りましょう。',
      meaning: b('Vâng. Mình mau vào phòng ấm đi.', "Yes. Let's hurry into a warm room.")
    }
  ],
  [
    {
      ja: '{昼|ひる}は__{暑|あつ}い__ので、{朝|あさ}{５|ご}{時|じ}に__{出|しゅっ}{発|ぱつ}します__。',
      meaning: b(
        'Ban ngày nóng nên tôi xuất phát lúc 5 giờ sáng.',
        "It gets hot in the daytime, so I'm leaving at five in the morning."
      )
    }
  ],
  [
    {
      ja: 'この{言|こと}{葉|ば}は__{辞|じ}{書|しょ}__にありませんでした。',
      meaning: b('Từ này không có trong từ điển.', 'This word was not in the dictionary.')
    }
  ],
  [
    {
      ja: 'ちょっと__{切|きっ}{符|ぷ}__を{買|か}って{来|き}ますから、ここで{待|ま}っていてください。',
      meaning: b(
        'Tôi đi mua vé một chút, anh/chị đợi ở đây nhé.',
        "I'm just going to buy the tickets, so please wait here."
      )
    }
  ],
  [
    {
      ja: 'ご{飯|はん}を{作|つく}るまえに、お__{米|こめ}__をよく{洗|あら}います。',
      meaning: b('Trước khi nấu cơm, tôi vo gạo thật kỹ.', 'I wash the rice well before I cook it.')
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{新|あたら}しい{仕|し}{事|ごと}はどうですか？',
      meaning: b('Công việc mới của anh thế nào?', 'How is your new job?')
    },
    {
      speaker: person('田中'),
      ja: '{前|まえ}の{仕|し}{事|ごと}より__{楽|らく}__です。でも、{給|きゅう}{料|りょう}は{少|すく}ないです。',
      meaning: b(
        'Nhàn hơn việc cũ. Nhưng lương thì ít.',
        "It's easier than my old one. But the pay is low."
      )
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: 'この{牛|ぎゅう}{乳|にゅう}、{味|あじ}が__{変|へん}__ですよ。',
      meaning: b('Sữa này vị lạ lắm.', 'This milk tastes strange.')
    },
    {
      speaker: person('ケン'),
      ja: 'じゃ、{飲|の}まないほうがいいですね。',
      meaning: b('Vậy thì không nên uống nhỉ.', "Then we'd better not drink it.")
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Hoa nở, lửa tắt', 'Flowers bloom, fires go out'),
    words: [words.bloom, words.fire, words.goOut],
    notes: [
      b(
        '火 (Bài 1) đứng một mình đọc là ひ. Nó đọc là か trong 火曜日, đọc là び trong 花火 (pháo hoa).',
        '火 (Unit 1) is ひ on its own, か in 火曜日 and び in 花火 (fireworks).'
      ),
      b(
        '消えます là tự tắt, đi với が: 火が消えます. Mình tắt nó đi thì là 消します (けします), đi với を: 火を消します.',
        '消えます is to go out by itself and takes が: 火が消えます. When someone puts it out, it is 消します (けします) with を: 火を消します.'
      )
    ]
  },
  {
    title: b('Tăng, giảm và rơi', 'Up, down and falling'),
    words: [words.increase, words.rise, words.drop, words.fall],
    notes: [
      b(
        '増えます là số lượng nhiều lên: 人が増えます, 車が増えます. 上がります là mức độ cao lên: 値段が上がります, 熱が上がります.',
        '増えます is for a number or amount that grows: 人が増えます, 車が増えます. 上がります is for a level that goes up: 値段が上がります, 熱が上がります.'
      ),
      b(
        'Bài 41 đã có 上げます (làm cho tăng lên). 上がります là tự tăng, nên đi với が.',
        'Unit 41 had 上げます (to raise something). 上がります is to go up by itself, so it takes が.'
      )
    ]
  },
  {
    title: b('Đón người và đếm vật mỏng', 'Meeting people and counting flat things'),
    words: [words.meet, words.sheets],
    notes: [
      b(
        'Đi đón ai là 迎えに行きます, đến đón là 迎えに来ます: 友達を迎えに行きます.',
        'To go and meet someone is 迎えに行きます, to come and meet someone is 迎えに来ます: 友達を迎えに行きます.'
      ),
      b(
        '枚 luôn đọc là まい, số đứng trước cũng không biến âm: １枚 (いちまい), ３枚 (さんまい), ８枚 (はちまい). Hỏi mấy tờ là 何枚 (なんまい).',
        '枚 is always まい, and the number before it does not change either: １枚 (いちまい), ３枚 (さんまい), ８枚 (はちまい). "How many" is 何枚 (なんまい).'
      )
    ]
  }
];

const pairTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: tự xảy ra và có người làm',
    'Summary: it happens by itself, or someone does it'
  ),
  columns: [b('Tự xảy ra (が)', 'By itself (が)'), b('Có người làm (を)', 'Someone does it (を)')],
  rows: [
    [{ ja: '{火|ひ}が{消|き}えます' }, { ja: '{火|ひ}を{消|け}します' }],
    [{ ja: '{値|ね}{段|だん}が{上|あ}がります' }, { ja: '{値|ね}{段|だん}を{上|あ}げます' }],
    [{ ja: '{値|ね}{段|だん}が{下|さ}がります' }, { ja: '{値|ね}{段|だん}を{下|さ}げます' }],
    [{ ja: 'コップが{落|お}ちます' }, { ja: 'コップを{落|お}とします' }]
  ],
  notes: [
    b(
      'Dòng cuối: 落ちます là cái cốc rơi, 落とします là ai đó làm rơi cái cốc.',
      'The last row: 落ちます is the cup falls, 落とします is someone drops it.'
    )
  ]
};

const lookAlikesB = [
  b(
    '咲 và 送 (Bài 11) có chung phần 关. Bên trái của 咲 là 口, 送 có phần 辶 (con đường).',
    '咲 and 送 (Unit 11) share the part 关. 咲 has 口 on the left, 送 has 辶 (a road).'
  ),
  b(
    '消 có 月 ở dưới bên phải, phía trên 月 là ba nét giống 小 (Bài 6). Ba nét chấm nước ở bên trái: để dễ nhớ, nước làm lửa tắt.',
    '消 has 月 at the lower right, with three strokes like 小 (Unit 6) above it. To remember it: the three drops on the left are the water that puts out a fire.'
  ),
  b(
    '増 và 場 (Bài 25) đều có 土 ở bên trái. Bên phải của 増 là 田 và 日 chồng lên nhau, trên cùng có hai nét ngắn.',
    '増 and 場 (Unit 25) both have 土 on the left. The right side of 増 is 田 on top of 日, with two short strokes at the very top.'
  ),
  b(
    '迎 và 近 (Bài 8) đều có 辶. Phần bên trong của 迎 có hai nửa đứng cạnh nhau, giống 卵 (Bài 38) nhưng không có hai nét chấm.',
    '迎 and 近 (Unit 8) both have 辶. Inside, 迎 has two halves side by side, like 卵 (Unit 38) without its two dots.'
  ),
  b(
    '枚 và 校 (Bài 5) đều có 木 ở bên trái. Bên phải của 枚 giống bên phải của 教 (Bài 11) và 政 (Bài 42).',
    '枚 and 校 (Unit 5) both have 木 on the left. The right side of 枚 is the one in 教 (Unit 11) and 政 (Unit 42).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{公|こう}{園|えん}に{桜|さくら}が__{咲|さ}いて__います。{散|さん}{歩|ぽ}する{人|ひと}が__{増|ふ}えました__。',
      meaning: b(
        'Ở công viên hoa anh đào đang nở. Người đi dạo nhiều lên.',
        'The cherry trees are in bloom in the park. More people come for a walk now.'
      )
    }
  ],
  [
    {
      ja: '{寝|ね}るまえに、ガスの__{火|ひ}__が__{消|き}えて__いるかどうか、{確|たし}かめてください。',
      meaning: b(
        'Trước khi ngủ, anh/chị hãy kiểm tra xem bếp ga đã tắt lửa chưa.',
        'Before you go to bed, please check that the gas is off.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{駅|えき}まで__{迎|むか}え__に{行|い}きましょうか？',
      meaning: b('Tôi ra ga đón anh nhé?', 'Shall I come and meet you at the station?')
    },
    {
      speaker: person('アレックス'),
      ja: 'ありがとうございます。{雨|あめ}が{降|ふ}りそうですから、お{願|ねが}いします。',
      meaning: b(
        'Cảm ơn chị. Trời có vẻ sắp mưa nên nhờ chị nhé.',
        'Thank you. It looks like rain, so yes, please.'
      )
    }
  ],
  [
    {
      ja: 'コンサートのチケットを__{３|さん}{枚|まい}__{買|か}いました。{友|とも}{達|だち}と{３|さん}{人|にん}で{行|い}きます。',
      meaning: b(
        'Tôi đã mua 3 vé xem hòa nhạc. Tôi đi với hai người bạn.',
        "I bought three concert tickets. I'm going with two friends."
      )
    }
  ],
  [
    {
      ja: '{薬|くすり}を{飲|の}んでも、{熱|ねつ}が__{下|さ}がりません__。',
      meaning: b(
        'Uống thuốc rồi mà vẫn không hạ sốt.',
        "I took some medicine, but my fever won't go down."
      )
    }
  ],
  [
    {
      ja: '{物|ぶっ}{価|か}が__{上|あ}がって__、{生|せい}{活|かつ}が{大|たい}{変|へん}です。',
      meaning: b('Giá cả tăng nên cuộc sống vất vả.', 'Prices have gone up, and life is hard.')
    }
  ],
  [
    {
      speaker: woman('駅員'),
      ja: 'かばんからケータイが__{落|お}ち__そうですよ。',
      meaning: b(
        'Điện thoại của anh sắp rơi ra khỏi cặp rồi kìa.',
        'Your phone is about to fall out of your bag.'
      )
    },
    {
      speaker: man('客'),
      ja: 'あ、{本|ほん}{当|とう}だ。ありがとうございます。',
      meaning: b('A, đúng thật. Cảm ơn chị.', "Oh, you're right. Thank you.")
    }
  ]
];

const verbQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{春|はる}になると、{花|はな}が（　　）。',
    choices: ['迎えます', '咲きます', '下がります'],
    answer: '咲きます',
    word: words.bloom,
    why: b('Cứ đến mùa xuân là hoa nở.', 'Flowers bloom when spring comes.')
  },
  {
    ja: 'このスイッチを{押|お}すと、{電|でん}{気|き}が（　　）。',
    choices: ['増えます', '消します', '消えます'],
    answer: '消えます',
    word: words.goOut,
    why: b(
      'Bấm công tắc này thì đèn tắt. Có が nên dùng 消えます.',
      'The light goes off when you press this switch. With が it is 消えます.'
    )
  },
  {
    ja: '{風|かぜ}が{強|つよ}かったので、{木|き}からりんごが（　　）。',
    choices: ['落ちました', '落としました', '咲きました'],
    answer: '落ちました',
    word: w('{落|お}ちました', 'đã rơi', 'fell'),
    why: b(
      'Gió mạnh nên táo rụng khỏi cây. Có が nên dùng 落ちます.',
      'The wind was strong, so apples fell from the tree. With が it is 落ちます.'
    )
  },
  {
    ja: '{空|くう}{港|こう}へ{友|とも}{達|だち}を（　　）に{行|い}きます。',
    choices: ['増え', '迎え', '消え'],
    answer: '迎え',
    word: words.meet,
    why: b('Tôi ra sân bay đón một người bạn.', 'I am going to the airport to meet a friend.')
  },
  {
    ja: '{薬|くすり}を{飲|の}んだら、{熱|ねつ}が（　　）。',
    choices: ['咲きました', '迎えました', '下がりました'],
    answer: '下がりました',
    word: w('{下|さ}がりました', 'đã giảm, đã hạ', 'went down'),
    why: b('Tôi uống thuốc xong thì hạ sốt.', 'My fever went down after I took some medicine.')
  },
  {
    ja: '{外|がい}{国|こく}から{来|く}る{人|ひと}が（　　）ので、{町|まち}はにぎやかになりました。',
    choices: ['増えた', '消えた', '落ちた'],
    answer: '増えた',
    word: w('{増|ふ}えた', 'đã tăng lên', 'increased'),
    why: b(
      'Người từ nước ngoài đến tăng lên nên khu phố trở nên nhộn nhịp.',
      'More people come from abroad now, so the town has become lively.'
    )
  }
];

const wordQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{北|ほっ}{海|かい}{道|どう}の{２|に}{月|がつ}はとても（　　）です。{毎|まい}{日|にち}{雪|ゆき}が{降|ふ}ります。',
    choices: ['暑い', '寒い', '楽'],
    answer: '寒い',
    word: words.cold,
    why: b(
      'Tháng 2 ở Hokkaido rất lạnh. Ngày nào tuyết cũng rơi.',
      'February in Hokkaido is very cold. It snows every day.'
    )
  },
  {
    ja: '（　　）ですね。プールへ{泳|およ}ぎに{行|い}きませんか？',
    choices: ['寒い', '熱い', '暑い'],
    answer: '暑い',
    word: words.hot,
    why: b(
      'Nóng nhỉ. Mình đi bơi ở bể bơi đi. Nói về thời tiết thì viết 暑い.',
      "It's hot, isn't it? Shall we go swimming in the pool? For the weather, write 暑い."
    )
  },
  {
    ja: '{電|でん}{車|しゃ}に{乗|の}るまえに、（　　）を{買|か}います。',
    choices: ['切符', '辞書', '米'],
    answer: '切符',
    word: words.ticket,
    why: b('Trước khi lên tàu, tôi mua vé.', 'I buy a ticket before I get on the train.')
  },
  {
    ja: '{知|し}らない{言|こと}{葉|ば}を（　　）で{調|しら}べます。',
    choices: ['切符', '火', '辞書'],
    answer: '辞書',
    word: words.dictionary,
    why: b('Tôi tra từ không biết bằng từ điển.', "I look up words I don't know in a dictionary.")
  },
  {
    ja: 'この{仕|し}{事|ごと}は（　　）です。{座|すわ}って{電|でん}{話|わ}を{待|ま}つだけです。',
    choices: ['暖かい', '楽', '寒い'],
    answer: '楽',
    word: words.easy,
    why: b(
      'Công việc này nhàn. Chỉ ngồi chờ điện thoại thôi.',
      'This job is easy. You just sit and wait for the phone.'
    )
  },
  {
    ja: 'シャツを{２|に}（　　）{買|か}いました。',
    choices: ['台', '枚', '番'],
    answer: '枚',
    word: w('{２|に}{枚|まい}', 'hai tờ, hai cái (vật mỏng)', 'two (thin, flat things)'),
    why: b(
      'Tôi đã mua hai cái áo sơ mi. 台 dùng để đếm máy móc, xe cộ.',
      'I bought two shirts. 台 counts machines and vehicles.'
    )
  }
];

const readingTask: TaskQuestion<Bilingual>[] = [
  {
    ja: '{大|たい}__変__な',
    choices: ['か', 'へん', 'べん'],
    answer: 'へん',
    word: w('{大|たい}{変|へん} [な]', 'vất vả, khó khăn', 'hard, tough'),
    why: b('変 đọc là へん trong 大変な và 変な.', '変 is read へん in 大変な and 変な.')
  },
  {
    ja: '__変__わります',
    choices: ['へん', 'お', 'か'],
    answer: 'か',
    word: w('{変|か}わります', 'thay đổi', 'to change'),
    why: b('Có わります đứng sau thì 変 đọc là か.', 'With わります after it, 変 is read か.')
  },
  {
    ja: '__楽__しい',
    choices: ['らく', 'たの', 'がく'],
    answer: 'たの',
    word: w('{楽|たの}しい', 'vui', 'fun, enjoyable'),
    why: b(
      '楽しい là たのしい (vui), 楽な là らくな (nhàn).',
      '楽しい is たのしい (fun), 楽な is らくな (easy).'
    )
  },
  {
    ja: '{花|はな}__火__',
    choices: ['び', 'ひ', 'か'],
    answer: 'び',
    word: w('{花|はな}{火|び}', 'pháo hoa', 'fireworks'),
    why: b(
      'Đứng một mình 火 đọc là ひ, sau 花 thành び.',
      'On its own 火 is ひ. After 花 it becomes び.'
    )
  },
  {
    ja: '__上__げます',
    choices: ['うえ', 'さ', 'あ'],
    answer: 'あ',
    word: w('{上|あ}げます', 'tăng (lương, giá, ...)', 'to raise (pay, a price, ...)'),
    why: b(
      '上 đọc là あ trong cả 上げます và 上がります.',
      '上 is read あ in both 上げます and 上がります.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'スーパーで__米__と{野|や}{菜|さい}を{買|か}いました。',
    meaning: b(
      'Tôi đã mua gạo và rau ở siêu thị.',
      'I bought rice and vegetables at the supermarket.'
    ),
    choices: ['まめ', 'こめ', 'きめ'],
    answer: 'こめ',
    word: words.rice
  },
  {
    ja: '{京|きょう}{都|と}までの__切符__をください。',
    meaning: b('Cho tôi vé đi Kyoto.', 'A ticket to Kyoto, please.'),
    choices: ['きって', 'きっぷ', 'きふ'],
    answer: 'きっぷ',
    word: words.ticket
  },
  {
    ja: '{新|あたら}しい__辞書__を{使|つか}っています。',
    meaning: b('Tôi đang dùng từ điển mới.', "I'm using a new dictionary."),
    choices: ['じしょ', 'ししょ', 'じかき'],
    answer: 'じしょ',
    word: words.dictionary
  },
  {
    ja: '{今日|きょう}は__暖かい__ですから、コートは{要|い}りません。',
    meaning: b('Hôm nay ấm nên không cần áo khoác.', "It's warm today, so I don't need a coat."),
    choices: ['やわらかい', 'みじかい', 'あたたかい'],
    answer: 'あたたかい',
    word: words.warm
  },
  {
    ja: '{庭|にわ}に{白|しろ}い{花|はな}が__咲きました__。',
    meaning: b('Trong vườn hoa trắng đã nở.', 'White flowers have bloomed in the garden.'),
    choices: ['さきました', 'おきました', 'つきました'],
    answer: 'さきました',
    word: w('{咲|さ}きました', 'đã nở', 'bloomed')
  },
  {
    ja: 'この{大|だい}{学|がく}は{留|りゅう}{学|がく}{生|せい}が__増えました__。',
    meaning: b(
      'Du học sinh ở trường đại học này đã tăng lên.',
      'The number of foreign students at this university has grown.'
    ),
    choices: ['きえました', 'ふえました', 'かえました'],
    answer: 'ふえました',
    word: w('{増|ふ}えました', 'đã tăng lên', 'increased')
  },
  {
    ja: '{母|はは}が{駅|えき}まで__迎え__に{来|き}てくれました。',
    meaning: b('Mẹ đã ra ga đón tôi.', 'My mother came to the station to pick me up.'),
    choices: ['むかえ', 'つたえ', 'おぼえ'],
    answer: 'むかえ',
    word: w('{迎|むか}え', 'việc đón', 'picking someone up')
  },
  {
    ja: '{冬|ふゆ}の{朝|あさ}は__寒い__です。',
    meaning: b('Buổi sáng mùa đông thì lạnh.', 'Winter mornings are cold.'),
    choices: ['あつい', 'さむい', 'ひくい'],
    answer: 'さむい',
    word: words.cold
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'あつ',
    after: 'い',
    choices: ['者', '都', '暑', '音'],
    answer: '暑',
    word: words.hot
  },
  {
    reading: 'き',
    after: 'えます',
    choices: ['消', '注', '泳', '酒'],
    answer: '消',
    word: words.goOut
  },
  {
    reading: 'しゅっぱつ',
    after: 'します',
    choices: ['出登', '出発', '山発', '発出'],
    answer: '出発',
    word: words.depart
  },
  {
    reading: 'お',
    after: 'ちます',
    choices: ['葉', '薬', '菜', '落'],
    answer: '落',
    word: words.fall
  },
  {
    reading: 'さ',
    after: 'がります',
    choices: ['上', '不', '下', '止'],
    answer: '下',
    word: words.drop
  },
  {
    reading: 'へん',
    after: '',
    choices: ['変', '友', '悪', '夜'],
    answer: '変',
    word: words.strange
  }
];

const meaningChoice = {
  rice: b('gạo', 'rice'),
  word: b('lời, từ ngữ', 'word'),
  sign: b('dấu, thẻ', 'sign, slip'),
  hot: b('nóng', 'hot'),
  cold: b('lạnh', 'cold'),
  warm: b('ấm', 'warm'),
  bloom: b('nở', 'bloom'),
  goOut: b('tắt, biến mất', 'go out, disappear'),
  increase: b('tăng', 'increase'),
  welcome: b('đón', 'welcome'),
  sheet: b('tờ, tấm', 'sheet'),
  come: b('đến', 'come'),
  send: b('gửi', 'send'),
  near: b('gần', 'near'),
  answer: b('trả lời', 'answer'),
  person: b('người', 'person'),
  winter: b('mùa đông', 'winter'),
  place: b('nơi, chỗ', 'place'),
  school: b('trường học', 'school'),
  talk: b('nói chuyện', 'talk'),
  pour: b('rót, đổ', 'pour'),
  reflect: b('chiếu (hình)', 'project (an image)')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '米',
    choices: [meaningChoice.come, meaningChoice.rice, meaningChoice.winter, meaningChoice.sheet],
    answer: meaningChoice.rice,
    word: words.rice
  },
  {
    kanji: '寒',
    choices: [meaningChoice.winter, meaningChoice.hot, meaningChoice.warm, meaningChoice.cold],
    answer: meaningChoice.cold,
    word: words.cold
  },
  {
    kanji: '消',
    choices: [meaningChoice.goOut, meaningChoice.pour, meaningChoice.bloom, meaningChoice.near],
    answer: meaningChoice.goOut,
    word: words.goOut
  },
  {
    kanji: '暑',
    choices: [meaningChoice.person, meaningChoice.cold, meaningChoice.hot, meaningChoice.reflect],
    answer: meaningChoice.hot,
    word: words.hot
  },
  {
    kanji: '増',
    choices: [
      meaningChoice.place,
      meaningChoice.increase,
      meaningChoice.goOut,
      meaningChoice.school
    ],
    answer: meaningChoice.increase,
    word: words.increase
  },
  {
    kanji: '迎',
    choices: [meaningChoice.near, meaningChoice.send, meaningChoice.come, meaningChoice.welcome],
    answer: meaningChoice.welcome,
    word: words.meet
  },
  {
    kanji: '枚',
    choices: [meaningChoice.school, meaningChoice.place, meaningChoice.sheet, meaningChoice.sign],
    answer: meaningChoice.sheet,
    word: words.sheets
  },
  {
    kanji: '暖',
    choices: [meaningChoice.warm, meaningChoice.reflect, meaningChoice.hot, meaningChoice.increase],
    answer: meaningChoice.warm,
    word: words.warm
  },
  {
    kanji: '咲',
    choices: [meaningChoice.send, meaningChoice.talk, meaningChoice.bloom, meaningChoice.welcome],
    answer: meaningChoice.bloom,
    word: words.bloom
  },
  {
    kanji: '辞',
    choices: [meaningChoice.answer, meaningChoice.word, meaningChoice.sign, meaningChoice.person],
    answer: meaningChoice.word,
    word: words.dictionary
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '米',
    hanViet: 'MỄ',
    meanings: [meaningChoice.rice],
    kun: ['こめ'],
    on: ['べい'],
    words: [words.rice],
    extraWords: [
      w(
        '{米|べい}{国|こく}',
        'nước Mỹ (viết trong báo, tin tức)',
        'the United States (in the news)'
      )
    ]
  },
  {
    char: '辞',
    hanViet: 'TỪ',
    meanings: [meaningChoice.word, b('thôi, từ bỏ', 'quit')],
    kun: ['や'],
    on: ['じ'],
    words: [words.dictionary],
    extraWords: [w('{辞|や}めます', 'bỏ, thôi (việc)', 'to quit (a job)')]
  },
  {
    char: '符',
    hanViet: 'PHÙ',
    meanings: [meaningChoice.sign],
    kun: [],
    on: ['ぷ'],
    words: [words.ticket]
  },
  {
    char: '暑',
    hanViet: 'THỬ',
    meanings: [meaningChoice.hot],
    kun: ['あつ'],
    on: [],
    words: [words.hot]
  },
  {
    char: '寒',
    hanViet: 'HÀN',
    meanings: [meaningChoice.cold],
    kun: ['さむ'],
    on: [],
    words: [words.cold]
  },
  {
    char: '暖',
    hanViet: 'NOÃN',
    meanings: [meaningChoice.warm],
    kun: ['あたた'],
    on: ['だん'],
    words: [words.warm],
    extraWords: [w('{暖|だん}{房|ぼう}', 'máy sưởi, điều hòa chiều nóng', 'heating, a heater')]
  },
  {
    char: '咲',
    hanViet: 'TIẾU',
    meanings: [meaningChoice.bloom],
    kun: ['さ'],
    on: [],
    words: [words.bloom]
  },
  {
    char: '消',
    hanViet: 'TIÊU',
    meanings: [meaningChoice.goOut],
    kun: ['き', 'け'],
    on: [],
    words: [words.goOut],
    extraWords: [
      w(
        '{消|け}します',
        'tắt (đèn, điều hòa, ...)',
        'to turn off (a light, an air conditioner, ...)'
      ),
      w('{消|け}しゴム', 'cục tẩy', 'eraser')
    ]
  },
  {
    char: '増',
    hanViet: 'TĂNG',
    meanings: [meaningChoice.increase],
    kun: ['ふ'],
    on: [],
    words: [words.increase],
    extraWords: [w('{増|ふ}やします', 'làm tăng lên', 'to increase (something)')]
  },
  {
    char: '迎',
    hanViet: 'NGHÊNH',
    meanings: [meaningChoice.welcome],
    kun: ['むか'],
    on: [],
    words: [words.meet]
  },
  {
    char: '枚',
    hanViet: 'MAI',
    meanings: [meaningChoice.sheet],
    kun: [],
    on: ['まい'],
    words: [words.sheets]
  }
];

const unit43Content: Unit43Content<Bilingual> = {
  picture: {
    seasonsCaption: b('Bốn mùa ở cùng một chỗ', 'One place in the four seasons'),
    seasonsNote: b(
      'Mùa xuân hoa nở (咲きます), mùa thu lá rụng (落ちます).',
      'In spring the flowers bloom (咲きます), and in autumn the leaves fall (落ちます).'
    ),
    seasons: [
      {
        id: 'spring',
        word: '{暖|あたた}かい',
        meaning: b('ấm', 'warm')
      },
      {
        id: 'summer',
        word: '{暑|あつ}い',
        meaning: b('nóng', 'hot')
      },
      {
        id: 'autumn',
        word: '{涼|すず}しい',
        meaning: b('mát', 'cool')
      },
      {
        id: 'winter',
        word: '{寒|さむ}い',
        meaning: b('lạnh', 'cold')
      }
    ],
    words: [
      {
        word: '{春|はる}',
        meaning: b('mùa xuân', 'spring')
      },
      {
        word: '{夏|なつ}',
        meaning: b('mùa hè', 'summer')
      },
      {
        word: '{秋|あき}',
        meaning: b('mùa thu', 'autumn')
      },
      {
        word: '{冬|ふゆ}',
        meaning: b('mùa đông', 'winter')
      }
    ],
    scenesCaption: b(
      'Hai cái vé, ngọn nến vừa tắt và người ra đón',
      'Two tickets, a candle that went out and someone at the station'
    ),
    scenes: [
      {
        id: 'tickets',
        word: '{切|きっ}{符|ぷ}２{枚|まい}',
        meaning: b('2 vé tàu', 'two tickets')
      },
      {
        id: 'candle',
        word: '{消|き}えます',
        meaning: b('tắt', 'to go out')
      },
      {
        id: 'meet',
        word: '{迎|むか}えます',
        meaning: b('đón', 'to welcome')
      }
    ]
  },
  partA: {
    kanji: '米辞符暑寒暖',
    groups: groupsA,
    tables: [seasonTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '咲消増迎枚',
    groups: groupsB,
    tables: [pairTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Chuyện gì xảy ra?', 'What happens?'),
      hint: taskHint(
        'Chọn động từ hợp với câu.',
        'Choose the verb that fits the sentence.',
        '43-B'
      ),
      questions: verbQuestions
    },
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '43-A',
        '43-B'
      ),
      questions: wordQuestions
    },
    {
      title: b('Một chữ, nhiều cách đọc', 'One kanji, several readings'),
      hint: taskHint(
        'Chọn cách đọc của chữ được gạch chân trong từ này.',
        'Choose the reading of the underlined kanji in this word.',
        '43-A',
        '43-B'
      ),
      questions: readingTask
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit43Content(locale: Locale): Unit43Content {
  return unitContentIn(unit43Content, locale);
}
