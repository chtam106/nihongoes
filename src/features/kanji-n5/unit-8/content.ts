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

/** Unit 8: positions, men and women, and dogs. Written for this page only. */

export type PictureWord<T = string> = { word: string; meaning: T };

/** What the opening picture says. */
export type Unit8Picture<T = string> = {
  /** 左, 間, 右 under the drawing of the park. */
  places: PictureWord<T>[];
  parkCaption: T;
  /** 中 and 外 under the drawing of the house. */
  house: PictureWord<T>[];
  houseCaption: T;
  /** The two curtains at the entrance of a public bath. */
  curtains: PictureWord<T>[];
  curtainCaption: T;
  curtainNote: T;
};

export type Unit8Content<T = string> = UnitContent<T> & { picture: Unit8Picture<T> };

const words = {
  near: w('{近|ちか}く', 'ở gần, khu vực lân cận', 'near, the area nearby'),
  nearStation: w('{駅|えき}の{近|ちか}く', 'gần ga', 'near the station'),
  between: w('{間|あいだ}', 'ở giữa (hai vật)', 'between (two things)'),
  time: w('{時|じ}{間|かん}', 'thời gian', 'time'),
  right: w('{右|みぎ}', 'bên phải', 'right (side)'),
  left: w('{左|ひだり}', 'bên trái', 'left (side)'),
  front: w('{前|まえ}', 'phía trước, đằng trước', 'in front'),
  behind: w('{後|うし}ろ', 'phía sau, đằng sau', 'behind'),
  outside: w('{外|そと}', 'bên ngoài', 'outside'),
  inside: w('{中|なか}', 'bên trong', 'inside'),
  above: w('{上|うえ}', 'phía trên, bên trên', 'on, above'),
  below: w('{下|した}', 'phía dưới, bên dưới', 'under, below'),
  man: w('{男|おとこ}の{人|ひと}', 'người đàn ông', 'man'),
  woman: w('{女|おんな}の{人|ひと}', 'người phụ nữ', 'woman'),
  boy: w('{男|おとこ}の{子|こ}', 'bé trai, cậu bé', 'boy'),
  girl: w('{女|おんな}の{子|こ}', 'bé gái, cô bé', 'girl'),
  dog: w('{犬|いぬ}', 'chó', 'dog'),
  whiteDog: w('{白|しろ}い{犬|いぬ}', 'chó trắng', 'white dog')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Gần', 'Near'),
    words: [words.near, words.nearStation],
    notes: [
      b(
        'Thứ làm mốc đứng trước, vị trí đứng sau, nối bằng の: 駅の近く (えきのちかく) là gần ga. Mọi từ chỉ vị trí của bài này đều dùng như vậy.',
        'The landmark comes first and the position after it, joined by の: 駅の近く (えきのちかく) is near the station. All the position words of this unit work this way.'
      )
    ]
  },
  {
    title: b('Chữ 間 có hai cách đọc', '間 has two readings'),
    words: [words.between, words.time],
    notes: [
      b(
        '間 đứng một mình đọc là あいだ, chỉ chỗ ở giữa hai vật. Trong 時間 nó đọc là かん.',
        'On its own, 間 is read あいだ and means the place between two things. In 時間 it is read かん.'
      ),
      b(
        'Nối hai vật bằng と: AとBの間 là ở giữa A và B.',
        'Join the two things with と: AとBの間 is between A and B.'
      )
    ]
  },
  {
    title: b('Phải và trái', 'Right and left'),
    words: [words.right, words.left]
  },
  {
    title: b('Trước và sau', 'In front and behind'),
    words: [words.front, words.behind],
    notes: [
      b(
        'Hai chữ này đã học ở Bài 4 trong 午前 và 午後. Khi chỉ vị trí, 前 đọc là まえ, 後ろ đọc là うしろ.',
        'You learned these two kanji in Unit 4, in 午前 and 午後. For a position, 前 is read まえ and 後ろ is read うしろ.'
      )
    ]
  }
];

const positionTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cặp vị trí', 'Summary: pairs of positions'),
  columns: [b('Cặp', 'Pair'), b('Vị trí', 'Position'), b('Ngược lại', 'Opposite')],
  rows: [
    [b('phải, trái', 'right, left'), { ja: '{右|みぎ}' }, { ja: '{左|ひだり}' }],
    [b('trước, sau', 'front, behind'), { ja: '{前|まえ}' }, { ja: '{後|うし}ろ' }],
    [b('trên, dưới', 'above, below'), { ja: '{上|うえ}' }, { ja: '{下|した}' }],
    [b('trong, ngoài', 'inside, outside'), { ja: '{中|なか}' }, { ja: '{外|そと}' }]
  ],
  notes: [
    b(
      '上 và 下 đã học ở Bài 7. 中 và 外 nằm ở phần 8-B.',
      '上 and 下 are from Unit 7. 中 and 外 are in section 8-B.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 右 và 左 có phần trên giống nhau. Phần dưới của 右 là một ô vuông, của 左 là hai nét ngang nối bằng một nét dọc.',
    'Easy to mix up: 右 and 左 have the same top. The bottom of 右 is a box, that of 左 is two horizontal lines joined by a vertical one.'
  ),
  b(
    'Nét đầu tiên của 右 và 左 cũng khác nhau: 右 viết nét xiên trước, 左 viết nét ngang trước.',
    'The first stroke of 右 and 左 is different too: 右 starts with the slanted stroke, 左 with the horizontal one.'
  ),
  b(
    '右 và 古 (cũ, Bài 6) đều có ô vuông ở dưới. Phía trên ô, 右 có nét xiên dài sang trái, 古 có nét dọc thẳng.',
    '右 and 古 (old, Unit 6) both have a box at the bottom. Above it, 右 has a long stroke slanting to the left, 古 has a straight vertical line.'
  ),
  b(
    '近 và 週 (tuần, Bài 5) có chung phần chạy ở bên trái và bên dưới.',
    '近 and 週 (week, Unit 5) share the part that runs down the left and along the bottom.'
  ),
  b(
    '近 và 新 (mới, Bài 6): phần bên trong của 近 giống nửa bên phải của 新.',
    '近 and 新 (new, Unit 6): the inner part of 近 is the same as the right half of 新.'
  ),
  b(
    '間 giống một cái cổng có hai cánh, bên trong là chữ 日 (Bài 1).',
    '間 looks like a gate with two doors, with 日 (Unit 1) inside.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{駅|えき}の__{近|ちか}く__に{新|あたら}しいデパートがあります。',
      meaning: b(
        'Gần ga có một cửa hàng bách hóa mới.',
        'There is a new department store near the station.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'すみません。{銀|ぎん}{行|こう}はどこにありますか？',
      meaning: b('Xin lỗi, ngân hàng ở đâu?', 'Excuse me, where is the bank?')
    },
    {
      speaker: person('山田'),
      ja: '{本|ほん}{屋|や}と{郵|ゆう}{便|びん}{局|きょく}の__{間|あいだ}__にありますよ。',
      meaning: b(
        'Ở giữa hiệu sách và bưu điện đấy.',
        "It's between the bookstore and the post office."
      )
    }
  ],
  [
    {
      ja: '{朝|あさ}は__{時|じ}{間|かん}__がありませんから、いつも{牛|ぎゅう}{乳|にゅう}だけ{飲|の}みます。',
      meaning: b(
        'Buổi sáng tôi không có thời gian nên lúc nào cũng chỉ uống sữa.',
        "I don't have time in the morning, so I always just drink milk."
      )
    }
  ],
  [
    {
      ja: 'これは{家|か}{族|ぞく}の{写|しゃ}{真|しん}です。わたしの__{右|みぎ}__に{父|ちち}がいます。__{左|ひだり}__に{母|はは}がいます。',
      meaning: b(
        'Đây là ảnh gia đình tôi. Bên phải tôi là bố. Bên trái là mẹ.',
        'This is a photo of my family. My father is on my right. My mother is on my left.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{田|た}{中|なか}さんはどこですか？',
      meaning: b('Anh Tanaka đang ở đâu?', 'Where is Mr. Tanaka?')
    },
    {
      speaker: person('ミラー'),
      ja: '{木|き}{村|むら}さんの__{後|うし}ろ__にいますよ。',
      meaning: b('Ở phía sau chị Kimura đấy.', "He's behind Ms. Kimura.")
    }
  ],
  [
    {
      ja: '{学|がっ}{校|こう}の__{前|まえ}__に{大|おお}きい{木|き}があります。{木|き}の__{近|ちか}く__に{自|じ}{転|てん}{車|しゃ}があります。',
      meaning: b(
        'Trước trường có một cái cây to. Gần cái cây có xe đạp.',
        'There is a big tree in front of the school. There are bicycles near the tree.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Trong và ngoài', 'Inside and outside'),
    words: [words.outside, words.inside],
    notes: [
      b(
        'Chữ 中 đã học ở Bài 3 với cách đọc ちゅう trong 中国. Khi chỉ bên trong, nó đọc là なか.',
        'You learned 中 in Unit 3 with the reading ちゅう in 中国. When it means inside, it is read なか.'
      )
    ]
  },
  {
    title: b('Nam và nữ', 'Men and women'),
    words: [words.man, words.boy, words.woman, words.girl],
    notes: [
      b(
        'Sau 男 hoặc 女, thêm の人 (のひと) để chỉ người lớn, thêm の子 (のこ) để chỉ trẻ em.',
        'After 男 or 女, add の人 (のひと) for an adult and の子 (のこ) for a child.'
      ),
      b(
        'Khi nói về một người, hãy dùng 男の人, 女の人. Gọi người đó là 男, 女 thì nghe thô. Riêng trên biển hiệu thì chỉ ghi 男, 女.',
        'When you talk about a person, say 男の人 or 女の人. Calling someone just 男 or 女 sounds rude. Only signs use 男 and 女 alone.'
      )
    ]
  },
  {
    title: b('Con chó', 'Dogs'),
    words: [words.dog, words.whiteDog],
    notes: [
      b(
        'Người và con vật dùng います, đồ vật và cây cối dùng あります: 犬がいます, 木があります.',
        'People and animals take います, things and plants take あります: 犬がいます, 木があります.'
      )
    ]
  }
];

const peopleTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: người lớn và trẻ em', 'Summary: adults and children'),
  columns: [b('Ai', 'Who'), b('Người lớn', 'Adult'), b('Trẻ em', 'Child')],
  rows: [
    [b('nam', 'male'), { ja: '{男|おとこ}の{人|ひと}' }, { ja: '{男|おとこ}の{子|こ}' }],
    [b('nữ', 'female'), { ja: '{女|おんな}の{人|ひと}' }, { ja: '{女|おんな}の{子|こ}' }]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 犬 và 大 (to, Bài 6). 犬 có thêm một nét chấm ở trên bên phải.',
    'Easy to mix up: 犬 and 大 (big, Unit 6). 犬 has one more dot at the top right.'
  ),
  b(
    '犬 và 木 (cây, Bài 1): 木 có nét dọc thẳng và không có nét chấm.',
    '犬 and 木 (tree, Unit 1): 木 has a straight vertical line and no dot.'
  ),
  b(
    '男 và 田 (ruộng, Bài 1): phần trên của 男 là chữ 田.',
    '男 and 田 (rice field, Unit 1): the top of 男 is 田.'
  ),
  b(
    '女, 安 (rẻ, Bài 6) và 好 (thích, Bài 7): 女 là phần dưới của 安 và là nửa bên trái của 好.',
    '女, 安 (cheap, Unit 6) and 好 (like, Unit 7): 女 is the bottom of 安 and the left half of 好.'
  ),
  b(
    '女 và 母 (mẹ, Bài 7): 母 là một khung kín có hai nét chấm bên trong, 女 thì không có chấm.',
    '女 and 母 (mother, Unit 7): 母 is a closed frame with two dots inside, 女 has no dots.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{今日|きょう}は{寒|さむ}いです。__{犬|いぬ}__は__{外|そと}__にいません。うちの__{中|なか}__にいます。',
      meaning: b(
        'Hôm nay trời lạnh. Con chó không ở ngoài. Nó ở trong nhà.',
        "It's cold today. The dog isn't outside. It's in the house."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'あの__{男|おとこ}の{人|ひと}__はだれですか？',
      meaning: b('Người đàn ông kia là ai?', 'Who is that man?')
    },
    {
      speaker: person('ミラー'),
      ja: '{山|やま}{川|かわ}さんです。{銀|ぎん}{行|こう}{員|いん}です。',
      meaning: b(
        'Là anh Yamakawa. Anh ấy là nhân viên ngân hàng.',
        "That's Mr. Yamakawa. He works at a bank."
      )
    }
  ],
  [
    {
      ja: '{公|こう}{園|えん}に__{男|おとこ}の{子|こ}__と__{女|おんな}の{子|こ}__がいます。__{女|おんな}の{子|こ}__の{近|ちか}くに{白|しろ}い__{犬|いぬ}__がいます。',
      meaning: b(
        'Trong công viên có một bé trai và một bé gái. Gần bé gái có một con chó trắng.',
        'There is a boy and a girl in the park. There is a white dog near the girl.'
      )
    }
  ],
  [
    {
      ja: '__{外|そと}__は{寒|さむ}いですから、うちで{映|えい}{画|が}を{見|み}ます。',
      meaning: b(
        'Vì bên ngoài lạnh nên tôi xem phim ở nhà.',
        "It's cold outside, so I'm going to watch a movie at home."
      )
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: 'その{箱|はこ}の__{中|なか}__に{何|なに}がありますか？',
      meaning: b('Trong cái hộp đó có gì?', "What's in that box?")
    },
    {
      speaker: person('ケン'),
      ja: '{古|ふる}い{手|て}{紙|がみ}や{写|しゃ}{真|しん}があります。',
      meaning: b('Có thư cũ, ảnh cũ và các thứ khác.', 'Old letters, photos and things like that.')
    }
  ],
  [
    {
      ja: '{店|みせ}の{前|まえ}に__{女|おんな}の{人|ひと}__がいます。{木|き}{村|むら}さんのお{母|かあ}さんです。',
      meaning: b(
        'Trước cửa hàng có một người phụ nữ. Đó là mẹ của chị Kimura.',
        "There is a woman in front of the store. She is Ms. Kimura's mother."
      )
    }
  ]
];

const oppositeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '右 ↔ （　　）',
    choices: ['後ろ', '左', '近く'],
    answer: '左',
    word: words.left,
    why: b('Ngược với bên phải là bên trái.', 'The opposite of right is left.')
  },
  {
    ja: '中 ↔ （　　）',
    choices: ['外', '間', '前'],
    answer: '外',
    word: words.outside,
    why: b('Ngược với bên trong là bên ngoài.', 'The opposite of inside is outside.')
  },
  {
    ja: '男の人 ↔ （　　）',
    choices: ['男の子', '女の子', '女の人'],
    answer: '女の人',
    word: words.woman,
    why: b(
      '男の人 và 女の人 là một cặp, đều chỉ người lớn.',
      '男の人 and 女の人 are a pair: both are adults.'
    )
  },
  {
    ja: '前 ↔ （　　）',
    choices: ['左', '上', '後ろ'],
    answer: '後ろ',
    word: words.behind,
    why: b('Ngược với phía trước là phía sau.', 'The opposite of in front is behind.')
  },
  {
    ja: '下 ↔ （　　）',
    choices: ['上', '右', '中'],
    answer: '上',
    word: words.above,
    why: b('Ngược với bên dưới là bên trên.', 'The opposite of under is above.')
  },
  {
    ja: '女の子 ↔ （　　）',
    choices: ['女の人', '男の子', '男の人'],
    answer: '男の子',
    word: words.boy,
    why: b(
      '女の子 và 男の子 là một cặp, đều chỉ trẻ em.',
      '女の子 and 男の子 are a pair: both are children.'
    )
  }
];

const pictureQuestions: TaskQuestion<Bilingual>[] = [
  {
    figure: 'dog-between',
    ja: '{犬|いぬ}は{木|き}と{木|き}の（　　）にいます。',
    choices: ['右', '間', '後ろ'],
    answer: '間',
    word: words.between,
    why: b('Con chó ở giữa hai cái cây.', 'The dog is between the two trees.')
  },
  {
    figure: 'dog-right',
    ja: '{犬|いぬ}は{木|き}の（　　）にいます。',
    choices: ['右', '左', '上'],
    answer: '右',
    word: words.right,
    why: b(
      'Nhìn vào hình, con chó ở bên phải cái cây.',
      'In the picture, the dog is to the right of the tree.'
    )
  },
  {
    figure: 'dog-in',
    ja: '{犬|いぬ}は{箱|はこ}の（　　）にいます。',
    choices: ['外', '下', '中'],
    answer: '中',
    word: words.inside,
    why: b('Con chó ở bên trong cái hộp.', 'The dog is inside the box.')
  },
  {
    figure: 'dog-behind',
    ja: '{犬|いぬ}は{木|き}の（　　）にいます。',
    choices: ['前', '後ろ', '上'],
    answer: '後ろ',
    word: words.behind,
    why: b(
      'Cái cây che mất một phần con chó, nên con chó ở phía sau.',
      'The tree hides part of the dog, so the dog is behind it.'
    )
  },
  {
    figure: 'dog-left',
    ja: '{犬|いぬ}は{箱|はこ}の（　　）にいます。',
    choices: ['左', '中', '右'],
    answer: '左',
    word: words.left,
    why: b(
      'Nhìn vào hình, con chó ở bên trái cái hộp.',
      'In the picture, the dog is to the left of the box.'
    )
  },
  {
    figure: 'dog-front',
    ja: '{犬|いぬ}は{木|き}の（　　）にいます。',
    choices: ['後ろ', '中', '前'],
    answer: '前',
    word: words.front,
    why: b(
      'Con chó che mất một phần cái cây, nên con chó ở phía trước.',
      'The dog hides part of the tree, so the dog is in front of it.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'わたしは{学|がっ}{校|こう}の__近く__の{店|みせ}で{昼|ひる}ごはんを{食|た}べます。',
    meaning: b('Tôi ăn trưa ở quán gần trường.', 'I have lunch at a place near the school.'),
    choices: ['とおく', 'ちかく', 'しかく'],
    answer: 'ちかく',
    word: words.near
  },
  {
    ja: '{喫|きっ}{茶|さ}{店|てん}はデパートと{駅|えき}の__間__にあります。',
    meaning: b(
      'Quán cà phê ở giữa cửa hàng bách hóa và ga.',
      'The coffee shop is between the department store and the station.'
    ),
    choices: ['あいだ', 'かん', 'なか'],
    answer: 'あいだ',
    word: words.between
  },
  {
    ja: '{今日|きょう}は__時間__がたくさんあります。',
    meaning: b('Hôm nay tôi có nhiều thời gian.', 'I have a lot of time today.'),
    choices: ['じあいだ', 'しかん', 'じかん'],
    answer: 'じかん',
    word: words.time
  },
  {
    ja: '{車|くるま}の__後ろ__に{自|じ}{転|てん}{車|しゃ}があります。',
    meaning: b('Phía sau xe hơi có xe đạp.', 'There is a bicycle behind the car.'),
    choices: ['うしろ', 'ごろ', 'まえ'],
    answer: 'うしろ',
    word: words.behind
  },
  {
    ja: '__外__は{暑|あつ}いです。',
    meaning: b('Bên ngoài nóng.', "It's hot outside."),
    choices: ['なか', 'ほか', 'そと'],
    answer: 'そと',
    word: words.outside
  },
  {
    ja: 'あの__男の人__は{医|い}{者|しゃ}です。',
    meaning: b('Người đàn ông kia là bác sĩ.', 'That man is a doctor.'),
    choices: ['おんなのひと', 'おとこのひと', 'おとこのこ'],
    answer: 'おとこのひと',
    word: words.man
  },
  {
    ja: '__女の子__は{木|き}の{下|した}にいます。',
    meaning: b('Bé gái ở dưới cây.', 'The girl is under the tree.'),
    choices: ['おんなのこ', 'おんなのひと', 'おとこのこ'],
    answer: 'おんなのこ',
    word: words.girl
  },
  {
    ja: 'かばんの__中__に{本|ほん}があります。',
    meaning: b('Trong cặp có sách.', 'There is a book in the bag.'),
    choices: ['ちゅう', 'なか', 'そと'],
    answer: 'なか',
    word: words.inside
  }
];

/** The wrong choices are kanji that look like the answer. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'みぎ',
    after: '',
    choices: ['左', '古', '右', '石'],
    answer: '右',
    word: words.right
  },
  {
    reading: 'いぬ',
    after: '',
    choices: ['犬', '大', '木', '太'],
    answer: '犬',
    word: words.dog
  },
  {
    reading: 'おとこ',
    after: 'の{子|こ}',
    choices: ['田', '男', '町', '黒'],
    answer: '男',
    word: words.boy
  },
  {
    reading: 'ひだり',
    after: '',
    choices: ['友', '右', '土', '左'],
    answer: '左',
    word: words.left
  },
  {
    reading: 'おんな',
    after: 'の{人|ひと}',
    choices: ['安', '母', '女', '好'],
    answer: '女',
    word: words.woman
  },
  {
    reading: 'まえ',
    after: '',
    choices: ['朝', '前', '青', '肉'],
    answer: '前',
    word: words.front
  }
];

const meaningChoice = {
  near: b('gần', 'near'),
  between: b('ở giữa, khoảng', 'between, interval'),
  right: b('bên phải', 'right (side)'),
  left: b('bên trái', 'left (side)'),
  outside: b('bên ngoài', 'outside'),
  man: b('nam, đàn ông', 'man, male'),
  woman: b('nữ, phụ nữ', 'woman, female'),
  dog: b('chó', 'dog'),
  week: b('tuần', 'week'),
  new: b('mới', 'new'),
  old: b('cũ', 'old'),
  big: b('to, lớn', 'big'),
  tree: b('cây', 'tree'),
  field: b('ruộng', 'rice field'),
  mother: b('mẹ', 'mother'),
  cheap: b('rẻ', 'cheap'),
  time: b('giờ, thời gian', 'time, hour')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '近',
    choices: [meaningChoice.week, meaningChoice.near, meaningChoice.new, meaningChoice.outside],
    answer: meaningChoice.near,
    word: words.near
  },
  {
    kanji: '女',
    choices: [meaningChoice.mother, meaningChoice.cheap, meaningChoice.man, meaningChoice.woman],
    answer: meaningChoice.woman,
    word: words.woman
  },
  {
    kanji: '左',
    choices: [meaningChoice.left, meaningChoice.right, meaningChoice.old, meaningChoice.near],
    answer: meaningChoice.left,
    word: words.left
  },
  {
    kanji: '間',
    choices: [
      meaningChoice.outside,
      meaningChoice.right,
      meaningChoice.between,
      meaningChoice.week
    ],
    answer: meaningChoice.between,
    word: words.between
  },
  {
    kanji: '犬',
    choices: [meaningChoice.big, meaningChoice.dog, meaningChoice.tree, meaningChoice.man],
    answer: meaningChoice.dog,
    word: words.dog
  },
  {
    kanji: '外',
    choices: [meaningChoice.between, meaningChoice.near, meaningChoice.left, meaningChoice.outside],
    answer: meaningChoice.outside,
    word: words.outside
  },
  {
    kanji: '男',
    choices: [meaningChoice.man, meaningChoice.field, meaningChoice.woman, meaningChoice.dog],
    answer: meaningChoice.man,
    word: words.man
  },
  {
    kanji: '右',
    choices: [meaningChoice.old, meaningChoice.left, meaningChoice.right, meaningChoice.between],
    answer: meaningChoice.right,
    word: words.right
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '近',
    hanViet: 'CẬN',
    meanings: [meaningChoice.near],
    kun: ['ちか'],
    on: [],
    words: [words.near, words.nearStation],
    extraWords: [w('{近|ちか}い', 'gần', 'near, close')]
  },
  {
    char: '間',
    hanViet: 'GIAN',
    meanings: [meaningChoice.between],
    kun: ['あいだ'],
    on: ['かん'],
    words: [words.between, words.time],
    extraWords: [
      w('{１|いち}{時|じ}{間|かん}', '1 tiếng (khoảng thời gian)', 'one hour (length of time)')
    ]
  },
  {
    char: '右',
    hanViet: 'HỮU',
    meanings: [meaningChoice.right],
    kun: ['みぎ'],
    on: [],
    words: [words.right],
    extraWords: [w('{右|みぎ}{手|て}', 'tay phải', 'right hand')]
  },
  {
    char: '左',
    hanViet: 'TẢ',
    meanings: [meaningChoice.left],
    kun: ['ひだり'],
    on: [],
    words: [words.left],
    extraWords: [w('{左|ひだり}{手|て}', 'tay trái', 'left hand')]
  },
  {
    char: '外',
    hanViet: 'NGOẠI',
    meanings: [meaningChoice.outside],
    kun: ['そと'],
    on: ['がい'],
    words: [words.outside],
    extraWords: [
      w('{外|がい}{国|こく}', 'nước ngoài', 'foreign country'),
      w('{外|がい}{国|こく}{人|じん}', 'người nước ngoài', 'foreigner')
    ]
  },
  {
    char: '男',
    hanViet: 'NAM',
    meanings: [meaningChoice.man],
    kun: ['おとこ'],
    on: [],
    words: [words.man, words.boy]
  },
  {
    char: '女',
    hanViet: 'NỮ',
    meanings: [meaningChoice.woman],
    kun: ['おんな'],
    on: ['じょ'],
    words: [words.woman, words.girl],
    extraWords: [w('{彼|かの}{女|じょ}', 'chị ấy; bạn gái (người yêu)', 'she; girlfriend')]
  },
  {
    char: '犬',
    hanViet: 'KHUYỂN',
    meanings: [meaningChoice.dog],
    kun: ['いぬ'],
    on: [],
    words: [words.dog, words.whiteDog]
  }
];

const unit8Content: Unit8Content<Bilingual> = {
  picture: {
    places: [
      {
        word: '{左|ひだり}',
        meaning: b('bên trái', 'left')
      },
      {
        word: '{間|あいだ}',
        meaning: b('ở giữa', 'between')
      },
      {
        word: '{右|みぎ}',
        meaning: b('bên phải', 'right')
      }
    ],
    parkCaption: b(
      'Người phụ nữ ở bên trái, người đàn ông ở bên phải, con chó ở giữa',
      'The woman is on the left, the man on the right and the dog between them'
    ),
    house: [
      {
        word: '中',
        meaning: b('bên trong', 'inside')
      },
      {
        word: '{外|そと}',
        meaning: b('bên ngoài', 'outside')
      }
    ],
    houseCaption: b('Mèo ở trong nhà, chó ở ngoài', 'The cat is in the house, the dog is outside'),
    curtains: [
      {
        word: '男',
        meaning: b('nam', 'men')
      },
      {
        word: '女',
        meaning: b('nữ', 'women')
      }
    ],
    curtainCaption: b(
      'Rèm ở lối vào nhà tắm công cộng',
      'Curtains at the entrance of a public bath'
    ),
    curtainNote: b(
      'Ở nhà tắm công cộng và suối nước nóng, hai lối vào thường chỉ ghi 男 và 女. Nhớ hai chữ này để không vào nhầm.',
      'At public baths and hot springs, the two entrances often say only 男 and 女. Learn these two so that you do not walk into the wrong one.'
    )
  },
  partA: {
    kanji: '近間右左',
    groups: groupsA,
    tables: [positionTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '外男女犬',
    groups: groupsB,
    tables: [peopleTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Tìm từ đi thành cặp', 'Find the other half of the pair'),
      hint: taskHint(
        'Chọn từ có nghĩa ngược lại hoặc đi thành cặp với từ đã cho.',
        'Choose the opposite of the given word, or the word that pairs with it.',
        '8-A',
        '8-B'
      ),
      questions: oppositeQuestions
    },
    {
      title: b('Con chó ở đâu?', 'Where is the dog?'),
      hint: taskHint(
        'Nhìn hình rồi chọn từ chỉ vị trí.',
        'Look at the picture and choose the position.',
        '8-A',
        '8-B'
      ),
      questions: pictureQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit8Content(locale: Locale): Unit8Content {
  return unitContentIn(unit8Content, locale);
}
