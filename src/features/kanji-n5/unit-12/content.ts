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

/** Unit 12: walking, waiting, going in and out, making and selling. Written for this page only. */

/** A sign or notice of the opening picture. */
export type StreetSign<T = string> = {
  sign:
    | 'in'
    | 'out'
    | 'stop'
    | 'noEntry'
    | 'pedestrians'
    | 'wait'
    | 'soldOut'
    | 'inUse'
    | 'handmade';
  word: string;
  meaning: T;
};

export type Unit12Picture<T = string> = {
  caption: T;
  note: T;
  signs: StreetSign<T>[];
};

export type Unit12Content<T = string> = UnitContent<T> & { picture: Unit12Picture<T> };

const words = {
  walk: w('{歩|ある}きます', 'đi bộ', 'to walk'),
  onFoot: w(
    '{歩|ある}いて',
    'đi bộ (nói cách đi, không thêm で)',
    'on foot (says how you go, with no で)'
  ),
  wait: w('{待|ま}ちます', 'đợi, chờ', 'to wait'),
  stand: w('{立|た}ちます', 'đứng, đứng dậy', 'to stand, to stand up'),
  stop: w('{止|と}めます', 'dừng, đỗ', 'to stop, to park'),
  parkCar: w('{車|くるま}を{止|と}めます', 'đỗ xe', 'to park a car'),
  rain: w('{雨|あめ}', 'mưa', 'rain'),
  rains: w('{雨|あめ}が{降|ふ}ります', 'trời mưa', 'it rains'),
  enter: w('{入|はい}ります', 'vào', 'to enter, to go into'),
  putIn: w('{入|い}れます', 'cho vào, bỏ vào', 'to put in, to insert'),
  leave: w('{出|で}ます', 'ra, ra khỏi', 'to leave, to go out of'),
  takeOut: w('{出|だ}します', 'lấy ra, đưa ra', 'to take out'),
  goOut: w('{出|で}かけます', 'ra ngoài, đi khỏi nhà', 'to go out, to leave home'),
  sell: w('{売|う}ります', 'bán', 'to sell'),
  use: w('{使|つか}います', 'dùng, sử dụng', 'to use'),
  howToUse: w('{使|つか}い{方|かた}', 'cách dùng', 'how to use, way of using'),
  make: w('{作|つく}ります', 'làm, chế tạo, sản xuất', 'to make, to produce')
};

const signs: StreetSign<Bilingual>[] = [
  {
    sign: 'in',
    word: '{入|いり}{口|ぐち}',
    meaning: b('lối vào', 'entrance')
  },
  {
    sign: 'out',
    word: '{出|で}{口|ぐち}',
    meaning: b('lối ra', 'exit')
  },
  {
    sign: 'stop',
    word: '{止|と}まれ',
    meaning: b('dừng lại', 'stop')
  },
  {
    sign: 'noEntry',
    word: '{立|たち}{入|いり}{禁|きん}{止|し}',
    meaning: b('cấm vào', 'no entry')
  },
  {
    sign: 'pedestrians',
    word: '{歩|ほ}行者{専|せん}{用|よう}',
    meaning: b('chỉ dành cho người đi bộ', 'pedestrians only')
  },
  {
    sign: 'wait',
    word: 'お{待|ま}ちください',
    meaning: b('xin hãy đợi', 'please wait')
  },
  {
    sign: 'soldOut',
    word: '{売|う}り切れ',
    meaning: b('đã bán hết', 'sold out')
  },
  {
    sign: 'inUse',
    word: '{使|し}{用|よう}中',
    meaning: b('đang có người dùng', 'in use')
  },
  {
    sign: 'handmade',
    word: '手{作|づく}り',
    meaning: b('làm bằng tay', 'handmade')
  }
];

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Đi bộ', 'Walking'),
    words: [words.walk, words.onFoot],
    notes: [
      b(
        '歩いて là thể て của 歩きます. Muốn nói đi bộ đến đâu đó thì dùng 歩いて, không thêm で: 歩いて行きます (đi bộ), nhưng バスで行きます (đi bằng xe buýt).',
        '歩いて is the て form of 歩きます. To say that you go somewhere on foot, use 歩いて with no で: 歩いて行きます (go on foot), but バスで行きます (go by bus).'
      )
    ]
  },
  {
    title: b('Đợi và đứng', 'Waiting and standing'),
    words: [words.wait, words.stand],
    notes: [
      b(
        'Hai từ này chỉ khác nhau ở âm đầu: まちます là đợi, たちます là đứng. Người mình đợi đi với を: 友達を待ちます (đợi một người bạn).',
        'Only the first sound is different: まちます is to wait, たちます is to stand. The person you wait for takes を: 友達を待ちます (wait for a friend).'
      )
    ]
  },
  {
    title: b('Dừng, đỗ', 'Stopping, parking'),
    words: [words.stop, words.parkCar]
  },
  {
    title: b('Mưa', 'Rain'),
    words: [words.rain, words.rains],
    notes: [
      b(
        'Trời mưa thì nói 雨が降ります. Trời đang mưa là 雨が降っています. Chữ 降 (ふ) chỉ cần đọc được, chưa cần viết.',
        'For rain falling, say 雨が降ります. "It is raining" is 雨が降っています. You only need to read 降 (ふ), not write it yet.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 止 và 上 (trên, Bài 7) đều có một nét dọc và một nét ngang dài ở dưới. 止 có thêm một nét dọc ngắn ở bên trái.',
    'Easy to mix up: 止 and 上 (above, Unit 7) both have an upright stroke and a long line at the bottom. 止 has one more short upright stroke on the left.'
  ),
  b(
    'Phần trên của 歩 chính là 止. Phần dưới có một nét dọc ngắn, hai nét ngắn ở hai bên và một nét xiên dài.',
    'The top of 歩 is 止. The bottom has a short upright stroke, a short stroke on each side and one long slanted stroke.'
  ),
  b(
    '立 và 六 (sáu, Bài 2) đều có một chấm và một nét ngang ở trên, hai nét ngắn ở dưới. 立 có thêm một nét ngang dài ở dưới cùng.',
    '立 and 六 (six, Unit 2) both have a dot and a line on top and two short strokes below. 立 has one more long line at the very bottom.'
  ),
  b(
    '待 và 時 (giờ, Bài 4) có cùng phần 寺 ở bên phải. Bên trái 待 là 彳, bên trái 時 là 日.',
    '待 and 時 (hour, Unit 4) share 寺 on the right. On the left 待 has 彳 and 時 has 日.'
  ),
  b(
    '電 (điện, Bài 5) có chữ 雨 thu nhỏ ở trên. Trong 雨, bốn chấm nằm bên trong khung.',
    '電 (electricity, Unit 5) has a small 雨 on top. In 雨 the four dots sit inside the frame.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'きょうは__{雨|あめ}__ですから、__{歩|ある}いて__{行|い}きません。{電|でん}{車|しゃ}で{行|い}きます。',
      meaning: b(
        'Hôm nay trời mưa nên tôi không đi bộ. Tôi đi bằng tàu điện.',
        "It's rainy today, so I'm not going on foot. I'm going by train."
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'ここで{何|なに}をしていますか？',
      meaning: b('Bạn đang làm gì ở đây thế?', 'What are you doing here?')
    },
    {
      speaker: person('ケン'),
      ja: '{友|とも}{達|だち}を__{待|ま}っています__。いっしょに{映|えい}{画|が}を{見|み}ます。',
      meaning: b(
        'Tôi đang đợi một người bạn. Chúng tôi sẽ cùng đi xem phim.',
        "I'm waiting for a friend. We're going to see a movie together."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '{田|た}{中|なか}さんはどの{人|ひと}ですか？',
      meaning: b('Anh Tanaka là người nào?', 'Which one is Mr. Tanaka?')
    },
    {
      speaker: person('ミラー'),
      ja: 'あの{人|ひと}です。ドアの{近|ちか}くに__{立|た}っています__。',
      meaning: b(
        'Người kia kìa. Anh ấy đang đứng gần cửa.',
        "That person over there. He's standing near the door."
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'すみません、ここに{車|くるま}を__{止|と}めてもいいです__か？',
      meaning: b('Xin lỗi, tôi đỗ xe ở đây được không?', 'Excuse me, may I park here?')
    },
    {
      speaker: man('係員'),
      ja: 'すみません。ここはちょっと...。',
      meaning: b('Xin lỗi, ở đây thì hơi khó ạ...', "I'm sorry, not here, I'm afraid...")
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__{雨|あめ}__が{降|ふ}っていますね。タクシーを{呼|よ}びましょうか？',
      meaning: b('Trời đang mưa nhỉ. Để tôi gọi taxi nhé?', "It's raining. Shall I call a taxi?")
    },
    {
      speaker: person('ミラー'),
      ja: 'ありがとうございます。でも、{駅|えき}まで__{歩|ある}いて__{５分|ごふん}ですから。',
      meaning: b(
        'Cảm ơn chị. Nhưng đi bộ đến ga chỉ mất 5 phút thôi.',
        "Thank you. But it's only five minutes to the station on foot."
      )
    }
  ],
  [
    {
      ja: '{人|ひと}が{多|おお}かったですから、{病|びょう}{院|いん}で{１|いち}{時|じ}{間|かん}__{待|ま}ちました__。',
      meaning: b(
        'Vì đông người nên tôi phải đợi 1 tiếng ở bệnh viện.',
        'There were a lot of people, so I waited for an hour at the hospital.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Vào', 'Going in, putting in'),
    words: [words.enter, words.putIn],
    notes: [
      b(
        'Hãy nhìn hiragana theo sau để biết cách đọc: 入ります là はいります (tự mình vào), 入れます là いれます (cho một thứ vào).',
        'The hiragana that follows tells you the reading: 入ります is はいります (go in yourself), 入れます is いれます (put something in).'
      )
    ]
  },
  {
    title: b('Ra', 'Going out, taking out'),
    words: [words.leave, words.takeOut, words.goOut],
    notes: [
      b(
        'Chữ 出 đọc là で trong 出ます (tự mình ra) và 出かけます, đọc là だ trong 出します (lấy một thứ ra).',
        '出 is read で in 出ます (go out yourself) and 出かけます, and だ in 出します (take something out).'
      ),
      b(
        'Vào nơi nào thì dùng に, ra khỏi nơi nào thì dùng を: 店に入ります, 店を出ます.',
        'The place you go into takes に and the place you leave takes を: 店に入ります, 店を出ます.'
      )
    ]
  },
  {
    title: b('Bán, làm, dùng', 'Selling, making, using'),
    words: [words.sell, words.make],
    notes: [
      b(
        '売ります (うります) là bán, ngược với 買います (かいます, mua, Bài 9).',
        '売ります (うります) is to sell, the opposite of 買います (かいます, to buy, Unit 9).'
      )
    ]
  },
  {
    words: [words.use, words.howToUse],
    notes: [
      b(
        '使います (つかいます) và 作ります (つくります) cùng bắt đầu bằng つ. Hãy nhớ: 使い là つかい, 作り là つくり.',
        '使います (つかいます) and 作ります (つくります) both start with つ. Remember 使い as つかい and 作り as つくり.'
      ),
      b(
        'Bỏ ます, thêm 方 (かた) thì được từ chỉ cách làm, như 読み方 (Bài 9). 使い方 cũng là tiêu đề phần Ⅲ của mọi bài.',
        'Drop ます and add 方 (かた) to say how something is done, as in 読み方 (Unit 9). 使い方 is also the heading of part Ⅲ of every unit.'
      )
    ]
  }
];

const teFormTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: các động từ của bài ở thể て',
    'Summary: the verbs of this unit in the て form'
  ),
  columns: [b('Thể ます', 'ます form'), b('Thể て', 'て form'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{歩|ある}きます' }, { ja: '{歩|ある}いて' }, b('đi bộ', 'walk')],
    [{ ja: '{待|ま}ちます' }, { ja: '{待|ま}って' }, b('đợi', 'wait')],
    [{ ja: '{立|た}ちます' }, { ja: '{立|た}って' }, b('đứng', 'stand')],
    [{ ja: '{入|はい}ります' }, { ja: '{入|はい}って' }, b('vào', 'enter')],
    [{ ja: '{売|う}ります' }, { ja: '{売|う}って' }, b('bán', 'sell')],
    [{ ja: '{作|つく}ります' }, { ja: '{作|つく}って' }, b('làm', 'make')],
    [{ ja: '{使|つか}います' }, { ja: '{使|つか}って' }, b('dùng', 'use')],
    [{ ja: '{止|と}めます' }, { ja: '{止|と}めて' }, b('dừng, đỗ', 'stop, park')],
    [{ ja: '{入|い}れます' }, { ja: '{入|い}れて' }, b('cho vào', 'put in')],
    [{ ja: '{出|で}ます' }, { ja: '{出|で}て' }, b('ra', 'leave')],
    [{ ja: '{出|だ}します' }, { ja: '{出|だ}して' }, b('lấy ra', 'take out')]
  ],
  notes: [
    b(
      'Đổi sang thể て thì cách đọc của kanji vẫn giữ nguyên, chỉ phần hiragana thay đổi. Gặp 入って thì đọc là はいって, gặp 入れて thì đọc là いれて.',
      'In the て form the reading of the kanji stays the same and only the hiragana changes. Read 入って as はいって and 入れて as いれて.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 入 và 人 (người, Bài 3). Trong 入, nét bên phải dài hơn và vươn lên trên. Trong 人, nét bên trái mới là nét vươn lên trên.',
    'Easy to mix up: 入 and 人 (person, Unit 3). In 入 the right stroke is the longer one and reaches the top. In 人 it is the left stroke that reaches the top.'
  ),
  b(
    '入 và 八 (tám, Bài 2): hai nét của 八 tách rời nhau, hai nét của 入 chạm nhau.',
    '入 and 八 (eight, Unit 2): the two strokes of 八 stand apart, those of 入 touch.'
  ),
  b(
    '出 trông như hai chữ 山 (núi, Bài 1) chồng lên nhau, nhưng nét dọc ở giữa chỉ là một nét liền.',
    '出 looks like two 山 (mountain, Unit 1) on top of each other, but the middle line is one single stroke.'
  ),
  b(
    'Chữ 売 nằm ở bên phải của 読 (đọc, Bài 9). Bỏ phần 言 đi thì còn lại 売.',
    '売 is the right side of 読 (read, Unit 9). Take away 言 and 売 is left.'
  ),
  b(
    '使, 作 và 休 (nghỉ, Bài 4) đều có người ⺅ ở bên trái. Bên phải 使 có ô vuông 口 và hai nét chéo ở dưới. Bên phải 作 có một nét dọc và hai nét ngang ngắn. Bên phải 休 là 木.',
    '使, 作 and 休 (rest, Unit 4) all have the person ⺅ on the left. On the right, 使 has a box 口 with two crossing strokes below, 作 has one upright stroke with two short lines, and 休 has 木.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: '{疲|つか}れましたね。あの{喫|きっ}{茶|さ}{店|てん}に__{入|はい}りません__か？',
      meaning: b(
        'Mệt quá nhỉ. Mình vào quán cà phê kia nhé?',
        "I'm tired, aren't you? Shall we go into that café?"
      )
    },
    {
      speaker: person('ケン'),
      ja: 'ええ、そうしましょう。',
      meaning: b('Ừ, mình vào thôi.', "Yes, let's do that.")
    }
  ],
  [
    {
      ja: '{毎|まい}{朝|あさ}、{７時|しちじ}{半|はん}にうちを__{出|で}ます__。{会|かい}{社|しゃ}は{９時|くじ}からです。',
      meaning: b(
        'Mỗi sáng tôi ra khỏi nhà lúc 7 rưỡi. Công ty làm việc từ 9 giờ.',
        'I leave home at 7:30 every morning. Work starts at nine.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'すみません、{切|きっ}{手|て}はどこで__{売|う}っています__か？',
      meaning: b('Xin lỗi, tem thư bán ở đâu ạ?', 'Excuse me, where do they sell stamps?')
    },
    {
      speaker: man('駅員'),
      ja: 'あのコンビニで__{売|う}っています__よ。',
      meaning: b(
        'Cửa hàng tiện lợi kia có bán đấy.',
        'They sell them at that convenience store over there.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'このパソコンを__{使|つか}ってもいいです__か？',
      meaning: b('Tôi dùng máy tính này được không?', 'May I use this computer?')
    },
    {
      speaker: person('ミラー'),
      ja: 'すみません。{今|いま}、__{使|つか}っています__。',
      meaning: b('Xin lỗi, tôi đang dùng.', "I'm sorry, I'm using it right now.")
    }
  ],
  [
    {
      ja: '{土|ど}{曜|よう}{日|び}は{父|ちち}が{晩|ばん}ごはんを__{作|つく}ります__。{父|ちち}のカレーはとてもおいしいです。',
      meaning: b(
        'Thứ bảy thì bố tôi nấu bữa tối. Món cà ri của bố rất ngon.',
        'On Saturdays my father makes dinner. His curry is delicious.'
      )
    }
  ],
  [
    {
      ja: '{姉|あね}の{会|かい}{社|しゃ}は{小|ちい}さい{車|くるま}を__{作|つく}っています__。{外|がい}{国|こく}で__{売|う}っています__。',
      meaning: b(
        'Công ty của chị gái tôi sản xuất xe hơi nhỏ và bán ở nước ngoài.',
        "My older sister's company makes small cars. They sell them abroad."
      )
    }
  ]
];

const verbQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'ロビーで{山|やま}{川|かわ}さんを（　　）。{山|やま}{川|かわ}さんは{２|に}{時|じ}に{来|き}ます。',
    choices: ['立っています', '待っています', '使っています'],
    answer: '待っています',
    word: w('{待|ま}っています', 'đang đợi', 'is waiting'),
    why: b(
      'Tôi đang đợi anh Yamakawa ở sảnh. 2 giờ anh ấy đến. Người mình đợi đi với を.',
      "I'm waiting for Mr. Yamakawa in the lobby. He is coming at two. The person you wait for takes を."
    )
  },
  {
    ja: '{寒|さむ}いですから、あの{店|みせ}に（　　）。',
    choices: ['入りましょう', '出ましょう', '売りましょう'],
    answer: '入りましょう',
    word: w('{入|はい}りましょう', 'vào đi (rủ)', "let's go in"),
    why: b(
      'Trời lạnh nên mình vào cửa hàng kia đi. Vào nơi nào thì dùng に.',
      "It's cold, so let's go into that shop. The place you go into takes に."
    )
  },
  {
    ja: '{会|かい}{社|しゃ}まで{１|いち}{時|じ}{間|かん}かかりますから、{７時|しちじ}にうちを（　　）。',
    choices: ['入ります', '待ちます', '出ます'],
    answer: '出ます',
    word: words.leave,
    why: b(
      'Đến công ty mất 1 tiếng nên 7 giờ tôi ra khỏi nhà. Ra khỏi nơi nào thì dùng を.',
      'It takes an hour to get to work, so I leave home at seven. The place you leave takes を.'
    )
  },
  {
    ja: '{銀|ぎん}{行|こう}の{前|まえ}に{車|くるま}を（　　）。',
    choices: ['止めました', '歩きました', '立ちました'],
    answer: '止めました',
    word: w('{止|と}めました', 'đã dừng, đã đỗ', 'stopped, parked'),
    why: b('Tôi đỗ xe trước ngân hàng.', 'I parked the car in front of the bank.')
  },
  {
    ja: '{椅|い}{子|す}がありませんから、みんな（　　）。',
    choices: ['止めています', '売っています', '立っています'],
    answer: '立っています',
    word: w('{立|た}っています', 'đang đứng', 'is standing'),
    why: b(
      'Vì không có ghế nên mọi người đang đứng.',
      'There are no chairs, so everyone is standing.'
    )
  },
  {
    ja: 'この{店|みせ}はベトナムのコーヒーを（　　）。',
    choices: ['売っています', '歩いています', '待っています'],
    answer: '売っています',
    word: w('{売|う}っています', 'đang bán, có bán', 'is selling, sells'),
    why: b('Cửa hàng này bán cà phê Việt Nam.', 'This shop sells Vietnamese coffee.')
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '__入ります__',
    choices: ['いります', 'はいります', 'でります'],
    answer: 'はいります',
    word: words.enter,
    why: b(
      'Sau 入 là ります thì đọc là はい: tự mình vào.',
      'With ります after it, 入 is read はい: you go in yourself.'
    )
  },
  {
    ja: '__入れます__',
    choices: ['はいれます', 'だれます', 'いれます'],
    answer: 'いれます',
    word: words.putIn,
    why: b(
      'Sau 入 là れます thì đọc là い: cho một thứ vào.',
      'With れます after it, 入 is read い: you put something in.'
    )
  },
  {
    ja: '__出します__',
    choices: ['だします', 'でします', 'いします'],
    answer: 'だします',
    word: words.takeOut,
    why: b(
      'Sau 出 là します thì đọc là だ: lấy một thứ ra.',
      'With します after it, 出 is read だ: you take something out.'
    )
  },
  {
    ja: '__出かけます__',
    choices: ['だかけます', 'いかけます', 'でかけます'],
    answer: 'でかけます',
    word: words.goOut,
    why: b(
      'Trong 出かけます, 出 đọc là で như trong 出ます.',
      'In 出かけます, 出 is read で as in 出ます.'
    )
  },
  {
    ja: '__使い方__',
    choices: ['つくいかた', 'つかいかた', 'つかいほう'],
    answer: 'つかいかた',
    word: words.howToUse,
    why: b(
      '方 đọc là かた khi nói cách làm.',
      '方 is read かた when it means the way to do something.'
    )
  },
  {
    ja: '__立って__',
    choices: ['たって', 'まって', 'うって'],
    answer: 'たって',
    word: w('{立|た}って', 'thể て của 立ちます (đứng)', 'て form of 立ちます (to stand)'),
    why: b(
      '立って là たって (đứng), 待って là まって (đợi), 売って là うって (bán).',
      '立って is たって (stand), 待って is まって (wait) and 売って is うって (sell).'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{駅|えき}から{学|がっ}{校|こう}まで__歩いて__{１０分|じゅっぷん}です。',
    meaning: b(
      'Từ ga đến trường đi bộ mất 10 phút.',
      "It's ten minutes on foot from the station to school."
    ),
    choices: ['あいて', 'あるいて', 'はいて'],
    answer: 'あるいて',
    word: words.onFoot
  },
  {
    ja: '{郵|ゆう}{便|びん}{局|きょく}の{前|まえ}で__止めて__ください。',
    meaning: b('Hãy dừng ở trước bưu điện.', 'Please stop in front of the post office.'),
    choices: ['しめて', 'ためて', 'とめて'],
    answer: 'とめて',
    word: w(
      '{止|と}めて',
      'thể て của 止めます (dừng, đỗ)',
      'て form of 止めます (to stop, to park)'
    )
  },
  {
    ja: 'きのうは{６|ろく}{時|じ}に{会|かい}{社|しゃ}を__出ました__。',
    meaning: b('Hôm qua tôi ra khỏi công ty lúc 6 giờ.', 'I left the office at six yesterday.'),
    choices: ['でました', 'だました', 'いました'],
    answer: 'でました',
    word: w('{出|で}ました', 'đã ra, đã ra khỏi', 'left, went out of')
  },
  {
    ja: '{父|ちち}は{古|ふる}いカメラを__使っています__。',
    meaning: b('Bố tôi dùng một chiếc máy ảnh cũ.', 'My father uses an old camera.'),
    choices: ['つくっています', 'つかっています', 'うっています'],
    answer: 'つかっています',
    word: w('{使|つか}っています', 'đang dùng, vẫn dùng', 'is using, uses')
  },
  {
    ja: 'この{電|でん}{話|わ}の__使い方__を{教|おし}えてください。',
    meaning: b(
      'Hãy chỉ cho tôi cách dùng cái điện thoại này.',
      'Please show me how to use this phone.'
    ),
    choices: ['つかいかた', 'つくいかた', 'つかいがた'],
    answer: 'つかいかた',
    word: words.howToUse
  },
  {
    ja: 'コーヒーにミルクを__入れて__ください。',
    meaning: b('Cho sữa vào cà phê giúp tôi.', 'Please put milk in the coffee.'),
    choices: ['はいれて', 'だれて', 'いれて'],
    answer: 'いれて',
    word: w('{入|い}れて', 'thể て của 入れます (cho vào)', 'て form of 入れます (to put in)')
  },
  {
    ja: 'かばんから{本|ほん}を__出して__ください。',
    meaning: b('Hãy lấy sách từ trong cặp ra.', 'Please take the book out of your bag.'),
    choices: ['でして', 'だして', 'かして'],
    answer: 'だして',
    word: w('{出|だ}して', 'thể て của 出します (lấy ra)', 'て form of 出します (to take out)')
  },
  {
    ja: '{日|にち}{曜|よう}{日|び}はどこも__出かけません__。',
    meaning: b('Chủ nhật tôi không đi đâu cả.', "I don't go out anywhere on Sundays."),
    choices: ['だかけません', 'でかけません', 'しゅつかけません'],
    answer: 'でかけません',
    word: w('{出|で}かけません', 'không ra ngoài', 'does not go out')
  }
];

/** The wrong choices are kanji that look like the answer or share a part with it. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'ま',
    after: 'ちます',
    choices: ['時', '持', '待', '行'],
    answer: '待',
    word: words.wait
  },
  {
    reading: 'はい',
    after: 'ります',
    choices: ['入', '人', '八', '大'],
    answer: '入',
    word: words.enter
  },
  {
    reading: 'あめ',
    after: '',
    choices: ['電', '雨', '両', '青'],
    answer: '雨',
    word: words.rain
  },
  {
    reading: 'つく',
    after: 'ります',
    choices: ['使', '休', '借', '作'],
    answer: '作',
    word: words.make
  },
  {
    reading: 'う',
    after: 'ります',
    choices: ['読', '売', '赤', '買'],
    answer: '売',
    word: words.sell
  },
  {
    reading: 'た',
    after: 'ちます',
    choices: ['立', '土', '止', '六'],
    answer: '立',
    word: words.stand
  }
];

const meaningChoice = {
  walk: b('đi bộ', 'walk'),
  wait: b('đợi', 'wait'),
  stand: b('đứng', 'stand'),
  stop: b('dừng', 'stop'),
  rain: b('mưa', 'rain'),
  enter: b('vào, cho vào', 'enter, put in'),
  exit: b('ra, lấy ra', 'go out, take out'),
  sell: b('bán', 'sell'),
  buy: b('mua', 'buy'),
  use: b('dùng', 'use'),
  make: b('làm, tạo ra', 'make'),
  person: b('người', 'person'),
  electricity: b('điện', 'electricity'),
  above: b('trên', 'above'),
  mountain: b('núi', 'mountain'),
  read: b('đọc', 'read'),
  hour: b('giờ', 'hour, time')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '止',
    choices: [meaningChoice.stand, meaningChoice.above, meaningChoice.stop, meaningChoice.wait],
    answer: meaningChoice.stop,
    word: words.stop
  },
  {
    kanji: '歩',
    choices: [meaningChoice.walk, meaningChoice.enter, meaningChoice.hour, meaningChoice.use],
    answer: meaningChoice.walk,
    word: words.walk
  },
  {
    kanji: '売',
    choices: [meaningChoice.read, meaningChoice.buy, meaningChoice.make, meaningChoice.sell],
    answer: meaningChoice.sell,
    word: words.sell
  },
  {
    kanji: '出',
    choices: [meaningChoice.mountain, meaningChoice.exit, meaningChoice.person, meaningChoice.stop],
    answer: meaningChoice.exit,
    word: words.leave
  },
  {
    kanji: '待',
    choices: [meaningChoice.hour, meaningChoice.walk, meaningChoice.wait, meaningChoice.mountain],
    answer: meaningChoice.wait,
    word: words.wait
  },
  {
    kanji: '雨',
    choices: [
      meaningChoice.electricity,
      meaningChoice.rain,
      meaningChoice.above,
      meaningChoice.read
    ],
    answer: meaningChoice.rain,
    word: words.rain
  },
  {
    kanji: '使',
    choices: [meaningChoice.use, meaningChoice.person, meaningChoice.sell, meaningChoice.stand],
    answer: meaningChoice.use,
    word: words.use
  },
  {
    kanji: '入',
    choices: [meaningChoice.person, meaningChoice.exit, meaningChoice.make, meaningChoice.enter],
    answer: meaningChoice.enter,
    word: words.enter
  },
  {
    kanji: '立',
    choices: [meaningChoice.stand, meaningChoice.rain, meaningChoice.mountain, meaningChoice.wait],
    answer: meaningChoice.stand,
    word: words.stand
  },
  {
    kanji: '作',
    choices: [meaningChoice.use, meaningChoice.electricity, meaningChoice.make, meaningChoice.walk],
    answer: meaningChoice.make,
    word: words.make
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '歩',
    hanViet: 'BỘ',
    meanings: [meaningChoice.walk],
    kun: ['ある'],
    on: ['ぽ'],
    words: [words.walk, words.onFoot],
    extraWords: [w('{散|さん}{歩|ぽ}します', 'đi dạo', 'to take a walk')]
  },
  {
    char: '待',
    hanViet: 'ĐÃI',
    meanings: [meaningChoice.wait],
    kun: ['ま'],
    on: [],
    words: [words.wait]
  },
  {
    char: '立',
    hanViet: 'LẬP',
    meanings: [meaningChoice.stand],
    kun: ['た'],
    on: [],
    words: [words.stand]
  },
  {
    char: '止',
    hanViet: 'CHỈ',
    meanings: [meaningChoice.stop],
    kun: ['と'],
    on: [],
    words: [words.stop, words.parkCar],
    extraWords: [
      w(
        '{止|と}まります',
        'dừng lại (xe, tàu, ... dừng)',
        'to come to a stop (a car, a train, ...)'
      )
    ]
  },
  {
    char: '雨',
    hanViet: 'VŨ',
    meanings: [meaningChoice.rain],
    kun: ['あめ'],
    on: [],
    words: [words.rain, words.rains],
    extraWords: [w('{大|おお}{雨|あめ}', 'mưa to', 'heavy rain')]
  },
  {
    char: '入',
    hanViet: 'NHẬP',
    meanings: [meaningChoice.enter],
    kun: ['はい', 'い'],
    on: [],
    words: [words.enter, words.putIn],
    extraWords: [w('{入|い}り{口|ぐち}', 'lối vào', 'entrance')]
  },
  {
    char: '出',
    hanViet: 'XUẤT',
    meanings: [meaningChoice.exit],
    kun: ['で', 'だ'],
    on: [],
    words: [words.leave, words.takeOut, words.goOut],
    extraWords: [w('{出|で}{口|ぐち}', 'lối ra', 'exit')]
  },
  {
    char: '売',
    hanViet: 'MẠI',
    meanings: [meaningChoice.sell],
    kun: ['う'],
    on: [],
    words: [words.sell],
    extraWords: [w('{売|う}り{場|ば}', 'quầy bán hàng', 'sales counter, department in a store')]
  },
  {
    char: '使',
    hanViet: 'SỬ, SỨ',
    meanings: [meaningChoice.use],
    kun: ['つか'],
    on: ['し'],
    words: [words.use, words.howToUse],
    extraWords: [w('{大|たい}{使|し}{館|かん}', 'đại sứ quán', 'embassy')]
  },
  {
    char: '作',
    hanViet: 'TÁC',
    meanings: [meaningChoice.make],
    kun: ['つく'],
    on: [],
    words: [words.make],
    extraWords: [w('{作|つく}り{方|かた}', 'cách làm', 'how to make, way of making')]
  }
];

const unit12Content: Unit12Content<Bilingual> = {
  picture: {
    caption: b(
      'Biển báo và thông báo hay gặp ở Nhật, biển nào cũng có chữ của bài này',
      'Common signs and notices in Japan, each with a kanji of this unit'
    ),
    note: b(
      'Chưa cần đọc được cả biển. Hãy tìm chữ của bài trong từng biển và đoán nghĩa: 入 là vào, 出 là ra, 止 là dừng, 立 là đứng, 歩 là đi bộ, 待 là đợi, 売 là bán, 使 là dùng, 作 là làm.',
      'You do not need to read the whole sign yet. Find the kanji of this unit in each one and guess what it says: 入 is go in, 出 go out, 止 stop, 立 stand, 歩 walk, 待 wait, 売 sell, 使 use and 作 make.'
    ),
    signs
  },
  partA: {
    kanji: '歩待立止雨',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '入出売使作',
    groups: groupsB,
    tables: [teFormTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Từ này đọc thế nào?', 'How is this word read?'),
      hint: taskHint(
        'Chọn cách đọc của cả từ. Phần hiragana sau kanji cho biết phải đọc theo cách nào.',
        'Choose the reading of the whole word. The hiragana after the kanji tells you which reading to use.',
        '12-A',
        '12-B'
      ),
      questions: readingQuestions
    },
    {
      title: b('Động từ nào hợp với câu?', 'Which verb fits the sentence?'),
      hint: taskHint(
        'Chọn động từ cho chỗ trống, để ý cả trợ từ đứng trước: に hay を.',
        'Choose the verb for the blank, and look at the particle before it: に or を.',
        '12-A',
        '12-B'
      ),
      questions: verbQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit12Content(locale: Locale): Unit12Content {
  return unitContentIn(unit12Content, locale);
}
