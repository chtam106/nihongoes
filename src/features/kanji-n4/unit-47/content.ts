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

/** Unit 47: festivals and gardens, science and magazines, offices, fears and partings. Written for this page only. */

export type Unit47Scene = 'experiment' | 'garden' | 'magazine' | 'typhoon' | 'police' | 'scary';

/** What the opening picture says. */
export type Unit47Picture<T = string> = {
  festivalNote: T;
  /** What there is at the festival, listed under the drawing. */
  words: {
    word: string;
    meaning: T;
  }[];
  scenes: {
    id: Unit47Scene;
    word: string;
    meaning: T;
  }[];
};

export type Unit47Content<T = string> = UnitContent<T> & { picture: Unit47Picture<T> };

const words = {
  festival: w('お{祭|まつ}り', 'lễ hội', 'festival'),
  garden: w('{庭|にわ}', 'vườn', 'garden, yard'),
  gather: w('{集|あつ}まります', 'tập trung, tụ họp', 'to gather, to come together'),
  getToKnow: w('{知|し}り{合|あ}います', 'quen nhau, làm quen', 'to get to know each other'),
  science: w('{科|か}{学|がく}', 'khoa học', 'science'),
  experiment: w('{実|じっ}{験|けん}', 'thí nghiệm', 'experiment'),
  literature: w('{文|ぶん}{学|がく}', 'văn học', 'literature'),
  magazine: w('{雑|ざっ}{誌|し}', 'tạp chí', 'magazine'),
  forecast: w('{天|てん}{気|き}{予|よ}{報|ほう}', 'dự báo thời tiết', 'weather forecast'),
  typhoon: w('{台|たい}{風|ふう}', 'bão', 'typhoon'),
  hundredMillion: w('{億|おく}', 'trăm triệu', 'hundred million'),
  population: w('{人|じん}{口|こう}', 'dân số', 'population'),
  office: w('{事|じ}{務|む}{所|しょ}', 'văn phòng', 'office'),
  policeBox: w(
    '{交|こう}{番|ばん}',
    'bốt cảnh sát (đồn nhỏ trong khu phố, gần ga, ...)',
    'police box (a small police station in a neighborhood, near a station, ...)'
  ),
  blow: w('{吹|ふ}きます', 'thổi (gió, kèn, ...)', 'to blow (wind, a wind instrument, ...)'),
  scary: w('{怖|こわ}い', 'đáng sợ; sợ', 'scary; afraid'),
  fail: w(
    '{失|しっ}{敗|ぱい}します',
    'thất bại, làm không thành (việc gì)',
    'to fail, to make a mistake'
  ),
  partner: w(
    '{相|あい}{手|て}',
    'đối phương (người mình nói chuyện, thi đấu, kết hôn cùng, ...)',
    'the other person (you talk to, play against, marry, ...)'
  ),
  engaged: w('{婚|こん}{約|やく}します', 'đính hôn', 'to get engaged'),
  part: w('{別|わか}れます', 'chia tay', 'to part, to break up'),
  hospitalized: w('{入|にゅう}{院|いん}します', 'nhập viện', 'to go into the hospital'),
  passAway: w(
    '{亡|な}くなります',
    'qua đời, mất (cách nói tránh của 死にます)',
    'to pass away (softer than 死にます)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Lễ hội và gặp gỡ', 'Festivals and meeting people'),
    words: [words.festival, words.garden, words.gather, words.getToKnow],
    notes: [
      b(
        'Ghép với từ khác thì bỏ お: 夏祭り (lễ hội mùa hè), 雪祭り (lễ hội tuyết).',
        'Joined to another word it drops お: 夏祭り (summer festival), 雪祭り (snow festival).'
      ),
      b(
        '集めます (Bài 24) là gom lại: 切手を集めます. 集まります là tự tụ lại: 人が集まります.',
        '集めます (Unit 24) is to collect: 切手を集めます. 集まります is to come together: 人が集まります.'
      ),
      b(
        '知り合います ghép từ 知ります (biết) và 合います. Người mình quen đi với と: 友達の家で彼と知り合いました.',
        '知り合います joins 知ります (to know) and 合います. The person takes と: 友達の家で彼と知り合いました.'
      )
    ]
  },
  {
    title: b('Khoa học và sách báo', 'Science and reading'),
    words: [words.science, words.experiment, words.literature, words.magazine],
    notes: [
      b(
        'Tên nhiều ngành học kết thúc bằng 学: 科学, 文学. Từ 化学 (hóa học) cũng đọc là かがく, nên khi nghe phải dựa vào câu.',
        'Many fields of study end in 学: 科学, 文学. 化学 (chemistry) is also read かがく, so when you hear it, let the sentence decide.'
      ),
      b(
        'Âm つ biến thành っ trong hai từ: 実 (じつ) thành じっ trong 実験, 雑 (ざつ, như trong 複雑, Bài 39) thành ざっ trong 雑誌.',
        'つ turns into っ in two words: 実 (じつ) is じっ in 実験, and 雑 (ざつ, as in 複雑, Unit 39) is ざっ in 雑誌.'
      )
    ]
  },
  {
    title: b('Thời tiết', 'Weather'),
    words: [words.forecast, words.typhoon],
    notes: [
      b(
        '予報 là 予 (trước, như trong 予定, 予約) + 報 (báo tin): báo trước. Nói theo dự báo thì dùng によると và そうです: 天気予報によると、雪が降るそうです.',
        '予報 is 予 (ahead, as in 予定 and 予約) + 報 (to report). To quote it, use によると and そうです: 天気予報によると、雪が降るそうです.'
      ),
      b(
        'Trong 台風, chữ 台 đọc là たい, không phải だい như trong 〜台, và 風 đọc là ふう.',
        'In 台風, 台 is read たい, not だい as in 〜台, and 風 is read ふう.'
      )
    ]
  }
];

const fieldTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các ngành học', 'Summary: fields of study'),
  columns: [b('Ngành', 'Field'), b('Tiếng Nhật', 'Japanese')],
  rows: [
    [b('khoa học', 'science'), { ja: '{科|か}{学|がく}' }],
    [b('hóa học', 'chemistry'), { ja: '{化|か}{学|がく}' }],
    [b('y học', 'medicine'), { ja: '{医|い}{学|がく}' }],
    [b('văn học', 'literature'), { ja: '{文|ぶん}{学|がく}' }],
    [b('luật học', 'law'), { ja: '{法|ほう}{学|がく}' }],
    [b('kinh tế học', 'economics'), { ja: '{経|けい}{済|ざい}{学|がく}' }],
    [b('giáo dục học', 'education'), { ja: '{教|きょう}{育|いく}{学|がく}' }]
  ]
};

const lookAlikesA = [
  b(
    '祭 là phần bên phải của 際 (Bài 32). 際 có thêm một phần ở bên trái, giống bên trái của 院 (Bài 18).',
    '祭 is the right side of 際 (Unit 32). 際 has one more part on the left, the same as in 院 (Unit 18).'
  ),
  b(
    'Dễ nhầm: 科 và 料 (Bài 15) có bên phải giống nhau. Bên trái của 科 là 禾 (như trong 秋, Bài 18), bên trái của 料 là 米.',
    'Easy to mix up: 科 and 料 (Unit 15) have the same right side. On the left, 科 has 禾 (as in 秋, Unit 18) and 料 has 米.'
  ),
  b(
    '報 và 服 (Bài 17) có bên phải giống nhau. Bên trái của 服 giống chữ 月.',
    '報 and 服 (Unit 17) have the same right side. The left side of 服 looks like 月.'
  ),
  b(
    '庭 và 建 (Bài 18) đều có phần 廴 ôm bên trái và phía dưới. 庭 còn có mái che ở ngoài, giống 店 (Bài 10).',
    '庭 and 建 (Unit 18) both have 廴 running down the left and along the bottom. 庭 also has a roof around it, like 店 (Unit 10).'
  ),
  b(
    '誌, 話, 語 (Bài 9, 10) và 談 (Bài 46) đều có 言 ở bên trái. Bên phải của 誌 có 心 ở dưới.',
    '誌, 話, 語 (Units 9 and 10) and 談 (Unit 46) all have 言 on the left. The right side of 誌 has 心 at the bottom.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: '__{天|てん}{気|き}{予|よ}{報|ほう}__を{見|み}ましたか？',
      meaning: b('Bạn xem dự báo thời tiết chưa?', 'Did you see the weather forecast?')
    },
    {
      speaker: person('ケン'),
      ja: 'ええ。あした__{台|たい}{風|ふう}__が{来|く}るそうです。',
      meaning: b(
        'Rồi. Nghe nói ngày mai bão đến.',
        "Yes. They say there's a typhoon coming tomorrow."
      )
    }
  ],
  [
    {
      ja: '{毎|まい}{年|とし}、この{町|まち}の__お{祭|まつ}り__に{人|ひと}が{大|おお}{勢|ぜい}__{集|あつ}まります__。',
      meaning: b(
        'Năm nào cũng có rất đông người tụ họp ở lễ hội của thị trấn này.',
        "Every year a lot of people gather for this town's festival."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '{奥|おく}さんとはどこで__{知|し}り{合|あ}いました__か？',
      meaning: b('Thầy quen vợ ở đâu ạ?', 'Where did you meet your wife?')
    },
    {
      speaker: person('山田'),
      ja: '{大|だい}{学|がく}です。{同|おな}じ__{文|ぶん}{学|がく}__のクラスでした。',
      meaning: b(
        'Ở đại học. Chúng tôi học cùng một lớp văn học.',
        'At university. We were in the same literature class.'
      )
    }
  ],
  [
    {
      ja: '{息|むす}{子|こ}は__{科|か}{学|がく}__が{好|す}きで、{台|だい}{所|どころ}でおもしろい__{実|じっ}{験|けん}__をしています。',
      meaning: b(
        'Con trai tôi thích khoa học, nó hay làm những thí nghiệm thú vị trong bếp.',
        'My son likes science and does interesting experiments in the kitchen.'
      )
    }
  ],
  [
    {
      speaker: woman('妻'),
      ja: '__{庭|にわ}__で{変|へん}な{音|おと}がしますね。',
      meaning: b('Ngoài vườn có tiếng động lạ nhỉ.', "There's a strange noise in the garden.")
    },
    {
      speaker: man('夫'),
      ja: 'ええ。{犬|いぬ}がいるようです。{見|み}て{来|き}ます。',
      meaning: b(
        'Ừ. Hình như có con chó. Để anh ra xem.',
        "Yes, it seems there's a dog. I'll go and take a look."
      )
    }
  ],
  [
    {
      ja: '{電|でん}{車|しゃ}の{中|なか}で{読|よ}もうと{思|おも}って、{駅|えき}で__{雑|ざっ}{誌|し}__を{買|か}いました。',
      meaning: b(
        'Tôi mua tạp chí ở ga, định đọc trên tàu điện.',
        'I bought a magazine at the station to read on the train.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Dân số và nơi làm việc', 'Population and offices'),
    words: [words.hundredMillion, words.population, words.office, words.policeBox],
    notes: [
      b(
        '１億 là 100 triệu, １０億 là 1 tỷ. Khác với 百 hay 千, luôn phải nói 一 ở trước: 一億 (いちおく).',
        '１億 is 100 million and １０億 is one billion. Unlike 百 or 千, it always needs 一 in front: 一億 (いちおく).'
      ),
      b(
        'Dân số đông là 人口が多い, dân số ít là 人口が少ない. Chữ 口 ở đây đọc là こう.',
        'A large population is 人口が多い, a small one 人口が少ない. Here 口 is read こう.'
      ),
      b(
        '事務所 là 事 (việc) + 務 (nhiệm vụ) + 所 (nơi): nơi làm việc giấy tờ. Chữ 所 đọc là しょ, giống trong 市役所 (Bài 26).',
        '事務所 is 事 (matter) + 務 (duty) + 所 (place): where office work is done. 所 is read しょ, as in 市役所 (Unit 26).'
      )
    ]
  },
  {
    title: b('Gió, nỗi sợ và thất bại', 'Wind, fear and failure'),
    words: [words.blow, words.scary, words.fail],
    notes: [
      b(
        '怖い là tính từ đuôi い. Thứ làm mình sợ đi với が: 犬が怖いです (tôi sợ chó).',
        '怖い is an い adjective. What scares you takes が: 犬が怖いです (I am afraid of dogs).'
      ),
      b(
        '失敗 đọc là しっぱい: しつ + はい thành しっぱい. Việc bị thất bại đi với に: 試験に失敗しました (thi trượt).',
        '失敗 is read しっぱい: しつ + はい becomes しっぱい. What you fail at takes に: 試験に失敗しました (I failed the exam).'
      )
    ]
  },
  {
    title: b('Đính hôn và chia tay', 'Engagements and partings'),
    words: [words.partner, words.engaged, words.part],
    notes: [
      b(
        'Cả hai động từ đều đi với と: 彼と婚約します, 彼と別れます. 婚約 ghép 婚 trong 結婚 (Bài 35) với 約 trong 予約 (Bài 30).',
        'Both verbs take と: 彼と婚約します, 彼と別れます. 婚約 joins 婚 from 結婚 (Unit 35) and 約 from 予約 (Unit 30).'
      ),
      b(
        'Chữ 相 đọc là あい trong 相手, đọc là そう trong 相談 (Bài 46).',
        '相 is read あい in 相手 and そう in 相談 (Unit 46).'
      )
    ]
  },
  {
    title: b('Bệnh viện và qua đời', 'Hospital and death'),
    words: [words.hospitalized, words.passAway],
    notes: [
      b(
        'Nói về cái chết của người khác thì dùng 亡くなります cho lịch sự: 先生が亡くなりました. Từ なくなります viết bằng hiragana có nghĩa là mất, hết: お金がなくなりました.',
        "Use 亡くなります to speak politely of someone's death: 先生が亡くなりました. なくなります written in hiragana means to get lost or run out: お金がなくなりました."
      )
    ]
  }
];

const readingsTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: một chữ, hai cách đọc', 'Summary: one kanji, two readings'),
  columns: [b('Chữ', 'Kanji'), b('Âm on', 'On reading'), b('Âm kun', 'Kun reading')],
  rows: [
    [{ ja: '口' }, { ja: '{人|じん}{口|こう}' }, { ja: '{入|いり}{口|ぐち}' }],
    [{ ja: '風' }, { ja: '{台|たい}{風|ふう}' }, { ja: '{風|かぜ}' }],
    [{ ja: '別' }, { ja: '{特|とく}{別|べつ} [な]' }, { ja: '{別|わか}れます' }],
    [{ ja: '相' }, { ja: '{相|そう}{談|だん}' }, { ja: '{相|あい}{手|て}' }]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 亡 và 忘 (Bài 29). 忘 (quên) có thêm 心 ở dưới.',
    'The easiest to mix up: 亡 and 忘 (Unit 29). 忘 (to forget) has 心 below.'
  ),
  b('億 là 意 (Bài 20) thêm 亻 ở bên trái.', '億 is 意 (Unit 20) with 亻 on the left.'),
  b(
    '吹, 飲 (Bài 7) và 歌 (Bài 20) có bên phải giống nhau. Bên trái của 吹 là 口: thổi bằng miệng.',
    '吹, 飲 (Unit 7) and 歌 (Unit 20) have the same right side. The left of 吹 is 口: you blow with your mouth.'
  ),
  b(
    '敗 và 負 (Bài 38) đều nói về việc thua và đều có 貝. Trong 敗 nó ở bên trái, trong 負 nó ở dưới.',
    '敗 and 負 (Unit 38) are both about losing and both have 貝. It is on the left in 敗 and at the bottom in 負.'
  ),
  b(
    'Bên trái của 務 giống 予 (Bài 30) nhưng có thêm một nét phẩy ở dưới. Góc dưới bên phải của 務 là 力 (Bài 28).',
    'The left side of 務 is like 予 (Unit 30) with one more slanted stroke at the bottom. The lower right corner of 務 is 力 (Unit 28).'
  ),
  b(
    '怖 và 慣 (Bài 36) đều có 忄 (trái tim) ở bên trái.',
    '怖 and 慣 (Unit 36) both have 忄 (heart) on the left.'
  ),
  b(
    '失 gần giống bên trái của 知 (Bài 16) và 短 (Bài 13), nhưng nét dài ở giữa của 失 nhô lên trên nét ngang đầu tiên.',
    '失 is close to the left side of 知 (Unit 16) and 短 (Unit 13), but its long middle stroke sticks out above the first horizontal line.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マイ'),
      ja: '{世|せ}{界|かい}の__{人|じん}{口|こう}__はどのくらいですか？',
      meaning: b('Dân số thế giới khoảng bao nhiêu?', "What is the world's population?")
    },
    {
      speaker: person('アレックス'),
      ja: '{８０|はちじゅう}__{億|おく}__{人|にん}ぐらいだそうです。',
      meaning: b('Nghe nói khoảng 8 tỷ người.', 'I hear it is about eight billion.')
    }
  ],
  [
    {
      ja: '{法|ほう}{律|りつ}__{事|じ}{務|む}{所|しょ}__の{場|ば}{所|しょ}がわからないので、__{交|こう}{番|ばん}__で{聞|き}きました。',
      meaning: b(
        'Tôi không biết văn phòng luật ở đâu nên đã hỏi ở bốt cảnh sát.',
        "I didn't know where the law office was, so I asked at a police box."
      )
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: '{風|かぜ}が{強|つよ}く__{吹|ふ}いて__いますね。',
      meaning: b('Gió thổi mạnh nhỉ.', "The wind is blowing hard, isn't it?")
    },
    {
      speaker: person('鈴木'),
      ja: 'ええ。あの{木|き}が{倒|たお}れそうで、__{怖|こわ}い__です。',
      meaning: b(
        'Vâng. Cái cây kia trông như sắp đổ, sợ quá.',
        "Yes. That tree looks like it's about to fall. It's scary."
      )
    }
  ],
  [
    {
      ja: '{一|いち}{度|ど}__{失|しっ}{敗|ぱい}して__も、もう{一|いち}{度|ど}やってみればいいですよ。',
      meaning: b(
        'Dù thất bại một lần thì cứ làm thử lại lần nữa là được.',
        'Even if you fail once, you can just try again.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{田|た}{中|なか}さんが__{婚|こん}{約|やく}した__そうですよ。',
      meaning: b('Nghe nói anh Tanaka đã đính hôn đấy.', 'I hear Mr. Tanaka got engaged.')
    },
    {
      speaker: person('ミラー'),
      ja: 'そうですか。__{相|あい}{手|て}__はどんな{人|ひと}ですか？',
      meaning: b(
        'Vậy à. Người anh ấy sắp cưới là người thế nào?',
        'Really? What is his fiancée like?'
      )
    }
  ],
  [
    {
      ja: '{祖|そ}{父|ふ}は{冬|ふゆ}に__{入|にゅう}{院|いん}して__、{春|はる}に__{亡|な}くなりました__。',
      meaning: b(
        'Ông tôi nhập viện vào mùa đông rồi mất vào mùa xuân.',
        'My grandfather went into the hospital in winter and passed away in spring.'
      )
    }
  ],
  [
    {
      ja: '{空|くう}{港|こう}で{友|とも}{達|だち}と__{別|わか}れて__、{１人|ひとり}で{飛|ひ}{行|こう}{機|き}に{乗|の}りました。',
      meaning: b(
        'Tôi chia tay bạn bè ở sân bay rồi lên máy bay một mình.',
        'I said goodbye to my friends at the airport and got on the plane alone.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）によると、あしたは{晴|は}れるそうです。',
    choices: ['台風', '人口', '天気予報'],
    answer: '天気予報',
    word: words.forecast,
    why: b(
      'Theo dự báo thời tiết thì ngày mai trời nắng.',
      'According to the weather forecast, it will be sunny tomorrow.'
    )
  },
  {
    ja: 'この{県|けん}は（　　）が{少|すく}ないので、{学|がっ}{校|こう}も{少|すく}ないです。',
    choices: ['人口', '文学', '雑誌'],
    answer: '人口',
    word: words.population,
    why: b(
      'Tỉnh này ít dân nên trường học cũng ít.',
      'This prefecture has a small population, so there are few schools.'
    )
  },
  {
    ja: '{財|さい}{布|ふ}を{拾|ひろ}ったので、（　　）へ{持|も}って{行|い}きました。',
    choices: ['実験', '交番', '台風'],
    answer: '交番',
    word: words.policeBox,
    why: b(
      'Tôi nhặt được ví nên đã mang đến bốt cảnh sát.',
      'I found a wallet, so I took it to the police box.'
    )
  },
  {
    ja: '{日|に}{本|ほん}の（　　）が{好|す}きで、よく{小|しょう}{説|せつ}を{読|よ}みます。',
    choices: ['文学', '人口', '科学'],
    answer: '文学',
    word: words.literature,
    why: b(
      'Tôi thích văn học Nhật Bản nên hay đọc tiểu thuyết.',
      'I like Japanese literature and often read novels.'
    )
  },
  {
    ja: '{家|いえ}の（　　）で{野|や}{菜|さい}を{作|つく}っています。',
    choices: ['億', '相手', '庭'],
    answer: '庭',
    word: words.garden,
    why: b('Tôi trồng rau trong vườn nhà.', 'I grow vegetables in my garden at home.')
  },
  {
    ja: '{試|し}{合|あい}の（　　）はとても{強|つよ}かったです。',
    choices: ['人口', '相手', '事務所'],
    answer: '相手',
    word: words.partner,
    why: b('Đối thủ trong trận đấu rất mạnh.', 'The other side in the match was very strong.')
  }
];

/** The choices share a part: 祭, the right side of 科, 意, 欠, 亡, 言 or the right side of 報. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{夏|なつ}（　　）りで{写|しゃ}{真|しん}を{撮|と}りました。',
    choices: ['際', '祭', '禁'],
    answer: '祭',
    word: w('{夏|なつ}{祭|まつ}り', 'lễ hội mùa hè', 'summer festival'),
    why: b('Tôi đã chụp ảnh ở lễ hội mùa hè.', 'I took photos at the summer festival.')
  },
  {
    ja: '{兄|あに}は{大|だい}{学|がく}で（　　）学を{勉|べん}{強|きょう}しています。',
    choices: ['料', '秋', '科'],
    answer: '科',
    word: words.science,
    why: b(
      'Anh trai tôi học khoa học ở đại học. Bên trái của 科 là 禾.',
      'My older brother studies science at university. The left side of 科 is 禾.'
    )
  },
  {
    ja: 'この{絵|え}は{１|いち}（　　）{円|えん}だそうです。',
    choices: ['億', '意', '音'],
    answer: '億',
    word: w('{１|いち}{億|おく}', 'một trăm triệu', 'one hundred million'),
    why: b(
      'Nghe nói bức tranh này giá 100 triệu yên.',
      'They say this painting costs 100 million yen.'
    )
  },
  {
    ja: '{海|うみ}から{冷|つめ}たい{風|かぜ}が（　　）きます。',
    choices: ['飲', '吹', '次'],
    answer: '吹',
    word: words.blow,
    why: b(
      'Gió lạnh thổi vào từ biển. Bên trái của 吹 là 口.',
      'A cold wind blows from the sea. The left side of 吹 is 口.'
    )
  },
  {
    ja: '{祖|そ}{母|ぼ}は{９０歳|きゅうじゅっさい}で（　　）くなりました。',
    choices: ['忘', '七', '亡'],
    answer: '亡',
    word: w('{亡|な}くなりました', 'đã qua đời', 'passed away'),
    why: b('Bà tôi mất năm 90 tuổi.', 'My grandmother passed away at ninety.')
  },
  {
    ja: '{本|ほん}{屋|や}でマンガの雑（　　）を{買|か}いました。',
    choices: ['誌', '話', '談'],
    answer: '誌',
    word: words.magazine,
    why: b(
      'Tôi đã mua tạp chí truyện tranh ở hiệu sách.',
      'I bought a manga magazine at a bookstore.'
    )
  }
];

/** Kanji of this unit's words in known words, where they are read differently. */
const otherReadingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{駅|えき}の__入口__で{待|ま}っています。',
    choices: ['いりこう', 'いりぐち', 'にゅうこう'],
    answer: 'いりぐち',
    word: w('{入|いり}{口|ぐち}', 'lối vào', 'entrance'),
    why: b('Tôi đang đợi ở lối vào nhà ga.', "I'm waiting at the entrance of the station.")
  },
  {
    ja: '{今日|きょう}は__特別な__{日|ひ}です。',
    choices: ['とくべつな', 'とくわかな', 'どくべつな'],
    answer: 'とくべつな',
    word: w('{特|とく}{別|べつ}な', 'đặc biệt (đứng trước danh từ)', 'special (before a noun)'),
    why: b('Hôm nay là một ngày đặc biệt.', 'Today is a special day.')
  },
  {
    ja: '{課|か}{長|ちょう}に__相談しました__。',
    choices: ['あいだんしました', 'しょうだんしました', 'そうだんしました'],
    answer: 'そうだんしました',
    word: w('{相|そう}{談|だん}しました', 'đã xin ý kiến', 'asked for advice'),
    why: b('Tôi đã xin ý kiến trưởng phòng.', 'I asked my section manager for advice.')
  },
  {
    ja: '{父|ちち}は{古|ふる}い{切|きっ}{手|て}を__集めて__います。',
    choices: ['あつめて', 'しゅうめて', 'まとめて'],
    answer: 'あつめて',
    word: w('{集|あつ}めています', 'đang sưu tầm', 'to be collecting'),
    why: b('Bố tôi sưu tầm tem cổ.', 'My father collects old stamps.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{大|おお}きい__台風__が{来|き}ています。',
    meaning: b('Một cơn bão lớn đang đến.', 'A big typhoon is on its way.'),
    choices: ['だいふう', 'たいふう', 'たいかぜ'],
    answer: 'たいふう',
    word: words.typhoon
  },
  {
    ja: '{父|ちち}の__事務所__は{駅|えき}の{前|まえ}にあります。',
    meaning: b(
      'Văn phòng của bố tôi ở trước ga.',
      "My father's office is in front of the station."
    ),
    choices: ['じむしょ', 'じむじょ', 'ことむしょ'],
    answer: 'じむしょ',
    word: words.office
  },
  {
    ja: '{初|はじ}めての{料|りょう}{理|り}は__失敗しました__。',
    meaning: b('Món ăn đầu tiên tôi nấu bị hỏng.', 'The first dish I cooked was a failure.'),
    choices: ['しつはいしました', 'しっはいしました', 'しっぱいしました'],
    answer: 'しっぱいしました',
    word: w('{失|しっ}{敗|ぱい}しました', 'đã thất bại', 'failed')
  },
  {
    ja: 'きのう__怖い__{夢|ゆめ}を{見|み}ました。',
    meaning: b('Hôm qua tôi có một giấc mơ đáng sợ.', 'I had a scary dream last night.'),
    choices: ['よわい', 'こわい', 'つよい'],
    answer: 'こわい',
    word: words.scary
  },
  {
    ja: '{学|がっ}{校|こう}で{水|みず}の__実験__をしました。',
    meaning: b(
      'Tôi đã làm thí nghiệm về nước ở trường.',
      'I did an experiment with water at school.'
    ),
    choices: ['じっけん', 'じつけん', 'しけん'],
    answer: 'じっけん',
    word: words.experiment
  },
  {
    ja: '{駅|えき}で{友|とも}{達|だち}と__別れました__。',
    meaning: b('Tôi chia tay bạn bè ở nhà ga.', 'I said goodbye to my friends at the station.'),
    choices: ['たおれました', 'つかれました', 'わかれました'],
    answer: 'わかれました',
    word: w('{別|わか}れました', 'đã chia tay', 'parted, said goodbye')
  },
  {
    ja: '{姉|あね}は{来|らい}{月|げつ}__婚約します__。',
    meaning: b('Tháng sau chị tôi đính hôn.', 'My older sister is getting engaged next month.'),
    choices: ['けっこんします', 'こんやくします', 'よやくします'],
    answer: 'こんやくします',
    word: words.engaged
  },
  {
    ja: '{母|はは}は{先|せん}{週|しゅう}から__入院して__います。',
    meaning: b(
      'Mẹ tôi nằm viện từ tuần trước.',
      'My mother has been in the hospital since last week.'
    ),
    choices: ['にゅういんして', 'にゅうえんして', 'いりいんして'],
    answer: 'にゅういんして',
    word: w(
      '{入|にゅう}{院|いん}して',
      'nhập viện (thể て của 入院します)',
      'go into the hospital (て form of 入院します)'
    )
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'まつ',
    after: 'り',
    choices: ['際', '禁', '祭', '登'],
    answer: '祭',
    word: w('{祭|まつ}り', 'lễ hội', 'festival')
  },
  {
    reading: 'ふ',
    after: 'きます',
    choices: ['吹', '飲', '歌', '次'],
    answer: '吹',
    word: words.blow
  },
  {
    reading: 'にわ',
    after: '',
    choices: ['店', '建', '度', '庭'],
    answer: '庭',
    word: words.garden
  },
  {
    reading: 'かがく',
    after: '',
    choices: ['料学', '科学', '秋学', '和学'],
    answer: '科学',
    word: words.science
  },
  {
    reading: 'な',
    after: 'くなります',
    choices: ['忘', '立', '亡', '死'],
    answer: '亡',
    word: words.passAway
  },
  {
    reading: 'てんきよほう',
    after: '',
    choices: ['天気予服', '天気予報', '天気予約', '元気予報'],
    answer: '天気予報',
    word: words.forecast
  }
];

const meaningChoice = {
  festival: b('lễ hội', 'festival'),
  field: b('khoa, ngành học', 'field of study'),
  garden: b('vườn', 'garden'),
  report: b('báo tin', 'to report, news'),
  real: b('thật, thực tế', 'real, reality'),
  magazine: b('ghi chép, tạp chí', 'record, magazine'),
  hundredMillion: b('trăm triệu', 'hundred million'),
  duty: b('nhiệm vụ, công việc', 'duty, task'),
  scary: b('sợ', 'scary, afraid'),
  blow: b('thổi', 'to blow'),
  lose: b('đánh mất', 'to lose (something)'),
  defeat: b('thua, thất bại', 'defeat, to be beaten'),
  die: b('mất, chết', 'to die'),
  occasion: b('dịp, lúc', 'occasion'),
  ingredient: b('nguyên liệu, phí', 'materials, fee'),
  clothes: b('quần áo', 'clothes'),
  build: b('xây dựng', 'to build'),
  talk: b('nói chuyện', 'to talk'),
  idea: b('ý, ý định', 'idea, intention'),
  drink: b('uống', 'to drink'),
  forget: b('quên', 'to forget'),
  strong: b('mạnh', 'strong'),
  song: b('bài hát', 'song'),
  know: b('biết', 'to know'),
  used: b('quen với', 'to get used to'),
  sound: b('âm thanh', 'sound')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '祭',
    choices: [
      meaningChoice.occasion,
      meaningChoice.festival,
      meaningChoice.garden,
      meaningChoice.song
    ],
    answer: meaningChoice.festival,
    word: words.festival
  },
  {
    kanji: '科',
    choices: [
      meaningChoice.ingredient,
      meaningChoice.know,
      meaningChoice.field,
      meaningChoice.report
    ],
    answer: meaningChoice.field,
    word: words.science
  },
  {
    kanji: '庭',
    choices: [
      meaningChoice.garden,
      meaningChoice.build,
      meaningChoice.festival,
      meaningChoice.strong
    ],
    answer: meaningChoice.garden,
    word: words.garden
  },
  {
    kanji: '億',
    choices: [
      meaningChoice.idea,
      meaningChoice.sound,
      meaningChoice.duty,
      meaningChoice.hundredMillion
    ],
    answer: meaningChoice.hundredMillion,
    word: words.hundredMillion
  },
  {
    kanji: '怖',
    choices: [meaningChoice.used, meaningChoice.scary, meaningChoice.strong, meaningChoice.clothes],
    answer: meaningChoice.scary,
    word: words.scary
  },
  {
    kanji: '亡',
    choices: [meaningChoice.die, meaningChoice.forget, meaningChoice.build, meaningChoice.blow],
    answer: meaningChoice.die,
    word: words.passAway
  },
  {
    kanji: '報',
    choices: [
      meaningChoice.clothes,
      meaningChoice.real,
      meaningChoice.occasion,
      meaningChoice.report
    ],
    answer: meaningChoice.report,
    word: words.forecast
  },
  {
    kanji: '吹',
    choices: [meaningChoice.drink, meaningChoice.song, meaningChoice.blow, meaningChoice.talk],
    answer: meaningChoice.blow,
    word: words.blow
  },
  {
    kanji: '実',
    choices: [meaningChoice.real, meaningChoice.sound, meaningChoice.garden, meaningChoice.lose],
    answer: meaningChoice.real,
    word: words.experiment
  },
  {
    kanji: '敗',
    choices: [
      meaningChoice.magazine,
      meaningChoice.defeat,
      meaningChoice.know,
      meaningChoice.ingredient
    ],
    answer: meaningChoice.defeat,
    word: words.fail
  },
  {
    kanji: '失',
    choices: [meaningChoice.know, meaningChoice.used, meaningChoice.build, meaningChoice.lose],
    answer: meaningChoice.lose,
    word: words.fail
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '祭',
    hanViet: 'TẾ',
    meanings: [meaningChoice.festival],
    kun: ['まつ'],
    on: [],
    words: [words.festival],
    extraWords: [w('{夏|なつ}{祭|まつ}り', 'lễ hội mùa hè', 'summer festival')]
  },
  {
    char: '科',
    hanViet: 'KHOA',
    meanings: [meaningChoice.field],
    kun: [],
    on: ['か'],
    words: [words.science],
    extraWords: [
      w('{教|きょう}{科|か}{書|しょ}', 'sách giáo khoa', 'textbook'),
      w('{内|ない}{科|か}', 'khoa nội', 'internal medicine'),
      w('{科|か}{学|がく}{者|しゃ}', 'nhà khoa học', 'scientist')
    ]
  },
  {
    char: '庭',
    hanViet: 'ĐÌNH',
    meanings: [meaningChoice.garden],
    kun: ['にわ'],
    on: ['てい'],
    words: [words.garden],
    extraWords: [
      w('{家|か}{庭|てい}', 'gia đình, tổ ấm', 'home, household'),
      w('{校|こう}{庭|てい}', 'sân trường', 'schoolyard')
    ]
  },
  {
    char: '報',
    hanViet: 'BÁO',
    meanings: [meaningChoice.report],
    kun: [],
    on: ['ほう', 'ぽう'],
    words: [words.forecast],
    extraWords: [w('{電|でん}{報|ぽう}', 'điện báo', 'telegram')]
  },
  {
    char: '実',
    hanViet: 'THỰC',
    meanings: [meaningChoice.real],
    kun: [],
    on: ['じつ', 'じっ'],
    words: [words.experiment],
    extraWords: [w('{実|じつ}は', 'thật ra, chuyện là', 'actually, the fact is')]
  },
  {
    char: '誌',
    hanViet: 'CHÍ',
    meanings: [meaningChoice.magazine],
    kun: [],
    on: ['し'],
    words: [words.magazine]
  },
  {
    char: '億',
    hanViet: 'ỨC',
    meanings: [meaningChoice.hundredMillion],
    kun: [],
    on: ['おく'],
    words: [words.hundredMillion]
  },
  {
    char: '務',
    hanViet: 'VỤ',
    meanings: [meaningChoice.duty],
    kun: [],
    on: ['む'],
    words: [words.office],
    extraWords: [w('{事|じ}{務|む}{員|いん}', 'nhân viên văn phòng', 'office clerk')]
  },
  {
    char: '怖',
    hanViet: 'BỐ',
    meanings: [meaningChoice.scary],
    kun: ['こわ'],
    on: [],
    words: [words.scary]
  },
  {
    char: '吹',
    hanViet: 'XUY, XÚY',
    meanings: [meaningChoice.blow],
    kun: ['ふ'],
    on: [],
    words: [words.blow]
  },
  {
    char: '失',
    hanViet: 'THẤT',
    meanings: [meaningChoice.lose],
    kun: [],
    on: ['しつ', 'しっ'],
    words: [words.fail],
    extraWords: [w('{失|しつ}{礼|れい} [な]', 'bất lịch sự, vô lễ', 'rude')]
  },
  {
    char: '敗',
    hanViet: 'BẠI',
    meanings: [meaningChoice.defeat],
    kun: [],
    on: ['はい', 'ぱい'],
    words: [words.fail]
  },
  {
    char: '亡',
    hanViet: 'VONG',
    meanings: [meaningChoice.die],
    kun: ['な'],
    on: [],
    words: [words.passAway]
  }
];

const unit47Content: Unit47Content<Bilingual> = {
  picture: {
    festivalNote: b(
      'Chữ 祭 (lễ hội) hay được viết trên đèn lồng và quạt. Buổi tối, mọi người tụ họp (集まります) quanh các quầy hàng, xem pháo hoa và làm quen với nhau (知り合います).',
      'The kanji 祭 (festival) is often written on paper lanterns and fans. In the evening people gather (集まります) around the stalls, watch the fireworks and get to know each other (知り合います).'
    ),
    words: [
      {
        word: 'お{祭|まつ}り',
        meaning: b('lễ hội', 'festival')
      },
      {
        word: 'たこ{焼|や}き',
        meaning: b('bánh bạch tuộc nướng', 'octopus balls')
      }
    ],
    scenes: [
      {
        id: 'experiment',
        word: '{実|じっ}{験|けん}',
        meaning: b('thí nghiệm', 'experiment')
      },
      {
        id: 'garden',
        word: '{庭|にわ}',
        meaning: b('vườn', 'garden')
      },
      {
        id: 'magazine',
        word: '{雑|ざっ}{誌|し}',
        meaning: b('tạp chí', 'magazine')
      },
      {
        id: 'typhoon',
        word: '{台|たい}{風|ふう}',
        meaning: b('bão', 'typhoon')
      },
      {
        id: 'police',
        word: '{交|こう}{番|ばん}',
        meaning: b(
          'bốt cảnh sát (đồn nhỏ trong khu phố, gần ga, ...)',
          'police box (a small police station in a neighborhood, near a station, ...)'
        )
      },
      {
        id: 'scary',
        word: '{怖|こわ}い',
        meaning: b('sợ', 'afraid')
      }
    ]
  },
  partA: {
    kanji: '祭科庭報実誌',
    groups: groupsA,
    tables: [fieldTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '億務怖吹失敗亡',
    groups: groupsB,
    tables: [readingsTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '47-A',
        '47-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '47-A',
        '47-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Từ đã học có chữ của bài', 'Known words with kanji of this unit'),
      hint: taskHint(
        'Chọn cách đọc đúng của từ gạch chân.',
        'Choose the right reading of the underlined word.',
        '47-A',
        '47-B'
      ),
      questions: otherReadingQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit47Content(locale: Locale): Unit47Content {
  return unitContentIn(unit47Content, locale);
}
