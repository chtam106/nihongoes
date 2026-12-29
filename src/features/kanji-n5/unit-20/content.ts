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
import { person } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';
/** Unit 20: rooms and shops, opening and closing, songs, meanings, weather. Written for this page only. */

/** What the opening picture says. */
export type Unit20Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  street: {
    word: string;
    meaning: T;
  }[];
  streetCaption: T;
  streetNote: T;
  scenesCaption: T;
  scenes: Unit20Scene<T>[];
};

export type Unit20Content<T = string> = UnitContent<T> & { picture: Unit20Picture<T> };

export type Unit20Scene<T = string> = {
  id: 'open' | 'sing' | 'think';
  ja: string;
  meaning: T;
};

const words = {
  room: w('{部屋|へや}', 'căn phòng', 'room'),
  classroom: w('{教|きょう}{室|しつ}', 'phòng học', 'classroom'),
  window: w('{窓|まど}', 'cửa sổ', 'window'),
  bookstore: w('{本|ほん}{屋|や}', 'hiệu sách', 'bookstore'),
  bakery: w('パン{屋|や}', 'tiệm bánh mì', 'bakery'),
  florist: w('{花|はな}{屋|や}', 'hiệu hoa', 'flower shop'),
  open: w('{開|あ}けます', 'mở (cửa, cửa sổ, ...)', 'to open (a door, a window, ...)'),
  close: w('{閉|し}めます', 'đóng (cửa, cửa sổ, ...)', 'to close (a door, a window, ...)'),
  walk: w('{歩|ある}きます', 'đi bộ', 'to walk'),
  arrive: w('{着|つ}きます', 'đến nơi, tới nơi', 'to arrive'),
  song: w('{歌|うた}', 'bài hát', 'song'),
  sing: w('{歌|うた}います', 'hát', 'to sing'),
  meaning: w('{意|い}{味|み}', 'nghĩa, ý nghĩa', 'meaning'),
  weather: w('{天|てん}{気|き}', 'thời tiết', 'weather'),
  think: w('{考|かんが}えます', 'suy nghĩ, cân nhắc', 'to think about, to consider'),
  mountain: w('{山|やま}', 'núi', 'mountain'),
  river: w('{川|かわ}', 'sông', 'river'),
  byOneself: w('{自|じ}{分|ぶん}で', 'tự mình (làm, không nhờ ai)', 'by oneself (with no help)')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Phòng và cửa sổ', 'Rooms and windows'),
    words: [words.room, words.classroom, words.window],
    notes: [
      b(
        '部屋 đọc là へや. Chữ 部 chỉ đọc là へ trong từ này, nên hãy nhớ cả từ.',
        '部屋 is read へや. 部 is read へ only in this word, so learn it as a whole.'
      ),
      b(
        '教室 là 教 (dạy, Bài 11) + 室 (phòng). Chữ 教 đọc là きょう trong từ này, đọc là おし trong 教えます.',
        '教室 is 教 (teach, Unit 11) + 室 (room). 教 is read きょう here and おし in 教えます.'
      )
    ]
  },
  {
    title: b('Cửa hàng', 'Shops'),
    words: [words.bookstore, words.bakery, words.florist],
    notes: [
      b(
        'Tên món hàng + 屋 (や) là cửa hàng bán món đó: 本 (sách) + 屋 là hiệu sách.',
        'The name of what is sold + 屋 (や) is the shop: 本 (book) + 屋 is a bookstore.'
      )
    ]
  },
  {
    title: b('Mở và đóng', 'Opening and closing'),
    words: [words.open, words.close],
    notes: [
      b(
        'Hai từ này đi với を: ドアを開けます (mở cửa), ドアを閉めます (đóng cửa). Phần hiragana cũng khác nhau: けます và めます.',
        'Both take を: ドアを開けます (open the door), ドアを閉めます (close the door). The hiragana differ too: けます and めます.'
      )
    ]
  },
  {
    title: b('Đi bộ và đến nơi', 'Walking and arriving'),
    words: [words.walk, words.arrive],
    notes: [
      b(
        '歩きます là từ đã học ở Bài 12. Chữ 着 đọc là き trong 着ます (mặc, Bài 17), đọc là つ trong 着きます (đến nơi). Nơi đến đi với に: 駅に着きます.',
        'You learned 歩きます in Unit 12. 着 is き in 着ます (to wear, Unit 17) and つ in 着きます (to arrive). The place takes に: 駅に着きます.'
      )
    ]
  }
];

const shopTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cửa hàng có chữ 屋', 'Summary: shops with 屋'),
  columns: [b('Bán gì', 'What it sells'), b('Tên cửa hàng', 'The shop')],
  rows: [
    [b('sách', 'books'), { ja: '{本|ほん}{屋|や}' }],
    [b('bánh mì', 'bread'), { ja: 'パン{屋|や}' }],
    [b('hoa', 'flowers'), { ja: '{花|はな}{屋|や}' }],
    [b('thịt', 'meat'), { ja: '{肉|にく}{屋|や}' }],
    [b('cá', 'fish'), { ja: '{魚|さかな}{屋|や}' }],
    [b('đồ điện', 'electrical goods'), { ja: '{電|でん}{気|き}{屋|や}' }],
    [b('xe đạp', 'bicycles'), { ja: '{自|じ}{転|てん}{車|しゃ}{屋|や}' }]
  ],
  notes: [
    b(
      '屋 cũng có trong 部屋, nhưng 部屋 là căn phòng, không phải cửa hàng.',
      '屋 is also in 部屋, but 部屋 is a room, not a shop.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 開, 閉, 間 (Bài 8) và 聞 (Bài 9) đều có cánh cổng bao ngoài. Bên trong 開 có hai nét ngang và hai nét dọc, bên trong 閉 có một nét ngang, một nét móc và một nét phẩy, bên trong 間 là 日.',
    'The easiest to mix up: 開, 閉, 間 (Unit 8) and 聞 (Unit 9) are all framed by a gate. Inside 開 there are two horizontal and two vertical strokes, inside 閉 one horizontal line, a hook and a slanted stroke, and inside 間 there is 日.'
  ),
  b(
    '屋 và 室 có phần dưới giống hệt nhau. 室 có mái nhà với một nét chấm trên đỉnh, 屋 có khung hở với nét phẩy dài bên trái.',
    '屋 and 室 have the same lower part. 室 has a roof with a dot on top, 屋 has an open frame with a long stroke on the left.'
  ),
  b(
    '窓, 思 (Bài 16) và 悪 (Bài 13) có phần dưới giống nhau (心, trái tim). Phía trên của 窓 là mái nhà với một nét chấm trên đỉnh.',
    '窓, 思 (Unit 16) and 悪 (Unit 13) end in the same part (心, heart). The top of 窓 is a roof with a dot on it.'
  ),
  b(
    '部 và 音 (Bài 17) đều có 立. Dưới 立 của 部 là 口 (Bài 15), và phần bên phải của 部 giống phần bên trái của 院 (Bài 18).',
    '部 and 音 (Unit 17) both have 立. Under it 部 has 口 (Unit 15), and its right side is like the left side of 院 (Unit 18).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{暑|あつ}かったら、__{窓|まど}__を__{開|あ}けて__ください。',
      meaning: b('Nếu nóng thì anh/chị mở cửa sổ nhé.', "If you're hot, please open the window.")
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '{寒|さむ}いですね。ドアを__{閉|し}めましょう__か？',
      meaning: b('Lạnh nhỉ. Tôi đóng cửa nhé?', "It's cold, isn't it? Shall I close the door?")
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ、お{願|ねが}いします。',
      meaning: b('Vâng, nhờ chị.', 'Yes, please.')
    }
  ],
  [
    {
      ja: '{駅|えき}に__{着|つ}いたら__、{電|でん}{話|わ}してください。{迎|むか}えに{行|い}きます。',
      meaning: b(
        'Khi nào đến ga thì anh/chị gọi điện nhé. Tôi sẽ ra đón.',
        "Call me when you get to the station. I'll come and pick you up."
      )
    }
  ],
  [
    {
      ja: 'この__{教|きょう}{室|しつ}__の{隣|となり}に、{先|せん}{生|せい}の__{部屋|へや}__があります。',
      meaning: b(
        'Bên cạnh phòng học này là phòng của thầy.',
        "The teacher's room is next to this classroom."
      )
    }
  ],
  [
    {
      ja: '__{本|ほん}{屋|や}__で{雑|ざっ}{誌|し}を{買|か}って、__パン{屋|や}__まで__{歩|ある}きました__。',
      meaning: b(
        'Tôi đã mua tạp chí ở hiệu sách rồi đi bộ đến tiệm bánh mì.',
        'I bought a magazine at the bookstore and walked to the bakery.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Bài hát', 'Songs'),
    words: [words.song, words.sing],
    notes: [
      b(
        'Cùng một chữ 歌: đứng một mình là danh từ (bài hát), thêm います là động từ (hát). Hay gặp cả hai cùng lúc: 歌を歌います.',
        'The same 歌 is a noun on its own (a song) and a verb with います (to sing). They often come together: 歌を歌います.'
      )
    ]
  },
  {
    title: b('Ý nghĩa và suy nghĩ', 'Meaning and thinking'),
    words: [words.meaning, words.think],
    notes: [
      b('意味 là 意 (ý) + 味 (vị), đọc là いみ.', '意味 is 意 (idea) + 味 (taste), read いみ.'),
      b(
        '考えます là suy nghĩ kỹ để tìm ra câu trả lời hay quyết định. 思います (Bài 16) là nghĩ rằng, cho rằng.',
        '考えます is to think something over, to find an answer or decide. 思います (Unit 16) is to have an opinion or a feeling.'
      )
    ]
  },
  {
    title: b('Thời tiết, núi và sông', 'Weather, mountains and rivers'),
    words: [words.weather, words.mountain, words.river],
    notes: [
      b('天気 là 天 (trời) + 気 (khí, Bài 14).', '天気 is 天 (sky) + 気 (air, spirit, Unit 14).'),
      b(
        '山 và 川 (Bài 1) đứng một mình đọc là やま và かわ. Trong tên núi như 富士山 (ふじさん) thì 山 đọc là さん.',
        'On their own 山 and 川 (Unit 1) are やま and かわ. In the name of a mountain, as in 富士山 (ふじさん), 山 is read さん.'
      )
    ]
  },
  {
    title: b('Tự mình', 'By oneself'),
    words: [words.byOneself],
    notes: [
      b(
        'Hai chữ cũ: 自 trong 自転車 (Bài 5) và 分 (Bài 4). Ở đây 分 đọc là ぶん như trong 半分, không phải ふん.',
        'Two kanji you know: 自 from 自転車 (Unit 5) and 分 (Unit 4). Here 分 is read ぶん, as in 半分, not ふん.'
      )
    ]
  }
];

const lookAlikesB = [
  b(
    'Dễ nhầm: 味 và 妹 (Bài 19) có bên phải giống hệt nhau. Bên trái của 味 là 口 (nếm bằng miệng), bên trái của 妹 là 女.',
    'Easy to mix up: 味 and 妹 (Unit 19) have the same right side. On the left, 味 has 口 (you taste with your mouth) and 妹 has 女.'
  ),
  b(
    '意 và 音 (Bài 17): 意 là 音 thêm 心 (trái tim) ở dưới, giống phần dưới của 思 (Bài 16).',
    '意 and 音 (Unit 17): 意 is 音 with 心 (heart) below, the same bottom as 思 (Unit 16).'
  ),
  b(
    '天 và 大 (Bài 6): 天 có thêm một nét ngang ở trên cùng.',
    '天 and 大 (Unit 6): 天 has one more horizontal line on top.'
  ),
  b(
    '考 và 者 (Bài 3) có phần trên giống nhau, 教 (Bài 11) cũng có phần đó ở góc trên bên trái. Phía dưới của 者 là 日, phía dưới của 考 là một nét gập có móc.',
    '考 and 者 (Unit 3) share the same upper part, which is also in the top left of 教 (Unit 11). The bottom of 者 is 日, that of 考 is a bent stroke with a hook.'
  ),
  b(
    '歌 và 飲 (Bài 7) có bên phải giống nhau. Bên trái của 歌 là hai phần giống nhau chồng lên nhau.',
    '歌 and 飲 (Unit 7) have the same right side. The left of 歌 is one shape written twice, one above the other.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: 'この__{歌|うた}__の__{意|い}{味|み}__がわかりますか？',
      meaning: b(
        'Bạn có hiểu ý nghĩa bài hát này không?',
        'Do you understand what this song means?'
      )
    },
    {
      speaker: person('トム'),
      ja: 'いいえ。でも、{好|す}きですから、よく__{歌|うた}います__。',
      meaning: b('Không. Nhưng tôi thích nên hay hát.', 'No. But I like it, so I often sing it.')
    }
  ],
  [
    {
      ja: 'あした__{天|てん}{気|き}__が{悪|わる}かったら、{出|で}かけません。うちで{本|ほん}を{読|よ}みます。',
      meaning: b(
        'Ngày mai nếu thời tiết xấu thì tôi không ra ngoài. Tôi ở nhà đọc sách.',
        "If the weather is bad tomorrow, I won't go out. I'll read a book at home."
      )
    }
  ],
  [
    {
      ja: 'いくら__{考|かんが}えて__も、{答|こた}えがわかりません。',
      meaning: b(
        'Tôi nghĩ mãi mà không ra câu trả lời.',
        "No matter how hard I think, I can't find the answer."
      )
    }
  ],
  [
    {
      ja: 'あの__{山|やま}__の{近|ちか}くにきれいな__{川|かわ}__があります。__{川|かわ}__の{水|みず}はとても{冷|つめ}たいです。',
      meaning: b(
        'Gần ngọn núi kia có một con sông đẹp. Nước sông rất lạnh.',
        'There is a beautiful river near that mountain. The water in the river is very cold.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'このケーキはだれが{作|つく}りましたか？',
      meaning: b('Ai làm cái bánh kem này vậy?', 'Who made this cake?')
    },
    {
      speaker: person('ワン'),
      ja: 'わたしです。__{自|じ}{分|ぶん}で__{作|つく}りました。',
      meaning: b('Tôi đấy. Tôi tự làm.', 'I did. I made it myself.')
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{辞|じ}{書|しょ}を{買|か}いに（　　）へ{行|い}きます。',
    choices: ['教室', '本屋', 'パン屋'],
    answer: '本屋',
    word: words.bookstore,
    why: b('Tôi đến hiệu sách mua từ điển.', "I'm going to the bookstore to buy a dictionary.")
  },
  {
    ja: '{学|がく}{生|せい}は（　　）で{勉|べん}{強|きょう}しています。',
    choices: ['教室', '花屋', '窓'],
    answer: '教室',
    word: words.classroom,
    why: b('Sinh viên đang học trong phòng học.', 'The students are studying in the classroom.')
  },
  {
    ja: 'この{漢|かん}{字|じ}の（　　）を{教|おし}えてください。',
    choices: ['天気', '部屋', '意味'],
    answer: '意味',
    word: words.meaning,
    why: b('Xin cho tôi biết nghĩa của chữ Hán này.', 'Please tell me the meaning of this kanji.')
  },
  {
    ja: 'きのうは（　　）がよかったですから、{散|さん}{歩|ぽ}しました。',
    choices: ['教室', '天気', '窓'],
    answer: '天気',
    word: words.weather,
    why: b('Hôm qua trời đẹp nên tôi đi dạo.', 'The weather was nice yesterday, so I took a walk.')
  },
  {
    ja: 'カラオケで{日|に}{本|ほん}の（　　）を{練|れん}{習|しゅう}しました。',
    choices: ['歌', '天気', '窓'],
    answer: '歌',
    word: words.song,
    why: b(
      'Tôi đã tập bài hát Nhật Bản ở quán karaoke.',
      'I practiced Japanese songs at a karaoke place.'
    )
  },
  {
    ja: '（　　）でカメラを{買|か}いました。',
    choices: ['魚屋', '電気屋', '肉屋'],
    answer: '電気屋',
    word: w('{電|でん}{気|き}{屋|や}', 'cửa hàng đồ điện', 'electronics store'),
    why: b('Tôi đã mua máy ảnh ở cửa hàng đồ điện.', 'I bought a camera at an electronics store.')
  }
];

/** The choices share a part: the gate, 未, or the top of 考. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{寒|さむ}いですから、ドアを（　　）めます。',
    choices: ['開', '閉', '聞'],
    answer: '閉',
    word: words.close,
    why: b('Trời lạnh nên tôi đóng cửa.', "It's cold, so I close the door.")
  },
  {
    ja: '{音|おん}{楽|がく}を（　　）きます。',
    choices: ['間', '閉', '聞'],
    answer: '聞',
    word: w('{聞|き}きます', 'nghe', 'to listen'),
    why: b('Tôi nghe nhạc. Bên trong 聞 là cái tai.', 'I listen to music. Inside 聞 is an ear.')
  },
  {
    ja: '{暑|あつ}いですから、ドアを（　　）けます。',
    choices: ['開', '間', '閉'],
    answer: '開',
    word: words.open,
    why: b('Trời nóng nên tôi mở cửa.', "It's hot, so I open the door.")
  },
  {
    ja: 'わたしの（　　）は{学|がく}{生|せい}です。',
    choices: ['味', '妹', '好'],
    answer: '妹',
    word: w('{妹|いもうと}', 'em gái (của tôi)', 'younger sister (my own)'),
    why: b(
      'Em gái tôi là sinh viên. Bên trái là 女.',
      'My younger sister is a student. The left side is 女.'
    )
  },
  {
    ja: 'ゆっくり（　　）えてから、{書|か}きます。',
    choices: ['者', '考', '着'],
    answer: '考',
    word: words.think,
    why: b('Tôi suy nghĩ kỹ rồi mới viết.', 'I think it over before I write.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'わたしの__部屋__は{狭|せま}いです。',
    meaning: b('Phòng của tôi chật.', 'My room is small.'),
    choices: ['ぶや', 'へや', 'いえ'],
    answer: 'へや',
    word: words.room
  },
  {
    ja: '__窓__の{近|ちか}くに{座|すわ}ってもいいですか？',
    meaning: b('Tôi ngồi gần cửa sổ được không?', 'May I sit near the window?'),
    choices: ['まと', 'かど', 'まど'],
    answer: 'まど',
    word: words.window
  },
  {
    ja: '{６|ろく}{時|じ}に{京|きょう}{都|と}に__着きました__。',
    meaning: b('Tôi đã đến Kyoto lúc 6 giờ.', 'I arrived in Kyoto at 6.'),
    choices: ['つきました', 'ききました', 'いきました'],
    answer: 'つきました',
    word: w('{着|つ}きました', 'đã đến nơi', 'arrived')
  },
  {
    ja: '{毎|まい}{朝|あさ}{駅|えき}まで__歩きます__。',
    meaning: b('Mỗi sáng tôi đi bộ đến nhà ga.', 'I walk to the station every morning.'),
    choices: ['はたらきます', 'あるきます', 'うごきます'],
    answer: 'あるきます',
    word: words.walk
  },
  {
    ja: '{先|せん}{生|せい}は__教室__にいます。',
    meaning: b('Thầy đang ở trong phòng học.', 'The teacher is in the classroom.'),
    choices: ['きょしつ', 'おしえしつ', 'きょうしつ'],
    answer: 'きょうしつ',
    word: words.classroom
  },
  {
    ja: 'この{荷|に}{物|もつ}は__自分で__{持|も}ちます。',
    meaning: b('Hành lý này tôi tự xách.', "I'll carry this luggage myself."),
    choices: ['じぶんで', 'じふんで', 'じんぶんで'],
    answer: 'じぶんで',
    word: words.byOneself
  },
  {
    ja: 'あの__山__に{登|のぼ}りたいです。',
    meaning: b('Tôi muốn leo ngọn núi kia.', 'I want to climb that mountain.'),
    choices: ['さん', 'やま', 'かわ'],
    answer: 'やま',
    word: words.mountain
  },
  {
    ja: '{夏|なつ}、{友|とも}{達|だち}と__川__で{泳|およ}ぎました。',
    meaning: b(
      'Mùa hè tôi đã bơi ở sông với một người bạn.',
      'In summer I swam in a river with a friend.'
    ),
    choices: ['うみ', 'やま', 'かわ'],
    answer: 'かわ',
    word: words.river
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'し',
    after: 'めます',
    choices: ['聞', '開', '間', '閉'],
    answer: '閉',
    word: words.close
  },
  {
    reading: 'てんき',
    after: '',
    choices: ['元気', '天気', '大気', '人気'],
    answer: '天気',
    word: words.weather
  },
  {
    reading: 'うた',
    after: 'います',
    choices: ['飲', '歌', '次', '買'],
    answer: '歌',
    word: words.sing
  },
  {
    reading: 'かんが',
    after: 'えます',
    choices: ['教', '者', '考', '老'],
    answer: '考',
    word: words.think
  },
  {
    reading: 'ほんや',
    after: '',
    choices: ['本室', '本屋', '体屋', '本家'],
    answer: '本屋',
    word: words.bookstore
  },
  {
    reading: 'あ',
    after: 'けます',
    choices: ['開', '閉', '間', '聞'],
    answer: '開',
    word: words.open
  }
];

const meaningChoice = {
  section: b('bộ phận', 'section, department'),
  shop: b('cửa hàng', 'shop'),
  room: b('phòng', 'room'),
  window: b('cửa sổ', 'window'),
  open: b('mở', 'open'),
  close: b('đóng', 'close'),
  song: b('bài hát, hát', 'song, sing'),
  idea: b('ý, ý định', 'idea, intention'),
  taste: b('vị, mùi vị', 'taste'),
  sky: b('trời', 'sky, heaven'),
  think: b('suy nghĩ', 'think'),
  listen: b('nghe', 'listen'),
  between: b('ở giữa, khoảng', 'between'),
  person: b('người', 'person'),
  youngerSister: b('em gái', 'younger sister'),
  sound: b('âm thanh', 'sound'),
  big: b('to, lớn', 'big'),
  bad: b('xấu, tệ', 'bad'),
  teach: b('dạy', 'teach')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '開',
    choices: [meaningChoice.close, meaningChoice.listen, meaningChoice.open, meaningChoice.between],
    answer: meaningChoice.open,
    word: words.open
  },
  {
    kanji: '味',
    choices: [
      meaningChoice.taste,
      meaningChoice.youngerSister,
      meaningChoice.sound,
      meaningChoice.shop
    ],
    answer: meaningChoice.taste,
    word: words.meaning
  },
  {
    kanji: '室',
    choices: [meaningChoice.window, meaningChoice.room, meaningChoice.shop, meaningChoice.sky],
    answer: meaningChoice.room,
    word: words.classroom
  },
  {
    kanji: '考',
    choices: [meaningChoice.person, meaningChoice.teach, meaningChoice.taste, meaningChoice.think],
    answer: meaningChoice.think,
    word: words.think
  },
  {
    kanji: '天',
    choices: [meaningChoice.big, meaningChoice.person, meaningChoice.sky, meaningChoice.idea],
    answer: meaningChoice.sky,
    word: words.weather
  },
  {
    kanji: '屋',
    choices: [meaningChoice.shop, meaningChoice.window, meaningChoice.section, meaningChoice.close],
    answer: meaningChoice.shop,
    word: words.bookstore
  },
  {
    kanji: '窓',
    choices: [meaningChoice.bad, meaningChoice.think, meaningChoice.open, meaningChoice.window],
    answer: meaningChoice.window,
    word: words.window
  },
  {
    kanji: '意',
    choices: [meaningChoice.sound, meaningChoice.idea, meaningChoice.song, meaningChoice.bad],
    answer: meaningChoice.idea,
    word: words.meaning
  },
  {
    kanji: '部',
    choices: [meaningChoice.sound, meaningChoice.sky, meaningChoice.section, meaningChoice.teach],
    answer: meaningChoice.section,
    word: words.room
  },
  {
    kanji: '閉',
    choices: [meaningChoice.between, meaningChoice.close, meaningChoice.open, meaningChoice.listen],
    answer: meaningChoice.close,
    word: words.close
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '部',
    hanViet: 'BỘ',
    meanings: [meaningChoice.section],
    kun: ['へ'],
    on: ['ぶ'],
    words: [words.room],
    extraWords: [w('{部|ぶ}{長|ちょう}', 'trưởng phòng', 'department manager')]
  },
  {
    char: '屋',
    hanViet: 'ỐC',
    meanings: [b('cửa hàng, nhà', 'shop, house')],
    kun: ['や'],
    on: [],
    words: [words.bookstore, words.bakery, words.florist, words.room]
  },
  {
    char: '室',
    hanViet: 'THẤT',
    meanings: [meaningChoice.room],
    kun: [],
    on: ['しつ'],
    words: [words.classroom],
    extraWords: [
      w('{病|びょう}{室|しつ}', 'phòng bệnh', 'hospital room'),
      w('{会|かい}{議|ぎ}{室|しつ}', 'phòng họp', 'meeting room'),
      w('{和|わ}{室|しつ}', 'phòng kiểu Nhật', 'Japanese-style room')
    ]
  },
  {
    char: '窓',
    hanViet: 'SONG',
    meanings: [meaningChoice.window],
    kun: ['まど'],
    on: [],
    words: [words.window]
  },
  {
    char: '開',
    hanViet: 'KHAI',
    meanings: [meaningChoice.open],
    kun: ['あ'],
    on: [],
    words: [words.open]
  },
  {
    char: '閉',
    hanViet: 'BẾ',
    meanings: [meaningChoice.close],
    kun: ['し'],
    on: [],
    words: [words.close]
  },
  {
    char: '歌',
    hanViet: 'CA',
    meanings: [meaningChoice.song],
    kun: ['うた'],
    on: ['か'],
    words: [words.song, words.sing],
    extraWords: [
      w(
        '{歌|か}{舞|ぶ}{伎|き}',
        'kabuki (kịch truyền thống Nhật)',
        'kabuki (traditional Japanese theater)'
      )
    ]
  },
  {
    char: '意',
    hanViet: 'Ý',
    meanings: [meaningChoice.idea],
    kun: [],
    on: ['い'],
    words: [words.meaning],
    extraWords: [w('{意|い}{見|けん}', 'ý kiến', 'opinion')]
  },
  {
    char: '味',
    hanViet: 'VỊ',
    meanings: [meaningChoice.taste],
    kun: [],
    on: ['み'],
    words: [words.meaning],
    extraWords: [w('{趣|しゅ}{味|み}', 'sở thích, thú vui', 'hobby')]
  },
  {
    char: '天',
    hanViet: 'THIÊN',
    meanings: [meaningChoice.sky],
    kun: [],
    on: ['てん'],
    words: [words.weather]
  },
  {
    char: '考',
    hanViet: 'KHẢO',
    meanings: [meaningChoice.think],
    kun: ['かんが'],
    on: [],
    words: [words.think]
  }
];

const unit20Content: Unit20Content<Bilingual> = {
  picture: {
    street: [
      {
        word: '{本|ほん}{屋|や}',
        meaning: b('hiệu sách', 'bookstore')
      },
      {
        word: '{花|はな}{屋|や}',
        meaning: b('hiệu hoa', 'flower shop')
      },
      {
        word: 'パン{屋|や}',
        meaning: b('tiệm bánh mì', 'bakery')
      },
      {
        word: '{山|やま}',
        meaning: b('núi', 'mountain')
      },
      {
        word: '{川|かわ}',
        meaning: b('sông', 'river')
      }
    ],
    streetCaption: b('Các cửa hàng trên một con phố', 'Shops on a street'),
    streetNote: b(
      'Trên biển hiệu, chữ 屋 đứng sau món hàng: 本屋 là hiệu sách, 花屋 là hiệu hoa, パン屋 là tiệm bánh mì. Phía sau các cửa hàng là núi (山) và sông (川).',
      'On the signs, 屋 follows what the shop sells: 本屋 is a bookstore, 花屋 a flower shop and パン屋 a bakery. Behind the shops you can see mountains (山) and a river (川).'
    ),
    scenesCaption: b('Mở cửa sổ, hát và suy nghĩ', 'Opening a window, singing and thinking'),
    scenes: [
      {
        id: 'open',
        ja: '{開|あ}けます',
        meaning: b('mở', 'to open')
      },
      {
        id: 'sing',
        ja: '{歌|うた}います',
        meaning: b('hát', 'to sing')
      },
      {
        id: 'think',
        ja: '{考|かんが}えます',
        meaning: b('suy nghĩ', 'to think')
      }
    ]
  },
  partA: {
    kanji: '部屋室窓開閉',
    groups: groupsA,
    tables: [shopTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '歌意味天考',
    groups: groupsB,
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '20-A',
        '20-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống, để ý phần hiragana đứng sau.',
        'Choose the right kanji for the blank, and watch the hiragana after it.',
        '20-A',
        '20-B'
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
export function getUnit20Content(locale: Locale): Unit20Content {
  return unitContentIn(unit20Content, locale);
}
