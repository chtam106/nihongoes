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
/** Unit 39: getting around town, earthquakes and fires, trouble and relief. Written for this page only. */

/** What the opening picture says. */
export type Unit39Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  townCaption: T;
  townNote: T;
  scenesCaption: T;
  scenes: Unit39Scene<T>[];
};

export type Unit39Content<T = string> = UnitContent<T> & { picture: Unit39Picture<T> };

export type Unit39Scene<T = string> = {
  id: 'quake' | 'fire' | 'fall' | 'trouble';
  word: string;
  meaning: T;
};

const words = {
  earthquake: w('{地|じ}{震|しん}', 'động đất', 'earthquake'),
  fire: w('{火|か}{事|じ}', 'hỏa hoạn, vụ cháy', 'fire (a building burning)'),
  traffic: w('{交|こう}{通|つう}', 'giao thông, việc đi lại', 'transportation, traffic'),
  passThrough: w(
    '{通|とお}ります',
    'đi qua (đường, cầu, ...)',
    'to pass, to go along (a road, etc.)'
  ),
  narrow: w('{狭|せま}い', 'hẹp, chật', 'narrow, small (of a space)'),
  electricityBill: w('{電|でん}{気|き}{代|だい}', 'tiền điện', 'electricity bill'),
  rent: w('{部屋|へや}{代|だい}', 'tiền phòng', 'rent, room charge'),
  complicated: w('{複|ふく}{雑|ざつ} [な]', 'phức tạp', 'complicated'),
  dirty: w('{汚|きたな}い', 'bẩn', 'dirty'),
  embarrassed: w('{恥|は}ずかしい', 'xấu hổ, ngượng', 'embarrassed, embarrassing'),
  inTrouble: w('{困|こま}ります', 'gặp khó khăn, khó xử', 'to be in trouble, to be at a loss'),
  die: w('{死|し}にます', 'chết', 'to die'),
  fall: w('{倒|たお}れます', 'đổ, ngã (đang đứng thì đổ xuống)', 'to fall down, to collapse'),
  manyPeople: w('{大|おお}{勢|ぜい}', 'nhiều người, đông người', 'many people'),
  onTheWay: w('{途|と}{中|ちゅう}で', 'trên đường, giữa chừng', 'on the way, halfway'),
  answer: w('{答|こた}えます', 'trả lời (câu hỏi)', 'to answer (a question)'),
  relieved: w('{安|あん}{心|しん}します', 'yên tâm', 'to be relieved'),
  matchmaking: w(
    'お{見|み}{合|あ}い',
    'buổi xem mặt (để kết hôn)',
    'a meeting arranged for marriage'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Đường phố và giao thông', 'Streets and transportation'),
    words: [words.traffic, words.passThrough, words.narrow],
    notes: [
      b(
        'Trong 交通, chữ 通 đọc là つう. Trước ります nó đọc là とお: 通ります (đi qua). Đường đi qua đi với を: 狭い道を通ります.',
        'In 交通, 通 is read つう. Before ります it is とお: 通ります. The road you go along takes を: 狭い道を通ります.'
      ),
      b(
        '通ります khác 通います (Bài 28): 通います là đi đều đặn đến một nơi, ví dụ đi học, đi làm, và đi với に.',
        '通ります differs from 通います (Unit 28), which is to go somewhere regularly, such as to school or work, and takes に.'
      ),
      b(
        '狭い nói về chỗ hẹp, chật. Trái nghĩa là 広い (Bài 13).',
        '狭い is said of a space with little room. The opposite is 広い (Unit 13).'
      )
    ]
  },
  {
    title: b('Tai họa', 'Disasters'),
    words: [words.earthquake, words.fire],
    notes: [
      b(
        'Hai cách đọc cần nhớ: 地 (Bài 14) ở đây đọc là じ, không phải ち như trong 地下鉄. 火 (Bài 1) đọc là か như trong 火曜日.',
        'Two readings to remember: here 地 (Unit 14) is じ, not ち as in 地下鉄, and 火 (Unit 1) is か, as in 火曜日.'
      ),
      b(
        'Trong 火事, chữ 事 đọc là じ, không phải ごと như trong 仕事.',
        'In 火事, 事 is read じ, not ごと as in 仕事.'
      )
    ]
  },
  {
    title: b('Tiền phải trả', 'Charges'),
    words: [words.electricityBill, words.rent],
    notes: [
      b(
        'Tên thứ đã dùng + 代 (だい) là số tiền phải trả cho thứ đó.',
        'The thing you use + 代 (だい) is the money you pay for it.'
      )
    ]
  },
  {
    title: b('Phức tạp và bẩn', 'Complicated and dirty'),
    words: [words.complicated, words.dirty],
    notes: [
      b(
        '複 là "nhiều lớp chồng lên nhau", 雑 là "lẫn lộn": nhiều thứ lẫn vào nhau thì phức tạp.',
        '複 is "in several layers" and 雑 is "mixed up": many things mixed together are complicated.'
      ),
      b(
        '汚い và 汚します (Bài 37) dùng chung chữ 汚. Trước い đọc là きたな, trước します đọc là よご.',
        '汚い and 汚します (Unit 37) share the kanji 汚. It is きたな before い and よご before します.'
      )
    ]
  }
];

const chargesTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các khoản tiền có chữ 代', 'Summary: charges with 代'),
  columns: [b('Trả cho', 'What you pay for'), b('Khoản tiền', 'The charge')],
  rows: [
    [b('điện', 'electricity'), { ja: '{電|でん}{気|き}{代|だい}' }],
    [b('điện thoại', 'the phone'), { ja: '{電|でん}{話|わ}{代|だい}' }],
    [b('phòng', 'a room'), { ja: '{部屋|へや}{代|だい}' }],
    [b('khí ga', 'gas'), { ja: 'ガス{代|だい}' }],
    [b('xe buýt', 'the bus'), { ja: 'バス{代|だい}' }],
    [b('sửa chữa', 'repairs'), { ja: '{修|しゅう}{理|り}{代|だい}' }]
  ]
};

const lookAlikesA = [
  b(
    '震, 雪 (Bài 32) và 電 (Bài 5) đều có 雨 (mưa) ở trên. Phần dưới của 震 có một nét phẩy dài bên trái, phần dưới của 電 có nét móc dài.',
    '震, 雪 (Unit 32) and 電 (Unit 5) all have 雨 (rain) on top. The bottom of 震 has a long slanted stroke on the left, that of 電 a long hook.'
  ),
  b(
    '交 là phần bên phải của 校 (Bài 5). 父 (Bài 7) thì không có nét chấm và nét ngang ở trên.',
    '交 is the right side of 校 (Unit 5). 父 (Unit 7) has no dot and no horizontal line on top.'
  ),
  b(
    '代 cũng là phần trên của 貸 (Bài 11) và 袋 (Bài 29). Đứng một mình, không có gì ở dưới, thì là 代.',
    '代 is also the top of 貸 (Unit 11) and 袋 (Unit 29). On its own, with nothing below, it is 代.'
  ),
  b(
    'Dễ nhầm nhất: 複 và 復 (Bài 30) có bên phải giống nhau. Bên trái của 複 có năm nét (quần áo), của 復 có ba nét.',
    'The easiest to mix up: 複 and 復 (Unit 30) have the same right side. The left side has five strokes in 複 (clothes) and three in 復.'
  ),
  b(
    '雑 và 難 (Bài 38) có bên phải giống nhau. Bên trái của 雑 là 九 (Bài 2) trên 木 (Bài 1).',
    '雑 and 難 (Unit 38) have the same right side. The left of 雑 is 九 (Unit 2) over 木 (Unit 1).'
  ),
  b(
    'Ba nét bên trái của 狭 là dạng viết hẹp của 犬 (con chó, Bài 8).',
    'The three strokes on the left of 狭 are 犬 (dog, Unit 8) written narrow.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: 'この{町|まち}は__{交|こう}{通|つう}__が{便|べん}{利|り}ですね。',
      meaning: b('Thị trấn này đi lại tiện nhỉ.', 'It is easy to get around this town.')
    },
    {
      speaker: person('ケン'),
      ja: 'ええ。でも、__{部屋|へや}{代|だい}__が{高|たか}いんです。',
      meaning: b('Ừ. Nhưng tiền phòng thì đắt.', 'Yes, but the rent is high.')
    }
  ],
  [
    {
      ja: '__{地|じ}{震|しん}__で{電|でん}{車|しゃ}が{止|と}まって、{会|かい}{社|しゃ}に{遅|おく}れました。',
      meaning: b(
        'Vì động đất, tàu dừng nên tôi đến công ty muộn.',
        'The trains stopped because of an earthquake, and I was late for work.'
      )
    }
  ],
  [
    {
      ja: '{近|ちか}くで__{火|か}{事|じ}__があったので、この{道|みち}は__{通|とお}れません__。',
      meaning: b(
        'Gần đây có vụ cháy nên không đi qua đường này được.',
        "There was a fire nearby, so you can't use this road."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'この{説|せつ}{明|めい}{書|しょ}は__{複|ふく}{雑|ざつ}__で、よくわかりません。',
      meaning: b(
        'Sách hướng dẫn này phức tạp quá, tôi không hiểu lắm.',
        "This manual is so complicated that I don't really understand it."
      )
    },
    {
      speaker: person('山田'),
      ja: 'じゃ、いっしょに{読|よ}みましょうか？',
      meaning: b('Vậy mình cùng đọc nhé?', 'Then shall we read it together?')
    }
  ],
  [
    {
      ja: '__{汚|きたな}い__{手|て}で{食|た}べないでください。{先|さき}に{洗|あら}ってください。',
      meaning: b(
        'Đừng ăn bằng tay bẩn. Rửa tay trước đã nhé.',
        "Please don't eat with dirty hands. Wash them first."
      )
    }
  ],
  [
    {
      ja: '{台|だい}{所|どころ}が__{狭|せま}くて__、{料|りょう}{理|り}をするのが{大|たい}{変|へん}です。',
      meaning: b(
        'Nhà bếp chật nên nấu ăn vất vả lắm.',
        'The kitchen is so small that cooking is hard.'
      )
    }
  ],
  [
    {
      ja: '{夏|なつ}はエアコンを{使|つか}うので、__{電|でん}{気|き}{代|だい}__が{高|たか}くなります。',
      meaning: b(
        'Mùa hè dùng điều hòa nên tiền điện tăng lên.',
        'In summer I use the air conditioner, so my electricity bill goes up.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Khó khăn và xấu hổ', 'Trouble and embarrassment'),
    words: [words.inTrouble, words.embarrassed],
    notes: [
      b(
        '困ります dùng khi không biết phải làm sao: お金がなくて困っています (đang khổ vì không có tiền).',
        "困ります is for when you don't know what to do: お金がなくて困っています (I'm in trouble because I have no money)."
      ),
      b(
        'Phần hiragana của 恥ずかしい bắt đầu từ ず, chữ 恥 chỉ đọc là は.',
        'In 恥ずかしい the hiragana starts at ず, and 恥 alone is read は.'
      )
    ]
  },
  {
    title: b('Đổ, ngã và chết', 'Falling down and dying'),
    words: [words.fall, words.die],
    notes: [
      b(
        '倒れます dùng cho cây, tòa nhà bị đổ và cả người ngã gục xuống (vì ốm, vì mệt). Nguyên nhân đi với で: 地震で倒れました.',
        '倒れます is used for trees and buildings that fall, and for people who collapse. The cause takes で: 地震で倒れました.'
      ),
      b(
        'Thể て của 死にます là 死んで, giống 読みます → 読んで.',
        'The て form of 死にます is 死んで, like 読みます → 読んで.'
      )
    ]
  },
  {
    title: b('Nhiều người và giữa đường', 'Many people and on the way'),
    words: [words.manyPeople, words.onTheWay],
    notes: [
      b(
        '大勢 chỉ dùng cho người, không dùng cho đồ vật. Ở đây 大 đọc là おお, 勢 đọc là ぜい. Hay đứng ngay trước động từ: 人が大勢います.',
        '大勢 is only for people, never for things. Here 大 is read おお and 勢 is read ぜい. It often comes right before the verb: 人が大勢います.'
      ),
      b(
        '途中で đứng sau động từ thể nguyên dạng hoặc danh từ + の: 行く途中で, 旅行の途中で.',
        '途中で follows a verb in the dictionary form or a noun + の: 行く途中で, 旅行の途中で.'
      )
    ]
  },
  {
    title: b('Trả lời, yên tâm và xem mặt', 'Answering, feeling relieved and meeting a match'),
    words: [words.answer, words.relieved, words.matchmaking],
    notes: [
      b(
        '答えます đi với に: 質問に答えます. Danh từ "câu trả lời" là 答え (Bài 24).',
        '答えます takes に: 質問に答えます. The noun, "an answer", is 答え (Unit 24).'
      ),
      b(
        '安心 là 安 (Bài 6) + 心 (Bài 28). Chữ 安 có nghĩa là "rẻ", cũng có nghĩa là "yên ổn": 安心 là lòng yên ổn.',
        '安心 is 安 (Unit 6) + 心 (Unit 28). 安 means "cheap" but also "peaceful", so 安心 is a heart at peace.'
      ),
      b(
        'お見合い là hai người gặp nhau qua người giới thiệu để tính chuyện kết hôn: 見 (nhìn) + 合 (hợp, với nhau).',
        'お見合い is a meeting of two people who are introduced to each other with marriage in mind: 見 (look) + 合 (together).'
      )
    ]
  }
];

const readingsTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: chữ đã học, cách đọc mới', 'Summary: known kanji, new readings'),
  columns: [b('Từ mới', 'New word'), b('Nghĩa', 'Meaning'), b('Từ đã học', 'Known word')],
  rows: [
    [{ ja: '{通|とお}ります' }, b('đi qua', 'to pass'), { ja: '{通|かよ}います' }],
    [{ ja: '{汚|きたな}い' }, b('bẩn', 'dirty'), { ja: '{汚|よご}します' }],
    [{ ja: '{火|か}{事|じ}' }, b('vụ cháy', 'fire'), { ja: '{仕|し}{事|ごと}' }],
    [{ ja: '{安|あん}{心|しん}します' }, b('yên tâm', 'to be relieved'), { ja: '{安|やす}い' }]
  ],
  notes: [
    b(
      'Mỗi hàng có chung một chữ nhưng đọc khác nhau: 通, 汚, 事, 安.',
      'The two words in a row share one kanji, read in two ways: 通, 汚, 事, 安.'
    )
  ]
};

const lookAlikesB = [
  b(
    '困, 国 (Bài 3) và 図 (Bài 17) đều có khung vuông bao ngoài. Trong 困 là 木. Để dễ nhớ: cái cây bị nhốt trong khung thì gặp khó khăn.',
    '困, 国 (Unit 3) and 図 (Unit 17) are all drawn inside a square frame. Inside 困 is 木. To remember it: a tree shut in a box is in trouble.'
  ),
  b(
    'Dễ nhầm: 勢 và 熱 (Bài 28) có phần trên giống nhau. Phần dưới của 勢 là 力 (Bài 28), của 熱 là bốn nét chấm.',
    'Easy to mix up: 勢 and 熱 (Unit 28) have the same top. The bottom of 勢 is 力 (Unit 28), that of 熱 is four dots.'
  ),
  b(
    '恥 là 耳 (cái tai, Bài 24) + 心 (trái tim, Bài 28). Để dễ nhớ: xấu hổ thì đỏ tai và tim đập mạnh. 取 (Bài 29) cũng có 耳 ở bên trái.',
    '恥 is 耳 (ear, Unit 24) + 心 (heart, Unit 28). To remember it: when you are embarrassed your ears turn red and your heart beats fast. 取 (Unit 29) has 耳 on the left too.'
  ),
  b(
    'Góc dưới bên phải của 死 giống bên phải của 北 (Bài 15).',
    'The lower right of 死 is like the right side of 北 (Unit 15).'
  ),
  b(
    'Dễ nhầm: 倒 và 側 (Bài 29) đều có hình người đứng ở bên trái và hai nét dọc ở bên phải. Phần giữa của 倒 giống phần dưới của 室 (Bài 20), của 側 là 貝. 利 (Bài 14) và 別 (Bài 36) cũng có hai nét dọc nhưng không có hình người.',
    'Easy to mix up: 倒 and 側 (Unit 29) both have a standing person on the left and two vertical strokes on the right. The middle of 倒 is like the bottom of 室 (Unit 20), that of 側 is 貝. 利 (Unit 14) and 別 (Unit 36) have the two strokes too, but no person.'
  ),
  b(
    '途 và 送 (Bài 11) có nét kéo dài ở dưới giống nhau. Phần bên trong của 途 có mái nhọn giống 金 (Bài 1).',
    '途 and 送 (Unit 11) share the long stroke along the bottom. The inside of 途 has a pointed roof like 金 (Unit 1).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{台|たい}{風|ふう}で{大|おお}きな{木|き}が__{倒|たお}れました__。{電|でん}{車|しゃ}も{止|と}まっています。',
      meaning: b(
        'Bão làm một cái cây to bị đổ. Tàu điện cũng đang ngừng chạy.',
        'A big tree fell in the typhoon. The trains have stopped too.'
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: 'どうしたんですか？',
      meaning: b('Anh sao thế?', "What's wrong?")
    },
    {
      speaker: person('高橋'),
      ja: '{会|かい}{社|しゃ}へ{行|い}く__{途|と}{中|ちゅう}で__{車|くるま}が{壊|こわ}れて、__{困|こま}って__いるんです。',
      meaning: b(
        'Trên đường đi làm xe tôi bị hỏng, tôi đang không biết làm sao.',
        "My car broke down on the way to work, and I don't know what to do."
      )
    }
  ],
  [
    {
      ja: '{簡|かん}{単|たん}な{質|しつ}{問|もん}に__{答|こた}えられなくて__、__{恥|は}ずかしかった__です。',
      meaning: b(
        'Tôi không trả lời được một câu hỏi dễ nên xấu hổ quá.',
        "I couldn't answer an easy question and was so embarrassed."
      )
    }
  ],
  [
    {
      ja: '{去|きょ}{年|ねん}、{飼|か}っていた{犬|いぬ}が__{死|し}んで__、とても{悲|かな}しかったです。',
      meaning: b(
        'Năm ngoái con chó tôi nuôi bị chết, tôi rất buồn.',
        'Last year my dog died, and I was very sad.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '{駅|えき}の{前|まえ}に{人|ひと}が__{大|おお}{勢|ぜい}__いますね。',
      meaning: b('Trước ga đông người nhỉ.', 'There are a lot of people in front of the station.')
    },
    {
      speaker: person('ミラー'),
      ja: '{今|こん}{夜|や}、{花|はな}{火|び}があるんですよ。',
      meaning: b('Tối nay có bắn pháo hoa đấy chị.', 'There are fireworks tonight.')
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: 'ご{両|りょう}{親|しん}は{恋|れん}{愛|あい}{結|けっ}{婚|こん}ですか？',
      meaning: b('Bố mẹ anh yêu nhau rồi cưới à?', 'Did your parents marry for love?')
    },
    {
      speaker: person('鈴木'),
      ja: 'いいえ、__お{見|み}{合|あ}い__です。',
      meaning: b('Không, qua xem mặt đấy chị.', 'No, they met through an arranged introduction.')
    }
  ],
  [
    {
      ja: '{子|こ}どもの{病|びょう}{気|き}が{治|なお}って、__{安|あん}{心|しん}しました__。',
      meaning: b(
        'Con tôi khỏi bệnh nên tôi yên tâm rồi.',
        'My child got better, so I was relieved.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'バスも{電|でん}{車|しゃ}も{多|おお}いので、（　　）が{便|べん}{利|り}です。',
    choices: ['地震', '交通', '火事'],
    answer: '交通',
    word: words.traffic,
    why: b(
      'Xe buýt và tàu đều nhiều nên đi lại tiện.',
      'There are many buses and trains, so getting around is easy.'
    )
  },
  {
    ja: 'この{道|みち}は（　　）ので、{大|おお}きい{車|くるま}は{入|はい}れません。',
    choices: ['狭い', '広い', '短い'],
    answer: '狭い',
    word: words.narrow,
    why: b(
      'Đường này hẹp nên ô tô to không vào được.',
      "This road is narrow, so big cars can't get in."
    )
  },
  {
    ja: '{今|こん}{月|げつ}は{電|でん}{話|わ}（　　）が{高|たか}かったです。',
    choices: ['号', '室', '代'],
    answer: '代',
    word: w('{電|でん}{話|わ}{代|だい}', 'tiền điện thoại', 'phone bill'),
    why: b('Tháng này tiền điện thoại cao.', 'My phone bill was high this month.')
  },
  {
    ja: '{先|せん}{生|せい}の{質|しつ}{問|もん}に（　　）ました。',
    choices: ['倒れ', '答え', '通り'],
    answer: '答え',
    word: w('{答|こた}えました', 'đã trả lời', 'answered'),
    why: b('Tôi đã trả lời câu hỏi của thầy.', "I answered the teacher's question.")
  },
  {
    ja: '{友|とも}{達|だち}が（　　）{来|き}てくれました。',
    choices: ['複雑', '安心', '大勢'],
    answer: '大勢',
    word: words.manyPeople,
    why: b('Rất đông bạn bè đã đến với tôi.', 'A lot of friends came to see me.')
  },
  {
    ja: '{父|ちち}が{退|たい}{院|いん}して、（　　）しました。',
    choices: ['安心', '注意', '修理'],
    answer: '安心',
    word: w('{安|あん}{心|しん}しました', 'đã yên tâm', 'was relieved'),
    why: b(
      'Bố tôi ra viện rồi nên tôi yên tâm.',
      'My father left the hospital, and I was relieved.'
    )
  },
  {
    ja: '{旅|りょ}{行|こう}（　　）途中で、お{金|かね}がなくなりました。',
    choices: ['の', 'を', 'に'],
    answer: 'の',
    word: w(
      '{旅|りょ}{行|こう}の{途|と}{中|ちゅう}で',
      'giữa chuyến đi',
      'in the middle of a trip'
    ),
    why: b(
      'Giữa chuyến đi tôi hết tiền. Danh từ đi với の rồi đến 途中で.',
      'I ran out of money in the middle of my trip. A noun takes の before 途中で.'
    )
  },
  {
    ja: '{犬|いぬ}が（　　）、とても{悲|かな}しいです。',
    choices: ['死んで', '死にて', '死って'],
    answer: '死んで',
    word: w('{死|し}んで', 'chết (dạng て của 死にます)', 'dying (て form of 死にます)'),
    why: b('Con chó của tôi chết nên tôi rất buồn.', 'My dog died, and I am very sad.')
  }
];

const oppositeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{生|う}まれます ⇔（　　）',
    choices: ['死にます', '困ります', '倒れます'],
    answer: '死にます',
    word: words.die,
    why: b(
      '生まれます là sinh ra, 死にます là chết.',
      '生まれます is to be born, 死にます is to die.'
    )
  },
  {
    ja: '{広|ひろ}い ⇔（　　）',
    choices: ['短い', '汚い', '狭い'],
    answer: '狭い',
    word: words.narrow,
    why: b('広い là rộng, 狭い là hẹp.', '広い is wide, 狭い is narrow.')
  },
  {
    ja: 'きれいな{水|みず} ⇔（　　）{水|みず}',
    choices: ['複雑な', '汚い', '冷たい'],
    answer: '汚い',
    word: words.dirty,
    why: b(
      'きれいな水 là nước sạch, 汚い水 là nước bẩn.',
      'きれいな水 is clean water, 汚い水 is dirty water.'
    )
  },
  {
    ja: '{簡|かん}{単|たん}な ⇔（　　）',
    choices: ['複雑な', '大変な', '便利な'],
    answer: '複雑な',
    word: words.complicated,
    why: b('簡単な là đơn giản, 複雑な là phức tạp.', '簡単な is simple, 複雑な is complicated.')
  },
  {
    ja: '{質|しつ}{問|もん}します ⇔（　　）',
    choices: ['通ります', '答えます', '安心します'],
    answer: '答えます',
    word: words.answer,
    why: b(
      '質問します là hỏi, 答えます là trả lời.',
      '質問します is to ask, 答えます is to answer.'
    )
  }
];

const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{毎|まい}{晩|ばん}、{漢|かん}{字|じ}を（　　）{習|しゅう}します。',
    choices: ['複', '役', '復'],
    answer: '復',
    word: w('{復|ふく}{習|しゅう}します', 'ôn tập', 'to review (what you learned)'),
    why: b(
      'Mỗi tối tôi ôn chữ Hán. Bên trái của 復 chỉ có ba nét.',
      'I review kanji every evening. The left side of 復 has only three strokes.'
    )
  },
  {
    ja: 'かぜで（　　）が{３９|さんじゅうきゅう}{度|ど}あります。',
    choices: ['熱', '勢', '無'],
    answer: '熱',
    word: w('{熱|ねつ}', 'cơn sốt', 'fever'),
    why: b(
      'Tôi bị cảm, sốt 39 độ. Phần dưới của 熱 là bốn nét chấm.',
      'I have a cold and a fever of 39 degrees. 熱 has four dots at the bottom.'
    )
  },
  {
    ja: '{冬|ふゆ}、この{町|まち}は{白|しろ}い（　　）が{降|ふ}ります。',
    choices: ['震', '雪', '電'],
    answer: '雪',
    word: w('{雪|ゆき}', 'tuyết', 'snow'),
    why: b(
      'Mùa đông, ở thị trấn này có tuyết trắng rơi.',
      'In winter, white snow falls in this town.'
    )
  },
  {
    ja: 'すみません、かさを（　　）してください。',
    choices: ['代', '負', '貸'],
    answer: '貸',
    word: w('{貸|か}して', 'cho mượn', 'lend'),
    why: b(
      'Xin lỗi, cho tôi mượn cái ô. 貸 là 代 thêm 貝 ở dưới.',
      'Excuse me, please lend me an umbrella. 貸 is 代 with 貝 below it.'
    )
  },
  {
    ja: 'お{金|かね}がなくて、（　　）っています。',
    choices: ['困', '国', '図'],
    answer: '困',
    word: w('{困|こま}っています', 'đang gặp khó khăn', 'is in trouble'),
    why: b('Tôi đang khổ vì không có tiền.', "I'm in trouble because I have no money.")
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{日|に}{本|ほん}は__地震__が{多|おお}いです。',
    meaning: b('Nhật Bản hay có động đất.', 'Japan has a lot of earthquakes.'),
    choices: ['ちしん', 'じしん', 'じじん'],
    answer: 'じしん',
    word: words.earthquake
  },
  {
    ja: 'ゆうべ、うちの{近|ちか}くで__火事__がありました。',
    meaning: b('Tối qua có vụ cháy gần nhà tôi.', 'There was a fire near my house last night.'),
    choices: ['かじ', 'ひごと', 'かごと'],
    answer: 'かじ',
    word: words.fire
  },
  {
    ja: 'この{漢|かん}{字|じ}は__複雑です__。',
    meaning: b('Chữ Hán này phức tạp.', 'This kanji is complicated.'),
    choices: ['ふくさつです', 'ふっざつです', 'ふくざつです'],
    answer: 'ふくざつです',
    word: w('{複|ふく}{雑|ざつ}です', 'phức tạp', 'is complicated')
  },
  {
    ja: '{人|ひと}の{前|まえ}で{歌|うた}うのは__恥ずかしい__です。',
    meaning: b(
      'Hát trước mặt mọi người thì ngượng lắm.',
      'Singing in front of people is embarrassing.'
    ),
    choices: ['むずかしい', 'はずかしい', 'なつかしい'],
    answer: 'はずかしい',
    word: words.embarrassed
  },
  {
    ja: 'パーティーに{人|ひと}が__大勢__{来|き}ました。',
    meaning: b('Đông người đã đến dự tiệc.', 'Many people came to the party.'),
    choices: ['おおぜい', 'おおせい', 'だいぜい'],
    answer: 'おおぜい',
    word: words.manyPeople
  },
  {
    ja: '{買|か}い{物|もの}の__途中で__{友|とも}{達|だち}に{会|あ}いました。',
    meaning: b(
      'Đang đi mua sắm thì tôi gặp một người bạn.',
      'I met a friend while I was out shopping.'
    ),
    choices: ['とじゅうで', 'とちゅうで', 'とうちゅうで'],
    answer: 'とちゅうで',
    word: words.onTheWay
  },
  {
    ja: '{毎|まい}{日|にち}この{橋|はし}を__通ります__。',
    meaning: b('Ngày nào tôi cũng đi qua cây cầu này.', 'I cross this bridge every day.'),
    choices: ['もどります', 'かよります', 'とおります'],
    answer: 'とおります',
    word: words.passThrough
  },
  {
    ja: 'わたしの{部屋|へや}は__狭い__です。',
    meaning: b('Phòng của tôi chật.', 'My room is small.'),
    choices: ['せまい', 'ひろい', 'あまい'],
    answer: 'せまい',
    word: words.narrow
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'こうつう',
    after: '',
    choices: ['校通', '交通', '交週', '父通'],
    answer: '交通',
    word: words.traffic
  },
  {
    reading: 'し',
    after: 'にます',
    choices: ['北', '外', '夕', '死'],
    answer: '死',
    word: words.die
  },
  {
    reading: 'たお',
    after: 'れます',
    choices: ['倒', '利', '別', '側'],
    answer: '倒',
    word: words.fall
  },
  {
    reading: 'こま',
    after: 'ります',
    choices: ['国', '図', '困', '回'],
    answer: '困',
    word: words.inTrouble
  },
  {
    reading: 'きたな',
    after: 'い',
    choices: ['池', '汚', '注', '油'],
    answer: '汚',
    word: words.dirty
  },
  {
    reading: 'でんきだい',
    after: '',
    choices: ['電気貸', '電気袋', '電気台', '電気代'],
    answer: '電気代',
    word: words.electricityBill
  }
];

const meaningChoice = {
  shake: b('rung chuyển', 'shake, quake'),
  cross: b('giao nhau, qua lại', 'cross, mix'),
  replace: b('thay thế; tiền phải trả', 'replace; charge'),
  layers: b('nhiều lớp, kép', 'double, multiple'),
  mixed: b('lẫn lộn, tạp nham', 'mixed, miscellaneous'),
  narrow: b('hẹp', 'narrow'),
  shame: b('xấu hổ', 'shame, embarrassment'),
  trouble: b('khốn khó, khó xử', 'trouble'),
  death: b('chết', 'death, die'),
  fall: b('đổ, ngã', 'fall, collapse'),
  force: b('khí thế, sức mạnh', 'force, vigor'),
  route: b('đường đi', 'way, route'),
  snow: b('tuyết', 'snow'),
  electricity: b('điện', 'electricity'),
  school: b('trường học', 'school'),
  father: b('bố', 'father'),
  lend: b('cho mượn', 'lend'),
  bag: b('túi, bao', 'bag'),
  again: b('lặp lại, trở lại', 'again, return'),
  difficult: b('khó', 'difficult'),
  country: b('đất nước', 'country'),
  drawing: b('hình vẽ', 'drawing, plan'),
  heat: b('nóng, nhiệt', 'heat'),
  north: b('phía bắc', 'north'),
  send: b('gửi', 'send'),
  take: b('lấy', 'take'),
  separate: b('riêng, khác', 'separate, different'),
  dog: b('con chó', 'dog')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '震',
    choices: [
      meaningChoice.snow,
      meaningChoice.electricity,
      meaningChoice.shake,
      meaningChoice.fall
    ],
    answer: meaningChoice.shake,
    word: words.earthquake
  },
  {
    kanji: '交',
    choices: [meaningChoice.cross, meaningChoice.school, meaningChoice.father, meaningChoice.route],
    answer: meaningChoice.cross,
    word: words.traffic
  },
  {
    kanji: '代',
    choices: [meaningChoice.lend, meaningChoice.replace, meaningChoice.bag, meaningChoice.narrow],
    answer: meaningChoice.replace,
    word: words.electricityBill
  },
  {
    kanji: '困',
    choices: [
      meaningChoice.country,
      meaningChoice.drawing,
      meaningChoice.shame,
      meaningChoice.trouble
    ],
    answer: meaningChoice.trouble,
    word: words.inTrouble
  },
  {
    kanji: '複',
    choices: [meaningChoice.again, meaningChoice.layers, meaningChoice.mixed, meaningChoice.narrow],
    answer: meaningChoice.layers,
    word: words.complicated
  },
  {
    kanji: '恥',
    choices: [meaningChoice.shame, meaningChoice.take, meaningChoice.trouble, meaningChoice.death],
    answer: meaningChoice.shame,
    word: words.embarrassed
  },
  {
    kanji: '勢',
    choices: [meaningChoice.heat, meaningChoice.shake, meaningChoice.force, meaningChoice.fall],
    answer: meaningChoice.force,
    word: words.manyPeople
  },
  {
    kanji: '死',
    choices: [meaningChoice.north, meaningChoice.fall, meaningChoice.separate, meaningChoice.death],
    answer: meaningChoice.death,
    word: words.die
  },
  {
    kanji: '途',
    choices: [meaningChoice.send, meaningChoice.route, meaningChoice.cross, meaningChoice.again],
    answer: meaningChoice.route,
    word: words.onTheWay
  },
  {
    kanji: '雑',
    choices: [
      meaningChoice.difficult,
      meaningChoice.layers,
      meaningChoice.mixed,
      meaningChoice.force
    ],
    answer: meaningChoice.mixed,
    word: words.complicated
  },
  {
    kanji: '倒',
    choices: [meaningChoice.fall, meaningChoice.separate, meaningChoice.death, meaningChoice.lend],
    answer: meaningChoice.fall,
    word: words.fall
  },
  {
    kanji: '狭',
    choices: [meaningChoice.dog, meaningChoice.shame, meaningChoice.narrow, meaningChoice.trouble],
    answer: meaningChoice.narrow,
    word: words.narrow
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '震',
    hanViet: 'CHẤN',
    meanings: [meaningChoice.shake],
    kun: [],
    on: ['しん'],
    words: [words.earthquake],
    extraWords: [w('{震|しん}{度|ど}', 'độ rung chấn', 'seismic intensity')]
  },
  {
    char: '交',
    hanViet: 'GIAO',
    meanings: [meaningChoice.cross],
    kun: [],
    on: ['こう'],
    words: [words.traffic],
    extraWords: [w('{交|こう}{番|ばん}', 'bốt cảnh sát, đồn cảnh sát nhỏ', 'police box')]
  },
  {
    char: '代',
    hanViet: 'ĐẠI',
    meanings: [meaningChoice.replace],
    kun: [],
    on: ['だい'],
    words: [words.electricityBill, words.rent],
    extraWords: [w('{時|じ}{代|だい}', 'thời đại', 'era, period')]
  },
  {
    char: '複',
    hanViet: 'PHỨC',
    meanings: [meaningChoice.layers],
    kun: [],
    on: ['ふく'],
    words: [words.complicated]
  },
  {
    char: '雑',
    hanViet: 'TẠP',
    meanings: [meaningChoice.mixed],
    kun: [],
    on: ['ざつ', 'ざっ'],
    words: [words.complicated],
    extraWords: [w('{雑|ざっ}{誌|し}', 'tạp chí', 'magazine')]
  },
  {
    char: '狭',
    hanViet: 'HIỆP',
    meanings: [meaningChoice.narrow],
    kun: ['せま'],
    on: [],
    words: [words.narrow]
  },
  {
    char: '恥',
    hanViet: 'SỈ',
    meanings: [meaningChoice.shame],
    kun: ['は'],
    on: [],
    words: [words.embarrassed]
  },
  {
    char: '困',
    hanViet: 'KHỐN',
    meanings: [meaningChoice.trouble],
    kun: ['こま'],
    on: ['こん'],
    words: [words.inTrouble],
    extraWords: [w('{困|こん}{難|なん}', 'khó khăn, gian khó', 'difficulty, hardship')]
  },
  {
    char: '死',
    hanViet: 'TỬ',
    meanings: [meaningChoice.death],
    kun: ['し'],
    on: ['し'],
    words: [words.die],
    extraWords: [w('{死|し}{者|しゃ}', 'người chết', 'the dead')]
  },
  {
    char: '倒',
    hanViet: 'ĐẢO',
    meanings: [meaningChoice.fall],
    kun: ['たお'],
    on: [],
    words: [words.fall],
    extraWords: [w('{倒|たお}します', 'làm đổ, đánh gục', 'to knock down')]
  },
  {
    char: '勢',
    hanViet: 'THẾ',
    meanings: [meaningChoice.force],
    kun: [],
    on: ['ぜい'],
    words: [words.manyPeople]
  },
  {
    char: '途',
    hanViet: 'ĐỒ',
    meanings: [meaningChoice.route],
    kun: [],
    on: ['と'],
    words: [words.onTheWay]
  }
];

const unit39Content: Unit39Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{狭|せま}い',
        meaning: b('hẹp, chật', 'narrow, small (of a space)')
      }
    ],
    townCaption: b('Một thị trấn đi lại thuận tiện', 'A town that is easy to get around'),
    townNote: b(
      'Có cả tàu điện, xe buýt và taxi nên giao thông (交通) thuận tiện. Giữa hai tòa nhà là một con đường hẹp (狭い).',
      'With trains, buses and taxis, transportation (交通) is easy. Between the two buildings is a narrow (狭い) street.'
    ),
    scenesCaption: b(
      'Động đất, hỏa hoạn, cây đổ và lúc khó khăn',
      'An earthquake, a fire, a fallen tree and being in trouble'
    ),
    scenes: [
      {
        id: 'quake',
        word: '{地|じ}{震|しん}',
        meaning: b('động đất', 'earthquake')
      },
      {
        id: 'fire',
        word: '{火|か}{事|じ}',
        meaning: b('hỏa hoạn', 'fire')
      },
      {
        id: 'fall',
        word: '{倒|たお}れます',
        meaning: b('đổ, ngã', 'to fall down')
      },
      {
        id: 'trouble',
        word: '{困|こま}ります',
        meaning: b('khó xử', 'to be at a loss')
      }
    ]
  },
  partA: {
    kanji: '震交代複雑狭',
    groups: groupsA,
    tables: [chargesTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '恥困死倒勢途',
    groups: groupsB,
    tables: [readingsTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '39-A',
        '39-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Từ trái nghĩa', 'Opposites'),
      hint: taskHint(
        'Chọn từ trái nghĩa với từ đã cho.',
        'Choose the opposite of the word given.',
        '39-A',
        '39-B'
      ),
      questions: oppositeQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống. Có cả chữ của các bài trước.',
        'Choose the right kanji for the blank. Some come from earlier units.',
        '39-A',
        '39-B'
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
export function getUnit39Content(locale: Locale): Unit39Content {
  return unitContentIn(unit39Content, locale);
}
