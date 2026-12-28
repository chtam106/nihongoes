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
import { man, person, woman } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';

/** Unit 35: islands, bridges and harbors, life and hot water, the past, marriage, change. Written for this page only. */

export type Unit35Scene<T = string> = {
  id: 'marry' | 'change' | 'press';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit35Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  harborCaption: T;
  harborNote: T;
  scenesCaption: T;
  scenes: Unit35Scene<T>[];
};

export type Unit35Content<T = string> = UnitContent<T> & { picture: Unit35Picture<T> };

const words = {
  leaf: w('{葉|は}', 'lá cây', 'leaf'),
  bridge: w('{橋|はし}', 'cây cầu', 'bridge'),
  beyond: w('{向|む}こう', 'phía bên kia, phía đối diện', 'the other side, over there'),
  island: w('{島|しま}', 'hòn đảo', 'island'),
  harbor: w('{港|みなと}', 'bến cảng, hải cảng', 'harbor, port'),
  life: w('{生|せい}{活|かつ}', 'cuộc sống, sinh hoạt', 'life, daily life'),
  hotWater: w('お{湯|ゆ}', 'nước nóng', 'hot water'),
  hot: w('{熱|あつ}い', 'nóng (đồ vật, đồ ăn uống)', 'hot (a thing, food, a drink)'),
  place: w('{所|ところ}', 'nơi, chỗ', 'place'),
  neighborhood: w(
    '{近|きん}{所|じょ}',
    'hàng xóm, khu phố gần nhà',
    "neighborhood, near one's home"
  ),
  rooftop: w('{屋|おく}{上|じょう}', 'tầng thượng', 'rooftop'),
  nightBus: w('{夜|や}{行|こう}バス', 'xe buýt đêm', 'overnight bus'),
  longAgo: w('{昔|むかし}', 'ngày xưa', 'long ago, the old days'),
  cool: w('{涼|すず}しい', 'mát (thời tiết)', 'cool (weather)'),
  marry: w('{結|けっ}{婚|こん}します', 'kết hôn, lập gia đình', 'to get married'),
  change: w('{変|か}わります', 'thay đổi, đổi khác', 'to change (by itself)'),
  exchange: w(
    '{換|か}えます',
    'đổi (tiền, đồ lấy thứ khác)',
    'to exchange (money, one thing for another)'
  ),
  press: w('{押|お}します', 'ấn, bấm', 'to press, to push'),
  input: w('{入|にゅう}{力|りょく}します', 'nhập vào (máy tính)', 'to enter (into a computer)'),
  attach: w('{付|つ}けます', 'gắn, đánh (dấu)', 'to attach, to put (a mark)'),
  correct: w('{正|ただ}しい', 'đúng, chính xác', 'correct, right'),
  chance: w('{機|き}{会|かい}', 'cơ hội, dịp', 'chance, opportunity'),
  reception: w('{受|うけ}{付|つけ}', 'quầy lễ tân', 'reception desk')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Lá cây, hòn đảo và bến cảng', 'Leaves, islands and harbors'),
    words: [words.leaf, words.island, words.harbor],
    notes: [
      b(
        '葉 đọc giống 歯 (răng, Bài 34), đều là は. Nhìn chữ là biết ngay nghĩa.',
        '葉 sounds like 歯 (tooth, Unit 34): both are は. The kanji shows which one it is.'
      ),
      b(
        '港 đứng một mình đọc là みなと. Trong 空港 (sân bay, "cảng trên trời") nó đọc là こう.',
        'On its own 港 is みなと. In 空港 (airport, a "sky harbor") it is こう.'
      )
    ]
  },
  {
    title: b('Cây cầu và phía bên kia', 'A bridge and the other side'),
    words: [words.bridge, words.beyond],
    notes: [
      b(
        '向こう là phía bên kia của một vật ở giữa: 川の向こう là bên kia sông, 橋の向こう là bên kia cầu.',
        '向こう is the far side of something: 川の向こう is across the river, 橋の向こう is on the other side of the bridge.'
      )
    ]
  },
  {
    title: b('Cuộc sống và nước nóng', 'Life and hot water'),
    words: [words.life, words.hotWater, words.hot],
    notes: [
      b(
        'Nước nóng có từ riêng là お湯, còn 水 là nước lạnh hoặc nước thường.',
        'Hot water has its own word, お湯. 水 is cold or ordinary water.'
      ),
      b(
        'あつい khi nói về thời tiết được viết bằng một chữ khác là 暑い. 熱い dùng cho đồ vật, đồ ăn, nước.',
        'For the weather, あつい is written with another kanji, 暑い. 熱い is for things, food and water.'
      )
    ]
  },
  {
    title: b('Nơi chốn: từ mới với chữ đã biết', 'Places: new words with known kanji'),
    words: [words.place, words.neighborhood, words.rooftop, words.nightBus],
    notes: [
      b(
        '所 đọc là ところ khi đứng một mình, đọc là しょ trong 住所, và đọc là じょ trong 近所.',
        '所 is ところ on its own, しょ in 住所 and じょ in 近所.'
      ),
      b(
        'Chữ 屋 (Bài 20) đọc là や trong 本屋, đọc là おく trong 屋上: phía trên (上) của ngôi nhà.',
        '屋 (Unit 20) is や in 本屋 and おく in 屋上, the top (上) of a building.'
      )
    ]
  }
];

const readingTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: một chữ, hai kiểu đọc', 'Summary: one kanji, two kinds of reading'),
  columns: [b('Chữ', 'Kanji'), b('KUN', 'KUN'), b('ON', 'ON')],
  rows: [
    [{ ja: '近' }, { ja: '{近|ちか}い' }, { ja: '{近|きん}{所|じょ}' }],
    [{ ja: '所' }, { ja: '{所|ところ}' }, { ja: '{住|じゅう}{所|しょ}' }],
    [{ ja: '屋' }, { ja: '{本|ほん}{屋|や}' }, { ja: '{屋|おく}{上|じょう}' }],
    [{ ja: '港' }, { ja: '{港|みなと}' }, { ja: '{空|くう}{港|こう}' }],
    [{ ja: '熱' }, { ja: '{熱|あつ}い' }, { ja: '{熱|ねつ}' }],
    [{ ja: '夜' }, { ja: '{夜|よる}' }, { ja: '{夜|や}{行|こう}バス' }]
  ],
  notes: [
    b(
      '熱 đứng một mình đọc là ねつ (cơn sốt), có い theo sau đọc là あつい (nóng).',
      '熱 on its own is ねつ (a fever). With い after it, it is あつい (hot).'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 湯 và 場 (Bài 25) có bên phải giống hệt nhau. Bên trái của 湯 là 氵 (nước), bên trái của 場 là 土 (đất).',
    'The easiest to mix up: 湯 and 場 (Unit 25) have the same right side. On the left 湯 has 氵 (water) and 場 has 土 (earth).'
  ),
  b(
    '活 và 話 (Bài 9) cũng có bên phải giống nhau. Bên trái của 活 là 氵, bên trái của 話 là 言.',
    '活 and 話 (Unit 9) also share the right side. On the left 活 has 氵 and 話 has 言.'
  ),
  b(
    '島 và 鳥 (Bài 27): phần dưới của 島 là 山 (núi), phần dưới của 鳥 là bốn nét chấm. Để dễ nhớ: đảo là ngọn núi giữa biển cho chim đậu.',
    '島 and 鳥 (Unit 27): 島 has 山 (mountain) at the bottom, 鳥 has four dots. To remember it: an island is a mountain in the sea where birds rest.'
  ),
  b(
    '葉 và 菓 (Bài 34) đều có 艹 ở trên và 木 ở dưới. Ở giữa, 葉 có 世 (Bài 25).',
    '葉 and 菓 (Unit 34) both have 艹 on top and 木 at the bottom. In the middle 葉 has 世 (Unit 25).'
  ),
  b(
    '向 và 同 (Bài 16): 向 có một nét phẩy ngắn trên đỉnh, 同 có thêm một nét ngang ở phía trên 口.',
    '向 and 同 (Unit 16): 向 has a short slanted stroke on top, 同 has a horizontal line above its 口.'
  ),
  b(
    '橋 và 校 (Bài 5) đều có 木 (gỗ) ở bên trái. Phần dưới bên phải của 橋 giống phần dưới của 高 (Bài 6).',
    '橋 and 校 (Unit 5) both have 木 (wood) on the left. The lower right of 橋 is like the bottom of 高 (Unit 6).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'きれいな__{葉|は}__を{拾|ひろ}って、{本|ほん}の{間|あいだ}に{入|い}れておきました。',
      meaning: b(
        'Tôi đã nhặt một chiếc lá đẹp rồi kẹp vào trong quyển sách.',
        'I picked up a pretty leaf and put it between the pages of a book.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'あの__{橋|はし}__を{渡|わた}れば、どこへ{行|い}けますか？',
      meaning: b(
        'Qua cây cầu kia thì đi được đến đâu hả anh?',
        'Where can you get to if you cross that bridge?'
      )
    },
    {
      speaker: man('運転手'),
      ja: '__{向|む}こう__の__{島|しま}__へ{行|い}けますよ。',
      meaning: b(
        'Đi được đến hòn đảo bên kia đấy chị.',
        'You can get to the island on the other side.'
      )
    }
  ],
  [
    {
      ja: '{窓|まど}から__{港|みなと}__が{見|み}えます。{毎|まい}{朝|あさ}、{船|ふね}の{音|おと}が{聞|き}こえます。',
      meaning: b(
        'Từ cửa sổ nhìn thấy bến cảng. Mỗi sáng tôi nghe thấy tiếng tàu.',
        'I can see the harbor from my window. Every morning I hear the ships.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{日|に}{本|ほん}の__{生|せい}{活|かつ}__はどうですか？',
      meaning: b('Cuộc sống ở Nhật thế nào anh?', 'How is life in Japan?')
    },
    {
      speaker: person('アレックス'),
      ja: '{楽|たの}しいです。でも、おふろの__お{湯|ゆ}__が__{熱|あつ}くて__、なかなか{入|はい}れません。',
      meaning: b(
        'Vui lắm. Nhưng nước trong bồn tắm nóng quá, mãi tôi không vào được.',
        "It's fun. But the bath water is so hot that I can hardly get in."
      )
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '__{近|きん}{所|じょ}__に、{静|しず}かに{勉|べん}{強|きょう}できる__{所|ところ}__がありますか？',
      meaning: b(
        'Gần nhà bạn có chỗ nào yên tĩnh để học không?',
        'Is there anywhere in your neighborhood to study quietly?'
      )
    },
    {
      speaker: person('トム'),
      ja: 'ええ。{駅|えき}の{前|まえ}の{図|と}{書|しょ}{館|かん}がいいですよ。',
      meaning: b(
        'Có chứ. Thư viện trước ga hay đấy.',
        'Yes. The library in front of the station is good.'
      )
    }
  ],
  [
    {
      ja: 'マンションの__{屋|おく}{上|じょう}__から{花|はな}{火|び}が{見|み}えます。',
      meaning: b(
        'Từ tầng thượng của chung cư nhìn thấy pháo hoa.',
        'You can see the fireworks from the roof of the apartment building.'
      )
    }
  ],
  [
    {
      ja: '__{夜|や}{行|こう}バス__で{行|い}けば、{朝|あさ}{６|ろく}{時|じ}に{京|きょう}{都|と}に{着|つ}きます。',
      meaning: b(
        'Đi xe buýt đêm thì 6 giờ sáng đến Kyoto.',
        "If you take the overnight bus, you'll arrive in Kyoto at 6 in the morning."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Ngày xưa và trời mát', 'The old days and cool weather'),
    words: [words.longAgo, words.cool],
    notes: [
      b(
        '昔 đứng đầu câu không cần trợ từ: 昔、ここに学校がありました. Trước danh từ thì thêm の: 昔の写真.',
        '昔 at the beginning of a sentence needs no particle: 昔、ここに学校がありました. Before a noun it takes の: 昔の写真.'
      ),
      b(
        '涼しい là mát dễ chịu. Chạm vào thấy lạnh thì dùng 冷たい (Bài 32).',
        '涼しい is pleasantly cool weather. For something cold to the touch say 冷たい (Unit 32).'
      )
    ]
  },
  {
    title: b('Kết hôn', 'Marriage'),
    words: [words.marry],
    notes: [
      b(
        '結婚 đọc là けっこん, có âm ngắt sau け. Người mình kết hôn cùng đi với と: 田中さんと結婚します.',
        '結婚 is read けっこん, with a short stop after け. The person you marry takes と: 田中さんと結婚します.'
      )
    ]
  },
  {
    title: b('Thay đổi và đổi lấy', 'Changing and exchanging'),
    words: [words.change, words.exchange],
    notes: [
      b(
        'Hai chữ 変 và 換 ở đây đều đọc là か. 変わります đi với が: thứ gì đó tự đổi khác. 換えます đi với を: đưa một thứ để lấy thứ khác, như 円をドルに換えます (đổi yên sang đô la).',
        '変 and 換 are both read か here. 変わります takes が: something becomes different. 換えます takes を: you give one thing for another, as in 円をドルに換えます (to change yen into dollars).'
      )
    ]
  },
  {
    title: b('Dùng máy móc: ấn, nhập và gắn', 'Using machines: press, enter, attach'),
    words: [words.press, words.input, words.attach],
    notes: [
      b(
        '入力 là 入 (vào) + 力 (sức, Bài 28). Trong từ này 力 đọc là りょく, đứng một mình nó đọc là ちから.',
        '入力 is 入 (enter) + 力 (power, Unit 28). 力 is りょく here and ちから on its own.'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.correct, words.chance, words.reception],
    notes: [
      b(
        'Chữ 正 (Bài 25) đọc là しょう trong お正月, đọc là ただ trong 正しい.',
        '正 (Unit 25) is しょう in お正月 and ただ in 正しい.'
      ),
      b(
        '機会 (cơ hội) đọc giống きかい (máy móc). Chữ thứ hai của 機会 là 会 (gặp).',
        '機会 (chance) sounds just like きかい (machine). The second kanji of 機会 is 会 (to meet).'
      ),
      b(
        '受付 viết không có hiragana nhưng đọc là うけつけ, từ 受けます (うけます) và 付けます (つけます).',
        '受付 has no hiragana but is read うけつけ, from 受けます (うけます) and 付けます (つけます).'
      )
    ]
  }
];

const changeTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: ba động từ đọc là か', 'Summary: three verbs read か'),
  columns: [b('Động từ', 'Verb'), b('Nghĩa', 'Meaning'), b('Ví dụ', 'Example')],
  rows: [
    [
      { ja: '{変|か}わります' },
      b('(thứ gì đó) thay đổi', '(it) changes'),
      { ja: '{色|いろ}が{変|か}わります' }
    ],
    [
      { ja: '{変|か}えます' },
      b('thay đổi (thứ gì đó)', 'to change (it)'),
      { ja: '{時|じ}{間|かん}を{変|か}えます' }
    ],
    [
      { ja: '{換|か}えます' },
      b('đổi lấy thứ khác', 'to swap for another'),
      { ja: 'お{金|かね}を{換|か}えます' }
    ]
  ]
};

const lookAlikesB = [
  b(
    '昔 và 借 (Bài 11): 借 là 昔 thêm người (亻) ở bên trái.',
    '昔 and 借 (Unit 11): 借 is 昔 with a person (亻) on the left.'
  ),
  b(
    '涼 là 氵 (nước) + 京 (Bài 15). Để dễ nhớ: kinh đô ở gần nước thì mát.',
    '涼 is 氵 (water) + 京 (Unit 15). To remember it: a capital by the water is cool.'
  ),
  b(
    'Dễ nhầm: 結, 組 (Bài 34) và 終 (Bài 16) có bên trái giống nhau (糸, sợi chỉ). Bên phải của 結 kết thúc bằng 口.',
    'Easy to mix up: 結, 組 (Unit 34) and 終 (Unit 16) have the same left side (糸, thread). The right side of 結 ends with 口.'
  ),
  b(
    '婚, 始 (Bài 24) và 妹 (Bài 19) đều có 女 (phụ nữ) ở bên trái. Góc dưới bên phải của 婚 là 日.',
    '婚, 始 (Unit 24) and 妹 (Unit 19) all have 女 (woman) on the left. The lower right of 婚 is 日.'
  ),
  b(
    '押, 換, 投 (Bài 33) và 持 (Bài 17) đều có 扌 (bàn tay) ở bên trái, đều là việc làm bằng tay. Bên phải của 押 trông như 田 có nét dọc kéo dài xuống dưới.',
    '押, 換, 投 (Unit 33) and 持 (Unit 17) all have 扌 (hand) on the left: they are things you do with your hands. The right side of 押 looks like 田 with its vertical line going down below it.'
  ),
  b('変 và 夏 (Bài 18) có phần dưới giống nhau.', '変 and 夏 (Unit 18) have the same bottom.')
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('学生'),
      ja: '__{昔|むかし}__、ここに{何|なに}がありましたか？',
      meaning: b('Ngày xưa ở đây có gì vậy bác?', 'What was here in the old days?')
    },
    {
      speaker: man('大家'),
      ja: '{映|えい}{画|が}{館|かん}がありました。{町|まち}はずいぶん__{変|か}わりました__。',
      meaning: b(
        'Có một rạp chiếu phim. Thị trấn thay đổi khá nhiều rồi.',
        'There was a movie theater. The town has changed quite a lot.'
      )
    }
  ],
  [
    {
      ja: 'この{部屋|へや}は、{窓|まど}を{開|あ}ければ__{涼|すず}しく__なります。',
      meaning: b(
        'Phòng này nếu mở cửa sổ ra thì sẽ mát.',
        'This room gets cool if you open the window.'
      )
    }
  ],
  [
    {
      speaker: person('渡辺'),
      ja: '{来|らい}{月|げつ}、__{結|けっ}{婚|こん}する__んです。',
      meaning: b('Tháng sau tôi kết hôn anh ạ.', "I'm getting married next month.")
    },
    {
      speaker: person('高橋'),
      ja: 'おめでとうございます。',
      meaning: b('Chúc mừng chị.', 'Congratulations!')
    }
  ],
  [
    {
      ja: '{旅|りょ}{行|こう}のまえに、{銀|ぎん}{行|こう}で{円|えん}をドルに__{換|か}えて__おきます。',
      meaning: b(
        'Trước chuyến du lịch, tôi đổi sẵn yên sang đô la ở ngân hàng.',
        'Before the trip I change yen into dollars at the bank.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'コピーしたいんですが、どうすればいいですか？',
      meaning: b(
        'Tôi muốn photocopy thì phải làm thế nào anh?',
        "I'd like to make a copy. What should I do?"
      )
    },
    {
      speaker: man('係員'),
      ja: 'まず、{番|ばん}{号|ごう}を__{入|にゅう}{力|りょく}して__、{次|つぎ}に、このボタンを__{押|お}して__ください。',
      meaning: b(
        'Đầu tiên chị nhập mã số, sau đó bấm nút này nhé.',
        'First enter your number, then press this button.'
      )
    }
  ],
  [
    {
      ja: '__{正|ただ}しい__{答|こた}えに{丸|まる}を__{付|つ}けて__ください。',
      meaning: b('Hãy khoanh tròn vào câu trả lời đúng.', 'Please circle the correct answer.')
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: '{部|ぶ}{長|ちょう}と{話|はな}す__{機|き}{会|かい}__がありますか？',
      meaning: b(
        'Anh có dịp nói chuyện với trưởng phòng không?',
        'Do you get a chance to talk to the department manager?'
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ。{毎|まい}{朝|あさ}、__{受|うけ}{付|つけ}__の{前|まえ}で{会|あ}いますから。',
      meaning: b(
        'Có, vì sáng nào chúng tôi cũng gặp nhau ở trước quầy lễ tân.',
        'Yes, we meet in front of the reception desk every morning.'
      )
    }
  ]
];

/** The choices share a part: 昜, 舌, 鳥, 昔, 京, 木 or 扌. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{外|がい}{国|こく}での{生|せい}（　　）は{大|たい}{変|へん}ですが、{楽|たの}しいです。',
    choices: ['話', '活', '海'],
    answer: '活',
    word: words.life,
    why: b('Cuộc sống ở nước ngoài vất vả nhưng vui.', 'Life abroad is hard, but fun.')
  },
  {
    ja: 'お（　　）がありませんから、コーヒーが{飲|の}めません。',
    choices: ['場', '港', '湯'],
    answer: '湯',
    word: words.hotWater,
    why: b(
      'Không có nước nóng nên không uống cà phê được.',
      "There is no hot water, so I can't have coffee."
    )
  },
  {
    ja: '{船|ふね}で{小|ちい}さい（　　）へ{行|い}きました。',
    choices: ['島', '鳥', '漢'],
    answer: '島',
    word: words.island,
    why: b('Tôi đã đi tàu đến một hòn đảo nhỏ.', 'I went to a small island by ship.')
  },
  {
    ja: '（　　）、{祖|そ}{父|ふ}は{医|い}{者|しゃ}でした。',
    choices: ['借', '昔', '者'],
    answer: '昔',
    word: words.longAgo,
    why: b('Ngày xưa ông tôi là bác sĩ.', 'My grandfather used to be a doctor long ago.')
  },
  {
    ja: '{夏|なつ}でも、{山|やま}の{上|うえ}は（　　）しいです。',
    choices: ['京', '涼', '海'],
    answer: '涼',
    word: words.cool,
    why: b('Dù là mùa hè, trên núi vẫn mát.', 'Even in summer it is cool on top of the mountain.')
  },
  {
    ja: '{大|おお}きい{川|かわ}に{新|あたら}しい（　　）ができました。',
    choices: ['橋', '校', '横'],
    answer: '橋',
    word: words.bridge,
    why: b(
      'Trên con sông lớn đã có một cây cầu mới.',
      'A new bridge has been built over the big river.'
    )
  }
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{駅|えき}の{名|な}{前|まえ}が（　　）ました。',
    choices: ['換え', '変わり', '付け'],
    answer: '変わり',
    word: words.change,
    why: b(
      'Tên nhà ga đã thay đổi. Có が nên dùng 変わります.',
      'The name of the station has changed. With が it is 変わります.'
    )
  },
  {
    ja: '{円|えん}をドルに（　　）たいんですが、{銀|ぎん}{行|こう}はどこですか？',
    choices: ['変わり', '結婚し', '換え'],
    answer: '換え',
    word: words.exchange,
    why: b(
      'Tôi muốn đổi yên sang đô la, ngân hàng ở đâu ạ?',
      "I'd like to change yen into dollars. Where is the bank?"
    )
  },
  {
    ja: '{会|かい}{社|しゃ}の（　　）の{人|ひと}に{名|な}{前|まえ}を{言|い}いました。',
    choices: ['受付', '機会', '港'],
    answer: '受付',
    word: words.reception,
    why: b(
      'Tôi đã nói tên với người ở quầy lễ tân của công ty.',
      'I gave my name to the person at the company reception desk.'
    )
  },
  {
    ja: '{外|がい}{国|こく}の{人|ひと}と{話|はな}す（　　）が{少|すく}ないです。',
    choices: ['屋上', '機会', '受付'],
    answer: '機会',
    word: words.chance,
    why: b(
      'Tôi ít có cơ hội nói chuyện với người nước ngoài.',
      'I have few chances to talk with people from other countries.'
    )
  },
  {
    ja: '{天|てん}{気|き}がよければ、ビルの（　　）から{海|うみ}が{見|み}えます。',
    choices: ['屋上', '生活', '機会'],
    answer: '屋上',
    word: words.rooftop,
    why: b(
      'Nếu trời đẹp thì từ tầng thượng của tòa nhà nhìn thấy biển.',
      'If the weather is good, you can see the sea from the roof of the building.'
    )
  },
  {
    ja: 'パソコンに{住|じゅう}{所|しょ}を（　　）してください。',
    choices: ['結婚', '生活', '入力'],
    answer: '入力',
    word: words.input,
    why: b('Hãy nhập địa chỉ vào máy tính.', 'Please enter your address on the computer.')
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '__近所__の{人|ひと}はとても{親|しん}{切|せつ}です。',
    choices: ['ちかじょ', 'きんじょ', 'きんところ'],
    answer: 'きんじょ',
    word: words.neighborhood,
    why: b('Hàng xóm rất tốt bụng.', 'The people in my neighborhood are very kind.')
  },
  {
    ja: '{電|でん}{車|しゃ}で__空港__へ{行|い}きます。',
    choices: ['くうこう', 'そらこう', 'くうごう'],
    answer: 'くうこう',
    word: w('{空|くう}{港|こう}', 'sân bay', 'airport'),
    why: b('Tôi đi tàu điện đến sân bay.', 'I go to the airport by train.')
  },
  {
    ja: 'お__正月__に{国|くに}へ{帰|かえ}ります。',
    choices: ['ただがつ', 'せいげつ', 'しょうがつ'],
    answer: 'しょうがつ',
    word: w('お{正|しょう}{月|がつ}', 'Tết Dương lịch, năm mới', "New Year's"),
    why: b('Tết Dương lịch tôi về nước.', "I'm going back to my country for New Year's.")
  },
  {
    ja: '{明|あか}るい__所__で{本|ほん}を{読|よ}みましょう。',
    choices: ['しょ', 'ところ', 'どころ'],
    answer: 'ところ',
    word: words.place,
    why: b('Hãy đọc sách ở chỗ sáng.', "Let's read in a well-lit place.")
  },
  {
    ja: '__熱い__お{茶|ちゃ}が{飲|の}みたいです。',
    choices: ['あつい', 'ねつい', 'さむい'],
    answer: 'あつい',
    word: words.hot,
    why: b('Tôi muốn uống trà nóng.', "I'd like to drink hot tea.")
  },
  {
    ja: '__夜行__バスで{大|おお}{阪|さか}へ{行|い}きました。',
    choices: ['よるこう', 'やこう', 'よるいき'],
    answer: 'やこう',
    word: words.nightBus,
    why: b('Tôi đã đi Osaka bằng xe buýt đêm.', 'I went to Osaka by overnight bus.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'この{木|き}の__葉__は{大|おお}きいです。',
    meaning: b('Lá của cây này to.', 'The leaves of this tree are big.'),
    choices: ['は', 'はな', 'き'],
    answer: 'は',
    word: words.leaf
  },
  {
    ja: '{川|かわ}の__向こう__に{学|がっ}{校|こう}があります。',
    meaning: b('Bên kia sông có một trường học.', 'There is a school across the river.'),
    choices: ['ほうこう', 'もこう', 'むこう'],
    answer: 'むこう',
    word: words.beyond
  },
  {
    ja: '__港__に{大|おお}きい{船|ふね}が{止|と}まっています。',
    meaning: b('Ở bến cảng có một con tàu lớn đang đậu.', 'A big ship is in the harbor.'),
    choices: ['みどり', 'みなと', 'みなみ'],
    answer: 'みなと',
    word: words.harbor
  },
  {
    ja: '{姉|あね}は{６|ろく}{月|がつ}に__結婚します__。',
    meaning: b('Chị tôi sẽ kết hôn vào tháng 6.', 'My older sister is getting married in June.'),
    choices: ['けつこんします', 'けこんします', 'けっこんします'],
    answer: 'けっこんします',
    word: words.marry
  },
  {
    ja: '{秋|あき}になると、{山|やま}の{色|いろ}が__変わります__。',
    meaning: b(
      'Đến mùa thu, màu sắc của núi thay đổi.',
      'When autumn comes, the color of the mountains changes.'
    ),
    choices: ['かわります', 'まわります', 'へわります'],
    answer: 'かわります',
    word: words.change
  },
  {
    ja: '__正しい__{漢|かん}{字|じ}を{選|えら}んでください。',
    meaning: b('Hãy chọn chữ Hán đúng.', 'Please choose the correct kanji.'),
    choices: ['うれしい', 'ただしい', 'やさしい'],
    answer: 'ただしい',
    word: words.correct
  },
  {
    ja: '__受付__は{１階|いっかい}です。',
    meaning: b('Quầy lễ tân ở tầng 1.', 'The reception desk is on the first floor.'),
    choices: ['うけづき', 'じゅつき', 'うけつけ'],
    answer: 'うけつけ',
    word: words.reception
  },
  {
    ja: '{名|な}{前|まえ}にふりがなを__付けます__。',
    meaning: b('Tôi ghi furigana cho tên.', 'I add furigana to my name.'),
    choices: ['つけます', 'あけます', 'ふけます'],
    answer: 'つけます',
    word: words.attach
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'しま',
    after: '',
    choices: ['鳥', '山', '島', '高'],
    answer: '島',
    word: words.island
  },
  {
    reading: 'すず',
    after: 'しい',
    choices: ['涼', '京', '冷', '湯'],
    answer: '涼',
    word: words.cool
  },
  {
    reading: 'お',
    after: 'します',
    choices: ['投', '換', '持', '押'],
    answer: '押',
    word: words.press
  },
  {
    reading: 'きかい',
    after: '',
    choices: ['気会', '機会', '機海', '帰会'],
    answer: '機会',
    word: words.chance
  },
  {
    reading: 'にゅうりょく',
    after: 'します',
    choices: ['人力', '入力', '入方', '八力'],
    answer: '入力',
    word: words.input
  },
  {
    reading: 'おくじょう',
    after: '',
    choices: ['室上', '屋場', '屋上', '家上'],
    answer: '屋上',
    word: words.rooftop
  }
];

const meaningChoice = {
  leaf: b('lá cây', 'leaf'),
  bridge: b('cây cầu', 'bridge'),
  toward: b('hướng về', 'to face, toward'),
  island: b('hòn đảo', 'island'),
  harbor: b('bến cảng', 'harbor'),
  alive: b('sống, hoạt động', 'to be alive, active'),
  hotWater: b('nước nóng', 'hot water'),
  longAgo: b('ngày xưa', 'long ago'),
  cool: b('mát', 'cool'),
  tie: b('buộc, kết lại', 'to tie, to join'),
  marriage: b('cưới', 'marriage'),
  change: b('thay đổi', 'to change'),
  exchange: b('đổi lấy', 'to exchange'),
  press: b('ấn', 'to press'),
  bird: b('chim', 'bird'),
  mountain: b('núi', 'mountain'),
  sweets: b('bánh kẹo', 'sweets'),
  flower: b('hoa', 'flower'),
  place: b('nơi, bãi', 'place'),
  sea: b('biển', 'sea'),
  same: b('giống nhau', 'same'),
  speak: b('nói chuyện', 'to talk'),
  borrow: b('mượn', 'to borrow'),
  capital: b('kinh đô', 'capital'),
  end: b('kết thúc', 'to end'),
  youngerSister: b('em gái', 'younger sister'),
  summer: b('mùa hè', 'summer'),
  throw: b('ném', 'to throw'),
  hold: b('cầm, mang', 'to hold, to carry'),
  school: b('trường học', 'school')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '葉',
    choices: [meaningChoice.flower, meaningChoice.leaf, meaningChoice.sweets, meaningChoice.bridge],
    answer: meaningChoice.leaf,
    word: words.leaf
  },
  {
    kanji: '橋',
    choices: [meaningChoice.school, meaningChoice.harbor, meaningChoice.leaf, meaningChoice.bridge],
    answer: meaningChoice.bridge,
    word: words.bridge
  },
  {
    kanji: '島',
    choices: [meaningChoice.island, meaningChoice.bird, meaningChoice.mountain, meaningChoice.sea],
    answer: meaningChoice.island,
    word: words.island
  },
  {
    kanji: '湯',
    choices: [meaningChoice.place, meaningChoice.sea, meaningChoice.hotWater, meaningChoice.cool],
    answer: meaningChoice.hotWater,
    word: words.hotWater
  },
  {
    kanji: '活',
    choices: [meaningChoice.speak, meaningChoice.alive, meaningChoice.sea, meaningChoice.island],
    answer: meaningChoice.alive,
    word: words.life
  },
  {
    kanji: '港',
    choices: [
      meaningChoice.hotWater,
      meaningChoice.toward,
      meaningChoice.same,
      meaningChoice.harbor
    ],
    answer: meaningChoice.harbor,
    word: words.harbor
  },
  {
    kanji: '昔',
    choices: [meaningChoice.borrow, meaningChoice.end, meaningChoice.longAgo, meaningChoice.change],
    answer: meaningChoice.longAgo,
    word: words.longAgo
  },
  {
    kanji: '涼',
    choices: [
      meaningChoice.cool,
      meaningChoice.capital,
      meaningChoice.hotWater,
      meaningChoice.alive
    ],
    answer: meaningChoice.cool,
    word: words.cool
  },
  {
    kanji: '婚',
    choices: [
      meaningChoice.youngerSister,
      meaningChoice.tie,
      meaningChoice.longAgo,
      meaningChoice.marriage
    ],
    answer: meaningChoice.marriage,
    word: words.marry
  },
  {
    kanji: '変',
    choices: [meaningChoice.summer, meaningChoice.change, meaningChoice.press, meaningChoice.end],
    answer: meaningChoice.change,
    word: words.change
  },
  {
    kanji: '押',
    choices: [meaningChoice.throw, meaningChoice.hold, meaningChoice.press, meaningChoice.exchange],
    answer: meaningChoice.press,
    word: words.press
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '葉',
    hanViet: 'DIỆP',
    meanings: [meaningChoice.leaf],
    kun: ['は'],
    on: [],
    words: [words.leaf],
    extraWords: [
      w('{言|こと}{葉|ば}', 'từ ngữ, ngôn ngữ', 'word, language'),
      w('{落|お}ち{葉|ば}', 'lá rụng', 'fallen leaves')
    ],
    note: b('Trong 言葉 và 落ち葉, は đọc thành ば.', 'In 言葉 and 落ち葉, は becomes ば.')
  },
  {
    char: '橋',
    hanViet: 'KIỀU',
    meanings: [meaningChoice.bridge],
    kun: ['はし'],
    on: ['きょう'],
    words: [words.bridge],
    extraWords: [w('{歩|ほ}{道|どう}{橋|きょう}', 'cầu vượt cho người đi bộ', 'pedestrian bridge')]
  },
  {
    char: '向',
    hanViet: 'HƯỚNG',
    meanings: [meaningChoice.toward],
    kun: ['む'],
    on: ['こう'],
    words: [words.beyond],
    extraWords: [w('{方|ほう}{向|こう}', 'phương hướng', 'direction')]
  },
  {
    char: '島',
    hanViet: 'ĐẢO',
    meanings: [meaningChoice.island],
    kun: ['しま'],
    on: ['とう'],
    words: [words.island],
    extraWords: [
      w('{島|しま}{国|ぐに}', 'đảo quốc', 'island country'),
      w('{半|はん}{島|とう}', 'bán đảo', 'peninsula')
    ]
  },
  {
    char: '港',
    hanViet: 'CẢNG',
    meanings: [meaningChoice.harbor],
    kun: ['みなと'],
    on: ['こう'],
    words: [words.harbor],
    extraWords: [w('{空|くう}{港|こう}', 'sân bay', 'airport')]
  },
  {
    char: '活',
    hanViet: 'HOẠT',
    meanings: [meaningChoice.alive],
    kun: [],
    on: ['かつ'],
    words: [words.life],
    extraWords: [w('{活|かつ}{動|どう}', 'hoạt động', 'activity')]
  },
  {
    char: '湯',
    hanViet: 'THANG',
    meanings: [meaningChoice.hotWater],
    kun: ['ゆ'],
    on: [],
    words: [words.hotWater],
    extraWords: [w('{湯|ゆ}{気|げ}', 'hơi nước nóng', 'steam')]
  },
  {
    char: '昔',
    hanViet: 'TÍCH',
    meanings: [meaningChoice.longAgo],
    kun: ['むかし'],
    on: [],
    words: [words.longAgo],
    extraWords: [w('{昔|むかし}{話|ばなし}', 'truyện cổ tích', 'old tale, folk tale')]
  },
  {
    char: '涼',
    hanViet: 'LƯƠNG',
    meanings: [meaningChoice.cool],
    kun: ['すず'],
    on: [],
    words: [words.cool]
  },
  {
    char: '結',
    hanViet: 'KẾT',
    meanings: [meaningChoice.tie],
    kun: [],
    on: ['けつ', 'けっ'],
    words: [words.marry],
    extraWords: [w('{結|けっ}{婚|こん}{式|しき}', 'lễ cưới', 'wedding')]
  },
  {
    char: '婚',
    hanViet: 'HÔN',
    meanings: [meaningChoice.marriage],
    kun: [],
    on: ['こん'],
    words: [words.marry],
    extraWords: [w('{婚|こん}{約|やく}します', 'đính hôn', 'to get engaged')]
  },
  {
    char: '変',
    hanViet: 'BIẾN',
    meanings: [meaningChoice.change],
    kun: ['か'],
    on: ['へん'],
    words: [words.change],
    extraWords: [
      w('{変|か}えます', 'đổi, thay đổi (giờ hẹn, địa chỉ, ...)', 'to change (a time, an address)'),
      w('{大|たい}{変|へん} [な]', 'vất vả, khó khăn', 'hard, tough')
    ]
  },
  {
    char: '換',
    hanViet: 'HOÁN',
    meanings: [meaningChoice.exchange],
    kun: ['か'],
    on: [],
    words: [words.exchange],
    extraWords: [w('{乗|の}り{換|か}えます', 'đổi tàu, đổi xe', 'to change trains or buses')]
  },
  {
    char: '押',
    hanViet: 'ÁP',
    meanings: [meaningChoice.press],
    kun: ['お'],
    on: [],
    words: [words.press],
    extraWords: [
      w('{押|お}し{入|い}れ', 'tủ đựng đồ (trong phòng Nhật)', 'closet (in a Japanese room)')
    ]
  }
];

const unit35Content: Unit35Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{港|みなと}',
        meaning: b('bến cảng', 'harbor')
      },
      {
        word: '{橋|はし}',
        meaning: b('cây cầu', 'bridge')
      },
      {
        word: '{島|しま}',
        meaning: b('hòn đảo', 'island')
      },
      {
        word: '{葉|は}',
        meaning: b('lá cây', 'leaf')
      }
    ],
    harborCaption: b('Bến cảng, cây cầu và hòn đảo', 'A harbor, a bridge and an island'),
    harborNote: b(
      'Tàu đậu ở bến cảng (港). Qua cầu (橋) là đến hòn đảo (島) ở phía bên kia (向こう). Cái cây bên phải có nhiều lá (葉).',
      'A ship is in the harbor (港). Across the bridge (橋) is an island (島) on the other side (向こう). The tree on the right is full of leaves (葉).'
    ),
    scenesCaption: b(
      'Kết hôn, đổi màu và bấm nút',
      'Getting married, changing color and pressing a button'
    ),
    scenes: [
      {
        id: 'marry',
        word: '{結|けっ}{婚|こん}します',
        meaning: b('kết hôn', 'to get married')
      },
      {
        id: 'change',
        word: '{変|か}わります',
        meaning: b('thay đổi', 'to change')
      },
      {
        id: 'press',
        word: '{押|お}します',
        meaning: b('ấn, bấm', 'to press')
      }
    ]
  },
  partA: {
    kanji: '葉橋向島港活湯',
    groups: groupsA,
    tables: [readingTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '昔涼結婚変換押',
    groups: groupsB,
    tables: [changeTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '35-A',
        '35-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu, để ý trợ từ đứng trước chỗ trống.',
        'Choose the word that fits the sentence, and watch the particle before the blank.',
        '35-A',
        '35-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Từ này đọc thế nào?', 'How do you read it?'),
      hint: taskHint(
        'Chữ quen nhưng cách đọc thay đổi theo từ.',
        'You know the kanji, but the reading changes with the word.',
        '35-A',
        '35-B'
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
export function getUnit35Content(locale: Locale): Unit35Content {
  return unitContentIn(unit35Content, locale);
}
