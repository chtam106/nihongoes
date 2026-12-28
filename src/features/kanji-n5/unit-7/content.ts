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
import { person, woman } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';

/** Unit 7: on and under, parents and family, eating and drinking. Written for this page only. */

/** What the opening picture says. */
export type Unit7Picture<T = string> = {
  roomCaption: T;
  familyCaption: T;
  shopCaption: T;
  shopNote: T;
  /** 上 and 下 under the drawing of the room. */
  places: PictureWord<T>[];
  /** 父, 母, 子ども. */
  family: PictureWord<T>[];
  /** The hanging signs of the supermarket. */
  signs: ShopSign<T>[];
};

export type Unit7Content<T = string> = UnitContent<T> & { picture: Unit7Picture<T> };

export type PictureWord<T = string> = { word: string; meaning: T };

export type ShopSign<T = string> = PictureWord<T> & { id: 'meat' | 'fish' | 'drinks' };

const words = {
  above: w('{上|うえ}', 'phía trên, bên trên', 'on, above'),
  below: w('{下|した}', 'phía dưới, bên dưới', 'under, below'),
  onDesk: w('{机|つくえ}の{上|うえ}', 'trên bàn (học, làm việc)', 'on the desk'),
  underBed: w('ベッドの{下|した}', 'dưới gầm giường', 'under the bed'),
  myFather: w('{父|ちち}', 'bố (khi nói về bố mình)', 'my father'),
  father: w(
    'お{父|とう}さん',
    'bố (bố người khác, hoặc khi gọi bố mình)',
    "father (someone else's, or when you call your own)"
  ),
  myMother: w('{母|はは}', 'mẹ (khi nói về mẹ mình)', 'my mother'),
  mother: w(
    'お{母|かあ}さん',
    'mẹ (mẹ người khác, hoặc khi gọi mẹ mình)',
    "mother (someone else's, or when you call your own)"
  ),
  child: w('{子|こ}ども', 'con cái; trẻ em', 'child, children'),
  hand: w('{手|て}', 'tay', 'hand'),
  good: w(
    '{上手|じょうず} [な]',
    'giỏi, khéo (hát, vẽ, nấu ăn, ...)',
    'good at (singing, cooking, ...)'
  ),
  bad: w('{下手|へた} [な]', 'kém, dở (hát, vẽ, nấu ăn, ...)', 'bad at (singing, cooking, ...)'),
  like: w('{好|す}き [な]', 'thích', 'to like'),
  favoriteThing: w('{好|す}きな{物|もの}', 'món mình thích, thứ mình thích', 'something you like'),
  tree: w('{木|き}', 'cây, gỗ', 'tree, wood'),
  bigTree: w('{大|おお}きい{木|き}', 'cây to', 'big tree'),
  myHusband: w('{主|しゅ}{人|じん}', 'chồng tôi', 'my husband'),
  husband: w('ご{主|しゅ}{人|じん}', 'chồng (của người khác)', "husband (someone else's)"),
  meat: w('{肉|にく}', 'thịt', 'meat'),
  fish: w('{魚|さかな}', 'cá', 'fish'),
  water: w('{水|みず}', 'nước (để uống, dùng)', 'water'),
  eat: w('{食|た}べます', 'ăn', 'to eat'),
  drink: w('{飲|の}みます', 'uống', 'to drink'),
  food: w('{食|た}べ{物|もの}', 'đồ ăn', 'food'),
  drinks: w('{飲|の}み{物|もの}', 'đồ uống', 'drink, something to drink'),
  thing: w('{物|もの}', 'vật, đồ vật', 'thing'),
  breakfast: w('{朝|あさ}ごはん', 'bữa sáng, cơm sáng', 'breakfast'),
  lunch: w('{昼|ひる}ごはん', 'bữa trưa, cơm trưa', 'lunch'),
  dinner: w('{晩|ばん}ごはん', 'bữa tối, cơm tối', 'dinner')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Trên và dưới', 'On and under'),
    words: [words.above, words.below, words.onDesk, words.underBed],
    notes: [
      b(
        'Tiếng Nhật nói đồ vật trước, vị trí sau, nối bằng の: 机の上 (つくえのうえ) là trên bàn, 木の下 (きのした) là dưới cây.',
        'Japanese names the thing first and the place after it, joined by の: 机の上 (つくえのうえ) is on the desk, 木の下 (きのした) is under the tree.'
      ),
      b(
        'Chữ 机 (つくえ) chỉ cần đọc được, chưa cần viết.',
        'You only need to read 机 (つくえ), not write it yet.'
      )
    ]
  },
  {
    title: b('Chữ 木', 'The kanji 木'),
    words: [words.tree, words.bigTree],
    notes: [
      b(
        'Ở Bài 1, chữ 木 đọc là もく trong 木曜日. Đứng một mình nó đọc là き.',
        'In Unit 1, 木 was read もく in 木曜日. On its own it is read き.'
      )
    ]
  },
  {
    title: b('Bố, mẹ và con', 'Father, mother and child'),
    words: [words.myFather, words.father, words.myMother, words.mother, words.child],
    notes: [
      b(
        'Nói với người khác về bố mẹ mình thì dùng 父 (ちち), 母 (はは). Nói về bố mẹ của người khác thì dùng お父さん (おとうさん), お母さん (おかあさん).',
        "Use 父 (ちち) and 母 (はは) to talk about your own parents to someone else. For someone else's parents, use お父さん (おとうさん) and お母さん (おかあさん)."
      ),
      b(
        'Khi gọi bố mẹ mình trong nhà cũng dùng お父さん, お母さん.',
        'You also say お父さん and お母さん when you speak to your own parents.'
      ),
      b(
        'Cách đọc của 父 và 母 đổi hẳn sau chữ お: ちち thành とう, はは thành かあ.',
        'After お the readings of 父 and 母 change completely: ちち becomes とう and はは becomes かあ.'
      )
    ]
  },
  {
    title: b('Tay, giỏi và kém', 'Hands, good and bad at'),
    words: [words.hand, words.good, words.bad],
    notes: [
      b(
        'Chữ 手 đứng một mình đọc là て. 上手 (じょうず) và 下手 (へた) có cách đọc riêng, hãy nhớ cả từ.',
        '手 on its own is read て. 上手 (じょうず) and 下手 (へた) have readings of their own: learn each as a whole word.'
      ),
      b(
        'Để dễ nhớ: tay nghề ở "trên" là giỏi, tay nghề ở "dưới" là kém.',
        'To help you remember: a hand that is "above" is good at something, a hand that is "below" is bad at it.'
      )
    ]
  },
  {
    title: b('Thích', 'Liking'),
    words: [words.like],
    notes: [
      b(
        'Trước 好き, 上手, 下手 dùng trợ từ が: 魚が好きです (さかながすきです) là "tôi thích cá".',
        '好き, 上手 and 下手 take the particle が: 魚が好きです (さかながすきです) is "I like fish".'
      ),
      b(
        'Bên phải của 好 là chữ 子 (con), bên trái là chữ 女 (phụ nữ, sẽ học ở Bài 8).',
        'The right side of 好 is 子 (child) and the left side is 女 (woman, coming in Unit 8).'
      )
    ]
  }
];

const handTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: cách đọc của 上, 下 và 手', 'Summary: how 上, 下 and 手 are read'),
  columns: [
    b('Chữ', 'Kanji'),
    b('Đứng một mình', 'On its own'),
    b('Từ có nghĩa giỏi, kém', 'Words for good and bad at')
  ],
  rows: [
    [{ ja: '上' }, { ja: '{上|うえ}' }, { ja: '{上手|じょうず}' }],
    [{ ja: '下' }, { ja: '{下|した}' }, { ja: '{下手|へた}' }],
    [{ ja: '手' }, { ja: '{手|て}' }, { ja: '{上手|じょうず}、{下手|へた}' }]
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 上 và 下 ngược nhau. 上 có nét ngang dài ở dưới cùng, 下 có nét ngang dài ở trên cùng.',
    'Easy to mix up: 上 and 下 are opposites. The long line of 上 is at the bottom, that of 下 is at the top.'
  ),
  b(
    '上 và 土 (đất, Bài 1): nét ngang ngắn của 上 chỉ nằm ở bên phải, còn của 土 thì cắt qua nét dọc.',
    '上 and 土 (earth, Unit 1): the short line of 上 is only on the right, while that of 土 crosses the vertical one.'
  ),
  b(
    '母 và 毎 (mỗi, Bài 4): bên trong 母 có hai nét chấm. Bên trong 毎 là một nét dọc, và phía trên nó có thêm hai nét.',
    '母 and 毎 (every, Unit 4): 母 has two dots inside. 毎 has a vertical line inside and two more strokes on top.'
  ),
  b(
    '子 và 学 (học, Bài 3): 子 là phần dưới của 学.',
    '子 and 学 (study, Unit 3): 子 is the bottom part of 学.'
  ),
  b(
    '手 và 千 (nghìn, Bài 2): dưới nét xiên trên cùng, 手 có hai nét ngang và nét dọc có móc. 千 chỉ có một nét ngang và nét dọc không có móc.',
    '手 and 千 (thousand, Unit 2): under the slanted stroke at the top, 手 has two horizontal lines and its vertical line ends in a hook. 千 has one horizontal line and no hook.'
  ),
  b(
    '父 và 分 (phút, Bài 4) đều mở đầu bằng hai nét tách rời. Bên dưới 父 là hai nét chéo cắt nhau.',
    '父 and 分 (minute, Unit 4) both start with two separate strokes. Under them, 父 has two crossing strokes.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{机|つくえ}の__{上|うえ}__にパソコンがあります。{机|つくえ}の__{下|した}__に{黒|くろ}いかばんがあります。',
      meaning: b(
        'Trên bàn có máy tính cá nhân. Dưới bàn có một cái cặp đen.',
        'There is a computer on the desk. Under the desk there is a black bag.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__お{父|とう}さん__の{誕|たん}{生|じょう}{日|び}に{何|なに}をあげますか？',
      meaning: b(
        'Anh tặng gì vào sinh nhật bố?',
        'What are you giving your father for his birthday?'
      )
    },
    {
      speaker: person('鈴木'),
      ja: 'ネクタイをあげます。__{父|ちち}__は{青|あお}いネクタイが__{好|す}き__です。',
      meaning: b(
        'Tôi tặng cà vạt. Bố tôi thích cà vạt màu xanh da trời.',
        "I'm giving him a necktie. My father likes blue ties."
      )
    }
  ],
  [
    {
      ja: '__{母|はは}__はテニスが__{上手|じょうず}__です。わたしもテニスが__{好|す}き__ですが、__{下手|へた}__です。',
      meaning: b(
        'Mẹ tôi chơi quần vợt giỏi. Tôi cũng thích quần vợt nhưng chơi kém.',
        "My mother is good at tennis. I like tennis too, but I'm bad at it."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'あの__{木|き}__の__{下|した}__の{人|ひと}はだれですか？',
      meaning: b('Người ở dưới cây kia là ai?', 'Who is the person under that tree?')
    },
    {
      speaker: person('ミラー'),
      ja: '{田|た}{中|なか}さんの__お{母|かあ}さん__ですよ。',
      meaning: b('Là mẹ của anh Tanaka đấy.', "That's Mr. Tanaka's mother.")
    }
  ],
  [
    {
      ja: '{公|こう}{園|えん}に__{子|こ}ども__がたくさんいます。{大|おお}きい__{木|き}__の__{上|うえ}__にもいます。',
      meaning: b(
        'Trong công viên có nhiều trẻ em. Trên cái cây to cũng có trẻ em.',
        'There are a lot of children in the park. There are some up in the big tree too.'
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は{５|ご}{歳|さい}です。__{手|て}__は{小|ちい}さいですが、{絵|え}が__{上手|じょうず}__です。',
      meaning: b(
        'Em trai tôi 5 tuổi. Tay em ấy nhỏ nhưng vẽ giỏi.',
        'My little brother is 5. His hands are small, but he is good at drawing.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Chồng', 'Husbands'),
    words: [words.myHusband, words.husband],
    notes: [
      b(
        'Chữ 主 (しゅ) nghĩa là chủ. 主人 là chồng tôi, thêm ご ở đầu thì thành chồng của người khác: 木村さんのご主人 (きむらさんのごしゅじん).',
        "主 (しゅ) means master or main. 主人 is my husband. With ご in front it is someone else's husband: 木村さんのご主人 (きむらさんのごしゅじん)."
      )
    ]
  },
  {
    title: b('Thịt, cá và nước', 'Meat, fish and water'),
    words: [words.meat, words.fish, words.water],
    notes: [
      b(
        'Chữ 水 đọc là すい trong 水曜日 (Bài 1). Đứng một mình nó đọc là みず.',
        '水 is read すい in 水曜日 (Unit 1). On its own it is read みず.'
      )
    ]
  },
  {
    title: b('Ăn và uống', 'Eating and drinking'),
    words: [words.eat, words.drink, words.food, words.drinks],
    notes: [
      b(
        'Bỏ ます rồi thêm 物 (もの) thì thành từ chỉ thứ để ăn, để uống: 食べます -> 食べ物, 飲みます -> 飲み物.',
        'Take away ます and add 物 (もの) to get the word for what you eat or drink: 食べます -> 食べ物, 飲みます -> 飲み物.'
      ),
      b(
        'Hỏi "uống gì" thì nói 何を飲みますか. Trước を, chữ 何 cũng đọc là なに, giống như trước も ở Bài 4 (何も).',
        'To ask "What will you drink?", say 何を飲みますか. Before を, 何 is also read なに, just as before も in Unit 4 (何も).'
      )
    ]
  },
  {
    words: [words.thing, words.favoriteThing],
    notes: [
      b(
        'Đứng ngay trước danh từ, 好き thêm な: 好きな物.',
        'Right before a noun, 好き takes な: 好きな物.'
      )
    ]
  },
  {
    title: b('Ba bữa ăn', 'Three meals'),
    words: [words.breakfast, words.lunch, words.dinner],
    notes: [
      b(
        'Đặt 朝, 昼, 晩 (Bài 4) trước ごはん thì thành tên ba bữa ăn.',
        'Put 朝, 昼 or 晩 (Unit 4) in front of ごはん to name the three meals.'
      )
    ]
  }
];

const familyTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: nhà mình và nhà người khác', "Summary: your own family and someone else's"),
  columns: [
    b('Nghĩa', 'Meaning'),
    b('Của mình', 'Your own'),
    b('Của người khác', "Someone else's")
  ],
  rows: [
    [b('bố', 'father'), { ja: '{父|ちち}' }, { ja: 'お{父|とう}さん' }],
    [b('mẹ', 'mother'), { ja: '{母|はは}' }, { ja: 'お{母|かあ}さん' }],
    [b('chồng', 'husband'), { ja: '{主|しゅ}{人|じん}' }, { ja: 'ご{主|しゅ}{人|じん}' }],
    [b('con', 'child'), { ja: '{子|こ}ども' }, { ja: 'お{子|こ}さん' }]
  ],
  notes: [
    b(
      'Từ chỉ người nhà của người khác có お hoặc ご ở đầu cho lịch sự.',
      "Words for someone else's family start with お or ご to be polite."
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 主 và 生 (Bài 3) đều có ba nét ngang và một nét dọc. Trên cùng của 主 là một nét chấm, còn 生 có một nét xiên ở bên trái.',
    'Easy to mix up: 主 and 生 (Unit 3) both have three horizontal lines and a vertical one. 主 has a dot at the very top, 生 has a slanted stroke on the left.'
  ),
  b(
    '肉 và 円 (yên, Bài 2) có khung giống nhau. Bên trong 肉 là hai phần giống chữ 人, phần trên nhô ra khỏi khung.',
    '肉 and 円 (yen, Unit 2) have the same kind of frame. Inside 肉 there are two parts like 人, and the upper one sticks out of the frame.'
  ),
  b(
    '魚 và 黒 (đen, Bài 6) đều có bốn nét chấm ở dưới. Phía trên của 魚 là hai nét xiên và chữ 田 (Bài 1).',
    '魚 and 黒 (black, Unit 6) both have four dots at the bottom. Above them, 魚 has two slanted strokes and 田 (Unit 1).'
  ),
  b(
    '食 và 飲: bên trái của 飲 là chữ 食 viết hẹp lại.',
    '食 and 飲: the left side of 飲 is a narrow 食.'
  ),
  b(
    '食, 金 (vàng, Bài 1) và 会 (gặp, Bài 3) đều có mái nhọn ở trên. Dưới mái, 食 có một ô với một nét ngang ở giữa.',
    '食, 金 (gold, Unit 1) and 会 (meet, Unit 3) all have a pointed roof. Under it, 食 has a box with one line inside.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('ミラー'),
      ja: '{木|き}{村|むら}さんの__ご{主|しゅ}{人|じん}__はスポーツが{好|す}きですか？',
      meaning: b(
        'Chị Kimura, chồng chị có thích thể thao không?',
        'Does your husband like sports, Ms. Kimura?'
      )
    },
    {
      speaker: person('木村'),
      ja: 'ええ。__{主|しゅ}{人|じん}__は{毎|まい}{週|しゅう}、テレビで{野|や}{球|きゅう}を{見|み}ます。',
      meaning: b(
        'Có. Tuần nào chồng tôi cũng xem bóng chày trên tivi.',
        'Yes. My husband watches baseball on TV every week.'
      )
    }
  ],
  [
    {
      ja: 'わたしはあまり__{肉|にく}__を__{食|た}べません__。__{魚|さかな}__をよく__{食|た}べます__。',
      meaning: b(
        'Tôi không ăn thịt nhiều lắm. Tôi hay ăn cá.',
        "I don't eat much meat. I often eat fish."
      )
    }
  ],
  [
    {
      speaker: woman('店員'),
      ja: '{何|なに}を__{飲|の}みます__か？',
      meaning: b('Anh uống gì?', 'What would you like to drink?')
    },
    {
      speaker: person('ミラー'),
      ja: '{冷|つめ}たい__{水|みず}__をお{願|ねが}いします。',
      meaning: b('Cho tôi nước lạnh.', 'Cold water, please.')
    }
  ],
  [
    {
      ja: '{今日|きょう}は{妹|いもうと}の{誕|たん}{生|じょう}{日|び}です。テーブルの{上|うえ}に__{食|た}べ{物|もの}__や__{飲|の}み{物|もの}__がたくさんあります。',
      meaning: b(
        'Hôm nay là sinh nhật em gái tôi. Trên bàn có nhiều đồ ăn, đồ uống và các thứ khác.',
        "Today is my younger sister's birthday. There is plenty of food, drinks and other things on the table."
      )
    }
  ],
  [
    {
      ja: '__{朝|あさ}ごはん__はいつもうちで__{食|た}べます__。__{昼|ひる}ごはん__は{会|かい}{社|しゃ}の{近|ちか}くの{店|みせ}で__{食|た}べます__。',
      meaning: b(
        'Bữa sáng tôi luôn ăn ở nhà. Bữa trưa tôi ăn ở một quán gần công ty.',
        'I always eat breakfast at home. I eat lunch at a place near the office.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: '{日|に}{本|ほん}の__{食|た}べ{物|もの}__はどうですか？',
      meaning: b('Đồ ăn Nhật thế nào?', 'How do you like Japanese food?')
    },
    {
      speaker: person('アレックス'),
      ja: 'とてもおいしいです。わたしは__{魚|さかな}__が{好|す}きですから、よくすしを__{食|た}べます__。',
      meaning: b(
        'Rất ngon. Tôi thích cá nên hay ăn sushi.',
        "It's delicious. I like fish, so I often eat sushi."
      )
    }
  ]
];

/** Whose family is it? The words of the summary of page B. */
const familyQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{中|なか}{川|がわ}さんの（　　）は{医|い}{者|しゃ}です。',
    why: b(
      'Đây là bố của chị Nakagawa, tức là bố người khác.',
      "This is Ms. Nakagawa's father, so someone else's."
    ),
    choices: ['父', 'お父さん', '主人'],
    answer: 'お父さん',
    word: words.father
  },
  {
    ja: 'わたしの（　　）は{会|かい}{社|しゃ}{員|いん}です。',
    why: b('Nói về mẹ mình với người khác thì dùng 母.', 'To talk about your own mother, use 母.'),
    choices: ['母', 'お母さん', 'ご主人'],
    answer: '母',
    word: words.myMother
  },
  {
    ja: 'あの{女|おんな}の{人|ひと}の（　　）は{先|せん}{生|せい}です。',
    why: b(
      'Đây là chồng của người khác nên thêm ご.',
      "This is someone else's husband, so add ご."
    ),
    choices: ['主人', '父', 'ご主人'],
    answer: 'ご主人',
    word: words.husband
  },
  {
    ja: 'わたしの（　　）は{銀|ぎん}{行|こう}{員|いん}です。',
    why: b(
      'Nói về chồng mình thì không có ご.',
      'There is no ご when you talk about your own husband.'
    ),
    choices: ['お父さん', '主人', 'ご主人'],
    answer: '主人',
    word: words.myHusband
  },
  {
    ja: '（　　）、わたしのかばんはどこですか？',
    why: b(
      'Con hỏi mẹ. Khi gọi mẹ mình thì dùng お母さん.',
      'A child is asking their mother. To call your own mother, use お母さん.'
    ),
    choices: ['お母さん', '母', '主人'],
    answer: 'お母さん',
    word: words.mother
  }
];

const wordReadings: TaskQuestion<Bilingual>[] = [
  {
    ja: '{机|つくえ}の__上__',
    choices: ['した', 'うえ', 'じょう'],
    answer: 'うえ',
    word: words.onDesk,
    why: b('Chỉ vị trí thì 上 đọc là うえ.', 'For a place, 上 is read うえ.')
  },
  {
    ja: '__上手__です',
    choices: ['うえて', 'じょうて', 'じょうず'],
    answer: 'じょうず',
    word: words.good,
    why: b('上手 có cách đọc riêng: じょうず.', '上手 has a reading of its own: じょうず.')
  },
  {
    ja: '__下手__です',
    choices: ['へた', 'したて', 'した'],
    answer: 'へた',
    word: words.bad,
    why: b('下手 có cách đọc riêng: へた.', '下手 has a reading of its own: へた.')
  },
  {
    ja: 'お__父__さん',
    choices: ['ちち', 'かあ', 'とう'],
    answer: 'とう',
    word: words.father,
    why: b(
      'Trong お父さん, chữ 父 đọc là とう. ちち là cách đọc khi đứng một mình.',
      'In お父さん, 父 is read とう. On its own it is ちち.'
    )
  },
  {
    ja: '__母__の{本|ほん}',
    choices: ['かあ', 'はは', 'ちち'],
    answer: 'はは',
    word: words.myMother,
    why: b('Không có お và さん thì 母 đọc là はは.', 'Without お and さん, 母 is read はは.')
  },
  {
    ja: '{冷|つめ}たい__水__',
    choices: ['みず', 'すい', 'き'],
    answer: 'みず',
    word: words.water,
    why: b('Đứng một mình, chữ 水 đọc là みず.', 'On its own, 水 is read みず.')
  },
  {
    ja: '{大|おお}きい__木__',
    choices: ['もく', 'き', 'こ'],
    answer: 'き',
    word: words.bigTree,
    why: b('Đứng một mình, chữ 木 đọc là き.', 'On its own, 木 is read き.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{猫|ねこ}はテーブルの__下__にいます。',
    meaning: b('Con mèo ở dưới bàn.', 'The cat is under the table.'),
    choices: ['うえ', 'した', 'へ'],
    answer: 'した',
    word: words.below
  },
  {
    ja: '{田|た}{中|なか}さんの__お母さん__はとても{元|げん}{気|き}です。',
    meaning: b('Mẹ anh Tanaka rất khỏe.', "Mr. Tanaka's mother is in very good health."),
    choices: ['おははさん', 'おとうさん', 'おかあさん'],
    answer: 'おかあさん',
    word: words.mother
  },
  {
    ja: 'あの__子ども__はだれですか？',
    meaning: b('Đứa trẻ kia là ai?', 'Who is that child?'),
    choices: ['こども', 'ことも', 'しども'],
    answer: 'こども',
    word: words.child
  },
  {
    ja: '{冷|れい}{蔵|ぞう}{庫|こ}に__肉__と{牛|ぎゅう}{乳|にゅう}があります。',
    meaning: b('Trong tủ lạnh có thịt và sữa.', 'There is meat and milk in the fridge.'),
    choices: ['さかな', 'にく', 'みず'],
    answer: 'にく',
    word: words.meat
  },
  {
    ja: 'この__魚__はとてもおいしいです。',
    meaning: b('Món cá này rất ngon.', 'This fish is delicious.'),
    choices: ['さかな', 'にく', 'たかな'],
    answer: 'さかな',
    word: words.fish
  },
  {
    ja: 'ミラーさんは{歌|うた}が__上手__です。',
    meaning: b('Anh Miller hát hay.', 'Mr. Miller is a good singer.'),
    choices: ['じょうず', 'へた', 'じょうて'],
    answer: 'じょうず',
    word: w(
      '{上手|じょうず}',
      'giỏi, khéo (hát, vẽ, nấu ăn, ...)',
      'good at (singing, cooking, ...)'
    )
  },
  {
    ja: '__主人__は{銀|ぎん}{行|こう}で{働|はたら}きます。',
    meaning: b('Chồng tôi làm việc ở ngân hàng.', 'My husband works at a bank.'),
    choices: ['しゅにん', 'しゅじん', 'しゅひと'],
    answer: 'しゅじん',
    word: words.myHusband
  },
  {
    ja: '__晩ごはん__は{７時|しちじ}からです。',
    meaning: b('Bữa tối bắt đầu lúc 7 giờ.', 'Dinner is at 7.'),
    choices: ['ひるごはん', 'あさごはん', 'ばんごはん'],
    answer: 'ばんごはん',
    word: words.dinner
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'うえ',
    after: '',
    choices: ['土', '下', '上', '五'],
    answer: '上',
    word: words.above
  },
  {
    reading: 'ちち',
    after: '',
    choices: ['父', '分', '六', '八'],
    answer: '父',
    word: words.myFather
  },
  {
    reading: 'て',
    after: '',
    choices: ['千', '年', '毎', '手'],
    answer: '手',
    word: words.hand
  },
  {
    reading: 'す',
    after: 'きな{物|もの}',
    choices: ['安', '好', '学', '休'],
    answer: '好',
    word: words.favoriteThing
  },
  {
    reading: 'た',
    after: 'べます',
    choices: ['会', '金', '食', '飲'],
    answer: '食',
    word: words.eat
  },
  {
    reading: 'の',
    after: 'みます',
    choices: ['飲', '食', '駅', '物'],
    answer: '飲',
    word: words.drink
  }
];

const meaningChoice = {
  above: b('trên', 'above'),
  below: b('dưới', 'below'),
  father: b('bố', 'father'),
  mother: b('mẹ', 'mother'),
  child: b('con, trẻ em', 'child'),
  hand: b('tay', 'hand'),
  like: b('thích', 'like'),
  master: b('chủ, chính', 'master, main'),
  meat: b('thịt', 'meat'),
  fish: b('cá', 'fish'),
  eat: b('ăn', 'eat'),
  drink: b('uống', 'drink'),
  thing: b('đồ vật', 'thing'),
  every: b('mỗi', 'every'),
  yen: b('yên (tiền Nhật)', 'yen'),
  black: b('màu đen', 'black'),
  study: b('học', 'study'),
  thousand: b('nghìn', 'thousand'),
  birth: b('sinh ra, sống', 'birth, life'),
  minute: b('phút, chia', 'minute, divide'),
  earth: b('đất', 'earth')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '下',
    choices: [meaningChoice.above, meaningChoice.earth, meaningChoice.below, meaningChoice.hand],
    answer: meaningChoice.below,
    word: words.underBed
  },
  {
    kanji: '母',
    choices: [meaningChoice.mother, meaningChoice.every, meaningChoice.father, meaningChoice.child],
    answer: meaningChoice.mother,
    word: words.myMother
  },
  {
    kanji: '主',
    choices: [meaningChoice.birth, meaningChoice.above, meaningChoice.thing, meaningChoice.master],
    answer: meaningChoice.master,
    word: words.husband
  },
  {
    kanji: '魚',
    choices: [meaningChoice.black, meaningChoice.fish, meaningChoice.meat, meaningChoice.eat],
    answer: meaningChoice.fish,
    word: words.fish
  },
  {
    kanji: '手',
    choices: [meaningChoice.hand, meaningChoice.thousand, meaningChoice.mother, meaningChoice.like],
    answer: meaningChoice.hand,
    word: words.hand
  },
  {
    kanji: '飲',
    choices: [meaningChoice.eat, meaningChoice.thing, meaningChoice.drink, meaningChoice.fish],
    answer: meaningChoice.drink,
    word: words.drink
  },
  {
    kanji: '父',
    choices: [
      meaningChoice.minute,
      meaningChoice.child,
      meaningChoice.master,
      meaningChoice.father
    ],
    answer: meaningChoice.father,
    word: words.father
  },
  {
    kanji: '肉',
    choices: [meaningChoice.fish, meaningChoice.meat, meaningChoice.yen, meaningChoice.hand],
    answer: meaningChoice.meat,
    word: words.meat
  },
  {
    kanji: '子',
    choices: [meaningChoice.study, meaningChoice.like, meaningChoice.child, meaningChoice.father],
    answer: meaningChoice.child,
    word: words.child
  },
  {
    kanji: '物',
    choices: [meaningChoice.thing, meaningChoice.drink, meaningChoice.below, meaningChoice.meat],
    answer: meaningChoice.thing,
    word: words.food
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '上',
    hanViet: 'THƯỢNG',
    meanings: [meaningChoice.above],
    kun: ['うえ'],
    on: ['じょう'],
    words: [words.above, words.onDesk, words.good],
    note: b(
      '上手 (じょうず) có cách đọc riêng, hãy nhớ cả từ.',
      '上手 (じょうず) has a reading of its own: learn the whole word.'
    )
  },
  {
    char: '下',
    hanViet: 'HẠ',
    meanings: [meaningChoice.below],
    kun: ['した'],
    on: ['か'],
    words: [words.below, words.underBed, words.bad],
    extraWords: [
      w('{地|ち}{下|か}', 'tầng hầm, dưới mặt đất', 'basement, underground'),
      w('{地|ち}{下|か}{鉄|てつ}', 'tàu điện ngầm', 'subway')
    ],
    note: b(
      '下手 (へた) có cách đọc riêng, hãy nhớ cả từ.',
      '下手 (へた) has a reading of its own: learn the whole word.'
    )
  },
  {
    char: '父',
    hanViet: 'PHỤ',
    meanings: [meaningChoice.father],
    kun: ['ちち', 'とう'],
    on: [],
    words: [words.myFather, words.father]
  },
  {
    char: '母',
    hanViet: 'MẪU',
    meanings: [meaningChoice.mother],
    kun: ['はは', 'かあ'],
    on: [],
    words: [words.myMother, words.mother]
  },
  {
    char: '子',
    hanViet: 'TỬ',
    meanings: [meaningChoice.child],
    kun: ['こ'],
    on: [],
    words: [words.child],
    extraWords: [w('お{子|こ}さん', 'con (của người khác)', "child (someone else's)")]
  },
  {
    char: '手',
    hanViet: 'THỦ',
    meanings: [meaningChoice.hand],
    kun: ['て'],
    on: [],
    words: [words.hand, words.good, words.bad],
    extraWords: [w('{手|て}{紙|がみ}', 'lá thư', 'letter (mail)')]
  },
  {
    char: '好',
    hanViet: 'HẢO',
    meanings: [meaningChoice.like],
    kun: ['す'],
    on: [],
    words: [words.like, words.favoriteThing],
    extraWords: [w('{大|だい}{好|す}き [な]', 'rất thích', 'to love, to like very much')]
  },
  {
    char: '主',
    hanViet: 'CHỦ',
    meanings: [meaningChoice.master],
    kun: [],
    on: ['しゅ'],
    words: [words.myHusband, words.husband]
  },
  {
    char: '肉',
    hanViet: 'NHỤC',
    meanings: [meaningChoice.meat],
    kun: [],
    on: ['にく'],
    words: [words.meat]
  },
  {
    char: '魚',
    hanViet: 'NGƯ',
    meanings: [meaningChoice.fish],
    kun: ['さかな'],
    on: [],
    words: [words.fish]
  },
  {
    char: '食',
    hanViet: 'THỰC',
    meanings: [meaningChoice.eat],
    kun: ['た'],
    on: ['しょく'],
    words: [words.eat, words.food],
    extraWords: [w('{食|しょく}{堂|どう}', 'nhà ăn, căng tin', 'dining hall, cafeteria')]
  },
  {
    char: '飲',
    hanViet: 'ẨM',
    meanings: [meaningChoice.drink],
    kun: ['の'],
    on: [],
    words: [words.drink, words.drinks]
  },
  {
    char: '物',
    hanViet: 'VẬT',
    meanings: [meaningChoice.thing],
    kun: ['もの'],
    on: ['もつ'],
    words: [words.thing, words.food, words.drinks],
    extraWords: [w('{荷|に}{物|もつ}', 'hành lý, kiện hàng', 'luggage, package')]
  }
];

const unit7Content: Unit7Content<Bilingual> = {
  picture: {
    roomCaption: b(
      'Mèo ở trên bàn, chó ở dưới bàn',
      'The cat is on the table, the dog is under it'
    ),
    places: [
      {
        word: '{上|うえ}',
        meaning: b('trên', 'on')
      },
      {
        word: '{下|した}',
        meaning: b('dưới', 'under')
      }
    ],
    familyCaption: b('Bố, mẹ và con', 'Father, mother and child'),
    family: [
      {
        word: '{父|ちち}',
        meaning: b('bố', 'father')
      },
      {
        word: '{母|はは}',
        meaning: b('mẹ', 'mother')
      },
      {
        word: '{子|こ}ども',
        meaning: b('con', 'child')
      }
    ],
    shopCaption: b('Ba quầy trong một siêu thị', 'Three sections of a supermarket'),
    signs: [
      {
        id: 'meat',
        word: '肉',
        meaning: b('thịt', 'meat')
      },
      {
        id: 'fish',
        word: '魚',
        meaning: b('cá', 'fish')
      },
      {
        id: 'drinks',
        word: '飲み物',
        meaning: b('đồ uống', 'drinks')
      }
    ],
    shopNote: b(
      'Trong siêu thị Nhật, biển treo trên cao cho biết quầy nào bán gì. Biết các chữ này thì tìm đồ ăn dễ hơn nhiều.',
      'In a Japanese supermarket, signs hanging from the ceiling say what each section sells. These kanji make it much easier to find your food.'
    )
  },
  partA: {
    kanji: '上下父母子手好',
    groups: groupsA,
    tables: [handTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '主肉魚食飲物',
    groups: groupsB,
    tables: [familyTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Người nhà mình hay người nhà người khác?', "Your own family or someone else's?"),
      hint: taskHint('Chọn từ cho chỗ trống.', 'Choose the word for the blank.', '7-A', '7-B'),
      questions: familyQuestions
    },
    {
      title: b('Từ gạch chân đọc thế nào?', 'How is the underlined word read?'),
      hint: taskHint(
        'Cùng một chữ nhưng đọc khác nhau tùy từ. Chọn cách đọc đúng.',
        'The same kanji is read in different ways. Choose the right one.',
        '7-A',
        '7-B'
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
export function getUnit7Content(locale: Locale): Unit7Content {
  return unitContentIn(unit7Content, locale);
}
