import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import { man, person, woman } from '@/features/kanji-n5/people.ts';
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
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';
/** Unit 49: whom to respect, work, staying at a hotel, moving house. Written for this page only. */

/** What the opening picture says. */
export type Unit49Picture<T = string> = {
  innCaption: T;
  innNote: T;
  /** The words of the drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  scenesCaption: T;
  scenes: Unit49Scene<T>[];
};

export type Unit49Content<T = string> = UnitContent<T> & { picture: Unit49Picture<T> };

export type Unit49Scene<T = string> = {
  id: 'tired' | 'move' | 'pass';
  word: string;
  meaning: T;
};

const words = {
  know: w(
    'ご{存|ぞん}じです',
    'biết (nói kính trọng về người khác)',
    'to know (respectful, said of others)'
  ),
  yourWife: w(
    '{奥|おく}{様|さま}',
    'phu nhân, vợ (của người mình kính trọng)',
    'wife (of someone you show respect to)'
  ),
  sama: w(
    '〜{様|さま}',
    'ông ~, bà ~, anh ~, chị ~, ... (rất lịch sự, với khách hàng, trong thư)',
    'Mr. ~, Ms. ~ (very polite, to customers and in letters)'
  ),
  wife: w('{妻|つま}', 'vợ (của mình)', '(my) wife'),
  primeMinister: w('{首|しゅ}{相|しょう}', 'thủ tướng', 'prime minister'),
  tired: w('{疲|つか}れます', 'mệt', 'to get tired'),
  work: w(
    '{勤|つと}めます',
    'làm việc (ở một công ty, cơ quan)',
    'to work (for a company, an office)'
  ),
  class: w(
    '〜{年|ねん}〜{組|くみ}',
    'lớp ~ của khối ~ (５年２組: khối 5, lớp 2)',
    'grade ~, class ~ (５年２組: grade 5, class 2)'
  ),
  stay: w('{泊|と}まります', 'trọ lại, ở qua đêm', 'to stay overnight'),
  businessTrip: w('{出|しゅっ}{張|ちょう}します', 'đi công tác', 'to go on a business trip'),
  moveHouse: w('{引|ひ}っ{越|こ}しします', 'chuyển nhà', 'to move (to a new home)'),
  pass: w('{合|ごう}{格|かく}します', 'đỗ, thi đỗ', 'to pass (an exam)'),
  excuse: w(
    '{失|しつ}{礼|れい}します',
    'xin phép (khi vào phòng, ra về, cúp máy, ...)',
    'excuse me (on entering, leaving, hanging up, ...)'
  ),
  airport: w('{空|くう}{港|こう}', 'sân bay', 'airport'),
  inn: w(
    '{旅|りょ}{館|かん}',
    'nhà khách kiểu Nhật truyền thống',
    'traditional Japanese-style inn'
  ),
  spend: w('{過|す}ごします', 'trải qua (thời gian)', 'to spend (time)'),
  use: w(
    '{利|り}{用|よう}します',
    'sử dụng (dịch vụ, thư viện, tàu xe, ...)',
    'to use (a service, a library, a train, ...)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Biết', 'Knowing'),
    words: [words.know],
    notes: [
      b(
        'ご存じです là kính ngữ (尊敬語, そんけいご) của 知っています. Chỉ dùng khi nói về người nghe hoặc người mình kính trọng: 先生はご存じですか.',
        'ご存じです is the respectful form (尊敬語, そんけいご) of 知っています. Use it only for the listener or someone you respect: 先生はご存じですか.'
      ),
      b(
        'Không dùng cho mình. Khi được hỏi ご存じですか, trả lời はい、知っています.',
        'Never use it for yourself. When asked ご存じですか, answer はい、知っています.'
      ),
      b(
        'ご存じ đi với です, không đi với ます, vì nó không chia như động từ.',
        'It takes です, not ます: ご存じ does not change like a verb.'
      )
    ]
  },
  {
    title: b('Gọi người khác', 'Talking about people'),
    words: [words.yourWife, words.sama, words.wife, words.primeMinister],
    notes: [
      b(
        '様 đứng sau tên khách hàng, hay sau tên người nhận trên phong bì. Không dùng sau tên mình hay tên người nhà mình.',
        "様 goes after a customer's name, or the name on an envelope. Never put it after your own name or the name of someone in your family."
      ),
      b(
        '首相 là 首 (cổ, đứng đầu) + 相. Ở đây 相 đọc là しょう, còn trong 相談 (Bài 46) đọc là そう.',
        '首相 is 首 (neck, head) + 相. Here 相 is read しょう, but in 相談 (Unit 46) it is そう.'
      )
    ]
  },
  {
    title: b('Đi làm và mệt', 'Working and being tired'),
    words: [words.tired, words.work],
    notes: [
      b(
        'Đang thấy mệt thì nói 疲れました hoặc 疲れています. Câu お疲れさまでした nói với người vừa làm xong việc hay sắp về.',
        'When you feel tired, say 疲れました or 疲れています. お疲れさまでした is what you say to someone who has finished work or is going home.'
      ),
      b(
        'Nơi làm việc đi với に: 銀行に勤めています. Với 働きます (Bài 45) thì dùng で: 銀行で働いています.',
        'The workplace takes に: 銀行に勤めています. With 働きます (Unit 45) it takes で: 銀行で働いています.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.class],
    notes: [
      b(
        '組 đọc là くみ. Số lớp đứng ngay trước nó: ２組 (にくみ), ３組 (さんくみ). １組 thường đọc là いちくみ, cũng có người đọc いっくみ.',
        '組 is read くみ. The number of the class comes right before it: ２組 (にくみ), ３組 (さんくみ). １組 is usually いちくみ, though some people say いっくみ.'
      )
    ]
  }
];

const peopleTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: ai gọi ai thế nào', 'Summary: which word for whom'),
  columns: [b('Từ', 'Word'), b('Dùng khi', 'Use it for')],
  rows: [
    [{ ja: '{妻|つま}' }, b('nói về vợ mình', 'your own wife')],
    [{ ja: '{奥|おく}さん' }, b('nói về vợ người khác', "someone else's wife")],
    [
      { ja: '{奥|おく}{様|さま}' },
      b(
        'nói về vợ khách hàng, thầy giáo, giám đốc, ...',
        'the wife of a customer, a teacher, the company president, ...'
      )
    ],
    [
      { ja: '〜{君|くん}' },
      b('gọi con trai, bạn bè, người dưới mình', 'boys, friends, someone below you')
    ],
    [{ ja: '〜さん' }, b('gọi hầu hết mọi người', 'almost everyone')],
    [{ ja: '〜{様|さま}' }, b('gọi khách hàng, viết trên thư', 'customers, and names on a letter')]
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 勤, 動 (Bài 16) và 働 (Bài 45) đều có 力 ở bên phải. Bên trái của 勤 giống bên trái của 難 (Bài 38), còn 動 và 働 có 重 (Bài 13).',
    'The easiest to mix up: 勤, 動 (Unit 16) and 働 (Unit 45) all have 力 on the right. The left of 勤 is like the left of 難 (Unit 38), while 動 and 働 have 重 (Unit 13).'
  ),
  b(
    '疲, 病 (Bài 18) và 痛 (Bài 44) có cùng khung 疒, hay gặp trong các chữ về sức khỏe. Phần bên trong của 疲 giống bên phải của 彼 (Bài 46) và 波 (Bài 27).',
    '疲, 病 (Unit 18) and 痛 (Unit 44) share the frame 疒, common in kanji about health. The inside of 疲 is the right side of 彼 (Unit 46) and 波 (Unit 27).'
  ),
  b(
    '様 và 横 (Bài 26) đều có 木 bên trái. Bên phải của 様 có ba nét ngang ở trên, bên phải của 横 là 黄.',
    '様 and 横 (Unit 26) both have 木 on the left. The right of 様 has three horizontal lines at the top, the right of 横 is 黄.'
  ),
  b(
    '妻, 要 (Bài 42) và 安 (Bài 6) đều có 女 ở dưới.',
    '妻, 要 (Unit 42) and 安 (Unit 6) all have 女 at the bottom.'
  ),
  b(
    '首 nằm trong 道 (Bài 18). Phần dưới của 首 giống 自 (Bài 5).',
    '首 is inside 道 (Unit 18). The lower part of 首 is like 自 (Unit 5).'
  ),
  b(
    '存 và 字 (Bài 16) đều có 子. Trong 字, 子 nằm dưới mái nhà. Trong 存, 子 nằm ở góc dưới bên phải.',
    '存 and 字 (Unit 16) both have 子. In 字 it is under a roof, in 存 it is in the lower right corner.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('クララ'),
      ja: '{伊|い}{藤|とう}{先|せん}{生|せい}の{電|でん}{話|わ}{番|ばん}{号|ごう}を__ご{存|ぞん}じです__か？',
      meaning: b(
        'Anh có biết số điện thoại của cô Ito không ạ?',
        "Do you know Ms. Ito's phone number?"
      )
    },
    {
      speaker: man('父'),
      ja: 'いいえ、わたしも{知|し}らないんです。',
      meaning: b('Không, tôi cũng không biết.', "No, I don't know it either.")
    }
  ],
  [
    {
      speaker: woman('社員'),
      ja: '{社|しゃ}{長|ちょう}の__{奥|おく}{様|さま}__はどちらにいらっしゃいますか？',
      meaning: b('Phu nhân giám đốc ở đâu ạ?', "Where is the president's wife?")
    },
    {
      speaker: man('課長'),
      ja: 'あちらの{白|しろ}い{着|き}{物|もの}の{方|かた}です。',
      meaning: b(
        'Là vị mặc kimono trắng ở đằng kia.',
        'She is the lady in the white kimono over there.'
      )
    }
  ],
  [
    {
      ja: '__{妻|つま}__は{結|けっ}{婚|こん}するまえから、{市|し}{役|やく}{所|しょ}に__{勤|つと}めて__います。',
      meaning: b(
        'Vợ tôi làm ở tòa thị chính từ trước khi cưới.',
        'My wife has worked at the city hall since before we got married.'
      )
    }
  ],
  [
    {
      ja: 'テレビで__{首|しゅ}{相|しょう}__のスピーチを{見|み}ました。{少|すこ}し__{疲|つか}れて__いるようでした。',
      meaning: b(
        'Tôi đã xem bài phát biểu của thủ tướng trên tivi. Thủ tướng có vẻ hơi mệt.',
        "I watched the prime minister's speech on TV. The prime minister seemed a little tired."
      )
    }
  ],
  [
    {
      speaker: woman('受付'),
      ja: '{鈴|すず}{木|き}__{様|さま}__、お{待|ま}たせしました。どうぞこちらへ。',
      meaning: b(
        'Anh Suzuki, xin lỗi đã để anh đợi. Mời anh đi lối này ạ.',
        'Mr. Suzuki, thank you for waiting. This way, please.'
      )
    },
    {
      speaker: person('鈴木'),
      ja: 'ありがとうございます。',
      meaning: b('Cảm ơn chị.', 'Thank you.')
    }
  ],
  [
    {
      ja: '__{３|さん}{年|ねん}{２|に}{組|くみ}__の{教|きょう}{室|しつ}は、{図|と}{書|しょ}{館|かん}の{隣|となり}です。',
      meaning: b(
        'Phòng học của lớp 2 khối 3 ở cạnh thư viện.',
        'The classroom of grade 3, class 2 is next to the library.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Đi xa và ở trọ', 'Traveling and staying'),
    words: [words.stay, words.businessTrip],
    notes: [
      b(
        'Nơi trọ đi với に: ホテルに泊まります. Từ 止まります (dừng lại, Bài 12) cũng đọc là とまります, nên phải nhìn chữ Hán: 電車が止まります.',
        'The place takes に: ホテルに泊まります. 止まります (to stop, Unit 12) sounds exactly the same, so the kanji tells them apart: 電車が止まります.'
      ),
      b(
        '出張 có âm ngắt: しゅっちょう. Chữ 張 đọc là ちょう giống 長, và có 長 ở bên phải.',
        '出張 has a small っ: しゅっちょう. 張 is read ちょう like 長, and has 長 on its right.'
      ),
      b(
        'Nói về khách hay cấp trên thì dùng kính ngữ (尊敬語): お泊まりになります, 出張されます. Nói về mình hay người nhà thì giữ 泊まります, 出張します.',
        'For a customer or your boss, use the respectful forms (尊敬語) お泊まりになります and 出張されます. For yourself or your family, keep 泊まります and 出張します.'
      )
    ]
  },
  {
    title: b('Chuyển nhà, thi đỗ và chào ra về', 'Moving, passing and taking your leave'),
    words: [words.moveHouse, words.pass, words.excuse],
    notes: [
      b(
        '引っ越し là danh từ (việc chuyển nhà), thêm します thành động từ. Nơi chuyển đến đi với に: 大阪に引っ越しします.',
        '引っ越し is a noun (a move). Add します for the verb. The new place takes に: 大阪に引っ越しします.'
      ),
      b(
        'Kỳ thi hay trường đỗ vào đi với に: 試験に合格します. Từ ngược lại là 失敗します (Bài 47).',
        'The exam or the school takes に: 試験に合格します. The opposite is 失敗します (Unit 47).'
      ),
      b(
        '失礼します là lời nói về chính mình: khi vào phòng, khi ra về, khi cúp máy. Với khách hay cấp trên thì nói 失礼いたします, khiêm nhường hơn.',
        '失礼します is what you say about yourself as you come in, leave or hang up. To a customer or your boss, say 失礼いたします, which is humbler.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.airport, words.inn, words.spend, words.use],
    notes: [
      b(
        '空港 là 空 (bầu trời, Bài 32) + 港 (cảng, Bài 35). Đứng một mình, hai chữ này đọc là そら và みなと.',
        '空港 is 空 (sky, Unit 32) + 港 (port, Unit 35). On their own they are read そら and みなと.'
      ),
      b(
        '過ごします là người ta trải qua thời gian, đi với を: 夏休みを過ごします. 過ぎます (Bài 36) là vượt quá: ７時を過ぎました.',
        '過ごします is what people do with time, and takes を: 夏休みを過ごします. 過ぎます (Unit 36) is to go past: ７時を過ぎました.'
      ),
      b(
        '利用します dùng cho nơi chốn, dịch vụ, tàu xe. Với đồ vật như cái bút, cái kéo thì dùng 使います.',
        '利用します is for places, services and transport. For things such as a pen or scissors, say 使います.'
      )
    ]
  }
];

const respectTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: cùng một việc, nói về ai?', 'Summary: the same action, but whose?'),
  columns: [
    b('Khách, thầy cô, cấp trên', 'A customer, a teacher, your boss'),
    b('Mình, người nhà', 'You, your family')
  ],
  rows: [
    [{ ja: 'ご{存|ぞん}じです' }, { ja: '{知|し}っています' }],
    [{ ja: 'お{泊|と}まりになります' }, { ja: '{泊|と}まります' }],
    [{ ja: '{出|しゅっ}{張|ちょう}されます' }, { ja: '{出|しゅっ}{張|ちょう}します' }],
    [{ ja: '{利|り}{用|よう}されます' }, { ja: '{利|り}{用|よう}します' }]
  ],
  notes: [
    b(
      'Cột bên trái là 尊敬語 (kính ngữ), dùng để nâng người khác lên. Không bao giờ dùng cho việc của mình.',
      'The left column is 尊敬語 (respectful language), which raises the other person. Never use it for what you do yourself.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 張, 強 (Bài 11) và 引 (Bài 30) đều có 弓 bên trái. Bên phải của 張 là 長 (Bài 13).',
    'The easiest to mix up: 張, 強 (Unit 11) and 引 (Unit 30) all have 弓 on the left. The right side of 張 is 長 (Unit 13).'
  ),
  b(
    '越 và 起 (Bài 9) đều có 走 (Bài 27) kéo dài xuống dưới. Phần nằm trên nét dài đó của 起 là 己, của 越 có một nét móc dài và một dấu chấm.',
    '越 and 起 (Unit 9) both have 走 (Unit 27) stretching out below. What sits on that long stroke is 己 in 起, and in 越 a shape with a long hook and a dot.'
  ),
  b(
    '格, 絡 (Bài 30) và 落 (Bài 29) đều có 各. Bên trái của 格 là 木, bên trái của 絡 là 糸.',
    '格, 絡 (Unit 30) and 落 (Unit 29) all contain 各. The left of 格 is 木, the left of 絡 is 糸.'
  ),
  b(
    '泊 là 氵 + 白 (Bài 6). Bên phải của 泳 (Bài 36) là 永, bên phải của 油 (Bài 37) là 由.',
    '泊 is 氵 + 白 (Unit 6). The right side of 泳 (Unit 36) is 永, that of 油 (Unit 37) is 由.'
  ),
  b(
    '礼 và 乳 (Bài 48) có cùng nét móc dài bên phải. Bên trái của 礼 là 礻, như trong 神 (Bài 31) và 祝 (Bài 41).',
    '礼 and 乳 (Unit 48) end in the same long hook on the right. The left of 礼 is 礻, as in 神 (Unit 31) and 祝 (Unit 41).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('係員'),
      ja: '{何|なん}{日|にち}お__{泊|と}まり__になりますか？',
      meaning: b('Anh sẽ ở lại mấy hôm ạ?', 'How many days will you be staying?')
    },
    {
      speaker: man('客'),
      ja: '{金|きん}{曜|よう}{日|び}まで__{泊|と}まります__。',
      meaning: b('Tôi ở đến thứ sáu.', "I'm staying until Friday.")
    }
  ],
  [
    {
      ja: '{来|らい}{週|しゅう}、{部|ぶ}{長|ちょう}が{北|ほっ}{海|かい}{道|どう}へ__{出|しゅっ}{張|ちょう}されます__。わたしもいっしょに__{出|しゅっ}{張|ちょう}します__。',
      meaning: b(
        'Tuần sau trưởng phòng đi công tác Hokkaido. Tôi cũng đi cùng.',
        'Next week our manager is going to Hokkaido on business. I am going along too.'
      )
    }
  ],
  [
    {
      speaker: woman('大家'),
      ja: '{大|だい}{学|がく}の{試|し}{験|けん}はどうでしたか？',
      meaning: b('Cháu thi đại học thế nào rồi?', 'How did your university exam go?')
    },
    {
      speaker: man('学生'),
      ja: 'おかげさまで、__{合|ごう}{格|かく}しました__。',
      meaning: b('Cảm ơn cô, cháu đỗ rồi ạ.', 'I passed, thank you for asking.')
    }
  ],
  [
    {
      ja: 'もうすぐ{子|こ}どもが{生|う}まれるので、{広|ひろ}いマンションに__{引|ひ}っ{越|こ}しする__つもりです。',
      meaning: b(
        'Chúng tôi sắp có con nên định chuyển đến một căn chung cư rộng rãi.',
        "We're having a baby soon, so we're planning to move to a bigger apartment."
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: 'お{先|さき}に__{失|しつ}{礼|れい}します__。',
      meaning: b('Tôi xin phép về trước.', "I'm heading home. Excuse me for leaving before you.")
    },
    {
      speaker: person('高橋'),
      ja: '__お{疲|つか}れさまでした__。',
      meaning: b('Chị vất vả rồi. Chị về nhé.', 'See you. Thanks for your hard work.')
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: '__{空|くう}{港|こう}__へはどう{行|い}ったらいいですか？',
      meaning: b('Ra sân bay thì đi thế nào ạ?', 'How do I get to the airport?')
    },
    {
      speaker: man('駅員'),
      ja: '{電|でん}{車|しゃ}を__{利|り}{用|よう}される__と、{早|はや}く{着|つ}きますよ。',
      meaning: b(
        'Chị đi tàu điện thì đến nhanh đấy ạ.',
        "If you take the train, you'll get there quickly."
      )
    }
  ],
  [
    {
      ja: '{夏|なつ}{休|やす}みは、{海|うみ}の{近|ちか}くの__{旅|りょ}{館|かん}__で{家|か}{族|ぞく}と__{過|す}ごしました__。',
      meaning: b(
        'Kỳ nghỉ hè tôi đã ở cùng gia đình tại một nhà khách kiểu Nhật gần biển.',
        'I spent the summer vacation with my family at a Japanese inn near the sea.'
      )
    }
  ]
];

/** Only one choice is right for the person who speaks and the one spoken about. */
const politeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{先|せん}{生|せい}、この{言|こと}{葉|ば}の{意|い}{味|み}を（　　）か？',
    choices: ['知っています', 'ご存じです', '知りました'],
    answer: 'ご存じです',
    word: words.know,
    why: b(
      'Thưa thầy, thầy có biết nghĩa của từ này không ạ? Hỏi thầy thì dùng kính ngữ.',
      'Do you know the meaning of this word, sir? You are asking your teacher, so use the respectful form.'
    )
  },
  {
    ja: '「わたしの（　　）は{料|りょう}{理|り}が{好|す}きです。」',
    choices: ['奥様', '首相', '妻'],
    answer: '妻',
    word: words.wife,
    why: b(
      'Vợ tôi thích nấu ăn. Nói về vợ mình thì dùng 妻.',
      'My wife likes cooking. For your own wife, use 妻.'
    )
  },
  {
    ja: '{社|しゃ}{員|いん}「{社|しゃ}{長|ちょう}の（　　）はピアノがお{上手|じょうず}ですね。」',
    choices: ['妻', '奥様', '首相'],
    answer: '奥様',
    word: words.yourWife,
    why: b(
      'Phu nhân giám đốc chơi piano giỏi quá ạ. Nhân viên nói về vợ giám đốc nên dùng 奥様.',
      "Your wife plays the piano very well, sir. An employee is talking about the president's wife, so 奥様 is right."
    )
  },
  {
    ja: 'ホテルの{人|ひと}「ワット（　　）、お{部屋|へや}はこちらです。」',
    choices: ['様', '君', '妻'],
    answer: '様',
    word: words.sama,
    why: b(
      'Ông Watt, phòng của ông ở đây ạ. Với khách của khách sạn thì dùng 様.',
      'Mr. Watt, this is your room. A hotel uses 様 for its guests.'
    )
  },
  {
    ja: '{社|しゃ}{長|ちょう}は{今|こん}{晩|ばん}このホテルに（　　）。',
    choices: ['お泊まりください', '泊まります', 'お泊まりになります'],
    answer: 'お泊まりになります',
    word: w(
      'お{泊|と}まりになります',
      'trọ lại (nói kính trọng về người khác)',
      'to stay overnight (respectful, said of others)'
    ),
    why: b(
      'Tối nay giám đốc trọ ở khách sạn này. Việc của giám đốc nên dùng お〜になります.',
      'The president is staying at this hotel tonight. It is what the president does, so use お〜になります.'
    )
  },
  {
    ja: '{会|かい}{社|しゃ}から{帰|かえ}る{人|ひと}「お{先|さき}に（　　）。」',
    choices: ['失礼します', 'ご存じです', '合格します'],
    answer: '失礼します',
    word: words.excuse,
    why: b(
      'Tôi xin phép về trước. Người ra về nói câu này với người còn ở lại.',
      'Excuse me for leaving before you. The person going home says this to those who stay.'
    )
  }
];

/** The choices share a part: 白, 弓, 疒, 力, 各, 木. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{友|とも}{達|だち}の{家|いえ}に{一|ひと}{晩|ばん}（　　）まりました。',
    choices: ['止', '油', '泊'],
    answer: '泊',
    word: words.stay,
    why: b(
      'Tôi đã ngủ lại nhà một người bạn một đêm. 止まります cũng đọc là とまります nhưng nghĩa là dừng lại.',
      "I stayed one night at a friend's house. 止まります is also read とまります, but it means to stop."
    )
  },
  {
    ja: '{事|じ}{故|こ}で{電|でん}{車|しゃ}が（　　）まっています。',
    choices: ['止', '泊', '白'],
    answer: '止',
    word: w('{止|と}まります', 'dừng lại', 'to stop'),
    why: b('Tàu điện đang dừng vì có tai nạn.', 'The train has stopped because of an accident.')
  },
  {
    ja: 'あしたから{大|おお}{阪|さか}へ{出|しゅっ}（　　）します。',
    choices: ['強', '張', '引'],
    answer: '張',
    word: words.businessTrip,
    why: b(
      'Từ ngày mai tôi đi công tác Osaka. Bên phải của 張 là 長.',
      "I'm going to Osaka on business from tomorrow. The right side of 張 is 長."
    )
  },
  {
    ja: '{今日|きょう}はたくさん{歩|ある}いて、（　　）れました。',
    choices: ['病', '疲', '痛'],
    answer: '疲',
    word: words.tired,
    why: b('Hôm nay tôi đi bộ nhiều nên mệt.', 'I walked a lot today and got tired.')
  },
  {
    ja: '{姉|あね}は{病|びょう}{院|いん}に（　　）めています。',
    choices: ['動', '働', '勤'],
    answer: '勤',
    word: words.work,
    why: b(
      'Chị tôi làm việc ở bệnh viện. Sau に và trước めています chỉ có thể là 勤.',
      'My older sister works at a hospital. Between に and めています only 勤 fits.'
    )
  },
  {
    ja: '{駅|えき}に{着|つ}いたら、{連|れん}（　　）してください。',
    choices: ['格', '絡', '落'],
    answer: '絡',
    word: w('{連|れん}{絡|らく}します', 'liên lạc', 'to contact'),
    why: b(
      'Khi nào đến ga thì anh/chị liên lạc nhé. Bên trái của 絡 là 糸.',
      'Please get in touch when you arrive at the station. The left of 絡 is 糸.'
    )
  },
  {
    ja: '{来|らい}{月|げつ}、{駅|えき}の{近|ちか}くに{引|ひ}っ（　　）しします。',
    choices: ['起', '越', '走'],
    answer: '越',
    word: words.moveHouse,
    why: b(
      'Tháng sau tôi chuyển nhà đến gần ga. Cả ba chữ đều có 走.',
      "I'm moving to a place near the station next month. All three kanji contain 走."
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{日|に}{本|ほん}の__首相__の{名|な}{前|まえ}を{知|し}っていますか？',
    meaning: b(
      'Anh/Chị có biết tên thủ tướng Nhật Bản không?',
      "Do you know the name of Japan's prime minister?"
    ),
    choices: ['しゅしょう', 'しゅそう', 'しゅうしょう'],
    answer: 'しゅしょう',
    word: words.primeMinister
  },
  {
    ja: '{長|なが}い{時|じ}{間|かん}パソコンを{使|つか}うと、{目|め}が__疲れます__。',
    meaning: b(
      'Dùng máy tính lâu thì mỏi mắt.',
      'Using a computer for a long time tires your eyes.'
    ),
    choices: ['つかれます', 'こわれます', 'わすれます'],
    answer: 'つかれます',
    word: words.tired
  },
  {
    ja: '{卒|そつ}{業|ぎょう}したら、{銀|ぎん}{行|こう}に__勤めます__。',
    meaning: b(
      'Tốt nghiệp xong tôi sẽ làm việc ở ngân hàng.',
      'After I graduate, I will work for a bank.'
    ),
    choices: ['はじめます', 'あつめます', 'つとめます'],
    answer: 'つとめます',
    word: words.work
  },
  {
    ja: '{１１|じゅういち}{時|じ}までに__空港__へ{行|い}かなければなりません。',
    meaning: b('Tôi phải ra sân bay trước 11 giờ.', 'I have to be at the airport by 11.'),
    choices: ['こうくう', 'くうこう', 'くうこ'],
    answer: 'くうこう',
    word: words.airport
  },
  {
    ja: 'お{正|しょう}{月|がつ}は{両|りょう}{親|しん}の{家|いえ}で__過ごします__。',
    meaning: b('Tết tôi ở nhà bố mẹ.', "I spend New Year's at my parents' house."),
    choices: ['すごします', 'すぎます', 'おこします'],
    answer: 'すごします',
    word: words.spend
  },
  {
    ja: '{週|しゅう}{末|まつ}はよく{図|と}{書|しょ}{館|かん}を__利用します__。',
    meaning: b('Cuối tuần tôi hay dùng thư viện.', 'I often use the library on weekends.'),
    choices: ['しようします', 'りよします', 'りようします'],
    answer: 'りようします',
    word: words.use
  },
  {
    ja: 'きっと{試|し}{験|けん}に__合格します__。',
    meaning: b('Nhất định tôi sẽ thi đỗ.', "I'm sure I'll pass the exam."),
    choices: ['ごうかくします', 'あいかくします', 'ごかくします'],
    answer: 'ごうかくします',
    word: words.pass
  },
  {
    ja: '{京|きょう}{都|と}ではいつもこのホテルに__泊まります__。',
    meaning: b(
      'Ở Kyoto lúc nào tôi cũng trọ ở khách sạn này.',
      'In Kyoto I always stay at this hotel.'
    ),
    choices: ['しまります', 'とまります', 'はくまります'],
    answer: 'とまります',
    word: words.stay
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'つま',
    after: '',
    choices: ['安', '妻', '要', '妹'],
    answer: '妻',
    word: words.wife
  },
  {
    reading: 'おくさま',
    after: '',
    choices: ['奥横', '妻様', '奥様', '奥格'],
    answer: '奥様',
    word: words.yourWife
  },
  {
    reading: 'しゅっちょう',
    after: 'します',
    choices: ['出張', '出強', '出長', '去張'],
    answer: '出張',
    word: words.businessTrip
  },
  {
    reading: 'しつれい',
    after: 'します',
    choices: ['矢礼', '失祝', '失乳', '失礼'],
    answer: '失礼',
    word: words.excuse
  },
  {
    reading: 'ごぞん',
    after: 'じです',
    choices: ['ご字', 'ご存', 'ご好', 'ご有'],
    answer: 'ご存',
    word: words.know
  },
  {
    reading: 'りょかん',
    after: '',
    choices: ['旅館', '族館', '旅飲', '旅飯'],
    answer: '旅館',
    word: words.inn
  }
];

const meaningChoice = {
  exist: b('tồn tại, biết', 'exist, know'),
  sir: b('ngài, dáng vẻ', 'polite title, appearance'),
  wife: b('vợ', 'wife'),
  neck: b('cổ, đứng đầu', 'neck, head'),
  tired: b('mệt', 'tired'),
  serve: b('làm việc', 'be employed'),
  lodge: b('trọ lại', 'stay overnight'),
  stretch: b('căng ra', 'stretch'),
  cross: b('vượt qua', 'cross over'),
  standard: b('tiêu chuẩn, tư cách', 'standard, status'),
  manners: b('lễ phép, lời cảm ơn', 'manners, thanks'),
  strong: b('mạnh', 'strong'),
  sick: b('bệnh', 'sick'),
  move: b('chuyển động', 'move'),
  wake: b('thức dậy', 'get up'),
  white: b('trắng', 'white'),
  letter: b('chữ', 'letter, character'),
  side: b('bên cạnh', 'side'),
  self: b('bản thân', 'oneself'),
  milk: b('sữa', 'milk'),
  need: b('cần', 'need'),
  drop: b('rơi', 'fall, drop'),
  swim: b('bơi', 'swim'),
  road: b('con đường', 'road')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '疲',
    choices: [meaningChoice.sick, meaningChoice.tired, meaningChoice.stretch, meaningChoice.swim],
    answer: meaningChoice.tired,
    word: words.tired
  },
  {
    kanji: '越',
    choices: [meaningChoice.wake, meaningChoice.lodge, meaningChoice.cross, meaningChoice.need],
    answer: meaningChoice.cross,
    word: words.moveHouse
  },
  {
    kanji: '妻',
    choices: [meaningChoice.wife, meaningChoice.need, meaningChoice.sir, meaningChoice.neck],
    answer: meaningChoice.wife,
    word: words.wife
  },
  {
    kanji: '礼',
    choices: [meaningChoice.milk, meaningChoice.letter, meaningChoice.exist, meaningChoice.manners],
    answer: meaningChoice.manners,
    word: words.excuse
  },
  {
    kanji: '首',
    choices: [meaningChoice.road, meaningChoice.neck, meaningChoice.self, meaningChoice.wife],
    answer: meaningChoice.neck,
    word: words.primeMinister
  },
  {
    kanji: '泊',
    choices: [meaningChoice.lodge, meaningChoice.swim, meaningChoice.white, meaningChoice.cross],
    answer: meaningChoice.lodge,
    word: words.stay
  },
  {
    kanji: '勤',
    choices: [meaningChoice.move, meaningChoice.strong, meaningChoice.serve, meaningChoice.tired],
    answer: meaningChoice.serve,
    word: words.work
  },
  {
    kanji: '張',
    choices: [meaningChoice.strong, meaningChoice.serve, meaningChoice.side, meaningChoice.stretch],
    answer: meaningChoice.stretch,
    word: words.businessTrip
  },
  {
    kanji: '存',
    choices: [meaningChoice.letter, meaningChoice.exist, meaningChoice.manners, meaningChoice.milk],
    answer: meaningChoice.exist,
    word: words.know
  },
  {
    kanji: '格',
    choices: [meaningChoice.standard, meaningChoice.drop, meaningChoice.side, meaningChoice.lodge],
    answer: meaningChoice.standard,
    word: words.pass
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '存',
    hanViet: 'TỒN',
    meanings: [meaningChoice.exist],
    kun: [],
    on: ['ぞん'],
    words: [words.know]
  },
  {
    char: '様',
    hanViet: 'DẠNG',
    meanings: [meaningChoice.sir],
    kun: ['さま'],
    on: [],
    words: [words.yourWife, words.sama]
  },
  {
    char: '妻',
    hanViet: 'THÊ',
    meanings: [meaningChoice.wife],
    kun: ['つま'],
    on: [],
    words: [words.wife]
  },
  {
    char: '首',
    hanViet: 'THỦ',
    meanings: [meaningChoice.neck],
    kun: ['くび'],
    on: ['しゅ'],
    words: [words.primeMinister],
    extraWords: [w('{首|くび}', 'cổ (bộ phận cơ thể)', 'neck')]
  },
  {
    char: '疲',
    hanViet: 'BÌ',
    meanings: [meaningChoice.tired],
    kun: ['つか'],
    on: [],
    words: [words.tired],
    extraWords: [
      w(
        'お{疲|つか}れさまでした',
        'anh/chị vất vả rồi (nói khi xong việc)',
        'thank you for your hard work'
      )
    ]
  },
  {
    char: '勤',
    hanViet: 'CẦN',
    meanings: [meaningChoice.serve],
    kun: ['つと'],
    on: ['きん'],
    words: [words.work],
    extraWords: [
      w('{転|てん}{勤|きん}します', 'chuyển nơi làm việc', 'to be transferred (to another office)')
    ]
  },
  {
    char: '泊',
    hanViet: 'BẠC',
    meanings: [meaningChoice.lodge],
    kun: ['と'],
    on: [],
    words: [words.stay]
  },
  {
    char: '張',
    hanViet: 'TRƯƠNG',
    meanings: [meaningChoice.stretch],
    kun: [],
    on: ['ちょう'],
    words: [words.businessTrip]
  },
  {
    char: '越',
    hanViet: 'VIỆT',
    meanings: [meaningChoice.cross],
    kun: ['こ'],
    on: [],
    words: [words.moveHouse]
  },
  {
    char: '格',
    hanViet: 'CÁCH',
    meanings: [meaningChoice.standard],
    kun: [],
    on: ['かく'],
    words: [words.pass]
  },
  {
    char: '礼',
    hanViet: 'LỄ',
    meanings: [meaningChoice.manners],
    kun: [],
    on: ['れい'],
    words: [words.excuse],
    extraWords: [
      w('お{礼|れい}', 'lời cảm ơn, quà cảm ơn', 'thanks, a thank-you gift'),
      w('{失|しつ}{礼|れい} [な]', 'thất lễ, vô lễ', 'rude')
    ]
  }
];

const unit49Content: Unit49Content<Bilingual> = {
  picture: {
    innCaption: b(
      'Một người đến nhà khách kiểu Nhật (旅館)',
      'A guest arrives at a Japanese inn (旅館)'
    ),
    innNote: b(
      'Nhân viên gọi khách bằng 様. Khách nói về mình nên chỉ dùng 泊まります.',
      'The inn staff call the guest 様. The guest is talking about himself, so he just says 泊まります.'
    ),
    words: [
      {
        word: '{旅|りょ}{館|かん}',
        meaning: b('nhà khách kiểu Nhật', 'Japanese inn')
      },
      {
        word: '{鈴|すず}{木|き}{様|さま}',
        meaning: b('anh Suzuki (kính trọng)', 'Mr. Suzuki (respectful)')
      },
      {
        word: '{泊|と}まります',
        meaning: b('trọ lại', 'to stay (overnight)')
      }
    ],
    scenesCaption: b('Mệt, chuyển nhà và thi đỗ', 'Being tired, moving and passing an exam'),
    scenes: [
      {
        id: 'tired',
        word: '{疲|つか}れます',
        meaning: b('mệt', 'to get tired')
      },
      {
        id: 'move',
        word: '{引|ひ}っ{越|こ}し',
        meaning: b('chuyển nhà', 'moving house')
      },
      {
        id: 'pass',
        word: '{合|ごう}{格|かく}',
        meaning: b('thi đỗ', 'passing an exam')
      }
    ]
  },
  partA: {
    kanji: '存様妻首疲勤',
    groups: groupsA,
    tables: [peopleTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '泊張越格礼',
    groups: groupsB,
    tables: [respectTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Ai nói, nói về ai?', 'Who is speaking, and about whom?'),
      hint: taskHint(
        'Chọn cách nói đúng và lịch sự với người được nhắc đến.',
        'Choose the wording that is correct and polite for the person spoken about.',
        '49-A',
        '49-B'
      ),
      questions: politeQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ điền vào （　　）.',
        'Choose the kanji that goes in （　　）.',
        '49-A',
        '49-B'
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
export function getUnit49Content(locale: Locale): Unit49Content {
  return unitContentIn(unit49Content, locale);
}
