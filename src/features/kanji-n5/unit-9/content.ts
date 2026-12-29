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

/** Unit 9: what we do every day. Written for this page only. */

/** One moment of the day in the opening picture, named after its drawing. */
export type DayMoment<T = string> = {
  scene: 'getUp' | 'read' | 'listen' | 'write' | 'meet' | 'buy' | 'goHome' | 'phone' | 'watch';
  word: string;
  meaning: T;
};

export type Unit9Picture<T = string> = {
  caption: T;
  note: T;
  moments: DayMoment<T>[];
};

export type Unit9Content<T = string> = UnitContent<T> & { picture: Unit9Picture<T> };

const words = {
  write: w('{書|か}きます', 'viết', 'to write'),
  writeLetter: w('{手|て}{紙|がみ}を{書|か}きます', 'viết thư', 'to write a letter'),
  library: w('{図|と}{書|しょ}{館|かん}', 'thư viện', 'library'),
  wayOfWriting: w('{書|か}き{方|かた}', 'cách viết', 'way of writing, how to write'),
  read: w('{読|よ}みます', 'đọc', 'to read'),
  wayOfReading: w('{読|よ}み{方|かた}', 'cách đọc', 'way of reading, how to read'),
  listen: w('{聞|き}きます', 'nghe', 'to listen, hear'),
  newspaper: w('{新|しん}{聞|ぶん}', 'tờ báo', 'newspaper'),
  see: w('{見|み}ます', 'nhìn, xem', 'to look at, see, watch'),
  phone: w('{電|でん}{話|わ}', 'điện thoại', 'telephone'),
  makeCall: w('{電|でん}{話|わ}をかけます', 'gọi điện thoại', 'to make a phone call'),
  buy: w('{買|か}います', 'mua', 'to buy'),
  getUp: w('{起|お}きます', 'dậy, thức dậy', 'to get up, wake up'),
  goBack: w(
    '{帰|かえ}ります',
    'về (nhà, nước, ...)',
    'to go back, return (home, to your country, ...)'
  ),
  friend: w('{友|とも}{達|だち}', 'bạn bè, người bạn', 'friend'),
  universityFriend: w(
    '{大|だい}{学|がく}の{友|とも}{達|だち}',
    'bạn ở trường đại học',
    'friend from university'
  ),
  meet: w('{会|あ}います', 'gặp (ai đó)', 'to meet (someone)'),
  sometimes: w('{時|とき}{々|どき}', 'thỉnh thoảng', 'sometimes'),
  blossomViewing: w('お{花|はな}{見|み}', 'buổi ngắm hoa anh đào', 'cherry blossom viewing')
};

const moments: DayMoment<Bilingual>[] = [
  {
    scene: 'getUp',
    word: '{起|お}きます',
    meaning: b('thức dậy', 'get up')
  },
  {
    scene: 'read',
    word: '{読|よ}みます',
    meaning: b('đọc báo', 'read the newspaper')
  },
  {
    scene: 'listen',
    word: '{聞|き}きます',
    meaning: b('nghe nhạc', 'listen to music')
  },
  {
    scene: 'write',
    word: '{書|か}きます',
    meaning: b('viết báo cáo', 'write a report')
  },
  {
    scene: 'meet',
    word: '{会|あ}います',
    meaning: b('gặp một người bạn', 'meet a friend')
  },
  {
    scene: 'buy',
    word: '{買|か}います',
    meaning: b('mua bánh mì', 'buy bread')
  },
  {
    scene: 'goHome',
    word: '{帰|かえ}ります',
    meaning: b('về nhà', 'go home')
  },
  {
    scene: 'phone',
    word: '{電|でん}{話|わ}',
    meaning: b('điện thoại', 'telephone')
  },
  {
    scene: 'watch',
    word: '{見|み}ます',
    meaning: b('xem tivi', 'watch TV')
  }
];

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Viết', 'Writing'),
    words: [words.write, words.writeLetter, words.wayOfWriting, words.library],
    notes: [
      b(
        'Trong động từ, chữ 書 đọc là か, phần còn lại viết bằng hiragana. Trong 図書館 (としょかん) nó đọc là しょ và chỉ sách vở, giống chữ "thư" trong "thư viện".',
        'In the verb, 書 is read か and the rest is written in hiragana. In 図書館 (としょかん) it is read しょ and stands for books, the things people write.'
      ),
      b(
        'Chữ 紙 (かみ, trong 手紙 đọc là がみ) và hai chữ 図, 館 chỉ cần đọc được, chưa cần viết.',
        'You only need to read 紙 (かみ, but がみ in 手紙), 図 and 館, not write them yet.'
      )
    ]
  },
  {
    title: b('Đọc', 'Reading'),
    words: [words.read, words.wayOfReading],
    notes: [
      b(
        '読み方 và 書き方 chính là hai tiêu đề có ở mọi bài. Bỏ ます, thêm 方 (かた) thì được từ chỉ cách làm: 読みます thành 読み方.',
        '読み方 and 書き方 are the two headings you see in every unit. Drop ます and add 方 (かた) to say how something is done: 読みます becomes 読み方.'
      )
    ]
  },
  {
    title: b('Nghe và xem', 'Listening and watching'),
    words: [words.listen, words.newspaper, words.see],
    notes: [
      b(
        'Chữ 聞 đọc là き trong 聞きます, đọc là ぶん trong 新聞. Chữ 新 (Bài 6) là mới, nên 新聞 là những điều mới nghe được, tức tờ báo.',
        '聞 is read き in 聞きます and ぶん in 新聞. Since 新 (Unit 6) means new, 新聞 is literally "newly heard", a newspaper.'
      ),
      b(
        'Tiếng Nhật chỉ dùng một từ 見ます cho cả nhìn và xem: テレビを見ます (xem tivi), 花を見ます (はなをみます, ngắm hoa).',
        'Japanese uses the one word 見ます for looking, seeing and watching: テレビを見ます (watch TV), 花を見ます (はなをみます, look at flowers).'
      )
    ]
  },
  {
    title: b('Điện thoại', 'Telephone'),
    words: [words.phone, words.makeCall],
    notes: [
      b(
        'Chữ 話 (わ) là nói chuyện, 電 (Bài 5) là điện: nói chuyện qua đường điện là 電話.',
        '話 (わ) is talking and 電 (Unit 5) is electricity: talking by electricity is 電話.'
      ),
      b(
        'Động từ かけます trong 電話をかけます viết bằng hiragana. Người nhận điện thoại đi với に: 母に電話をかけます (gọi điện cho mẹ).',
        'The verb かけます in 電話をかけます is written in hiragana. The person you call takes に: 母に電話をかけます (call my mother).'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 聞 và 間 (Bài 8) đều có cánh cổng 門 bao ngoài. Bên trong 聞 là 耳 (cái tai), vì nghe bằng tai. Bên trong 間 là 日.',
    'Easy to mix up: 聞 and 間 (Unit 8) both have the gate 門 around them. Inside 聞 is 耳 (an ear), since you listen with your ears. Inside 間 is 日.'
  ),
  b(
    '読 và 話 đều có 言 (lời nói) ở bên trái, chữ 語 trong 日本語 cũng vậy. Bên phải 読 có hai chân ở dưới, bên phải 話 có ô vuông 口 ở dưới.',
    '読 and 話 both have 言 (words) on the left, and so does 語 in 日本語. The right side of 読 ends in two legs, that of 話 in a box 口.'
  ),
  b(
    '書 và 昼 (buổi trưa, Bài 4) đều có 日 ở phần dưới. 書 có nhiều nét ngang với một nét dọc xuyên qua ở trên, và không có nét ngang dài ở dưới cùng.',
    '書 and 昼 (noon, Unit 4) both have 日 in the lower half. 書 has many horizontal lines with a vertical one through them on top, and no long line at the very bottom.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{山|やま}{田|だ}{先|せん}{生|せい}は{毎|まい}{朝|あさ}、__{新|しん}{聞|ぶん}__を__{読|よ}みます__。それから、{学|がっ}{校|こう}へ{行|い}きます。',
      meaning: b(
        'Mỗi sáng thầy Yamada đọc báo, rồi đi đến trường.',
        'Every morning Mr. Yamada reads the newspaper. Then he goes to school.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{晩|ばん}、テレビを__{見|み}ます__か？',
      meaning: b('Buổi tối anh có xem tivi không?', 'Do you watch TV in the evening?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、あまり__{見|み}ません__。{音|おん}{楽|がく}を__{聞|き}きます__。',
      meaning: b('Không, tôi ít xem lắm. Tôi nghe nhạc.', 'No, not much. I listen to music.')
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: 'いつもどこでレポートを__{書|か}きます__か？',
      meaning: b('Bạn thường viết báo cáo ở đâu?', 'Where do you usually write your reports?')
    },
    {
      speaker: person('トム'),
      ja: '__{図|と}{書|しょ}{館|かん}__で__{書|か}きます__。とても{静|しず}かですから。',
      meaning: b(
        'Tôi viết ở thư viện, vì ở đó rất yên tĩnh.',
        "I write them at the library, because it's very quiet."
      )
    }
  ],
  [
    {
      ja: 'わたしは{毎|まい}{月|つき}、{国|くに}の{母|はは}に__{手|て}{紙|がみ}を{書|か}きます__。{母|はは}はメールが{好|す}きじゃありませんから。',
      meaning: b(
        'Tháng nào tôi cũng viết thư cho mẹ ở quê, vì mẹ tôi không thích email.',
        "Every month I write a letter to my mother back home, because she doesn't like email."
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'もう{田|た}{中|なか}さんに__{電|でん}{話|わ}をかけました__か？',
      meaning: b('Anh đã gọi điện cho anh Tanaka chưa?', 'Have you called Mr. Tanaka yet?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、まだです。これからかけます。',
      meaning: b('Chưa. Bây giờ tôi gọi đây.', "No, not yet. I'm going to call him now.")
    }
  ],
  [
    {
      ja: '{日|にち}{曜|よう}{日|び}、{美|び}{術|じゅつ}{館|かん}で{絵|え}を__{見|み}ました__。きれいな{絵|え}がたくさんありました。',
      meaning: b(
        'Chủ nhật tôi đã xem tranh ở bảo tàng mỹ thuật. Ở đó có nhiều bức tranh đẹp.',
        'On Sunday I looked at the paintings in the art museum. There were many beautiful ones.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Mua, thức dậy, đi về', 'Buying, getting up, going home'),
    words: [words.buy, words.getUp, words.goBack],
    notes: [
      b(
        'Phần dưới của 買 là chữ 貝 (con sò). Ngày xưa vỏ sò được dùng làm tiền, nên nhiều chữ về tiền bạc có 貝.',
        'The lower part of 買 is 貝 (shellfish). Shells were once used as money, so many kanji about money contain 貝.'
      ),
      b(
        'Đọc kĩ phần hiragana: 買います là かいます, còn 書きます (phần 9-A) là かきます. 起きます là おきます, còn 聞きます là ききます.',
        'Read the hiragana carefully: 買います is かいます, while 書きます (section 9-A) is かきます. 起きます is おきます, while 聞きます is ききます.'
      ),
      b(
        '帰ります chỉ dùng khi về nơi của mình: nhà mình, nước mình. Còn 行きます là đi đến một nơi khác.',
        '帰ります is only for going back to your own place: your home, your country. Going anywhere else is 行きます.'
      )
    ]
  },
  {
    title: b('Bạn bè', 'Friends'),
    words: [words.friend, words.universityFriend],
    notes: [
      b(
        'Chữ 友 (とも) là bạn. Chữ 達 chỉ nhiều người, nhưng 友達 dùng được cho cả một người bạn. Ở đây 達 đọc là だち.',
        '友 (とも) is a friend. 達 marks more than one person, but 友達 is used for a single friend too. Here 達 is read だち.'
      )
    ]
  },
  {
    title: b('Chữ đã học, cách đọc mới', 'Kanji you know, new readings'),
    words: [words.meet, words.sometimes],
    notes: [
      b(
        'Chữ 会 đọc là かい trong 会社 (Bài 3), nhưng đọc là あ trong 会います. Người mình gặp đi với に: 友達に会います.',
        '会 is read かい in 会社 (Unit 3) but あ in 会います. The person you meet takes に: 友達に会います.'
      ),
      b(
        'Chữ 時 đọc là じ khi nói giờ (Bài 4), nhưng đọc là とき trong 時々. Dấu 々 nghĩa là lặp lại chữ đứng trước. Âm とき thứ hai đổi thành どき: ときどき.',
        '時 is read じ when you tell the time (Unit 4), but とき in 時々. The mark 々 repeats the kanji before it. The second とき changes to どき: ときどき.'
      )
    ]
  }
];

const particleTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: động từ đi với を, に, へ', 'Summary: verbs with を, に and へ'),
  columns: [b('Trợ từ', 'Particle'), b('Ví dụ', 'Examples')],
  rows: [
    [
      b('を: vật mình đọc, nghe, mua, ...', 'を: the thing you read, hear, buy, ...'),
      {
        ja: '{本|ほん}を{読|よ}みます、ラジオを{聞|き}きます、パンを{買|か}います'
      }
    ],
    [
      b('に: người mình gặp, gọi, viết thư cho', 'に: the person you meet, call or write to'),
      {
        ja: '{友|とも}{達|だち}に{会|あ}います、{母|はは}に{電|でん}{話|わ}をかけます'
      }
    ],
    [b('に: giờ giấc', 'に: a time'), { ja: '{６|ろく}{時|じ}に{起|お}きます' }],
    [b('へ: nơi đi về', 'へ: the place you go back to'), { ja: 'うちへ{帰|かえ}ります' }]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 買 và 員 (nhân viên, Bài 3) đều có 貝 ở dưới. Phía trên 買 là 罒 có bốn cạnh và hai nét dọc bên trong, phía trên 員 là ô vuông nhỏ 口.',
    'Easy to mix up: 買 and 員 (staff member, Unit 3) both have 貝 at the bottom. On top, 買 has 罒, a wide box with two lines inside, while 員 has the small box 口.'
  ),
  b(
    '買 và 見 (phần 9-A): 見 không có phần 罒 ở trên. Hai chân của 見 dài và chân phải hất lên, hai nét dưới của 買 ngắn.',
    '買 and 見 (section 9-A): 見 has no 罒 on top. The legs of 見 are long and the right one curls up, while the two strokes under 買 are short.'
  ),
  b(
    '友, 右 (bên phải) và 左 (bên trái, Bài 8) đều có ở trên một nét ngang và một nét xiên dài cắt nhau. Phần dưới của 右 là 口, của 左 là 工, còn của 友 là hai nét dài bắt chéo nhau.',
    '友, 右 (right) and 左 (left, Unit 8) all have a horizontal line crossed by a long slanted one at the top. Below it, 右 has 口, 左 has 工, and 友 has two long strokes that cross.'
  ),
  b(
    '達 và 週 (tuần, Bài 5) có cùng phần ⻌ chạy từ bên trái xuống dưới. Phần trong của 達 mở đầu bằng 土, phần trong của 週 có khung bao quanh.',
    '達 and 週 (week, Unit 5) share the part ⻌ that runs down the left and along the bottom. Inside, 達 starts with 土, while 週 has a frame.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'きのうは{１２|じゅうに}{時|じ}に__{帰|かえ}りました__から、{今朝|けさ}は{９時|くじ}に__{起|お}きました__。',
      meaning: b(
        'Hôm qua 12 giờ đêm tôi mới về nên sáng nay 9 giờ tôi mới dậy.',
        'I got home at midnight yesterday, so I got up at 9 this morning.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'すてきなかばんですね。どこで__{買|か}いました__か？',
      meaning: b(
        'Cái túi đẹp quá nhỉ. Anh mua ở đâu thế?',
        'What a lovely bag! Where did you buy it?'
      )
    },
    {
      speaker: person('アレックス'),
      ja: '{駅|えき}の{前|まえ}のデパートで__{買|か}いました__。',
      meaning: b(
        'Tôi mua ở cửa hàng bách hóa trước ga.',
        'I bought it at the department store in front of the station.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしましたか？',
      meaning: b('Chủ nhật anh đã làm gì?', 'What did you do on Sunday?')
    },
    {
      speaker: person('アレックス'),
      ja: '__{友|とも}{達|だち}に{会|あ}いました__。いっしょに{映|えい}{画|が}を__{見|み}ました__。',
      meaning: b(
        'Tôi gặp một người bạn. Chúng tôi cùng nhau xem phim.',
        'I met a friend. We watched a movie together.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'あの{人|ひと}はだれですか？',
      meaning: b('Người kia là ai thế?', 'Who is that person over there?')
    },
    {
      speaker: person('トム'),
      ja: '__{大|だい}{学|がく}の{友|とも}{達|だち}__です。{日|に}{本|ほん}{語|ご}がとても{上手|じょうず}ですよ。',
      meaning: b(
        'Bạn tôi ở trường đại học đấy. Bạn ấy rất giỏi tiếng Nhật.',
        "That's a friend of mine from university. My friend is very good at Japanese."
      )
    }
  ],
  [
    {
      ja: '__{時|とき}{々|どき}__、{会|かい}{社|しゃ}の{人|ひと}とレストランへ{行|い}きます。いつも{１０|じゅう}{時|じ}にうちへ__{帰|かえ}ります__。',
      meaning: b(
        'Thỉnh thoảng tôi đi nhà hàng với người ở công ty. Tôi luôn về nhà lúc 10 giờ.',
        'Sometimes I go to a restaurant with people from work. I always go home at 10.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'クリスマスに{国|くに}へ__{帰|かえ}ります__か？',
      meaning: b(
        'Giáng sinh anh có về nước không?',
        'Are you going back to your country for Christmas?'
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、__{帰|かえ}りません__。{京|きょう}{都|と}で__{友|とも}{達|だち}に{会|あ}います__。',
      meaning: b(
        'Không, tôi không về. Tôi sẽ gặp bạn bè ở Kyoto.',
        "No, I'm not. I'm going to meet some friends in Kyoto."
      )
    }
  ]
];

const verbQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'デパートで{靴|くつ}を（　　）。',
    choices: ['会います', '買います', '帰ります'],
    answer: '買います',
    word: words.buy,
    why: b('Tôi mua giày ở cửa hàng bách hóa.', 'I buy shoes at the department store.')
  },
  {
    ja: '{朝|あさ}、ラジオを（　　）。',
    choices: ['起きます', '帰ります', '聞きます'],
    answer: '聞きます',
    word: words.listen,
    why: b('Buổi sáng tôi nghe radio.', 'In the morning I listen to the radio.')
  },
  {
    ja: '{駅|えき}の{前|まえ}で{先|せん}{生|せい}に（　　）。',
    choices: ['会います', '買います', '見ます'],
    answer: '会います',
    word: words.meet,
    why: b(
      'Tôi gặp thầy ở trước ga. Người mình gặp đi với に.',
      'I meet my teacher in front of the station. The person you meet takes に.'
    )
  },
  {
    ja: '{土|ど}{曜|よう}{日|び}、うちで{本|ほん}を（　　）。',
    choices: ['起きます', '読みます', '会います'],
    answer: '読みます',
    word: words.read,
    why: b('Thứ bảy tôi đọc sách ở nhà.', 'On Saturday I read a book at home.')
  },
  {
    ja: '{毎|まい}{晩|ばん}、{電|でん}{車|しゃ}でうちへ（　　）。',
    choices: ['帰ります', '書きます', '買います'],
    answer: '帰ります',
    word: words.goBack,
    why: b(
      'Tối nào tôi cũng về nhà bằng tàu điện. Nơi mình về đi với へ.',
      'I take the train home every evening. The place you go back to takes へ.'
    )
  },
  {
    ja: '{家|か}{族|ぞく}にメールを（　　）。',
    choices: ['会います', '帰ります', '書きます'],
    answer: '書きます',
    word: words.write,
    why: b('Tôi viết email cho gia đình.', 'I write an email to my family.')
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '__会います__',
    choices: ['かいます', 'あいます', 'いいます'],
    answer: 'あいます',
    word: words.meet,
    why: b(
      '会 đọc là かい trong 会社, đọc là あ trong 会います. かいます là 買います (mua).',
      '会 is かい in 会社 and あ in 会います. かいます is 買います (to buy).'
    )
  },
  {
    ja: '__時々__',
    choices: ['じじ', 'ときとき', 'ときどき'],
    answer: 'ときどき',
    word: words.sometimes,
    why: b(
      'Dấu 々 lặp lại chữ 時, nhưng lần thứ hai とき đổi thành どき.',
      'The mark 々 repeats 時, but the second とき changes to どき.'
    )
  },
  {
    ja: '__新聞__',
    choices: ['しんぶん', 'しんもん', 'しんきき'],
    answer: 'しんぶん',
    word: words.newspaper,
    why: b(
      'Ghép với chữ khác, 聞 đọc là ぶん. Trong 聞きます nó đọc là き.',
      'Joined to another kanji, 聞 is ぶん. In 聞きます it is き.'
    )
  },
  {
    ja: '__図書館__',
    choices: ['としゅかん', 'としょかん', 'とかきかん'],
    answer: 'としょかん',
    word: words.library,
    why: b(
      'Trong 図書館, chữ 書 đọc là しょ. Trong 書きます nó đọc là か.',
      'In 図書館, 書 is read しょ. In 書きます it is か.'
    )
  },
  {
    ja: '__友達__',
    choices: ['ともたつ', 'ゆうだち', 'ともだち'],
    answer: 'ともだち',
    word: words.friend,
    why: b('友 đọc là とも, 達 đọc là だち.', '友 is とも and 達 is だち.')
  },
  {
    ja: '__起きます__',
    choices: ['おきます', 'ききます', 'かきます'],
    answer: 'おきます',
    word: words.getUp,
    why: b(
      '起 đọc là お. ききます là 聞きます (nghe), かきます là 書きます (viết).',
      '起 is read お. ききます is 聞きます (to listen) and かきます is 書きます (to write).'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'これはきのうの__新聞__です。',
    meaning: b('Đây là tờ báo hôm qua.', "This is yesterday's newspaper."),
    choices: ['しんぶん', 'ざっし', 'しんもん'],
    answer: 'しんぶん',
    word: words.newspaper
  },
  {
    ja: '__時々__、カラオケへ{行|い}きます。',
    meaning: b('Thỉnh thoảng tôi đi karaoke.', 'I sometimes go to karaoke.'),
    choices: ['ときとき', 'じどき', 'ときどき'],
    answer: 'ときどき',
    word: words.sometimes
  },
  {
    ja: 'きのう、{大|だい}{学|がく}で{山|やま}{田|だ}{先|せん}{生|せい}に__会いました__。',
    meaning: b(
      'Hôm qua tôi gặp thầy Yamada ở trường đại học.',
      'Yesterday I met Mr. Yamada, my teacher, at the university.'
    ),
    choices: ['かいました', 'あいました', 'いいました'],
    answer: 'あいました',
    word: w('{会|あ}いました', 'đã gặp (ai đó)', 'met (someone)')
  },
  {
    ja: '{先|せん}{生|せい}にメールを__書きました__。',
    meaning: b('Tôi đã viết email cho thầy.', 'I wrote an email to my teacher.'),
    choices: ['かきました', 'ききました', 'おきました'],
    answer: 'かきました',
    word: w('{書|か}きました', 'đã viết', 'wrote')
  },
  {
    ja: 'テーブルの{上|うえ}に__電話__があります。',
    meaning: b('Trên bàn có điện thoại.', 'There is a telephone on the table.'),
    choices: ['でんしゃ', 'てんわ', 'でんわ'],
    answer: 'でんわ',
    word: words.phone
  },
  {
    ja: '{金|きん}{曜|よう}{日|び}に__図書館__へ{行|い}きます。',
    meaning: b('Thứ sáu tôi đi thư viện.', "I'm going to the library on Friday."),
    choices: ['とうしょかん', 'としょかん', 'としょうかん'],
    answer: 'としょかん',
    word: words.library
  },
  {
    ja: '{母|はは}の__手紙__を{読|よ}みました。',
    meaning: b('Tôi đã đọc thư của mẹ.', "I read my mother's letter."),
    choices: ['てがみ', 'てかみ', 'しゅし'],
    answer: 'てがみ',
    word: w('{手|て}{紙|がみ}', 'lá thư', 'letter (mail)')
  },
  {
    ja: '__会社__の{食|しょく}{堂|どう}で{昼|ひる}ごはんを{食|た}べます。',
    meaning: b('Tôi ăn trưa ở căng tin công ty.', 'I have lunch in the company cafeteria.'),
    choices: ['あいしゃ', 'がいしゃ', 'かいしゃ'],
    answer: 'かいしゃ',
    word: w('{会|かい}{社|しゃ}', 'công ty', 'company')
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'か',
    after: 'います',
    choices: ['員', '会', '買', '見'],
    answer: '買',
    word: words.buy
  },
  {
    reading: 'き',
    after: 'きます',
    choices: ['聞', '間', '書', '起'],
    answer: '聞',
    word: words.listen
  },
  {
    reading: 'とも',
    after: '{達|だち}',
    choices: ['右', '友', '左', '父'],
    answer: '友',
    word: words.friend
  },
  {
    reading: 'かえ',
    after: 'ります',
    choices: ['週', '起', '書', '帰'],
    answer: '帰',
    word: words.goBack
  },
  {
    reading: 'お',
    after: 'きます',
    choices: ['起', '聞', '赤', '書'],
    answer: '起',
    word: words.getUp
  },
  {
    reading: 'み',
    after: 'ます',
    choices: ['員', '買', '見', '日'],
    answer: '見',
    word: words.see
  }
];

const meaningChoice = {
  write: b('viết', 'write'),
  listen: b('nghe, hỏi', 'listen, ask'),
  read: b('đọc', 'read'),
  see: b('nhìn, xem', 'see, look'),
  talk: b('nói chuyện, câu chuyện', 'talk, story'),
  buy: b('mua', 'buy'),
  getUp: b('thức dậy', 'get up'),
  goBack: b('về (nhà, nước, ...)', 'go back'),
  friend: b('bạn bè', 'friend'),
  plural: b('nhiều người', 'plural (people)'),
  between: b('khoảng giữa', 'between'),
  right: b('bên phải', 'right'),
  staff: b('nhân viên', 'staff'),
  noon: b('buổi trưa', 'noon'),
  week: b('tuần', 'week')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '書',
    choices: [meaningChoice.read, meaningChoice.write, meaningChoice.noon, meaningChoice.buy],
    answer: meaningChoice.write,
    word: words.write
  },
  {
    kanji: '帰',
    choices: [meaningChoice.getUp, meaningChoice.see, meaningChoice.friend, meaningChoice.goBack],
    answer: meaningChoice.goBack,
    word: words.goBack
  },
  {
    kanji: '聞',
    choices: [meaningChoice.listen, meaningChoice.between, meaningChoice.talk, meaningChoice.week],
    answer: meaningChoice.listen,
    word: words.listen
  },
  {
    kanji: '友',
    choices: [meaningChoice.right, meaningChoice.staff, meaningChoice.friend, meaningChoice.goBack],
    answer: meaningChoice.friend,
    word: words.friend
  },
  {
    kanji: '読',
    choices: [meaningChoice.talk, meaningChoice.read, meaningChoice.listen, meaningChoice.getUp],
    answer: meaningChoice.read,
    word: words.read
  },
  {
    kanji: '買',
    choices: [meaningChoice.buy, meaningChoice.staff, meaningChoice.see, meaningChoice.write],
    answer: meaningChoice.buy,
    word: words.buy
  },
  {
    kanji: '達',
    choices: [
      meaningChoice.week,
      meaningChoice.goBack,
      meaningChoice.between,
      meaningChoice.plural
    ],
    answer: meaningChoice.plural,
    word: words.friend
  },
  {
    kanji: '話',
    choices: [meaningChoice.read, meaningChoice.write, meaningChoice.talk, meaningChoice.noon],
    answer: meaningChoice.talk,
    word: words.phone
  },
  {
    kanji: '起',
    choices: [meaningChoice.goBack, meaningChoice.getUp, meaningChoice.week, meaningChoice.buy],
    answer: meaningChoice.getUp,
    word: words.getUp
  },
  {
    kanji: '見',
    choices: [meaningChoice.staff, meaningChoice.listen, meaningChoice.right, meaningChoice.see],
    answer: meaningChoice.see,
    word: words.see
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '書',
    hanViet: 'THƯ',
    meanings: [b('viết; sách', 'write; book')],
    kun: ['か'],
    on: ['しょ'],
    words: [words.write, words.wayOfWriting, words.library],
    extraWords: [w('{辞|じ}{書|しょ}', 'từ điển', 'dictionary')]
  },
  {
    char: '聞',
    hanViet: 'VĂN',
    meanings: [meaningChoice.listen],
    kun: ['き'],
    on: ['ぶん'],
    words: [words.listen, words.newspaper],
    note: b(
      '聞きます còn có nghĩa là hỏi. Trong bài này ta chỉ dùng nghĩa nghe.',
      '聞きます can also mean to ask. This unit only uses it for listening.'
    )
  },
  {
    char: '読',
    hanViet: 'ĐỘC',
    meanings: [meaningChoice.read],
    kun: ['よ'],
    on: [],
    words: [words.read, words.wayOfReading]
  },
  {
    char: '見',
    hanViet: 'KIẾN',
    meanings: [meaningChoice.see],
    kun: ['み'],
    on: [],
    words: [words.see],
    extraWords: [w('{見|み}せます', 'cho xem, đưa ra cho xem', 'to show'), words.blossomViewing]
  },
  {
    char: '話',
    hanViet: 'THOẠI',
    meanings: [meaningChoice.talk],
    kun: ['はな', 'はなし'],
    on: ['わ'],
    words: [words.phone],
    extraWords: [
      w('{話|はな}します', 'nói chuyện, nói (một thứ tiếng)', 'to talk, to speak (a language)'),
      w('{話|はなし}', 'câu chuyện, bài nói chuyện', 'story, talk')
    ]
  },
  {
    char: '買',
    hanViet: 'MÃI',
    meanings: [meaningChoice.buy],
    kun: ['か'],
    on: [],
    words: [words.buy],
    extraWords: [w('{買|か}い{物|もの}', 'việc mua sắm', 'shopping')]
  },
  {
    char: '起',
    hanViet: 'KHỞI',
    meanings: [meaningChoice.getUp],
    kun: ['お'],
    on: [],
    words: [words.getUp]
  },
  {
    char: '帰',
    hanViet: 'QUY',
    meanings: [meaningChoice.goBack],
    kun: ['かえ'],
    on: [],
    words: [words.goBack]
  },
  {
    char: '友',
    hanViet: 'HỮU',
    meanings: [meaningChoice.friend],
    kun: ['とも'],
    on: [],
    words: [words.friend, words.universityFriend]
  },
  {
    char: '達',
    hanViet: 'ĐẠT',
    meanings: [meaningChoice.plural],
    kun: ['だち'],
    on: [],
    words: [words.friend, words.universityFriend],
    note: b(
      'Phần たち trong わたしたち (chúng tôi) cũng có nghĩa là nhiều người, nhưng thường viết bằng hiragana.',
      'わたしたち (we) ends in this same たち for more than one person, usually written in hiragana.'
    )
  }
];

const unit9Content: Unit9Content<Bilingual> = {
  picture: {
    caption: b('Một ngày, từ lúc thức dậy đến tối', 'A day, from getting up to the evening'),
    note: b(
      'Hầu hết các hình là việc ta làm hàng ngày. Kanji cho biết nghĩa, phần hiragana ở cuối (きます, みます, ...) cho biết đó là động từ. Báo Nhật thường có chữ 新聞 trong tên.',
      'Most of the pictures show something people do every day. The kanji carries the meaning, and the hiragana at the end (きます, みます, ...) shows that it is a verb. Many Japanese newspapers have 新聞 in their name.'
    ),
    moments
  },
  partA: {
    kanji: '書聞読見話',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '買起帰友達',
    groups: groupsB,
    tables: [particleTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Từ này đọc thế nào?', 'How is this word read?'),
      hint: taskHint(
        'Chọn cách đọc của cả từ.',
        'Choose the reading of the whole word.',
        '9-A',
        '9-B'
      ),
      questions: readingQuestions
    },
    {
      title: b('Động từ nào hợp với câu?', 'Which verb fits the sentence?'),
      hint: taskHint(
        'Chọn động từ cho chỗ trống, để ý cả trợ từ を, に, へ.',
        'Choose the verb for the blank, and watch the particles を, に and へ.',
        '9-A',
        '9-B'
      ),
      questions: verbQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit9Content(locale: Locale): Unit9Content {
  return unitContentIn(unit9Content, locale);
}
