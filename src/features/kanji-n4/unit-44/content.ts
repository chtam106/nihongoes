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

/** Unit 44: head, hair and medicine, thick and thin, crying and laughing, clean air and safety. Written for this page only. */

/** What the opening picture says. */
export type Unit44Picture<T = string> = {
  patientCaption: T;
  /** The words of the drawing, listed under it. */
  words: { word: string; meaning: T }[];
  patientNote: T;
  pairsCaption: T;
  pairs: {
    id: 'books' | 'ropes' | 'faces';
    left: { word: string; meaning: T };
    right: { word: string; meaning: T };
  }[];
  scenesCaption: T;
  scenes: { id: 'break' | 'western' | 'quiet'; word: string; meaning: T }[];
};

export type Unit44Content<T = string> = UnitContent<T> & { picture: Unit44Picture<T> };

const words = {
  head: w('{頭|あたま}', 'đầu (bộ phận cơ thể)', 'head'),
  hair: w('{髪|かみ}', 'tóc', 'hair (on the head)'),
  medicine: w('{薬|くすり}', 'thuốc (chữa bệnh)', 'medicine'),
  painful: w('{痛|いた}い', 'đau', 'painful, to hurt'),
  heal: w('{治|なお}ります', 'khỏi (bệnh)', 'to get well, to heal'),
  sleep: w('{眠|ねむ}ります', 'ngủ, chìm vào giấc ngủ', 'to sleep, to fall asleep'),
  westernFood: w('{洋|よう}{食|しょく}', 'món ăn kiểu Tây', 'Western food'),
  thick: w('{厚|あつ}い', 'dày (sách, vải, ...)', 'thick (a book, cloth, ...)'),
  thin: w('{薄|うす}い', 'mỏng; nhạt, loãng', 'thin; weak (coffee), light (a color)'),
  fat: w('{太|ふと}い', 'to, đậm (nét, sợi dây, thân cây, ...)', 'thick (a line, a rope, a tree)'),
  quiet: w('{静|しず}か [な]', 'yên tĩnh', 'quiet'),
  cry: w('{泣|な}きます', 'khóc', 'to cry'),
  laugh: w('{笑|わら}います', 'cười', 'to laugh, to smile'),
  break: w(
    '{割|わ}れます',
    'vỡ (cốc, đĩa, cửa kính, ...)',
    'to break (a cup, a plate, a window, ...)'
  ),
  times: w('〜{倍|ばい}', 'gấp ~ lần', '~ times as much'),
  air: w('{空|くう}{気|き}', 'không khí', 'air'),
  safe: w('{安|あん}{全|ぜん} [な]', 'an toàn', 'safe'),
  happen: w(
    '{起|お}きます',
    'xảy ra (tai nạn, động đất, ...)',
    'to happen (an accident, an earthquake, ...)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Khi bị ốm', 'When you are ill'),
    words: [words.head, words.painful, words.medicine, words.heal, words.sleep],
    notes: [
      b(
        'Chỗ đau đi với が: 頭が痛いです (đau đầu), 歯が痛いです (đau răng). Uống thuốc thì dùng 飲みます: 薬を飲みます.',
        'The part that hurts takes が: 頭が痛いです (I have a headache), 歯が痛いです (I have a toothache). In Japanese you "drink" medicine: 薬を飲みます.'
      ),
      b(
        'なおります viết bằng 治 (Bài 42) khi nói về bệnh, viết bằng 直 (Bài 41) khi nói về đồ hỏng: かぜが治ります, 時計が直ります.',
        'なおります is written with 治 (Unit 42) for an illness and with 直 (Unit 41) for a broken thing: かぜが治ります, 時計が直ります.'
      ),
      b(
        '寝ます (Bài 16) là đi ngủ, nằm xuống giường. 眠ります là ngủ, chìm vào giấc ngủ. Nằm mà không ngủ được là 眠れません.',
        '寝ます (Unit 16) is to go to bed. 眠ります is to sleep, to fall asleep. When you are in bed but cannot sleep, that is 眠れません.'
      )
    ]
  },
  {
    title: b('Tóc và món Tây', 'Hair and Western food'),
    words: [words.hair, words.westernFood],
    notes: [
      b(
        '髪 (tóc), 紙 (giấy, Bài 10) và 神 (thần, Bài 31) đều đọc là かみ. Khi đọc phải nhìn chữ và cả câu.',
        '髪 (hair), 紙 (paper, Unit 10) and 神 (god, Unit 31) are all read かみ. The kanji and the sentence tell you which one it is.'
      ),
      b(
        '洋 là đại dương, rồi chỉ những gì đến từ phương Tây: 洋食 là món Tây. Món Nhật là 和食 (わしょく).',
        '洋 is the ocean, and from there what comes from the West: 洋食 is Western food. Japanese food is 和食 (わしょく).'
      )
    ]
  },
  {
    title: b('Dày và mỏng', 'Thick and thin'),
    words: [words.thick, words.thin],
    notes: [
      b(
        '薄い còn dùng cho vị nhạt và màu nhạt: コーヒーが薄いです (cà phê loãng). Trái nghĩa khi đó là 濃い (こい, đậm).',
        '薄い is also for a weak taste or a light color: コーヒーが薄いです (the coffee is weak). Its opposite is then 濃い (こい, strong, dark).'
      )
    ]
  }
];

const atsuiTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: ba chữ cùng đọc là あつい', 'Summary: three kanji read あつい'),
  columns: [b('Từ', 'Word'), b('Nghĩa', 'Meaning'), b('Ví dụ', 'Example')],
  rows: [
    [{ ja: '{暑|あつ}い' }, b('nóng (thời tiết)', 'hot (weather)'), { ja: '{暑|あつ}い{夏|なつ}' }],
    [{ ja: '{熱|あつ}い' }, b('nóng (đồ vật)', 'hot (a thing)'), { ja: '{熱|あつ}いお{茶|ちゃ}' }],
    [{ ja: '{厚|あつ}い' }, b('dày', 'thick'), { ja: '{厚|あつ}い{本|ほん}' }]
  ],
  notes: [
    b('暑い là của Bài 43, 熱い là của Bài 28.', '暑い is from Unit 43 and 熱い from Unit 28.')
  ]
};

const lookAlikesA = [
  b(
    '頭, 顔 (Bài 31) và 題 (Bài 24) đều có 頁. Bên trái của 頭 là 豆 (hạt đậu).',
    '頭, 顔 (Unit 31) and 題 (Unit 24) all have 頁. The left side of 頭 is 豆 (a bean).'
  ),
  b(
    '薬 là 楽 (Bài 17) thêm ba nét cỏ ở trên. Để dễ nhớ: thứ cỏ làm người ta dễ chịu là thuốc.',
    '薬 is 楽 (Unit 17) with the three strokes of the grass on top. To remember it: a plant that makes you feel at ease is medicine.'
  ),
  b(
    '痛 và 病 (Bài 18) có cùng khung ngoài, khung của các chữ về bệnh tật. Bên trong 痛 là phần có trong 通 (Bài 28).',
    '痛 and 病 (Unit 18) share the outer frame, which is found in kanji about illness. Inside 痛 is the part you know from 通 (Unit 28).'
  ),
  b(
    'Phần dưới của 髪 là 友 (Bài 9). Phía trên bên phải của 髪 có ba nét xiên như 形 (Bài 28).',
    'The bottom of 髪 is 友 (Unit 9). At its top right are three slanted strokes, as in 形 (Unit 28).'
  ),
  b(
    '厚 và 原 (Bài 37) có chung khung bên ngoài. Bên trong 厚 là 日 và 子, bên trong 原 là 白 và 小.',
    '厚 and 原 (Unit 37) share the outer frame. Inside 厚 are 日 and 子, inside 原 are 白 and 小.'
  ),
  b(
    '薄 và 薬 đều có ba nét cỏ ở trên. 薄 có thêm ba nét chấm nước ở bên trái.',
    '薄 and 薬 both have the grass on top. 薄 also has the three drops of water on the left.'
  ),
  b(
    '洋 và 注 (Bài 37) đều có ba nét chấm nước. Bên phải của 洋 có ba nét ngang và hai nét ngắn ở trên cùng, bên phải của 注 là 主 (Bài 7).',
    '洋 and 注 (Unit 37) both have three drops of water. The right side of 洋 has three horizontal lines with two short strokes on top, that of 注 is 主 (Unit 7).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('キム'),
      ja: 'どうしたんですか？',
      meaning: b('Anh bị sao thế?', "What's wrong?")
    },
    {
      speaker: person('鈴木'),
      ja: 'きのうから__{頭|あたま}__が__{痛|いた}い__んです。',
      meaning: b('Tôi đau đầu từ hôm qua.', "I've had a headache since yesterday.")
    }
  ],
  [
    {
      ja: '__{薬|くすり}__を{飲|の}んで、よく__{眠|ねむ}れば__、かぜは__{治|なお}ります__よ。',
      meaning: b(
        'Uống thuốc rồi ngủ cho đủ thì sẽ khỏi cảm thôi.',
        'Take some medicine and sleep well, and your cold will get better.'
      )
    }
  ],
  [
    {
      ja: '__{髪|かみ}__が{長|なが}すぎるので、{短|みじか}く{切|き}ってください。',
      meaning: b(
        'Tóc tôi dài quá, anh/chị cắt ngắn giúp tôi nhé.',
        'My hair is too long, so please cut it short.'
      )
    }
  ],
  [
    {
      speaker: woman('妻'),
      ja: '{晩|ばん}ごはんは{何|なに}にしますか？',
      meaning: b('Bữa tối mình ăn gì?', 'What shall we have for dinner?')
    },
    {
      speaker: man('夫'),
      ja: '{昼|ひる}は{魚|さかな}でしたから、__{洋|よう}{食|しょく}__にしましょう。',
      meaning: b(
        'Trưa ăn cá rồi, nên tối ăn món Tây đi.',
        "We had fish for lunch, so let's have Western food."
      )
    }
  ],
  [
    {
      ja: 'この{説|せつ}{明|めい}{書|しょ}は__{厚|あつ}くて__、{読|よ}みにくいです。もっと__{薄|うす}い__のはありませんか？',
      meaning: b(
        'Quyển hướng dẫn này dày, khó đọc. Có quyển nào mỏng hơn không?',
        'This manual is thick and hard to read. Is there a thinner one?'
      )
    }
  ],
  [
    {
      ja: 'このコーヒーは__{薄|うす}すぎます__。',
      meaning: b('Cà phê này loãng quá.', 'This coffee is too weak.')
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('To, yên tĩnh và gấp mấy lần', 'Thick, quiet and how many times'),
    words: [words.fat, words.quiet, words.times],
    notes: [
      b(
        '太い nói về vật dài và tròn như sợi dây, thân cây, hoặc nét chữ. Vật dẹt như quyển sách, tờ giấy thì dùng 厚い. Trái nghĩa của 太い là 細い (ほそい, mảnh).',
        '太い is for long round things such as a rope or a tree, and for a line. For flat things such as a book or paper, use 厚い. The opposite of 太い is 細い (ほそい, thin).'
      ),
      b(
        '倍 đi sau số: ２倍 (gấp đôi), ３倍 (gấp ba). So với cái gì thì thêm の: 去年の２倍 (gấp đôi năm ngoái). Trái với gấp đôi là 半分.',
        '倍 follows a number: ２倍 (twice), ３倍 (three times). What you compare with takes の: 去年の２倍 (twice as much as last year). The opposite of twice is 半分.'
      )
    ]
  },
  {
    title: b('Khóc, cười và vỡ', 'Crying, laughing and breaking'),
    words: [words.cry, words.laugh, words.break],
    notes: [
      b(
        'Để dễ nhớ: 泣 có ba nét chấm nước, đó là nước mắt.',
        'To remember it: the three drops of water in 泣 are tears.'
      ),
      b(
        '割れます đi với が vì vật tự vỡ: コップが割れました. Người làm vỡ thì dùng 割ります (わります) với を.',
        '割れます takes が, since the thing breaks by itself: コップが割れました. When a person breaks it, use 割ります (わります) with を.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.air, words.safe, words.happen],
    notes: [
      b(
        '起きます ở Bài 9 là thức dậy. Khi chủ ngữ là một sự việc, nó là xảy ra: 地震が起きます, 事故が起きます.',
        '起きます in Unit 9 was to get up. When the subject is an event, it is to happen: 地震が起きます, 事故が起きます.'
      ),
      b('Trái nghĩa của 安全な là 危険な (Bài 33).', 'The opposite of 安全な is 危険な (Unit 33).')
    ]
  }
];

const twoReadingsTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: cùng một chữ, hai cách đọc', 'Summary: one kanji, two readings'),
  columns: [
    b('Chữ', 'Kanji'),
    b('Khi có hiragana hoặc đứng một mình', 'With hiragana or on its own'),
    b('Khi ghép với chữ khác', 'With another kanji')
  ],
  rows: [
    [{ ja: '安' }, { ja: '{安|やす}い' }, { ja: '{安|あん}{全|ぜん}、{安|あん}{心|しん}' }],
    [{ ja: '空' }, { ja: '{空|そら}' }, { ja: '{空|くう}{気|き}、{空|くう}{港|こう}' }],
    [{ ja: '食' }, { ja: '{食|た}べます' }, { ja: '{洋|よう}{食|しょく}、{食|しょく}{事|じ}' }],
    [{ ja: '頭' }, { ja: '{頭|あたま}' }, { ja: '{頭|ず}{痛|つう}' }]
  ],
  notes: [
    b(
      '安い là rẻ, 安心 là yên tâm, 空 là bầu trời, 頭痛 là bệnh đau đầu.',
      '安い is cheap, 安心 is peace of mind, 空 is the sky and 頭痛 is a headache.'
    )
  ]
};

const lookAlikesB = [
  b(
    '太, 大 (Bài 6) và 犬 (Bài 8) chỉ khác nhau một nét chấm: 太 có chấm ở dưới, 犬 có chấm ở trên bên phải, 大 không có chấm.',
    '太, 大 (Unit 6) and 犬 (Unit 8) differ by a single dot: 太 has it below, 犬 at the top right, and 大 has none.'
  ),
  b('Bên trái của 静 là 青 (Bài 6).', 'The left side of 静 is 青 (Unit 6).'),
  b('泣 là ba nét chấm nước và 立 (Bài 12).', '泣 is three drops of water and 立 (Unit 12).'),
  b(
    '笑, 符 (Bài 43) và 答 (Bài 24) có phần trên giống nhau. Phần dưới của 笑 gần giống 天 (Bài 20), nhưng nét trên cùng là nét xiên.',
    '笑, 符 (Unit 43) and 答 (Unit 24) have the same top. The bottom of 笑 is close to 天 (Unit 20), but its top stroke is slanted.'
  ),
  b(
    '割 và 別 (Bài 36) có bên phải giống nhau: con dao. Bên trái của 割 có mái nhà ở trên và 口 ở dưới.',
    '割 and 別 (Unit 36) have the same right side, a knife. The left of 割 has a roof on top and 口 at the bottom.'
  ),
  b(
    '倍 và 部 (Bài 20) có chung một phần gồm 立 và 口. Trong 倍 nó đứng bên phải của 亻, trong 部 nó đứng bên trái.',
    '倍 and 部 (Unit 20) share a part made of 立 and 口. In 倍 it stands to the right of 亻, in 部 it is on the left.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('高橋'),
      ja: '{赤|あか}ちゃんはよく__{泣|な}きます__か？',
      meaning: b('Em bé có hay khóc không?', 'Does the baby cry a lot?')
    },
    {
      speaker: person('宮崎'),
      ja: 'いいえ。いつも__{笑|わら}って__いますよ。',
      meaning: b('Không. Bé lúc nào cũng cười.', 'No. The baby is always smiling.')
    }
  ],
  [
    {
      ja: '{地|じ}{震|しん}が__{起|お}きて__、{窓|まど}のガラスが__{割|わ}れました__。',
      meaning: b(
        'Động đất xảy ra làm cửa kính bị vỡ.',
        'There was an earthquake, and the window glass broke.'
      )
    }
  ],
  [
    {
      ja: 'この{村|むら}は__{静|しず}か__で、__{空|くう}{気|き}__もきれいです。',
      meaning: b(
        'Ngôi làng này yên tĩnh, không khí cũng trong lành.',
        'This village is quiet, and the air is clean too.'
      )
    }
  ],
  [
    {
      ja: 'この{箱|はこ}は{重|おも}いので、もっと__{太|ふと}い__ひもを{使|つか}ってください。',
      meaning: b(
        'Cái hộp này nặng nên anh/chị hãy dùng sợi dây to hơn.',
        'This box is heavy, so please use a thicker string.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'このおもちゃは{小|ちい}さい{子|こ}どもにも__{安|あん}{全|ぜん}__ですか？',
      meaning: b(
        'Đồ chơi này có an toàn cho cả trẻ nhỏ không?',
        'Is this toy safe for small children too?'
      )
    },
    {
      speaker: man('店員'),
      ja: 'はい。{落|お}としても、__{割|わ}れません__。',
      meaning: b('Có ạ. Làm rơi cũng không vỡ đâu ạ.', "Yes. It won't break even if you drop it.")
    }
  ],
  [
    {
      ja: '{駅|えき}の{近|ちか}くのアパートは{高|たか}いです。{家|や}{賃|ちん}はここの__{２|に}{倍|ばい}__です。',
      meaning: b(
        'Căn hộ gần ga thì đắt. Tiền thuê ở đó gấp đôi ở đây.',
        'Apartments near the station are expensive. The rent is twice what it is here.'
      )
    }
  ]
];

const oppositeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '厚い ⇔ （　　）',
    choices: ['太い', '薄い', '痛い'],
    answer: '薄い',
    word: words.thin,
    why: b('Dày và mỏng, nói về sách, giấy, vải.', 'Thick and thin, for books, paper and cloth.')
  },
  {
    ja: '{細|ほそ}い ⇔ （　　）',
    choices: ['太い', '厚い', '薄い'],
    answer: '太い',
    word: words.fat,
    why: b(
      'Mảnh và to, nói về sợi dây, thân cây, nét chữ.',
      'Thin and thick, for ropes, trees and lines.'
    )
  },
  {
    ja: '{危|き}{険|けん}な ⇔ （　　）',
    choices: ['静かな', '変な', '安全な'],
    answer: '安全な',
    word: words.safe,
    why: b('Nguy hiểm và an toàn.', 'Dangerous and safe.')
  },
  {
    ja: 'にぎやかな ⇔ （　　）',
    choices: ['安全な', '静かな', '楽な'],
    answer: '静かな',
    word: words.quiet,
    why: b('Nhộn nhịp và yên tĩnh.', 'Lively and quiet.')
  },
  {
    ja: '泣きます ⇔ （　　）',
    choices: ['笑います', '眠ります', '治ります'],
    answer: '笑います',
    word: words.laugh,
    why: b('Khóc và cười.', 'To cry and to laugh.')
  }
];

const fillQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'かぜをひいたので、（　　）を{飲|の}みます。',
    choices: ['髪', '頭', '薬'],
    answer: '薬',
    word: words.medicine,
    why: b('Tôi bị cảm nên uống thuốc.', "I have a cold, so I'm taking medicine.")
  },
  {
    ja: '{美|び}{容|よう}{院|いん}で（　　）を{切|き}りました。',
    choices: ['髪', '薬', '空気'],
    answer: '髪',
    word: words.hair,
    why: b('Tôi đã cắt tóc ở tiệm làm tóc.', 'I had my hair cut at a beauty salon.')
  },
  {
    ja: 'コップを{落|お}としてしまいました。でも、（　　）。',
    choices: ['治りませんでした', '割れませんでした', '眠りませんでした'],
    answer: '割れませんでした',
    word: w('{割|わ}れませんでした', 'đã không vỡ', 'did not break'),
    why: b('Tôi lỡ làm rơi cốc. Nhưng nó không vỡ.', 'I dropped the cup. But it did not break.')
  },
  {
    ja: '{去|きょ}{年|ねん}は{１００|ひゃく}{人|にん}でした。{今年|ことし}は{２００|にひゃく}{人|にん}です。{去|きょ}{年|ねん}の{２|に}（　　）です。',
    choices: ['部', '倍', '枚'],
    answer: '倍',
    word: w('{２|に}{倍|ばい}', 'gấp đôi', 'twice as much'),
    why: b(
      'Năm ngoái 100 người, năm nay 200 người, gấp đôi năm ngoái.',
      '100 people last year and 200 this year: twice as many.'
    )
  },
  {
    ja: 'パンも{肉|にく}も{好|す}きなので、よく（　　）の{店|みせ}へ{行|い}きます。',
    choices: ['空気', '薬', '洋食'],
    answer: '洋食',
    word: words.westernFood,
    why: b(
      'Tôi thích cả bánh mì lẫn thịt nên hay đến quán bán món Tây.',
      'I like both bread and meat, so I often go to Western-style restaurants.'
    )
  },
  {
    ja: '{道|みち}で{事|じ}{故|こ}が（　　）。',
    choices: ['笑いました', '起きました', '割れました'],
    answer: '起きました',
    word: w('{起|お}きました', 'đã xảy ra', 'happened'),
    why: b('Trên đường đã xảy ra tai nạn.', 'There was an accident on the road.')
  },
  {
    ja: '（　　）{本|ほん}を{読|よ}んでいます。',
    choices: ['暑い', '熱い', '厚い'],
    answer: '厚い',
    word: words.thick,
    why: b(
      'Tôi đang đọc một quyển sách dày. 暑い là trời nóng, 熱い là đồ vật nóng.',
      'I am reading a thick book. 暑い is hot weather, 熱い is a hot thing.'
    )
  }
];

/** The choices share a part: the frame of illness, 大, 青, 口 or the drops of water. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）いペンで{名|な}{前|まえ}を{書|か}きます。',
    choices: ['大', '犬', '太'],
    answer: '太',
    word: words.fat,
    why: b(
      'Tôi viết tên bằng cây bút nét to. 大きい viết với きい, còn 太い viết với い.',
      'I write my name with a thick pen. 大きい is written with きい, 太い with い.'
    )
  },
  {
    ja: '{歯|は}が（　　）いです。',
    choices: ['病', '痛', '通'],
    answer: '痛',
    word: words.painful,
    why: b('Tôi đau răng.', 'I have a toothache.')
  },
  {
    ja: '（　　）かな{所|ところ}に{住|す}みたいです。',
    choices: ['静', '青', '音'],
    answer: '静',
    word: words.quiet,
    why: b('Tôi muốn sống ở nơi yên tĩnh.', 'I want to live in a quiet place.')
  },
  {
    ja: '{子|こ}どものとき、よく（　　）きました。',
    choices: ['注', '洋', '泣'],
    answer: '泣',
    word: words.cry,
    why: b('Hồi nhỏ tôi hay khóc.', 'I often cried when I was a child.')
  },
  {
    ja: 'かぜが（　　）りました。',
    choices: ['始', '治', '直'],
    answer: '治',
    word: w('{治|なお}りました', 'đã khỏi (bệnh)', 'got well'),
    why: b('Tôi khỏi cảm rồi. 直 dùng cho đồ hỏng.', 'My cold is gone. 直 is for broken things.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{弟|おとうと}は__頭__がいいです。',
    meaning: b('Em trai tôi thông minh.', 'My younger brother is smart.'),
    choices: ['あたま', 'かお', 'からだ'],
    answer: 'あたま',
    word: words.head
  },
  {
    ja: '{妹|いもうと}の__髪__は{長|なが}くてきれいです。',
    meaning: b('Tóc của em gái tôi dài và đẹp.', "My younger sister's hair is long and beautiful."),
    choices: ['かに', 'かみ', 'かお'],
    answer: 'かみ',
    word: words.hair
  },
  {
    ja: 'この__薬__は{朝|あさ}ごはんのあとで{飲|の}みます。',
    meaning: b('Thuốc này uống sau bữa sáng.', 'You take this medicine after breakfast.'),
    choices: ['くつり', 'くすい', 'くすり'],
    answer: 'くすり',
    word: words.medicine
  },
  {
    ja: 'きのうからおなかが__痛い__です。',
    meaning: b('Tôi đau bụng từ hôm qua.', 'My stomach has hurt since yesterday.'),
    choices: ['いたい', 'にがい', 'いだい'],
    answer: 'いたい',
    word: words.painful
  },
  {
    ja: '{夜|よる}の{図|と}{書|しょ}{館|かん}は__静か__です。',
    meaning: b('Thư viện buổi tối yên tĩnh.', 'The library is quiet at night.'),
    choices: ['にぎやか', 'しずか', 'たしか'],
    answer: 'しずか',
    word: w('{静|しず}か', 'yên tĩnh', 'quiet')
  },
  {
    ja: '{子|こ}どもが{道|みち}で__泣いて__います。',
    meaning: b('Có đứa trẻ đang khóc trên đường.', 'A child is crying in the street.'),
    choices: ['ないて', 'きいて', 'さいて'],
    answer: 'ないて',
    word: w('{泣|な}いて', 'khóc (thể て)', 'crying (the て form)')
  },
  {
    ja: 'その{話|はなし}を{聞|き}いて、みんなが__笑いました__。',
    meaning: b('Nghe chuyện đó, mọi người đều cười.', 'Everyone laughed at that story.'),
    choices: ['あらいました', 'はらいました', 'わらいました'],
    answer: 'わらいました',
    word: w('{笑|わら}いました', 'đã cười', 'laughed')
  },
  {
    ja: '{山|やま}の__空気__はおいしいです。',
    meaning: b('Không khí trên núi trong lành.', 'The mountain air is fresh.'),
    choices: ['そらき', 'くうき', 'くき'],
    answer: 'くうき',
    word: words.air
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'うす',
    after: 'い',
    choices: ['落', '薬', '薄', '荷'],
    answer: '薄',
    word: words.thin
  },
  {
    reading: 'あつ',
    after: 'い',
    choices: ['原', '厚', '県', '星'],
    answer: '厚',
    word: words.thick
  },
  {
    reading: 'ようしょく',
    after: '',
    choices: ['洋飲', '注食', '曜食', '洋食'],
    answer: '洋食',
    word: words.westernFood
  },
  {
    reading: 'ねむ',
    after: 'ります',
    choices: ['明', '眠', '服', '映'],
    answer: '眠',
    word: words.sleep
  },
  {
    reading: 'あんぜん',
    after: '',
    choices: ['安金', '案全', '安全', '女全'],
    answer: '安全',
    word: words.safe
  },
  {
    reading: 'わ',
    after: 'れます',
    choices: ['割', '別', '側', '利'],
    answer: '割',
    word: words.break
  }
];

const meaningChoice = {
  head: b('đầu', 'head'),
  hair: b('tóc', 'hair'),
  medicine: b('thuốc', 'medicine'),
  ocean: b('đại dương, phương Tây', 'ocean, Western'),
  pain: b('đau', 'pain'),
  thick: b('dày', 'thick (flat things)'),
  thin: b('mỏng, nhạt', 'thin, weak'),
  fat: b('to, mập', 'thick, fat'),
  quiet: b('yên tĩnh', 'quiet'),
  cry: b('khóc', 'cry'),
  laugh: b('cười', 'laugh'),
  split: b('chia, vỡ', 'split, break'),
  double: b('gấp đôi, gấp mấy lần', 'times, double'),
  face: b('khuôn mặt', 'face'),
  friend: b('bạn', 'friend'),
  fun: b('vui, dễ chịu', 'fun, ease'),
  illness: b('bệnh', 'illness'),
  dog: b('con chó', 'dog'),
  blue: b('xanh dương', 'blue'),
  stand: b('đứng', 'stand'),
  answer: b('trả lời', 'answer'),
  separate: b('riêng, tách ra', 'separate'),
  section: b('bộ phận', 'section')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '頭',
    choices: [meaningChoice.face, meaningChoice.head, meaningChoice.hair, meaningChoice.illness],
    answer: meaningChoice.head,
    word: words.head
  },
  {
    kanji: '薬',
    choices: [meaningChoice.fun, meaningChoice.thin, meaningChoice.medicine, meaningChoice.pain],
    answer: meaningChoice.medicine,
    word: words.medicine
  },
  {
    kanji: '太',
    choices: [meaningChoice.fat, meaningChoice.dog, meaningChoice.friend, meaningChoice.stand],
    answer: meaningChoice.fat,
    word: words.fat
  },
  {
    kanji: '笑',
    choices: [meaningChoice.answer, meaningChoice.cry, meaningChoice.fun, meaningChoice.laugh],
    answer: meaningChoice.laugh,
    word: words.laugh
  },
  {
    kanji: '痛',
    choices: [
      meaningChoice.illness,
      meaningChoice.pain,
      meaningChoice.medicine,
      meaningChoice.split
    ],
    answer: meaningChoice.pain,
    word: words.painful
  },
  {
    kanji: '静',
    choices: [meaningChoice.quiet, meaningChoice.blue, meaningChoice.ocean, meaningChoice.section],
    answer: meaningChoice.quiet,
    word: words.quiet
  },
  {
    kanji: '倍',
    choices: [
      meaningChoice.section,
      meaningChoice.stand,
      meaningChoice.double,
      meaningChoice.separate
    ],
    answer: meaningChoice.double,
    word: words.times
  },
  {
    kanji: '髪',
    choices: [meaningChoice.friend, meaningChoice.head, meaningChoice.face, meaningChoice.hair],
    answer: meaningChoice.hair,
    word: words.hair
  },
  {
    kanji: '泣',
    choices: [meaningChoice.stand, meaningChoice.cry, meaningChoice.laugh, meaningChoice.ocean],
    answer: meaningChoice.cry,
    word: words.cry
  },
  {
    kanji: '割',
    choices: [
      meaningChoice.split,
      meaningChoice.separate,
      meaningChoice.double,
      meaningChoice.quiet
    ],
    answer: meaningChoice.split,
    word: words.break
  },
  {
    kanji: '薄',
    choices: [meaningChoice.medicine, meaningChoice.thick, meaningChoice.thin, meaningChoice.blue],
    answer: meaningChoice.thin,
    word: words.thin
  },
  {
    kanji: '洋',
    choices: [meaningChoice.cry, meaningChoice.pain, meaningChoice.friend, meaningChoice.ocean],
    answer: meaningChoice.ocean,
    word: words.westernFood
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '頭',
    hanViet: 'ĐẦU',
    meanings: [meaningChoice.head],
    kun: ['あたま'],
    on: ['ず'],
    words: [words.head],
    extraWords: [w('{頭|ず}{痛|つう}', 'chứng đau đầu', 'headache')]
  },
  {
    char: '髪',
    hanViet: 'PHÁT',
    meanings: [meaningChoice.hair],
    kun: ['かみ'],
    on: [],
    words: [words.hair]
  },
  {
    char: '薬',
    hanViet: 'DƯỢC',
    meanings: [meaningChoice.medicine],
    kun: ['くすり'],
    on: [],
    words: [words.medicine],
    extraWords: [
      w('{薬|くすり}{屋|や}', 'hiệu thuốc', 'pharmacy'),
      w('{目|め}{薬|ぐすり}', 'thuốc nhỏ mắt', 'eye drops')
    ],
    note: b('Trong 目薬, くすり đọc thành ぐすり.', 'In 目薬, くすり becomes ぐすり.')
  },
  {
    char: '洋',
    hanViet: 'DƯƠNG',
    meanings: [meaningChoice.ocean],
    kun: [],
    on: ['よう'],
    words: [words.westernFood],
    extraWords: [w('{洋|よう}{服|ふく}', 'quần áo kiểu Tây', 'Western-style clothes')]
  },
  {
    char: '痛',
    hanViet: 'THỐNG',
    meanings: [meaningChoice.pain],
    kun: ['いた'],
    on: ['つう'],
    words: [words.painful],
    extraWords: [w('{頭|ず}{痛|つう}', 'chứng đau đầu', 'headache')]
  },
  {
    char: '厚',
    hanViet: 'HẬU',
    meanings: [meaningChoice.thick],
    kun: ['あつ'],
    on: [],
    words: [words.thick]
  },
  {
    char: '薄',
    hanViet: 'BẠC',
    meanings: [meaningChoice.thin],
    kun: ['うす'],
    on: [],
    words: [words.thin]
  },
  {
    char: '太',
    hanViet: 'THÁI',
    meanings: [meaningChoice.fat],
    kun: ['ふと'],
    on: [],
    words: [words.fat],
    extraWords: [w('{太|ふと}ります', 'béo lên, tăng cân', 'to gain weight')]
  },
  {
    char: '静',
    hanViet: 'TĨNH',
    meanings: [meaningChoice.quiet],
    kun: ['しず'],
    on: ['せい'],
    words: [words.quiet],
    extraWords: [w('{冷|れい}{静|せい} [な]', 'bình tĩnh', 'calm')]
  },
  {
    char: '泣',
    hanViet: 'KHẤP',
    meanings: [meaningChoice.cry],
    kun: ['な'],
    on: [],
    words: [words.cry],
    extraWords: [w('{泣|な}き{声|ごえ}', 'tiếng khóc', 'the sound of crying')]
  },
  {
    char: '笑',
    hanViet: 'TIẾU',
    meanings: [meaningChoice.laugh],
    kun: ['わら', 'え'],
    on: [],
    words: [words.laugh],
    extraWords: [w('{笑|え}{顔|がお}', 'gương mặt tươi cười', 'smile, smiling face')]
  },
  {
    char: '割',
    hanViet: 'CÁT',
    meanings: [meaningChoice.split],
    kun: ['わ', 'わり'],
    on: [],
    words: [words.break],
    extraWords: [
      w('{割|わ}ります', 'làm vỡ; bẻ ra, chia nhỏ ra', 'to break (a thing); to split'),
      w('{割|わり}{引|びき}', 'việc giảm giá', 'discount')
    ]
  },
  {
    char: '倍',
    hanViet: 'BỘI',
    meanings: [meaningChoice.double],
    kun: [],
    on: ['ばい'],
    words: [words.times]
  }
];

const unit44Content: Unit44Content<Bilingual> = {
  picture: {
    patientCaption: b('Một người đang bị ốm', 'Someone who is ill'),
    words: [
      {
        word: '{頭|あたま}',
        meaning: b('đầu', 'head')
      },
      {
        word: '{髪|かみ}',
        meaning: b('tóc', 'hair')
      },
      {
        word: '{薬|くすり}',
        meaning: b('thuốc', 'medicine')
      }
    ],
    patientNote: b(
      'Người này đau đầu: 頭が痛いです. Trên bàn có thuốc (薬).',
      'This person has a headache: 頭が痛いです. There is medicine (薬) on the table.'
    ),
    pairsCaption: b('Các cặp trái nghĩa', 'Pairs of opposites'),
    pairs: [
      {
        id: 'books',
        left: {
          word: '{厚|あつ}い',
          meaning: b('dày', 'thick')
        },
        right: {
          word: '{薄|うす}い',
          meaning: b('mỏng', 'thin')
        }
      },
      {
        id: 'ropes',
        left: {
          word: '{太|ふと}い',
          meaning: b('to', 'thick')
        },
        right: {
          word: '{細|ほそ}い',
          meaning: b('mảnh', 'thin')
        }
      },
      {
        id: 'faces',
        left: {
          word: '{泣|な}きます',
          meaning: b('khóc', 'to cry')
        },
        right: {
          word: '{笑|わら}います',
          meaning: b('cười', 'to laugh')
        }
      }
    ],
    scenesCaption: b(
      'Cốc vỡ, món Tây và buổi tối yên tĩnh',
      'A broken cup, Western food and a quiet night'
    ),
    scenes: [
      {
        id: 'break',
        word: '{割|わ}れます',
        meaning: b('vỡ', 'to break')
      },
      {
        id: 'western',
        word: '{洋|よう}{食|しょく}',
        meaning: b('món Tây', 'Western food')
      },
      {
        id: 'quiet',
        word: '{静|しず}かな{夜|よる}',
        meaning: b('buổi tối yên tĩnh', 'a quiet night')
      }
    ]
  },
  partA: {
    kanji: '頭髪薬洋痛厚薄',
    groups: groupsA,
    tables: [atsuiTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '太静泣笑割倍',
    groups: groupsB,
    tables: [twoReadingsTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Tìm từ trái nghĩa', 'Find the opposite'),
      hint: taskHint('Chọn từ trái nghĩa.', 'Choose the opposite.', '44-A', '44-B'),
      questions: oppositeQuestions
    },
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '44-A',
        '44-B'
      ),
      questions: fillQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '44-A',
        '44-B'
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
export function getUnit44Content(locale: Locale): Unit44Content {
  return unitContentIn(unit44Content, locale);
}
