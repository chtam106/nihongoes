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
/** Unit 38: a village by the sea, factories and books, raising, losing and habits. Written for this page only. */

/** What the opening picture says. */
export type Unit38Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  coastCaption: T;
  coastNote: T;
  scenesCaption: T;
  scenes: Unit38Scene<T>[];
};

export type Unit38Content<T = string> = UnitContent<T> & { picture: Unit38Picture<T> };

export type Unit38Scene<T = string> = {
  id: 'egg' | 'raise' | 'lose' | 'walk';
  word: string;
  meaning: T;
};

const words = {
  egg: w('{卵|たまご}', 'trứng', 'egg'),
  village: w('{村|むら}', 'làng', 'village'),
  coast: w('{海|かい}{岸|がん}', 'bờ biển', 'coast, seashore'),
  factory: w('{工|こう}{場|じょう}', 'nhà máy', 'factory'),
  madeInJapan: w('{日|に}{本|ほん}{製|せい}', 'hàng Nhật, sản xuất tại Nhật Bản', 'made in Japan'),
  howManyBooks: w(
    '{何|なん}{冊|さつ}',
    'mấy quyển, bao nhiêu quyển (sách, vở, ...)',
    'how many (books, notebooks, etc.)'
  ),
  laboratory: w(
    '{研|けん}{究|きゅう}{室|しつ}',
    'phòng nghiên cứu, phòng làm việc của giáo sư',
    "laboratory, professor's office"
  ),
  visit: w(
    '{見|けん}{学|がく}します',
    'tham quan (để tìm hiểu)',
    'to visit (a place to learn about it)'
  ),
  small: w('{小|ちい}さな', 'nhỏ, bé (đứng trước danh từ)', 'small (before a noun)'),
  big: w('{大|おお}きな', 'to, lớn (đứng trước danh từ)', 'big (before a noun)'),
  firstTime: w('{初|はじ}めて', 'lần đầu tiên', 'for the first time'),
  unreasonable: w('{無|む}{理|り} [な]', 'quá sức', 'unreasonable, beyond your limits'),
  difficult: w('{難|むずか}しい', 'khó', 'difficult'),
  fast: w('{速|はや}い', 'nhanh (tốc độ)', 'fast, quick'),
  raise: w('{育|そだ}てます', 'nuôi (con), trồng (cây)', 'to raise (a child), to grow (plants)'),
  lose: w('{負|ま}けます', 'thua', 'to lose (a game)'),
  walk: w('{散|さん}{歩|ぽ}します', 'đi dạo', 'to take a walk'),
  baby: w('{赤|あか}ちゃん', 'em bé', 'baby'),
  habit: w('{習|しゅう}{慣|かん}', 'thói quen, tập quán', 'habit, custom'),
  dangerous: w('{危|あぶ}ない', 'nguy hiểm', 'dangerous'),
  continue: w('{続|つづ}けます', 'tiếp tục (làm việc gì)', 'to continue, to keep doing'),
  change: w('{変|か}えます', 'thay đổi (việc gì)', 'to change (something)')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Làng quê và bờ biển', 'The village and the coast'),
    words: [words.village, words.coast, words.egg],
    notes: [
      b(
        '村 nhỏ hơn 町 (Bài 17): 村 là làng, 町 là thị trấn.',
        '村 is smaller than 町 (Unit 17): a village, not a town.'
      ),
      b(
        'Trong 海岸, chữ 海 (Bài 19) đọc là かい, không phải うみ. 岸 là bờ (biển, sông).',
        'In 海岸, 海 (Unit 19) is read かい, not うみ. 岸 is a shore or a bank.'
      )
    ]
  },
  {
    title: b('Nhà máy và nơi nghiên cứu', 'Factories and research'),
    words: [words.factory, words.laboratory, words.visit, words.madeInJapan],
    notes: [
      b(
        'Trong 工場, chữ 場 đọc là じょう, có âm dài. Trong 場所 (địa điểm) nó đọc là ば.',
        'In 工場, 場 is read じょう, with a long vowel. In 場所 (place) it is ば.'
      ),
      b(
        '研究室 là 研究 (Bài 24) + 室 (Bài 20).',
        '研究室 is 研究 (research, Unit 24) + 室 (room, Unit 20).'
      ),
      b(
        'Trong 見学, chữ 見 đọc là けん, không phải み. Nơi đến tham quan đi với を: 工場を見学します.',
        'In 見学, 見 is read けん, not み. The place you visit takes を: 工場を見学します.'
      ),
      b(
        '製 đứng ngay sau tên nước để nói nơi sản xuất: 日本製, 中国製, ベトナム製.',
        '製 comes right after the name of a country to say where a thing was made: 日本製, 中国製, ベトナム製.'
      )
    ]
  },
  {
    title: b('Đếm sách', 'Counting books'),
    words: [words.howManyBooks],
    notes: [
      b(
        '冊 đếm sách, vở, tạp chí. Số đứng trước 冊, xem cách đọc ở bảng bên dưới.',
        '冊 counts books, notebooks and magazines. The number comes before it. The table below shows how to read them.'
      )
    ]
  },
  {
    title: b('Lớn, nhỏ và lần đầu tiên', 'Big, small and the first time'),
    words: [words.big, words.small, words.firstTime],
    notes: [
      b(
        '大きな và 小さな có nghĩa như 大きい và 小さい, nhưng chỉ đứng trước danh từ: nói 大きな木 thì được, không nói 木は大きなです.',
        '大きな and 小さな mean the same as 大きい and 小さい, but only come before a noun: 大きな木 is fine, 木は大きなです is not.'
      ),
      b(
        '初めて và 始めます (Bài 24) đều bắt đầu bằng はじめ. 初めて là "lần đầu tiên", 始めます là "bắt đầu làm".',
        '初めて and 始めます (Unit 24) both start with はじめ. 初めて is "for the first time", 始めます is "to begin".'
      )
    ]
  }
];

const booksTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: đếm sách với 冊', 'Summary: counting books with 冊'),
  columns: [
    b('Số quyển', 'Books'),
    b('Cách đọc', 'Reading'),
    b('Số quyển', 'Books'),
    b('Cách đọc', 'Reading')
  ],
  rows: [
    [b('1', '1'), { ja: 'いっさつ' }, b('6', '6'), { ja: 'ろくさつ' }],
    [b('2', '2'), { ja: 'にさつ' }, b('7', '7'), { ja: 'ななさつ' }],
    [b('3', '3'), { ja: 'さんさつ' }, b('8', '8'), { ja: 'はっさつ' }],
    [b('4', '4'), { ja: 'よんさつ' }, b('9', '9'), { ja: 'きゅうさつ' }],
    [b('5', '5'), { ja: 'ごさつ' }, b('10', '10'), { ja: 'じゅっさつ' }]
  ],
  notes: [
    b(
      'Chỉ 1, 8 và 10 có âm ngắt: いっさつ, はっさつ, じゅっさつ.',
      'Only 1, 8 and 10 have a small っ: いっさつ, はっさつ, じゅっさつ.'
    )
  ]
};

const lookAlikesA = [
  b(
    '村, 校 (Bài 5) và 机 (Bài 30) đều có 木 (cây) ở bên trái. Bên phải của 村 giống phần dưới của 寺 (Bài 37).',
    '村, 校 (Unit 5) and 机 (Unit 30) all have 木 (tree) on the left. The right side of 村 is like the bottom of 寺 (Unit 37).'
  ),
  b(
    '工 và 土 (Bài 1): nét dọc của 工 nằm giữa hai nét ngang, nét dọc của 土 nhô lên trên. 工 cũng là phần dưới của 空 (Bài 32).',
    '工 and 土 (Unit 1): the vertical line of 工 stays between the two horizontal ones, that of 土 sticks out at the top. 工 is also the bottom of 空 (Unit 32).'
  ),
  b(
    '冊, 皿 (Bài 30) và 用 (Bài 24): nét ngang của 冊 nằm ở giữa và dài ra cả hai bên, nét ngang dài của 皿 nằm ở dưới cùng. 用 có hai nét ngang ngắn nằm gọn trong khung.',
    '冊, 皿 (Unit 30) and 用 (Unit 24): the horizontal line of 冊 runs through the middle and sticks out on both sides, while the long line of 皿 is at the very bottom. 用 has two short lines that stay inside the frame.'
  ),
  b(
    'Phần trên của 岸 là 山 (Bài 1): bờ biển ở dưới chân núi.',
    'The top of 岸 is 山 (Unit 1): a shore at the foot of a mountain.'
  ),
  b(
    'Để dễ nhớ: phần dưới của 製 là 衣 (quần áo), nên hãy nghĩ đến việc cắt may, làm ra quần áo.',
    'To remember it: the bottom of 製 is 衣 (clothes), so think of cutting cloth and making clothes.'
  ),
  b(
    'Để dễ nhớ: hai nét chấm trong 卵 giống hai lòng đỏ trứng.',
    'To remember it: the two dots inside 卵 are like two egg yolks.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マリア'),
      ja: '{朝|あさ}ごはんに__{卵|たまご}__を{食|た}べますか？',
      meaning: b('Bữa sáng anh có ăn trứng không?', 'Do you have eggs for breakfast?')
    },
    {
      speaker: person('鈴木'),
      ja: 'はい。{毎|まい}{朝|あさ}{２|ふた}つ{食|た}べます。',
      meaning: b('Có. Mỗi sáng tôi ăn hai quả.', 'Yes. I have two every morning.')
    }
  ],
  [
    {
      ja: 'わたしは__{海|かい}{岸|がん}__の{近|ちか}くの__{小|ちい}さな{村|むら}__で{生|う}まれました。',
      meaning: b(
        'Tôi sinh ra ở một ngôi làng nhỏ gần bờ biển.',
        'I was born in a small village near the coast.'
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: 'その{時計|とけい}、どこの{国|くに}のですか？',
      meaning: b('Đồng hồ đó của nước nào vậy anh?', 'Where is that watch from?')
    },
    {
      speaker: person('高橋'),
      ja: '__{日|に}{本|ほん}{製|せい}__です。{父|ちち}にもらいました。',
      meaning: b('Hàng Nhật đấy. Bố tôi cho tôi.', "It's made in Japan. I got it from my father.")
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '{図|と}{書|しょ}{館|かん}で{本|ほん}を__{何|なん}{冊|さつ}__{借|か}りられますか？',
      meaning: b(
        'Ở thư viện mượn được mấy quyển sách vậy bạn?',
        'How many books can I borrow from the library?'
      )
    },
    {
      speaker: person('トム'),
      ja: '{１人|ひとり}__{５|ご}{冊|さつ}__までです。',
      meaning: b('Mỗi người mượn được tối đa năm quyển.', 'Up to five per person.')
    }
  ],
  [
    {
      ja: 'きのう__{初|はじ}めて__{自|じ}{動|どう}{車|しゃ}の{会|かい}{社|しゃ}を__{見|けん}{学|がく}しました__。とても__{大|おお}きな{工|こう}{場|じょう}__がありました。',
      meaning: b(
        'Hôm qua lần đầu tiên tôi đi tham quan một công ty ô tô. Ở đó có một nhà máy rất lớn.',
        'Yesterday I visited a car company for the first time. It had a very big factory.'
      )
    }
  ],
  [
    {
      speaker: woman('学生'),
      ja: 'ワット{先|せん}{生|せい}の__{研|けん}{究|きゅう}{室|しつ}__はどこですか？',
      meaning: b(
        'Phòng nghiên cứu của thầy Watt ở đâu vậy anh?',
        "Where is Professor Watt's office?"
      )
    },
    {
      speaker: man('係員'),
      ja: 'あの{建|たて}{物|もの}の{３階|さんがい}です。',
      meaning: b('Ở tầng ba tòa nhà kia.', "It's on the third floor of that building.")
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Khó, quá sức và nguy hiểm', 'Difficult, too much and dangerous'),
    words: [words.difficult, words.unreasonable, words.dangerous],
    notes: [
      b(
        '無 là "không có", 理 (Bài 15) là "lý lẽ": 無理な là quá mức hợp lý, quá sức. 無 cũng có trong 無料 (むりょう, miễn phí): không mất 料, tức là tiền phí. Trái nghĩa là 有料 (ゆうりょう, phải trả tiền), vì 有 (Bài 14) là "có".',
        '無 is "without" and 理 (Unit 15) is "reason", so 無理な is beyond what is reasonable. 無 is also in 無料 (むりょう, free of charge): without 料, a fee. The opposite is 有料 (ゆうりょう, not free), since 有 (Unit 14) means "to have".'
      ),
      b(
        '危 đọc là あぶ trong 危ない, đọc là き trong 危険 (Bài 33). Hai từ này nghĩa gần như nhau.',
        '危 is あぶ in 危ない and き in 危険 (Unit 33). The two words mean almost the same.'
      )
    ]
  },
  {
    title: b('Nhanh và sớm', 'Fast and early'),
    words: [words.fast],
    notes: [
      b(
        '速い và 早い (Bài 13) đều đọc là はやい. 速い nói về tốc độ (chạy nhanh), 早い nói về thời gian (dậy sớm).',
        '速い and 早い (Unit 13) are both read はやい. 速い is about speed (a fast runner), 早い is about time (an early start).'
      )
    ]
  },
  {
    title: b('Nuôi con và thi đấu', 'Raising children and playing games'),
    words: [words.baby, words.raise, words.lose],
    notes: [
      b(
        '育てます đi với を, dùng cho cả người và cây: 子どもを育てます, 花を育てます.',
        '育てます takes を and works for people and plants alike: 子どもを育てます, 花を育てます.'
      ),
      b(
        '負けます đi với に: 試合に負けます (thua trận đấu), ミラーさんに負けます (thua anh Miller). Trái nghĩa là 勝ちます (Bài 32).',
        '負けます takes に: 試合に負けます (lose a game), ミラーさんに負けます (lose to Mr. Miller). The opposite is 勝ちます (Unit 32).'
      )
    ]
  },
  {
    title: b('Thói quen', 'Habits'),
    words: [words.habit, words.walk, words.continue, words.change],
    notes: [
      b(
        'Trong 散歩, chữ 歩 (Bài 12) đọc là ぽ, không phải ある. Nơi đi dạo đi với を: 海岸を散歩します.',
        'In 散歩, 歩 (Unit 12) is read ぽ, not ある. The place you walk around takes を: 海岸を散歩します.'
      ),
      b(
        '習慣 là 習 (học, tập, Bài 11) + 慣 (quen, trong 慣れます, Bài 36): việc tập nhiều thành quen.',
        '習慣 is 習 (learn, practice, Unit 11) + 慣 (get used to, from 慣れます, Unit 36): what you practice until you are used to it.'
      )
    ]
  }
];

const pairsTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: ai đó làm và tự nó xảy ra', 'Summary: someone does it, or it happens'),
  columns: [{ ja: '〜を' }, b('Nghĩa', 'Meaning'), { ja: '〜が' }, b('Nghĩa', 'Meaning')],
  rows: [
    [
      { ja: '{続|つづ}けます' },
      b('tiếp tục làm', 'keep doing'),
      { ja: '{続|つづ}きます' },
      b('kéo dài', 'go on')
    ],
    [
      { ja: '{変|か}えます' },
      b('thay đổi việc gì', 'change it'),
      { ja: '{変|か}わります' },
      b('thay đổi, khác đi', 'change')
    ],
    [
      { ja: '{汚|よご}します' },
      b('làm bẩn', 'make dirty'),
      { ja: '{汚|よご}れます' },
      b('bị bẩn', 'get dirty')
    ]
  ],
  notes: [
    b(
      'Từ ở cột bên trái có người làm và đi với を: 習慣を変えます. Từ ở cột bên phải đi với が: 習慣が変わります.',
      'With a word on the left someone does it, and the thing takes を: 習慣を変えます. A word on the right takes が: 習慣が変わります.'
    )
  ]
};

const lookAlikesB = [
  b(
    '難 và 漢 (Bài 16): bên trái của 難 giống bên phải của 漢. Bên phải của 難 giống phần trên của 集 (Bài 24).',
    '難 and 漢 (Unit 16): the left side of 難 is like the right side of 漢. The right side of 難 is like the top of 集 (Unit 24).'
  ),
  b(
    'Phần bên trong của 速 là 束, giống bên trái của 頼 (Bài 37). Đừng nhầm với 東 (Bài 15): ở giữa 束 là 口, ở giữa 東 là 日.',
    'The inside of 速 is 束, like the left side of 頼 (Unit 37). Do not mix it up with 東 (Unit 15): the middle of 束 is 口, that of 東 is 日.'
  ),
  b(
    '負, 買 (Bài 9) và 員 (Bài 3) có phần dưới giống nhau. Chỉ khác phần trên: 員 có 口, còn 負 có hai nét giống ク.',
    '負, 買 (Unit 9) and 員 (Unit 3) have the same bottom. Only the top differs: 員 has 口, 負 has two strokes that look like ク.'
  ),
  b(
    '散 và 教 (Bài 11) có bên phải giống nhau. Phần dưới bên trái của 散 giống 月, của 教 là 子.',
    '散 and 教 (Unit 11) have the same right side. The lower left of 散 looks like 月, that of 教 is 子.'
  ),
  b(
    '無, 黒 (Bài 6) và 熱 (Bài 28) đều có bốn nét chấm ở dưới. Phía trên của 無 có bốn nét dọc.',
    '無, 黒 (Unit 6) and 熱 (Unit 28) all have four dots at the bottom. Above them, 無 has four vertical lines.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('客'),
      ja: '{花|はな}を__{育|そだ}てる__のは__{難|むずか}しい__ですか？',
      meaning: b('Trồng hoa có khó không anh?', 'Is it difficult to grow flowers?')
    },
    {
      speaker: man('店員'),
      ja: 'いいえ。{簡|かん}{単|たん}ですよ。{毎|まい}{朝|あさ}、{水|みず}をあげてください。',
      meaning: b(
        'Không, dễ lắm. Mỗi sáng chị tưới nước cho hoa nhé.',
        "No, it's easy. Just water them every morning."
      )
    }
  ],
  [
    {
      ja: '{毎|まい}{晩|ばん}、{犬|いぬ}と__{散|さん}{歩|ぽ}する__のが、わたしの__{習|しゅう}{慣|かん}__です。',
      meaning: b(
        'Mỗi tối dắt chó đi dạo là thói quen của tôi.',
        "It's my habit to take a walk with my dog every evening."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{試|し}{合|あい}はどうでしたか？',
      meaning: b('Trận đấu thế nào anh?', 'How was the game?')
    },
    {
      speaker: person('アレックス'),
      ja: '__{負|ま}けました__。{相|あい}{手|て}のチームは{走|はし}るのがとても__{速|はや}かった__です。',
      meaning: b('Thua rồi. Đội bạn chạy nhanh lắm.', 'We lost. The other team was really fast.')
    }
  ],
  [
    {
      ja: '{病|びょう}{気|き}のとき、__{無|む}{理|り}な__{運|うん}{動|どう}をするのは__{危|あぶ}ない__です。',
      meaning: b(
        'Lúc bị ốm mà vận động quá sức thì nguy hiểm.',
        "It's dangerous to exercise too hard when you're ill."
      )
    }
  ],
  [
    {
      ja: '__{赤|あか}ちゃん__が{寝|ね}ていますから、{静|しず}かに{話|はな}してください。',
      meaning: b(
        'Em bé đang ngủ nên hãy nói khẽ thôi nhé.',
        'The baby is sleeping, so please talk quietly.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '{食|しょく}{事|じ}を__{変|か}えて__から、{元|げん}{気|き}になりましたね。',
      meaning: b(
        'Từ khi thay đổi chế độ ăn, trông anh khỏe ra nhỉ.',
        "You've looked so well since you changed your diet."
      )
    },
    {
      speaker: person('田中'),
      ja: 'ええ。これからも__{続|つづ}ける__つもりです。',
      meaning: b('Vâng. Tôi định sẽ tiếp tục như vậy.', "Yes. I'm going to keep it up.")
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{天|てん}{気|き}がいい{日|ひ}に、{公|こう}{園|えん}を（　　）します。',
    choices: ['輸入', '散歩', '招待'],
    answer: '散歩',
    word: words.walk,
    why: b('Ngày đẹp trời tôi đi dạo ở công viên.', 'On nice days I take a walk in the park.')
  },
  {
    ja: 'ノートを{３|さん}（　　）{買|か}いました。',
    choices: ['冊', '台', '歳'],
    answer: '冊',
    word: w('{３|さん}{冊|さつ}', 'ba quyển', 'three (notebooks)'),
    why: b(
      'Tôi đã mua ba quyển vở. 台 đếm máy móc, xe cộ, 歳 đếm tuổi.',
      'I bought three notebooks. 台 counts machines and cars, 歳 counts years of age.'
    )
  },
  {
    ja: '{庭|にわ}で{野|や}{菜|さい}を（　　）ています。',
    choices: ['負け', '忘れ', '育て'],
    answer: '育て',
    word: w('{育|そだ}てています', 'đang trồng, đang nuôi', 'is growing, is raising'),
    why: b('Tôi trồng rau trong vườn.', 'I grow vegetables in my garden.')
  },
  {
    ja: 'この{道|みち}は{車|くるま}が{多|おお}いですから、（　　）です。',
    choices: ['危ない', '短い', '甘い'],
    answer: '危ない',
    word: words.dangerous,
    why: b(
      'Con đường này nhiều ô tô nên nguy hiểm.',
      'There are a lot of cars on this road, so it is dangerous.'
    )
  },
  {
    ja: '{大|だい}{学|がく}の（　　）で{先|せん}{生|せい}と{話|はな}しました。',
    choices: ['卵', '研究室', '赤ちゃん'],
    answer: '研究室',
    word: words.laboratory,
    why: b(
      'Tôi đã nói chuyện với thầy ở phòng nghiên cứu của trường đại học.',
      'I talked with my professor in his office at the university.'
    )
  },
  {
    ja: '{来|らい}{月|げつ}から、{会|かい}{議|ぎ}の{時|じ}{間|かん}が（　　）。',
    choices: ['変えます', '変わります', '続けます'],
    answer: '変わります',
    word: w('{変|か}わります', 'thay đổi, khác đi', 'to change (by itself)'),
    why: b(
      'Từ tháng sau giờ họp sẽ thay đổi. Có が nên dùng 変わります.',
      'The meeting time will change starting next month. With が it is 変わります.'
    )
  }
];

const oppositeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{遅|おそ}い ⇔（　　）',
    choices: ['難しい', '速い', '短い'],
    answer: '速い',
    word: words.fast,
    why: b('遅い là chậm, 速い là nhanh.', '遅い is slow, 速い is fast.')
  },
  {
    ja: '{簡|かん}{単|たん}な ⇔（　　）',
    choices: ['難しい', '無理な', '危ない'],
    answer: '難しい',
    word: words.difficult,
    why: b('簡単な là dễ, đơn giản, 難しい là khó.', '簡単な is easy, 難しい is difficult.')
  },
  {
    ja: '{勝|か}ちます ⇔（　　）',
    choices: ['続けます', '育てます', '負けます'],
    answer: '負けます',
    word: words.lose,
    why: b('勝ちます là thắng, 負けます là thua.', '勝ちます is to win, 負けます is to lose.')
  },
  {
    ja: 'やめます ⇔（　　）',
    choices: ['変えます', '続けます', '負けます'],
    answer: '続けます',
    word: words.continue,
    why: b(
      'やめます là thôi, bỏ, 続けます là tiếp tục.',
      'やめます is to stop or quit, 続けます is to continue.'
    )
  },
  {
    ja: '{大|おお}きな ⇔（　　）',
    choices: ['小さな', '無理な', '少ない'],
    answer: '小さな',
    word: words.small,
    why: b(
      '大きな là to, 小さな là nhỏ. 少ない là ít.',
      '大きな is big, 小さな is small. 少ない is few or little.'
    )
  }
];

const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{毎|まい}{朝|あさ}（　　）く{起|お}きます。',
    choices: ['速', '送', '早'],
    answer: '早',
    word: w('{早|はや}く', 'sớm', 'early'),
    why: b(
      'Mỗi sáng tôi dậy sớm. Nói về thời gian nên dùng 早.',
      'I get up early every morning. It is about time, so it is 早.'
    )
  },
  {
    ja: 'この{電|でん}{車|しゃ}は（　　）いです。{１|いち}{時|じ}{間|かん}に{３００|さんびゃく}キロ{走|はし}ります。',
    choices: ['速', '早', '送'],
    answer: '速',
    word: words.fast,
    why: b(
      'Tàu này nhanh. Nó chạy 300 km một giờ. Nói về tốc độ nên dùng 速.',
      'This train is fast. It runs at 300 km an hour. It is about speed, so it is 速.'
    )
  },
  {
    ja: '{食|た}べたあとで、お（　　）を{洗|あら}います。',
    choices: ['冊', '皿', '用'],
    answer: '皿',
    word: w('お{皿|さら}', 'cái đĩa', 'plate, dish'),
    why: b('Ăn xong tôi rửa bát đĩa.', 'After eating I wash the dishes.')
  },
  {
    ja: 'この（　　）には{学|がっ}{校|こう}がありません。',
    choices: ['机', '校', '村'],
    answer: '村',
    word: words.village,
    why: b('Làng này không có trường học.', 'There is no school in this village.')
  },
  {
    ja: '（　　）{字|じ}の{試|し}{験|けん}がありました。',
    choices: ['漢', '難', '集'],
    answer: '漢',
    word: w('{漢|かん}{字|じ}', 'chữ Hán', 'kanji'),
    why: b('Đã có một bài kiểm tra chữ Hán.', 'There was a kanji test.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '__海岸__で{写|しゃ}{真|しん}を{撮|と}りました。',
    meaning: b('Tôi đã chụp ảnh ở bờ biển.', 'I took photos on the coast.'),
    choices: ['うみぎし', 'かいがん', 'かいかん'],
    answer: 'かいがん',
    word: words.coast
  },
  {
    ja: '{兄|あに}は__工場__で{働|はたら}いています。',
    meaning: b('Anh trai tôi làm việc ở nhà máy.', 'My older brother works at a factory.'),
    choices: ['こうじょう', 'こうじょ', 'こうしょう'],
    answer: 'こうじょう',
    word: words.factory
  },
  {
    ja: '{小|しょう}{学|がっ}{校|こう}で{新|しん}{聞|ぶん}{社|しゃ}を__見学しました__。',
    meaning: b(
      'Hồi tiểu học, trường cho chúng tôi đi tham quan tòa soạn báo.',
      'In elementary school we visited a newspaper company.'
    ),
    choices: ['みがくしました', 'げんがくしました', 'けんがくしました'],
    answer: 'けんがくしました',
    word: w('{見|けん}{学|がく}しました', 'đã tham quan', 'visited')
  },
  {
    ja: '{日|に}{本|ほん}{語|ご}の{新|しん}{聞|ぶん}は__難しい__です。',
    meaning: b('Báo tiếng Nhật thì khó.', 'Japanese newspapers are difficult.'),
    choices: ['むずかしい', 'すずしい', 'ただしい'],
    answer: 'むずかしい',
    word: words.difficult
  },
  {
    ja: '{寝|ね}る{前|まえ}に{本|ほん}を{読|よ}むのはいい__習慣__です。',
    meaning: b(
      'Đọc sách trước khi ngủ là một thói quen tốt.',
      'Reading before bed is a good habit.'
    ),
    choices: ['しゅかん', 'しゅうかん', 'しゅうがん'],
    answer: 'しゅうかん',
    word: words.habit
  },
  {
    ja: '{夏|なつ}{休|やす}みに{本|ほん}を__１０冊__{読|よ}みました。',
    meaning: b(
      'Kỳ nghỉ hè tôi đã đọc mười quyển sách.',
      'I read ten books over the summer vacation.'
    ),
    choices: ['じゅうさつ', 'とおさつ', 'じゅっさつ'],
    answer: 'じゅっさつ',
    word: w('{１０冊|じゅっさつ}', 'mười quyển', 'ten (books)')
  },
  {
    ja: '{来|らい}{月|げつ}、{仕|し}{事|ごと}を__変えます__。',
    meaning: b('Tháng sau tôi đổi việc.', "I'm changing jobs next month."),
    choices: ['かえます', 'きえます', 'おぼえます'],
    answer: 'かえます',
    word: words.change
  },
  {
    ja: '__初めて__{飛|ひ}{行|こう}{機|き}に{乗|の}りました。',
    meaning: b('Lần đầu tiên tôi đi máy bay.', 'I flew on a plane for the first time.'),
    choices: ['とめて', 'はじめて', 'きめて'],
    answer: 'はじめて',
    word: words.firstTime
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'たまご',
    after: '',
    choices: ['飛', '弱', '卵', '近'],
    answer: '卵',
    word: words.egg
  },
  {
    reading: 'むり',
    after: '',
    choices: ['無理', '黒理', '無料', '熱理'],
    answer: '無理',
    word: words.unreasonable
  },
  {
    reading: 'そだ',
    after: 'てます',
    choices: ['服', '育', '朝', '前'],
    answer: '育',
    word: words.raise
  },
  {
    reading: 'ま',
    after: 'けます',
    choices: ['買', '員', '質', '負'],
    answer: '負',
    word: words.lose
  },
  {
    reading: 'さんぽ',
    after: 'します',
    choices: ['散足', '教歩', '散歩', '散走'],
    answer: '散歩',
    word: words.walk
  },
  {
    reading: 'にほんせい',
    after: '',
    choices: ['日本品', '日本製', '日本冊', '日本作'],
    answer: '日本製',
    word: words.madeInJapan
  }
];

const meaningChoice = {
  egg: b('trứng', 'egg'),
  village: b('làng', 'village'),
  shore: b('bờ (biển, sông)', 'shore, bank'),
  craft: b('làm thợ, chế tạo', 'craft, construction'),
  make: b('sản xuất', 'manufacture'),
  volume: b('quyển (đếm sách, vở)', 'counter for books'),
  nothing: b('không có', 'nothing, without'),
  difficult: b('khó', 'difficult'),
  fast: b('nhanh', 'fast'),
  raise: b('nuôi lớn', 'raise, bring up'),
  lose: b('thua', 'lose, be defeated'),
  scatter: b('rải rác, tản ra', 'scatter'),
  school: b('trường học', 'school'),
  mountain: b('núi', 'mountain'),
  soil: b('đất', 'soil, earth'),
  plate: b('cái đĩa', 'plate'),
  fly: b('bay', 'fly'),
  buy: b('mua', 'buy'),
  teach: b('dạy', 'teach'),
  black: b('màu đen', 'black'),
  hot: b('nóng', 'hot'),
  east: b('phía đông', 'east'),
  send: b('gửi', 'send'),
  clothes: b('quần áo', 'clothes'),
  gather: b('tập hợp', 'gather'),
  sky: b('bầu trời', 'sky')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '村',
    choices: [
      meaningChoice.school,
      meaningChoice.village,
      meaningChoice.shore,
      meaningChoice.plate
    ],
    answer: meaningChoice.village,
    word: words.village
  },
  {
    kanji: '無',
    choices: [
      meaningChoice.black,
      meaningChoice.hot,
      meaningChoice.difficult,
      meaningChoice.nothing
    ],
    answer: meaningChoice.nothing,
    word: words.unreasonable
  },
  {
    kanji: '岸',
    choices: [
      meaningChoice.shore,
      meaningChoice.mountain,
      meaningChoice.village,
      meaningChoice.sky
    ],
    answer: meaningChoice.shore,
    word: words.coast
  },
  {
    kanji: '速',
    choices: [meaningChoice.send, meaningChoice.east, meaningChoice.fast, meaningChoice.lose],
    answer: meaningChoice.fast,
    word: words.fast
  },
  {
    kanji: '製',
    choices: [meaningChoice.clothes, meaningChoice.make, meaningChoice.raise, meaningChoice.volume],
    answer: meaningChoice.make,
    word: words.madeInJapan
  },
  {
    kanji: '散',
    choices: [meaningChoice.teach, meaningChoice.gather, meaningChoice.scatter, meaningChoice.fast],
    answer: meaningChoice.scatter,
    word: words.walk
  },
  {
    kanji: '冊',
    choices: [meaningChoice.volume, meaningChoice.plate, meaningChoice.egg, meaningChoice.school],
    answer: meaningChoice.volume,
    word: words.howManyBooks
  },
  {
    kanji: '工',
    choices: [meaningChoice.soil, meaningChoice.sky, meaningChoice.village, meaningChoice.craft],
    answer: meaningChoice.craft,
    word: words.factory
  },
  {
    kanji: '難',
    choices: [
      meaningChoice.gather,
      meaningChoice.difficult,
      meaningChoice.nothing,
      meaningChoice.lose
    ],
    answer: meaningChoice.difficult,
    word: words.difficult
  },
  {
    kanji: '負',
    choices: [meaningChoice.lose, meaningChoice.buy, meaningChoice.send, meaningChoice.scatter],
    answer: meaningChoice.lose,
    word: words.lose
  },
  {
    kanji: '育',
    choices: [meaningChoice.clothes, meaningChoice.egg, meaningChoice.raise, meaningChoice.fly],
    answer: meaningChoice.raise,
    word: words.raise
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '卵',
    hanViet: 'NOÃN',
    meanings: [meaningChoice.egg],
    kun: ['たまご'],
    on: [],
    words: [words.egg]
  },
  {
    char: '村',
    hanViet: 'THÔN',
    meanings: [meaningChoice.village],
    kun: ['むら'],
    on: ['そん'],
    words: [words.village],
    extraWords: [w('{村|そん}{長|ちょう}', 'trưởng làng', 'village head')]
  },
  {
    char: '岸',
    hanViet: 'NGẠN',
    meanings: [meaningChoice.shore],
    kun: ['きし'],
    on: ['がん'],
    words: [words.coast],
    extraWords: [w('{岸|きし}', 'bờ (biển, sông)', 'shore, bank')]
  },
  {
    char: '工',
    hanViet: 'CÔNG',
    meanings: [meaningChoice.craft],
    kun: [],
    on: ['こう'],
    words: [words.factory],
    extraWords: [w('{工|こう}{事|じ}', 'việc thi công, công trường', 'construction work')]
  },
  {
    char: '製',
    hanViet: 'CHẾ',
    meanings: [meaningChoice.make],
    kun: [],
    on: ['せい'],
    words: [words.madeInJapan],
    extraWords: [w('{製|せい}{品|ひん}', 'sản phẩm', 'product')]
  },
  {
    char: '冊',
    hanViet: 'SÁCH',
    meanings: [meaningChoice.volume],
    kun: [],
    on: ['さつ'],
    words: [words.howManyBooks]
  },
  {
    char: '無',
    hanViet: 'VÔ',
    meanings: [meaningChoice.nothing],
    kun: [],
    on: ['む', 'ぶ'],
    words: [words.unreasonable],
    extraWords: [
      w('{無|む}{料|りょう}', 'miễn phí', 'free of charge'),
      w('{無|ぶ}{事|じ}に', 'suôn sẻ, bình an', 'safely, without trouble')
    ]
  },
  {
    char: '難',
    hanViet: 'NAN',
    meanings: [meaningChoice.difficult],
    kun: ['むずか'],
    on: ['なん'],
    words: [words.difficult],
    extraWords: [w('{困|こん}{難|なん}', 'khó khăn, gian khó', 'difficulty, hardship')]
  },
  {
    char: '速',
    hanViet: 'TỐC',
    meanings: [meaningChoice.fast],
    kun: ['はや'],
    on: [],
    words: [words.fast]
  },
  {
    char: '育',
    hanViet: 'DỤC',
    meanings: [meaningChoice.raise],
    kun: ['そだ'],
    on: ['いく'],
    words: [words.raise],
    extraWords: [w('{教|きょう}{育|いく}', 'giáo dục', 'education')]
  },
  {
    char: '負',
    hanViet: 'PHỤ',
    meanings: [meaningChoice.lose],
    kun: ['ま'],
    on: ['ぶ'],
    words: [words.lose],
    extraWords: [w('{勝|しょう}{負|ぶ}', 'việc thắng thua, trận đấu', 'match, contest')]
  },
  {
    char: '散',
    hanViet: 'TẢN',
    meanings: [meaningChoice.scatter],
    kun: [],
    on: ['さん'],
    words: [words.walk]
  }
];

const unit38Content: Unit38Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{村|むら}',
        meaning: b('làng', 'village')
      },
      {
        word: '{工|こう}{場|じょう}',
        meaning: b('nhà máy', 'factory')
      },
      {
        word: '{海|かい}{岸|がん}',
        meaning: b('bờ biển', 'coast, seashore')
      }
    ],
    coastCaption: b('Một ngôi làng bên bờ biển', 'A village on the coast'),
    coastNote: b(
      'Bên trái là ngôi làng (村) nhỏ, bên phải là nhà máy (工場) có ống khói. Dải cát ở phía trước là bờ biển (海岸).',
      'On the left is a small village (村), on the right a factory (工場) with chimneys. The strip of sand in front is the shore (海岸).'
    ),
    scenesCaption: b(
      'Trứng, trồng cây, thua cuộc và đi dạo',
      'Eggs, growing plants, losing and taking a walk'
    ),
    scenes: [
      {
        id: 'egg',
        word: '{卵|たまご}',
        meaning: b('trứng', 'egg')
      },
      {
        id: 'raise',
        word: '{育|そだ}てます',
        meaning: b('trồng, nuôi', 'to grow, to raise')
      },
      {
        id: 'lose',
        word: '{負|ま}けます',
        meaning: b('thua', 'to lose')
      },
      {
        id: 'walk',
        word: '{散|さん}{歩|ぽ}します',
        meaning: b('đi dạo', 'to take a walk')
      }
    ]
  },
  partA: {
    kanji: '卵村岸工製冊',
    groups: groupsA,
    tables: [booksTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '無難速育負散',
    groups: groupsB,
    tables: [pairsTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '38-A',
        '38-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Từ trái nghĩa', 'Opposites'),
      hint: taskHint(
        'Chọn từ trái nghĩa với từ đã cho.',
        'Choose the opposite of the word given.',
        '38-A',
        '38-B'
      ),
      questions: oppositeQuestions
    },
    {
      title: b('Các chữ nhìn hoặc đọc giống nhau', 'Kanji that look or sound alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống. Có cả chữ của các bài trước.',
        'Choose the right kanji for the blank. Some come from earlier units.',
        '38-A',
        '38-B'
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
export function getUnit38Content(locale: Locale): Unit38Content {
  return unitContentIn(unit38Content, locale);
}
