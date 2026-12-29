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

/** Unit 23: more words with kanji of Kanji N5. Written for this page only. */

/** What the opening picture says. */
export type Unit23Picture<T = string> = {
  scenesCaption: T;
  scenes: Unit23Scene<T>[];
  note: T;
};

export type Unit23Scene<T = string> = {
  id: 'opinion' | 'blossoms' | 'president' | 'careful' | 'meal' | 'enough';
  word: string;
  meaning: T;
};

export type Unit23Content<T = string> = UnitContent<T> & { picture: Unit23Picture<T> };

const words = {
  opinion: w('{意|い}{見|けん}', 'ý kiến', 'opinion'),
  giveOpinion: w('{意|い}{見|けん}を{言|い}います', 'nêu ý kiến', 'to give your opinion'),
  blossoms: w('お{花|はな}{見|み}', 'buổi ngắm hoa anh đào', 'cherry blossom viewing'),
  president: w('{社|しゃ}{長|ちょう}', 'giám đốc công ty', 'company president'),
  theEnd: w('{終|お}わり', 'phần cuối, lúc cuối', 'the end'),
  endOfYear: w('{今年|ことし}の{終|お}わり', 'cuối năm nay', 'the end of this year'),
  careful: w('{気|き}をつけます', 'cẩn thận, chú ý', 'to be careful'),
  day: w('{日|ひ}', 'ngày', 'day'),
  rainyDay: w('{雨|あめ}の{日|ひ}', 'ngày mưa', 'a rainy day'),
  letter: w('{字|じ}', 'chữ viết', 'letter, character, handwriting'),
  important: w('{大|たい}{切|せつ} [な]', 'quan trọng, quý', 'important, precious'),
  importantTalk: w(
    '{大|たい}{切|せつ}な{話|はなし}',
    'chuyện quan trọng (cần nói)',
    'something important to talk about'
  ),
  recall: w('{思|おも}い{出|だ}します', 'nhớ ra, nhớ lại', 'to remember, to recall'),
  meal: w('{食|しょく}{事|じ}します', 'ăn cơm, dùng bữa', 'to have a meal'),
  live: w('{住|す}みます', 'sống, ở (tại một nơi)', 'to live (in a place)'),
  enough: w('{足|た}ります', 'đủ', 'to be enough'),
  notEnough: w('{足|た}りません', 'thiếu, không đủ', 'to not be enough'),
  meaning: w('{意|い}{味|み}', 'nghĩa, ý nghĩa', 'meaning'),
  see: w('{見|み}ます', 'nhìn, xem', 'to look at, to see, to watch'),
  flower: w('{花|はな}', 'hoa', 'flower'),
  company: w('{会|かい}{社|しゃ}', 'công ty', 'company'),
  long: w('{長|なが}い', 'dài', 'long'),
  end: w('{終|お}わります', 'kết thúc, xong', 'to end, to finish'),
  weather: w('{天|てん}{気|き}', 'thời tiết', 'weather'),
  sunday: w('{日|にち}{曜|よう}{日|び}', 'chủ nhật', 'Sunday'),
  japan: w('{日|に}{本|ほん}', 'Nhật Bản', 'Japan'),
  kanji: w('{漢|かん}{字|じ}', 'chữ Hán', 'kanji'),
  big: w('{大|おお}きい', 'to, lớn', 'big'),
  university: w('{大|だい}{学|がく}', 'trường đại học', 'university'),
  cut: w('{切|き}ります', 'cắt', 'to cut'),
  kind: w('{親|しん}{切|せつ} [な]', 'tốt bụng, chu đáo', 'kind, considerate'),
  think: w('{思|おも}います', 'nghĩ, thấy (nêu ý kiến)', 'to think (to have an opinion)'),
  takeOut: w('{出|だ}します', 'lấy ra, đưa ra', 'to take out'),
  leave: w('{出|で}ます', 'ra, ra khỏi', 'to leave, to go out of'),
  eat: w('{食|た}べます', 'ăn', 'to eat'),
  cafeteria: w('{食|しょく}{堂|どう}', 'nhà ăn, căng tin', 'cafeteria, dining hall'),
  work: w('{仕|し}{事|ごと}', 'công việc', 'work, job'),
  living: w(
    '{住|す}んでいます',
    'đang sống, đang ở (tại một nơi)',
    'to live, to be living (in a place)'
  ),
  foot: w('{足|あし}', 'chân', 'leg, foot')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Ý kiến', 'Opinions'),
    words: [words.opinion, words.giveOpinion],
    notes: [
      b(
        '意見 là 意 (ý) + 見 (nhìn): cách một người nhìn sự việc. 意 đọc là い như trong 意味. 見 ở đây đọc là けん, còn trong 見ます đọc là み.',
        '意見 is 意 (idea) + 見 (see): how someone sees a matter. 意 is い, as in 意味. 見 is けん here and み in 見ます.'
      ),
      b(
        'Hai cách nói hay gặp: 意見があります (có ý kiến) và 意見を言います (nêu ý kiến).',
        'Two common phrases: 意見があります (to have an opinion) and 意見を言います (to give an opinion).'
      )
    ]
  },
  {
    title: b('Ngắm hoa', 'Looking at blossoms'),
    words: [words.blossoms],
    notes: [
      b(
        'お花見 là 花 (hoa) + 見 (nhìn), hai chữ đọc như khi đứng trong 花 và 見ます. Hay gặp お花見をします và お花見に行きます. Có thể bỏ お: 花見.',
        'お花見 is 花 (flower) + 見 (see), each read as in 花 and 見ます. You will often see お花見をします and お花見に行きます. You can also leave out お: 花見.'
      )
    ]
  },
  {
    title: b('Giám đốc', 'The president'),
    words: [words.president],
    notes: [
      b(
        '社長 là người đứng đầu (長) công ty (会社). 長 ở đây đọc là ちょう, còn trong 長い đọc là なが.',
        '社長 is the head (長) of a company (会社). 長 is ちょう here and なが in 長い.'
      )
    ]
  },
  {
    title: b('Lúc cuối', 'The end'),
    words: [words.theEnd, words.endOfYear],
    notes: [
      b(
        '終わり là danh từ của 終わります (kết thúc). N の 終わり là cuối của N: 映画の終わり (đoạn cuối phim).',
        '終わり is the noun of 終わります (to end). N の 終わり is the end of N: 映画の終わり (the end of a movie).'
      )
    ]
  },
  {
    title: b('Cẩn thận', 'Being careful'),
    words: [words.careful],
    notes: [
      b(
        '気 đọc là き như trong 天気. Việc hay vật cần để ý đi với に: 車に気をつけます (cẩn thận xe cộ).',
        '気 is き, as in 天気. What you watch out for takes に: 車に気をつけます (to watch out for cars).'
      )
    ]
  },
  {
    title: b('Ngày và chữ', 'Days and letters'),
    words: [words.day, words.rainyDay, words.letter],
    notes: [
      b(
        '日 đứng một mình đọc là ひ. Trong 日曜日, chữ đầu đọc là にち, chữ cuối đọc là び.',
        'On its own 日 is ひ. In 日曜日 the first one is にち and the last one is び.'
      ),
      b(
        '字 đọc là じ, giống trong 漢字. Từ này chỉ mọi loại chữ, cả hiragana và katakana, và cả nét chữ của một người.',
        '字 is じ, as in 漢字. It means any kind of character, hiragana and katakana too, and also how a person writes.'
      )
    ]
  }
];

const tableA: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: cùng một chữ trong từ đã biết', 'Summary: the same kanji in words you know'),
  columns: [
    b('Chữ', 'Kanji'),
    b('Từ của bài này', 'Word of this unit'),
    b('Từ đã biết', 'Known words')
  ],
  rows: [
    [{ ja: '意' }, { ja: '{意|い}{見|けん}' }, { ja: '{意|い}{味|み}' }],
    [{ ja: '見' }, { ja: '{意|い}{見|けん}、お{花|はな}{見|み}' }, { ja: '{見|み}ます' }],
    [{ ja: '花' }, { ja: 'お{花|はな}{見|み}' }, { ja: '{花|はな}' }],
    [{ ja: '社' }, { ja: '{社|しゃ}{長|ちょう}' }, { ja: '{会|かい}{社|しゃ}' }],
    [{ ja: '長' }, { ja: '{社|しゃ}{長|ちょう}' }, { ja: '{長|なが}い' }],
    [{ ja: '終' }, { ja: '{終|お}わり' }, { ja: '{終|お}わります' }],
    [{ ja: '気' }, { ja: '{気|き}をつけます' }, { ja: '{天|てん}{気|き}' }],
    [{ ja: '日' }, { ja: '{日|ひ}' }, { ja: '{日|にち}{曜|よう}{日|び}、{日|に}{本|ほん}' }],
    [{ ja: '字' }, { ja: '{字|じ}' }, { ja: '{漢|かん}{字|じ}' }]
  ]
};

const lookAlikesA = [
  b(
    '意 và 思 (phần 23-B) đều có 心 ở dưới. Phía trên của 意 là 音, phía trên của 思 là 田.',
    '意 and 思 (section 23-B) both have 心 at the bottom. The top of 意 is 音, that of 思 is 田.'
  ),
  b(
    '終 và 紙 có bên trái giống nhau (糸, sợi chỉ). Bên phải của 終 là 冬. Để dễ nhớ: mùa đông (冬) là lúc cuối (終) của một năm.',
    '終 and 紙 have the same left side (糸, thread). The right side of 終 is 冬. To remember it: winter (冬) is the end (終) of the year.'
  ),
  b(
    '字 và 学 đều có 子 ở dưới. Trên 字 là mái nhà có một nét chấm, trên 学 là ba nét ngắn.',
    '字 and 学 both have 子 at the bottom. On top, 字 has a roof with a dot, 学 has three short strokes.'
  ),
  b(
    '花, 茶 và 英 đều có 艹 (cỏ cây) ở trên. Phần dưới bên trái của 花 là 亻.',
    '花, 茶 and 英 all have 艹 (plants) on top. Below it, the left side of 花 is 亻.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('中村'),
      ja: '{何|なに}か__{意|い}{見|けん}__がありますか？',
      meaning: b('Anh có ý kiến gì không?', 'Do you have any thoughts on this?')
    },
    {
      speaker: person('ミラー'),
      ja: 'はい。{会|かい}{議|ぎ}は{午|ご}{前|ぜん}がいいと{思|おも}います。',
      meaning: b(
        'Có. Tôi nghĩ nên họp vào buổi sáng.',
        'Yes. I think we should have the meeting in the morning.'
      )
    }
  ],
  [
    {
      ja: 'ミラーさんは{会|かい}{議|ぎ}でいつも__{意|い}{見|けん}を{言|い}います__。',
      meaning: b(
        'Trong các cuộc họp, anh Miller lúc nào cũng nêu ý kiến.',
        'Mr. Miller always gives his opinion in meetings.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: '{日|にち}{曜|よう}{日|び}、いっしょに__お{花|はな}{見|み}__に{行|い}きませんか？',
      meaning: b(
        'Chủ nhật bạn đi ngắm hoa anh đào với tôi không?',
        'Would you like to go and see the cherry blossoms together on Sunday?'
      )
    },
    {
      speaker: person('トム'),
      ja: 'いいですね。お{弁|べん}{当|とう}を{持|も}って{行|い}きましょう。',
      meaning: b('Hay đấy. Mình mang cơm hộp theo đi.', "Good idea. Let's take a boxed lunch.")
    }
  ],
  [
    {
      ja: 'あの{若|わか}い{人|ひと}が、この{会|かい}{社|しゃ}の__{社|しゃ}{長|ちょう}__です。',
      meaning: b(
        'Người trẻ tuổi kia là giám đốc công ty này.',
        'That young person is the president of this company.'
      )
    }
  ],
  [
    {
      ja: '__{今年|ことし}の{終|お}わり__に、{新|あたら}しいアパートに{引|ひ}っ{越|こ}しします。',
      meaning: b(
        'Cuối năm nay tôi sẽ chuyển đến một căn hộ mới.',
        "At the end of this year I'm moving to a new apartment."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'じゃ、{行|い}ってきます。',
      meaning: b('Vậy tôi đi nhé.', "Well, I'm off.")
    },
    {
      speaker: person('鈴木'),
      ja: '{行|い}ってらっしゃい。{車|くるま}に__{気|き}をつけて__ください。',
      meaning: b('Chị đi nhé. Cẩn thận xe cộ đấy.', 'See you later. Watch out for cars.')
    }
  ],
  [
    {
      ja: '__{雨|あめ}の{日|ひ}__は、うちで{映|えい}{画|が}を{見|み}ます。',
      meaning: b('Ngày mưa tôi xem phim ở nhà.', 'On rainy days I watch movies at home.')
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'きれいな__{字|じ}__ですね。',
      meaning: b('Chữ anh đẹp nhỉ.', 'What beautiful handwriting!')
    },
    {
      speaker: person('アレックス'),
      ja: 'ありがとうございます。{毎|まい}{日|にち}{練|れん}{習|しゅう}しています。',
      meaning: b('Cảm ơn chị. Ngày nào tôi cũng luyện.', 'Thank you. I practice every day.')
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Quan trọng', 'Important things'),
    words: [words.important, words.importantTalk],
    notes: [
      b(
        '切 đọc là せつ như trong 親切, còn trong 切ります đọc là き.',
        '切 is せつ, as in 親切, but き in 切ります.'
      ),
      b(
        '大 có ba cách đọc: たい trong 大切, だい trong 大学, おお trong 大きい.',
        '大 has three readings: たい in 大切, だい in 大学 and おお in 大きい.'
      )
    ]
  },
  {
    title: b('Nhớ ra', 'Remembering'),
    words: [words.recall],
    notes: [
      b(
        '思い出します là 思います (nghĩ) + 出します (lấy ra): lấy lại một điều từ trong trí nhớ. Học thuộc một điều mới là 覚えます.',
        '思い出します is 思います (to think) + 出します (to take out): you bring something back from memory. To learn something new by heart is 覚えます.'
      )
    ]
  },
  {
    title: b('Dùng bữa', 'Having a meal'),
    words: [words.meal],
    notes: [
      b(
        '食 đọc là しょく như trong 食堂. 事 đọc là じ ở đây, đọc là ごと trong 仕事.',
        '食 is しょく, as in 食堂. 事 is じ here and ごと in 仕事.'
      ),
      b(
        '食べます đi với tên món ăn: パンを食べます. 食事します chỉ nói là ăn một bữa, không nêu món: レストランで食事します.',
        '食べます goes with the food: パンを食べます. 食事します only says that you have a meal, not what you eat: レストランで食事します.'
      )
    ]
  },
  {
    title: b('Nơi ở', 'Where you live'),
    words: [words.live],
    notes: [
      b(
        'Nơi ở đi với に. Nói đang sống ở đâu thì dùng 住んでいます: 東京に住んでいます. Nói muốn sống ở đâu thì dùng 住みたいです.',
        'The place takes に. For where you live now, use 住んでいます: 東京に住んでいます. For where you want to live, use 住みたいです.'
      )
    ]
  },
  {
    title: b('Đủ và thiếu', 'Enough or not'),
    words: [words.enough, words.notEnough],
    notes: [
      b(
        '足 đọc là あし khi có nghĩa là chân, đọc là た trong 足ります. Thứ đủ hay thiếu đi với が: お金が足りません (thiếu tiền).',
        '足 is あし when it means a leg or a foot, and た in 足ります. What is enough, or not, takes が: お金が足りません (there is not enough money).'
      )
    ]
  }
];

const tableB: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: cùng một chữ trong từ đã biết', 'Summary: the same kanji in words you know'),
  columns: [
    b('Chữ', 'Kanji'),
    b('Từ của bài này', 'Word of this unit'),
    b('Từ đã biết', 'Known words')
  ],
  rows: [
    [{ ja: '大' }, { ja: '{大|たい}{切|せつ} [な]' }, { ja: '{大|おお}きい、{大|だい}{学|がく}' }],
    [
      { ja: '切' },
      { ja: '{大|たい}{切|せつ} [な]' },
      { ja: '{切|き}ります、{親|しん}{切|せつ} [な]' }
    ],
    [{ ja: '思' }, { ja: '{思|おも}い{出|だ}します' }, { ja: '{思|おも}います' }],
    [{ ja: '出' }, { ja: '{思|おも}い{出|だ}します' }, { ja: '{出|だ}します、{出|で}ます' }],
    [
      { ja: '食' },
      { ja: '{食|しょく}{事|じ}します' },
      { ja: '{食|た}べます、{食|しょく}{堂|どう}' }
    ],
    [{ ja: '事' }, { ja: '{食|しょく}{事|じ}します' }, { ja: '{仕|し}{事|ごと}' }],
    [{ ja: '住' }, { ja: '{住|す}みます' }, { ja: '{住|す}んでいます' }],
    [{ ja: '足' }, { ja: '{足|た}ります' }, { ja: '{足|あし}' }]
  ]
};

const lookAlikesB = [
  b(
    '大 và 犬 khác nhau một nét chấm ở góc trên bên phải. 天 thì có thêm một nét ngang ở trên cùng.',
    '大 and 犬 differ by one dot at the top right. 天 has one more horizontal line on top.'
  ),
  b(
    '住, 使 và 作 đều có 亻 ở bên trái. Bên phải của 住 là 主.',
    '住, 使 and 作 all have 亻 on the left. The right side of 住 is 主.'
  ),
  b(
    '出 và 山 dễ nhầm khi viết vội: 出 trông như hai chữ 山 chồng lên nhau, nét dọc ở giữa chạy suốt từ trên xuống.',
    '出 and 山 are easy to mix up when written fast: 出 looks like two 山, one on top of the other, with one long line down the middle.'
  ),
  b(
    '食 đứng riêng có hai nét xòe rộng ở dưới. Khi nằm bên trái, như trong 飲, nó hẹp lại.',
    'On its own 食 spreads out at the bottom. On the left of a kanji, as in 飲, it is narrow.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'パスポートは__{大|たい}{切|せつ}__ですから、{無|な}くさないでください。',
      meaning: b(
        'Hộ chiếu rất quan trọng nên anh/chị đừng làm mất nhé.',
        "Your passport is important, so please don't lose it."
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: '__{大|たい}{切|せつ}な{話|はなし}__があります。{今|いま}、いいですか？',
      meaning: b(
        'Tôi có chuyện quan trọng cần nói. Bây giờ được không anh?',
        'I have something important to tell you. Is now a good time?'
      )
    },
    {
      speaker: person('高橋'),
      ja: 'ええ、どうぞ。',
      meaning: b('Vâng, chị nói đi.', 'Yes, go ahead.')
    }
  ],
  [
    {
      ja: 'この{歌|うた}を{聞|き}くと、{高|こう}{校|こう}のときを__{思|おも}い{出|だ}します__。',
      meaning: b(
        'Cứ nghe bài hát này là tôi nhớ lại hồi cấp ba.',
        'When I hear this song, I remember my high school days.'
      )
    }
  ],
  [
    {
      speaker: person('ケン'),
      ja: '{仕|し}{事|ごと}が{終|お}わってから、いっしょに__{食|しょく}{事|じ}しません__か？',
      meaning: b(
        'Xong việc chị đi ăn với tôi không?',
        'Would you like to have dinner together after work?'
      )
    },
    {
      speaker: person('マリア'),
      ja: 'すみません。{今|こん}{晩|ばん}はちょっと……。',
      meaning: b('Xin lỗi, tối nay thì tôi hơi bận...', "I'm sorry, tonight isn't good for me...")
    }
  ],
  [
    {
      ja: 'わたしは{海|うみ}の{近|ちか}くに__{住|す}みたい__です。',
      meaning: b('Tôi muốn sống ở gần biển.', 'I want to live near the sea.')
    }
  ],
  [
    {
      speaker: woman('妻'),
      ja: 'お{金|かね}は__{足|た}ります__か？',
      meaning: b('Có đủ tiền không anh?', 'Do you have enough money?')
    },
    {
      speaker: man('夫'),
      ja: 'いいえ、{５００|ごひゃく}{円|えん}__{足|た}りません__。',
      meaning: b('Không, anh thiếu 500 yên.', "No, I'm 500 yen short.")
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'この{話|はなし}について、{何|なに}か（　　）がありますか？',
    choices: ['社長', '意見', '花見'],
    answer: '意見',
    word: words.opinion,
    why: b('Anh/chị có ý kiến gì về chuyện này không?', 'Do you have any opinions about this?')
  },
  {
    ja: '（　　）の{部屋|へや}は{１０階|じゅっかい}です。',
    choices: ['大切', '社長', '意見'],
    answer: '社長',
    word: words.president,
    why: b('Phòng của giám đốc ở tầng 10.', "The president's office is on the tenth floor.")
  },
  {
    ja: '{来|らい}{年|ねん}の（　　）に{国|くに}へ{帰|かえ}ります。',
    choices: ['終わり', '意見', '字'],
    answer: '終わり',
    word: words.theEnd,
    why: b('Cuối năm sau tôi về nước.', "I'm going back to my country at the end of next year.")
  },
  {
    ja: 'これは{祖|そ}{母|ぼ}にもらった（　　）な{着|き}{物|もの}です。',
    choices: ['食事', '意味', '大切'],
    answer: '大切',
    word: words.important,
    why: b(
      'Đây là bộ kimono quý bà tôi cho.',
      'This is a precious kimono that my grandmother gave me.'
    )
  },
  {
    ja: '{駅|えき}の{前|まえ}のレストランで（　　）しました。',
    choices: ['食事', '大切', '意見'],
    answer: '食事',
    word: words.meal,
    why: b(
      'Tôi đã ăn ở nhà hàng trước ga.',
      'I had a meal at the restaurant in front of the station.'
    )
  },
  {
    ja: 'この{町|まち}はにぎやかで{便|べん}{利|り}ですから、ここに（　　）たいです。',
    choices: ['足り', '住み', '終わり'],
    answer: '住み',
    word: words.live,
    why: b(
      'Thành phố này nhộn nhịp và tiện lợi nên tôi muốn sống ở đây.',
      'This town is lively and convenient, so I want to live here.'
    )
  },
  {
    ja: 'お{金|かね}が（　　）ませんでしたから、{買|か}いませんでした。',
    choices: ['足り', '住み', '見'],
    answer: '足り',
    word: words.enough,
    why: b(
      'Vì không đủ tiền nên tôi đã không mua.',
      "I didn't have enough money, so I didn't buy it."
    )
  }
];

/** The kanji of the unit in words that are already known: the other reading. */
const knownWordQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'たくさん{歩|ある}きましたから、__足__が{痛|いた}いです。',
    choices: ['た', 'あし', 'て'],
    answer: 'あし',
    word: words.foot,
    why: b(
      'Tôi đi bộ nhiều nên đau chân. 足 đọc là た trong 足ります.',
      'I walked a lot, so my legs hurt. 足 is た in 足ります.'
    )
  },
  {
    ja: '{父|ちち}の__仕事__はとても{忙|いそが}しいです。',
    choices: ['しごと', 'しじ', 'しこと'],
    answer: 'しごと',
    word: words.work,
    why: b(
      'Công việc của bố tôi rất bận. 事 đọc là じ trong 食事します.',
      "My father's job keeps him very busy. 事 is じ in 食事します."
    )
  },
  {
    ja: '{妹|いもうと}は{髪|かみ}が__長い__です。',
    choices: ['ちょうい', 'みじかい', 'ながい'],
    answer: 'ながい',
    word: words.long,
    why: b(
      'Em gái tôi tóc dài. 長 đọc là ちょう trong 社長.',
      'My younger sister has long hair. 長 is ちょう in 社長.'
    )
  },
  {
    ja: '{兄|あに}は__大学__で{英|えい}{語|ご}を{教|おし}えています。',
    choices: ['たいがく', 'だいがく', 'おおがく'],
    answer: 'だいがく',
    word: words.university,
    why: b(
      'Anh trai tôi dạy tiếng Anh ở trường đại học. 大 đọc là たい trong 大切.',
      'My older brother teaches English at a university. 大 is たい in 大切.'
    )
  },
  {
    ja: 'ナイフでりんごを__切ります__。',
    choices: ['きります', 'せつります', 'とります'],
    answer: 'きります',
    word: words.cut,
    why: b(
      'Tôi cắt táo bằng dao. 切 đọc là せつ trong 大切.',
      'I cut an apple with a knife. 切 is せつ in 大切.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{友|とも}{達|だち}と__お花見__をしました。',
    meaning: b(
      'Tôi đã ngắm hoa anh đào với bạn bè.',
      'I went to see the cherry blossoms with some friends.'
    ),
    choices: ['おはなみ', 'おかけん', 'おはなけん'],
    answer: 'おはなみ',
    word: words.blossoms
  },
  {
    ja: '{田|た}{中|なか}さんは__社長__の{隣|となり}に{座|すわ}っています。',
    meaning: b(
      'Anh Tanaka đang ngồi cạnh giám đốc.',
      'Mr. Tanaka is sitting next to the president.'
    ),
    choices: ['しゃなが', 'しゃちょう', 'しゃちょ'],
    answer: 'しゃちょう',
    word: words.president
  },
  {
    ja: '{休|やす}みの__日__は{何|なに}をしますか？',
    meaning: b('Ngày nghỉ bạn làm gì?', 'What do you do on your days off?'),
    choices: ['び', 'にち', 'ひ'],
    answer: 'ひ',
    word: words.day
  },
  {
    ja: 'もう{少|すこ}し{大|おお}きい__字__で{書|か}いてください。',
    meaning: b('Hãy viết chữ to hơn một chút.', 'Please write a little bigger.'),
    choices: ['じ', 'ち', 'し'],
    answer: 'じ',
    word: words.letter
  },
  {
    ja: '{日|にち}{曜|よう}{日|び}は{家|か}{族|ぞく}と__食事します__。',
    meaning: b('Chủ nhật tôi ăn cơm với gia đình.', 'On Sundays I have a meal with my family.'),
    choices: ['しょくごとします', 'たべごとします', 'しょくじします'],
    answer: 'しょくじします',
    word: words.meal
  },
  {
    ja: '{電|でん}{車|しゃ}の{中|なか}で、{友|とも}{達|だち}との{約|やく}{束|そく}を__思い出しました__。',
    meaning: b(
      'Trên tàu điện, tôi nhớ ra cuộc hẹn với một người bạn.',
      'On the train, I remembered that I had plans with a friend.'
    ),
    choices: ['おもいでました', 'おもいだしました', 'おもいたしました'],
    answer: 'おもいだしました',
    word: w('{思|おも}い{出|だ}しました', 'đã nhớ ra', 'remembered')
  },
  {
    ja: 'いすが{１|ひと}つ__足りません__。',
    meaning: b('Thiếu một cái ghế.', 'We are one chair short.'),
    choices: ['あしりません', 'おりません', 'たりません'],
    answer: 'たりません',
    word: words.notEnough
  },
  {
    ja: '{静|しず}かな{所|ところ}に__住みたい__です。',
    meaning: b('Tôi muốn sống ở một nơi yên tĩnh.', 'I want to live in a quiet place.'),
    choices: ['すみたい', 'やすみたい', 'じゅうみたい'],
    answer: 'すみたい',
    word: w('{住|す}みたい', 'muốn sống (ở một nơi)', 'want to live (in a place)')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'いけん',
    after: '',
    choices: ['意味', '意見', '音見', '思見'],
    answer: '意見',
    word: words.opinion
  },
  {
    reading: 'お',
    after: 'わり',
    choices: ['紙', '冬', '終', '秋'],
    answer: '終',
    word: words.theEnd
  },
  {
    reading: 'たいせつ',
    after: '',
    choices: ['大切', '犬切', '大刀', '天切'],
    answer: '大切',
    word: words.important
  },
  {
    reading: 'き',
    after: 'をつけます',
    choices: ['木', '元', '天', '気'],
    answer: '気',
    word: words.careful
  },
  {
    reading: 'だ',
    after: 'します',
    choices: ['山', '出', '土', '上'],
    answer: '出',
    word: words.takeOut
  },
  {
    reading: 'かいしゃ',
    after: '',
    choices: ['会仕', '今社', '社会', '会社'],
    answer: '会社',
    word: words.company
  }
];

const meaningChoice = {
  idea: b('ý, ý định', 'idea, intention'),
  see: b('nhìn, xem', 'see, look'),
  flower: b('hoa', 'flower'),
  company: b('công ty', 'company'),
  long: b('dài', 'long'),
  end: b('kết thúc, cuối', 'end'),
  spirit: b('khí, tinh thần', 'air, spirit'),
  day: b('mặt trời', 'sun'),
  letter: b('chữ', 'letter, character'),
  big: b('to, lớn', 'big'),
  cut: b('cắt', 'cut'),
  think: b('nghĩ', 'think'),
  exit: b('ra', 'go out'),
  eat: b('ăn', 'eat'),
  matter: b('việc, sự việc', 'matter, affair'),
  live: b('sống, ở', 'live, reside'),
  foot: b('chân', 'leg, foot'),
  sound: b('âm thanh', 'sound'),
  paper: b('giấy', 'paper'),
  child: b('đứa trẻ', 'child'),
  person: b('người', 'person'),
  tea: b('trà', 'tea'),
  write: b('viết', 'write'),
  make: b('làm, chế tạo', 'make'),
  strength: b('sức lực', 'strength')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '意',
    choices: [meaningChoice.sound, meaningChoice.idea, meaningChoice.think, meaningChoice.letter],
    answer: meaningChoice.idea,
    word: words.opinion
  },
  {
    kanji: '長',
    choices: [meaningChoice.big, meaningChoice.company, meaningChoice.person, meaningChoice.long],
    answer: meaningChoice.long,
    word: words.long
  },
  {
    kanji: '終',
    choices: [meaningChoice.end, meaningChoice.paper, meaningChoice.cut, meaningChoice.exit],
    answer: meaningChoice.end,
    word: words.theEnd
  },
  {
    kanji: '字',
    choices: [meaningChoice.child, meaningChoice.write, meaningChoice.letter, meaningChoice.paper],
    answer: meaningChoice.letter,
    word: words.letter
  },
  {
    kanji: '社',
    choices: [meaningChoice.matter, meaningChoice.company, meaningChoice.live, meaningChoice.day],
    answer: meaningChoice.company,
    word: words.president
  },
  {
    kanji: '切',
    choices: [meaningChoice.strength, meaningChoice.make, meaningChoice.foot, meaningChoice.cut],
    answer: meaningChoice.cut,
    word: words.cut
  },
  {
    kanji: '思',
    choices: [meaningChoice.think, meaningChoice.spirit, meaningChoice.see, meaningChoice.eat],
    answer: meaningChoice.think,
    word: words.recall
  },
  {
    kanji: '事',
    choices: [meaningChoice.write, meaningChoice.eat, meaningChoice.matter, meaningChoice.make],
    answer: meaningChoice.matter,
    word: words.work
  },
  {
    kanji: '住',
    choices: [meaningChoice.make, meaningChoice.live, meaningChoice.person, meaningChoice.exit],
    answer: meaningChoice.live,
    word: words.live
  },
  {
    kanji: '花',
    choices: [meaningChoice.tea, meaningChoice.sound, meaningChoice.big, meaningChoice.flower],
    answer: meaningChoice.flower,
    word: words.blossoms
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '意',
    hanViet: 'Ý',
    meanings: [meaningChoice.idea],
    kun: [],
    on: ['い'],
    words: [words.opinion, words.meaning]
  },
  {
    char: '見',
    hanViet: 'KIẾN',
    meanings: [meaningChoice.see],
    kun: ['み'],
    on: ['けん'],
    words: [words.opinion, words.blossoms, words.see],
    extraWords: [
      w('{見|み}せます', 'cho xem, đưa ra cho xem', 'to show'),
      w('{見|けん}{学|がく}します', 'tham quan để học hỏi', 'to visit a place to learn about it')
    ]
  },
  {
    char: '花',
    hanViet: 'HOA',
    meanings: [meaningChoice.flower],
    kun: ['はな'],
    on: [],
    words: [words.blossoms, words.flower]
  },
  {
    char: '社',
    hanViet: 'XÃ',
    meanings: [meaningChoice.company],
    kun: [],
    on: ['しゃ'],
    words: [words.president, words.company]
  },
  {
    char: '長',
    hanViet: 'TRƯỜNG, TRƯỞNG',
    meanings: [meaningChoice.long, b('người đứng đầu', 'head, chief')],
    kun: ['なが'],
    on: ['ちょう'],
    words: [words.president, words.long],
    extraWords: [w('{部|ぶ}{長|ちょう}', 'trưởng phòng', 'department manager')]
  },
  {
    char: '終',
    hanViet: 'CHUNG',
    meanings: [meaningChoice.end],
    kun: ['お'],
    on: [],
    words: [words.theEnd, words.endOfYear, words.end]
  },
  {
    char: '気',
    hanViet: 'KHÍ',
    meanings: [meaningChoice.spirit],
    kun: [],
    on: ['き'],
    words: [words.careful, words.weather],
    extraWords: [w('{病|びょう}{気|き}', 'bệnh, việc bị ốm', 'illness, being sick')]
  },
  {
    char: '日',
    hanViet: 'NHẬT',
    meanings: [meaningChoice.day, b('ngày', 'day')],
    kun: ['ひ', 'び'],
    on: ['にち', 'に'],
    words: [words.day, words.rainyDay, words.sunday, words.japan],
    extraWords: [w('{休|やす}みの{日|ひ}', 'ngày nghỉ', 'day off')]
  },
  {
    char: '字',
    hanViet: 'TỰ',
    meanings: [meaningChoice.letter],
    kun: [],
    on: ['じ'],
    words: [words.letter, words.kanji]
  },
  {
    char: '大',
    hanViet: 'ĐẠI',
    meanings: [meaningChoice.big],
    kun: ['おお'],
    on: ['たい', 'だい'],
    words: [words.important, words.importantTalk, words.big, words.university]
  },
  {
    char: '切',
    hanViet: 'THIẾT',
    meanings: [meaningChoice.cut],
    kun: ['き'],
    on: ['せつ'],
    words: [words.important, words.importantTalk, words.cut, words.kind]
  },
  {
    char: '思',
    hanViet: 'TƯ',
    meanings: [meaningChoice.think],
    kun: ['おも'],
    on: [],
    words: [words.recall, words.think]
  },
  {
    char: '出',
    hanViet: 'XUẤT',
    meanings: [meaningChoice.exit],
    kun: ['だ', 'で'],
    on: [],
    words: [words.recall, words.takeOut, words.leave],
    extraWords: [w('{出|で}かけます', 'ra ngoài, đi khỏi nhà', 'to go out, to leave home')]
  },
  {
    char: '食',
    hanViet: 'THỰC',
    meanings: [meaningChoice.eat],
    kun: ['た'],
    on: ['しょく'],
    words: [words.meal, words.eat, words.cafeteria]
  },
  {
    char: '事',
    hanViet: 'SỰ',
    meanings: [meaningChoice.matter],
    kun: ['ごと'],
    on: ['じ'],
    words: [words.meal, words.work]
  },
  {
    char: '住',
    hanViet: 'TRÚ',
    meanings: [meaningChoice.live],
    kun: ['す'],
    on: ['じゅう'],
    words: [words.live, words.living],
    extraWords: [w('{住|じゅう}{所|しょ}', 'địa chỉ', 'address')]
  },
  {
    char: '足',
    hanViet: 'TÚC',
    meanings: [meaningChoice.foot, b('đủ', 'enough')],
    kun: ['た', 'あし'],
    on: [],
    words: [words.enough, words.notEnough, words.foot]
  }
];

const unit23Content: Unit23Content<Bilingual> = {
  picture: {
    scenesCaption: b('Các từ ghép từ chữ đã biết', 'Words made of kanji you know'),
    scenes: [
      {
        id: 'opinion',
        word: '{意|い}{見|けん}',
        meaning: b('ý kiến', 'opinion')
      },
      {
        id: 'blossoms',
        word: 'お{花|はな}{見|み}',
        meaning: b('ngắm hoa anh đào', 'blossom viewing')
      },
      {
        id: 'president',
        word: '{社|しゃ}{長|ちょう}',
        meaning: b('giám đốc công ty', 'company president')
      },
      {
        id: 'careful',
        word: '{気|き}をつけます',
        meaning: b('cẩn thận', 'to be careful')
      },
      {
        id: 'meal',
        word: '{食|しょく}{事|じ}します',
        meaning: b('dùng bữa', 'to have a meal')
      },
      {
        id: 'enough',
        word: '{足|た}りません',
        meaning: b('thiếu, không đủ', 'not enough')
      }
    ],
    note: b(
      'Bài này không có chữ mới. Bạn đã biết mọi chữ ở đây, giờ gặp lại chúng trong những từ khác, có khi với cách đọc khác: 足 trong 足りません không đọc là あし. Vài từ như 社長 và お花見 đã có trong Kanji N5, đây là dịp ôn lại.',
      'There are no new kanji here. You know every one of them and now meet them in other words, sometimes with another reading: 足 in 足りません is not あし. A few words, such as 社長 and お花見, already came up in Kanji N5, so this is a chance to review them.'
    )
  },
  partA: {
    kanji: '意見花社長終気日字',
    groups: groupsA,
    tables: [tableA],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '大切思出食事住足',
    groups: groupsB,
    tables: [tableB],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '23-A',
        '23-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Chữ của bài trong từ đã biết', 'The same kanji in words you know'),
      hint: taskHint(
        'Chọn cách đọc của từ gạch chân. Mỗi chữ này đọc khác với khi nằm trong từ của bài.',
        'Choose the reading of the underlined word. Each kanji is read differently here than in the word of this unit.',
        '23-A',
        '23-B'
      ),
      questions: knownWordQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit23Content(locale: Locale): Unit23Content {
  return unitContentIn(unit23Content, locale);
}
