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

/** Unit 46: he and she, entering and leaving school, causes, and verbs in pairs. Written for this page only. */

export type Unit46Scene = 'couple' | 'graduate' | 'cause' | 'staff';

/** What the opening picture says. */
export type Unit46Picture<T = string> = {
  gardenCaption: T;
  gardenNote: T;
  /** What happens in the garden, from left to right. */
  garden: Unit46Word<T>[];
  scenesCaption: T;
  scenes: (Unit46Word<T> & { id: Unit46Scene })[];
};

export type Unit46Word<T = string> = {
  word: string;
  meaning: T;
};

export type Unit46Content<T = string> = UnitContent<T> & { picture: Unit46Picture<T> };

const words = {
  he: w('{彼|かれ}', 'anh ấy; bạn trai (người yêu)', 'he; boyfriend'),
  she: w('{彼|かの}{女|じょ}', 'chị ấy; bạn gái (người yêu)', 'she; girlfriend'),
  cause: w('{原|げん}{因|いん}', 'nguyên nhân', 'cause'),
  staff: w('{係|かかり}{員|いん}', 'người phụ trách', 'person in charge, attendant'),
  handOver: w('{渡|わた}します', 'đưa, trao', 'to hand over, to give'),
  graduate: w('{卒|そつ}{業|ぎょう}します', 'tốt nghiệp', 'to graduate'),
  enterSchool: w('{入|にゅう}{学|がく}します', 'nhập học, vào học', 'to enter a school'),
  halfYear: w('{半|はん}{年|とし}', 'nửa năm', 'half a year'),
  consult: w(
    '{相|そう}{談|だん}します',
    'bàn bạc, xin ý kiến',
    'to talk something over, to ask for advice'
  ),
  arrive: w(
    '{届|とど}きます',
    'đến nơi, được giao tới (hàng, thư, ...)',
    'to be delivered, to reach (a parcel, a letter)'
  ),
  headFor: w('{向|む}かいます', 'đi về phía, hướng tới', 'to head for'),
  dry: w('{乾|かわ}きます', 'khô (quần áo, không khí, ...)', 'to get dry (clothes, air)'),
  grill: w('{焼|や}きます', 'nướng, đốt', 'to grill, to bake, to burn'),
  beGrilled: w(
    '{焼|や}けます',
    'chín (đồ nướng); cháy (nhà, rừng, ...)',
    'to be done (grilled, baked); to burn down (a house, a forest)'
  ),
  condition: w(
    '{具|ぐ}{合|あい}',
    'tình trạng (sức khỏe, máy móc, ...)',
    'condition (of health, a machine)'
  ),
  beTidied: w(
    '{片|かた}づきます',
    'được dọn gọn (phòng); xong (công việc)',
    'to become tidy (a room); to be finished (work)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Anh ấy và chị ấy', 'He and she'),
    words: [words.he, words.she],
    notes: [
      b(
        'Chữ 彼 đọc là かれ khi đứng một mình, nhưng trong 彼女 nó đọc là かの và 女 đọc là じょ.',
        '彼 is かれ on its own, but in 彼女 it is read かの, with 女 read じょ.'
      ),
      b(
        'Hai từ này còn có nghĩa là người yêu: 彼と結婚します là "tôi sẽ kết hôn với bạn trai". Nghe cả câu để biết là nghĩa nào.',
        'Both can also mean the person you are dating: 彼と結婚します is "I am going to marry my boyfriend". The sentence tells you which.'
      )
    ]
  },
  {
    title: b('Nguyên nhân và người phụ trách', 'Causes and the person in charge'),
    words: [words.cause, words.staff, words.handOver],
    notes: [
      b(
        '原因 là 原 (Bài 37) + 因. Hỏi nguyên nhân của việc gì thì nói ～の原因: 火事の原因.',
        '原因 is 原 (Unit 37) + 因. The cause of something is ～の原因: 火事の原因.'
      ),
      b(
        '係員 là 係 (phụ trách) + 員 (người của một nơi, Bài 3), đọc là かかりいん. Đây là người trông coi, giúp đỡ khách ở bãi đỗ xe, bảo tàng, nhà ga.',
        '係員 is 係 (in charge) + 員 (member of staff, Unit 3), read かかりいん: the person who looks after visitors in a parking lot, a museum or a station.'
      ),
      b(
        '渡します là đưa một vật cho ai (人に物を渡します). 渡ります (Bài 36) là băng qua (橋を渡ります). Cùng một chữ, chỉ khác し và り.',
        '渡します is to hand something to a person (人に物を渡します). 渡ります (Unit 36) is to cross (橋を渡ります). The kanji is the same, only し and り differ.'
      )
    ]
  },
  {
    title: b('Vào trường và ra trường', 'Entering and leaving school'),
    words: [words.enterSchool, words.graduate, words.halfYear],
    notes: [
      b(
        'Vào học trường nào thì dùng に: 大学に入学します. Tốt nghiệp trường nào thì dùng を: 大学を卒業します.',
        'You enter a school with に (大学に入学します) and graduate from it with を (大学を卒業します).'
      ),
      b(
        'Trong 半年, chữ 年 đọc là とし, không phải ねん. So sánh với 半分 (はんぶん).',
        'In 半年, 年 is read とし, not ねん. Compare 半分 (はんぶん).'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 因 và 困 (Bài 39). Trong khung của 因 là 大, trong khung của 困 là 木.',
    'The easiest to mix up: 因 and 困 (Unit 39). Inside the frame 因 has 大, 困 has 木.'
  ),
  b(
    '彼 và 波 (Bài 27) có bên phải giống nhau. Bên trái của 彼 là 彳 (như trong 行, Bài 5), bên trái của 波 là 氵 (nước).',
    '彼 and 波 (Unit 27) have the same right side. On the left, 彼 has 彳 (as in 行, Unit 5) and 波 has 氵 (water).'
  ),
  b(
    'Bên phải của 係 là 糸 có thêm một nét phẩy ở trên cùng. 糸 cũng có trong 紙 (Bài 10) và 絵 (Bài 37), nhưng ở bên trái.',
    'The right side of 係 is 糸 with one more slanted stroke on top. 糸 is also in 紙 (Unit 10) and 絵 (Unit 37), but on the left.'
  ),
  b(
    '卒 và 座 (Bài 27) đều có hai chữ 人 nhỏ đứng cạnh nhau. Bên dưới hai chữ 人 của 卒 là 十.',
    '卒 and 座 (Unit 27) both have two small 人 side by side. Under them, 卒 has 十.'
  ),
  b(
    'Khi viết 業, ba nét ngang ở giữa dài ngắn khác nhau: nét dưới cùng dài nhất.',
    'When you write 業, the three horizontal lines in the middle differ in length: the lowest is the longest.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('中川'),
      ja: 'あの{人|ひと}はだれですか？',
      meaning: b('Người kia là ai vậy?', 'Who is that?')
    },
    {
      speaker: person('トム'),
      ja: '__{彼|かれ}__は{新|あたら}しい{留|りゅう}{学|がく}{生|せい}です。{先|せん}{週|しゅう}{来|き}たばかりです。',
      meaning: b(
        'Anh ấy là du học sinh mới. Anh ấy vừa đến tuần trước.',
        'He is a new international student. He only came last week.'
      )
    }
  ],
  [
    {
      ja: '__{彼|かの}{女|じょ}__は{去|きょ}{年|ねん}{大|だい}{学|がく}を__{卒|そつ}{業|ぎょう}して__、{今|いま}は{銀|ぎん}{行|こう}で{働|はたら}いています。',
      meaning: b(
        'Chị ấy tốt nghiệp đại học năm ngoái, bây giờ làm việc ở ngân hàng.',
        'She graduated from university last year and now works at a bank.'
      )
    }
  ],
  [
    {
      speaker: woman('記者'),
      ja: '{火|か}{事|じ}の__{原|げん}{因|いん}__がわかりましたか？',
      meaning: b(
        'Đã biết nguyên nhân vụ cháy chưa anh?',
        'Have you found out the cause of the fire?'
      )
    },
    {
      speaker: man('警官'),
      ja: 'いいえ。{今|いま}、{調|しら}べているところです。',
      meaning: b('Chưa. Bây giờ chúng tôi đang điều tra.', "No. We're looking into it now.")
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'すみません。この{書|しょ}{類|るい}はどうしたらいいですか？',
      meaning: b(
        'Xin lỗi, giấy tờ này tôi phải làm thế nào ạ?',
        'Excuse me, what should I do with these papers?'
      )
    },
    {
      speaker: man('社員'),
      ja: '{受|うけ}{付|つけ}の__{係|かかり}{員|いん}__に__{渡|わた}して__ください。',
      meaning: b(
        'Chị đưa cho người phụ trách ở quầy lễ tân nhé.',
        'Please hand them to the person at the reception desk.'
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は{来|らい}{年|ねん}の{４月|しがつ}に{高|こう}{校|こう}に__{入|にゅう}{学|がく}します__。',
      meaning: b(
        'Tháng 4 năm sau em trai tôi vào học cấp ba.',
        'My younger brother starts high school next April.'
      )
    }
  ],
  [
    {
      ja: '{日|に}{本|ほん}へ{来|き}て__{半|はん}{年|とし}__になりますが、{漢|かん}{字|じ}はまだ{少|すこ}ししか{読|よ}めません。',
      meaning: b(
        'Tôi đến Nhật được nửa năm rồi nhưng vẫn chỉ đọc được một ít chữ Hán.',
        'I have been in Japan for half a year, but I can still read only a few kanji.'
      )
    }
  ],
  [
    {
      ja: '{姉|あね}は{来|らい}{月|げつ}、__{彼|かれ}__と{結|けっ}{婚|こん}します。',
      meaning: b(
        'Tháng sau chị tôi kết hôn với bạn trai.',
        'My older sister is getting married to her boyfriend next month.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Bàn bạc, giao đến và đi về phía', 'Asking for advice, arriving and heading for'),
    words: [words.consult, words.arrive, words.headFor],
    notes: [
      b(
        'Ba động từ này đều đi với に. Người mình hỏi ý kiến: 先生に相談します. Nơi hoặc người nhận: うちに届きます. Nơi mình đi tới: 駅に向かいます.',
        'All three verbs take に. The person you ask: 先生に相談します. The place or person that receives: うちに届きます. The place you head for: 駅に向かいます.'
      ),
      b(
        '届きます nói về thứ được gửi đi (hàng, thư, mail). Người hay tàu xe đến nơi thì dùng 着きます (Bài 20).',
        '届きます is for things that were sent (parcels, letters, emails). People and trains arrive with 着きます (Unit 20).'
      ),
      b(
        'Chữ 向 đọc là む trong 向かいます, cũng như trong 向こう (Bài 35).',
        '向 is read む in 向かいます, as in 向こう (Unit 35).'
      )
    ]
  },
  {
    title: b('Khô và nướng', 'Drying and grilling'),
    words: [words.dry, words.grill, words.beGrilled],
    notes: [
      b(
        '焼きます là việc người làm (魚を焼きます). 焼けます là kết quả (魚が焼けました: cá đã chín), cũng dùng khi nhà, rừng bị cháy (家が焼けました).',
        '焼きます is what a person does (魚を焼きます). 焼けます is the result (魚が焼けました: the fish is done), and also a house or forest burning down (家が焼けました).'
      ),
      b('Bên trái của 焼 là 火 (lửa, Bài 1).', 'The left side of 焼 is 火 (fire, Unit 1).')
    ]
  },
  {
    title: b('Chữ đã biết, từ mới', 'Known kanji, new words'),
    words: [words.condition, words.beTidied],
    notes: [
      b(
        '具合が悪い là không khỏe (người) hoặc trục trặc (máy móc): 体の具合が悪い, パソコンの具合が悪い.',
        '具合が悪い is to feel unwell, or to be out of order: 体の具合が悪い, パソコンの具合が悪い.'
      ),
      b(
        '片づけます (Bài 30) là dọn: 部屋を片づけます. 片づきます là đã gọn, đã xong: 部屋が片づきました, 仕事が片づきました.',
        '片づけます (Unit 30) is to tidy up: 部屋を片づけます. 片づきます is to get tidy or finished: 部屋が片づきました, 仕事が片づきました.'
      )
    ]
  }
];

const pairTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: động từ đi với を và với が', 'Summary: verbs with を and with が'),
  columns: [b('Nghĩa', 'Meaning'), { ja: '～を' }, { ja: '～が' }],
  rows: [
    [b('nướng / chín', 'grill / be done'), { ja: '{焼|や}きます' }, { ja: '{焼|や}けます' }],
    [b('dọn / gọn', 'tidy / get tidy'), { ja: '{片|かた}づけます' }, { ja: '{片|かた}づきます' }],
    [b('đổi / thay đổi', 'change'), { ja: '{変|か}えます' }, { ja: '{変|か}わります' }],
    [b('làm tiếp / kéo dài', 'continue'), { ja: '{続|つづ}けます' }, { ja: '{続|つづ}きます' }]
  ],
  notes: [
    b(
      'Động từ đi với を nói việc người làm. Động từ đi với が nói sự việc hoặc kết quả, không nói ai làm.',
      'The を verbs say what a person does. The が verbs say what happens or the result, not who did it.'
    )
  ]
};

const aiTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các từ có chữ 合', 'Summary: words with 合'),
  columns: [b('Nghĩa', 'Meaning'), b('Từ', 'Word'), b('Cách đọc của 合', 'Reading of 合')],
  rows: [
    [b('sự thuận tiện', 'convenience'), { ja: '{都|つ}{合|ごう}' }, { ja: 'ごう' }],
    [b('trận đấu', 'match'), { ja: '{試|し}{合|あい}' }, { ja: 'あい' }],
    [b('trường hợp', 'case'), { ja: '{場|ば}{合|あい}' }, { ja: 'あい' }],
    [b('tình trạng', 'condition'), { ja: '{具|ぐ}{合|あい}' }, { ja: 'あい' }],
    [b('kịp giờ', 'to be in time'), { ja: '{間|ま}に{合|あ}います' }, { ja: 'あ' }]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 乾 và 朝 (Bài 4) có bên trái giống hệt nhau. Bên phải của 朝 là 月.',
    'Easy to mix up: 乾 and 朝 (Unit 4) have exactly the same left side. The right side of 朝 is 月.'
  ),
  b(
    '談, 話 (Bài 9) và 語 (Bài 10) đều có 言 ở bên trái và đều nói về lời nói. Bên phải của 談 là hai chữ 火 chồng lên nhau.',
    '談, 話 (Unit 9) and 語 (Unit 10) all have 言 on the left and are about speech. The right side of 談 is two 火, one above the other.'
  ),
  b(
    '相 là 木 đứng cạnh 目. Chữ 箱 (Bài 30) có 相 ở phần dưới.',
    '相 is 木 next to 目. 箱 (Unit 30) has 相 in its lower part.'
  ),
  b(
    '届 và 屋 (Bài 20) có khung ngoài giống nhau. Bên trong 届 giống chữ 田 (Bài 1) với nét dọc nhô lên trên.',
    '届 and 屋 (Unit 20) have the same outer frame. The inside of 届 looks like 田 (Unit 1) with the vertical line sticking out at the top.'
  ),
  b(
    '焼 và 洗 (Bài 29) có hai nét cuối giống nhau. Bên trái của 焼 là 火 (lửa), bên trái của 洗 là 氵 (nước).',
    '焼 and 洗 (Unit 29) end in the same two strokes. On the left, 焼 has 火 (fire) and 洗 has 氵 (water).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: man('社員'),
      ja: '{会|かい}{社|しゃ}を{辞|や}めようと{思|おも}っています。',
      meaning: b('Tôi đang định nghỉ việc ở công ty.', "I'm thinking of quitting my job.")
    },
    {
      speaker: person('佐藤'),
      ja: '{決|き}める{前|まえ}に、ご{家|か}{族|ぞく}に__{相|そう}{談|だん}した__ほうがいいですよ。',
      meaning: b(
        'Trước khi quyết định, anh nên bàn với gia đình.',
        'You should talk it over with your family before you decide.'
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: '{荷|に}{物|もつ}はもう__{届|とど}きました__か？',
      meaning: b('Hàng đã đến chưa anh?', 'Has the parcel arrived yet?')
    },
    {
      speaker: person('高橋'),
      ja: 'まだです。でも、{今日|きょう}__{届|とど}く__はずです。',
      meaning: b('Chưa. Nhưng chắc là hôm nay sẽ đến.', 'Not yet. But it should arrive today.')
    }
  ],
  [
    {
      ja: '{天|てん}{気|き}がよかったので、{洗|せん}{濯|たく}{物|もの}がすぐ__{乾|かわ}きました__。',
      meaning: b(
        'Vì trời đẹp nên quần áo giặt khô ngay.',
        'The weather was nice, so the laundry dried quickly.'
      )
    }
  ],
  [
    {
      speaker: woman('妻'),
      ja: '{魚|さかな}はもう__{焼|や}きました__か？',
      meaning: b('Anh đã nướng cá chưa?', 'Have you grilled the fish yet?')
    },
    {
      speaker: man('夫'),
      ja: 'ええ。ちょうど__{焼|や}けた__ところです。{早|はや}く{食|た}べましょう。',
      meaning: b('Rồi. Cá vừa chín xong. Mình ăn luôn đi.', "Yes, it's just done. Let's eat.")
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '{朝|あさ}から{体|からだ}の__{具|ぐ}{合|あい}__が{悪|わる}いんです。',
      meaning: b(
        'Từ sáng tôi thấy trong người không khỏe.',
        "I've been feeling unwell since this morning."
      )
    },
    {
      speaker: man('課長'),
      ja: 'じゃ、{今日|きょう}は{早|はや}く{帰|かえ}って、ゆっくり{休|やす}んでください。',
      meaning: b(
        'Vậy hôm nay chị về sớm rồi nghỉ ngơi đi nhé.',
        'Then go home early today and take a good rest.'
      )
    }
  ],
  [
    {
      ja: '{仕|し}{事|ごと}がやっと__{片|かた}づいた__ので、{今|いま}{空|くう}{港|こう}に__{向|む}かって__います。',
      meaning: b(
        'Công việc cuối cùng cũng xong nên bây giờ tôi đang đi ra sân bay.',
        "My work is finally done, so I'm on my way to the airport now."
      )
    }
  ],
  [
    {
      ja: '{火|か}{事|じ}で、{古|ふる}いお{寺|てら}が__{焼|や}けて__しまいました。',
      meaning: b(
        'Một ngôi chùa cổ đã bị cháy mất trong vụ hỏa hoạn.',
        'An old temple burned down in a fire.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{大|だい}{学|がく}を（　　）したら、{国|くに}へ{帰|かえ}ります。',
    choices: ['入学', '相談', '卒業'],
    answer: '卒業',
    word: words.graduate,
    why: b(
      'Tốt nghiệp đại học xong tôi sẽ về nước. 入学 đi với に, không đi với を.',
      "I'll go back to my country after I graduate. 入学 takes に, not を."
    )
  },
  {
    ja: '{警|けい}{察|さつ}が{事|じ}{故|こ}の（　　）を{調|しら}べています。',
    choices: ['原因', '半年', '具合'],
    answer: '原因',
    word: words.cause,
    why: b(
      'Cảnh sát đang điều tra nguyên nhân tai nạn.',
      'The police are looking into the cause of the accident.'
    )
  },
  {
    ja: 'わからないことは、{先|せん}{生|せい}に（　　）します。',
    choices: ['卒業', '相談', '入学'],
    answer: '相談',
    word: words.consult,
    why: b(
      'Có điều gì không hiểu thì tôi hỏi ý kiến thầy.',
      'When there is something I do not understand, I ask my teacher for advice.'
    )
  },
  {
    ja: 'パソコンの（　　）が{悪|わる}いので、{直|なお}してもらいます。',
    choices: ['係員', '原因', '具合'],
    answer: '具合',
    word: words.condition,
    why: b(
      'Máy tính bị trục trặc nên tôi nhờ sửa.',
      "My computer isn't working well, so I'm having it fixed."
    )
  },
  {
    ja: '{美|び}{術|じゅつ}{館|かん}の（　　）に{切|きっ}{符|ぷ}を{見|み}せました。',
    choices: ['係員', '半年', '彼女'],
    answer: '係員',
    word: words.staff,
    why: b(
      'Tôi đã cho người phụ trách ở bảo tàng mỹ thuật xem vé.',
      'I showed my ticket to the attendant at the art museum.'
    )
  },
  {
    ja: '{国|くに}を{出|で}てから、もう（　　）になりました。',
    choices: ['具合', '半年', '原因'],
    answer: '半年',
    word: words.halfYear,
    why: b(
      'Tôi rời quê hương đến nay đã được nửa năm.',
      'It has already been half a year since I left my country.'
    )
  }
];

/** Verbs in pairs: the particle or the subject tells which one fits. */
const pairQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{朝|あさ}ごはんに{魚|さかな}を（　　）。',
    choices: ['焼けました', '焼きました', '届きました'],
    answer: '焼きました',
    word: w('{焼|や}きました', 'đã nướng', 'grilled'),
    why: b(
      'Tôi đã nướng cá cho bữa sáng. Có を nên dùng 焼きます.',
      'I grilled some fish for breakfast. を calls for 焼きます.'
    )
  },
  {
    ja: '{仕|し}{事|ごと}がやっと（　　）。',
    choices: ['片づけました', '渡しました', '片づきました'],
    answer: '片づきました',
    word: w('{片|かた}づきました', 'đã xong', 'was finished'),
    why: b(
      'Công việc cuối cùng cũng xong. Có が nên dùng 片づきます.',
      'The work is finally done. が calls for 片づきます.'
    )
  },
  {
    ja: '{友|とも}{達|だち}にノートを（　　）。',
    choices: ['渡しました', '渡りました', '届きました'],
    answer: '渡しました',
    word: w('{渡|わた}しました', 'đã đưa', 'handed over'),
    why: b(
      'Tôi đã đưa quyển vở cho một người bạn. Đưa một vật thì dùng 渡します.',
      'I handed the notebook to a friend. Handing something over is 渡します.'
    )
  },
  {
    ja: '{使|つか}ったお{皿|さら}を（　　）。',
    choices: ['片づきました', '片づけました', '乾きました'],
    answer: '片づけました',
    word: w('{片|かた}づけました', 'đã dọn gọn, đã cất gọn', 'put away, tidied up'),
    why: b(
      'Tôi đã cất gọn đĩa dùng xong. Có を nên dùng 片づけます.',
      'I put away the plates I had used. を calls for 片づけます.'
    )
  },
  {
    ja: '{信|しん}{号|ごう}が{青|あお}になってから、{道|みち}を（　　）。',
    choices: ['渡しました', '向かいました', '渡りました'],
    answer: '渡りました',
    word: w('{渡|わた}りました', 'đã băng qua', 'crossed'),
    why: b(
      'Đèn chuyển xanh rồi tôi mới sang đường. Băng qua đường thì dùng 渡ります.',
      'I crossed the street after the light turned green. Crossing is 渡ります.'
    )
  }
];

/** The choices share a part: 囗, 皮, the left side of 乾, 尸, 言 or 糸. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{病|びょう}{気|き}の原（　　）がわかりません。',
    choices: ['困', '国', '因'],
    answer: '因',
    word: words.cause,
    why: b(
      'Tôi không biết nguyên nhân của bệnh. Trong khung là 大.',
      "I don't know the cause of the illness. Inside the frame there is 大."
    )
  },
  {
    ja: '（　　）は{料|りょう}{理|り}が{上手|じょうず}です。',
    choices: ['彼', '波', '役'],
    answer: '彼',
    word: words.he,
    why: b('Anh ấy nấu ăn giỏi.', 'He is good at cooking.')
  },
  {
    ja: '{靴|くつ}{下|した}がまだ（　　）いていません。',
    choices: ['朝', '乾', '動'],
    answer: '乾',
    word: w('{乾|かわ}いていません', 'chưa khô', 'not dry yet'),
    why: b('Tất vẫn chưa khô.', "The socks aren't dry yet.")
  },
  {
    ja: '{母|はは}から{手|て}{紙|がみ}が（　　）きました。',
    choices: ['屋', '起', '届'],
    answer: '届',
    word: w('{届|とど}きました', 'đã đến (thư, hàng)', 'arrived (a letter, a parcel)'),
    why: b('Thư của mẹ tôi đã đến.', 'A letter from my mother has arrived.')
  },
  {
    ja: '{両|りょう}{親|しん}に相（　　）してから、{決|き}めます。',
    choices: ['談', '話', '語'],
    answer: '談',
    word: words.consult,
    why: b(
      'Tôi bàn với bố mẹ rồi mới quyết định. Bên phải của 談 là hai chữ 火.',
      "I'll decide after I talk it over with my parents. The right side of 談 is two 火."
    )
  },
  {
    ja: '（　　）員に{道|みち}を{聞|き}きました。',
    choices: ['紙', '係', '絵'],
    answer: '係',
    word: words.staff,
    why: b('Tôi đã hỏi đường người phụ trách.', 'I asked the attendant for directions.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '__彼女__は{日|に}{本|ほん}の{歌|うた}が{好|す}きです。',
    meaning: b('Chị ấy thích bài hát Nhật Bản.', 'She likes Japanese songs.'),
    choices: ['かれじょ', 'かのじょ', 'かのおんな'],
    answer: 'かのじょ',
    word: words.she
  },
  {
    ja: '{失|しっ}{敗|ぱい}の__原因__を{考|かんが}えます。',
    meaning: b('Tôi suy nghĩ về nguyên nhân thất bại.', 'I think about why it failed.'),
    choices: ['げんいん', 'けんいん', 'げいいん'],
    answer: 'げんいん',
    word: words.cause
  },
  {
    ja: '{来|らい}{年|ねん}の{春|はる}、{高|こう}{校|こう}を__卒業します__。',
    meaning: b(
      'Mùa xuân năm sau tôi tốt nghiệp cấp ba.',
      'I graduate from high school next spring.'
    ),
    choices: ['そうぎょうします', 'そつごうします', 'そつぎょうします'],
    answer: 'そつぎょうします',
    word: words.graduate
  },
  {
    ja: '{荷|に}{物|もつ}を__係員__に{見|み}せました。',
    meaning: b('Tôi đã cho người phụ trách xem hành lý.', 'I showed my bags to the attendant.'),
    choices: ['かかりいん', 'けいいん', 'えきいん'],
    answer: 'かかりいん',
    word: words.staff
  },
  {
    ja: '{髪|かみ}がすぐ__乾きます__。',
    meaning: b('Tóc tôi khô ngay.', 'My hair dries quickly.'),
    choices: ['とどきます', 'かわきます', 'みがきます'],
    answer: 'かわきます',
    word: words.dry
  },
  {
    ja: 'この{荷|に}{物|もつ}はあした__届きます__。',
    meaning: b('Hàng này ngày mai sẽ đến.', 'This parcel will arrive tomorrow.'),
    choices: ['つづきます', 'うごきます', 'とどきます'],
    answer: 'とどきます',
    word: words.arrive
  },
  {
    ja: '__半年__{前|まえ}に{引|ひ}っ{越|こ}ししました。',
    meaning: b('Tôi chuyển nhà nửa năm trước.', 'I moved half a year ago.'),
    choices: ['はんとし', 'はんねん', 'はんどし'],
    answer: 'はんとし',
    word: words.halfYear
  },
  {
    ja: '{机|つくえ}の{上|うえ}が__片づきました__。',
    meaning: b('Mặt bàn đã gọn gàng.', 'The desk is tidy now.'),
    choices: ['きづきました', 'かたづきました', 'ちかづきました'],
    answer: 'かたづきました',
    word: w('{片|かた}づきました', 'đã gọn gàng', 'became tidy')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'かれ',
    after: '',
    choices: ['波', '役', '彼', '後'],
    answer: '彼',
    word: words.he
  },
  {
    reading: 'そうだん',
    after: 'します',
    choices: ['相談', '箱談', '相話', '相語'],
    answer: '相談',
    word: words.consult
  },
  {
    reading: 'や',
    after: 'きます',
    choices: ['洗', '焼', '秋', '先'],
    answer: '焼',
    word: words.grill
  },
  {
    reading: 'ぐあい',
    after: '',
    choices: ['真合', '具会', '員合', '具合'],
    answer: '具合',
    word: words.condition
  },
  {
    reading: 'む',
    after: 'かいます',
    choices: ['向', '同', '何', '回'],
    answer: '向',
    word: words.headFor
  },
  {
    reading: 'わた',
    after: 'します',
    choices: ['度', '返', '渡', '港'],
    answer: '渡',
    word: words.handOver
  }
];

const meaningChoice = {
  he: b('anh ấy', 'he'),
  reason: b('nguyên nhân', 'cause'),
  inCharge: b('phụ trách, liên quan', 'in charge'),
  finish: b('xong, kết thúc (khóa học)', 'to finish (a course)'),
  trade: b('công việc, nghề nghiệp', 'work, business'),
  mutual: b('lẫn nhau, cùng nhau', 'each other, together'),
  talk: b('bàn bạc, nói chuyện', 'to discuss, to talk'),
  dry: b('khô', 'dry'),
  deliver: b('đến nơi, giao tới', 'to reach, to be delivered'),
  grill: b('nướng, đốt', 'to grill, to burn'),
  wave: b('sóng', 'wave'),
  trouble: b('gặp khó khăn', 'to be in trouble'),
  morning: b('buổi sáng', 'morning'),
  shop: b('cửa hàng', 'shop'),
  wash: b('rửa, giặt', 'to wash'),
  box: b('cái hộp', 'box'),
  sit: b('ngồi', 'to sit'),
  paper: b('giấy', 'paper'),
  country: b('đất nước', 'country'),
  picture: b('bức tranh', 'picture'),
  language: b('ngôn ngữ', 'language')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '焼',
    choices: [meaningChoice.wash, meaningChoice.grill, meaningChoice.dry, meaningChoice.morning],
    answer: meaningChoice.grill,
    word: words.grill
  },
  {
    kanji: '彼',
    choices: [meaningChoice.wave, meaningChoice.sit, meaningChoice.he, meaningChoice.mutual],
    answer: meaningChoice.he,
    word: words.he
  },
  {
    kanji: '因',
    choices: [
      meaningChoice.reason,
      meaningChoice.trouble,
      meaningChoice.country,
      meaningChoice.box
    ],
    answer: meaningChoice.reason,
    word: words.cause
  },
  {
    kanji: '乾',
    choices: [meaningChoice.morning, meaningChoice.wash, meaningChoice.wave, meaningChoice.dry],
    answer: meaningChoice.dry,
    word: words.dry
  },
  {
    kanji: '相',
    choices: [meaningChoice.box, meaningChoice.mutual, meaningChoice.paper, meaningChoice.shop],
    answer: meaningChoice.mutual,
    word: words.consult
  },
  {
    kanji: '卒',
    choices: [
      meaningChoice.sit,
      meaningChoice.country,
      meaningChoice.deliver,
      meaningChoice.finish
    ],
    answer: meaningChoice.finish,
    word: words.graduate
  },
  {
    kanji: '談',
    choices: [
      meaningChoice.language,
      meaningChoice.grill,
      meaningChoice.talk,
      meaningChoice.picture
    ],
    answer: meaningChoice.talk,
    word: words.consult
  },
  {
    kanji: '届',
    choices: [
      meaningChoice.deliver,
      meaningChoice.shop,
      meaningChoice.trouble,
      meaningChoice.reason
    ],
    answer: meaningChoice.deliver,
    word: words.arrive
  },
  {
    kanji: '係',
    choices: [
      meaningChoice.paper,
      meaningChoice.inCharge,
      meaningChoice.picture,
      meaningChoice.finish
    ],
    answer: meaningChoice.inCharge,
    word: words.staff
  },
  {
    kanji: '業',
    choices: [meaningChoice.talk, meaningChoice.he, meaningChoice.trade, meaningChoice.language],
    answer: meaningChoice.trade,
    word: words.graduate
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '彼',
    hanViet: 'BỈ',
    meanings: [meaningChoice.he],
    kun: ['かれ', 'かの'],
    on: [],
    words: [words.he, words.she]
  },
  {
    char: '因',
    hanViet: 'NHÂN',
    meanings: [meaningChoice.reason],
    kun: [],
    on: ['いん'],
    words: [words.cause]
  },
  {
    char: '係',
    hanViet: 'HỆ',
    meanings: [meaningChoice.inCharge],
    kun: ['かかり'],
    on: ['けい'],
    words: [words.staff],
    extraWords: [w('{関|かん}{係|けい}', 'quan hệ, mối liên quan', 'relation, connection')]
  },
  {
    char: '卒',
    hanViet: 'TỐT',
    meanings: [meaningChoice.finish],
    kun: [],
    on: ['そつ'],
    words: [words.graduate],
    extraWords: [
      w('{卒|そつ}{業|ぎょう}{式|しき}', 'lễ tốt nghiệp', 'graduation ceremony'),
      w('{卒|そつ}{業|ぎょう}{生|せい}', 'người đã tốt nghiệp', 'graduate')
    ]
  },
  {
    char: '業',
    hanViet: 'NGHIỆP',
    meanings: [meaningChoice.trade],
    kun: [],
    on: ['ぎょう'],
    words: [words.graduate],
    extraWords: [
      w('{授|じゅ}{業|ぎょう}', 'giờ học, tiết học', 'class, lesson'),
      w('{工|こう}{業|ぎょう}', 'công nghiệp', 'manufacturing industry')
    ]
  },
  {
    char: '相',
    hanViet: 'TƯƠNG, TƯỚNG',
    meanings: [meaningChoice.mutual],
    kun: [],
    on: ['そう', 'しょう'],
    words: [words.consult],
    extraWords: [w('{首|しゅ}{相|しょう}', 'thủ tướng', 'prime minister')]
  },
  {
    char: '談',
    hanViet: 'ĐÀM',
    meanings: [meaningChoice.talk],
    kun: [],
    on: ['だん'],
    words: [words.consult]
  },
  {
    char: '乾',
    hanViet: 'CAN, CÀN, KIỀN',
    meanings: [meaningChoice.dry],
    kun: ['かわ'],
    on: ['かん'],
    words: [words.dry],
    extraWords: [w('{乾|かん}{杯|ぱい}', 'cạn ly', 'cheers')]
  },
  {
    char: '届',
    hanViet: 'GIỚI',
    meanings: [meaningChoice.deliver],
    kun: ['とど'],
    on: [],
    words: [words.arrive]
  },
  {
    char: '焼',
    hanViet: 'THIÊU',
    meanings: [meaningChoice.grill],
    kun: ['や'],
    on: [],
    words: [words.grill, words.beGrilled],
    extraWords: [
      w('{焼|や}き{鳥|とり}', 'thịt gà xiên nướng', 'grilled chicken skewers'),
      w('{日|ひ}{焼|や}け', 'cháy nắng', 'sunburn')
    ]
  }
];

const unit46Content: Unit46Content<Bilingual> = {
  picture: {
    gardenCaption: b('Một ngày nắng ngoài vườn', 'A sunny day in the garden'),
    gardenNote: b(
      'Nhìn tranh từ trái sang phải: áo và khăn đang khô dần dưới nắng, người đàn ông nướng cá, hai người bàn chuyện với nhau, còn ngoài cổng thì hàng vừa đến.',
      'From left to right: a shirt and a towel are drying in the sun, a man is grilling fish, two people are talking something over, and a parcel has just arrived at the gate.'
    ),
    garden: [
      {
        word: '{乾|かわ}きます',
        meaning: b('khô', 'to get dry')
      },
      {
        word: '{焼|や}きます',
        meaning: b('nướng', 'to grill')
      },
      {
        word: '{相|そう}{談|だん}します',
        meaning: b('bàn bạc', 'to talk over')
      },
      {
        word: '{届|とど}きます',
        meaning: b('được giao tới', 'to be delivered')
      }
    ],
    scenesCaption: b('Người và sự việc', 'People and events'),
    scenes: [
      {
        id: 'couple',
        word: '{彼|かれ}と{彼|かの}{女|じょ}',
        meaning: b('bạn trai và bạn gái', 'boyfriend and girlfriend')
      },
      {
        id: 'graduate',
        word: '{卒|そつ}{業|ぎょう}します',
        meaning: b('tốt nghiệp', 'to graduate')
      },
      {
        id: 'staff',
        word: '{係|かかり}{員|いん}',
        meaning: b('người phụ trách', 'attendant')
      },
      {
        id: 'cause',
        word: '{原|げん}{因|いん}',
        meaning: b('nguyên nhân', 'cause')
      }
    ]
  },
  partA: {
    kanji: '彼因係卒業',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '相談乾届焼',
    groups: groupsB,
    tables: [pairTable, aiTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu, để ý trợ từ đứng trước chỗ trống.',
        'Choose the word that fits the sentence, and watch the particle before the blank.',
        '46-A',
        '46-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các cặp động từ', 'Verbs in pairs'),
      hint: taskHint(
        'Chọn động từ đúng, để ý trợ từ và danh từ đứng trước.',
        'Choose the right verb, and watch the particle and the noun before it.',
        '46-A',
        '46-B'
      ),
      questions: pairQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '46-A',
        '46-B'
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
export function getUnit46Content(locale: Locale): Unit46Content {
  return unitContentIn(unit46Content, locale);
}
