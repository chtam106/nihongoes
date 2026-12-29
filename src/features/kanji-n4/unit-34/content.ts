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
import { person } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';

/** Unit 34: teeth and sweets, putting things together, showers and dancing, questions, turns. Written for this page only. */

export type Unit34Scene<T = string> = {
  id: 'brush' | 'shower' | 'dance';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit34Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  roomsCaption: T;
  roomsNote: T;
  scenesCaption: T;
  scenes: Unit34Scene<T>[];
};

export type Unit34Content<T = string> = UnitContent<T> & { picture: Unit34Picture<T> };

const words = {
  program: w(
    '{番|ばん}{組|ぐみ}',
    'chương trình (trên tivi, radio)',
    'program (on TV or the radio)'
  ),
  assemble: w('{組|く}み{立|た}てます', 'lắp ráp', 'to assemble, to put together'),
  furniture: w('{家|か}{具|ぐ}', 'đồ nội thất', 'furniture'),
  manual: w('{説|せつ}{明|めい}{書|しょ}', 'sách hướng dẫn', 'instruction manual'),
  diagram: w('{図|ず}', 'hình vẽ minh họa', 'diagram, figure'),
  tooth: w('{歯|は}', 'răng', 'tooth'),
  dentist: w('{歯|は}{医|い}{者|しゃ}', 'nha sĩ, phòng khám nha khoa', "dentist, dentist's office"),
  brush: w('{磨|みが}きます', 'đánh (răng), đánh bóng', 'to brush (teeth), to polish'),
  sweets: w('お{菓|か}{子|し}', 'bánh kẹo, đồ ngọt', 'sweets, snacks'),
  sweet: w('{甘|あま}い', 'ngọt', 'sweet'),
  bitter: w('{苦|にが}い', 'đắng', 'bitter'),
  shower: w('{浴|あ}びます', 'tắm (vòi sen)', 'to take (a shower)'),
  dance: w('{踊|おど}ります', 'nhảy múa', 'to dance'),
  ask: w('{質|しつ}{問|もん}します', 'hỏi, đặt câu hỏi', 'to ask a question'),
  beFound: w('{見|み}つかります', 'được tìm thấy (đồ, việc làm, ...)', 'to be found'),
  turn: w('{回|まわ}します', 'xoay, vặn', 'to turn, to rotate'),
  times: w('〜{回|かい}', 'đơn vị đếm số lần', 'counter for times'),
  next: w('{次|つぎ}に', 'tiếp theo (bước sau)', 'next (the following step)'),
  ahead: w('{先|さき}に', 'trước (làm trước, đi trước)', 'first, ahead'),
  tea: w('{茶|さ}{道|どう}', 'trà đạo', 'tea ceremony')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Hai cách đọc của 組', 'Two readings of 組'),
    words: [words.program, words.assemble],
    notes: [
      b(
        '組 đọc là ぐみ trong 番組, đọc là く trong 組み立てます. Hiragana み nằm giữa hai chữ Hán: 組み + 立てます (dựng lên).',
        '組 is read ぐみ in 番組 and く in 組み立てます. The hiragana み stands between the two kanji: 組み + 立てます (to put up).'
      )
    ]
  },
  {
    title: b(
      'Lắp đồ nội thất: từ mới với chữ đã biết',
      'Assembling furniture: new words with known kanji'
    ),
    words: [words.furniture, words.manual, words.diagram],
    notes: [
      b(
        '説明書 là 説明 (giải thích) + 書 (sách, giấy tờ). Chữ 書 cũng đọc là しょ trong 辞書 (じしょ).',
        '説明書 is 説明 (explanation) + 書 (written document). 書 is also read しょ in 辞書 (じしょ).'
      ),
      b(
        'Chữ 図 (Bài 17) đọc là ず khi đứng một mình và trong 地図, nhưng đọc là と trong 図書館.',
        '図 (Unit 17) is read ず on its own and in 地図, but と in 図書館.'
      )
    ]
  },
  {
    title: b('Răng', 'Teeth'),
    words: [words.tooth, words.dentist, words.brush],
    notes: [
      b(
        '歯医者 là 歯 (răng) + 医者 (bác sĩ, Bài 3). Từ này chỉ cả người lẫn phòng khám: 歯医者に行きます.',
        '歯医者 is 歯 (tooth) + 医者 (doctor, Unit 3). It is the person and also the place: 歯医者に行きます.'
      ),
      b(
        '磨きます đi với を: 歯を磨きます (đánh răng), くつを磨きます (đánh giày).',
        '磨きます takes を: 歯を磨きます (to brush your teeth), くつを磨きます (to polish shoes).'
      )
    ]
  },
  {
    title: b('Bánh kẹo và mùi vị', 'Sweets and tastes'),
    words: [words.sweets, words.sweet, words.bitter],
    notes: [
      b(
        'Trong お菓子, chữ 子 (Bài 7) đọc là し, không phải こ như trong 子ども.',
        'In お菓子, 子 (Unit 7) is read し, not こ as in 子ども.'
      ),
      b(
        'Phần hiragana của cả hai tính từ chỉ có い: 甘い (あまい), 苦い (にがい).',
        'Both adjectives have only い in hiragana: 甘い (あまい), 苦い (にがい).'
      )
    ]
  }
];

const tasteTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: mùi vị', 'Summary: tastes'),
  columns: [b('Từ', 'Word'), b('Nghĩa', 'Meaning'), b('Món có vị này', 'What tastes like it')],
  rows: [
    [{ ja: '{甘|あま}い' }, b('ngọt', 'sweet'), b('kem, sô cô la', 'ice cream, chocolate')],
    [{ ja: '{苦|にが}い' }, b('đắng', 'bitter'), b('cà phê đen, thuốc', 'black coffee, medicine')],
    [{ ja: '{辛|から}い' }, b('cay', 'hot, spicy'), b('ớt, cà ri', 'chili peppers, curry')]
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 組, 終 (Bài 16) và 紙 (Bài 10) có bên trái giống nhau. Bên phải của 組 trông như chữ 目 (Bài 15) có nét dưới cùng kéo dài ra hai bên.',
    'Easy to mix up: 組, 終 (Unit 16) and 紙 (Unit 10) have the same left side. The right side of 組 looks like 目 (Unit 15) with a long bottom line.'
  ),
  b(
    '苦 là chữ 古 (Bài 6) thêm 艹 ở trên. 菓, 荷 (Bài 33) và 花 (Bài 11) cũng có 艹.',
    '苦 is 古 (Unit 6) with 艹 on top. 菓, 荷 (Unit 33) and 花 (Unit 11) have 艹 too.'
  ),
  b(
    'Dưới 艹 của 菓 trông như chữ 田 đặt trên chữ 木 (Bài 1): quả ở trên cây.',
    'Under its 艹, 菓 looks like 田 on top of 木 (Unit 1): fruit on a tree.'
  ),
  b(
    '甘 và 曲 (Bài 33) đều có hai nét dọc nhô lên. 曲 có khung bao quanh, 甘 thì không.',
    '甘 and 曲 (Unit 33) both have two vertical lines that stick out at the top. 曲 has a frame around them, 甘 has none.'
  ),
  b(
    '歯: phần trên là 止 (Bài 12), phần dưới như những chiếc răng nằm trong miệng.',
    '歯: the top is 止 (Unit 12), and the bottom looks like teeth in an open mouth.'
  ),
  b(
    '磨 có khung giống 度 (Bài 17) và 席 (Bài 33). Bên trong là hai chữ 木 và chữ 石 (hòn đá). Để dễ nhớ: mài đồ vật trên hòn đá.',
    '磨 has the frame of 度 (Unit 17) and 席 (Unit 33). Inside are two 木 and 石 (stone). To remember it: things are polished on a stone.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('渡辺'),
      ja: 'この{本|ほん}{棚|だな}は{自|じ}{分|ぶん}で__{組|く}み{立|た}てた__んですか？',
      meaning: b('Cái giá sách này anh tự lắp à?', 'Did you put this bookshelf together yourself?')
    },
    {
      speaker: person('高橋'),
      ja: 'ええ。__{説|せつ}{明|めい}{書|しょ}__の__{図|ず}__を{見|み}ながら{作|つく}りました。',
      meaning: b(
        'Vâng. Tôi vừa xem hình trong sách hướng dẫn vừa làm.',
        'Yes. I looked at the diagrams in the manual as I made it.'
      )
    }
  ],
  [
    {
      ja: 'デパートへ{新|あたら}しい__{家|か}{具|ぐ}__を{見|み}に{行|い}こうと{思|おも}っています。',
      meaning: b(
        'Tôi định đi cửa hàng bách hóa xem đồ nội thất mới.',
        "I'm thinking of going to a department store to look at new furniture."
      )
    }
  ],
  [
    {
      ja: '__お{菓|か}{子|し}__を{食|た}べたあとで、__{歯|は}__を__{磨|みが}きなさい__。',
      meaning: b('Ăn bánh kẹo xong thì đánh răng đi.', 'Brush your teeth after you eat sweets.')
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '__{苦|にが}い__コーヒーが{好|す}きですか？',
      meaning: b('Anh có thích cà phê đắng không?', 'Do you like bitter coffee?')
    },
    {
      speaker: person('アレックス'),
      ja: 'はい。でも、いつも__{甘|あま}い__ケーキといっしょに{飲|の}みます。',
      meaning: b(
        'Có. Nhưng tôi luôn uống cùng với bánh kem ngọt.',
        'Yes. But I always have it with sweet cake.'
      )
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: 'きのうから__{歯|は}__が{痛|いた}いんです。',
      meaning: b('Tôi bị đau răng từ hôm qua.', 'I have had a toothache since yesterday.')
    },
    {
      speaker: person('鈴木'),
      ja: '{早|はや}く__{歯|は}{医|い}{者|しゃ}__に{行|い}ったほうがいいですよ。',
      meaning: b('Chị nên đi nha sĩ sớm đi.', 'You should go to the dentist soon.')
    }
  ],
  [
    {
      ja: '{日|にち}{曜|よう}{日|び}の{朝|あさ}は、いつも{料|りょう}{理|り}の__{番|ばん}{組|ぐみ}__を{見|み}ています。',
      meaning: b(
        'Sáng chủ nhật nào tôi cũng xem chương trình nấu ăn.',
        'I always watch a cooking program on Sunday mornings.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Tắm và nhảy múa', 'Showers and dancing'),
    words: [words.shower, words.dance],
    notes: [
      b(
        'Tắm vòi sen là シャワーを浴びます, còn tắm bồn là おふろに入ります.',
        'You シャワーを浴びます (take a shower), but おふろに入ります (take a bath).'
      )
    ]
  },
  {
    title: b('Hỏi và tìm thấy', 'Asking and finding'),
    words: [words.ask, words.beFound],
    notes: [
      b(
        'Người được hỏi đi với に: 先生に質問します. 質問 đứng một mình là danh từ (câu hỏi): 質問があります.',
        'The person you ask takes に: 先生に質問します. 質問 alone is a noun (question): 質問があります.'
      ),
      b(
        'Vật tìm thấy đi với が khi dùng 見つかります, đi với を khi dùng 見つけます: かぎが見つかります, かぎを見つけます.',
        'What is found takes が with 見つかります and を with 見つけます: かぎが見つかります (the key is found), かぎを見つけます (I find the key).'
      )
    ]
  },
  {
    title: b('Xoay và số lần', 'Turning and counting times'),
    words: [words.turn, words.times],
    notes: [
      b(
        'Sau con số, 回 đọc là かい (lần). Trước します nó đọc là まわ (xoay). Xoay hai lần là ２回回します: chữ 回 thứ nhất là かい, chữ thứ hai là まわ.',
        'After a number 回 is read かい (times). Before します it is まわ (to turn). "To turn twice" is ２回回します: the first 回 is かい, the second is まわ.'
      )
    ]
  },
  {
    title: b('Trước và sau', 'First and next'),
    words: [words.next, words.ahead],
    notes: [
      b(
        '次に dùng khi kể các bước theo thứ tự. 先に là làm trước người khác hoặc trước việc khác. Chữ 先 (Bài 3) đọc là せん trong 先生, đọc là さき trong 先に.',
        '次に gives the next step in order. 先に is before someone or something else. 先 (Unit 3) is せん in 先生 and さき in 先に.'
      )
    ]
  },
  {
    title: b('Trà đạo', 'The tea ceremony'),
    words: [words.tea],
    notes: [
      b(
        'Chữ 茶 (Bài 10) đọc là さ trong 茶道, đọc là ちゃ trong お茶. 道 (con đường) ở đây đọc là どう. Cái bát uống trà là お茶碗 (おちゃわん).',
        '茶 (Unit 10) is read さ in 茶道 and ちゃ in お茶. 道 (way) is read どう here. The tea bowl is お茶碗 (おちゃわん).'
      )
    ]
  }
];

const timesTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: đếm số lần với 回', 'Summary: counting times with 回'),
  columns: [b('Số lần', 'How many'), b('Cách nói', 'How to say it')],
  rows: [
    [b('1 lần', 'once'), { ja: '{１回|いっかい}' }],
    [b('2 lần', 'twice'), { ja: '{２|に}{回|かい}' }],
    [b('3 lần', 'three times'), { ja: '{３|さん}{回|かい}' }],
    [b('6 lần', 'six times'), { ja: '{６回|ろっかい}' }],
    [b('8 lần', 'eight times'), { ja: '{８回|はっかい}' }],
    [b('10 lần', 'ten times'), { ja: '{１０回|じゅっかい}' }],
    [b('mấy lần', 'how many times'), { ja: '{何|なん}{回|かい}' }]
  ],
  notes: [
    b(
      'Có âm ngắt trước かい ở 1, 6, 8 và 10. Đừng nhầm 3 lần (さんかい) với tầng 3 (さんがい).',
      "There is a short stop before かい in 1, 6, 8 and 10. Don't mix up three times (さんかい) and the third floor (さんがい)."
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 踊 và 通 (Bài 28) có một phần giống nhau. 踊 có 足 (cái chân, Bài 15) ở bên trái: nhảy múa bằng chân.',
    'Easy to mix up: 踊 and 通 (Unit 28) share a part. 踊 has 足 (foot, Unit 15) on the left: you dance with your feet.'
  ),
  b(
    '浴 và 洗 (Bài 29) đều có 氵 (nước) ở bên trái. Bên phải của 浴 kết thúc bằng 口, bên phải của 洗 là 先.',
    '浴 and 洗 (Unit 29) both have 氵 (water) on the left. The right side of 浴 ends with 口, the right side of 洗 is 先.'
  ),
  b(
    '質, 買 (Bài 9) và 貸 (Bài 11) có phần dưới giống nhau. Phần trên của 質 là hai phần giống nhau đứng cạnh nhau, giống bên phải của 所 (Bài 26).',
    '質, 買 (Unit 9) and 貸 (Unit 11) have the same bottom. The top of 質 is the right side of 所 (Unit 26), written twice.'
  ),
  b(
    '次, 飲 (Bài 7) và 歌 (Bài 20) có bên phải giống nhau. Bên trái của 次 chỉ có hai nét, giống bên trái của 冷 (Bài 32).',
    '次, 飲 (Unit 7) and 歌 (Unit 20) have the same right side. The left of 次 has only two strokes, like the left of 冷 (Unit 32).'
  ),
  b(
    '回 và 図 (Bài 17), 国 (Bài 3) đều có khung kín bao ngoài. Bên trong 回 là một chữ 口 nhỏ.',
    '回, 図 (Unit 17) and 国 (Unit 3) all have a closed frame. Inside 回 there is a small 口.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{運|うん}{動|どう}したあとで、シャワーを__{浴|あ}びます__。',
      meaning: b('Tập thể dục xong tôi tắm vòi sen.', 'I take a shower after I exercise.')
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: 'すみません。ちょっと__{質|しつ}{問|もん}して__もいいですか？',
      meaning: b('Xin lỗi thầy, em hỏi một chút được không ạ?', 'Excuse me, may I ask a question?')
    },
    {
      speaker: person('山田'),
      ja: 'はい、どうぞ。',
      meaning: b('Ừ, em cứ hỏi đi.', 'Yes, go ahead.')
    }
  ],
  [
    {
      ja: 'まず、{先|せん}{生|せい}が__{踊|おど}ります__。__{次|つぎ}に__、{先|せん}{生|せい}がしたとおりに、みんなで__{踊|おど}ります__。',
      meaning: b(
        'Đầu tiên thầy nhảy. Tiếp theo, mọi người cùng nhảy đúng như thầy đã làm.',
        'First the teacher dances. Next, everyone dances just as the teacher did.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'かぎは__{見|み}つかりました__か？',
      meaning: b('Bạn tìm thấy chìa khóa chưa?', 'Did you find your key?')
    },
    {
      speaker: person('トム'),
      ja: 'いいえ。かばんの{中|なか}を__{３|さん}{回|かい}__{見|み}ましたが、ありませんでした。',
      meaning: b(
        'Chưa. Tôi đã xem trong cặp ba lần mà không có.',
        "No. I looked in my bag three times, but it wasn't there."
      )
    }
  ],
  [
    {
      ja: '__{茶|さ}{道|どう}__では、お{茶|ちゃ}を{飲|の}むまえに、お{茶|ちゃ}{碗|わん}を{手|て}で__{回|まわ}します__。',
      meaning: b(
        'Trong trà đạo, trước khi uống trà, người ta dùng tay xoay bát trà.',
        'In the tea ceremony, you turn the bowl with your hands before you drink the tea.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{昼|ひる}ごはんを{食|た}べに{行|い}きませんか？',
      meaning: b('Đi ăn trưa không anh?', 'Shall we go and have lunch?')
    },
    {
      speaker: person('ミラー'),
      ja: 'すみません、まだ{仕|し}{事|ごと}があるんです。__{先|さき}に__{行|い}ってください。',
      meaning: b(
        'Xin lỗi, tôi vẫn còn việc. Chị cứ đi trước nhé.',
        'Sorry, I still have work to do. Please go ahead.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{引|ひ}っ{越|こ}しをしますから、ベッドやテーブルなどの（　　）を{買|か}います。',
    choices: ['番組', '家具', 'お菓子'],
    answer: '家具',
    word: words.furniture,
    why: b(
      'Vì chuyển nhà nên tôi mua đồ nội thất như giường và bàn.',
      "I'm moving, so I'm buying furniture such as a bed and a table."
    )
  },
  {
    ja: 'カメラの{使|つか}い{方|かた}がわかりませんから、（　　）を{読|よ}みます。',
    choices: ['説明書', '番組', '歯医者'],
    answer: '説明書',
    word: words.manual,
    why: b(
      'Tôi không biết cách dùng máy ảnh nên đọc sách hướng dẫn.',
      "I don't know how to use the camera, so I read the manual."
    )
  },
  {
    ja: 'この{薬|くすり}は（　　）ですから、{子|こ}どもが{飲|の}みません。',
    choices: ['甘い', '短い', '苦い'],
    answer: '苦い',
    word: words.bitter,
    why: b(
      'Thuốc này đắng nên bọn trẻ không uống.',
      "This medicine is bitter, so children won't take it."
    )
  },
  {
    ja: 'この{写|しゃ}{真|しん}のとおりに、いすを（　　）ください。',
    choices: ['組み立てて', '踊って', '浴びて'],
    answer: '組み立てて',
    word: w(
      '{組|く}み{立|た}てて',
      'lắp ráp (dạng て của 組み立てます)',
      'put together (て form of 組み立てます)'
    ),
    why: b(
      'Hãy lắp cái ghế đúng như bức ảnh này.',
      'Please put the chair together as in this photo.'
    )
  },
  {
    ja: 'わからなかったら、{先|せん}{生|せい}に（　　）してください。',
    choices: ['食事', '質問', '出席'],
    answer: '質問',
    word: words.ask,
    why: b('Nếu không hiểu thì hãy hỏi thầy.', "If you don't understand, please ask the teacher.")
  },
  {
    ja: 'さいふが（　　）ました。いすの{下|した}にありました。',
    choices: ['見つけ', '見つかり', '回し'],
    answer: '見つかり',
    word: words.beFound,
    why: b(
      'Tôi đã tìm thấy ví rồi. Nó ở dưới ghế. Có が nên dùng 見つかります.',
      'My wallet was found. It was under the chair. With が it is 見つかります.'
    )
  }
];

const readingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{母|はは}は__茶道__の{先|せん}{生|せい}です。',
    choices: ['ちゃみち', 'さみち', 'さどう'],
    answer: 'さどう',
    word: words.tea,
    why: b('Mẹ tôi là cô giáo dạy trà đạo.', 'My mother teaches the tea ceremony.')
  },
  {
    ja: '{駅|えき}で{町|まち}の__地図__をもらいました。',
    choices: ['ちず', 'ちと', 'じと'],
    answer: 'ちず',
    word: w('{地|ち}{図|ず}', 'bản đồ', 'map'),
    why: b('Tôi đã lấy bản đồ thị trấn ở nhà ga.', 'I got a map of the town at the station.')
  },
  {
    ja: 'この{薬|くすり}は{１日|いちにち}に__３回__{飲|の}んでください。',
    choices: ['さんがい', 'さんかい', 'さんまわ'],
    answer: 'さんかい',
    word: w('{３|さん}{回|かい}', '3 lần', 'three times'),
    why: b('Thuốc này uống ngày 3 lần nhé.', 'Please take this medicine three times a day.')
  },
  {
    ja: 'すみません。__先に__{帰|かえ}ります。',
    choices: ['せんに', 'まえに', 'さきに'],
    answer: 'さきに',
    word: words.ahead,
    why: b('Xin lỗi, tôi về trước nhé.', "Sorry, I'm going home before you.")
  },
  {
    ja: '{父|ちち}は{動|どう}{物|ぶつ}の__番組__が{好|す}きです。',
    choices: ['ばんぐみ', 'ばんごう', 'ばんくみ'],
    answer: 'ばんぐみ',
    word: words.program,
    why: b('Bố tôi thích chương trình về động vật.', 'My father likes programs about animals.')
  }
];

/** The choices share a part: 甬, 欠, 貝, 氵, or two lines that stick out. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{彼|かれ}は{毎|まい}{晩|ばん}シャワーを（　　）びます。',
    choices: ['洗', '浴', '海'],
    answer: '浴',
    word: words.shower,
    why: b('Mỗi tối anh ấy tắm vòi sen.', 'He takes a shower every night.')
  },
  {
    ja: '{夏|なつ}のお{祭|まつ}りで、みんなで（　　）ります。',
    choices: ['足', '通', '踊'],
    answer: '踊',
    word: words.dance,
    why: b(
      'Ở lễ hội mùa hè, mọi người cùng nhảy múa.',
      'Everyone dances together at the summer festival.'
    )
  },
  {
    ja: '（　　）の{駅|えき}で{降|お}ります。',
    choices: ['次', '歌', '飲'],
    answer: '次',
    word: w('{次|つぎ}の', 'tiếp theo (đứng trước danh từ)', 'next (before a noun)'),
    why: b('Tôi xuống ở ga tiếp theo.', 'I get off at the next station.')
  },
  {
    ja: '{砂|さ}{糖|とう}をたくさん{入|い}れましたから、（　　）いです。',
    choices: ['曲', '甘', '古'],
    answer: '甘',
    word: words.sweet,
    why: b('Tôi cho nhiều đường nên ngọt.', "I put in a lot of sugar, so it's sweet.")
  },
  {
    ja: '{何|なに}か（　　）{問|もん}がありますか？',
    choices: ['貸', '買', '質'],
    answer: '質',
    word: w('{質|しつ}{問|もん}', 'câu hỏi', 'question'),
    why: b('Có câu hỏi gì không?', 'Do you have any questions?')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{今日|きょう}の{午|ご}{後|ご}、__歯医者__に{行|い}きます。',
    meaning: b('Chiều nay tôi đi nha sĩ.', "I'm going to the dentist this afternoon."),
    choices: ['しいしゃ', 'はいしゃ', 'はいいしゃ'],
    answer: 'はいしゃ',
    word: words.dentist
  },
  {
    ja: 'お{土産|みやげ}に__お菓子__をもらいました。',
    meaning: b('Tôi được tặng quà là bánh kẹo.', 'I was given some sweets as a souvenir.'),
    choices: ['おかこ', 'おがし', 'おかし'],
    answer: 'おかし',
    word: words.sweets
  },
  {
    ja: '{出|で}かけるまえに、くつを__磨きます__。',
    meaning: b('Trước khi ra ngoài tôi đánh giày.', 'I polish my shoes before I go out.'),
    choices: ['みがきます', 'はたらきます', 'かがみます'],
    answer: 'みがきます',
    word: words.brush
  },
  {
    ja: '{朝|あさ}、シャワーを__浴びました__。',
    meaning: b('Buổi sáng tôi đã tắm vòi sen.', 'I took a shower in the morning.'),
    choices: ['よびました', 'あびました', 'あそびました'],
    answer: 'あびました',
    word: w('{浴|あ}びました', 'đã tắm (vòi sen)', 'took (a shower)')
  },
  {
    ja: '{友|とも}{達|だち}と{朝|あさ}まで__踊りました__。',
    meaning: b('Tôi đã nhảy với bạn bè đến sáng.', 'I danced with my friends until morning.'),
    choices: ['のぼりました', 'もどりました', 'おどりました'],
    answer: 'おどりました',
    word: w('{踊|おど}りました', 'đã nhảy múa', 'danced')
  },
  {
    ja: '{駅|えき}{員|いん}に__質問します__。',
    meaning: b('Tôi hỏi nhân viên nhà ga.', 'I ask a station employee a question.'),
    choices: ['しつもんします', 'しちもんします', 'しけんします'],
    answer: 'しつもんします',
    word: words.ask
  },
  {
    ja: 'かぎを{左|ひだり}へ__回します__。',
    meaning: b('Tôi vặn chìa khóa sang trái.', 'I turn the key to the left.'),
    choices: ['かえします', 'まわします', 'もどします'],
    answer: 'まわします',
    word: words.turn
  },
  {
    ja: 'この{店|みせ}の__家具__は{高|たか}いです。',
    meaning: b('Đồ nội thất ở cửa hàng này đắt.', 'The furniture at this store is expensive.'),
    choices: ['いえぐ', 'かく', 'かぐ'],
    answer: 'かぐ',
    word: words.furniture
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'にが',
    after: 'い',
    choices: ['古', '菓', '苦', '花'],
    answer: '苦',
    word: words.bitter
  },
  {
    reading: 'く',
    after: 'み{立|た}てます',
    choices: ['組', '終', '紙', '練'],
    answer: '組',
    word: words.assemble
  },
  {
    reading: 'つぎ',
    after: 'に',
    choices: ['冷', '次', '歌', '飲'],
    answer: '次',
    word: words.next
  },
  {
    reading: 'あま',
    after: 'い',
    choices: ['世', '苦', '曲', '甘'],
    answer: '甘',
    word: words.sweet
  },
  {
    reading: 'せつめいしょ',
    after: '',
    choices: ['説明所', '説明書', '読明書', '説朝書'],
    answer: '説明書',
    word: words.manual
  },
  {
    reading: 'み',
    after: 'つかります',
    choices: ['見', '買', '目', '自'],
    answer: '見',
    word: words.beFound
  }
];

const meaningChoice = {
  group: b('nhóm, ghép lại', 'group, to put together'),
  tooth: b('răng', 'tooth'),
  sweets: b('bánh kẹo', 'sweets'),
  sweet: b('ngọt', 'sweet'),
  bitter: b('đắng, khổ', 'bitter, painful'),
  polish: b('mài, đánh bóng', 'to polish'),
  bathe: b('tắm', 'to bathe'),
  dance: b('nhảy múa', 'to dance'),
  quality: b('chất lượng, bản chất', 'quality, nature'),
  turn: b('xoay, lần', 'to turn; time (count)'),
  next: b('tiếp theo', 'next'),
  stop: b('dừng', 'to stop'),
  end: b('kết thúc', 'to end'),
  paper: b('giấy', 'paper'),
  old: b('cũ', 'old'),
  flower: b('hoa', 'flower'),
  bend: b('cong, rẽ', 'to bend, to turn a corner'),
  seat: b('chỗ ngồi', 'seat'),
  wash: b('rửa, giặt', 'to wash'),
  sea: b('biển', 'sea'),
  pass: b('đi qua, đi lại đều đặn', 'to pass, to commute'),
  foot: b('chân', 'foot, leg'),
  buy: b('mua', 'to buy'),
  lend: b('cho mượn', 'to lend'),
  country: b('đất nước', 'country'),
  mouth: b('miệng', 'mouth'),
  drink: b('uống', 'to drink'),
  song: b('bài hát, hát', 'song, sing')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '組',
    choices: [meaningChoice.end, meaningChoice.group, meaningChoice.paper, meaningChoice.sweet],
    answer: meaningChoice.group,
    word: words.assemble
  },
  {
    kanji: '歯',
    choices: [meaningChoice.stop, meaningChoice.foot, meaningChoice.mouth, meaningChoice.tooth],
    answer: meaningChoice.tooth,
    word: words.tooth
  },
  {
    kanji: '菓',
    choices: [
      meaningChoice.sweets,
      meaningChoice.flower,
      meaningChoice.bitter,
      meaningChoice.tooth
    ],
    answer: meaningChoice.sweets,
    word: words.sweets
  },
  {
    kanji: '甘',
    choices: [meaningChoice.bend, meaningChoice.bitter, meaningChoice.sweet, meaningChoice.old],
    answer: meaningChoice.sweet,
    word: words.sweet
  },
  {
    kanji: '苦',
    choices: [meaningChoice.old, meaningChoice.bitter, meaningChoice.flower, meaningChoice.sweets],
    answer: meaningChoice.bitter,
    word: words.bitter
  },
  {
    kanji: '磨',
    choices: [meaningChoice.polish, meaningChoice.seat, meaningChoice.bathe, meaningChoice.turn],
    answer: meaningChoice.polish,
    word: words.brush
  },
  {
    kanji: '浴',
    choices: [meaningChoice.wash, meaningChoice.sea, meaningChoice.dance, meaningChoice.bathe],
    answer: meaningChoice.bathe,
    word: words.shower
  },
  {
    kanji: '踊',
    choices: [meaningChoice.pass, meaningChoice.dance, meaningChoice.foot, meaningChoice.polish],
    answer: meaningChoice.dance,
    word: words.dance
  },
  {
    kanji: '質',
    choices: [meaningChoice.buy, meaningChoice.lend, meaningChoice.quality, meaningChoice.next],
    answer: meaningChoice.quality,
    word: words.ask
  },
  {
    kanji: '回',
    choices: [meaningChoice.turn, meaningChoice.country, meaningChoice.mouth, meaningChoice.group],
    answer: meaningChoice.turn,
    word: words.turn
  },
  {
    kanji: '次',
    choices: [meaningChoice.drink, meaningChoice.song, meaningChoice.next, meaningChoice.quality],
    answer: meaningChoice.next,
    word: words.next
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '組',
    hanViet: 'TỔ',
    meanings: [meaningChoice.group],
    kun: ['く', 'ぐみ'],
    on: [],
    words: [words.program, words.assemble]
  },
  {
    char: '歯',
    hanViet: 'XỈ',
    meanings: [meaningChoice.tooth],
    kun: ['は'],
    on: [],
    words: [words.tooth, words.dentist],
    extraWords: [w('{虫|むし}{歯|ば}', 'răng sâu', 'cavity, decayed tooth')],
    note: b('Trong 虫歯, は đọc thành ば.', 'In 虫歯, は becomes ば.')
  },
  {
    char: '菓',
    hanViet: 'QUẢ',
    meanings: [meaningChoice.sweets],
    kun: [],
    on: ['か'],
    words: [words.sweets]
  },
  {
    char: '甘',
    hanViet: 'CAM',
    meanings: [meaningChoice.sweet],
    kun: ['あま'],
    on: [],
    words: [words.sweet]
  },
  {
    char: '苦',
    hanViet: 'KHỔ',
    meanings: [meaningChoice.bitter],
    kun: ['にが', 'くる'],
    on: [],
    words: [words.bitter],
    extraWords: [w('{苦|くる}しい', 'khổ sở, khó chịu', 'painful, hard to bear')]
  },
  {
    char: '磨',
    hanViet: 'MA',
    meanings: [meaningChoice.polish],
    kun: ['みが'],
    on: [],
    words: [words.brush],
    extraWords: [w('{歯|は}{磨|みが}き', 'việc đánh răng', "brushing one's teeth")]
  },
  {
    char: '浴',
    hanViet: 'DỤC',
    meanings: [meaningChoice.bathe],
    kun: ['あ'],
    on: [],
    words: [words.shower]
  },
  {
    char: '踊',
    hanViet: 'DŨNG',
    meanings: [meaningChoice.dance],
    kun: ['おど'],
    on: [],
    words: [words.dance],
    extraWords: [w('{踊|おど}り', 'điệu nhảy, điệu múa', 'dance')]
  },
  {
    char: '質',
    hanViet: 'CHẤT',
    meanings: [meaningChoice.quality],
    kun: [],
    on: ['しつ'],
    words: [words.ask],
    extraWords: [w('{品|ひん}{質|しつ}', 'chất lượng sản phẩm', 'quality (of a product)')]
  },
  {
    char: '回',
    hanViet: 'HỒI',
    meanings: [meaningChoice.turn],
    kun: ['まわ'],
    on: ['かい'],
    words: [words.turn, words.times],
    extraWords: [
      w('{今|こん}{回|かい}', 'lần này', 'this time'),
      w('{回|まわ}り{道|みち}', 'đường vòng', 'detour')
    ]
  },
  {
    char: '次',
    hanViet: 'THỨ',
    meanings: [meaningChoice.next],
    kun: ['つぎ'],
    on: ['じ'],
    words: [words.next],
    extraWords: [w('{次|じ}{回|かい}', 'lần sau', 'next time')]
  }
];

const unit34Content: Unit34Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{家|か}{具|ぐ}',
        meaning: b('đồ nội thất', 'furniture')
      },
      {
        word: '{図|ず}',
        meaning: b('hình vẽ minh họa', 'diagram')
      },
      {
        word: '{説|せつ}{明|めい}{書|しょ}',
        meaning: b('sách hướng dẫn', 'instruction manual')
      },
      {
        word: '{茶|さ}{道|どう}',
        meaning: b('trà đạo', 'tea ceremony')
      },
      {
        word: 'お{菓|か}{子|し}',
        meaning: b('bánh kẹo', 'sweets')
      }
    ],
    roomsCaption: b('Lắp đồ nội thất và trà đạo', 'Assembling furniture and the tea ceremony'),
    roomsNote: b(
      'Bên trái, một người đang lắp đồ nội thất (家具) theo hình (図) trong sách hướng dẫn (説明書). Bên phải là trà đạo (茶道): ăn bánh ngọt (お菓子), xoay bát trà rồi uống.',
      'On the left someone puts furniture (家具) together, following the diagram (図) in the manual (説明書). On the right is a tea ceremony (茶道): you eat a sweet (お菓子), turn the bowl and drink.'
    ),
    scenesCaption: b(
      'Đánh răng, tắm vòi sen và nhảy múa',
      'Brushing teeth, taking a shower and dancing'
    ),
    scenes: [
      {
        id: 'brush',
        word: '{磨|みが}きます',
        meaning: b('đánh (răng)', 'to brush (teeth)')
      },
      {
        id: 'shower',
        word: '{浴|あ}びます',
        meaning: b('tắm (vòi sen)', 'to take (a shower)')
      },
      {
        id: 'dance',
        word: '{踊|おど}ります',
        meaning: b('nhảy múa', 'to dance')
      }
    ]
  },
  partA: {
    kanji: '組歯菓甘苦磨',
    groups: groupsA,
    tables: [tasteTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '浴踊質回次',
    groups: groupsB,
    tables: [timesTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu, để ý trợ từ đứng trước chỗ trống.',
        'Choose the word that fits the sentence, and watch the particle before the blank.',
        '34-A',
        '34-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Từ này đọc thế nào?', 'How do you read it?'),
      hint: taskHint(
        'Chữ quen nhưng cách đọc thay đổi theo từ.',
        'You know the kanji, but the reading changes with the word.',
        '34-A',
        '34-B'
      ),
      questions: readingQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '34-A',
        '34-B'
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
export function getUnit34Content(locale: Locale): Unit34Content {
  return unitContentIn(unit34Content, locale);
}
