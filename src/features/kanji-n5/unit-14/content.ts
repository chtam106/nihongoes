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

/** Unit 14: work, names, the subway and な-adjectives. Written for this page only. */

export type Unit14Scene = 'well' | 'kind' | 'handy' | 'light' | 'famous' | 'work';

/** What the opening picture says. */
export type Unit14Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  street: {
    word: string;
    meaning: T;
  }[];
  subwayCaption: T;
  scenesCaption: T;
  scenes: {
    scene: Unit14Scene;
    word: string;
    meaning: T;
  }[];
};

export type Unit14Content<T = string> = UnitContent<T> & { picture: Unit14Picture<T> };

const words = {
  handy: w('{便|べん}{利|り} [な]', 'tiện lợi', 'convenient'),
  handyThing: w('{便|べん}{利|り}な{物|もの}', 'đồ vật tiện lợi', 'a handy thing'),
  well: w('{元|げん}{気|き} [な]', 'khỏe, khỏe mạnh', 'healthy, well'),
  wellPerson: w(
    '{元|げん}{気|き}な{人|ひと}',
    'người khỏe mạnh, hoạt bát',
    'a healthy, lively person'
  ),
  electricity: w('{電|でん}{気|き}', 'điện, đèn điện', 'electricity, electric light'),
  weather: w('{天|てん}{気|き}', 'thời tiết', 'weather'),
  illness: w('{病|びょう}{気|き}', 'bệnh, việc bị ốm', 'illness, being sick'),
  kind: w('{親|しん}{切|せつ} [な]', 'tốt bụng, chu đáo', 'kind, considerate'),
  kindPerson: w('{親|しん}{切|せつ}な{人|ひと}', 'người tốt bụng', 'a kind person'),
  parents: w('{両|りょう}{親|しん}', 'bố mẹ (của tôi)', 'parents (my own)'),
  goOut: w('{出|で}かけます', 'ra ngoài, đi khỏi nhà', 'to go out, to leave home'),
  famous: w('{有|ゆう}{名|めい} [な]', 'nổi tiếng', 'famous'),
  famousTemple: w('{有|ゆう}{名|めい}なお{寺|てら}', 'ngôi chùa nổi tiếng', 'a famous temple'),
  name: w('{名|な}{前|まえ}', 'tên', 'name'),
  companyName: w('{会|かい}{社|しゃ}の{名|な}{前|まえ}', 'tên công ty', 'the name of a company'),
  subway: w('{地|ち}{下|か}{鉄|てつ}', 'tàu điện ngầm', 'subway'),
  subwayStation: w('{地|ち}{下|か}{鉄|てつ}の{駅|えき}', 'ga tàu điện ngầm', 'a subway station'),
  underground: w('{地|ち}{下|か}', 'tầng hầm, dưới mặt đất', 'basement, underground'),
  map: w('{地|ち}{図|ず}', 'bản đồ', 'map'),
  work: w('{仕|し}{事|ごと}', 'công việc', 'work, job'),
  meal: w('{食|しょく}{事|じ}します', 'ăn cơm, dùng bữa', 'to have a meal'),
  show: w('{見|み}せます', 'cho xem, đưa ra cho xem', 'to show'),
  showMap: w('{地|ち}{図|ず}を{見|み}せます', 'cho xem bản đồ', 'to show a map')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Tiện lợi', 'Convenient'),
    words: [words.handy, words.handyThing],
    notes: [
      b(
        '便利 là tính từ な. Trước danh từ thì thêm な: 便利な物. Trước です thì không có な: 便利です.',
        '便利 is a な-adjective. Add な before a noun: 便利な物. There is no な before です: 便利です.'
      )
    ]
  },
  {
    title: b('Từ có chữ 気', 'Words with 気'),
    words: [words.well, words.wellPerson, words.electricity, words.weather, words.illness],
    notes: [
      b(
        'Trong bốn từ 元気, 電気, 天気, 病気, chữ 気 đứng sau và đều đọc là き. Chỉ cần phân biệt chữ đứng trước.',
        'In the four words 元気, 電気, 天気 and 病気, 気 comes second and is always read き. You only need to tell the first kanji apart.'
      ),
      b(
        'Chữ 天 và chữ 病 chỉ cần đọc được, chưa cần viết.',
        'You only need to read 天 and 病, not write them yet.'
      )
    ]
  },
  {
    title: b('Tốt bụng', 'Kind'),
    words: [words.kind, words.kindPerson, words.parents],
    notes: [
      b(
        'Chữ 親 có hai nghĩa: thân thiết và bố mẹ. Trong cả 親切 và 両親 nó đọc là しん. Chữ 両 chỉ cần đọc được, chưa cần viết.',
        '親 has two meanings: close, and parent. In both 親切 and 両親 it is read しん. You only need to read 両, not write it yet.'
      ),
      b(
        'Chữ 切 (Bài 11) là "cắt" trong 切ります (きります). Trong 親切 nó đọc là せつ và không có nghĩa "cắt".',
        '切 (Unit 11) is "cut" in 切ります (きります). In 親切 it is read せつ and has nothing to do with cutting.'
      ),
      b(
        'Không dùng 親切 để nói về người trong gia đình mình.',
        '親切 is not used for your own family.'
      )
    ]
  },
  {
    title: b('Ôn lại từ của Bài 12', 'A word from Unit 12 again'),
    words: [words.goOut],
    notes: [
      b(
        '出かけます dùng chữ 出 (Bài 12), đọc là で như trong 出ます (でます). Phần かけます viết bằng hiragana.',
        '出かけます uses 出 (Unit 12), read で as in 出ます (でます). かけます is written in hiragana.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 便 và 使 (Bài 12) đều có người ở bên trái. Bên phải, ô vuông của 便 có một nét ngang ở giữa, ô vuông của 使 thì trống, chỉ có nét phẩy đi qua.',
    'Easy to mix up: 便 and 使 (Unit 12) both have a person on the left. On the right, the box of 便 has a line across the middle, while the box of 使 has only the slanting stroke going through it.'
  ),
  b(
    '親 và 新 (mới, Bài 6) có bên trái giống nhau. Bên phải 親 là 見 (nhìn, Bài 9).',
    '親 and 新 (new, Unit 6) have the same left side. The right side of 親 is 見 (see, Unit 9).'
  ),
  b(
    '元 và 先 (Bài 3) có hai nét cuối giống nhau. Phần trên của 元 chỉ là hai nét ngang.',
    '元 and 先 (Unit 3) end with the same two strokes. The top of 元 is just two lines.'
  ),
  b(
    'Hai nét đứng ở bên phải 利 cũng có trong 前 (Bài 4), ở góc dưới bên phải.',
    'The two upright strokes on the right of 利 are also in 前 (Unit 4), at the bottom right.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'この{電|でん}{子|し}{辞|じ}{書|しょ}は{軽|かる}くて、__{便|べん}{利|り}__です。いつもかばんに{入|い}れています。',
      meaning: b(
        'Từ điển điện tử này nhẹ và tiện. Lúc nào tôi cũng để nó trong cặp.',
        'This electronic dictionary is light and handy. I always keep it in my bag.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'お{母|かあ}さんはお__{元|げん}{気|き}__ですか？',
      meaning: b('Mẹ anh có khỏe không?', 'How is your mother?')
    },
    {
      speaker: person('鈴木'),
      ja: 'はい、とても__{元|げん}{気|き}__です。{毎|まい}{朝|あさ}、プールで{泳|およ}いでいます。',
      meaning: b(
        'Vâng, mẹ tôi rất khỏe. Sáng nào mẹ tôi cũng bơi ở bể bơi.',
        "She's very well. She swims in the pool every morning."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__{電|でん}{気|き}__を{消|け}してもいいですか？',
      meaning: b('Tôi tắt đèn được không?', 'May I turn off the light?')
    },
    {
      speaker: person('ミラー'),
      ja: 'すみません、ちょっと{待|ま}ってください。まだ{本|ほん}を{読|よ}んでいます。',
      meaning: b(
        'Xin lỗi, đợi tôi một chút. Tôi vẫn đang đọc sách.',
        "Sorry, just a moment. I'm still reading a book."
      )
    }
  ],
  [
    {
      ja: 'あの{店|みせ}の{人|ひと}はとても__{親|しん}{切|せつ}__です。ですから、いつもあそこで{買|か}います。',
      meaning: b(
        'Người ở cửa hàng đó rất tốt bụng. Vì vậy tôi luôn mua hàng ở đó.',
        'The people at that shop are very kind. So I always shop there.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: '{今日|きょう}、__{出|で}かけます__か？',
      meaning: b('Hôm nay bạn có ra ngoài không?', 'Are you going out today?')
    },
    {
      speaker: person('トム'),
      ja: 'いいえ、__{天|てん}{気|き}__が{悪|わる}いですから、うちにいます。',
      meaning: b(
        'Không, thời tiết xấu nên tôi ở nhà.',
        "No, the weather is bad, so I'm staying home."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Nổi tiếng và tên', 'Famous, and names'),
    words: [words.famous, words.famousTemple, words.name, words.companyName],
    notes: [
      b(
        'Chữ 有 là có, chữ 名 là tên. "Có tên tuổi" tức là nổi tiếng: 有名.',
        '有 is "have" and 名 is "name". Someone who "has a name" is famous: 有名.'
      ),
      b(
        'Chữ 名 đọc là めい trong 有名 (ゆうめい), đọc là な trong 名前 (なまえ).',
        '名 is read めい in 有名 (ゆうめい) and な in 名前 (なまえ).'
      )
    ]
  },
  {
    title: b('Dưới mặt đất', 'Under the ground'),
    words: [words.subway, words.subwayStation, words.underground, words.map],
    notes: [
      b(
        'Đọc từng chữ của 地下鉄: 地 (đất), 下 (dưới, Bài 7), 鉄 (sắt), tức là đường sắt chạy dưới đất.',
        'Read 地下鉄 kanji by kanji: 地 (ground), 下 (under, Unit 7), 鉄 (iron), a railway under the ground.'
      ),
      b(
        'Trong các từ này 下 đọc là か. Chữ 図 trong 地図 chỉ cần đọc được, chưa cần viết.',
        'In these words 下 is read か. You only need to read 図 in 地図, not write it yet.'
      )
    ]
  },
  {
    title: b('Công việc và bữa ăn', 'Work and meals'),
    words: [words.work, words.meal],
    notes: [
      b(
        'Chữ 事 nghĩa là việc. Trong 仕事 nó đọc là ごと, trong 食事 nó đọc là じ.',
        '事 means a matter, something to do. It is read ごと in 仕事 and じ in 食事.'
      )
    ]
  },
  {
    title: b('Chữ cũ, từ mới', 'A known kanji in a new word'),
    words: [words.show, words.showMap],
    notes: [
      b(
        'Cùng chữ 見 (Bài 9): 見ます là tự mình xem, 見せます là cho người khác xem. Hãy nhìn chữ せ ở giữa.',
        'The same 見 (Unit 9): 見ます is to look yourself, 見せます is to show someone else. Look for the せ in the middle.'
      )
    ]
  }
];

const adjectiveTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: bốn tính từ な', 'Summary: four な-adjectives'),
  columns: [
    b('Nghĩa', 'Meaning'),
    b('Trước danh từ', 'Before a noun'),
    b('Trước です', 'Before です')
  ],
  rows: [
    [
      b('tiện lợi', 'convenient'),
      { ja: '{便|べん}{利|り}な{物|もの}' },
      { ja: '{便|べん}{利|り}です' }
    ],
    [
      b('khỏe mạnh', 'healthy, well'),
      { ja: '{元|げん}{気|き}な{人|ひと}' },
      { ja: '{元|げん}{気|き}です' }
    ],
    [
      b('tốt bụng', 'kind'),
      { ja: '{親|しん}{切|せつ}な{人|ひと}' },
      { ja: '{親|しん}{切|せつ}です' }
    ],
    [
      b('nổi tiếng', 'famous'),
      { ja: '{有|ゆう}{名|めい}な{人|ひと}' },
      { ja: '{有|ゆう}{名|めい}です' }
    ]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 有 và 右, 左 (Bài 8), 友 (Bài 9) đều có ở trên một nét ngang và một nét phẩy cắt nhau. Hãy nhìn bên dưới: 有 có phần giống chữ 月 (Bài 1). Khi viết, 有 và 右 viết nét phẩy trước, 左 và 友 viết nét ngang trước.',
    'Easy to mix up: 有, 右 and 左 (Unit 8) and 友 (Unit 9) all have a line and a slanting stroke that cross at the top. Look below them: 有 has a part like 月 (Unit 1). In 有 and 右 the slanting stroke is written first, in 左 and 友 the horizontal line is.'
  ),
  b(
    '名 và 多 (Bài 13) có phần trên giống nhau. Bên dưới, 名 có một ô vuông, 多 lặp lại phần đó một lần nữa.',
    '名 and 多 (Unit 13) have the same top. Below it, 名 has a box, while 多 repeats the top part.'
  ),
  b(
    '仕 và 休 (Bài 4), 使 (Bài 12) đều có người ở bên trái. Bên phải 仕 giống chữ 土 (Bài 1) nhưng nét ngang trên dài hơn nét dưới.',
    '仕, 休 (Unit 4) and 使 (Unit 12) all have a person on the left. The right side of 仕 looks like 土 (Unit 1), but its upper line is longer than the lower one.'
  ),
  b(
    '事 và 書 (Bài 9) đều có nhiều nét ngang và một nét dọc xuyên qua. Dưới cùng của 書 là chữ 日, còn nét dọc của 事 kết thúc bằng một móc nhỏ.',
    '事 and 書 (Unit 9) both have many lines with a vertical one through them. 書 has 日 at the bottom, while the vertical line of 事 ends in a small hook.'
  ),
  b(
    '鉄 (sắt) có chữ 金 (kim loại, Bài 1) ở bên trái, 地 (đất) có chữ 土 (đất, Bài 1) ở bên trái. Khi đứng bên trái, nét dưới cùng của chúng viết xiên lên.',
    '鉄 (iron) has 金 (metal, Unit 1) on the left and 地 (ground) has 土 (earth, Unit 1). On the left side, their bottom line slants upward.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('受付'),
      ja: '{失|しつ}{礼|れい}ですが、お__{名|な}{前|まえ}__は？',
      meaning: b('Xin lỗi, anh tên là gì?', 'Excuse me, may I have your name?')
    },
    {
      speaker: person('ワン'),
      ja: 'ワンです。',
      meaning: b('Tôi là Wang.', "I'm Wang.")
    },
    {
      speaker: woman('受付'),
      ja: 'お__{仕|し}{事|ごと}__は？',
      meaning: b('Anh làm nghề gì?', 'And what is your job?')
    },
    {
      speaker: person('ワン'),
      ja: '{医|い}{者|しゃ}です。',
      meaning: b('Tôi là bác sĩ.', "I'm a doctor.")
    }
  ],
  [
    {
      ja: '{毎|まい}{朝|あさ}、__{地|ち}{下|か}{鉄|てつ}__で__{仕|し}{事|ごと}__に{行|い}きます。うちから{駅|えき}まで{近|ちか}いですから、{便|べん}{利|り}です。',
      meaning: b(
        'Mỗi sáng tôi đi làm bằng tàu điện ngầm. Nhà tôi gần ga nên rất tiện.',
        "Every morning I take the subway to work. It's convenient, since my home is near the station."
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: '{京|きょう}{都|と}でどこへ{行|い}きましたか？',
      meaning: b('Ở Kyoto anh đã đi đâu?', 'Where did you go in Kyoto?')
    },
    {
      speaker: person('アレックス'),
      ja: '__{有|ゆう}{名|めい}な__お{寺|てら}へ{行|い}きました。でも、__{名|な}{前|まえ}__を{忘|わす}れました。',
      meaning: b(
        'Tôi đến một ngôi chùa nổi tiếng. Nhưng tôi quên tên chùa rồi.',
        "I went to a famous temple. But I've forgotten its name."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'すみません、{駅|えき}の__{地|ち}{図|ず}__を__{見|み}せて__ください。',
      meaning: b(
        'Xin lỗi, cho tôi xem bản đồ nhà ga.',
        'Excuse me, please show me a map of the station.'
      )
    },
    {
      speaker: man('駅員'),
      ja: 'はい、どうぞ。',
      meaning: b('Vâng, mời chị.', 'Here you are.')
    }
  ],
  [
    {
      ja: '__{仕|し}{事|ごと}__が{終|お}わってから、デパートの__{地|ち}{下|か}__で__{食|しょく}{事|じ}します__。',
      meaning: b(
        'Xong việc, tôi ăn cơm ở tầng hầm của cửa hàng bách hóa.',
        'After work I have a meal in the basement of the department store.'
      )
    }
  ]
];

/** Six kanji with a person on the left: the sentence tells which one it is. */
const personQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{毎|まい}{日|にち}、パソコンを__つか__います',
    choices: ['作', '使', '借'],
    answer: '使',
    word: w('{使|つか}います', 'dùng, sử dụng', 'to use'),
    why: b(
      'Tôi dùng máy tính hàng ngày. 使 đọc là つか.',
      'I use a computer every day. 使 is read つか.'
    )
  },
  {
    ja: '__し__ごとは{９時|くじ}からです',
    choices: ['休', '使', '仕'],
    answer: '仕',
    word: words.work,
    why: b(
      'Công việc bắt đầu từ 9 giờ. 仕 đọc là し, đi với 事 thành 仕事 (công việc).',
      'Work starts at 9. 仕 is read し, and with 事 it makes 仕事 (work).'
    )
  },
  {
    ja: 'これは__べん__りです',
    choices: ['便', '使', '何'],
    answer: '便',
    word: words.handy,
    why: b('Cái này tiện lợi. 便 đọc là べん.', 'This is convenient. 便 is read べん.')
  },
  {
    ja: '{日|にち}{曜|よう}{日|び}は__やす__みです',
    choices: ['仕', '休', '作'],
    answer: '休',
    word: w('{休|やす}み', 'ngày nghỉ', 'day off'),
    why: b('Chủ nhật là ngày nghỉ. 休 đọc là やす.', 'Sunday is a day off. 休 is read やす.')
  },
  {
    ja: '{晩|ばん}ごはんを__つく__ります',
    choices: ['便', '借', '作'],
    answer: '作',
    word: w('{作|つく}ります', 'làm, nấu', 'to make, to cook'),
    why: b('Tôi nấu bữa tối. 作 đọc là つく.', 'I cook dinner. 作 is read つく.')
  }
];

const wordQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '元気（　　）{人|ひと}',
    choices: ['な', 'の', 'い'],
    answer: 'な',
    word: words.wellPerson,
    why: b('Trước danh từ, 元気 cần có な.', 'Before a noun, 元気 needs な.')
  },
  {
    ja: 'この{町|まち}は便利（　　）',
    choices: ['いです', 'なです', 'です'],
    answer: 'です',
    word: w('{便|べん}{利|り}です', 'tiện lợi', 'is convenient'),
    why: b('Trước です thì không có な.', 'There is no な before です.')
  }
];

const soundQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{会|かい}{社|しゃ}の__名前__',
    choices: ['めいまえ', 'なまえ', 'めいぜん'],
    answer: 'なまえ',
    word: words.companyName,
    why: b(
      'Trong 名前, chữ 名 đọc là な. Trong 有名 nó đọc là めい.',
      'In 名前, 名 is read な. In 有名 it is めい.'
    )
  },
  {
    ja: '{友|とも}{達|だち}と__食事__します',
    choices: ['しょくじ', 'しょくごと', 'たべじ'],
    answer: 'しょくじ',
    word: words.meal,
    why: b(
      'Trong 食事, chữ 事 đọc là じ. Trong 仕事 nó đọc là ごと.',
      'In 食事, 事 is read じ. In 仕事 it is ごと.'
    )
  },
  {
    ja: '{写|しゃ}{真|しん}を__見せます__',
    choices: ['みます', 'めせます', 'みせます'],
    answer: 'みせます',
    word: words.show,
    why: b(
      '見せます là cho người khác xem, 見ます là tự mình xem.',
      '見せます is to show someone, 見ます is to look yourself.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{私|わたし}のうちは{駅|えき}から{近|ちか}くて、__便利__です。',
    meaning: b('Nhà tôi gần ga nên rất tiện.', 'My home is near the station and convenient.'),
    choices: ['べんり', 'びんり', 'べんい'],
    answer: 'べんり',
    word: w('{便|べん}{利|り}', 'tiện lợi', 'convenient')
  },
  {
    ja: '{暗|くら}いですね。__電気__をつけましょう。',
    meaning: b('Tối nhỉ. Chúng ta bật đèn đi.', "It's dark. Let's turn on the light."),
    choices: ['てんき', 'でんし', 'でんき'],
    answer: 'でんき',
    word: words.electricity
  },
  {
    ja: '{隣|となり}の{部屋|へや}の{人|ひと}はとても__親切__です。',
    meaning: b('Người ở phòng bên cạnh rất tốt bụng.', 'The person in the next room is very kind.'),
    choices: ['たいせつ', 'しんせつ', 'しんきり'],
    answer: 'しんせつ',
    word: w('{親|しん}{切|せつ}', 'tốt bụng, chu đáo', 'kind, considerate')
  },
  {
    ja: 'この{歌|うた}はとても__有名__です。',
    meaning: b('Bài hát này rất nổi tiếng.', 'This song is very famous.'),
    choices: ['ゆうめい', 'ゆうな', 'ゆめい'],
    answer: 'ゆうめい',
    word: w('{有|ゆう}{名|めい}', 'nổi tiếng', 'famous')
  },
  {
    ja: '__地下鉄__とバスとどちらが{速|はや}いですか？',
    meaning: b(
      'Tàu điện ngầm và xe buýt, cái nào nhanh hơn?',
      'Which is faster, the subway or the bus?'
    ),
    choices: ['ちしたてつ', 'じかてつ', 'ちかてつ'],
    answer: 'ちかてつ',
    word: words.subway
  },
  {
    ja: 'きのうは__天気__がよかったです。',
    meaning: b('Hôm qua thời tiết đẹp.', 'The weather was nice yesterday.'),
    choices: ['でんき', 'てんき', 'げんき'],
    answer: 'てんき',
    word: words.weather
  },
  {
    ja: '{兄|あに}は{１|いち}{時|じ}{間|かん}{前|まえ}に__出かけました__。',
    meaning: b('Anh trai tôi ra ngoài cách đây 1 tiếng.', 'My older brother went out an hour ago.'),
    choices: ['でかけました', 'だかけました', 'いでかけました'],
    answer: 'でかけました',
    word: w('{出|で}かけました', 'đã ra ngoài', 'went out')
  },
  {
    ja: '{来|らい}{週|しゅう}、__両親__が{日|に}{本|ほん}へ{来|き}ます。',
    meaning: b('Tuần sau bố mẹ tôi đến Nhật.', 'My parents are coming to Japan next week.'),
    choices: ['りょうおや', 'りょしん', 'りょうしん'],
    answer: 'りょうしん',
    word: words.parents
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'げんき',
    after: '',
    choices: ['天気', '元気', '電気', '病気'],
    answer: '元気',
    word: w('{元|げん}{気|き}', 'khỏe, khỏe mạnh', 'healthy, well')
  },
  {
    reading: 'なまえ',
    after: '',
    choices: ['有名', '駅前', '名前', '午前'],
    answer: '名前',
    word: words.name
  },
  {
    reading: 'ちず',
    after: '',
    choices: ['地図', '地下', '土地', '合図'],
    answer: '地図',
    word: words.map
  },
  {
    reading: 'み',
    after: 'せます',
    choices: ['買', '員', '親', '見'],
    answer: '見',
    word: words.show
  },
  {
    reading: 'しょくじ',
    after: 'します',
    choices: ['仕事', '食事', '食物', '用事'],
    answer: '食事',
    word: words.meal
  },
  {
    reading: 'しごと',
    after: '',
    choices: ['食事', '用事', '仕事', '火事'],
    answer: '仕事',
    word: words.work
  }
];

const meaningChoice = {
  convenient: b('tiện', 'convenient'),
  benefit: b('có lợi', 'benefit, advantage'),
  origin: b('gốc, ban đầu', 'origin'),
  spirit: b('khí, tinh thần', 'air, spirit'),
  parent: b('bố mẹ, thân thiết', 'parent, close'),
  have: b('có', 'have, exist'),
  name: b('tên', 'name'),
  ground: b('đất, mặt đất', 'ground, land'),
  iron: b('sắt', 'iron'),
  serve: b('làm việc, phục vụ', 'work, serve'),
  matter: b('việc, sự việc', 'matter, thing to do'),
  use: b('dùng', 'use'),
  many: b('nhiều', 'many'),
  fresh: b('mới', 'new'),
  before: b('trước', 'before, front'),
  write: b('viết', 'write'),
  right: b('bên phải', 'right (side)'),
  rest: b('nghỉ', 'rest'),
  gold: b('vàng (kim loại), tiền', 'gold, money')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '便',
    choices: [meaningChoice.use, meaningChoice.rest, meaningChoice.convenient, meaningChoice.have],
    answer: meaningChoice.convenient,
    word: words.handy
  },
  {
    kanji: '利',
    choices: [meaningChoice.benefit, meaningChoice.before, meaningChoice.name, meaningChoice.iron],
    answer: meaningChoice.benefit,
    word: words.handyThing
  },
  {
    kanji: '元',
    choices: [meaningChoice.many, meaningChoice.origin, meaningChoice.use, meaningChoice.ground],
    answer: meaningChoice.origin,
    word: words.well
  },
  {
    kanji: '気',
    choices: [meaningChoice.write, meaningChoice.iron, meaningChoice.fresh, meaningChoice.spirit],
    answer: meaningChoice.spirit,
    word: words.electricity
  },
  {
    kanji: '親',
    choices: [meaningChoice.parent, meaningChoice.fresh, meaningChoice.right, meaningChoice.matter],
    answer: meaningChoice.parent,
    word: words.parents
  },
  {
    kanji: '有',
    choices: [meaningChoice.right, meaningChoice.name, meaningChoice.have, meaningChoice.origin],
    answer: meaningChoice.have,
    word: words.famous
  },
  {
    kanji: '名',
    choices: [meaningChoice.ground, meaningChoice.name, meaningChoice.many, meaningChoice.right],
    answer: meaningChoice.name,
    word: words.name
  },
  {
    kanji: '地',
    choices: [
      meaningChoice.gold,
      meaningChoice.convenient,
      meaningChoice.spirit,
      meaningChoice.ground
    ],
    answer: meaningChoice.ground,
    word: words.map
  },
  {
    kanji: '鉄',
    choices: [meaningChoice.gold, meaningChoice.iron, meaningChoice.parent, meaningChoice.rest],
    answer: meaningChoice.iron,
    word: words.subway
  },
  {
    kanji: '事',
    choices: [meaningChoice.matter, meaningChoice.write, meaningChoice.origin, meaningChoice.gold],
    answer: meaningChoice.matter,
    word: words.meal
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '便',
    hanViet: 'TIỆN',
    meanings: [meaningChoice.convenient, b('thư, bưu điện', 'mail')],
    kun: [],
    on: ['べん', 'びん'],
    words: [words.handy, words.handyThing],
    extraWords: [w('{郵|ゆう}{便|びん}{局|きょく}', 'bưu điện', 'post office')]
  },
  {
    char: '利',
    hanViet: 'LỢI',
    meanings: [meaningChoice.benefit],
    kun: [],
    on: ['り'],
    words: [words.handy]
  },
  {
    char: '元',
    hanViet: 'NGUYÊN',
    meanings: [meaningChoice.origin],
    kun: [],
    on: ['げん'],
    words: [words.well, words.wellPerson]
  },
  {
    char: '気',
    hanViet: 'KHÍ',
    meanings: [meaningChoice.spirit],
    kun: [],
    on: ['き'],
    words: [words.well, words.electricity, words.weather, words.illness]
  },
  {
    char: '親',
    hanViet: 'THÂN',
    meanings: [b('bố mẹ', 'parent'), b('thân thiết', 'close')],
    kun: ['おや'],
    on: ['しん'],
    words: [words.kind, words.parents],
    extraWords: [w('{親|おや}', 'bố hoặc mẹ', 'parent')]
  },
  {
    char: '有',
    hanViet: 'HỮU',
    meanings: [meaningChoice.have],
    kun: [],
    on: ['ゆう'],
    words: [words.famous, words.famousTemple]
  },
  {
    char: '名',
    hanViet: 'DANH',
    meanings: [meaningChoice.name],
    kun: ['な'],
    on: ['めい'],
    words: [words.name, words.famous]
  },
  {
    char: '地',
    hanViet: 'ĐỊA',
    meanings: [meaningChoice.ground],
    kun: [],
    on: ['ち'],
    words: [words.subway, words.underground, words.map]
  },
  {
    char: '鉄',
    hanViet: 'THIẾT',
    meanings: [meaningChoice.iron],
    kun: [],
    on: ['てつ'],
    words: [words.subway]
  },
  {
    char: '仕',
    hanViet: 'SĨ',
    meanings: [meaningChoice.serve],
    kun: [],
    on: ['し'],
    words: [words.work]
  },
  {
    char: '事',
    hanViet: 'SỰ',
    meanings: [meaningChoice.matter],
    kun: ['ごと'],
    on: ['じ'],
    words: [words.work, words.meal],
    extraWords: [w('{用|よう}{事|じ}', 'việc bận, công chuyện', 'something to do, errand')],
    note: b(
      'Đứng một mình đọc là こと. Trong 仕事, こと đổi thành ごと.',
      'On its own it is read こと. In 仕事, こと becomes ごと.'
    )
  }
];

const unit14Content: Unit14Content<Bilingual> = {
  picture: {
    street: [
      {
        word: '{地|ち}{下|か}{鉄|てつ}',
        meaning: b('tàu điện ngầm', 'subway')
      },
      {
        word: '{地|ち}{図|ず}',
        meaning: b('bản đồ', 'map')
      }
    ],
    subwayCaption: b(
      'Lối xuống tàu điện ngầm. Biển ghi 地下鉄 (tàu điện ngầm), cạnh đó là bản đồ: 地図.',
      'The way down to the subway. The sign says 地下鉄 (subway), next to a map: 地図.'
    ),
    scenesCaption: b(
      'Sáu từ của bài: bốn tính từ, "đèn điện" và "công việc"',
      'Six words of the unit: four adjectives, "electric light" and "work"'
    ),
    scenes: [
      {
        scene: 'well',
        word: '{元|げん}{気|き}',
        meaning: b('khỏe mạnh', 'healthy, well')
      },
      {
        scene: 'kind',
        word: '{親|しん}{切|せつ}',
        meaning: b('tốt bụng', 'kind')
      },
      {
        scene: 'handy',
        word: '{便|べん}{利|り}',
        meaning: b('tiện lợi', 'convenient')
      },
      {
        scene: 'famous',
        word: '{有|ゆう}{名|めい}',
        meaning: b('nổi tiếng', 'famous')
      },
      {
        scene: 'light',
        word: '{電|でん}{気|き}',
        meaning: b('đèn điện', 'electric light')
      },
      {
        scene: 'work',
        word: '{仕|し}{事|ごと}',
        meaning: b('công việc', 'work')
      }
    ]
  },
  partA: {
    kanji: '便利元気親',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '有名地鉄仕事',
    groups: groupsB,
    tables: [adjectiveTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Các chữ có phần 亻', 'Kanji with 亻 on the left'),
      hint: taskHint(
        'Các chữ dưới đây đều có phần 亻, là chữ 人 viết hẹp lại. 休 và 何 học ở Bài 4, 借 ở Bài 11, 使 và 作 ở Bài 12. Chọn kanji cho phần gạch chân.',
        'All these kanji have 亻, a narrow 人, on the left. 休 and 何 are from Unit 4, 借 from Unit 11, 使 and 作 from Unit 12. Choose the kanji for the underlined part.',
        '14-A',
        '14-B'
      ),
      questions: personQuestions
    },
    {
      title: b('Điền phần còn thiếu', 'Fill the gap'),
      hint: taskHint(
        'Chọn phần điền vào （　　）.',
        'Choose what goes in （　　）.',
        '14-A',
        '14-B'
      ),
      questions: wordQuestions
    },
    {
      title: b('Từ gạch chân đọc thế nào?', 'How is the underlined word read?'),
      hint: taskHint(
        'Chọn cách đọc của từ gạch chân.',
        'Choose the reading of the underlined word.',
        '14-A',
        '14-B'
      ),
      questions: soundQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit14Content(locale: Locale): Unit14Content {
  return unitContentIn(unit14Content, locale);
}
