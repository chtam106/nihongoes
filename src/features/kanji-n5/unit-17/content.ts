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

/** Unit 17: places in a town, clothes and music. Written for this page only. */

/** What the opening picture says. */
export type Unit17Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  places: {
    word: string;
    meaning: T;
  }[];
  mapCaption: T;
  mapNote: T;
  scenesCaption: T;
  scenes: Unit17Scene<T>[];
};

export type Unit17Content<T = string> = UnitContent<T> & { picture: Unit17Picture<T> };

export type Unit17Scene<T = string> = {
  id: 'clothes' | 'music' | 'bag';
  ja: string;
  meaning: T;
};

const words = {
  library: w('{図|と}{書|しょ}{館|かん}', 'thư viện', 'library'),
  map: w('{地|ち}{図|ず}', 'bản đồ', 'map'),
  movieTheater: w('{映|えい}{画|が}{館|かん}', 'rạp chiếu phim', 'movie theater'),
  bank: w('{銀|ぎん}{行|こう}', 'ngân hàng', 'bank'),
  banker: w('{銀|ぎん}{行|こう}{員|いん}', 'nhân viên ngân hàng', 'bank employee'),
  town: w('{町|まち}', 'thị trấn, thị xã, thành phố', 'town, city'),
  living: w(
    '{住|す}んでいます',
    'đang sống, đang ở (tại một nơi)',
    'to live, to be living (in a place)'
  ),
  born: w('{生|う}まれます', 'được sinh ra, chào đời', 'to be born'),
  near: w('{近|ちか}い', 'gần (địa điểm hoặc thời gian)', 'near, close (in place or time)'),
  nearby: w('{近|ちか}く', 'ở gần, khu vực lân cận', 'nearby, the area around'),
  once: w('{一|いち}{度|ど}', 'một lần', 'once'),
  never: w(
    '{一|いち}{度|ど}も',
    'chưa lần nào, chưa bao giờ (dùng với phủ định)',
    'not once, never (used with a negative)'
  ),
  clothes: w('{服|ふく}', 'quần áo', 'clothes'),
  putOn: w(
    '{着|き}ます',
    'mặc (áo sơ mi, áo khoác, ...)',
    'to put on, to wear (a shirt, a coat, ...)'
  ),
  wearing: w('{着|き}ています', 'đang mặc trên người', 'to be wearing'),
  kimono: w('{着|き}{物|もの}', 'kimono', 'kimono'),
  jacket: w('{上|うわ}{着|ぎ}', 'áo khoác, áo ngoài', 'jacket, outerwear'),
  underwear: w('{下|した}{着|ぎ}', 'đồ lót', 'underwear'),
  music: w('{音|おん}{楽|がく}', 'âm nhạc', 'music'),
  fun: w('{楽|たの}しい', 'vui', 'fun, enjoyable'),
  hold: w(
    '{持|も}ちます',
    'cầm, mang, xách (hành lý, túi, ...)',
    'to hold, to carry (luggage, a bag, ...)'
  ),
  have: w('{持|も}っています', 'có, đang mang theo', 'to have, to own, to have with you')
};

const scenes: Unit17Scene<Bilingual>[] = [
  {
    id: 'clothes',
    ja: '{着|き}ます',
    meaning: b('mặc áo khoác', 'to put on a jacket')
  },
  {
    id: 'music',
    ja: '{音|おん}{楽|がく}',
    meaning: b('âm nhạc', 'music')
  },
  {
    id: 'bag',
    ja: '{持|も}ちます',
    meaning: b('xách cặp', 'to carry a bag')
  }
];

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Các nơi trong thành phố', 'Places in a town'),
    words: [words.library, words.map, words.movieTheater],
    notes: [
      b(
        'Chữ 図 (hình vẽ) có hai cách đọc: と trong 図書館 và ず trong 地図.',
        '図 (drawing) has two readings: と in 図書館 and ず in 地図.'
      ),
      b(
        'Chữ 館 (かん) là tòa nhà lớn cho nhiều người đến, thường đứng cuối từ: 図書 (sách) + 館 là thư viện, 映画 (phim, Bài 10) + 館 là rạp chiếu phim.',
        '館 (かん) is a large building open to the public and usually comes at the end of a word: 図書 (books) + 館 is a library, 映画 (movie, Unit 10) + 館 is a movie theater.'
      )
    ]
  },
  {
    words: [words.bank, words.banker, words.town],
    notes: [
      b(
        'Chữ 銀 (ぎん) nghĩa là bạc. Chữ 行 đọc là い trong 行きます (Bài 5), nhưng đọc là こう trong 銀行.',
        '銀 (ぎん) means silver. 行 is read い in 行きます (Unit 5), but こう in 銀行.'
      ),
      b(
        '銀行員 là 銀行 thêm 員, giống 会社員 ở Bài 3.',
        '銀行員 is 銀行 plus 員, like 会社員 in Unit 3.'
      )
    ]
  },
  {
    title: b('Sống, sinh ra, ở gần', 'Living, being born, being near'),
    words: [words.living, words.born, words.near, words.nearby],
    notes: [
      b(
        'Muốn nói mình đang sống ở đâu thì dùng 住んでいます, nơi sống đi với に: 東京に住んでいます.',
        'To say where you live, use 住んでいます, with に after the place: 東京に住んでいます.'
      ),
      b(
        'Hai chữ cũ có cách dùng mới: 生 đọc là せい trong 学生 (Bài 3), còn trong 生まれます đọc là う. 近い là tính từ (gần), 近く là danh từ (nơi gần đó).',
        'Two kanji you know come back: 生 is せい in 学生 (Unit 3) but う in 生まれます. 近い is an adjective (near), 近く is a noun (a place nearby).'
      )
    ]
  },
  {
    title: b('Số lần', 'How many times'),
    words: [words.once, words.never],
    notes: [
      b(
        '一度も luôn đi với phủ định: 一度もありません là chưa lần nào.',
        '一度も always goes with a negative: 一度もありません means "not even once".'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 図 và 国 (Bài 3) đều có khung vuông bao ngoài. Bên trong 図 là hai nét chấm và hai nét chéo cắt nhau, bên trong 国 là các nét ngang, một nét dọc và một nét chấm.',
    'Easy to mix up: 図 and 国 (Unit 3) are both closed in a box. Inside 図 there are two dots and two strokes that cross, inside 国 there are horizontal lines, a vertical one and a dot.'
  ),
  b(
    '銀 và 鉄 (Bài 14) đều có 金 (Bài 1) ở bên trái. Bên phải 銀, phần trên có hai ô như chữ 日.',
    '銀 and 鉄 (Unit 14) both have 金 (Unit 1) on the left. On the right of 銀, the upper part has two boxes like 日.'
  ),
  b(
    '町 và 男 (Bài 8) đều có 田 (Bài 1): 田 của 町 nằm bên trái, 田 của 男 nằm bên trên.',
    '町 and 男 (Unit 8) both have 田 (Unit 1): it is on the left in 町 and on top in 男.'
  ),
  b(
    '住, 使, 作 (Bài 12) đều có người ở bên trái. Bên phải 住 là chữ 主 (Bài 7).',
    '住, 使 and 作 (Unit 12) all have a person on the left. On the right of 住 is 主 (Unit 7).'
  ),
  b(
    '度 và 広 (Bài 13) có mái và nét phẩy dài bên trái giống nhau, chỉ khác phần nằm bên trong.',
    '度 and 広 (Unit 13) share the roof and the long stroke on the left. Only the inside differs.'
  ),
  b(
    'Bên trái của 館 và 飲 (Bài 7) đều là chữ 食 viết hẹp lại.',
    'The left side of 館 and 飲 (Unit 7) is 食 squeezed narrow.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: 'すみません。__{銀|ぎん}{行|こう}__はどこですか？',
      meaning: b('Xin lỗi, ngân hàng ở đâu ạ?', 'Excuse me, where is the bank?')
    },
    {
      speaker: man('駅員'),
      ja: 'この__{地|ち}{図|ず}__を{見|み}てください。__{銀|ぎん}{行|こう}__は{駅|えき}の{隣|となり}です。',
      meaning: b(
        'Chị xem bản đồ này nhé. Ngân hàng ở bên cạnh nhà ga.',
        'Look at this map. The bank is next to the station.'
      )
    }
  ],
  [
    {
      ja: '{中|なか}{川|がわ}さんは{海|うみ}に__{近|ちか}い__、きれいな__{町|まち}__に__{住|す}んでいます__。',
      meaning: b(
        'Chị Nakagawa sống ở một thị trấn đẹp gần biển.',
        'Ms. Nakagawa lives in a beautiful town close to the sea.'
      )
    }
  ],
  [
    {
      ja: 'わたしは{小|ちい}さい__{町|まち}__で__{生|う}まれました__。__{町|まち}__に__{映|えい}{画|が}{館|かん}__はありませんでしたが、{古|ふる}い__{図|と}{書|しょ}{館|かん}__がありました。',
      meaning: b(
        'Tôi sinh ra ở một thị trấn nhỏ. Hồi đó ở đấy không có rạp chiếu phim nhưng có một thư viện cũ.',
        'I was born in a small town. It had no movie theater, but it had an old library.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{馬|うま}に{乗|の}ったことがありますか？',
      meaning: b('Anh đã cưỡi ngựa bao giờ chưa?', 'Have you ever ridden a horse?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、__{一|いち}{度|ど}も__ありません。__{一|いち}{度|ど}__{乗|の}りたいです。',
      meaning: b(
        'Chưa, tôi chưa cưỡi lần nào. Tôi muốn cưỡi thử một lần.',
        "No, never. I'd like to try it once."
      )
    }
  ],
  [
    {
      ja: '{昼|ひる}{休|やす}みに__{近|ちか}く__の__{銀|ぎん}{行|こう}__へ{行|い}って、お{金|かね}を{下|お}ろさなければなりません。',
      meaning: b(
        'Giờ nghỉ trưa tôi phải ra ngân hàng gần đây rút tiền.',
        'During the lunch break I have to go to a bank nearby and withdraw some money.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Quần áo', 'Clothes'),
    words: [words.clothes, words.putOn, words.wearing],
    notes: [
      b(
        '着ます dùng cho đồ mặc nửa người trên hoặc cả người. Quần, chân váy và giày thì dùng はきます.',
        '着ます is for clothes on the upper body or the whole body. For pants, skirts and shoes, use はきます.'
      )
    ]
  },
  {
    words: [words.kimono, words.jacket, words.underwear],
    notes: [
      b(
        '着物 là 着 (mặc) + 物 (đồ, Bài 7). Khi đứng sau 上 và 下, chữ 着 đọc là ぎ: 上着, 下着.',
        '着物 is 着 (wear) + 物 (thing, Unit 7). After 上 and 下, 着 is read ぎ: 上着, 下着.'
      ),
      b(
        'Chữ 上 trong 上着 đọc là うわ, không phải うえ. Hãy nhớ cả từ うわぎ.',
        'In 上着, 上 is read うわ, not うえ. Learn うわぎ as a whole.'
      )
    ]
  },
  {
    title: b('Âm nhạc và niềm vui', 'Music and fun'),
    words: [words.music, words.fun],
    notes: [
      b(
        'Chữ 楽 đọc là がく trong 音楽 và たの trong 楽しい. Phần しい viết bằng hiragana, quá khứ là 楽しかった.',
        '楽 is がく in 音楽 and たの in 楽しい. The しい is written in hiragana, and the past is 楽しかった.'
      )
    ]
  },
  {
    title: b('Cầm và có', 'Holding and having'),
    words: [words.hold, words.have]
  }
];

const stateTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: ba từ ở dạng ～ています', 'Summary: three words with ～ています'),
  columns: [{ ja: '～ています' }, b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{住|す}んでいます' }, b('đang sống ở', 'to live in')],
    [{ ja: '{着|き}ています' }, b('đang mặc trên người', 'to be wearing')],
    [{ ja: '{持|も}っています' }, b('có, đang mang theo', 'to have, to own, to have with you')]
  ],
  notes: [
    b(
      'Ba từ này nói về tình trạng kéo dài. 着ます và 持ちます thì nói về động tác: mặc vào, cầm lên.',
      'These three describe a state that lasts, while 着ます and 持ちます are actions: to put on, to pick up.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 持, 待 (chờ, Bài 12) và 時 (giờ, Bài 4). Bên phải của ba chữ giống hệt nhau, nên hãy nhìn bên trái: 持 có ba nét của bàn tay (cầm bằng tay), 待 có hai nét phẩy và một nét dọc, 時 có chữ 日.',
    'The easiest to mix up: 持, 待 (wait, Unit 12) and 時 (time, Unit 4). Their right sides are the same, so look at the left: 持 has the three strokes of a hand (you hold with your hand), 待 has two slanted strokes and a vertical one, and 時 has 日.'
  ),
  b(
    '服, 朝 (Bài 4) và 明 (Bài 13) đều có 月: 月 của 服 nằm bên trái, 月 của 朝 và 明 nằm bên phải.',
    '服, 朝 (Unit 4) and 明 (Unit 13) all have 月: it is on the left in 服 and on the right in 朝 and 明.'
  ),
  b(
    '着 và 者 (Bài 3) đều có một nét phẩy dài kéo sang trái. Phía dưới của 着 là 目 (hai nét ngang ở trong), phía dưới của 者 là 日 (một nét ngang ở trong).',
    '着 and 者 (Unit 3) both have a long stroke down to the left. The bottom of 着 is 目 (two lines inside), the bottom of 者 is 日 (one line inside).'
  ),
  b(
    '音 gồm 立 (Bài 12) ở trên và 日 ở dưới. Thêm 日 vào bên trái thì thành 暗 (tối, Bài 13).',
    '音 is 立 (Unit 12) on top of 日. With another 日 on the left it becomes 暗 (dark, Unit 13).'
  ),
  b(
    '楽 có 白 (Bài 6) ở trên, 木 (Bài 1) ở dưới, mỗi bên có hai nét ngắn.',
    '楽 has 白 (Unit 6) on top, 木 (Unit 1) at the bottom and two short strokes on each side.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('アレックス'),
      ja: 'あしたのパーティーに{何|なに}を__{着|き}て__{行|い}きますか？',
      meaning: b('Ngày mai chị mặc gì đi dự tiệc?', 'What are you wearing to the party tomorrow?')
    },
    {
      speaker: person('佐藤'),
      ja: '__{着|き}{物|もの}__を__{着|き}て__{行|い}きます。{母|はは}の__{着|き}{物|もの}__です。',
      meaning: b(
        'Tôi mặc kimono. Đó là kimono của mẹ tôi.',
        "I'm wearing a kimono. It's my mother's."
      )
    }
  ],
  [
    {
      ja: '{赤|あか}い__{服|ふく}__を__{着|き}ている__{人|ひと}は{中|なか}{川|がわ}さんです。{白|しろ}い__{上|うわ}{着|ぎ}__を__{着|き}ている__{人|ひと}は{山|やま}{川|かわ}さんです。',
      meaning: b(
        'Người mặc đồ đỏ là chị Nakagawa. Người mặc áo khoác trắng là anh Yamakawa.',
        'The person wearing red clothes is Ms. Nakagawa. The one wearing a white jacket is Mr. Yamakawa.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'どんな__{音|おん}{楽|がく}__をよく{聞|き}きますか？',
      meaning: b('Anh thường nghe loại nhạc nào?', 'What kind of music do you often listen to?')
    },
    {
      speaker: person('鈴木'),
      ja: 'ジャズです。{CD|シーディー}をたくさん__{持|も}っています__。',
      meaning: b('Nhạc jazz. Tôi có nhiều đĩa CD lắm.', 'Jazz. I have a lot of CDs.')
    }
  ],
  [
    {
      ja: 'きのう、{友|とも}{達|だち}とコンサートに{行|い}きました。とても__{楽|たの}しかった__です。',
      meaning: b(
        'Hôm qua tôi đi nghe hòa nhạc với một người bạn. Vui lắm.',
        'Yesterday I went to a concert with a friend. It was a lot of fun.'
      )
    }
  ],
  [
    {
      speaker: person('ミラー'),
      ja: '{重|おも}いかばんですね。__{持|も}ちましょう__か？',
      meaning: b('Cái cặp nặng nhỉ. Tôi xách giúp nhé?', 'That bag looks heavy. Shall I carry it?')
    },
    {
      speaker: person('木村'),
      ja: 'ありがとうございます。じゃ、お{願|ねが}いします。',
      meaning: b('Cảm ơn anh. Vậy nhờ anh nhé.', 'Thank you. Yes, please.')
    }
  ],
  [
    {
      ja: 'お{風|ふ}{呂|ろ}に{入|はい}って、{新|あたら}しい__{下|した}{着|ぎ}__を__{着|き}ました__。',
      meaning: b('Tôi đã tắm rồi mặc đồ lót mới.', 'I took a bath and put on fresh underwear.')
    }
  ]
];

/** Each sentence can only end with one of the places or things of the unit. */
const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'この{本|ほん}は{金|きん}{曜|よう}{日|び}までに（　　）に{返|かえ}さなければなりません。',
    choices: ['銀行', '図書館', '映画館'],
    answer: '図書館',
    word: words.library,
    why: b(
      'Tôi phải trả cuốn sách này cho thư viện chậm nhất là thứ sáu.',
      'I have to return this book to the library by Friday.'
    )
  },
  {
    ja: '{旅|りょ}{行|こう}の{前|まえ}に（　　）でお{金|かね}を{換|か}えます。',
    choices: ['銀行', '図書館', '地図'],
    answer: '銀行',
    word: words.bank,
    why: b(
      'Trước chuyến đi, tôi đổi tiền ở ngân hàng.',
      'I exchange money at the bank before my trip.'
    )
  },
  {
    ja: '{京|きょう}{都|と}で{母|はは}に（　　）を{買|か}いました。',
    choices: ['音楽', '町', '着物'],
    answer: '着物',
    word: words.kimono,
    why: b('Ở Kyoto, tôi đã mua kimono cho mẹ.', 'I bought my mother a kimono in Kyoto.')
  },
  {
    ja: '{毎|まい}{晩|ばん}、（　　）を{聞|き}きます。',
    choices: ['音楽', '下着', '町'],
    answer: '音楽',
    word: words.music,
    why: b('Mỗi tối tôi đều nghe nhạc.', 'I listen to music every night.')
  },
  {
    ja: '{駅|えき}までの（　　）をかいてください。',
    choices: ['町', '服', '地図'],
    answer: '地図',
    word: words.map,
    why: b('Hãy vẽ giúp tôi bản đồ đến nhà ga.', 'Please draw me a map to the station.')
  },
  {
    ja: '{暑|あつ}いですから、（　　）を{脱|ぬ}ぎます。',
    choices: ['銀行', '上着', '図書館'],
    answer: '上着',
    word: words.jacket,
    why: b('Trời nóng nên tôi cởi áo khoác.', "It's hot, so I take off my jacket.")
  },
  {
    ja: '{相撲|すもう}を（　　）{見|み}たことがありません。',
    choices: ['一度も', '一度', '近く'],
    answer: '一度も',
    word: words.never,
    why: b(
      'Tôi chưa xem sumo lần nào. Câu phủ định thì dùng 一度も.',
      "I've never watched sumo. The sentence is negative, so use 一度も."
    )
  },
  {
    ja: 'わたしのうちは{駅|えき}の（　　）にあります。',
    choices: ['近い', '一度', '近く'],
    answer: '近く',
    word: words.nearby,
    why: b(
      'Nhà tôi ở gần nhà ga. Sau の là danh từ nên dùng 近く.',
      'My house is near the station. A noun follows の, so use 近く.'
    )
  },
  {
    ja: '{寒|さむ}いですから、セーターを（　　）。',
    choices: ['はきます', '着ます', '住んでいます'],
    answer: '着ます',
    word: words.putOn,
    why: b(
      'Trời lạnh nên tôi mặc áo len. Áo thì dùng 着ます, quần và giày thì dùng はきます.',
      "It's cold, so I put on a sweater. Use 着ます for tops, はきます for pants and shoes."
    )
  },
  {
    ja: 'わたしは{赤|あか}い{車|くるま}を（　　）。',
    choices: ['持ちます', '持っています', '着ています'],
    answer: '持っています',
    word: words.have,
    why: b(
      'Tôi có một chiếc xe hơi màu đỏ. 持ちます là cầm lên, còn "có" là 持っています.',
      'I have a red car. 持ちます is to pick up, 持っています is to have.'
    )
  }
];

const wordReadings: TaskQuestion<Bilingual>[] = [
  {
    ja: '__図書館__',
    choices: ['としょかん', 'ずしょかん', 'としょうかん'],
    answer: 'としょかん',
    word: words.library,
    why: b('Trong 図書館, chữ 図 đọc là と.', 'In 図書館, 図 is read と.')
  },
  {
    ja: '__地図__',
    choices: ['ちと', 'じず', 'ちず'],
    answer: 'ちず',
    word: words.map,
    why: b('Trong 地図, chữ 図 đọc là ず.', 'In 地図, 図 is read ず.')
  },
  {
    ja: '__上着__',
    choices: ['うえぎ', 'うわぎ', 'うわき'],
    answer: 'うわぎ',
    word: words.jacket,
    why: b(
      'Trong 上着, 上 đọc là うわ và 着 đọc là ぎ.',
      'In 上着, 上 is read うわ and 着 is read ぎ.'
    )
  },
  {
    ja: '__着物__',
    choices: ['きもの', 'ぎもの', 'きぶつ'],
    answer: 'きもの',
    word: words.kimono,
    why: b('Trong 着物, chữ 着 đọc là き.', 'In 着物, 着 is read き.')
  },
  {
    ja: '__音楽__',
    choices: ['おんらく', 'おんがく', 'おとがく'],
    answer: 'おんがく',
    word: words.music,
    why: b('Trong 音楽, chữ 楽 đọc là がく.', 'In 音楽, 楽 is read がく.')
  },
  {
    ja: '__楽しい__',
    choices: ['うれしい', 'がくしい', 'たのしい'],
    answer: 'たのしい',
    word: words.fun,
    why: b('Trong 楽しい, chữ 楽 đọc là たの.', 'In 楽しい, 楽 is read たの.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{日|にち}{曜|よう}{日|び}、{新|あたら}しい__映画館__へ{行|い}きます。',
    meaning: b(
      'Chủ nhật tôi đi rạp chiếu phim mới.',
      "On Sunday I'm going to the new movie theater."
    ),
    choices: ['えいがいん', 'えいががん', 'えいがかん'],
    answer: 'えいがかん',
    word: words.movieTheater
  },
  {
    ja: '{山|やま}{川|かわ}さんは{京|きょう}{都|と}に__住んでいます__。',
    meaning: b('Anh Yamakawa đang sống ở Kyoto.', 'Mr. Yamakawa lives in Kyoto.'),
    choices: ['すんでいます', 'やすんでいます', 'よんでいます'],
    answer: 'すんでいます',
    word: words.living
  },
  {
    ja: '{北|ほっ}{海|かい}{道|どう}へ__一度も__{行|い}ったことがありません。',
    meaning: b('Tôi chưa đến Hokkaido lần nào.', "I've never been to Hokkaido."),
    choices: ['いっかいも', 'いちども', 'ひとつも'],
    answer: 'いちども',
    word: words.never
  },
  {
    ja: '{兄|あに}はパリで__生まれました__。',
    meaning: b('Anh trai tôi sinh ra ở Paris.', 'My older brother was born in Paris.'),
    choices: ['いまれました', 'せいまれました', 'うまれました'],
    answer: 'うまれました',
    word: w('{生|う}まれました', 'đã được sinh ra', 'was born')
  },
  {
    ja: 'この{青|あお}い__服__は{高|たか}いですね。',
    meaning: b('Bộ quần áo xanh da trời này đắt nhỉ.', 'These blue clothes are expensive.'),
    choices: ['ふく', 'くつ', 'ぼうし'],
    answer: 'ふく',
    word: words.clothes
  },
  {
    ja: '{田|た}{中|なか}さんはスーツを__着ています__。',
    meaning: b('Anh Tanaka đang mặc com lê.', 'Mr. Tanaka is wearing a suit.'),
    choices: ['きっています', 'きています', 'つきています'],
    answer: 'きています',
    word: words.wearing
  },
  {
    ja: 'デパートで__下着__を{買|か}いました。',
    meaning: b(
      'Tôi đã mua đồ lót ở cửa hàng bách hóa.',
      'I bought some underwear at a department store.'
    ),
    choices: ['したぎ', 'したき', 'しもぎ'],
    answer: 'したぎ',
    word: words.underwear
  },
  {
    ja: 'わたしの{会|かい}{社|しゃ}は{駅|えき}から__近い__です。',
    meaning: b('Công ty tôi gần nhà ga.', 'My company is close to the station.'),
    choices: ['とおい', 'ちがい', 'ちかい'],
    answer: 'ちかい',
    word: words.near
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'も',
    after: 'ちます',
    choices: ['待', '時', '持', '使'],
    answer: '持',
    word: words.hold
  },
  {
    reading: 'まち',
    after: '',
    choices: ['町', '男', '田', '思'],
    answer: '町',
    word: words.town
  },
  {
    reading: 'ぎん',
    after: '{行|こう}',
    choices: ['鉄', '銀', '金', '館'],
    answer: '銀',
    word: words.bank
  },
  {
    reading: 'おん',
    after: '{楽|がく}',
    choices: ['暗', '立', '言', '音'],
    answer: '音',
    word: words.music
  },
  {
    reading: 'たの',
    after: 'しい',
    choices: ['来', '楽', '白', '親'],
    answer: '楽',
    word: words.fun
  },
  {
    reading: 'と',
    after: '{書|しょ}{館|かん}',
    choices: ['国', '四', '図', '円'],
    answer: '図',
    word: words.library
  }
];

const meaningChoice = {
  drawing: b('hình vẽ, sơ đồ', 'drawing, diagram'),
  hall: b('tòa nhà lớn', 'large building'),
  silver: b('bạc (kim loại)', 'silver'),
  town: b('thị trấn', 'town'),
  live: b('sống, ở', 'live'),
  times: b('lần (một lần, ...); độ (nhiệt độ)', 'time (one time, two times); degree'),
  clothes: b('quần áo', 'clothes'),
  wear: b('mặc', 'wear'),
  sound: b('âm thanh', 'sound'),
  fun: b('vui', 'fun'),
  hold: b('cầm, có', 'hold, have'),
  country: b('đất nước', 'country'),
  gold: b('vàng, tiền', 'gold, money'),
  wait: b('chờ', 'wait'),
  wide: b('rộng', 'wide'),
  use: b('dùng', 'use'),
  eat: b('ăn', 'eat'),
  person: b('người', 'person'),
  dark: b('tối (thiếu ánh sáng)', 'dark'),
  bright: b('sáng', 'bright'),
  man: b('nam giới', 'man'),
  iron: b('sắt', 'iron')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '図',
    choices: [
      meaningChoice.country,
      meaningChoice.drawing,
      meaningChoice.sound,
      meaningChoice.silver
    ],
    answer: meaningChoice.drawing,
    word: words.map
  },
  {
    kanji: '持',
    choices: [meaningChoice.hold, meaningChoice.wait, meaningChoice.wear, meaningChoice.use],
    answer: meaningChoice.hold,
    word: words.have
  },
  {
    kanji: '館',
    choices: [meaningChoice.eat, meaningChoice.town, meaningChoice.silver, meaningChoice.hall],
    answer: meaningChoice.hall,
    word: words.library
  },
  {
    kanji: '住',
    choices: [meaningChoice.use, meaningChoice.person, meaningChoice.live, meaningChoice.hold],
    answer: meaningChoice.live,
    word: words.living
  },
  {
    kanji: '着',
    choices: [meaningChoice.person, meaningChoice.wear, meaningChoice.eat, meaningChoice.fun],
    answer: meaningChoice.wear,
    word: words.putOn
  },
  {
    kanji: '銀',
    choices: [meaningChoice.silver, meaningChoice.gold, meaningChoice.iron, meaningChoice.hall],
    answer: meaningChoice.silver,
    word: words.bank
  },
  {
    kanji: '度',
    choices: [meaningChoice.wide, meaningChoice.town, meaningChoice.drawing, meaningChoice.times],
    answer: meaningChoice.times,
    word: words.once
  },
  {
    kanji: '服',
    choices: [meaningChoice.bright, meaningChoice.sound, meaningChoice.clothes, meaningChoice.wait],
    answer: meaningChoice.clothes,
    word: words.clothes
  },
  {
    kanji: '町',
    choices: [meaningChoice.man, meaningChoice.town, meaningChoice.country, meaningChoice.live],
    answer: meaningChoice.town,
    word: words.town
  },
  {
    kanji: '楽',
    choices: [meaningChoice.fun, meaningChoice.dark, meaningChoice.clothes, meaningChoice.wide],
    answer: meaningChoice.fun,
    word: words.fun
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '図',
    hanViet: 'ĐỒ',
    meanings: [meaningChoice.drawing],
    kun: [],
    on: ['ず', 'と'],
    words: [words.map, words.library]
  },
  {
    char: '館',
    hanViet: 'QUÁN',
    meanings: [
      b('tòa nhà lớn (thư viện, rạp phim, ...)', 'large building (a library, a theater, ...)')
    ],
    kun: [],
    on: ['かん'],
    words: [words.library, words.movieTheater],
    extraWords: [
      w('{旅|りょ}{館|かん}', 'nhà khách kiểu Nhật truyền thống', 'traditional Japanese-style inn'),
      w('{美|び}{術|じゅつ}{館|かん}', 'bảo tàng mỹ thuật', 'art museum')
    ]
  },
  {
    char: '銀',
    hanViet: 'NGÂN',
    meanings: [meaningChoice.silver],
    kun: [],
    on: ['ぎん'],
    words: [words.bank, words.banker],
    extraWords: [w('{銀|ぎん}', 'bạc (kim loại)', 'silver')]
  },
  {
    char: '町',
    hanViet: 'ĐINH',
    meanings: [b('thị trấn, thành phố nhỏ', 'town')],
    kun: ['まち'],
    on: [],
    words: [words.town]
  },
  {
    char: '住',
    hanViet: 'TRÚ',
    meanings: [meaningChoice.live],
    kun: ['す'],
    on: ['じゅう'],
    words: [words.living],
    extraWords: [w('{住|じゅう}{所|しょ}', 'địa chỉ', 'address')]
  },
  {
    char: '度',
    hanViet: 'ĐỘ',
    meanings: [meaningChoice.times],
    kun: [],
    on: ['ど'],
    words: [words.once, words.never],
    extraWords: [w('{今|こん}{度|ど}', 'lần này, lần tới', 'this time, next time')]
  },
  {
    char: '服',
    hanViet: 'PHỤC',
    meanings: [meaningChoice.clothes],
    kun: [],
    on: ['ふく'],
    words: [words.clothes]
  },
  {
    char: '着',
    hanViet: 'TRƯỚC',
    meanings: [meaningChoice.wear],
    kun: ['き'],
    on: [],
    words: [words.putOn, words.kimono, words.jacket, words.underwear],
    note: b(
      'Chữ này còn đọc là つ trong 着きます (đến nơi), sẽ học ở Bài 20.',
      'It is also read つ in 着きます (to arrive), taught in Unit 20.'
    )
  },
  {
    char: '音',
    hanViet: 'ÂM',
    meanings: [meaningChoice.sound],
    kun: ['おと'],
    on: ['おん'],
    words: [words.music],
    extraWords: [w('{音|おと}', 'âm thanh, tiếng', 'sound')]
  },
  {
    char: '楽',
    hanViet: 'LẠC, NHẠC',
    meanings: [meaningChoice.fun],
    kun: ['たの'],
    on: ['がく'],
    words: [words.fun, words.music]
  },
  {
    char: '持',
    hanViet: 'TRÌ',
    meanings: [meaningChoice.hold],
    kun: ['も'],
    on: [],
    words: [words.hold, words.have],
    extraWords: [
      w(
        '{持|も}って{行|い}きます',
        'mang đi, mang theo (đến nơi khác)',
        'to take (something along to another place)'
      )
    ]
  }
];

const unit17Content: Unit17Content<Bilingual> = {
  picture: {
    places: [
      {
        word: '{図|と}{書|しょ}{館|かん}',
        meaning: b('thư viện', 'library')
      },
      {
        word: '{映|えい}{画|が}{館|かん}',
        meaning: b('rạp chiếu phim', 'movie theater')
      },
      {
        word: '{銀|ぎん}{行|こう}',
        meaning: b('ngân hàng', 'bank')
      },
      {
        word: '{駅|えき}',
        meaning: b('nhà ga', 'station')
      }
    ],
    mapCaption: b('Bản đồ một thị trấn', 'A map of a town'),
    mapNote: b(
      'Tìm trên bản đồ: 銀行 (ngân hàng), 図書館 (thư viện), 映画館 (rạp chiếu phim), 駅 (nhà ga, Bài 5). Người đứng trước ngôi nhà nói: 「この町に住んでいます。」 (Tôi sống ở thị trấn này.)',
      'Find on the map: 銀行 (bank), 図書館 (library), 映画館 (movie theater) and 駅 (station, Unit 5). The person in front of the house says 「この町に住んでいます。」 (I live in this town.)'
    ),
    scenesCaption: b('Quần áo, âm nhạc và xách cặp', 'Clothes, music and carrying a bag'),
    scenes
  },
  partA: {
    kanji: '図館銀町住度',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '服着音楽持',
    groups: groupsB,
    tables: [stateTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Chữ 図, 着, 楽 đọc thế nào?', 'How are 図, 着 and 楽 read?'),
      hint: taskHint(
        'Ba chữ này đổi cách đọc theo từ. Chọn cách đọc của cả từ.',
        'These three kanji change their reading with the word. Choose the reading of the whole word.',
        '17-A',
        '17-B'
      ),
      questions: wordReadings
    },
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '17-A',
        '17-B'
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
export function getUnit17Content(locale: Locale): Unit17Content {
  return unitContentIn(unit17Content, locale);
}
