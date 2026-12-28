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

/** Unit 27: voices, birds, dreams, waves and the weekend, then sitting, running, climbing, repairs, requests and floors. Written for this page only. */

/** What the opening picture says. */
export type Unit27Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  mainCaption: T;
  mainNote: T;
  cardsCaption: T;
  cards: Unit27Card<T>[];
};

export type Unit27Content<T = string> = UnitContent<T> & { picture: Unit27Picture<T> };

export type Unit27Card<T = string> = {
  id: 'sit' | 'run' | 'climb' | 'tool';
  word: string;
  meaning: T;
};

const words = {
  voice: w(
    '{声|こえ}',
    'giọng nói, tiếng (của người, con vật)',
    'voice, sound (of a person or an animal)'
  ),
  tool: w('{道|どう}{具|ぐ}', 'dụng cụ', 'tool'),
  bird: w('{鳥|とり}', 'chim', 'bird'),
  dream: w('{夢|ゆめ}', 'giấc mơ, ước mơ', 'dream'),
  wave: w('{波|なみ}', 'sóng (biển, nước)', 'wave'),
  weekend: w('{週|しゅう}{末|まつ}', 'cuối tuần', 'weekend'),
  fireworks: w('{花|はな}{火|び}', 'pháo hoa', 'fireworks'),
  seen: w('{見|み}えます', 'nhìn thấy (tự lọt vào mắt)', 'can be seen, to be visible'),
  heard: w('{聞|き}こえます', 'nghe thấy (tự lọt vào tai)', 'can be heard'),
  sit: w('{座|すわ}ります', 'ngồi', 'to sit'),
  run: w('{走|はし}ります', 'chạy', 'to run'),
  climb: w('{登|のぼ}ります', 'leo, trèo', 'to climb'),
  repair: w('{修|しゅう}{理|り}します', 'sửa chữa', 'to repair'),
  please: w(
    'お{願|ねが}いします',
    'nhờ (ai việc gì), xin nhờ',
    'please (when you ask for something)'
  ),
  floor: w('〜{階|かい}', 'tầng ~', '~ floor'),
  meetingRoom: w('{会|かい}{議|ぎ}{室|しつ}', 'phòng họp', 'meeting room'),
  openShop: w(
    '{開|ひら}きます',
    'mở, tổ chức (cửa hàng, lớp học, ...)',
    'to open, to start (a shop, a class, ...)'
  ),
  build: w('{建|た}てます', 'xây dựng, xây (nhà)', 'to build (a house)')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Tiếng nói, chim và sóng', 'Voices, birds and waves'),
    words: [words.voice, words.bird, words.wave],
    notes: [
      b(
        '声 là tiếng của người và con vật: 鳥の声. Tiếng của đồ vật hay của sóng thì dùng 音 (Bài 17): 波の音.',
        '声 is the sound a person or an animal makes: 鳥の声. The sound of a thing or of the waves is 音 (Unit 17): 波の音.'
      ),
      b(
        'Bên trái của 波 là 氵 (nước), giống 海 (Bài 19) và 酒 (Bài 10).',
        'The left side of 波 is 氵 (water), as in 海 (Unit 19) and 酒 (Unit 10).'
      )
    ]
  },
  {
    title: b('Dụng cụ, giấc mơ và cuối tuần', 'Tools, dreams and the weekend'),
    words: [words.tool, words.dream, words.weekend],
    notes: [
      b(
        '道 đứng một mình đọc là みち (con đường, Bài 18), trong 道具 đọc là どう.',
        'On its own 道 is みち (road, Unit 18). In 道具 it is read どう.'
      ),
      b(
        'Nằm mơ là 夢を見ます, dùng động từ 見ます (nhìn).',
        'To have a dream is 夢を見ます, with the verb 見ます (to see).'
      ),
      b('週末 là 週 (tuần, Bài 5) + 末 (cuối).', '週末 is 週 (week, Unit 5) + 末 (end).')
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.fireworks, words.seen, words.heard],
    notes: [
      b(
        '花火 là 花 (hoa) + 火 (lửa). Trong từ này 火 đọc là び.',
        '花火 is 花 (flower) + 火 (fire). Here 火 is read び.'
      ),
      b(
        'Thứ nhìn thấy, nghe thấy đi với が: 海が見えます, 声が聞こえます.',
        'What you can see or hear takes が: 海が見えます, 声が聞こえます.'
      )
    ]
  }
];

const tablesA: SummaryTable<Bilingual>[] = [
  {
    title: b(
      'Tóm tắt: 見ます và 見えます, 聞きます và 聞こえます',
      'Summary: 見ます and 見えます, 聞きます and 聞こえます'
    ),
    columns: [b('Động từ', 'Verb'), b('Nghĩa', 'Meaning'), b('Ví dụ', 'Example')],
    rows: [
      [
        { ja: '{見|み}ます' },
        b('nhìn, xem (có chủ ý)', 'to look at, to watch (on purpose)'),
        { ja: 'テレビを{見|み}ます' }
      ],
      [
        { ja: '{見|み}えます' },
        b('nhìn thấy (tự lọt vào mắt)', 'can be seen'),
        { ja: '{山|やま}が{見|み}えます' }
      ],
      [
        { ja: '{聞|き}きます' },
        b('nghe (có chủ ý)', 'to listen to (on purpose)'),
        { ja: 'ラジオを{聞|き}きます' }
      ],
      [
        { ja: '{聞|き}こえます' },
        b('nghe thấy (tự lọt vào tai)', 'can be heard'),
        { ja: '{音|おと}が{聞|き}こえます' }
      ]
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 末 và 本 (Bài 3). 末 có hai nét ngang ở phía trên, 本 có một nét ngang ở trên và một nét ngắn ở gần chân.',
    'Easy to mix up: 末 and 本 (Unit 3). 末 has two horizontal lines near the top, 本 has one at the top and a short one near the foot.'
  ),
  b(
    'Phần bên phải của 妹 (Bài 19) và 味 (Bài 20) cũng gần giống 末. Ở 末 nét ngang trên dài hơn nét dưới, ở phần kia thì nét trên ngắn hơn.',
    'The right side of 妹 (Unit 19) and 味 (Unit 20) looks much like 末 too. In 末 the top line is the longer one, in the other part it is the shorter one.'
  ),
  b(
    '具 và 県 (Bài 25) đều có 目 (mắt) ở trên. Dưới 目, 具 có một nét ngang dài và hai nét xòe ra. Phần dưới của 員 (Bài 3) và 買 (Bài 9) là 貝, cũng gần giống 具 nhưng không có nét ngang dài đó.',
    '具 and 県 (Unit 25) both have 目 (eye) on top. Below it 具 has a long horizontal line and two strokes that spread out. The bottom of 員 (Unit 3) and 買 (Unit 9) is 貝, which looks much like 具 but has no such long line.'
  ),
  b(
    '鳥 giống bên trái của 駅 (Bài 5) ở phần dưới, nhưng trên đầu có thêm một nét phẩy ngắn.',
    'The lower part of 鳥 is like the left side of 駅 (Unit 5), but 鳥 has a short slanted stroke on its head.'
  ),
  b(
    'Phía trên của 声 giống phía trên của 売 (Bài 12). Phía trên của 夢 giống phía trên của 花 (Bài 11).',
    'The top of 声 is like the top of 売 (Unit 12). The top of 夢 is like the top of 花 (Unit 11).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: 'きれいな__{声|こえ}__ですね。だれですか？',
      meaning: b('Giọng hay quá. Ai vậy anh?', 'What a beautiful voice. Who is it?')
    },
    {
      speaker: person('鈴木'),
      ja: '{妹|いもうと}です。{隣|となり}の{部|へ}{屋|や}で{歌|うた}っているんです。',
      meaning: b(
        'Em gái tôi đấy. Em ấy đang hát ở phòng bên cạnh.',
        "It's my younger sister. She's singing in the next room."
      )
    }
  ],
  [
    {
      ja: '{料|りょう}{理|り}の__{道|どう}{具|ぐ}__は、{全|ぜん}{部|ぶ}この{箱|はこ}に{入|い}れてください。',
      meaning: b(
        'Dụng cụ nấu ăn thì anh/chị cho hết vào cái hộp này nhé.',
        'Please put all the cooking tools in this box.'
      )
    }
  ],
  [
    {
      ja: '{朝|あさ}{早|はや}く{起|お}きると、__{鳥|とり}__の__{声|こえ}__が__{聞|き}こえます__。',
      meaning: b(
        'Sáng dậy sớm thì nghe thấy tiếng chim.',
        'When I get up early in the morning, I can hear the birds.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '{子|こ}どものとき、どんな__{夢|ゆめ}__がありましたか？',
      meaning: b('Hồi nhỏ thầy có ước mơ gì?', 'What was your dream when you were a child?')
    },
    {
      speaker: person('山田'),
      ja: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}になりたかったです。',
      meaning: b('Tôi muốn trở thành nhà du hành vũ trụ.', 'I wanted to be an astronaut.')
    }
  ],
  [
    {
      ja: '__{週|しゅう}{末|まつ}__、{家|か}{族|ぞく}と__{花|はな}{火|び}__を{見|み}に{行|い}きます。',
      meaning: b(
        'Cuối tuần tôi đi xem pháo hoa cùng gia đình.',
        'This weekend I am going to see the fireworks with my family.'
      )
    }
  ],
  [
    {
      ja: 'ホテルの{窓|まど}から{海|うみ}が__{見|み}えます__。{今日|きょう}は__{波|なみ}__が{高|たか}いです。',
      meaning: b(
        'Từ cửa sổ khách sạn nhìn thấy biển. Hôm nay sóng to.',
        'You can see the sea from the hotel window. The waves are high today.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'もしもし、よく__{聞|き}こえない__んですが。',
      meaning: b('A lô, tôi nghe không rõ lắm.', "Hello? I can't hear you very well.")
    },
    {
      speaker: person('ミラー'),
      ja: 'すみません。{今|いま}、{駅|えき}にいるんです。',
      meaning: b('Xin lỗi. Tôi đang ở nhà ga.', "Sorry. I'm at the station right now.")
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Ngồi, chạy và leo', 'Sitting, running and climbing'),
    words: [words.sit, words.run, words.climb],
    notes: [
      b(
        'Chỗ ngồi và nơi leo lên đều đi với に: いすに座ります, 山に登ります.',
        'Where you sit and what you climb both take に: いすに座ります, 山に登ります.'
      ),
      b(
        '走ります đi với を khi nói chạy ở đâu, qua đâu: 公園を走ります (chạy trong công viên; 公園 đọc là こうえん).',
        '走ります takes を for the place you run through: 公園を走ります (to run in the park; 公園 is read こうえん).'
      )
    ]
  },
  {
    title: b('Sửa chữa và nhờ vả', 'Repairs and requests'),
    words: [words.repair, words.please],
    notes: [
      b(
        '理 đọc là り trong 修理, giống như trong 料理 (Bài 15).',
        '理 is read り in 修理, as in 料理 (Unit 15).'
      ),
      b(
        'Muốn nhờ hoặc gọi thứ gì thì dùng を: コーヒーをお願いします.',
        'What you ask for takes を: コーヒーをお願いします.'
      )
    ]
  },
  {
    title: b('Tầng nhà', 'Floors'),
    words: [words.floor],
    notes: [
      b(
        '階 đứng ngay sau số. Có số làm cách đọc thay đổi, xem bảng tóm tắt bên dưới.',
        '階 comes right after a number. Some numbers change the reading, as the summary below shows.'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.meetingRoom, words.openShop, words.build],
    notes: [
      b(
        '会議室 là 会議 (cuộc họp, Bài 26) + 室 (phòng, Bài 20).',
        '会議室 is 会議 (meeting, Unit 26) + 室 (room, Unit 20).'
      ),
      b(
        'Cùng chữ 開: 開けます đọc là あけます (mở cửa, Bài 20), 開きます đọc là ひらきます (mở cửa hàng, mở lớp).',
        'The same 開: 開けます is あけます (to open a door, Unit 20) and 開きます is ひらきます (to open a shop or a class).'
      ),
      b(
        '建てます có cùng chữ với 建物 (tòa nhà, Bài 18): 家を建てます là xây nhà.',
        '建てます has the kanji of 建物 (building, Unit 18): 家を建てます is to build a house.'
      )
    ]
  }
];

const tablesB: SummaryTable<Bilingual>[] = [
  {
    title: b('Tóm tắt: cách đọc các tầng', 'Summary: how to read the floors'),
    columns: [b('Tầng', 'Floor'), b('Cách nói', 'How to say it')],
    rows: [
      [b('tầng 1', '1st floor'), { ja: '{１階|いっかい}' }],
      [b('tầng 2', '2nd floor'), { ja: '{２|に}{階|かい}' }],
      [b('tầng 3', '3rd floor'), { ja: '{３階|さんがい}' }],
      [b('tầng 6', '6th floor'), { ja: '{６階|ろっかい}' }],
      [b('tầng 8', '8th floor'), { ja: '{８階|はっかい}' }],
      [b('tầng 10', '10th floor'), { ja: '{１０階|じゅっかい}' }],
      [b('tầng mấy', 'which floor'), { ja: '{何|なん}{階|がい}' }]
    ],
    notes: [
      b(
        'Trong ３階 và 何階, 階 đọc là がい. Ở các tầng 1, 6, 8 và 10 có âm ngắt trước かい.',
        'In ３階 and 何階, 階 is read がい. Floors 1, 6, 8 and 10 have a small っ before かい.'
      )
    ]
  }
];

const lookAlikesB = [
  b(
    'Dễ nhầm: 走 và 足 (Bài 15) có phần dưới gần giống nhau. Phía trên của 走 là 土 (đất), phía trên của 足 là 口.',
    'Easy to mix up: 走 and 足 (Unit 15) end in much the same way. The top of 走 is 土 (earth), the top of 足 is 口.'
  ),
  b(
    '座 có hai 人 (người) ở trên 土 (đất). Để dễ nhớ: hai người ngồi trên mặt đất.',
    '座 has two 人 (person) over 土 (earth). To remember it: two people sitting on the ground.'
  ),
  b(
    'Phần dưới của 登 giống bên phải của 短 (Bài 13).',
    'The lower part of 登 is the same as the right side of 短 (Unit 13).'
  ),
  b(
    '階, 院 (Bài 18) và 降 (Bài 16) có bên trái giống nhau. Góc dưới bên phải của 階 là 白.',
    '階, 院 (Unit 18) and 降 (Unit 16) have the same left side. The lower right of 階 is 白.'
  ),
  b(
    'Bên phải của 願 giống bên phải của 題 (Bài 24). Bên trái của 願 có 白 và 小 nằm dưới một khung hở.',
    'The right side of 願 is the same as that of 題 (Unit 24). Its left side has 白 and 小 under an open frame.'
  ),
  b(
    'Bên trái của 修 là người (亻) giống 体 (Bài 18), cạnh đó có thêm một nét thẳng đứng.',
    'The left of 修 is a person (亻), as in 体 (Unit 18), with one more vertical line beside it.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('客'),
      ja: 'すみません、ここに__{座|すわ}って__もいいですか？',
      meaning: b('Xin lỗi, tôi ngồi đây được không anh?', 'Excuse me, may I sit here?')
    },
    {
      speaker: person('山川'),
      ja: 'あ、すみません。{友|とも}{達|だち}が{来|く}るんです。',
      meaning: b('À, xin lỗi chị. Bạn tôi sắp đến.', 'Oh, sorry. A friend of mine is coming.')
    }
  ],
  [
    {
      ja: '{毎|まい}{朝|あさ}{３０分|さんじゅっぷん}__{走|はし}ります__。でも、{雨|あめ}の{日|ひ}は{休|やす}みます。',
      meaning: b(
        'Mỗi sáng tôi chạy 30 phút. Nhưng hôm nào mưa thì nghỉ.',
        'I run for 30 minutes every morning. But I take the day off when it rains.'
      )
    }
  ],
  [
    {
      ja: 'あの{山|やま}は{低|ひく}いですから、だれでも__{登|のぼ}れます__。',
      meaning: b(
        'Ngọn núi kia thấp nên ai cũng leo được.',
        'That mountain is low, so anyone can climb it.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'この{自|じ}{転|てん}{車|しゃ}の__{修|しゅう}{理|り}__、いつできますか？',
      meaning: b(
        'Cái xe đạp này bao giờ sửa xong vậy anh?',
        'When will the repairs on this bicycle be finished?'
      )
    },
    {
      speaker: man('店員'),
      ja: 'あしたの{午|ご}{後|ご}できます。',
      meaning: b('Chiều mai là xong ạ.', 'It will be ready tomorrow afternoon.')
    }
  ],
  [
    {
      speaker: woman('学生'),
      ja: 'すみません、{写|しゃ}{真|しん}を__お{願|ねが}いします__。',
      meaning: b(
        'Xin lỗi, nhờ anh chụp giúp một tấm ảnh.',
        'Excuse me, could you take a picture for us?'
      )
    },
    {
      speaker: man('係員'),
      ja: 'はい。{皆|みな}さん、こちらを{見|み}てください。',
      meaning: b('Vâng. Mọi người nhìn về phía này nhé.', 'Sure. Everyone, please look this way.')
    }
  ],
  [
    {
      ja: '__{会|かい}{議|ぎ}{室|しつ}__は__{８階|はっかい}__です。エレベーターで{行|い}ってください。',
      meaning: b(
        'Phòng họp ở tầng 8. Anh/Chị đi bằng thang máy nhé.',
        'The meeting room is on the eighth floor. Please take the elevator.'
      )
    }
  ],
  [
    {
      ja: '{姉|あね}は{駅|えき}の{近|ちか}くに{小|ちい}さいパン{屋|や}を__{開|ひら}きました__。',
      meaning: b(
        'Chị gái tôi đã mở một tiệm bánh mì nhỏ ở gần nhà ga.',
        'My older sister opened a small bakery near the station.'
      )
    }
  ],
  [
    {
      speaker: person('渡辺'),
      ja: 'すてきな{家|いえ}ですね。',
      meaning: b('Nhà đẹp quá anh nhỉ.', 'What a lovely house.')
    },
    {
      speaker: person('シュミット'),
      ja: 'ありがとうございます。{去|きょ}{年|ねん}__{建|た}てた__んです。',
      meaning: b('Cảm ơn chị. Nhà tôi xây năm ngoái đấy.', 'Thank you. We built it last year.')
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'いい（　　）を{使|つか}うと、{料|りょう}{理|り}が{早|はや}くできます。',
    choices: ['週末', '道具', '夢'],
    answer: '道具',
    word: words.tool,
    why: b(
      'Dùng dụng cụ tốt thì nấu ăn nhanh xong.',
      'With good tools, the cooking is done quickly.'
    )
  },
  {
    ja: '{毎|まい}{年|とし}{夏|なつ}に{大|おお}きい{川|かわ}の{近|ちか}くで（　　）があります。',
    choices: ['花火', '波', '声'],
    answer: '花火',
    word: words.fireworks,
    why: b(
      'Mùa hè hằng năm có bắn pháo hoa ở gần con sông lớn.',
      'Every summer there are fireworks near the big river.'
    )
  },
  {
    ja: '{月|げつ}{曜|よう}{日|び}から{金|きん}{曜|よう}{日|び}まで{働|はたら}いて、（　　）は{休|やす}みます。',
    choices: ['会議室', '鳥', '週末'],
    answer: '週末',
    word: words.weekend,
    why: b(
      'Tôi làm việc từ thứ hai đến thứ sáu, cuối tuần thì nghỉ.',
      'I work from Monday to Friday and take the weekend off.'
    )
  },
  {
    ja: 'きのうの{晩|ばん}、{怖|こわ}い（　　）を{見|み}ました。',
    choices: ['声', '夢', '道具'],
    answer: '夢',
    word: words.dream,
    why: b('Tối qua tôi mơ thấy một giấc mơ đáng sợ.', 'I had a scary dream last night.')
  },
  {
    ja: '{将|しょう}{来|らい}、{海|うみ}の{近|ちか}くに{家|いえ}を（　　）たいです。',
    choices: ['建て', '開き', '登り'],
    answer: '建て',
    word: words.build,
    why: b(
      'Tương lai tôi muốn xây nhà gần biển.',
      'In the future I want to build a house near the sea.'
    )
  },
  {
    ja: '{母|はは}はうちで{料|りょう}{理|り}{教|きょう}{室|しつ}を（　　）ました。',
    choices: ['座り', '建て', '開き'],
    answer: '開き',
    word: words.openShop,
    why: b('Mẹ tôi đã mở lớp dạy nấu ăn ở nhà.', 'My mother opened a cooking class at home.')
  }
];

/** The choices share a part, or look alike at a glance. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{時|じ}{間|かん}がありませんから、{駅|えき}まで（　　）りました。',
    choices: ['走', '足', '登'],
    answer: '走',
    word: words.run,
    why: b(
      'Không có thời gian nên tôi đã chạy đến ga.',
      "I didn't have time, so I ran to the station."
    )
  },
  {
    ja: '{図|と}{書|しょ}{館|かん}で（　　）を{借|か}りました。',
    choices: ['末', '木', '本'],
    answer: '本',
    word: w('{本|ほん}', 'sách', 'book'),
    why: b(
      'Tôi đã mượn sách ở thư viện. 末 có trong 週末.',
      'I borrowed a book from the library. 末 is in 週末.'
    )
  },
  {
    ja: '{青|あお}い（　　）が{飛|と}んでいます。',
    choices: ['駅', '鳥', '黒'],
    answer: '鳥',
    word: words.bird,
    why: b('Một con chim màu xanh đang bay.', 'A blue bird is flying.')
  },
  {
    ja: '{猫|ねこ}が{木|き}に（　　）りました。',
    choices: ['短', '走', '登'],
    answer: '登',
    word: words.climb,
    why: b('Con mèo đã trèo lên cây.', 'The cat climbed the tree.')
  },
  {
    ja: 'いすに（　　）ってください。',
    choices: ['座', '走', '屋'],
    answer: '座',
    word: words.sit,
    why: b('Mời anh/chị ngồi xuống ghế.', 'Please sit down on the chair.')
  }
];

const seeHearQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{窓|まど}から{高|たか}い{山|やま}が（　　）。',
    choices: ['見えます', '見ます', '聞きます'],
    answer: '見えます',
    word: words.seen,
    why: b(
      'Từ cửa sổ nhìn thấy ngọn núi cao. Trước chỗ trống là が.',
      'You can see a high mountain from the window. There is が before the blank.'
    )
  },
  {
    ja: '{隣|となり}の{部|へ}{屋|や}からピアノの{音|おと}が（　　）。',
    choices: ['聞きます', '見えます', '聞こえます'],
    answer: '聞こえます',
    word: words.heard,
    why: b(
      'Nghe thấy tiếng đàn piano từ phòng bên cạnh.',
      'You can hear a piano from the next room.'
    )
  },
  {
    ja: '{毎|まい}{晩|ばん}テレビでニュースを（　　）。',
    choices: ['見えます', '見ます', '聞こえます'],
    answer: '見ます',
    word: w('{見|み}ます', 'nhìn, xem', 'to look at, to watch'),
    why: b(
      'Mỗi tối tôi xem tin tức trên tivi. Trước chỗ trống là を.',
      'I watch the news on TV every evening. There is を before the blank.'
    )
  },
  {
    ja: '{電|でん}{車|しゃ}の{中|なか}で{音|おん}{楽|がく}を（　　）。',
    choices: ['聞こえます', '見えます', '聞きます'],
    answer: '聞きます',
    word: w('{聞|き}きます', 'nghe', 'to listen'),
    why: b('Tôi nghe nhạc trên tàu.', 'I listen to music on the train.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{田|た}{中|なか}さんは__声__が{大|おお}きいです。',
    meaning: b('Anh Tanaka nói to.', 'Mr. Tanaka has a loud voice.'),
    choices: ['おと', 'こえ', 'うた'],
    answer: 'こえ',
    word: words.voice
  },
  {
    ja: 'スキーの__道具__を{借|か}ります。',
    meaning: b('Tôi mượn dụng cụ trượt tuyết.', 'I borrow ski equipment.'),
    choices: ['みちぐ', 'どうく', 'どうぐ'],
    answer: 'どうぐ',
    word: words.tool
  },
  {
    ja: '__週末__は{暇|ひま}です。',
    meaning: b('Cuối tuần tôi rảnh.', 'I am free on the weekend.'),
    choices: ['しゅうまつ', 'しゅうすえ', 'しゅまつ'],
    answer: 'しゅうまつ',
    word: words.weekend
  },
  {
    ja: '{庭|にわ}に{白|しろ}い__鳥__がいます。',
    meaning: b('Trong vườn có một con chim màu trắng.', 'There is a white bird in the garden.'),
    choices: ['いぬ', 'とり', 'うま'],
    answer: 'とり',
    word: words.bird
  },
  {
    ja: '{去|きょ}{年|ねん}の__花火__はとてもきれいでした。',
    meaning: b('Pháo hoa năm ngoái rất đẹp.', "Last year's fireworks were beautiful."),
    choices: ['はなひ', 'かび', 'はなび'],
    answer: 'はなび',
    word: words.fireworks
  },
  {
    ja: '{父|ちち}と{山|やま}に__登りました__。',
    meaning: b('Tôi đã leo núi cùng bố.', 'I climbed a mountain with my father.'),
    choices: ['のぼりました', 'すわりました', 'おりました'],
    answer: 'のぼりました',
    word: w('{登|のぼ}りました', 'đã leo, đã trèo', 'climbed')
  },
  {
    ja: '{時|と}{計|けい}を__修理します__。',
    meaning: b('Tôi sửa đồng hồ.', 'I repair a watch.'),
    choices: ['しゅりします', 'しゅうりします', 'りょうりします'],
    answer: 'しゅうりします',
    word: words.repair
  },
  {
    ja: 'レストランは__３階__です。',
    meaning: b('Nhà hàng ở tầng 3.', 'The restaurant is on the third floor.'),
    choices: ['みっかい', 'さんげん', 'さんがい'],
    answer: 'さんがい',
    word: w('{３階|さんがい}', 'tầng 3', 'third floor')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'ゆめ',
    after: '',
    choices: ['花', '英', '夢', '茶'],
    answer: '夢',
    word: words.dream
  },
  {
    reading: 'すわ',
    after: 'ります',
    choices: ['走', '座', '登', '堂'],
    answer: '座',
    word: words.sit
  },
  {
    reading: 'なみ',
    after: '',
    choices: ['波', '海', '酒', '漢'],
    answer: '波',
    word: words.wave
  },
  {
    reading: 'はし',
    after: 'ります',
    choices: ['足', '起', '歩', '走'],
    answer: '走',
    word: words.run
  },
  {
    reading: 'おねが',
    after: 'いします',
    choices: ['お題', 'お願', 'お館', 'お親'],
    answer: 'お願',
    word: words.please
  },
  {
    reading: 'かいぎしつ',
    after: '',
    choices: ['会議屋', '会語室', '会議室', '会議堂'],
    answer: '会議室',
    word: words.meetingRoom
  }
];

const meaningChoice = {
  voice: b('tiếng, giọng nói', 'voice'),
  tool: b('dụng cụ', 'tool'),
  bird: b('chim', 'bird'),
  dream: b('giấc mơ, ước mơ', 'dream'),
  wave: b('sóng', 'wave'),
  end: b('cuối', 'end'),
  sit: b('ngồi', 'sit'),
  run: b('chạy', 'run'),
  climb: b('leo, trèo', 'climb'),
  repair: b('sửa', 'repair, fix'),
  ask: b('nhờ, mong muốn', 'ask, wish'),
  floor: b('tầng', 'floor, story'),
  foot: b('chân', 'foot'),
  book: b('sách', 'book'),
  sea: b('biển', 'sea'),
  flower: b('hoa', 'flower'),
  sell: b('bán', 'sell'),
  eye: b('mắt', 'eye'),
  black: b('đen', 'black'),
  short: b('ngắn', 'short'),
  station: b('nhà ga', 'station'),
  topic: b('chủ đề', 'topic'),
  body: b('cơ thể', 'body'),
  shop: b('cửa hàng', 'shop')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '声',
    choices: [meaningChoice.sell, meaningChoice.voice, meaningChoice.eye, meaningChoice.end],
    answer: meaningChoice.voice,
    word: words.voice
  },
  {
    kanji: '走',
    choices: [meaningChoice.foot, meaningChoice.sit, meaningChoice.run, meaningChoice.short],
    answer: meaningChoice.run,
    word: words.run
  },
  {
    kanji: '鳥',
    choices: [meaningChoice.bird, meaningChoice.black, meaningChoice.station, meaningChoice.wave],
    answer: meaningChoice.bird,
    word: words.bird
  },
  {
    kanji: '末',
    choices: [meaningChoice.book, meaningChoice.end, meaningChoice.flower, meaningChoice.tool],
    answer: meaningChoice.end,
    word: words.weekend
  },
  {
    kanji: '願',
    choices: [meaningChoice.topic, meaningChoice.floor, meaningChoice.climb, meaningChoice.ask],
    answer: meaningChoice.ask,
    word: words.please
  },
  {
    kanji: '具',
    choices: [meaningChoice.eye, meaningChoice.shop, meaningChoice.tool, meaningChoice.dream],
    answer: meaningChoice.tool,
    word: words.tool
  },
  {
    kanji: '階',
    choices: [meaningChoice.floor, meaningChoice.sit, meaningChoice.station, meaningChoice.body],
    answer: meaningChoice.floor,
    word: w('{２|に}{階|かい}', 'tầng 2', 'second floor')
  },
  {
    kanji: '夢',
    choices: [meaningChoice.flower, meaningChoice.dream, meaningChoice.voice, meaningChoice.bird],
    answer: meaningChoice.dream,
    word: words.dream
  },
  {
    kanji: '登',
    choices: [meaningChoice.short, meaningChoice.run, meaningChoice.ask, meaningChoice.climb],
    answer: meaningChoice.climb,
    word: words.climb
  },
  {
    kanji: '修',
    choices: [meaningChoice.repair, meaningChoice.body, meaningChoice.run, meaningChoice.book],
    answer: meaningChoice.repair,
    word: words.repair
  },
  {
    kanji: '波',
    choices: [meaningChoice.sea, meaningChoice.black, meaningChoice.wave, meaningChoice.voice],
    answer: meaningChoice.wave,
    word: words.wave
  },
  {
    kanji: '座',
    choices: [meaningChoice.shop, meaningChoice.sit, meaningChoice.floor, meaningChoice.sell],
    answer: meaningChoice.sit,
    word: words.sit
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '声',
    hanViet: 'THANH',
    meanings: [meaningChoice.voice],
    kun: ['こえ'],
    on: [],
    words: [words.voice]
  },
  {
    char: '具',
    hanViet: 'CỤ',
    meanings: [meaningChoice.tool],
    kun: [],
    on: ['ぐ'],
    words: [words.tool],
    extraWords: [w('{家|か}{具|ぐ}', 'đồ nội thất', 'furniture')]
  },
  {
    char: '鳥',
    hanViet: 'ĐIỂU',
    meanings: [meaningChoice.bird],
    kun: ['とり'],
    on: [],
    words: [words.bird]
  },
  {
    char: '夢',
    hanViet: 'MỘNG',
    meanings: [meaningChoice.dream],
    kun: ['ゆめ'],
    on: [],
    words: [words.dream]
  },
  {
    char: '波',
    hanViet: 'BA',
    meanings: [meaningChoice.wave],
    kun: ['なみ'],
    on: [],
    words: [words.wave]
  },
  {
    char: '末',
    hanViet: 'MẠT',
    meanings: [meaningChoice.end],
    kun: [],
    on: ['まつ'],
    words: [words.weekend],
    extraWords: [w('{月|げつ}{末|まつ}', 'cuối tháng', 'end of the month')]
  },
  {
    char: '座',
    hanViet: 'TỌA',
    meanings: [meaningChoice.sit],
    kun: ['すわ'],
    on: ['ざ'],
    words: [words.sit],
    extraWords: [w('{口|こう}{座|ざ}', 'tài khoản (ngân hàng)', 'bank account')]
  },
  {
    char: '走',
    hanViet: 'TẨU',
    meanings: [meaningChoice.run],
    kun: ['はし'],
    on: [],
    words: [words.run]
  },
  {
    char: '登',
    hanViet: 'ĐĂNG',
    meanings: [meaningChoice.climb],
    kun: ['のぼ'],
    on: ['と'],
    words: [words.climb],
    extraWords: [w('{登|と}{山|ざん}', 'việc leo núi', 'mountain climbing')]
  },
  {
    char: '修',
    hanViet: 'TU',
    meanings: [meaningChoice.repair],
    kun: [],
    on: ['しゅう'],
    words: [words.repair]
  },
  {
    char: '願',
    hanViet: 'NGUYỆN',
    meanings: [meaningChoice.ask],
    kun: ['ねが'],
    on: [],
    words: [words.please]
  },
  {
    char: '階',
    hanViet: 'GIAI',
    meanings: [meaningChoice.floor],
    kun: [],
    on: ['かい', 'がい'],
    words: [words.floor],
    extraWords: [w('{階|かい}{段|だん}', 'cầu thang', 'stairs')]
  }
];

const unit27Content: Unit27Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '花火',
        meaning: b('pháo hoa', 'fireworks')
      },
      {
        word: '{鳥|とり}',
        meaning: b('chim', 'bird')
      },
      {
        word: '{波|なみ}',
        meaning: b('sóng', 'wave')
      }
    ],
    mainCaption: b('Buổi tối ở bờ biển', 'An evening by the sea'),
    mainNote: b(
      'Đứng ở bờ biển thì nhìn thấy pháo hoa và sóng: 花火が見えます, 波が見えます. Nghe thấy cả tiếng chim: 鳥の声が聞こえます.',
      'From the beach you can see the fireworks and the waves: 花火が見えます, 波が見えます. You can hear the birds too: 鳥の声が聞こえます.'
    ),
    cardsCaption: b('Ngồi, chạy, leo núi và dụng cụ', 'Sitting, running, climbing and tools'),
    cards: [
      {
        id: 'sit',
        word: '{座|すわ}ります',
        meaning: b('ngồi', 'to sit')
      },
      {
        id: 'run',
        word: '{走|はし}ります',
        meaning: b('chạy', 'to run')
      },
      {
        id: 'climb',
        word: '{登|のぼ}ります',
        meaning: b('leo, trèo', 'to climb')
      },
      {
        id: 'tool',
        word: '道{具|ぐ}',
        meaning: b('dụng cụ', 'tool')
      }
    ]
  },
  partA: {
    kanji: '声具鳥夢波末',
    groups: groupsA,
    tables: tablesA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '座走登修願階',
    groups: groupsB,
    tables: tablesB,
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '27-A',
        '27-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '27-A',
        '27-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Nhìn và nhìn thấy, nghe và nghe thấy', 'Look or see, listen or hear'),
      hint: taskHint('Để ý を và が.', 'Watch を and が.', '27-A'),
      questions: seeHearQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit27Content(locale: Locale): Unit27Content {
  return unitContentIn(unit27Content, locale);
}
