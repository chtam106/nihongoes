import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import { man, person, woman } from '@/features/kanji-n5/people.ts';
import type { KanjiQuestion } from '@/features/kanji-n5/questions.ts';
import {
  b,
  taskHint,
  w,
  type TaskQuestion,
  type WordQuestion
} from '@/features/kanji-n5/unit-content.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import {
  reviewContentIn,
  type PartQuestion,
  type ReviewContent,
  type ReviewPart
} from '@/features/kanji-n4/review-content.ts';

/** Unit 22: the kanji of Kanji N5 by the part above, below or around them. Written for this page only. */

/** What the opening picture says. */
export type Unit22Picture<T = string> = {
  placesCaption: T;
  places: Unit22Place<T>[];
  scenes: Unit22Scene<T>[];
  note: T;
};

export type Unit22Place<T = string> = {
  id: 'top' | 'bottom' | 'topLeft' | 'bottomLeft' | 'around';
  char: string;
  label: T;
};

export type Unit22Scene<T = string> = {
  id: 'man' | 'calm' | 'between';
  /** `田＋力 ＝ 男` */
  equation: string;
  word: string;
  meaning: T;
};

export type Unit22Content<T = string> = ReviewContent<T> & { picture: Unit22Picture<T> };

const words = {
  high: w(
    '{高|たか}い',
    'cao (núi, tòa nhà, ...); đắt',
    'high, tall (mountains, buildings, ...); expensive'
  ),
  tokyo: w('{東|とう}{京|きょう}', 'Tokyo', 'Tokyo'),
  thatPerson: w('あの{方|かた}', 'vị kia (lịch sự)', 'that person (over there; polite)'),
  stand: w('{立|た}ちます', 'đứng, đứng dậy', 'to stand, to stand up'),
  night: w('{夜|よる}', 'đêm, buổi đêm', 'night'),
  sixthDay: w('{六|むい}{日|か}', 'ngày mùng 6', 'the sixth (day of the month)'),
  today: w('{今日|きょう}', 'hôm nay', 'today'),
  eat: w('{食|た}べます', 'ăn', 'to eat'),
  friday: w('{金|きん}{曜|よう}{日|び}', 'thứ sáu (trong tuần)', 'Friday'),
  meet: w('{会|あ}います', 'gặp (ai đó)', 'to meet (someone)'),
  tenMinutes: w('{１０分|じゅっぷん}', '10 phút', '10 minutes'),
  byOneself: w('{自|じ}{分|ぶん}で', 'tự mình (làm, không nhờ ai)', 'by oneself (with no help)'),
  photo: w('{写|しゃ}{真|しん}', 'ảnh chụp', 'photograph'),
  old: w('{古|ふる}い', 'cũ, cổ (đồ vật, nhà cửa, ...)', 'old (things, houses, ...)'),
  south: w('{南|みなみ}', 'phía nam, hướng nam', 'south'),
  english: w('{英|えい}{語|ご}', 'tiếng Anh', 'English (language)'),
  tea: w('お{茶|ちゃ}', 'trà, trà xanh', 'tea, green tea'),
  flower: w('{花|はな}', 'hoa', 'flower'),
  front: w('{前|まえ}', 'phía trước, đằng trước', 'in front'),
  olderBrother: w(
    '{兄|あに}',
    'anh trai (của tôi, dùng khi nói với người ngoài)',
    'older brother (your own)'
  ),
  foot: w('{足|あし}', 'chân', 'leg, foot'),
  bankEmployee: w('{銀|ぎん}{行|こう}{員|いん}', 'nhân viên ngân hàng', 'bank employee'),
  lastYear: w('{去|きょ}{年|ねん}', 'năm ngoái', 'last year'),
  red: w('{赤|あか}い', 'đỏ', 'red'),
  classroom: w('{教|きょう}{室|しつ}', 'phòng học', 'classroom'),
  window: w('{窓|まど}', 'cửa sổ', 'window'),
  kanji: w('{漢|かん}{字|じ}', 'chữ Hán', 'kanji'),
  cheap: w('{安|やす}い', 'rẻ', 'cheap'),
  house: w('{家|いえ}', 'ngôi nhà', 'house'),
  sleep: w('{寝|ね}ます', 'ngủ, đi ngủ', 'to sleep, to go to bed'),
  walk: w('{歩|ある}きます', 'đi bộ', 'to walk'),
  doctor: w('{医|い}{者|しゃ}', 'bác sĩ', 'doctor'),
  think: w('{考|かんが}えます', 'suy nghĩ, cân nhắc', 'to think about, to consider'),
  early: w('{早|はや}い', 'sớm', 'early'),
  buy: w('{買|か}います', 'mua', 'to buy'),
  man: w('{男|おとこ}の{人|ひと}', 'người đàn ông', 'man'),
  boy: w('{男|おとこ}の{子|こ}', 'bé trai, cậu bé', 'boy'),
  haveOpinion: w('{思|おも}います', 'nghĩ, thấy (nêu ý kiến)', 'to think (to have an opinion)'),
  music: w('{音|おん}{楽|がく}', 'âm nhạc', 'music'),
  sound: w('{音|おと}', 'âm thanh, tiếng', 'sound'),
  meaning: w('{意|い}{味|み}', 'nghĩa, ý nghĩa', 'meaning'),
  university: w('{大|だい}{学|がく}', 'trường đại học', 'university'),
  cafeteria: w('{食|しょく}{堂|どう}', 'nhà ăn, căng tin', 'cafeteria, dining hall'),
  wear: w('{着|き}ます', 'mặc (áo, váy liền, ...)', 'to put on, to wear (a shirt, a dress, ...)'),
  arrive: w('{着|つ}きます', 'đến nơi, tới nơi', 'to arrive'),
  electricity: w('{電|でん}{気|き}', 'điện, đèn điện', 'electricity, electric light'),
  train: w('{電|でん}{車|しゃ}', 'tàu điện', 'train'),
  teacher: w(
    '{先|せん}{生|せい}',
    'thầy, cô, giáo viên (cách gọi kính trọng, không nói về mình)',
    'teacher (respectful; not used for yourself)'
  ),
  well: w('{元|げん}{気|き} [な]', 'khỏe, khỏe mạnh', 'healthy, well'),
  sell: w('{売|う}ります', 'bán', 'to sell'),
  see: w('{見|み}ます', 'nhìn, xem', 'to look at, to see, to watch'),
  student: w('{学|がく}{生|せい}', 'sinh viên, học sinh', 'student'),
  fun: w('{楽|たの}しい', 'vui', 'fun, enjoyable'),
  spring: w('{春|はる}', 'mùa xuân', 'spring'),
  write: w('{書|か}きます', 'viết', 'to write'),
  bad: w('{悪|わる}い', 'xấu, tệ (không tốt)', 'bad'),
  black: w('{黒|くろ}い', 'đen', 'black'),
  fish: w('{魚|さかな}', 'cá', 'fish'),
  companyEmployee: w('{会|かい}{社|しゃ}{員|いん}', 'nhân viên công ty', 'company employee'),
  lend: w('{貸|か}します', 'cho mượn, cho vay', 'to lend'),
  friend: w('{友|とも}{達|だち}', 'bạn bè, người bạn', 'friend'),
  right: w('{右|みぎ}', 'bên phải', 'right (side)'),
  left: w('{左|ひだり}', 'bên trái', 'left (side)'),
  shop: w('{店|みせ}', 'cửa hàng, tiệm, quán', 'shop, store, small restaurant'),
  once: w('{一|いち}{度|ど}', 'một lần', 'once'),
  wide: w('{広|ひろ}い', 'rộng', 'spacious, wide'),
  room: w('{部屋|へや}', 'căn phòng', 'room'),
  noon: w('{昼|ひる}', 'buổi trưa', 'noon, midday'),
  hospital: w('{病|びょう}{院|いん}', 'bệnh viện', 'hospital'),
  building: w('{建|たて}{物|もの}', 'tòa nhà, công trình xây dựng', 'building'),
  road: w('{道|みち}', 'đường, lối đi', 'road, way'),
  near: w('{近|ちか}い', 'gần (địa điểm hoặc thời gian)', 'near, close (in place or time)'),
  send: w(
    '{送|おく}ります',
    'gửi (đồ, thư, ...); đưa, tiễn (người)',
    'to send (things, letters, ...); to see (someone) off'
  ),
  nextWeek: w('{来|らい}{週|しゅう}', 'tuần sau', 'next week'),
  drive: w('{運|うん}{転|てん}します', 'lái (xe)', 'to drive'),
  getUp: w('{起|お}きます', 'dậy, thức dậy', 'to get up, to wake up'),
  study: w('{勉|べん}{強|きょう}します', 'học, học bài (nói chung)', 'to study (in general)'),
  map: w('{地|ち}{図|ず}', 'bản đồ', 'map'),
  country: w('{国|くに}', 'đất nước', 'country'),
  myWife: w(
    '{家|か}{内|ない}',
    'vợ (của tôi, cách nói khiêm tốn, dùng khi nói với người ngoài)',
    'wife (your own, humble)'
  ),
  meat: w('{肉|にく}', 'thịt', 'meat'),
  thousandYen: w('{１,０００|せん}{円|えん}', '1.000 yên', '1,000 yen'),
  same: w('{同|おな}じ', 'giống nhau, cùng một', 'the same'),
  open: w('{開|あ}けます', 'mở (cửa, cửa sổ, ...)', 'to open (a door, a window, ...)'),
  close: w('{閉|し}めます', 'đóng (cửa, cửa sổ, ...)', 'to close (a door, a window, ...)'),
  time: w('{時|じ}{間|かん}', 'thời gian', 'time'),
  between: w('{間|あいだ}', 'ở giữa (hai vật)', 'between (two things)'),
  listen: w('{聞|き}きます', 'nghe', 'to listen, to hear'),
  movie: w('{映|えい}{画|が}', 'phim, điện ảnh', 'movie, film')
};

const partsA: ReviewPart<Bilingual>[] = [
  {
    glyph: '亠',
    sense: b('Đầu: như cái nắp hay chóp mái', 'Lid: like a cover or the peak of a roof'),
    kanji: '高京方立夜六',
    words: [words.high, words.tokyo, words.thatPerson, words.stand, words.night, words.sixthDay],
    notes: [
      b(
        '高 và 京 vốn vẽ một tòa nhà cao có mái. Trong 方, 立, 夜 và 六, phần này chỉ giống về hình, không gợi nghĩa.',
        '高 and 京 were once pictures of a tall building with a roof. In 方, 立, 夜 and 六 the shape is the same, but it gives no hint.'
      )
    ]
  },
  {
    glyph: '𠆢',
    sense: b('Nhân ở phía trên: trông như mái nhà', '人 written on top: it looks like a roof'),
    kanji: '今食金会',
    words: [words.today, words.eat, words.friday, words.meet],
    notes: [
      b(
        'Bốn chữ có cùng một mái, hãy nhìn phần dưới: 今 ngắn nhất, 食 có phần giống 日 ở giữa, 金 có hai chấm nhỏ ở gần đáy, 会 có 二 và ム.',
        'All four share the roof, so look below it: 今 is the shortest, 食 has a part like 日 in the middle, 金 has two small dots near the bottom, and 会 has 二 and ム.'
      )
    ]
  },
  {
    glyph: '八',
    sense: b('Bát: chia ra hai bên', 'Eight: two sides moving apart'),
    kanji: '分',
    words: [words.tenMinutes, words.byOneself],
    notes: [
      b(
        '分 là chia ra (八) bằng dao (刀). Hai nét của 八 tách rời nhau, còn hai nét của 𠆢 chạm nhau ở đỉnh.',
        '分 is to split apart (八) with a knife (刀). The two strokes of 八 stay apart, while those of 𠆢 touch.'
      ),
      b(
        '分 đọc là ぶん trong 自分で, đọc là ふん hoặc ぷん khi nói số phút: ５分 (ごふん), １０分 (じゅっぷん).',
        '分 is ぶん in 自分で, and ふん or ぷん when you count minutes: ５分 (ごふん), １０分 (じゅっぷん).'
      )
    ]
  },
  {
    glyph: '冖',
    sense: b('Mịch: tấm vải phủ, không gợi nghĩa trong 写', 'Cover: a cloth on top. No hint in 写'),
    kanji: '写',
    words: [words.photo],
    notes: [
      b(
        '冖 không có nét chấm trên đỉnh. Có thêm nét chấm là 宀 (mái nhà, phần 22-B).',
        '冖 has no dot on top. With a dot it is 宀 (roof, section 22-B).'
      )
    ]
  },
  {
    glyph: '十',
    sense: b(
      'Thập: giống chữ 十 (mười), không gợi nghĩa',
      'Looks like 十 (ten), but gives no hint'
    ),
    kanji: '古南真',
    words: [words.old, words.south, words.photo],
    notes: [
      b(
        'Để dễ nhớ: chuyện đã qua mười (十) đời miệng (口) kể lại là chuyện cũ (古).',
        'To remember it: a story told by ten (十) mouths (口), one after another, is old (古).'
      )
    ]
  },
  {
    glyph: '艹',
    sense: b('Thảo: cỏ cây', 'Grass: plants'),
    kanji: '英茶花',
    words: [words.english, words.tea, words.flower],
    notes: [
      b(
        'Hoa (花) và trà (茶) đều là cây cỏ. 英 vốn có nghĩa là hoa, nay hay gặp nhất trong 英語 (tiếng Anh).',
        'Flowers (花) and tea (茶) are plants. 英 once meant a flower. Today you mostly see it in 英語 (English).'
      )
    ]
  }
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{会|かい}{議|ぎ}は{来|らい}{月|げつ}の__{六|むい}{日|か}__です。',
      meaning: b(
        'Cuộc họp vào ngày mùng 6 tháng sau.',
        'The meeting is on the sixth of next month.'
      )
    }
  ],
  [
    {
      speaker: man('社員'),
      ja: 'ドアの{前|まえ}に__{立|た}って__いる{人|ひと}はどなたですか？',
      meaning: b('Người đang đứng trước cửa là ai vậy?', 'Who is the person standing by the door?')
    },
    {
      speaker: woman('受付'),
      ja: '__あの{方|かた}__は__{東|とう}{京|きょう}__の{会|かい}{社|しゃ}の{社|しゃ}{長|ちょう}です。',
      meaning: b(
        'Vị kia là giám đốc một công ty ở Tokyo.',
        'That is the president of a company in Tokyo.'
      )
    }
  ],
  [
    {
      ja: '__{金|きん}{曜|よう}{日|び}__の__{夜|よる}__、{高|こう}{校|こう}の{友|とも}{達|だち}に__{会|あ}いました__。',
      meaning: b(
        'Tối thứ sáu tôi đã gặp một người bạn hồi cấp ba.',
        'On Friday night I met a friend from high school.'
      )
    }
  ],
  [
    {
      ja: '__{今日|きょう}__は{時|じ}{間|かん}がありませんでしたから、{朝|あさ}ごはんを__{食|た}べませんでした__。',
      meaning: b(
        'Hôm nay không có thời gian nên tôi không ăn sáng.',
        "I had no time today, so I didn't eat breakfast."
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'きれいな__{花|はな}__ですね。',
      meaning: b('Hoa đẹp quá nhỉ.', 'What beautiful flowers!')
    },
    {
      speaker: person('ケン'),
      ja: 'ええ。でも、とても__{高|たか}い__です。',
      meaning: b('Ừ. Nhưng đắt lắm.', 'Yes. But they are very expensive.')
    }
  ],
  [
    {
      ja: 'うちから{駅|えき}まで、{歩|ある}いて__{１０分|じゅっぷん}__ぐらいです。',
      meaning: b(
        'Từ nhà tôi đến ga đi bộ mất khoảng 10 phút.',
        'It takes about 10 minutes to walk from my home to the station.'
      )
    }
  ],
  [
    {
      ja: '{父|ちち}は{毎|まい}{朝|あさ}、__{自|じ}{分|ぶん}で____お{茶|ちゃ}__をいれます。',
      meaning: b('Mỗi sáng bố tôi tự pha trà.', 'My father makes his own tea every morning.')
    }
  ],
  [
    {
      speaker: person('ミラー'),
      ja: 'これはどこの__{写|しゃ}{真|しん}__ですか？',
      meaning: b('Đây là ảnh chụp ở đâu vậy?', 'Where was this photo taken?')
    },
    {
      speaker: person('中川'),
      ja: 'わたしの{町|まち}の{駅|えき}です。__{古|ふる}い__ですが、きれいですよ。',
      meaning: b(
        'Nhà ga ở thành phố quê tôi. Ga cũ nhưng đẹp lắm.',
        "It's the station in my town. It's old, but it's beautiful."
      )
    }
  ],
  [
    {
      ja: '__{南|みなみ}__の{町|まち}は、{冬|ふゆ}も{暖|あたた}かいです。',
      meaning: b(
        'Ở các thị trấn phía nam, mùa đông cũng ấm.',
        'Towns in the south are warm even in winter.'
      )
    }
  ],
  [
    {
      ja: '{姉|あね}は__{英|えい}{語|ご}__を{話|はな}すことができます。',
      meaning: b('Chị gái tôi nói được tiếng Anh.', 'My older sister can speak English.')
    }
  ]
];

const partsB: ReviewPart<Bilingual>[] = [
  {
    glyph: '䒑',
    sense: b('Hai chấm và một nét ngang, không gợi nghĩa', 'Two dots and a line, with no hint'),
    kanji: '前',
    words: [words.front],
    notes: [
      b(
        '䒑 và 艹 (phần 22-A) dễ nhầm: 艹 có hai nét dọc cắt qua nét ngang, 䒑 có hai chấm nằm trên nét ngang.',
        '䒑 and 艹 (section 22-A) are easy to mix up: in 艹 two short strokes cross the line, in 䒑 two dots sit on top of it.'
      )
    ]
  },
  {
    glyph: '口',
    sense: b('Khẩu: cái miệng, cái đầu', 'Mouth: a mouth, a head'),
    kanji: '兄足員',
    words: [words.olderBrother, words.foot, words.bankEmployee],
    notes: [
      b(
        'Chữ 兄 vẽ một người có cái đầu to (口) trên hai chân (儿). Trong 足 và 員, phần này chỉ trông giống cái miệng.',
        '兄 shows a person with a big head (口) on two legs (儿). In 足 and 員 this part only looks like a mouth.'
      )
    ]
  },
  {
    glyph: '土',
    sense: b(
      'Thổ: giống chữ 土 (đất), không gợi nghĩa',
      'Looks like 土 (earth), but gives no hint'
    ),
    kanji: '去赤',
    words: [words.lastYear, words.red],
    notes: [
      b(
        'Dưới 土 của 去 là ム, dưới 土 của 赤 là bốn nét tỏa xuống.',
        'Under 土, 去 has ム, while 赤 has four strokes spreading downward.'
      )
    ]
  },
  {
    glyph: '宀',
    sense: b('Miên: mái nhà', 'Roof: a house'),
    kanji: '室窓字安家寝',
    words: [words.classroom, words.window, words.kanji, words.cheap, words.house, words.sleep],
    notes: [
      b(
        'Nhiều chữ có 宀 nói về nhà cửa: ngôi nhà (家), căn phòng (室), cửa sổ (窓), chỗ ngủ (寝).',
        'Many kanji with 宀 are about houses: a house (家), a room (室), a window (窓), a place to sleep (寝).'
      ),
      b(
        '安 là người phụ nữ (女) ngồi yên dưới mái nhà, nên có nghĩa là yên ổn, như trong 安心します (あんしんします, yên tâm). Trong 安い, chữ này có nghĩa là rẻ.',
        '安 is a woman (女) sitting quietly under a roof, so it means calm, as in 安心します (あんしんします, to feel at ease). In 安い it means cheap.'
      )
    ]
  },
  {
    glyph: '止',
    sense: b('Chỉ: bàn chân; dừng lại', 'Foot; to stop'),
    kanji: '歩',
    words: [words.walk],
    notes: [
      b(
        '止 vốn vẽ một bàn chân, nên có trong 歩 (đi bộ). Đứng một mình, 止 có nghĩa là dừng: 止めます.',
        '止 was once a picture of a foot, so it is part of 歩 (to walk). On its own it means to stop: 止めます.'
      )
    ]
  },
  {
    glyph: '耂',
    sense: b('Lão: người già, không gợi nghĩa trong 者 và 考', 'Old person. No hint in 者 and 考'),
    kanji: '者考',
    words: [words.doctor, words.think],
    notes: [
      b(
        '者 và 考 chỉ khác phần dưới: 者 có 日, 考 có một nét gập có móc.',
        '者 and 考 differ only at the bottom: 者 has 日, 考 has a bent stroke with a hook.'
      )
    ]
  }
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '__{兄|あに}__は__{去|きょ}{年|ねん}__、__{医|い}{者|しゃ}__になりました。',
      meaning: b(
        'Năm ngoái anh trai tôi trở thành bác sĩ.',
        'My older brother became a doctor last year.'
      )
    }
  ],
  [
    {
      ja: 'あの__{銀|ぎん}{行|こう}{員|いん}__は、とても{親|しん}{切|せつ}です。',
      meaning: b('Nhân viên ngân hàng kia rất tốt bụng.', 'That bank employee is very kind.')
    }
  ],
  [
    {
      ja: '{駅|えき}の__{前|まえ}__に__{安|やす}い__ホテルがあります。',
      meaning: b(
        'Trước nhà ga có một khách sạn rẻ.',
        'There is a cheap hotel in front of the station.'
      )
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: '{暑|あつ}いですね。__{教|きょう}{室|しつ}__の__{窓|まど}__を{開|あ}けましょうか？',
      meaning: b(
        'Nóng thầy nhỉ. Em mở cửa sổ phòng học nhé?',
        "It's hot, isn't it? Shall I open the classroom window?"
      )
    },
    {
      speaker: person('山田'),
      ja: 'ええ、お{願|ねが}いします。',
      meaning: b('Ừ, nhờ em.', 'Yes, please.')
    }
  ],
  [
    {
      ja: '__{漢|かん}{字|じ}__の{読|よ}み{方|かた}を{先|せん}{生|せい}に{聞|き}きました。',
      meaning: b('Tôi đã hỏi thầy cách đọc chữ Hán.', 'I asked the teacher how to read the kanji.')
    }
  ],
  [
    {
      ja: 'たくさん__{歩|ある}きました__から、__{足|あし}__が{痛|いた}いです。',
      meaning: b('Tôi đi bộ nhiều nên bị đau chân.', 'I walked a lot, so my legs hurt.')
    }
  ],
  [
    {
      ja: 'きのうは{疲|つか}れましたから、{早|はや}く__{寝|ね}ました__。',
      meaning: b(
        'Hôm qua tôi mệt nên đi ngủ sớm.',
        'I was tired yesterday, so I went to bed early.'
      )
    }
  ],
  [
    {
      ja: 'あの__{赤|あか}い__ドアの__{家|いえ}__に、{山|やま}{田|だ}{先|せん}{生|せい}が{住|す}んでいます。',
      meaning: b(
        'Thầy Yamada sống ở ngôi nhà có cửa màu đỏ kia.',
        'Mr. Yamada lives in that house with the red door.'
      )
    }
  ],
  [
    {
      speaker: woman('店員'),
      ja: 'どのカメラを{買|か}いますか？',
      meaning: b('Quý khách mua cái máy ảnh nào ạ?', 'Which camera are you going to buy?')
    },
    {
      speaker: man('客'),
      ja: 'すみません。もう{少|すこ}し__{考|かんが}えて__もいいですか？',
      meaning: b(
        'Xin lỗi, tôi suy nghĩ thêm một chút được không?',
        "I'm sorry. Could I think about it a little longer?"
      )
    }
  ]
];

const partsC: ReviewPart<Bilingual>[] = [
  {
    glyph: '日',
    sense: b('Nhật: mặt trời', 'Sun'),
    kanji: '早',
    words: [words.early],
    notes: [
      b(
        'Để dễ nhớ: mặt trời (日) vừa lên thì trời còn sớm (早).',
        'To remember it: when the sun (日) has just come up, it is still early (早).'
      )
    ]
  },
  {
    glyph: '罒',
    sense: b('Võng: cái lưới', 'Net'),
    kanji: '買',
    words: [words.buy],
    notes: [
      b(
        '買 gồm cái lưới (罒) và vỏ sò (貝). Ngày xưa vỏ sò được dùng làm tiền.',
        '買 has a net (罒) and a shell (貝). Long ago shells were used as money.'
      )
    ]
  },
  {
    glyph: '田',
    sense: b('Điền: ruộng lúa', 'Rice field'),
    kanji: '男思',
    words: [words.man, words.haveOpinion],
    notes: [
      b(
        '男 là sức lực (力) ở ngoài ruộng (田). Trong 思, phần này chỉ trông giống 田, không liên quan đến ruộng.',
        '男 is strength (力) in the rice field (田). In 思 this part only looks like 田 and has nothing to do with fields.'
      )
    ]
  },
  {
    glyph: '立',
    sense: b(
      'Lập: giống chữ 立 (đứng), không gợi nghĩa',
      'Looks like 立 (stand), but gives no hint'
    ),
    kanji: '音意',
    words: [words.music, words.sound, words.meaning],
    notes: [
      b(
        '音 đọc là おと khi đứng một mình, đọc là おん trong 音楽.',
        '音 is おと on its own and おん in 音楽.'
      ),
      b('意 là 音 thêm 心 (trái tim) ở dưới.', '意 is 音 with 心 (heart) under it.')
    ]
  },
  {
    glyph: '⺍',
    sense: b('Ba nét ngắn, không gợi nghĩa', 'Three short strokes, with no hint'),
    kanji: '学',
    words: [words.university],
    notes: [
      b(
        'Ba nét này cùng nét phủ 冖 nằm trên chữ 子: đứa trẻ (子) đi học.',
        'These strokes and the cover 冖 sit on top of 子: a child (子) who goes to school.'
      )
    ]
  },
  {
    glyph: '⺌',
    sense: b(
      'Tiểu: giống chữ 小 (nhỏ), không gợi nghĩa',
      'Looks like 小 (small), but gives no hint'
    ),
    kanji: '堂',
    words: [words.cafeteria],
    notes: [
      b(
        '⺌ và ⺍ khác nhau ở nét giữa: trong 堂 (⺌) nét giữa thẳng đứng, trong 学 (⺍) cả ba nét đều nghiêng.',
        '⺌ and ⺍ differ in the middle: it is straight in 堂 (⺌), while all three strokes slant in 学 (⺍).'
      )
    ]
  },
  {
    glyph: '⺶',
    sense: b(
      'Dương: giống con cừu (羊), không gợi nghĩa',
      'Looks like 羊 (sheep), but gives no hint'
    ),
    kanji: '着',
    words: [words.wear, words.arrive],
    notes: [
      b(
        '着 có hai cách đọc: シャツを着ます (きます, mặc), 駅に着きます (つきます, đến nơi). Trợ từ đứng trước cho biết đọc thế nào: を là mặc, に là đến nơi.',
        '着 has two readings: シャツを着ます (きます, to put on) and 駅に着きます (つきます, to arrive). The particle before it tells you: を for wearing, に for arriving.'
      )
    ]
  },
  {
    glyph: '⻗',
    sense: b('Vũ: mưa, thời tiết', 'Rain: weather'),
    kanji: '電',
    words: [words.electricity, words.train],
    notes: [
      b(
        '⻗ là chữ 雨 khi nằm ở phía trên. 電 vốn là tia chớp trong cơn mưa, nay là điện.',
        '⻗ is 雨 written on top. 電 was once the lightning in a storm. Today it is electricity.'
      )
    ]
  }
];

const usageC: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'あしたは__{早|はや}く__{起|お}きなければなりません。',
      meaning: b('Ngày mai tôi phải dậy sớm.', 'I have to get up early tomorrow.')
    }
  ],
  [
    {
      ja: 'デパートで{青|あお}いシャツを__{買|か}いました__。あした__{着|き}ます__。',
      meaning: b(
        'Tôi đã mua một cái áo sơ mi xanh ở cửa hàng bách hóa. Ngày mai tôi sẽ mặc.',
        "I bought a blue shirt at a department store. I'm going to wear it tomorrow."
      )
    }
  ],
  [
    {
      ja: 'あの{黒|くろ}い{帽|ぼう}{子|し}の__{男|おとこ}の{人|ひと}__はだれですか？',
      meaning: b('Người đàn ông đội mũ đen kia là ai?', 'Who is that man in the black hat?')
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__{大|だい}{学|がく}__の__{食|しょく}{堂|どう}__はどうですか？',
      meaning: b('Nhà ăn của trường đại học thế nào?', 'How is the university cafeteria?')
    },
    {
      speaker: person('トム'),
      ja: '{安|やす}くて、とてもおいしいと__{思|おも}います__。',
      meaning: b('Tôi thấy vừa rẻ vừa rất ngon.', "I think it's cheap and really good.")
    }
  ],
  [
    {
      ja: '{仕|し}{事|ごと}が{終|お}わってから、{好|す}きな__{音|おん}{楽|がく}__を{聞|き}きます。',
      meaning: b('Xong việc tôi nghe nhạc mình thích.', 'After work I listen to music I like.')
    }
  ],
  [
    {
      ja: 'わたしは{雨|あめ}の__{音|おと}__が{好|す}きです。',
      meaning: b('Tôi thích tiếng mưa.', 'I like the sound of rain.')
    }
  ],
  [
    {
      ja: 'ことばの__{意|い}{味|み}__がわからないとき、{辞|じ}{書|しょ}で{調|しら}べます。',
      meaning: b(
        'Khi không hiểu nghĩa của từ, tôi tra từ điển.',
        "When I don't know what a word means, I look it up in a dictionary."
      )
    }
  ],
  [
    {
      ja: '__{電|でん}{車|しゃ}__は{９時|くじ}に{京|きょう}{都|と}に__{着|つ}きます__。',
      meaning: b('Tàu đến Kyoto lúc 9 giờ.', 'The train arrives in Kyoto at 9.')
    }
  ],
  [
    {
      ja: '{寝|ね}るまえに、{部屋|へや}の__{電|でん}{気|き}__を{消|け}します。',
      meaning: b(
        'Trước khi đi ngủ, tôi tắt đèn trong phòng.',
        'I turn off the light in my room before I go to bed.'
      )
    }
  ]
];

const partsD: ReviewPart<Bilingual>[] = [
  {
    glyph: '力',
    sense: b('Lực: sức lực', 'Power: strength and effort'),
    kanji: '男',
    words: [words.boy]
  },
  {
    glyph: '儿',
    sense: b('Nhi (Nhân đi): đôi chân người', 'Legs: a person walking or standing'),
    kanji: '先元兄売見',
    words: [words.teacher, words.well, words.olderBrother, words.sell, words.see],
    notes: [
      b(
        '見 là con mắt (目) trên đôi chân (儿): người đang nhìn. 兄 là cái đầu (口) trên đôi chân.',
        '見 is an eye (目) on two legs (儿): a person looking. 兄 is a head (口) on two legs.'
      ),
      b(
        'Trong 売, phần này chỉ giống về hình, không gợi nghĩa.',
        'In 売 the shape is the same, but it gives no hint.'
      )
    ]
  },
  {
    glyph: '女',
    sense: b('Nữ: phụ nữ', 'Woman'),
    kanji: '安',
    words: [words.cheap]
  },
  {
    glyph: '子',
    sense: b('Tử: đứa trẻ', 'Child'),
    kanji: '学字',
    words: [words.student, words.kanji],
    notes: [
      b(
        '学 và 字 đều có đứa trẻ (子) ở dưới. Bên trên của 字 là mái nhà 宀, của 学 là ba nét ngắn và 冖.',
        '学 and 字 both have a child (子) below. On top, 字 has the roof 宀, 学 has three short strokes and 冖.'
      )
    ]
  },
  {
    glyph: '木',
    sense: b('Mộc: cây, gỗ', 'Tree: trees, wood'),
    kanji: '楽',
    words: [words.fun],
    notes: [
      b(
        '楽 vốn vẽ một nhạc cụ làm bằng gỗ, nên có trong 音楽 (âm nhạc). Trong từ này đọc là がく, còn trong 楽しい đọc là たの.',
        '楽 was once a picture of a wooden musical instrument, so it is part of 音楽 (music). It is がく in that word and たの in 楽しい.'
      )
    ]
  }
];

const usageD: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '{公|こう}{園|えん}で__{男|おとこ}の{子|こ}__が{犬|いぬ}と{遊|あそ}んでいます。',
      meaning: b(
        'Một cậu bé đang chơi với chó trong công viên.',
        'A boy is playing with a dog in the park.'
      )
    }
  ],
  [
    {
      ja: '{祖|そ}{母|ぼ}は{８０歳|はちじゅっさい}ですが、とても__{元|げん}{気|き}__です。',
      meaning: b('Bà tôi 80 tuổi nhưng rất khỏe.', 'My grandmother is 80, but she is very healthy.')
    }
  ],
  [
    {
      ja: '__{兄|あに}__とサッカーの{試|し}{合|あい}を__{見|み}ました__。とても__{楽|たの}しかった__です。',
      meaning: b(
        'Tôi đã xem trận bóng đá với anh trai. Rất vui.',
        'I watched a soccer game with my older brother. It was a lot of fun.'
      )
    }
  ],
  [
    {
      speaker: person('ケン'),
      ja: 'どこで{野|や}{菜|さい}を{買|か}いますか？',
      meaning: b('Chị mua rau ở đâu?', 'Where do you buy your vegetables?')
    },
    {
      speaker: person('マリア'),
      ja: '{駅|えき}の{前|まえ}のスーパーです。{新|あたら}しくて__{安|やす}い__{野|や}{菜|さい}を__{売|う}って__いますよ。',
      meaning: b(
        'Ở siêu thị trước ga. Ở đó bán rau tươi mà rẻ đấy.',
        'At the supermarket in front of the station. They sell fresh, cheap vegetables.'
      )
    }
  ],
  [
    {
      ja: '__{先|せん}{生|せい}__は、__{学|がく}{生|せい}__に__{漢|かん}{字|じ}__の{書|か}き{方|かた}を{教|おし}えています。',
      meaning: b(
        'Thầy đang dạy sinh viên cách viết chữ Hán.',
        'The teacher is teaching the students how to write kanji.'
      )
    }
  ]
];

const partsE: ReviewPart<Bilingual>[] = [
  {
    glyph: '日',
    sense: b('Nhật: mặt trời. Chỉ gợi nghĩa trong 春', 'Sun. It hints at the meaning only in 春'),
    kanji: '春書者音',
    words: [words.spring, words.write, words.doctor, words.sound],
    notes: [
      b(
        '春 là mùa mặt trời (日) ấm trở lại. Trong 書, 者 và 音, phần này chỉ trông giống mặt trời.',
        '春 is when the sun (日) gets warm again. In 書, 者 and 音 this part only looks like the sun.'
      )
    ]
  },
  {
    glyph: '心',
    sense: b('Tâm: trái tim, tình cảm, suy nghĩ', 'Heart: feelings and thoughts'),
    kanji: '悪窓意思',
    words: [words.bad, words.window, words.meaning, words.haveOpinion],
    notes: [
      b(
        '意 (ý) và 思 (nghĩ) là việc trong lòng, nên có 心. Trong 窓 (cửa sổ), 心 không gợi nghĩa.',
        'Ideas (意) and thoughts (思) are inside you, so they have 心. In 窓 (window) 心 gives no hint.'
      )
    ]
  },
  {
    glyph: '灬',
    sense: b('Bốn chấm hỏa: lửa', 'Fire: four flames'),
    kanji: '黒魚',
    words: [words.black, words.fish],
    notes: [
      b(
        '灬 là chữ 火 khi nằm ở dưới: 黒 là màu đen của muội khói. Trong 魚, bốn chấm này là cái đuôi cá, không phải lửa.',
        '灬 is 火 written at the bottom: 黒 is the black of soot. In 魚 the four dots are the tail of the fish, not fire.'
      )
    ]
  },
  {
    glyph: '貝',
    sense: b('Bối: vỏ sò, tiền', 'Shell: money'),
    kanji: '買員貸',
    words: [words.buy, words.companyEmployee, words.lend],
    notes: [
      b(
        '買 (mua) và 貸 (cho vay, cho mượn) đều liên quan đến tiền. Trong 員 phần này không gợi nghĩa.',
        'To buy (買) and to lend (貸) are both about money. In 員 this part gives no hint.'
      ),
      b(
        '貝 và 見 dễ nhầm: 貝 có hai chấm rời ở dưới, 見 có đôi chân dài (儿), chân phải có móc.',
        '貝 and 見 are easy to mix up: 貝 ends in two short strokes, 見 in two long legs (儿), the right one with a hook.'
      )
    ]
  }
];

const usageE: UsageLine<Bilingual>[][] = [
  [
    {
      ja: '__{春|はる}__になると、{暖|あたた}かくなります。',
      meaning: b('Đến mùa xuân thì trời ấm lên.', 'When spring comes, it gets warm.')
    }
  ],
  [
    {
      ja: '「お{酒|さけ}を{飲|の}まないでください」と__{医|い}{者|しゃ}__が{言|い}いました。',
      meaning: b(
        'Bác sĩ bảo tôi: "Đừng uống rượu nhé."',
        'The doctor said, "Please don\'t drink alcohol."'
      )
    }
  ],
  [
    {
      ja: 'このつまみを{右|みぎ}へ{回|まわ}すと、__{音|おと}__が{大|おお}きくなります。',
      meaning: b(
        'Vặn núm này sang phải thì tiếng sẽ to lên.',
        'Turn this knob to the right and the sound gets louder.'
      )
    }
  ],
  [
    {
      ja: 'ノートに{新|あたら}しいことばの__{意|い}{味|み}__を__{書|か}きました__。',
      meaning: b(
        'Tôi đã viết nghĩa của các từ mới vào vở.',
        'I wrote the meanings of the new words in my notebook.'
      )
    }
  ],
  [
    {
      ja: '{電|でん}{車|しゃ}の__{窓|まど}__から{富|ふ}{士|じ}{山|さん}を{見|み}ました。',
      meaning: b(
        'Tôi đã ngắm núi Phú Sĩ từ cửa sổ tàu điện.',
        'I saw Mount Fuji from the train window.'
      )
    }
  ],
  [
    {
      ja: '__{黒|くろ}い__{猫|ねこ}が__{魚|さかな}__を{食|た}べています。',
      meaning: b('Con mèo đen đang ăn cá.', 'The black cat is eating a fish.')
    }
  ],
  [
    {
      speaker: person('林'),
      ja: 'あしたは{天|てん}{気|き}が__{悪|わる}い__と__{思|おも}います__。{傘|かさ}がありますか？',
      meaning: b(
        'Tôi nghĩ ngày mai thời tiết xấu đấy. Anh có ô không?',
        'I think the weather will be bad tomorrow. Do you have an umbrella?'
      )
    },
    {
      speaker: person('高橋'),
      ja: 'いいえ。すみませんが、__{貸|か}して__ください。',
      meaning: b('Không. Phiền chị cho tôi mượn nhé.', 'No. Could you lend me one, please?')
    }
  ],
  [
    {
      ja: '{姉|あね}は__{会|かい}{社|しゃ}{員|いん}__です。{先|せん}{月|げつ}、{車|くるま}を__{買|か}いました__。',
      meaning: b(
        'Chị gái tôi là nhân viên công ty. Tháng trước chị ấy mua ô tô.',
        'My older sister is a company employee. She bought a car last month.'
      )
    }
  ]
];

const partsF: ReviewPart<Bilingual>[] = [
  {
    glyph: 'ナ',
    sense: b('Bàn tay, trông giống chữ katakana ナ', 'Hand. It looks like the katakana ナ'),
    kanji: '友右左',
    words: [words.friend, words.right, words.left],
    notes: [
      b(
        'Phần này vốn vẽ một bàn tay. Bên dưới nó, 右 có 口, 左 có 工. Nét đầu tiên cũng khác: 右 viết nét phẩy trước, 左 và 友 viết nét ngang trước. 有 (Bài 14) cũng có phần này và viết nét phẩy trước như 右.',
        'This part was once a picture of a hand. Below it, 右 has 口 and 左 has 工. The first stroke differs too: 右 starts with the slanted stroke, 左 and 友 with the horizontal line. 有 (Unit 14) has this part too and starts with the slanted stroke, like 右.'
      )
    ]
  },
  {
    glyph: '广',
    sense: b('Nghiễm: mái nhà hở một bên', 'Roof open on one side: a building'),
    kanji: '店度広',
    words: [words.shop, words.once, words.wide],
    notes: [
      b(
        'Cửa hàng (店) là một ngôi nhà. Trong 度, phần này không gợi nghĩa.',
        'A shop (店) is a building. In 度 this part gives no hint.'
      )
    ]
  },
  {
    glyph: '尸',
    sense: b('Thi: người nằm; mái nhà', 'A body lying down; a roof'),
    kanji: '屋昼',
    words: [words.room, words.noon],
    notes: [
      b(
        'Trong 屋 (nhà, cửa hàng), hãy hình dung 尸 là mái nhà. Phần trên của 昼 chỉ trông giống 尸, có thêm một nét kéo sang phải.',
        'In 屋 (house, shop) think of 尸 as a roof. The top of 昼 only looks like 尸 and has one more stroke, which sweeps to the right.'
      )
    ]
  },
  {
    glyph: '疒',
    sense: b('Nạch: bệnh tật', 'Illness'),
    kanji: '病',
    words: [words.hospital],
    notes: [
      b(
        '疒 là 广 thêm hai nét ngắn ở bên trái.',
        '疒 is 广 with two more short strokes on the left.'
      )
    ]
  },
  {
    glyph: '廴',
    sense: b('Dẫn: bước dài', 'Long stride'),
    kanji: '建',
    words: [words.building]
  },
  {
    glyph: '辶',
    sense: b('Sước: đi, con đường', 'Road: going along a road'),
    kanji: '道近達送週運',
    words: [words.road, words.near, words.friend, words.send, words.nextWeek, words.drive],
    notes: [
      b(
        '辶 có một nét chấm ở trên, 廴 thì không. Trong Kanji N5, chỉ 建 có 廴.',
        '辶 has a dot on top, 廴 does not. In Kanji N5 only 建 has 廴.'
      )
    ]
  },
  {
    glyph: '走',
    sense: b('Tẩu: chạy', 'Run'),
    kanji: '起',
    words: [words.getUp]
  },
  {
    glyph: '免',
    sense: b(
      'Miễn: trong 勉, phần này chỉ gợi âm べん, không gợi nghĩa',
      'Hints only at a sound (べん), not at the meaning'
    ),
    kanji: '勉',
    words: [words.study],
    notes: [
      b(
        'Nét cuối của 走 trong 起 và của 免 trong 勉 kéo dài sang phải để đỡ phần còn lại của chữ.',
        'The last stroke of 走 in 起, and of 免 in 勉, runs to the right and holds up the rest of the kanji.'
      )
    ]
  }
];

const usageF: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('カリナ'),
      ja: 'すみません。{銀|ぎん}{行|こう}はどこですか？',
      meaning: b('Xin lỗi, ngân hàng ở đâu ạ?', 'Excuse me. Where is the bank?')
    },
    {
      speaker: man('警官'),
      ja: 'あのスーパーの__{右|みぎ}__です。__{左|ひだり}__は{郵|ゆう}{便|びん}{局|きょく}です。',
      meaning: b(
        'Ở bên phải siêu thị kia. Bên trái là bưu điện.',
        "It's to the right of that supermarket. On the left is the post office."
      )
    }
  ],
  [
    {
      ja: '{国|くに}の__{友|とも}{達|だち}__に{日|に}{本|ほん}のお{菓|か}{子|し}を__{送|おく}りました__。',
      meaning: b(
        'Tôi đã gửi bánh kẹo Nhật Bản cho một người bạn ở quê nhà.',
        'I sent some Japanese sweets to a friend back home.'
      )
    }
  ],
  [
    {
      ja: 'この__{道|みち}__は__{広|ひろ}くない__ですから、ゆっくり__{運|うん}{転|てん}して__ください。',
      meaning: b(
        'Đường này không rộng nên anh/chị hãy lái xe chầm chậm.',
        "This road isn't wide, so please drive slowly."
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'あの__{店|みせ}__でカレーを{食|た}べたことがありますか？',
      meaning: b(
        'Anh đã ăn cà ri ở quán kia bao giờ chưa?',
        'Have you ever had the curry at that restaurant?'
      )
    },
    {
      speaker: person('アレックス'),
      ja: 'ええ、__{一|いち}{度|ど}__{食|た}べました。とても{辛|から}かったです。',
      meaning: b('Rồi, tôi ăn một lần. Cay lắm.', 'Yes, once. It was very spicy.')
    }
  ],
  [
    {
      ja: '{日|にち}{曜|よう}{日|び}は__{昼|ひる}__まで__{部屋|へや}__で{寝|ね}ていました。',
      meaning: b(
        'Chủ nhật tôi đã ngủ trong phòng đến trưa.',
        'On Sunday I slept in my room until noon.'
      )
    }
  ],
  [
    {
      ja: '__{来|らい}{週|しゅう}__、また__{病|びょう}{院|いん}__へ{行|い}かなければなりません。',
      meaning: b(
        'Tuần sau tôi phải đến bệnh viện một lần nữa.',
        'I have to go to the hospital again next week.'
      )
    }
  ],
  [
    {
      ja: 'あの__{建|たて}{物|もの}__は{駅|えき}から__{近|ちか}い__です。',
      meaning: b('Tòa nhà kia gần ga.', 'That building is near the station.')
    }
  ],
  [
    {
      ja: '{毎|まい}{朝|あさ}{５|ご}{時|じ}に__{起|お}きて__、{日|に}{本|ほん}{語|ご}を__{勉|べん}{強|きょう}します__。',
      meaning: b(
        'Mỗi sáng tôi dậy lúc 5 giờ rồi học tiếng Nhật.',
        'Every morning I get up at 5 and study Japanese.'
      )
    }
  ]
];

const partsG: ReviewPart<Bilingual>[] = [
  {
    glyph: '囗',
    sense: b('Vi: bao kín bốn phía', 'Enclosure: closed on all four sides'),
    kanji: '図国',
    words: [words.map, words.country],
    notes: [
      b(
        '囗 giống 口 (cái miệng) nhưng to hơn và luôn bao lấy một phần khác. Đất nước (国) có biên giới bao quanh.',
        '囗 looks like 口 (mouth), but it is bigger and always holds another part. A country (国) has borders all around it.'
      )
    ]
  },
  {
    glyph: '冂',
    sense: b(
      'Quynh: khung hở phía dưới, không gợi nghĩa',
      'Frame open at the bottom, with no hint'
    ),
    kanji: '内肉円同',
    words: [words.myWife, words.meat, words.thousandYen, words.same],
    notes: [
      b(
        '内 và 肉 dễ nhầm: 内 có một chữ 人 nhô lên khỏi khung, 肉 có hai phần giống 人 chồng lên nhau, phần trên cũng nhô lên.',
        '内 and 肉 are easy to mix up: 内 has one 人, which sticks out of the frame, 肉 has two shapes like 人, one above the other, and the upper one sticks out too.'
      )
    ]
  },
  {
    glyph: '門',
    sense: b('Môn: cái cổng', 'Gate'),
    kanji: '開閉間聞',
    words: [words.open, words.close, words.time, words.listen],
    notes: [
      b(
        '開 và 閉 là mở và đóng cổng. 間 là khoảng hở giữa hai cánh cổng, có ánh mặt trời (日) lọt qua.',
        '開 and 閉 are to open and close a gate. 間 is the gap in a gate, where the sun (日) shines through.'
      ),
      b(
        'Trong 聞, 門 chỉ gợi âm (もん và ぶん gần giống nhau). Nghĩa nằm ở cái tai (耳) bên trong.',
        'In 聞, 門 hints only at the sound (もん and ぶん are close). The meaning comes from the ear (耳) inside.'
      )
    ]
  },
  {
    glyph: '凵',
    sense: b('Khảm: khung hở phía trên, không gợi nghĩa', 'Frame open at the top, with no hint'),
    kanji: '画',
    words: [words.movie]
  },
  {
    glyph: '匚',
    sense: b('Phương: cái hộp hở bên phải', 'Box open on the right'),
    kanji: '医',
    words: [words.doctor],
    notes: [
      b(
        '医 là mũi tên (矢) nằm trong hộp (匚). Bên phải để hở, nên đừng viết thành 囗.',
        '医 is an arrow (矢) in a box (匚). The right side stays open, so do not write it as 囗.'
      )
    ]
  }
];

const usageG: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'ホテルの{受|うけ}{付|つけ}で{町|まち}の__{地|ち}{図|ず}__をもらいました。',
      meaning: b(
        'Tôi đã nhận được bản đồ thành phố ở quầy lễ tân khách sạn.',
        'I got a map of the town at the hotel reception desk.'
      )
    }
  ],
  [
    {
      ja: '{来|らい}{月|げつ}、__{国|くに}__へ{帰|かえ}って、{両|りょう}{親|しん}に{会|あ}います。',
      meaning: b(
        'Tháng sau tôi về nước gặp bố mẹ.',
        "Next month I'm going back to my country to see my parents."
      )
    }
  ],
  [
    {
      ja: '__{家|か}{内|ない}__は__{肉|にく}__をあまり{食|た}べません。',
      meaning: b('Vợ tôi không ăn thịt mấy.', "My wife doesn't eat much meat.")
    }
  ],
  [
    {
      speaker: person('渡辺'),
      ja: 'すてきな{帽|ぼう}{子|し}ですね。{高|たか}かったですか？',
      meaning: b('Cái mũ đẹp nhỉ. Có đắt không anh?', 'What a nice hat! Was it expensive?')
    },
    {
      speaker: person('鈴木'),
      ja: 'いいえ、__{１,０００|せん}{円|えん}__でした。',
      meaning: b('Không, có 1.000 yên thôi.', 'No, it was 1,000 yen.')
    }
  ],
  [
    {
      ja: '{弟|おとうと}とわたしは__{同|おな}じ__{学|がっ}{校|こう}で{勉|べん}{強|きょう}しました。',
      meaning: b(
        'Em trai tôi và tôi học cùng một trường.',
        'My younger brother and I went to the same school.'
      )
    }
  ],
  [
    {
      ja: '{父|ちち}は{朝|あさ}{１０|じゅう}{時|じ}に{店|みせ}を__{開|あ}けて__、{夜|よる}{８|はち}{時|じ}に__{閉|し}めます__。',
      meaning: b(
        'Bố tôi mở cửa hàng lúc 10 giờ sáng và đóng cửa lúc 8 giờ tối.',
        'My father opens the shop at 10 in the morning and closes it at 8 at night.'
      )
    }
  ],
  [
    {
      ja: '__{時|じ}{間|かん}__がありませんから、タクシーで{行|い}きましょう。',
      meaning: b(
        'Không có thời gian nên mình đi taxi đi.',
        "We don't have time, so let's take a taxi."
      )
    }
  ],
  [
    {
      ja: '{先|せん}{生|せい}の{話|はなし}をよく__{聞|き}いて__ください。',
      meaning: b('Các bạn hãy chú ý nghe thầy nói.', 'Please listen carefully to the teacher.')
    }
  ],
  [
    {
      ja: '__{医|い}{者|しゃ}__についての__{映|えい}{画|が}__を{見|み}ました。',
      meaning: b('Tôi đã xem một bộ phim về bác sĩ.', 'I watched a movie about a doctor.')
    }
  ]
];

/** One part and the reading: which part completes the kanji. */
const partQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）＋女 ＝ やすい',
    choices: ['冖', '宀', '广'],
    answer: '宀',
    word: words.cheap,
    why: b(
      'Mái nhà 宀 có nét chấm trên đỉnh, 冖 thì không.',
      'The roof 宀 has a dot on top, 冖 does not.'
    )
  },
  {
    ja: '（　　）＋化 ＝ はな',
    choices: ['艹', '䒑', '耂'],
    answer: '艹',
    word: words.flower,
    why: b('Hoa là cây cỏ: 艹.', 'A flower is a plant: 艹.')
  },
  {
    ja: '田＋（　　） ＝ おとこ',
    choices: ['儿', '心', '力'],
    answer: '力',
    word: w('{男|おとこ}', 'nam, đàn ông', 'man, male'),
    why: b('Sức lực (力) ở ngoài ruộng (田).', 'Strength (力) in the rice field (田).')
  },
  {
    ja: '田＋（　　） ＝ おもいます',
    choices: ['心', '力', '灬'],
    answer: '心',
    word: words.haveOpinion,
    why: b('Suy nghĩ là việc trong lòng: 心.', 'Thoughts are inside you: 心.')
  },
  {
    ja: '罒＋（　　） ＝ かいます',
    choices: ['見', '貝', '日'],
    answer: '貝',
    word: words.buy,
    why: b(
      'Mua thì cần tiền, ngày xưa là vỏ sò: 貝.',
      'You need money to buy, and long ago that was shells: 貝.'
    )
  },
  {
    ja: '（　　）＋斤 ＝ ちかい',
    choices: ['廴', '走', '辶'],
    answer: '辶',
    word: words.near,
    why: b(
      'Gần là đường đi ngắn: 辶 (con đường). 辶 có nét chấm ở trên, 廴 thì không.',
      'Near means a short way to go: 辶 (road). 辶 has a dot on top, 廴 does not.'
    )
  },
  {
    ja: '（　　）＋日 ＝ あいだ',
    choices: ['門', '冂', '囗'],
    answer: '門',
    word: words.between,
    why: b(
      'Ánh mặt trời (日) lọt qua khe cổng (門).',
      'The sun (日) shines through the gap in a gate (門).'
    )
  },
  {
    ja: '（　　）＋玉 ＝ くに',
    choices: ['匚', '囗', '凵'],
    answer: '囗',
    word: words.country,
    why: b(
      'Đất nước có biên giới bao kín bốn phía: 囗.',
      'A country has borders on all four sides: 囗.'
    )
  }
];

/** The choices share a part with the answer. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'わたしは{毎|まい}{晩|ばん}{１１|じゅういち}{時|じ}に（　　）ます。',
    choices: ['家', '寝', '室'],
    answer: '寝',
    word: words.sleep,
    why: b('Mỗi tối tôi đi ngủ lúc 11 giờ.', 'I go to bed at 11 every night.')
  },
  {
    ja: 'もう{８|はち}{時|じ}ですから、{店|みせ}を（　　）めましょう。',
    choices: ['開', '聞', '閉'],
    answer: '閉',
    word: words.close,
    why: b(
      'Đã 8 giờ rồi, mình đóng cửa hàng thôi. 開 đi với けます, 閉 đi với めます.',
      "It's already 8, so let's close the shop. 開 takes けます, 閉 takes めます."
    )
  },
  {
    ja: 'きのう、（　　）{達|だち}とテニスをしました。',
    choices: ['友', '右', '左'],
    answer: '友',
    word: words.friend,
    why: b(
      'Hôm qua tôi chơi quần vợt với một người bạn.',
      'I played tennis with a friend yesterday.'
    )
  },
  {
    ja: 'この{歌|うた}の（　　）{味|み}を{教|おし}えてください。',
    choices: ['音', '思', '意'],
    answer: '意',
    word: words.meaning,
    why: b(
      'Xin cho tôi biết ý nghĩa của bài hát này. 意 là 音 thêm 心.',
      'Please tell me what this song means. 意 is 音 with 心 under it.'
    )
  },
  {
    ja: 'ドアの{前|まえ}に{女|おんな}の{人|ひと}が（　　）っています。',
    choices: ['高', '立', '方'],
    answer: '立',
    word: words.stand,
    why: b('Một người phụ nữ đang đứng trước cửa.', 'A woman is standing in front of the door.')
  },
  {
    ja: 'すみません。ペンを（　　）してください。',
    choices: ['貸', '員', '買'],
    answer: '貸',
    word: words.lend,
    why: b('Xin lỗi, cho tôi mượn bút với.', 'Excuse me. Please lend me a pen.')
  }
];

/** One kanji with two readings: the word around it tells which. */
const twoReadingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{飛|ひ}{行|こう}{機|き}は{３|さん}{時|じ}に{空|くう}{港|こう}に__着きます__。',
    choices: ['ききます', 'つきます', 'いきます'],
    answer: 'つきます',
    word: words.arrive,
    why: b(
      'Máy bay đến sân bay lúc 3 giờ. Nơi đến đi với に.',
      'The plane arrives at the airport at 3. The place takes に.'
    )
  },
  {
    ja: '{寒|さむ}いですから、セーターを__着ます__。',
    choices: ['つます', 'みます', 'きます'],
    answer: 'きます',
    word: words.wear,
    why: b(
      'Trời lạnh nên tôi mặc áo len. Đồ mặc đi với を.',
      "It's cold, so I put on a sweater. What you wear takes を."
    )
  },
  {
    ja: '{家|か}{族|ぞく}との{旅|りょ}{行|こう}は、いつも__楽しい__です。',
    choices: ['たのしい', 'がくしい', 'うれしい'],
    answer: 'たのしい',
    word: words.fun,
    why: b(
      'Đi du lịch với gia đình lúc nào cũng vui. 楽 đọc là たの, còn trong 音楽 đọc là がく.',
      'Trips with my family are always fun. 楽 is たの here, but がく in 音楽.'
    )
  },
  {
    ja: 'このシャツは__自分で__{作|つく}りました。',
    choices: ['じふんで', 'じぶんで', 'じぷんで'],
    answer: 'じぶんで',
    word: words.byOneself,
    why: b(
      'Cái áo sơ mi này tôi tự may. 分 đọc là ぶん, còn khi nói số phút đọc là ふん hoặc ぷん.',
      'I made this shirt myself. 分 is ぶん here, but ふん or ぷん when you count minutes.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{机|つくえ}の{上|うえ}に{父|ちち}の__写真__があります。',
    meaning: b('Trên bàn có ảnh của bố tôi.', 'There is a photo of my father on the desk.'),
    choices: ['しゃじん', 'しゃしん', 'さしん'],
    answer: 'しゃしん',
    word: words.photo
  },
  {
    ja: '__去年__、{日|に}{本|ほん}へ{来|き}ました。',
    meaning: b('Tôi đến Nhật năm ngoái.', 'I came to Japan last year.'),
    choices: ['きょねん', 'きょうねん', 'こねん'],
    answer: 'きょねん',
    word: words.lastYear
  },
  {
    ja: '{今日|きょう}は__食堂__でカレーを{食|た}べました。',
    meaning: b('Hôm nay tôi ăn cà ri ở nhà ăn.', 'Today I had curry in the cafeteria.'),
    choices: ['しょくとう', 'しょくど', 'しょくどう'],
    answer: 'しょくどう',
    word: words.cafeteria
  },
  {
    ja: 'あの{白|しろ}い__建物__は{図|と}{書|しょ}{館|かん}です。',
    meaning: b('Tòa nhà màu trắng kia là thư viện.', 'That white building is the library.'),
    choices: ['たてもの', 'けんぶつ', 'たてぶつ'],
    answer: 'たてもの',
    word: words.building
  },
  {
    ja: '{兄|あに}は__病院__で{働|はたら}いています。',
    meaning: b('Anh trai tôi làm việc ở bệnh viện.', 'My older brother works at a hospital.'),
    choices: ['びよういん', 'びょういん', 'びょうにん'],
    answer: 'びょういん',
    word: words.hospital
  },
  {
    ja: '__来週__、{試|し}{験|けん}があります。',
    meaning: b('Tuần sau có bài thi.', 'There is an exam next week.'),
    choices: ['らいしゅ', 'こんしゅう', 'らいしゅう'],
    answer: 'らいしゅう',
    word: words.nextWeek
  },
  {
    ja: 'すみません。__地図__を{見|み}せてください。',
    meaning: b('Xin lỗi, cho tôi xem bản đồ với.', 'Excuse me. Please show me the map.'),
    choices: ['ちず', 'ちと', 'じず'],
    answer: 'ちず',
    word: words.map
  },
  {
    ja: 'この{部屋|へや}の__窓__は{大|おお}きいです。',
    meaning: b('Cửa sổ của phòng này to.', 'This room has a big window.'),
    choices: ['まと', 'まど', 'かど'],
    answer: 'まど',
    word: words.window
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'たか',
    after: 'い',
    choices: ['京', '方', '高', '夜'],
    answer: '高',
    word: words.high
  },
  {
    reading: 'お',
    after: 'きます',
    choices: ['起', '勉', '送', '建'],
    answer: '起',
    word: words.getUp
  },
  {
    reading: 'ひろ',
    after: 'い',
    choices: ['店', '広', '度', '病'],
    answer: '広',
    word: words.wide
  },
  {
    reading: 'き',
    after: 'きます',
    choices: ['間', '開', '閉', '聞'],
    answer: '聞',
    word: words.listen
  },
  {
    reading: 'かんが',
    after: 'えます',
    choices: ['者', '考', '着', '教'],
    answer: '考',
    word: words.think
  },
  {
    reading: 'くろ',
    after: 'い',
    choices: ['魚', '赤', '黒', '悪'],
    answer: '黒',
    word: words.black
  }
];

const suggests = {
  plants: b('cỏ cây', 'plants'),
  roof: b('mái nhà', 'a roof'),
  rain: b('mưa, thời tiết', 'rain, weather'),
  heart: b('tình cảm, suy nghĩ', 'feelings, thoughts'),
  fire: b('lửa', 'fire'),
  money: b('tiền', 'money'),
  illness: b('bệnh tật', 'illness'),
  road: b('con đường, đi lại', 'a road, going somewhere'),
  legs: b('đôi chân', 'legs'),
  net: b('cái lưới', 'a net'),
  gate: b('cái cổng', 'a gate'),
  box: b('cái hộp', 'a box'),
  child: b('đứa trẻ', 'a child')
};

const partQuiz: PartQuestion<Bilingual>[] = [
  {
    glyph: '艹',
    choices: [suggests.roof, suggests.plants, suggests.rain, suggests.net],
    answer: suggests.plants,
    word: words.tea,
    why: b('茶 có 艹: trà làm từ lá cây.', '茶 has 艹: tea is made from leaves.')
  },
  {
    glyph: '宀',
    choices: [suggests.gate, suggests.box, suggests.road, suggests.roof],
    answer: suggests.roof,
    word: words.house,
    why: b('家 có 宀: nhà thì có mái.', '家 has 宀: a house has a roof.')
  },
  {
    glyph: '⻗',
    choices: [suggests.rain, suggests.fire, suggests.net, suggests.plants],
    answer: suggests.rain,
    word: words.electricity,
    why: b(
      '電 có ⻗: ngày xưa chữ này là tia chớp trong cơn mưa.',
      '電 has ⻗: it was once the lightning in a storm.'
    )
  },
  {
    glyph: '心',
    choices: [suggests.money, suggests.legs, suggests.heart, suggests.child],
    answer: suggests.heart,
    word: words.bad,
    why: b(
      '悪 có 心. Để dễ nhớ: lòng dạ xấu thì là người xấu.',
      '悪 has 心. To remember it: a bad person has a bad heart.'
    )
  },
  {
    glyph: '灬',
    choices: [suggests.rain, suggests.fire, suggests.legs, suggests.road],
    answer: suggests.fire,
    word: w('{黒|くろ}', 'màu đen', 'black (the color)'),
    why: b('黒 có 灬: màu đen của muội khói.', '黒 has 灬: the black of soot.')
  },
  {
    glyph: '貝',
    choices: [suggests.heart, suggests.box, suggests.illness, suggests.money],
    answer: suggests.money,
    word: words.lend,
    why: b('貸 có 貝: cho vay là việc liên quan đến tiền.', '貸 has 貝: lending is about money.')
  },
  {
    glyph: '疒',
    choices: [suggests.illness, suggests.roof, suggests.child, suggests.gate],
    answer: suggests.illness,
    word: w('{病|びょう}{気|き}', 'bệnh, việc bị ốm', 'illness, being sick'),
    why: b('病 có 疒: chữ này nói về bệnh tật.', '病 has 疒: it is about being sick.')
  },
  {
    glyph: '辶',
    choices: [suggests.net, suggests.legs, suggests.road, suggests.fire],
    answer: suggests.road,
    word: words.road,
    why: b('道 có 辶: chữ này là con đường.', '道 has 辶: it means a road.')
  }
];

const unit22Content: Unit22Content<Bilingual> = {
  picture: {
    placesCaption: b(
      'Một bộ phận có thể nằm ở nhiều chỗ trong chữ',
      'A part can sit in different places'
    ),
    places: [
      {
        id: 'top',
        char: '花',
        label: b('Phía trên', 'Top')
      },
      {
        id: 'bottom',
        char: '思',
        label: b('Phía dưới', 'Bottom')
      },
      {
        id: 'topLeft',
        char: '店',
        label: b('Trên và trái', 'Top and left')
      },
      {
        id: 'bottomLeft',
        char: '道',
        label: b('Trái và dưới', 'Left and bottom')
      },
      {
        id: 'around',
        char: '国',
        label: b('Bao quanh', 'All around')
      }
    ],
    scenes: [
      {
        id: 'man',
        equation: '田＋力 ＝ 男',
        word: '{男|おとこ}の{人|ひと}',
        meaning: b('đàn ông', 'man')
      },
      {
        id: 'calm',
        equation: '宀＋女 ＝ 安',
        word: '{安|あん}{心|しん}します',
        meaning: b('yên tâm', 'to feel at ease')
      },
      {
        id: 'between',
        equation: '門＋日 ＝ 間',
        word: '{間|あいだ}',
        meaning: b('ở giữa', 'between')
      }
    ],
    note: b(
      'Bài này không có chữ mới. Các chữ đã học ở Kanji N5 được xếp theo bộ phận ở phía trên (22-A, 22-B, 22-C), phía dưới (22-D, 22-E) và bộ phận bao lấy phần còn lại (22-F, 22-G). Có bộ phận gợi nghĩa (艹: cỏ cây), nhưng cũng có nhiều bộ phận chỉ giống nhau về hình. Trang này ghi rõ bộ phận nào không gợi nghĩa, để bạn khỏi mất công đoán.',
      'There are no new kanji here. The kanji you learned in Kanji N5 are sorted by the part on top (22-A, 22-B, 22-C), the part at the bottom (22-D, 22-E) and the part that wraps around the rest (22-F, 22-G). Some parts hint at the meaning (艹: plants), but many only share a shape. This page says which ones give no hint, so you do not have to guess.'
    )
  },
  pages: [
    {
      label: 'A',
      title: b('Phía trên: mái, nắp, cỏ cây', 'On top: roofs, lids, plants'),
      parts: partsA,
      usage: usageA
    },
    {
      label: 'B',
      title: b('Phía trên: miệng, mái nhà, bàn chân', 'On top: mouths, houses, feet'),
      parts: partsB,
      usage: usageB
    },
    {
      label: 'C',
      title: b('Phía trên: mặt trời, ruộng lúa, mưa', 'On top: the sun, rice fields, rain'),
      parts: partsC,
      usage: usageC
    },
    {
      label: 'D',
      title: b('Phía dưới: sức lực, đôi chân, đứa trẻ', 'At the bottom: power, legs, children'),
      parts: partsD,
      usage: usageD
    },
    {
      label: 'E',
      title: b('Phía dưới: trái tim, lửa, tiền', 'At the bottom: hearts, fire, money'),
      parts: partsE,
      usage: usageE
    },
    {
      label: 'F',
      title: b('Bao góc: bàn tay, mái nhà, con đường', 'Around a corner: hands, roofs, roads'),
      parts: partsF,
      usage: usageF
    },
    {
      label: 'G',
      title: b('Khung: hàng rào, cái cổng, cái hộp', 'Frames: fences, gates, boxes'),
      parts: partsG,
      usage: usageG
    }
  ],
  tasks: [
    {
      title: b('Tìm phần còn thiếu', 'Find the missing part'),
      hint: taskHint(
        'Chọn phần còn thiếu để ghép thành chữ kanji có cách đọc ghi sau dấu ＝.',
        'Choose the missing part to make the kanji with the reading after ＝.',
        '22-A',
        '22-B',
        '22-D',
        '22-E',
        '22-F',
        '22-G'
      ),
      questions: partQuestions
    },
    {
      title: b('Các chữ có phần giống nhau', 'Kanji that share a part'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống. Hãy nhìn phần khác nhau giữa ba chữ.',
        'Choose the right kanji for the blank. Look at what differs between the three.',
        '22-A',
        '22-B',
        '22-C',
        '22-E',
        '22-F',
        '22-G'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Một chữ, hai cách đọc', 'One kanji, two readings'),
      hint: taskHint(
        'Chọn cách đọc của từ gạch chân.',
        'Choose the reading of the underlined word.',
        '22-A',
        '22-C',
        '22-D'
      ),
      questions: twoReadingQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  partQuiz
};

/** The unit in one language. */
export function getUnit22Content(locale: Locale): Unit22Content {
  return reviewContentIn(unit22Content, locale);
}
