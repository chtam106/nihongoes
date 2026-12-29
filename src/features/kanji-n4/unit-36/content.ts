import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import { person } from '@/features/kanji-n5/people.ts';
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

/** Unit 36: vegetables, ships, diaries and swimming, crossing, passing, differing, getting used to. Written for this page only. */

export type Unit36Scene<T = string> = {
  id: 'diary' | 'cross' | 'differ';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit36Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  coastCaption: T;
  coastNote: T;
  scenesCaption: T;
  scenes: Unit36Scene<T>[];
};

export type Unit36Content<T = string> = UnitContent<T> & { picture: Unit36Picture<T> };

const words = {
  vegetable: w('{野|や}{菜|さい}', 'rau', 'vegetable'),
  ship: w('{船|ふね}', 'thuyền, tàu thủy', 'ship, boat'),
  diary: w('{日|にっ}{記|き}', 'nhật ký', 'diary'),
  swimming: w('{水|すい}{泳|えい}', 'bơi lội (môn thể thao)', 'swimming (the sport)'),
  swim: w('{泳|およ}ぎます', 'bơi', 'to swim'),
  atFirst: w('{初|はじ}め', 'phần đầu, lúc đầu', 'the beginning, at first'),
  music: w('{曲|きょく}', 'ca khúc, bản nhạc', 'song, piece of music'),
  feeling: w('{気|き}{持|も}ち', 'cảm xúc, tâm trạng', 'feeling, mood'),
  special: w('{特|とく}{別|べつ} [な]', 'đặc biệt', 'special'),
  cross: w(
    '{渡|わた}ります',
    'băng qua (đường, cầu, sông)',
    'to cross (a road, a bridge, a river)'
  ),
  pass: w('{過|す}ぎます', 'quá (giờ), đi qua (nơi nào đó)', 'to pass (a time, a place)'),
  differ: w('{違|ちが}います', 'khác, khác nhau', 'to be different'),
  getUsedTo: w('{慣|な}れます', 'quen (công việc, cuộc sống mới, ...)', 'to get used to'),
  surely: w('{必|かなら}ず', 'nhất định, thế nào cũng', 'without fail, be sure to'),
  putBack: w('{戻|もど}します', 'để lại chỗ cũ, trả về chỗ cũ', 'to put back')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Rau và tàu thuyền', 'Vegetables and ships'),
    words: [words.vegetable, words.ship],
    notes: [
      b('野菜 là 野 (cánh đồng) + 菜 (rau).', '野菜 is 野 (field) + 菜 (greens).'),
      b(
        '船 đi với に khi lên tàu (船に乗ります) và đi với で khi nói phương tiện (船で行きます).',
        '船 takes に when you get on (船に乗ります) and で for the means of travel (船で行きます).'
      ),
      b(
        'Trong 船便 (ふなびん, gửi bằng đường biển), chữ 船 đọc là ふな, không phải ふね.',
        'In 船便 (ふなびん, sea mail), 船 is read ふな, not ふね.'
      )
    ]
  },
  {
    title: b('Bơi lội', 'Swimming'),
    words: [words.swimming, words.swim],
    notes: [
      b(
        '泳ぎます là động từ (bơi), 水泳 là danh từ chỉ môn bơi: 水泳を習います. Trong 水泳, chữ 水 (Bài 1) đọc là すい như trong 水曜日.',
        '泳ぎます is the verb, 水泳 is the noun for the sport: 水泳を習います. In 水泳, 水 (Unit 1) is read すい, as in 水曜日.'
      )
    ]
  },
  {
    title: b('Nhật ký', 'Diaries'),
    words: [words.diary],
    notes: [
      b(
        'Trong 日記, chữ 日 đọc là にっ, có âm ngắt trước き.',
        'In 日記, 日 is read にっ, with a short stop before き.'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.music, words.feeling],
    notes: [
      b(
        'Chữ 曲 (Bài 33) đọc là ま trong 曲がります (rẽ). Đứng một mình nó đọc là きょく (bản nhạc).',
        '曲 (Unit 33) is ま in 曲がります (to turn). On its own it is read きょく (a piece of music).'
      ),
      b(
        '気持ち là 気 (Bài 14) + 持ち (từ 持ちます, Bài 17): điều mình mang trong lòng.',
        '気持ち is 気 (Unit 14) + 持ち (from 持ちます, Unit 17): what you hold in your heart.'
      )
    ]
  }
];

const kiTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cách nói có 気', 'Summary: expressions with 気'),
  columns: [b('Cách nói', 'Expression'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{気|き}をつけます' }, b('cẩn thận', 'to be careful')],
    [{ ja: '{気|き}がつきます' }, b('nhận ra, để ý thấy', 'to notice')],
    [{ ja: '{気|き}{分|ぶん}がいい' }, b('thấy trong người dễ chịu', 'to feel well')],
    [{ ja: '{気|き}{持|も}ちがいい' }, b('dễ chịu, thoải mái', 'pleasant, to feel good')],
    [{ ja: '{気|き}が{長|なが}い' }, b('kiên nhẫn', 'patient')],
    [{ ja: '{気|き}が{短|みじか}い' }, b('nóng tính', 'short-tempered')],
    [{ ja: '{人|にん}{気|き}があります' }, b('được nhiều người thích', 'to be popular')]
  ],
  notes: [
    b(
      '気 là tinh thần, tâm trạng. Người có 気 dài thì chờ được lâu, người có 気 ngắn thì dễ nổi nóng.',
      '気 is the spirit or mood. Someone with a long 気 can wait, someone with a short 気 gets angry quickly.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 野 và 理 (Bài 15). Phần 里 ở bên trái của 野 lại nằm ở bên phải của 理. Bên phải của 野 là 予 (Bài 30).',
    'Easy to mix up: 野 and 理 (Unit 15). The part 里 is on the left in 野, but on the right in 理. The right side of 野 is 予 (Unit 30).'
  ),
  b(
    '菜, 菓 (Bài 34) và 葉 (Bài 35) đều có 艹 ở trên và 木 ở dưới, chỉ khác phần giữa. Phần giữa của 菜 là một nét phẩy ngang và ba nét chấm.',
    '菜, 菓 (Unit 34) and 葉 (Unit 35) all have 艹 on top and 木 at the bottom. Only the middle differs: 菜 has a slanted line and three dots.'
  ),
  b(
    '記, 計 (Bài 19) và 話 (Bài 9) có bên trái giống nhau (言). Bên phải của 記 giống phần bên phải của 起 (Bài 9).',
    '記, 計 (Unit 19) and 話 (Unit 9) have the same left side (言). The right side of 記 is also the right part of 起 (Unit 9).'
  ),
  b(
    '泳 là 氵 (nước) và phần bên phải trông như chữ 水 (Bài 1) có thêm một chấm ở trên. Để dễ nhớ: bơi thì chỗ nào cũng thấy nước.',
    '泳 is 氵 (water) and a right side that looks like 水 (Unit 1) with a dot on top. To remember it: when you swim there is water everywhere.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('林'),
      ja: '__{野|や}{菜|さい}__が{好|す}きですか？',
      meaning: b('Anh có thích ăn rau không?', 'Do you like vegetables?')
    },
    {
      speaker: person('高橋'),
      ja: 'あまり{好|す}きじゃありません。でも、{体|からだ}にいいですから、{食|た}べるようにしています。',
      meaning: b(
        'Tôi không thích lắm. Nhưng vì tốt cho cơ thể nên tôi cố gắng ăn.',
        "Not very much. But they're good for me, so I make a point of eating them."
      )
    }
  ],
  [
    {
      ja: '__{船|ふね}__で{北|ほっ}{海|かい}{道|どう}へ{行|い}きました。{２０|にじゅう}{時|じ}{間|かん}ぐらいかかりました。',
      meaning: b(
        'Tôi đã đi tàu thủy đến Hokkaido. Mất khoảng 20 tiếng.',
        'I went to Hokkaido by ship. It took about 20 hours.'
      )
    }
  ],
  [
    {
      ja: '{日|に}{本|ほん}{語|ご}が{上手|じょうず}になるように、{毎|まい}{晩|ばん}__{日|にっ}{記|き}__を{書|か}いています。',
      meaning: b(
        'Để giỏi tiếng Nhật, mỗi tối tôi đều viết nhật ký.',
        'I write in my diary every night so that my Japanese will get better.'
      )
    }
  ],
  [
    {
      ja: '{去|きょ}{年|ねん}から__{水|すい}{泳|えい}__を{習|なら}っています。やっと{２５|にじゅうご}メートル__{泳|およ}げる__ようになりました。',
      meaning: b(
        'Tôi học bơi từ năm ngoái. Cuối cùng tôi cũng bơi được 25 mét rồi.',
        'I have been taking swimming lessons since last year. At last I can swim 25 meters.'
      )
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: 'いい__{曲|きょく}__ですね。',
      meaning: b('Bản nhạc hay nhỉ.', 'What a nice piece of music.')
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ。この__{曲|きょく}__を{聞|き}くと、__{気|き}{持|も}ち__が{明|あか}るくなります。',
      meaning: b(
        'Vâng. Cứ nghe bản nhạc này là tâm trạng tôi vui lên.',
        'Yes. Whenever I hear it, my mood gets brighter.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Lúc đầu', 'At first'),
    words: [words.atFirst],
    notes: [
      b(
        '初め và 始めます (bắt đầu làm) đều đọc là はじめ. 初 nói về thứ tự, thời gian (lúc đầu, lần đầu), 始 (Bài 24) là hành động bắt đầu.',
        '初め and 始めます (to begin something) both sound like はじめ. 初 is about order and time (at first, the first time), 始 (Unit 24) is the act of beginning.'
      )
    ]
  },
  {
    title: b('Đặc biệt', 'Special'),
    words: [words.special],
    notes: [
      b(
        '特別 là tính từ な: 特別な日 (ngày đặc biệt). Chữ 特 đã gặp ở 特急 (Bài 25).',
        '特別 is a な adjective: 特別な日 (a special day). You know 特 from 特急 (Unit 25).'
      )
    ]
  },
  {
    title: b('Băng qua và đi quá', 'Crossing and passing'),
    words: [words.cross, words.pass],
    notes: [
      b(
        'Cả hai đi với を. 渡ります là đi từ bên này sang bên kia: 橋を渡ります. 過ぎます là vượt qua một mốc giờ hoặc một nơi: ７時を過ぎました, 駅を過ぎました.',
        'Both take を. 渡ります is going from one side to the other: 橋を渡ります. 過ぎます is going past a time or a place: ７時を過ぎました, 駅を過ぎました.'
      )
    ]
  },
  {
    title: b('Khác nhau và quen với', 'Being different and getting used to'),
    words: [words.differ, words.getUsedTo],
    notes: [
      b(
        'Hai thứ khác nhau ở điểm nào thì điểm đó đi với が: サイズが違います (khác cỡ). So với cái gì thì cái đó đi với と.',
        'What differs takes が: サイズが違います (the size is different). What you compare with takes と.'
      ),
      b(
        'Điều mình đã quen đi với に: 仕事に慣れました.',
        'What you get used to takes に: 仕事に慣れました.'
      )
    ]
  },
  {
    title: b('Nhất định và để lại chỗ cũ', 'Without fail, and putting back'),
    words: [words.surely, words.putBack],
    notes: [
      b(
        'Chữ 必 đọc cả ba âm かなら, chỉ còn ず viết bằng hiragana.',
        '必 covers the three sounds かなら, and only ず is in hiragana.'
      ),
      b(
        'Để một vật về chỗ cũ thì dùng 戻します với を, còn mình tự quay lại thì dùng 戻ります (Bài 33).',
        'When you put a thing back, use 戻します with を. When you yourself go back, use 戻ります (Unit 33).'
      )
    ]
  }
];

const particleTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: động từ và trợ từ đi kèm', 'Summary: verbs and their particles'),
  columns: [b('Trợ từ', 'Particle'), b('Ví dụ', 'Example'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: 'を' }, { ja: '{橋|はし}を{渡|わた}ります' }, b('qua cầu', 'to cross a bridge')],
    [{ ja: 'を' }, { ja: '{７時|しちじ}を{過|す}ぎます' }, b('quá 7 giờ', 'to be past 7')],
    [
      { ja: 'と' },
      { ja: '{写|しゃ}{真|しん}と{違|ちが}います' },
      b('khác với ảnh', 'to be different from the photo')
    ],
    [
      { ja: 'に' },
      { ja: '{仕|し}{事|ごと}に{慣|な}れます' },
      b('quen với công việc', 'to get used to a job')
    ],
    [
      { ja: 'を・に' },
      { ja: '{本|ほん}を{棚|たな}に{戻|もど}します' },
      b('để sách lại lên kệ', 'to put a book back on the shelf')
    ]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 過, 違, 週 (Bài 5) và 通 (Bài 28) đều có phần 辶 (đi) ở bên trái và bên dưới. Phần trong của 過 có hai khung chồng lên nhau, phần trong của 違 có 口 ở giữa.',
    'The easiest to mix up: 過, 違, 週 (Unit 5) and 通 (Unit 28) all have 辶 (movement) on the left and below. Inside, 過 has two frames, one on top of the other, and 違 has 口 in the middle.'
  ),
  b(
    '渡 là chữ 度 (Bài 17) thêm 氵 (nước). Để dễ nhớ: băng qua chỗ có nước.',
    '渡 is 度 (Unit 17) with 氵 (water). To remember it: you cross over water.'
  ),
  b(
    '必 trông như chữ 心 (trái tim, Bài 28) có một nét phẩy dài cắt ngang.',
    '必 looks like 心 (heart, Unit 28) with a long slanted stroke through it.'
  ),
  b(
    '別 và 利 (Bài 14) có bên phải giống nhau (刂, con dao). Để dễ nhớ: lấy dao tách ra thành phần riêng.',
    '別 and 利 (Unit 14) have the same right side (刂, a knife). To remember it: a knife cuts things apart.'
  ),
  b(
    '慣 và 質 (Bài 34) đều có phần 貝: ở 慣 nằm dưới bên phải, ở 質 chiếm cả phần dưới. Bên trái của 慣 là 忄, một dạng hẹp của 心. Để dễ nhớ: quen rồi thì trong lòng thấy yên.',
    '慣 and 質 (Unit 34) share the part 貝. The left of 慣 is 忄, a narrow form of 心. To remember it: once you are used to something, your heart is calm.'
  ),
  b(
    '初 và 社 (Bài 3): bên trái của 初 có nhiều hơn bên trái của 社 một nét. Bên phải của 初 là 刀, giống bên phải của 切 (Bài 11).',
    '初 and 社 (Unit 3): the left of 初 has one more stroke than the left of 社. The right side of 初 is 刀, as in 切 (Unit 11).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マリア'),
      ja: 'きれいなケーキですね。{今日|きょう}は__{特|とく}{別|べつ}な__{日|ひ}ですか？',
      meaning: b(
        'Bánh kem đẹp quá. Hôm nay là ngày đặc biệt hả anh?',
        'What a pretty cake. Is today a special day?'
      )
    },
    {
      speaker: person('山田'),
      ja: 'ええ。{娘|むすめ}の{誕|たん}{生|じょう}{日|び}なんです。',
      meaning: b('Vâng. Sinh nhật con gái tôi đấy.', "Yes. It's my daughter's birthday.")
    }
  ],
  [
    {
      ja: '{信|しん}{号|ごう}が{赤|あか}のとき、{道|みち}を__{渡|わた}って__はいけません。',
      meaning: b(
        'Không được qua đường khi đèn đỏ.',
        'You must not cross the street when the light is red.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'もう{１２|じゅうに}{時|じ}を__{過|す}ぎました__ね。',
      meaning: b('Quá 12 giờ rồi anh nhỉ.', "It's already past 12, isn't it?")
    },
    {
      speaker: person('鈴木'),
      ja: 'じゃ、{昼|ひる}ごはんを{食|た}べに{行|い}きましょう。',
      meaning: b('Vậy mình đi ăn trưa đi.', "Then let's go and have lunch.")
    }
  ],
  [
    {
      ja: '{兄|あに}とわたしは、{好|す}きな{食|た}べ{物|もの}が__{違|ちが}います__。',
      meaning: b(
        'Anh trai tôi và tôi thích những món ăn khác nhau.',
        'My older brother and I like different foods.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{新|あたら}しい{仕|し}{事|ごと}はどうですか？',
      meaning: b('Công việc mới thế nào anh?', 'How is your new job?')
    },
    {
      speaker: person('田中'),
      ja: '__{初|はじ}め__は{大|たい}{変|へん}でしたが、やっと__{慣|な}れました__。',
      meaning: b(
        'Lúc đầu thì vất vả, nhưng cuối cùng tôi cũng quen rồi.',
        "It was hard at first, but I've finally gotten used to it."
      )
    }
  ],
  [
    {
      ja: 'はさみを{使|つか}ったら、__{必|かなら}ず__{引|ひ}き{出|だ}しに__{戻|もど}して__ください。',
      meaning: b(
        'Dùng kéo xong thì nhất định phải để lại vào ngăn kéo nhé.',
        'When you have used the scissors, be sure to put them back in the drawer.'
      )
    }
  ]
];

/** The choices share a part: 氵, 辶, 心, 刀 or 貝. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{夏|なつ}{休|やす}みに{海|うみ}で（　　）ぎました。',
    choices: ['洗', '泳', '浴'],
    answer: '泳',
    word: words.swim,
    why: b('Kỳ nghỉ hè tôi đã bơi ở biển.', 'I swam in the sea during the summer vacation.')
  },
  {
    ja: '{長|なが}い{橋|はし}を（　　）ります。',
    choices: ['渡', '度', '港'],
    answer: '渡',
    word: words.cross,
    why: b('Tôi đi qua cây cầu dài.', 'I cross a long bridge.')
  },
  {
    ja: '{急|いそ}ぎましょう。もう{３|さん}{時|じ}を（　　）ぎましたよ。',
    choices: ['違', '通', '過'],
    answer: '過',
    word: words.pass,
    why: b('Nhanh lên nào. Quá 3 giờ rồi đấy.', "Let's hurry. It's already past 3.")
  },
  {
    ja: '{着|つ}いたら、（　　）ず{電|でん}{話|わ}してください。',
    choices: ['心', '必', '思'],
    answer: '必',
    word: words.surely,
    why: b('Đến nơi thì nhất định phải gọi điện nhé.', 'Be sure to call me when you arrive.')
  },
  {
    ja: '（　　）めは{下手|へた}でしたが、{上手|じょうず}になりました。',
    choices: ['社', '切', '初'],
    answer: '初',
    word: words.atFirst,
    why: b('Lúc đầu tôi kém nhưng rồi đã giỏi lên.', 'I was bad at it at first, but I got better.')
  },
  {
    ja: '{日|に}{本|ほん}の{生|せい}{活|かつ}に（　　）れました。',
    choices: ['慣', '質', '買'],
    answer: '慣',
    word: words.getUsedTo,
    why: b('Tôi đã quen với cuộc sống ở Nhật.', "I've gotten used to life in Japan.")
  }
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '「{橋|はし}」と「はし」は{意|い}{味|み}が（　　）。',
    choices: ['過ぎます', '違います', '渡ります'],
    answer: '違います',
    word: words.differ,
    why: b(
      '橋 (cây cầu) và はし (đôi đũa) khác nghĩa.',
      '橋 (bridge) and はし (chopsticks) have different meanings.'
    )
  },
  {
    ja: 'お{正|しょう}{月|がつ}には、いつも（　　）{料|りょう}{理|り}を{作|つく}ります。',
    choices: ['特別な', '親切な', '元気な'],
    answer: '特別な',
    word: w('{特|とく}{別|べつ}な', 'đặc biệt (đứng trước danh từ)', 'special (before a noun)'),
    why: b(
      'Năm mới nào tôi cũng nấu những món đặc biệt.',
      "I always make special dishes for New Year's."
    )
  },
  {
    ja: '{読|よ}んだ{本|ほん}を{本|ほん}{棚|だな}に（　　）ください。',
    choices: ['戻って', '慣れて', '戻して'],
    answer: '戻して',
    word: w(
      '{戻|もど}して',
      'để lại chỗ cũ (dạng て của 戻します)',
      'put back (て form of 戻します)'
    ),
    why: b(
      'Hãy để sách đã đọc lại lên giá sách. Có を nên dùng 戻します.',
      'Please put the books you have read back on the shelf. With を it is 戻します.'
    )
  },
  {
    ja: '{港|みなと}から（　　）に{乗|の}って、{島|しま}へ{行|い}きます。',
    choices: ['曲', '船', '野菜'],
    answer: '船',
    word: words.ship,
    why: b('Từ bến cảng tôi lên tàu đi ra đảo.', 'I take a ship from the harbor to the island.')
  },
  {
    ja: 'ピアノで{好|す}きな（　　）を{弾|ひ}きます。',
    choices: ['日記', '船', '曲'],
    answer: '曲',
    word: words.music,
    why: b('Tôi chơi bản nhạc mình thích bằng đàn piano.', 'I play a piece I like on the piano.')
  },
  {
    ja: '{体|からだ}にいいですから、（　　）をたくさん{食|た}べます。',
    choices: ['野菜', '水泳', '曲'],
    answer: '野菜',
    word: words.vegetable,
    why: b(
      'Tôi ăn nhiều rau vì tốt cho cơ thể.',
      'I eat a lot of vegetables because they are good for you.'
    )
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{朝|あさ}の{散|さん}{歩|ぽ}は__気持ち__がいいです。',
    choices: ['けもち', 'きもち', 'きまち'],
    answer: 'きもち',
    word: words.feeling,
    why: b('Đi dạo buổi sáng rất dễ chịu.', 'A morning walk feels good.')
  },
  {
    ja: 'この{歌|か}{手|しゅ}は{学|がく}{生|せい}に__人気__があります。',
    choices: ['にんき', 'じんき', 'ひとき'],
    answer: 'にんき',
    word: w('{人|にん}{気|き}', 'sự yêu thích của nhiều người', 'popularity'),
    why: b('Ca sĩ này được sinh viên yêu thích.', 'This singer is popular with students.')
  },
  {
    ja: '{荷|に}{物|もつ}を__船便__で{送|おく}りました。',
    choices: ['ふねびん', 'ふなべん', 'ふなびん'],
    answer: 'ふなびん',
    word: w('{船|ふな}{便|びん}', 'đường biển (cách gửi thư, bưu kiện)', 'sea mail'),
    why: b(
      'Tôi đã gửi hành lý bằng đường biển. Trong từ này 船 đọc là ふな.',
      'I sent my things by sea mail. In this word 船 is read ふな.'
    )
  },
  {
    ja: '{長|なが}い{時|じ}{間|かん}バスに{乗|の}って、__気分__が{悪|わる}くなりました。',
    choices: ['きふん', 'きぶん', 'げんき'],
    answer: 'きぶん',
    word: w('{気|き}{分|ぶん}', 'cảm giác trong người', 'how one feels'),
    why: b(
      'Tôi đi xe buýt lâu nên thấy khó chịu trong người.',
      'I was on the bus for a long time and began to feel sick.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{川|かわ}で__泳ぎます__。',
    meaning: b('Tôi bơi ở sông.', 'I swim in the river.'),
    choices: ['およぎます', 'いそぎます', 'さわぎます'],
    answer: 'およぎます',
    word: words.swim
  },
  {
    ja: 'この{映|えい}{画|が}は、__初め__はおもしろくないです。',
    meaning: b('Phim này lúc đầu không hay.', "This movie isn't interesting at the beginning."),
    choices: ['しょめ', 'はしめ', 'はじめ'],
    answer: 'はじめ',
    word: words.atFirst
  },
  {
    ja: '{今|こん}{週|しゅう}は__特別な__{番|ばん}{組|ぐみ}があります。',
    meaning: b('Tuần này có một chương trình đặc biệt.', 'There is a special program this week.'),
    choices: ['とくべつな', 'どくべつな', 'とくべちな'],
    answer: 'とくべつな',
    word: w('{特|とく}{別|べつ}な', 'đặc biệt (đứng trước danh từ)', 'special (before a noun)')
  },
  {
    ja: '{駅|えき}の{前|まえ}で{道|みち}を__渡ります__。',
    meaning: b('Tôi qua đường ở trước nhà ga.', 'I cross the street in front of the station.'),
    choices: ['まがります', 'わたります', 'とまります'],
    answer: 'わたります',
    word: words.cross
  },
  {
    ja: '{電|でん}{車|しゃ}が{京|きょう}{都|と}を__過ぎました__。',
    meaning: b('Tàu đã đi qua Kyoto.', 'The train has passed Kyoto.'),
    choices: ['かぎました', 'つぎました', 'すぎました'],
    answer: 'すぎました',
    word: w('{過|す}ぎました', 'đã qua, đã quá', 'passed')
  },
  {
    ja: '{早|はや}く{起|お}きることに__慣れました__。',
    meaning: b('Tôi đã quen với việc dậy sớm.', "I've gotten used to getting up early."),
    choices: ['なれました', 'かれました', 'たれました'],
    answer: 'なれました',
    word: w('{慣|な}れました', 'đã quen', 'got used to')
  },
  {
    ja: 'この__曲__は{有|ゆう}{名|めい}です。',
    meaning: b('Bản nhạc này nổi tiếng.', 'This piece of music is famous.'),
    choices: ['きょう', 'きょく', 'こく'],
    answer: 'きょく',
    word: words.music
  },
  {
    ja: '{約|やく}{束|そく}は__必ず__{守|まも}ります。',
    meaning: b('Tôi nhất định giữ lời hứa.', 'I always keep my promises.'),
    choices: ['かならず', 'まいず', 'こころず'],
    answer: 'かならず',
    word: words.surely
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'やさい',
    after: '',
    choices: ['理菜', '野葉', '野菜', '野菓'],
    answer: '野菜',
    word: words.vegetable
  },
  {
    reading: 'にっき',
    after: '',
    choices: ['日記', '日計', '目記', '日起'],
    answer: '日記',
    word: words.diary
  },
  {
    reading: 'ちが',
    after: 'います',
    choices: ['過', '週', '達', '違'],
    answer: '違',
    word: words.differ
  },
  {
    reading: 'もど',
    after: 'します',
    choices: ['所', '戻', '屋', '席'],
    answer: '戻',
    word: words.putBack
  },
  {
    reading: 'すいえい',
    after: '',
    choices: ['水海', '木泳', '水泳', '水浴'],
    answer: '水泳',
    word: words.swimming
  },
  {
    reading: 'ふね',
    after: '',
    choices: ['船', '服', '飯', '館'],
    answer: '船',
    word: words.ship
  }
];

const meaningChoice = {
  field: b('cánh đồng', 'field, open land'),
  vegetable: b('rau', 'greens, vegetable'),
  ship: b('thuyền, tàu', 'ship'),
  record: b('ghi chép', 'to write down, record'),
  swim: b('bơi', 'to swim'),
  first: b('lúc đầu, lần đầu', 'first, beginning'),
  separate: b('riêng, khác', 'separate, another'),
  cross: b('băng qua', 'to cross'),
  exceed: b('quá, vượt qua', 'to pass, to exceed'),
  differ: b('khác nhau', 'to differ'),
  used: b('quen', 'to get used to'),
  surely: b('nhất định', 'without fail'),
  heart: b('trái tim, tấm lòng', 'heart, mind'),
  reason: b('lý lẽ', 'reason, logic'),
  leaf: b('lá cây', 'leaf'),
  sweets: b('bánh kẹo', 'sweets'),
  count: b('đo, tính', 'to measure, to plan'),
  speak: b('nói chuyện', 'to talk'),
  sea: b('biển', 'sea'),
  harbor: b('bến cảng', 'harbor'),
  cut: b('cắt', 'to cut'),
  degree: b('độ, lần', 'degree, time'),
  week: b('tuần', 'week'),
  buy: b('mua', 'to buy'),
  think: b('nghĩ', 'to think'),
  clothes: b('quần áo', 'clothes')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '菜',
    choices: [
      meaningChoice.leaf,
      meaningChoice.vegetable,
      meaningChoice.sweets,
      meaningChoice.field
    ],
    answer: meaningChoice.vegetable,
    word: words.vegetable
  },
  {
    kanji: '船',
    choices: [meaningChoice.clothes, meaningChoice.harbor, meaningChoice.ship, meaningChoice.cross],
    answer: meaningChoice.ship,
    word: words.ship
  },
  {
    kanji: '記',
    choices: [meaningChoice.record, meaningChoice.count, meaningChoice.speak, meaningChoice.think],
    answer: meaningChoice.record,
    word: words.diary
  },
  {
    kanji: '泳',
    choices: [meaningChoice.sea, meaningChoice.cross, meaningChoice.harbor, meaningChoice.swim],
    answer: meaningChoice.swim,
    word: words.swim
  },
  {
    kanji: '初',
    choices: [meaningChoice.cut, meaningChoice.first, meaningChoice.clothes, meaningChoice.surely],
    answer: meaningChoice.first,
    word: words.atFirst
  },
  {
    kanji: '別',
    choices: [meaningChoice.separate, meaningChoice.used, meaningChoice.record, meaningChoice.week],
    answer: meaningChoice.separate,
    word: words.special
  },
  {
    kanji: '渡',
    choices: [meaningChoice.degree, meaningChoice.swim, meaningChoice.cross, meaningChoice.sea],
    answer: meaningChoice.cross,
    word: words.cross
  },
  {
    kanji: '過',
    choices: [meaningChoice.week, meaningChoice.differ, meaningChoice.first, meaningChoice.exceed],
    answer: meaningChoice.exceed,
    word: words.pass
  },
  {
    kanji: '違',
    choices: [meaningChoice.differ, meaningChoice.exceed, meaningChoice.week, meaningChoice.buy],
    answer: meaningChoice.differ,
    word: words.differ
  },
  {
    kanji: '慣',
    choices: [meaningChoice.buy, meaningChoice.heart, meaningChoice.used, meaningChoice.reason],
    answer: meaningChoice.used,
    word: words.getUsedTo
  },
  {
    kanji: '必',
    choices: [
      meaningChoice.heart,
      meaningChoice.surely,
      meaningChoice.think,
      meaningChoice.separate
    ],
    answer: meaningChoice.surely,
    word: words.surely
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '野',
    hanViet: 'DÃ',
    meanings: [meaningChoice.field],
    kun: [],
    on: ['や'],
    words: [words.vegetable],
    extraWords: [w('{野|や}{球|きゅう}', 'bóng chày', 'baseball')]
  },
  {
    char: '菜',
    hanViet: 'THÁI',
    meanings: [meaningChoice.vegetable],
    kun: [],
    on: ['さい'],
    words: [words.vegetable],
    extraWords: [w('{山|さん}{菜|さい}', 'rau rừng', 'edible wild plants')]
  },
  {
    char: '船',
    hanViet: 'THUYỀN',
    meanings: [meaningChoice.ship],
    kun: ['ふね', 'ふな'],
    on: ['せん'],
    words: [words.ship],
    extraWords: [
      w('{船|ふな}{便|びん}', 'đường biển (cách gửi thư, bưu kiện)', 'sea mail'),
      w('{船|せん}{長|ちょう}', 'thuyền trưởng', 'captain of a ship')
    ]
  },
  {
    char: '記',
    hanViet: 'KÝ',
    meanings: [meaningChoice.record],
    kun: [],
    on: ['き'],
    words: [words.diary],
    extraWords: [
      w('{記|き}{者|しゃ}', 'phóng viên', 'journalist'),
      w('{暗|あん}{記|き}します', 'học thuộc lòng', 'to learn by heart')
    ]
  },
  {
    char: '泳',
    hanViet: 'VỊNH',
    meanings: [meaningChoice.swim],
    kun: ['およ'],
    on: ['えい'],
    words: [words.swimming, words.swim]
  },
  {
    char: '初',
    hanViet: 'SƠ',
    meanings: [meaningChoice.first],
    kun: ['はじ'],
    on: ['しょ'],
    words: [words.atFirst],
    extraWords: [
      w('{初|はじ}めて', 'lần đầu tiên', 'for the first time'),
      w('{最|さい}{初|しょ}に', 'đầu tiên, trước tiên', 'first of all')
    ]
  },
  {
    char: '別',
    hanViet: 'BIỆT',
    meanings: [meaningChoice.separate],
    kun: [],
    on: ['べつ'],
    words: [words.special],
    extraWords: [
      w('{別|べつ}の', 'khác (đứng trước danh từ)', 'another (before a noun)'),
      w('{別|べつ}{々|べつ}に', 'riêng ra, tính riêng từng người', 'separately')
    ]
  },
  {
    char: '渡',
    hanViet: 'ĐỘ',
    meanings: [meaningChoice.cross],
    kun: ['わた'],
    on: [],
    words: [words.cross]
  },
  {
    char: '過',
    hanViet: 'QUÁ',
    meanings: [meaningChoice.exceed],
    kun: ['す'],
    on: ['か'],
    words: [words.pass],
    extraWords: [w('{過|か}{去|こ}', 'quá khứ', 'the past')]
  },
  {
    char: '違',
    hanViet: 'VI',
    meanings: [meaningChoice.differ],
    kun: ['ちが'],
    on: [],
    words: [words.differ],
    extraWords: [w('{間|ま}{違|ちが}い', 'lỗi, chỗ sai', 'mistake')]
  },
  {
    char: '慣',
    hanViet: 'QUÁN',
    meanings: [meaningChoice.used],
    kun: ['な'],
    on: ['かん'],
    words: [words.getUsedTo],
    extraWords: [w('{習|しゅう}{慣|かん}', 'thói quen, tập quán', 'habit, custom')]
  },
  {
    char: '必',
    hanViet: 'TẤT',
    meanings: [meaningChoice.surely],
    kun: ['かなら'],
    on: ['ひつ'],
    words: [words.surely],
    extraWords: [w('{必|ひつ}{要|よう} [な]', 'cần thiết', 'necessary')]
  }
];

const unit36Content: Unit36Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{船|ふね}',
        meaning: b('thuyền, tàu thủy', 'ship, boat')
      },
      {
        word: '{泳|およ}ぎます',
        meaning: b('bơi', 'to swim')
      },
      {
        word: '{野|や}{菜|さい}',
        meaning: b('rau', 'vegetable')
      }
    ],
    coastCaption: b('Một ngày ở bờ biển', 'A day by the sea'),
    coastNote: b(
      'Ngoài biển có một con tàu (船), gần bờ có người đang bơi (泳ぎます). Trên đất liền là ruộng rau (野菜).',
      'There is a ship (船) out at sea and someone is swimming (泳ぎます) near the shore. On land there is a vegetable garden (野菜).'
    ),
    scenesCaption: b(
      'Nhật ký, qua đường và khác nhau',
      'A diary, crossing a street and being different'
    ),
    scenes: [
      {
        id: 'diary',
        word: '{日|にっ}{記|き}',
        meaning: b('nhật ký', 'diary')
      },
      {
        id: 'cross',
        word: '{渡|わた}ります',
        meaning: b('băng qua', 'to cross')
      },
      {
        id: 'differ',
        word: '{違|ちが}います',
        meaning: b('khác nhau', 'to be different')
      }
    ]
  },
  partA: {
    kanji: '野菜船記泳',
    groups: groupsA,
    tables: [kiTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '初別渡過違慣必',
    groups: groupsB,
    tables: [particleTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '36-A',
        '36-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu, để ý trợ từ đứng trước chỗ trống.',
        'Choose the word that fits the sentence, and watch the particle before the blank.',
        '36-A',
        '36-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Từ này đọc thế nào?', 'How do you read it?'),
      hint: taskHint(
        'Chữ quen nhưng cách đọc thay đổi theo từ.',
        'You know the kanji, but the reading changes with the word.',
        '36-A'
      ),
      questions: readingQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit36Content(locale: Locale): Unit36Content {
  return unitContentIn(unit36Content, locale);
}
