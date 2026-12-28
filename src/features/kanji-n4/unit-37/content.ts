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
/** Unit 37: temples and pictures, oil and trade, calling, asking and inviting. Written for this page only. */

/** What the opening picture says. */
export type Unit37Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  templeCaption: T;
  templeNote: T;
  scenesCaption: T;
  scenes: Unit37Scene<T>[];
};

export type Unit37Content<T = string> = UnitContent<T> & { picture: Unit37Picture<T> };

export type Unit37Scene<T = string> = {
  id: 'export' | 'call' | 'invite' | 'warn';
  word: string;
  meaning: T;
};

const words = {
  picture: w('{絵|え}', 'tranh, bức tranh', 'picture, painting'),
  temple: w('お{寺|てら}', 'chùa', 'Buddhist temple'),
  pond: w('{池|いけ}', 'cái ao, hồ nhỏ', 'pond'),
  oil: w('{石|せき}{油|ゆ}', 'dầu mỏ', 'oil, petroleum'),
  rawMaterial: w(
    '{原|げん}{料|りょう}',
    'nguyên liệu thô (để sản xuất)',
    'raw material (for production)'
  ),
  export: w('{輸|ゆ}{出|しゅつ}します', 'xuất khẩu', 'to export'),
  import: w('{輸|ゆ}{入|にゅう}します', 'nhập khẩu', 'to import'),
  gold: w('{金|きん}', 'vàng (kim loại quý)', 'gold (the metal)'),
  golden: w('{金|きん}{色|いろ}', 'màu vàng kim, màu vàng óng', 'gold (the color)'),
  realThing: w('{本|ほん}{物|もの}', 'đồ thật, hàng thật', 'the real thing'),
  call: w('{呼|よ}びます', 'gọi (người, xe taxi, ...)', 'to call (a person, a taxi, etc.)'),
  request: w('{頼|たの}みます', 'nhờ (ai làm việc gì)', 'to ask (someone to do something)'),
  warn: w('{注|ちゅう}{意|い}します', 'nhắc nhở; chú ý', 'to warn, to tell off; to be careful'),
  invite: w('{招|しょう}{待|たい}します', 'mời (trang trọng)', 'to invite (formal)'),
  tough: w('{大|たい}{変|へん} [な]', 'vất vả, khó khăn', 'hard, tough'),
  makeDirty: w('{汚|よご}します', 'làm bẩn', 'to make dirty'),
  hold: w('{行|おこな}います', 'tổ chức, tiến hành', 'to hold, to carry out'),
  allJapan: w('{日|に}{本|ほん}{中|じゅう}', 'khắp nước Nhật', 'all over Japan'),
  allWorld: w('{世|せ}{界|かい}{中|じゅう}', 'khắp thế giới', 'all over the world')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Chùa, ao và tranh', 'Temples, ponds and pictures'),
    words: [words.temple, words.pond, words.picture],
    notes: [
      b(
        'Khi nói về chùa, người Nhật thường thêm お: お寺. Chùa thờ Phật là お寺, còn đền thờ Thần đạo là 神社 (じんじゃ).',
        'People usually say お寺, with お. A Buddhist temple is お寺, while a Shinto shrine is 神社 (じんじゃ).'
      ),
      b(
        '絵 đọc là え, cả từ chỉ có một âm. "Vẽ tranh" là 絵をかきます.',
        '絵 is read え, just one sound. "To draw a picture" is 絵をかきます.'
      )
    ]
  },
  {
    title: b('Vàng và đồ thật', 'Gold and the real thing'),
    words: [words.gold, words.golden, words.realThing],
    notes: [
      b(
        'Chữ 金 (Bài 1) đứng một mình đọc là きん, nghĩa là vàng. Thêm お ở trước thì đọc là かね: お金 là tiền.',
        '金 (Unit 1) on its own is きん, gold. With お in front it is かね: お金 is money.'
      ),
      b(
        '金色 là màu óng ánh như vàng. Màu vàng bình thường như quả chuối là 黄色 (きいろ).',
        '金色 shines like gold. The ordinary yellow of a banana is 黄色 (きいろ).'
      ),
      b(
        'Trong 本物, chữ 本 (Bài 3) không phải là "sách" mà là "thật, chính gốc". 物 đọc là もの như trong 食べ物.',
        'In 本物, 本 (Unit 3) does not mean "book" but "real, original". 物 is read もの, as in 食べ物.'
      )
    ]
  },
  {
    title: b('Nguyên liệu và buôn bán với nước ngoài', 'Raw materials and foreign trade'),
    words: [words.oil, words.rawMaterial, words.export, words.import],
    notes: [
      b(
        '石油 là "dầu trong đá": 石 (đá) + 油 (dầu).',
        '石油 is "oil from rock": 石 (stone) + 油 (oil).'
      ),
      b(
        'Trong 原料, chữ 原 là "gốc", 料 (Bài 15) là "vật liệu".',
        'In 原料, 原 is "origin" and 料 (Unit 15) is "material".'
      ),
      b(
        'Hai từ trái nghĩa chỉ khác một chữ: 輸出 có 出 (ra) là bán ra nước ngoài, 輸入 có 入 (vào) là mua vào từ nước ngoài. Ở đây 出 đọc là しゅつ, 入 đọc là にゅう.',
        'These opposites differ in one kanji: 輸出 has 出 (out), selling abroad, and 輸入 has 入 (in), buying from abroad. Here 出 is read しゅつ and 入 is read にゅう.'
      ),
      b(
        'Hàng hóa đi với を. Nước mua đi với へ, nước bán đi với から: アメリカへ輸出します, アメリカから輸入します.',
        'The goods take を. The country you sell to takes へ, the one you buy from takes から: アメリカへ輸出します, アメリカから輸入します.'
      )
    ]
  }
];

const aloneTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: đứng một mình và ghép với chữ khác',
    'Summary: on its own and joined to another kanji'
  ),
  columns: [
    b('Đứng một mình', 'On its own'),
    b('Nghĩa', 'Meaning'),
    b('Trong từ ghép', 'In a longer word')
  ],
  rows: [
    [{ ja: '{石|いし}' }, b('hòn đá', 'stone'), { ja: '{石|せき}{油|ゆ}' }],
    [{ ja: '{油|あぶら}' }, b('dầu ăn, dầu mỡ', 'oil, cooking oil'), { ja: '{石|せき}{油|ゆ}' }],
    [{ ja: '{金|きん}' }, b('vàng', 'gold'), { ja: '{金|きん}{曜|よう}{日|び}' }],
    [{ ja: '{色|いろ}' }, b('màu sắc', 'color'), { ja: '{金|きん}{色|いろ}' }]
  ],
  notes: [
    b(
      '石 và 油 đổi cách đọc khi ghép lại, còn 金 và 色 ở các từ này thì giữ nguyên.',
      '石 and 油 change their reading when joined, while 金 and 色 keep theirs in these words.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 池 và 地 (Bài 14) có bên phải giống hệt nhau. Bên trái của 池 là ba chấm nước (ao có nước), của 地 là 土 (đất).',
    'The easiest to mix up: 池 and 地 (Unit 14) have the same right side. On the left, 池 has the three drops of water (a pond) and 地 has 土 (earth).'
  ),
  b(
    '寺 là phần bên phải của 時 (Bài 4), 待 (Bài 12) và 持 (Bài 17). Đứng một mình, không có gì ở bên trái, thì là "chùa".',
    '寺 is the right side of 時 (Unit 4), 待 (Unit 12) and 持 (Unit 17). On its own, with nothing on the left, it is "temple".'
  ),
  b(
    '石 và 右 (Bài 8): nét phẩy của 石 bắt đầu từ nét ngang, nét phẩy của 右 bắt đầu từ phía trên và cắt qua nét ngang.',
    '石 and 右 (Unit 8): the slanted stroke of 石 starts at the horizontal line, that of 右 starts above it and crosses it.'
  ),
  b(
    'Bên phải của 油 giống 田 (Bài 1), nhưng nét dọc ở giữa nhô lên khỏi khung.',
    'The right side of 油 is like 田 (Unit 1), but the middle line sticks out at the top.'
  ),
  b(
    '絵 là 糸 (sợi chỉ, bên trái của 紙, Bài 10) + 会 (Bài 3).',
    '絵 is 糸 (thread, the left side of 紙, Unit 10) + 会 (Unit 3).'
  ),
  b(
    '輸 và 転 (Bài 5) đều có 車 ở bên trái: chở hàng bằng xe. Phần dưới bên phải của 輸 giống phần dưới của 前 (Bài 4).',
    '輸 and 転 (Unit 5) both have 車 on the left: goods carried on wheels. The lower right of 輸 is like the bottom of 前 (Unit 4).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('社員'),
      ja: 'この{花|はな}の__{絵|え}__、きれいですね。',
      meaning: b('Bức tranh hoa này đẹp quá ạ.', 'This picture of flowers is beautiful.')
    },
    {
      speaker: man('課長'),
      ja: '{娘|むすめ}がかいたんです。',
      meaning: b('Con gái tôi vẽ đấy.', 'My daughter painted it.')
    }
  ],
  [
    {
      ja: '{昼|ひる}{休|やす}みに、よく__お{寺|てら}__の__{池|いけ}__の{周|まわ}りを{散|さん}{歩|ぽ}します。',
      meaning: b(
        'Giờ nghỉ trưa, tôi hay đi dạo quanh ao của chùa.',
        'On my lunch break I often take a walk around the temple pond.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'その__{金|きん}{色|いろ}__の{時計|とけい}、__{本|ほん}{物|もの}__の__{金|きん}__ですか？',
      meaning: b('Cái đồng hồ màu vàng kim đó là vàng thật à anh?', 'Is that gold watch real gold?')
    },
    {
      speaker: person('アレックス'),
      ja: 'いいえ、{違|ちが}います。{３,０００|さんぜん}{円|えん}の{時計|とけい}ですよ。',
      meaning: b(
        'Không phải đâu. Đồng hồ 3.000 yên thôi mà.',
        "No, it isn't. It's a 3,000-yen watch."
      )
    }
  ],
  [
    {
      ja: 'この{国|くに}は__{石|せき}{油|ゆ}__を__{輸|ゆ}{出|しゅつ}して__、{米|こめ}を__{輸|ゆ}{入|にゅう}して__います。',
      meaning: b(
        'Nước này xuất khẩu dầu mỏ và nhập khẩu gạo.',
        'This country exports oil and imports rice.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '{日|に}{本|ほん}のお{酒|さけ}の__{原|げん}{料|りょう}__は{何|なん}ですか？',
      meaning: b('Nguyên liệu của rượu Nhật là gì vậy anh?', 'What is sake made from?')
    },
    {
      speaker: person('鈴木'),
      ja: '{米|こめ}です。{米|こめ}と{水|みず}から{作|つく}られるんですよ。',
      meaning: b(
        'Là gạo. Rượu được làm từ gạo và nước đấy chị.',
        'Rice. It is made from rice and water.'
      )
    }
  ],
  [
    {
      ja: '{美|び}{術|じゅつ}{館|かん}で{有|ゆう}{名|めい}な__{絵|え}__を{見|み}ました。__{本|ほん}{物|もの}__は{写|しゃ}{真|しん}よりずっときれいでした。',
      meaning: b(
        'Tôi đã xem một bức tranh nổi tiếng ở bảo tàng mỹ thuật. Tranh thật đẹp hơn trong ảnh nhiều.',
        'I saw a famous painting at the art museum. The real one was much more beautiful than the photo.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Gọi, nhờ và mời', 'Calling, asking and inviting'),
    words: [words.call, words.request, words.invite],
    notes: [
      b(
        'Người được gọi hoặc được mời đi với を: 友達を呼びます, 友達を招待します. Người được nhờ đi với に, việc nhờ đi với を: 友達に仕事を頼みます.',
        'The person you call or invite takes を: 友達を呼びます, 友達を招待します. The person you ask a favor of takes に and the favor takes を: 友達に仕事を頼みます.'
      ),
      b(
        'Trong 招待, chữ 待 (Bài 12) đọc là たい, không phải ま như trong 待ちます.',
        'In 招待, 待 (Unit 12) is read たい, not ま as in 待ちます.'
      ),
      b(
        '招待します dùng khi mời đến tiệc, lễ cưới, ... Rủ bạn đi chơi thì nói 誘います (さそいます).',
        '招待します is for a party, a wedding and the like. To ask a friend to come along somewhere, say 誘います (さそいます).'
      )
    ]
  },
  {
    title: b('Nhắc nhở, tổ chức và làm bẩn', 'Warning, holding an event and making a mess'),
    words: [words.warn, words.hold, words.makeDirty, words.tough],
    notes: [
      b(
        '注意します có hai nghĩa: 車に注意します là chú ý xe cộ, còn 子どもに注意します là nhắc nhở con. Ở thể bị động, 先生に注意されました là bị thầy nhắc nhở.',
        '注意します has two meanings: 車に注意します is to watch out for cars, 子どもに注意します is to tell a child off. In the passive, 先生に注意されました is "I was told off by the teacher".'
      ),
      b(
        '行います và 行きます (Bài 5) dùng chung chữ 行. Nhìn hiragana phía sau: います thì đọc là おこないます, きます thì đọc là いきます.',
        '行います and 行きます (Unit 5) share the kanji 行. Look at the hiragana: before います it is おこないます, before きます it is いきます.'
      ),
      b(
        '汚します là ai đó làm bẩn, đi với を. 汚れます (Bài 29) là đồ vật bị bẩn, đi với が: 服を汚しました, 服が汚れました.',
        '汚します is what a person does, with を. 汚れます (Unit 29) is what happens to the thing, with が: 服を汚しました (I got my clothes dirty), 服が汚れました (my clothes got dirty).'
      ),
      b('Trong 大変, chữ 大 đọc là たい, không phải だい.', 'In 大変, 大 is read たい, not だい.')
    ]
  },
  {
    title: b('Khắp nơi', 'All over a place'),
    words: [words.allJapan, words.allWorld],
    notes: [
      b(
        'Tên một nơi + 中 là "khắp nơi đó". Ở đây 中 đọc là じゅう.',
        'The name of a place + 中 is "all over" it. Here 中 is read じゅう.'
      )
    ]
  }
];

const throughoutTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: hai cách đọc của 中 khi đứng sau từ khác',
    'Summary: two readings of 中 after another word'
  ),
  columns: [b('Cách đọc', 'Reading'), b('Ví dụ', 'Example'), b('Nghĩa', 'Meaning')],
  rows: [
    [
      { ja: 'じゅう' },
      { ja: '{日|に}{本|ほん}{中|じゅう}' },
      b('khắp nước Nhật', 'all over Japan')
    ],
    [{ ja: 'じゅう' }, { ja: '{一|いち}{日|にち}{中|じゅう}' }, b('suốt cả ngày', 'all day long')],
    [
      { ja: 'ちゅう' },
      { ja: '{仕|し}{事|ごと}{中|ちゅう}' },
      b('đang làm việc', 'at work, working')
    ],
    [{ ja: 'ちゅう' }, { ja: '{使|し}{用|よう}{中|ちゅう}' }, b('đang có người dùng', 'in use')]
  ],
  notes: [
    b(
      'Trong các từ này, "khắp, suốt" thì đọc là じゅう, "đang làm" thì đọc là ちゅう.',
      'In these words, "all over, all through" is じゅう and "in the middle of doing" is ちゅう.'
    )
  ]
};

const lookAlikesB = [
  b(
    '注, 住 (Bài 17) và 駐 (Bài 26) có bên phải giống nhau, là chữ 主 (Bài 7). Bên trái của 注 là ba chấm nước, của 住 là người, của 駐 là 馬 (con ngựa).',
    '注, 住 (Unit 17) and 駐 (Unit 26) have 主 (Unit 7) on the right. On the left, 注 has the drops of water, 住 a person and 駐 has 馬 (horse).'
  ),
  b(
    '頼, 顔 (Bài 31) và 願 (Bài 27) có bên phải giống nhau. Bên trái của 願 chính là 原 ở phần 37-A.',
    '頼, 顔 (Unit 31) and 願 (Unit 27) have the same right side. The left side of 願 is 原 from section 37-A.'
  ),
  b(
    '招 và 拾 (Bài 26) đều có bàn tay ở bên trái. Bên phải của 招 là 刀 (con dao) trên 口, của 拾 là 合.',
    '招 and 拾 (Unit 26) both have a hand on the left. On the right, 招 has 刀 (sword) over 口, and 拾 has 合.'
  ),
  b(
    '呼 và 味 (Bài 20) đều có 口 ở bên trái: gọi bằng miệng, nếm bằng miệng. Nét dọc bên phải của 呼 có móc, của 味 thì không.',
    '呼 and 味 (Unit 20) both have 口 on the left: you call and taste with your mouth. The vertical line on the right has a hook in 呼 but not in 味.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('受付'),
      ja: '{荷|に}{物|もつ}が{多|おお}いですね。タクシーを__{呼|よ}びましょう__か？',
      meaning: b(
        'Quý khách nhiều hành lý nhỉ. Để tôi gọi taxi nhé?',
        'You have a lot of luggage. Shall I call a taxi?'
      )
    },
    {
      speaker: man('客'),
      ja: 'ええ、お{願|ねが}いします。',
      meaning: b('Vâng, nhờ chị.', 'Yes, please.')
    }
  ],
  [
    {
      ja: '{図|と}{書|しょ}{館|かん}で{大|おお}きい{声|こえ}で{話|はな}して、__{注|ちゅう}{意|い}されました__。',
      meaning: b(
        'Tôi nói chuyện to trong thư viện nên bị nhắc nhở.',
        'I talked loudly in the library and was told off.'
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: '{友|とも}{達|だち}の{結|けっ}{婚|こん}{式|しき}に__{招|しょう}{待|たい}されました__。スピーチも__{頼|たの}まれた__んです。',
      meaning: b(
        'Tôi được mời dự đám cưới của một người bạn. Tôi còn được nhờ phát biểu nữa.',
        "I've been invited to a friend's wedding. I've been asked to give a speech too."
      )
    },
    {
      speaker: person('高橋'),
      ja: 'スピーチですか。__{大|たい}{変|へん}__ですね。',
      meaning: b('Phát biểu à. Vất vả cho chị nhỉ.', "A speech? That's a tough one.")
    }
  ],
  [
    {
      ja: 'この{試|し}{験|けん}は{毎|まい}{年|とし}{７月|しちがつ}に__{日|に}{本|ほん}{中|じゅう}__で__{行|おこな}われます__。',
      meaning: b(
        'Kỳ thi này được tổ chức vào tháng 7 hằng năm trên khắp nước Nhật.',
        'This exam is held all over Japan every July.'
      )
    }
  ],
  [
    {
      ja: 'この{歌|うた}は__{世|せ}{界|かい}{中|じゅう}__の{人|ひと}に{愛|あい}されています。',
      meaning: b(
        'Bài hát này được mọi người trên khắp thế giới yêu thích.',
        'This song is loved by people all over the world.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'どうしたんですか？',
      meaning: b('Bạn sao thế?', "What's wrong?")
    },
    {
      speaker: person('ケン'),
      ja: '{犬|いぬ}に{新|あたら}しい{服|ふく}を__{汚|よご}された__んです。',
      meaning: b('Con chó làm bẩn bộ quần áo mới của tôi rồi.', 'The dog got my new clothes dirty.')
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{毎|まい}{朝|あさ}、{公|こう}{園|えん}の（　　）の{周|まわ}りを{走|はし}ります。',
    choices: ['絵', '池', '顔'],
    answer: '池',
    word: words.pond,
    why: b(
      'Mỗi sáng tôi chạy quanh cái ao trong công viên.',
      'Every morning I run around the pond in the park.'
    )
  },
  {
    ja: '{車|くるま}を{作|つく}って、{外|がい}{国|こく}へ（　　）しています。',
    choices: ['輸入', '注意', '輸出'],
    answer: '輸出',
    word: words.export,
    why: b(
      'Họ sản xuất ô tô rồi xuất khẩu ra nước ngoài. Có へ là bán ra.',
      'They make cars and export them. With へ the goods go abroad.'
    )
  },
  {
    ja: '{先|せん}{生|せい}をパーティーに（　　）しました。',
    choices: ['招待', '注意', '輸入'],
    answer: '招待',
    word: words.invite,
    why: b('Tôi đã mời thầy đến bữa tiệc.', 'I invited my teacher to the party.')
  },
  {
    ja: '{隣|となり}の{人|ひと}に{荷|に}{物|もつ}を（　　）ました。{重|おも}かったです。',
    choices: ['呼ばれ', '頼まれ', '行われ'],
    answer: '頼まれ',
    word: w('{頼|たの}まれました', 'được nhờ', 'was asked (a favor)'),
    why: b(
      'Tôi được người hàng xóm nhờ cầm hộ hành lý. Nặng thật.',
      'My neighbor asked me to take care of some luggage. It was heavy.'
    )
  },
  {
    ja: 'この{花|はな}は（　　）じゃありません。{紙|かみ}で{作|つく}りました。',
    choices: ['本物', '荷物', '動物'],
    answer: '本物',
    word: words.realThing,
    why: b(
      'Hoa này không phải hoa thật. Tôi làm bằng giấy.',
      "These flowers aren't real. I made them out of paper."
    )
  },
  {
    ja: 'オリンピックは{４年|よねん}に{１回|いっかい}（　　）ます。',
    choices: ['行われ', '呼ばれ', '汚され'],
    answer: '行われ',
    word: w('{行|おこな}われます', 'được tổ chức', 'is held'),
    why: b(
      'Thế vận hội được tổ chức bốn năm một lần.',
      'The Olympics are held once every four years.'
    )
  },
  {
    ja: '{雨|あめ}の{日|ひ}に{歩|ある}いて、{靴|くつ}が（　　）。',
    choices: ['汚しました', '汚れました', '行いました'],
    answer: '汚れました',
    word: w('{汚|よご}れました', 'đã bị bẩn', 'got dirty'),
    why: b(
      'Tôi đi bộ hôm trời mưa nên giày bị bẩn. Có が nên dùng 汚れます.',
      'I walked on a rainy day and my shoes got dirty. With が it is 汚れます.'
    )
  }
];

const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）{下|か}{鉄|てつ}で{会|かい}{社|しゃ}へ{行|い}きます。',
    choices: ['池', '地', '場'],
    answer: '地',
    word: w('{地|ち}{下|か}{鉄|てつ}', 'tàu điện ngầm', 'subway'),
    why: b(
      'Tôi đi làm bằng tàu điện ngầm. Tàu chạy dưới đất nên bên trái là 土.',
      'I go to work by subway. It runs under the ground, so the left side is 土.'
    )
  },
  {
    ja: '{京|きょう}{都|と}には{古|ふる}いお（　　）がたくさんあります。',
    choices: ['待', '時', '寺'],
    answer: '寺',
    word: words.temple,
    why: b('Ở Kyoto có nhiều chùa cổ.', 'There are many old temples in Kyoto.')
  },
  {
    ja: '{大|おお}きい（　　）の{上|うえ}に{座|すわ}りました。',
    choices: ['右', '石', '名'],
    answer: '石',
    word: w('{石|いし}', 'hòn đá', 'stone'),
    why: b('Tôi ngồi lên một hòn đá to.', 'I sat on a big stone.')
  },
  {
    ja: '{朝|あさ}{起|お}きたら、（　　）を{洗|あら}います。',
    choices: ['頼', '願', '顔'],
    answer: '顔',
    word: w('{顔|かお}', 'khuôn mặt', 'face'),
    why: b('Sáng dậy tôi rửa mặt.', 'When I get up in the morning, I wash my face.')
  },
  {
    ja: '{妹|いもうと}に{買|か}い{物|もの}を（　　）みました。',
    choices: ['頼', '顔', '題'],
    answer: '頼',
    word: w('{頼|たの}みました', 'đã nhờ', 'asked (a favor)'),
    why: b('Tôi đã nhờ em gái đi mua đồ.', 'I asked my younger sister to do some shopping.')
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{財|さい}{布|ふ}にお__金__がありません。',
    choices: ['かね', 'きん', 'こん'],
    answer: 'かね',
    word: w('お{金|かね}', 'tiền', 'money'),
    why: b(
      'Trong ví không có tiền. Có お ở trước thì đọc là かね.',
      'There is no money in my wallet. After お it is read かね.'
    )
  },
  {
    ja: 'この{時計|とけい}は__金__でできています。',
    choices: ['かね', 'ぎん', 'きん'],
    answer: 'きん',
    word: words.gold,
    why: b('Chiếc đồng hồ này làm bằng vàng.', 'This watch is made of gold.')
  },
  {
    ja: '{９時|くじ}から{会|かい}{議|ぎ}を__行います__。',
    choices: ['いきます', 'おこないます', 'いいます'],
    answer: 'おこないます',
    word: words.hold,
    why: b('Chúng tôi họp từ 9 giờ.', "We're holding the meeting from 9.")
  },
  {
    ja: '{今|いま}、{仕|し}{事|ごと}__中__ですから、あとで{電|でん}{話|わ}します。',
    choices: ['ちゅう', 'じゅう', 'なか'],
    answer: 'ちゅう',
    word: w('{仕|し}{事|ごと}{中|ちゅう}', 'đang làm việc', 'at work, working'),
    why: b(
      'Bây giờ tôi đang làm việc nên lát nữa sẽ gọi điện.',
      "I'm working now, so I'll call you later."
    )
  },
  {
    ja: '{日|に}{本|ほん}__中__を{旅|りょ}{行|こう}しました。',
    choices: ['ちゅう', 'なか', 'じゅう'],
    answer: 'じゅう',
    word: words.allJapan,
    why: b('Tôi đã đi du lịch khắp nước Nhật.', 'I traveled all over Japan.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'あの__お寺__は{１,３００|せんさんびゃく}{年|ねん}{前|まえ}に{建|た}てられました。',
    meaning: b(
      'Ngôi chùa kia được xây cách đây 1.300 năm.',
      'That temple was built 1,300 years ago.'
    ),
    choices: ['おじ', 'おてら', 'おしろ'],
    answer: 'おてら',
    word: words.temple
  },
  {
    ja: '{船|ふね}で__石油__を{運|はこ}びます。',
    meaning: b('Người ta chở dầu mỏ bằng tàu thủy.', 'Oil is carried by ship.'),
    choices: ['せきゆ', 'せきゆう', 'いしゆ'],
    answer: 'せきゆ',
    word: words.oil
  },
  {
    ja: 'パンの__原料__は{何|なん}ですか？',
    meaning: b('Nguyên liệu của bánh mì là gì?', 'What is bread made from?'),
    choices: ['げんりょ', 'けんりょう', 'げんりょう'],
    answer: 'げんりょう',
    word: words.rawMaterial
  },
  {
    ja: '__金色__の{紙|かみ}で{星|ほし}を{作|つく}りました。',
    meaning: b('Tôi đã làm ngôi sao bằng giấy màu vàng kim.', 'I made a star out of gold paper.'),
    choices: ['かねいろ', 'きんいろ', 'ぎんいろ'],
    answer: 'きんいろ',
    word: words.golden
  },
  {
    ja: '{日|に}{本|ほん}は{果物|くだもの}を__輸入しています__。',
    meaning: b('Nhật Bản nhập khẩu trái cây.', 'Japan imports fruit.'),
    choices: ['ゆにゅうしています', 'ゆしゅつしています', 'ゆうにゅうしています'],
    answer: 'ゆにゅうしています',
    word: w('{輸|ゆ}{入|にゅう}しています', 'đang nhập khẩu', 'is importing, imports')
  },
  {
    ja: '{部|ぶ}{長|ちょう}に__呼ばれました__。',
    meaning: b('Tôi được trưởng phòng gọi lên gặp.', 'I was called in by the department manager.'),
    choices: ['えらばれました', 'たのまれました', 'よばれました'],
    answer: 'よばれました',
    word: w('{呼|よ}ばれました', 'bị gọi, được gọi', 'was called')
  },
  {
    ja: 'この{本|ほん}は__世界中__で{読|よ}まれています。',
    meaning: b(
      'Cuốn sách này được đọc trên khắp thế giới.',
      'This book is read all over the world.'
    ),
    choices: ['せかいちゅう', 'せかいじゅう', 'せいかいじゅう'],
    answer: 'せかいじゅう',
    word: words.allWorld
  },
  {
    ja: '{新|あたら}しい{仕|し}{事|ごと}は__大変です__。',
    meaning: b('Công việc mới vất vả.', 'My new job is hard.'),
    choices: ['だいへんです', 'おおへんです', 'たいへんです'],
    answer: 'たいへんです',
    word: w('{大|たい}{変|へん}です', 'vất vả', 'is hard')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'え',
    after: '',
    choices: ['会', '絵', '紙', '終'],
    answer: '絵',
    word: words.picture
  },
  {
    reading: 'いけ',
    after: '',
    choices: ['地', '注', '海', '池'],
    answer: '池',
    word: words.pond
  },
  {
    reading: 'たの',
    after: 'みます',
    choices: ['頼', '願', '顔', '題'],
    answer: '頼',
    word: words.request
  },
  {
    reading: 'ちゅうい',
    after: 'します',
    choices: ['主意', '住意', '注意', '注味'],
    answer: '注意',
    word: words.warn
  },
  {
    reading: 'しょうたい',
    after: 'します',
    choices: ['招持', '招待', '拾待', '招時'],
    answer: '招待',
    word: words.invite
  },
  {
    reading: 'よご',
    after: 'します',
    choices: ['洗', '泳', '汚', '湯'],
    answer: '汚',
    word: words.makeDirty
  }
];

const meaningChoice = {
  temple: b('chùa', 'temple'),
  pond: b('ao', 'pond'),
  stone: b('đá', 'stone'),
  oil: b('dầu', 'oil'),
  origin: b('gốc, ban đầu', 'origin, source'),
  transport: b('chuyên chở', 'transport'),
  call: b('gọi', 'call'),
  ask: b('nhờ vả', 'ask a favor'),
  pour: b('rót; chú tâm', 'pour; pay attention'),
  invite: b('mời', 'invite'),
  picture: b('tranh vẽ', 'picture'),
  ground: b('đất', 'ground, earth'),
  time: b('thời gian, giờ', 'time, hour'),
  wait: b('chờ, đợi', 'wait'),
  right: b('bên phải', 'right'),
  rice: b('ruộng lúa', 'rice field'),
  taste: b('vị, mùi vị', 'taste'),
  face: b('khuôn mặt', 'face'),
  live: b('sống, ở', 'live, reside'),
  pickUp: b('nhặt', 'pick up'),
  wish: b('mong muốn', 'wish'),
  turn: b('lăn, quay', 'roll, turn'),
  paper: b('giấy', 'paper'),
  meet: b('gặp', 'meet')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '池',
    choices: [meaningChoice.ground, meaningChoice.oil, meaningChoice.pond, meaningChoice.stone],
    answer: meaningChoice.pond,
    word: words.pond
  },
  {
    kanji: '頼',
    choices: [meaningChoice.ask, meaningChoice.face, meaningChoice.wish, meaningChoice.call],
    answer: meaningChoice.ask,
    word: words.request
  },
  {
    kanji: '寺',
    choices: [meaningChoice.time, meaningChoice.temple, meaningChoice.wait, meaningChoice.stone],
    answer: meaningChoice.temple,
    word: words.temple
  },
  {
    kanji: '輸',
    choices: [
      meaningChoice.turn,
      meaningChoice.pour,
      meaningChoice.origin,
      meaningChoice.transport
    ],
    answer: meaningChoice.transport,
    word: words.export
  },
  {
    kanji: '石',
    choices: [meaningChoice.right, meaningChoice.pond, meaningChoice.stone, meaningChoice.temple],
    answer: meaningChoice.stone,
    word: words.oil
  },
  {
    kanji: '注',
    choices: [meaningChoice.live, meaningChoice.pour, meaningChoice.oil, meaningChoice.invite],
    answer: meaningChoice.pour,
    word: words.warn
  },
  {
    kanji: '招',
    choices: [meaningChoice.pickUp, meaningChoice.wait, meaningChoice.call, meaningChoice.invite],
    answer: meaningChoice.invite,
    word: words.invite
  },
  {
    kanji: '油',
    choices: [meaningChoice.oil, meaningChoice.rice, meaningChoice.pour, meaningChoice.pond],
    answer: meaningChoice.oil,
    word: words.oil
  },
  {
    kanji: '原',
    choices: [
      meaningChoice.wish,
      meaningChoice.transport,
      meaningChoice.origin,
      meaningChoice.stone
    ],
    answer: meaningChoice.origin,
    word: words.rawMaterial
  },
  {
    kanji: '呼',
    choices: [meaningChoice.taste, meaningChoice.call, meaningChoice.ask, meaningChoice.live],
    answer: meaningChoice.call,
    word: words.call
  },
  {
    kanji: '絵',
    choices: [meaningChoice.picture, meaningChoice.meet, meaningChoice.paper, meaningChoice.origin],
    answer: meaningChoice.picture,
    word: words.picture
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '絵',
    hanViet: 'HỘI',
    meanings: [meaningChoice.picture],
    kun: [],
    on: ['え'],
    words: [words.picture],
    extraWords: [w('{絵|え}{本|ほん}', 'sách tranh', 'picture book')]
  },
  {
    char: '寺',
    hanViet: 'TỰ',
    meanings: [meaningChoice.temple],
    kun: ['てら'],
    on: ['じ'],
    words: [words.temple],
    extraWords: [w('{東|とう}{大|だい}{寺|じ}', 'chùa Todai ở Nara', 'Todai-ji (a temple in Nara)')]
  },
  {
    char: '池',
    hanViet: 'TRÌ',
    meanings: [meaningChoice.pond],
    kun: ['いけ'],
    on: ['ち'],
    words: [words.pond],
    extraWords: [w('{電|でん}{池|ち}', 'cục pin', 'battery')]
  },
  {
    char: '石',
    hanViet: 'THẠCH',
    meanings: [meaningChoice.stone],
    kun: ['いし'],
    on: ['せき'],
    words: [words.oil],
    extraWords: [w('{石|いし}', 'hòn đá', 'stone')]
  },
  {
    char: '油',
    hanViet: 'DU',
    meanings: [meaningChoice.oil],
    kun: ['あぶら'],
    on: ['ゆ'],
    words: [words.oil],
    extraWords: [w('{油|あぶら}', 'dầu ăn, dầu mỡ', 'oil, cooking oil')]
  },
  {
    char: '原',
    hanViet: 'NGUYÊN',
    meanings: [meaningChoice.origin],
    kun: [],
    on: ['げん'],
    words: [words.rawMaterial],
    extraWords: [w('{原|げん}{因|いん}', 'nguyên nhân', 'cause')]
  },
  {
    char: '輸',
    hanViet: 'THÂU',
    meanings: [meaningChoice.transport],
    kun: [],
    on: ['ゆ'],
    words: [words.export, words.import],
    extraWords: [w('{輸|ゆ}{送|そう}します', 'vận chuyển (hàng hóa)', 'to transport (goods)')]
  },
  {
    char: '呼',
    hanViet: 'HÔ',
    meanings: [meaningChoice.call],
    kun: ['よ'],
    on: ['こ'],
    words: [words.call],
    extraWords: [w('{呼|こ}{吸|きゅう}', 'hơi thở, việc hít thở', 'breath, breathing')]
  },
  {
    char: '頼',
    hanViet: 'LẠI',
    meanings: [meaningChoice.ask],
    kun: ['たの'],
    on: [],
    words: [words.request]
  },
  {
    char: '注',
    hanViet: 'CHÚ',
    meanings: [meaningChoice.pour],
    kun: [],
    on: ['ちゅう'],
    words: [words.warn],
    extraWords: [w('{注|ちゅう}{文|もん}します', 'gọi món, đặt hàng', 'to order (food, goods)')]
  },
  {
    char: '招',
    hanViet: 'CHIÊU',
    meanings: [meaningChoice.invite],
    kun: ['まね'],
    on: ['しょう'],
    words: [words.invite],
    extraWords: [w('{招|まね}きます', 'mời; vẫy lại', 'to invite; to beckon')]
  }
];

const unit37Content: Unit37Content<Bilingual> = {
  picture: {
    words: [
      {
        word: 'お{寺|てら}',
        meaning: b('chùa', 'Buddhist temple')
      },
      {
        word: '{池|いけ}',
        meaning: b('cái ao, hồ nhỏ', 'pond')
      },
      {
        word: '{石|いし}',
        meaning: b('hòn đá', 'stone')
      }
    ],
    templeCaption: b('Một ngôi chùa bên ao', 'A temple by a pond'),
    templeNote: b(
      'Tòa nhà màu vàng kim là chùa (お寺). Trước chùa có cái ao (池), trong ao có mấy hòn đá (石).',
      'The golden building is a temple (お寺). In front of it is a pond (池) with some stones (石) in it.'
    ),
    scenesCaption: b('Xuất khẩu, gọi, mời và nhắc nhở', 'Exporting, calling, inviting and warning'),
    scenes: [
      {
        id: 'export',
        word: '{輸|ゆ}出します',
        meaning: b('xuất khẩu', 'to export')
      },
      {
        id: 'call',
        word: '{呼|よ}びます',
        meaning: b('gọi', 'to call')
      },
      {
        id: 'invite',
        word: '{招|しょう}待します',
        meaning: b('mời', 'to invite')
      },
      {
        id: 'warn',
        word: '{注|ちゅう}意します',
        meaning: b('nhắc nhở', 'to warn')
      }
    ]
  },
  partA: {
    kanji: '絵寺池石油原輸',
    groups: groupsA,
    tables: [aloneTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '呼頼注招',
    groups: groupsB,
    tables: [throughoutTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '37-A',
        '37-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống. Có cả chữ của các bài trước.',
        'Choose the right kanji for the blank. Some come from earlier units.',
        '37-A',
        '37-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Một chữ, nhiều cách đọc', 'One kanji, more than one reading'),
      hint: taskHint(
        'Chọn cách đọc của phần gạch chân.',
        'Choose the reading of the underlined part.',
        '37-A',
        '37-B'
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
export function getUnit37Content(locale: Locale): Unit37Content {
  return unitContentIn(unit37Content, locale);
}
