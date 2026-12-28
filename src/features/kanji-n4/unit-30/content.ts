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

/** Unit 30: where things go in a room, tidying up, studying and booking ahead. Written for this page only. */

export type Unit30Scene<T = string> = {
  id: 'tidy' | 'lineUp' | 'book' | 'contact';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit30Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  roomCaption: T;
  roomNote: T;
  scenesCaption: T;
  scenes: Unit30Scene<T>[];
};

export type Unit30Content<T = string> = UnitContent<T> & { picture: Unit30Picture<T> };

const words = {
  plate: w('お{皿|さら}', 'cái đĩa (đựng thức ăn)', 'plate'),
  corner: w('{隅|すみ}', 'góc (phòng, ngăn kéo, ...)', 'corner (of a room, a drawer)'),
  desk: w('{机|つくえ}', 'bàn học, bàn làm việc', 'desk'),
  drawer: w('{引|ひ}き{出|だ}し', 'ngăn kéo', 'drawer'),
  box: w('{箱|はこ}', 'hộp, thùng', 'box'),
  trashCan: w('ごみ{箱|ばこ}', 'thùng rác', 'trash can'),
  put: w('{置|お}きます', 'đặt, để', 'to put, to place'),
  originalPlace: w('{元|もと}の{所|ところ}', 'chỗ cũ, vị trí ban đầu', 'original place'),
  doll: w('{人|にん}{形|ぎょう}', 'búp bê', 'doll'),
  middle: w('{真|ま}ん{中|なか}', 'chính giữa', 'the very middle'),
  tidy: w('{片|かた}づけます', 'dọn gọn, cất gọn', 'to tidy up, to put away'),
  review: w('{復|ふく}{習|しゅう}します', 'ôn tập', 'to review (a lesson)'),
  prepare: w(
    '{予|よ}{習|しゅう}します',
    'chuẩn bị bài (trước giờ học)',
    'to prepare (for a lesson)'
  ),
  book: w('{予|よ}{約|やく}します', 'đặt trước (phòng, vé, ...)', 'to book, to reserve'),
  lineUp: w('{並|なら}べます', 'bày ra, xếp (thành hàng)', 'to line up, to arrange'),
  contact: w('{連|れん}{絡|らく}します', 'liên lạc', 'to contact, to get in touch'),
  notice: w('お{知|し}らせ', 'bản thông báo, tin thông báo', 'notice, announcement')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Bàn, ngăn kéo và hộp', 'Desks, drawers and boxes'),
    words: [words.desk, words.drawer, words.box, words.trashCan, words.plate],
    notes: [
      b(
        '引き出し ghép từ 引きます (kéo) và 出します (lấy ra): kéo ra để lấy đồ, tức là ngăn kéo.',
        '引き出し joins 引きます (pull) and 出します (take out): you pull it to take things out.'
      ),
      b(
        '箱 đứng một mình đọc là はこ. Trong ごみ箱 nó đọc là ばこ, giống như ふくろ thành ぶくろ (Bài 29).',
        '箱 on its own is はこ. In ごみ箱 it becomes ばこ, just as ふくろ becomes ぶくろ (Unit 29).'
      ),
      b(
        'Khi nói về cái đĩa, người ta thường thêm お: お皿.',
        'When talking about a plate, people usually add お: お皿.'
      )
    ]
  },
  {
    title: b('Đặt, để', 'Putting'),
    words: [words.put],
    notes: [
      b(
        '置きます đi với を cho đồ vật và に cho chỗ đặt: 机にパソコンを置きます. 起きます (thức dậy, Bài 9) cũng đọc là おきます, nhưng thể て khác nhau: 置いて, 起きて.',
        '置きます takes を for the thing and に for the place: 机にパソコンを置きます. 起きます (to get up, Unit 9) is also おきます, but the て-forms differ: 置いて, 起きて.'
      )
    ]
  },
  {
    title: b('Góc và chính giữa', 'Corners and the middle'),
    words: [words.corner, words.middle],
    notes: [
      b(
        '隅 (すみ) là góc nhìn từ bên trong, như góc phòng, góc ngăn kéo. Góc đường là かど.',
        '隅 (すみ) is a corner seen from the inside, as in a room or a drawer. A street corner is かど.'
      ),
      b(
        '真 (Bài 10) đọc là しん trong 写真, đọc là ま trong 真ん中. 真ん中 nhấn mạnh hơn 中: đúng ngay giữa.',
        '真 (Unit 10) is しん in 写真 and ま in 真ん中. 真ん中 is stronger than 中: right in the middle.'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.originalPlace, words.doll],
    notes: [
      b(
        '元 đọc là げん trong 元気 (Bài 14), đọc là もと khi có nghĩa là "ban đầu". 所 đọc là ところ khi đứng một mình, đọc là しょ trong 住所 (Bài 29).',
        '元 is げん in 元気 (Unit 14) and もと when it means "original". 所 is ところ on its own and しょ in 住所 (Unit 29).'
      ),
      b(
        '人形 là 人 (người) + 形 (hình dạng, Bài 28): vật có hình người. 形 đọc là かたち khi đứng một mình, ở đây đọc là ぎょう.',
        '人形 is 人 (person) + 形 (shape, Unit 28): a thing in the shape of a person. 形 is かたち on its own and ぎょう here.'
      )
    ]
  }
];

const placeTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: để ở đâu?', 'Summary: where to put it?'),
  columns: [b('Chỗ', 'Place'), b('Ví dụ', 'Example')],
  rows: [
    [b('trên', 'on'), { ja: '{机|つくえ}の{上|うえ}' }],
    [b('dưới', 'under'), { ja: '{机|つくえ}の{下|した}' }],
    [b('bên cạnh', 'beside'), { ja: '{机|つくえ}の{横|よこ}' }],
    [b('bên trong', 'in'), { ja: '{箱|はこ}の{中|なか}' }],
    [b('ở góc', 'in the corner of'), { ja: '{部屋|へや}の{隅|すみ}' }],
    [b('ở chính giữa', 'in the middle of'), { ja: '{部屋|へや}の{真|ま}ん{中|なか}' }]
  ],
  notes: [
    b(
      'Muốn nói để đồ vào chỗ nào thì thêm に置きます: 部屋の隅に置きます.',
      'To say where you put something, add に置きます: 部屋の隅に置きます.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm: 机, 校 (Bài 5) và 横 (Bài 26) đều có 木 ở bên trái. Để dễ nhớ: bên phải của 机 trông như một cái bàn có hai chân.',
    'Easy to mix up: 机, 校 (Unit 5) and 横 (Unit 26) all have 木 on the left. To remember it: the right side of 机 looks like a table with two legs.'
  ),
  b(
    '箱 và 答 (Bài 24) có phần trên giống nhau. Phía dưới của 箱 là 木 và 目 (Bài 15) đứng cạnh nhau.',
    '箱 and 答 (Unit 24) have the same top. Below it, 箱 has 木 and 目 (Unit 15) side by side.'
  ),
  b(
    '引 và 強 (Bài 11) có bên trái giống nhau. Bên phải của 引 chỉ là một nét dọc.',
    '引 and 強 (Unit 11) have the same left side. The right side of 引 is just one vertical line.'
  ),
  b(
    '隅, 院 (Bài 18) và 階 (Bài 27) có bên trái giống nhau. Phần trên bên phải của 隅 là 日 có một nét dọc xuyên qua.',
    '隅, 院 (Unit 18) and 階 (Unit 27) have the same left side. The top right of 隅 is 日 with a vertical line through it.'
  ),
  b(
    '皿 và 四 (Bài 2): 皿 có hai nét dọc thẳng bên trong, và nét ngang dưới cùng dài ra hai bên.',
    '皿 and 四 (Unit 2): 皿 has two straight vertical lines inside, and its bottom line sticks out on both sides.'
  ),
  b(
    '置 và 真 (Bài 10) đều có 目 ở giữa. Phía trên của 置 là một ô dẹt chia ba, bên trái và phía dưới có một nét gập dài.',
    '置 and 真 (Unit 10) both have 目 in the middle. 置 has a flat box divided in three on top, and one long bent stroke on the left and below.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: 'この__お{皿|さら}__はどこに__{置|お}いたら__いいですか？',
      meaning: b('Mình để cái đĩa này ở đâu thì được?', 'Where should I put this plate?')
    },
    {
      speaker: person('トム'),
      ja: 'テーブルの__{真|ま}ん{中|なか}__にお{願|ねが}いします。',
      meaning: b('Nhờ bạn để ở chính giữa bàn ăn.', 'In the middle of the table, please.')
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'はさみはどこにありますか？',
      meaning: b('Cái kéo ở đâu vậy anh?', 'Where are the scissors?')
    },
    {
      speaker: person('アレックス'),
      ja: '__{机|つくえ}__の__{引|ひ}き{出|だ}し__の{中|なか}です。{使|つか}ったら、__{元|もと}の{所|ところ}__に{戻|もど}してください。',
      meaning: b(
        'Ở trong ngăn kéo bàn làm việc. Dùng xong chị để lại chỗ cũ nhé.',
        "In the desk drawer. Please put them back where they were when you're done."
      )
    }
  ],
  [
    {
      ja: '{教|きょう}{室|しつ}の__{隅|すみ}__に__ごみ{箱|ばこ}__が{置|お}いてあります。',
      meaning: b(
        'Ở góc phòng học có đặt một thùng rác.',
        'There is a trash can in the corner of the classroom.'
      )
    }
  ],
  [
    {
      speaker: woman('社員'),
      ja: 'その__{箱|はこ}__の{中|なか}は{何|なん}ですか？',
      meaning: b('Trong cái hộp đó có gì vậy anh?', "What's in that box?")
    },
    {
      speaker: man('部長'),
      ja: '{日|に}{本|ほん}の__{人|にん}{形|ぎょう}__です。{娘|むすめ}の{誕|たん}{生|じょう}{日|び}に{買|か}いました。',
      meaning: b(
        'Búp bê Nhật Bản. Tôi mua cho sinh nhật con gái tôi.',
        "A Japanese doll. I bought it for my daughter's birthday."
      )
    }
  ],
  [
    {
      ja: 'ホテルのロビーに{大|おお}きい{花|か}{瓶|びん}が__{置|お}いて__あります。',
      meaning: b(
        'Ở sảnh khách sạn có đặt một bình hoa lớn.',
        'There is a large vase in the hotel lobby.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Dọn dẹp và sắp xếp', 'Tidying and arranging'),
    words: [words.tidy, words.lineUp],
    notes: [
      b(
        '片づけます đi với を, chỗ được dọn hay đồ được cất đều được: 部屋を片づけます (dọn phòng), 本を片づけます (cất gọn sách). Viết là づ, không phải ず.',
        '片づけます takes を for the place or for the things: 部屋を片づけます (tidy a room), 本を片づけます (put books away). It is written づ, not ず.'
      ),
      b(
        '並べます là bày ra hoặc xếp thành hàng: いすを並べます (xếp ghế), お皿を並べます (bày đĩa).',
        '並べます is to set things out or in a row: いすを並べます (line up chairs), お皿を並べます (set out plates).'
      )
    ]
  },
  {
    title: b('Trước và sau giờ học', 'Before and after class'),
    words: [words.prepare, words.review],
    notes: [
      b(
        '予 là trước, 復 là lặp lại, 習 (học, Bài 11) đọc là しゅう. 予習 là xem bài trước giờ học, 復習 là ôn lại sau giờ học.',
        '予 is "beforehand", 復 is "again", and 習 (learn, Unit 11) is read しゅう. 予習 is preparing before class, 復習 is going over it again after class.'
      )
    ]
  },
  {
    title: b('Đặt trước và liên lạc', 'Booking and contacting'),
    words: [words.book, words.contact, words.notice],
    notes: [
      b(
        '予約 là 予 (trước) + 約 (hẹn): hẹn trước. Từ này đi với を: ホテルを予約します.',
        '予約 is 予 (beforehand) + 約 (promise). It takes を: ホテルを予約します.'
      ),
      b(
        '連絡します đi với に cho người nhận: 会社に連絡します. Âm Hán Việt của 連絡 chính là "liên lạc".',
        '連絡します takes に for the person you contact: 会社に連絡します.'
      ),
      b(
        'お知らせ đến từ 知ります (biết, Bài 16): điều báo cho mọi người biết. 連絡 là báo tin cho một người hay một nơi cụ thể.',
        'お知らせ comes from 知ります (know, Unit 16): something everyone is told. 連絡 goes to a particular person or place.'
      )
    ]
  }
];

const beforeTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: 予習, 復習 và 予約', 'Summary: 予習, 復習 and 予約'),
  columns: [b('Từ', 'Word'), b('Làm khi nào', 'When')],
  rows: [
    [{ ja: '{予|よ}{習|しゅう}' }, b('trước khi học bài đó', 'before the lesson')],
    [{ ja: '{復|ふく}{習|しゅう}' }, b('sau khi học bài đó', 'after the lesson')],
    [
      { ja: '{予|よ}{約|やく}' },
      b('trước khi đến khách sạn, nhà hàng, ...', 'before going to a hotel, a restaurant, etc.')
    ]
  ],
  notes: [
    b(
      'Từ nào có 予 thì là việc làm trước.',
      'In these words, 予 always means doing something in advance.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 連 và 運 (Bài 18) đều có 車. Trong 運, phía trên 車 có thêm một phần giống mái che.',
    'The easiest to mix up: 連 and 運 (Unit 18) both have 車. In 運 there is an extra part over 車, like a cover.'
  ),
  b(
    '約 và 絡 có bên trái giống nhau, giống cả 紙 (Bài 10). Bên phải của 絡 có 口 ở dưới, giống góc dưới bên phải của 落 (Bài 29).',
    '約 and 絡 have the same left side, which is also in 紙 (Unit 10). The right side of 絡 ends in 口, like the lower right of 落 (Unit 29).'
  ),
  b(
    '復 và 後 (Bài 4) có bên trái giống nhau. Giữa bên phải của 復 có 日.',
    '復 and 後 (Unit 4) have the same left side. 復 has 日 in the middle of its right side.'
  ),
  b(
    '予 và 子 (Bài 7) có phần dưới giống nhau. 予 có thêm một nét chấm ở giữa, và nét ngang dài của nó gập xuống ở cuối.',
    '予 and 子 (Unit 7) look alike at the bottom. 予 has one more short stroke in the middle, and its long horizontal line bends down at the end.'
  ),
  b(
    '並 và 前 (Bài 4) có hai nét đầu giống nhau. Để dễ nhớ: hai nét dọc giữa 並 đứng cạnh nhau như xếp hàng.',
    '並 and 前 (Unit 4) start with the same two strokes. To remember it: the two vertical lines in 並 stand side by side, as in a row.'
  ),
  b(
    '片 chỉ có 4 nét. Nét đầu tiên kéo dài từ trên xuống góc dưới bên trái.',
    '片 has only 4 strokes. The first one runs from the top down to the bottom left.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: '{旅|りょ}{行|こう}のホテルはもう__{予|よ}{約|やく}しました__か？',
      meaning: b(
        'Anh đã đặt khách sạn cho chuyến du lịch chưa?',
        'Have you booked the hotel for the trip yet?'
      )
    },
    {
      speaker: person('鈴木'),
      ja: 'ええ、{先|せん}{週|しゅう}しました。',
      meaning: b('Rồi, tôi đặt từ tuần trước.', 'Yes, I did it last week.')
    }
  ],
  [
    {
      ja: '{漢|かん}{字|じ}は{学|がっ}{校|こう}へ{行|い}く{前|まえ}に__{予|よ}{習|しゅう}して__、{晩|ばん}、うちで__{復|ふく}{習|しゅう}します__。',
      meaning: b(
        'Chữ Hán thì tôi xem trước khi đi học, tối về nhà ôn lại.',
        'I prepare the kanji before going to school and review them at home in the evening.'
      )
    }
  ],
  [
    {
      speaker: person('中村'),
      ja: '{会|かい}{議|ぎ}の{前|まえ}に、いすを__{並|なら}べて__おいてください。',
      meaning: b(
        'Trước cuộc họp anh xếp sẵn ghế nhé.',
        'Please set out the chairs before the meeting.'
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'はい。いくつ{要|い}りますか？',
      meaning: b('Vâng. Cần bao nhiêu cái ạ?', 'OK. How many do we need?')
    }
  ],
  [
    {
      ja: '{道|どう}{具|ぐ}は、{使|つか}ったらすぐ__{片|かた}づけて__ください。',
      meaning: b(
        'Dụng cụ thì dùng xong hãy cất gọn ngay.',
        'Please put the tools away as soon as you have used them.'
      )
    }
  ],
  [
    {
      speaker: woman('課長'),
      ja: '{遅|おく}れるときは、{会|かい}{社|しゃ}に__{連|れん}{絡|らく}して__ください。',
      meaning: b(
        'Khi nào đến muộn thì anh liên lạc với công ty nhé.',
        "If you're going to be late, please contact the office."
      )
    },
    {
      speaker: man('社員'),
      ja: 'はい、わかりました。',
      meaning: b('Vâng, tôi hiểu rồi.', 'Yes, I understand.')
    }
  ],
  [
    {
      ja: 'エレベーターの{横|よこ}に、{花|はな}{火|び}の__お{知|し}らせ__がはってあります。',
      meaning: b(
        'Bên cạnh thang máy có dán thông báo về pháo hoa.',
        'A notice about the fireworks is posted beside the elevator.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'この{紙|かみ}はもう{要|い}りませんから、（　　）に{捨|す}ててください。',
    choices: ['お皿', 'ごみ箱', '人形'],
    answer: 'ごみ箱',
    word: words.trashCan,
    why: b(
      'Tờ giấy này không cần nữa nên hãy vứt vào thùng rác.',
      'We no longer need this paper, so please throw it in the trash can.'
    )
  },
  {
    ja: 'ごはんを{食|た}べたら、すぐ（　　）を{洗|あら}います。',
    choices: ['お皿', '隅', '引き出し'],
    answer: 'お皿',
    word: words.plate,
    why: b('Ăn cơm xong là tôi rửa đĩa ngay.', 'I wash the plates right after eating.')
  },
  {
    ja: '{本|ほん}を{読|よ}んだら、（　　）に{戻|もど}してください。',
    choices: ['人形', 'お皿', '元の所'],
    answer: '元の所',
    word: words.originalPlace,
    why: b(
      'Đọc sách xong hãy để lại chỗ cũ.',
      'When you have read the book, please put it back where it was.'
    )
  },
  {
    ja: 'いちばん{上|うえ}の（　　）にパスポートをしまいました。',
    choices: ['真ん中', '引き出し', '人形'],
    answer: '引き出し',
    word: words.drawer,
    why: b('Tôi cất hộ chiếu vào ngăn kéo trên cùng.', 'I put my passport in the top drawer.')
  },
  {
    ja: '{妹|いもうと}は{毎|まい}{晩|ばん}、（　　）といっしょに{寝|ね}ます。',
    choices: ['人形', '机', 'ごみ箱'],
    answer: '人形',
    word: words.doll,
    why: b(
      'Tối nào em gái tôi cũng ngủ cùng búp bê.',
      'My little sister sleeps with her doll every night.'
    )
  }
];

/** 予 or 復, 約 or 絡: what is done, and when. */
const planQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'あした{習|なら}う{会|かい}{話|わ}を、{今|こん}{晩|ばん}（　　）します。',
    choices: ['復習', '予約', '予習'],
    answer: '予習',
    word: words.prepare,
    why: b(
      'Tối nay tôi xem trước bài hội thoại ngày mai học.',
      'Tonight I prepare the conversation we will study tomorrow.'
    )
  },
  {
    ja: '{今日|きょう}{習|なら}った{言|こと}{葉|ば}を、うちでもう{一|いち}{度|ど}（　　）します。',
    choices: ['復習', '予習', '予約'],
    answer: '復習',
    word: words.review,
    why: b(
      'Tôi ôn lại ở nhà những từ đã học hôm nay.',
      'At home I go over the words I learned today once more.'
    )
  },
  {
    ja: '{来|らい}{月|げつ}{京|きょう}{都|と}へ{行|い}きますから、ホテルを（　　）します。',
    choices: ['連絡', '予約', '予習'],
    answer: '予約',
    word: words.book,
    why: b(
      'Tháng sau tôi đi Kyoto nên đặt trước khách sạn.',
      "I'm going to Kyoto next month, so I book a hotel."
    )
  },
  {
    ja: '{会|かい}{議|ぎ}に{遅|おく}れますから、{課|か}{長|ちょう}に（　　）します。',
    choices: ['復習', '予約', '連絡'],
    answer: '連絡',
    word: words.contact,
    why: b(
      'Tôi sẽ đến họp muộn nên liên lạc với tổ trưởng.',
      "I'll be late for the meeting, so I contact my section chief."
    )
  }
];

/** The choices share a part: 車, 糸, 阝, or two strokes on top. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'テーブルにスプーンとナイフを（　　）べます。',
    choices: ['前', '並', '立'],
    answer: '並',
    word: words.lineUp,
    why: b('Tôi bày thìa và dao lên bàn ăn.', 'I set out the spoons and knives on the table.')
  },
  {
    ja: '{日|にち}{曜|よう}{日|び}、{子|こ}どもを{海|うみ}へ（　　）れて{行|い}きます。',
    choices: ['連', '運', '週'],
    answer: '連',
    word: w('{連|つ}れて{行|い}きます', 'dẫn đi, đưa (người) đi cùng', 'to take (a person) along'),
    why: b(
      'Chủ nhật tôi đưa con ra biển. Trên 車 của 運 có thêm phần giống mái che.',
      "On Sunday I'm taking my child to the sea. 運 has an extra part, like a cover, over 車."
    )
  },
  {
    ja: 'レストランを予（　　）しました。',
    choices: ['紙', '絡', '約'],
    answer: '約',
    word: w('{予|よ}{約|やく}しました', 'đã đặt trước', 'booked'),
    why: b('Tôi đã đặt trước nhà hàng.', 'I booked a restaurant.')
  },
  {
    ja: '{部屋|へや}の（　　）に{本|ほん}{棚|だな}があります。',
    choices: ['隅', '院', '階'],
    answer: '隅',
    word: words.corner,
    why: b('Ở góc phòng có một giá sách.', 'There is a bookshelf in the corner of the room.')
  },
  {
    ja: 'プレゼントをきれいな（　　）に{入|い}れました。',
    choices: ['答', '箱', '台'],
    answer: '箱',
    word: words.box,
    why: b('Tôi đã cho món quà vào một cái hộp đẹp.', 'I put the present in a nice box.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{新|あたら}しい__机__を{買|か}いました。',
    meaning: b('Tôi đã mua bàn học mới.', 'I bought a new desk.'),
    choices: ['いす', 'つくえ', 'つえく'],
    answer: 'つくえ',
    word: words.desk
  },
  {
    ja: '__引き出し__にお{金|かね}が{入|はい}っています。',
    meaning: b('Trong ngăn kéo có tiền.', 'There is money in the drawer.'),
    choices: ['ひっこし', 'おしだし', 'ひきだし'],
    answer: 'ひきだし',
    word: words.drawer
  },
  {
    ja: '{公|こう}{園|えん}に__ごみ箱__はありません。',
    meaning: b('Trong công viên không có thùng rác.', 'There are no trash cans in the park.'),
    choices: ['ごみばこ', 'ごみぶくろ', 'ごみはこ'],
    answer: 'ごみばこ',
    word: words.trashCan
  },
  {
    ja: 'この__人形__は{顔|かお}がとてもきれいです。',
    meaning: b('Con búp bê này có khuôn mặt rất đẹp.', 'This doll has a very pretty face.'),
    choices: ['にんぎょ', 'にんぎょう', 'じんけい'],
    answer: 'にんぎょう',
    word: words.doll
  },
  {
    ja: '{池|いけ}は{公|こう}{園|えん}の__真ん中__にあります。',
    meaning: b('Cái ao nằm chính giữa công viên.', 'The pond is right in the middle of the park.'),
    choices: ['まんなか', 'しんなか', 'まんちゅう'],
    answer: 'まんなか',
    word: words.middle
  },
  {
    ja: '{日|にち}{曜|よう}{日|び}に{台|だい}{所|どころ}を__片づけました__。',
    meaning: b('Chủ nhật tôi đã dọn nhà bếp.', 'I tidied up the kitchen on Sunday.'),
    choices: ['みつけました', 'かたつけました', 'かたづけました'],
    answer: 'かたづけました',
    word: w('{片|かた}づけました', 'đã dọn gọn', 'tidied up')
  },
  {
    ja: '{国|くに}の{家|か}{族|ぞく}に__連絡します__。',
    meaning: b('Tôi liên lạc với gia đình ở quê nhà.', 'I contact my family back home.'),
    choices: ['れんやくします', 'れんらくします', 'うんらくします'],
    answer: 'れんらくします',
    word: words.contact
  },
  {
    ja: '{掃|そう}{除|じ}してから、いすを__元の所__に{戻|もど}しました。',
    meaning: b(
      'Quét dọn xong tôi để ghế lại chỗ cũ.',
      'After cleaning, I put the chairs back where they were.'
    ),
    choices: ['もとのところ', 'げんのところ', 'もとのしょ'],
    answer: 'もとのところ',
    word: words.originalPlace
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'お',
    after: 'きます',
    choices: ['起', '置', '真', '買'],
    answer: '置',
    word: words.put
  },
  {
    reading: 'よやく',
    after: 'します',
    choices: ['子約', '予絡', '予約', '予紙'],
    answer: '予約',
    word: words.book
  },
  {
    reading: 'ふくしゅう',
    after: 'します',
    choices: ['復習', '後習', '予習', '復強'],
    answer: '復習',
    word: words.review
  },
  {
    reading: 'すみ',
    after: '',
    choices: ['院', '降', '階', '隅'],
    answer: '隅',
    word: words.corner
  },
  {
    reading: 'なら',
    after: 'べます',
    choices: ['前', '並', '調', '立'],
    answer: '並',
    word: words.lineUp
  },
  {
    reading: 'さら',
    after: '',
    choices: ['四', '目', '皿', '田'],
    answer: '皿',
    word: w('{皿|さら}', 'cái đĩa (đựng thức ăn)', 'plate')
  }
];

const meaningChoice = {
  plate: b('đĩa', 'plate'),
  corner: b('góc', 'corner'),
  desk: b('bàn học, bàn làm việc', 'desk'),
  pull: b('kéo', 'pull'),
  box: b('hộp', 'box'),
  put: b('đặt, để', 'put, place'),
  oneSide: b('một bên, một phía', 'one side'),
  again: b('lặp lại, trở lại', 'again, return'),
  beforehand: b('trước, từ trước', 'in advance'),
  promise: b('hẹn, hứa', 'promise'),
  row: b('xếp hàng, xếp cạnh nhau', 'line up, side by side'),
  link: b('nối liền, dẫn theo', 'link, take along'),
  twine: b('quấn vào nhau', 'twine, get entangled'),
  strong: b('mạnh', 'strong'),
  school: b('trường học', 'school'),
  answer: b('trả lời', 'answer'),
  four: b('bốn', 'four'),
  stand: b('đứng', 'stand'),
  child: b('con, trẻ em', 'child'),
  carry: b('vận chuyển', 'carry, transport'),
  paper: b('giấy', 'paper'),
  after: b('sau', 'after'),
  floor: b('tầng', 'floor (of a building)'),
  getUp: b('thức dậy', 'get up'),
  end: b('kết thúc', 'end')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '机',
    choices: [meaningChoice.school, meaningChoice.box, meaningChoice.desk, meaningChoice.plate],
    answer: meaningChoice.desk,
    word: words.desk
  },
  {
    kanji: '隅',
    choices: [meaningChoice.corner, meaningChoice.floor, meaningChoice.row, meaningChoice.after],
    answer: meaningChoice.corner,
    word: words.corner
  },
  {
    kanji: '引',
    choices: [meaningChoice.strong, meaningChoice.pull, meaningChoice.stand, meaningChoice.put],
    answer: meaningChoice.pull,
    word: words.drawer
  },
  {
    kanji: '箱',
    choices: [meaningChoice.answer, meaningChoice.desk, meaningChoice.paper, meaningChoice.box],
    answer: meaningChoice.box,
    word: words.box
  },
  {
    kanji: '置',
    choices: [meaningChoice.getUp, meaningChoice.four, meaningChoice.put, meaningChoice.pull],
    answer: meaningChoice.put,
    word: words.put
  },
  {
    kanji: '予',
    choices: [
      meaningChoice.child,
      meaningChoice.beforehand,
      meaningChoice.again,
      meaningChoice.oneSide
    ],
    answer: meaningChoice.beforehand,
    word: words.prepare
  },
  {
    kanji: '復',
    choices: [
      meaningChoice.again,
      meaningChoice.beforehand,
      meaningChoice.after,
      meaningChoice.end
    ],
    answer: meaningChoice.again,
    word: words.review
  },
  {
    kanji: '約',
    choices: [meaningChoice.paper, meaningChoice.end, meaningChoice.link, meaningChoice.promise],
    answer: meaningChoice.promise,
    word: words.book
  },
  {
    kanji: '並',
    choices: [meaningChoice.stand, meaningChoice.corner, meaningChoice.row, meaningChoice.promise],
    answer: meaningChoice.row,
    word: words.lineUp
  },
  {
    kanji: '連',
    choices: [meaningChoice.link, meaningChoice.carry, meaningChoice.put, meaningChoice.four],
    answer: meaningChoice.link,
    word: words.contact
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '皿',
    hanViet: 'MÃNH',
    meanings: [meaningChoice.plate],
    kun: ['さら'],
    on: [],
    words: [words.plate]
  },
  {
    char: '隅',
    hanViet: 'ÔI',
    meanings: [meaningChoice.corner],
    kun: ['すみ'],
    on: [],
    words: [words.corner]
  },
  {
    char: '机',
    hanViet: 'KỶ',
    meanings: [meaningChoice.desk],
    kun: ['つくえ'],
    on: [],
    words: [words.desk]
  },
  {
    char: '引',
    hanViet: 'DẪN',
    meanings: [meaningChoice.pull],
    kun: ['ひ'],
    on: [],
    words: [words.drawer],
    extraWords: [
      w('{引|ひ}きます', 'kéo (cửa, dây, ...)', 'to pull (a door, a cord)'),
      w('{引|ひ}っ{越|こ}しします', 'chuyển nhà', 'to move (to a new home)')
    ]
  },
  {
    char: '箱',
    hanViet: 'TƯƠNG',
    meanings: [meaningChoice.box],
    kun: ['はこ'],
    on: [],
    words: [words.box, words.trashCan],
    note: b('Trong ごみ箱, はこ đọc thành ばこ.', 'In ごみ箱, はこ becomes ばこ.')
  },
  {
    char: '置',
    hanViet: 'TRÍ',
    meanings: [meaningChoice.put],
    kun: ['お'],
    on: [],
    words: [words.put],
    extraWords: [w('{置|お}き{場|ば}', 'chỗ để (đồ, rác, ...)', 'place to put something')]
  },
  {
    char: '片',
    hanViet: 'PHIẾN',
    meanings: [meaningChoice.oneSide],
    kun: ['かた'],
    on: [],
    words: [words.tidy],
    extraWords: [
      w('{片|かた}{道|みち}', 'lượt đi, một chiều (vé, chuyến đi)', 'one way (ticket, trip)')
    ]
  },
  {
    char: '復',
    hanViet: 'PHỤC',
    meanings: [meaningChoice.again],
    kun: [],
    on: ['ふく'],
    words: [words.review]
  },
  {
    char: '予',
    hanViet: 'DỰ',
    meanings: [meaningChoice.beforehand],
    kun: [],
    on: ['よ'],
    words: [words.prepare, words.book],
    extraWords: [w('{予|よ}{定|てい}', 'dự định, kế hoạch', 'plan, schedule')]
  },
  {
    char: '約',
    hanViet: 'ƯỚC',
    meanings: [meaningChoice.promise],
    kun: [],
    on: ['やく'],
    words: [words.book],
    extraWords: [w('{約|やく}{束|そく}', 'lời hẹn, lời hứa', 'promise, appointment')]
  },
  {
    char: '並',
    hanViet: 'TỊNH',
    meanings: [meaningChoice.row],
    kun: ['なら'],
    on: [],
    words: [words.lineUp],
    extraWords: [w('{並|なら}びます', 'xếp hàng', 'to stand in line')]
  },
  {
    char: '連',
    hanViet: 'LIÊN',
    meanings: [meaningChoice.link],
    kun: ['つ'],
    on: ['れん'],
    words: [words.contact],
    extraWords: [
      w('{連|つ}れて{行|い}きます', 'dẫn đi, đưa (người) đi cùng', 'to take (a person) along')
    ]
  },
  {
    char: '絡',
    hanViet: 'LẠC',
    meanings: [meaningChoice.twine],
    kun: [],
    on: ['らく'],
    words: [words.contact]
  }
];

const unit30Content: Unit30Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{机|つくえ}',
        meaning: b('bàn học, bàn làm việc', 'desk')
      },
      {
        word: '{引|ひ}き出し',
        meaning: b('ngăn kéo', 'drawer')
      },
      {
        word: '人形',
        meaning: b('búp bê', 'doll')
      },
      {
        word: '{箱|はこ}',
        meaning: b('hộp', 'box')
      },
      {
        word: 'ごみ{箱|ばこ}',
        meaning: b('thùng rác', 'trash can')
      },
      {
        word: '{隅|すみ}',
        meaning: b('góc', 'corner')
      }
    ],
    roomCaption: b('Đồ đạc trong một căn phòng', 'Things in a room'),
    roomNote: b(
      'Cái bàn (机) có ba ngăn kéo (引き出し). Ở góc phòng (隅) có thùng rác (ごみ箱), trên kệ có búp bê (人形) và một cái hộp (箱).',
      'The desk (机) has three drawers (引き出し). In the corner (隅) there is a trash can (ごみ箱), and on the shelf a doll (人形) and a box (箱).'
    ),
    scenesCaption: b(
      'Dọn gọn, bày đĩa, đặt trước và liên lạc',
      'Tidying up, setting out plates, booking and contacting'
    ),
    scenes: [
      {
        id: 'tidy',
        word: '{片|かた}づけます',
        meaning: b('dọn gọn', 'to tidy up')
      },
      {
        id: 'lineUp',
        word: '{並|なら}べます',
        meaning: b('bày ra, xếp', 'to line up')
      },
      {
        id: 'book',
        word: '{予|よ}{約|やく}します',
        meaning: b('đặt trước', 'to book')
      },
      {
        id: 'contact',
        word: '{連|れん}{絡|らく}します',
        meaning: b('liên lạc', 'to contact')
      }
    ]
  },
  partA: {
    kanji: '皿隅机引箱置',
    groups: groupsA,
    tables: [placeTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '片復予約並連絡',
    groups: groupsB,
    tables: [beforeTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint('Chọn từ hợp với câu.', 'Choose the word that fits the sentence.', '30-A'),
      questions: blankQuestions
    },
    {
      title: b('Học trước, ôn lại, đặt trước hay liên lạc?', 'Prepare, review, book or contact?'),
      hint: taskHint(
        'Xem việc đó làm khi nào, làm với ai rồi chọn từ đúng.',
        'Think about when it is done and with whom, then choose the right word.',
        '30-B'
      ),
      questions: planQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '30-A',
        '30-B'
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
export function getUnit30Content(locale: Locale): Unit30Content {
  return unitContentIn(unit30Content, locale);
}
