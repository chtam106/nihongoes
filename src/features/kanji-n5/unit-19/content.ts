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
/** Unit 19: the family, the sea, a watch. Written for this page only. */

/** What the opening picture says. */
export type Unit19Picture<T = string> = {
  familyNote: T;
  /** The parents, then the children from the oldest to the youngest. */
  parents: Relative<T>[];
  children: Relative<T>[];
  scenes: Unit19Scene<T>[];
};

export type Unit19Content<T = string> = UnitContent<T> & { picture: Unit19Picture<T> };

export type Relative<T = string> = {
  id:
    | 'father'
    | 'mother'
    | 'olderBrother'
    | 'olderSister'
    | 'me'
    | 'youngerBrother'
    | 'youngerSister';
  ja: string;
  meaning: T;
};

export type Unit19Scene<T = string> = {
  id: 'house' | 'sea' | 'watch';
  ja: string;
  meaning: T;
};

const words = {
  house: w('{家|いえ}', 'ngôi nhà', 'house'),
  family: w('{家|か}{族|ぞく}', 'gia đình', 'family'),
  myWife: w(
    '{家|か}{内|ない}',
    'vợ (của tôi, cách nói khiêm tốn, không dùng để nói về vợ của người khác)',
    "wife (my own, humble, not for someone else's wife)"
  ),
  wife: w('{奥|おく}さん', 'vợ (của người khác)', "wife (someone else's)"),
  olderBrother: w(
    '{兄|あに}',
    'anh trai (của tôi, không dùng để nói về anh trai của người khác)',
    "older brother (my own, not for someone else's older brother)"
  ),
  olderBrotherOther: w(
    'お{兄|にい}さん',
    'anh trai (của người khác)',
    "older brother (someone else's)"
  ),
  youngerBrother: w(
    '{弟|おとうと}',
    'em trai (của tôi, không dùng để nói về em trai của người khác)',
    "younger brother (my own, not for someone else's younger brother)"
  ),
  youngerBrotherOther: w(
    '{弟|おとうと}さん',
    'em trai (của người khác)',
    "younger brother (someone else's)"
  ),
  siblings: w('{兄|きょう}{弟|だい}', 'anh chị em', 'brothers and sisters'),
  threeSiblings: w(
    '{３|さん}{人|にん}{兄|きょう}{弟|だい}',
    'nhà có 3 anh chị em',
    'three children in the family'
  ),
  olderSister: w(
    '{姉|あね}',
    'chị gái (của tôi, không dùng để nói về chị gái của người khác)',
    "older sister (my own, not for someone else's older sister)"
  ),
  olderSisterOther: w(
    'お{姉|ねえ}さん',
    'chị gái (của người khác)',
    "older sister (someone else's)"
  ),
  youngerSister: w(
    '{妹|いもうと}',
    'em gái (của tôi, không dùng để nói về em gái của người khác)',
    "younger sister (my own, not for someone else's younger sister)"
  ),
  youngerSisterOther: w(
    '{妹|いもうと}さん',
    'em gái (của người khác)',
    "younger sister (someone else's)"
  ),
  sea: w('{海|うみ}', 'biển, đại dương', 'sea, ocean'),
  watch: w('{時計|とけい}', 'đồng hồ', 'watch, clock'),
  sound: w('{音|おと}', 'âm thanh, tiếng', 'sound'),
  shopping: w('{買|か}い{物|もの}', 'việc mua sắm', 'shopping'),
  shop: w('{買|か}い{物|もの}します', 'mua sắm, mua hàng', 'to shop, to do some shopping')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Nhà và gia đình', 'House and family'),
    words: [words.house, words.family],
    notes: [
      b(
        'Chữ 家 đứng một mình đọc là いえ (ngôi nhà), cũng có khi đọc là うち. Trong 家族 và 家内 nó đọc là か.',
        'On its own 家 is read いえ (a house), and sometimes うち. In 家族 and 家内 it is read か.'
      )
    ]
  },
  {
    title: b('Vợ', 'Wife'),
    words: [words.myWife, words.wife],
    notes: [
      b(
        'Nói về vợ mình với người ngoài thì dùng 家内 hoặc 妻 (つま). Hai từ cùng nghĩa, ngày nay 妻 được dùng nhiều hơn. Nói về vợ người khác thì dùng 奥さん.',
        "A man calls his own wife 家内 or 妻 (つま) when he talks to other people. Both mean the same, and 妻 is more common today. For someone else's wife, use 奥さん."
      )
    ]
  },
  {
    title: b('Anh trai và em trai', 'Brothers'),
    words: [
      words.olderBrother,
      words.olderBrotherOther,
      words.youngerBrother,
      words.youngerBrotherOther
    ],
    notes: [
      b(
        'Chữ 兄 đọc là あに khi nói về anh mình, đọc là にい trong お兄さん. Chữ 弟 đứng một mình hay trong 弟さん đều đọc là おとうと. Nói về em trai của người khác thì thêm さん.',
        "兄 is read あに for your own brother and にい in お兄さん. 弟 is read おとうと both on its own and in 弟さん, and さん is added for someone else's."
      )
    ]
  },
  {
    words: [words.siblings, words.threeSiblings],
    notes: [
      b(
        'Ghép lại, 兄弟 đọc là きょうだい. Từ này gồm cả chị em gái, không chỉ anh em trai. ３人兄弟 tính cả bản thân mình.',
        'Together, 兄弟 is read きょうだい. It includes sisters, not only brothers. ３人兄弟 counts yourself too.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 兄, 見 (Bài 9), 元 (Bài 14) và 先 (Bài 3) có hai nét cuối giống nhau như hai cái chân. Phía trên của 兄 là 口 (Bài 15), của 見 là 目 (Bài 15).',
    'Easy to mix up: 兄, 見 (Unit 9), 元 (Unit 14) and 先 (Unit 3) end in the same two strokes, like a pair of legs. The top of 兄 is 口 (Unit 15), the top of 見 is 目 (Unit 15).'
  ),
  b(
    '内 và 肉 (thịt, Bài 7): trong khung của 内 có một chữ 人, trong khung của 肉 có hai.',
    '内 and 肉 (meat, Unit 7): the frame of 内 holds one 人, that of 肉 holds two.'
  ),
  b(
    '族 và 旅 (Bài 11) đều có 方 (Bài 16) ở bên trái. Góc dưới bên phải của 族 có hai nét ngang.',
    '族 and 旅 (Unit 11) both have 方 (Unit 16) on the left. The bottom right of 族 has two horizontal lines.'
  ),
  b(
    '家, 安 (Bài 6), 寝 và 字 (Bài 16) có cùng một mái. Dưới mái của 安 là 女, dưới mái của 字 là 子.',
    '家, 安 (Unit 6), 寝 and 字 (Unit 16) share the same roof. Under it, 安 has 女 and 字 has 子.'
  ),
  b(
    '奥 có một khung ở trên và chữ 大 (Bài 6) ở dưới cùng.',
    '奥 has a frame on top and 大 (Unit 6) at the very bottom.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'わたしの__{家|か}{族|ぞく}__は{４人|よにん}です。{両|りょう}{親|しん}と__{弟|おとうと}__がいます。',
      meaning: b(
        'Gia đình tôi có 4 người. Tôi có bố mẹ và em trai.',
        'There are four of us in my family: my parents, my younger brother and me.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__{兄|きょう}{弟|だい}__がいますか？',
      meaning: b('Anh có anh chị em ruột không?', 'Do you have any brothers or sisters?')
    },
    {
      speaker: person('ミラー'),
      ja: 'はい、__{兄|あに}__が{１人|ひとり}います。',
      meaning: b('Có, tôi có một anh trai.', 'Yes, I have one older brother.')
    },
    {
      speaker: person('佐藤'),
      ja: '__お{兄|にい}さん__はどこに{住|す}んでいますか？',
      meaning: b('Anh trai của anh sống ở đâu?', 'Where does your brother live?')
    }
  ],
  [
    {
      ja: 'きのう、{山|やま}{田|だ}{先|せん}{生|せい}の__{家|いえ}__へ{行|い}きました。__{奥|おく}さん__がケーキを{作|つく}ってくれました。',
      meaning: b(
        'Hôm qua tôi đến nhà thầy Yamada. Vợ thầy làm bánh kem cho tôi ăn.',
        "Yesterday I went to Mr. Yamada's house. His wife made a cake for me."
      )
    }
  ],
  [
    {
      ja: '__{家|か}{内|ない}__の{誕|たん}{生|じょう}{日|び}に{花|はな}をあげました。',
      meaning: b(
        'Tôi đã tặng hoa cho vợ nhân dịp sinh nhật cô ấy.',
        'I gave my wife flowers for her birthday.'
      )
    }
  ],
  [
    {
      ja: '__{弟|おとうと}__に{自|じ}{転|てん}{車|しゃ}を{直|なお}してもらいました。',
      meaning: b(
        'Em trai tôi đã sửa xe đạp giúp tôi.',
        'My younger brother fixed my bicycle for me.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Chị gái và em gái', 'Sisters'),
    words: [
      words.olderSister,
      words.olderSisterOther,
      words.youngerSister,
      words.youngerSisterOther
    ],
    notes: [
      b(
        'Giống như 兄 và 弟: chữ 姉 đổi cách đọc (あね, おねえさん), còn 妹 vẫn là いもうと, chỉ thêm さん.',
        'As with 兄 and 弟: 姉 changes its reading (あね, おねえさん), while 妹 stays いもうと and only takes さん.'
      ),
      b(
        'Khi gọi trực tiếp chị mình thì cũng dùng お姉さん, gọi anh mình thì dùng お兄さん.',
        'When you speak to your own older sister or brother, you also say お姉さん or お兄さん.'
      )
    ]
  },
  {
    title: b('Biển và đồng hồ', 'The sea and a watch'),
    words: [words.sea, words.watch],
    notes: [
      b(
        'Chữ 海 đọc là うみ khi đứng một mình, đọc là かい trong 北海道 (Bài 18).',
        '海 is うみ on its own and かい in 北海道 (Unit 18).'
      ),
      b(
        'Chữ 時 (Bài 4) thường đọc là じ, riêng trong 時計 thì đọc là と.',
        '時 (Unit 4) is usually read じ, but in 時計 it is read と.'
      )
    ]
  },
  {
    title: b('Chữ cũ, từ mới', 'Known kanji, new words'),
    words: [words.sound, words.shopping, words.shop],
    notes: [
      b(
        'Chữ 音 đọc là おん trong 音楽 (Bài 17), đứng một mình đọc là おと: 時計の音 là tiếng đồng hồ.',
        '音 is おん in 音楽 (Unit 17) and おと on its own: 時計の音 is the sound of a clock.'
      ),
      b(
        '買い物 là 買い (mua, Bài 9) + 物 (đồ, Bài 7).',
        '買い物 is 買い (buy, Unit 9) + 物 (thing, Unit 7).'
      )
    ]
  }
];

const familyTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: người nhà tôi, người nhà người khác',
    "Summary: my family, someone else's family"
  ),
  columns: [b('Nghĩa', 'Meaning'), b('Của tôi', 'My own'), b('Của người khác', "Someone else's")],
  rows: [
    [b('bố', 'father'), { ja: '{父|ちち}' }, { ja: 'お{父|とう}さん' }],
    [b('mẹ', 'mother'), { ja: '{母|はは}' }, { ja: 'お{母|かあ}さん' }],
    [b('anh trai', 'older brother'), { ja: '{兄|あに}' }, { ja: 'お{兄|にい}さん' }],
    [b('chị gái', 'older sister'), { ja: '{姉|あね}' }, { ja: 'お{姉|ねえ}さん' }],
    [b('em trai', 'younger brother'), { ja: '{弟|おとうと}' }, { ja: '{弟|おとうと}さん' }],
    [b('em gái', 'younger sister'), { ja: '{妹|いもうと}' }, { ja: '{妹|いもうと}さん' }],
    [b('vợ', 'wife'), { ja: '{家|か}{内|ない}' }, { ja: '{奥|おく}さん' }],
    [b('chồng', 'husband'), { ja: '{主|しゅ}{人|じん}' }, { ja: 'ご{主|しゅ}{人|じん}' }]
  ],
  notes: [
    b(
      'Bốn người lớn tuổi hơn mình (bố, mẹ, anh, chị) đổi hẳn cách đọc và có thêm cả お lẫn さん. Em trai và em gái chỉ thêm さん.',
      'The four who are older than you (father, mother, older brother, older sister) change their reading and take both お and さん. A younger brother or sister only takes さん.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 姉 và 妹 đều có 女 (Bài 8) ở bên trái. Bên phải của 妹 có hai nét ngang và hai nét xiên, bên phải của 姉 có một khung ở dưới.',
    'The easiest to mix up: 姉 and 妹 both have 女 (Unit 8) on the left. On the right, 妹 has two horizontal lines and two slanted strokes, while 姉 has a frame at the bottom.'
  ),
  b(
    '妹 và 好 (Bài 7) cũng đều có 女 ở bên trái. Bên phải của 好 là 子.',
    '妹 and 好 (Unit 7) also share 女 on the left. On the right of 好 is 子.'
  ),
  b(
    '海 và 酒 (rượu, Bài 10) đều có ba nét nước ở bên trái. Bên phải của 海 là 毎 (Bài 4).',
    '海 and 酒 (alcohol, Unit 10) both have the three strokes of water on the left. On the right of 海 is 毎 (Unit 4).'
  ),
  b(
    '計, 話, 読 (Bài 9) và 語 (Bài 10) đều có 言 (Bài 16) ở bên trái. Bên phải của 計 chỉ có chữ 十 (Bài 2).',
    '計, 話, 読 (Unit 9) and 語 (Unit 10) all have 言 (Unit 16) on the left. On the right of 計 is just 十 (Unit 2).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '__{姉|あね}__は{医|い}{者|しゃ}です。__{妹|いもうと}__は{大|だい}{学|がく}{生|せい}です。',
      meaning: b(
        'Chị gái tôi là bác sĩ. Em gái tôi là sinh viên đại học.',
        'My older sister is a doctor. My younger sister is a university student.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'すてきな__{時計|とけい}__ですね。',
      meaning: b('Đồng hồ đẹp nhỉ.', "That's a lovely watch.")
    },
    {
      speaker: person('トム'),
      ja: 'ありがとうございます。{誕|たん}{生|じょう}{日|び}に__{姉|あね}__がくれました。',
      meaning: b(
        'Cảm ơn chị. Chị gái tôi tặng tôi hôm sinh nhật đấy.',
        'Thank you. My older sister gave it to me for my birthday.'
      )
    }
  ],
  [
    {
      ja: '{夏|なつ}{休|やす}みに__{妹|いもうと}__を__{海|うみ}__へ{連|つ}れて{行|い}きました。',
      meaning: b(
        'Kỳ nghỉ hè tôi đã dẫn em gái đi biển.',
        'During summer vacation I took my younger sister to the sea.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__{妹|いもうと}さん__は{何|なん}{歳|さい}ですか？',
      meaning: b('Em gái anh bao nhiêu tuổi?', 'How old is your younger sister?')
    },
    {
      speaker: person('鈴木'),
      ja: '{１８歳|じゅうはっさい}です。{来|らい}{年|ねん}、{大|だい}{学|がく}に{入|はい}ります。',
      meaning: b(
        'Em ấy 18 tuổi. Sang năm em ấy vào đại học.',
        "She's 18. She starts university next year."
      )
    }
  ],
  [
    {
      ja: 'この{古|ふる}い__{時計|とけい}__は__{音|おと}__が{大|おお}きいです。',
      meaning: b('Cái đồng hồ cũ này kêu to.', 'This old clock makes a loud sound.')
    }
  ],
  [
    {
      ja: '{友|とも}{達|だち}の__お{姉|ねえ}さん__に__{買|か}い{物|もの}__を{手|て}{伝|つだ}ってもらいました。',
      meaning: b(
        'Chị gái của một người bạn đã giúp tôi mua đồ.',
        "A friend's older sister helped me with my shopping."
      )
    }
  ]
];

/** Whose relative it is decides the word: 兄 or お兄さん, 家内 or 奥さん. */
const familyQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'キムさんの（　　）はパリで{働|はたら}いています。',
    choices: ['兄', 'お兄さん', '家内'],
    answer: 'お兄さん',
    word: words.olderBrotherOther,
    why: b(
      'Anh trai chị Kim làm việc ở Paris. Đây là anh của người khác nên dùng お兄さん.',
      "Ms. Kim's older brother works in Paris. He is someone else's brother, so use お兄さん."
    )
  },
  {
    ja: 'わたしの（　　）は{高|こう}{校|こう}で{勉|べん}{強|きょう}しています。',
    choices: ['妹', '妹さん', '奥さん'],
    answer: '妹',
    word: words.youngerSister,
    why: b(
      'Em gái tôi đang học trung học phổ thông. Đây là em của mình nên không thêm さん.',
      'My younger sister is in high school. She is your own sister, so there is no さん.'
    )
  },
  {
    ja: '{先|せん}{生|せい}の（　　）は{歌|うた}が{上手|じょうず}です。',
    choices: ['家内', '姉', '奥さん'],
    answer: '奥さん',
    word: words.wife,
    why: b(
      'Vợ thầy hát hay. 家内 chỉ dùng cho vợ của mình.',
      "The teacher's wife is a good singer. 家内 is only for your own wife."
    )
  },
  {
    ja: 'わたしと（　　）は{２０００|にせん}{年|ねん}に{結|けっ}{婚|こん}しました。',
    choices: ['家内', '奥さん', '弟さん'],
    answer: '家内',
    word: words.myWife,
    why: b(
      'Tôi và vợ kết hôn năm 2000. Đây là vợ của mình nên dùng 家内.',
      'My wife and I got married in 2000. She is your own wife, so use 家内.'
    )
  },
  {
    ja: 'トムさんの（　　）は{何|なん}{歳|さい}ですか？',
    choices: ['弟', '兄', '弟さん'],
    answer: '弟さん',
    word: words.youngerBrotherOther,
    why: b(
      'Em trai của Tom bao nhiêu tuổi? Em trai của người khác thì thêm さん.',
      "How old is Tom's younger brother? For someone else's younger brother, add さん."
    )
  }
];

const wordReadings: TaskQuestion<Bilingual>[] = [
  {
    ja: '__家族__',
    choices: ['いえぞく', 'かぞく', 'かそく'],
    answer: 'かぞく',
    word: words.family,
    why: b('Trong 家族, chữ 家 đọc là か.', 'In 家族, 家 is read か.')
  },
  {
    ja: '__お姉さん__',
    choices: ['おねえさん', 'おあねさん', 'おにいさん'],
    answer: 'おねえさん',
    word: words.olderSisterOther,
    why: b('Trong お姉さん, chữ 姉 đọc là ねえ.', 'In お姉さん, 姉 is read ねえ.')
  },
  {
    ja: '__時計__',
    choices: ['じけい', 'ときけい', 'とけい'],
    answer: 'とけい',
    word: words.watch,
    why: b('Trong 時計, chữ 時 đọc là と.', 'In 時計, 時 is read と.')
  },
  {
    ja: '__音__',
    choices: ['おと', 'おん', 'うた'],
    answer: 'おと',
    word: words.sound,
    why: b('Đứng một mình, 音 đọc là おと.', 'On its own, 音 is read おと.')
  },
  {
    ja: '__買い物__',
    choices: ['かいぶつ', 'かいもの', 'のみもの'],
    answer: 'かいもの',
    word: words.shopping,
    why: b('買い đọc là かい, 物 đọc là もの.', '買い is read かい and 物 is read もの.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{駅|えき}の{近|ちか}くに{大|おお}きい__家__があります。',
    meaning: b('Gần nhà ga có một ngôi nhà lớn.', 'There is a big house near the station.'),
    choices: ['みせ', 'へや', 'いえ'],
    answer: 'いえ',
    word: words.house
  },
  {
    ja: '__お兄さん__はお{元|げん}{気|き}ですか？',
    meaning: b('Anh trai anh/chị có khỏe không?', 'How is your older brother?'),
    choices: ['おにいさん', 'おあにさん', 'おとうさん'],
    answer: 'おにいさん',
    word: words.olderBrotherOther
  },
  {
    ja: '__家内__は{今|いま}{出|で}かけています。',
    meaning: b('Vợ tôi đang đi vắng.', 'My wife is out right now.'),
    choices: ['いえない', 'かない', 'かうち'],
    answer: 'かない',
    word: words.myWife
  },
  {
    ja: 'わたしの__兄弟__はみんな{結|けっ}{婚|こん}しています。',
    meaning: b('Anh chị em tôi đều đã kết hôn.', 'My brothers and sisters are all married.'),
    choices: ['きょうたい', 'あにおとうと', 'きょうだい'],
    answer: 'きょうだい',
    word: words.siblings
  },
  {
    ja: '__弟__は{背|せ}が{高|たか}いです。',
    meaning: b('Em trai tôi cao.', 'My younger brother is tall.'),
    choices: ['おとうと', 'おとこ', 'いもうと'],
    answer: 'おとうと',
    word: words.youngerBrother
  },
  {
    ja: '{友|とも}{達|だち}の__奥さん__は{先|せん}{生|せい}です。',
    meaning: b('Vợ của một người bạn tôi là giáo viên.', "My friend's wife is a teacher."),
    choices: ['おかあさん', 'おくさん', 'おうさん'],
    answer: 'おくさん',
    word: words.wife
  },
  {
    ja: '__姉__は{英|えい}{語|ご}を{教|おし}えています。',
    meaning: b('Chị gái tôi dạy tiếng Anh.', 'My older sister teaches English.'),
    choices: ['あに', 'はは', 'あね'],
    answer: 'あね',
    word: words.olderSister
  },
  {
    ja: '{土|ど}{曜|よう}{日|び}、デパートで__買い物します__。',
    meaning: b(
      'Thứ bảy tôi mua sắm ở cửa hàng bách hóa.',
      'On Saturday I go shopping at a department store.'
    ),
    choices: ['かいものします', 'あらいものします', 'かいぶつします'],
    answer: 'かいものします',
    word: words.shop
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'あに',
    after: '',
    choices: ['見', '元', '兄', '先'],
    answer: '兄',
    word: words.olderBrother
  },
  {
    reading: 'いもうと',
    after: '',
    choices: ['姉', '妹', '好', '味'],
    answer: '妹',
    word: words.youngerSister
  },
  {
    reading: 'うみ',
    after: '',
    choices: ['酒', '毎', '漢', '海'],
    answer: '海',
    word: words.sea
  },
  {
    reading: 'とけい',
    after: '',
    choices: ['時計', '時話', '時語', '待計'],
    answer: '時計',
    word: words.watch
  },
  {
    reading: 'かぞく',
    after: '',
    choices: ['家旅', '字族', '家族', '安族'],
    answer: '家族',
    word: words.family
  },
  {
    reading: 'おと',
    after: '',
    choices: ['暗', '音', '立', '楽'],
    answer: '音',
    word: words.sound
  }
];

const meaningChoice = {
  house: b('nhà', 'house'),
  inside: b('bên trong', 'inside'),
  clan: b('dòng họ, gia tộc', 'family, clan'),
  olderBrother: b('anh trai', 'older brother'),
  youngerBrother: b('em trai', 'younger brother'),
  deep: b('sâu bên trong, vợ', 'deep inside, wife'),
  olderSister: b('chị gái', 'older sister'),
  youngerSister: b('em gái', 'younger sister'),
  sea: b('biển', 'sea'),
  measure: b('đo, tính', 'measure, count'),
  see: b('nhìn, xem', 'see, look'),
  meat: b('thịt', 'meat'),
  travel: b('du lịch', 'travel'),
  cheap: b('rẻ', 'cheap'),
  like: b('thích', 'like'),
  talk: b('nói chuyện', 'talk'),
  every: b('mỗi', 'every'),
  alcohol: b('rượu', 'alcohol'),
  read: b('đọc', 'read'),
  big: b('to, lớn', 'big')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '妹',
    choices: [
      meaningChoice.olderSister,
      meaningChoice.youngerSister,
      meaningChoice.like,
      meaningChoice.youngerBrother
    ],
    answer: meaningChoice.youngerSister,
    word: words.youngerSister
  },
  {
    kanji: '家',
    choices: [meaningChoice.house, meaningChoice.cheap, meaningChoice.clan, meaningChoice.sea],
    answer: meaningChoice.house,
    word: words.house
  },
  {
    kanji: '内',
    choices: [meaningChoice.meat, meaningChoice.big, meaningChoice.inside, meaningChoice.house],
    answer: meaningChoice.inside,
    word: words.myWife
  },
  {
    kanji: '計',
    choices: [meaningChoice.talk, meaningChoice.read, meaningChoice.every, meaningChoice.measure],
    answer: meaningChoice.measure,
    word: words.watch
  },
  {
    kanji: '兄',
    choices: [
      meaningChoice.see,
      meaningChoice.olderBrother,
      meaningChoice.youngerBrother,
      meaningChoice.olderSister
    ],
    answer: meaningChoice.olderBrother,
    word: words.olderBrother
  },
  {
    kanji: '海',
    choices: [meaningChoice.alcohol, meaningChoice.every, meaningChoice.sea, meaningChoice.inside],
    answer: meaningChoice.sea,
    word: words.sea
  },
  {
    kanji: '族',
    choices: [meaningChoice.clan, meaningChoice.travel, meaningChoice.measure, meaningChoice.see],
    answer: meaningChoice.clan,
    word: words.family
  },
  {
    kanji: '弟',
    choices: [
      meaningChoice.olderBrother,
      meaningChoice.youngerSister,
      meaningChoice.big,
      meaningChoice.youngerBrother
    ],
    answer: meaningChoice.youngerBrother,
    word: words.youngerBrother
  },
  {
    kanji: '奥',
    choices: [meaningChoice.big, meaningChoice.deep, meaningChoice.meat, meaningChoice.clan],
    answer: meaningChoice.deep,
    word: words.wife
  },
  {
    kanji: '姉',
    choices: [
      meaningChoice.like,
      meaningChoice.youngerSister,
      meaningChoice.olderSister,
      meaningChoice.olderBrother
    ],
    answer: meaningChoice.olderSister,
    word: words.olderSister
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '家',
    hanViet: 'GIA',
    meanings: [meaningChoice.house],
    kun: ['いえ'],
    on: ['か'],
    words: [words.house, words.family, words.myWife]
  },
  {
    char: '内',
    hanViet: 'NỘI',
    meanings: [meaningChoice.inside],
    kun: [],
    on: ['ない'],
    words: [words.myWife]
  },
  {
    char: '族',
    hanViet: 'TỘC',
    meanings: [meaningChoice.clan],
    kun: [],
    on: ['ぞく'],
    words: [words.family]
  },
  {
    char: '兄',
    hanViet: 'HUYNH',
    meanings: [meaningChoice.olderBrother],
    kun: ['あに', 'にい'],
    on: ['きょう'],
    words: [words.olderBrother, words.olderBrotherOther, words.siblings]
  },
  {
    char: '弟',
    hanViet: 'ĐỆ',
    meanings: [meaningChoice.youngerBrother],
    kun: ['おとうと'],
    on: ['だい'],
    words: [words.youngerBrother, words.youngerBrotherOther, words.siblings]
  },
  {
    char: '奥',
    hanViet: 'ÁO',
    meanings: [b('sâu bên trong; vợ (của người khác)', "deep inside; wife (someone else's)")],
    kun: ['おく'],
    on: [],
    words: [words.wife]
  },
  {
    char: '姉',
    hanViet: 'TỶ',
    meanings: [meaningChoice.olderSister],
    kun: ['あね', 'ねえ'],
    on: [],
    words: [words.olderSister, words.olderSisterOther]
  },
  {
    char: '妹',
    hanViet: 'MUỘI',
    meanings: [meaningChoice.youngerSister],
    kun: ['いもうと'],
    on: [],
    words: [words.youngerSister, words.youngerSisterOther]
  },
  {
    char: '海',
    hanViet: 'HẢI',
    meanings: [meaningChoice.sea],
    kun: ['うみ'],
    on: ['かい'],
    words: [words.sea],
    extraWords: [
      w(
        '{北|ほっ}{海|かい}{道|どう}',
        'Hokkaido (đảo ở phía bắc Nhật Bản)',
        'Hokkaido (an island in the north of Japan)'
      )
    ]
  },
  {
    char: '計',
    hanViet: 'KẾ',
    meanings: [meaningChoice.measure],
    kun: [],
    on: ['けい'],
    words: [words.watch],
    extraWords: [w('{計|けい}{画|かく}', 'kế hoạch', 'plan')]
  }
];

const unit19Content: Unit19Content<Bilingual> = {
  picture: {
    familyNote: b(
      'Tiếng Nhật phân biệt anh với em trai, chị với em gái bằng những chữ riêng. Các từ trong hình là cách nói về người nhà của mình.',
      'Japanese has separate words for older and younger brothers and sisters. The words in the picture are for your own family.'
    ),
    parents: [
      {
        id: 'father',
        ja: '{父|ちち}',
        meaning: b('bố', 'father')
      },
      {
        id: 'mother',
        ja: '{母|はは}',
        meaning: b('mẹ', 'mother')
      }
    ],
    children: [
      {
        id: 'olderBrother',
        ja: '{兄|あに}',
        meaning: b('anh trai', 'older brother')
      },
      {
        id: 'olderSister',
        ja: '{姉|あね}',
        meaning: b('chị gái', 'older sister')
      },
      {
        id: 'me',
        ja: 'わたし',
        meaning: b('tôi', 'me')
      },
      {
        id: 'youngerBrother',
        ja: '{弟|おとうと}',
        meaning: b('em trai', 'younger brother')
      },
      {
        id: 'youngerSister',
        ja: '{妹|いもうと}',
        meaning: b('em gái', 'younger sister')
      }
    ],
    scenes: [
      {
        id: 'house',
        ja: '{家|いえ}',
        meaning: b('ngôi nhà', 'house')
      },
      {
        id: 'sea',
        ja: '{海|うみ}',
        meaning: b('biển', 'sea')
      },
      {
        id: 'watch',
        ja: '{時計|とけい}',
        meaning: b('đồng hồ', 'clock')
      }
    ]
  },
  partA: {
    kanji: '家内族兄弟奥',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '姉妹海計',
    groups: groupsB,
    tables: [familyTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Người nhà tôi hay người nhà người khác?', "My family or someone else's?"),
      hint: taskHint(
        'Xem người được nói đến là người nhà ai rồi chọn từ đúng.',
        'See whose relative it is, then choose the right word.',
        '19-A',
        '19-B'
      ),
      questions: familyQuestions
    },
    {
      title: b('Từ này đọc thế nào?', 'How is this word read?'),
      hint: taskHint(
        'Một chữ có thể đổi cách đọc theo từ. Chọn cách đọc của cả từ.',
        'A kanji can change its reading from word to word. Choose the reading of the whole word.',
        '19-A',
        '19-B'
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
export function getUnit19Content(locale: Locale): Unit19Content {
  return unitContentIn(unit19Content, locale);
}
