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
/** Unit 50: a visit to a teacher, weddings and nature, humble words. Written for this page only. */

/** What the opening picture says. */
export type Unit50Picture<T = string> = {
  visitCaption: T;
  visitNote: T;
  /** The words of the drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  scenes: Unit50Scene<T>[];
};

export type Unit50Content<T = string> = UnitContent<T> & { picture: Unit50Picture<T> };

export type Unit50Scene<T = string> = {
  id: 'wedding' | 'guide' | 'win';
  word: string;
  meaning: T;
};

const words = {
  yourHome: w(
    'お{宅|たく}',
    'nhà (của người khác, nói kính trọng)',
    "(someone else's) home (respectful)"
  ),
  i: w('{私|わたくし}', 'tôi (trang trọng hơn わたし)', 'I (more formal than わたし)'),
  nature: w('{自|し}{然|ぜん}', 'thiên nhiên, tự nhiên', 'nature'),
  wedding: w('{結|けっ}{婚|こん}{式|しき}', 'lễ cưới', 'wedding'),
  goHumble: w(
    '{参|まい}ります',
    'đi, đến (nói khiêm nhường về mình)',
    'to go, to come (humble, said of yourself)'
  ),
  visit: w(
    '{伺|うかが}います',
    'đến thăm, hỏi, nghe (nói khiêm nhường về mình)',
    'to visit, to ask, to hear (humble, said of yourself)'
  ),
  heart: w('{心|こころ}', 'tấm lòng, tâm hồn', 'heart, mind'),
  monthAfterNext: w('さ{来|らい}{月|げつ}', 'tháng sau nữa', 'the month after next'),
  sayHumble: w(
    '{申|もう}します',
    'nói, tên là ~ (nói khiêm nhường về mình)',
    'to say, to be called (humble, said of yourself)'
  ),
  seeHumble: w(
    '{拝|はい}{見|けん}します',
    'xem (nói khiêm nhường về mình)',
    'to see, to look at (humble, said of yourself)'
  ),
  guide: w('{案|あん}{内|ない}します', 'hướng dẫn, dẫn đi xem', 'to show around, to show the way'),
  arrive: w(
    '{到|とう}{着|ちゃく}します',
    'đến nơi, tới nơi (trang trọng hơn 着きます, thường nói về máy bay, tàu)',
    'to arrive (more formal than 着きます; often for planes and trains)'
  ),
  win: w('{優|ゆう}{勝|しょう}します', 'vô địch', 'to win the championship'),
  meetHumble: w(
    'お{目|め}にかかります',
    'gặp (nói khiêm nhường về mình)',
    'to meet (humble, said of yourself)'
  ),
  everyone: w('{皆|みな}{様|さま}', 'quý vị', 'ladies and gentlemen, everyone (very polite)'),
  prepare: w('{用|よう}{意|い}します', 'chuẩn bị sẵn', 'to get ready, to prepare'),
  first: w(
    '{初|はじ}めに',
    'trước hết, đầu tiên (mở đầu buổi nói chuyện, buổi họp, ...)',
    'first, to begin with (opening a talk, a meeting, ...)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Tôi và nhà của người khác', 'I, and the home of someone else'),
    words: [words.i, words.yourHome],
    notes: [
      b(
        'Chữ 私 có hai cách đọc: わたし khi nói chuyện hằng ngày, わたくし khi nói trang trọng, ví dụ lúc phát biểu hay nói với khách hàng.',
        '私 has two readings: わたし in everyday talk and わたくし in formal talk, such as a speech or speaking to a customer.'
      ),
      b(
        'お宅 chỉ dùng cho nhà của người khác: 先生のお宅. Nhà mình thì nói うち, không nói お宅.',
        "お宅 is only for someone else's home: 先生のお宅. For your own home say うち, never お宅."
      )
    ]
  },
  {
    title: b('Hai cách nói khiêm nhường của 行きます', 'Two humble ways to say 行きます'),
    words: [words.goHumble, words.visit],
    notes: [
      b(
        'Cả hai là 謙譲語 (けんじょうご, khiêm nhường ngữ): chỉ nói về việc của mình hoặc người nhà mình, để tỏ lòng kính trọng. Không dùng cho việc của thầy cô, khách hay cấp trên. Với họ thì dùng いらっしゃいます.',
        'Both are 謙譲語 (けんじょうご, humble language): use them only for what you or your family do, to show respect. Never use them for what a teacher, a customer or your boss does. For them say いらっしゃいます.'
      ),
      b(
        '参ります kính trọng người đang nghe, nên đi đâu cũng dùng được: 来週大阪へ参ります.',
        '参ります shows respect to the listener, so you can be going anywhere: 来週大阪へ参ります.'
      ),
      b(
        '伺います kính trọng người mình đến gặp hoặc hỏi, nên nơi đến là chỗ của người đó: 先生のお宅へ伺います. Đi siêu thị thì không nói 伺います.',
        '伺います shows respect to the person you visit or ask, so the place is theirs: 先生のお宅へ伺います. You cannot say it of a trip to the supermarket.'
      )
    ]
  },
  {
    title: b('Thiên nhiên và lễ cưới', 'Nature and weddings'),
    words: [words.nature, words.wedding],
    notes: [
      b(
        'Trong 自然, chữ 自 đọc là し, không phải じ như trong 自分 (Bài 20). Chữ 然 cũng đọc là ぜん trong 全然 (hoàn toàn không).',
        'In 自然, 自 is read し, not じ as in 自分 (Unit 20). 然 is also ぜん in 全然 (not at all).'
      ),
      b(
        '式 đứng sau tên sự kiện để thành tên buổi lễ. Bảng bên dưới có thêm vài lễ khác.',
        '式 after the name of an event makes the name of the ceremony. The table below has a few more.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.heart, words.monthAfterNext],
    notes: [
      b(
        '心 đứng một mình đọc là こころ, còn trong 心配 và 熱心 (Bài 28) đọc là しん, しんぱい và ねっしん. 心から là "từ đáy lòng".',
        '心 on its own is read こころ. In 心配 (しんぱい) and 熱心 (ねっしん, Unit 28) it is しん. 心から means "from the heart".'
      ),
      b(
        'さ viết bằng hiragana, đứng trước 来週, 来月, 来年 để chỉ một kỳ sau nữa: 来月 (tháng sau), さ来月 (tháng sau nữa).',
        'さ, in hiragana, goes before 来週, 来月 and 来年 and adds one more: 来月 (next month), さ来月 (the month after next).'
      )
    ]
  }
];

const ceremonyTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các buổi lễ có chữ 式', 'Summary: ceremonies with 式'),
  columns: [b('Buổi lễ', 'Ceremony'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{入|にゅう}{学|がく}{式|しき}' }, b('lễ nhập học', 'school entrance ceremony')],
    [{ ja: '{卒|そつ}{業|ぎょう}{式|しき}' }, b('lễ tốt nghiệp', 'graduation ceremony')],
    [
      { ja: '{入|にゅう}{社|しゃ}{式|しき}' },
      b('lễ đón nhân viên mới vào công ty', 'welcome ceremony for new employees')
    ],
    [{ ja: '{結|けっ}{婚|こん}{式|しき}' }, b('lễ cưới', 'wedding')],
    [
      { ja: '{銀|ぎん}{婚|こん}{式|しき}' },
      b('lễ kỷ niệm 25 năm ngày cưới', 'silver wedding (25 years)')
    ],
    [
      { ja: '{金|きん}{婚|こん}{式|しき}' },
      b('lễ kỷ niệm 50 năm ngày cưới', 'golden wedding (50 years)')
    ]
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 伺 và 何 (Bài 4) đều có 亻. Bên phải của 伺 có một nét ngang ngắn nằm trên 口, ở bên trong nét móc. Bên phải của 何 thì 口 nằm ngay dưới nét ngang dài.',
    'The easiest to mix up: 伺 and 何 (Unit 4) both have 亻. On the right of 伺 a short line lies over 口, inside the hooked stroke. In 何 the 口 is right under one long line.'
  ),
  b(
    '私 và 払 (Bài 42) có bên phải giống nhau. Bên trái của 私 là 禾, như trong 秋 (Bài 18), bên trái của 払 là 扌.',
    '私 and 払 (Unit 42) have the same right side. The left of 私 is 禾, as in 秋 (Unit 18), the left of 払 is 扌.'
  ),
  b(
    '宅, 家 (Bài 19) và 室 (Bài 20) đều có mái nhà. Phần dưới của 宅 đơn giản nhất, chỉ có ba nét.',
    '宅, 家 (Unit 19) and 室 (Unit 20) all have a roof. The part under the roof of 宅 is the simplest, with only three strokes.'
  ),
  b('式 nằm trong 試 (Bài 24). 試 là 言 + 式.', '式 is inside 試 (Unit 24), which is 言 + 式.'),
  b(
    '然, 熱 (Bài 28) và 点 (Bài 45) đều có bốn chấm ở dưới. Góc trên bên phải của 然 là 犬 (Bài 8).',
    '然, 熱 (Unit 28) and 点 (Unit 45) all have four dots at the bottom. The upper right of 然 is 犬 (Unit 8).'
  ),
  b(
    '参 và 珍 (Bài 41) đều có ba nét phẩy ở dưới. Đỉnh của 参 là phần nằm bên phải của 私.',
    '参 and 珍 (Unit 41) both have three slanted strokes at the bottom. The top of 参 is the right side of 私.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('中川'),
      ja: 'あした、{何|なん}{時|じ}に{先|せん}{生|せい}の__お{宅|たく}__へ__{伺|うかが}いましょう__か？',
      meaning: b(
        'Ngày mai mấy giờ mình đến nhà thầy nhỉ?',
        "What time shall we go to the teacher's house tomorrow?"
      )
    },
    {
      speaker: person('トム'),
      ja: '{２|に}{時|じ}ごろはどうですか？',
      meaning: b('Khoảng 2 giờ bạn thấy được không?', 'How about around 2?')
    }
  ],
  [
    {
      speaker: woman('受付'),
      ja: 'すみませんが、{受|うけ}{付|つけ}まで{来|き}ていただけませんか？',
      meaning: b(
        'Xin lỗi, anh đến quầy lễ tân giúp tôi được không ạ?',
        'Excuse me, could you come to the front desk?'
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'はい、すぐ__{参|まい}ります__。',
      meaning: b('Vâng, tôi đến ngay ạ.', "Yes, I'll be right there.")
    }
  ],
  [
    {
      ja: '__{私|わたくし}__の{両|りょう}{親|しん}も、{来|らい}{週|しゅう}ベトナムから__{参|まい}ります__。',
      meaning: b(
        'Tuần sau bố mẹ tôi cũng từ Việt Nam sang ạ.',
        'My parents are also coming from Vietnam next week.'
      )
    }
  ],
  [
    {
      ja: '__さ{来|らい}{月|げつ}__、{友|とも}{達|だち}の__{結|けっ}{婚|こん}{式|しき}__でスピーチをします。{今|いま}から{心|しん}{配|ぱい}です。',
      meaning: b(
        'Tháng sau nữa tôi sẽ phát biểu ở lễ cưới một người bạn. Từ bây giờ tôi đã thấy lo rồi.',
        "The month after next I'm giving a speech at a friend's wedding. I'm already nervous."
      )
    }
  ],
  [
    {
      ja: '{便|べん}{利|り}な{都|と}{会|かい}より、__{自|し}{然|ぜん}__が{多|おお}い{所|ところ}に{住|す}みたいです。',
      meaning: b(
        'So với thành phố tiện lợi, tôi thích sống ở nơi có nhiều thiên nhiên hơn.',
        'Rather than a convenient city, I want to live somewhere with a lot of nature.'
      )
    }
  ],
  [
    {
      ja: '{手|て}{伝|つだ}ってくださった{皆|みな}さんに、__{心|こころ}__から{感|かん}{謝|しゃ}しています。',
      meaning: b(
        'Tôi cảm ơn từ đáy lòng tất cả những người đã giúp tôi.',
        'I thank everyone who helped me from the bottom of my heart.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Nói khiêm nhường về việc của mình', 'Speaking humbly about what you do'),
    words: [words.sayHumble, words.seeHumble, words.meetHumble],
    notes: [
      b(
        '申します dùng khi giới thiệu tên mình: ミラーと申します. Hỏi tên người khác thì dùng kính ngữ: お名前は何とおっしゃいますか.',
        '申します is for giving your own name: ミラーと申します. To ask for a name, use the respectful verb: お名前は何とおっしゃいますか.'
      ),
      b(
        '拝見します dùng khi mình xem đồ của người mình kính trọng: ảnh của thầy, sách của thầy, vé của khách. Xem tivi ở nhà thì chỉ nói 見ます.',
        "拝見します is for looking at something that belongs to a person you respect: a teacher's photo or book, a customer's ticket. For TV at home just say 見ます."
      ),
      b(
        'お目にかかります là gặp người mình kính trọng, đi với に: 社長にお目にかかります. Gặp bạn bè, người nhà thì nói 会います.',
        'お目にかかります is to meet a person you respect, and takes に: 社長にお目にかかります. For friends and family say 会います.'
      )
    ]
  },
  {
    title: b('Hướng dẫn, đến nơi và vô địch', 'Guiding, arriving and winning'),
    words: [words.guide, words.arrive, words.win],
    notes: [
      b(
        'Khi mình dẫn khách đi thì nói ご案内します, cũng là 謙譲語. Dẫn ai đến đâu: người đi với を, nơi đến đi với へ. Dẫn ai đi xem chỗ nào: chỗ đó đi với を, người đi với に (友達に町を案内します).',
        'When you show a customer around, say ご案内します, which is 謙譲語 too. Taking someone to a place: the person takes を and the place へ. Showing someone around a place: the place takes を and the person に (友達に町を案内します).'
      ),
      b(
        '到着します trang trọng hơn 着きます (Bài 20), hay nghe ở sân bay, nhà ga. Chữ 着 ở đây đọc là ちゃく.',
        '到着します is more formal than 着きます (Unit 20) and common at airports and stations. Here 着 is read ちゃく.'
      ),
      b(
        '優勝します là đứng nhất cả giải, còn 勝ちます (Bài 32) là thắng một trận. Chữ 優 còn đọc là やさ trong 優しい (hiền lành).',
        '優勝します is to come first in a whole competition, 勝ちます (Unit 32) is to win a match. 優 is also read やさ in 優しい (kind).'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.everyone, words.prepare, words.first],
    notes: [
      b(
        '皆様 lịch sự hơn 皆さん, dùng để mở đầu khi nói trước nhiều người.',
        '皆様 is more polite than 皆さん and opens a speech or an announcement.'
      ),
      b(
        '初めに là "trước hết", nói trước khi làm việc đầu tiên. 初めて (Bài 36) là "lần đầu tiên".',
        '初めに means "first of all" and comes before the first of several things. 初めて (Unit 36) means "for the first time".'
      ),
      b(
        '用意します gần nghĩa với 準備します (Bài 48), hay dùng cho đồ ăn, đồ uống, những thứ có thể bày sẵn.',
        '用意します is close to 準備します (Unit 48) and common for food, drinks and things you can set out.'
      )
    ]
  }
];

/** Two tables of two columns: one of three is wider than a phone. */
const humbleTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: mình làm (謙譲語)', 'Summary: what you do (謙譲語)'),
  columns: [b('Bình thường', 'Plain'), b('Khiêm nhường', 'Humble')],
  rows: [
    [{ ja: '{行|い}きます' }, { ja: '{参|まい}ります、{伺|うかが}います' }],
    [{ ja: '{来|き}ます' }, { ja: '{参|まい}ります' }],
    [{ ja: '{言|い}います' }, { ja: '{申|もう}します' }],
    [{ ja: '{見|み}ます' }, { ja: '{拝|はい}{見|けん}します' }],
    [{ ja: '{会|あ}います' }, { ja: 'お{目|め}にかかります' }],
    [{ ja: '{知|し}っています' }, { ja: '{存|ぞん}じております' }],
    [{ ja: '{聞|き}きます' }, { ja: '{伺|うかが}います' }]
  ]
};

const respectTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: khách, thầy cô, cấp trên làm (尊敬語)',
    'Summary: what a customer, a teacher or your boss does (尊敬語)'
  ),
  columns: [b('Bình thường', 'Plain'), b('Kính trọng', 'Respectful')],
  rows: [
    [{ ja: '{行|い}きます、{来|き}ます' }, { ja: 'いらっしゃいます' }],
    [{ ja: '{言|い}います' }, { ja: 'おっしゃいます' }],
    [{ ja: '{見|み}ます' }, { ja: 'ごらんになります' }],
    [{ ja: '{会|あ}います' }, { ja: 'お{会|あ}いになります' }],
    [{ ja: '{知|し}っています' }, { ja: 'ご{存|ぞん}じです' }]
  ],
  notes: [
    b(
      '尊敬語 (そんけいご, Bài 49) nâng người khác lên, 謙譲語 hạ mình xuống. Dùng nhầm bảng là nói sai phép lịch sự.',
      '尊敬語 (そんけいご, Unit 49) raises the other person, 謙譲語 lowers yourself. Mixing up the two tables sounds rude.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 申 và 由 (Bài 48). Nét dọc giữa của 申 xuyên qua cả trên lẫn dưới, của 由 chỉ nhô lên trên. 申 cũng nằm trong 神 (Bài 31).',
    'The easiest to mix up: 申 and 由 (Unit 48). The middle line of 申 sticks out at both ends, that of 由 only at the top. 申 is also inside 神 (Unit 31).'
  ),
  b(
    '到 và 倒 (Bài 39): 倒 là 亻 + 到. Cả hai cùng có âm とう.',
    '到 and 倒 (Unit 39): 倒 is 亻 + 到. Both have the reading とう.'
  ),
  b(
    '案 và 安 (Bài 6): 案 là 安 thêm 木 ở dưới. Cả hai cùng có âm あん.',
    '案 and 安 (Unit 6): 案 is 安 with 木 below. Both have the reading あん.'
  ),
  b(
    '拝, 持 (Bài 17) và 押 (Bài 35) đều có 扌. Bên phải của 拝 có bốn nét ngang và một nét dọc.',
    '拝, 持 (Unit 17) and 押 (Unit 35) all have 扌. The right of 拝 has four horizontal lines and one vertical line.'
  ),
  b(
    '優 là chữ nhiều nét nhất của bài (17 nét). Bên phải của nó có 心 ở giữa, và phần dưới giống phần dưới của 夏 (Bài 18).',
    '優 has the most strokes of the unit (17). Its right side has 心 in the middle and ends like the bottom of 夏 (Unit 18).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('係員'),
      ja: 'お{名|な}{前|まえ}は{何|なん}とおっしゃいますか？',
      meaning: b('Xin anh cho biết quý danh ạ.', 'May I have your name, please?')
    },
    {
      speaker: person('鈴木'),
      ja: '{鈴|すず}{木|き}と__{申|もう}します__。',
      meaning: b('Tôi tên là Suzuki.', 'My name is Suzuki.')
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '{山|やま}{田|だ}{先|せん}{生|せい}がお{書|か}きになった{本|ほん}を__{拝|はい}{見|けん}しました__。',
      meaning: b(
        'Em đã đọc cuốn sách thầy Yamada viết ạ.',
        'I read the book you wrote, Mr. Yamada.'
      )
    },
    {
      speaker: person('山田'),
      ja: 'ありがとう。どうでしたか？',
      meaning: b('Cảm ơn em. Em thấy thế nào?', 'Thank you. What did you think of it?')
    }
  ],
  [
    {
      speaker: man('社員'),
      ja: '{部|ぶ}{長|ちょう}、{先|せん}{月|げつ}{京|きょう}{都|と}でご{両|りょう}{親|しん}に__お{目|め}にかかりました__。',
      meaning: b(
        'Thưa trưởng phòng, tháng trước tôi được gặp bố mẹ chị ở Kyoto.',
        'I met your parents in Kyoto last month.'
      )
    },
    {
      speaker: woman('部長'),
      ja: 'ええ、{父|ちち}から{聞|き}きました。',
      meaning: b('Vâng, tôi có nghe bố tôi kể.', 'Yes, my father told me.')
    }
  ],
  [
    {
      ja: '__{皆|みな}{様|さま}__、__{初|はじ}めに__{工|こう}{場|じょう}をご__{案|あん}{内|ない}します__。{次|つぎ}に、ビデオをお{見|み}せします。',
      meaning: b(
        'Thưa quý vị, trước hết chúng tôi xin đưa quý vị đi thăm nhà máy. Sau đó, chúng tôi sẽ chiếu video.',
        'Ladies and gentlemen, first we will show you around the factory. Then we will show you a video.'
      )
    }
  ],
  [
    {
      ja: '{飛|ひ}{行|こう}{機|き}は{６|ろく}{時|じ}に__{到|とう}{着|ちゃく}する__{予|よ}{定|てい}です。もう{少|すこ}しお{待|ま}ちください。',
      meaning: b(
        'Máy bay dự kiến đến nơi lúc 6 giờ. Xin quý khách đợi thêm một chút.',
        'The plane is due to arrive at 6. Please wait a little longer.'
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は{柔|じゅう}{道|どう}の{大|たい}{会|かい}で__{優|ゆう}{勝|しょう}して__、{泣|な}いていました。',
      meaning: b(
        'Em trai tôi vô địch giải judo và đã khóc.',
        'My younger brother won the judo championship and was in tears.'
      )
    }
  ],
  [
    {
      ja: '{飲|の}み{物|もの}はわたしたちが__{用|よう}{意|い}します__から、{何|なに}も{持|も}って{来|こ}なくてもいいですよ。',
      meaning: b(
        'Đồ uống chúng tôi sẽ chuẩn bị, nên anh/chị không cần mang gì đâu.',
        "We'll get the drinks ready, so you don't have to bring anything."
      )
    }
  ]
];

/** Only one choice is right for the person who does the action. */
const politeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'わたしは{来|らい}{週|しゅう}、{先|せん}{生|せい}の{研|けん}{究|きゅう}{室|しつ}へ（　　）。',
    choices: ['おっしゃいます', '伺います', 'いらっしゃいます'],
    answer: '伺います',
    word: words.visit,
    why: b(
      'Tuần sau tôi đến phòng nghiên cứu của thầy. Mình đến chỗ của thầy nên dùng 謙譲語.',
      "I'm going to my teacher's office next week. You are the one going, so use 謙譲語."
    )
  },
  {
    ja: '「はじめまして。{田|た}{中|なか}と（　　）。」',
    choices: ['申します', 'おっしゃいます', '拝見します'],
    answer: '申します',
    word: words.sayHumble,
    why: b(
      'Rất vui được gặp anh/chị. Tôi là Tanaka. Nói tên mình nên không dùng おっしゃいます.',
      'Nice to meet you. My name is Tanaka. It is your own name, so おっしゃいます is wrong.'
    )
  },
  {
    ja: '{社|しゃ}{員|いん}「{社|しゃ}{長|ちょう}、{何|なん}{時|じ}に{大|おお}{阪|さか}へ（　　）か？」',
    choices: ['参ります', '伺います', 'いらっしゃいます'],
    answer: 'いらっしゃいます',
    word: w(
      'いらっしゃいます',
      'đi, đến, ở (nói kính trọng về người khác)',
      'to go, to come, to be (respectful, said of others)'
    ),
    why: b(
      'Thưa giám đốc, mấy giờ giám đốc đi Osaka ạ? Việc của giám đốc nên dùng 尊敬語.',
      'What time are you going to Osaka, sir? It is what the president does, so use 尊敬語.'
    )
  },
  {
    ja: 'わたしは{先|せん}{生|せい}の{若|わか}いときの{写|しゃ}{真|しん}を（　　）。',
    choices: ['ごらんになりました', '拝見しました', 'お目にかかりました'],
    answer: '拝見しました',
    word: w(
      '{拝|はい}{見|けん}しました',
      'đã xem (nói khiêm nhường về mình)',
      'saw, looked at (humble, said of yourself)'
    ),
    why: b(
      'Tôi đã được xem ảnh thầy hồi còn trẻ.',
      'I had the pleasure of seeing a photo of my teacher when he was young.'
    )
  },
  {
    ja: '{駅|えき}の{前|まえ}で{弟|おとうと}に（　　）。',
    choices: ['お目にかかりました', '会いました', '拝見しました'],
    answer: '会いました',
    word: w('{会|あ}いました', 'đã gặp', 'met'),
    why: b(
      'Tôi đã gặp em trai ở trước ga. Với người nhà thì không cần nói khiêm nhường.',
      'I met my younger brother in front of the station. Nobody speaks humbly about meeting family.'
    )
  },
  {
    ja: '{店|みせ}の{人|ひと}「{今|いま}お{水|みず}を{持|も}って（　　）。」',
    choices: ['参ります', 'いらっしゃいます', 'おっしゃいます'],
    answer: '参ります',
    word: words.goHumble,
    why: b(
      'Tôi mang nước đến ngay ạ. Người của quán nói với khách về việc của mình.',
      "I'll bring you some water right away. The staff are telling a customer about their own action."
    )
  }
];

/** The choices share a part: 到, 安, 亻, 田, 式. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{強|つよ}い{風|かぜ}で{木|き}が（　　）れました。',
    choices: ['到', '利', '倒'],
    answer: '倒',
    word: w('{倒|たお}れます', 'đổ xuống, ngã', 'to fall over'),
    why: b(
      'Cây bị đổ vì gió mạnh. 倒 có thêm 亻 bên trái.',
      'A tree fell over in the strong wind. 倒 has 亻 on its left.'
    )
  },
  {
    ja: 'バスはもうすぐ{京|きょう}{都|と}に（　　）{着|ちゃく}します。',
    choices: ['到', '倒', '別'],
    answer: '到',
    word: words.arrive,
    why: b('Xe buýt sắp đến Kyoto rồi.', 'The bus will arrive in Kyoto soon.')
  },
  {
    ja: '{週|しゅう}{末|まつ}、{友|とも}{達|だち}に{町|まち}を（　　）{内|ない}しました。',
    choices: ['安', '案', '室'],
    answer: '案',
    word: words.guide,
    why: b(
      'Cuối tuần tôi đã dẫn một người bạn đi xem thành phố. 案 có 木 ở dưới.',
      'On the weekend I showed a friend around town. 案 has 木 at the bottom.'
    )
  },
  {
    ja: '{遅|おく}れた{理|り}（　　）を{話|はな}してください。',
    choices: ['申', '田', '由'],
    answer: '由',
    word: w('{理|り}{由|ゆう}', 'lý do', 'reason'),
    why: b(
      'Anh/Chị hãy nói lý do đến muộn. Nét dọc của 由 không thò xuống dưới.',
      'Please say why you were late. The vertical line of 由 does not go below the box.'
    )
  },
  {
    ja: '{朝|あさ}から（　　）も{食|た}べていません。',
    choices: ['伺', '何', '使'],
    answer: '何',
    word: w('{何|なに}も', 'không ~ gì (đi với phủ định)', '(not) anything'),
    why: b('Từ sáng đến giờ tôi chưa ăn gì.', "I haven't eaten anything since morning.")
  },
  {
    ja: '{隣|となり}のおばあさんは、とても（　　）しい{人|ひと}です。',
    choices: ['優', '億', '備'],
    answer: '優',
    word: w('{優|やさ}しい', 'hiền lành, dịu dàng (tính cách)', 'gentle, kind-hearted'),
    why: b('Bà cụ nhà bên rất tốt bụng.', 'The old lady next door is a very kind person.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{子|こ}どもたちと__自然__の{中|なか}で{遊|あそ}びました。',
    meaning: b(
      'Tôi đã chơi với bọn trẻ giữa thiên nhiên.',
      'I played with the children out in nature.'
    ),
    choices: ['じぜん', 'しぜん', 'しねん'],
    answer: 'しぜん',
    word: words.nature
  },
  {
    ja: '{姉|あね}の__結婚式__は{秋|あき}です。',
    meaning: b('Lễ cưới của chị tôi vào mùa thu.', "My older sister's wedding is in the fall."),
    choices: ['けっこんしき', 'けこんしき', 'けっこんし'],
    answer: 'けっこんしき',
    word: words.wedding
  },
  {
    ja: '{来|らい}{月|げつ}、{仕|し}{事|ごと}で{北|ほっ}{海|かい}{道|どう}へ__参ります__。',
    meaning: b(
      'Tháng sau tôi đi Hokkaido vì công việc ạ.',
      "I'm going to Hokkaido on business next month."
    ),
    choices: ['まえります', 'さんります', 'まいります'],
    answer: 'まいります',
    word: words.goHumble
  },
  {
    ja: '{社|しゃ}{長|ちょう}にもう{一|いち}{度|ど}お{話|はなし}を__伺います__。',
    meaning: b(
      'Tôi sẽ xin hỏi chuyện giám đốc một lần nữa.',
      'I will ask the president to tell me about it once more.'
    ),
    choices: ['うかがいます', 'うたがいます', 'うがいます'],
    answer: 'うかがいます',
    word: words.visit
  },
  {
    ja: 'はじめまして。ミラーと__申します__。',
    meaning: b(
      'Rất vui được gặp anh/chị. Tôi tên là Miller.',
      'Nice to meet you. My name is Miller.'
    ),
    choices: ['もします', 'もうします', 'さします'],
    answer: 'もうします',
    word: words.sayHumble
  },
  {
    ja: '「{切|きっ}{符|ぷ}を__拝見します__。」',
    meaning: b('Xin quý khách cho xem vé ạ.', 'May I see your ticket, please?'),
    choices: ['はいみします', 'ばいけんします', 'はいけんします'],
    answer: 'はいけんします',
    word: words.seeHumble
  },
  {
    ja: '{今年|ことし}もきっとあのチームが__優勝します__。',
    meaning: b(
      'Năm nay chắc chắn đội đó lại vô địch.',
      "I'm sure that team will win the championship again this year."
    ),
    choices: ['ゆうしょうします', 'ゆしょうします', 'ゆうしゅうします'],
    answer: 'ゆうしょうします',
    word: words.win
  },
  {
    ja: '__皆様__、どうぞお{座|すわ}りください。',
    meaning: b('Xin mời quý vị ngồi ạ.', 'Ladies and gentlemen, please be seated.'),
    choices: ['みんなさま', 'みなさま', 'みなさん'],
    answer: 'みなさま',
    word: words.everyone
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'わたくし',
    after: '',
    choices: ['払', '秋', '私', '利'],
    answer: '私',
    word: words.i
  },
  {
    reading: 'おたく',
    after: '',
    choices: ['お宅', 'お家', 'お室', 'お安'],
    answer: 'お宅',
    word: words.yourHome
  },
  {
    reading: 'あんない',
    after: 'します',
    choices: ['安内', '案内', '案肉', '安肉'],
    answer: '案内',
    word: words.guide
  },
  {
    reading: 'とうちゃく',
    after: 'します',
    choices: ['倒着', '利着', '倒者', '到着'],
    answer: '到着',
    word: words.arrive
  },
  {
    reading: 'こころ',
    after: '',
    choices: ['必', '心', '忘', '思'],
    answer: '心',
    word: words.heart
  },
  {
    reading: 'ようい',
    after: 'します',
    choices: ['用意', '用音', '同意', '用味'],
    answer: '用意',
    word: words.prepare
  }
];

const meaningChoice = {
  home: b('nhà ở', 'home'),
  i: b('tôi, riêng tư', 'I, private'),
  so: b('như vậy, vốn như thế', 'so, as it is'),
  ceremony: b('lễ, kiểu', 'ceremony, style'),
  go: b('đi đến, tham gia', 'go, take part'),
  inquire: b('hỏi, đến thăm', 'ask, visit'),
  say: b('nói, thưa', 'say (humbly)'),
  bow: b('cúi lạy, kính cẩn', 'bow, do with respect'),
  plan: b('ý tưởng, phương án', 'idea, plan'),
  reach: b('đến nơi', 'reach'),
  excellent: b('xuất sắc, hiền lành', 'excellent, gentle'),
  what: b('cái gì', 'what'),
  reason: b('lý do', 'reason'),
  fall: b('đổ, ngã', 'fall over'),
  hot: b('nóng', 'hot'),
  test: b('thử', 'try, test'),
  cheap: b('rẻ, yên ổn', 'cheap, peaceful'),
  pay: b('trả tiền', 'pay'),
  hold: b('cầm, có', 'hold, have'),
  autumn: b('mùa thu', 'autumn'),
  summer: b('mùa hè', 'summer'),
  room: b('phòng', 'room'),
  rare: b('hiếm', 'rare'),
  god: b('thần', 'god')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '式',
    choices: [
      meaningChoice.test,
      meaningChoice.plan,
      meaningChoice.ceremony,
      meaningChoice.excellent
    ],
    answer: meaningChoice.ceremony,
    word: words.wedding
  },
  {
    kanji: '伺',
    choices: [meaningChoice.inquire, meaningChoice.what, meaningChoice.reach, meaningChoice.home],
    answer: meaningChoice.inquire,
    word: words.visit
  },
  {
    kanji: '拝',
    choices: [meaningChoice.hold, meaningChoice.pay, meaningChoice.say, meaningChoice.bow],
    answer: meaningChoice.bow,
    word: words.seeHumble
  },
  {
    kanji: '宅',
    choices: [meaningChoice.room, meaningChoice.home, meaningChoice.cheap, meaningChoice.plan],
    answer: meaningChoice.home,
    word: words.yourHome
  },
  {
    kanji: '申',
    choices: [meaningChoice.reason, meaningChoice.god, meaningChoice.say, meaningChoice.inquire],
    answer: meaningChoice.say,
    word: words.sayHumble
  },
  {
    kanji: '到',
    choices: [meaningChoice.reach, meaningChoice.fall, meaningChoice.go, meaningChoice.bow],
    answer: meaningChoice.reach,
    word: words.arrive
  },
  {
    kanji: '然',
    choices: [meaningChoice.hot, meaningChoice.ceremony, meaningChoice.i, meaningChoice.so],
    answer: meaningChoice.so,
    word: words.nature
  },
  {
    kanji: '私',
    choices: [meaningChoice.pay, meaningChoice.i, meaningChoice.autumn, meaningChoice.what],
    answer: meaningChoice.i,
    word: words.i
  },
  {
    kanji: '優',
    choices: [meaningChoice.excellent, meaningChoice.summer, meaningChoice.hold, meaningChoice.hot],
    answer: meaningChoice.excellent,
    word: words.win
  },
  {
    kanji: '参',
    choices: [meaningChoice.rare, meaningChoice.say, meaningChoice.reach, meaningChoice.go],
    answer: meaningChoice.go,
    word: words.goHumble
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '宅',
    hanViet: 'TRẠCH',
    meanings: [meaningChoice.home],
    kun: [],
    on: ['たく'],
    words: [words.yourHome]
  },
  {
    char: '私',
    hanViet: 'TƯ',
    meanings: [meaningChoice.i],
    kun: ['わたくし', 'わたし'],
    on: ['し'],
    words: [words.i],
    extraWords: [
      w('{私|わたし}', 'tôi', 'I'),
      w('{私|し}{立|りつ}{大|だい}{学|がく}', 'trường đại học tư', 'private university')
    ]
  },
  {
    char: '然',
    hanViet: 'NHIÊN',
    meanings: [meaningChoice.so],
    kun: [],
    on: ['ぜん'],
    words: [words.nature],
    extraWords: [w('{全|ぜん}{然|ぜん}', 'hoàn toàn không (với phủ định)', '(not) at all')]
  },
  {
    char: '式',
    hanViet: 'THỨC',
    meanings: [meaningChoice.ceremony],
    kun: [],
    on: ['しき'],
    words: [words.wedding],
    extraWords: [
      w('{入|にゅう}{学|がく}{式|しき}', 'lễ nhập học', 'school entrance ceremony'),
      w('{卒|そつ}{業|ぎょう}{式|しき}', 'lễ tốt nghiệp', 'graduation ceremony')
    ]
  },
  {
    char: '参',
    hanViet: 'THAM',
    meanings: [meaningChoice.go],
    kun: ['まい'],
    on: ['さん'],
    words: [words.goHumble],
    extraWords: [w('{参|さん}{加|か}します', 'tham gia', 'to take part')]
  },
  {
    char: '伺',
    hanViet: 'TỨ',
    meanings: [meaningChoice.inquire],
    kun: ['うかが'],
    on: [],
    words: [words.visit]
  },
  {
    char: '申',
    hanViet: 'THÂN',
    meanings: [meaningChoice.say],
    kun: ['もう'],
    on: [],
    words: [words.sayHumble],
    extraWords: [w('{申|もう}し{込|こ}みます', 'đăng ký', 'to apply, to sign up')]
  },
  {
    char: '拝',
    hanViet: 'BÁI',
    meanings: [meaningChoice.bow],
    kun: [],
    on: ['はい'],
    words: [words.seeHumble]
  },
  {
    char: '案',
    hanViet: 'ÁN',
    meanings: [meaningChoice.plan],
    kun: [],
    on: ['あん'],
    words: [words.guide]
  },
  {
    char: '到',
    hanViet: 'ĐÁO',
    meanings: [meaningChoice.reach],
    kun: [],
    on: ['とう'],
    words: [words.arrive]
  },
  {
    char: '優',
    hanViet: 'ƯU',
    meanings: [meaningChoice.excellent],
    kun: ['やさ'],
    on: ['ゆう'],
    words: [words.win],
    extraWords: [w('{優|やさ}しい', 'hiền lành, dịu dàng (tính cách)', 'gentle, kind-hearted')]
  }
];

const unit50Content: Unit50Content<Bilingual> = {
  picture: {
    visitCaption: b(
      'Lần đầu đến thăm nhà thầy (先生のお宅)',
      "A first visit to a teacher's home (先生のお宅)"
    ),
    visitNote: b(
      'Người khách nói về mình nên dùng khiêm nhường ngữ: 申します (tên tôi là). Nhà của thầy thì gọi kính trọng là お宅.',
      "The visitor is speaking about himself, so he uses the humble 申します (my name is). The teacher's home gets the respectful word お宅."
    ),
    words: [
      {
        word: '{自|し}{然|ぜん}',
        meaning: b('thiên nhiên', 'nature')
      },
      {
        word: 'お{宅|たく}',
        meaning: b('nhà (kính trọng)', 'home (respectful)')
      },
      {
        word: '{申|もう}します',
        meaning: b('tên tôi là ~ (khiêm nhường)', 'my name is ~ (humble)')
      }
    ],
    scenes: [
      {
        id: 'wedding',
        word: '{結|けっ}{婚|こん}{式|しき}',
        meaning: b('lễ cưới', 'wedding')
      },
      {
        id: 'guide',
        word: '{案|あん}{内|ない}',
        meaning: b('hướng dẫn', 'showing around')
      },
      {
        id: 'win',
        word: '{優|ゆう}{勝|しょう}',
        meaning: b('vô địch', 'winning')
      }
    ]
  },
  partA: {
    kanji: '宅私然式参伺',
    groups: groupsA,
    tables: [ceremonyTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '申拝案到優',
    groups: groupsB,
    tables: [humbleTable, respectTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Việc của ai?', 'Whose action is it?'),
      hint: taskHint(
        'Xem ai làm việc đó rồi chọn cách nói đúng.',
        'See who does the action, then choose the right wording.',
        '50-A',
        '50-B'
      ),
      questions: politeQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ điền vào （　　）.',
        'Choose the kanji that goes in （　　）.',
        '50-A',
        '50-B'
      ),
      questions: lookAlikeQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit50Content(locale: Locale): Unit50Content {
  return unitContentIn(unit50Content, locale);
}
