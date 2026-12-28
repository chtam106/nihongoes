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
import { person } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';

/** Unit 6: describing things, schools and colors. Written for this page only. */

/** What the opening picture says. */
export type Unit6Picture<T = string> = {
  pairsCaption: T;
  shirtsCaption: T;
  menuCaption: T;
  menuNote: T;
  /** Two opposite words under each pair of pictures. */
  pairs: PicturePair<T>[];
  shirts: PictureWord<T>[];
  menu: MenuRow<T>[];
};

export type Unit6Content<T = string> = UnitContent<T> & { picture: Unit6Picture<T> };

export type PictureWord<T = string> = { word: string; meaning: T };

export type PicturePair<T = string> = {
  id: 'price' | 'size' | 'age';
  left: PictureWord<T>;
  right: PictureWord<T>;
};

/** A size on the menu of a coffee stand. */
export type MenuRow<T = string> = { size: string; price: string; meaning: T };

const words = {
  high: w('{高|たか}い', 'cao (núi, tòa nhà, ...); đắt', 'high, tall; expensive'),
  cheap: w('{安|やす}い', 'rẻ', 'cheap'),
  big: w('{大|おお}きい', 'to, lớn', 'big'),
  small: w('{小|ちい}さい', 'nhỏ, bé', 'small'),
  highMountain: w('{高|たか}い{山|やま}', 'núi cao', 'high mountain'),
  expensiveCar: w('{高|たか}い{車|くるま}', 'xe hơi đắt tiền', 'expensive car'),
  cheapCar: w('{安|やす}い{車|くるま}', 'xe hơi giá rẻ', 'cheap car'),
  university: w('{大|だい}{学|がく}', 'trường đại học', 'university'),
  highSchool: w('{高|こう}{校|こう}', 'trường cấp ba', 'high school'),
  middleSchool: w('{中|ちゅう}{学|がっ}{校|こう}', 'trường cấp hai', 'junior high school'),
  primarySchool: w('{小|しょう}{学|がっ}{校|こう}', 'trường tiểu học', 'elementary school'),
  universityStudent: w('{大|だい}{学|がく}{生|せい}', 'sinh viên đại học', 'university student'),
  highStudent: w('{高|こう}{校|こう}{生|せい}', 'học sinh cấp ba', 'high school student'),
  new: w('{新|あたら}しい', 'mới; tươi (thức ăn)', 'new; fresh (food)'),
  old: w('{古|ふる}い', 'cũ, cổ (đồ vật, nhà cửa, ...)', 'old (things, houses, ...)'),
  newspaper: w('{新|しん}{聞|ぶん}', 'tờ báo', 'newspaper'),
  blue: w('{青|あお}い', 'xanh da trời', 'blue'),
  white: w('{白|しろ}い', 'trắng', 'white'),
  red: w('{赤|あか}い', 'đỏ', 'red'),
  black: w('{黒|くろ}い', 'đen', 'black')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Đắt và rẻ, to và nhỏ', 'Expensive and cheap, big and small'),
    words: [words.high, words.cheap, words.big, words.small],
    notes: [
      b(
        'Trong một tính từ, kanji mang nghĩa, còn phần đuôi viết bằng hiragana: 高い, 安い. Chữ 大 và chữ 小 có đuôi dài hơn: 大きい, 小さい.',
        'In an adjective the kanji carries the meaning and the ending is written in hiragana: 高い, 安い. After 大 and 小 the ending is longer: 大きい, 小さい.'
      )
    ]
  },
  {
    words: [words.highMountain, words.expensiveCar, words.cheapCar],
    notes: [
      b(
        '高い có hai nghĩa. Nói về núi hay tòa nhà thì là cao, nói về đồ mua bán thì là đắt.',
        '高い has two meanings: high or tall for a mountain or a building, expensive for something you buy.'
      ),
      b(
        '安い là rẻ, chỉ trái nghĩa với 高い khi nói về giá tiền.',
        '安い is cheap. It is the opposite of 高い only when you talk about a price.'
      ),
      b(
        'Chữ 安 đọc là やす giống chữ 休 (nghỉ, Bài 4) trong 休み. Đuôi khác nhau: 安い và 休み.',
        '安 is read やす, like 休 (rest, Unit 4) in 休み. The endings differ: 安い and 休み.'
      )
    ]
  },
  {
    title: b('Các bậc học', 'Schools'),
    words: [words.primarySchool, words.middleSchool, words.highSchool, words.university],
    notes: [
      b(
        'Trong tên các bậc học, mỗi chữ đọc theo âm ON: 小 (しょう), 中 (ちゅう), 高 (こう), 大 (だい).',
        'In the names of schools these kanji have their ON reading: 小 (しょう), 中 (ちゅう), 高 (こう), 大 (だい).'
      ),
      b(
        'Riêng 高校 (こうこう) không có chữ 学. Đây là cách gọi tắt của 高等学校 (こうとうがっこう).',
        'Only 高校 (こうこう) has no 学 in it. It is short for 高等学校 (こうとうがっこう).'
      )
    ]
  },
  {
    words: [words.universityStudent, words.highStudent],
    notes: [
      b(
        'Thêm 生 (せい, Bài 3) vào sau 大学 và 高校 thì thành người đi học: 大学生, 高校生. Tên gọi học sinh tiểu học và cấp hai có trong bảng tóm tắt.',
        'Add 生 (せい, Unit 3) after 大学 and 高校 to get the person who studies there: 大学生, 高校生. For elementary and junior high school students, see the summary.'
      )
    ]
  }
];

const schoolTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: trường học và người đi học',
    'Summary: schools and the people who study there'
  ),
  columns: [b('Bậc học', 'Level'), b('Trường', 'School'), b('Người đi học', 'Student')],
  rows: [
    [
      b('tiểu học', 'elementary'),
      { ja: '{小|しょう}{学|がっ}{校|こう}' },
      { ja: '{小|しょう}{学|がく}{生|せい}' }
    ],
    [
      b('cấp hai', 'junior high'),
      { ja: '{中|ちゅう}{学|がっ}{校|こう}' },
      { ja: '{中|ちゅう}{学|がく}{生|せい}' }
    ],
    [
      b('cấp ba', 'high school'),
      { ja: '{高|こう}{校|こう}' },
      { ja: '{高|こう}{校|こう}{生|せい}' }
    ],
    [
      b('đại học', 'university'),
      { ja: '{大|だい}{学|がく}' },
      { ja: '{大|だい}{学|がく}{生|せい}' }
    ]
  ],
  notes: [
    b(
      'Ở tiểu học và cấp hai, 校 đổi thành 生: 小学校 thành 小学生. Khi đó chữ 学 lại đọc đủ là がく.',
      'In elementary and junior high school, 校 is replaced by 生: 小学校 becomes 小学生. There 学 has its full reading がく again.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 大 và 人 (người, Bài 3). 大 có thêm một nét ngang, như một người dang hai tay để nói "to".',
    'Easy to mix up: 大 and 人 (person, Unit 3). 大 has one more horizontal line, like a person with arms spread wide to show how big something is.'
  ),
  b(
    '大 và 木 (cây, Bài 1): nét ở giữa của 木 thẳng đứng xuống tận dưới. Ở 大 nét đó cong sang trái.',
    '大 and 木 (tree, Unit 1): the middle stroke of 木 goes straight down to the bottom. In 大 it curves to the left.'
  ),
  b(
    '小 và 水 (nước, Bài 1): 小 chỉ có một nét ngắn ở mỗi bên, tách rời nét giữa. Ở 水, bên trái là một nét gập, bên phải là hai nét xiên chạm vào nét giữa.',
    '小 and 水 (water, Unit 1): 小 has only one short stroke on each side, apart from the middle one. 水 has a bent stroke on the left and two slanted strokes on the right that touch the middle one.'
  ),
  b(
    '安 và 学 (học, Bài 3): trên mái của 安 chỉ có một nét chấm, trên mái của 学 có ba nét.',
    '安 and 学 (study, Unit 3): the roof of 安 has only one dot on it, the roof of 学 has three strokes.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('ミラー'),
      ja: '{中|なか}{川|がわ}さんの{町|まち}はどんな{町|まち}ですか？',
      meaning: b(
        'Chị Nakagawa, thành phố của chị như thế nào?',
        'What is your town like, Ms. Nakagawa?'
      )
    },
    {
      speaker: person('中川'),
      ja: '__{小|ちい}さい__{町|まち}ですが、{有|ゆう}{名|めい}な__{大|だい}{学|がく}__があります。',
      meaning: b(
        'Đó là một thành phố nhỏ nhưng có một trường đại học nổi tiếng.',
        "It's a small town, but it has a famous university."
      )
    }
  ],
  [
    {
      ja: 'スーパーの{魚|さかな}は__{安|やす}い__です。デパートの{魚|さかな}は__{高|たか}い__ですが、とてもおいしいです。',
      meaning: b(
        'Cá ở siêu thị thì rẻ. Cá ở cửa hàng bách hóa thì đắt nhưng rất ngon.',
        'Fish is cheap at the supermarket. At the department store it is expensive, but very good.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'あの__{高|たか}い{山|やま}__は{富|ふ}{士|じ}{山|さん}ですか？',
      meaning: b('Ngọn núi cao kia là núi Phú Sĩ à?', 'Is that high mountain over there Mt. Fuji?')
    },
    {
      speaker: person('山田'),
      ja: 'ええ。きれいな{山|やま}ですね。',
      meaning: b('Vâng. Ngọn núi đẹp quá nhỉ.', "Yes. It's a beautiful mountain, isn't it?")
    }
  ],
  [
    {
      ja: '{妹|いもうと}は__{大|だい}{学|がく}{生|せい}__です。よく__{大|だい}{学|がく}__の{図|と}{書|しょ}{館|かん}で{勉|べん}{強|きょう}します。',
      meaning: b(
        'Em gái tôi là sinh viên đại học. Em ấy hay học ở thư viện của trường.',
        'My younger sister is a university student. She often studies in the university library.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '{息|むす}{子|こ}さんは__{小|しょう}{学|がく}{生|せい}__ですか？',
      meaning: b('Con trai anh là học sinh tiểu học à?', 'Is your son in elementary school?')
    },
    {
      speaker: person('小川'),
      ja: 'いいえ、__{高|こう}{校|こう}{生|せい}__です。{毎|まい}{日|にち}サッカーをします。',
      meaning: b(
        'Không, cháu là học sinh cấp ba. Ngày nào cháu cũng chơi bóng đá.',
        "No, he's in high school. He plays soccer every day."
      )
    }
  ],
  [
    {
      ja: '{駅|えき}の{近|ちか}くに__{大|おお}きい__スーパーがあります。{野|や}{菜|さい}が__{安|やす}い__ですから、いつもそこで{買|か}います。',
      meaning: b(
        'Gần ga có một siêu thị lớn. Rau ở đó rẻ nên tôi luôn mua rau ở siêu thị này.',
        'There is a big supermarket near the station. Vegetables are cheap there, so I always buy them there.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Mới và cũ', 'New and old'),
    words: [words.new, words.old, words.newspaper],
    notes: [
      b(
        'Chữ 新 đọc là あたら, đuôi là しい: 新しい (あたらしい). Trong 新聞 (しんぶん) nó đọc là しん.',
        '新 is read あたら, with the ending しい: 新しい (あたらしい). In 新聞 (しんぶん) it is read しん.'
      ),
      b(
        'Chữ 聞 (ぶん) nghĩa là nghe, chỉ cần đọc được, chưa cần viết. 新聞 là "những điều mới nghe được", tức là tờ báo.',
        '聞 (ぶん) means "to hear". You only need to read it, not write it yet. 新聞 is "things newly heard", that is, a newspaper.'
      ),
      b(
        '古い nói về đồ vật, nhà cửa, thành phố, không dùng cho tuổi của người.',
        '古い is for things, houses and towns. It is not used for the age of a person.'
      )
    ]
  },
  {
    title: b('Màu sắc', 'Colors'),
    words: [words.blue, words.white, words.red, words.black],
    notes: [
      b(
        'Bốn từ này là tính từ, đứng ngay trước danh từ: 赤いシャツ là áo sơ mi đỏ. Bỏ い đi thì thành tên màu: 赤 (あか) là màu đỏ.',
        'These four words are adjectives and come right before a noun: 赤いシャツ is a red shirt. Without い they are the names of the colors: 赤 (あか) is the color red.'
      ),
      b(
        '青い là màu xanh da trời. Nhưng đèn xanh ở ngã tư, người Nhật cũng gọi là 青.',
        '青い is blue. But the green light at a crossing is also called 青 in Japanese.'
      )
    ]
  }
];

const endingTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: phần đuôi viết bằng hiragana', 'Summary: the ending written in hiragana'),
  columns: [b('Phần đuôi', 'Ending'), b('Tính từ', 'Adjectives')],
  rows: [
    [
      b('Đuôi い', 'Ends in い'),
      {
        ja: '{高|たか}い、{安|やす}い、{古|ふる}い、{青|あお}い、{白|しろ}い、{赤|あか}い、{黒|くろ}い'
      }
    ],
    [b('Đuôi きい', 'Ends in きい'), { ja: '{大|おお}きい' }],
    [b('Đuôi さい', 'Ends in さい'), { ja: '{小|ちい}さい' }],
    [b('Đuôi しい', 'Ends in しい'), { ja: '{新|あたら}しい' }]
  ],
  notes: [
    b(
      'Phần lớn chỉ viết い sau kanji. Cần nhớ riêng ba từ: 大きい, 小さい, 新しい.',
      'Most of them only have い after the kanji. Remember the three exceptions: 大きい, 小さい and 新しい.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 白 và 日 (mặt trời, Bài 1). 白 có thêm một nét xiên nhỏ ở trên.',
    'Easy to mix up: 白 and 日 (sun, Unit 1). 白 has a small slanted stroke on top.'
  ),
  b(
    '白 và 自 (tự mình, Bài 5) đều có nét xiên nhỏ ở trên. Bên trong 白 có một nét ngang, bên trong 自 có hai.',
    '白 and 自 (oneself, Unit 5) both have the small slanted stroke on top. 白 has one line inside, 自 has two.'
  ),
  b(
    '白 và 百 (trăm, Bài 2): 百 có thêm một nét ngang dài ở trên cùng.',
    '白 and 百 (hundred, Unit 2): 百 has a long horizontal line at the very top.'
  ),
  b(
    '赤 và 去 (đã qua, Bài 5) đều có 土 ở trên. Bên dưới 赤 có bốn nét, bên dưới 去 là một nét gập và một nét chấm.',
    '赤 and 去 (gone by, Unit 5) both have 土 on top. Under it, 赤 has four strokes, while 去 has a bent stroke and a dot.'
  ),
  b(
    '黒 và 駅 (nhà ga, Bài 5) đều có bốn nét chấm ở dưới. Ở 黒 bốn nét chấm nằm dưới cả chữ, ở 駅 chúng chỉ nằm dưới phần bên trái.',
    '黒 and 駅 (station, Unit 5) both have four dots at the bottom. In 黒 they run under the whole kanji, in 駅 only under the left part.'
  ),
  b(
    '青 và 前 (trước, Bài 4) đều có phần giống 月 (Bài 1) ở dưới. Phía trên 青 có ba nét ngang và một nét dọc.',
    '青 and 前 (before, Unit 4) both have a part like 月 (Unit 1) at the bottom. The top of 青 is three horizontal lines and a vertical one.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('ユキ'),
      ja: '__{新|あたら}しい__{自|じ}{転|てん}{車|しゃ}ですね。',
      meaning: b('Xe đạp mới nhỉ.', "That's a new bicycle, isn't it?")
    },
    {
      speaker: person('ケン'),
      ja: 'ええ、{先|せん}{週|しゅう}{買|か}いました。とてもいいです。',
      meaning: b('Ừ, tôi mua tuần trước. Tốt lắm.', "Yes, I bought it last week. It's very good.")
    }
  ],
  [
    {
      ja: 'これは{祖|そ}{父|ふ}の{時計|とけい}です。とても__{古|ふる}い__ですが、わたしはこの{時計|とけい}が{好|す}きです。',
      meaning: b(
        'Đây là đồng hồ của ông tôi. Nó rất cũ nhưng tôi thích chiếc đồng hồ này.',
        "This is my grandfather's watch. It's very old, but I like it."
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '{今日|きょう}の__{新|しん}{聞|ぶん}__はどこにありますか？',
      meaning: b('Tờ báo hôm nay ở đâu?', "Where is today's newspaper?")
    },
    {
      speaker: person('ミラー'),
      ja: 'テーブルの{上|うえ}にありますよ。',
      meaning: b('Ở trên bàn đấy.', "It's on the table.")
    }
  ],
  [
    {
      ja: '{机|つくえ}の{上|うえ}に__{赤|あか}い__ノートと__{白|しろ}い__ノートがあります。__{赤|あか}い__ノートは{日|に}{本|ほん}{語|ご}のノートです。',
      meaning: b(
        'Trên bàn có một quyển vở đỏ và một quyển vở trắng. Quyển màu đỏ là vở tiếng Nhật.',
        'There is a red notebook and a white notebook on the desk. The red one is for Japanese.'
      )
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: '{山|やま}{川|かわ}さんのかばんはどれですか？',
      meaning: b('Anh Yamakawa, cặp của anh là cái nào?', 'Which bag is yours, Mr. Yamakawa?')
    },
    {
      speaker: person('山川'),
      ja: 'その__{黒|くろ}い__かばんです。',
      meaning: b('Là cái cặp đen đó.', "It's that black one.")
    }
  ],
  [
    {
      ja: 'デパートに__{青|あお}い__シャツと__{白|しろ}い__シャツがありました。__{青|あお}い__シャツを{買|か}いました。',
      meaning: b(
        'Ở cửa hàng bách hóa có áo sơ mi xanh da trời và áo sơ mi trắng. Tôi đã mua cái màu xanh.',
        'There was a blue shirt and a white shirt at the department store. I bought the blue one.'
      )
    }
  ]
];

/** Each figure shows one thing; the learner picks the word for it. */
const pictureQuestions: TaskQuestion<Bilingual>[] = [
  {
    figure: 'shirt-red',
    ja: '（　　）シャツ',
    why: b('Áo màu đỏ.', 'The shirt is red.'),
    choices: ['青い', '赤い', '黒い'],
    answer: '赤い',
    word: w('{赤|あか}いシャツ', 'áo sơ mi đỏ', 'red shirt')
  },
  {
    figure: 'boxes-small',
    ja: '（　　）{箱|はこ}',
    why: b('Mũi tên chỉ vào cái hộp nhỏ.', 'The arrow points at the small box.'),
    choices: ['小さい', '安い', '大きい'],
    answer: '小さい',
    word: w('{小|ちい}さい{箱|はこ}', 'cái hộp nhỏ', 'small box')
  },
  {
    figure: 'shirt-black',
    ja: '（　　）シャツ',
    why: b('Áo màu đen.', 'The shirt is black.'),
    choices: ['白い', '青い', '黒い'],
    answer: '黒い',
    word: w('{黒|くろ}いシャツ', 'áo sơ mi đen', 'black shirt')
  },
  {
    figure: 'boxes-big',
    ja: '（　　）{箱|はこ}',
    why: b('Mũi tên chỉ vào cái hộp to.', 'The arrow points at the big box.'),
    choices: ['古い', '大きい', '小さい'],
    answer: '大きい',
    word: w('{大|おお}きい{箱|はこ}', 'cái hộp to', 'big box')
  },
  {
    figure: 'shirt-white',
    ja: '（　　）シャツ',
    why: b('Áo màu trắng.', 'The shirt is white.'),
    choices: ['白い', '黒い', '赤い'],
    answer: '白い',
    word: w('{白|しろ}いシャツ', 'áo sơ mi trắng', 'white shirt')
  },
  {
    figure: 'shirt-blue',
    ja: '（　　）シャツ',
    why: b('Áo màu xanh da trời.', 'The shirt is blue.'),
    choices: ['赤い', '白い', '青い'],
    answer: '青い',
    word: w('{青|あお}いシャツ', 'áo sơ mi xanh da trời', 'blue shirt')
  }
];

/** 高, 大, 小 and 新 are read one way in the adjective and another way in a compound. */
const kanjiReadings: TaskQuestion<Bilingual>[] = [
  {
    ja: '__大__きい',
    choices: ['だい', 'おお', 'おおき'],
    answer: 'おお',
    word: words.big,
    why: b('Trong tính từ 大きい, chữ 大 đọc là おお.', 'In the adjective 大きい, 大 is read おお.')
  },
  {
    ja: '__大__{学|がく}',
    choices: ['おお', 'たい', 'だい'],
    answer: 'だい',
    word: words.university,
    why: b('Trong từ ghép 大学, chữ 大 đọc là だい.', 'In the compound 大学, 大 is read だい.')
  },
  {
    ja: '__小__さい',
    choices: ['ちい', 'しょう', 'ちいさ'],
    answer: 'ちい',
    word: words.small,
    why: b('Trong tính từ 小さい, chữ 小 đọc là ちい.', 'In the adjective 小さい, 小 is read ちい.')
  },
  {
    ja: '__小__{学|がっ}{校|こう}',
    choices: ['ちい', 'しょう', 'ちゅう'],
    answer: 'しょう',
    word: words.primarySchool,
    why: b(
      'Trong tên bậc học, chữ 小 đọc là しょう. ちゅう là cách đọc của 中 trong 中学校.',
      'In the name of a school 小 is read しょう. ちゅう is the reading of 中 in 中学校.'
    )
  },
  {
    ja: '__高__{校|こう}{生|せい}',
    choices: ['こう', 'たか', 'がく'],
    answer: 'こう',
    word: words.highStudent,
    why: b(
      'Trong 高校, chữ 高 đọc là こう. Hai chữ 高 và 校 cùng âm.',
      'In 高校, 高 is read こう. The two kanji 高 and 校 sound the same.'
    )
  },
  {
    ja: '__新__しい',
    choices: ['しん', 'あらた', 'あたら'],
    answer: 'あたら',
    word: words.new,
    why: b(
      'Trong tính từ 新しい, chữ 新 đọc là あたら.',
      'In the adjective 新しい, 新 is read あたら.'
    )
  },
  {
    ja: '__新__{聞|ぶん}',
    choices: ['しん', 'せん', 'あたら'],
    answer: 'しん',
    word: words.newspaper,
    why: b('Trong từ ghép 新聞, chữ 新 đọc là しん.', 'In the compound 新聞, 新 is read しん.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'この{靴|くつ}は__高い__です。',
    meaning: b('Đôi giày này đắt.', 'These shoes are expensive.'),
    choices: ['やすい', 'たかい', 'ひくい'],
    answer: 'たかい',
    word: words.high
  },
  {
    ja: '{姉|あね}は__大学生__です。',
    meaning: b('Chị gái tôi là sinh viên đại học.', 'My older sister is a university student.'),
    choices: ['だいがくせい', 'たいがくせい', 'おおがくせい'],
    answer: 'だいがくせい',
    word: words.universityStudent
  },
  {
    ja: '{箱|はこ}の{中|なか}に__小さい__{猫|ねこ}がいます。',
    meaning: b('Trong hộp có một con mèo nhỏ.', 'There is a small cat in the box.'),
    choices: ['しょうさい', 'ちさい', 'ちいさい'],
    answer: 'ちいさい',
    word: words.small
  },
  {
    ja: 'この__新しい__カメラはいくらですか？',
    meaning: b('Chiếc máy ảnh mới này bao nhiêu tiền?', 'How much is this new camera?'),
    choices: ['あらたしい', 'あたらしい', 'しんしい'],
    answer: 'あたらしい',
    word: words.new
  },
  {
    ja: '{父|ちち}は{毎|まい}{朝|あさ}、__新聞__を{読|よ}みます。',
    meaning: b('Bố tôi đọc báo mỗi sáng.', 'My father reads the newspaper every morning.'),
    choices: ['しんぶん', 'せんぶん', 'しんふん'],
    answer: 'しんぶん',
    word: words.newspaper
  },
  {
    ja: '{窓|まど}の{外|そと}に__白い__{犬|いぬ}がいます。',
    meaning: b(
      'Bên ngoài cửa sổ có một con chó trắng.',
      'There is a white dog outside the window.'
    ),
    choices: ['くろい', 'ひろい', 'しろい'],
    answer: 'しろい',
    word: words.white
  },
  {
    ja: '{田|た}{中|なか}さんの{車|くるま}は__黒い__です。',
    meaning: b('Xe hơi của anh Tanaka màu đen.', "Mr. Tanaka's car is black."),
    choices: ['くろい', 'しろい', 'くらい'],
    answer: 'くろい',
    word: words.black
  },
  {
    ja: '{公|こう}{園|えん}の{前|まえ}に__小学校__があります。',
    meaning: b(
      'Trước công viên có một trường tiểu học.',
      'There is an elementary school in front of the park.'
    ),
    choices: ['しょうがくこう', 'しょうがっこう', 'ちゅうがっこう'],
    answer: 'しょうがっこう',
    word: words.primarySchool
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'やす',
    after: 'い',
    choices: ['学', '会', '安', '六'],
    answer: '安',
    word: words.cheap
  },
  {
    reading: 'おお',
    after: 'きい',
    choices: ['大', '人', '木', '六'],
    answer: '大',
    word: words.big
  },
  {
    reading: 'ふる',
    after: 'い',
    choices: ['去', '古', '中', '田'],
    answer: '古',
    word: words.old
  },
  {
    reading: 'あか',
    after: 'い',
    choices: ['去', '黒', '青', '赤'],
    answer: '赤',
    word: words.red
  },
  {
    reading: 'あお',
    after: 'い',
    choices: ['青', '前', '赤', '生'],
    answer: '青',
    word: words.blue
  },
  {
    reading: 'こうこう',
    after: '',
    choices: ['学校', '高学', '高校', '安校'],
    answer: '高校',
    word: words.highSchool
  }
];

const meaningChoice = {
  high: b('cao; đắt', 'high, tall; expensive'),
  cheap: b('rẻ', 'cheap'),
  big: b('to, lớn', 'big'),
  small: b('nhỏ, bé', 'small'),
  new: b('mới', 'new'),
  old: b('cũ, cổ', 'old'),
  blue: b('màu xanh da trời', 'blue'),
  white: b('màu trắng', 'white'),
  red: b('màu đỏ', 'red'),
  black: b('màu đen', 'black'),
  study: b('học', 'study'),
  person: b('người', 'person'),
  tree: b('cây', 'tree'),
  water: b('nước', 'water'),
  hundred: b('trăm', 'hundred'),
  self: b('tự mình, bản thân', 'oneself'),
  school: b('trường học', 'school'),
  station: b('nhà ga', 'train station')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '古',
    choices: [meaningChoice.new, meaningChoice.old, meaningChoice.high, meaningChoice.small],
    answer: meaningChoice.old,
    word: words.old
  },
  {
    kanji: '白',
    choices: [meaningChoice.black, meaningChoice.self, meaningChoice.hundred, meaningChoice.white],
    answer: meaningChoice.white,
    word: words.white
  },
  {
    kanji: '高',
    choices: [meaningChoice.high, meaningChoice.cheap, meaningChoice.school, meaningChoice.big],
    answer: meaningChoice.high,
    word: words.highMountain
  },
  {
    kanji: '小',
    choices: [meaningChoice.water, meaningChoice.big, meaningChoice.small, meaningChoice.old],
    answer: meaningChoice.small,
    word: words.small
  },
  {
    kanji: '青',
    choices: [meaningChoice.red, meaningChoice.blue, meaningChoice.white, meaningChoice.new],
    answer: meaningChoice.blue,
    word: words.blue
  },
  {
    kanji: '新',
    choices: [meaningChoice.old, meaningChoice.tree, meaningChoice.cheap, meaningChoice.new],
    answer: meaningChoice.new,
    word: words.newspaper
  },
  {
    kanji: '安',
    choices: [meaningChoice.cheap, meaningChoice.study, meaningChoice.high, meaningChoice.small],
    answer: meaningChoice.cheap,
    word: words.cheap
  },
  {
    kanji: '黒',
    choices: [meaningChoice.station, meaningChoice.white, meaningChoice.black, meaningChoice.red],
    answer: meaningChoice.black,
    word: words.black
  },
  {
    kanji: '大',
    choices: [meaningChoice.person, meaningChoice.big, meaningChoice.tree, meaningChoice.high],
    answer: meaningChoice.big,
    word: words.university
  },
  {
    kanji: '赤',
    choices: [meaningChoice.blue, meaningChoice.black, meaningChoice.new, meaningChoice.red],
    answer: meaningChoice.red,
    word: words.red
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '高',
    hanViet: 'CAO',
    meanings: [b('cao', 'high, tall'), b('đắt', 'expensive')],
    kun: ['たか'],
    on: ['こう'],
    words: [words.high, words.highMountain, words.highSchool, words.highStudent]
  },
  {
    char: '安',
    hanViet: 'AN',
    meanings: [meaningChoice.cheap],
    kun: ['やす'],
    on: [],
    words: [words.cheap, words.cheapCar]
  },
  {
    char: '大',
    hanViet: 'ĐẠI',
    meanings: [meaningChoice.big],
    kun: ['おお'],
    on: ['だい', 'たい'],
    words: [words.big, words.university, words.universityStudent],
    extraWords: [
      w('{大人|おとな}', 'người lớn', 'adult'),
      w('{大|たい}{切|せつ} [な]', 'quan trọng, quý', 'important, precious')
    ],
    note: b(
      '大人 (おとな) có cách đọc riêng cho cả từ.',
      '大人 (おとな) has a reading of its own for the whole word.'
    )
  },
  {
    char: '小',
    hanViet: 'TIỂU',
    meanings: [meaningChoice.small],
    kun: ['ちい'],
    on: ['しょう'],
    words: [words.small, words.primarySchool],
    extraWords: [
      w('{小|しょう}{学|がく}{生|せい}', 'học sinh tiểu học', 'elementary school student')
    ]
  },
  {
    char: '新',
    hanViet: 'TÂN',
    meanings: [meaningChoice.new],
    kun: ['あたら'],
    on: ['しん'],
    words: [words.new, words.newspaper],
    extraWords: [
      w(
        '{新|しん}{幹|かん}{線|せん}',
        'tàu Shinkansen (tàu cao tốc Nhật)',
        'Shinkansen (bullet train)'
      )
    ]
  },
  {
    char: '古',
    hanViet: 'CỔ',
    meanings: [meaningChoice.old],
    kun: ['ふる'],
    on: [],
    words: [words.old],
    extraWords: [w('{古|ふる}{本|ほん}', 'sách cũ', 'secondhand book')]
  },
  {
    char: '青',
    hanViet: 'THANH',
    meanings: [meaningChoice.blue],
    kun: ['あお'],
    on: [],
    words: [words.blue],
    extraWords: [w('{青|あお}', 'màu xanh da trời', 'the color blue')]
  },
  {
    char: '白',
    hanViet: 'BẠCH',
    meanings: [meaningChoice.white],
    kun: ['しろ'],
    on: [],
    words: [words.white],
    extraWords: [w('{白|しろ}', 'màu trắng', 'the color white')]
  },
  {
    char: '赤',
    hanViet: 'XÍCH',
    meanings: [meaningChoice.red],
    kun: ['あか'],
    on: [],
    words: [words.red],
    extraWords: [w('{赤|あか}', 'màu đỏ', 'the color red')]
  },
  {
    char: '黒',
    hanViet: 'HẮC',
    meanings: [meaningChoice.black],
    kun: ['くろ'],
    on: [],
    words: [words.black],
    extraWords: [w('{黒|くろ}', 'màu đen', 'the color black')]
  }
];

const unit6Content: Unit6Content<Bilingual> = {
  picture: {
    pairsCaption: b('Ba cặp từ trái nghĩa', 'Three pairs of opposites'),
    pairs: [
      {
        id: 'price',
        left: {
          word: '{高|たか}い',
          meaning: b('đắt', 'expensive')
        },
        right: {
          word: '{安|やす}い',
          meaning: b('rẻ', 'cheap')
        }
      },
      {
        id: 'size',
        left: {
          word: '{大|おお}きい',
          meaning: b('to', 'big')
        },
        right: {
          word: '{小|ちい}さい',
          meaning: b('nhỏ', 'small')
        }
      },
      {
        id: 'age',
        left: {
          word: '{新|あたら}しい',
          meaning: b('mới', 'new')
        },
        right: {
          word: '{古|ふる}い',
          meaning: b('cũ', 'old')
        }
      }
    ],
    shirtsCaption: b('Áo sơ mi bốn màu', 'Shirts in four colors'),
    shirts: [
      {
        word: '{青|あお}い',
        meaning: b('xanh da trời', 'blue')
      },
      {
        word: '{白|しろ}い',
        meaning: b('trắng', 'white')
      },
      {
        word: '{赤|あか}い',
        meaning: b('đỏ', 'red')
      },
      {
        word: '{黒|くろ}い',
        meaning: b('đen', 'black')
      }
    ],
    menuCaption: b('Bảng giá của một quầy cà phê', 'The price board of a coffee stand'),
    menu: [
      {
        size: '大',
        price: '４００円',
        meaning: b('cỡ lớn: 400 yên', 'large: 400 yen')
      },
      {
        size: '小',
        price: '２５０円',
        meaning: b('cỡ nhỏ: 250 yên', 'small: 250 yen')
      }
    ],
    menuNote: b(
      'Ở quán ăn, quán nước Nhật, cỡ của món thường chỉ ghi một chữ: 大 (だい) là cỡ lớn, 小 (しょう) là cỡ nhỏ.',
      'On a Japanese menu the size is often a single kanji: 大 (だい) for large and 小 (しょう) for small.'
    )
  },
  partA: {
    kanji: '高安大小',
    groups: groupsA,
    tables: [schoolTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '新古青白赤黒',
    groups: groupsB,
    tables: [endingTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Từ nào đúng với hình?', 'Which word fits the picture?'),
      hint: taskHint(
        'Xem hình rồi chọn từ cho chỗ trống.',
        'Look at the picture and choose the word for the blank.',
        '6-A',
        '6-B'
      ),
      questions: pictureQuestions
    },
    {
      title: b('Chữ gạch chân đọc thế nào?', 'How is the underlined kanji read?'),
      hint: taskHint(
        'Bốn chữ 高, 大, 小, 新 đổi cách đọc theo từ. Chọn cách đọc đúng.',
        'The kanji 高, 大, 小 and 新 change their reading with the word. Choose the right one.',
        '6-A',
        '6-B'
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
export function getUnit6Content(locale: Locale): Unit6Content {
  return unitContentIn(unit6Content, locale);
}
