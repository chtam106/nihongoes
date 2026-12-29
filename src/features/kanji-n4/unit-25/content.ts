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

/** Unit 25: meals, sales counters, New Year, the world, trains, prefectures, low, weak and inconvenient. Written for this page only. */

/** What the opening picture says. */
export type Unit25Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  mainCaption: T;
  mainNote: T;
  cardsCaption: T;
  cards: Unit25Card<T>[];
};

export type Unit25Content<T = string> = UnitContent<T> & { picture: Unit25Picture<T> };

export type Unit25Card<T = string> = {
  id: 'rice' | 'world' | 'newYear' | 'low';
  word: string;
  meaning: T;
};

const words = {
  meal: w('ご{飯|はん}', 'cơm, bữa ăn', 'rice, meal'),
  breakfast: w('{朝|あさ}ご{飯|はん}', 'bữa sáng', 'breakfast'),
  lunch: w('{昼|ひる}ご{飯|はん}', 'bữa trưa', 'lunch'),
  dinner: w('{晩|ばん}ご{飯|はん}', 'bữa tối', 'dinner'),
  counter: w('{売|う}り{場|ば}', 'quầy bán hàng', 'sales counter, department'),
  stand: w(
    '{乗|の}り{場|ば}',
    'điểm đón (taxi, xe buýt, ...)',
    'place to board (a taxi, a bus, ...)'
  ),
  newYear: w('お{正|しょう}{月|がつ}', 'Tết Dương lịch, năm mới', 'New Year'),
  world: w('{世|せ}{界|かい}', 'thế giới', 'world'),
  express: w(
    '{急|きゅう}{行|こう}',
    'tàu tốc hành (chỉ dừng ở một số ga)',
    'express train (stops at some stations only)'
  ),
  limited: w(
    '{特|とっ}{急|きゅう}',
    'tàu tốc hành đặc biệt (nhanh hơn, dừng ít ga hơn tàu tốc hành)',
    'limited express (faster, with fewer stops than an express)'
  ),
  hurry: w('{急|いそ}ぎます', 'vội, làm nhanh lên', 'to hurry'),
  especially: w('{特|とく}に', 'đặc biệt là', 'especially'),
  prefecture: w('{県|けん}', 'tỉnh (đơn vị hành chính)', 'prefecture'),
  low: w('{低|ひく}い', 'thấp', 'low, short'),
  weak: w('{弱|よわ}い', 'yếu', 'weak'),
  inconvenient: w('{不|ふ}{便|べん} [な]', 'bất tiện', 'inconvenient')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Bữa ăn', 'Meals'),
    words: [words.meal, words.breakfast, words.lunch, words.dinner],
    notes: [
      b(
        'ご飯 vừa là cơm, vừa là bữa ăn. Thêm 朝, 昼 hoặc 晩 (Bài 4) ở trước thì thành bữa sáng, bữa trưa, bữa tối.',
        'ご飯 means both cooked rice and a meal. Put 朝, 昼 or 晩 (Unit 4) in front and you get breakfast, lunch and dinner.'
      ),
      b(
        'Bên trái của 飯 là phần của những chữ về ăn uống, giống 飲 (Bài 7) và 館 (Bài 17).',
        'The left side of 飯 is the part for food and eating, as in 飲 (Unit 7) and 館 (Unit 17).'
      )
    ]
  },
  {
    title: b('Chỗ bán, chỗ lên xe', 'Places to buy and to board'),
    words: [words.counter, words.stand],
    notes: [
      b(
        '場 là nơi, chỗ, đọc là ば trong hai từ này. 売り và 乗り lấy từ 売ります (bán, Bài 12) và 乗ります (lên xe, Bài 18), bỏ ます.',
        '場 is a place, read ば in these two words. 売り and 乗り come from 売ります (to sell, Unit 12) and 乗ります (to get on, Unit 18) without ます.'
      )
    ]
  },
  {
    title: b('Năm mới và thế giới', 'New Year and the world'),
    words: [words.newYear, words.world],
    notes: [
      b(
        '正 đọc là しょう trong お正月. 月 đọc là がつ, giống như trong tên các tháng: 一月 (いちがつ).',
        '正 is read しょう in お正月. 月 is がつ, as in the names of the months: 一月 (いちがつ).'
      ),
      b(
        '世界でいちばん ... là ... nhất thế giới: 世界でいちばん高い山 (ngọn núi cao nhất thế giới).',
        '世界でいちばん ... is the most ... in the world: 世界でいちばん高い山 (the highest mountain in the world).'
      )
    ]
  }
];

const tablesA: SummaryTable<Bilingual>[] = [
  {
    title: b('Tóm tắt: từ có chữ 場', 'Summary: words with 場'),
    columns: [b('Từ', 'Word'), b('Nghĩa', 'Meaning')],
    rows: [
      [{ ja: 'かばん{売|う}り{場|ば}' }, b('quầy bán túi xách', 'bag counter')],
      [{ ja: 'カメラ{売|う}り{場|ば}' }, b('quầy bán máy ảnh', 'camera counter')],
      [{ ja: 'タクシー{乗|の}り{場|ば}' }, b('điểm đón taxi', 'taxi stand')],
      [{ ja: 'バス{乗|の}り{場|ば}' }, b('điểm đón xe buýt', 'bus stop, bus platform')]
    ],
    notes: [
      b(
        'Tên món hàng hoặc tên xe đứng ngay trước, không cần の.',
        'What is sold, or the vehicle, comes right in front, with no の.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 飯 và 飲 (Bài 7) có bên trái giống hệt nhau. Bên phải của 飯 có một nét ngang dài ở trên cùng, bên phải của 飲 giống bên phải của 歌 (Bài 20).',
    'The easiest to mix up: 飯 and 飲 (Unit 7) have the same left side. The right of 飯 has a long horizontal line at the top, the right of 飲 is the same as in 歌 (Unit 20).'
  ),
  b(
    '正 và 止 (Bài 12): 正 là 止 thêm một nét ngang ở trên cùng.',
    '正 and 止 (Unit 12): 正 is 止 with one more horizontal line on top.'
  ),
  b(
    '場 và 地 (Bài 14) đều có 土 (đất) ở bên trái. Bên phải của 場 có 日 ở trên.',
    '場 and 地 (Unit 14) both have 土 (earth) on the left. The right of 場 has 日 at the top.'
  ),
  b(
    '界, 男 (Bài 8) và 思 (Bài 16) đều có 田 ở trên. Dưới 田, 界 có bốn nét: hai nét xòe sang hai bên như mái nhà, rồi hai nét đi xuống.',
    '界, 男 (Unit 8) and 思 (Unit 16) all have 田 on top. Below it 界 has four strokes: two that spread out like a roof, then two that go down.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: 'けさ、__{朝|あさ}ご{飯|はん}__を{食|た}べましたか？',
      meaning: b('Sáng nay anh có ăn sáng không?', 'Did you have breakfast this morning?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ。{時|じ}{間|かん}がありませんでしたから、コーヒーだけ{飲|の}みました。',
      meaning: b(
        'Không. Tôi không có thời gian nên chỉ uống cà phê.',
        "No. I didn't have time, so I only had coffee."
      )
    }
  ],
  [
    {
      ja: '{会|かい}{社|しゃ}の{近|ちか}くの{店|みせ}は、__{昼|ひる}ご{飯|はん}__が{安|やす}くて、おいしいです。',
      meaning: b(
        'Quán gần công ty có bữa trưa vừa rẻ vừa ngon.',
        'The place near my office has cheap, tasty lunches.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'すみません。{時計|とけい}__{売|う}り{場|ば}__はどこですか？',
      meaning: b(
        'Xin lỗi, quầy bán đồng hồ ở đâu vậy anh?',
        'Excuse me, where is the watch counter?'
      )
    },
    {
      speaker: man('店員'),
      ja: '{５|ご}{階|かい}です。エレベーターはあちらです。',
      meaning: b(
        'Ở tầng 5 ạ. Thang máy ở đằng kia.',
        "It's on the fifth floor. The elevator is over there."
      )
    }
  ],
  [
    {
      ja: '__お{正|しょう}{月|がつ}__に{国|くに}へ{帰|かえ}って、{母|はは}が{作|つく}った__{晩|ばん}ご{飯|はん}__を{食|た}べました。',
      meaning: b(
        'Dịp Tết tôi đã về nước và ăn bữa tối mẹ nấu.',
        'At New Year I went back to my country and had a dinner my mother made.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'どんな{仕|し}{事|ごと}がしたいですか？',
      meaning: b('Bạn muốn làm công việc như thế nào?', 'What kind of work would you like to do?')
    },
    {
      speaker: person('トム'),
      ja: '__{世|せ}{界|かい}__の{国|くに}を{旅|りょ}{行|こう}して、{写|しゃ}{真|しん}を{撮|と}る{仕|し}{事|ごと}がしたいです。',
      meaning: b(
        'Tôi muốn làm công việc đi khắp các nước trên thế giới để chụp ảnh.',
        'I want a job where I travel to countries around the world and take pictures.'
      )
    }
  ],
  [
    {
      ja: '{駅|えき}の{前|まえ}にタクシー__{乗|の}り{場|ば}__があります。',
      meaning: b('Trước nhà ga có điểm đón taxi.', 'There is a taxi stand in front of the station.')
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Tàu và sự vội vã', 'Trains and hurrying'),
    words: [words.express, words.limited, words.hurry],
    notes: [
      b(
        '急 là gấp, vội. Trong tên loại tàu thì đọc là きゅう, trong 急ぎます thì đọc là いそ.',
        '急 means urgent, in a hurry. It is read きゅう in the names of trains and いそ in 急ぎます.'
      ),
      b(
        '特急 là 特 (đặc biệt) + 急. 特 đọc là とっ trong từ này. Đi bằng tàu nào thì dùng で, lên tàu thì dùng に: 特急で行きます, 特急に乗ります.',
        '特急 is 特 (special) + 急, and 特 is read とっ here. Going by a train takes で, getting on it takes に: 特急で行きます, 特急に乗ります.'
      )
    ]
  },
  {
    title: b('Đặc biệt là', 'Especially'),
    words: [words.especially],
    notes: [
      b(
        '特に đọc là とくに. Từ này nhấn vào một thứ trong nhiều thứ vừa nói: 果物が好きです。特にみかんが好きです。 (Tôi thích hoa quả. Đặc biệt là quýt. 果物 đọc là くだもの.)',
        '特に is read とくに. It picks out one thing among those just mentioned: 果物が好きです。特にみかんが好きです。 (I like fruit, especially mandarin oranges. 果物 is read くだもの.)'
      )
    ]
  },
  {
    title: b('Tỉnh', 'Prefectures'),
    words: [words.prefecture],
    notes: [
      b(
        'Tên tỉnh đứng trước 県: 千葉県 (ちばけん) là tỉnh Chiba.',
        'The name of the prefecture comes before 県: 千葉県 (ちばけん) is Chiba Prefecture.'
      )
    ]
  },
  {
    title: b('Thấp, yếu và bất tiện', 'Low, weak and inconvenient'),
    words: [words.low, words.weak, words.inconvenient],
    notes: [
      b(
        '低い trái nghĩa với 高い (cao), 弱い trái nghĩa với 強い (mạnh). お酒に弱い là uống rượu kém.',
        '低い is the opposite of 高い (high) and 弱い of 強い (strong). お酒に弱い means that someone cannot drink much.'
      ),
      b(
        '不 nghĩa là không: 不便 là không 便利 (Bài 14). Đây là tính từ な: 不便な所 (chỗ bất tiện; 所 đọc là ところ), 不便です.',
        '不 means not: 不便 is not 便利 (Unit 14). It is a な-adjective: 不便な所 (an inconvenient place; 所 is read ところ), 不便です.'
      )
    ]
  }
];

const tablesB: SummaryTable<Bilingual>[] = [
  {
    title: b('Tóm tắt: ba loại tàu', 'Summary: three kinds of trains'),
    columns: [b('Tên tàu', 'Train'), b('Dừng ở đâu', 'Where it stops')],
    rows: [
      [{ ja: '{普|ふ}{通|つう}' }, b('mọi ga', 'every station')],
      [{ ja: '{急|きゅう}{行|こう}' }, b('một số ga', 'some stations')],
      [{ ja: '{特|とっ}{急|きゅう}' }, b('ít ga hơn 急行', 'fewer stations than 急行')]
    ],
    notes: [b('Nhanh nhất trong ba loại là 特急.', 'The fastest of the three is 特急.')]
  }
];

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 特, 持 (Bài 17) và 待 (Bài 12) có bên phải giống nhau. Bên trái của 特 giống bên trái của 物 (Bài 7).',
    'The easiest to mix up: 特, 持 (Unit 17) and 待 (Unit 12) have the same right side. The left of 特 is the left of 物 (Unit 7).'
  ),
  b(
    '急, 思 (Bài 16) và 悪 (Bài 13) có phần dưới giống nhau (心, trái tim). Để dễ nhớ: đang vội thì tim đập nhanh.',
    '急, 思 (Unit 16) and 悪 (Unit 13) end in the same part (心, heart). To remember it: when you hurry, your heart beats fast.'
  ),
  b(
    '弱 và 強 (Bài 11) đều có phần 弓 (cây cung). 弱 có hai phần giống nhau đứng cạnh nhau.',
    '弱 and 強 (Unit 11) both have 弓 (a bow). 弱 is one shape written twice, side by side.'
  ),
  b(
    '低 và 紙 (Bài 10) có bên phải gần giống nhau. 低 có thêm một nét ngang ở dưới cùng, và bên trái là người (亻).',
    '低 and 紙 (Unit 10) are nearly the same on the right. 低 has one more line at the very bottom, and a person (亻) on the left.'
  ),
  b(
    '不 và 木 (Bài 1): ở 不 không có nét nào nhô lên trên nét ngang.',
    '不 and 木 (Unit 1): in 不 nothing sticks out above the horizontal line.'
  ),
  b(
    'Phía trên của 県 là 目 (mắt, Bài 15), có một nét gấp góc ôm bên trái và bên dưới. Dưới cùng là ba nét gần giống 小 (Bài 6).',
    'The top of 県 is 目 (eye, Unit 15), with a bent stroke around its left and bottom. Below are three strokes much like 小 (Unit 6).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('渡辺'),
      ja: '__{急|いそ}ぎましょう__。もうすぐ__{特|とっ}{急|きゅう}__が{出|で}ます。',
      meaning: b(
        'Mình nhanh lên đi. Tàu tốc hành đặc biệt sắp chạy rồi.',
        "Let's hurry. The limited express is about to leave."
      )
    },
    {
      speaker: person('高橋'),
      ja: 'ええ。{切|きっ}{符|ぷ}はもう{買|か}いましたか？',
      meaning: b('Vâng. Chị mua vé chưa?', 'Yes. Have you bought the tickets yet?')
    }
  ],
  [
    {
      ja: '__{急|きゅう}{行|こう}__は__{特|とっ}{急|きゅう}__より{安|やす}いですが、{時|じ}{間|かん}がかかります。',
      meaning: b(
        'Tàu tốc hành rẻ hơn tàu tốc hành đặc biệt nhưng mất nhiều thời gian hơn.',
        'The express is cheaper than the limited express, but it takes longer.'
      )
    }
  ],
  [
    {
      ja: '{兄|あに}は{九|きゅう}{州|しゅう}の{小|ちい}さい__{県|けん}__に{住|す}んでいます。',
      meaning: b(
        'Anh trai tôi sống ở một tỉnh nhỏ thuộc vùng Kyushu.',
        'My older brother lives in a small prefecture in Kyushu.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: '{日|に}{本|ほん}の{食|た}べ{物|もの}は{好|す}きですか？',
      meaning: b('Anh có thích đồ ăn Nhật không?', 'Do you like Japanese food?')
    },
    {
      speaker: person('アレックス'),
      ja: 'はい。__{特|とく}に__おすしが{好|す}きです。{毎|まい}{週|しゅう}{食|た}べています。',
      meaning: b(
        'Có. Tôi đặc biệt thích sushi. Tuần nào tôi cũng ăn.',
        'Yes. I especially like sushi. I eat it every week.'
      )
    }
  ],
  [
    {
      ja: 'この__{低|ひく}い__いすは{父|ちち}が{自|じ}{分|ぶん}で{作|つく}りました。',
      meaning: b('Cái ghế thấp này bố tôi tự làm.', 'My father made this low chair himself.')
    }
  ],
  [
    {
      speaker: person('鈴木'),
      ja: 'ビールはいかがですか？',
      meaning: b('Chị uống bia nhé?', 'Would you like some beer?')
    },
    {
      speaker: person('キム'),
      ja: 'すみません。お{酒|さけ}に__{弱|よわ}い__ですから、お{茶|ちゃ}をお{願|ねが}いします。',
      meaning: b(
        'Xin lỗi, tôi uống rượu kém, cho tôi xin trà.',
        "Sorry, I can't drink much, so I'll have tea, please."
      )
    }
  ],
  [
    {
      ja: '{近|ちか}くに{店|みせ}がなくて、バスも{少|すく}ないですから、ここの{生|せい}{活|かつ}は__{不|ふ}{便|べん}__です。',
      meaning: b(
        'Gần đây không có cửa hàng, xe buýt cũng ít nên cuộc sống ở đây bất tiện.',
        'There are no stores nearby and few buses, so life here is inconvenient.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'ネクタイ（　　）は{３階|さんがい}です。',
    choices: ['世界', '売り場', '乗り場'],
    answer: '売り場',
    word: words.counter,
    why: b('Quầy bán cà vạt ở tầng 3.', 'The tie counter is on the third floor.')
  },
  {
    ja: 'タクシー（　　）はどこですか？',
    choices: ['乗り場', '売り場', '特急'],
    answer: '乗り場',
    word: words.stand,
    why: b('Điểm đón taxi ở đâu vậy?', 'Where is the taxi stand?')
  },
  {
    ja: '（　　）に{友|とも}{達|だち}から{年|ねん}{賀|が}{状|じょう}をもらいました。',
    choices: ['昼ご飯', '世界', 'お正月'],
    answer: 'お正月',
    word: words.newYear,
    why: b(
      'Dịp Tết tôi được bạn bè gửi thiệp chúc mừng năm mới.',
      'At New Year I got cards from my friends.'
    )
  },
  {
    ja: '{午|ご}{後|ご}{１|いち}{時|じ}に{会|かい}{社|しゃ}の{食|しょく}{堂|どう}で（　　）を{食|た}べました。',
    choices: ['朝ご飯', '昼ご飯', '晩ご飯'],
    answer: '昼ご飯',
    word: words.lunch,
    why: b(
      'Lúc 1 giờ chiều tôi đã ăn trưa ở nhà ăn công ty.',
      'At 1 p.m. I had lunch in the company cafeteria.'
    )
  },
  {
    ja: '{先|せん}{生|せい}はどの（　　）に{住|す}んでいますか？',
    choices: ['世界', '急行', '県'],
    answer: '県',
    word: words.prefecture,
    why: b('Thầy sống ở tỉnh nào ạ?', 'Which prefecture do you live in?')
  },
  {
    ja: 'ここはバスが{少|すく}なくて、（　　）です。',
    choices: ['不便', '特急', '世界'],
    answer: '不便',
    word: words.inconvenient,
    why: b('Ở đây ít xe buýt nên bất tiện.', 'There are few buses here, so it is inconvenient.')
  }
];

/** The choices share a part: 寺, 食, 心, or the shape of 氏. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{動|どう}{物|ぶつ}が{好|す}きです。（　　）に{犬|いぬ}が{好|す}きです。',
    choices: ['持', '特', '待'],
    answer: '特',
    word: words.especially,
    why: b(
      'Tôi thích động vật, đặc biệt là chó. Bên trái 特 giống bên trái 物.',
      'I like animals, especially dogs. The left of 特 is the left of 物.'
    )
  },
  {
    ja: 'かさを（　　）って、{出|で}かけます。',
    choices: ['待', '特', '持'],
    answer: '持',
    word: w('{持|も}ちます', 'cầm, mang', 'to hold, to carry'),
    why: b(
      'Tôi mang ô rồi ra ngoài. Bên trái 持 là bàn tay.',
      'I take an umbrella and go out. The left of 持 is a hand.'
    )
  },
  {
    ja: '{水|みず}を（　　）みます。',
    choices: ['飲', '飯', '館'],
    answer: '飲',
    word: w('{飲|の}みます', 'uống', 'to drink'),
    why: b(
      'Tôi uống nước. 飯 là cơm, 館 có trong 図書館.',
      'I drink water. 飯 is rice, and 館 is in 図書館.'
    )
  },
  {
    ja: 'この{山|やま}は（　　）いです。',
    choices: ['紙', '低', '体'],
    answer: '低',
    word: words.low,
    why: b('Ngọn núi này thấp.', 'This mountain is low.')
  },
  {
    ja: '{時|じ}{間|かん}がありませんから、（　　）いでください。',
    choices: ['急', '思', '悪'],
    answer: '急',
    word: words.hurry,
    why: b('Không có thời gian nên anh/chị nhanh lên nhé.', 'There is no time, so please hurry.')
  },
  {
    ja: 'よく{病|びょう}{気|き}になります。{体|からだ}が（　　）いです。',
    choices: ['強', '低', '弱'],
    answer: '弱',
    word: words.weak,
    why: b('Tôi hay ốm. Người tôi yếu.', 'I often get sick. My body is weak.')
  }
];

const oppositeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{強|つよ}い ⇔ （　　）',
    choices: ['低い', '弱い', '短い'],
    answer: '弱い',
    word: words.weak,
    why: b('強い là mạnh, 弱い là yếu.', '強い is strong, 弱い is weak.')
  },
  {
    ja: '{便|べん}{利|り}な ⇔ （　　）',
    choices: ['不便な', '低い', '弱い'],
    answer: '不便な',
    word: words.inconvenient,
    why: b('不 đứng trước nghĩa là không.', '不 in front means not.')
  },
  {
    ja: '{高|たか}い ⇔ （　　）',
    choices: ['弱い', '短い', '低い'],
    answer: '低い',
    word: words.low,
    why: b(
      '高い (cao) trái nghĩa với 低い. Khi 高い là đắt thì từ trái nghĩa là 安い.',
      '高い (high) is the opposite of 低い. When 高い means expensive, its opposite is 安い.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{毎|まい}{日|にち}{７時|しちじ}に__朝ご飯__を{食|た}べます。',
    meaning: b('Hằng ngày tôi ăn sáng lúc 7 giờ.', 'I have breakfast at 7 every day.'),
    choices: ['あさごはん', 'ちょうごはん', 'あさごばん'],
    answer: 'あさごはん',
    word: words.breakfast
  },
  {
    ja: '__世界__の{国|くに}の{名|な}{前|まえ}を{覚|おぼ}えました。',
    meaning: b(
      'Tôi đã học thuộc tên các nước trên thế giới.',
      'I learned the names of the countries of the world.'
    ),
    choices: ['せいかい', 'せかい', 'よかい'],
    answer: 'せかい',
    word: words.world
  },
  {
    ja: 'この__県__は{山|やま}が{多|おお}いです。',
    meaning: b('Tỉnh này có nhiều núi.', 'This prefecture has a lot of mountains.'),
    choices: ['かん', 'げん', 'けん'],
    answer: 'けん',
    word: words.prefecture
  },
  {
    ja: '{東|とう}{京|きょう}まで__急行__で{行|い}きます。',
    meaning: b('Tôi đi tàu tốc hành đến Tokyo.', 'I take the express to Tokyo.'),
    choices: ['きゅうこう', 'きゅうぎょう', 'きゅこう'],
    answer: 'きゅうこう',
    word: words.express
  },
  {
    ja: '__特急__の{切|きっ}{符|ぷ}を{買|か}います。',
    meaning: b('Tôi mua vé tàu tốc hành đặc biệt.', 'I buy a ticket for the limited express.'),
    choices: ['とくきゅう', 'とっきゅ', 'とっきゅう'],
    answer: 'とっきゅう',
    word: words.limited
  },
  {
    ja: '{時|じ}{間|かん}がありませんから、__急ぎます__。',
    meaning: b(
      'Vì không có thời gian nên tôi phải nhanh lên.',
      "I don't have time, so I'll hurry."
    ),
    choices: ['およぎます', 'いそぎます', 'きゅうぎます'],
    answer: 'いそぎます',
    word: words.hurry
  },
  {
    ja: '{果物|くだもの}が{好|す}きです。__特に__りんごが{好|す}きです。',
    meaning: b('Tôi thích hoa quả, đặc biệt là táo.', 'I like fruit, especially apples.'),
    choices: ['とくに', 'とっに', 'どくに'],
    answer: 'とくに',
    word: words.especially
  },
  {
    ja: 'バス__乗り場__は{駅|えき}の{前|まえ}です。',
    meaning: b('Điểm đón xe buýt ở trước nhà ga.', 'The bus stop is in front of the station.'),
    choices: ['のりじょう', 'とりば', 'のりば'],
    answer: 'のりば',
    word: words.stand
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'ひく',
    after: 'い',
    choices: ['紙', '低', '作', '弱'],
    answer: '低',
    word: words.low
  },
  {
    reading: 'ひるごはん',
    after: '',
    choices: ['昼ご飲', '晩ご飯', '昼ご飯', '昼ご館'],
    answer: '昼ご飯',
    word: words.lunch
  },
  {
    reading: 'よわ',
    after: 'い',
    choices: ['弱', '強', '低', '引'],
    answer: '弱',
    word: words.weak
  },
  {
    reading: 'うりば',
    after: '',
    choices: ['買り場', '売り地', '読り場', '売り場'],
    answer: '売り場',
    word: words.counter
  },
  {
    reading: 'ふべん',
    after: '',
    choices: ['木便', '不便', '不使', '不作'],
    answer: '不便',
    word: words.inconvenient
  },
  {
    reading: 'おしょうがつ',
    after: '',
    choices: ['お正月', 'お止月', 'お正日', 'お生月'],
    answer: 'お正月',
    word: words.newYear
  }
];

const meaningChoice = {
  rice: b('cơm, bữa ăn', 'rice, meal'),
  place: b('nơi, chỗ', 'place'),
  correct: b('đúng, chính', 'correct, main'),
  age: b('đời, thế gian', 'world, generation'),
  realm: b('ranh giới, thế giới', 'boundary, world'),
  urgent: b('gấp, vội', 'urgent, hurry'),
  special: b('đặc biệt', 'special'),
  prefecture: b('tỉnh', 'prefecture'),
  low: b('thấp', 'low'),
  weak: b('yếu', 'weak'),
  not: b('không', 'not'),
  drink: b('uống', 'drink'),
  stop: b('dừng', 'stop'),
  man: b('đàn ông', 'man'),
  think: b('nghĩ', 'think'),
  hold: b('cầm, mang', 'hold'),
  wait: b('đợi', 'wait'),
  paper: b('giấy', 'paper'),
  strong: b('mạnh', 'strong'),
  tree: b('cây', 'tree'),
  eye: b('mắt', 'eye'),
  ground: b('đất', 'ground'),
  bad: b('xấu', 'bad')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '飯',
    choices: [meaningChoice.drink, meaningChoice.rice, meaningChoice.place, meaningChoice.low],
    answer: meaningChoice.rice,
    word: words.meal
  },
  {
    kanji: '特',
    choices: [meaningChoice.hold, meaningChoice.wait, meaningChoice.urgent, meaningChoice.special],
    answer: meaningChoice.special,
    word: words.limited
  },
  {
    kanji: '正',
    choices: [meaningChoice.stop, meaningChoice.low, meaningChoice.correct, meaningChoice.not],
    answer: meaningChoice.correct,
    word: words.newYear
  },
  {
    kanji: '急',
    choices: [meaningChoice.urgent, meaningChoice.think, meaningChoice.bad, meaningChoice.special],
    answer: meaningChoice.urgent,
    word: words.express
  },
  {
    kanji: '弱',
    choices: [meaningChoice.strong, meaningChoice.weak, meaningChoice.low, meaningChoice.paper],
    answer: meaningChoice.weak,
    word: words.weak
  },
  {
    kanji: '場',
    choices: [
      meaningChoice.ground,
      meaningChoice.tree,
      meaningChoice.place,
      meaningChoice.prefecture
    ],
    answer: meaningChoice.place,
    word: words.counter
  },
  {
    kanji: '不',
    choices: [meaningChoice.tree, meaningChoice.stop, meaningChoice.weak, meaningChoice.not],
    answer: meaningChoice.not,
    word: words.inconvenient
  },
  {
    kanji: '界',
    choices: [meaningChoice.realm, meaningChoice.man, meaningChoice.think, meaningChoice.rice],
    answer: meaningChoice.realm,
    word: words.world
  },
  {
    kanji: '低',
    choices: [meaningChoice.paper, meaningChoice.low, meaningChoice.drink, meaningChoice.strong],
    answer: meaningChoice.low,
    word: words.low
  },
  {
    kanji: '県',
    choices: [
      meaningChoice.eye,
      meaningChoice.place,
      meaningChoice.prefecture,
      meaningChoice.ground
    ],
    answer: meaningChoice.prefecture,
    word: words.prefecture
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '飯',
    hanViet: 'PHẠN',
    meanings: [meaningChoice.rice],
    kun: [],
    on: ['はん'],
    words: [words.meal, words.breakfast, words.lunch, words.dinner]
  },
  {
    char: '場',
    hanViet: 'TRƯỜNG',
    meanings: [meaningChoice.place],
    kun: ['ば'],
    on: ['じょう'],
    words: [words.counter, words.stand],
    extraWords: [
      w('{場|ば}{所|しょ}', 'địa điểm, vị trí', 'place, location'),
      w('{会|かい}{場|じょう}', 'hội trường, nơi tổ chức', 'venue, hall')
    ]
  },
  {
    char: '正',
    hanViet: 'CHÍNH',
    meanings: [meaningChoice.correct],
    kun: ['ただ'],
    on: ['しょう'],
    words: [words.newYear],
    extraWords: [w('{正|ただ}しい', 'đúng', 'correct, right')]
  },
  {
    char: '世',
    hanViet: 'THẾ',
    meanings: [meaningChoice.age],
    kun: [],
    on: ['せ'],
    words: [words.world],
    extraWords: [w('{世|せ}{話|わ}をします', 'chăm sóc, giúp đỡ', 'to take care of, to help')]
  },
  {
    char: '界',
    hanViet: 'GIỚI',
    meanings: [meaningChoice.realm],
    kun: [],
    on: ['かい'],
    words: [words.world]
  },
  {
    char: '急',
    hanViet: 'CẤP',
    meanings: [meaningChoice.urgent],
    kun: ['いそ'],
    on: ['きゅう'],
    words: [words.express, words.limited, words.hurry],
    extraWords: [w('{急|きゅう}に', 'đột nhiên', 'suddenly')]
  },
  {
    char: '特',
    hanViet: 'ĐẶC',
    meanings: [meaningChoice.special],
    kun: [],
    on: ['とく', 'とっ'],
    words: [words.limited, words.especially],
    extraWords: [w('{特|とく}{別|べつ} [な]', 'đặc biệt', 'special')]
  },
  {
    char: '県',
    hanViet: 'HUYỆN',
    meanings: [meaningChoice.prefecture],
    kun: [],
    on: ['けん'],
    words: [words.prefecture]
  },
  {
    char: '低',
    hanViet: 'ĐÊ',
    meanings: [meaningChoice.low],
    kun: ['ひく'],
    on: ['てい'],
    words: [words.low],
    extraWords: [w('{最|さい}{低|てい}', 'thấp nhất', 'the lowest')]
  },
  {
    char: '弱',
    hanViet: 'NHƯỢC',
    meanings: [meaningChoice.weak],
    kun: ['よわ'],
    on: ['じゃく'],
    words: [words.weak],
    extraWords: [w('{弱|じゃく}{点|てん}', 'điểm yếu', 'weak point')]
  },
  {
    char: '不',
    hanViet: 'BẤT',
    meanings: [meaningChoice.not],
    kun: [],
    on: ['ふ'],
    words: [words.inconvenient],
    extraWords: [
      w('{不|ふ}{安|あん} [な]', 'bất an, lo lắng', 'uneasy, anxious'),
      w('{不|ふ}{足|そく}', 'sự thiếu', 'shortage')
    ]
  }
];

const unit25Content: Unit25Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{急|きゅう}{行|こう}',
        meaning: b('tàu tốc hành', 'express train')
      },
      {
        word: '{特|とっ}{急|きゅう}',
        meaning: b('tàu tốc hành đặc biệt', 'limited express')
      }
    ],
    mainCaption: b('Ga tàu dừng: 急行 và 特急', 'Where the trains stop: 急行 and 特急'),
    mainNote: b(
      'Mỗi vòng tròn là một ga, vòng tô màu là ga tàu dừng. 急行 bỏ qua một số ga, 特急 dừng ít ga hơn nữa nên đến nơi nhanh hơn.',
      'Each circle is a station, and a colored one is where the train stops. 急行 skips some stations. 特急 stops at even fewer, so it gets there sooner.'
    ),
    cardsCaption: b(
      'Cơm, thế giới, Tết Dương lịch và ngọn núi thấp',
      'Rice, the world, New Year and a low mountain'
    ),
    cards: [
      {
        id: 'rice',
        word: 'ご{飯|はん}',
        meaning: b('cơm, bữa ăn', 'rice, meal')
      },
      {
        id: 'world',
        word: '{世|せ}{界|かい}',
        meaning: b('thế giới', 'world')
      },
      {
        id: 'newYear',
        word: 'お{正|しょう}{月|がつ}',
        meaning: b('Tết Dương lịch', 'New Year')
      },
      {
        id: 'low',
        word: '{低|ひく}い',
        meaning: b('thấp', 'low')
      }
    ]
  },
  partA: {
    kanji: '飯場正世界',
    groups: groupsA,
    tables: tablesA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '急特県低弱不',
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
        '25-A',
        '25-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '25-A',
        '25-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Từ trái nghĩa', 'Opposites'),
      hint: taskHint(
        'Chọn từ trái nghĩa với từ bên trái.',
        'Choose the opposite of the word on the left.',
        '25-B'
      ),
      questions: oppositeQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit25Content(locale: Locale): Unit25Content {
  return unitContentIn(unit25Content, locale);
}
