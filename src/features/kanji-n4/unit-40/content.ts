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
/** Unit 40: parties and presentations, counting, checking and what is left. Written for this page only. */

/** What the opening picture says. */
export type Unit40Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  partyCaption: T;
  partyNote: T;
  scenesCaption: T;
  scenes: Unit40Scene<T>[];
};

export type Unit40Content<T = string> = UnitContent<T> & { picture: Unit40Picture<T> };

export type Unit40Scene<T = string> = {
  id: 'shoes' | 'present' | 'count' | 'left';
  word: string;
  meaning: T;
};

const words = {
  shoes: w('{靴|くつ}', 'giày', 'shoes'),
  convenience: w('{都|つ}{合|ごう}', 'sự thuận tiện (về thời gian)', 'convenience (of a time)'),
  reply: w('{返|へん}{事|じ}', 'lời hồi đáp, trả lời', 'reply, answer'),
  front: w('{表|おもて}', 'mặt phải, mặt trước', 'front, right side'),
  present: w(
    '{発|はっ}{表|ぴょう}します',
    'phát biểu, thuyết trình; công bố',
    'to give a presentation; to announce'
  ),
  recital: w(
    '{発|はっ}{表|ぴょう}{会|かい}',
    'buổi biểu diễn, buổi phát biểu',
    'recital, presentation event'
  ),
  yearEndParty: w('{忘|ぼう}{年|ねん}{会|かい}', 'tiệc cuối năm, tiệc tất niên', 'year-end party'),
  afterParty: w('{二|に}{次|じ}{会|かい}', 'tăng hai (đi tiếp sau bữa tiệc)', 'after-party'),
  flight: w('〜{便|びん}', 'chuyến (bay) số ~', 'flight (number)'),
  check: w('{確|たし}かめます', 'kiểm tra lại cho chắc', 'to check, to make sure'),
  remain: w('{残|のこ}ります', 'còn lại, thừa lại', 'to be left, to remain'),
  count: w('{数|かぞ}えます', 'đếm', 'to count'),
  howManyLong: w(
    '{何|なん}{本|ぼん}',
    'mấy cái, mấy chai (vật dài)',
    'how many (long things, bottles)'
  ),
  young: w('{若|わか}い', 'trẻ', 'young'),
  worried: w('{心|しん}{配|ぱい} [な]', 'lo lắng, đáng lo', 'worried, worrying'),
  orLess: w('〜{以|い}{下|か}', 'từ ~ trở xuống', '~ or less, ~ and under'),
  fit: w('{合|あ}います', 'vừa, hợp', 'to fit, to go well with')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Tiệc tùng', 'Parties'),
    words: [words.yearEndParty, words.afterParty, words.convenience],
    notes: [
      b(
        '忘年会 là 忘 (quên, Bài 29) + 年 (năm) + 会 (buổi họp mặt): cùng nhau quên đi những vất vả của năm cũ. Ở đây 忘 đọc là ぼう, trong 忘れます đọc là わす.',
        '忘年会 is 忘 (forget, Unit 29) + 年 (year) + 会 (gathering): forgetting the hard times of the old year together. Here 忘 is read ぼう, while in 忘れます it is わす.'
      ),
      b(
        '二次会 là "buổi thứ hai": ăn xong bữa tiệc thì rủ nhau đi tiếp chỗ khác. Chữ 次 (Bài 34) ở đây đọc là じ, không phải つぎ như trong 次に.',
        '二次会 is "the second gathering": after the party, people go on to another place. Here 次 (Unit 34) is read じ, not つぎ as in 次に.'
      ),
      b(
        '都合がいい là lúc đó tiện, đi được. 都合が悪い là lúc đó không tiện, một cách từ chối lịch sự. Ở đây 都 đọc là つ, 合 đọc là ごう.',
        '都合がいい means the time suits you. 都合が悪い means it does not, a polite way to say no. Here 都 is read つ and 合 is read ごう.'
      )
    ]
  },
  {
    title: b('Phát biểu và công bố', 'Presenting and announcing'),
    words: [words.present, words.recital, words.front],
    notes: [
      b(
        'Trong 発表, hai chữ nối liền nhau nên đọc là はっぴょう: 発 thành はっ, 表 thành ぴょう.',
        'In 発表 the two kanji run together, はっぴょう: 発 becomes はっ and 表 becomes ぴょう.'
      ),
      b(
        '表 đứng một mình đọc là おもて, là mặt phải của tờ giấy, tấm vải, ... Mặt trái là 裏 (うら).',
        '表 on its own is おもて, the right side of a sheet of paper, a piece of cloth and so on. The back is 裏 (うら).'
      )
    ]
  },
  {
    title: b('Hồi đáp, giày và chuyến bay', 'Replies, shoes and flights'),
    words: [words.reply, words.shoes, words.flight],
    notes: [
      b(
        'Trong 返事, chữ 返 đọc là へん. Trước します nó đọc là かえ: 返します (trả lại).',
        'In 返事, 返 is read へん. Before します it is かえ: 返します (to give back).'
      ),
      b(
        'Đi giày là 靴をはきます, cởi giày là 靴を脱ぎます (ぬぎます).',
        'To put on shoes is 靴をはきます, to take them off is 靴を脱ぎます (ぬぎます).'
      ),
      b(
        '便 (Bài 14) đọc là べん trong 便利, nhưng đọc là びん khi nói số hiệu chuyến bay.',
        '便 (Unit 14) is べん in 便利, but びん in a flight number.'
      )
    ]
  },
  {
    title: b('Kiểm tra lại', 'Checking'),
    words: [words.check],
    notes: [
      b(
        '確かめます đi với を: 時間を確かめます. Muốn nói "kiểm tra xem có ... hay không" thì dùng 〜かどうか: 閉めたかどうか、確かめます.',
        '確かめます takes を: 時間を確かめます. To say "check whether or not", use 〜かどうか: 閉めたかどうか、確かめます.'
      )
    ]
  }
];

const gatheringsTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các buổi có chữ 会', 'Summary: events with 会'),
  columns: [b('Từ', 'Word'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{忘|ぼう}{年|ねん}{会|かい}' }, b('tiệc cuối năm', 'year-end party')],
    [{ ja: '{新|しん}{年|ねん}{会|かい}' }, b('tiệc đầu năm', 'New Year party')],
    [{ ja: '{二|に}{次|じ}{会|かい}' }, b('tăng hai', 'after-party')],
    [
      { ja: '{発|はっ}{表|ぴょう}{会|かい}' },
      b('buổi biểu diễn, buổi phát biểu', 'recital, presentation event')
    ],
    [{ ja: '{運|うん}{動|どう}{会|かい}' }, b('hội thao', 'sports day')]
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 都 và 部 (Bài 20) có bên phải giống hệt nhau. Bên trái của 都 là 者 (Bài 3), của 部 là 立 trên 口.',
    'The easiest to mix up: 都 and 部 (Unit 20) have the same right side. On the left, 都 has 者 (Unit 3) and 部 has 立 over 口.'
  ),
  b(
    '表 và 青 (Bài 6) có phần trên giống nhau. Phần dưới của 青 là 月, của 表 giống phần dưới của 製 (Bài 38).',
    '表 and 青 (Unit 6) have the same top. The bottom of 青 is 月, that of 表 is like the bottom of 製 (Unit 38).'
  ),
  b(
    '発 và 登 (Bài 27) có phần trên giống nhau. Phần dưới của 登 có 口 ở giữa, của 発 có hai nét ngang và hai chân.',
    '発 and 登 (Unit 27) have the same top. The bottom of 登 has 口 in the middle, that of 発 has two horizontal lines and two legs.'
  ),
  b(
    'Phần bên trong của 返 giống bên phải của 飯 (Bài 25).',
    'The inside of 返 is like the right side of 飯 (Unit 25).'
  ),
  b(
    'Bên trái của 靴 là 革 (da thuộc): giày làm bằng da. Bên phải giống phần dưới của 花 (Bài 11).',
    'The left of 靴 is 革 (leather): shoes are made of leather. Its right side is like the bottom of 花 (Unit 11).'
  ),
  b(
    '確 là 石 (Bài 37) ở bên trái. Bên phải giống bên phải của 難 (Bài 38), thêm một cái mái nhỏ.',
    '確 has 石 (Unit 37) on the left. Its right side is like that of 難 (Unit 38) with a small roof added.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: '{土|ど}{曜|よう}{日|び}の__{忘|ぼう}{年|ねん}{会|かい}__、{行|い}けますか？',
      meaning: b(
        'Anh có đi được tiệc tất niên hôm thứ bảy không?',
        'Can you come to the year-end party on Saturday?'
      )
    },
    {
      speaker: person('鈴木'),
      ja: 'すみません。その{日|ひ}はちょっと__{都|つ}{合|ごう}__が{悪|わる}いんです。',
      meaning: b('Xin lỗi chị. Hôm đó tôi hơi kẹt.', "I'm sorry, that day isn't good for me.")
    }
  ],
  [
    {
      ja: '{友|とも}{達|だち}にメールを{送|おく}りましたが、まだ__{返|へん}{事|じ}__が{来|き}ません。',
      meaning: b(
        'Tôi đã gửi email cho một người bạn nhưng vẫn chưa thấy hồi đáp.',
        "I emailed a friend, but I haven't had a reply yet."
      )
    }
  ],
  [
    {
      ja: '{紙|かみ}の__{表|おもて}__に{名|な}{前|まえ}を、{裏|うら}に{住|じゅう}{所|しょ}を{書|か}いてください。',
      meaning: b(
        'Hãy viết tên vào mặt trước tờ giấy và địa chỉ vào mặt sau.',
        'Please write your name on the front of the paper and your address on the back.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'その__{靴|くつ}__、{新|あたら}しいですね。',
      meaning: b('Đôi giày đó mới nhỉ.', 'Those shoes are new, right?')
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ。あした、{会|かい}{議|ぎ}で__{発|はっ}{表|ぴょう}する__んです。',
      meaning: b(
        'Vâng. Ngày mai tôi thuyết trình trong cuộc họp.',
        "Yes. I'm giving a presentation at a meeting tomorrow."
      )
    }
  ],
  [
    {
      ja: '{娘|むすめ}のピアノの__{発|はっ}{表|ぴょう}{会|かい}__で、{写|しゃ}{真|しん}をたくさん{撮|と}りました。',
      meaning: b(
        'Tôi đã chụp nhiều ảnh ở buổi biểu diễn piano của con gái.',
        "I took a lot of photos at my daughter's piano recital."
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: '__{二|に}{次|じ}{会|かい}__はどこでしますか？',
      meaning: b('Tăng hai ở đâu vậy anh?', 'Where is the after-party?')
    },
    {
      speaker: person('高橋'),
      ja: '{駅|えき}の{近|ちか}くのカラオケです。',
      meaning: b('Ở quán karaoke gần ga.', 'At a karaoke place near the station.')
    }
  ],
  [
    {
      ja: '{大|おお}{阪|さか}から{来|く}る__{２５|にじゅうご}{便|びん}__はもう{着|つ}いたかどうか、わかりますか？',
      meaning: b(
        'Anh/Chị có biết chuyến bay số 25 từ Osaka đã đến chưa?',
        'Do you know whether flight 25 from Osaka has arrived yet?'
      )
    }
  ],
  [
    {
      ja: 'ドアの{鍵|かぎ}を{掛|か}けたかどうか、もう{一|いち}{度|ど}__{確|たし}かめました__。',
      meaning: b(
        'Tôi đã kiểm tra lại lần nữa xem đã khóa cửa chưa.',
        'I checked once more whether I had locked the door.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Đếm và còn lại', 'Counting and what is left'),
    words: [words.count, words.remain],
    notes: [
      b(
        '数えます đi với を: 人を数えます (đếm người). 残ります đi với が: ビールが残っています (bia vẫn còn).',
        '数えます takes を: 人を数えます (to count people). 残ります takes が: ビールが残っています (there is some beer left).'
      )
    ]
  },
  {
    title: b('Đếm vật dài và giới hạn', 'Counting long things and setting a limit'),
    words: [words.howManyLong, words.orLess],
    notes: [
      b(
        '本 đếm vật dài như bút, chai, ô. Số đứng trước 本 làm thay đổi cách đọc, xem bảng bên dưới.',
        '本 counts long things such as pens, bottles and umbrellas. The number before it changes its reading, as the table below shows.'
      ),
      b(
        '以下 tính cả con số đứng trước nó: １,０００円以下 là 1.000 yên hoặc ít hơn. Ngược lại là 以上.',
        '以下 includes the number before it: １,０００円以下 is 1,000 yen or less. The opposite is 以上.'
      )
    ]
  },
  {
    title: b('Trẻ, lo lắng và vừa vặn', 'Young, worried and fitting'),
    words: [words.young, words.worried, words.fit],
    notes: [
      b(
        '心配 là 心 (Bài 28) + 配. Chữ 配 đọc là ぱい trong từ này. Có thể nói 心配です hoặc 心配します.',
        '心配 is 心 (Unit 28) + 配, read ぱい in this word. You can say 心配です or 心配します.'
      ),
      b(
        '合います và 会います đều đọc là あいます. 合います là vừa, hợp (サイズが合います), 会います là gặp (友達に会います).',
        '合います and 会います are both read あいます. 合います is to fit or match (サイズが合います), 会います is to meet (友達に会います).'
      )
    ]
  }
];

const longThingsTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: đếm vật dài với 本', 'Summary: counting long things with 本'),
  columns: [
    b('Số lượng', 'Number'),
    b('Cách đọc', 'Reading'),
    b('Số lượng', 'Number'),
    b('Cách đọc', 'Reading')
  ],
  rows: [
    [b('1', '1'), { ja: 'いっぽん' }, b('6', '6'), { ja: 'ろっぽん' }],
    [b('2', '2'), { ja: 'にほん' }, b('7', '7'), { ja: 'ななほん' }],
    [b('3', '3'), { ja: 'さんぼん' }, b('8', '8'), { ja: 'はっぽん' }],
    [b('4', '4'), { ja: 'よんほん' }, b('9', '9'), { ja: 'きゅうほん' }],
    [b('5', '5'), { ja: 'ごほん' }, b('10', '10'), { ja: 'じゅっぽん' }]
  ],
  notes: [
    b(
      'Đọc là ぽん với 1, 6, 8, 10. Đọc là ぼん với 3 và 何. Còn lại đọc là ほん.',
      'It is ぽん with 1, 6, 8 and 10, ぼん with 3 and 何, and ほん with the others.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 若 và 苦 (Bài 34) đều có cây cỏ ở trên. Phần dưới của 若 là 右 (Bài 8), của 苦 là 古 (Bài 6).',
    'Easy to mix up: 若 and 苦 (Unit 34) both have grass on top. The bottom of 若 is 右 (Unit 8), that of 苦 is 古 (Unit 6).'
  ),
  b(
    '数, 教 (Bài 11) và 散 (Bài 38) có bên phải giống nhau. Bên trái của 数 là 米 (gạo) trên 女 (Bài 8). Để dễ nhớ: người phụ nữ đếm gạo.',
    '数, 教 (Unit 11) and 散 (Unit 38) have the same right side. The left of 数 is 米 (rice) over 女 (Unit 8). To remember it: a woman counting rice.'
  ),
  b(
    '配 và 酒 (Bài 10) đều có phần giống chữ 西 thêm một nét. Trong 酒 nó đứng sau ba chấm nước, trong 配 nó đứng ở bên trái. Bên phải của 配 giống bên phải của 記 (Bài 36).',
    '配 and 酒 (Unit 10) share a part that looks like 西 with one more line. In 酒 it comes after the drops of water, in 配 it is on the left. The right side of 配 is like that of 記 (Unit 36).'
  ),
  b(
    '残 và 死 (Bài 39) có bên trái giống nhau. Bên phải của 残 có ba nét ngang và một nét xiên dài.',
    '残 and 死 (Unit 39) have the same left side. The right of 残 has three horizontal lines and a long slanted one.'
  ),
  b('Bên phải của 以 giống 人 (Bài 3).', 'The right side of 以 is like 人 (Unit 3).')
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マリア'),
      ja: 'ビールは__{何|なん}{本|ぼん}____{残|のこ}って__いますか？',
      meaning: b('Còn mấy chai bia vậy anh?', 'How many bottles of beer are left?')
    },
    {
      speaker: person('アレックス'),
      ja: '__{数|かぞ}えて__みます。……{５|ご}{本|ほん}です。',
      meaning: b('Để tôi đếm thử. ... Năm chai.', 'Let me count them. ... There are five.')
    }
  ],
  [
    {
      ja: 'このズボンはサイズが__{合|あ}いません__。もう{少|すこ}し{大|おお}きいのはありますか？',
      meaning: b(
        'Cái quần này không vừa cỡ. Có cái nào to hơn một chút không?',
        "These pants don't fit me. Do you have a slightly bigger pair?"
      )
    }
  ],
  [
    {
      speaker: woman('社員'),
      ja: '{息|むす}{子|こ}がアメリカへ{留|りゅう}{学|がく}するので、__{心|しん}{配|ぱい}__です。',
      meaning: b(
        'Con trai tôi sắp đi du học ở Mỹ nên tôi lo lắm.',
        "My son is going to study in the U.S., so I'm worried."
      )
    },
    {
      speaker: man('課長'),
      ja: '__{若|わか}い__とき、{外|がい}{国|こく}に{住|す}むのはいい{経|けい}{験|けん}ですよ。',
      meaning: b(
        'Lúc còn trẻ mà được sống ở nước ngoài là kinh nghiệm tốt đấy chị.',
        "Living abroad when you're young is a good experience."
      )
    }
  ],
  [
    {
      ja: 'この{道|みち}では、{車|くるま}は{３０|さんじゅっ}キロ__{以|い}{下|か}__で{走|はし}らなければなりません。',
      meaning: b(
        'Trên đường này, ô tô phải chạy từ 30 km/h trở xuống.',
        'On this road cars must go at 30 km an hour or less.'
      )
    }
  ],
  [
    {
      ja: 'パーティーの{料|りょう}{理|り}がたくさん__{残|のこ}りました__。',
      meaning: b(
        'Đồ ăn của bữa tiệc còn thừa lại nhiều.',
        'A lot of food was left over from the party.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{玄|げん}{関|かん}で（　　）を{脱|ぬ}いでください。',
    choices: ['表', '靴', '服'],
    answer: '靴',
    word: words.shoes,
    why: b('Hãy cởi giày ở lối vào nhà.', 'Please take off your shoes at the entrance.')
  },
  {
    ja: 'あしたは（　　）が{悪|わる}いので、あさってでもいいですか？',
    choices: ['都合', '返事', '発表'],
    answer: '都合',
    word: words.convenience,
    why: b(
      'Ngày mai tôi không tiện, ngày kia có được không?',
      "Tomorrow isn't good for me. Would the day after be all right?"
    )
  },
  {
    ja: '{名|な}{前|まえ}を{呼|よ}ばれたら、（　　）をしてください。',
    choices: ['都合', '以下', '返事'],
    answer: '返事',
    word: words.reply,
    why: b('Khi được gọi tên thì hãy trả lời.', 'Please answer when your name is called.')
  },
  {
    ja: '{冷|れい}{蔵|ぞう}{庫|こ}にジュースがまだ（　　）います。',
    choices: ['数えて', '残って', '確かめて'],
    answer: '残って',
    word: w('{残|のこ}って', 'còn lại', 'left, remaining'),
    why: b(
      'Trong tủ lạnh vẫn còn nước hoa quả.',
      'There is still some juice left in the refrigerator.'
    )
  },
  {
    ja: 'このシャツはサイズが（　　）ません。',
    choices: ['会い', '残り', '合い'],
    answer: '合い',
    word: w('{合|あ}いません', 'không vừa, không hợp', 'does not fit'),
    why: b(
      'Cái áo sơ mi này không vừa cỡ. 会います là gặp ai đó.',
      "This shirt isn't my size. 会います is to meet someone."
    )
  },
  {
    ja: '{教|きょう}{室|しつ}に{学|がく}{生|せい}が{何|なん}{人|にん}いるか、（　　）ください。',
    choices: ['数えて', '残って', '合って'],
    answer: '数えて',
    word: w('{数|かぞ}えて', 'đếm', 'count'),
    why: b(
      'Hãy đếm xem trong phòng học có bao nhiêu sinh viên.',
      'Please count how many students are in the classroom.'
    )
  },
  {
    ja: 'ドアを{閉|し}めた（　　）、{覚|おぼ}えていません。',
    choices: ['かどうか', 'から', 'ので'],
    answer: 'かどうか',
    word: w('{閉|し}めたかどうか', 'đã đóng hay chưa', 'whether I closed it or not'),
    why: b(
      'Tôi không nhớ đã đóng cửa hay chưa.',
      "I don't remember whether I closed the door or not."
    )
  }
];

const buildQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '艹 ＋ 右 ＝（　　）',
    choices: ['苦', '花', '若'],
    answer: '若',
    word: words.young,
    why: b('若 có 右 ở dưới. 苦 có 古 ở dưới.', '若 has 右 below. 苦 has 古 below.')
  },
  {
    ja: '者 ＋ 阝 ＝（　　）',
    choices: ['都', '部', '院'],
    answer: '都',
    word: words.convenience,
    why: b(
      '都 có 者 ở bên trái. Trong 院, 阝 đứng ở bên trái.',
      '都 has 者 on the left. In 院 the 阝 is on the left.'
    )
  },
  {
    ja: '米 ＋ 女 ＋ 攵 ＝（　　）',
    choices: ['教', '数', '散'],
    answer: '数',
    word: words.count,
    why: b(
      'Cả ba chữ đều có 攵, chỉ 数 có 米 và 女.',
      'All three have 攵, but only 数 has 米 and 女.'
    )
  },
  {
    ja: '酉 ＋ 己 ＝（　　）',
    choices: ['記', '酒', '配'],
    answer: '配',
    word: words.worried,
    why: b(
      '記 có 己 nhưng bên trái là 言. 酒 có 酉 nhưng bên trái là ba chấm nước.',
      '記 has 己, but 言 on the left. 酒 has 酉, but the drops of water on the left.'
    )
  },
  {
    ja: '石 ＋ 冖 ＋ 隹 ＝（　　）',
    choices: ['確', '難', '研'],
    answer: '確',
    word: words.check,
    why: b(
      '難 có 隹 nhưng không có 石. 研 có 石 nhưng không có 隹.',
      '難 has 隹 but no 石. 研 has 石 but no 隹.'
    )
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{紙|かみ}の__表__に{絵|え}をかきました。',
    choices: ['ひょう', 'おもて', 'うら'],
    answer: 'おもて',
    word: words.front,
    why: b(
      'Tôi đã vẽ tranh vào mặt trước tờ giấy. Đứng một mình 表 đọc là おもて.',
      'I drew a picture on the front of the paper. On its own 表 is read おもて.'
    )
  },
  {
    ja: '{図|と}{書|しょ}{館|かん}に{本|ほん}を__返します__。',
    choices: ['かえします', 'へんします', 'わたします'],
    answer: 'かえします',
    word: w('{返|かえ}します', 'trả lại', 'to give back, to return'),
    why: b('Tôi trả sách cho thư viện.', 'I return the book to the library.')
  },
  {
    ja: '{１２|じゅうに}__便__の{飛|ひ}{行|こう}{機|き}に{乗|の}ります。',
    choices: ['べん', 'ひん', 'びん'],
    answer: 'びん',
    word: w('{１２|じゅうに}{便|びん}', 'chuyến số 12', 'flight 12'),
    why: b(
      'Tôi đi máy bay chuyến số 12. Với số chuyến thì đọc là びん.',
      "I'm taking flight 12. After a flight number it is read びん."
    )
  },
  {
    ja: 'ペンを__３本__{買|か}いました。',
    choices: ['さんぼん', 'さんほん', 'さんぽん'],
    answer: 'さんぼん',
    word: w('{３本|さんぼん}', 'ba cái (vật dài)', 'three (long things)'),
    why: b(
      'Tôi đã mua ba cái bút. Với số 3 thì đọc là ぼん.',
      'I bought three pens. With 3 it is read ぼん.'
    )
  },
  {
    ja: '{花|はな}を__６本__もらいました。',
    choices: ['ろくほん', 'ろっぽん', 'ろくぼん'],
    answer: 'ろっぽん',
    word: w('{６本|ろっぽん}', 'sáu cái, sáu bông (vật dài)', 'six (long things)'),
    why: b(
      'Tôi được tặng sáu bông hoa. Với số 6 thì đọc là ぽん.',
      'I was given six flowers. With 6 it is read ぽん.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{金|きん}{曜|よう}{日|び}は__都合__がいいです。',
    meaning: b('Thứ sáu thì tôi tiện.', 'Friday is good for me.'),
    choices: ['とごう', 'つごう', 'つあい'],
    answer: 'つごう',
    word: words.convenience
  },
  {
    ja: '{手|て}{紙|がみ}の__返事__を{書|か}きます。',
    meaning: b('Tôi viết thư trả lời.', "I'm writing a reply to a letter."),
    choices: ['へんじ', 'へんごと', 'かえじ'],
    answer: 'へんじ',
    word: words.reply
  },
  {
    ja: '{会|かい}{社|しゃ}の__忘年会__は{１２|じゅうに}{月|がつ}です。',
    meaning: b(
      'Tiệc tất niên của công ty vào tháng 12.',
      "The company's year-end party is in December."
    ),
    choices: ['しんねんかい', 'ほうねんかい', 'ぼうねんかい'],
    answer: 'ぼうねんかい',
    word: words.yearEndParty
  },
  {
    ja: '{来|らい}{週|しゅう}の{試|し}{験|けん}が__心配__です。',
    meaning: b('Tôi lo về kỳ thi tuần sau.', "I'm worried about next week's exam."),
    choices: ['しんはい', 'しんぱい', 'しんばい'],
    answer: 'しんぱい',
    word: w('{心|しん}{配|ぱい}', 'lo lắng', 'worried')
  },
  {
    ja: '{１,０００|せん}{円|えん}__以下__の{本|ほん}を{探|さが}しています。',
    meaning: b(
      'Tôi đang tìm sách từ 1.000 yên trở xuống.',
      "I'm looking for a book for 1,000 yen or less."
    ),
    choices: ['いした', 'いげ', 'いか'],
    answer: 'いか',
    word: w('{以|い}{下|か}', 'trở xuống', 'or less')
  },
  {
    ja: 'この{町|まち}は__若い__{人|ひと}が{多|おお}いです。',
    meaning: b('Thị trấn này nhiều người trẻ.', 'There are a lot of young people in this town.'),
    choices: ['わかい', 'にがい', 'あかい'],
    answer: 'わかい',
    word: words.young
  },
  {
    ja: 'ケーキが{１|ひと}つ__残りました__。',
    meaning: b('Còn thừa một cái bánh kem.', 'One piece of cake was left.'),
    choices: ['もどりました', 'のこりました', 'とまりました'],
    answer: 'のこりました',
    word: w('{残|のこ}りました', 'đã còn lại, đã thừa lại', 'was left')
  },
  {
    ja: '{会|かい}{議|ぎ}の{時|じ}{間|かん}を__確かめます__。',
    meaning: b('Tôi kiểm tra lại giờ họp cho chắc.', "I'll check the time of the meeting."),
    choices: ['あたためます', 'きめます', 'たしかめます'],
    answer: 'たしかめます',
    word: words.check
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'くつ',
    after: '',
    choices: ['都', '花', '靴', '北'],
    answer: '靴',
    word: words.shoes
  },
  {
    reading: 'かぞ',
    after: 'えます',
    choices: ['数', '教', '散', '考'],
    answer: '数',
    word: words.count
  },
  {
    reading: 'はっぴょう',
    after: 'します',
    choices: ['登表', '発青', '登青', '発表'],
    answer: '発表',
    word: words.present
  },
  {
    reading: 'おもて',
    after: '',
    choices: ['青', '表', '春', '用'],
    answer: '表',
    word: words.front
  },
  {
    reading: 'にじかい',
    after: '',
    choices: ['二回会', '二歌会', '二次会', '二飲会'],
    answer: '二次会',
    word: words.afterParty
  },
  {
    reading: 'なんぼん',
    after: '',
    choices: ['何本', '何木', '何体', '何末'],
    answer: '何本',
    word: words.howManyLong
  }
];

const meaningChoice = {
  shoes: b('giày', 'shoes'),
  capital: b('thủ đô, thành phố lớn', 'capital, big city'),
  give: b('trả lại', 'return, give back'),
  surface: b('mặt trước; bày tỏ', 'surface; express'),
  start: b('phát ra, xuất phát', 'start, send out'),
  certain: b('chắc chắn', 'certain'),
  remain: b('còn lại', 'remain'),
  number: b('số, đếm', 'number, count'),
  young: b('trẻ', 'young'),
  distribute: b('phân phát', 'distribute'),
  from: b('kể từ (một mốc)', 'from (a point), by means of'),
  section: b('bộ phận', 'section'),
  person: b('người', 'person'),
  blue: b('màu xanh', 'blue'),
  climb: b('leo, trèo', 'climb'),
  teach: b('dạy', 'teach'),
  scatter: b('rải rác, tản ra', 'scatter'),
  bitter: b('đắng; khổ', 'bitter; suffering'),
  right: b('bên phải', 'right'),
  alcohol: b('rượu', 'alcohol'),
  writeDown: b('ghi chép', 'write down'),
  die: b('chết', 'die'),
  difficult: b('khó', 'difficult'),
  stone: b('đá', 'stone'),
  send: b('gửi', 'send'),
  meal: b('cơm', 'meal, cooked rice'),
  clothes: b('quần áo', 'clothes')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '都',
    choices: [
      meaningChoice.section,
      meaningChoice.capital,
      meaningChoice.person,
      meaningChoice.surface
    ],
    answer: meaningChoice.capital,
    word: words.convenience
  },
  {
    kanji: '若',
    choices: [meaningChoice.bitter, meaningChoice.right, meaningChoice.from, meaningChoice.young],
    answer: meaningChoice.young,
    word: words.young
  },
  {
    kanji: '返',
    choices: [meaningChoice.give, meaningChoice.send, meaningChoice.meal, meaningChoice.remain],
    answer: meaningChoice.give,
    word: words.reply
  },
  {
    kanji: '数',
    choices: [
      meaningChoice.teach,
      meaningChoice.scatter,
      meaningChoice.number,
      meaningChoice.certain
    ],
    answer: meaningChoice.number,
    word: words.count
  },
  {
    kanji: '表',
    choices: [
      meaningChoice.surface,
      meaningChoice.blue,
      meaningChoice.clothes,
      meaningChoice.start
    ],
    answer: meaningChoice.surface,
    word: words.front
  },
  {
    kanji: '配',
    choices: [
      meaningChoice.alcohol,
      meaningChoice.writeDown,
      meaningChoice.number,
      meaningChoice.distribute
    ],
    answer: meaningChoice.distribute,
    word: words.worried
  },
  {
    kanji: '残',
    choices: [meaningChoice.die, meaningChoice.remain, meaningChoice.scatter, meaningChoice.bitter],
    answer: meaningChoice.remain,
    word: words.remain
  },
  {
    kanji: '発',
    choices: [meaningChoice.climb, meaningChoice.give, meaningChoice.start, meaningChoice.capital],
    answer: meaningChoice.start,
    word: words.present
  },
  {
    kanji: '確',
    choices: [
      meaningChoice.certain,
      meaningChoice.difficult,
      meaningChoice.stone,
      meaningChoice.young
    ],
    answer: meaningChoice.certain,
    word: words.check
  },
  {
    kanji: '以',
    choices: [
      meaningChoice.person,
      meaningChoice.section,
      meaningChoice.distribute,
      meaningChoice.from
    ],
    answer: meaningChoice.from,
    word: words.orLess
  },
  {
    kanji: '靴',
    choices: [meaningChoice.clothes, meaningChoice.shoes, meaningChoice.stone, meaningChoice.start],
    answer: meaningChoice.shoes,
    word: words.shoes
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '靴',
    hanViet: 'NGOA',
    meanings: [meaningChoice.shoes],
    kun: ['くつ'],
    on: [],
    words: [words.shoes],
    extraWords: [w('{靴|くつ}{下|した}', 'tất, vớ', 'socks')]
  },
  {
    char: '都',
    hanViet: 'ĐÔ',
    meanings: [meaningChoice.capital],
    kun: [],
    on: ['つ', 'と'],
    words: [words.convenience],
    extraWords: [
      w('{京|きょう}{都|と}', 'Kyoto', 'Kyoto'),
      w('{都|と}{会|かい}', 'thành phố lớn, đô thị', 'city')
    ]
  },
  {
    char: '返',
    hanViet: 'PHẢN',
    meanings: [meaningChoice.give],
    kun: ['かえ'],
    on: ['へん'],
    words: [words.reply],
    extraWords: [w('{返|かえ}します', 'trả lại', 'to give back, to return')]
  },
  {
    char: '表',
    hanViet: 'BIỂU',
    meanings: [meaningChoice.surface],
    kun: ['おもて'],
    on: ['ひょう', 'ぴょう'],
    words: [words.front, words.present, words.recital],
    extraWords: [
      w('{予|よ}{定|てい}{表|ひょう}', 'bảng kế hoạch, bảng ghi lịch làm việc', 'schedule')
    ]
  },
  {
    char: '発',
    hanViet: 'PHÁT',
    meanings: [meaningChoice.start],
    kun: [],
    on: ['はっ', 'はつ', 'ぱつ'],
    words: [words.present, words.recital],
    extraWords: [
      w('{発|はつ}{音|おん}', 'phát âm', 'pronunciation'),
      w('{出|しゅっ}{発|ぱつ}します', 'xuất phát', 'to depart')
    ]
  },
  {
    char: '確',
    hanViet: 'XÁC',
    meanings: [meaningChoice.certain],
    kun: ['たし'],
    on: ['かく'],
    words: [words.check],
    extraWords: [w('{確|かく}{認|にん}します', 'xác nhận', 'to confirm')]
  },
  {
    char: '残',
    hanViet: 'TÀN',
    meanings: [meaningChoice.remain],
    kun: ['のこ'],
    on: ['ざん'],
    words: [words.remain],
    extraWords: [w('{残|ざん}{業|ぎょう}', 'làm thêm giờ', 'overtime work')]
  },
  {
    char: '数',
    hanViet: 'SỐ',
    meanings: [meaningChoice.number],
    kun: ['かぞ', 'かず'],
    on: [],
    words: [words.count],
    extraWords: [w('{数|かず}', 'con số, số lượng', 'number')]
  },
  {
    char: '若',
    hanViet: 'NHƯỢC',
    meanings: [meaningChoice.young],
    kun: ['わか'],
    on: [],
    words: [words.young],
    extraWords: [w('{若|わか}{者|もの}', 'người trẻ, thanh niên', 'young people')]
  },
  {
    char: '配',
    hanViet: 'PHỐI',
    meanings: [meaningChoice.distribute],
    kun: ['くば'],
    on: ['ぱい'],
    words: [words.worried],
    extraWords: [w('{配|くば}ります', 'phát, phân phát', 'to hand out')]
  },
  {
    char: '以',
    hanViet: 'DĨ',
    meanings: [meaningChoice.from],
    kun: [],
    on: ['い'],
    words: [words.orLess],
    extraWords: [w('〜{以|い}{上|じょう}', 'từ ~ trở lên', '~ or more')]
  }
];

const unit40Content: Unit40Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{忘|ぼう}{年|ねん}{会|かい}',
        meaning: b('tiệc cuối năm, tiệc tất niên', 'year-end party')
      }
    ],
    partyCaption: b('Tiệc cuối năm của công ty', "A company's year-end party"),
    partyNote: b(
      'Tấm biển ghi 忘年会 (tiệc cuối năm). Trên bàn có mấy chai bia, đếm bằng 本. Mọi người cởi giày (靴) trước khi lên sàn.',
      'The banner says 忘年会 (year-end party). The bottles of beer on the table are counted with 本. Everyone takes off their shoes (靴) before stepping up.'
    ),
    scenesCaption: b(
      'Giày, thuyết trình, đếm và đồ ăn còn lại',
      'Shoes, presenting, counting and leftovers'
    ),
    scenes: [
      {
        id: 'shoes',
        word: '{靴|くつ}',
        meaning: b('giày', 'shoes')
      },
      {
        id: 'present',
        word: '{発|はっ}{表|ぴょう}します',
        meaning: b('thuyết trình', 'to present')
      },
      {
        id: 'count',
        word: '{数|かぞ}えます',
        meaning: b('đếm', 'to count')
      },
      {
        id: 'left',
        word: '{残|のこ}ります',
        meaning: b('còn lại', 'to be left')
      }
    ]
  },
  partA: {
    kanji: '靴都返表発確',
    groups: groupsA,
    tables: [gatheringsTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '残数若配以',
    groups: groupsB,
    tables: [longThingsTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '40-A',
        '40-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Ghép các phần thành chữ', 'Put the parts together'),
      hint: taskHint(
        'Chọn chữ ghép được từ các phần đã cho.',
        'Choose the kanji made of the parts given.',
        '40-A',
        '40-B'
      ),
      questions: buildQuestions
    },
    {
      title: b('Một chữ, nhiều cách đọc', 'One kanji, more than one reading'),
      hint: taskHint(
        'Chọn cách đọc của phần gạch chân.',
        'Choose the reading of the underlined part.',
        '40-A',
        '40-B'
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
export function getUnit40Content(locale: Locale): Unit40Content {
  return unitContentIn(unit40Content, locale);
}
