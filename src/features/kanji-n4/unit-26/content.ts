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

/** Unit 26: meetings, the city hall and its parking lot, picking up, throwing away, being late, far and age. Written for this page only. */

/** What the opening picture says. */
export type Unit26Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  mainCaption: T;
  mainNote: T;
  cardsCaption: T;
  cards: Unit26Card<T>[];
};

export type Unit26Content<T = string> = UnitContent<T> & { picture: Unit26Picture<T> };

export type Unit26Card<T = string> = {
  id: 'hat' | 'pick' | 'throw' | 'late';
  word: string;
  meaning: T;
};

const words = {
  meeting: w('{会|かい}{議|ぎ}', 'cuộc họp', 'meeting'),
  diet: w(
    '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}',
    'Tòa nhà Quốc hội',
    'National Diet Building (the parliament of Japan)'
  ),
  parking: w('{駐|ちゅう}{車|しゃ}{場|じょう}', 'bãi đỗ xe', 'parking lot'),
  hat: w('{帽|ぼう}{子|し}', 'mũ, nón', 'hat, cap'),
  side: w(
    '{横|よこ}',
    'bên hông, cạnh bên (phía trái hoặc phải của một vật)',
    'side (to the left or right of something)'
  ),
  cityHall: w('{市|し}{役|やく}{所|しょ}', 'tòa thị chính', 'city hall'),
  location: w('{場|ば}{所|しょ}', 'địa điểm, vị trí', 'place, location'),
  pickUp: w('{拾|ひろ}います', 'nhặt, lượm', 'to pick up'),
  throwAway: w('{捨|す}てます', 'vứt, bỏ', 'to throw away'),
  late: w('{遅|おく}れます', 'đến muộn, bị trễ', 'to be late'),
  far: w('{遠|とお}い', 'xa', 'far'),
  age: w('〜{歳|さい}', '~ tuổi', '~ years old'),
  sportsDay: w('{運|うん}{動|どう}{会|かい}', 'hội thao, ngày hội thể thao', 'sports day'),
  nextTime: w('{今|こん}{度|ど}', 'lần tới, sắp tới', 'next time, this coming ...'),
  feelGood: w('{気|き}{分|ぶん}がいい', 'thấy dễ chịu trong người', 'to feel good')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Cuộc họp', 'Meetings'),
    words: [words.meeting, words.diet],
    notes: [
      b(
        '議 nghĩa là bàn bạc, đọc là ぎ. Bên trái là 言 (nói, Bài 16).',
        '議 means to discuss and is read ぎ. On its left is 言 (to say, Unit 16).'
      ),
      b(
        '国会議事堂 dài nhưng chỉ có chữ 議 là mới: 国会 là quốc hội, 議事 là việc bàn bạc, 堂 đã gặp trong 食堂 (nhà ăn, Bài 18). Ở đây 国 đọc là こっ.',
        '国会議事堂 is long, but only 議 is new: 国会 is the parliament, 議事 is what is discussed, and you know 堂 from 食堂 (cafeteria, Unit 18). Here 国 is read こっ.'
      )
    ]
  },
  {
    title: b('Địa điểm', 'Places'),
    words: [words.cityHall, words.parking, words.location],
    notes: [
      b(
        '市役所 là 市 (thành phố) + 役所 (cơ quan nhà nước). 所 nghĩa là nơi, chỗ, đọc là しょ trong 市役所 và 場所.',
        '市役所 is 市 (city) + 役所 (public office). 所 means place and is read しょ in both 市役所 and 場所.'
      ),
      b(
        '駐車場 là 駐車 (đỗ xe) + 場 (nơi, Bài 25). Trong từ này 場 đọc là じょう, còn trong 場所 thì đọc là ば.',
        '駐車場 is 駐車 (parking) + 場 (place, Unit 25). 場 is read じょう here but ば in 場所.'
      )
    ]
  },
  {
    title: b('Cái mũ và bên cạnh', 'A hat and the side'),
    words: [words.hat, words.side],
    notes: [
      b(
        'Đội mũ là 帽子をかぶります. 子 trong 帽子 đọc là し.',
        'To wear a hat is 帽子をかぶります. 子 is read し in 帽子.'
      ),
      b(
        '横 chỉ phía bên trái hoặc bên phải: 銀行の横. 隣 (となり) cũng là bên cạnh, nhưng thường dùng cho hai thứ cùng loại, như hai ngôi nhà hoặc hai người.',
        '横 is the left or right side of something: 銀行の横. 隣 (となり) is also "next to", but usually for two things of the same kind, such as two houses or two people.'
      )
    ]
  }
];

const tablesA: SummaryTable<Bilingual>[] = [
  {
    title: b('Tóm tắt: chữ 場 đọc là じょう hay ば', 'Summary: 場 read じょう or ば'),
    columns: [b('Cách đọc', 'Reading'), b('Từ', 'Word'), b('Nghĩa', 'Meaning')],
    rows: [
      [{ ja: 'じょう' }, { ja: '{駐|ちゅう}{車|しゃ}{場|じょう}' }, b('bãi đỗ xe', 'parking lot')],
      [{ ja: 'じょう' }, { ja: '{会|かい}{場|じょう}' }, b('hội trường, nơi tổ chức', 'venue')],
      [{ ja: 'じょう' }, { ja: 'スキー{場|じょう}' }, b('khu trượt tuyết', 'ski resort')],
      [{ ja: 'ば' }, { ja: '{場|ば}{所|しょ}' }, b('địa điểm, vị trí', 'place, location')],
      [{ ja: 'ば' }, { ja: '{売|う}り{場|ば}' }, b('quầy bán hàng', 'sales counter')],
      [
        { ja: 'ば' },
        { ja: '{乗|の}り{場|ば}' },
        b('điểm đón (taxi, xe buýt, ...)', 'place to board (a taxi, a bus, ...)')
      ]
    ],
    notes: [
      b(
        'Trong bảng này, sau một động từ bỏ ます (売り, 乗り) thì 場 đọc là ば.',
        'In this table 場 is read ば after a verb without ます (売り, 乗り).'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 駐 và 駅 (Bài 5) có bên trái giống hệt nhau. Bên phải của 駐 giống bên phải của 住 (Bài 17).',
    'The easiest to mix up: 駐 and 駅 (Unit 5) have the same left side. The right of 駐 is the right of 住 (Unit 17).'
  ),
  b('市 cũng là bên phải của 姉 (Bài 19).', '市 is also the right side of 姉 (Unit 19).'),
  b(
    '所 và 近 (Bài 8) có chung một phần: bên phải của 所 nằm ở phía trên bên phải của 近.',
    '所 and 近 (Unit 8) share a part: the right side of 所 is the upper right of 近.'
  ),
  b(
    '役, 行 (Bài 5) và 待 (Bài 12) có bên trái giống nhau.',
    '役, 行 (Unit 5) and 待 (Unit 12) have the same left side.'
  ),
  b(
    'Bên phải của 帽 là 日 đặt trên 目 (mắt, Bài 15).',
    'The right side of 帽 is 日 on top of 目 (eye, Unit 15).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: 'いっしょに{昼|ひる}ご{飯|はん}を{食|た}べに{行|い}きませんか？',
      meaning: b('Anh đi ăn trưa cùng tôi không?', 'Would you like to go out for lunch together?')
    },
    {
      speaker: person('ミラー'),
      ja: 'すみません。{１|いち}{時|じ}から__{会|かい}{議|ぎ}__があるんです。',
      meaning: b('Xin lỗi chị. Tôi có cuộc họp từ 1 giờ.', 'Sorry, I have a meeting at 1.')
    }
  ],
  [
    {
      speaker: person('カリナ'),
      ja: 'あの{白|しろ}い{建|たて}{物|もの}は{何|なん}ですか？',
      meaning: b('Tòa nhà màu trắng kia là gì vậy anh?', 'What is that white building?')
    },
    {
      speaker: person('鈴木'),
      ja: '__{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}__です。{中|なか}を{見|けん}{学|がく}することができますよ。',
      meaning: b(
        'Tòa nhà Quốc hội đấy. Có thể vào tham quan bên trong đó chị.',
        "That's the National Diet Building. You can go on a tour of the inside."
      )
    }
  ],
  [
    {
      ja: '__{市|し}{役|やく}{所|しょ}__の__{駐|ちゅう}{車|しゃ}{場|じょう}__は{車|くるま}が{多|おお}くて、{止|と}めることができませんでした。',
      meaning: b(
        'Bãi đỗ xe của tòa thị chính đông xe quá nên tôi không đỗ được.',
        'The city hall parking lot was so full that I could not park.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'その__{帽|ぼう}{子|し}__、すてきですね。',
      meaning: b('Cái mũ đó đẹp quá anh nhỉ.', "That's a nice hat.")
    },
    {
      speaker: person('アレックス'),
      ja: 'ありがとうございます。{先|せん}{週|しゅう}デパートで{買|か}ったんです。',
      meaning: b(
        'Cảm ơn chị. Tôi mua ở cửa hàng bách hóa tuần trước đấy.',
        'Thank you. I bought it at a department store last week.'
      )
    }
  ],
  [
    {
      ja: '{写|しゃ}{真|しん}を{撮|と}りますから、{先|せん}{生|せい}の__{横|よこ}__に{来|き}てください。',
      meaning: b(
        'Tôi chụp ảnh đây, anh/chị lại đứng cạnh thầy nhé.',
        "I'm going to take a picture, so please come and stand beside the teacher."
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: 'パーティーの__{場|ば}{所|しょ}__がわからないんですが、{教|おし}えていただけませんか？',
      meaning: b(
        'Tôi không biết địa điểm tổ chức tiệc, anh chỉ giúp tôi được không ạ?',
        "I don't know where the party is. Could you tell me, please?"
      )
    },
    {
      speaker: person('高橋'),
      ja: 'ええ。{駅|えき}の{前|まえ}のレストランですよ。',
      meaning: b(
        'Vâng. Ở nhà hàng trước ga đó chị.',
        "Sure. It's at the restaurant in front of the station."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Nhặt và vứt', 'Picking up and throwing away'),
    words: [words.pickUp, words.throwAway],
    notes: [
      b(
        'Hai từ trái nghĩa, đều đi với を: ごみを拾います (nhặt rác), ごみを捨てます (vứt rác). Phần hiragana cũng khác nhau: います và てます.',
        'These two are opposites, and both take を: ごみを拾います (pick up trash), ごみを捨てます (throw trash away). The hiragana differ too: います and てます.'
      ),
      b(
        'Bên trái của cả hai chữ là 扌 (bàn tay), giống 持 (Bài 17).',
        'The left side of both is 扌 (a hand), as in 持 (Unit 17).'
      )
    ]
  },
  {
    title: b('Muộn, xa và tuổi', 'Late, far and age'),
    words: [words.late, words.far, words.age],
    notes: [
      b(
        'Đến muộn việc gì thì dùng に: 会議に遅れます, 学校に遅れます.',
        'What you are late for takes に: 会議に遅れます, 学校に遅れます.'
      ),
      b(
        '遠い trái nghĩa với 近い (gần, Bài 8): 駅から遠い là xa nhà ga.',
        '遠い is the opposite of 近い (near, Unit 8): 駅から遠い is far from the station.'
      ),
      b(
        '歳 đứng ngay sau số, đọc là さい. Hỏi tuổi là 何歳ですか.',
        "歳 comes right after a number and is read さい. To ask someone's age, say 何歳ですか."
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.sportsDay, words.nextTime, words.feelGood],
    notes: [
      b(
        '運動会 là 運動 (vận động) + 会 (buổi họp mặt).',
        '運動会 is 運動 (exercise) + 会 (gathering).'
      ),
      b(
        '今度 đọc là こんど. Trước danh từ thì thêm の: 今度の日曜日 (chủ nhật tới).',
        '今度 is read こんど. Add の before a noun: 今度の日曜日 (this coming Sunday).'
      ),
      b(
        '気分 là cảm giác lúc này, 分 đọc là ぶん như trong 自分 (Bài 20). Thấy khó chịu trong người là 気分が悪い.',
        '気分 is how you feel right now, with 分 read ぶん as in 自分 (Unit 20). To feel sick is 気分が悪い.'
      )
    ]
  }
];

const tablesB: SummaryTable<Bilingual>[] = [
  {
    title: b('Tóm tắt: cách đọc tuổi', 'Summary: how to read ages'),
    columns: [b('Tuổi', 'Age'), b('Cách nói', 'How to say it')],
    rows: [
      [b('1 tuổi', '1 year old'), { ja: '{１歳|いっさい}' }],
      [b('3 tuổi', '3 years old'), { ja: '{３歳|さんさい}' }],
      [b('8 tuổi', '8 years old'), { ja: '{８歳|はっさい}' }],
      [b('10 tuổi', '10 years old'), { ja: '{１０歳|じゅっさい}' }],
      [b('20 tuổi', '20 years old'), { ja: '{２０歳|はたち}' }]
    ],
    notes: [
      b(
        'Số 1, 8 và 10 có âm ngắt trước さい. Riêng 20 tuổi đọc là はたち.',
        '1, 8 and 10 have a small っ before さい. 20 has a reading of its own, はたち.'
      )
    ]
  }
];

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 拾 và 捨 có bên trái và phần mái phía trên giống nhau. Dưới mái, 拾 có một nét ngang rồi đến 口, 捨 có 土 rồi đến 口. Để dễ nhớ: vứt xuống đất (土) thì là 捨.',
    'The easiest to mix up: 拾 and 捨 share the left side and the roof on top. Under the roof 拾 has one line and then 口, while 捨 has 土 and then 口. To remember it: 捨 is throwing something on the ground (土).'
  ),
  b(
    '遅 và 遠 có nét đi đường (辶) giống như 近 (Bài 8) và 道 (Bài 18). Phần trên của 遠 là 土 với 口 ở dưới, phần trên của 遅 là một khung hở có nét phẩy dài bên trái.',
    '遅 and 遠 have the road part (辶), as in 近 (Unit 8) and 道 (Unit 18). The upper part of 遠 is 土 with 口 below it, that of 遅 is an open frame with a long stroke on the left.'
  ),
  b('Phía trên của 歳 là 止 (Bài 12).', 'The top of 歳 is 止 (Unit 12).')
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('ユキ'),
      ja: 'どうしたんですか？',
      meaning: b('Bạn sao vậy?', "What's the matter?")
    },
    {
      speaker: person('トム'),
      ja: '{道|みち}でお{金|かね}を__{拾|ひろ}った__んです。どこへ{持|も}って{行|い}ったらいいですか？',
      meaning: b(
        'Mình nhặt được tiền trên đường. Mình nên mang đi đâu?',
        'I found some money on the street. Where should I take it?'
      )
    }
  ],
  [
    {
      ja: '__{捨|す}てる__{前|まえ}に、もう{一|いち}{度|ど}{考|かんが}えてください。まだ{使|つか}うことができますから。',
      meaning: b(
        'Trước khi vứt, anh/chị hãy nghĩ lại một lần nữa. Vì vẫn còn dùng được mà.',
        'Think again before you throw it away. It can still be used.'
      )
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: 'すみません、__{遅|おく}れました__。バスが{来|こ}なかったんです。',
      meaning: b(
        'Xin lỗi, tôi đến muộn. Xe buýt mãi không đến.',
        "Sorry I'm late. The bus didn't come."
      )
    },
    {
      speaker: person('鈴木'),
      ja: '{大|だい}{丈|じょう}{夫|ぶ}ですよ。わたしも{今|いま}{来|き}ました。',
      meaning: b('Không sao đâu chị. Tôi cũng vừa đến.', "That's all right. I just got here too.")
    }
  ],
  [
    {
      ja: '{家|いえ}から{学|がっ}{校|こう}まで__{遠|とお}い__ですから、{毎|まい}{朝|あさ}{６|ろく}{時|じ}に{起|お}きなければなりません。',
      meaning: b(
        'Từ nhà đến trường xa nên mỗi sáng tôi phải dậy lúc 6 giờ.',
        'It is far from my house to school, so I have to get up at 6 every morning.'
      )
    }
  ],
  [
    {
      ja: '{祖|そ}{父|ふ}は__{８０歳|はちじゅっさい}__ですが、{毎|まい}{日|にち}{町|まち}を{散|さん}{歩|ぽ}しています。',
      meaning: b(
        'Ông tôi 80 tuổi nhưng ngày nào cũng đi dạo quanh phố.',
        'My grandfather is 80, but he takes a walk around town every day.'
      )
    }
  ],
  [
    {
      speaker: woman('社員'),
      ja: '__{今|こん}{度|ど}__の{土|ど}{曜|よう}{日|び}、{会|かい}{社|しゃ}の__{運|うん}{動|どう}{会|かい}__がありますね。',
      meaning: b(
        'Thứ bảy tới công ty có hội thao anh nhỉ.',
        'The company sports day is this Saturday, right?'
      )
    },
    {
      speaker: man('課長'),
      ja: 'ええ。{天|てん}{気|き}がよかったら、{子|こ}どもを{連|つ}れて{行|い}きます。',
      meaning: b(
        'Vâng. Nếu trời đẹp thì tôi sẽ dẫn con đi cùng.',
        "Yes. If the weather is nice, I'll take my child along."
      )
    }
  ],
  [
    {
      ja: '{朝|あさ}{早|はや}く{起|お}きて、{公|こう}{園|えん}を{歩|ある}くと、__{気|き}{分|ぶん}がいい__です。',
      meaning: b(
        'Sáng dậy sớm rồi đi bộ trong công viên thì thấy rất dễ chịu.',
        'I feel good when I get up early and walk in the park.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）に{車|くるま}を{止|と}めました。',
    choices: ['会議', '駐車場', '帽子'],
    answer: '駐車場',
    word: words.parking,
    why: b('Tôi đã đỗ xe ở bãi đỗ xe.', 'I parked my car in the parking lot.')
  },
  {
    ja: '{暑|あつ}いですから、（　　）をかぶって{出|で}かけます。',
    choices: ['帽子', '今度', '場所'],
    answer: '帽子',
    word: words.hat,
    why: b('Trời nóng nên tôi đội mũ rồi ra ngoài.', "It's hot, so I put on a hat and go out.")
  },
  {
    ja: '{新|あたら}しい{店|みせ}の（　　）を{地|ち}{図|ず}で{調|しら}べます。',
    choices: ['会議', '今度', '場所'],
    answer: '場所',
    word: words.location,
    why: b(
      'Tôi tra vị trí của cửa hàng mới trên bản đồ.',
      'I look up the location of the new store on a map.'
    )
  },
  {
    ja: '（　　）の{休|やす}みに{北|ほっ}{海|かい}{道|どう}へ{行|い}くんです。',
    choices: ['今度', '帽子', '駐車場'],
    answer: '今度',
    word: words.nextTime,
    why: b('Kỳ nghỉ tới tôi sẽ đi Hokkaido.', "I'm going to Hokkaido on my next vacation.")
  },
  {
    ja: '{午|ご}{後|ご}（　　）があるんです。この{資|し}{料|りょう}をコピーしていただけませんか？',
    choices: ['横', '会議', '帽子'],
    answer: '会議',
    word: words.meeting,
    why: b(
      'Chiều nay tôi có cuộc họp. Anh/chị photocopy giúp tôi tài liệu này được không ạ?',
      'I have a meeting this afternoon. Could you copy these documents for me?'
    )
  },
  {
    ja: '{引|ひ}っ{越|こ}ししたら、（　　）へ{行|い}かなければなりません。',
    choices: ['運動会', '駐車場', '市役所'],
    answer: '市役所',
    word: words.cityHall,
    why: b(
      'Chuyển nhà xong thì phải đến tòa thị chính.',
      'After you move, you have to go to the city hall.'
    )
  }
];

/** The choices share a part: the hand, the road, or the horse. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{教|きょう}{室|しつ}でかぎを（　　）いました。',
    choices: ['捨', '持', '拾'],
    answer: '拾',
    word: words.pickUp,
    why: b('Tôi đã nhặt được chìa khóa trong phòng học.', 'I picked up a key in the classroom.')
  },
  {
    ja: '{古|ふる}いくつを（　　）てました。',
    choices: ['捨', '拾', '待'],
    answer: '捨',
    word: words.throwAway,
    why: b(
      'Tôi đã vứt đôi giày cũ. Dưới mái của 捨 có 土.',
      'I threw away my old shoes. Under the roof of 捨 there is 土.'
    )
  },
  {
    ja: '{電|でん}{車|しゃ}が{１０分|じゅっぷん}（　　）れています。',
    choices: ['遠', '遅', '道'],
    answer: '遅',
    word: words.late,
    why: b('Tàu đang trễ 10 phút.', 'The train is running 10 minutes late.')
  },
  {
    ja: 'うちから{大|だい}{学|がく}までちょっと（　　）いです。',
    choices: ['遅', '道', '遠'],
    answer: '遠',
    word: words.far,
    why: b(
      'Từ nhà tôi đến trường đại học hơi xa.',
      'It is a bit far from my place to the university.'
    )
  },
  {
    ja: '{次|つぎ}の（　　）で{降|お}ります。',
    choices: ['駐', '駅', '験'],
    answer: '駅',
    word: w('{駅|えき}', 'nhà ga', 'station'),
    why: b('Tôi xuống ở ga tiếp theo.', "I'm getting off at the next station.")
  }
];

const placeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{会|かい}__場__',
    choices: ['ば', 'じょう', 'しょ'],
    answer: 'じょう',
    word: w('{会|かい}{場|じょう}', 'hội trường, nơi tổ chức', 'venue'),
    why: b(
      '会場 là nơi tổ chức một buổi tiệc hay một sự kiện.',
      '会場 is the place where a party or an event is held.'
    )
  },
  {
    ja: '{売|う}り__場__',
    choices: ['ば', 'しょ', 'じょう'],
    answer: 'ば',
    word: w('{売|う}り{場|ば}', 'quầy bán hàng', 'sales counter'),
    why: b('Sau 売り thì 場 đọc là ば.', 'After 売り, 場 is read ば.')
  },
  {
    ja: 'スキー__場__',
    choices: ['しょ', 'ば', 'じょう'],
    answer: 'じょう',
    word: w('スキー{場|じょう}', 'khu trượt tuyết', 'ski resort'),
    why: b('Đây là nơi trượt tuyết.', 'This is a place for skiing.')
  },
  {
    ja: 'タクシー{乗|の}り__場__',
    choices: ['じょう', 'ば', 'しょ'],
    answer: 'ば',
    word: w('タクシー{乗|の}り{場|ば}', 'điểm đón taxi', 'taxi stand'),
    why: b('Sau 乗り thì 場 đọc là ば.', 'After 乗り, 場 is read ば.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{今日|きょう}の__会議__は{３|さん}{時|じ}に{終|お}わります。',
    meaning: b('Cuộc họp hôm nay kết thúc lúc 3 giờ.', "Today's meeting ends at 3."),
    choices: ['かいき', 'かいぎ', 'かいじ'],
    answer: 'かいぎ',
    word: words.meeting
  },
  {
    ja: 'バスで__市役所__へ{行|い}きました。',
    meaning: b('Tôi đã đi xe buýt đến tòa thị chính.', 'I went to the city hall by bus.'),
    choices: ['しやくしょ', 'いちやくしょ', 'しやくじょ'],
    answer: 'しやくしょ',
    word: words.cityHall
  },
  {
    ja: '{先|せん}{週|しゅう}、__国会議事堂__を{見|けん}{学|がく}しました。',
    meaning: b(
      'Tuần trước tôi tham quan Tòa nhà Quốc hội.',
      'I visited the National Diet Building last week.'
    ),
    choices: ['こくかいぎじどう', 'こっかいぎじどう', 'こっかいきじどう'],
    answer: 'こっかいぎじどう',
    word: words.diet
  },
  {
    ja: 'この__場所__を{知|し}っていますか？',
    meaning: b('Anh/Chị có biết chỗ này không?', 'Do you know this place?'),
    choices: ['じょうしょ', 'ばところ', 'ばしょ'],
    answer: 'ばしょ',
    word: words.location
  },
  {
    ja: '{約|やく}{束|そく}の{時|じ}{間|かん}に__遅れました__。',
    meaning: b('Tôi đã đến muộn so với giờ hẹn.', 'I was late for our appointment.'),
    choices: ['おくれました', 'つかれました', 'おそれました'],
    answer: 'おくれました',
    word: w('{遅|おく}れました', 'đã đến muộn', 'was late')
  },
  {
    ja: '{会|かい}{社|しゃ}は{駅|えき}から__遠い__です。',
    meaning: b('Công ty ở xa nhà ga.', 'My office is far from the station.'),
    choices: ['ちかい', 'とおい', 'おおい'],
    answer: 'とおい',
    word: words.far
  },
  {
    ja: '{娘|むすめ}は__１０歳__です。',
    meaning: b('Con gái tôi 10 tuổi.', 'My daughter is 10 years old.'),
    choices: ['じゅっとし', 'じゅっせい', 'じゅっさい'],
    answer: 'じゅっさい',
    word: w('{１０歳|じゅっさい}', '10 tuổi', '10 years old')
  },
  {
    ja: 'また__今度__{話|はな}しましょう。',
    meaning: b('Lần tới mình lại nói chuyện nhé.', "Let's talk again next time."),
    choices: ['こんど', 'いまど', 'こんどう'],
    answer: 'こんど',
    word: words.nextTime
  },
  {
    ja: 'お{風|ふ}{呂|ろ}に{入|はい}ると、__気分__がいいです。',
    meaning: b('Tắm bồn thì thấy dễ chịu.', 'I feel good when I take a bath.'),
    choices: ['きふん', 'きぶん', 'けぶん'],
    answer: 'きぶん',
    word: w('{気|き}{分|ぶん}', 'cảm giác trong người (lúc này)', 'how one feels (right now)')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'ひろ',
    after: 'います',
    choices: ['捨', '持', '拾', '待'],
    answer: '拾',
    word: words.pickUp
  },
  {
    reading: 'ぼうし',
    after: '',
    choices: ['帽子', '朝子', '帽字', '映子'],
    answer: '帽子',
    word: words.hat
  },
  {
    reading: 'よこ',
    after: '',
    choices: ['校', '横', '駐', '映'],
    answer: '横',
    word: words.side
  },
  {
    reading: 'す',
    after: 'てます',
    choices: ['拾', '待', '持', '捨'],
    answer: '捨',
    word: words.throwAway
  },
  {
    reading: 'ちゅうしゃじょう',
    after: '',
    choices: ['駅車場', '駐車場', '駐車所', '住車場'],
    answer: '駐車場',
    word: words.parking
  },
  {
    reading: 'うんどうかい',
    after: '',
    choices: ['運転会', '道動会', '運動会', '運動社'],
    answer: '運動会',
    word: words.sportsDay
  }
];

const meaningChoice = {
  discuss: b('bàn bạc', 'discuss'),
  park: b('đỗ xe', 'park, stop'),
  hat: b('mũ', 'hat'),
  side: b('bên cạnh, ngang', 'side'),
  city: b('thành phố', 'city'),
  duty: b('chức vụ, nhiệm vụ', 'duty, role'),
  place: b('nơi, chỗ', 'place'),
  pick: b('nhặt', 'pick up'),
  throwAway: b('vứt, bỏ', 'throw away'),
  late: b('muộn, chậm', 'late, slow'),
  far: b('xa', 'far'),
  age: b('tuổi', 'age, years old'),
  station: b('nhà ga', 'station'),
  olderSister: b('chị gái', 'older sister'),
  near: b('gần', 'near'),
  wait: b('đợi', 'wait'),
  hold: b('cầm, mang', 'hold'),
  road: b('đường', 'road'),
  language: b('ngôn ngữ', 'language'),
  school: b('trường học', 'school'),
  go: b('đi', 'go'),
  read: b('đọc', 'read')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '議',
    choices: [
      meaningChoice.language,
      meaningChoice.discuss,
      meaningChoice.read,
      meaningChoice.duty
    ],
    answer: meaningChoice.discuss,
    word: words.meeting
  },
  {
    kanji: '捨',
    choices: [meaningChoice.hold, meaningChoice.pick, meaningChoice.wait, meaningChoice.throwAway],
    answer: meaningChoice.throwAway,
    word: words.throwAway
  },
  {
    kanji: '市',
    choices: [
      meaningChoice.city,
      meaningChoice.olderSister,
      meaningChoice.place,
      meaningChoice.school
    ],
    answer: meaningChoice.city,
    word: words.cityHall
  },
  {
    kanji: '遠',
    choices: [meaningChoice.near, meaningChoice.road, meaningChoice.far, meaningChoice.late],
    answer: meaningChoice.far,
    word: words.far
  },
  {
    kanji: '駐',
    choices: [meaningChoice.station, meaningChoice.park, meaningChoice.side, meaningChoice.hold],
    answer: meaningChoice.park,
    word: words.parking
  },
  {
    kanji: '拾',
    choices: [meaningChoice.pick, meaningChoice.throwAway, meaningChoice.hold, meaningChoice.city],
    answer: meaningChoice.pick,
    word: words.pickUp
  },
  {
    kanji: '歳',
    choices: [meaningChoice.late, meaningChoice.duty, meaningChoice.age, meaningChoice.place],
    answer: meaningChoice.age,
    word: w('{何|なん}{歳|さい}', 'mấy tuổi, bao nhiêu tuổi', 'how old')
  },
  {
    kanji: '所',
    choices: [meaningChoice.near, meaningChoice.far, meaningChoice.hat, meaningChoice.place],
    answer: meaningChoice.place,
    word: words.location
  },
  {
    kanji: '遅',
    choices: [meaningChoice.late, meaningChoice.far, meaningChoice.road, meaningChoice.wait],
    answer: meaningChoice.late,
    word: words.late
  },
  {
    kanji: '横',
    choices: [meaningChoice.school, meaningChoice.hat, meaningChoice.side, meaningChoice.station],
    answer: meaningChoice.side,
    word: words.side
  },
  {
    kanji: '帽',
    choices: [meaningChoice.hat, meaningChoice.age, meaningChoice.read, meaningChoice.duty],
    answer: meaningChoice.hat,
    word: words.hat
  },
  {
    kanji: '役',
    choices: [meaningChoice.go, meaningChoice.wait, meaningChoice.city, meaningChoice.duty],
    answer: meaningChoice.duty,
    word: words.cityHall
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '議',
    hanViet: 'NGHỊ',
    meanings: [meaningChoice.discuss],
    kun: [],
    on: ['ぎ'],
    words: [words.meeting, words.diet],
    extraWords: [w('{会|かい}{議|ぎ}{室|しつ}', 'phòng họp', 'meeting room')]
  },
  {
    char: '駐',
    hanViet: 'TRÚ',
    meanings: [meaningChoice.park],
    kun: [],
    on: ['ちゅう'],
    words: [words.parking]
  },
  {
    char: '帽',
    hanViet: 'MẠO',
    meanings: [meaningChoice.hat],
    kun: [],
    on: ['ぼう'],
    words: [words.hat]
  },
  {
    char: '横',
    hanViet: 'HOÀNH',
    meanings: [meaningChoice.side],
    kun: ['よこ'],
    on: [],
    words: [words.side]
  },
  {
    char: '市',
    hanViet: 'THỊ',
    meanings: [meaningChoice.city],
    kun: [],
    on: ['し'],
    words: [words.cityHall],
    extraWords: [w('{市|し}', 'thành phố (đơn vị hành chính)', 'city (administrative unit)')]
  },
  {
    char: '役',
    hanViet: 'DỊCH',
    meanings: [meaningChoice.duty],
    kun: [],
    on: ['やく'],
    words: [words.cityHall],
    extraWords: [w('{役|やく}に{立|た}ちます', 'có ích, giúp được việc', 'to be useful')]
  },
  {
    char: '所',
    hanViet: 'SỞ',
    meanings: [meaningChoice.place],
    kun: ['ところ'],
    on: ['しょ'],
    words: [words.cityHall, words.location],
    extraWords: [
      w('{住|じゅう}{所|しょ}', 'địa chỉ', 'address'),
      w('{所|ところ}', 'nơi, chỗ', 'place')
    ]
  },
  {
    char: '拾',
    hanViet: 'THẬP',
    meanings: [meaningChoice.pick],
    kun: ['ひろ'],
    on: [],
    words: [words.pickUp]
  },
  {
    char: '捨',
    hanViet: 'XẢ',
    meanings: [meaningChoice.throwAway],
    kun: ['す'],
    on: [],
    words: [words.throwAway]
  },
  {
    char: '遅',
    hanViet: 'TRÌ',
    meanings: [meaningChoice.late],
    kun: ['おく', 'おそ'],
    on: [],
    words: [words.late],
    extraWords: [w('{遅|おそ}い', 'chậm; muộn', 'slow; late')]
  },
  {
    char: '遠',
    hanViet: 'VIỄN',
    meanings: [meaningChoice.far],
    kun: ['とお'],
    on: [],
    words: [words.far]
  },
  {
    char: '歳',
    hanViet: 'TUẾ',
    meanings: [meaningChoice.age],
    kun: [],
    on: ['さい'],
    words: [words.age],
    extraWords: [w('{何|なん}{歳|さい}', 'mấy tuổi, bao nhiêu tuổi', 'how old')]
  }
];

const unit26Content: Unit26Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{市|し}{役|やく}{所|しょ}',
        meaning: b('tòa thị chính', 'city hall')
      },
      {
        word: '{駐|ちゅう}{車|しゃ}{場|じょう}',
        meaning: b('bãi đỗ xe', 'parking lot')
      },
      {
        word: '{横|よこ}',
        meaning: b('bên cạnh', 'beside')
      }
    ],
    mainCaption: b('Bãi đỗ xe ở bên cạnh tòa thị chính', 'A parking lot beside the city hall'),
    mainNote: b(
      '駐車場 ở 横 của 市役所, tức là sát bên trái hoặc bên phải tòa nhà. Trên biển của bãi đỗ xe ở Nhật thường có chữ P.',
      'The 駐車場 is at the 横 of the 市役所, that is, right beside the building. In Japan the sign of a parking lot often has a P on it.'
    ),
    cardsCaption: b(
      'Cái mũ, nhặt, vứt và đến muộn',
      'A hat, picking up, throwing away and being late'
    ),
    cards: [
      {
        id: 'hat',
        word: '{帽|ぼう}{子|し}',
        meaning: b('mũ, nón', 'hat, cap')
      },
      {
        id: 'pick',
        word: '{拾|ひろ}います',
        meaning: b('nhặt, lượm', 'to pick up')
      },
      {
        id: 'throw',
        word: '{捨|す}てます',
        meaning: b('vứt, bỏ', 'to throw away')
      },
      {
        id: 'late',
        word: '{遅|おく}れます',
        meaning: b('đến muộn, bị trễ', 'to be late')
      }
    ]
  },
  partA: {
    kanji: '議駐帽横市役所',
    groups: groupsA,
    tables: tablesA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '拾捨遅遠歳',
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
        '26-A',
        '26-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống, để ý phần hiragana đứng sau.',
        'Choose the right kanji for the blank, and watch the hiragana after it.',
        '26-A',
        '26-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Chữ 場 đọc thế nào?', 'How is 場 read?'),
      hint: taskHint(
        'Chọn cách đọc của chữ 場 trong mỗi từ.',
        'Choose the reading of 場 in each word.',
        '26-A'
      ),
      questions: placeQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit26Content(locale: Locale): Unit26Content {
  return unitContentIn(unit26Content, locale);
}
