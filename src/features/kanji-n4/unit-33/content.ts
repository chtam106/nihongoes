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

/** Unit 33: seats and signs, throwing, touching, turning, passing on a message. Written for this page only. */

export type Unit33Scene<T = string> = {
  id: 'throw' | 'touch' | 'turn';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit33Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  streetNote: T;
  scenes: Unit33Scene<T>[];
};

export type Unit33Content<T = string> = UnitContent<T> & { picture: Unit33Picture<T> };

const words = {
  seat: w('{席|せき}', 'chỗ ngồi, ghế ngồi', 'seat'),
  attend: w(
    '{出|しゅっ}{席|せき}します',
    'dự, tham dự (cuộc họp, buổi tiệc, ...)',
    'to attend (a meeting, a party, ...)'
  ),
  luggage: w(
    '{荷|に}{物|もつ}',
    'hành lý, đồ đạc (mang theo, gửi đi, ...)',
    'luggage, belongings, package (to carry, to send, ...)'
  ),
  danger: w('{危|き}{険|けん}', 'nguy hiểm (thường ghi trên biển báo)', 'danger (often on signs)'),
  noEntry: w('{立|たち}{入|いり}{禁|きん}{止|し}', 'cấm vào', 'No Entry'),
  noUse: w('{使|し}{用|よう}{禁|きん}{止|し}', 'cấm sử dụng', 'Do Not Use'),
  entrance: w('{入|いり}{口|ぐち}', 'lối vào', 'entrance'),
  exit: w('{出|で}{口|ぐち}', 'lối ra', 'exit'),
  inUse: w('{使|し}{用|よう}{中|ちゅう}', 'đang sử dụng, đang có người dùng', 'in use, occupied'),
  inMeeting: w('{会|かい}{議|ぎ}{中|ちゅう}', 'đang họp', 'in a meeting'),
  eating: w('{食|しょく}{事|じ}{中|ちゅう}', 'đang ăn, trong bữa ăn', 'during a meal'),
  touch: w('{触|さわ}ります', 'chạm, sờ', 'to touch'),
  throw: w('{投|な}げます', 'ném', 'to throw'),
  smoke: w('{吸|す}います', 'hút (thuốc lá)', 'to smoke (a cigarette)'),
  tell: w('{伝|つた}えます', 'nhắn lại, truyền đạt', 'to pass on (a message)'),
  turn: w('{曲|ま}がります', 'rẽ, quẹo', 'to turn (left, right)'),
  goBack: w('{戻|もど}ります', 'trở lại, quay về', 'to go back, to return'),
  leaveSeat: w(
    '{席|せき}を{外|はず}します',
    'rời chỗ, không có ở chỗ',
    "to be away from one's desk"
  ),
  begin: w(
    '{始|はじ}まります',
    'bắt đầu (cuộc họp, giờ học, ...)',
    'to begin (a meeting, a class, ...)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Chỗ ngồi và tham dự', 'Seats and attending'),
    words: [words.seat, words.attend],
    notes: [
      b(
        'Trong cả hai từ, 席 đều đọc là せき. Chữ 出 trong 出席 đọc là しゅっ, có âm ngắt trước せき.',
        '席 is read せき in both words. In 出席, 出 is read しゅっ, with a short stop before せき.'
      ),
      b(
        'Nơi hay sự kiện mình tham dự đi với に: 会議に出席します.',
        'What you attend takes に: 会議に出席します.'
      )
    ]
  },
  {
    title: b('Hành lý', 'Luggage'),
    words: [words.luggage],
    notes: [
      b(
        'Chữ 物 (Bài 7) đọc là もつ trong 荷物, đọc là もの trong 食べ物, đọc là ぶつ trong 動物 (Bài 16).',
        '物 (Unit 7) is もつ in 荷物, もの in 食べ物 and ぶつ in 動物 (Unit 16).'
      )
    ]
  },
  {
    title: b('Biển báo nguy hiểm và biển cấm', 'Warning signs'),
    words: [words.danger, words.noEntry, words.noUse],
    notes: [
      b(
        '禁止 là cấm: 禁 (cấm) + 止 (dừng, Bài 12). Từ đứng trước cho biết cấm làm gì: 使用 (sử dụng) + 禁止 là cấm sử dụng.',
        '禁止 means "prohibited": 禁 (forbid) + 止 (stop, Unit 12). The word before it says what is not allowed: 使用 (use) + 禁止.'
      ),
      b(
        'Trên biển báo, 立入禁止 thường viết toàn chữ Hán, không có hiragana, nhưng vẫn đọc là たちいりきんし.',
        'On signs 立入禁止 is usually written in kanji only, with no hiragana, but it is still read たちいりきんし.'
      ),
      b(
        '危険 hay gặp trên biển báo. Khi nói chuyện hằng ngày, người ta hay dùng 危ない (あぶない) hơn.',
        '危険 is common on signs. In everyday talk people more often say 危ない (あぶない).'
      )
    ]
  },
  {
    title: b('Chạm vào', 'Touching'),
    words: [words.touch],
    notes: [
      b(
        'Vật mình chạm vào đi với に: ドアに触ります. Trên biển báo hay thấy 触らないでください (xin đừng chạm vào).',
        'What you touch takes に: ドアに触ります. Signs often say 触らないでください (please do not touch).'
      )
    ]
  },
  {
    title: b('Lối vào và lối ra', 'Entrance and exit'),
    words: [words.entrance, words.exit],
    notes: [
      b(
        'Chữ 口 (cái miệng, Bài 15) ở đây là chỗ ra vào. Nó đứng sau nên đọc là ぐち, không phải くち.',
        '口 (mouth, Unit 15) is here the opening you go through. Coming second, it is read ぐち, not くち.'
      )
    ]
  },
  {
    title: b('Đang làm gì đó: 〜中', 'In the middle of something: 〜中'),
    words: [words.inUse, words.inMeeting, words.eating],
    notes: [
      b(
        '中 đứng sau danh từ và đọc là ちゅう thì nghĩa là "đang": 会議 (cuộc họp) + 中 là đang họp. Đứng một mình, 中 đọc là なか (bên trong).',
        '中 after a noun, read ちゅう, means "in the middle of": 会議 (meeting) + 中 is "in a meeting". On its own 中 is なか (inside).'
      )
    ]
  }
];

const enterTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cách đọc của 入', 'Summary: the readings of 入'),
  columns: [b('Cách đọc', 'Reading'), b('Từ', 'Word'), b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: 'いり' }, { ja: '{入|いり}{口|ぐち}' }, b('lối vào', 'entrance')],
    [{ ja: 'いり' }, { ja: '{立|たち}{入|いり}{禁|きん}{止|し}' }, b('cấm vào', 'No Entry')],
    [
      { ja: 'はい' },
      { ja: '{入|はい}ります' },
      b('vào (phòng, công ty, ...)', 'to enter (a room, a company)')
    ],
    [{ ja: 'い' }, { ja: '{入|い}れます' }, b('cho vào, bỏ vào', 'to put in')],
    [
      { ja: 'にゅう' },
      { ja: '{入|にゅう}{学|がく}{試|し}{験|けん}' },
      b('kỳ thi đầu vào', 'entrance exam')
    ]
  ],
  notes: [
    b(
      'Phần hiragana đứng sau giúp phân biệt hai động từ: 入ります là はいります, 入れます là いれます.',
      'The hiragana after it tells the two verbs apart: 入ります is はいります, 入れます is いれます.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 険 và 験 (Bài 24) có bên phải giống hệt nhau, và trong 危険, 試験 đều đọc là けん. Bên trái của 険 giống bên trái của 院 (Bài 18), bên trái của 験 giống bên trái của 駅 (Bài 5).',
    'The easiest to mix up: 険 and 験 (Unit 24) have the same right side, and are both けん in 危険 and 試験. The left of 険 is that of 院 (Unit 18), the left of 験 is that of 駅 (Unit 5).'
  ),
  b(
    '席 và 度 (Bài 17) có phần trên giống nhau. Phía dưới của 席 là 巾, cũng là bên trái của 帽 (Bài 26).',
    '席 and 度 (Unit 17) share the same upper part. The bottom of 席 is 巾, which is also the left of 帽 (Unit 26).'
  ),
  b(
    '荷 là chữ 何 (Bài 4) thêm 艹 ở trên, giống phần trên của 花 (Bài 11).',
    '荷 is 何 (Unit 4) with 艹 on top, the same top as in 花 (Unit 11).'
  ),
  b(
    '危 và 色 (Bài 28) đều bắt đầu bằng hai nét ở trên cùng giống nhau. Bên dưới, 危 có một nét ngang và một nét phẩy dài bao lấy phần trong.',
    '危 and 色 (Unit 28) start with the same two strokes at the top. Below them 危 has a horizontal line and a long stroke that covers the inside.'
  ),
  b(
    'Để dễ nhớ: phần trên của 禁 là hai chữ 木 (cây) đứng cạnh nhau, như hàng cây chắn lối, cấm vào.',
    'To remember it: the top of 禁 is two 木 (trees) side by side, like a row of trees blocking the way.'
  ),
  b(
    'Để dễ nhớ: 触 gồm 角 (cái sừng) và 虫 (côn trùng), như con côn trùng đưa râu ra chạm vào mọi thứ.',
    'To remember it: 触 is 角 (horn) and 虫 (insect), like an insect touching things with its feelers.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('客'),
      ja: 'すみません。この__{席|せき}__、いいですか？',
      meaning: b('Xin lỗi, tôi ngồi chỗ này được không?', 'Excuse me, may I take this seat?')
    },
    {
      speaker: man('学生'),
      ja: 'すみません。{友|とも}{達|だち}の__{席|せき}__なんです。',
      meaning: b('Xin lỗi chị, đây là chỗ của bạn tôi.', "Sorry, it's my friend's seat.")
    }
  ],
  [
    {
      ja: '{部|ぶ}{長|ちょう}もあしたの{会|かい}{議|ぎ}に__{出|しゅっ}{席|せき}する__と{言|い}っていました。',
      meaning: b(
        'Trưởng phòng nói là cũng sẽ dự cuộc họp ngày mai.',
        "The department manager said he'll attend tomorrow's meeting too."
      )
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: '__{荷|に}{物|もつ}__が{多|おお}くて、{大|たい}{変|へん}です。',
      meaning: b('Hành lý nhiều quá, vất vả thật.', "I have so much luggage. It's hard work.")
    },
    {
      speaker: person('ミラー'),
      ja: '{持|も}ちましょう。__{入|いり}{口|ぐち}__まででいいですか？',
      meaning: b(
        'Để tôi xách cho. Đến lối vào là được phải không chị?',
        'Let me carry it. Is it all right if I take it as far as the entrance?'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: 'あそこに{何|なん}と{書|か}いてありますか？',
      meaning: b('Ở kia viết gì vậy anh?', 'What does it say over there?')
    },
    {
      speaker: person('山田'),
      ja: '「__{立|たち}{入|いり}{禁|きん}{止|し}__」と{書|か}いてあります。{中|なか}に{入|はい}ってはいけません。',
      meaning: b(
        'Ở đó viết là "cấm vào". Không được vào trong đâu.',
        'It says "No Entry". You must not go in.'
      )
    }
  ],
  [
    {
      ja: 'このエレベーターは__{使|し}{用|よう}{禁|きん}{止|し}__です。__{危|き}{険|けん}__ですから、{階|かい}{段|だん}を{使|つか}ってください。',
      meaning: b(
        'Thang máy này cấm sử dụng. Vì nguy hiểm nên anh/chị hãy đi cầu thang bộ.',
        "This elevator must not be used. It's dangerous, so please take the stairs."
      )
    }
  ],
  [
    {
      ja: 'この{駐|ちゅう}{車|しゃ}{場|じょう}は、__{入|いり}{口|ぐち}__が{西|にし}で、__{出|で}{口|ぐち}__が{東|ひがし}です。',
      meaning: b(
        'Bãi đỗ xe này có lối vào ở phía tây, lối ra ở phía đông.',
        'The entrance to this parking lot is on the west side and the exit is on the east side.'
      )
    }
  ],
  [
    {
      ja: '{隣|となり}の{部屋|へや}は__{会|かい}{議|ぎ}{中|ちゅう}__です。{大|おお}きい{声|こえ}で{話|はな}さないでください。',
      meaning: b(
        'Phòng bên cạnh đang họp. Xin đừng nói to.',
        "There is a meeting going on in the next room. Please don't talk loudly."
      )
    }
  ],
  [
    {
      ja: '{１階|いっかい}のトイレは__{使|し}{用|よう}{中|ちゅう}__でした。それで、{２|に}{階|かい}のトイレに{行|い}きました。',
      meaning: b(
        'Nhà vệ sinh tầng 1 đang có người dùng. Vì thế tôi lên nhà vệ sinh ở tầng 2.',
        'The restroom on the first floor was occupied, so I went to the one on the second floor.'
      )
    }
  ],
  [
    {
      ja: '__{食|しょく}{事|じ}{中|ちゅう}__に、ケータイを{見|み}ないでください。',
      meaning: b(
        'Đừng xem điện thoại trong bữa ăn.',
        "Please don't look at your phone during a meal."
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'この{人|にん}{形|ぎょう}、きれいですね。',
      meaning: b('Con búp bê này đẹp nhỉ.', "This doll is pretty, isn't it?")
    },
    {
      speaker: man('係員'),
      ja: 'あ、__{触|さわ}らない__でください。{１００|ひゃく}{年|ねん}{前|まえ}の{人|にん}{形|ぎょう}なんです。',
      meaning: b(
        'Ấy, chị đừng chạm vào. Đây là búp bê từ 100 năm trước đấy.',
        "Oh, please don't touch it. It's a doll from 100 years ago."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Ném bóng và hút thuốc', 'Throwing and smoking'),
    words: [words.throw, words.smoke],
    notes: [
      b(
        'Cả hai đi với を: ボールを投げます, たばこを吸います. Nhớ là 触ります thì đi với に.',
        'Both take を: ボールを投げます, たばこを吸います. Remember that 触ります takes に.'
      )
    ]
  },
  {
    title: b('Nhắn lại', 'Passing on a message'),
    words: [words.tell],
    notes: [
      b(
        'Người nhận lời nhắn đi với に, nội dung lời nhắn đi với と: 田中さんに遅れると伝えてください (nhắn anh Tanaka là tôi sẽ đến muộn).',
        'The person takes に and the message takes と: 田中さんに遅れると伝えてください (please tell Mr. Tanaka that I will be late).'
      )
    ]
  },
  {
    title: b('Rẽ và quay lại', 'Turning and going back'),
    words: [words.turn, words.goBack],
    notes: [
      b(
        'Chỗ mình rẽ đi với を, hướng rẽ đi với へ: かどを右へ曲がります.',
        'The place where you turn takes を, the direction takes へ: かどを右へ曲がります.'
      ),
      b(
        '戻ります là quay lại chỗ mình vừa ở trước đó: đi ăn trưa xong thì 会社に戻ります. 帰ります (Bài 9) là về nơi thuộc về mình: về nhà, về nước.',
        '戻ります is going back to where you just were: after lunch you 会社に戻ります. 帰ります (Unit 9) is going to where you belong: home, your country.'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.leaveSeat, words.begin],
    notes: [
      b(
        'Chữ 外 (Bài 8) đứng một mình đọc là そと (bên ngoài), trong 外します đọc là はず. 席を外します là rời chỗ một lúc, 席に戻ります là quay lại chỗ.',
        '外 (Unit 8) alone is そと (outside), but はず in 外します. 席を外します is to leave your seat for a while, 席に戻ります is to come back to it.'
      ),
      b(
        '会議が始まります là cuộc họp bắt đầu, 会議を始めます là (ai đó) bắt đầu cuộc họp. Cả hai đều đọc 始 là はじ, để ý trợ từ が và を.',
        'In 会議が始まります the meeting begins, in 会議を始めます someone begins it. 始 is はじ in both, so watch が and を.'
      )
    ]
  }
];

const prohibitTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: ra lệnh cấm (〜な)', 'Summary: saying "do not" (〜な)'),
  columns: [{ ja: '〜ます' }, { ja: '〜な' }, b('Nghĩa', 'Meaning')],
  rows: [
    [{ ja: '{触|さわ}ります' }, { ja: '{触|さわ}るな' }, b('đừng sờ', 'do not touch')],
    [{ ja: '{投|な}げます' }, { ja: '{投|な}げるな' }, b('đừng ném', 'do not throw')],
    [{ ja: '{吸|す}います' }, { ja: '{吸|す}うな' }, b('đừng hút', 'do not smoke')],
    [{ ja: '{曲|ま}がります' }, { ja: '{曲|ま}がるな' }, b('đừng rẽ', 'do not turn')],
    [{ ja: '{入|はい}ります' }, { ja: '{入|はい}るな' }, b('đừng vào', 'do not enter')]
  ],
  notes: [
    b(
      'Dạng này nghe rất gắt, hay gặp trên biển báo hoặc khi nguy hiểm. Khi nói lịch sự thì dùng 触らないでください.',
      'This form sounds harsh. You see it on signs or hear it in danger. To be polite, say 触らないでください.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm: 投 và 役 (Bài 26) có bên phải giống hệt nhau. Bên trái của 投 là 扌 (bàn tay), giống 持 (Bài 17) và 拾 (Bài 26): ném, cầm, nhặt đều dùng tay.',
    'Easy to mix up: 投 and 役 (Unit 26) have the same right side. The left of 投 is 扌 (hand), as in 持 (Unit 17) and 拾 (Unit 26): you throw, hold and pick up with your hands.'
  ),
  b(
    '伝 và 会 (Bài 3): bên phải của 伝 giống phần dưới của 会.',
    '伝 and 会 (Unit 3): the right side of 伝 is the lower part of 会.'
  ),
  b(
    '曲 và 田 (Bài 1): 曲 có hai nét dọc ở giữa, và hai nét đó nhô lên khỏi khung.',
    '曲 and 田 (Unit 1): 曲 has two vertical lines in the middle, and they stick out above the frame.'
  ),
  b(
    '吸 và 味 (Bài 20) đều có 口 ở bên trái: hút và nếm đều bằng miệng.',
    '吸 and 味 (Unit 20) both have 口 on the left: you draw in and taste with your mouth.'
  ),
  b(
    '戻 và 所 (Bài 26) đều có 戸 (cánh cửa). Trong 戻, 戸 ở trên, bên dưới là 大 (Bài 6).',
    '戻 and 所 (Unit 26) both have 戸 (door). In 戻 it is on top, with 大 (Unit 6) below.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'わたしがボールを__{投|な}げる__と、{犬|いぬ}が{走|はし}って{取|と}りに{行|い}きます。',
      meaning: b(
        'Hễ tôi ném bóng là con chó chạy đi lấy.',
        'When I throw the ball, the dog runs to get it.'
      )
    }
  ],
  [
    {
      ja: 'ここでたばこを__{吸|す}って__はいけません。{外|そと}で__{吸|す}って__ください。',
      meaning: b(
        'Không được hút thuốc ở đây. Anh/chị hãy ra ngoài hút nhé.',
        "You can't smoke here. Please smoke outside."
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: 'もしもし、{鈴|すず}{木|き}さんはいらっしゃいますか？',
      meaning: b('A lô, có anh Suzuki ở đó không ạ?', 'Hello, is Mr. Suzuki there?')
    },
    {
      speaker: man('社員'),
      ja: 'すみません。{鈴|すず}{木|き}は{今|いま}、__{席|せき}を{外|はず}して__います。{１０分|じゅっぷん}ぐらいで__{戻|もど}る__と{思|おも}います。',
      meaning: b(
        'Xin lỗi chị, bây giờ anh Suzuki không có ở chỗ. Chắc khoảng 10 phút nữa anh ấy quay lại.',
        "I'm sorry, Mr. Suzuki is away from his desk right now. I think he'll be back in about ten minutes."
      )
    },
    {
      speaker: person('林'),
      ja: 'じゃ、また{電|でん}{話|わ}すると__{伝|つた}えて__いただけませんか？',
      meaning: b(
        'Vậy anh nhắn giúp là tôi sẽ gọi lại được không ạ?',
        "Then could you tell him that I'll call again?"
      )
    }
  ],
  [
    {
      ja: '{会|かい}{議|ぎ}は{２|に}{時|じ}に__{始|はじ}まります__。{５|ご}{分|ふん}{前|まえ}までに{席|せき}に__{戻|もど}って__ください。',
      meaning: b(
        'Cuộc họp bắt đầu lúc 2 giờ. Anh/chị hãy quay lại chỗ trước đó 5 phút nhé.',
        'The meeting begins at 2. Please be back in your seat five minutes before.'
      )
    }
  ],
  [
    {
      ja: '{次|つぎ}の{角|かど}を{左|ひだり}へ__{曲|ま}がる__と、{駅|えき}の{入|いり}{口|ぐち}が{見|み}えます。',
      meaning: b(
        'Rẽ trái ở góc đường tiếp theo là nhìn thấy lối vào ga.',
        "Turn left at the next corner and you'll see the station entrance."
      )
    }
  ]
];

const signQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'ドアに「（　　）」と{書|か}いてあります。{今|いま}、{人|ひと}が{使|つか}っています。',
    choices: ['使用禁止', '使用中', '立入禁止'],
    answer: '使用中',
    word: words.inUse,
    why: b(
      'Trên cửa ghi "đang sử dụng". Bây giờ đang có người dùng.',
      'The door says "Occupied". Someone is using it now.'
    )
  },
  {
    ja: '{皆|みな}さん、ここから{入|はい}ってください。ここが（　　）です。',
    choices: ['入口', '出口', '窓'],
    answer: '入口',
    word: words.entrance,
    why: b(
      'Mọi người hãy vào từ đây. Đây là lối vào.',
      'Everyone, please come in here. This is the entrance.'
    )
  },
  {
    ja: 'このパソコンは{壊|こわ}れていますから、（　　）です。',
    choices: ['立入禁止', '使用中', '使用禁止'],
    answer: '使用禁止',
    word: words.noUse,
    why: b(
      'Máy tính này hỏng rồi nên cấm sử dụng.',
      "This computer is broken, so it's not to be used."
    )
  },
  {
    ja: 'この{川|かわ}は{水|みず}が{多|おお}くて（　　）です。{泳|およ}がないでください。',
    choices: ['危険', '便利', '元気'],
    answer: '危険',
    word: words.danger,
    why: b(
      'Sông này nhiều nước, nguy hiểm. Đừng bơi.',
      'There is a lot of water in this river, so it is dangerous. Please do not swim.'
    )
  },
  {
    ja: '{重|おも}い（　　）を{持|も}って、{駅|えき}まで{歩|ある}きました。',
    choices: ['席', '荷物', '出口'],
    answer: '荷物',
    word: words.luggage,
    why: b('Tôi đã xách hành lý nặng đi bộ đến ga.', 'I walked to the station with heavy luggage.')
  },
  {
    ja: '{友|とも}{達|だち}の{結|けっ}{婚|こん}{式|しき}に（　　）します。',
    choices: ['食事', '出席', '使用'],
    answer: '出席',
    word: words.attend,
    why: b('Tôi sẽ dự lễ cưới của một người bạn.', "I'm going to attend a friend's wedding.")
  },
  {
    ja: 'その{犬|いぬ}は{危|あぶ}ない！（　　）！',
    choices: ['触って', '触るな', '触ります'],
    answer: '触るな',
    word: w(
      '{触|さわ}るな',
      'đừng sờ (dạng cấm của 触ります)',
      'do not touch (prohibitive form of 触ります)'
    ),
    why: b('Con chó đó nguy hiểm! Đừng sờ!', "That dog is dangerous! Don't touch it!")
  }
];

const verbQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'たばこを（　　）{人|ひと}が{少|すく}なくなりました。',
    choices: ['曲がる', '伝える', '吸う'],
    answer: '吸う',
    word: w(
      '{吸|す}う',
      'hút (dạng từ điển của 吸います)',
      'to smoke (dictionary form of 吸います)'
    ),
    why: b('Số người hút thuốc đã ít đi.', 'Fewer people smoke now.')
  },
  {
    ja: '{９時|くじ}に{授|じゅ}{業|ぎょう}が（　　）。',
    choices: ['始まります', '始めます', '外します'],
    answer: '始まります',
    word: words.begin,
    why: b(
      'Giờ học bắt đầu lúc 9 giờ. Có が nên dùng 始まります.',
      'The class begins at 9. With が it is 始まります.'
    )
  },
  {
    ja: '{木|き}{村|むら}さんに、パーティーは{６|ろく}{時|じ}からだと（　　）ください。',
    choices: ['触って', '伝えて', '曲がって'],
    answer: '伝えて',
    word: w('{伝|つた}えて', 'nhắn lại (thể て của 伝えます)', 'pass on (て form of 伝えます)'),
    why: b(
      'Hãy nhắn chị Kimura là bữa tiệc bắt đầu từ 6 giờ.',
      'Please tell Ms. Kimura that the party starts at 6.'
    )
  },
  {
    ja: '{忘|わす}れ{物|もの}をしましたから、{教|きょう}{室|しつ}に（　　）。',
    choices: ['戻ります', '始まります', '曲がります'],
    answer: '戻ります',
    word: words.goBack,
    why: b(
      'Tôi để quên đồ nên quay lại phòng học.',
      "I left something behind, so I'm going back to the classroom."
    )
  },
  {
    ja: '{危|あぶ}ないですから、この{機|き}{械|かい}に（　　）ください。',
    choices: ['戻らないで', '曲がらないで', '触らないで'],
    answer: '触らないで',
    word: w('{触|さわ}らないで', 'đừng chạm vào (từ 触ります)', 'do not touch (from 触ります)'),
    why: b(
      'Nguy hiểm nên đừng chạm vào máy này.',
      "It's dangerous, so please don't touch this machine."
    )
  },
  {
    ja: '{田|た}{中|なか}さんは{今|いま}、{席|せき}を（　　）います。',
    choices: ['戻って', '外して', '触って'],
    answer: '外して',
    word: w(
      '{外|はず}して',
      'tháo ra; rời (chỗ) (thể て của 外します)',
      'take off; leave (a seat) (て form of 外します)'
    ),
    why: b(
      'Bây giờ anh Tanaka không có ở chỗ. 戻ります đi với に, không đi với を.',
      'Mr. Tanaka is away from his desk now. 戻ります takes に, not を.'
    )
  }
];

/** The choices share a part: 僉, 殳, 云, or a frame. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'あした、{漢|かん}{字|じ}の{試|し}（　　）があります。',
    choices: ['険', '駅', '験'],
    answer: '験',
    word: w('{試|し}{験|けん}', 'kỳ thi, bài thi', 'exam'),
    why: b(
      'Ngày mai có bài thi chữ Hán. Bên trái là 馬 (con ngựa).',
      'There is a kanji test tomorrow. The left side is 馬 (horse).'
    )
  },
  {
    ja: '{窓|まど}の{近|ちか}くの（　　）に{座|すわ}りたいです。',
    choices: ['度', '席', '帽'],
    answer: '席',
    word: words.seat,
    why: b('Tôi muốn ngồi ở chỗ gần cửa sổ.', "I'd like to sit in a seat near the window.")
  },
  {
    ja: '{右|みぎ}{手|て}でボールを（　　）げます。',
    choices: ['投', '役', '持'],
    answer: '投',
    word: words.throw,
    why: b('Tôi ném bóng bằng tay phải.', 'I throw the ball with my right hand.')
  },
  {
    ja: '{市|し}（　　）{所|しょ}はどこですか？',
    choices: ['投', '伝', '役'],
    answer: '役',
    word: w('{市|し}{役|やく}{所|しょ}', 'tòa thị chính', 'city hall'),
    why: b('Tòa thị chính ở đâu?', 'Where is the city hall?')
  },
  {
    ja: 'あの{角|かど}を（　　）がってください。',
    choices: ['田', '曲', '画'],
    answer: '曲',
    word: w('{曲|ま}がって', 'rẽ (thể て của 曲がります)', 'turn (て form of 曲がります)'),
    why: b('Hãy rẽ ở góc đường kia.', 'Please turn at that corner.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{来|らい}{週|しゅう}のパーティーに__出席します__。',
    meaning: b('Tôi sẽ dự bữa tiệc tuần sau.', "I'll attend the party next week."),
    choices: ['でせきします', 'しゅっせきします', 'しゅつせきします'],
    answer: 'しゅっせきします',
    word: words.attend
  },
  {
    ja: '{夜|よる}の{山|やま}は__危険__です。',
    meaning: b('Núi vào ban đêm rất nguy hiểm.', 'Mountains are dangerous at night.'),
    choices: ['きけん', 'しけん', 'きげん'],
    answer: 'きけん',
    word: words.danger
  },
  {
    ja: 'この{中|なか}は__立入禁止__です。',
    meaning: b('Bên trong này cấm vào.', 'No entry beyond this point.'),
    choices: ['たちはいりきんし', 'たちいりちゅうし', 'たちいりきんし'],
    answer: 'たちいりきんし',
    word: words.noEntry
  },
  {
    ja: 'すみません。__出口__はどこですか？',
    meaning: b('Xin lỗi, lối ra ở đâu ạ?', 'Excuse me, where is the exit?'),
    choices: ['でぐち', 'いりぐち', 'でくち'],
    answer: 'でぐち',
    word: words.exit
  },
  {
    ja: '{子|こ}どもが{犬|いぬ}に__触りました__。',
    meaning: b('Đứa bé đã sờ con chó.', 'The child touched the dog.'),
    choices: ['まわりました', 'さわりました', 'すわりました'],
    answer: 'さわりました',
    word: w('{触|さわ}りました', 'đã chạm, đã sờ', 'touched')
  },
  {
    ja: '{１０分|じゅっぷん}で__戻ります__。',
    meaning: b('10 phút nữa tôi quay lại.', "I'll be back in ten minutes."),
    choices: ['かえります', 'もどります', 'とまります'],
    answer: 'もどります',
    word: words.goBack
  },
  {
    ja: '{銀|ぎん}{行|こう}の{前|まえ}を__曲がります__。',
    meaning: b('Tôi rẽ ở trước ngân hàng.', 'I turn in front of the bank.'),
    choices: ['まがります', 'あがります', 'さがります'],
    answer: 'まがります',
    word: words.turn
  },
  {
    ja: '{先|せん}{生|せい}の{話|はなし}を{友|とも}{達|だち}に__伝えます__。',
    meaning: b(
      'Tôi truyền đạt lại lời thầy nói cho một người bạn.',
      'I pass on what the teacher said to a friend.'
    ),
    choices: ['こたえます', 'おしえます', 'つたえます'],
    answer: 'つたえます',
    word: words.tell
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'にもつ',
    after: '',
    choices: ['何物', '荷物', '花物', '荷持'],
    answer: '荷物',
    word: words.luggage
  },
  {
    reading: 'な',
    after: 'げます',
    choices: ['持', '役', '拾', '投'],
    answer: '投',
    word: words.throw
  },
  {
    reading: 'す',
    after: 'います',
    choices: ['吸', '味', '知', '飲'],
    answer: '吸',
    word: words.smoke
  },
  {
    reading: 'いりぐち',
    after: '',
    choices: ['人口', '入口', '八口', '出口'],
    answer: '入口',
    word: words.entrance
  },
  {
    reading: 'はじ',
    after: 'まります',
    choices: ['妹', '好', '始', '姉'],
    answer: '始',
    word: words.begin
  },
  {
    reading: 'しようきんし',
    after: '',
    choices: ['使用禁止', '便用禁止', '使用禁正', '仕用禁止'],
    answer: '使用禁止',
    word: words.noUse
  }
];

const meaningChoice = {
  seat: b('chỗ ngồi', 'seat'),
  luggage: b('hành lý', 'luggage, load'),
  dangerous: b('nguy hiểm', 'danger'),
  steep: b('hiểm trở', 'steep, risky'),
  forbid: b('cấm', 'to forbid'),
  touch: b('chạm, sờ', 'to touch'),
  throw: b('ném', 'to throw'),
  suck: b('hút, hít vào', 'to draw in, to inhale'),
  pass: b('truyền lại', 'to pass on'),
  bend: b('cong, rẽ', 'to bend, to turn'),
  back: b('quay lại', 'to go back'),
  degree: b('độ, lần', 'degree, time'),
  what: b('cái gì', 'what'),
  flower: b('hoa', 'flower'),
  color: b('màu sắc', 'color'),
  hold: b('cầm, mang', 'to hold, to carry'),
  taste: b('vị, mùi vị', 'taste'),
  meet: b('gặp', 'to meet'),
  field: b('ruộng', 'rice field'),
  place: b('nơi, chỗ', 'place'),
  stop: b('dừng', 'to stop')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '席',
    choices: [meaningChoice.degree, meaningChoice.what, meaningChoice.seat, meaningChoice.back],
    answer: meaningChoice.seat,
    word: words.seat
  },
  {
    kanji: '荷',
    choices: [meaningChoice.luggage, meaningChoice.what, meaningChoice.flower, meaningChoice.hold],
    answer: meaningChoice.luggage,
    word: words.luggage
  },
  {
    kanji: '危',
    choices: [
      meaningChoice.color,
      meaningChoice.dangerous,
      meaningChoice.forbid,
      meaningChoice.stop
    ],
    answer: meaningChoice.dangerous,
    word: words.danger
  },
  {
    kanji: '禁',
    choices: [meaningChoice.stop, meaningChoice.seat, meaningChoice.touch, meaningChoice.forbid],
    answer: meaningChoice.forbid,
    word: words.noUse
  },
  {
    kanji: '触',
    choices: [
      meaningChoice.touch,
      meaningChoice.throw,
      meaningChoice.bend,
      meaningChoice.dangerous
    ],
    answer: meaningChoice.touch,
    word: words.touch
  },
  {
    kanji: '投',
    choices: [meaningChoice.hold, meaningChoice.back, meaningChoice.throw, meaningChoice.pass],
    answer: meaningChoice.throw,
    word: words.throw
  },
  {
    kanji: '吸',
    choices: [meaningChoice.taste, meaningChoice.suck, meaningChoice.what, meaningChoice.throw],
    answer: meaningChoice.suck,
    word: words.smoke
  },
  {
    kanji: '伝',
    choices: [meaningChoice.meet, meaningChoice.suck, meaningChoice.touch, meaningChoice.pass],
    answer: meaningChoice.pass,
    word: words.tell
  },
  {
    kanji: '曲',
    choices: [meaningChoice.field, meaningChoice.luggage, meaningChoice.bend, meaningChoice.color],
    answer: meaningChoice.bend,
    word: words.turn
  },
  {
    kanji: '戻',
    choices: [meaningChoice.back, meaningChoice.place, meaningChoice.degree, meaningChoice.meet],
    answer: meaningChoice.back,
    word: words.goBack
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '席',
    hanViet: 'TỊCH',
    meanings: [meaningChoice.seat],
    kun: [],
    on: ['せき'],
    words: [words.seat, words.attend],
    extraWords: [
      w('{予|よ}{約|やく}{席|せき}', 'chỗ đã đặt trước', 'reserved seat'),
      w('{欠|けっ}{席|せき}します', 'vắng mặt', 'to be absent')
    ]
  },
  {
    char: '荷',
    hanViet: 'HÀ',
    meanings: [meaningChoice.luggage],
    kun: ['に'],
    on: [],
    words: [words.luggage]
  },
  {
    char: '危',
    hanViet: 'NGUY',
    meanings: [meaningChoice.dangerous],
    kun: ['あぶ'],
    on: ['き'],
    words: [words.danger],
    extraWords: [
      w('{危|あぶ}ない', 'nguy hiểm (cách nói thường ngày)', 'dangerous (everyday word)')
    ]
  },
  {
    char: '険',
    hanViet: 'HIỂM',
    meanings: [meaningChoice.steep],
    kun: [],
    on: ['けん'],
    words: [words.danger],
    extraWords: [w('{保|ほ}{険|けん}', 'bảo hiểm', 'insurance')]
  },
  {
    char: '禁',
    hanViet: 'CẤM',
    meanings: [meaningChoice.forbid],
    kun: [],
    on: ['きん'],
    words: [words.noEntry, words.noUse],
    extraWords: [
      w('{駐|ちゅう}{車|しゃ}{禁|きん}{止|し}', 'cấm đỗ xe', 'No Parking'),
      w('{禁|きん}{煙|えん}', 'cấm hút thuốc', 'No Smoking')
    ]
  },
  {
    char: '触',
    hanViet: 'XÚC',
    meanings: [meaningChoice.touch],
    kun: ['さわ'],
    on: [],
    words: [words.touch]
  },
  {
    char: '投',
    hanViet: 'ĐẦU',
    meanings: [meaningChoice.throw],
    kun: ['な'],
    on: [],
    words: [words.throw]
  },
  {
    char: '吸',
    hanViet: 'HẤP',
    meanings: [meaningChoice.suck],
    kun: ['す'],
    on: ['きゅう'],
    words: [words.smoke],
    extraWords: [w('{呼|こ}{吸|きゅう}', 'hô hấp, hơi thở', 'breathing')]
  },
  {
    char: '伝',
    hanViet: 'TRUYỀN',
    meanings: [meaningChoice.pass],
    kun: ['つた'],
    on: ['でん'],
    words: [words.tell],
    extraWords: [w('{伝|でん}{言|ごん}', 'lời nhắn', 'message')]
  },
  {
    char: '曲',
    hanViet: 'KHÚC',
    meanings: [meaningChoice.bend, b('bản nhạc', 'piece of music')],
    kun: ['ま'],
    on: ['きょく'],
    words: [words.turn],
    extraWords: [w('{曲|きょく}', 'ca khúc, bản nhạc', 'song, piece of music')]
  },
  {
    char: '戻',
    hanViet: 'LỆ',
    meanings: [meaningChoice.back],
    kun: ['もど'],
    on: [],
    words: [words.goBack],
    extraWords: [w('{戻|もど}します', 'để lại chỗ cũ, trả về chỗ cũ', 'to put back')]
  }
];

const unit33Content: Unit33Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{入|いり}{口|ぐち}',
        meaning: b('lối vào', 'entrance')
      },
      {
        word: '{出|で}{口|ぐち}',
        meaning: b('lối ra', 'exit')
      },
      {
        word: '{危|き}{険|けん}',
        meaning: b('nguy hiểm', 'danger')
      },
      {
        word: '{立|たち}{入|いり}{禁|きん}{止|し}',
        meaning: b('cấm vào', 'No Entry')
      },
      {
        word: '{荷|に}{物|もつ}',
        meaning: b('hành lý', 'luggage')
      }
    ],
    streetNote: b(
      'Bãi đỗ xe có 入口 (lối vào) và 出口 (lối ra). Bên cạnh là công trường: biển 危険 báo nguy hiểm, biển 立入禁止 không cho người ngoài vào. Người xách 荷物 (hành lý) phải đi vòng.',
      'The parking lot has an 入口 (entrance) and an 出口 (exit). Next to it is a building site: 危険 warns of danger and 立入禁止 keeps people out. The person with the 荷物 (luggage) has to walk around it.'
    ),
    scenes: [
      {
        id: 'throw',
        word: '{投|な}げます',
        meaning: b('ném', 'to throw')
      },
      {
        id: 'touch',
        word: '{触|さわ}ります',
        meaning: b('chạm, sờ', 'to touch')
      },
      {
        id: 'turn',
        word: '{曲|ま}がります',
        meaning: b('rẽ, quẹo', 'to turn')
      }
    ]
  },
  partA: {
    kanji: '席荷危険禁触',
    groups: groupsA,
    tables: [enterTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '投吸伝曲戻',
    groups: groupsB,
    tables: [prohibitTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '33-A',
        '33-B'
      ),
      questions: signQuestions
    },
    {
      title: b('Chọn động từ', 'Choose the verb'),
      hint: taskHint(
        'Để ý trợ từ đứng trước chỗ trống.',
        'Watch the particle before the blank.',
        '33-A',
        '33-B'
      ),
      questions: verbQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '33-A',
        '33-B'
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
export function getUnit33Content(locale: Locale): Unit33Content {
  return unitContentIn(unit33Content, locale);
}
