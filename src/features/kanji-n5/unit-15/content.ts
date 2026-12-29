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

/** Unit 15: the four directions, food and parts of the body. Written for this page only. */

export type BodyPart = '目' | '口' | '手' | '足';

/** What the opening picture says. */
export type Unit15Picture<T = string> = {
  stationCaption: T;
  stationNote: T;
  /** What each exit sign says, by its first kanji. */
  exits: {
    kanji: '北' | '東' | '南' | '西';
    word: string;
    meaning: T;
  }[];
  bodyCaption: T;
  body: {
    kanji: BodyPart;
    word: string;
    meaning: T;
  }[];
  /** The words of the big drawing, listed under it. */
  night: {
    word: string;
    meaning: T;
  }[];
  nightCaption: T;
  /** The map of the first task, for a screen reader. */
  mapLabel: T;
};

export type Unit15Content<T = string> = UnitContent<T> & { picture: Unit15Picture<T> };

const words = {
  east: w('{東|ひがし}', 'phía đông, hướng đông', 'east'),
  west: w('{西|にし}', 'phía tây, hướng tây', 'west'),
  south: w('{南|みなみ}', 'phía nam, hướng nam', 'south'),
  north: w('{北|きた}', 'phía bắc, hướng bắc', 'north'),
  southCountry: w('{南|みなみ}の{国|くに}', 'đất nước ở phía nam', 'a country in the south'),
  northAmerica: w('{北|きた}アメリカ', 'Bắc Mỹ', 'North America'),
  tokyo: w('{東|とう}{京|きょう}', 'Tokyo', 'Tokyo'),
  kyoto: w('{京|きょう}{都|と}', 'Kyoto', 'Kyoto'),
  night: w('{夜|よる}', 'buổi tối, ban đêm', 'night, evening'),
  saturdayNight: w('{土|ど}{曜|よう}{日|び}の{夜|よる}', 'tối thứ bảy', 'Saturday night'),
  putIn: w('{入|い}れます', 'cho vào, bỏ vào', 'to put in, to insert'),
  withdraw: w('お{金|かね}を{下|お}ろします', 'rút tiền', 'to withdraw money'),
  dish: w('{料|りょう}{理|り}', 'món ăn, việc nấu ăn', 'dish, cuisine, cooking'),
  chineseFood: w('{中|ちゅう}{国|ごく}{料|りょう}{理|り}', 'món ăn Trung Quốc', 'Chinese food'),
  eye: w('{目|め}', 'mắt', 'eye'),
  mouth: w('{口|くち}', 'miệng', 'mouth'),
  foot: w('{足|あし}', 'chân', 'leg, foot'),
  rightEye: w('{右|みぎ}の{目|め}', 'mắt phải', 'the right eye'),
  handsAndFeet: w('{手|て}と{足|あし}', 'tay và chân', 'hands and feet, arms and legs'),
  exit: w('{出|で}{口|ぐち}', 'lối ra, cửa ra', 'exit'),
  eastExit: w('{東|ひがし}{口|ぐち}', 'cửa phía đông (của nhà ga)', 'the east exit (of a station)'),
  monday: w('{月|げつ}{曜|よう}{日|び}', 'thứ hai (trong tuần)', 'Monday'),
  friday: w('{金|きん}{曜|よう}{日|び}', 'thứ sáu (trong tuần)', 'Friday'),
  whatWeekday: w(
    '{何|なん}{曜|よう}{日|び}',
    'thứ mấy (hỏi ngày trong tuần)',
    'what day of the week'
  ),
  handIn: w('レポートを{出|だ}します', 'nộp báo cáo', 'to hand in a report'),
  day: w('{日|ひ}', 'ngày', 'day'),
  dayOff: w('{休|やす}みの{日|ひ}', 'ngày nghỉ', 'day off')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Bốn hướng', 'The four directions'),
    words: [words.east, words.west, words.south, words.north],
    notes: [
      b(
        'Muốn nói phía nào của một nơi thì dùng の: 駅の東 là phía đông nhà ga.',
        'To say which side of a place, use の: 駅の東 is the east side of the station.'
      )
    ]
  },
  {
    words: [words.southCountry, words.northAmerica],
    notes: [
      b(
        'Từ chỉ hướng cũng ghép thẳng được vào trước tên châu lục: 北アメリカ là Bắc Mỹ, 南アメリカ là Nam Mỹ.',
        'A direction can also stand right before the name of a continent: 北アメリカ is North America and 南アメリカ is South America.'
      )
    ]
  },
  {
    title: b('Hai thành phố', 'Two cities'),
    words: [words.tokyo, words.kyoto],
    notes: [
      b(
        'Trong 東京, chữ 東 đọc là とう, không phải ひがし. 東京 là "kinh đô phía đông".',
        'In 東京, 東 is read とう, not ひがし. 東京 means "eastern capital".'
      ),
      b(
        'Chữ 京 đọc là きょう trong cả 東京 và 京都. Chữ 都 chỉ cần đọc được, chưa cần viết.',
        '京 is read きょう in both 東京 and 京都. You only need to read 都, not write it yet.'
      )
    ]
  },
  {
    title: b('Buổi tối', 'Night'),
    words: [words.night, words.saturdayNight],
    notes: [
      b(
        '夜 là từ lúc trời tối đến khi trời sáng, trái với 昼 (Bài 4) khi 昼 có nghĩa là ban ngày. Chữ 晩 (Bài 4) cũng là buổi tối, thường gặp trong 今晩, 毎晩, 晩ごはん.',
        '夜 is the time from dark until dawn, the opposite of 昼 (Unit 4) in its meaning "daytime". 晩 (Unit 4) is the evening too, and is mostly seen in 今晩, 毎晩 and 晩ごはん.'
      )
    ]
  },
  {
    title: b('Ôn lại từ của Bài 12', 'A word from Unit 12 again'),
    words: [words.putIn],
    notes: [
      b(
        'Chữ 入 (Bài 12): 入ります (はいります) là tự đi vào, 入れます (いれます) là cho một thứ vào.',
        '入 (Unit 12): 入ります (はいります) is to go in, 入れます (いれます) is to put something in.'
      )
    ]
  },
  {
    title: b('Chữ cũ, cách đọc mới', 'A known kanji with a new reading'),
    words: [words.withdraw],
    notes: [
      b(
        'Chữ 下 (Bài 7) đứng một mình đọc là した. Trong 下ろします nó đọc là お.',
        '下 (Unit 7) is した on its own. In 下ろします it is read お.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 東 và 車 (Bài 5). 東 giống chữ 木 (Bài 1) có thêm 日 ở giữa, nên có hai nét xiên ở dưới. 車 không có hai nét đó.',
    'Easy to mix up: 東 and 車 (Unit 5). 東 looks like 木 (Unit 1) with 日 in the middle, so it has two slanting strokes at the bottom. 車 does not.'
  ),
  b(
    '西 và 四 (Bài 2): 西 có thêm một nét ngang dài ở trên cùng, và hai nét bên trong nối lên nét đó.',
    '西 and 四 (Unit 2): 西 has one more long line at the very top, and its two inner strokes reach up to it.'
  ),
  b(
    '京 và 高 (Bài 6) có phần trên giống nhau. Phần dưới của 京 là chữ 小 (Bài 6), phần dưới của 高 là một khung có ô vuông nhỏ.',
    '京 and 高 (Unit 6) share the same top. The bottom of 京 is 小 (Unit 6), while the bottom of 高 is a frame with a small box.'
  ),
  b(
    '南 có khung ngoài giống 円 (Bài 2), nhưng phía trên khung có thêm phần giống chữ 十.',
    '南 has an outer frame like 円 (Unit 2), but with a part like 十 on top of it.'
  ),
  b(
    'Để dễ nhớ 北: hình hai người ngồi quay lưng vào nhau vì gió bắc lạnh.',
    'A way to remember 北: two people sitting back to back in the cold north wind.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マリア'),
      ja: 'デパートは{駅|えき}の__{東|ひがし}__ですか、__{西|にし}__ですか？',
      meaning: b(
        'Cửa hàng bách hóa ở phía đông hay phía tây nhà ga?',
        'Is the department store east or west of the station?'
      )
    },
    {
      speaker: man('駅員'),
      ja: '__{東|ひがし}__です。{駅|えき}から{歩|ある}いて{５|ご}{分|ふん}です。',
      meaning: b(
        'Phía đông. Đi bộ từ ga mất 5 phút.',
        "East. It's five minutes on foot from the station."
      )
    }
  ],
  [
    {
      ja: '{日|に}{本|ほん}の__{北|きた}__は{雪|ゆき}が{多|おお}いです。__{南|みなみ}__は{冬|ふゆ}も{暖|あたた}かいです。',
      meaning: b(
        'Phía bắc Nhật Bản có nhiều tuyết. Phía nam thì mùa đông cũng ấm.',
        'The north of Japan gets a lot of snow. The south is warm even in winter.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{夏|なつ}{休|やす}みにどこか{行|い}きましたか？',
      meaning: b(
        'Nghỉ hè vừa rồi anh có đi đâu không?',
        'Did you go anywhere during the summer vacation?'
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'はい、__{京|きょう}{都|と}__へ{行|い}きました。__{東|とう}{京|きょう}__から{新|しん}{幹|かん}{線|せん}で{行|い}きました。',
      meaning: b(
        'Có, tôi đi Kyoto. Tôi đi bằng Shinkansen từ Tokyo.',
        'Yes, I went to Kyoto. I took the Shinkansen from Tokyo.'
      )
    }
  ],
  [
    {
      ja: 'この{町|まち}は{昼|ひる}は{静|しず}かですが、__{夜|よる}__は{人|ひと}が{多|おお}いです。',
      meaning: b(
        'Thị trấn này ban ngày yên tĩnh nhưng buổi tối đông người.',
        'This town is quiet in the daytime, but there are many people at night.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'どうやってお{金|かね}を__{下|お}ろします__か？',
      meaning: b('Rút tiền thế nào ạ?', 'How do I withdraw money?')
    },
    {
      speaker: man('係員'),
      ja: 'まず、カードを__{入|い}れて__ください。',
      meaning: b('Trước tiên, chị cho thẻ vào.', 'First, put your card in.')
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Món ăn', 'Food'),
    words: [words.dish]
  },
  {
    words: [words.chineseFood],
    notes: [
      b(
        'Tên nước ghép thẳng với 料理, không có の: 中国料理, 日本料理, タイ料理.',
        'The name of a country goes right before 料理, without の: 中国料理, 日本料理, タイ料理.'
      )
    ]
  },
  {
    title: b('Cơ thể', 'The body'),
    words: [words.eye, words.mouth, words.foot, words.rightEye, words.handsAndFeet],
    notes: [
      b(
        '目 là hình con mắt dựng đứng, 口 là hình cái miệng mở.',
        '目 is a picture of an eye set upright, and 口 a picture of an open mouth.'
      ),
      b(
        '足 dùng cho cả bàn chân và cẳng chân, của người, con vật và cả cái bàn, cái ghế.',
        '足 covers both the foot and the leg, of people and animals, and of tables and chairs too.'
      )
    ]
  },
  {
    title: b('Lối ra', 'Ways out'),
    words: [words.exit, words.eastExit],
    notes: [
      b(
        '口 cũng là chỗ ra vào. Trong tên các lối ra vào, くち đổi thành ぐち: 出口 (でぐち), 東口 (ひがしぐち).',
        '口 is also a way in or out. In the names of ways in and out, くち becomes ぐち: 出口 (でぐち), 東口 (ひがしぐち).'
      )
    ]
  },
  {
    title: b('Thứ trong tuần', 'Days of the week'),
    words: [words.monday, words.friday, words.whatWeekday],
    notes: [
      b(
        'Bây giờ bạn đã viết được trọn vẹn các từ của Bài 1: 月曜日, 火曜日, ... Chữ 曜 (よう) hầu như chỉ dùng trong tên các thứ.',
        'Now you can write the words of Unit 1 in full: 月曜日, 火曜日, ... 曜 (よう) is used almost only in the days of the week.'
      )
    ]
  },
  {
    title: b('Ôn lại từ của Bài 12', 'A word from Unit 12 again'),
    words: [words.handIn],
    notes: [
      b(
        'Chữ 出 (Bài 12): 出ます (でます) là tự đi ra, 出します (だします) là lấy ra, đưa ra, nộp.',
        '出 (Unit 12): 出ます (でます) is to go out, 出します (だします) is to take out or hand in.'
      )
    ]
  },
  {
    title: b('Chữ cũ, cách đọc mới', 'A known kanji with a new reading'),
    words: [words.day, words.dayOff],
    notes: [
      b(
        'Chữ 日 đứng một mình đọc là ひ: 休みの日. Trong 日曜日, chữ 日 đầu đọc là にち, chữ 日 cuối đọc là び.',
        'On its own 日 is read ひ: 休みの日. In 日曜日 the first 日 is にち and the last one is び.'
      )
    ]
  }
];

const readingTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: một chữ, hai cách đọc', 'Summary: one kanji, two readings'),
  columns: [b('Từ', 'Word'), b('Cùng chữ, đọc khác', 'Same kanji, other reading')],
  rows: [
    [{ ja: '{入|はい}ります' }, { ja: '{入|い}れます' }],
    [{ ja: '{下|した}' }, { ja: '{下|お}ろします' }],
    [{ ja: '{出|で}ます' }, { ja: '{出|だ}します' }],
    [{ ja: '{日|にち}{曜|よう}{日|び}' }, { ja: '{日|ひ}' }]
  ],
  notes: [
    b(
      'Với động từ, hãy nhìn hiragana đứng sau chữ kanji: れ, ろ, し cho biết phải đọc theo cách ở cột bên phải.',
      'With verbs, look at the hiragana after the kanji: れ, ろ and し tell you to use the reading in the right column.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 目 có hai nét ngang bên trong, 日 (Bài 1) chỉ có một, 口 thì trống. 自 (Bài 5) là 目 thêm một nét ngắn ở trên, 見 (Bài 9) là 目 có hai chân.',
    'Easy to mix up: 目 has two lines inside, 日 (Unit 1) has one and 口 has none. 自 (Unit 5) is 目 with a short stroke on top, 見 (Unit 9) is 目 with two legs.'
  ),
  b(
    'Trong 料理, chữ 料 đứng trước, chữ 理 đứng sau. Bên trái 料 giống chữ 木 thêm hai chấm ở trên, bên trái 理 có ba nét ngang và một nét dọc.',
    'In 料理, 料 comes first and 理 second. The left of 料 looks like 木 with two dots above, the left of 理 has three lines and a vertical one.'
  ),
  b(
    '曜, 時, 晩 (Bài 4) và 明, 暗 (Bài 13) đều có 日 ở bên trái. 曜 nhiều nét nhất: 18 nét.',
    '曜, 時, 晩 (Unit 4), 明 and 暗 (Unit 13) all have 日 on the left. 曜 has the most strokes: 18.'
  ),
  b(
    '足 có 口 ở trên, phần dưới có một nét kéo dài sang phải.',
    '足 has 口 on top, and its last stroke runs far to the right.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: 'どんな__{料|りょう}{理|り}__が{好|す}きですか？',
      meaning: b('Anh thích loại món ăn nào?', 'What kind of food do you like?')
    },
    {
      speaker: person('ミラー'),
      ja: '__{中|ちゅう}{国|ごく}{料|りょう}{理|り}__が{好|す}きです。でも、{作|つく}ることができません。',
      meaning: b(
        'Tôi thích món Trung Quốc. Nhưng tôi không biết nấu.',
        "I like Chinese food. But I can't cook it."
      )
    }
  ],
  [
    {
      speaker: woman('医者'),
      ja: 'どうしましたか？',
      meaning: b('Anh bị sao vậy?', "What's the matter?")
    },
    {
      speaker: person('ケン'),
      ja: '{右|みぎ}の__{目|め}__が{痛|いた}いです。',
      meaning: b('Tôi bị đau mắt phải.', 'My right eye hurts.')
    }
  ],
  [
    {
      ja: 'うちの{犬|いぬ}は__{足|あし}__が{短|みじか}くて、__{口|くち}__が{大|おお}きいです。',
      meaning: b('Con chó nhà tôi chân ngắn, miệng to.', 'Our dog has short legs and a big mouth.')
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: 'レポートはいつまでに__{出|だ}します__か？',
      meaning: b('Chậm nhất là khi nào phải nộp báo cáo ạ?', 'By when do we hand in the report?')
    },
    {
      speaker: person('山田'),
      ja: '__{金|きん}{曜|よう}{日|び}__までに__{出|だ}して__ください。',
      meaning: b('Em nộp chậm nhất là thứ sáu nhé.', 'Please hand it in by Friday.')
    }
  ],
  [
    {
      ja: '{仕|し}{事|ごと}は__{月|げつ}{曜|よう}{日|び}__から__{金|きん}{曜|よう}{日|び}__までです。__{休|やす}みの{日|ひ}__は{子|こ}どもと{遊|あそ}びます。',
      meaning: b(
        'Tôi đi làm từ thứ hai đến thứ sáu. Ngày nghỉ thì tôi chơi với con.',
        'I work from Monday to Friday. On my days off I play with my child.'
      )
    }
  ]
];

/** The answers are read off the map above them, which has an arrow to the north. */
const mapQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'デパートは{駅|えき}の（　　）にあります。',
    choices: ['西', '北', '東', '南'],
    answer: '東',
    word: words.east,
    why: b(
      'Cửa hàng bách hóa ở bên phải nhà ga, tức là phía đông.',
      'The department store is on the right of the station, that is, to the east.'
    )
  },
  {
    ja: 'ホテルは{駅|えき}の（　　）にあります。',
    choices: ['北', '西', '南', '東'],
    answer: '西',
    word: words.west,
    why: b(
      'Khách sạn ở bên trái nhà ga, tức là phía tây.',
      'The hotel is on the left of the station, that is, to the west.'
    )
  },
  {
    ja: 'プールは{駅|えき}の（　　）にあります。',
    choices: ['北', '東', '西', '南'],
    answer: '北',
    word: words.north,
    why: b(
      'Bể bơi ở phía trên nhà ga, theo hướng mũi tên N, tức là phía bắc.',
      'The pool is above the station, where the N arrow points, that is, to the north.'
    )
  },
  {
    ja: 'レストランは{駅|えき}の（　　）にあります。',
    choices: ['東', '西', '北', '南'],
    answer: '南',
    word: words.south,
    why: b(
      'Nhà hàng ở phía dưới nhà ga, tức là phía nam.',
      'The restaurant is below the station, that is, to the south.'
    )
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'カードを__入れます__',
    choices: ['はいれます', 'いれます', 'はいります'],
    answer: 'いれます',
    word: words.putIn,
    why: b('Trước れ, chữ 入 đọc là い.', 'Before れ, 入 is read い.')
  },
  {
    ja: 'お{金|かね}を__下ろします__',
    choices: ['したろします', 'かろします', 'おろします'],
    answer: 'おろします',
    word: words.withdraw,
    why: b('Trước ろ, chữ 下 đọc là お.', 'Before ろ, 下 is read お.')
  },
  {
    ja: 'レポートを__出します__',
    choices: ['だします', 'でします', 'でます'],
    answer: 'だします',
    word: words.handIn,
    why: b(
      'Trước し, chữ 出 đọc là だ. 出ます mới đọc là でます.',
      'Before し, 出 is read だ. It is で in 出ます (でます).'
    )
  },
  {
    ja: '{休|やす}みの__日__',
    choices: ['にち', 'ひ', 'び'],
    answer: 'ひ',
    word: words.dayOff,
    why: b('Đứng một mình, chữ 日 đọc là ひ.', 'On its own, 日 is read ひ.')
  },
  {
    ja: '__東京__の{地|ち}{図|ず}',
    choices: ['ひがしきょう', 'とうきょ', 'とうきょう'],
    answer: 'とうきょう',
    word: words.tokyo,
    why: b('Trong 東京, chữ 東 đọc là とう.', 'In 東京, 東 is read とう.')
  },
  {
    ja: '{駅|えき}の__出口__',
    choices: ['でぐち', 'でくち', 'だくち'],
    answer: 'でぐち',
    word: words.exit,
    why: b(
      'Trong tên các lối ra vào, くち đổi thành ぐち.',
      'In the names of ways in and out, くち becomes ぐち.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'きのうの__夜__、{友|とも}{達|だち}と{電|でん}{話|わ}で{話|はな}しました。',
    meaning: b(
      'Tối qua tôi nói chuyện điện thoại với một người bạn.',
      'Last night I talked with a friend on the phone.'
    ),
    choices: ['よる', 'ひる', 'あさ'],
    answer: 'よる',
    word: words.night
  },
  {
    ja: '__京都__はお{寺|てら}が{多|おお}いです。',
    meaning: b('Kyoto có nhiều chùa.', 'There are many temples in Kyoto.'),
    choices: ['とうきょう', 'きょと', 'きょうと'],
    answer: 'きょうと',
    word: words.kyoto
  },
  {
    ja: '{私|わたし}の{国|くに}は{日|に}{本|ほん}の__南__にあります。',
    meaning: b('Nước tôi ở phía nam Nhật Bản.', 'My country is to the south of Japan.'),
    choices: ['にし', 'みなみ', 'ひがし'],
    answer: 'みなみ',
    word: words.south
  },
  {
    ja: '{公|こう}{園|えん}は{駅|えき}の__西__にあります。',
    meaning: b('Công viên ở phía tây nhà ga.', 'The park is to the west of the station.'),
    choices: ['きた', 'みなみ', 'にし'],
    answer: 'にし',
    word: words.west
  },
  {
    ja: 'タイ__料理__は{辛|から}いですが、おいしいです。',
    meaning: b('Món ăn Thái Lan cay nhưng ngon.', 'Thai food is spicy, but delicious.'),
    choices: ['りょうり', 'りょり', 'しょうり'],
    answer: 'りょうり',
    word: words.dish
  },
  {
    ja: '__木曜日__、プールで{泳|およ}ぎました。',
    meaning: b('Thứ năm tôi đã bơi ở bể bơi.', 'On Thursday I swam in the pool.'),
    choices: ['どようび', 'もくようび', 'もくようひ'],
    answer: 'もくようび',
    word: w('{木|もく}{曜|よう}{日|び}', 'thứ năm (trong tuần)', 'Thursday')
  },
  {
    ja: 'たくさん{歩|ある}きましたから、__足__が{痛|いた}いです。',
    meaning: b('Tôi đi bộ nhiều nên đau chân.', 'I walked a lot, so my legs hurt.'),
    choices: ['め', 'くち', 'あし'],
    answer: 'あし',
    word: words.foot
  },
  {
    ja: 'この{魚|さかな}は__口__が{小|ちい}さいです。',
    meaning: b('Con cá này miệng nhỏ.', 'This fish has a small mouth.'),
    choices: ['くち', 'め', 'て'],
    answer: 'くち',
    word: words.mouth
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'ひがし',
    after: '',
    choices: ['車', '重', '東', '軽'],
    answer: '東',
    word: words.east
  },
  {
    reading: 'きた',
    after: '',
    choices: ['北', '花', '比', '化'],
    answer: '北',
    word: words.north
  },
  {
    reading: 'とうきょう',
    after: '',
    choices: ['京都', '東京', '東西', '東北'],
    answer: '東京',
    word: words.tokyo
  },
  {
    reading: 'め',
    after: '',
    choices: ['日', '自', '見', '目'],
    answer: '目',
    word: words.eye
  },
  {
    reading: 'い',
    after: 'れます',
    choices: ['人', '入', '八', '大'],
    answer: '入',
    word: words.putIn
  },
  {
    reading: 'げつようび',
    after: '',
    choices: ['日曜日', '何曜日', '月曜日', '火曜日'],
    answer: '月曜日',
    word: words.monday
  }
];

const meaningChoice = {
  east: b('phía đông', 'east'),
  west: b('phía tây', 'west'),
  south: b('phía nam', 'south'),
  north: b('phía bắc', 'north'),
  capital: b('kinh đô, thủ đô', 'capital city'),
  night: b('buổi tối, đêm', 'night'),
  reason: b('lý lẽ, sắp xếp', 'reason, order'),
  mouth: b('miệng, chỗ ra vào', 'mouth, opening'),
  eye: b('mắt', 'eye'),
  foot: b('chân', 'leg, foot'),
  weekday: b('thứ trong tuần', 'day of the week'),
  material: b('nguyên liệu, tiền phí', 'material, fee'),
  sun: b('mặt trời, ngày', 'sun, day'),
  hand: b('tay', 'hand'),
  car: b('xe', 'car, vehicle'),
  four: b('bốn', 'four'),
  high: b('cao, đắt', 'high, expensive'),
  hour: b('giờ', "o'clock, time")
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '東',
    choices: [meaningChoice.car, meaningChoice.north, meaningChoice.east, meaningChoice.west],
    answer: meaningChoice.east,
    word: words.eastExit
  },
  {
    kanji: '西',
    choices: [meaningChoice.west, meaningChoice.four, meaningChoice.south, meaningChoice.mouth],
    answer: meaningChoice.west,
    word: words.west
  },
  {
    kanji: '南',
    choices: [meaningChoice.north, meaningChoice.south, meaningChoice.capital, meaningChoice.east],
    answer: meaningChoice.south,
    word: words.southCountry
  },
  {
    kanji: '北',
    choices: [meaningChoice.west, meaningChoice.foot, meaningChoice.south, meaningChoice.north],
    answer: meaningChoice.north,
    word: words.northAmerica
  },
  {
    kanji: '京',
    choices: [meaningChoice.high, meaningChoice.capital, meaningChoice.night, meaningChoice.sun],
    answer: meaningChoice.capital,
    word: words.kyoto
  },
  {
    kanji: '夜',
    choices: [meaningChoice.night, meaningChoice.hour, meaningChoice.high, meaningChoice.weekday],
    answer: meaningChoice.night,
    word: words.saturdayNight
  },
  {
    kanji: '口',
    choices: [meaningChoice.eye, meaningChoice.sun, meaningChoice.hand, meaningChoice.mouth],
    answer: meaningChoice.mouth,
    word: words.exit
  },
  {
    kanji: '目',
    choices: [meaningChoice.sun, meaningChoice.mouth, meaningChoice.eye, meaningChoice.foot],
    answer: meaningChoice.eye,
    word: words.rightEye
  },
  {
    kanji: '足',
    choices: [meaningChoice.hand, meaningChoice.foot, meaningChoice.mouth, meaningChoice.car],
    answer: meaningChoice.foot,
    word: words.handsAndFeet
  },
  {
    kanji: '曜',
    choices: [meaningChoice.hour, meaningChoice.night, meaningChoice.weekday, meaningChoice.eye],
    answer: meaningChoice.weekday,
    word: words.whatWeekday
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '東',
    hanViet: 'ĐÔNG',
    meanings: [meaningChoice.east],
    kun: ['ひがし'],
    on: ['とう'],
    words: [words.east, words.tokyo, words.eastExit]
  },
  {
    char: '西',
    hanViet: 'TÂY',
    meanings: [meaningChoice.west],
    kun: ['にし'],
    on: [],
    words: [words.west],
    extraWords: [
      w('{西|にし}{口|ぐち}', 'cửa phía tây (của nhà ga)', 'the west exit (of a station)')
    ]
  },
  {
    char: '南',
    hanViet: 'NAM',
    meanings: [meaningChoice.south],
    kun: ['みなみ'],
    on: [],
    words: [words.south, words.southCountry],
    extraWords: [w('{南|みなみ}アメリカ', 'Nam Mỹ', 'South America')]
  },
  {
    char: '北',
    hanViet: 'BẮC',
    meanings: [meaningChoice.north],
    kun: ['きた'],
    on: ['ほっ'],
    words: [words.north, words.northAmerica],
    extraWords: [
      w(
        '{北|ほっ}{海|かい}{道|どう}',
        'Hokkaido (đảo ở phía bắc Nhật Bản)',
        'Hokkaido (an island in the north of Japan)'
      )
    ]
  },
  {
    char: '京',
    hanViet: 'KINH',
    meanings: [meaningChoice.capital],
    kun: [],
    on: ['きょう'],
    words: [words.tokyo, words.kyoto]
  },
  {
    char: '夜',
    hanViet: 'DẠ',
    meanings: [meaningChoice.night],
    kun: ['よる'],
    on: [],
    words: [words.night, words.saturdayNight]
  },
  {
    char: '料',
    hanViet: 'LIỆU',
    meanings: [meaningChoice.material],
    kun: [],
    on: ['りょう'],
    words: [words.dish]
  },
  {
    char: '理',
    hanViet: 'LÝ',
    meanings: [meaningChoice.reason],
    kun: [],
    on: ['り'],
    words: [words.dish]
  },
  {
    char: '口',
    hanViet: 'KHẨU',
    meanings: [meaningChoice.mouth],
    kun: ['くち', 'ぐち'],
    on: [],
    words: [words.mouth, words.exit, words.eastExit],
    extraWords: [w('{入|い}り{口|ぐち}', 'lối vào, cửa vào', 'entrance')]
  },
  {
    char: '目',
    hanViet: 'MỤC',
    meanings: [meaningChoice.eye],
    kun: ['め'],
    on: [],
    words: [words.eye, words.rightEye]
  },
  {
    char: '足',
    hanViet: 'TÚC',
    meanings: [meaningChoice.foot],
    kun: ['あし'],
    on: [],
    words: [words.foot, words.handsAndFeet]
  },
  {
    char: '曜',
    hanViet: 'DIỆU',
    meanings: [meaningChoice.weekday],
    kun: [],
    on: ['よう'],
    words: [words.monday, words.friday, words.whatWeekday]
  }
];

const unit15Content: Unit15Content<Bilingual> = {
  picture: {
    stationCaption: b('Một nhà ga có bốn cửa', 'A station with four exits'),
    stationNote: b(
      'Biển cửa ga ở Nhật ghi hướng rồi đến chữ 口. Ở đây 口 không phải là cái miệng mà là chỗ ra vào.',
      'Signs at a Japanese station give the direction and then 口. Here 口 is not a mouth but a way in and out.'
    ),
    exits: [
      {
        kanji: '北',
        word: '{北|きた}{口|ぐち}',
        meaning: b('cửa bắc', 'north exit')
      },
      {
        kanji: '東',
        word: '{東|ひがし}{口|ぐち}',
        meaning: b('cửa đông', 'east exit')
      },
      {
        kanji: '南',
        word: '{南|みなみ}{口|ぐち}',
        meaning: b('cửa nam', 'south exit')
      },
      {
        kanji: '西',
        word: '{西|にし}{口|ぐち}',
        meaning: b('cửa tây', 'west exit')
      }
    ],
    bodyCaption: b('Các bộ phận cơ thể', 'Parts of the body'),
    body: [
      {
        kanji: '目',
        word: '{目|め}',
        meaning: b('mắt', 'eye')
      },
      {
        kanji: '口',
        word: '{口|くち}',
        meaning: b('miệng', 'mouth')
      },
      {
        kanji: '手',
        word: '{手|て}',
        meaning: b('tay', 'hand')
      },
      {
        kanji: '足',
        word: '{足|あし}',
        meaning: b('chân', 'leg, foot')
      }
    ],
    night: [
      {
        word: '{夜|よる}',
        meaning: b('buổi tối', 'night')
      },
      {
        word: '{中|ちゅう}{国|ごく}{料|りょう}{理|り}',
        meaning: b('món ăn Trung Quốc', 'Chinese food')
      }
    ],
    nightCaption: b(
      'Buổi tối (夜) trước một quán ăn Trung Quốc (中国料理)',
      'Night (夜) in front of a Chinese restaurant (中国料理)'
    ),
    mapLabel: b(
      'Bản đồ quanh nhà ga, mũi tên N chỉ lên trên. Bể bơi ở trên, cửa hàng bách hóa ở bên phải, nhà hàng ở dưới, khách sạn ở bên trái.',
      'A map around a station, with the N arrow pointing up. The pool is above, the department store on the right, the restaurant below, the hotel on the left.'
    )
  },
  partA: {
    kanji: '東西南北京夜',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '料理口目足曜',
    groups: groupsB,
    tables: [readingTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Ở phía nào của nhà ga?', 'Which side of the station?'),
      hint: taskHint(
        'Xem bản đồ rồi chọn chữ chỉ hướng. Mũi tên N chỉ hướng bắc.',
        'Look at the map and choose the direction. The N arrow points north.',
        '15-A'
      ),
      figure: 'map',
      questions: mapQuestions
    },
    {
      title: b('Từ gạch chân đọc thế nào?', 'How is the underlined word read?'),
      hint: taskHint(
        'Nhiều chữ ở đây có hơn một cách đọc, hãy nhìn các chữ đứng cạnh.',
        'Many of these kanji have more than one reading, so look at what is next to them.',
        '15-A',
        '15-B'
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
export function getUnit15Content(locale: Locale): Unit15Content {
  return unitContentIn(unit15Content, locale);
}
