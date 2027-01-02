import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import { man, person, woman } from '@/features/kanji-n5/people.ts';
import type { KanjiQuestion } from '@/features/kanji-n5/questions.ts';
import {
  b,
  taskHint,
  w,
  type TaskQuestion,
  type WordQuestion
} from '@/features/kanji-n5/unit-content.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import {
  reviewContentIn,
  type PartQuestion,
  type ReviewContent,
  type ReviewPart
} from '@/features/kanji-n4/review-content.ts';

/** Unit 21: the kanji of Kanji N5 by the part on their left or right. Written for this page only. */

/** What the opening picture says. */
export type Unit21Picture<T = string> = {
  sidesCaption: T;
  left: T;
  right: T;
  scenes: Unit21Scene<T>[];
  note: T;
};

export type Unit21Scene<T = string> = {
  id: 'rest' | 'bright' | 'town';
  /** `亻＋木 ＝ 休` */
  equation: string;
  word: string;
  meaning: T;
};

export type Unit21Content<T = string> = ReviewContent<T> & { picture: Unit21Picture<T> };

const words = {
  use: w('{使|つか}います', 'dùng, sử dụng', 'to use'),
  rest: w('{休|やす}みます', 'nghỉ, nghỉ ngơi', 'to rest, to take time off'),
  what: w('{何|なに}', 'gì, cái gì', 'what'),
  make: w('{作|つく}ります', 'làm, nấu', 'to make, to cook'),
  convenient: w('{便|べん}{利|り} [な]', 'tiện lợi', 'convenient'),
  borrow: w(
    '{借|か}ります',
    'mượn, vay, thuê (nhà, xe, ...)',
    'to borrow, to rent (a house, a car, ...)'
  ),
  work: w('{仕|し}{事|ごと}', 'công việc', 'work, job'),
  body: w('{体|からだ}', 'cơ thể', 'body'),
  live: w(
    '{住|す}んでいます',
    'đang sống, đang ở (tại một nơi)',
    'to live, to be living (in a place)'
  ),
  bank: w('{銀|ぎん}{行|こう}', 'ngân hàng', 'bank'),
  afternoon: w('{午|ご}{後|ご}', 'chiều, tối (sau 12 giờ trưa)', 'p.m. (after noon)'),
  go: w('{行|い}きます', 'đi', 'to go'),
  wait: w('{待|ま}ちます', 'đợi, chờ', 'to wait'),
  alcohol: w('{酒|さけ}', 'rượu, rượu gạo Nhật Bản', 'alcohol, sake (Japanese rice wine)'),
  kanji: w('{漢|かん}{字|じ}', 'chữ Hán', 'kanji'),
  sea: w('{海|うみ}', 'biển, đại dương', 'sea, ocean'),
  subway: w('{地|ち}{下|か}{鉄|てつ}', 'tàu điện ngầm', 'subway'),
  getOff: w('{降|お}ります', 'xuống (tàu, xe)', 'to get off (a train, a bus)'),
  fall: w('{降|ふ}ります', 'rơi (mưa, tuyết)', 'to fall (rain, snow)'),
  hospital: w('{病|びょう}{院|いん}', 'bệnh viện', 'hospital'),
  strong: w('{強|つよ}い', 'mạnh, khỏe (có sức lực)', 'strong'),
  study: w('{勉|べん}{強|きょう}します', 'học, học bài (nói chung)', 'to study (in general)'),
  olderSister: w(
    '{姉|あね}',
    'chị gái (của tôi, không dùng để nói về chị gái của người khác)',
    "older sister (my own, not for someone else's older sister)"
  ),
  youngerSister: w(
    '{妹|いもうと}',
    'em gái (của tôi, không dùng để nói về em gái của người khác)',
    "younger sister (my own, not for someone else's younger sister)"
  ),
  like: w('{好|す}き [な]', 'thích', 'to like, favorite'),
  meaning: w('{意|い}{味|み}', 'nghĩa, ý nghĩa', 'meaning'),
  hold: w('{持|も}ちます', 'mang, cầm', 'to hold, to carry'),
  thing: w('{物|もの}', 'vật, đồ vật', 'thing'),
  shopping: w('{買|か}い{物|もの}', 'việc mua sắm', 'shopping'),
  animal: w('{動|どう}{物|ぶつ}', 'động vật', 'animal'),
  food: w('{食|た}べ{物|もの}', 'đồ ăn', 'food'),
  school: w('{学|がっ}{校|こう}', 'trường học', 'school'),
  company: w('{会|かい}{社|しゃ}', 'công ty', 'company'),
  companyEmployee: w('{会|かい}{社|しゃ}{員|いん}', 'nhân viên công ty', 'company employee'),
  family: w('{家|か}{族|ぞく}', 'gia đình', 'family'),
  travel: w('{旅|りょ}{行|こう}', 'du lịch, chuyến du lịch', 'travel, trip'),
  dish: w('{料|りょう}{理|り}', 'món ăn, việc nấu ăn', 'dish, cuisine, cooking'),
  saturday: w('{土|ど}{曜|よう}{日|び}', 'thứ bảy (trong tuần)', 'Saturday'),
  movie: w('{映|えい}{画|が}', 'phim, điện ảnh', 'movie, film'),
  evening: w('{晩|ばん}', 'buổi tối', 'evening, night'),
  time: w('{時|じ}{間|かん}', 'thời gian', 'time'),
  bright: w('{明|あか}るい', 'sáng; vui vẻ (tính cách)', 'bright (light); cheerful (personality)'),
  dark: w('{暗|くら}い', 'tối, thiếu ánh sáng; u ám (tính cách)', 'dark; gloomy (personality)'),
  clothes: w('{服|ふく}', 'quần áo', 'clothes'),
  autumn: w('{秋|あき}', 'mùa thu', 'fall, autumn'),
  know: w('{知|し}っています', 'biết', 'to know'),
  short: w('{短|みじか}い', 'ngắn', 'short'),
  letter: w('{手|て}{紙|がみ}', 'lá thư', 'letter (mail)'),
  end: w('{終|お}わります', 'kết thúc, xong', 'to end, to finish'),
  talk: w('{話|はな}します', 'nói chuyện, nói (một thứ tiếng)', 'to talk, to speak (a language)'),
  japanese: w('{日|に}{本|ほん}{語|ご}', 'tiếng Nhật', 'Japanese (language)'),
  read: w('{読|よ}みます', 'đọc', 'to read'),
  clock: w('{時計|とけい}', 'đồng hồ', 'watch, clock'),
  drive: w('{運|うん}{転|てん}します', 'lái (xe)', 'to drive'),
  bicycle: w('{自|じ}{転|てん}{車|しゃ}', 'xe đạp', 'bicycle'),
  light: w('{軽|かる}い', 'nhẹ', 'light (weight)'),
  drink: w('{飲|の}みます', 'uống', 'to drink'),
  library: w('{図|と}{書|しょ}{館|かん}', 'thư viện', 'library'),
  station: w('{駅|えき}', 'ga, nhà ga', 'train station'),
  car: w(
    '{自|じ}{動|どう}{車|しゃ}',
    'ô tô, xe hơi (cách nói trang trọng)',
    'automobile, car (formal)'
  ),
  cut: w('{切|き}ります', 'cắt', 'to cut'),
  north: w('{北|きた}', 'phía bắc, hướng bắc', 'north'),
  town: w('{町|まち}', 'thị trấn, thị xã, thành phố', 'town, city'),
  room: w('{部屋|へや}', 'căn phòng', 'room'),
  new: w('{新|あたら}しい', 'mới; tươi (thức ăn)', 'new; fresh (food)'),
  near: w('{近|ちか}い', 'gần (địa điểm hoặc thời gian)', 'near, close (in place or time)'),
  song: w('{歌|うた}', 'bài hát', 'song'),
  sing: w('{歌|うた}います', 'hát', 'to sing'),
  classroom: w('{教|きょう}{室|しつ}', 'phòng học', 'classroom'),
  teach: w('{教|おし}えます', 'dạy; cho biết, chỉ cho', 'to teach; to tell, to show how'),
  morning: w('{朝|あさ}', 'buổi sáng', 'morning'),
  sometimes: w('{時|とき}{々|どき}', 'thỉnh thoảng', 'sometimes'),
  goHome: w(
    '{帰|かえ}ります',
    'về (nhà, nước, ...)',
    'to go back, return (home, to your country, ...)'
  )
};

const partsA: ReviewPart<Bilingual>[] = [
  {
    glyph: '亻',
    sense: b('Nhân đứng: con người, việc người làm', 'Person: people and what they do'),
    kanji: '休何借使作便仕住体',
    words: [
      words.rest,
      words.what,
      words.make,
      words.convenient,
      words.borrow,
      words.use,
      words.work,
      words.body,
      words.live
    ],
    notes: [
      b(
        '亻 là chữ 人 khi đứng ở bên trái. 休 là một người (亻) nghỉ bên gốc cây (木).',
        '亻 is 人 written on the left. 休 is a person (亻) resting by a tree (木).'
      ),
      b(
        '体 và 休 chỉ khác một nét: bên phải của 休 là 木, bên phải của 体 là 本, có thêm một nét ngang ngắn ở dưới.',
        '体 and 休 differ by one stroke: on the right, 休 has 木 and 体 has 本, with a short line near the bottom.'
      )
    ]
  },
  {
    glyph: '彳',
    sense: b('Xích (còn gọi là Nhân kép): bước đi, con đường', 'Step: walking, the road'),
    kanji: '後行待',
    words: [words.bank, words.afternoon, words.go, words.wait],
    notes: [
      b(
        '彳 có hai nét phẩy, 亻 chỉ có một. Hãy so sánh 待 và 休.',
        '彳 has two slanted strokes, 亻 only one. Compare 待 and 休.'
      )
    ]
  },
  {
    glyph: '氵',
    sense: b('Ba chấm thủy: nước, chất lỏng', 'Water: water and liquids'),
    kanji: '酒漢海',
    words: [words.alcohol, words.kanji, words.sea],
    notes: [
      b('氵 là chữ 水 khi đứng ở bên trái.', '氵 is 水 written on the left.'),
      b(
        '漢 vốn là tên một con sông ở Trung Quốc, nên cũng có 氵.',
        '漢 was originally the name of a river in China, so it has 氵 too.'
      )
    ]
  },
  {
    glyph: '土',
    sense: b('Thổ: đất', 'Earth: soil, land'),
    kanji: '地',
    words: [words.subway]
  },
  {
    glyph: '阝',
    sense: b('Phụ (bên trái): gò đất, sườn dốc', 'Hill (on the left): a mound, a slope'),
    kanji: '降院',
    words: [words.getOff, words.fall, words.hospital],
    notes: [
      b(
        '降 có hai cách đọc: おります là xuống tàu, xe, còn ふります là mưa, tuyết rơi. Nhìn từ đứng trước để chọn: バスを降ります (おります), 雨が降ります (ふります).',
        '降 has two readings: おります is to get off, ふります is to fall as rain or snow. The word before it tells you: バスを降ります (おります), 雨が降ります (ふります).'
      )
    ]
  },
  {
    glyph: '弓',
    sense: b('Cung: cây cung', 'Bow: a bow for arrows'),
    kanji: '強',
    words: [words.strong, words.study]
  }
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '__{仕|し}{事|ごと}__でコンピューターを__{使|つか}います__。',
      meaning: b('Tôi dùng máy tính trong công việc.', 'I use a computer at work.')
    }
  ],
  [
    {
      ja: '__{体|からだ}__の{調|ちょう}{子|し}が{悪|わる}いですから、{今日|きょう}は__{仕|し}{事|ごと}__を__{休|やす}みます__。',
      meaning: b(
        'Vì trong người không khỏe nên hôm nay tôi nghỉ làm.',
        "I'm not feeling well, so I'm taking the day off work."
      )
    }
  ],
  [
    {
      speaker: woman('妻'),
      ja: '{晩|ばん}ごはんは__{何|なに}__を__{作|つく}りましょう__か？',
      meaning: b('Bữa tối mình nấu gì nhỉ?', 'What shall we make for dinner?')
    },
    {
      speaker: man('夫'),
      ja: 'カレーを__{作|つく}りましょう__。',
      meaning: b('Mình nấu cà ri đi.', "Let's make curry.")
    }
  ],
  [
    {
      ja: 'わたしが__{住|す}んで__いる{町|まち}は、{店|みせ}が{多|おお}くて__{便|べん}{利|り}__です。',
      meaning: b(
        'Thành phố tôi đang sống có nhiều cửa hàng nên rất tiện.',
        'The town I live in has a lot of stores, so it is convenient.'
      )
    }
  ],
  [
    {
      ja: '{友|とも}{達|だち}に{車|くるま}を__{借|か}りて__、__{海|うみ}__へ__{行|い}きました__。',
      meaning: b(
        'Tôi mượn xe của một người bạn rồi đi biển.',
        'I borrowed a car from a friend and went to the sea.'
      )
    }
  ],
  [
    {
      ja: '__{午|ご}{後|ご}__{２|に}{時|じ}に__{銀|ぎん}{行|こう}__の{前|まえ}で__{待|ま}って__いてください。',
      meaning: b(
        'Hãy đợi tôi trước ngân hàng lúc 2 giờ chiều nhé.',
        'Please wait for me in front of the bank at 2 p.m.'
      )
    }
  ],
  [
    {
      ja: '{父|ちち}は{毎|まい}{晩|ばん}お__{酒|さけ}__を{飲|の}みます。',
      meaning: b('Bố tôi tối nào cũng uống rượu.', 'My father drinks alcohol every night.')
    }
  ],
  [
    {
      ja: '__{漢|かん}{字|じ}__を{２００|にひゃく}ぐらい{覚|おぼ}えました。',
      meaning: b('Tôi đã thuộc khoảng 200 chữ Hán.', 'I have learned about 200 kanji.')
    }
  ],
  [
    {
      ja: '__{地|ち}{下|か}{鉄|てつ}__を__{降|お}りて__、__{病|びょう}{院|いん}__まで{歩|ある}きました。',
      meaning: b(
        'Tôi xuống tàu điện ngầm rồi đi bộ đến bệnh viện.',
        'I got off the subway and walked to the hospital.'
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: '{雨|あめ}が__{降|ふ}って__いますね。',
      meaning: b('Trời đang mưa nhỉ.', "It's raining, isn't it?")
    },
    {
      speaker: person('高橋'),
      ja: 'ええ。__{強|つよ}い__{雨|あめ}ですから、タクシーで{帰|かえ}りましょう。',
      meaning: b(
        'Vâng. Mưa to quá, mình đi taxi về đi.',
        "Yes. It's raining hard, so let's take a taxi home."
      )
    }
  ],
  [
    {
      ja: '{来|らい}{週|しゅう}{試|し}{験|けん}がありますから、__{勉|べん}{強|きょう}し__なければなりません。',
      meaning: b(
        'Tuần sau có bài thi nên tôi phải học.',
        'I have an exam next week, so I have to study.'
      )
    }
  ]
];

const partsB: ReviewPart<Bilingual>[] = [
  {
    glyph: '女',
    sense: b('Nữ: phụ nữ', 'Woman'),
    kanji: '好姉妹',
    words: [words.olderSister, words.youngerSister, words.like],
    notes: [
      b(
        '姉 và 妹 khác nhau ở bên phải: 姉 (chị) có 市, 妹 (em) có 未.',
        '姉 and 妹 differ on the right: 姉 (older sister) has 市, 妹 (younger sister) has 未.'
      )
    ]
  },
  {
    glyph: '口',
    sense: b('Khẩu: cái miệng', 'Mouth'),
    kanji: '味',
    words: [words.meaning]
  },
  {
    glyph: '扌',
    sense: b('Thủ: bàn tay, việc làm bằng tay', 'Hand: what hands do'),
    kanji: '持',
    words: [words.hold],
    notes: [b('扌 là chữ 手 khi đứng ở bên trái.', '扌 is 手 written on the left.')]
  },
  {
    glyph: '牜',
    sense: b('Ngưu: con bò', 'Cow'),
    kanji: '物',
    words: [words.thing, words.shopping, words.food, words.animal],
    notes: [
      b(
        '物 đọc là もの trong 買い物 và 食べ物, đọc là ぶつ trong 動物.',
        '物 is read もの in 買い物 and 食べ物, but ぶつ in 動物.'
      ),
      b(
        '牜 và 扌 dễ nhầm: 牜 có thêm một nét phẩy ngắn ở góc trên bên trái, còn nét dọc của 扌 có móc ở chân.',
        '牜 and 扌 are easy to mix up: 牜 has a short extra stroke at the top left, and the vertical line of 扌 ends in a hook.'
      )
    ]
  },
  {
    glyph: '木',
    sense: b('Mộc: cây, gỗ', 'Tree: trees, wood'),
    kanji: '校',
    words: [words.school]
  },
  {
    glyph: '礻',
    sense: b('Thị: thần linh, việc thờ cúng', 'Altar: gods and worship'),
    kanji: '社',
    words: [words.company, words.companyEmployee]
  },
  {
    glyph: '方',
    sense: b('Phương: một phần của lá cờ', 'Part of a flag'),
    kanji: '族旅',
    words: [words.family, words.travel],
    notes: [
      b(
        'Trong 旅 và 族, 方 cùng hai nét ở góc trên bên phải vốn là hình lá cờ.',
        'In 旅 and 族, 方 and the two strokes at the top right were once a picture of a flag.'
      )
    ]
  }
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('中川'),
      ja: 'ご{兄|きょう}{弟|だい}がいますか？',
      meaning: b('Anh có anh chị em không?', 'Do you have any brothers or sisters?')
    },
    {
      speaker: person('山川'),
      ja: 'はい。__{姉|あね}__と__{妹|いもうと}__がいます。',
      meaning: b(
        'Có. Tôi có một chị gái và một em gái.',
        'Yes. I have an older sister and a younger sister.'
      )
    }
  ],
  [
    {
      ja: 'わたしは{犬|いぬ}が__{好|す}き__です。でも、{父|ちち}は__{動|どう}{物|ぶつ}__があまり__{好|す}き__じゃありません。',
      meaning: b(
        'Tôi thích chó. Nhưng bố tôi không thích động vật lắm.',
        "I like dogs. But my father doesn't like animals very much."
      )
    }
  ],
  [
    {
      ja: 'このことばの__{意|い}{味|み}__を{教|おし}えてください。',
      meaning: b('Xin cho tôi biết nghĩa của từ này.', 'Please tell me what this word means.')
    }
  ],
  [
    {
      ja: '{日|にち}{曜|よう}{日|び}、{妻|つま}と__{買|か}い{物|もの}__に{行|い}きました。{重|おも}い__{物|もの}__はわたしが__{持|も}ちました__。',
      meaning: b(
        'Chủ nhật tôi đi mua sắm với vợ. Đồ nặng thì tôi mang.',
        'On Sunday I went shopping with my wife. I carried the heavy things.'
      )
    }
  ],
  [
    {
      ja: '{日|に}{本|ほん}の__{食|た}べ{物|もの}__の{中|なか}で、すしがいちばんおいしいです。',
      meaning: b(
        'Trong các món ăn Nhật Bản, sushi là ngon nhất.',
        'Of all Japanese food, sushi is the most delicious.'
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は__{学|がっ}{校|こう}__が{終|お}わってから、サッカーをします。',
      meaning: b(
        'Em trai tôi chơi bóng đá sau khi tan học.',
        'My younger brother plays soccer after school.'
      )
    }
  ],
  [
    {
      ja: '{兄|あに}は__{会|かい}{社|しゃ}{員|いん}__です。コンピューターの__{会|かい}{社|しゃ}__で{働|はたら}いています。',
      meaning: b(
        'Anh trai tôi là nhân viên công ty. Anh ấy làm ở một công ty máy tính.',
        'My older brother is a company employee. He works for a computer company.'
      )
    }
  ],
  [
    {
      ja: '{夏|なつ}{休|やす}みに__{家|か}{族|ぞく}__と{北|ほっ}{海|かい}{道|どう}へ__{旅|りょ}{行|こう}__に{行|い}きました。',
      meaning: b(
        'Kỳ nghỉ hè tôi đi du lịch Hokkaido với gia đình.',
        'During summer vacation I went on a trip to Hokkaido with my family.'
      )
    }
  ]
];

const partsC: ReviewPart<Bilingual>[] = [
  {
    glyph: '王',
    sense: b('Ngọc: viên ngọc', 'Jewel'),
    kanji: '理',
    words: [words.dish],
    notes: [
      b(
        'Phần này trông giống chữ 王 (vua) nhưng vốn là chữ 玉 (ngọc) khi đứng ở bên trái.',
        'It looks like 王 (king), but it is 玉 (jewel) written on the left.'
      )
    ]
  },
  {
    glyph: '日',
    sense: b('Nhật: mặt trời, ánh sáng, thời gian', 'Sun: light and time'),
    kanji: '明暗映晩時曜',
    words: [words.bright, words.dark, words.movie, words.evening, words.time, words.saturday],
    notes: [
      b(
        '明 và 暗 trái nghĩa nhau. Bên phải của 明 là 月, bên phải của 暗 là 音.',
        '明 and 暗 are opposites. The right side is 月 in 明 and 音 in 暗.'
      )
    ]
  },
  {
    glyph: '月',
    sense: b(
      'Nguyệt: chỉ trông giống chữ 月 (mặt trăng), không gợi nghĩa',
      'Looks like 月 (moon), but gives no hint'
    ),
    kanji: '服',
    words: [words.clothes]
  },
  {
    glyph: '禾',
    sense: b('Hòa: cây lúa', 'Grain: rice plants'),
    kanji: '利秋',
    words: [words.autumn, words.convenient],
    notes: [
      b(
        '秋 (mùa thu) là mùa gặt: bên trái là cây lúa (禾), bên phải là lửa (火).',
        '秋 (fall) is harvest time: a rice plant (禾) on the left, fire (火) on the right.'
      )
    ]
  },
  {
    glyph: '矢',
    sense: b('Thỉ: mũi tên', 'Arrow'),
    kanji: '知短',
    words: [words.know, words.short]
  },
  {
    glyph: '米',
    sense: b('Mễ: hạt gạo', 'Rice: grains of rice'),
    kanji: '料',
    words: [words.dish],
    notes: [
      b(
        '禾 và 米 dễ nhầm: 禾 có nét phẩy nằm trên đỉnh, 米 có hai chấm ở phía trên, mỗi bên một chấm.',
        '禾 and 米 are easy to mix up: 禾 has a slanted stroke on top, 米 has two dots at the top, one on each side.'
      )
    ]
  },
  {
    glyph: '糸',
    sense: b('Mịch: sợi chỉ, sợi tơ', 'Thread: thread and silk'),
    kanji: '紙終',
    words: [words.letter, words.end]
  }
];

const usageC: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{母|はは}の__{料|りょう}{理|り}__はとてもおいしいです。',
      meaning: b('Món mẹ tôi nấu rất ngon.', "My mother's cooking is delicious.")
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: '{来|らい}{週|しゅう}の__{土|ど}{曜|よう}{日|び}__、いっしょに__{映|えい}{画|が}__を{見|み}ませんか？',
      meaning: b(
        'Thứ bảy tuần sau anh có muốn đi xem phim với tôi không?',
        'Would you like to see a movie together next Saturday?'
      )
    },
    {
      speaker: person('鈴木'),
      ja: 'すみません。__{土|ど}{曜|よう}{日|び}__は__{時|じ}{間|かん}__がありません。',
      meaning: b(
        'Xin lỗi. Thứ bảy tôi không có thời gian.',
        "I'm sorry. I don't have time on Saturday."
      )
    }
  ],
  [
    {
      ja: '__{暗|くら}い__ですね。{電|でん}{気|き}をつけましょう。……__{明|あか}るく__なりました。',
      meaning: b(
        'Tối nhỉ. Mình bật đèn đi. ... Sáng rồi đấy.',
        "It's dark, isn't it? Let's turn on the light. ... Now it's bright."
      )
    }
  ],
  [
    {
      ja: 'もう__{秋|あき}__です。__{晩|ばん}__は{寒|さむ}いですから、{暖|あたた}かい__{服|ふく}__が{欲|ほ}しいです。',
      meaning: b(
        'Đã sang thu rồi. Buổi tối trời lạnh nên tôi muốn có quần áo ấm.',
        "It's already fall. The evenings are cold, so I want some warm clothes."
      )
    }
  ],
  [
    {
      ja: '{新|しん}{幹|かん}{線|せん}は{速|はや}くて、__{便|べん}{利|り}__です。',
      meaning: b('Tàu Shinkansen nhanh và tiện lợi.', 'The Shinkansen is fast and convenient.')
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '{山|やま}{田|だ}{先|せん}{生|せい}の{電|でん}{話|わ}{番|ばん}{号|ごう}を__{知|し}って__いますか？',
      meaning: b(
        'Anh có biết số điện thoại của thầy Yamada không?',
        "Do you know Mr. Yamada's phone number?"
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、__{知|し}りません__。',
      meaning: b('Không, tôi không biết.', "No, I don't.")
    }
  ],
  [
    {
      ja: '{姉|あね}は{髪|かみ}が__{短|みじか}い__です。',
      meaning: b('Chị gái tôi tóc ngắn.', 'My older sister has short hair.')
    }
  ],
  [
    {
      ja: '{仕|し}{事|ごと}が__{終|お}わって__から、{母|はは}に__{手|て}{紙|がみ}__を{書|か}きました。',
      meaning: b('Xong việc rồi tôi viết thư cho mẹ.', 'After work I wrote a letter to my mother.')
    }
  ]
];

const partsD: ReviewPart<Bilingual>[] = [
  {
    glyph: '言',
    sense: b('Ngôn: lời nói, ngôn ngữ', 'Words: speech and language'),
    kanji: '話語読計',
    words: [words.talk, words.japanese, words.read, words.clock],
    notes: [
      b(
        '話, 語 và 読 đều liên quan đến lời nói, nên hãy nhìn bên phải: 話 có 舌 (cái lưỡi), 語 có 五 và 口, 読 có 売.',
        '話, 語 and 読 are all about words. Look at the right: 話 has 舌 (tongue), 語 has 五 and 口, and 読 has 売.'
      )
    ]
  },
  {
    glyph: '車',
    sense: b('Xa: xe, bánh xe', 'Vehicle: cars and wheels'),
    kanji: '転軽',
    words: [words.drive, words.bicycle, words.light]
  },
  {
    glyph: '金',
    sense: b('Kim: kim loại, tiền', 'Metal: metals and money'),
    kanji: '鉄銀',
    words: [words.subway, words.bank],
    notes: [
      b(
        '鉄 là sắt, 銀 là bạc: hai chữ đều chỉ kim loại.',
        '鉄 is iron and 銀 is silver: both are metals.'
      )
    ]
  },
  {
    glyph: '飠',
    sense: b('Thực: ăn uống', 'Food: eating and drinking'),
    kanji: '飲館',
    words: [words.drink, words.library],
    notes: [
      b('飠 là chữ 食 khi đứng ở bên trái.', '飠 is 食 written on the left.'),
      b(
        '飠 và 金 có phần mái giống nhau. Phần dưới của 金 có hai chấm nhỏ và một nét ngang dài ở đáy, của 飠 thì không.',
        '飠 and 金 have the same roof. Below it, 金 has two small dots and a long line at the bottom, and 飠 does not.'
      )
    ]
  },
  {
    glyph: '馬',
    sense: b('Mã: con ngựa', 'Horse'),
    kanji: '駅',
    words: [words.station],
    notes: [
      b(
        'Ngày xưa 駅 là trạm đổi ngựa trên đường, nay là nhà ga.',
        'Long ago 駅 was a post where travelers changed horses. Today it is a train station.'
      )
    ]
  }
];

const usageD: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{教|きょう}{室|しつ}では__{日|に}{本|ほん}{語|ご}__で__{話|はな}して__ください。',
      meaning: b(
        'Trong lớp học, các bạn hãy nói bằng tiếng Nhật.',
        'Please speak in Japanese in the classroom.'
      )
    }
  ],
  [
    {
      ja: '{寝|ね}るまえに、{子|こ}どもに{本|ほん}を__{読|よ}みます__。',
      meaning: b(
        'Trước khi đi ngủ, tôi đọc sách cho con nghe.',
        'I read a book to my child before bed.'
      )
    }
  ],
  [
    {
      ja: 'この__{時計|とけい}__は、{誕|たん}{生|じょう}{日|び}に{父|ちち}がくれました。',
      meaning: b(
        'Chiếc đồng hồ này bố tặng tôi vào ngày sinh nhật.',
        'My father gave me this watch for my birthday.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: '{車|くるま}を__{運|うん}{転|てん}する__ことができますか？',
      meaning: b('Bạn có biết lái ô tô không?', 'Can you drive a car?')
    },
    {
      speaker: person('ケン'),
      ja: 'いいえ。{毎|まい}{日|にち}__{自|じ}{転|てん}{車|しゃ}__に{乗|の}っています。',
      meaning: b('Không. Hàng ngày tôi đi xe đạp.', 'No. I ride a bicycle every day.')
    }
  ],
  [
    {
      ja: '__{軽|かる}い__カメラが{欲|ほ}しいです。',
      meaning: b('Tôi muốn có một cái máy ảnh nhẹ.', 'I want a light camera.')
    }
  ],
  [
    {
      ja: '__{地|ち}{下|か}{鉄|てつ}__の__{駅|えき}__の{隣|となり}に__{銀|ぎん}{行|こう}__があります。',
      meaning: b(
        'Bên cạnh ga tàu điện ngầm có một ngân hàng.',
        'There is a bank next to the subway station.'
      )
    }
  ],
  [
    {
      ja: '__{図|と}{書|しょ}{館|かん}__でコーヒーを__{飲|の}んで__はいけません。',
      meaning: b(
        'Không được uống cà phê trong thư viện.',
        "You mustn't drink coffee in the library."
      )
    }
  ]
];

const partsE: ReviewPart<Bilingual>[] = [
  {
    glyph: '力',
    sense: b('Lực: sức lực', 'Power: strength and effort'),
    kanji: '動勉',
    words: [words.car, words.study]
  },
  {
    glyph: '刀',
    sense: b('Đao: con dao', 'Knife'),
    kanji: '切',
    words: [words.cut],
    notes: [
      b(
        '刀 và 力 dễ nhầm: nét phẩy của 力 nhô lên trên nét ngang, của 刀 thì không.',
        '刀 and 力 are easy to mix up: the slanted stroke goes above the top line in 力, but not in 刀.'
      )
    ]
  },
  {
    glyph: '刂',
    sense: b('Đao đứng: con dao', 'Knife: the narrow form of 刀'),
    kanji: '利',
    words: [words.convenient],
    notes: [
      b(
        '刂 là chữ 刀 khi đứng ở bên phải. Chữ 利 gồm lúa (禾) và dao (刂): dùng dao cắt lúa.',
        '刂 is 刀 written on the right. 利 has rice plants (禾) and a knife (刂) to cut them.'
      )
    ]
  },
  {
    glyph: '匕',
    sense: b('Chủy: một người quay lưng', 'A person with their back turned'),
    kanji: '北',
    words: [words.north],
    notes: [
      b(
        'Chữ 北 vốn vẽ hai người quay lưng vào nhau, 匕 là người bên phải.',
        '北 was once a picture of two people back to back. 匕 is the one on the right.'
      )
    ]
  },
  {
    glyph: '丁',
    sense: b(
      'Đinh: trong 町, phần này chỉ gợi âm ちょう (một cách đọc khác của 町), không gợi nghĩa',
      'In 町 it hints only at a sound (ちょう, another reading of 町), not at the meaning'
    ),
    kanji: '町',
    words: [words.town]
  },
  {
    glyph: '阝',
    sense: b('Ấp (bên phải): làng, nơi đông dân', 'Village (on the right): where people live'),
    kanji: '部',
    words: [words.room],
    notes: [
      b(
        'Cùng một hình 阝 nhưng là hai bộ phận khác nhau: bên trái là gò đất (院, 降), bên phải là làng (部).',
        'The same shape 阝 is two different parts: a hill on the left (院, 降), a village on the right (部).'
      )
    ]
  },
  {
    glyph: '斤',
    sense: b('Cân: cái rìu', 'Ax'),
    kanji: '新近',
    words: [words.new, words.near],
    notes: [
      b(
        'Trong 近, 斤 nằm trong phần bao và chỉ gợi âm きん (một cách đọc khác của 近), không liên quan đến cái rìu.',
        'In 近, 斤 sits inside the part that wraps around the left and bottom. It hints only at the sound きん (another reading of 近) and has nothing to do with an ax.'
      )
    ]
  }
];

const partsF: ReviewPart<Bilingual>[] = [
  {
    glyph: '欠',
    sense: b('Khiếm: người há miệng', 'A person with an open mouth'),
    kanji: '飲歌',
    words: [words.drink, words.song, words.sing],
    notes: [
      b(
        'Uống (飲) và hát (歌) đều phải há miệng.',
        'You open your mouth to drink (飲) and to sing (歌).'
      )
    ]
  },
  {
    glyph: '攵',
    sense: b('Phộc: tay cầm gậy để thúc giục', 'A hand holding a stick: to urge someone on'),
    kanji: '教',
    words: [words.classroom, words.teach]
  },
  {
    glyph: '月',
    sense: b('Nguyệt: mặt trăng', 'Moon'),
    kanji: '朝明',
    words: [words.morning, words.bright],
    notes: [
      b(
        '明 có cả mặt trời (日) và mặt trăng (月), nên có nghĩa là sáng.',
        '明 has both the sun (日) and the moon (月), so it means bright.'
      )
    ]
  },
  {
    glyph: '寺',
    sense: b(
      'Tự: ngôi chùa. Trong 時, phần này gợi âm じ',
      'Temple. In 時 it hints at the sound じ'
    ),
    kanji: '待持時',
    words: [words.wait, words.hold, words.sometimes],
    notes: [
      b(
        'Ba chữ này chỉ khác bên trái: 待 (彳, đứng đợi trên đường), 持 (扌, cầm bằng tay), 時 (日, thời gian).',
        'Only the left side tells these three apart: 待 (彳, waiting on the road), 持 (扌, holding in the hand), 時 (日, time).'
      )
    ]
  },
  {
    glyph: '帚',
    sense: b('Trửu: cái chổi', 'Broom'),
    kanji: '帰',
    words: [words.goHome]
  }
];

const usageE: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{父|ちち}は__{自|じ}{動|どう}{車|しゃ}__の{会|かい}{社|しゃ}で{働|はたら}いています。',
      meaning: b('Bố tôi làm ở công ty ô tô.', 'My father works for a car company.')
    }
  ],
  [
    {
      ja: '{毎|まい}{晩|ばん}、うちで{英|えい}{語|ご}を__{勉|べん}{強|きょう}して__います。',
      meaning: b('Tối nào tôi cũng học tiếng Anh ở nhà.', 'I study English at home every night.')
    }
  ],
  [
    {
      ja: 'ナイフでケーキを__{切|き}りました__。',
      meaning: b('Tôi đã cắt bánh kem bằng dao.', 'I cut the cake with a knife.')
    }
  ],
  [
    {
      ja: '__{新|あたら}しい____{部屋|へや}__は{駅|えき}から__{近|ちか}い__ですから、とても__{便|べん}{利|り}__です。',
      meaning: b(
        'Phòng mới của tôi gần nhà ga nên rất tiện.',
        'My new room is near the station, so it is very convenient.'
      )
    }
  ],
  [
    {
      ja: '__{北|きた}__の__{町|まち}__は、{冬|ふゆ}がとても{寒|さむ}いです。',
      meaning: b(
        'Ở các thị trấn phía bắc, mùa đông rất lạnh.',
        'Towns in the north have very cold winters.'
      )
    }
  ]
];

const usageF: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'カラオケで__{歌|うた}__を__{歌|うた}ったり__、ジュースを__{飲|の}んだり__しました。',
      meaning: b(
        'Ở quán karaoke, chúng tôi đã hát, uống nước hoa quả, v.v.',
        'At the karaoke place we sang songs, drank juice and so on.'
      )
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '{先|せん}{生|せい}はどこですか？',
      meaning: b('Thầy đang ở đâu vậy?', 'Where is the teacher?')
    },
    {
      speaker: person('トム'),
      ja: '__{教|きょう}{室|しつ}__で{英|えい}{語|ご}を__{教|おし}えて__います。',
      meaning: b('Thầy đang dạy tiếng Anh trong lớp.', 'He is teaching English in the classroom.')
    }
  ],
  [
    {
      ja: '{夏|なつ}は、__{朝|あさ}__{５|ご}{時|じ}ごろ__{明|あか}るく__なります。',
      meaning: b(
        'Mùa hè, khoảng 5 giờ sáng là trời đã sáng.',
        'In summer it gets light at about 5 in the morning.'
      )
    }
  ],
  [
    {
      speaker: person('アレックス'),
      ja: 'かばんを__{持|も}ちましょう__か？',
      meaning: b('Để tôi mang túi giúp chị nhé?', 'Shall I carry your bag?')
    },
    {
      speaker: person('佐藤'),
      ja: 'ありがとうございます。じゃ、お{願|ねが}いします。',
      meaning: b('Cảm ơn anh. Vậy nhờ anh nhé.', 'Thank you. Yes, please.')
    }
  ],
  [
    {
      ja: '__{時|とき}{々|どき}__、{駅|えき}で{妹|いもうと}を__{待|ま}って__、いっしょに__{帰|かえ}ります__。',
      meaning: b(
        'Thỉnh thoảng tôi đợi em gái ở ga rồi chúng tôi cùng về.',
        'Sometimes I wait for my younger sister at the station and we go home together.'
      )
    }
  ]
];

/** One half and the reading: which part completes the kanji. */
const partQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）＋本 ＝ からだ',
    choices: ['亻', '木', '女'],
    answer: '亻',
    word: words.body,
    why: b('Cơ thể là của con người: 亻.', 'A body belongs to a person: 亻.')
  },
  {
    ja: '（　　）＋毎 ＝ うみ',
    choices: ['土', '氵', '日'],
    answer: '氵',
    word: words.sea,
    why: b('Biển là nước: 氵.', 'The sea is water: 氵.')
  },
  {
    ja: '（　　）＋寺 ＝ もちます',
    choices: ['彳', '日', '扌'],
    answer: '扌',
    word: words.hold,
    why: b(
      'Cầm bằng tay: 扌. Với 彳 là 待ちます, với 日 là 時.',
      'You hold with your hand: 扌. With 彳 it is 待ちます, with 日 it is 時.'
    )
  },
  {
    ja: '（　　）＋市 ＝ あね',
    choices: ['女', '口', '木'],
    answer: '女',
    word: words.olderSister,
    why: b('Chị gái là phụ nữ: 女.', 'A sister is a woman: 女.')
  },
  {
    ja: '（　　）＋火 ＝ あき',
    choices: ['米', '禾', '糸'],
    answer: '禾',
    word: words.autumn,
    why: b('Mùa thu là mùa gặt lúa: 禾.', 'Fall is when rice is harvested: 禾.')
  },
  {
    ja: '（　　）＋口 ＝ しっています',
    choices: ['矢', '言', '車'],
    answer: '矢',
    word: words.know,
    why: b('知 gồm mũi tên (矢) và cái miệng (口).', '知 has an arrow (矢) and a mouth (口).')
  },
  {
    ja: '七＋（　　） ＝ きります',
    choices: ['力', '刀', '匕'],
    answer: '刀',
    word: words.cut,
    why: b(
      'Cắt bằng dao: 刀, không phải 力 (sức lực).',
      'You cut with a knife: 刀, not 力 (power).'
    )
  },
  {
    ja: '田＋（　　） ＝ まち',
    choices: ['斤', '寺', '丁'],
    answer: '丁',
    word: words.town,
    why: b(
      '町 gồm 田 (ruộng) và 丁, phần gợi âm.',
      '町 has 田 (rice field) and 丁, which hints at the sound.'
    )
  }
];

/** The choices share a part with the answer. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{駅|えき}で{友|とも}{達|だち}を（　　）っています。',
    choices: ['持', '待', '時'],
    answer: '待',
    word: words.wait,
    why: b('Tôi đang đợi một người bạn ở ga.', 'I am waiting for a friend at the station.')
  },
  {
    ja: '{頭|あたま}が{痛|いた}いですから、{病|びょう}（　　）へ{行|い}きます。',
    choices: ['部', '降', '院'],
    answer: '院',
    word: words.hospital,
    why: b(
      'Tôi đau đầu nên đi bệnh viện. 院 có 阝 ở bên trái, 部 có 阝 ở bên phải.',
      'I have a headache, so I am going to the hospital. 院 has 阝 on the left, 部 on the right.'
    )
  },
  {
    ja: '{冷|つめ}たいお{茶|ちゃ}を（　　）みました。',
    choices: ['飲', '館', '歌'],
    answer: '飲',
    word: words.drink,
    why: b('Tôi đã uống trà lạnh.', 'I drank some cold tea.')
  },
  {
    ja: '{新|しん}{聞|ぶん}を（　　）みます。',
    choices: ['話', '読', '語'],
    answer: '読',
    word: words.read,
    why: b('Tôi đọc báo.', 'I read the newspaper.')
  },
  {
    ja: 'この{部屋|へや}は{窓|まど}がありませんから、（　　）いです。',
    choices: ['明', '晩', '暗'],
    answer: '暗',
    word: words.dark,
    why: b('Phòng này không có cửa sổ nên tối.', 'This room has no window, so it is dark.')
  },
  {
    ja: 'このかばんは（　　）くて、{便|べん}{利|り}です。',
    choices: ['軽', '転', '運'],
    answer: '軽',
    word: words.light,
    why: b('Cái túi này nhẹ và tiện.', 'This bag is light and handy.')
  }
];

/** One kanji with two readings: the word before it or beside it tells which. */
const twoReadingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{北|ほっ}{海|かい}{道|どう}は{雪|ゆき}がたくさん__降ります__。',
    choices: ['おります', 'ふります', 'とります'],
    answer: 'ふります',
    word: words.fall,
    why: b(
      'Hokkaido có nhiều tuyết. Tuyết và mưa thì rơi: 雪が降ります (ふります).',
      'It snows a lot in Hokkaido. Snow and rain fall: 雪が降ります (ふります).'
    )
  },
  {
    ja: '{駅|えき}の{前|まえ}でタクシーを__降ります__。',
    choices: ['おります', 'ふります', 'のります'],
    answer: 'おります',
    word: words.getOff,
    why: b(
      'Tôi xuống taxi trước nhà ga. Xuống xe là タクシーを降ります (おります).',
      'I get out of the taxi in front of the station: タクシーを降ります (おります).'
    )
  },
  {
    ja: 'デパートで__買い物__をします。',
    choices: ['かいぶつ', 'かいもの', 'かいもつ'],
    answer: 'かいもの',
    word: words.shopping,
    why: b(
      'Tôi mua sắm ở cửa hàng bách hóa. 物 đọc là もの, còn trong 動物 đọc là ぶつ.',
      'I go shopping at a department store. 物 is もの here, but ぶつ in 動物.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{兄|あに}は{東|とう}{京|きょう}に__住んでいます__。',
    meaning: b('Anh trai tôi đang sống ở Tokyo.', 'My older brother lives in Tokyo.'),
    choices: ['やすんでいます', 'すんでいます', 'よんでいます'],
    answer: 'すんでいます',
    word: words.live
  },
  {
    ja: '{仕|し}{事|ごと}は{６|ろく}{時|じ}に__終わります__。',
    meaning: b('Công việc kết thúc lúc 6 giờ.', 'Work ends at 6.'),
    choices: ['かわります', 'おわります', 'まわります'],
    answer: 'おわります',
    word: words.end
  },
  {
    ja: '{好|す}きな__動物__は{何|なん}ですか？',
    meaning: b('Con vật bạn thích là gì?', 'What is your favorite animal?'),
    choices: ['どうもの', 'とうぶつ', 'どうぶつ'],
    answer: 'どうぶつ',
    word: words.animal
  },
  {
    ja: '__午後__から{会|かい}{議|ぎ}があります。',
    meaning: b('Buổi chiều có cuộc họp.', 'There is a meeting in the afternoon.'),
    choices: ['ごご', 'ごぜん', 'ごうご'],
    answer: 'ごご',
    word: words.afternoon
  },
  {
    ja: '{父|ちち}は{古|ふる}い__時計__が{好|す}きです。',
    meaning: b('Bố tôi thích đồng hồ cổ.', 'My father likes old clocks.'),
    choices: ['じけい', 'とけい', 'どけい'],
    answer: 'とけい',
    word: words.clock
  },
  {
    ja: '__家族__に{写|しゃ}{真|しん}を{送|おく}りました。',
    meaning: b('Tôi đã gửi ảnh cho gia đình.', 'I sent some photos to my family.'),
    choices: ['かぞく', 'いえぞく', 'かそく'],
    answer: 'かぞく',
    word: words.family
  },
  {
    ja: '{姉|あね}に__手紙__をもらいました。',
    meaning: b('Tôi nhận được thư của chị gái.', 'I got a letter from my older sister.'),
    choices: ['てかみ', 'しゅし', 'てがみ'],
    answer: 'てがみ',
    word: words.letter
  },
  {
    ja: '{私|わたし}の__町__には{大|おお}きい{公|こう}{園|えん}があります。',
    meaning: b('Thị trấn của tôi có một công viên lớn.', 'There is a big park in my town.'),
    choices: ['むら', 'まち', 'みち'],
    answer: 'まち',
    word: words.town
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'やす',
    after: 'みます',
    choices: ['体', '休', '作', '住'],
    answer: '休',
    word: words.rest
  },
  {
    reading: 'も',
    after: 'ちます',
    choices: ['待', '時', '持', '物'],
    answer: '持',
    word: words.hold
  },
  {
    reading: 'ぎんこう',
    after: '',
    choices: ['銀行', '鉄行', '銀後', '館行'],
    answer: '銀行',
    word: words.bank
  },
  {
    reading: 'いもうと',
    after: '',
    choices: ['姉', '味', '好', '妹'],
    answer: '妹',
    word: words.youngerSister
  },
  {
    reading: 'りょうり',
    after: '',
    choices: ['料利', '利理', '料理', '理料'],
    answer: '料理',
    word: words.dish
  },
  {
    reading: 'ちか',
    after: 'い',
    choices: ['近', '新', '週', '道'],
    answer: '近',
    word: words.near
  }
];

const suggests = {
  person: b('con người', 'a person'),
  step: b('bước đi, con đường', 'walking, the road'),
  water: b('nước', 'water'),
  hand: b('bàn tay', 'a hand'),
  words: b('lời nói', 'words'),
  metal: b('kim loại', 'metal'),
  food: b('ăn uống', 'eating and drinking'),
  thread: b('sợi chỉ', 'thread'),
  tree: b('cây, gỗ', 'a tree, wood'),
  grain: b('cây lúa', 'a rice plant'),
  knife: b('con dao', 'a knife'),
  power: b('sức lực', 'strength'),
  bow: b('cây cung', 'a bow'),
  arrow: b('mũi tên', 'an arrow'),
  ax: b('cái rìu', 'an ax'),
  openMouth: b('há miệng', 'an open mouth'),
  vehicle: b('xe cộ', 'a vehicle'),
  horse: b('con ngựa', 'a horse')
};

const partQuiz: PartQuestion<Bilingual>[] = [
  {
    glyph: '亻',
    choices: [suggests.step, suggests.person, suggests.hand, suggests.tree],
    answer: suggests.person,
    word: words.work,
    why: b('仕 có 亻: công việc là việc người làm.', '仕 has 亻: work is what people do.')
  },
  {
    glyph: '氵',
    choices: [suggests.water, suggests.thread, suggests.step, suggests.knife],
    answer: suggests.water,
    word: words.sea,
    why: b('海 có 氵: biển là nước.', '海 has 氵: the sea is water.')
  },
  {
    glyph: '彳',
    choices: [suggests.person, suggests.horse, suggests.step, suggests.bow],
    answer: suggests.step,
    word: words.go,
    why: b('行 có 彳: đi là bước trên đường.', '行 has 彳: to go is to walk along a road.')
  },
  {
    glyph: '言',
    choices: [suggests.vehicle, suggests.metal, suggests.food, suggests.words],
    answer: suggests.words,
    word: words.talk,
    why: b('話 có 言: nói chuyện là dùng lời.', '話 has 言: you talk with words.')
  },
  {
    glyph: '飠',
    choices: [suggests.food, suggests.metal, suggests.openMouth, suggests.grain],
    answer: suggests.food,
    word: words.drink,
    why: b('飲 có 飠: uống đi liền với ăn.', '飲 has 飠: drinking goes with eating.')
  },
  {
    glyph: '禾',
    choices: [suggests.tree, suggests.grain, suggests.thread, suggests.arrow],
    answer: suggests.grain,
    word: words.autumn,
    why: b('秋 có 禾: mùa thu là mùa gặt lúa.', '秋 has 禾: fall is when rice is harvested.')
  },
  {
    glyph: '力',
    choices: [suggests.knife, suggests.ax, suggests.power, suggests.bow],
    answer: suggests.power,
    word: words.car,
    why: b(
      '動 có 力: phải có sức thì mới làm vật chuyển động được.',
      '動 has 力: it takes strength to move something.'
    )
  },
  {
    glyph: '斤',
    choices: [suggests.arrow, suggests.knife, suggests.hand, suggests.ax],
    answer: suggests.ax,
    word: words.new,
    why: b(
      '新 có 斤. Để dễ nhớ: gỗ vừa chặt bằng rìu là gỗ mới.',
      '新 has 斤. To remember it: wood just cut with an ax is new.'
    )
  }
];

const unit21Content: Unit21Content<Bilingual> = {
  picture: {
    sidesCaption: b('Nhiều chữ kanji ghép từ hai nửa', 'Many kanji are made of two halves'),
    left: b('Phần bên trái', 'Left part'),
    right: b('Phần bên phải', 'Right part'),
    scenes: [
      {
        id: 'rest',
        equation: '亻＋木 ＝ 休',
        word: '{休|やす}みます',
        meaning: b('nghỉ', 'to rest')
      },
      {
        id: 'bright',
        equation: '日＋月 ＝ 明',
        word: '{明|あか}るい',
        meaning: b('sáng', 'bright')
      },
      {
        id: 'town',
        equation: '田＋丁 ＝ 町',
        word: '{町|まち}',
        meaning: b('thị trấn', 'town')
      }
    ],
    note: b(
      'Bài này không có chữ mới. Các chữ đã học ở Kanji N5 được xếp lại theo bộ phận giống nhau: 21-A, 21-B, 21-C và 21-D theo bộ phận bên trái, 21-E và 21-F theo bộ phận bên phải. Có bộ phận gợi nghĩa (氵: nước), có bộ phận chỉ gợi âm (丁 trong 町). Biết mỗi bộ phận gợi điều gì thì dễ nhớ chữ hơn và ít nhầm các chữ gần giống nhau.',
      'There are no new kanji here. The kanji you learned in Kanji N5 are sorted by a part they share: 21-A, 21-B, 21-C and 21-D by the left part, 21-E and 21-F by the right part. Some parts hint at the meaning (氵: water), others only at the sound (丁 in 町). Knowing what each part suggests helps you remember a kanji and tell similar ones apart.'
    )
  },
  pages: [
    {
      label: 'A',
      title: b(
        'Bên trái: con người, bước đi, nước, đất',
        'Left side: people, walking, water, earth'
      ),
      parts: partsA,
      usage: usageA
    },
    {
      label: 'B',
      title: b('Bên trái: phụ nữ, miệng, tay, cây', 'Left side: women, mouths, hands, trees'),
      parts: partsB,
      usage: usageB
    },
    {
      label: 'C',
      title: b('Bên trái: mặt trời, lúa gạo, sợi chỉ', 'Left side: sun, rice, thread'),
      parts: partsC,
      usage: usageC
    },
    {
      label: 'D',
      title: b(
        'Bên trái: lời nói, xe, kim loại, ăn uống',
        'Left side: words, vehicles, metal, food'
      ),
      parts: partsD,
      usage: usageD
    },
    {
      label: 'E',
      title: b('Bên phải: sức lực, con dao, cái rìu', 'Right side: power, knives, axes'),
      parts: partsE,
      usage: usageE
    },
    {
      label: 'F',
      title: b(
        'Bên phải: há miệng, mặt trăng, ngôi chùa',
        'Right side: open mouths, the moon, temples'
      ),
      parts: partsF,
      usage: usageF
    }
  ],
  tasks: [
    {
      title: b('Tìm nửa còn thiếu', 'Find the missing half'),
      hint: taskHint(
        'Chọn nửa còn thiếu để ghép thành chữ kanji có cách đọc ghi sau dấu ＝.',
        'Choose the missing half to make the kanji with the reading after ＝.',
        '21-A',
        '21-B',
        '21-C',
        '21-E'
      ),
      questions: partQuestions
    },
    {
      title: b('Các chữ có phần giống nhau', 'Kanji that share a part'),
      hint: taskHint(
        'Chọn chữ đúng cho ô trống. Hãy nhìn cả nửa trái lẫn nửa phải.',
        'Choose the right kanji for the blank. Look at both halves.',
        '21-A',
        '21-C',
        '21-D',
        '21-E',
        '21-F'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Một chữ, hai cách đọc', 'One kanji, two readings'),
      hint: taskHint(
        'Chọn cách đọc của từ gạch chân.',
        'Choose the reading of the underlined word.',
        '21-A',
        '21-B'
      ),
      questions: twoReadingQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  partQuiz
};

/** The unit in one language. */
export function getUnit21Content(locale: Locale): Unit21Content {
  return reviewContentIn(unit21Content, locale);
}
