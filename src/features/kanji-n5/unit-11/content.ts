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

/** Unit 11: studying, lending and travel. Written for this page only. */

/** A word under a drawing. */
export type PictureLabel<T = string> = {
  word: string;
  meaning: T;
};

/** Two people doing the two sides of one thing: lending and borrowing. */
export type PairScene<T = string> = {
  scene: 'lend' | 'teach';
  left: PictureLabel<T>;
  right: PictureLabel<T>;
};

export type SmallScene<T = string> = PictureLabel<T> & {
  scene: 'send' | 'cut' | 'trip' | 'flower';
};

export type Unit11Picture<T = string> = {
  caption: T;
  note: T;
  pairs: PairScene<T>[];
  scenes: SmallScene<T>[];
};

export type Unit11Content<T = string> = UnitContent<T> & { picture: Unit11Picture<T> };

const words = {
  send: w(
    '{送|おく}ります',
    'gửi (đồ, email, tiền, ...) cho ai đó',
    'to send (things, emails, money, ...) to someone'
  ),
  cut: w('{切|き}ります', 'cắt', 'to cut'),
  stamp: w('{切|きっ}{手|て}', 'tem thư', 'postage stamp'),
  fiftyYenStamp: w('{５０|ごじゅう}{円|えん}{切|きっ}{手|て}', 'tem 50 yên', '50-yen stamp'),
  kind: w(
    '{親|しん}{切|せつ} [な]',
    'tốt bụng, chu đáo (không dùng cho người trong gia đình mình)',
    'kind, considerate (not used for your own family)'
  ),
  lend: w('{貸|か}します', 'cho mượn, cho vay', 'to lend'),
  borrow: w(
    '{借|か}ります',
    'mượn, vay, thuê (nhà, xe, ...)',
    'to borrow, to rent (a house, a car, ...)'
  ),
  trip: w('{旅|りょ}{行|こう}', 'du lịch, chuyến du lịch', 'travel, trip'),
  travel: w('{旅|りょ}{行|こう}します', 'đi du lịch', 'to travel, to take a trip'),
  money: w('お{金|かね}', 'tiền', 'money'),
  oneHour: w('{１|いち}{時|じ}{間|かん}', '1 tiếng', '1 hour'),
  hourAndHalf: w('{１|いち}{時|じ}{間|かん}{半|はん}', '1 tiếng rưỡi', '1 hour and a half'),
  oneDay: w('{１日|いちにち}', '1 ngày', '1 day'),
  oneWeek: w('{１週|いっしゅう}{間|かん}', '1 tuần', '1 week'),
  oneMonth: w('{１|いっ}か{月|げつ}', '1 tháng', '1 month'),
  oneYear: w('{１|いち}{年|ねん}', '1 năm', '1 year'),
  teach: w('{教|おし}えます', 'dạy; cho biết, chỉ cho', 'to teach; to tell, to show how'),
  classroom: w('{教|きょう}{室|しつ}', 'phòng học', 'classroom'),
  learn: w(
    '{習|なら}います',
    'học (có người dạy: học đàn, học tiếng Nhật với thầy, ...)',
    'to learn (from someone: an instrument, Japanese from a teacher, ...)'
  ),
  studying: w('{勉|べん}{強|きょう}', 'việc học', 'study, studying'),
  study: w('{勉|べん}{強|きょう}します', 'học, học bài (nói chung)', 'to study (in general)'),
  flower: w('{花|はな}', 'hoa', 'flower'),
  redFlower: w('{赤|あか}い{花|はな}', 'hoa đỏ', 'red flower'),
  abroad: w('{外|がい}{国|こく}', 'nước ngoài', 'foreign country, abroad'),
  foreigner: w('{外|がい}{国|こく}{人|じん}', 'người nước ngoài', 'foreigner'),
  foreignLanguage: w('{外|がい}{国|こく}{語|ご}', 'tiếng nước ngoài, ngoại ngữ', 'foreign language')
};

const pairs: PairScene<Bilingual>[] = [
  {
    scene: 'lend',
    left: {
      word: '{貸|か}します',
      meaning: b('cho mượn', 'lend')
    },
    right: {
      word: '{借|か}ります',
      meaning: b('mượn', 'borrow')
    }
  },
  {
    scene: 'teach',
    left: {
      word: '{教|おし}えます',
      meaning: b('dạy', 'teach')
    },
    right: {
      word: '{習|なら}います',
      meaning: b('học', 'learn')
    }
  }
];

const scenes: SmallScene<Bilingual>[] = [
  {
    scene: 'send',
    word: '{送|おく}ります',
    meaning: b('gửi', 'send')
  },
  {
    scene: 'cut',
    word: '{切|き}ります',
    meaning: b('cắt', 'cut')
  },
  {
    scene: 'trip',
    word: '{旅|りょ}行',
    meaning: b('du lịch', 'trip')
  },
  {
    scene: 'flower',
    word: '{花|はな}',
    meaning: b('hoa', 'flower')
  }
];

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Cho mượn và mượn', 'Lending and borrowing'),
    words: [words.lend, words.borrow],
    notes: [
      b(
        'Hai chữ 貸 và 借 đều đọc là か nhưng nghĩa ngược nhau. Hãy nhìn hiragana theo sau: かします là cho mượn, かります là mượn.',
        '貸 and 借 are both read か but mean opposite things. Look at the hiragana that follows: かします is to lend, かります is to borrow.'
      ),
      b(
        'Cả hai động từ đều đi với に sau người, nên phải nhìn động từ mới biết ai cho ai mượn: 友達に貸します là cho một người bạn mượn, 友達に借ります là mượn của một người bạn.',
        'Both verbs take に after the person, so look at the verb to see who lends: 友達に貸します is to lend to a friend, 友達に借ります is to borrow from a friend.'
      ),
      b(
        'Để dễ nhớ: chữ 貸 có 貝 (vỏ sò, ngày xưa là tiền) ở dưới, người có tiền thì cho vay.',
        'To remember them: 貸 has 貝 (shell, once used as money) at the bottom, and the one who has money lends it.'
      )
    ]
  },
  {
    title: b('Gửi, cắt', 'Sending, cutting'),
    words: [words.send, words.cut],
    notes: [
      b(
        'Chữ 送 có phần ⻌ như 近, 週, 達. Phần này hay có trong các chữ về đường đi: gửi là cho đồ vật "lên đường".',
        '送 has the part ⻌, like 近, 週 and 達. It is common in kanji about roads and moving: sending puts a thing "on the road".'
      )
    ]
  },
  {
    title: b('Chữ 切, cách đọc khác', 'Other readings of 切'),
    words: [words.stamp, words.fiftyYenStamp, words.kind],
    notes: [
      b(
        'Chữ 切 có ba cách đọc trong bài: き trong 切ります, きっ trong 切手, せつ trong 親切.',
        '切 has three readings in this unit: き in 切ります, きっ in 切手 and せつ in 親切.'
      ),
      b(
        'Đừng nhầm 切手 (きって, tem thư) với 切符 (きっぷ, vé tàu xe). Chữ 親 (しん) chỉ cần đọc được, chưa cần viết.',
        'Do not mix up 切手 (きって, postage stamp) and 切符 (きっぷ, ticket for a train or bus). You only need to read 親 (しん), not write it yet.'
      )
    ]
  },
  {
    title: b('Du lịch và tiền', 'Travel and money'),
    words: [words.trip, words.travel, words.money],
    notes: [
      b(
        'Chữ 行 đọc là い trong 行きます (Bài 5), đọc là こう trong 旅行 và 銀行.',
        '行 is read い in 行きます (Unit 5) and こう in 旅行 and 銀行.'
      ),
      b(
        'Chữ 金 đọc là きん trong 金曜日 (Bài 1), nhưng お金 (tiền) đọc là おかね.',
        '金 is read きん in 金曜日 (Unit 1), but お金 (money) is おかね.'
      )
    ]
  },
  {
    title: b('Bao lâu?', 'How long?'),
    words: [
      words.oneHour,
      words.hourAndHalf,
      words.oneDay,
      words.oneWeek,
      words.oneMonth,
      words.oneYear
    ],
    notes: [
      b(
        'Nói bao nhiêu tiếng, bao nhiêu tuần thì phải có 間 (かん, Bài 8): １時間, １週間. Ngày, tháng, năm không cần 間.',
        'For a number of hours or weeks you need 間 (かん, Unit 8): １時間, １週間. Days, months and years do without it.'
      ),
      b(
        'Số 1 đọc gọn thành いっ trong １週間 (いっしゅうかん) và １か月 (いっかげつ).',
        'The number 1 is shortened to いっ in １週間 (いっしゅうかん) and １か月 (いっかげつ).'
      )
    ]
  }
];

const timeTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: khi nào và bao lâu', 'Summary: when and how long'),
  columns: [
    b('Đơn vị', 'Unit'),
    b('Khi nào (mốc thời gian)', 'When (a point in time)'),
    b('Bao lâu (khoảng thời gian)', 'How long (a length of time)')
  ],
  rows: [
    [b('giờ', 'hour'), { ja: '{１|いち}{時|じ}' }, { ja: '{１|いち}{時|じ}{間|かん}' }],
    [b('ngày', 'day'), { ja: '{１日|ついたち}' }, { ja: '{１日|いちにち}' }],
    [b('tháng', 'month'), { ja: '{１|いち}{月|がつ}' }, { ja: '{１|いっ}か{月|げつ}' }]
  ],
  notes: [
    b(
      '１日 viết giống nhau nhưng có hai cách đọc: ついたち là ngày mùng 1, いちにち là một ngày.',
      '１日 is written the same way but read in two ways: ついたち is the 1st of the month, いちにち is one day.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 貸, 買 (mua, Bài 9) và 員 (nhân viên, Bài 3) đều có 貝 ở dưới. Phía trên 貸 có người ⺅ ở bên trái và một nét cong dài ở bên phải.',
    'Easy to mix up: 貸, 買 (buy, Unit 9) and 員 (staff member, Unit 3) all have 貝 at the bottom. On top, 貸 has the person ⺅ on the left and a long curved stroke on the right.'
  ),
  b(
    '借 có ⺅ cao hết chữ ở bên trái và 日 ở góc dưới bên phải. Trong 貸, phần ⺅ chỉ nằm ở nửa trên.',
    '借 has ⺅ down the whole left side and 日 at the bottom right. In 貸 the part ⺅ fills only the top half.'
  ),
  b(
    '切 và 分 (phút, Bài 4) đều có 刀 (con dao). Trong 切 nó đứng ở bên phải, trong 分 nó nằm ở dưới hai nét tách rời.',
    '切 and 分 (minute, Unit 4) both have 刀 (a knife). In 切 it stands on the right, in 分 it sits under two strokes that spread apart.'
  ),
  b(
    '送, 近 (gần, Bài 8) và 達 (Bài 9) có cùng phần ⻌. Bên trong 送 là hai nét chấm, hai nét ngang và hai chân. Bên trong 達 có nhiều nét ngang hơn.',
    '送, 近 (near, Unit 8) and 達 (Unit 9) share the part ⻌. Inside 送 there are two dots, two lines and two legs. Inside 達 there are more horizontal lines.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('木村'),
      ja: 'すみません、{傘|かさ}を__{貸|か}してください__。',
      meaning: b('Xin lỗi, cho tôi mượn cái ô với.', 'Excuse me, could you lend me an umbrella?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいですよ。どうぞ。',
      meaning: b('Được chứ. Mời chị.', 'Sure. Here you are.')
    }
  ],
  [
    {
      ja: '{図|と}{書|しょ}{館|かん}で{料|りょう}{理|り}の{本|ほん}を__{借|か}りました__。__{２|に}{週|しゅう}{間|かん}__、__{借|か}りてもいいです__。',
      meaning: b(
        'Tôi mượn một quyển sách nấu ăn ở thư viện. Tôi được mượn trong 2 tuần.',
        'I borrowed a cookbook from the library. I may keep it for two weeks.'
      )
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '{夏|なつ}{休|やす}みに{何|なに}をしたいですか？',
      meaning: b('Kỳ nghỉ hè bạn muốn làm gì?', 'What do you want to do during the summer break?')
    },
    {
      speaker: person('トム'),
      ja: '__{旅|りょ}{行|こう}したいです__。でも、__お{金|かね}__がありません。',
      meaning: b(
        'Tôi muốn đi du lịch. Nhưng tôi không có tiền.',
        "I want to take a trip. But I don't have any money."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '{空|くう}{港|こう}までバスでどのくらいかかりますか？',
      meaning: b(
        'Đi xe buýt đến sân bay mất bao lâu?',
        'How long does it take to get to the airport by bus?'
      )
    },
    {
      speaker: man('駅員'),
      ja: '__{１|いち}{時|じ}{間|かん}{半|はん}__ぐらいかかります。',
      meaning: b('Mất khoảng 1 tiếng rưỡi.', 'It takes about an hour and a half.')
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'この{手|て}{紙|がみ}をベトナムへ__{送|おく}りたいです__。',
      meaning: b('Tôi muốn gửi lá thư này đi Việt Nam.', 'I want to send this letter to Vietnam.')
    },
    {
      speaker: man('係員'),
      ja: 'じゃ、この__{切|きっ}{手|て}__をどうぞ。{１２０|ひゃくにじゅう}{円|えん}です。',
      meaning: b(
        'Vậy chị lấy con tem này nhé. 120 yên ạ.',
        "Then please take this stamp. It's 120 yen."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{手|て}{伝|つだ}いましょうか？',
      meaning: b('Để tôi giúp một tay nhé?', 'Shall I help you?')
    },
    {
      speaker: person('ワン'),
      ja: 'ありがとうございます。じゃ、この{肉|にく}を__{切|き}ってください__。',
      meaning: b(
        'Cảm ơn chị. Vậy cắt giúp tôi miếng thịt này nhé.',
        'Thank you. Then please cut this meat.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Dạy và học', 'Teaching and learning'),
    words: [words.teach, words.learn, words.classroom],
    notes: [
      b(
        '教えます và 習います là hai phía của một việc: thầy 教えます, trò 習います. Người dạy mình đi với に: 先生に習います (học với thầy).',
        '教えます and 習います are the two sides of one thing: the teacher 教えます and the student 習います. The person who teaches you takes に: 先生に習います (learn from a teacher).'
      ),
      b(
        'Ghép với chữ khác, 教 đọc là きょう: 教室 (きょうしつ). Chữ 室 (しつ) chỉ cần đọc được, chưa cần viết.',
        'Joined to another kanji, 教 is read きょう: 教室 (きょうしつ). You only need to read 室 (しつ), not write it yet.'
      )
    ]
  },
  {
    words: [words.studying, words.study],
    notes: [
      b(
        '勉 (べん) là cố gắng, 強 (きょう) là mạnh. Ghép lại thành 勉強, việc học.',
        '勉 (べん) is effort and 強 (きょう) is strong. Together they make 勉強, studying.'
      ),
      b(
        '勉強します là học nói chung, tự học cũng được. 習います thì phải có người dạy.',
        '勉強します is studying in general, also on your own. With 習います someone teaches you.'
      )
    ]
  },
  {
    title: b('Hoa', 'Flowers'),
    words: [words.flower, words.redFlower],
    notes: [
      b(
        'Chữ 花 có ⺾ (cây cỏ) ở trên, như 茶 và 英 (Bài 10).',
        '花 has ⺾ (plants) on top, like 茶 and 英 (Unit 10).'
      )
    ]
  },
  {
    title: b('Chữ 外, cách đọc mới', 'A new reading of 外'),
    words: [words.abroad, words.foreigner, words.foreignLanguage],
    notes: [
      b(
        'Chữ 外 đứng một mình đọc là そと (Bài 8). Ghép với chữ khác nó đọc là がい: 外国 là "nước bên ngoài". Thêm 人 thì thành người nước ngoài, thêm 語 thì thành tiếng nước ngoài.',
        'On its own 外 is read そと (Unit 8). Joined to another kanji it is がい: 外国 is an "outside country". Add 人 for a foreigner and 語 for a foreign language.'
      )
    ]
  }
];

const countTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: đếm đồ vật và đếm người', 'Summary: counting things and people'),
  columns: [b('Số', 'Number'), b('Đồ vật', 'Things'), b('Người', 'People')],
  rows: [
    [b('1', '1'), { ja: '{一|ひと}つ' }, { ja: '{一人|ひとり}' }],
    [b('2', '2'), { ja: '{二|ふた}つ' }, { ja: '{二人|ふたり}' }],
    [b('3', '3'), { ja: '{三|みっ}つ' }, { ja: '{三|さん}{人|にん}' }],
    [b('4', '4'), { ja: '{四|よっ}つ' }, { ja: '{四|よ}{人|にん}' }],
    [b('5', '5'), { ja: '{五|いつ}つ' }, { ja: '{五|ご}{人|にん}' }],
    [b('6', '6'), { ja: '{六|むっ}つ' }, { ja: '{六|ろく}{人|にん}' }],
    [b('7', '7'), { ja: '{七|なな}つ' }, { ja: '{七|しち}{人|にん}、{七|なな}{人|にん}' }],
    [b('8', '8'), { ja: '{八|やっ}つ' }, { ja: '{八|はち}{人|にん}' }],
    [b('9', '9'), { ja: '{九|ここの}つ' }, { ja: '{九|きゅう}{人|にん}' }],
    [b('10', '10'), { ja: '{十|とお}' }, { ja: '{十|じゅう}{人|にん}' }]
  ],
  notes: [
    b(
      'Đếm đồ vật từ 1 đến 9 thì thêm つ, riêng 10 cái là 十 (とお), không có つ. Từ 11 trở lên dùng số thường.',
      'Things from 1 to 9 take つ, but ten things is 十 (とお), with no つ. From 11 on, use the ordinary numbers.'
    ),
    b(
      'Đếm người thì một người là ひとり, hai người là ふたり, từ ba người trở lên dùng 人 (にん). Bốn người là よにん.',
      'One person is ひとり and two people are ふたり. From three on, use 人 (にん). Four people is よにん.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 勉 và 晩 (buổi tối, Bài 4) có cùng phần 免. 勉 có 力 ở bên phải và đọc là べん, 晩 có 日 ở bên trái và đọc là ばん.',
    'Easy to mix up: 勉 and 晩 (evening, Unit 4) share the part 免. 勉 has 力 on the right and is read べん, while 晩 has 日 on the left and is read ばん.'
  ),
  b(
    '花, 茶 và 英 (Bài 10) đều có ⺾ ở trên. Dưới đó 花 có người ⺅ ở bên trái và một nét cong hất lên ở bên phải.',
    '花, 茶 and 英 (Unit 10) all have ⺾ on top. Under it, 花 has the person ⺅ on the left and a curved stroke that flicks up on the right.'
  ),
  b(
    '教 và 者 (Bài 3): góc trên bên trái của 教 giống phần trên của 者. Dưới góc đó 教 có 子 (con, Bài 7), còn 者 có 日.',
    '教 and 者 (Unit 3): the top left of 教 looks like the top of 者. Below it, 教 has 子 (child, Unit 7) and 者 has 日.'
  ),
  b(
    'Phần dưới của 習 là 白 (trắng, Bài 6), không phải 日: có thêm một nét xiên ngắn ở trên.',
    'The lower part of 習 is 白 (white, Unit 6), not 日: it has a short slanted stroke on top.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: '{日|に}{本|ほん}{語|ご}が{上手|じょうず}ですね。どこで__{勉|べん}{強|きょう}しました__か？',
      meaning: b(
        'Anh giỏi tiếng Nhật quá. Anh học ở đâu thế?',
        'Your Japanese is very good. Where did you study?'
      )
    },
    {
      speaker: person('トム'),
      ja: '{大|だい}{学|がく}で{山|やま}{田|だ}{先|せん}{生|せい}に__{習|なら}いました__。',
      meaning: b(
        'Tôi học với thầy Yamada ở trường đại học.',
        'I learned it from Mr. Yamada at the university.'
      )
    }
  ],
  [
    {
      ja: '{妹|いもうと}は{大|だい}{学|がく}で{経|けい}{済|ざい}を__{勉|べん}{強|きょう}しています__。{土|ど}{曜|よう}{日|び}は{子|こ}どもに{英|えい}{語|ご}を__{教|おし}えています__。',
      meaning: b(
        'Em gái tôi đang học kinh tế ở trường đại học. Thứ bảy em ấy dạy tiếng Anh cho trẻ em.',
        'My younger sister is studying economics at university. On Saturdays she teaches English to children.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'きれいな__{花|はな}__ですね。',
      meaning: b('Hoa đẹp quá nhỉ.', 'What beautiful flowers!')
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ、{誕|たん}{生|じょう}{日|び}に{友|とも}{達|だち}にもらいました。',
      meaning: b(
        'Vâng, bạn tôi tặng tôi hôm sinh nhật đấy.',
        'Yes, a friend gave them to me for my birthday.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'この{会|かい}{社|しゃ}に__{外|がい}{国|こく}{人|じん}__がいますか？',
      meaning: b(
        'Công ty này có người nước ngoài không?',
        'Are there any foreigners in this company?'
      )
    },
    {
      speaker: person('鈴木'),
      ja: 'ええ、{５|ご}{人|にん}います。みんな{親|しん}{切|せつ}です。',
      meaning: b(
        'Có, có 5 người. Mọi người đều tốt bụng.',
        'Yes, there are five. They are all kind.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'すみませんが、{電|でん}{話|わ}{番|ばん}{号|ごう}を__{教|おし}えてください__。',
      meaning: b(
        'Xin lỗi, anh cho tôi biết số điện thoại với.',
        'Excuse me, could you tell me your phone number?'
      )
    },
    {
      speaker: person('ワン'),
      ja: 'いいですよ。この{紙|かみ}に{書|か}きますね。',
      meaning: b('Được chứ. Tôi viết vào tờ giấy này nhé.', "Sure. I'll write it on this paper.")
    }
  ],
  [
    {
      ja: '__{外|がい}{国|こく}__で{働|はたら}きたいですから、{毎|まい}{晩|ばん}、__{外|がい}{国|こく}{語|ご}__を__{勉|べん}{強|きょう}しています__。',
      meaning: b(
        'Vì muốn làm việc ở nước ngoài nên tối nào tôi cũng học ngoại ngữ.',
        'I want to work abroad, so I study a foreign language every night.'
      )
    }
  ]
];

const verbQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '「すみません、ペンを（　　）ください。」「はい、どうぞ。」',
    choices: ['借りて', '貸して', '切って'],
    answer: '貸して',
    word: w('{貸|か}してください', 'cho tôi mượn với', 'please lend me'),
    why: b(
      '"Xin lỗi, cho tôi mượn cây bút." - "Vâng, mời anh/chị." Nhờ người kia cho mượn thì dùng 貸して.',
      '"Excuse me, could you lend me a pen?" - "Yes, here you are." You ask the other person to lend, so it is 貸して.'
    )
  },
  {
    ja: '{自|じ}{転|てん}{車|しゃ}がありませんでしたから、{友|とも}{達|だち}に（　　）。',
    choices: ['借りました', '貸しました', '習いました'],
    answer: '借りました',
    word: w('{借|か}りました', 'đã mượn, đã vay', 'borrowed'),
    why: b(
      'Vì không có xe đạp nên tôi mượn của một người bạn. Người không có là người đi mượn.',
      'I had no bicycle, so I borrowed one from a friend. The one who does not have it borrows.'
    )
  },
  {
    ja: '{姉|あね}は{学|がっ}{校|こう}で{働|はたら}いています。{毎|まい}{日|にち}、{学|がく}{生|せい}に{中|ちゅう}{国|ごく}{語|ご}を（　　）。',
    choices: ['習っています', '借りています', '教えています'],
    answer: '教えています',
    word: w('{教|おし}えています', 'đang dạy, làm nghề dạy học', 'is teaching, teaches (as a job)'),
    why: b(
      'Chị gái tôi làm việc ở trường học. Ngày nào chị ấy cũng dạy tiếng Trung Quốc cho học sinh.',
      'My older sister works at a school. She teaches Chinese to students every day.'
    )
  },
  {
    ja: 'ダンスが{下手|へた}ですから、{上手|じょうず}な{人|ひと}に（　　）。',
    choices: ['教えます', '習います', '貸します'],
    answer: '習います',
    word: words.learn,
    why: b(
      'Vì nhảy kém nên tôi học với người nhảy giỏi. Người dạy mình đi với に.',
      "I'm bad at dancing, so I learn from someone who is good at it. The person who teaches you takes に."
    )
  },
  {
    ja: 'はさみで{紙|かみ}を（　　）。',
    choices: ['送ります', '習います', '切ります'],
    answer: '切ります',
    word: words.cut,
    why: b('Tôi cắt giấy bằng kéo.', 'I cut paper with scissors.')
  },
  {
    ja: '{郵|ゆう}{便|びん}{局|きょく}から{国|くに}の{母|はは}にプレゼントを（　　）。',
    choices: ['送ります', '切ります', '借ります'],
    answer: '送ります',
    word: words.send,
    why: b(
      'Tôi gửi quà cho mẹ ở quê từ bưu điện.',
      'I send a present to my mother back home from the post office.'
    )
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '__切手__',
    choices: ['きりて', 'きって', 'せつて'],
    answer: 'きって',
    word: words.stamp,
    why: b('Trong 切手, chữ 切 đọc gọn thành きっ.', 'In 切手, 切 is shortened to きっ.')
  },
  {
    ja: '__親切__',
    choices: ['しんき', 'しんせい', 'しんせつ'],
    answer: 'しんせつ',
    word: words.kind,
    why: b('Trong 親切, chữ 切 đọc là せつ.', 'In 親切, 切 is read せつ.')
  },
  {
    ja: '__お金__',
    choices: ['おかね', 'おきん', 'おかな'],
    answer: 'おかね',
    word: words.money,
    why: b(
      '金 đọc là きん trong 金曜日, đọc là かね trong お金.',
      '金 is きん in 金曜日 and かね in お金.'
    )
  },
  {
    ja: '__１か月__',
    choices: ['いちかつき', 'いちがつ', 'いっかげつ'],
    answer: 'いっかげつ',
    word: words.oneMonth,
    why: b(
      'いっかげつ là 1 tháng (bao lâu). いちがつ là tháng 1 (khi nào).',
      'いっかげつ is one month (how long). いちがつ is January (when).'
    )
  },
  {
    ja: '__一つ__',
    choices: ['いちつ', 'ひとつ', 'ひとりつ'],
    answer: 'ひとつ',
    word: w('{一|ひと}つ', '1 cái', '1 thing'),
    why: b(
      'Đếm đồ vật: ひとつ, ふたつ, みっつ, ...',
      'Counting things: ひとつ, ふたつ, みっつ, ...'
    )
  },
  {
    ja: '__二人__',
    choices: ['ふたり', 'ににん', 'ふたにん'],
    answer: 'ふたり',
    word: w('{二人|ふたり}', '2 người', '2 people'),
    why: b(
      'Một người là ひとり, hai người là ふたり. Từ ba người mới dùng にん.',
      'One person is ひとり and two people are ふたり. にん starts from three.'
    )
  },
  {
    ja: '__外国人__',
    choices: ['そとくにじん', 'がいこくにん', 'がいこくじん'],
    answer: 'がいこくじん',
    word: words.foreigner,
    why: b(
      'Người nước nào thì 人 đọc là じん. Đếm người thì đọc là にん.',
      '人 is じん for where people are from, and にん when you count them.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{来|らい}{月|げつ}、{家|か}{族|ぞく}と__旅行__します。',
    meaning: b(
      'Tháng sau tôi đi du lịch với gia đình.',
      "Next month I'm taking a trip with my family."
    ),
    choices: ['りょうこう', 'りょこう', 'りょいく'],
    answer: 'りょこう',
    word: words.trip
  },
  {
    ja: '{友|とも}{達|だち}にカメラを__借りました__。',
    meaning: b('Tôi đã mượn máy ảnh của một người bạn.', 'I borrowed a camera from a friend.'),
    choices: ['かりました', 'かしました', 'おくりました'],
    answer: 'かりました',
    word: w('{借|か}りました', 'đã mượn, đã vay', 'borrowed')
  },
  {
    ja: '{会|かい}{議|ぎ}は__１時間半__かかりました。',
    meaning: b('Cuộc họp mất 1 tiếng rưỡi.', 'The meeting took an hour and a half.'),
    choices: ['いちじはん', 'いちじあいだはん', 'いちじかんはん'],
    answer: 'いちじかんはん',
    word: words.hourAndHalf
  },
  {
    ja: 'テニスを__習いたいです__。',
    meaning: b('Tôi muốn học quần vợt.', 'I want to learn tennis.'),
    choices: ['ならいたいです', 'もらいたいです', 'かいたいです'],
    answer: 'ならいたいです',
    word: w('{習|なら}いたいです', 'muốn học (có người dạy)', 'want to learn (from someone)')
  },
  {
    ja: '{夏|なつ}{休|やす}みに__外国__へ{行|い}きたいです。',
    meaning: b(
      'Kỳ nghỉ hè tôi muốn đi nước ngoài.',
      'I want to go abroad during the summer break.'
    ),
    choices: ['そとくに', 'がいごく', 'がいこく'],
    answer: 'がいこく',
    word: words.abroad
  },
  {
    ja: '__教室__でたばこを{吸|す}ってはいけません。',
    meaning: b('Không được hút thuốc trong phòng học.', 'You must not smoke in the classroom.'),
    choices: ['きょうしつ', 'おしえしつ', 'きょしつ'],
    answer: 'きょうしつ',
    word: words.classroom
  },
  {
    ja: '{京|きょう}{都|と}のホテルに__１週間__います。',
    meaning: b(
      'Tôi sẽ ở một khách sạn tại Kyoto trong 1 tuần.',
      "I'm staying at a hotel in Kyoto for a week."
    ),
    choices: ['いちしゅうかん', 'いっしゅうかん', 'いちしゅうあいだ'],
    answer: 'いっしゅうかん',
    word: words.oneWeek
  },
  {
    ja: 'あの{店|みせ}の{人|ひと}はとても__親切__です。',
    meaning: b(
      'Người ở cửa hàng kia rất tốt bụng.',
      'The person at that shop over there is very kind.'
    ),
    choices: ['しんせち', 'おやきり', 'しんせつ'],
    answer: 'しんせつ',
    word: w('{親|しん}{切|せつ}', 'tốt bụng, chu đáo', 'kind, considerate')
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'か',
    after: 'します',
    choices: ['借', '買', '貸', '員'],
    answer: '貸',
    word: words.lend
  },
  {
    reading: 'はな',
    after: '',
    choices: ['花', '茶', '英', '化'],
    answer: '花',
    word: words.flower
  },
  {
    reading: 'おく',
    after: 'ります',
    choices: ['達', '週', '近', '送'],
    answer: '送',
    word: words.send
  },
  {
    reading: 'べん',
    after: '{強|きょう}します',
    choices: ['晩', '勉', '教', '習'],
    answer: '勉',
    word: words.study
  },
  {
    reading: 'おし',
    after: 'えます',
    choices: ['者', '習', '教', '赤'],
    answer: '教',
    word: words.teach
  },
  {
    reading: 'きって',
    after: '',
    choices: ['切手', '分手', '手切', '切符'],
    answer: '切手',
    word: words.stamp
  }
];

const meaningChoice = {
  send: b('gửi, tiễn', 'send, see off'),
  cut: b('cắt', 'cut'),
  lend: b('cho mượn, cho vay', 'lend'),
  borrow: b('mượn, vay', 'borrow'),
  travel: b('du lịch', 'travel'),
  teach: b('dạy', 'teach'),
  learn: b('học, tập', 'learn, practice'),
  effort: b('cố gắng', 'make an effort'),
  strong: b('mạnh', 'strong'),
  flower: b('hoa', 'flower'),
  minute: b('phút', 'minute'),
  evening: b('buổi tối', 'evening'),
  buy: b('mua', 'buy'),
  tea: b('trà', 'tea'),
  near: b('gần', 'near')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '借',
    choices: [meaningChoice.lend, meaningChoice.buy, meaningChoice.borrow, meaningChoice.send],
    answer: meaningChoice.borrow,
    word: words.borrow
  },
  {
    kanji: '強',
    choices: [meaningChoice.strong, meaningChoice.teach, meaningChoice.near, meaningChoice.cut],
    answer: meaningChoice.strong,
    word: words.studying
  },
  {
    kanji: '切',
    choices: [meaningChoice.minute, meaningChoice.cut, meaningChoice.travel, meaningChoice.tea],
    answer: meaningChoice.cut,
    word: words.cut
  },
  {
    kanji: '旅',
    choices: [meaningChoice.flower, meaningChoice.near, meaningChoice.send, meaningChoice.travel],
    answer: meaningChoice.travel,
    word: words.trip
  },
  {
    kanji: '貸',
    choices: [meaningChoice.buy, meaningChoice.lend, meaningChoice.borrow, meaningChoice.teach],
    answer: meaningChoice.lend,
    word: words.lend
  },
  {
    kanji: '習',
    choices: [meaningChoice.learn, meaningChoice.evening, meaningChoice.lend, meaningChoice.send],
    answer: meaningChoice.learn,
    word: words.learn
  },
  {
    kanji: '花',
    choices: [meaningChoice.tea, meaningChoice.strong, meaningChoice.flower, meaningChoice.minute],
    answer: meaningChoice.flower,
    word: words.flower
  },
  {
    kanji: '勉',
    choices: [meaningChoice.evening, meaningChoice.cut, meaningChoice.tea, meaningChoice.effort],
    answer: meaningChoice.effort,
    word: words.study
  },
  {
    kanji: '送',
    choices: [meaningChoice.near, meaningChoice.send, meaningChoice.travel, meaningChoice.borrow],
    answer: meaningChoice.send,
    word: words.send
  },
  {
    kanji: '教',
    choices: [meaningChoice.strong, meaningChoice.buy, meaningChoice.teach, meaningChoice.flower],
    answer: meaningChoice.teach,
    word: words.teach
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '送',
    hanViet: 'TỐNG',
    meanings: [meaningChoice.send],
    kun: ['おく'],
    on: [],
    words: [words.send]
  },
  {
    char: '切',
    hanViet: 'THIẾT',
    meanings: [meaningChoice.cut],
    kun: ['き', 'きっ'],
    on: ['せつ'],
    words: [words.cut, words.stamp, words.kind],
    extraWords: [w('{切|きっ}{符|ぷ}', 'vé tàu xe', 'ticket (for a train, a bus, ...)')]
  },
  {
    char: '貸',
    hanViet: 'THẢI',
    meanings: [meaningChoice.lend],
    kun: ['か'],
    on: [],
    words: [words.lend]
  },
  {
    char: '借',
    hanViet: 'TÁ',
    meanings: [meaningChoice.borrow],
    kun: ['か'],
    on: [],
    words: [words.borrow]
  },
  {
    char: '旅',
    hanViet: 'LỮ',
    meanings: [meaningChoice.travel],
    kun: [],
    on: ['りょ'],
    words: [words.trip, words.travel],
    extraWords: [
      w('{旅|りょ}{館|かん}', 'nhà khách kiểu Nhật truyền thống', 'traditional Japanese-style inn')
    ]
  },
  {
    char: '教',
    hanViet: 'GIÁO',
    meanings: [meaningChoice.teach],
    kun: ['おし'],
    on: ['きょう'],
    words: [words.teach, words.classroom],
    extraWords: [
      w(
        '{教|きょう}{師|し}',
        'giáo viên (tên nghề, dùng khi nói nghề của mình)',
        'teacher (the name of the job, used for yourself)'
      )
    ]
  },
  {
    char: '習',
    hanViet: 'TẬP',
    meanings: [meaningChoice.learn],
    kun: ['なら'],
    on: [],
    words: [words.learn]
  },
  {
    char: '勉',
    hanViet: 'MIỄN',
    meanings: [meaningChoice.effort],
    kun: [],
    on: ['べん'],
    words: [words.studying, words.study]
  },
  {
    char: '強',
    hanViet: 'CƯỜNG, CƯỠNG',
    meanings: [meaningChoice.strong],
    kun: ['つよ'],
    on: ['きょう'],
    words: [words.studying, words.study],
    extraWords: [w('{強|つよ}い', 'mạnh', 'strong')]
  },
  {
    char: '花',
    hanViet: 'HOA',
    meanings: [meaningChoice.flower],
    kun: ['はな'],
    on: [],
    words: [words.flower, words.redFlower],
    extraWords: [
      w('お{花|はな}{見|み}', 'buổi ngắm hoa anh đào', 'cherry blossom viewing'),
      w('{花|はな}{火|び}', 'pháo hoa', 'fireworks')
    ]
  }
];

const unit11Content: Unit11Content<Bilingual> = {
  picture: {
    caption: b(
      'Hai cặp động từ ngược chiều nhau, và bốn từ khác của bài',
      'Two pairs of verbs that go opposite ways, and four more words of the unit'
    ),
    note: b(
      'Ở hai hình trên, một người đưa và một người nhận: người bên trái 貸します, người bên phải 借ります. Thầy giáo 教えます, học sinh 習います.',
      'In the two pictures on top, one person gives and the other receives: the one on the left 貸します and the one on the right 借ります. The teacher 教えます and the student 習います.'
    ),
    pairs,
    scenes
  },
  partA: {
    kanji: '送切貸借旅',
    groups: groupsA,
    tables: [timeTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '教習勉強花',
    groups: groupsB,
    tables: [countTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Động từ nào hợp với câu?', 'Which verb fits the sentence?'),
      hint: taskHint(
        'Chọn động từ cho chỗ trống. Đọc kĩ xem ai đưa, ai nhận, ai dạy, ai học.',
        'Choose the verb for the blank. Check who gives, who receives, who teaches and who learns.',
        '11-A',
        '11-B'
      ),
      questions: verbQuestions
    },
    {
      title: b('Từ này đọc thế nào?', 'How is this word read?'),
      hint: taskHint(
        'Chọn cách đọc của cả từ. Bài này có nhiều chữ đã học được đọc theo cách mới.',
        'Choose the reading of the whole word. Many kanji you know have a new reading in this unit.',
        '11-A',
        '11-B'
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
export function getUnit11Content(locale: Locale): Unit11Content {
  return unitContentIn(unit11Content, locale);
}
