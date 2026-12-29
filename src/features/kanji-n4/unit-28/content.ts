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

/** Unit 28: goods, shapes, strength, fever and experience, then scenery, colors, being sleepy, explaining, choosing and commuting. Written for this page only. */

/** What the opening picture says. */
export type Unit28Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  mainCaption: T;
  mainNote: T;
  cardsCaption: T;
  cards: Unit28Card<T>[];
};

export type Unit28Content<T = string> = UnitContent<T> & { picture: Unit28Picture<T> };

export type Unit28Card<T = string> = {
  id: 'strength' | 'fever' | 'sleepy' | 'choose';
  word: string;
  meaning: T;
};

const words = {
  shape: w('{形|かたち}', 'hình dạng', 'shape'),
  goods: w(
    '{品|しな}{物|もの}',
    'hàng, món hàng (bày bán ở cửa hàng)',
    'goods, item (for sale in a store)'
  ),
  strength: w('{力|ちから}', 'sức, sức lực', 'strength, power'),
  fever: w('{熱|ねつ}', 'cơn sốt', 'fever'),
  eager: w('{熱|ねっ}{心|しん} [な]', 'nhiệt tình, hăng hái', 'eager, enthusiastic'),
  experience: w('{経|けい}{験|けん}', 'kinh nghiệm', 'experience'),
  kitchen: w('{台|だい}{所|どころ}', 'nhà bếp', 'kitchen'),
  popular: w('{人|にん}{気|き}', 'sự yêu thích của nhiều người', 'popularity'),
  taste: w('{味|あじ}', 'vị, mùi vị', 'taste, flavor'),
  sellWell: w('{売|う}れます', 'bán được, bán chạy', 'to sell (well)'),
  scenery: w('{景|け}{色|しき}', 'phong cảnh', 'scenery, view'),
  color: w('{色|いろ}', 'màu sắc', 'color'),
  sleepy: w('{眠|ねむ}い', 'buồn ngủ', 'sleepy'),
  explain: w('{説|せつ}{明|めい}します', 'giải thích', 'to explain'),
  choose: w('{選|えら}びます', 'lựa, lựa chọn', 'to choose'),
  commute: w(
    '{通|かよ}います',
    'theo học, đi đều đặn đến một nơi',
    'to go regularly to (a school, an office, ...)'
  ),
  singer: w('{歌|か}{手|しゅ}', 'ca sĩ', 'singer'),
  conversation: w('{会|かい}{話|わ}', 'hội thoại, cuộc nói chuyện', 'conversation')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Hàng hóa và sức lực', 'Goods and strength'),
    words: [words.shape, words.goods, words.strength],
    notes: [
      b(
        '品 nghĩa là hàng hóa. 品物 đọc theo âm KUN cả hai chữ: しな + もの.',
        '品 means goods. Both kanji of 品物 have their KUN reading: しな + もの.'
      ),
      b(
        'Khỏe thì nói 力があります hoặc 力が強いです.',
        'To say that someone is strong, use 力があります or 力が強いです.'
      )
    ]
  },
  {
    title: b('Cơn sốt, nhiệt tình và kinh nghiệm', 'Fever, enthusiasm and experience'),
    words: [words.fever, words.eager, words.experience],
    notes: [
      b(
        'Bị sốt là 熱があります. Trong 熱心, 熱 đọc là ねっ. 熱心 là tính từ な, việc mình hăng hái đi với に: 勉強に熱心です.',
        'To have a fever is 熱があります. In 熱心 the reading of 熱 is ねっ. 熱心 is a な-adjective, and what you are eager about takes に: 勉強に熱心です.'
      ),
      b(
        '経験 có chữ 験 của 試験 (kỳ thi, Bài 24). Có kinh nghiệm là 経験があります.',
        '経験 has the 験 of 試験 (exam, Unit 24). To have experience is 経験があります.'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.kitchen, words.popular, words.taste, words.sellWell],
    notes: [
      b(
        '台所 là 台 (Bài 24) + 所 (nơi, Bài 26). Ở đây 所 đọc là どころ.',
        '台所 is 台 (Unit 24) + 所 (place, Unit 26). Here 所 is read どころ.'
      ),
      b(
        'Được nhiều người thích là 人気があります. Người thích đi với に: 学生に人気があります.',
        'To be popular is 人気があります. The people who like it take に: 学生に人気があります.'
      ),
      b(
        '味 đứng một mình đọc là あじ, trong 意味 (Bài 20) đọc là み.',
        'On its own 味 is あじ. In 意味 (Unit 20) it is み.'
      ),
      b(
        '売ります (Bài 12) là mình bán, đi với を: パンを売ります. 売れます là món hàng bán được, đi với が: パンが売れます.',
        '売ります (Unit 12) is what the seller does and takes を: パンを売ります. 売れます is what the goods do and takes が: パンが売れます.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 経 và 軽 (Bài 13) có bên phải giống hệt nhau. Bên trái của 経 là 糸 như trong 紙 (Bài 10), bên trái của 軽 là 車.',
    'The easiest to mix up: 経 and 軽 (Unit 13) have the same right side. The left of 経 is 糸, as in 紙 (Unit 10), and the left of 軽 is 車.'
  ),
  b(
    '力 giống chữ カ trong katakana. 力 cũng nằm trong 男 (Bài 8) và 動 (Bài 16).',
    '力 looks like the katakana カ. It is also part of 男 (Unit 8) and 動 (Unit 16).'
  ),
  b(
    '品 gồm ba chữ 口 (Bài 15). Để dễ nhớ: nhiều món hàng xếp chồng lên nhau.',
    '品 is 口 (Unit 15) three times. To remember it: boxes of goods in a pile.'
  ),
  b('Dưới 熱 có bốn chấm, giống 黒 (Bài 6).', '熱 has four dots at the bottom, like 黒 (Unit 6).'),
  b(
    '心 là phần dưới của 思 (Bài 16), 意 (Bài 20) và 急 (Bài 25).',
    '心 is the bottom part of 思 (Unit 16), 意 (Unit 20) and 急 (Unit 25).'
  ),
  b(
    'Bên trái của 形 giống phần bên trong của 開 (Bài 20). Bên phải là ba nét phẩy.',
    'The left of 形 is like the inside of 開 (Unit 20). On the right are three slanted strokes.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'このかばんは__{形|かたち}__がいいし、{軽|かる}いし、とても{便|べん}{利|り}です。',
      meaning: b(
        'Cái túi này dáng đẹp, lại nhẹ, rất tiện.',
        'This bag has a nice shape and it is light, so it is very handy.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: 'あのスーパーはいつも{人|ひと}が{多|おお}いですね。',
      meaning: b(
        'Siêu thị kia lúc nào cũng đông anh nhỉ.',
        "That supermarket is always crowded, isn't it?"
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ。__{品|しな}{物|もの}__も{多|おお}いし、{値|ね}{段|だん}も{安|やす}いですから。',
      meaning: b(
        'Vâng. Vì ở đó hàng nhiều mà giá cũng rẻ.',
        'Yes. They have a lot of goods, and the prices are low.'
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は__{力|ちから}__が{強|つよ}いです。いつも{重|おも}い{荷|に}{物|もつ}を{持|も}ってくれます。',
      meaning: b(
        'Em trai tôi khỏe lắm. Em ấy luôn xách đồ nặng giúp tôi.',
        'My younger brother is strong. He always carries the heavy things for me.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '__{熱|ねつ}__があるし、のども{痛|いた}いし、{今日|きょう}は{帰|かえ}ります。',
      meaning: b(
        'Tôi vừa sốt vừa đau họng nên hôm nay tôi về đây.',
        "I have a fever and a sore throat, so I'm going home today."
      )
    },
    {
      speaker: person('アレックス'),
      ja: '{大|だい}{丈|じょう}{夫|ぶ}ですか？お{大|だい}{事|じ}に。',
      meaning: b(
        'Chị có sao không? Chị giữ gìn sức khỏe nhé.',
        'Are you all right? Take care of yourself.'
      )
    }
  ],
  [
    {
      ja: '{新|あたら}しい{社|しゃ}{員|いん}は__{経|けい}{験|けん}__がありませんが、{仕|し}{事|ごと}に__{熱|ねっ}{心|しん}__です。',
      meaning: b(
        'Nhân viên mới chưa có kinh nghiệm nhưng nhiệt tình với công việc.',
        'The new employee has no experience yet, but is enthusiastic about the work.'
      )
    }
  ],
  [
    {
      ja: '{母|はは}はいつも__{台|だい}{所|どころ}__で{歌|うた}いながら{料|りょう}{理|り}をします。',
      meaning: b(
        'Mẹ tôi lúc nào cũng vừa hát vừa nấu ăn trong bếp.',
        'My mother always sings while she cooks in the kitchen.'
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'このパンは{若|わか}い{人|ひと}に__{人|にん}{気|き}__がありますね。',
      meaning: b(
        'Bánh mì này được người trẻ thích anh nhỉ.',
        "This bread is popular with young people, isn't it?"
      )
    },
    {
      speaker: man('店員'),
      ja: 'ええ。__{味|あじ}__がいいですから、よく__{売|う}れます__。',
      meaning: b('Vâng. Vì vị ngon nên bán chạy lắm.', 'Yes. It tastes good, so it sells well.')
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Phong cảnh và màu sắc', 'Scenery and colors'),
    words: [words.scenery, words.color],
    notes: [
      b(
        '景色 có cách đọc đặc biệt là けしき, nên hãy nhớ cả từ. 色 đứng một mình đọc là いろ.',
        '景色 has a special reading, けしき, so learn it as a whole. On its own 色 is いろ.'
      )
    ]
  },
  {
    title: b('Buồn ngủ', 'Being sleepy'),
    words: [words.sleepy],
    notes: [
      b(
        '眠い là tính từ い: 眠くないです (không buồn ngủ), 眠くなりました (thấy buồn ngủ rồi).',
        '眠い is an い-adjective: 眠くないです (not sleepy), 眠くなりました (I got sleepy).'
      )
    ]
  },
  {
    title: b('Giải thích, lựa chọn và đi đều đặn', 'Explaining, choosing and going regularly'),
    words: [words.explain, words.choose, words.commute],
    notes: [
      b(
        '説明 là 説 (nói cho hiểu) + 明 (sáng, Bài 13). 明 đọc là めい trong từ này.',
        '説明 is 説 (to tell clearly) + 明 (bright, Unit 13). 明 is read めい here.'
      ),
      b(
        'Trong 選びます và 通います, phần hiragana bắt đầu từ び và い.',
        'The hiragana of 選びます and 通います starts at び and い.'
      ),
      b(
        '通います là đi lại nhiều lần đến một nơi như trường học, bệnh viện, đi với に: 大学に通っています. Đi một lần thì dùng 行きます.',
        '通います is to go to a place again and again, such as a school or a hospital, and takes に: 大学に通っています. For a single trip use 行きます.'
      )
    ]
  },
  {
    title: b('Từ mới với chữ đã biết', 'New words with known kanji'),
    words: [words.singer, words.conversation],
    notes: [
      b(
        '手 đọc là しゅ trong 歌手, còn đứng một mình thì đọc là て.',
        '手 is read しゅ in 歌手, but て on its own.'
      ),
      b(
        '話 đọc là わ trong 会話, giống như trong 電話 (Bài 9).',
        '話 is read わ in 会話, as in 電話 (Unit 9).'
      )
    ]
  }
];

const tablesB: SummaryTable<Bilingual>[] = [
  {
    title: b(
      'Mở rộng: ghép chữ của bài này với chữ đã biết',
      'More words: kanji of this unit with known kanji'
    ),
    columns: [b('Từ', 'Word'), b('Nghĩa', 'Meaning')],
    rows: [
      [{ ja: '{人|にん}{形|ぎょう}' }, b('búp bê', 'doll')],
      [{ ja: '{手|て}{品|じな}' }, b('ảo thuật', 'magic trick')],
      [{ ja: '{冬|とう}{眠|みん}' }, b('ngủ đông', 'hibernation')],
      [{ ja: '{説|せつ}{明|めい}{書|しょ}' }, b('sách hướng dẫn', 'instruction manual')],
      [{ ja: '{選|せん}{手|しゅ}' }, b('vận động viên', 'athlete, player')],
      [
        { ja: '{通|つう}{学|がく}' },
        b('việc đi học (từ nhà đến trường)', 'going to and from school')
      ]
    ]
  }
];

const lookAlikesB = [
  b(
    'Dễ nhầm: 景 và 京 (Bài 15). 景 là 京 thêm 日 ở trên.',
    'Easy to mix up: 景 and 京 (Unit 15). 景 is 京 with 日 on top.'
  ),
  b(
    '説, 話, 読 (Bài 9) và 語 (Bài 10) đều có 言 ở bên trái. Bên phải của 説 là 兄 (Bài 19) thêm hai nét ngắn ở trên.',
    '説, 話, 読 (Unit 9) and 語 (Unit 10) all have 言 on the left. The right of 説 is 兄 (Unit 19) with two short strokes on top.'
  ),
  b(
    '選, 通, 遠 và 遅 (Bài 26) đều có 辶. Trong 通 có phần giống 用 (Bài 24), trong 選 có hai phần giống nhau đứng cạnh nhau ở trên cùng.',
    '選, 通, 遠 and 遅 (Unit 26) all have 辶. Inside 通 there is a part like 用 (Unit 24), and at the top of 選 one shape is written twice, side by side.'
  ),
  b(
    'Phía trên của 色 giống phía trên của 急 (Bài 25).',
    'The top of 色 is the same as the top of 急 (Unit 25).'
  ),
  b(
    'Bên trái của 眠 là 目 (mắt). Để dễ nhớ: buồn ngủ thì mắt nhắm lại.',
    'The left of 眠 is 目 (eye). To remember it: when you are sleepy, your eyes close.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('ユキ'),
      ja: 'ここは__{景|け}{色|しき}__がすばらしいですね。',
      meaning: b('Phong cảnh ở đây tuyệt vời quá bạn nhỉ.', "The view here is wonderful, isn't it?")
    },
    {
      speaker: person('ケン'),
      ja: 'ええ。{朝|あさ}の{海|うみ}の__{色|いろ}__もきれいですよ。',
      meaning: b(
        'Ừ. Màu biển buổi sáng cũng đẹp lắm đấy.',
        'Yes. The color of the sea in the morning is beautiful too.'
      )
    }
  ],
  [
    {
      ja: 'きのうの{晩|ばん}あまり{寝|ね}ませんでしたから、とても__{眠|ねむ}い__です。',
      meaning: b(
        'Tối qua tôi không ngủ được mấy nên buồn ngủ lắm.',
        "I didn't sleep much last night, so I'm very sleepy."
      )
    }
  ],
  [
    {
      ja: '{使|つか}い{方|かた}を__{説|せつ}{明|めい}します__から、{聞|き}きながらメモしてください。',
      meaning: b(
        'Tôi sẽ giải thích cách dùng, anh/chị vừa nghe vừa ghi lại nhé.',
        'I will explain how to use it, so please take notes while you listen.'
      )
    }
  ],
  [
    {
      speaker: person('キム'),
      ja: 'お{母|かあ}さんのプレゼントはもう__{選|えら}びました__か？',
      meaning: b('Anh chọn được quà cho mẹ chưa?', 'Have you chosen a present for your mother yet?')
    },
    {
      speaker: person('鈴木'),
      ja: 'いいえ、まだです。いっしょに__{選|えら}んで__いただけませんか？',
      meaning: b(
        'Chưa, tôi chưa chọn. Chị chọn cùng tôi được không?',
        'No, not yet. Could you help me choose one?'
      )
    }
  ],
  [
    {
      ja: 'アルバイトをしながら、{日|に}{本|ほん}{語|ご}{学|がっ}{校|こう}に__{通|かよ}って__います。',
      meaning: b(
        'Tôi vừa làm thêm vừa theo học ở trường tiếng Nhật.',
        'I go to a Japanese language school while working part-time.'
      )
    }
  ],
  [
    {
      ja: '{週|しゅう}{末|まつ}、{好|す}きな__{歌|か}{手|しゅ}__のコンサートに{行|い}きます。',
      meaning: b(
        'Cuối tuần tôi đi xem buổi hòa nhạc của ca sĩ tôi thích.',
        'This weekend I am going to a concert by a singer I like.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{日|に}{本|ほん}{語|ご}が{上手|じょうず}になりましたね。',
      meaning: b('Tiếng Nhật của anh giỏi lên rồi đấy.', 'Your Japanese has gotten better.')
    },
    {
      speaker: person('アレックス'),
      ja: 'ありがとうございます。{毎|まい}{晩|ばん}__{会|かい}{話|わ}__の{練|れん}{習|しゅう}をしているんです。',
      meaning: b(
        'Cảm ơn chị. Tối nào tôi cũng luyện hội thoại.',
        'Thank you. I practice conversation every evening.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）が{高|たか}いですね。{早|はや}く{病|びょう}{院|いん}へ{行|い}ってください。',
    choices: ['力', '熱', '味'],
    answer: '熱',
    word: words.fever,
    why: b(
      'Anh/chị sốt cao quá. Anh/chị đi bệnh viện sớm đi.',
      'You have a high fever. Please go to the hospital soon.'
    )
  },
  {
    ja: '{外|がい}{国|こく}で{働|はたら}いた（　　）がありますか？',
    choices: ['経験', '会話', '景色'],
    answer: '経験',
    word: words.experience,
    why: b(
      'Anh/chị đã từng có kinh nghiệm làm việc ở nước ngoài chưa?',
      'Do you have any experience working abroad?'
    )
  },
  {
    ja: 'この{店|みせ}のカレーは{安|やす}いし、（　　）もいいです。',
    choices: ['歌手', '力', '味'],
    answer: '味',
    word: words.taste,
    why: b(
      'Cà ri của quán này vừa rẻ vừa ngon.',
      'The curry at this place is cheap, and it tastes good too.'
    )
  },
  {
    ja: 'どんな（　　）のセーターが{欲|ほ}しいですか？',
    choices: ['会話', '色', '熱'],
    answer: '色',
    word: words.color,
    why: b('Anh/chị muốn có áo len màu gì?', 'What color sweater do you want?')
  },
  {
    ja: 'このゲームは{子|こ}どもに（　　）があります。',
    choices: ['人気', '台所', '品物'],
    answer: '人気',
    word: words.popular,
    why: b('Trò chơi này được trẻ em thích.', 'This game is popular with children.')
  },
  {
    ja: '{先|せん}{生|せい}は{漢|かん}{字|じ}の{読|よ}み{方|かた}を（　　）してくれました。',
    choices: ['経験', '会話', '説明'],
    answer: '説明',
    word: words.explain,
    why: b(
      'Thầy đã giải thích cách đọc chữ Hán cho tôi.',
      'The teacher explained to me how to read the kanji.'
    )
  }
];

/** The choices share a part: the right side of 経, the road, the eye or 言. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'この{荷|に}{物|もつ}は（　　）いです。',
    choices: ['経', '転', '軽'],
    answer: '軽',
    word: w('{軽|かる}い', 'nhẹ', 'light'),
    why: b('Hành lý này nhẹ. 経 có trong 経験.', 'This bag is light. 経 is in 経験.')
  },
  {
    ja: '{自|じ}{転|てん}{車|しゃ}で{会|かい}{社|しゃ}に（　　）っています。',
    choices: ['通', '道', '選'],
    answer: '通',
    word: words.commute,
    why: b('Tôi đi làm bằng xe đạp.', 'I go to work by bicycle.')
  },
  {
    ja: '{好|す}きな{花|はな}を（　　）んでください。',
    choices: ['遠', '選', '通'],
    answer: '選',
    word: words.choose,
    why: b('Mời anh/chị chọn hoa mình thích.', 'Please choose the flowers you like.')
  },
  {
    ja: 'コーヒーを{飲|の}みましたから、（　　）くないです。',
    choices: ['明', '紙', '眠'],
    answer: '眠',
    word: words.sleepy,
    why: b('Tôi uống cà phê rồi nên không buồn ngủ.', "I had some coffee, so I'm not sleepy.")
  },
  {
    ja: '{友|とも}{達|だち}と（　　）しながら{歩|ある}きます。',
    choices: ['話', '説', '語'],
    answer: '話',
    word: w('{話|はな}します', 'nói chuyện', 'to talk'),
    why: b('Tôi vừa đi bộ vừa nói chuyện với một người bạn.', 'I walk while talking with a friend.')
  }
];

const twoReadingsQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'この{料|りょう}{理|り}は__味__がいいです。',
    choices: ['み', 'あじ', 'いみ'],
    answer: 'あじ',
    word: words.taste,
    why: b(
      '味 đứng một mình đọc là あじ. Món này vị ngon.',
      'On its own 味 is あじ. This dish tastes good.'
    )
  },
  {
    ja: 'このことばの{意|い}__味__がわかりません。',
    choices: ['あじ', 'まい', 'み'],
    answer: 'み',
    word: w('{意|い}{味|み}', 'nghĩa, ý nghĩa', 'meaning'),
    why: b(
      'Trong 意味 thì đọc là み. Tôi không hiểu nghĩa của từ này.',
      "In 意味 it is み. I don't understand the meaning of this word."
    )
  },
  {
    ja: '{妹|いもうと}は{有|ゆう}{名|めい}な{歌|か}__手__です。',
    choices: ['しゅ', 'て', 'じゅ'],
    answer: 'しゅ',
    word: words.singer,
    why: b(
      'Trong 歌手 thì 手 đọc là しゅ. Em gái tôi là ca sĩ nổi tiếng.',
      'In 歌手, 手 is しゅ. My younger sister is a famous singer.'
    )
  },
  {
    ja: '{父|ちち}は__手__が{大|おお}きいです。',
    choices: ['しゅ', 'め', 'て'],
    answer: 'て',
    word: w('{手|て}', 'bàn tay', 'hand'),
    why: b(
      '手 đứng một mình đọc là て. Tay bố tôi to.',
      'On its own 手 is て. My father has big hands.'
    )
  },
  {
    ja: '__熱__{心|しん}な{学|がく}{生|せい}ですね。',
    choices: ['ねっ', 'ねつ', 'あつ'],
    answer: 'ねっ',
    word: words.eager,
    why: b(
      'Trong 熱心 thì 熱 đọc là ねっ. Đúng là một sinh viên nhiệt tình.',
      'In 熱心, 熱 is ねっ. What an eager student.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'この{店|みせ}は__品物__が{多|おお}いです。',
    meaning: b('Cửa hàng này có nhiều hàng.', 'This store has a lot of goods.'),
    choices: ['ひんもの', 'しなもの', 'しなぶつ'],
    answer: 'しなもの',
    word: words.goods
  },
  {
    ja: 'この{仕|し}{事|ごと}は__経験__が{大|たい}{切|せつ}です。',
    meaning: b(
      'Với công việc này, kinh nghiệm rất quan trọng.',
      'Experience is important in this job.'
    ),
    choices: ['けいけん', 'けけん', 'けいげん'],
    answer: 'けいけん',
    word: words.experience
  },
  {
    ja: '{新|あたら}しい__台所__は{広|ひろ}くて{明|あか}るいです。',
    meaning: b('Nhà bếp mới vừa rộng vừa sáng.', 'The new kitchen is spacious and bright.'),
    choices: ['たいしょ', 'だいところ', 'だいどころ'],
    answer: 'だいどころ',
    word: words.kitchen
  },
  {
    ja: 'あのドラマは__人気__があります。',
    meaning: b('Bộ phim truyền hình đó được nhiều người thích.', 'That TV drama is popular.'),
    choices: ['にんき', 'じんき', 'ひとき'],
    answer: 'にんき',
    word: words.popular
  },
  {
    ja: '{山|やま}の{上|うえ}から{見|み}る__景色__が{好|す}きです。',
    meaning: b(
      'Tôi thích ngắm phong cảnh từ trên núi.',
      'I like the view from the top of a mountain.'
    ),
    choices: ['けいしき', 'けしき', 'けいろ'],
    answer: 'けしき',
    word: words.scenery
  },
  {
    ja: '{仕|し}{事|ごと}について__説明します__。',
    meaning: b('Tôi sẽ giải thích về công việc.', 'I will explain the job.'),
    choices: ['せつめします', 'しょうめいします', 'せつめいします'],
    answer: 'せつめいします',
    word: words.explain
  },
  {
    ja: '{新|あたら}しいパソコンを__選びました__。',
    meaning: b('Tôi đã chọn một cái máy tính mới.', 'I chose a new computer.'),
    choices: ['ならびました', 'えらびました', 'あそびました'],
    answer: 'えらびました',
    word: w('{選|えら}びました', 'đã chọn', 'chose')
  },
  {
    ja: '{毎|まい}{週|しゅう}{病|びょう}{院|いん}に__通います__。',
    meaning: b('Tuần nào tôi cũng đi bệnh viện.', 'I go to the hospital every week.'),
    choices: ['かよいます', 'とおいます', 'つかいます'],
    answer: 'かよいます',
    word: words.commute
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'かたち',
    after: '',
    choices: ['開', '銀', '形', '研'],
    answer: '形',
    word: words.shape
  },
  {
    reading: 'いろ',
    after: '',
    choices: ['色', '急', '魚', '男'],
    answer: '色',
    word: words.color
  },
  {
    reading: 'ねむ',
    after: 'い',
    choices: ['明', '眠', '低', '紙'],
    answer: '眠',
    word: words.sleepy
  },
  {
    reading: 'ちから',
    after: '',
    choices: ['九', '万', '方', '力'],
    answer: '力',
    word: words.strength
  },
  {
    reading: 'かいわ',
    after: '',
    choices: ['会説', '会話', '会語', '社話'],
    answer: '会話',
    word: words.conversation
  },
  {
    reading: 'う',
    after: 'れます',
    choices: ['売', '声', '買', '読'],
    answer: '売',
    word: words.sellWell
  }
];

const meaningChoice = {
  shape: b('hình dạng', 'shape'),
  goods: b('hàng hóa', 'goods'),
  strength: b('sức lực', 'strength, power'),
  heat: b('nóng, sốt', 'heat, fever'),
  heart: b('tim, lòng', 'heart, mind'),
  pass: b('trải qua', 'pass through'),
  view: b('phong cảnh', 'view, scenery'),
  color: b('màu sắc', 'color'),
  sleep: b('ngủ', 'sleep'),
  explain: b('giải thích', 'explain'),
  choose: b('chọn', 'choose'),
  commute: b('đi lại', 'go to and from'),
  light: b('nhẹ', 'light (not heavy)'),
  capital: b('thủ đô', 'capital'),
  far: b('xa', 'far'),
  bright: b('sáng', 'bright'),
  language: b('ngôn ngữ', 'language'),
  mouth: b('miệng', 'mouth'),
  black: b('đen', 'black'),
  man: b('đàn ông', 'man'),
  urgent: b('gấp, vội', 'urgent'),
  eye: b('mắt', 'eye'),
  road: b('đường', 'road'),
  open: b('mở', 'open')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '選',
    choices: [meaningChoice.far, meaningChoice.commute, meaningChoice.choose, meaningChoice.road],
    answer: meaningChoice.choose,
    word: words.choose
  },
  {
    kanji: '品',
    choices: [meaningChoice.goods, meaningChoice.mouth, meaningChoice.shape, meaningChoice.view],
    answer: meaningChoice.goods,
    word: words.goods
  },
  {
    kanji: '経',
    choices: [meaningChoice.light, meaningChoice.pass, meaningChoice.heat, meaningChoice.capital],
    answer: meaningChoice.pass,
    word: words.experience
  },
  {
    kanji: '眠',
    choices: [meaningChoice.eye, meaningChoice.bright, meaningChoice.color, meaningChoice.sleep],
    answer: meaningChoice.sleep,
    word: words.sleepy
  },
  {
    kanji: '熱',
    choices: [meaningChoice.black, meaningChoice.strength, meaningChoice.heat, meaningChoice.heart],
    answer: meaningChoice.heat,
    word: words.fever
  },
  {
    kanji: '説',
    choices: [
      meaningChoice.explain,
      meaningChoice.language,
      meaningChoice.choose,
      meaningChoice.pass
    ],
    answer: meaningChoice.explain,
    word: words.explain
  },
  {
    kanji: '景',
    choices: [meaningChoice.capital, meaningChoice.view, meaningChoice.urgent, meaningChoice.shape],
    answer: meaningChoice.view,
    word: words.scenery
  },
  {
    kanji: '力',
    choices: [meaningChoice.man, meaningChoice.goods, meaningChoice.open, meaningChoice.strength],
    answer: meaningChoice.strength,
    word: words.strength
  },
  {
    kanji: '通',
    choices: [meaningChoice.commute, meaningChoice.road, meaningChoice.far, meaningChoice.sleep],
    answer: meaningChoice.commute,
    word: words.commute
  },
  {
    kanji: '心',
    choices: [meaningChoice.eye, meaningChoice.mouth, meaningChoice.heart, meaningChoice.heat],
    answer: meaningChoice.heart,
    word: words.eager
  },
  {
    kanji: '色',
    choices: [meaningChoice.urgent, meaningChoice.color, meaningChoice.black, meaningChoice.view],
    answer: meaningChoice.color,
    word: words.color
  },
  {
    kanji: '形',
    choices: [meaningChoice.open, meaningChoice.explain, meaningChoice.man, meaningChoice.shape],
    answer: meaningChoice.shape,
    word: words.shape
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '形',
    hanViet: 'HÌNH',
    meanings: [meaningChoice.shape],
    kun: ['かたち'],
    on: ['ぎょう'],
    words: [words.shape],
    extraWords: [w('{人|にん}{形|ぎょう}', 'búp bê', 'doll')]
  },
  {
    char: '品',
    hanViet: 'PHẨM',
    meanings: [meaningChoice.goods],
    kun: ['しな'],
    on: ['ひん'],
    words: [words.goods],
    extraWords: [w('{製|せい}{品|ひん}', 'sản phẩm', 'product')]
  },
  {
    char: '力',
    hanViet: 'LỰC',
    meanings: [meaningChoice.strength],
    kun: ['ちから'],
    on: [],
    words: [words.strength]
  },
  {
    char: '熱',
    hanViet: 'NHIỆT',
    meanings: [meaningChoice.heat],
    kun: ['あつ'],
    on: ['ねつ', 'ねっ'],
    words: [words.fever, words.eager],
    extraWords: [w('{熱|あつ}い', 'nóng (đồ vật, đồ ăn uống)', 'hot (to the touch)')]
  },
  {
    char: '心',
    hanViet: 'TÂM',
    meanings: [meaningChoice.heart],
    kun: ['こころ'],
    on: ['しん'],
    words: [words.eager],
    extraWords: [w('{心|こころ}', 'trái tim, tấm lòng', 'heart, mind')]
  },
  {
    char: '経',
    hanViet: 'KINH',
    meanings: [meaningChoice.pass],
    kun: [],
    on: ['けい'],
    words: [words.experience],
    extraWords: [w('{経|けい}{済|ざい}', 'kinh tế', 'economy')]
  },
  {
    char: '景',
    hanViet: 'CẢNH',
    meanings: [meaningChoice.view],
    kun: [],
    on: ['け', 'けい'],
    words: [words.scenery],
    extraWords: [w('{景|けい}{気|き}', 'tình hình kinh tế', 'state of the economy')]
  },
  {
    char: '色',
    hanViet: 'SẮC',
    meanings: [meaningChoice.color],
    kun: ['いろ'],
    on: ['しき'],
    words: [words.color, words.scenery],
    extraWords: [w('{茶|ちゃ}{色|いろ}', 'màu nâu', 'brown')]
  },
  {
    char: '眠',
    hanViet: 'MIÊN',
    meanings: [meaningChoice.sleep],
    kun: ['ねむ'],
    on: ['みん'],
    words: [words.sleepy],
    extraWords: [w('{冬|とう}{眠|みん}', 'ngủ đông', 'hibernation')]
  },
  {
    char: '説',
    hanViet: 'THUYẾT',
    meanings: [meaningChoice.explain],
    kun: [],
    on: ['せつ'],
    words: [words.explain],
    extraWords: [w('{小|しょう}{説|せつ}', 'tiểu thuyết', 'novel')]
  },
  {
    char: '選',
    hanViet: 'TUYỂN',
    meanings: [meaningChoice.choose],
    kun: ['えら'],
    on: ['せん'],
    words: [words.choose],
    extraWords: [w('{選|せん}{手|しゅ}', 'vận động viên', 'athlete, player')]
  },
  {
    char: '通',
    hanViet: 'THÔNG',
    meanings: [meaningChoice.commute],
    kun: ['かよ'],
    on: ['つう'],
    words: [words.commute],
    extraWords: [w('{交|こう}{通|つう}', 'giao thông, việc đi lại', 'traffic, transportation')]
  }
];

const unit28Content: Unit28Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{台|だい}{所|どころ}',
        meaning: b('nhà bếp', 'kitchen')
      },
      {
        word: '{景|け}{色|しき}',
        meaning: b('phong cảnh', 'scenery')
      }
    ],
    mainCaption: b('Cảnh nhìn từ nhà bếp', 'The view from the kitchen'),
    mainNote: b(
      'Đứng trong 台所 (nhà bếp) nhìn ra cửa sổ thì thấy 景色 (phong cảnh). Lá cây mùa thu có 色 (màu) đỏ và vàng.',
      'From the 台所 (kitchen) you can see the 景色 (scenery) through the window. The autumn leaves have a red and a yellow 色 (color).'
    ),
    cardsCaption: b(
      'Sức lực, cơn sốt, buồn ngủ và lựa chọn',
      'Strength, a fever, being sleepy and choosing'
    ),
    cards: [
      {
        id: 'strength',
        word: '{力|ちから}',
        meaning: b('sức, sức lực', 'strength')
      },
      {
        id: 'fever',
        word: '{熱|ねつ}',
        meaning: b('cơn sốt', 'fever')
      },
      {
        id: 'sleepy',
        word: '{眠|ねむ}い',
        meaning: b('buồn ngủ', 'sleepy')
      },
      {
        id: 'choose',
        word: '{選|えら}びます',
        meaning: b('lựa chọn', 'to choose')
      }
    ]
  },
  partA: {
    kanji: '形品力熱心経',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '景色眠説選通',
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
        '28-A',
        '28-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống, để ý phần hiragana đứng sau.',
        'Choose the right kanji for the blank, and watch the hiragana after it.',
        '28-A',
        '28-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Một chữ, hai cách đọc', 'One kanji, two readings'),
      hint: taskHint(
        'Chọn cách đọc của chữ được gạch chân.',
        'Choose the reading of the underlined kanji.',
        '28-A',
        '28-B'
      ),
      questions: twoReadingsQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit28Content(locale: Locale): Unit28Content {
  return unitContentIn(unit28Content, locale);
}
