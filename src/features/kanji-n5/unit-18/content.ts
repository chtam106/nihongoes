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
import { man, person } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';
/** Unit 18: the seasons, roads and buildings, health and driving. Written for this page only. */

export type SeasonKanji = '春' | '夏' | '秋' | '冬';

/** What the opening picture says. */
export type Unit18Picture<T = string> = {
  seasonsCaption: T;
  scenesCaption: T;
  openingNote: T;
  seasons: { kanji: SeasonKanji; ja: string; meaning: T }[];
  scenes: Unit18Scene<T>[];
};

export type Unit18Content<T = string> = UnitContent<T> & { picture: Unit18Picture<T> };

export type Unit18Scene<T = string> = {
  id: 'ride' | 'drive' | 'hospital';
  ja: string;
  meaning: T;
};

const words = {
  spring: w('{春|はる}', 'mùa xuân', 'spring'),
  summer: w('{夏|なつ}', 'mùa hè', 'summer'),
  fall: w('{秋|あき}', 'mùa thu', 'fall, autumn'),
  winter: w('{冬|ふゆ}', 'mùa đông', 'winter'),
  springBreak: w('{春|はる}{休|やす}み', 'kỳ nghỉ xuân', 'spring break'),
  summerBreak: w('{夏|なつ}{休|やす}み', 'kỳ nghỉ hè', 'summer vacation'),
  winterBreak: w('{冬|ふゆ}{休|やす}み', 'kỳ nghỉ đông', 'winter vacation'),
  road: w('{道|みち}', 'đường, lối đi', 'road, way'),
  hokkaido: w(
    '{北|ほっ}{海|かい}{道|どう}',
    'Hokkaido (đảo ở phía bắc Nhật Bản)',
    'Hokkaido (an island in the north of Japan)'
  ),
  cafeteria: w('{食|しょく}{堂|どう}', 'nhà ăn, căng tin', 'cafeteria, dining hall'),
  studentCafeteria: w(
    '{学|がく}{生|せい}{食|しょく}{堂|どう}',
    'nhà ăn sinh viên',
    'student cafeteria'
  ),
  building: w('{建|たて}{物|もの}', 'tòa nhà, công trình xây dựng', 'building'),
  illness: w('{病|びょう}{気|き}', 'bệnh, việc bị ốm', 'illness, being sick'),
  hospital: w('{病|びょう}{院|いん}', 'bệnh viện', 'hospital'),
  body: w('{体|からだ}', 'cơ thể', 'body'),
  healthy: w('{体|からだ}にいい', 'tốt cho sức khỏe', 'good for your health'),
  unhealthy: w('{体|からだ}に{悪|わる}い', 'hại sức khỏe', 'bad for your health'),
  driving: w('{運|うん}{転|てん}', 'việc lái xe', 'driving'),
  drive: w('{運|うん}{転|てん}します', 'lái (xe)', 'to drive'),
  ride: w('{乗|の}ります', 'lên, đi (tàu, xe)', 'to get on, to ride')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Bốn mùa', 'The four seasons'),
    words: [words.spring, words.summer, words.fall, words.winter]
  },
  {
    words: [words.springBreak, words.summerBreak, words.winterBreak],
    notes: [
      b(
        'Tên mùa thêm 休み (nghỉ, Bài 4) thành tên kỳ nghỉ: 夏 + 休み là 夏休み (なつやすみ).',
        'A season plus 休み (rest, Unit 4) is a school break: 夏 + 休み is 夏休み (なつやすみ).'
      )
    ]
  },
  {
    title: b('Con đường', 'Roads'),
    words: [words.road, words.hokkaido],
    notes: [
      b(
        'Chữ 道 đứng một mình đọc là みち (con đường). Trong 北海道 nó đọc là どう.',
        'On its own 道 is read みち (road). In 北海道 it is read どう.'
      ),
      b(
        'Trong 北海道, chữ 北 (Bài 15) đọc là ほっ, không phải きた. Chữ 海 (かい) sẽ học ở Bài 19, bây giờ chỉ cần đọc được cả từ.',
        'In 北海道, 北 (Unit 15) is read ほっ, not きた. 海 (かい) comes in Unit 19, so for now just read the whole word.'
      )
    ]
  },
  {
    title: b('Các tòa nhà', 'Buildings'),
    words: [words.cafeteria, words.studentCafeteria, words.building],
    notes: [
      b(
        'Chữ 堂 (どう) là phòng lớn: 食 (ăn, Bài 7) + 堂 là nhà ăn. Trong 食堂, chữ 食 đọc là しょく.',
        '堂 (どう) is a large hall: 食 (eat, Unit 7) + 堂 is a dining hall. In 食堂, 食 is read しょく.'
      ),
      b(
        '建物 là 建 (xây) + 物 (đồ, Bài 7), đọc là たてもの.',
        '建物 is 建 (build) + 物 (thing, Unit 7), read たてもの.'
      )
    ]
  }
];

const seasonTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: bốn mùa ở Nhật', 'Summary: the four seasons in Japan'),
  columns: [b('Mùa', 'Season'), b('Tháng', 'Months'), b('Kỳ nghỉ', 'Break')],
  rows: [
    [{ ja: '{春|はる}' }, b('3, 4, 5', 'March to May'), { ja: '{春|はる}{休|やす}み' }],
    [{ ja: '{夏|なつ}' }, b('6, 7, 8', 'June to August'), { ja: '{夏|なつ}{休|やす}み' }],
    [{ ja: '{秋|あき}' }, b('9, 10, 11', 'September to November'), b('không có', 'none')],
    [{ ja: '{冬|ふゆ}' }, b('12, 1, 2', 'December to February'), { ja: '{冬|ふゆ}{休|やす}み' }]
  ],
  notes: [
    b(
      'Học sinh Nhật có ba kỳ nghỉ dài trong năm: xuân, hè và đông.',
      'Schools in Japan have three long breaks a year, in spring, summer and winter.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 春 và 夏. Phía dưới của 春 là 日 (Bài 1), còn 夏 có 目 (Bài 15) ở giữa.',
    'Easy to mix up: 春 and 夏. The bottom of 春 is 日 (Unit 1), while 夏 has 目 (Unit 15) in the middle.'
  ),
  b(
    '冬 nằm ở bên phải của chữ 終 (hết, Bài 16). Để dễ nhớ: mùa đông là lúc năm sắp hết.',
    '冬 is the right side of 終 (end, Unit 16). To remember it: winter is when the year comes to its end.'
  ),
  b(
    '秋 và 利 (Bài 14) có bên trái giống nhau. Bên phải của 秋 là 火 (Bài 1).',
    '秋 and 利 (Unit 14) have the same left side. On the right of 秋 is 火 (Unit 1).'
  ),
  b(
    '道, 週 (Bài 5), 近 (Bài 8), 達 (Bài 9), 送 (Bài 11) có phần bao giống nhau, chạy dọc bên trái rồi kéo ngang dưới đáy. Hãy nhìn phần được bao ở trong: ở 道, phía dưới của phần đó là chữ 目.',
    '道, 週 (Unit 5), 近 (Unit 8), 達 (Unit 9) and 送 (Unit 11) all have the same part running down the left and along the bottom. Look at the inside: that of 道 ends in 目.'
  ),
  b(
    '堂 và 学 (Bài 3) đều có ba nét ngắn và một mái ở trên. Dưới mái của 堂 là 口 (Bài 15) và 土 (Bài 1), dưới mái của 学 là 子 (Bài 7).',
    '堂 and 学 (Unit 3) both start with three short strokes and a cover. Under it, 堂 has 口 (Unit 15) and 土 (Unit 1), while 学 has 子 (Unit 7).'
  ),
  b(
    '建 và 書 (Bài 9) có phần trên giống nhau. 書 có 日 ở dưới, 建 có phần bao bên trái.',
    '建 and 書 (Unit 9) share their upper part. 書 has 日 below it, 建 has a part wrapping around the left.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'わたしの{国|くに}は、__{春|はる}__と__{秋|あき}__が{短|みじか}いです。__{夏|なつ}__は{長|なが}くて、とても{暑|あつ}いです。',
      meaning: b(
        'Ở nước tôi, mùa xuân và mùa thu ngắn. Mùa hè dài và rất nóng.',
        'In my country, spring and fall are short. Summer is long and very hot.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '__{夏|なつ}{休|やす}み__はどこへ{行|い}きますか？',
      meaning: b('Nghỉ hè anh đi đâu?', 'Where are you going for summer vacation?')
    },
    {
      speaker: person('鈴木'),
      ja: '{家|か}{族|ぞく}と__{北|ほっ}{海|かい}{道|どう}__へ{行|い}きます。',
      meaning: b('Tôi đi Hokkaido với gia đình.', "I'm going to Hokkaido with my family.")
    }
  ],
  [
    {
      ja: '__{冬|ふゆ}__、{雪|ゆき}が{降|ふ}ると、この__{道|みち}__は{危|あぶ}ないです。{気|き}をつけてください。',
      meaning: b(
        'Mùa đông, hễ tuyết rơi là con đường này nguy hiểm. Anh/chị hãy cẩn thận.',
        'In winter this road is dangerous when it snows. Please be careful.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'すみません。__{食|しょく}{堂|どう}__はどこですか？',
      meaning: b('Xin lỗi, nhà ăn ở đâu ạ?', 'Excuse me, where is the cafeteria?')
    },
    {
      speaker: man('係員'),
      ja: 'この__{道|みち}__をまっすぐ{行|い}くと、{白|しろ}い__{建|たて}{物|もの}__があります。その{中|なか}です。',
      meaning: b(
        'Chị đi thẳng đường này thì sẽ thấy một tòa nhà màu trắng. Nhà ăn ở trong đó.',
        'Go straight down this road and you will see a white building. It is in there.'
      )
    }
  ],
  [
    {
      ja: '__{学|がく}{生|せい}{食|しょく}{堂|どう}__のカレーは{安|やす}くて、おいしいです。でも、__{春|はる}{休|やす}み__は{食|た}べることができません。',
      meaning: b(
        'Món cà ri ở nhà ăn sinh viên vừa rẻ vừa ngon. Nhưng vào kỳ nghỉ xuân thì không ăn ở đó được.',
        "The curry at the student cafeteria is cheap and good. But you can't eat it during spring break."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Sức khỏe', 'Health'),
    words: [words.illness, words.hospital],
    notes: [
      b(
        'Chữ 病 (びょう) là bệnh, ghép với 気 (Bài 14) thành 病気 (bệnh), với 院 thành 病院 (bệnh viện).',
        '病 (びょう) is illness. With 気 (Unit 14) it makes 病気 (illness), with 院 it makes 病院 (hospital).'
      ),
      b(
        'Để ý chữ よ: びょういん (ょ viết nhỏ) là bệnh viện, còn びよういん (よ viết to) là tiệm làm tóc.',
        'Watch the よ: びょういん (small ょ) is a hospital, but びよういん (big よ) is a hair salon.'
      )
    ]
  },
  {
    words: [words.body, words.healthy, words.unhealthy],
    notes: [
      b(
        '体に đi với いい là tốt cho sức khỏe, đi với 悪い (Bài 13) là hại sức khỏe.',
        '体に goes with いい (good for your health) and with 悪い (Unit 13, bad for your health).'
      )
    ]
  },
  {
    title: b('Đi xe và lái xe', 'Riding and driving'),
    words: [words.ride, words.driving, words.drive],
    notes: [
      b(
        'Trợ từ khác nhau: 車に乗ります là lên xe, 車を運転します là lái xe.',
        'The particles differ: 車に乗ります is to get in a car, 車を運転します is to drive a car.'
      ),
      b(
        'Ngược với 乗ります (lên xe) là 降ります (xuống xe, Bài 16).',
        'The opposite of 乗ります (to get on) is 降ります (to get off, Unit 16).'
      )
    ]
  }
];

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 体 và 休 (nghỉ, Bài 4). Bên phải của 休 là 木 (cây), bên phải của 体 là 本 (Bài 3), có thêm một nét ngang ngắn ở dưới.',
    'The easiest to mix up: 体 and 休 (rest, Unit 4). On the right, 休 has 木 (tree) and 体 has 本 (Unit 3), with one more short line at the bottom.'
  ),
  b(
    '運 và 道 (phần 18-A) có phần bao giống nhau. Bên trong 運 là 車 (xe, Bài 5) nằm dưới một mái phẳng.',
    '運 and 道 (section 18-A) are wrapped by the same part. Inside 運 there is 車 (car, Unit 5) under a flat cover.'
  ),
  b(
    '病 và 度 (Bài 17) có mái và nét phẩy dài giống nhau, nhưng 病 có thêm hai nét ngắn ở bên trái nét phẩy.',
    '病 and 度 (Unit 17) share the roof and the long stroke, but 病 has two more short strokes to its left.'
  ),
  b(
    '院 và 館 (Bài 17) đều có mái nhà ở bên phải, trên mái có một nét chấm. Dưới mái của 院 là 元 (Bài 14), bên trái của 館 là 食.',
    '院 and 館 (Unit 17) both have a roof with a dot on top on the right side. Under the roof of 院 is 元 (Unit 14). The left of 館 is 食.'
  ),
  b(
    '乗 và 来 (Bài 5) đều có nét dọc dài và hai nét xiên ở dưới. 乗 có ba nét ngang dài và hai nét dọc ngắn, trên cùng là một nét phẩy.',
    '乗 and 来 (Unit 5) both have a long vertical line with two slanted strokes below. 乗 has three long horizontal lines and two short vertical ones, with a slanted stroke on the very top.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('木村'),
      ja: 'きのうから__{体|からだ}__の{調|ちょう}{子|し}が{悪|わる}いです。',
      meaning: b(
        'Từ hôm qua tôi thấy trong người không khỏe.',
        "I haven't been feeling well since yesterday."
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'じゃ、{今日|きょう}は{仕|し}{事|ごと}を{休|やす}んで、__{病|びょう}{院|いん}__へ{行|い}ってください。',
      meaning: b(
        'Vậy hôm nay chị nghỉ làm rồi đi bệnh viện đi.',
        'Then take today off and go to the hospital.'
      )
    }
  ],
  [
    {
      ja: '{子|こ}どものとき、よく__{病|びょう}{気|き}__になりました。',
      meaning: b('Hồi nhỏ tôi hay bị ốm.', 'I often got sick when I was a child.')
    }
  ],
  [
    {
      ja: '{兄|あに}は{車|くるま}の__{運|うん}{転|てん}__が{上手|じょうず}です。わたしは__{運|うん}{転|てん}する__ことができません。',
      meaning: b(
        'Anh trai tôi lái xe giỏi. Còn tôi thì không biết lái.',
        "My older brother is good at driving. I can't drive."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '{市|し}{役|やく}{所|しょ}へどうやって{行|い}きますか？',
      meaning: b('Đến tòa thị chính thì đi thế nào ạ?', 'How do I get to city hall?')
    },
    {
      speaker: man('駅員'),
      ja: '{駅|えき}の{前|まえ}で{５|ご}{番|ばん}のバスに__{乗|の}って__ください。',
      meaning: b(
        'Chị lên xe buýt số 5 ở trước nhà ga.',
        'Get on the number 5 bus in front of the station.'
      )
    }
  ],
  [
    {
      ja: '{野|や}{菜|さい}は__{体|からだ}にいい__です。お{酒|さけ}をたくさん{飲|の}むと、__{体|からだ}に{悪|わる}い__です。',
      meaning: b(
        'Rau thì tốt cho sức khỏe. Uống nhiều rượu thì hại sức khỏe.',
        'Vegetables are good for your health. Drinking a lot is bad for you.'
      )
    }
  ],
  [
    {
      ja: '{眠|ねむ}いとき、{車|くるま}を__{運|うん}{転|てん}しないで__ください。',
      meaning: b('Khi buồn ngủ, xin đừng lái xe.', "Please don't drive when you are sleepy.")
    }
  ]
];

const seasonQuestions: TaskQuestion<Bilingual>[] = [
  {
    figure: '夏',
    choices: ['春', '秋', '夏', '冬'],
    answer: '夏',
    word: words.summer,
    why: b('Mùa hè trời nóng, mọi người đi biển.', 'Summer is hot and people go to the sea.')
  },
  {
    figure: '冬',
    choices: ['冬', '夏', '春', '秋'],
    answer: '冬',
    word: words.winter,
    why: b('Mùa đông có tuyết rơi.', 'It snows in winter.')
  },
  {
    figure: '春',
    choices: ['秋', '春', '冬', '夏'],
    answer: '春',
    word: words.spring,
    why: b('Mùa xuân hoa anh đào nở.', 'The cherry trees bloom in spring.')
  },
  {
    figure: '秋',
    choices: ['夏', '冬', '春', '秋'],
    answer: '秋',
    word: words.fall,
    why: b('Mùa thu lá cây chuyển sang màu đỏ và vàng.', 'In fall the leaves turn red and yellow.')
  }
];

/** The last two questions turn on the particle: に乗ります, を運転します. */
const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{熱|ねつ}がありますから、（　　）へ{行|い}きます。',
    choices: ['食堂', '病院', '銀行'],
    answer: '病院',
    word: words.hospital,
    why: b('Tôi bị sốt nên đi bệnh viện.', "I have a fever, so I'm going to the hospital.")
  },
  {
    ja: '{会|かい}{社|しゃ}の（　　）で{昼|ひる}ごはんを{食|た}べます。',
    choices: ['食堂', '病院', '道'],
    answer: '食堂',
    word: words.cafeteria,
    why: b('Tôi ăn trưa ở nhà ăn của công ty.', 'I have lunch at the company cafeteria.')
  },
  {
    ja: 'この（　　）は{高|たか}いです。{５０階|ごじゅっかい}あります。',
    choices: ['道', '体', '建物'],
    answer: '建物',
    word: words.building,
    why: b('Tòa nhà này cao. Nó có 50 tầng.', 'This building is tall. It has 50 floors.')
  },
  {
    ja: '{銀|ぎん}{行|こう}へ{行|い}く（　　）を{教|おし}えてください。',
    choices: ['病気', '道', '夏'],
    answer: '道',
    word: words.road,
    why: b('Xin chỉ cho tôi đường đến ngân hàng.', 'Please tell me the way to the bank.')
  },
  {
    ja: 'たばこは（　　）に{悪|わる}いです。',
    choices: ['食堂', '体', '夏'],
    answer: '体',
    word: words.unhealthy,
    why: b(
      'Thuốc lá hại sức khỏe. "Hại sức khỏe" là 体に悪い.',
      'Smoking is bad for your health. "Bad for your health" is 体に悪い.'
    )
  },
  {
    ja: '{駅|えき}でバスに（　　）。',
    choices: ['運転します', '持ちます', '乗ります'],
    answer: '乗ります',
    word: words.ride,
    why: b(
      'Trước 乗ります là に: バスに乗ります (lên xe buýt).',
      '乗ります takes に: バスに乗ります (get on a bus).'
    )
  },
  {
    ja: '{父|ちち}は{毎|まい}{日|にち}{車|くるま}を（　　）。',
    choices: ['運転します', '乗ります', '休みます'],
    answer: '運転します',
    word: words.drive,
    why: b(
      'Trước 運転します là を: 車を運転します (lái xe).',
      '運転します takes を: 車を運転します (drive a car).'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '__夏休み__に{海|うみ}で{泳|およ}ぎました。',
    meaning: b('Kỳ nghỉ hè tôi đã bơi ở biển.', 'I swam in the sea during summer vacation.'),
    choices: ['ふゆやすみ', 'なつやすみ', 'はるやすみ'],
    answer: 'なつやすみ',
    word: words.summerBreak
  },
  {
    ja: '__北海道__は{雪|ゆき}が{多|おお}いです。',
    meaning: b('Hokkaido có nhiều tuyết.', 'Hokkaido gets a lot of snow.'),
    choices: ['きたかいどう', 'ほっかいみち', 'ほっかいどう'],
    answer: 'ほっかいどう',
    word: words.hokkaido
  },
  {
    ja: 'あの{古|ふる}い__建物__は{何|なん}ですか？',
    meaning: b('Tòa nhà cũ kia là gì vậy?', 'What is that old building?'),
    choices: ['けんぶつ', 'たてもの', 'たちもの'],
    answer: 'たてもの',
    word: words.building
  },
  {
    ja: '{父|ちち}は__病院__で{働|はたら}いています。',
    meaning: b('Bố tôi làm việc ở bệnh viện.', 'My father works at a hospital.'),
    choices: ['びょういん', 'びよういん', 'びょうえん'],
    answer: 'びょういん',
    word: words.hospital
  },
  {
    ja: '__病気__のとき、{薬|くすり}を{飲|の}みます。',
    meaning: b('Khi bị ốm tôi uống thuốc.', 'I take medicine when I am sick.'),
    choices: ['げんき', 'びょうけ', 'びょうき'],
    answer: 'びょうき',
    word: words.illness
  },
  {
    ja: '{兄|あに}は{毎|まい}{朝|あさ}バスを__運転します__。',
    meaning: b(
      'Mỗi sáng anh trai tôi lái xe buýt.',
      'My older brother drives a bus every morning.'
    ),
    choices: ['うんどうします', 'うんてんします', 'かいてんします'],
    answer: 'うんてんします',
    word: words.drive
  },
  {
    ja: '__学生食堂__は{安|やす}いです。',
    meaning: b('Nhà ăn sinh viên thì rẻ.', 'The student cafeteria is cheap.'),
    choices: ['がくせいしょくどう', 'がっこうしょくどう', 'がくせいしょうどう'],
    answer: 'がくせいしょくどう',
    word: words.studentCafeteria
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'からだ',
    after: '',
    choices: ['休', '本', '体', '住'],
    answer: '体',
    word: words.body
  },
  {
    reading: 'みち',
    after: '',
    choices: ['道', '運', '週', '近'],
    answer: '道',
    word: words.road
  },
  {
    reading: 'ふゆ',
    after: '',
    choices: ['夏', '終', '多', '冬'],
    answer: '冬',
    word: words.winter
  },
  {
    reading: 'の',
    after: 'ります',
    choices: ['来', '乗', '東', '降'],
    answer: '乗',
    word: words.ride
  },
  {
    reading: 'あき',
    after: '',
    choices: ['秋', '利', '火', '私'],
    answer: '秋',
    word: words.fall
  },
  {
    reading: 'はる',
    after: '',
    choices: ['夏', '者', '春', '音'],
    answer: '春',
    word: words.spring
  }
];

const meaningChoice = {
  spring: b('mùa xuân', 'spring'),
  summer: b('mùa hè', 'summer'),
  fall: b('mùa thu', 'fall'),
  winter: b('mùa đông', 'winter'),
  road: b('đường, lối đi', 'road, way'),
  hall: b('phòng lớn, hội trường', 'large hall'),
  build: b('xây dựng', 'build'),
  illness: b('bệnh', 'illness'),
  institution: b('viện', 'institution'),
  body: b('cơ thể', 'body'),
  carry: b('chở, vận chuyển', 'carry, transport'),
  ride: b('lên xe, đi xe', 'get on, ride'),
  rest: b('nghỉ', 'rest'),
  end: b('hết, kết thúc', 'end'),
  send: b('gửi', 'send'),
  study: b('học', 'study'),
  write: b('viết', 'write'),
  near: b('gần', 'near'),
  come: b('đến', 'come'),
  wide: b('rộng', 'wide')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '夏',
    choices: [meaningChoice.spring, meaningChoice.winter, meaningChoice.fall, meaningChoice.summer],
    answer: meaningChoice.summer,
    word: words.summerBreak
  },
  {
    kanji: '体',
    choices: [meaningChoice.rest, meaningChoice.body, meaningChoice.illness, meaningChoice.ride],
    answer: meaningChoice.body,
    word: words.healthy
  },
  {
    kanji: '建',
    choices: [meaningChoice.build, meaningChoice.write, meaningChoice.carry, meaningChoice.hall],
    answer: meaningChoice.build,
    word: words.building
  },
  {
    kanji: '道',
    choices: [meaningChoice.near, meaningChoice.send, meaningChoice.road, meaningChoice.carry],
    answer: meaningChoice.road,
    word: words.road
  },
  {
    kanji: '乗',
    choices: [meaningChoice.come, meaningChoice.build, meaningChoice.end, meaningChoice.ride],
    answer: meaningChoice.ride,
    word: words.ride
  },
  {
    kanji: '堂',
    choices: [meaningChoice.study, meaningChoice.hall, meaningChoice.wide, meaningChoice.body],
    answer: meaningChoice.hall,
    word: words.cafeteria
  },
  {
    kanji: '病',
    choices: [meaningChoice.wide, meaningChoice.rest, meaningChoice.illness, meaningChoice.build],
    answer: meaningChoice.illness,
    word: words.illness
  },
  {
    kanji: '運',
    choices: [meaningChoice.carry, meaningChoice.road, meaningChoice.send, meaningChoice.near],
    answer: meaningChoice.carry,
    word: words.drive
  },
  {
    kanji: '冬',
    choices: [meaningChoice.summer, meaningChoice.end, meaningChoice.winter, meaningChoice.spring],
    answer: meaningChoice.winter,
    word: words.winterBreak
  },
  {
    kanji: '院',
    choices: [
      meaningChoice.body,
      meaningChoice.institution,
      meaningChoice.road,
      meaningChoice.study
    ],
    answer: meaningChoice.institution,
    word: words.hospital
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '春',
    hanViet: 'XUÂN',
    meanings: [meaningChoice.spring],
    kun: ['はる'],
    on: [],
    words: [words.spring, words.springBreak]
  },
  {
    char: '夏',
    hanViet: 'HẠ',
    meanings: [meaningChoice.summer],
    kun: ['なつ'],
    on: [],
    words: [words.summer, words.summerBreak]
  },
  {
    char: '秋',
    hanViet: 'THU',
    meanings: [meaningChoice.fall],
    kun: ['あき'],
    on: [],
    words: [words.fall]
  },
  {
    char: '冬',
    hanViet: 'ĐÔNG',
    meanings: [meaningChoice.winter],
    kun: ['ふゆ'],
    on: [],
    words: [words.winter, words.winterBreak]
  },
  {
    char: '道',
    hanViet: 'ĐẠO',
    meanings: [meaningChoice.road],
    kun: ['みち'],
    on: ['どう'],
    words: [words.road, words.hokkaido],
    extraWords: [
      w('{水|すい}{道|どう}', 'nước máy', 'tap water, water supply'),
      w('{近|ちか}{道|みち}', 'đường tắt', 'shortcut')
    ]
  },
  {
    char: '堂',
    hanViet: 'ĐƯỜNG',
    meanings: [meaningChoice.hall],
    kun: [],
    on: ['どう'],
    words: [words.cafeteria]
  },
  {
    char: '建',
    hanViet: 'KIẾN',
    meanings: [meaningChoice.build],
    kun: ['たて'],
    on: [],
    words: [words.building]
  },
  {
    char: '病',
    hanViet: 'BỆNH',
    meanings: [meaningChoice.illness],
    kun: [],
    on: ['びょう'],
    words: [words.illness, words.hospital]
  },
  {
    char: '院',
    hanViet: 'VIỆN',
    meanings: [b('viện (bệnh viện, học viện, ...)', 'institution (a hospital, an academy, ...)')],
    kun: [],
    on: ['いん'],
    words: [words.hospital]
  },
  {
    char: '体',
    hanViet: 'THỂ',
    meanings: [meaningChoice.body],
    kun: ['からだ'],
    on: [],
    words: [words.body, words.healthy, words.unhealthy]
  },
  {
    char: '運',
    hanViet: 'VẬN',
    meanings: [meaningChoice.carry],
    kun: [],
    on: ['うん'],
    words: [words.driving, words.drive],
    extraWords: [w('{運|うん}', 'vận may', 'luck')]
  },
  {
    char: '乗',
    hanViet: 'THỪA',
    meanings: [meaningChoice.ride],
    kun: ['の'],
    on: [],
    words: [words.ride],
    extraWords: [
      w(
        '{乗|の}り{場|ば}',
        'điểm đón (taxi, tàu, ...)',
        'boarding area, stand (for taxis, trains, ...)'
      )
    ]
  }
];

const unit18Content: Unit18Content<Bilingual> = {
  picture: {
    seasonsCaption: b('Bốn mùa ở Nhật', 'The four seasons in Japan'),
    scenesCaption: b('Đi xe, lái xe và bệnh viện', 'Riding, driving and a hospital'),
    openingNote: b(
      'Trên biển của bệnh viện ở Nhật, chữ 病院 đứng sau tên riêng: さくら病院 là bệnh viện Sakura.',
      'A hospital in Japan shows its name followed by 病院: さくら病院 is Sakura Hospital.'
    ),
    seasons: [
      {
        kanji: '春',
        ja: '{春|はる}',
        meaning: b('mùa xuân', 'spring')
      },
      {
        kanji: '夏',
        ja: '{夏|なつ}',
        meaning: b('mùa hè', 'summer')
      },
      {
        kanji: '秋',
        ja: '{秋|あき}',
        meaning: b('mùa thu', 'fall')
      },
      {
        kanji: '冬',
        ja: '{冬|ふゆ}',
        meaning: b('mùa đông', 'winter')
      }
    ],
    scenes: [
      {
        id: 'ride',
        ja: '{乗|の}ります',
        meaning: b('lên xe', 'to get on')
      },
      {
        id: 'drive',
        ja: '{運|うん}{転|てん}します',
        meaning: b('lái xe', 'to drive')
      },
      {
        id: 'hospital',
        ja: '{病|びょう}{院|いん}',
        meaning: b('bệnh viện', 'hospital')
      }
    ]
  },
  partA: {
    kanji: '春夏秋冬道堂建',
    groups: groupsA,
    tables: [seasonTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '病院体運乗',
    groups: groupsB,
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Đây là mùa nào?', 'Which season is it?'),
      hint: taskHint(
        'Xem hình rồi chọn chữ chỉ mùa đó.',
        'Look at the picture and choose the kanji of the season.',
        '18-A'
      ),
      questions: seasonQuestions
    },
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu, để ý cả trợ từ に và を.',
        'Choose the word that fits the sentence, and watch the particles に and を.',
        '18-A',
        '18-B'
      ),
      questions: blankQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit18Content(locale: Locale): Unit18Content {
  return unitContentIn(unit18Content, locale);
}
