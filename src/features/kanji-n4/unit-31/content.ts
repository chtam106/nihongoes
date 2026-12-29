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

/** Unit 31: places to go, plans for the future, exams and decisions. Written for this page only. */

export type Unit31Scene<T = string> = {
  id: 'takeAlong' | 'exam' | 'decide' | 'find';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit31Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  townCaption: T;
  townNote: T;
  scenesCaption: T;
  scenes: Unit31Scene<T>[];
};

export type Unit31Content<T = string> = UnitContent<T> & { picture: Unit31Picture<T> };

const words = {
  zoo: w('{動|どう}{物|ぶつ}{園|えん}', 'sở thú', 'zoo'),
  airplane: w('{飛|ひ}{行|こう}{機|き}', 'máy bay', 'airplane'),
  future: w('{将|しょう}{来|らい}', 'tương lai', 'the future'),
  shrine: w('{神|じん}{社|じゃ}', 'đền thờ Thần đạo', 'Shinto shrine'),
  church: w('{教|きょう}{会|かい}', 'nhà thờ', 'church'),
  headOffice: w('{本|ほん}{社|しゃ}', 'trụ sở chính, tổng công ty', 'head office'),
  graduateSchool: w('{大|だい}{学|がく}{院|いん}', 'cao học', 'graduate school'),
  holidays: w(
    '{連|れん}{休|きゅう}',
    'kỳ nghỉ dài (mấy ngày nghỉ liền nhau)',
    'consecutive holidays'
  ),
  child: w('お{子|こ}さん', 'con (của người khác)', "child (someone else's)"),
  takeAlong: w(
    '{連|つ}れて{行|い}きます',
    'dẫn đi, đưa (người) đi cùng',
    'to take (a person) along'
  ),
  trainNumber: w('{１２|じゅうに}{号|ごう}', 'số 12 (số hiệu chuyến tàu)', 'No. 12 (a train)'),
  frontSide: w(
    '{前|まえ}の{方|ほう}',
    'phía đầu, phần phía trước (sân ga, lớp học, ...)',
    'the front part (of a platform, a classroom, ...)'
  ),
  plan: w('{予|よ}{定|てい}', 'dự định, kế hoạch', 'plan, schedule'),
  face: w('{顔|かお}', 'khuôn mặt', 'face'),
  takeExam: w('{受|う}けます', 'dự (thi)', 'to take (an exam)'),
  decide: w('{決|き}めます', 'quyết định', 'to decide'),
  entranceExam: w('{入|にゅう}{学|がく}{試|し}{験|けん}', 'kỳ thi đầu vào', 'entrance exam'),
  novel: w('{小|しょう}{説|せつ}', 'tiểu thuyết', 'novel'),
  find: w('{見|み}つけます', 'tìm thấy, tìm ra', 'to find'),
  late: w('{遅|おそ}い', 'chậm; muộn', 'slow; late'),
  wayBack: w('{帰|かえ}り', 'lượt về, lúc về', 'the way back'),
  perMonth: w(
    '{月|つき}に',
    'mỗi tháng (月に２回: mỗi tháng hai lần)',
    'per month (月に２回: twice a month)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Sở thú và máy bay', 'Zoos and airplanes'),
    words: [words.zoo, words.airplane],
    notes: [
      b(
        '動物園 là 動物 (động vật, Bài 16) + 園 (khu vườn).',
        '動物園 is 動物 (animal, Unit 16) + 園 (garden, park).'
      ),
      b(
        '飛行機 là 飛 (bay) + 行 (đi) + 機 (máy): cái máy bay đi. Chữ 行 đọc là こう như trong 銀行 (Bài 17).',
        '飛行機 is 飛 (fly) + 行 (go) + 機 (machine): a machine that flies along. 行 is read こう, as in 銀行 (Unit 17).'
      )
    ]
  },
  {
    title: b('Đền và nhà thờ', 'Shrines and churches'),
    words: [words.shrine, words.church],
    notes: [
      b(
        'Trong 神社, chữ 社 (Bài 3) đọc là じゃ, không phải しゃ như trong 会社.',
        'In 神社, 社 (Unit 3) is read じゃ, not しゃ as in 会社.'
      ),
      b(
        '教会 gồm hai chữ đã biết: 教 (dạy, Bài 11) và 会 (gặp, họp, Bài 3).',
        '教会 is made of two known kanji: 教 (teach, Unit 11) and 会 (meet, Unit 3).'
      )
    ]
  },
  {
    title: b('Tương lai, công ty và trường học', 'The future, companies and schools'),
    words: [words.future, words.headOffice, words.graduateSchool],
    notes: [
      b(
        '将来 dùng được một mình ở đầu câu: 将来、先生になりたいです. Chữ 来 đọc là らい như trong 来週.',
        '将来 can stand alone at the start of a sentence: 将来、先生になりたいです. 来 is read らい, as in 来週.'
      ),
      b(
        '本社 là nơi điều hành cả công ty. 大学院 là bậc học sau 大学 (đại học). 院 cũng có trong 病院 (Bài 18).',
        '本社 is the office that runs the whole company. 大学院 is the level after 大学 (university). 院 is also in 病院 (Unit 18).'
      )
    ]
  },
  {
    title: b('Đi chơi cùng gia đình', 'Going out with the family'),
    words: [words.holidays, words.child, words.takeAlong],
    notes: [
      b(
        'Chữ 連 (Bài 30) có hai cách đọc ở đây: れん trong 連休 (các ngày nghỉ nối liền nhau), つ trong 連れて行きます.',
        '連 (Unit 30) has two readings here: れん in 連休 (days off in a row) and つ in 連れて行きます.'
      ),
      b(
        '連れて行きます dùng cho người và con vật. Đồ vật thì dùng 持って行きます.',
        '連れて行きます is for people and animals. For things, use 持って行きます.'
      ),
      b(
        'お子さん là con của người khác. Nói về con mình thì dùng 子ども.',
        "お子さん is someone else's child. For your own, say 子ども."
      )
    ]
  },
  {
    title: b('Tàu số mấy, phía nào', 'Which train, which end'),
    words: [words.trainNumber, words.frontSide],
    notes: [
      b(
        '号 (Bài 29) đứng sau số của chuyến tàu: のぞみ１２号.',
        '号 (Unit 29) follows the number of a train: のぞみ１２号.'
      ),
      b(
        '方 đọc là ほう khi chỉ phía, hướng: 前の方, 西の方. Khi chỉ người, nó đọc là かた: あの方 (Bài 16).',
        '方 is read ほう for a direction: 前の方, 西の方. For a person it is かた: あの方 (Unit 16).'
      )
    ]
  }
];

const companyTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: chữ 社 và chữ 院', 'Summary: 社 and 院'),
  columns: [b('Từ', 'Word'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{会|かい}{社|しゃ}' }, b('công ty', 'company')],
    [{ ja: '{本|ほん}{社|しゃ}' }, b('trụ sở chính', 'head office')],
    [{ ja: '{神|じん}{社|じゃ}' }, b('đền thờ Thần đạo', 'Shinto shrine')],
    [{ ja: '{病|びょう}{院|いん}' }, b('bệnh viện', 'hospital')],
    [{ ja: '{大|だい}{学|がく}{院|いん}' }, b('cao học', 'graduate school')]
  ],
  notes: [
    b(
      'Trong ba từ có chữ 社, chỉ 神社 đọc là じゃ, còn 会社 và 本社 đọc là しゃ.',
      'Of the three words with 社, only 神社 has じゃ. 会社 and 本社 have しゃ.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 機 và 机 (Bài 30) đều có 木 ở bên trái. 机 chỉ có 6 nét, là cái bàn. 機 có 16 nét, là máy móc.',
    'The easiest to mix up: 機 and 机 (Unit 30) both have 木 on the left. 机 has only 6 strokes and is a desk, 機 has 16 and is a machine.'
  ),
  b(
    '神 và 社 (Bài 3) có bên trái giống nhau. Bên phải của 神 là 日 có một nét dọc dài xuyên qua.',
    '神 and 社 (Unit 3) have the same left side. The right side of 神 is 日 with a long vertical line through it.'
  ),
  b(
    '園, 国 (Bài 3) và 図 (Bài 17) đều có khung vuông bao quanh. Phần bên trong của 園 cũng có trong 遠 (Bài 26), trên cùng là 土.',
    '園, 国 (Unit 3) and 図 (Unit 17) are all closed in by a square frame. The inside of 園 is also in 遠 (Unit 26), with 土 at the top.'
  ),
  b(
    '将 và 付 (Bài 29) có phần cuối bên phải giống nhau. Bên trái của 将 là một nét dọc dài với hai nét ngắn.',
    '将 and 付 (Unit 29) end in the same part on the right. The left of 将 is a long vertical line with two short strokes.'
  ),
  b(
    '飛: bên phải có hai phần giống hệt nhau, một ở trên, một ở dưới. Để dễ nhớ: đó là đôi cánh.',
    '飛 has the same shape twice on the right, one above the other. To remember it: they are a pair of wings.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: '__{連|れん}{休|きゅう}__は{何|なに}をしますか？',
      meaning: b('Kỳ nghỉ dài anh làm gì?', 'What are you doing over the holidays?')
    },
    {
      speaker: person('山田'),
      ja: '{子|こ}どもを__{動|どう}{物|ぶつ}{園|えん}__へ__{連|つ}れて{行|い}きます__。',
      meaning: b('Tôi đưa con đi sở thú.', "I'm taking my child to the zoo.")
    }
  ],
  [
    {
      ja: '{窓|まど}から{大|おお}きい__{飛|ひ}{行|こう}{機|き}__が{見|み}えます。',
      meaning: b(
        'Từ cửa sổ nhìn thấy một chiếc máy bay lớn.',
        'I can see a large airplane from the window.'
      )
    }
  ],
  [
    {
      speaker: woman('記者'),
      ja: '__{将|しょう}{来|らい}__、{何|なに}になりたいですか？',
      meaning: b('Sau này bạn muốn làm nghề gì?', 'What do you want to be in the future?')
    },
    {
      speaker: man('学生'),
      ja: '{料|りょう}{理|り}の{先|せん}{生|せい}になりたいです。',
      meaning: b('Tôi muốn làm giáo viên dạy nấu ăn.', 'I want to be a cooking teacher.')
    }
  ],
  [
    {
      ja: '{姉|あね}は{来|らい}{月|げつ}、{海|うみ}の{近|ちか}くの__{教|きょう}{会|かい}__で{結|けっ}{婚|こん}します。',
      meaning: b(
        'Tháng sau chị tôi kết hôn ở một nhà thờ gần biển.',
        'My older sister is getting married next month in a church near the sea.'
      )
    }
  ],
  [
    {
      ja: 'お{正|しょう}{月|がつ}の__{神|じん}{社|じゃ}__はとてもにぎやかです。',
      meaning: b('Đền thờ ngày Tết rất náo nhiệt.', 'Shrines are very lively at New Year.')
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: '__お{子|こ}さん__はおいくつですか？',
      meaning: b('Con anh mấy tuổi rồi?', 'How old is your child?')
    },
    {
      speaker: man('運転手'),
      ja: '{２３|にじゅうさん}{歳|さい}です。__{大|だい}{学|がく}{院|いん}__で{動|どう}{物|ぶつ}を{研|けん}{究|きゅう}しています。',
      meaning: b(
        'Cháu 23 tuổi. Cháu đang học cao học, nghiên cứu động vật.',
        '23. My child is studying animals in graduate school.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'のぞみ__{１２|じゅうに}{号|ごう}__はどこですか？',
      meaning: b('Tàu Nozomi số 12 ở đâu vậy anh?', 'Where is Nozomi No. 12?')
    },
    {
      speaker: man('駅員'),
      ja: 'このホームです。__{前|まえ}の{方|ほう}__で{待|ま}ってください。',
      meaning: b(
        'Ở sân ga này. Chị đợi ở phía đầu nhé.',
        'On this platform. Please wait toward the front.'
      )
    }
  ],
  [
    {
      ja: '{来|らい}{年|ねん}から{東|とう}{京|きょう}の__{本|ほん}{社|しゃ}__で{働|はたら}きます。',
      meaning: b(
        'Từ năm sau tôi làm việc ở trụ sở chính tại Tokyo.',
        "From next year I'll be working at the head office in Tokyo."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Dự định và quyết định', 'Plans and decisions'),
    words: [words.plan, words.decide],
    notes: [
      b(
        '予定 là 予 (trước, Bài 30) + 定 (định). Trước 予定です, danh từ cần の: 旅行の予定です. Động từ thì để dạng từ điển: 行く予定です.',
        '予定 is 予 (beforehand, Unit 30) + 定 (fixed). Before 予定です a noun needs の: 旅行の予定です. A verb takes the dictionary form: 行く予定です.'
      ),
      b(
        '決めます đi với を: 日を決めます (chọn ngày), 大学を決めます (quyết định học đại học nào).',
        '決めます takes を: 日を決めます (fix a day), 大学を決めます (decide on a university).'
      )
    ]
  },
  {
    title: b('Thi cử', 'Exams'),
    words: [words.entranceExam, words.takeExam],
    notes: [
      b(
        '入学試験 là 入学 (vào học) + 試験 (kỳ thi, Bài 24). Chữ 入 đọc là にゅう ở đây, đọc là はい trong 入ります (Bài 12).',
        '入学試験 is 入学 (entering a school) + 試験 (exam, Unit 24). 入 is read にゅう here and はい in 入ります (Unit 12).'
      ),
      b(
        '"Đi thi, dự thi" là 試験を受けます. Nghĩa gốc của 受 là nhận.',
        'To take an exam is 試験を受けます. The basic meaning of 受 is "receive".'
      )
    ]
  },
  {
    title: b('Khuôn mặt', 'The face'),
    words: [words.face],
    notes: [
      b(
        '顔 là cả khuôn mặt. Các chữ trên khuôn mặt đã học: 目, 口 (Bài 15) và 耳 (Bài 24).',
        '顔 is the whole face. Its parts you know already: 目 and 口 (Unit 15) and 耳 (Unit 24).'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.novel, words.find, words.late, words.wayBack, words.perMonth],
    notes: [
      b(
        '見つけます là đã tìm ra. Khi còn đang đi tìm thì dùng 探します (さがします).',
        '見つけます means you have found it. While you are still looking, use 探します (さがします).'
      ),
      b(
        '遅い có hai nghĩa: chậm (足が遅いです) và muộn (時間が遅いです). Chữ 遅 đọc là おく trong 遅れます (Bài 26).',
        '遅い has two meanings: slow (足が遅いです) and late (時間が遅いです). 遅 is read おく in 遅れます (Unit 26).'
      ),
      b(
        '月に + số lần: 月に２回 (mỗi tháng hai lần). Chữ 月 đọc là つき ở đây, đọc là げつ trong 来月, đọc là がつ trong 正月.',
        '月に + a number of times: 月に２回 (twice a month). 月 is つき here, げつ in 来月 and がつ in 正月.'
      )
    ]
  }
];

const nounTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: động từ bỏ ます thành danh từ',
    'Summary: verbs that become nouns without ます'
  ),
  columns: [b('Động từ', 'Verb'), b('Danh từ', 'Noun'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{帰|かえ}ります' }, { ja: '{帰|かえ}り' }, b('lượt về', 'the way back')],
    [{ ja: '{行|い}きます' }, { ja: '{行|い}き' }, b('lượt đi', 'the way there')],
    [{ ja: '{休|やす}みます' }, { ja: '{休|やす}み' }, b('ngày nghỉ', 'day off')],
    [{ ja: '{答|こた}えます' }, { ja: '{答|こた}え' }, b('câu trả lời', 'answer')]
  ],
  notes: [
    b(
      'Lượt đi và lượt về hay đi với nhau: 行きはバスで、帰りは電車です.',
      'The way there and the way back often come together: 行きはバスで、帰りは電車です.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 顔, 願 (Bài 27) và 題 (Bài 24) có bên phải giống hệt nhau. Bên trái của 顔 có ba nét xiên song song.',
    'The easiest to mix up: 顔, 願 (Unit 27) and 題 (Unit 24) have exactly the same right side. The left of 顔 has three parallel slanted strokes.'
  ),
  b(
    '決 và 映 (Bài 10): bên phải của 映 có một khung đóng ở cả hai phía, bên phải của 決 thì hở ở phía trái. Bên trái của 決 là ba nét nước, giống 洗 (Bài 29).',
    '決 and 映 (Unit 10): the right side of 映 has a frame closed on both sides, that of 決 is open on the left. The left of 決 is the three water strokes, as in 洗 (Unit 29).'
  ),
  b(
    '受 và 取 (Bài 29) đều có phần giống phần dưới của 友 (Bài 9). Phía trên của 受 có bốn nét ngắn và một mái che.',
    '受 and 取 (Unit 29) both hold the lower part of 友 (Unit 9). The top of 受 has four short strokes over a cover.'
  ),
  b(
    '定, 安 (Bài 6) và 家 (Bài 19) đều có mái nhà ở trên. Phần dưới của 定 gần giống phần dưới của 足 (Bài 15).',
    '定, 安 (Unit 6) and 家 (Unit 19) all have a roof on top. The bottom of 定 is close to the bottom of 足 (Unit 15).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('林'),
      ja: '{夏|なつ}{休|やす}みの__{予|よ}{定|てい}__はもう__{決|き}めました__か？',
      meaning: b('Anh đã lên kế hoạch nghỉ hè chưa?', 'Have you decided on your summer plans yet?')
    },
    {
      speaker: person('高橋'),
      ja: 'いいえ、まだ__{決|き}めて__いません。',
      meaning: b('Chưa, tôi vẫn chưa quyết định.', "No, I haven't decided yet.")
    }
  ],
  [
    {
      ja: '{弟|おとうと}は{２|に}{月|がつ}に{大|だい}{学|がく}の__{入|にゅう}{学|がく}{試|し}{験|けん}__を__{受|う}けます__。',
      meaning: b(
        'Tháng 2 em trai tôi thi vào đại học.',
        'My younger brother is taking a university entrance exam in February.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '__{帰|かえ}り__もバスですか？',
      meaning: b('Lúc về anh cũng đi xe buýt à?', 'Are you taking the bus back too?')
    },
    {
      speaker: person('鈴木'),
      ja: 'いいえ、バスは__{遅|おそ}い__ですから、{電|でん}{車|しゃ}で{帰|かえ}ります。',
      meaning: b(
        'Không, xe buýt chậm nên tôi về bằng tàu điện.',
        "No, the bus is slow, so I'm going home by train."
      )
    }
  ],
  [
    {
      ja: '__{小|しょう}{説|せつ}__が{好|す}きですから、__{月|つき}に__{２|に}{回|かい}ぐらい{図|と}{書|しょ}{館|かん}へ{行|い}きます。',
      meaning: b(
        'Tôi thích tiểu thuyết nên mỗi tháng đến thư viện khoảng hai lần.',
        'I like novels, so I go to the library about twice a month.'
      )
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: '{忘|わす}れ{物|もの}を__{見|み}つけました__か？',
      meaning: b('Anh tìm thấy đồ bỏ quên chưa?', 'Did you find what you left behind?')
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ、{電|でん}{車|しゃ}の{中|なか}にありました。',
      meaning: b('Rồi, nó ở trên tàu.', 'Yes, it was on the train.')
    }
  ],
  [
    {
      ja: 'この{犬|いぬ}は__{顔|かお}__がとてもおもしろいです。',
      meaning: b('Con chó này có khuôn mặt rất ngộ nghĩnh.', 'This dog has a very funny face.')
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{子|こ}どもたちと（　　）へ{象|ぞう}を{見|み}に{行|い}きました。',
    choices: ['動物園', '神社', '本社'],
    answer: '動物園',
    word: words.zoo,
    why: b(
      'Tôi đi sở thú xem voi cùng bọn trẻ.',
      'I went to the zoo with the children to see the elephants.'
    )
  },
  {
    ja: '（　　）、{自|じ}{分|ぶん}の{店|みせ}を{持|も}ちたいです。',
    choices: ['帰り', '顔', '将来'],
    answer: '将来',
    word: words.future,
    why: b('Sau này tôi muốn có cửa hàng riêng.', 'In the future I want to have my own shop.')
  },
  {
    ja: '{北|ほっ}{海|かい}{道|どう}は{遠|とお}いですから、（　　）で{行|い}きます。',
    choices: ['教会', '飛行機', '動物園'],
    answer: '飛行機',
    word: words.airplane,
    why: b('Hokkaido ở xa nên tôi đi bằng máy bay.', "Hokkaido is far away, so I'm going by plane.")
  },
  {
    ja: 'この（　　）を{書|か}いた{人|ひと}は{有|ゆう}{名|めい}です。',
    choices: ['小説', '連休', '神社'],
    answer: '小説',
    word: words.novel,
    why: b(
      'Người viết cuốn tiểu thuyết này rất nổi tiếng.',
      'The person who wrote this novel is famous.'
    )
  },
  {
    ja: '{行|い}きは{電|でん}{車|しゃ}でしたが、（　　）は{歩|ある}きました。',
    choices: ['顔', '帰り', '予定'],
    answer: '帰り',
    word: words.wayBack,
    why: b('Lúc đi tôi đi tàu, còn lúc về tôi đi bộ.', 'I went there by train, but I walked back.')
  }
];

/** Four verbs, told apart by what stands before を. */
const verbQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{日|にち}{曜|よう}{日|び}に{英|えい}{語|ご}の{試|し}{験|けん}を（　　）。',
    choices: ['見つけます', '連れて行きます', '受けます'],
    answer: '受けます',
    word: words.takeExam,
    why: b('Chủ nhật tôi thi tiếng Anh.', "I'm taking an English exam on Sunday.")
  },
  {
    ja: 'みんなで{旅|りょ}{行|こう}の{日|ひ}を（　　）。',
    choices: ['決めます', '受けます', '連れて行きます'],
    answer: '決めます',
    word: words.decide,
    why: b('Mọi người cùng chọn ngày đi du lịch.', 'We decide together on the day of the trip.')
  },
  {
    ja: '{犬|いぬ}を{公|こう}{園|えん}へ（　　）。',
    choices: ['決めます', '連れて行きます', '受けます'],
    answer: '連れて行きます',
    word: words.takeAlong,
    why: b(
      'Tôi dẫn chó ra công viên. Từ này dùng cho cả con vật.',
      'I take my dog to the park. The word is used for animals too.'
    )
  },
  {
    ja: '{引|ひ}き{出|だ}しの{中|なか}で{古|ふる}い{写|しゃ}{真|しん}を（　　）。',
    choices: ['受けました', '見つけました', '決めました'],
    answer: '見つけました',
    word: w('{見|み}つけました', 'đã tìm thấy', 'found'),
    why: b('Tôi tìm thấy bức ảnh cũ trong ngăn kéo.', 'I found an old photo in the drawer.')
  }
];

/** The choices share a part: 木, 頁, the frame, the water strokes or 又. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{飛|ひ}{行|こう}（　　）の{中|なか}で{映|えい}{画|が}を{見|み}ました。',
    choices: ['机', '機', '横'],
    answer: '機',
    word: words.airplane,
    why: b(
      'Tôi đã xem phim trên máy bay. 機 là máy, 机 là cái bàn.',
      'I watched a movie on the plane. 機 is a machine, 机 a desk.'
    )
  },
  {
    ja: '{妹|いもうと}は（　　）が{丸|まる}いです。',
    choices: ['顔', '願', '題'],
    answer: '顔',
    word: words.face,
    why: b('Em gái tôi có khuôn mặt tròn.', 'My younger sister has a round face.')
  },
  {
    ja: '{動|どう}{物|ぶつ}（　　）の{前|まえ}で{会|あ}いましょう。',
    choices: ['国', '図', '園'],
    answer: '園',
    word: words.zoo,
    why: b('Hẹn gặp nhau trước sở thú nhé.', "Let's meet in front of the zoo.")
  },
  {
    ja: 'まだ{結|けっ}{婚|こん}{式|しき}の{日|ひ}を（　　）めていません。',
    choices: ['洗', '決', '汚'],
    answer: '決',
    word: w('{決|き}めて', 'quyết định (thể て)', 'to decide (て-form)'),
    why: b('Tôi vẫn chưa chọn ngày cưới.', "I haven't decided on the day of the wedding yet.")
  },
  {
    ja: '{大|だい}{学|がく}{院|いん}の{試|し}{験|けん}を（　　）けました。',
    choices: ['受', '取', '友'],
    answer: '受',
    word: w('{受|う}けました', 'đã dự (thi)', 'took (an exam)'),
    why: b('Tôi đã thi cao học.', 'I took the graduate school exam.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'この__神社__は{木|き}が{多|おお}いです。',
    meaning: b('Đền này có nhiều cây.', 'This shrine has a lot of trees.'),
    choices: ['しんしゃ', 'じんしゃ', 'じんじゃ'],
    answer: 'じんじゃ',
    word: words.shrine
  },
  {
    ja: '{子|こ}どもの__将来__が{心|しん}{配|ぱい}です。',
    meaning: b('Tôi lo cho tương lai của con.', "I'm worried about my child's future."),
    choices: ['しょうらい', 'しょうき', 'しょらい'],
    answer: 'しょうらい',
    word: words.future
  },
  {
    ja: '{５|ご}{月|がつ}に__連休__があります。',
    meaning: b('Tháng 5 có kỳ nghỉ dài.', 'There are consecutive holidays in May.'),
    choices: ['れんやす', 'れんきゅう', 'れんきょう'],
    answer: 'れんきゅう',
    word: words.holidays
  },
  {
    ja: '{駅|えき}の{近|ちか}くに{白|しろ}い__教会__があります。',
    meaning: b('Gần nhà ga có một nhà thờ màu trắng.', 'There is a white church near the station.'),
    choices: ['きょうかい', 'きょかい', 'きょうがい'],
    answer: 'きょうかい',
    word: words.church
  },
  {
    ja: '{土|ど}{曜|よう}{日|び}の__予定__は{何|なん}ですか？',
    meaning: b('Thứ bảy bạn có dự định gì?', 'What are your plans for Saturday?'),
    choices: ['ようてい', 'よてい', 'よやく'],
    answer: 'よてい',
    word: words.plan
  },
  {
    ja: '{日|に}{本|ほん}の__小説__を{読|よ}んだことがありますか？',
    meaning: b(
      'Bạn đã từng đọc tiểu thuyết Nhật Bản chưa?',
      'Have you ever read a Japanese novel?'
    ),
    choices: ['しょせつ', 'こせつ', 'しょうせつ'],
    answer: 'しょうせつ',
    word: words.novel
  },
  {
    ja: '{安|やす}いアパートを__見つけました__。',
    meaning: b('Tôi đã tìm được một căn hộ rẻ.', 'I found a cheap apartment.'),
    choices: ['みつけました', 'みせました', 'かたづけました'],
    answer: 'みつけました',
    word: w('{見|み}つけました', 'đã tìm thấy', 'found')
  },
  {
    ja: '{父|ちち}は{帰|かえ}る{時|じ}{間|かん}が__遅い__です。',
    meaning: b('Bố tôi về nhà muộn.', 'My father comes home late.'),
    choices: ['おくい', 'おそい', 'ふるい'],
    answer: 'おそい',
    word: words.late
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'かお',
    after: '',
    choices: ['願', '題', '顔', '覚'],
    answer: '顔',
    word: words.face
  },
  {
    reading: 'う',
    after: 'けます',
    choices: ['受', '取', '友', '付'],
    answer: '受',
    word: words.takeExam
  },
  {
    reading: 'き',
    after: 'めます',
    choices: ['映', '洗', '汚', '決'],
    answer: '決',
    word: words.decide
  },
  {
    reading: 'どうぶつえん',
    after: '',
    choices: ['動物国', '動物園', '動物図', '動物円'],
    answer: '動物園',
    word: words.zoo
  },
  {
    reading: 'ひこうき',
    after: '',
    choices: ['飛行机', '飛行校', '飛行機', '飛行横'],
    answer: '飛行機',
    word: words.airplane
  },
  {
    reading: 'ほんしゃ',
    after: '',
    choices: ['本社', '本神', '木社', '体社'],
    answer: '本社',
    word: words.headOffice
  }
];

const meaningChoice = {
  garden: b('khu vườn, công viên', 'garden, park'),
  fly: b('bay', 'fly'),
  machine: b('máy móc', 'machine'),
  soon: b('sắp tới, sẽ', 'about to, going to'),
  god: b('thần', 'god'),
  fixed: b('định, cố định', 'fixed, set'),
  face: b('mặt', 'face'),
  receive: b('nhận', 'receive'),
  decide: b('quyết định', 'decide'),
  desk: b('bàn học, bàn làm việc', 'desk'),
  country: b('nước, đất nước', 'country'),
  company: b('công ty, đền', 'company, shrine'),
  take: b('lấy', 'take'),
  wish: b('mong muốn, nhờ', 'wish, request'),
  wash: b('rửa, giặt', 'wash'),
  cheap: b('rẻ; yên ổn', 'cheap; peaceful'),
  house: b('nhà', 'house'),
  school: b('trường học', 'school'),
  friend: b('bạn bè', 'friend'),
  attach: b('gắn, dính', 'attach, stick')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '園',
    choices: [
      meaningChoice.country,
      meaningChoice.garden,
      meaningChoice.house,
      meaningChoice.school
    ],
    answer: meaningChoice.garden,
    word: words.zoo
  },
  {
    kanji: '飛',
    choices: [meaningChoice.take, meaningChoice.machine, meaningChoice.wash, meaningChoice.fly],
    answer: meaningChoice.fly,
    word: words.airplane
  },
  {
    kanji: '機',
    choices: [meaningChoice.machine, meaningChoice.desk, meaningChoice.school, meaningChoice.fly],
    answer: meaningChoice.machine,
    word: words.airplane
  },
  {
    kanji: '将',
    choices: [
      meaningChoice.attach,
      meaningChoice.receive,
      meaningChoice.soon,
      meaningChoice.friend
    ],
    answer: meaningChoice.soon,
    word: words.future
  },
  {
    kanji: '神',
    choices: [meaningChoice.company, meaningChoice.god, meaningChoice.wish, meaningChoice.garden],
    answer: meaningChoice.god,
    word: words.shrine
  },
  {
    kanji: '定',
    choices: [meaningChoice.fixed, meaningChoice.cheap, meaningChoice.house, meaningChoice.soon],
    answer: meaningChoice.fixed,
    word: words.plan
  },
  {
    kanji: '顔',
    choices: [meaningChoice.wish, meaningChoice.god, meaningChoice.decide, meaningChoice.face],
    answer: meaningChoice.face,
    word: words.face
  },
  {
    kanji: '受',
    choices: [
      meaningChoice.take,
      meaningChoice.friend,
      meaningChoice.receive,
      meaningChoice.attach
    ],
    answer: meaningChoice.receive,
    word: words.takeExam
  },
  {
    kanji: '決',
    choices: [meaningChoice.decide, meaningChoice.wash, meaningChoice.fixed, meaningChoice.face],
    answer: meaningChoice.decide,
    word: words.decide
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '園',
    hanViet: 'VIÊN',
    meanings: [meaningChoice.garden],
    kun: [],
    on: ['えん'],
    words: [words.zoo],
    extraWords: [w('{公|こう}{園|えん}', 'công viên', 'park')]
  },
  {
    char: '飛',
    hanViet: 'PHI',
    meanings: [meaningChoice.fly],
    kun: ['と'],
    on: ['ひ'],
    words: [words.airplane],
    extraWords: [w('{飛|と}びます', 'bay', 'to fly')]
  },
  {
    char: '機',
    hanViet: 'CƠ',
    meanings: [meaningChoice.machine],
    kun: [],
    on: ['き'],
    words: [words.airplane],
    extraWords: [w('{機|き}{会|かい}', 'cơ hội, dịp', 'chance, opportunity')]
  },
  {
    char: '将',
    hanViet: 'TƯƠNG',
    meanings: [meaningChoice.soon],
    kun: [],
    on: ['しょう'],
    words: [words.future]
  },
  {
    char: '神',
    hanViet: 'THẦN',
    meanings: [meaningChoice.god],
    kun: ['かみ'],
    on: ['じん'],
    words: [words.shrine],
    extraWords: [w('{神|かみ}', 'vị thần', 'god')]
  },
  {
    char: '定',
    hanViet: 'ĐỊNH',
    meanings: [meaningChoice.fixed],
    kun: [],
    on: ['てい'],
    words: [words.plan]
  },
  {
    char: '顔',
    hanViet: 'NHAN',
    meanings: [meaningChoice.face],
    kun: ['かお'],
    on: [],
    words: [words.face],
    extraWords: [w('{顔|かお}{色|いろ}', 'sắc mặt', 'complexion')]
  },
  {
    char: '受',
    hanViet: 'THỤ',
    meanings: [meaningChoice.receive],
    kun: ['う'],
    on: [],
    words: [words.takeExam],
    extraWords: [w('{受|うけ}{付|つけ}', 'quầy lễ tân, quầy tiếp đón', 'reception desk')],
    note: b(
      'Trong 受付, phần hiragana không viết ra nên 受 đọc là うけ, 付 đọc là つけ.',
      'In 受付 the hiragana is left out, so 受 is read うけ and 付 is read つけ.'
    )
  },
  {
    char: '決',
    hanViet: 'QUYẾT',
    meanings: [meaningChoice.decide],
    kun: ['き'],
    on: [],
    words: [words.decide],
    extraWords: [w('{決|き}まります', 'được quyết định', 'to be decided')]
  }
];

const unit31Content: Unit31Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{飛|ひ}{行|こう}{機|き}',
        meaning: b('máy bay', 'airplane')
      },
      {
        word: '{神|じん}{社|じゃ}',
        meaning: b('đền thờ Thần đạo', 'Shinto shrine')
      },
      {
        word: '{教|きょう}{会|かい}',
        meaning: b('nhà thờ', 'church')
      },
      {
        word: '{動|どう}{物|ぶつ}{園|えん}',
        meaning: b('sở thú', 'zoo')
      }
    ],
    townCaption: b('Một thị trấn nhìn từ trên đồi', 'A town seen from a hill'),
    townNote: b(
      'Trên trời có máy bay (飛行機). Phía dưới, từ trái sang, là đền thờ Thần đạo (神社) với chiếc cổng đỏ, nhà thờ (教会) và sở thú (動物園).',
      'An airplane (飛行機) is flying in the sky. Below, from left to right, are a Shinto shrine (神社) with its red gate, a church (教会) and a zoo (動物園).'
    ),
    scenesCaption: b(
      'Dẫn đi, dự thi, quyết định và tìm thấy',
      'Taking along, taking an exam, deciding and finding'
    ),
    scenes: [
      {
        id: 'takeAlong',
        word: '{連|つ}れて{行|い}きます',
        meaning: b('dẫn đi', 'to take along')
      },
      {
        id: 'exam',
        word: '{受|う}けます',
        meaning: b('dự thi', 'to take an exam')
      },
      {
        id: 'decide',
        word: '{決|き}めます',
        meaning: b('quyết định', 'to decide')
      },
      {
        id: 'find',
        word: '{見|み}つけます',
        meaning: b('tìm thấy', 'to find')
      }
    ]
  },
  partA: {
    kanji: '園飛機将神',
    groups: groupsA,
    tables: [companyTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '定顔受決',
    groups: groupsB,
    tables: [nounTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '31-A',
        '31-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Chọn động từ', 'Choose the verb'),
      hint: taskHint(
        'Nhìn từ đứng trước を rồi chọn động từ đi với nó.',
        'Look at the word before を and choose the verb that goes with it.',
        '31-A',
        '31-B'
      ),
      questions: verbQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '31-A',
        '31-B'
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
export function getUnit31Content(locale: Locale): Unit31Content {
  return unitContentIn(unit31Content, locale);
}
