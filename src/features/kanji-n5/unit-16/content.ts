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

/** Unit 16: thinking, saying, knowing, and "how to". Written for this page only. */

export type Unit16Scene = 'think' | 'say' | 'sleep' | 'move';

/** What the opening picture says. */
export type Unit16Picture<T = string> = {
  busCaption: T;
  rainMeaning: T;
  getOffMeaning: T;
  scenesCaption: T;
  scenes: {
    scene: Unit16Scene;
    word: string;
    meaning: T;
  }[];
  cardCaption: T;
  /** Rows of a page about the kanji 雨. */
  card: {
    label: string;
    meaning: T;
    text: string;
  }[];
};

export type Unit16Content<T = string> = UnitContent<T> & { picture: Unit16Picture<T> };

const words = {
  rainFalls: w('{雨|あめ}が{降|ふ}ります', 'trời mưa', 'it rains'),
  getOff: w('バスを{降|お}ります', 'xuống xe buýt', 'to get off a bus'),
  think: w('{思|おも}います', 'nghĩ, thấy (nêu ý kiến)', 'to think (to have an opinion)'),
  sleep: w('{寝|ね}ます', 'ngủ, đi ngủ', 'to sleep, go to bed'),
  end: w('{終|お}わります', 'kết thúc, xong', 'to end, finish'),
  say: w('{言|い}います', 'nói (một câu, một lời)', 'to say (a sentence, a word)'),
  talk: w('{話|はな}します', 'nói chuyện, nói (một thứ tiếng)', 'to talk, to speak (a language)'),
  story: w('{話|はなし}', 'câu chuyện, bài nói chuyện', 'story, talk'),
  longStory: w('{長|なが}い{話|はなし}', 'câu chuyện dài', 'a long story'),
  know: w('{知|し}っています', 'biết', 'to know'),
  notKnow: w('{知|し}りません', 'không biết', 'to not know'),
  move: w(
    '{動|うご}きます',
    'chuyển động, chạy (đồng hồ, máy móc, ...)',
    'to move, to run (a clock, a machine, ...)'
  ),
  automobile: w(
    '{自|じ}{動|どう}{車|しゃ}',
    'ô tô, xe hơi (cách nói trang trọng)',
    'automobile (formal)'
  ),
  animal: w('{動|どう}{物|ぶつ}', 'động vật', 'animal'),
  same: w('{同|おな}じ', 'giống nhau, cùng một', 'the same'),
  sameSchool: w('{同|おな}じ{学|がっ}{校|こう}', 'cùng một trường', 'the same school'),
  kanji: w('{漢|かん}{字|じ}', 'chữ Hán', 'kanji'),
  thatPerson: w('あの{方|かた}', 'vị kia (lịch sự)', 'that person (over there; polite)'),
  howToRead: w('{読|よ}み{方|かた}', 'cách đọc', 'way of reading, how to read'),
  howToWrite: w('{書|か}き{方|かた}', 'cách viết', 'way of writing, how to write'),
  howToUse: w('{使|つか}い{方|かた}', 'cách dùng', 'way of using, how to use')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Một chữ, hai cách đọc', 'One kanji, two readings'),
    words: [words.rainFalls, words.getOff],
    notes: [
      b(
        'Chữ 降 có nghĩa là đi từ trên xuống. Mưa, tuyết rơi thì đọc là ふ (ふります), người xuống tàu, xe thì đọc là お (おります).',
        '降 is about coming down. For rain and snow it is ふ (ふります), for a person getting off a train or bus it is お (おります).'
      ),
      b(
        'Hai từ viết giống hệt nhau: 降ります. Hãy nhìn từ đứng trước: sau 雨が đọc là ふります, sau バスを đọc là おります.',
        'The two words are written exactly the same: 降ります. Look at the word before: after 雨が it is ふります, after バスを it is おります.'
      )
    ]
  },
  {
    title: b('Nghĩ và nói', 'Thinking and saying'),
    words: [words.think, words.say],
    notes: [
      b(
        'Nội dung nghĩ hoặc nói đứng trước と: 雨が降ると思います (tôi nghĩ là trời sẽ mưa), 「はい」と言いました (đã nói "vâng").',
        'What you think or say comes before と: 雨が降ると思います (I think it will rain), 「はい」と言いました (said "yes").'
      ),
      b(
        'Dạng từ điển 言う viết bằng hiragana là いう, nhưng khi nói nghe gần như ゆう.',
        'The dictionary form 言う is written いう in hiragana, but sounds almost like ゆう.'
      )
    ]
  },
  {
    title: b('Ngủ và kết thúc', 'Sleeping and finishing'),
    words: [words.sleep, words.end],
    notes: [
      b(
        'Phần hiragana của 終わります bắt đầu từ わ, chữ 終 chỉ đọc là お.',
        'In 終わります the hiragana starts at わ, and 終 alone is read お.'
      )
    ]
  },
  {
    title: b('Chữ cũ, cách đọc mới', 'A known kanji with new readings'),
    words: [words.talk, words.story, words.longStory],
    notes: [
      b(
        'Chữ 話 (Bài 9) đọc là わ trong 電話 (でんわ). Đứng một mình nó là danh từ, đọc là はなし (câu chuyện). Trong động từ 話します (はなします) nó chỉ đọc là はな.',
        '話 (Unit 9) is read わ in 電話 (でんわ). On its own it is a noun, read はなし (story). In the verb 話します (はなします) it is only はな.'
      ),
      b(
        '言います là nói ra một câu, một lời. 話します là nói chuyện với ai đó.',
        '言います is to say something, 話します is to talk with someone.'
      )
    ]
  }
];

const plainTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: dạng ます và dạng từ điển', 'Summary: the ます form and the dictionary form'),
  columns: [b('Nghĩa', 'Meaning'), { ja: '～ます' }, b('Từ điển', 'Dictionary')],
  rows: [
    [b('rơi (mưa, tuyết)', 'fall (rain, snow)'), { ja: '{降|ふ}ります' }, { ja: '{降|ふ}る' }],
    [b('xuống (tàu, xe)', 'get off'), { ja: '{降|お}ります' }, { ja: '{降|お}りる' }],
    [b('nghĩ', 'think'), { ja: '{思|おも}います' }, { ja: '{思|おも}う' }],
    [b('nói', 'say'), { ja: '{言|い}います' }, { ja: '{言|い}う' }],
    [b('ngủ', 'sleep'), { ja: '{寝|ね}ます' }, { ja: '{寝|ね}る' }],
    [b('kết thúc', 'end'), { ja: '{終|お}わります' }, { ja: '{終|お}わる' }]
  ],
  notes: [
    b(
      'Ở dạng từ điển thì phân biệt được ngay: 降る là ふる (mưa rơi), 降りる là おりる (xuống xe).',
      'The dictionary forms are easy to tell apart: 降る is ふる (rain falls), 降りる is おりる (get off).'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 言 là chữ "nói", và cũng là phần bên trái của 話, 読 (Bài 9) và 語 (Bài 10). Các chữ này đều liên quan đến lời nói.',
    'Easy to mix up: on its own 言 means "say". On the left it is in 話 and 読 (Unit 9) and 語 (Unit 10), all about words.'
  ),
  b(
    '思 và 悪 (Bài 13) có phần dưới giống nhau. Phần trên của 思 là chữ 田 (Bài 1).',
    '思 and 悪 (Unit 13) share the same bottom. The top of 思 is 田 (Unit 1).'
  ),
  b(
    '終 và 紙 (Bài 10) có bên trái giống nhau. Bên phải của 終 kết thúc bằng hai nét chấm.',
    '終 and 紙 (Unit 10) have the same left side. The right side of 終 ends with two dots.'
  ),
  b(
    '降 và 終: phần trên bên phải giống nhau. Bên trái của 降 có một nét dọc dài với phần uốn cong ở trên.',
    '降 and 終 have the same top right part. The left of 降 is a long vertical line with a curved part at its top.'
  ),
  b(
    '寝 và 安 (Bài 6) đều có mái nhà ở trên: ngủ dưới mái nhà.',
    '寝 and 安 (Unit 6) both have a roof on top: you sleep under a roof.'
  ),
  b(
    '思います và 重い (Bài 13) có cách đọc đều bắt đầu bằng おも, nhưng viết bằng hai chữ khác nhau.',
    '思います and 重い (Unit 13) both start with おも, but are written with different kanji.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('ユキ'),
      ja: 'あしたの{天|てん}{気|き}はどうですか？',
      meaning: b('Thời tiết ngày mai thế nào?', 'What will the weather be like tomorrow?')
    },
    {
      speaker: person('トム'),
      ja: 'たぶん{雨|あめ}が__{降|ふ}る__と__{思|おも}います__。',
      meaning: b('Tôi nghĩ có lẽ trời sẽ mưa.', "I think it'll probably rain.")
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'すみません。{美|び}{術|じゅつ}{館|かん}へ{行|い}きたいです。',
      meaning: b(
        'Xin lỗi, tôi muốn đến bảo tàng mỹ thuật.',
        "Excuse me, I'd like to go to the art museum."
      )
    },
    {
      speaker: man('駅員'),
      ja: 'じゃ、{次|つぎ}の{駅|えき}で__{降|お}りて__ください。',
      meaning: b('Vậy chị xuống ở ga tiếp theo nhé.', 'Then get off at the next station.')
    }
  ],
  [
    {
      ja: 'きのうは{仕|し}{事|ごと}が{１０|じゅう}{時|じ}に__{終|お}わりました__。{疲|つか}れましたから、すぐ__{寝|ね}ました__。',
      meaning: b(
        'Hôm qua 10 giờ tôi mới xong việc. Vì mệt nên tôi đi ngủ ngay.',
        'Yesterday I finished work at 10. I was tired, so I went straight to bed.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{田|た}{中|なか}さんは{何|なん}と__{言|い}いました__か？',
      meaning: b('Anh Tanaka nói gì?', 'What did Mr. Tanaka say?')
    },
    {
      speaker: person('ミラー'),
      ja: '{会|かい}{社|しゃ}を{辞|や}めると__{言|い}いました__。',
      meaning: b('Anh ấy nói là sẽ nghỉ việc ở công ty.', "He said he's going to quit his job.")
    }
  ],
  [
    {
      ja: '{昼|ひる}{休|やす}みに{友|とも}{達|だち}と__{話|はな}しました__。{旅|りょ}{行|こう}の__{話|はなし}__はとてもおもしろかったです。',
      meaning: b(
        'Giờ nghỉ trưa tôi đã nói chuyện với một người bạn. Câu chuyện về chuyến du lịch rất thú vị.',
        'I talked with a friend during the lunch break. The story of the trip was very interesting.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Biết và không biết', 'Knowing and not knowing'),
    words: [words.know, words.notKnow],
    notes: [
      b(
        '"Biết" là 知っています, nhưng "không biết" là 知りません, không nói 知っていません.',
        '"I know" is 知っています, but "I don\'t know" is 知りません, not 知っていません.'
      )
    ]
  },
  {
    title: b('Chuyển động', 'Moving'),
    words: [words.move, words.automobile, words.animal],
    notes: [
      b(
        'Trước きます chữ 動 đọc là うご. Ghép với chữ khác nó đọc là どう: 動物 là "vật chuyển động".',
        'Before きます, 動 is read うご. Joined to another kanji it is どう: 動物 is a "moving thing".'
      ),
      b(
        'Đừng nhầm 自動車 (ô tô) với 自転車 (xe đạp, Bài 5): chỉ khác chữ ở giữa.',
        "Don't confuse 自動車 (car) with 自転車 (bicycle, Unit 5): only the middle kanji differs."
      )
    ]
  },
  {
    title: b('Giống nhau', 'The same'),
    words: [words.same, words.sameSchool],
    notes: [
      b(
        '同じ đứng thẳng trước danh từ, không thêm な hay の: 同じ学校.',
        '同じ comes right before a noun, without な or の: 同じ学校.'
      )
    ]
  },
  {
    title: b('Chữ Hán', 'Kanji'),
    words: [words.kanji],
    notes: [
      b(
        '漢 là tên một triều đại Trung Quốc, 字 là chữ. 漢字 là chữ của người Hán.',
        '漢 is the name of a Chinese dynasty and 字 is a written character: 漢字 are Chinese characters.'
      )
    ]
  },
  {
    title: b('Hai nghĩa của 方', 'Two meanings of 方'),
    words: [words.thatPerson, words.howToRead, words.howToWrite, words.howToUse],
    notes: [
      b(
        'Sau この, その, あの, chữ 方 là "người", lịch sự hơn 人. Sau động từ bỏ ます, 方 là "cách": 読みます → 読み方. Cả hai đều đọc là かた.',
        'After この, その and あの, 方 is "person", politer than 人. After a verb without ます it is "way of": 読みます → 読み方. Both are read かた.'
      ),
      b(
        'Bài nào của Kanji N5 cũng có ba mục này: 読み方, 書き方, 使い方.',
        'Every unit of Kanji N5 has these three sections: 読み方, 書き方, 使い方.'
      )
    ]
  }
];

const howToTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: cách làm một việc', 'Summary: how to do something'),
  columns: [b('Động từ', 'Verb'), { ja: '～方' }, b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{読|よ}みます' }, { ja: '{読|よ}み{方|かた}' }, b('cách đọc', 'how to read')],
    [{ ja: '{書|か}きます' }, { ja: '{書|か}き{方|かた}' }, b('cách viết', 'how to write')],
    [{ ja: '{使|つか}います' }, { ja: '{使|つか}い{方|かた}' }, b('cách dùng', 'how to use')],
    [
      { ja: '{作|つく}ります' },
      { ja: '{作|つく}り{方|かた}' },
      b('cách làm, cách nấu', 'how to make, how to cook')
    ]
  ],
  notes: [
    b(
      'Thứ được nói đến đứng trước の: 漢字の読み方 là cách đọc chữ Hán.',
      'The thing you are talking about comes before の: 漢字の読み方 is how to read kanji.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 知 và 短 (Bài 13) có bên trái giống nhau. Bên phải 知 chỉ có 口 (Bài 15).',
    'Easy to mix up: 知 and 短 (Unit 13) have the same left side. The right side of 知 is just 口 (Unit 15).'
  ),
  b(
    '動 là chữ 重 (nặng, Bài 13) viết hẹp lại, thêm hai nét ở bên phải.',
    '動 is 重 (heavy, Unit 13) written narrow, with two more strokes on the right.'
  ),
  b(
    '字 và 学 (Bài 3) có phần dưới giống nhau. Trên cùng của 字 chỉ có một nét chấm, của 学 có ba.',
    '字 and 学 (Unit 3) share the same bottom. 字 has only one dot at the top, 学 has three.'
  ),
  b(
    '方 và 万 (mười nghìn, Bài 2): 方 có thêm một nét ngắn ở trên cùng.',
    '方 and 万 (ten thousand, Unit 2): 方 has one more short stroke at the top.'
  ),
  b(
    '同 và 円 (Bài 2) có khung ngoài giống nhau. Bên trong 同 có một nét ngang ngắn và một ô vuông.',
    '同 and 円 (Unit 2) have the same outer frame. Inside, 同 has a short line and a small box.'
  ),
  b(
    '漢 và 英 (Bài 10) có phần trên và hai nét cuối giống nhau. 漢 có thêm ba nét chấm ở bên trái.',
    '漢 and 英 (Unit 10) share the top part and the last two strokes. 漢 also has three dots on the left.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('木村'),
      ja: 'あの__{方|かた}__を__{知|し}って__いますか？',
      meaning: b('Anh có biết vị kia không?', 'Do you know that person over there?')
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ、__{知|し}って__います。{山|やま}{田|だ}{先|せん}{生|せい}です。',
      meaning: b('Có, tôi biết. Đó là thầy Yamada.', "Yes, I do. That's Mr. Yamada, the teacher.")
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'この__{漢|かん}{字|じ}__の__{読|よ}み{方|かた}__は{何|なん}ですか？',
      meaning: b('Chữ Hán này đọc thế nào?', 'How do you read this kanji?')
    },
    {
      speaker: person('アレックス'),
      ja: 'すみません、わたしも__{知|し}りません__。',
      meaning: b('Xin lỗi, tôi cũng không biết.', "Sorry, I don't know either.")
    }
  ],
  [
    {
      ja: 'この__{自|じ}{動|どう}{車|しゃ}__は{電|でん}{気|き}で__{動|うご}きます__。とても{静|しず}かです。',
      meaning: b(
        'Ô tô này chạy bằng điện. Nó rất êm.',
        'This car runs on electricity. It is very quiet.'
      )
    }
  ],
  [
    {
      ja: '{木|き}{村|むら}さんと{佐|さ}{藤|とう}さんは__{同|おな}じ__{会|かい}{社|しゃ}で{働|はたら}いています。',
      meaning: b(
        'Chị Kimura và chị Sato làm việc ở cùng một công ty.',
        'Ms. Kimura and Ms. Sato work at the same company.'
      )
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: 'どんな__{動|どう}{物|ぶつ}__が{好|す}きですか？',
      meaning: b('Bạn thích loài động vật nào?', 'What animals do you like?')
    },
    {
      speaker: person('ケン'),
      ja: '{犬|いぬ}が{好|す}きです。{毎|まい}{朝|あさ}、いっしょに{散|さん}{歩|ぽ}しています。',
      meaning: b(
        'Tôi thích chó. Sáng nào tôi cũng đi dạo cùng con chó của tôi.',
        'I like dogs. I go for a walk with mine every morning.'
      )
    }
  ],
  [
    {
      ja: '{母|はは}に{魚|さかな}の{料|りょう}{理|り}の__{作|つく}り{方|かた}__を{習|なら}いました。',
      meaning: b('Tôi đã học cách nấu món cá từ mẹ.', 'I learned how to cook fish from my mother.')
    }
  ]
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{駅|えき}で{電|でん}{車|しゃ}を__降ります__',
    choices: ['ふります', 'おります', 'のります'],
    answer: 'おります',
    word: w('{電|でん}{車|しゃ}を{降|お}ります', 'xuống tàu điện', 'to get off a train'),
    why: b(
      'Xuống tàu, xe thì đọc là おります. のります là lên tàu, xe.',
      'Getting off is おります. のります is getting on.'
    )
  },
  {
    ja: '{冬|ふゆ}は{雪|ゆき}が__降ります__',
    choices: ['ふります', 'おります', 'こります'],
    answer: 'ふります',
    word: w('{雪|ゆき}が{降|ふ}ります', 'tuyết rơi', 'it snows'),
    why: b('Mưa và tuyết thì đọc là ふります.', 'For rain and snow it is ふります.')
  },
  {
    ja: '{先|せん}{生|せい}の__話__',
    choices: ['わ', 'はなす', 'はなし'],
    answer: 'はなし',
    word: words.story,
    why: b('Đứng một mình, 話 đọc là はなし.', 'On its own, 話 is read はなし.')
  },
  {
    ja: 'ロボットが__動きます__',
    choices: ['どうきます', 'うごきます', 'あるきます'],
    answer: 'うごきます',
    word: words.move,
    why: b(
      'Trước きます, chữ 動 đọc là うご. ロボット là robot.',
      'Before きます, 動 is read うご. ロボット is a robot.'
    )
  },
  {
    ja: '__動物__の{本|ほん}',
    choices: ['どうぶつ', 'うごもの', 'どうもの'],
    answer: 'どうぶつ',
    word: words.animal,
    why: b('Ghép với 物, chữ 動 đọc là どう.', 'Joined to 物, 動 is read どう.')
  },
  {
    ja: 'あの__方__はどなたですか？',
    choices: ['ひと', 'ほう', 'かた'],
    answer: 'かた',
    word: words.thatPerson,
    why: b('あの方 là cách nói lịch sự của あの人.', 'あの方 is the polite way to say あの人.')
  }
];

const fitQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'あしたは{雨|あめ}が（　　）と思います。',
    choices: ['降ります', '降って', '降る'],
    answer: '降る',
    word: w('{降|ふ}る', 'rơi (mưa, tuyết)', 'to fall (rain, snow)'),
    why: b(
      'Tôi nghĩ ngày mai trời sẽ mưa. Trước と思います dùng dạng từ điển, không dùng ます.',
      'I think it will rain tomorrow. Before と思います use the dictionary form, not ます.'
    )
  },
  {
    ja: 'この漢字の（　　）がわかりません。',
    choices: ['読み方', '読む方', '読みます方'],
    answer: '読み方',
    word: words.howToRead,
    why: b(
      'Tôi không biết cách đọc chữ Hán này. Bỏ ます rồi thêm 方.',
      "I don't know how to read this kanji. Drop ます and add 方."
    )
  },
  {
    ja: '{映|えい}{画|が}は{９時|くじ}に（　　）。',
    choices: ['終わりました', '知りました', '思いました'],
    answer: '終わりました',
    word: w('{終|お}わりました', 'đã kết thúc', 'ended'),
    why: b('Bộ phim kết thúc lúc 9 giờ.', 'The movie ended at 9.')
  },
  {
    ja: '「その{人|ひと}を知っていますか？」「いいえ、（　　）。」',
    choices: ['知っていません', '知りません', '知ります'],
    answer: '知りません',
    word: words.notKnow,
    why: b(
      '"Bạn có biết người đó không?" - "Không, tôi không biết."',
      '"Do you know that person?" - "No, I don\'t."'
    )
  },
  {
    ja: '{兄|あに}と{私|わたし}は（　　）{大|だい}{学|がく}です。',
    choices: ['同じな', '同じの', '同じ'],
    answer: '同じ',
    word: words.same,
    why: b(
      'Anh trai tôi và tôi học cùng một trường đại học. Sau 同じ không thêm な hay の.',
      'My older brother and I go to the same university. Nothing is added after 同じ.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{毎|まい}{日|にち}、__漢字__を{練|れん}{習|しゅう}しています。',
    meaning: b('Ngày nào tôi cũng luyện chữ Hán.', 'I practice kanji every day.'),
    choices: ['がんじ', 'かんじ', 'かんし'],
    answer: 'かんじ',
    word: words.kanji
  },
  {
    ja: '{仕|し}{事|ごと}は{何|なん}{時|じ}に__終わります__か？',
    meaning: b('Mấy giờ anh/chị xong việc?', 'What time do you finish work?'),
    choices: ['おわります', 'かわります', 'まわります'],
    answer: 'おわります',
    word: words.end
  },
  {
    ja: '{日|に}{本|ほん}の{物|ぶっ}{価|か}は{高|たか}いと__思います__。',
    meaning: b('Tôi thấy giá cả ở Nhật đắt đỏ.', 'I think prices in Japan are high.'),
    choices: ['いいます', 'といます', 'おもいます'],
    answer: 'おもいます',
    word: words.think
  },
  {
    ja: '__自動車__の{工|こう}{場|じょう}を{見|けん}{学|がく}しました。',
    meaning: b('Tôi đã tham quan nhà máy ô tô.', 'I visited a car factory.'),
    choices: ['じてんしゃ', 'じどうしゃ', 'じどしゃ'],
    answer: 'じどうしゃ',
    word: words.automobile
  },
  {
    ja: '{友|とも}{達|だち}と__同じ__かばんを{買|か}いました。',
    meaning: b('Tôi đã mua cái cặp giống cái của bạn tôi.', 'I bought the same bag as my friend.'),
    choices: ['おなじ', 'どうじ', 'おなし'],
    answer: 'おなじ',
    word: words.same
  },
  {
    ja: 'このカメラの__使い方__を{教|おし}えてください。',
    meaning: b('Hãy chỉ cho tôi cách dùng máy ảnh này.', 'Please show me how to use this camera.'),
    choices: ['つかいほう', 'つくりかた', 'つかいかた'],
    answer: 'つかいかた',
    word: words.howToUse
  },
  {
    ja: '{子|こ}どもはもう__寝ました__。',
    meaning: b('Con tôi ngủ rồi.', 'My child is already asleep.'),
    choices: ['きました', 'ねました', 'みました'],
    answer: 'ねました',
    word: w('{寝|ね}ました', 'đã ngủ', 'went to sleep')
  },
  {
    ja: 'きのう、{両|りょう}{親|しん}と{電|でん}{話|わ}で__話しました__。',
    meaning: b(
      'Hôm qua tôi nói chuyện điện thoại với bố mẹ.',
      'I talked with my parents on the phone yesterday.'
    ),
    choices: ['はなしました', 'わしました', 'かしました'],
    answer: 'はなしました',
    word: w('{話|はな}しました', 'đã nói chuyện', 'talked')
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'い',
    after: 'います',
    choices: ['話', '読', '言', '語'],
    answer: '言',
    word: words.say
  },
  {
    reading: 'し',
    after: 'っています',
    choices: ['知', '短', '和', '長'],
    answer: '知',
    word: words.know
  },
  {
    reading: 'うご',
    after: 'きます',
    choices: ['重', '働', '軽', '動'],
    answer: '動',
    word: words.move
  },
  {
    reading: 'ふ',
    after: 'ります',
    choices: ['後', '降', '終', '院'],
    answer: '降',
    word: w('{降|ふ}ります', 'rơi (mưa, tuyết)', 'to fall (rain, snow)')
  },
  {
    reading: 'どうぶつ',
    after: '',
    choices: ['食物', '生物', '動物', '見物'],
    answer: '動物',
    word: words.animal
  },
  {
    reading: 'かた',
    after: '',
    choices: ['方', '万', '力', '分'],
    answer: '方',
    word: w('{方|かた}', 'vị, người (lịch sự)', 'person (polite)')
  }
];

const meaningChoice = {
  down: b('rơi, xuống', 'fall, get off'),
  think: b('nghĩ', 'think'),
  sleep: b('ngủ', 'sleep'),
  end: b('kết thúc', 'end'),
  say: b('nói', 'say'),
  know: b('biết', 'know'),
  move: b('chuyển động', 'move'),
  same: b('giống, cùng', 'same'),
  han: b('Hán (Trung Quốc)', 'China, Chinese'),
  letter: b('chữ', 'character, letter'),
  way: b('cách, vị (người)', 'way, person'),
  heavy: b('nặng', 'heavy'),
  bad: b('xấu, tệ', 'bad'),
  paper: b('giấy', 'paper'),
  short: b('ngắn', 'short'),
  yen: b('yên (tiền Nhật)', 'yen'),
  study: b('học', 'study'),
  tenThousand: b('mười nghìn', 'ten thousand'),
  cheap: b('rẻ', 'cheap'),
  read: b('đọc', 'read')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '降',
    choices: [meaningChoice.end, meaningChoice.down, meaningChoice.know, meaningChoice.sleep],
    answer: meaningChoice.down,
    word: words.getOff
  },
  {
    kanji: '思',
    choices: [meaningChoice.bad, meaningChoice.say, meaningChoice.heavy, meaningChoice.think],
    answer: meaningChoice.think,
    word: words.think
  },
  {
    kanji: '寝',
    choices: [meaningChoice.sleep, meaningChoice.cheap, meaningChoice.end, meaningChoice.move],
    answer: meaningChoice.sleep,
    word: words.sleep
  },
  {
    kanji: '終',
    choices: [meaningChoice.paper, meaningChoice.down, meaningChoice.end, meaningChoice.know],
    answer: meaningChoice.end,
    word: words.end
  },
  {
    kanji: '言',
    choices: [meaningChoice.same, meaningChoice.say, meaningChoice.read, meaningChoice.think],
    answer: meaningChoice.say,
    word: words.say
  },
  {
    kanji: '知',
    choices: [meaningChoice.know, meaningChoice.short, meaningChoice.sleep, meaningChoice.letter],
    answer: meaningChoice.know,
    word: words.know
  },
  {
    kanji: '動',
    choices: [meaningChoice.heavy, meaningChoice.same, meaningChoice.way, meaningChoice.move],
    answer: meaningChoice.move,
    word: words.move
  },
  {
    kanji: '同',
    choices: [meaningChoice.yen, meaningChoice.move, meaningChoice.same, meaningChoice.down],
    answer: meaningChoice.same,
    word: words.sameSchool
  },
  {
    kanji: '字',
    choices: [meaningChoice.study, meaningChoice.letter, meaningChoice.cheap, meaningChoice.say],
    answer: meaningChoice.letter,
    word: words.kanji
  },
  {
    kanji: '方',
    choices: [meaningChoice.tenThousand, meaningChoice.know, meaningChoice.end, meaningChoice.way],
    answer: meaningChoice.way,
    word: words.howToWrite
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '降',
    hanViet: 'GIÁNG',
    meanings: [b('rơi (mưa, tuyết)', 'fall (rain, snow)'), b('xuống (tàu, xe)', 'get off')],
    kun: ['ふ', 'お'],
    on: [],
    words: [words.rainFalls, words.getOff]
  },
  {
    char: '思',
    hanViet: 'TƯ',
    meanings: [meaningChoice.think],
    kun: ['おも'],
    on: [],
    words: [words.think],
    extraWords: [w('{思|おも}い{出|だ}します', 'nhớ ra', 'to remember, to recall')]
  },
  {
    char: '寝',
    hanViet: 'TẨM',
    meanings: [meaningChoice.sleep],
    kun: ['ね'],
    on: [],
    words: [words.sleep]
  },
  {
    char: '終',
    hanViet: 'CHUNG',
    meanings: [meaningChoice.end],
    kun: ['お'],
    on: [],
    words: [words.end],
    extraWords: [w('{終|お}わり', 'phần cuối, lúc cuối', 'the end')]
  },
  {
    char: '言',
    hanViet: 'NGÔN',
    meanings: [meaningChoice.say],
    kun: ['い', 'こと'],
    on: [],
    words: [words.say],
    extraWords: [w('{言|こと}{葉|ば}', 'từ ngữ, ngôn ngữ', 'word, language')]
  },
  {
    char: '知',
    hanViet: 'TRI',
    meanings: [meaningChoice.know],
    kun: ['し'],
    on: [],
    words: [words.know, words.notKnow]
  },
  {
    char: '動',
    hanViet: 'ĐỘNG',
    meanings: [meaningChoice.move],
    kun: ['うご'],
    on: ['どう'],
    words: [words.move, words.automobile, words.animal]
  },
  {
    char: '同',
    hanViet: 'ĐỒNG',
    meanings: [meaningChoice.same],
    kun: ['おな'],
    on: [],
    words: [words.same, words.sameSchool]
  },
  {
    char: '漢',
    hanViet: 'HÁN',
    meanings: [meaningChoice.han],
    kun: [],
    on: ['かん'],
    words: [words.kanji]
  },
  {
    char: '字',
    hanViet: 'TỰ',
    meanings: [meaningChoice.letter],
    kun: [],
    on: ['じ'],
    words: [words.kanji]
  },
  {
    char: '方',
    hanViet: 'PHƯƠNG',
    meanings: [b('cách', 'way of'), b('vị, người (lịch sự)', 'person (polite)')],
    kun: ['かた'],
    on: ['ほう'],
    words: [words.thatPerson, words.howToRead, words.howToWrite, words.howToUse],
    extraWords: [w('{西|にし}の{方|ほう}', 'phía tây, về hướng tây', 'the west, toward the west')]
  }
];

const unit16Content: Unit16Content<Bilingual> = {
  picture: {
    busCaption: b(
      'Trời mưa và người xuống xe buýt: cùng viết bằng chữ 降',
      'Rain falling and someone getting off a bus: both are written with 降'
    ),
    rainMeaning: b('trời mưa', 'it rains'),
    getOffMeaning: b('xuống xe buýt', 'get off the bus'),
    scenesCaption: b('Bốn động từ của bài', 'Four verbs of the unit'),
    scenes: [
      {
        scene: 'think',
        word: '{思|おも}います',
        meaning: b('nghĩ', 'to think')
      },
      {
        scene: 'say',
        word: '{言|い}います',
        meaning: b('nói', 'to say')
      },
      {
        scene: 'sleep',
        word: '{寝|ね}ます',
        meaning: b('ngủ', 'to sleep')
      },
      {
        scene: 'move',
        word: '{動|うご}きます',
        meaning: b('chuyển động', 'to move')
      }
    ],
    cardCaption: b('Một trang vở học chữ Hán (漢字)', 'A page from a kanji (漢字) notebook'),
    card: [
      {
        label: '読み方',
        meaning: b('cách đọc', 'how to read'),
        text: 'あめ'
      },
      {
        label: '書き方',
        meaning: b('cách viết', 'how to write'),
        text: ''
      },
      {
        label: '使い方',
        meaning: b('cách dùng', 'how to use'),
        text: '雨の日'
      }
    ]
  },
  partA: {
    kanji: '降思寝終言',
    groups: groupsA,
    tables: [plainTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '知動同漢字方',
    groups: groupsB,
    tables: [howToTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Từ gạch chân đọc thế nào?', 'How is the underlined word read?'),
      hint: taskHint(
        'Nhìn những chữ đứng cạnh để chọn đúng cách đọc.',
        'Look at the words around it to choose the right reading.',
        '16-A',
        '16-B'
      ),
      questions: readingQuestions
    },
    {
      title: b('Điền phần còn thiếu', 'Fill the gap'),
      hint: taskHint(
        'Chọn phần điền vào （　　）.',
        'Choose what goes in （　　）.',
        '16-A',
        '16-B'
      ),
      questions: fitQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit16Content(locale: Locale): Unit16Content {
  return unitContentIn(unit16Content, locale);
}
