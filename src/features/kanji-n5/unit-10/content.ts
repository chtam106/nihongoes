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

/** Unit 10: drinks, photos, movies and languages. Written for this page only. */

/** A shop of the opening picture, named after what its sign says. */
export type Shop<T = string> = {
  sign: 'お茶' | '酒' | '写真' | '映画' | '英語' | '紙';
  word: string;
  meaning: T;
};

export type Unit10Picture<T = string> = {
  caption: T;
  note: T;
  shops: Shop<T>[];
};

export type Unit10Content<T = string> = UnitContent<T> & { picture: Unit10Picture<T> };

const words = {
  tea: w('お{茶|ちゃ}', 'trà, trà xanh', 'tea, green tea'),
  chineseTea: w('{中|ちゅう}{国|ごく}のお{茶|ちゃ}', 'trà Trung Quốc', 'Chinese tea'),
  blackTea: w('{紅|こう}{茶|ちゃ}', 'trà đen', 'black tea'),
  alcohol: w('お{酒|さけ}', 'rượu, rượu gạo Nhật Bản', 'alcohol, sake (Japanese rice wine)'),
  japaneseAlcohol: w('{日|に}{本|ほん}のお{酒|さけ}', 'rượu Nhật Bản', 'Japanese alcohol'),
  photo: w('{写|しゃ}{真|しん}', 'ảnh chụp', 'photograph'),
  tripPhoto: w('{旅|りょ}{行|こう}の{写|しゃ}{真|しん}', 'ảnh du lịch', 'travel photo'),
  paper: w('{紙|かみ}', 'giấy', 'paper'),
  letter: w('{手|て}{紙|がみ}', 'lá thư', 'letter (mail)'),
  movie: w('{映|えい}{画|が}', 'phim, điện ảnh', 'movie, film'),
  americanMovie: w('アメリカ{映|えい}{画|が}', 'phim Mỹ', 'American movie'),
  shop: w('{店|みせ}', 'cửa hàng, tiệm, quán', 'shop, store, small restaurant'),
  expensiveShop: w(
    '{高|たか}い{店|みせ}',
    'cửa hàng đắt, quán đắt',
    'expensive shop, expensive restaurant'
  ),
  cheapShop: w('{安|やす}い{店|みせ}', 'cửa hàng rẻ, quán rẻ', 'cheap shop, cheap restaurant'),
  cafe: w('{喫|きっ}{茶|さ}{店|てん}', 'quán giải khát, quán cà phê', 'coffee shop, cafe'),
  english: w('{英|えい}{語|ご}', 'tiếng Anh', 'English (language)'),
  chinese: w('{中|ちゅう}{国|ごく}{語|ご}', 'tiếng Trung Quốc', 'Chinese (language)'),
  japanese: w('{日|に}{本|ほん}{語|ご}', 'tiếng Nhật', 'Japanese (language)'),
  foreignLanguage: w('{外|がい}{国|こく}{語|ご}', 'tiếng nước ngoài, ngoại ngữ', 'foreign language')
};

const shops: Shop<Bilingual>[] = [
  {
    sign: 'お茶',
    word: 'お{茶|ちゃ}',
    meaning: b('trà', 'tea')
  },
  {
    sign: '酒',
    word: '{酒|さけ}',
    meaning: b('rượu', 'alcohol')
  },
  {
    sign: '紙',
    word: '{紙|かみ}',
    meaning: b('giấy', 'paper')
  },
  {
    sign: '写真',
    word: '{写|しゃ}{真|しん}',
    meaning: b('ảnh chụp', 'photograph')
  },
  {
    sign: '映画',
    word: '{映|えい}{画|が}',
    meaning: b('phim', 'movie')
  },
  {
    sign: '英語',
    word: '{英|えい}{語|ご}',
    meaning: b('tiếng Anh', 'English')
  }
];

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Đồ uống', 'Drinks'),
    words: [words.tea, words.chineseTea, words.blackTea],
    notes: [
      b(
        'Chữ 茶 (ちゃ) thường có お đứng trước: お茶. Nói お茶 không thôi thì người Nhật hiểu là trà xanh. Trà đen là 紅茶, không có お.',
        '茶 (ちゃ) usually has お in front: お茶. On its own, お茶 means green tea in Japan. Black tea is 紅茶, with no お.'
      ),
      b(
        'Phần trên của 茶 là ⺾, chỉ cây cỏ. Nhiều chữ về cây và hoa có phần này. Chữ 紅 (こう) chỉ cần đọc được, chưa cần viết.',
        'The top of 茶 is ⺾, for plants. Many kanji about plants and flowers have it. You only need to read 紅 (こう), not write it yet.'
      )
    ]
  },
  {
    words: [words.alcohol, words.japaneseAlcohol],
    notes: [
      b(
        'Chữ 酒 (さけ) có ba nét nước ⺡ ở bên trái, vì rượu là chất lỏng. お酒 là rượu bia nói chung, cũng có khi chỉ riêng rượu gạo Nhật Bản.',
        '酒 (さけ) has the three strokes ⺡ for water on the left, since it is a liquid. お酒 is alcohol in general, and sometimes only Japanese rice wine.'
      )
    ]
  },
  {
    title: b('Ảnh và giấy', 'Photos and paper'),
    words: [words.photo, words.tripPhoto],
    notes: [
      b(
        '写 (しゃ) là sao chép lại, 真 (しん) là sự thật: ảnh chụp là "chép lại sự thật".',
        '写 (しゃ) is to copy and 真 (しん) is truth: a photograph is a "copy of the truth".'
      ),
      b(
        'Chụp ảnh là 写真を撮ります (しゃしんをとります). Hai chữ 旅行 (りょこう) chỉ cần đọc được, chưa cần viết 旅.',
        'To take a photo is 写真を撮ります (しゃしんをとります). You only need to read 旅行 (りょこう). You do not have to write 旅 yet.'
      )
    ]
  },
  {
    words: [words.paper, words.letter],
    notes: [
      b(
        'Chữ 紙 đứng một mình đọc là かみ. Đứng sau 手, âm đầu か đổi thành が: 手紙 (てがみ), giống かわ thành がわ trong 中川 (Bài 1).',
        'On its own 紙 is read かみ. After 手 the first sound か changes to が: 手紙 (てがみ), just as かわ becomes がわ in 中川 (Unit 1).'
      ),
      b(
        '手 là tay, 紙 là giấy: tờ giấy viết tay chính là lá thư.',
        '手 is hand and 紙 is paper: a paper written by hand is a letter.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: nửa bên phải của 酒 giống chữ 四 (bốn, Bài 2), nhưng có một nét ngang trên đầu và thêm một nét ngang ở trong.',
    'Easy to mix up: the right half of 酒 looks like 四 (four, Unit 2), but it has a line on top and one more line inside.'
  ),
  b(
    '真, 員 (nhân viên, Bài 3) và 買 (mua, Bài 9) đều có phần giống 目 ở giữa và hai nét ngắn ở dưới. Phía trên 真 là 十, và giữa 目 với hai nét ngắn còn một nét ngang dài.',
    '真, 員 (staff member, Unit 3) and 買 (buy, Unit 9) all have a part like 目 in the middle and two short strokes below. 真 has 十 on top, and a long line between 目 and the two strokes.'
  ),
  b(
    '写 và 学 (học, Bài 3): 写 không có ba nét ngắn trên mái, và phần dưới giống số 5 với một nét ngang dài.',
    '写 and 学 (study, Unit 3): 写 has no three short strokes above its cover, and its lower part looks like the digit 5 with a long line.'
  ),
  b(
    'Phần dưới của 茶 gần giống chữ 木 (cây, Bài 1), nhưng hai nét hai bên của 茶 ngắn và không chạm vào nét dọc.',
    'The lower part of 茶 is close to 木 (tree, Unit 1), but the two side strokes of 茶 are short and do not touch the vertical line.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マイ'),
      ja: '__お{茶|ちゃ}__はいかがですか？',
      meaning: b('Anh dùng trà nhé?', 'Would you like some tea?')
    },
    {
      speaker: person('アレックス'),
      ja: 'ありがとうございます。いただきます。',
      meaning: b('Cảm ơn chị. Cho tôi xin ạ.', "Thank you. I'll have some.")
    }
  ],
  [
    {
      ja: '{父|ちち}は__{日|に}{本|ほん}のお{酒|さけ}__が{好|す}きです。{母|はは}は__お{酒|さけ}__を{全|ぜん}{然|ぜん}{飲|の}みません。',
      meaning: b(
        'Bố tôi thích rượu Nhật Bản. Mẹ tôi thì hoàn toàn không uống rượu.',
        "My father likes Japanese alcohol. My mother doesn't drink at all."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'それは{何|なん}の__{写|しゃ}{真|しん}__ですか？',
      meaning: b('Đó là ảnh gì thế?', 'What is that a photo of?')
    },
    {
      speaker: person('山田'),
      ja: '__{旅|りょ}{行|こう}の{写|しゃ}{真|しん}__です。{去|きょ}{年|ねん}、{家|か}{族|ぞく}と{京|きょう}{都|と}へ{行|い}きました。',
      meaning: b(
        'Ảnh du lịch đấy. Năm ngoái tôi đi Kyoto với gia đình.',
        "It's from a trip. Last year I went to Kyoto with my family."
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'すみません、__{紙|かみ}__はどこにありますか？',
      meaning: b('Xin lỗi, giấy ở đâu ạ?', 'Excuse me, where is the paper?')
    },
    {
      speaker: person('ミラー'),
      ja: 'あの{棚|たな}の{上|うえ}にあります。',
      meaning: b('Ở trên cái kệ kia.', "It's on that shelf over there.")
    }
  ],
  [
    {
      ja: '{国|くに}の{友|とも}{達|だち}に__{手|て}{紙|がみ}__を{書|か}きました。{子|こ}どもの__{写|しゃ}{真|しん}__も{送|おく}りました。',
      meaning: b(
        'Tôi đã viết thư cho một người bạn ở quê. Tôi còn gửi cả ảnh của con tôi nữa.',
        'I wrote a letter to a friend back home. I also sent a photo of my child.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Phim', 'Movies'),
    words: [words.movie, words.americanMovie],
    notes: [
      b(
        '映 (えい) là chiếu hình lên, 画 (が) là tranh, hình vẽ: phim là "tranh được chiếu lên". Tên nước đứng ngay trước 映画 được: アメリカ映画. Nói アメリカの映画 cũng đúng.',
        '映 (えい) is to project and 画 (が) is a picture: a movie is a "projected picture". The name of a country can go right before 映画: アメリカ映画. アメリカの映画 is also correct.'
      )
    ]
  },
  {
    title: b('Cửa hàng, quán', 'Shops'),
    words: [words.shop, words.expensiveShop, words.cheapShop, words.cafe],
    notes: [
      b(
        'Chữ 店 đứng một mình đọc là みせ, dùng cho cả cửa hàng lẫn quán ăn. Ghép với chữ khác nó đọc là てん: 喫茶店 (きっさてん).',
        'On its own 店 is read みせ, and it covers both shops and places to eat. Joined to other kanji it is てん: 喫茶店 (きっさてん).'
      ),
      b(
        'Trong 喫茶店, chữ 茶 đọc là さ, không phải ちゃ. Hãy nhớ cả từ. Chữ 喫 (きっ) chỉ cần đọc được, chưa cần viết.',
        'In 喫茶店, 茶 is read さ, not ちゃ. Learn it as a whole word. You only need to read 喫 (きっ), not write it yet.'
      )
    ]
  },
  {
    title: b('Các thứ tiếng', 'Languages'),
    words: [words.english, words.chinese, words.japanese],
    notes: [
      b(
        'Tên nước thêm 語 (ご) thì thành tên thứ tiếng: 中国 (Trung Quốc) thành 中国語. Riêng tiếng Anh là 英語, không ghép với tên nước イギリス.',
        'A country plus 語 (ご) is its language: 中国 (China) becomes 中国語. English is the exception: it is 英語, not built on イギリス (the UK).'
      )
    ]
  }
];

const languageTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: người nước nào, tiếng nước nào', 'Summary: people and languages'),
  columns: [b('Nước', 'Country'), b('Người', 'People'), b('Tiếng nói', 'Language')],
  rows: [
    [
      b('Nhật Bản', 'Japan'),
      { ja: '{日|に}{本|ほん}{人|じん}' },
      { ja: '{日|に}{本|ほん}{語|ご}' }
    ],
    [
      b('Trung Quốc', 'China'),
      { ja: '{中|ちゅう}{国|ごく}{人|じん}' },
      { ja: '{中|ちゅう}{国|ごく}{語|ご}' }
    ],
    [b('Việt Nam', 'Vietnam'), { ja: 'ベトナム{人|じん}' }, { ja: 'ベトナム{語|ご}' }],
    [b('Anh', 'UK'), { ja: 'イギリス{人|じん}' }, { ja: '{英|えい}{語|ご}' }]
  ],
  notes: [
    b(
      '人 (じん, Bài 3) chỉ người, 語 (ご) chỉ tiếng nói.',
      '人 (じん, Unit 3) is for people and 語 (ご) is for languages.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 映 và 英 có cùng phần 央 và cùng đọc là えい. 映 có 日 ở bên trái, dùng trong 映画. 英 có ⺾ ở trên, dùng trong 英語.',
    'Easy to mix up: 映 and 英 share the part 央 and are both read えい. 映 has 日 on the left and is used in 映画. 英 has ⺾ on top and is used in 英語.'
  ),
  b(
    '英 và 茶 (phần 10-A) đều có ⺾ ở trên. Dưới đó 英 có một khung với hai chân dài, còn 茶 có mái nhọn.',
    '英 and 茶 (section 10-A) both have ⺾ on top. Under it 英 has a frame with two long legs, while 茶 has a pointed roof.'
  ),
  b(
    '語, 話 và 読 (Bài 9) đều có 言 ở bên trái. Bên phải 語 là 五 (năm) nằm trên 口, và 語 cũng đọc là ご như 五.',
    '語, 話 and 読 (Unit 9) all have 言 on the left. The right side of 語 is 五 (five) over 口, and 語 is read ご, just like 五.'
  ),
  b(
    '画 và 田 (ruộng, Bài 1): giữa 画 có phần giống 田, nhưng nét dọc của nó nối lên nét ngang trên đầu, và bên ngoài có khung hở phía trên.',
    '画 and 田 (rice field, Unit 1): the middle of 画 looks like 田, but its vertical line runs up to the line on top, and an open frame holds it from below.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('ユキ'),
      ja: '{土|ど}{曜|よう}{日|び}、いっしょに__{映|えい}{画|が}__を{見|み}ませんか？',
      meaning: b(
        'Thứ bảy bạn đi xem phim với tôi nhé?',
        'Would you like to see a movie with me on Saturday?'
      )
    },
    {
      speaker: person('ケン'),
      ja: 'いいですね。{何|なん}の__{映|えい}{画|が}__ですか？',
      meaning: b('Hay đấy. Phim gì thế?', 'Sounds good. What kind of movie is it?')
    },
    {
      speaker: person('ユキ'),
      ja: '__アメリカ{映|えい}{画|が}__です。とてもおもしろいですよ。',
      meaning: b('Phim Mỹ. Hay lắm đấy.', "It's an American movie. It's really good.")
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{駅|えき}の{前|まえ}の__{店|みせ}__はどうですか？',
      meaning: b('Quán ở trước ga thế nào?', 'How is the place in front of the station?')
    },
    {
      speaker: person('ミラー'),
      ja: '__{安|やす}い{店|みせ}__ですが、{料|りょう}{理|り}はとてもおいしいです。',
      meaning: b(
        'Quán đó rẻ, nhưng món ăn rất ngon.',
        "It's a cheap place, but the food is very good."
      )
    }
  ],
  [
    {
      ja: 'わたしは__{英|えい}{語|ご}__が{少|すこ}しわかりますが、__{中|ちゅう}{国|ごく}{語|ご}__は{全|ぜん}{然|ぜん}わかりません。',
      meaning: b(
        'Tôi hiểu một chút tiếng Anh, nhưng hoàn toàn không hiểu tiếng Trung Quốc.',
        "I understand a little English, but I don't understand Chinese at all."
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'どうして__{日|に}{本|ほん}{語|ご}__を{勉|べん}{強|きょう}しますか？',
      meaning: b('Tại sao anh học tiếng Nhật?', 'Why do you study Japanese?')
    },
    {
      speaker: person('アレックス'),
      ja: '{日|に}{本|ほん}の__{映|えい}{画|が}__が{好|す}きですから。',
      meaning: b('Vì tôi thích phim Nhật.', 'Because I like Japanese movies.')
    }
  ],
  [
    {
      ja: '{会|かい}{社|しゃ}の{隣|となり}に__{喫|きっ}{茶|さ}{店|てん}__があります。{昼|ひる}{休|やす}みにそこで__お{茶|ちゃ}__を{飲|の}みます。',
      meaning: b(
        'Bên cạnh công ty có một quán cà phê. Giờ nghỉ trưa tôi uống trà ở đó.',
        'There is a coffee shop next to my company. I have tea there during my lunch break.'
      )
    }
  ],
  [
    {
      ja: '{姉|あね}は__{英|えい}{語|ご}__の{教|きょう}{師|し}です。{学|がっ}{校|こう}で{子|こ}どもに__{英|えい}{語|ご}__を{教|おし}えます。',
      meaning: b(
        'Chị gái tôi là giáo viên tiếng Anh. Chị ấy dạy tiếng Anh cho trẻ em ở trường.',
        'My older sister is an English teacher. She teaches English to children at a school.'
      )
    }
  ]
];

const nounQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{晩|ばん}、（　　）を{飲|の}みます。',
    choices: ['写真', 'お酒', '手紙'],
    answer: 'お酒',
    word: words.alcohol,
    why: b('Buổi tối tôi uống rượu.', 'I drink alcohol in the evening.')
  },
  {
    ja: 'カメラで（　　）を{撮|と}ります。',
    choices: ['英語', '紙', '写真'],
    answer: '写真',
    word: words.photo,
    why: b('Tôi chụp ảnh bằng máy ảnh.', 'I take a photo with a camera.')
  },
  {
    ja: 'あの（　　）で{靴|くつ}を{買|か}いました。',
    choices: ['店', '紙', '映画'],
    answer: '店',
    word: words.shop,
    why: b('Tôi đã mua giày ở cửa hàng kia.', 'I bought shoes at that shop over there.')
  },
  {
    ja: '{友|とも}{達|だち}とアメリカの（　　）を{見|み}ました。',
    choices: ['英語', '映画', 'お茶'],
    answer: '映画',
    word: words.movie,
    why: b('Tôi đã xem phim Mỹ với bạn bè.', 'I watched an American movie with friends.')
  },
  {
    ja: 'この（　　）に{名|な}{前|まえ}を{書|か}きます。',
    choices: ['紙', 'お茶', '映画'],
    answer: '紙',
    word: words.paper,
    why: b('Tôi viết tên lên tờ giấy này.', 'I write my name on this paper.')
  },
  {
    ja: '{父|ちち}と{母|はは}に（　　）を{書|か}きます。',
    choices: ['お茶', '店', '手紙'],
    answer: '手紙',
    word: words.letter,
    why: b('Tôi viết thư cho bố mẹ.', 'I write a letter to my father and mother.')
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '__手紙__',
    choices: ['てかみ', 'てがみ', 'しゅし'],
    answer: 'てがみ',
    word: words.letter,
    why: b('Đứng sau 手, かみ đổi thành がみ.', 'After 手, かみ changes to がみ.')
  },
  {
    ja: '__喫茶店__',
    choices: ['きっちゃてん', 'きっさみせ', 'きっさてん'],
    answer: 'きっさてん',
    word: words.cafe,
    why: b(
      'Trong từ này 茶 đọc là さ, 店 đọc là てん.',
      'In this word 茶 is read さ and 店 is read てん.'
    )
  },
  {
    ja: '__店__',
    choices: ['みせ', 'てん', 'うち'],
    answer: 'みせ',
    word: words.shop,
    why: b('店 đứng một mình đọc là みせ.', 'On its own 店 is read みせ.')
  },
  {
    ja: '__英語__',
    choices: ['えいが', 'えいご', 'ええご'],
    answer: 'えいご',
    word: words.english,
    why: b('語 đọc là ご. えいが là 映画 (phim).', '語 is read ご. えいが is 映画 (movie).')
  },
  {
    ja: '__中国語__',
    choices: ['ちゅうごくご', 'ちゅうこくご', 'なかくにご'],
    answer: 'ちゅうごくご',
    word: words.chinese,
    why: b(
      '中国 đọc là ちゅうごく (Bài 3), thêm 語 (ご).',
      '中国 is ちゅうごく (Unit 3), plus 語 (ご).'
    )
  },
  {
    ja: '__写真__',
    choices: ['しんしゃ', 'しゃじん', 'しゃしん'],
    answer: 'しゃしん',
    word: words.photo,
    why: b('写 đọc là しゃ, 真 đọc là しん.', '写 is しゃ and 真 is しん.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'テーブルの{上|うえ}に__紙__があります。',
    meaning: b('Trên bàn có giấy.', 'There is paper on the table.'),
    choices: ['がみ', 'かみ', 'し'],
    answer: 'かみ',
    word: words.paper
  },
  {
    ja: 'わたしは__日本語__の{辞|じ}{書|しょ}を{買|か}いました。',
    meaning: b('Tôi đã mua một cuốn từ điển tiếng Nhật.', 'I bought a Japanese dictionary.'),
    choices: ['にほんご', 'にほんわ', 'にちほんご'],
    answer: 'にほんご',
    word: words.japanese
  },
  {
    ja: '{朝|あさ}、__お茶__を{飲|の}みます。',
    meaning: b('Buổi sáng tôi uống trà.', 'I drink tea in the morning.'),
    choices: ['おさ', 'おさけ', 'おちゃ'],
    answer: 'おちゃ',
    word: words.tea
  },
  {
    ja: '{田|た}{中|なか}さんに__電話__をかけます。',
    meaning: b('Tôi gọi điện cho anh Tanaka.', 'I call Mr. Tanaka.'),
    choices: ['でんご', 'でんわ', 'てんわ'],
    answer: 'でんわ',
    word: w('{電|でん}{話|わ}', 'điện thoại', 'telephone')
  },
  {
    ja: 'クリスマスに{祖|そ}{母|ぼ}に__手紙__をもらいました。',
    meaning: b(
      'Giáng sinh tôi nhận được thư của bà tôi.',
      'At Christmas I got a letter from my grandmother.'
    ),
    choices: ['てがみ', 'てかみ', 'しゅがみ'],
    answer: 'てがみ',
    word: words.letter
  },
  {
    ja: '{駅|えき}の{近|ちか}くに__喫茶店__があります。',
    meaning: b('Gần ga có một quán cà phê.', 'There is a coffee shop near the station.'),
    choices: ['きっちゃてん', 'きつさてん', 'きっさてん'],
    answer: 'きっさてん',
    word: words.cafe
  },
  {
    ja: '{山|やま}{田|だ}{先|せん}{生|せい}は__日本人__です。',
    meaning: b('Thầy Yamada là người Nhật.', 'Mr. Yamada, the teacher, is Japanese.'),
    choices: ['にほんにん', 'にほんじん', 'にほんひと'],
    answer: 'にほんじん',
    word: w('{日|に}{本|ほん}{人|じん}', 'người Nhật', 'Japanese person')
  },
  {
    ja: 'コーヒーじゃありません。__紅茶__です。',
    meaning: b('Không phải cà phê. Là trà đen.', "It isn't coffee. It's black tea."),
    choices: ['こうちゃ', 'こうさ', 'こちゃ'],
    answer: 'こうちゃ',
    word: words.blackTea
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'さけ',
    after: '',
    choices: ['水', '四', '酒', '西'],
    answer: '酒',
    word: w('{酒|さけ}', 'rượu, rượu gạo Nhật Bản', 'alcohol, sake (Japanese rice wine)')
  },
  {
    reading: 'えい',
    after: '{画|が}',
    choices: ['映', '英', '晩', '時'],
    answer: '映',
    word: words.movie
  },
  {
    reading: 'みせ',
    after: '',
    choices: ['右', '店', '画', '友'],
    answer: '店',
    word: words.shop
  },
  {
    reading: 'えい',
    after: '{語|ご}',
    choices: ['茶', '映', '今', '英'],
    answer: '英',
    word: words.english
  },
  {
    reading: 'しゃしん',
    after: '',
    choices: ['真写', '写員', '写真', '学真'],
    answer: '写真',
    word: words.photo
  },
  {
    reading: 'ちゅうごくご',
    after: '',
    choices: ['中国語', '中国話', '中国人', '国中語'],
    answer: '中国語',
    word: words.chinese
  }
];

const meaningChoice = {
  tea: b('trà', 'tea'),
  alcohol: b('rượu', 'alcohol'),
  copy: b('sao chép, chụp ảnh', 'copy, take a photo'),
  truth: b('sự thật', 'truth'),
  paper: b('giấy', 'paper'),
  project: b('chiếu (hình lên màn ảnh)', 'show on a screen'),
  picture: b('tranh, hình vẽ', 'picture, drawing'),
  shop: b('cửa hàng, quán', 'shop'),
  england: b('nước Anh, tiếng Anh', 'England, English'),
  language: b('tiếng nói, ngôn ngữ', 'language'),
  four: b('bốn', 'four'),
  talk: b('nói chuyện', 'talk'),
  field: b('ruộng', 'rice field'),
  staff: b('nhân viên', 'staff'),
  tree: b('cây', 'tree')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '酒',
    choices: [meaningChoice.four, meaningChoice.tea, meaningChoice.alcohol, meaningChoice.paper],
    answer: meaningChoice.alcohol,
    word: words.alcohol
  },
  {
    kanji: '語',
    choices: [
      meaningChoice.language,
      meaningChoice.england,
      meaningChoice.four,
      meaningChoice.shop
    ],
    answer: meaningChoice.language,
    word: words.japanese
  },
  {
    kanji: '真',
    choices: [meaningChoice.staff, meaningChoice.truth, meaningChoice.picture, meaningChoice.tree],
    answer: meaningChoice.truth,
    word: words.photo
  },
  {
    kanji: '茶',
    choices: [meaningChoice.tree, meaningChoice.alcohol, meaningChoice.england, meaningChoice.tea],
    answer: meaningChoice.tea,
    word: words.tea
  },
  {
    kanji: '映',
    choices: [meaningChoice.shop, meaningChoice.england, meaningChoice.project, meaningChoice.talk],
    answer: meaningChoice.project,
    word: words.movie
  },
  {
    kanji: '紙',
    choices: [meaningChoice.tea, meaningChoice.paper, meaningChoice.language, meaningChoice.truth],
    answer: meaningChoice.paper,
    word: words.letter
  },
  {
    kanji: '画',
    choices: [
      meaningChoice.picture,
      meaningChoice.field,
      meaningChoice.language,
      meaningChoice.shop
    ],
    answer: meaningChoice.picture,
    word: words.movie
  },
  {
    kanji: '英',
    choices: [meaningChoice.project, meaningChoice.tea, meaningChoice.talk, meaningChoice.england],
    answer: meaningChoice.england,
    word: words.english
  },
  {
    kanji: '店',
    choices: [meaningChoice.paper, meaningChoice.shop, meaningChoice.field, meaningChoice.staff],
    answer: meaningChoice.shop,
    word: words.shop
  },
  {
    kanji: '写',
    choices: [meaningChoice.alcohol, meaningChoice.four, meaningChoice.copy, meaningChoice.truth],
    answer: meaningChoice.copy,
    word: words.tripPhoto
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '茶',
    hanViet: 'TRÀ',
    meanings: [meaningChoice.tea],
    kun: [],
    on: ['ちゃ', 'さ'],
    words: [words.tea, words.blackTea, words.cafe],
    note: b(
      'Trong các từ của bài, chữ 茶 chỉ đọc là さ ở từ 喫茶店.',
      'In the words of this unit, 茶 is read さ only in 喫茶店.'
    )
  },
  {
    char: '酒',
    hanViet: 'TỬU',
    meanings: [meaningChoice.alcohol],
    kun: ['さけ'],
    on: [],
    words: [words.alcohol, words.japaneseAlcohol]
  },
  {
    char: '写',
    hanViet: 'TẢ',
    meanings: [meaningChoice.copy],
    kun: [],
    on: ['しゃ'],
    words: [words.photo, words.tripPhoto]
  },
  {
    char: '真',
    hanViet: 'CHÂN',
    meanings: [meaningChoice.truth],
    kun: [],
    on: ['しん'],
    words: [words.photo]
  },
  {
    char: '紙',
    hanViet: 'CHỈ',
    meanings: [meaningChoice.paper],
    kun: ['かみ', 'がみ'],
    on: [],
    words: [words.paper, words.letter]
  },
  {
    char: '映',
    hanViet: 'ÁNH',
    meanings: [meaningChoice.project],
    kun: [],
    on: ['えい'],
    words: [words.movie, words.americanMovie],
    extraWords: [w('{映|えい}{画|が}{館|かん}', 'rạp chiếu phim', 'movie theater')]
  },
  {
    char: '画',
    hanViet: 'HỌA, HOẠCH',
    meanings: [meaningChoice.picture],
    kun: [],
    on: ['が'],
    words: [words.movie]
  },
  {
    char: '店',
    hanViet: 'ĐIẾM',
    meanings: [meaningChoice.shop],
    kun: ['みせ'],
    on: ['てん'],
    words: [words.shop, words.cheapShop, words.cafe]
  },
  {
    char: '英',
    hanViet: 'ANH',
    meanings: [meaningChoice.england],
    kun: [],
    on: ['えい'],
    words: [words.english]
  },
  {
    char: '語',
    hanViet: 'NGỮ',
    meanings: [meaningChoice.language],
    kun: [],
    on: ['ご'],
    words: [words.english, words.chinese, words.japanese],
    extraWords: [words.foreignLanguage]
  }
];

const unit10Content: Unit10Content<Bilingual> = {
  picture: {
    caption: b('Sáu biển hiệu trên một con phố', 'Six signs on a street'),
    note: b(
      'Ở Nhật, biển hiệu thường chỉ ghi thứ được bán hoặc dạy ở đó, bằng một, hai chữ kanji. Đọc được 酒 là biết đó là tiệm rượu, đọc được 写真 là biết đó là tiệm chụp ảnh.',
      'In Japan a sign often just says what is sold or taught there, in one or two kanji. If you can read 酒 you know it is a liquor store, and 写真 tells you it is a photo studio.'
    ),
    shops
  },
  partA: {
    kanji: '茶酒写真紙',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '映画店英語',
    groups: groupsB,
    tables: [languageTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Từ này đọc thế nào?', 'How is this word read?'),
      hint: taskHint(
        'Chọn cách đọc của cả từ. Cẩn thận với các chữ có hai cách đọc.',
        'Choose the reading of the whole word. Watch out for kanji with two readings.',
        '10-A',
        '10-B'
      ),
      questions: readingQuestions
    },
    {
      title: b('Từ nào hợp với câu?', 'Which word fits the sentence?'),
      hint: taskHint('Chọn từ cho chỗ trống.', 'Choose the word for the blank.', '10-A', '10-B'),
      questions: nounQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit10Content(locale: Locale): Unit10Content {
  return unitContentIn(unit10Content, locale);
}
