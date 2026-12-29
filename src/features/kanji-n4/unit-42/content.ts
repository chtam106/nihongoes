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

/** Unit 42: politics, law and culture, parents, what one wants and needs, wrapping, boiling and paying. Written for this page only. */

export type Unit42Section = 'politics' | 'law' | 'culture' | 'education' | 'society';

/** What the opening picture says. */
export type Unit42Picture<T = string> = {
  paperCaption: T;
  paperNote: T;
  sections: { id: Unit42Section; word: string; meaning: T }[];
  peopleCaption: T;
  people: { id: 'parents' | 'musician' | 'green'; word: string; meaning: T }[];
  actionsCaption: T;
  actions: { id: 'boil' | 'wrap' | 'pay' | 'queue'; word: string; meaning: T }[];
};

export type Unit42Content<T = string> = UnitContent<T> & { picture: Unit42Picture<T> };

const words = {
  politics: w('{政|せい}{治|じ}', 'chính trị', 'politics'),
  law: w('{法|ほう}{律|りつ}', 'pháp luật', 'law'),
  culture: w('{文|ぶん}{化|か}', 'văn hóa', 'culture'),
  society: w('{社|しゃ}{会|かい}', 'xã hội', 'society'),
  education: w('{教|きょう}{育|いく}', 'giáo dục', 'education'),
  parents: w('{両|りょう}{親|しん}', 'bố mẹ (của mình)', 'my parents'),
  musician: w(
    '{音|おん}{楽|がく}{家|か}',
    'nhạc sĩ, người hoạt động trong lĩnh vực âm nhạc',
    'musician'
  ),
  green: w('{緑|みどり}', 'màu xanh lá; cây xanh', 'green; greenery'),
  want: w('{欲|ほ}しい', 'muốn có', 'to want (a thing)'),
  necessary: w('{必|ひつ}{要|よう} [な]', 'cần thiết', 'necessary'),
  boil: w('{沸|わ}かします', 'đun sôi', 'to boil (water)'),
  wrap: w('{包|つつ}みます', 'gói, bọc', 'to wrap'),
  pay: w('{払|はら}います', 'trả (tiền), thanh toán', 'to pay'),
  all: w('{全|ぜん}{部|ぶ}', 'tất cả, toàn bộ (đồ vật, sự việc)', 'all, everything'),
  half: w('{半|はん}{分|ぶん}', 'một nửa', 'half'),
  giftEnvelope: w(
    'のし{袋|ぶくろ}',
    'phong bì dùng để bỏ tiền mừng',
    'envelope for a gift of money'
  ),
  pleasure: w('{楽|たの}しみ', 'niềm vui, điều mong chờ', 'pleasure, something to look forward to'),
  queue: w('{並|なら}びます', 'xếp hàng', 'to line up, to stand in line')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Chính trị, pháp luật và văn hóa', 'Politics, law and culture'),
    words: [words.politics, words.law, words.culture],
    notes: [
      b(
        '政治 ghép từ hai chữ mới: 政 (việc nước) và 治 (trị). Chữ 治 đọc là じ trong 政治, đọc là なお trong 治ります (khỏi bệnh).',
        '政治 is made of two new kanji: 政 (running a country) and 治 (govern, cure). 治 is じ in 政治 and なお in 治ります (to get well).'
      ),
      b(
        '法 (Bài 41) đọc là ほう trong 法律, không đọc là ぽう như trong 文法.',
        '法 (Unit 41) is ほう in 法律, not ぽう as in 文法.'
      ),
      b(
        '文 (Bài 41) đọc là ぶん trong cả 文化, 文法 và 作文.',
        '文 (Unit 41) is ぶん in all of 文化, 文法 and 作文.'
      )
    ]
  },
  {
    title: b('Bố mẹ và cây xanh', 'Parents and greenery'),
    words: [words.parents, words.green],
    notes: [
      b(
        '両 là cả hai, 親 (Bài 14) là cha mẹ, nên 両親 là cả bố lẫn mẹ. Bố mẹ của người khác là ご両親.',
        "両 is both and 親 (Unit 14) is a parent, so 両親 is both parents. Someone else's parents are ご両親."
      ),
      b(
        '緑 là màu xanh lá, cũng chỉ cây cối nói chung: 緑が多い町 là khu phố nhiều cây xanh.',
        '緑 is the color green and also trees and plants in general: 緑が多い町 is a town with a lot of greenery.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.society, words.education, words.musician],
    notes: [
      b(
        '社会 (しゃかい, xã hội) và 会社 (かいしゃ, công ty) dùng chung hai chữ, chỉ đổi thứ tự.',
        '社会 (しゃかい, society) and 会社 (かいしゃ, company) use the same two kanji in a different order.'
      ),
      b(
        '育 (Bài 38) đọc là いく trong 教育, đọc là そだ trong 育てます (nuôi dưỡng).',
        '育 (Unit 38) is いく in 教育 and そだ in 育てます (to bring up).'
      ),
      b(
        '家 (Bài 19) đọc là か khi đứng cuối một từ chỉ người làm nghề: 音楽家 là người làm âm nhạc.',
        '家 (Unit 19) is read か at the end of a word for a professional: 音楽家 is someone who makes music for a living.'
      )
    ]
  }
];

const peopleTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các chữ đứng cuối để chỉ người', 'Summary: last kanji that stand for people'),
  columns: [b('Chữ cuối', 'Last kanji'), b('Chỉ ai', 'Who'), b('Ví dụ', 'Example')],
  rows: [
    [
      { ja: '{家|か}' },
      b('người làm nghệ thuật, chính trị, ...', 'someone in the arts, politics, ...'),
      { ja: '{音|おん}{楽|がく}{家|か}' }
    ],
    [
      { ja: '{員|いん}' },
      b('người làm ở một nơi', 'someone who works at a place'),
      { ja: '{銀|ぎん}{行|こう}{員|いん}' }
    ],
    [
      { ja: '{手|しゅ}' },
      b('người giỏi hoặc chuyên làm một việc', 'someone whose skill or job is one thing'),
      { ja: '{歌|か}{手|しゅ}' }
    ],
    [
      { ja: '{者|しゃ}' },
      b('người làm một việc', 'someone who does something'),
      { ja: '{研|けん}{究|きゅう}{者|しゃ}' }
    ],
    [
      { ja: '{生|せい}' },
      b('người đang học', 'someone who is studying'),
      { ja: '{留|りゅう}{学|がく}{生|せい}' }
    ],
    [
      { ja: '{人|じん}' },
      b('người nước nào', 'someone of a nationality'),
      { ja: '{日|に}{本|ほん}{人|じん}' }
    ]
  ],
  notes: [
    b(
      '音楽家 là nhạc sĩ, 銀行員 là nhân viên ngân hàng, 歌手 là ca sĩ, 研究者 là nhà nghiên cứu, 留学生 là du học sinh, 日本人 là người Nhật.',
      '音楽家 is a musician, 銀行員 a bank clerk, 歌手 a singer, 研究者 a researcher, 留学生 a student from abroad and 日本人 a Japanese person.'
    )
  ]
};

const lookAlikesA = [
  b(
    '政 và 教 (Bài 11) có bên phải giống nhau. Bên trái của 政 là 正 (Bài 25).',
    '政 and 教 (Unit 11) have the same right side. The left side of 政 is 正 (Unit 25).'
  ),
  b(
    '治 và 始 (Bài 24) có bên phải giống nhau, đó là 台 (Bài 24). Bên trái của 治 là ba nét chấm nước, bên trái của 始 là 女.',
    '治 and 始 (Unit 24) have the same right side, 台 (Unit 24). On the left, 治 has three drops of water and 始 has 女.'
  ),
  b(
    '化 là phần dưới của 花 (Bài 11), không có ba nét cỏ ở trên.',
    '化 is the lower part of 花 (Unit 11), without the three strokes of the grass on top.'
  ),
  b(
    '律 và 建 (Bài 18) đều có phần giống cây bút của 書 (Bài 9). Bên trái của 律 là 彳, giống 行 (Bài 5).',
    '律 and 建 (Unit 18) both have the brush part of 書 (Unit 9). The left side of 律 is 彳, as in 行 (Unit 5).'
  ),
  b(
    '両 và 雨 (Bài 12) có khung ngoài giống nhau. Trong 雨 là bốn nét chấm, trong 両 là một hình giống 山.',
    '両 and 雨 (Unit 12) have the same outer frame. 雨 has four dots inside, 両 a shape like 山.'
  ),
  b(
    '緑 và 練 (Bài 32) đều có 糸 ở bên trái. Phần dưới bên phải của 緑 giống 水.',
    '緑 and 練 (Unit 32) both have 糸 on the left. The lower right of 緑 looks like 水.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('記者'),
      ja: 'いつもどんなニュースを{見|み}ますか？',
      meaning: b('Anh hay xem tin tức gì?', 'What kind of news do you usually watch?')
    },
    {
      speaker: man('学生'),
      ja: '__{政|せい}{治|じ}__のニュースです。{将|しょう}{来|らい}、__{社|しゃ}{会|かい}__のために{働|はたら}きたいんです。',
      meaning: b(
        'Tin chính trị. Sau này tôi muốn làm việc vì xã hội.',
        'News about politics. I want to work for society in the future.'
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は{弁|べん}{護|ご}{士|し}になるために、{大|だい}{学|がく}で__{法|ほう}{律|りつ}__を{勉|べん}{強|きょう}しています。',
      meaning: b(
        'Em trai tôi đang học luật ở đại học để trở thành luật sư.',
        'My younger brother is studying law at college to become a lawyer.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: '{日|に}{本|ほん}の__{文|ぶん}{化|か}__に{興|きょう}{味|み}があるんですが、どんな{本|ほん}を{読|よ}めばいいですか？',
      meaning: b(
        'Tôi quan tâm đến văn hóa Nhật Bản, tôi nên đọc sách gì nhỉ?',
        "I'm interested in Japanese culture. What should I read?"
      )
    },
    {
      speaker: man('店員'),
      ja: 'これはどうですか？{写|しゃ}{真|しん}もたくさんあって、おもしろいですよ。',
      meaning: b(
        'Quyển này thì sao ạ? Có nhiều ảnh nữa, thú vị lắm ạ.',
        'How about this one? It has lots of photos too. It is very interesting.'
      )
    }
  ],
  [
    {
      ja: '__{両|りょう}{親|しん}__は__{緑|みどり}__が{多|おお}い{村|むら}に{住|す}んでいます。',
      meaning: b(
        'Bố mẹ tôi sống ở một ngôi làng nhiều cây xanh.',
        'My parents live in a village with a lot of greenery.'
      )
    }
  ],
  [
    {
      ja: '{有|ゆう}{名|めい}な__{音|おん}{楽|がく}{家|か}__が{子|こ}どもたちにピアノを{教|おし}えてくれました。',
      meaning: b(
        'Một nhạc sĩ nổi tiếng đã dạy piano cho bọn trẻ.',
        'A famous musician taught the children the piano.'
      )
    }
  ],
  [
    {
      ja: '{子|こ}どもの__{教|きょう}{育|いく}__には、お{金|かね}も{時|じ}{間|かん}もかかります。',
      meaning: b(
        'Việc giáo dục con cái tốn cả tiền bạc lẫn thời gian.',
        "A child's education takes both money and time."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Muốn có và cần', 'Wanting and needing'),
    words: [words.want, words.necessary],
    notes: [
      b(
        'Cả hai đều đi với が: 車が欲しいです (muốn có ô tô), お金が必要です (cần tiền).',
        'Both take が: 車が欲しいです (I want a car), お金が必要です (I need money).'
      ),
      b(
        '欲しい dùng cho đồ vật. Muốn làm việc gì thì dùng たい: 車を買いたいです.',
        '欲しい is for things. For something you want to do, use たい: 車を買いたいです.'
      ),
      b(
        '必 (Bài 36) đọc là ひつ trong 必要, đọc là かなら trong 必ず. Chữ 要 đọc là い trong 要ります (cần), từ này gần nghĩa với 必要です.',
        '必 (Unit 36) is ひつ in 必要 and かなら in 必ず. 要 is い in 要ります (to need), which means nearly the same as 必要です.'
      )
    ]
  },
  {
    title: b('Đun, gói và trả tiền', 'Boiling, wrapping and paying'),
    words: [words.boil, words.wrap, words.pay],
    notes: [
      b(
        'Cả ba đi với を: お湯を沸かします (đun nước sôi), プレゼントを包みます (gói quà), お金を払います (trả tiền).',
        'All three take を: お湯を沸かします (boil water), プレゼントを包みます (wrap a present), お金を払います (pay money).'
      ),
      b(
        'Để dễ nhớ: 沸 có ba nét chấm nước vì phải có nước mới đun sôi được, 払 có 扌 (bàn tay) vì trả tiền bằng tay.',
        'To remember it: 沸 has three drops of water because it is water that boils, 払 has 扌 (a hand) because the hand pays.'
      )
    ]
  },
  {
    title: b('Tất cả và một nửa', 'All and half'),
    words: [words.all, words.half],
    notes: [
      b(
        '全部 là 全 + 部 (Bài 20). Chữ 部 đọc là ぶ ở đây, chỉ đọc là へ trong 部屋.',
        '全部 is 全 + 部 (Unit 20). 部 is read ぶ here. It is へ only in 部屋.'
      ),
      b(
        'Chữ 分 (Bài 4) trong 半分 đọc là ぶん, không phải ふん như khi nói số phút.',
        '分 (Unit 4) in 半分 is ぶん, not ふん as in minutes.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.giftEnvelope, words.pleasure, words.queue],
    notes: [
      b(
        '袋 (Bài 29) thành ぶくろ khi đứng sau một từ khác: のし袋, 手袋.',
        '袋 (Unit 29) becomes ぶくろ after another word: のし袋, 手袋.'
      ),
      b(
        '楽しみ là danh từ của 楽しい. Mong chờ điều gì thì nói N が楽しみです: 夏休みが楽しみです (mong đến kỳ nghỉ hè).',
        "楽しみ is the noun of 楽しい. To look forward to something, say N が楽しみです: 夏休みが楽しみです (I'm looking forward to the summer vacation)."
      ),
      b(
        '並びます là người tự đứng vào hàng. 並べます (Bài 30) là xếp đồ vật thành hàng: 人が並びます, 本を並べます.',
        '並びます is when people get in line themselves. 並べます (Unit 30) is to put things in a row: 人が並びます, 本を並べます.'
      )
    ]
  }
];

const lookAlikesB = [
  b(
    '欲, 飲 (Bài 7) và 歌 (Bài 20) có bên phải giống nhau. Bên trái của 欲 có 口 ở dưới, phía trên là hai cặp nét xiên. Phần bên trái đó cũng là bên phải của 浴 (Bài 34).',
    '欲, 飲 (Unit 7) and 歌 (Unit 20) have the same right side. The left of 欲 has 口 at the bottom and two pairs of slanted strokes above it. That left part is also the right side of 浴 (Unit 34).'
  ),
  b(
    '要 có phần trên gần giống 西 (Bài 15) và phần dưới là 女 (Bài 8). Trong 要, hai nét giữa đi thẳng xuống, không cong như trong 西.',
    '要 has a top close to 西 (Unit 15) and 女 (Unit 8) below. The two middle strokes go straight down in 要, while in 西 they curve.'
  ),
  b(
    '包 có hình giống phần bên phải của 記 (Bài 36), nằm trong một nét ôm từ trên xuống bên phải.',
    '包 has the shape found on the right of 記 (Unit 36), held inside a stroke that wraps around the top and right.'
  ),
  b(
    '払 và 持 (Bài 17) đều có 扌 ở bên trái. Bên phải của 払 là ム, giống phần dưới của 去 (Bài 5).',
    '払 and 持 (Unit 17) both have 扌 on the left. The right side of 払 is ム, like the bottom of 去 (Unit 5).'
  ),
  b(
    '沸 và 治 đều có ba nét chấm nước. Bên phải của 沸 có hai nét dài đi xuyên từ trên xuống dưới.',
    '沸 and 治 both have three drops of water. On the right, 沸 has two long strokes that run through it from top to bottom.'
  ),
  b(
    '全 và 金 (Bài 1) đều có mái nhọn ở trên. Phần dưới của 金 có thêm hai nét chấm.',
    '全 and 金 (Unit 1) both have a pointed roof. 金 has two extra dots in its lower part.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: 'コーヒーを{飲|の}みませんか？',
      meaning: b('Anh uống cà phê không?', 'Would you like some coffee?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいですね。じゃ、お{湯|ゆ}を__{沸|わ}かしましょう__。',
      meaning: b('Hay đấy. Vậy để tôi đun nước.', "Good idea. I'll boil some water, then.")
    }
  ],
  [
    {
      ja: '{新|あたら}しいパソコンが__{欲|ほ}しい__です。でも、{今|いま}は__{必|ひつ}{要|よう}__じゃありません。',
      meaning: b(
        'Tôi muốn có máy tính mới. Nhưng bây giờ thì chưa cần.',
        "I want a new computer. But I don't need one now."
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: '{食|しょく}{事|じ}{代|だい}はわたしが__{払|はら}います__。',
      meaning: b('Tiền ăn để tôi trả.', "I'll pay for the meal.")
    },
    {
      speaker: person('高橋'),
      ja: 'いいえ、__{半|はん}{分|ぶん}__ずつ__{払|はら}いましょう__。',
      meaning: b('Không, mỗi người trả một nửa đi.', "No, let's each pay half.")
    }
  ],
  [
    {
      ja: 'プレゼントをきれいな{紙|かみ}で__{包|つつ}んで__もらいました。',
      meaning: b(
        'Tôi đã nhờ gói món quà bằng giấy đẹp.',
        'I had the present wrapped in pretty paper.'
      )
    }
  ],
  [
    {
      ja: '{結|けっ}{婚|こん}のお{祝|いわ}いに、__のし{袋|ぶくろ}__にお{金|かね}を{入|い}れて{持|も}って{行|い}きます。',
      meaning: b(
        'Để mừng đám cưới, tôi bỏ tiền vào phong bì mừng rồi mang đi.',
        'I put money in a gift envelope and take it to the wedding.'
      )
    }
  ],
  [
    {
      ja: 'あの{店|みせ}の{前|まえ}には、いつも{人|ひと}が__{並|なら}んで__います。ケーキは{昼|ひる}までに__{全|ぜん}{部|ぶ}__{売|う}れてしまいます。',
      meaning: b(
        'Trước cửa hàng kia lúc nào cũng có người xếp hàng. Đến trưa là bánh kem bán hết.',
        'There is always a line in front of that shop. All the cakes are sold out by noon.'
      )
    }
  ],
  [
    {
      ja: '{来|らい}{月|げつ}、{家|か}{族|ぞく}と{温|おん}{泉|せん}に{行|い}きます。とても__{楽|たの}しみ__です。',
      meaning: b(
        'Tháng sau tôi đi suối nước nóng với gia đình. Tôi rất mong chờ.',
        "I'm going to a hot spring with my family next month. I'm really looking forward to it."
      )
    }
  ]
];

const actionQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'やかんでお{湯|ゆ}を（　　）。',
    choices: ['包みます', '沸かします', '払います'],
    answer: '沸かします',
    word: words.boil,
    why: b('Tôi đun nước sôi bằng ấm.', 'I boil water in a kettle.')
  },
  {
    ja: 'ふろしきでプレゼントを（　　）。',
    choices: ['包みます', '並びます', '沸かします'],
    answer: '包みます',
    word: words.wrap,
    why: b('Tôi gói quà bằng khăn vuông.', 'I wrap the present in a cloth.')
  },
  {
    ja: 'カードでホテル{代|だい}を（　　）。',
    choices: ['並びます', '包みます', '払います'],
    answer: '払います',
    word: words.pay,
    why: b('Tôi trả tiền khách sạn bằng thẻ.', 'I pay for the hotel by card.')
  },
  {
    ja: 'チケットを{買|か}うために、{１|いち}{時|じ}{間|かん}（　　）。',
    choices: ['並びました', '並べました', '払いました'],
    answer: '並びました',
    word: w('{並|なら}びました', 'đã xếp hàng', 'stood in line'),
    why: b(
      'Tôi đã xếp hàng một tiếng để mua vé. 並べます là xếp đồ vật.',
      'I stood in line for an hour to buy a ticket. 並べます is to put things in a row.'
    )
  },
  {
    ja: '{結|けっ}{婚|こん}のお{祝|いわ}いのお{金|かね}は、（　　）に{入|い}れます。',
    choices: ['手袋', 'のし袋', '半分'],
    answer: 'のし袋',
    word: words.giftEnvelope,
    why: b(
      'Tiền mừng cưới thì bỏ vào phong bì mừng.',
      'Money for a wedding goes into a gift envelope.'
    )
  }
];

const nounQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{弁|べん}{護|ご}{士|し}になるために、（　　）を{勉|べん}{強|きょう}しています。',
    choices: ['音楽家', '法律', '両親'],
    answer: '法律',
    word: words.law,
    why: b('Tôi đang học luật để trở thành luật sư.', 'I am studying law to become a lawyer.')
  },
  {
    ja: 'この{町|まち}には{公|こう}{園|えん}がたくさんあって、（　　）が{多|おお}いです。',
    choices: ['緑', '政治', '全部'],
    answer: '緑',
    word: words.green,
    why: b(
      'Khu phố này có nhiều công viên nên nhiều cây xanh.',
      'This town has many parks, so there is a lot of greenery.'
    )
  },
  {
    ja: 'ケーキを（　　）{食|た}べてしまいました。もうありません。',
    choices: ['半分', '必要', '全部'],
    answer: '全部',
    word: words.all,
    why: b(
      'Tôi ăn hết cả cái bánh kem rồi. Không còn nữa nên không phải là một nửa.',
      'I ate the whole cake. Nothing is left, so it cannot be half.'
    )
  },
  {
    ja: '（　　）は{東|とう}{京|きょう}に{住|す}んでいます。',
    choices: ['両親', '社会', '文化'],
    answer: '両親',
    word: words.parents,
    why: b('Bố mẹ tôi sống ở Tokyo.', 'My parents live in Tokyo.')
  },
  {
    ja: 'りんごを{一|ひと}つだけ{買|か}ったので、{弟|おとうと}と（　　）ずつ{食|た}べました。',
    choices: ['教育', '半分', '文化'],
    answer: '半分',
    word: words.half,
    why: b(
      'Tôi chỉ mua một quả táo nên tôi và em trai mỗi người ăn một nửa.',
      'I bought only one apple, so my brother and I had half each.'
    )
  }
];

const readingTask: TaskQuestion<Bilingual>[] = [
  {
    ja: '{教|きょう}__育__',
    choices: ['いく', 'そだ', 'きょく'],
    answer: 'いく',
    word: words.education,
    why: b(
      '育 đọc là そだ trong 育てます (nuôi dưỡng), đọc là いく trong 教育.',
      '育 is そだ in 育てます (to bring up) and いく in 教育.'
    )
  },
  {
    ja: '{政|せい}__治__',
    choices: ['なお', 'ち', 'じ'],
    answer: 'じ',
    word: words.politics,
    why: b(
      '治 đọc là なお trong 治ります (khỏi bệnh), đọc là じ trong 政治.',
      '治 is なお in 治ります (to get well) and じ in 政治.'
    )
  },
  {
    ja: '{必|ひつ}__要__な',
    choices: ['い', 'よう', 'りょう'],
    answer: 'よう',
    word: words.necessary,
    why: b(
      '要 đọc là い trong 要ります (cần), đọc là よう trong 必要.',
      '要 is い in 要ります (to need) and よう in 必要.'
    )
  },
  {
    ja: '{音|おん}{楽|がく}__家__',
    choices: ['か', 'や', 'いえ'],
    answer: 'か',
    word: words.musician,
    why: b(
      '家 đọc là いえ khi đứng một mình, đọc là か trong 音楽家.',
      '家 is いえ on its own and か in 音楽家.'
    )
  },
  {
    ja: '{歌|か}__手__',
    choices: ['て', 'しゅ', 'た'],
    answer: 'しゅ',
    word: w('{歌|か}{手|しゅ}', 'ca sĩ', 'singer'),
    why: b(
      '手 đọc là て khi đứng một mình, đọc là しゅ trong 歌手.',
      '手 is て on its own and しゅ in 歌手.'
    )
  },
  {
    ja: 'のし__袋__',
    choices: ['ふくろ', 'ぶくろ', 'たい'],
    answer: 'ぶくろ',
    word: words.giftEnvelope,
    why: b(
      '袋 đứng một mình đọc là ふくろ, sau một từ khác thì thành ぶくろ.',
      '袋 is ふくろ on its own and ぶくろ after another word.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'いろいろな{国|くに}の__文化__を{知|し}りたいです。',
    meaning: b(
      'Tôi muốn biết văn hóa của nhiều nước.',
      'I want to learn about the cultures of many countries.'
    ),
    choices: ['ぶんか', 'ふんか', 'もんか'],
    answer: 'ぶんか',
    word: words.culture
  },
  {
    ja: '{新|あたら}しい__法律__ができました。',
    meaning: b('Đã có luật mới.', 'A new law has been made.'),
    choices: ['ぽうりつ', 'ほうりつ', 'ほうりち'],
    answer: 'ほうりつ',
    word: words.law
  },
  {
    ja: '__両親__に{手|て}{紙|がみ}を{書|か}きます。',
    meaning: b('Tôi viết thư cho bố mẹ.', 'I write a letter to my parents.'),
    choices: ['りょしん', 'しんせつ', 'りょうしん'],
    answer: 'りょうしん',
    word: words.parents
  },
  {
    ja: 'あの__緑__のセーターはわたしのです。',
    meaning: b('Cái áo len màu xanh lá kia là của tôi.', 'That green sweater is mine.'),
    choices: ['みどり', 'きいろ', 'みなと'],
    answer: 'みどり',
    word: words.green
  },
  {
    ja: '{大|おお}きい{冷|れい}{蔵|ぞう}{庫|こ}が__欲しい__です。',
    meaning: b('Tôi muốn có một cái tủ lạnh to.', 'I want a big refrigerator.'),
    choices: ['うれしい', 'たのしい', 'ほしい'],
    answer: 'ほしい',
    word: words.want
  },
  {
    ja: 'お{皿|さら}を{紙|かみ}で__包みます__。',
    meaning: b('Tôi gói cái đĩa bằng giấy.', 'I wrap the plate in paper.'),
    choices: ['たのみます', 'つつみます', 'ふみます'],
    answer: 'つつみます',
    word: words.wrap
  },
  {
    ja: '{電|でん}{気|き}{代|だい}はコンビニで__払います__。',
    meaning: b(
      'Tôi trả tiền điện ở cửa hàng tiện lợi.',
      'I pay the electric bill at a convenience store.'
    ),
    choices: ['はらいます', 'ひろいます', 'あらいます'],
    answer: 'はらいます',
    word: words.pay
  },
  {
    ja: '{宿|しゅく}{題|だい}は__全部__{終|お}わりました。',
    meaning: b('Bài tập về nhà tôi làm xong hết rồi.', 'I have finished all my homework.'),
    choices: ['ぜんべ', 'せんぶ', 'ぜんぶ'],
    answer: 'ぜんぶ',
    word: words.all
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'わ',
    after: 'かします',
    choices: ['治', '池', '沸', '法'],
    answer: '沸',
    word: words.boil
  },
  {
    reading: 'はんぶん',
    after: '',
    choices: ['半文', '全分', '半方', '半分'],
    answer: '半分',
    word: words.half
  },
  {
    reading: 'しゃかい',
    after: '',
    choices: ['社会', '会社', '祖会', '社合'],
    answer: '社会',
    word: words.society
  },
  {
    reading: 'なら',
    after: 'びます',
    choices: ['両', '並', '立', '置'],
    answer: '並',
    word: words.queue
  },
  {
    reading: 'たの',
    after: 'しみ',
    choices: ['集', '音', '楽', '果'],
    answer: '楽',
    word: words.pleasure
  },
  {
    reading: 'のしぶくろ',
    after: '',
    choices: ['のし包', 'のし袋', 'のし代', 'のし製'],
    answer: 'のし袋',
    word: words.giftEnvelope
  }
];

const meaningChoice = {
  government: b('việc nước', 'running a country'),
  cure: b('trị, chữa', 'govern, cure'),
  change: b('biến đổi, hóa', 'change into'),
  rule: b('luật lệ', 'law, rule'),
  both: b('cả hai', 'both'),
  green: b('màu xanh lá', 'green'),
  desire: b('ham muốn', 'desire'),
  need: b('cần, quan trọng', 'need, essential'),
  wrap: b('gói, bọc', 'wrap'),
  boil: b('sôi', 'boil'),
  pay: b('trả tiền', 'pay'),
  whole: b('toàn bộ', 'whole'),
  teach: b('dạy', 'teach'),
  flower: b('hoa', 'flower'),
  rain: b('mưa', 'rain'),
  drink: b('uống', 'drink'),
  west: b('phía tây', 'west'),
  money: b('tiền, vàng', 'money, gold'),
  hold: b('cầm, có', 'hold'),
  begin: b('bắt đầu', 'begin'),
  practice: b('luyện tập', 'practice'),
  write: b('viết', 'write'),
  swim: b('bơi', 'swim')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '両',
    choices: [meaningChoice.rain, meaningChoice.whole, meaningChoice.both, meaningChoice.west],
    answer: meaningChoice.both,
    word: words.parents
  },
  {
    kanji: '化',
    choices: [meaningChoice.change, meaningChoice.flower, meaningChoice.begin, meaningChoice.write],
    answer: meaningChoice.change,
    word: words.culture
  },
  {
    kanji: '全',
    choices: [meaningChoice.money, meaningChoice.whole, meaningChoice.need, meaningChoice.both],
    answer: meaningChoice.whole,
    word: words.all
  },
  {
    kanji: '払',
    choices: [meaningChoice.hold, meaningChoice.wrap, meaningChoice.money, meaningChoice.pay],
    answer: meaningChoice.pay,
    word: words.pay
  },
  {
    kanji: '緑',
    choices: [
      meaningChoice.practice,
      meaningChoice.rain,
      meaningChoice.green,
      meaningChoice.flower
    ],
    answer: meaningChoice.green,
    word: words.green
  },
  {
    kanji: '治',
    choices: [meaningChoice.cure, meaningChoice.begin, meaningChoice.boil, meaningChoice.swim],
    answer: meaningChoice.cure,
    word: words.politics
  },
  {
    kanji: '包',
    choices: [meaningChoice.whole, meaningChoice.hold, meaningChoice.change, meaningChoice.wrap],
    answer: meaningChoice.wrap,
    word: words.wrap
  },
  {
    kanji: '律',
    choices: [meaningChoice.write, meaningChoice.rule, meaningChoice.teach, meaningChoice.practice],
    answer: meaningChoice.rule,
    word: words.law
  },
  {
    kanji: '要',
    choices: [meaningChoice.west, meaningChoice.drink, meaningChoice.need, meaningChoice.pay],
    answer: meaningChoice.need,
    word: words.necessary
  },
  {
    kanji: '沸',
    choices: [meaningChoice.boil, meaningChoice.swim, meaningChoice.rain, meaningChoice.cure],
    answer: meaningChoice.boil,
    word: words.boil
  },
  {
    kanji: '欲',
    choices: [meaningChoice.drink, meaningChoice.desire, meaningChoice.money, meaningChoice.green],
    answer: meaningChoice.desire,
    word: words.want
  },
  {
    kanji: '政',
    choices: [
      meaningChoice.teach,
      meaningChoice.boil,
      meaningChoice.hold,
      meaningChoice.government
    ],
    answer: meaningChoice.government,
    word: words.politics
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '政',
    hanViet: 'CHÍNH',
    meanings: [meaningChoice.government],
    kun: [],
    on: ['せい'],
    words: [words.politics],
    extraWords: [w('{政|せい}{治|じ}{家|か}', 'chính trị gia', 'politician')]
  },
  {
    char: '治',
    hanViet: 'TRỊ',
    meanings: [meaningChoice.cure],
    kun: ['なお'],
    on: ['じ'],
    words: [words.politics],
    extraWords: [w('{治|なお}ります', 'khỏi (bệnh)', 'to get well, to heal')]
  },
  {
    char: '化',
    hanViet: 'HÓA',
    meanings: [meaningChoice.change],
    kun: [],
    on: ['か'],
    words: [words.culture],
    extraWords: [w('{化|か}{学|がく}', 'hóa học', 'chemistry')]
  },
  {
    char: '律',
    hanViet: 'LUẬT',
    meanings: [meaningChoice.rule],
    kun: [],
    on: ['りつ'],
    words: [words.law]
  },
  {
    char: '両',
    hanViet: 'LƯỠNG',
    meanings: [meaningChoice.both],
    kun: [],
    on: ['りょう'],
    words: [words.parents],
    extraWords: [
      w('{両|りょう}{手|て}', 'hai tay', 'both hands'),
      w('{両|りょう}{方|ほう}', 'cả hai', 'both')
    ]
  },
  {
    char: '緑',
    hanViet: 'LỤC',
    meanings: [meaningChoice.green],
    kun: ['みどり'],
    on: [],
    words: [words.green],
    extraWords: [w('{緑|みどり}{色|いろ}', 'màu xanh lá', 'green (the color)')]
  },
  {
    char: '欲',
    hanViet: 'DỤC',
    meanings: [meaningChoice.desire],
    kun: ['ほ'],
    on: ['よく'],
    words: [words.want],
    extraWords: [w('{食|しょく}{欲|よく}', 'cảm giác thèm ăn', 'appetite')]
  },
  {
    char: '要',
    hanViet: 'YẾU',
    meanings: [meaningChoice.need],
    kun: ['い'],
    on: ['よう'],
    words: [words.necessary],
    extraWords: [
      w('{要|い}ります', 'cần', 'to need'),
      w('{重|じゅう}{要|よう} [な]', 'quan trọng', 'important')
    ]
  },
  {
    char: '包',
    hanViet: 'BAO',
    meanings: [meaningChoice.wrap],
    kun: ['つつ', 'づつみ'],
    on: [],
    words: [words.wrap],
    extraWords: [w('{小|こ}{包|づつみ}', 'bưu kiện', 'parcel')]
  },
  {
    char: '沸',
    hanViet: 'PHÍ',
    meanings: [meaningChoice.boil],
    kun: ['わ'],
    on: [],
    words: [words.boil],
    extraWords: [w('{沸|わ}きます', 'sôi (nước)', 'to come to a boil')]
  },
  {
    char: '払',
    hanViet: 'PHẤT',
    meanings: [meaningChoice.pay],
    kun: ['はら'],
    on: [],
    words: [words.pay]
  },
  {
    char: '全',
    hanViet: 'TOÀN',
    meanings: [meaningChoice.whole],
    kun: [],
    on: ['ぜん'],
    words: [words.all],
    extraWords: [w('{全|ぜん}{然|ぜん}', 'hoàn toàn không', 'not at all')]
  }
];

const unit42Content: Unit42Content<Bilingual> = {
  picture: {
    paperCaption: b('Các mục trên một tờ báo', 'The sections of a newspaper'),
    paperNote: b(
      'Mỗi mục có tên ở trên cùng. Tên mục nào cũng là hai chữ Hán.',
      'The name of each section is at its top. Every name is two kanji.'
    ),
    sections: [
      {
        id: 'politics',
        word: '{政|せい}{治|じ}',
        meaning: b('chính trị', 'politics')
      },
      {
        id: 'law',
        word: '{法|ほう}{律|りつ}',
        meaning: b('pháp luật', 'law')
      },
      {
        id: 'society',
        word: '{社|しゃ}{会|かい}',
        meaning: b('xã hội', 'society')
      },
      {
        id: 'education',
        word: '{教|きょう}{育|いく}',
        meaning: b('giáo dục', 'education')
      },
      {
        id: 'culture',
        word: '{文|ぶん}{化|か}',
        meaning: b('văn hóa', 'culture')
      }
    ],
    peopleCaption: b('Bố mẹ, nhạc sĩ và cây xanh', 'Parents, a musician and greenery'),
    people: [
      {
        id: 'parents',
        word: '{両|りょう}{親|しん}',
        meaning: b('bố mẹ', 'parents')
      },
      {
        id: 'musician',
        word: '{音|おん}{楽|がく}{家|か}',
        meaning: b('nhạc sĩ', 'musician')
      },
      {
        id: 'green',
        word: '{緑|みどり}',
        meaning: b('cây xanh', 'greenery')
      }
    ],
    actionsCaption: b(
      'Đun nước, gói quà, trả tiền và xếp hàng',
      'Boiling water, wrapping, paying and lining up'
    ),
    actions: [
      {
        id: 'boil',
        word: '{沸|わ}かします',
        meaning: b('đun sôi', 'to boil')
      },
      {
        id: 'wrap',
        word: '{包|つつ}みます',
        meaning: b('gói', 'to wrap')
      },
      {
        id: 'pay',
        word: '{払|はら}います',
        meaning: b('trả tiền', 'to pay')
      },
      {
        id: 'queue',
        word: '{並|なら}びます',
        meaning: b('xếp hàng', 'to line up')
      }
    ]
  },
  partA: {
    kanji: '政治化律両緑',
    groups: groupsA,
    tables: [peopleTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '欲要包沸払全',
    groups: groupsB,
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Làm việc gì?', 'What do you do?'),
      hint: taskHint('Chọn từ hợp với câu.', 'Choose the word that fits the sentence.', '42-B'),
      questions: actionQuestions
    },
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '42-A',
        '42-B'
      ),
      questions: nounQuestions
    },
    {
      title: b('Một chữ, hai cách đọc', 'One kanji, two readings'),
      hint: taskHint(
        'Chọn cách đọc của chữ được gạch chân trong từ này.',
        'Choose the reading of the underlined kanji in this word.',
        '42-A',
        '42-B'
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
export function getUnit42Content(locale: Locale): Unit42Content {
  return unitContentIn(unit42Content, locale);
}
