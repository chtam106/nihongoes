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

/** Unit 29: lost things, dirt and washing, doors that open by themselves. Written for this page only. */

export type Unit29Scene<T = string> = {
  id: 'wash' | 'drop' | 'dirty' | 'memorize';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit29Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  counterCaption: T;
  counterNote: T;
  scenesCaption: T;
  scenes: Unit29Scene<T>[];
};

export type Unit29Content<T = string> = UnitContent<T> & { picture: Unit29Picture<T> };

const words = {
  number: w('{番|ばん}{号|ごう}', 'số (điện thoại, phòng, ...)', 'number (phone, room, etc.)'),
  phoneNumber: w('{電|でん}{話|わ}{番|ばん}{号|ごう}', 'số điện thoại', 'phone number'),
  address: w('{住|じゅう}{所|しょ}', 'địa chỉ', 'address'),
  bag: w('{袋|ふくろ}', 'túi, bao (giấy, ni lông, ...)', 'bag (paper, plastic, etc.)'),
  lostThing: w('{忘|わす}れ{物|もの}', 'đồ bỏ quên', 'thing left behind'),
  forget: w('{忘|わす}れます', 'quên, để quên', 'to forget, to leave behind'),
  drop: w('{落|お}とします', 'làm rơi, đánh rơi', 'to drop, to lose'),
  getDirty: w('{汚|よご}れます', 'bị bẩn (quần áo, xe, ...)', 'to get dirty'),
  wash: w('{洗|あら}います', 'rửa, giặt', 'to wash'),
  stationWorker: w('{駅|えき}{員|いん}', 'nhân viên nhà ga', 'station employee'),
  attached: w('{付|つ}きます', 'có gắn, dính', 'to be attached, to stick'),
  memorize: w('{覚|おぼ}えます', 'ghi nhớ, học thuộc', 'to memorize'),
  lookUp: w('{調|しら}べます', 'tra cứu, tìm hiểu', 'to look up, to find out'),
  take: w('{取|と}ります', 'lấy', 'to take, to get'),
  aroundHere: w('この{辺|へん}', 'quanh đây', 'around here'),
  rightSide: w('{右|みぎ}{側|がわ}', 'phía bên phải', 'right side'),
  windowSide: w('{窓|まど}{側|がわ}', 'phía cửa sổ', 'window side'),
  open: w('{開|あ}きます', 'mở ra (cửa, cửa hàng, ...)', 'to open (by itself: a door, a shop)'),
  close: w(
    '{閉|し}まります',
    'đóng lại (cửa, cửa hàng, ...)',
    'to close (by itself: a door, a shop)'
  ),
  stop: w('{止|と}まります', 'dừng lại (xe, đồng hồ, ...)', 'to stop (a car, a clock)'),
  comeOff: w('{外|はず}れます', 'bung, tuột ra (cúc áo, ...)', 'to come off (a button)')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Số và địa chỉ', 'Numbers and addresses'),
    words: [words.number, words.phoneNumber, words.address],
    notes: [
      b(
        '番 là lượt, thứ tự (何番: số mấy), 号 là số hiệu. 番号 là dãy số dùng để gọi hoặc phân biệt: số điện thoại, số phòng.',
        '番 is a turn or place in order (何番: what number), 号 a number that names something. 番号 is a number you call or tell things apart by: a phone number, a room number.'
      ),
      b(
        '住所 là 住 (sống, Bài 17) + 所 (nơi, Bài 26), tức là nơi đang sống. Chữ 住 đọc là じゅう ở đây, đọc là す trong 住みます.',
        '住所 is 住 (live, Unit 17) + 所 (place, Unit 26): the place where you live. 住 is read じゅう here and す in 住みます.'
      )
    ]
  },
  {
    title: b('Quên và đánh rơi', 'Forgetting and dropping'),
    words: [words.forget, words.lostThing, words.drop],
    notes: [
      b(
        '忘れます có hai nghĩa: quên trong đầu (名前を忘れます) và để quên đồ. Nơi để quên đồ đi với に: 電車にかばんを忘れます.',
        '忘れます has two meanings: to forget (名前を忘れます) and to leave something behind. The place where you leave it takes に: 電車にかばんを忘れます.'
      ),
      b(
        '忘れ物 là 忘れ + 物 (đồ vật, Bài 7). Khi nói "bỏ quên đồ" thì dùng 忘れ物をします.',
        '忘れ物 is 忘れ + 物 (thing, Unit 7). To leave something behind is 忘れ物をします.'
      ),
      b(
        '落とします là làm rơi, kể cả đánh rơi dọc đường mà không biết: 駅でパスポートを落とします. Lúc này nơi chốn đi với で.',
        '落とします is to drop something, also without noticing it on the way: 駅でパスポートを落とします. Here the place takes で.'
      )
    ]
  },
  {
    title: b('Cái túi và nhân viên nhà ga', 'Bags and station employees'),
    words: [words.bag, words.stationWorker],
    notes: [
      b(
        '袋 là túi giấy, túi ni lông để đựng đồ. かばん là cặp, túi xách. ポケット là túi nhỏ may liền vào quần áo, cặp.',
        '袋 is a paper or plastic bag for putting things in. かばん is a bag you carry, such as a briefcase, and ポケット a pocket.'
      )
    ]
  },
  {
    title: b('Bẩn và rửa', 'Getting dirty and washing'),
    words: [words.getDirty, words.wash],
    notes: [
      b(
        '汚れます đi với が: 服が汚れます. Muốn nói bây giờ đang bẩn thì dùng 汚れています.',
        '汚れます takes が: 服が汚れます. To say something is dirty now, use 汚れています.'
      ),
      b(
        '洗います đi với を: 手を洗います (rửa tay), シャツを洗います (giặt áo sơ mi).',
        '洗います takes を: 手を洗います (wash your hands), シャツを洗います (wash a shirt).'
      )
    ]
  }
];

const workerTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: nhân viên, chữ 員', 'Summary: employees, 員'),
  columns: [b('Nơi làm việc', 'Workplace'), b('Người làm ở đó', 'The person')],
  rows: [
    [{ ja: '{会|かい}{社|しゃ}' }, { ja: '{会|かい}{社|しゃ}{員|いん}' }],
    [{ ja: '{銀|ぎん}{行|こう}' }, { ja: '{銀|ぎん}{行|こう}{員|いん}' }],
    [{ ja: '{駅|えき}' }, { ja: '{駅|えき}{員|いん}' }]
  ],
  notes: [
    b(
      'Nơi làm việc + 員 (いん, Bài 3) là người làm việc ở đó.',
      'The workplace + 員 (いん, Unit 3) is the person who works there.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 忘, 思 (Bài 16), 悪 (Bài 13) và 意 (Bài 20) đều có 心 (trái tim) ở dưới. Để dễ nhớ: phần trên của 忘 có nghĩa là mất, mất khỏi trái tim là quên.',
    'Easy to mix up: 忘, 思 (Unit 16), 悪 (Unit 13) and 意 (Unit 20) all have 心 (heart) at the bottom. To remember it: the top of 忘 means "lost", and what is lost from the heart is forgotten.'
  ),
  b(
    '洗 là 先 (Bài 3) thêm ba nét nước ở bên trái: rửa bằng nước. 汚 cũng có ba nét nước đó, bên phải kết thúc bằng một nét gập có móc.',
    '洗 is 先 (Unit 3) with the three water strokes on the left: you wash with water. 汚 has the same three strokes, and its right side ends in a bent stroke with a hook.'
  ),
  b(
    '落 và 花 (Bài 11) có phần trên giống nhau. Phía dưới của 落 có ba nét nước bên trái và 口 ở góc dưới bên phải.',
    '落 and 花 (Unit 11) have the same top. Below it, 落 has the three water strokes on the left and 口 in the bottom right corner.'
  ),
  b(
    '袋 và 貸 (cho mượn, Bài 11) có phần trên giống hệt nhau. Phía dưới của 貸 là 貝 (tiền), phía dưới của 袋 là 衣 (quần áo, vải).',
    '袋 and 貸 (lend, Unit 11) have exactly the same top. The bottom of 貸 is 貝 (money), that of 袋 is 衣 (clothes, cloth).'
  ),
  b(
    '番 có 田 (Bài 1) ở dưới. 号 và 兄 (Bài 19) đều có 口 ở trên, nhưng 号 có thêm một nét ngang dài ở giữa.',
    '番 has 田 (Unit 1) at the bottom. 号 and 兄 (Unit 19) both have 口 on top, but 号 has a long horizontal line in the middle.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('受付'),
      ja: 'ここにお{名|な}{前|まえ}と__{住|じゅう}{所|しょ}__と__{電|でん}{話|わ}{番|ばん}{号|ごう}__を{書|か}いてください。',
      meaning: b(
        'Anh viết tên, địa chỉ và số điện thoại vào đây giúp tôi.',
        'Please write your name, address and phone number here.'
      )
    },
    {
      speaker: man('客'),
      ja: 'すみません、ボールペンを{貸|か}していただけませんか？',
      meaning: b('Xin lỗi, chị cho tôi mượn bút bi được không?', 'Excuse me, could I borrow a pen?')
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: 'すみません。{今|いま}の{電|でん}{車|しゃ}に__{忘|わす}れ{物|もの}__をしてしまいました。',
      meaning: b(
        'Xin lỗi, tôi bỏ quên đồ trên chuyến tàu vừa chạy.',
        'Excuse me. I left something on the train that just left.'
      )
    },
    {
      speaker: man('駅員'),
      ja: 'どんな{物|もの}ですか？',
      meaning: b('Đồ như thế nào ạ?', 'What does it look like?')
    },
    {
      speaker: person('中川'),
      ja: '{青|あお}い{紙|かみ}の__{袋|ふくろ}__です。{中|なか}に{本|ほん}が{入|はい}っています。',
      meaning: b(
        'Một cái túi giấy màu xanh. Bên trong có sách.',
        "It's a blue paper bag. There are books in it."
      )
    }
  ],
  [
    {
      ja: '{駅|えき}で{財|さい}{布|ふ}を__{落|お}として__しまいました。すぐ__{駅|えき}{員|いん}__に{話|はな}しました。',
      meaning: b(
        'Tôi lỡ đánh rơi ví ở nhà ga. Tôi đã nói ngay với nhân viên nhà ga.',
        'I dropped my wallet at the station. I told a station employee right away.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '{車|くるま}が__{汚|よご}れて__いますね。',
      meaning: b('Xe của anh bẩn nhỉ.', "Your car is dirty, isn't it?")
    },
    {
      speaker: person('田中'),
      ja: 'ええ。{今日|きょう}の{午|ご}{後|ご}__{洗|あら}います__。',
      meaning: b('Vâng. Chiều nay tôi sẽ rửa.', "Yes. I'll wash it this afternoon.")
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{田|た}{中|なか}さんにもう{電|でん}{話|わ}しましたか？',
      meaning: b('Anh đã gọi điện cho anh Tanaka chưa?', 'Have you called Mr. Tanaka yet?')
    },
    {
      speaker: person('ミラー'),
      ja: 'あ、__{忘|わす}れて__いました。すぐします。',
      meaning: b('Ôi, tôi quên mất. Tôi gọi ngay đây.', "Oh, I forgot. I'll do it right away.")
    }
  ],
  [
    {
      ja: 'ホテルの{部屋|へや}の__{番|ばん}{号|ごう}__は{３０５|さんびゃくご}です。',
      meaning: b('Số phòng khách sạn là 305.', 'The hotel room number is 305.')
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Gắn, dính', 'Being attached'),
    words: [words.attached],
    notes: [
      b(
        '付きます đi với が và hay gặp ở dạng 付いています: ポケットが付いています (có túi), 顔に何か付いています (trên mặt dính thứ gì đó; 顔 đọc là かお).',
        '付きます takes が and is mostly used as 付いています: ポケットが付いています (it has a pocket), 顔に何か付いています (there is something on your face; 顔 is read かお).'
      ),
      b(
        '着きます (đến nơi, Bài 20) cũng đọc là つきます. Nhìn chữ Hán là phân biệt được.',
        '着きます (to arrive, Unit 20) is also read つきます. The kanji tells them apart.'
      )
    ]
  },
  {
    title: b('Học thuộc, tra cứu và lấy', 'Memorizing, looking up and taking'),
    words: [words.memorize, words.lookUp, words.take],
    notes: [
      b(
        '覚えます là học cho thuộc. "Đang nhớ, còn nhớ" là 覚えています, "không nhớ" là 覚えていません. Trái nghĩa là 忘れます.',
        '覚えます is to learn by heart. "I remember" is 覚えています and "I don\'t remember" 覚えていません. The opposite is 忘れます.'
      ),
      b(
        '調べます đi với を cho điều cần biết, với で cho thứ dùng để tra: 辞書で言葉を調べます (tra từ bằng từ điển; 辞書 đọc là じしょ, 言葉 đọc là ことば).',
        '調べます takes を for what you want to know and で for what you use: 辞書で言葉を調べます (to look up a word in a dictionary; 辞書 is read じしょ, 言葉 is read ことば).'
      ),
      b(
        '取ります là lấy. "Chụp ảnh" cũng đọc là とります nhưng viết bằng chữ khác: 写真を撮ります.',
        '取ります is to take or get something. Taking a photo is also とります, but with another kanji: 写真を撮ります.'
      )
    ]
  },
  {
    title: b('Quanh đây và phía bên', 'Around and on the side'),
    words: [words.aroundHere, words.rightSide, words.windowSide],
    notes: [
      b(
        '辺 (へん) đứng sau この, その, あの, どの: この辺 (quanh đây), どの辺 (khoảng chỗ nào).',
        '辺 (へん) follows この, その, あの and どの: この辺 (around here), どの辺 (whereabouts).'
      ),
      b(
        '側 (がわ) đứng ngay sau danh từ, không cần の: 右側, 左側, 窓側, 海側.',
        '側 (がわ) comes right after a noun, with no の: 右側, 左側, 窓側, 海側.'
      )
    ]
  },
  {
    title: b('Chữ đã biết: tự mở, tự đóng', 'Known kanji: opening and closing by itself'),
    words: [words.open, words.close, words.stop, words.comeOff],
    notes: [
      b(
        'Bốn từ này đi với が và không nói ai làm: ドアが開きます (cửa mở ra). Có người mở thì là ドアを開けます (Bài 20).',
        'These four take が and do not say who does it: ドアが開きます (the door opens). When someone opens it, it is ドアを開けます (Unit 20).'
      ),
      b(
        'Chữ 外 trong 外れます đọc là はず. Đứng một mình nó đọc là そと (bên ngoài, Bài 8).',
        '外 is read はず in 外れます. On its own it is そと (outside, Unit 8).'
      )
    ]
  }
];

const pairTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: ai đó làm hay tự xảy ra', 'Summary: someone does it, or it happens'),
  columns: [
    b('Nghĩa', 'Meaning'),
    b('Ai đó làm (を)', 'Someone does it (を)'),
    b('Tự xảy ra (が)', 'It happens (が)')
  ],
  rows: [
    [b('mở', 'open'), { ja: '{開|あ}けます' }, { ja: '{開|あ}きます' }],
    [b('đóng', 'close'), { ja: '{閉|し}めます' }, { ja: '{閉|し}まります' }],
    [b('dừng', 'stop'), { ja: '{止|と}めます' }, { ja: '{止|と}まります' }],
    [b('gắn', 'attach'), { ja: '{付|つ}けます' }, { ja: '{付|つ}きます' }]
  ],
  notes: [
    b(
      'Cùng một chữ Hán, chỉ phần hiragana khác nhau, nên hãy nhìn kỹ hiragana và trợ từ.',
      'The kanji is the same and only the hiragana differ, so look closely at the hiragana and the particle.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 調 và 話, 読 (Bài 9) có 言 ở bên trái. Bên phải của 調 giống phần bên trong của 週 (Bài 5).',
    'Easy to mix up: 調, 話 and 読 (Unit 9) have 言 on the left. The right side of 調 is the inside of 週 (Unit 5).'
  ),
  b(
    '覚 và 学 (Bài 3) có phần trên giống nhau, phía dưới của 覚 là 見 (Bài 9). Để dễ nhớ: vừa học vừa nhìn thì thuộc.',
    '覚 and 学 (Unit 3) have the same top, and the bottom of 覚 is 見 (Unit 9). To remember it: study and look, and you know it by heart.'
  ),
  b(
    '付 và 休 (Bài 4) có bên trái giống nhau. Bên phải của 付 giống phần dưới bên phải của 時 (Bài 4).',
    '付 and 休 (Unit 4) have the same left side. The right side of 付 is the lower right part of 時 (Unit 4).'
  ),
  b(
    '取 có 耳 (tai, Bài 24) ở bên trái, bên phải giống phần dưới của 友 (Bài 9).',
    '取 has 耳 (ear, Unit 24) on the left, and its right side is the lower part of 友 (Unit 9).'
  ),
  b(
    '辺 và 近 (Bài 8) có phần bên trái và phía dưới giống nhau. Phần còn lại của 辺 giống bên phải của 切 (Bài 11).',
    '辺 and 近 (Unit 8) share the part on the left and below. The rest of 辺 is the right side of 切 (Unit 11).'
  ),
  b(
    '側 và 利 (Bài 14) có bên phải giống nhau. Ở giữa của 側 là 貝, giống phần dưới của 買 (Bài 9).',
    '側 and 利 (Unit 14) have the same right side. The middle of 側 is 貝, like the bottom of 買 (Unit 9).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: 'ドアが__{開|あ}きません__ね。',
      meaning: b('Cửa không mở nhỉ.', "The door isn't opening.")
    },
    {
      speaker: person('トム'),
      ja: '{今日|きょう}は{日|にち}{曜|よう}{日|び}ですから、{銀|ぎん}{行|こう}は__{閉|し}まって__いますよ。',
      meaning: b(
        'Hôm nay là chủ nhật nên ngân hàng đóng cửa mà.',
        "It's Sunday today, so the bank is closed."
      )
    }
  ],
  [
    {
      ja: 'バスが__{止|と}まって__から、{立|た}ってください。',
      meaning: b(
        'Xin chờ xe buýt dừng hẳn rồi hãy đứng dậy.',
        'Please stand up after the bus has stopped.'
      )
    }
  ],
  [
    {
      speaker: person('渡辺'),
      ja: 'シャツのボタンが__{外|はず}れて__いますよ。',
      meaning: b('Cúc áo sơ mi của anh bung ra kìa.', 'Your shirt button has come undone.')
    },
    {
      speaker: person('高橋'),
      ja: 'あ、どうもありがとうございます。',
      meaning: b('Ôi, cảm ơn chị.', 'Oh, thank you.')
    }
  ],
  [
    {
      ja: 'このかばんは{小|ちい}さいポケットがたくさん__{付|つ}いて__いますから、{便|べん}{利|り}です。',
      meaning: b(
        'Cái cặp này có nhiều túi nhỏ nên tiện lắm.',
        'This bag has a lot of small pockets, so it is handy.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'この{漢|かん}{字|じ}の{読|よ}み{方|かた}を__{覚|おぼ}えて__いますか？',
      meaning: b(
        'Anh có nhớ cách đọc chữ Hán này không?',
        'Do you remember how to read this kanji?'
      )
    },
    {
      speaker: person('アレックス'),
      ja: 'いいえ。{今|いま}、{辞|じ}{書|しょ}で__{調|しら}べます__。',
      meaning: b('Không. Để tôi tra từ điển ngay.', "No. I'll look it up in the dictionary now.")
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'すみません。__この{辺|へん}__に{郵|ゆう}{便|びん}{局|きょく}がありますか？',
      meaning: b(
        'Xin lỗi, quanh đây có bưu điện không?',
        'Excuse me. Is there a post office around here?'
      )
    },
    {
      speaker: man('警官'),
      ja: 'ええ。この{道|みち}の__{右|みぎ}{側|がわ}__にあります。',
      meaning: b('Có. Nó ở bên phải con đường này.', "Yes. It's on the right side of this street.")
    }
  ],
  [
    {
      ja: '{新|しん}{幹|かん}{線|せん}では、いつも__{窓|まど}{側|がわ}__に{座|すわ}ります。',
      meaning: b(
        'Đi Shinkansen lúc nào tôi cũng ngồi phía cửa sổ.',
        'On the Shinkansen I always sit on the window side.'
      )
    }
  ],
  [
    {
      ja: 'レストランに{傘|かさ}を{忘|わす}れましたから、__{取|と}り__に{行|い}きます。',
      meaning: b(
        'Tôi để quên ô ở nhà hàng nên đi lấy.',
        "I left my umbrella at the restaurant, so I'm going to get it."
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{手|て}{紙|がみ}を{送|おく}りたいですから、（　　）を{教|おし}えてください。',
    choices: ['駅員', '住所', '忘れ物'],
    answer: '住所',
    word: words.address,
    why: b(
      'Tôi muốn gửi thư nên xin cho tôi biết địa chỉ.',
      'I want to send a letter, so please tell me your address.'
    )
  },
  {
    ja: 'かばんに{入|はい}りませんから、この（　　）に{入|い}れてください。',
    choices: ['袋', '番号', '住所'],
    answer: '袋',
    word: words.bag,
    why: b(
      'Không bỏ vừa cặp nên xin cho vào túi này.',
      "It doesn't fit in my bag, so please put it in this one."
    )
  },
  {
    ja: '{電|でん}{車|しゃ}の{時|じ}{間|かん}がわかりませんでしたから、（　　）に{聞|き}きました。',
    choices: ['番号', '袋', '駅員'],
    answer: '駅員',
    word: words.stationWorker,
    why: b(
      'Tôi không biết giờ tàu nên đã hỏi nhân viên nhà ga.',
      "I didn't know the train times, so I asked a station employee."
    )
  },
  {
    ja: 'タクシーに（　　）をしました。{赤|あか}いカメラです。',
    choices: ['忘れ物', '住所', '番号'],
    answer: '忘れ物',
    word: words.lostThing,
    why: b(
      'Tôi bỏ quên đồ trên taxi. Đó là một cái máy ảnh màu đỏ.',
      "I left something in a taxi. It's a red camera."
    )
  },
  {
    ja: '{外|そと}が{見|み}たいですから、（　　）に{座|すわ}ります。',
    choices: ['住所', '番号', '窓側'],
    answer: '窓側',
    word: words.windowSide,
    why: b(
      'Tôi muốn nhìn ra ngoài nên ngồi phía cửa sổ.',
      'I want to look outside, so I sit on the window side.'
    )
  }
];

/** The same kanji with two endings: the particle decides. */
const pairQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{朝|あさ}{１０|じゅう}{時|じ}に{店|みせ}が（　　）。',
    choices: ['開けます', '開きます'],
    answer: '開きます',
    word: words.open,
    why: b(
      'Cửa hàng mở lúc 10 giờ sáng. Trợ từ là が nên dùng 開きます.',
      'The shop opens at 10 in the morning. The particle is が, so it is 開きます.'
    )
  },
  {
    ja: '{寒|さむ}いですから、ドアを（　　）。',
    choices: ['閉めます', '閉まります'],
    answer: '閉めます',
    word: w('{閉|し}めます', 'đóng (cửa, cửa sổ, ...)', 'to close (a door, a window, ...)'),
    why: b(
      'Trời lạnh nên tôi đóng cửa. Trợ từ là を nên dùng 閉めます.',
      "It's cold, so I close the door. The particle is を, so it is 閉めます."
    )
  },
  {
    ja: '{電|でん}{池|ち}が{古|ふる}いですから、{時計|とけい}が（　　）。',
    choices: ['止まりました', '止めました'],
    answer: '止まりました',
    word: w('{止|と}まりました', 'đã dừng lại', 'stopped'),
    why: b(
      'Pin cũ nên đồng hồ đã dừng. Không ai làm nó dừng, trợ từ là が.',
      'The battery is old, so the clock stopped. Nobody stopped it, and the particle is が.'
    )
  },
  {
    ja: '{暑|あつ}いですから、{窓|まど}を（　　）。',
    choices: ['開きます', '開けます'],
    answer: '開けます',
    word: w('{開|あ}けます', 'mở (cửa, cửa sổ, ...)', 'to open (a door, a window, ...)'),
    why: b(
      'Trời nóng nên tôi mở cửa sổ. Trợ từ là を nên dùng 開けます.',
      "It's hot, so I open the window. The particle is を, so it is 開けます."
    )
  },
  {
    ja: 'このボタンを{押|お}すと、ドアが（　　）。',
    choices: ['閉めます', '閉まります'],
    answer: '閉まります',
    word: words.close,
    why: b(
      'Hễ bấm nút này thì cửa đóng lại. Trợ từ là が nên dùng 閉まります.',
      'When you press this button, the door closes. The particle is が, so it is 閉まります.'
    )
  }
];

/** The choices share a part: 先, 言, 心, 艹 or 刂. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{食|しょく}{事|じ}の{前|まえ}に、{手|て}を（　　）います。',
    choices: ['先', '汚', '洗'],
    answer: '洗',
    word: words.wash,
    why: b(
      'Tôi rửa tay trước bữa ăn. Rửa thì cần nước, nên có ba nét nước bên trái 先.',
      'I wash my hands before a meal. Washing needs water, so there are three water strokes beside 先.'
    )
  },
  {
    ja: '{新|あたら}しい{言|こと}{葉|ば}を{１０|じゅう}ぐらい（　　）えました。',
    choices: ['覚', '学', '親'],
    answer: '覚',
    word: w('{覚|おぼ}えました', 'đã học thuộc', 'memorized'),
    why: b(
      'Tôi đã học thuộc khoảng 10 từ mới. Phía dưới 覚 là 見.',
      'I memorized about 10 new words. The bottom of 覚 is 見.'
    )
  },
  {
    ja: 'インターネットでホテルを（　　）べます。',
    choices: ['話', '調', '週'],
    answer: '調',
    word: words.lookUp,
    why: b('Tôi tìm hiểu khách sạn trên Internet.', 'I look up hotels on the Internet.')
  },
  {
    ja: '{大|たい}{切|せつ}なコップを（　　）としてしまいました。',
    choices: ['花', '茶', '落'],
    answer: '落',
    word: words.drop,
    why: b('Tôi lỡ làm rơi cái cốc quý.', 'I dropped a glass that is dear to me.')
  },
  {
    ja: '{友|とも}{達|だち}の{誕|たん}{生|じょう}{日|び}を（　　）れてしまいました。',
    choices: ['忘', '思', '悪'],
    answer: '忘',
    word: words.forget,
    why: b('Tôi quên mất sinh nhật của một người bạn.', "I forgot a friend's birthday.")
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{部屋|へや}の__番号__は{何|なん}ですか？',
    meaning: b('Số phòng là bao nhiêu?', 'What is the room number?'),
    choices: ['ばんご', 'ばんごう', 'はんごう'],
    answer: 'ばんごう',
    word: words.number
  },
  {
    ja: 'スーパーの__袋__はとても{便|べん}{利|り}です。',
    meaning: b('Túi của siêu thị rất tiện.', 'Supermarket bags are very handy.'),
    choices: ['ふくろう', 'かばん', 'ふくろ'],
    answer: 'ふくろ',
    word: words.bag
  },
  {
    ja: '{白|しろ}い{服|ふく}はすぐ__汚れます__。',
    meaning: b('Quần áo trắng nhanh bẩn.', 'White clothes get dirty quickly.'),
    choices: ['よごれます', 'こわれます', 'わすれます'],
    answer: 'よごれます',
    word: words.getDirty
  },
  {
    ja: '{道|みち}で{鍵|かぎ}を__落としました__。',
    meaning: b('Tôi đánh rơi chìa khóa trên đường.', 'I dropped my key on the street.'),
    choices: ['なくしました', 'おとしました', 'おろしました'],
    answer: 'おとしました',
    word: w('{落|お}としました', 'đã đánh rơi', 'dropped')
  },
  {
    ja: '__駅員__はホームにいます。',
    meaning: b('Nhân viên nhà ga ở trên sân ga.', 'The station employee is on the platform.'),
    choices: ['えきいん', 'えきにん', 'えきじん'],
    answer: 'えきいん',
    word: words.stationWorker
  },
  {
    ja: '{上|うわ}{着|ぎ}のボタンが__外れます__。',
    meaning: b('Cúc áo khoác bung ra.', 'A jacket button comes off.'),
    choices: ['そとれます', 'こわれます', 'はずれます'],
    answer: 'はずれます',
    word: words.comeOff
  },
  {
    ja: '__この辺__は{夜|よる}も{明|あか}るいです。',
    meaning: b('Quanh đây ban đêm cũng sáng.', 'It is bright around here at night too.'),
    choices: ['このほう', 'このへん', 'このべん'],
    answer: 'このへん',
    word: words.aroundHere
  },
  {
    ja: 'シャツに{何|なに}か__付きました__。',
    meaning: b('Áo sơ mi bị dính thứ gì đó.', 'Something got on my shirt.'),
    choices: ['つきました', 'ききました', 'おきました'],
    answer: 'つきました',
    word: w('{付|つ}きました', 'đã dính vào', 'stuck, got on')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'わす',
    after: 'れます',
    choices: ['思', '忘', '悪', '意'],
    answer: '忘',
    word: words.forget
  },
  {
    reading: 'あら',
    after: 'います',
    choices: ['洗', '汚', '先', '落'],
    answer: '洗',
    word: words.wash
  },
  {
    reading: 'と',
    after: 'ります',
    choices: ['耳', '友', '付', '取'],
    answer: '取',
    word: words.take
  },
  {
    reading: 'じゅうしょ',
    after: '',
    choices: ['主所', '住書', '住所', '使所'],
    answer: '住所',
    word: words.address
  },
  {
    reading: 'みぎがわ',
    after: '',
    choices: ['左側', '右側', '右利', '石側'],
    answer: '右側',
    word: words.rightSide
  },
  {
    reading: 'しら',
    after: 'べます',
    choices: ['話', '週', '読', '調'],
    answer: '調',
    word: words.lookUp
  }
];

const meaningChoice = {
  turn: b('lượt, số thứ tự', 'turn, place in order'),
  label: b('số hiệu', 'number (that names something)'),
  bag: b('túi, bao', 'bag'),
  forget: b('quên', 'forget'),
  fall: b('rơi, đánh rơi', 'fall, drop'),
  dirty: b('bẩn', 'dirty'),
  wash: b('rửa, giặt', 'wash'),
  attach: b('gắn, dính', 'attach, stick'),
  memorize: b('ghi nhớ', 'memorize'),
  investigate: b('tra cứu, tìm hiểu', 'look up'),
  take: b('lấy', 'take'),
  area: b('quanh, vùng', 'area, surroundings'),
  side: b('phía, bên', 'side'),
  think: b('nghĩ', 'think'),
  bad: b('xấu, tệ', 'bad'),
  flower: b('hoa', 'flower'),
  before: b('trước', 'before, ahead'),
  lend: b('cho mượn', 'lend'),
  learn: b('học', 'learn'),
  talk: b('nói chuyện', 'talk'),
  friend: b('bạn bè', 'friend'),
  near: b('gần', 'near'),
  convenient: b('tiện lợi', 'convenient'),
  rest: b('nghỉ', 'rest')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '袋',
    choices: [meaningChoice.lend, meaningChoice.bag, meaningChoice.wash, meaningChoice.side],
    answer: meaningChoice.bag,
    word: words.bag
  },
  {
    kanji: '忘',
    choices: [meaningChoice.think, meaningChoice.bad, meaningChoice.memorize, meaningChoice.forget],
    answer: meaningChoice.forget,
    word: words.forget
  },
  {
    kanji: '落',
    choices: [meaningChoice.fall, meaningChoice.flower, meaningChoice.dirty, meaningChoice.take],
    answer: meaningChoice.fall,
    word: words.drop
  },
  {
    kanji: '汚',
    choices: [meaningChoice.wash, meaningChoice.before, meaningChoice.dirty, meaningChoice.near],
    answer: meaningChoice.dirty,
    word: words.getDirty
  },
  {
    kanji: '付',
    choices: [meaningChoice.rest, meaningChoice.attach, meaningChoice.take, meaningChoice.area],
    answer: meaningChoice.attach,
    word: words.attached
  },
  {
    kanji: '覚',
    choices: [
      meaningChoice.memorize,
      meaningChoice.learn,
      meaningChoice.talk,
      meaningChoice.friend
    ],
    answer: meaningChoice.memorize,
    word: words.memorize
  },
  {
    kanji: '調',
    choices: [
      meaningChoice.talk,
      meaningChoice.fall,
      meaningChoice.think,
      meaningChoice.investigate
    ],
    answer: meaningChoice.investigate,
    word: words.lookUp
  },
  {
    kanji: '取',
    choices: [meaningChoice.friend, meaningChoice.wash, meaningChoice.take, meaningChoice.bag],
    answer: meaningChoice.take,
    word: words.take
  },
  {
    kanji: '辺',
    choices: [meaningChoice.area, meaningChoice.near, meaningChoice.lend, meaningChoice.turn],
    answer: meaningChoice.area,
    word: words.aroundHere
  },
  {
    kanji: '側',
    choices: [
      meaningChoice.convenient,
      meaningChoice.attach,
      meaningChoice.side,
      meaningChoice.label
    ],
    answer: meaningChoice.side,
    word: words.rightSide
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '番',
    hanViet: 'PHIÊN',
    meanings: [meaningChoice.turn],
    kun: [],
    on: ['ばん'],
    words: [words.number, words.phoneNumber],
    extraWords: [w('{何|なん}{番|ばん}', 'số mấy', 'what number')]
  },
  {
    char: '号',
    hanViet: 'HIỆU',
    meanings: [meaningChoice.label],
    kun: [],
    on: ['ごう'],
    words: [words.number, words.phoneNumber]
  },
  {
    char: '袋',
    hanViet: 'ĐẠI',
    meanings: [meaningChoice.bag],
    kun: ['ふくろ'],
    on: [],
    words: [words.bag],
    extraWords: [w('{手|て}{袋|ぶくろ}', 'găng tay', 'gloves')],
    note: b(
      'Đứng sau một chữ khác, ふくろ đọc thành ぶくろ: 手袋 (てぶくろ).',
      'After another kanji ふくろ becomes ぶくろ: 手袋 (てぶくろ).'
    )
  },
  {
    char: '忘',
    hanViet: 'VONG',
    meanings: [meaningChoice.forget],
    kun: ['わす'],
    on: [],
    words: [words.forget, words.lostThing]
  },
  {
    char: '落',
    hanViet: 'LẠC',
    meanings: [meaningChoice.fall],
    kun: ['お'],
    on: [],
    words: [words.drop],
    extraWords: [w('{落|お}ちます', 'rơi, rụng', 'to fall')]
  },
  {
    char: '汚',
    hanViet: 'Ô',
    meanings: [meaningChoice.dirty],
    kun: ['よご', 'きたな'],
    on: [],
    words: [words.getDirty],
    extraWords: [w('{汚|きたな}い', 'bẩn, dơ', 'dirty')]
  },
  {
    char: '洗',
    hanViet: 'TẨY',
    meanings: [meaningChoice.wash],
    kun: ['あら'],
    on: [],
    words: [words.wash],
    extraWords: [w('お{手|て}{洗|あら}い', 'nhà vệ sinh', 'restroom')]
  },
  {
    char: '付',
    hanViet: 'PHỤ',
    meanings: [meaningChoice.attach],
    kun: ['つ'],
    on: [],
    words: [words.attached],
    extraWords: [w('{付|つ}けます', 'gắn, đính', 'to attach')]
  },
  {
    char: '覚',
    hanViet: 'GIÁC',
    meanings: [meaningChoice.memorize],
    kun: ['おぼ'],
    on: [],
    words: [words.memorize]
  },
  {
    char: '調',
    hanViet: 'ĐIỀU',
    meanings: [meaningChoice.investigate],
    kun: ['しら'],
    on: ['ちょう'],
    words: [words.lookUp],
    extraWords: [
      w('{調|ちょう}{子|し}', 'tình trạng (sức khỏe, máy móc)', 'condition (of health, a machine)')
    ]
  },
  {
    char: '取',
    hanViet: 'THỦ',
    meanings: [meaningChoice.take],
    kun: ['と'],
    on: [],
    words: [words.take],
    extraWords: [w('{取|と}り{替|か}えます', 'thay (pin, bóng đèn, ...)', 'to replace, to change')]
  },
  {
    char: '辺',
    hanViet: 'BIÊN',
    meanings: [meaningChoice.area],
    kun: [],
    on: ['へん'],
    words: [words.aroundHere]
  },
  {
    char: '側',
    hanViet: 'TRẮC',
    meanings: [meaningChoice.side],
    kun: ['がわ'],
    on: [],
    words: [words.rightSide, words.windowSide],
    extraWords: [
      w('{左|ひだり}{側|がわ}', 'phía bên trái', 'left side'),
      w('{南|みなみ}{側|がわ}', 'phía nam', 'south side')
    ]
  }
];

const unit29Content: Unit29Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{忘|わす}れ{物|もの}',
        meaning: b('đồ bỏ quên', 'thing left behind')
      },
      {
        word: '{番|ばん}{号|ごう}',
        meaning: b('số', 'number')
      },
      {
        word: '{袋|ふくろ}',
        meaning: b('túi', 'bag')
      },
      {
        word: '{駅|えき}{員|いん}',
        meaning: b('nhân viên nhà ga', 'station employee')
      }
    ],
    counterCaption: b('Quầy đồ bỏ quên ở nhà ga', 'The lost and found counter at a station'),
    counterNote: b(
      'Tấm biển ghi 忘れ物: đồ khách bỏ quên trên tàu được giữ ở đây. Mỗi món có một số (番号). Trên kệ có ô, mũ và một cái túi giấy (袋). Người mặc đồng phục là nhân viên nhà ga (駅員).',
      'The sign says 忘れ物: things left on the train are kept here. Each one has a number (番号). On the shelves there are an umbrella, a hat and a paper bag (袋). The person in uniform is a station employee (駅員).'
    ),
    scenesCaption: b(
      'Đánh rơi, bị bẩn, rửa và học thuộc',
      'Dropping, getting dirty, washing and memorizing'
    ),
    scenes: [
      {
        id: 'drop',
        word: '{落|お}とします',
        meaning: b('đánh rơi', 'to drop')
      },
      {
        id: 'dirty',
        word: '{汚|よご}れます',
        meaning: b('bị bẩn', 'to get dirty')
      },
      {
        id: 'wash',
        word: '{洗|あら}います',
        meaning: b('rửa', 'to wash')
      },
      {
        id: 'memorize',
        word: '{覚|おぼ}えます',
        meaning: b('học thuộc', 'to memorize')
      }
    ]
  },
  partA: {
    kanji: '番号袋忘落汚洗',
    groups: groupsA,
    tables: [workerTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '付覚調取辺側',
    groups: groupsB,
    tables: [pairTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '29-A',
        '29-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Ai đó làm hay tự xảy ra?', 'Does someone do it, or does it happen?'),
      hint: taskHint(
        'Nhìn trợ từ を hay が rồi chọn động từ đúng.',
        'Look at the particle, を or が, and choose the right verb.',
        '29-B'
      ),
      questions: pairQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống, để ý phần hiragana đứng sau.',
        'Choose the right kanji for the blank, and watch the hiragana after it.',
        '29-A',
        '29-B'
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
export function getUnit29Content(locale: Locale): Unit29Content {
  return unitContentIn(unit29Content, locale);
}
