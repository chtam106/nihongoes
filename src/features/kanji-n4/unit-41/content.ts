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

/** Unit 41: presents for every occasion, family, studying Japanese, repairs and exchanges. Written for this page only. */

/** What the opening picture says. */
export type Unit41Picture<T = string> = {
  occasions: { id: 'wedding' | 'hospital' | 'trip'; word: string; meaning: T }[];
  /** The words of the drawing, listed under it. */
  words: { word: string; meaning: T }[];
  familyNote: T;
  gifts: { id: 'book' | 'postcard' | 'gloves' | 'socks'; word: string; meaning: T }[];
};

export type Unit41Content<T = string> = UnitContent<T> & { picture: Unit41Picture<T> };

const words = {
  congratulation: w(
    'お{祝|いわ}い',
    'lời chúc mừng, quà mừng',
    'congratulations, a gift to celebrate'
  ),
  getWell: w(
    'お{見|み}{舞|ま}い',
    'việc đi thăm người ốm, quà thăm người ốm',
    'a visit or a gift to someone who is ill'
  ),
  souvenir: w(
    'お{土産|みやげ}',
    'quà (mua khi đi xa về, hoặc mang khi đến thăm nhà)',
    'souvenir, a gift you bring'
  ),
  grandmother: w(
    '{祖|そ}{母|ぼ}',
    'bà (của tôi, không dùng để nói về bà của người khác)',
    "grandmother (my own, not for someone else's grandmother)"
  ),
  daughter: w(
    '{娘|むすめ}',
    'con gái (của tôi, không dùng để nói về con gái của người khác)',
    "daughter (my own, not for someone else's daughter)"
  ),
  son: w(
    '{息|むす}{子|こ}',
    'con trai (của tôi, không dùng để nói về con trai của người khác)',
    "son (my own, not for someone else's son)"
  ),
  postcard: w('{絵|え}はがき', 'bưu thiếp tranh, bưu thiếp ảnh', 'picture postcard'),
  pictureBook: w('{絵|え}{本|ほん}', 'sách tranh', 'picture book'),
  gloves: w('{手|て}{袋|ぶくろ}', 'găng tay', 'gloves'),
  socks: w('{靴|くつ}{下|した}', 'tất, vớ', 'socks'),
  composition: w('{作|さく}{文|ぶん}', 'bài tập làm văn', 'composition, essay'),
  grammar: w('{文|ぶん}{法|ぽう}', 'ngữ pháp', 'grammar'),
  pronunciation: w('{発|はつ}{音|おん}', 'phát âm', 'pronunciation'),
  homework: w('{宿|しゅく}{題|だい}', 'bài tập về nhà', 'homework'),
  method: w('{方|ほう}{法|ほう}', 'phương pháp, cách làm', 'method, way'),
  fix: w(
    '{直|なお}します',
    'sửa (đồ hỏng, lỗi sai)',
    'to fix (something broken), to correct (a mistake)'
  ),
  exchange: w(
    '{取|と}り{替|か}えます',
    'thay (bỏ cái cũ, lắp cái mới)',
    'to replace, to exchange (old for new)'
  ),
  copier: w('コピー{機|き}', 'máy photocopy', 'photocopier'),
  rare: w('{珍|めずら}しい', 'hiếm, lạ', 'rare, unusual'),
  ikebana: w('{生|い}け{花|ばな}', 'nghệ thuật cắm hoa', 'ikebana, the art of arranging flowers'),
  raise: w(
    '{上|あ}げます',
    'tăng (lương, giá, nhiệt độ, ...)',
    'to raise (pay, a price, a temperature)'
  )
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Quà cho từng dịp', 'A gift for each occasion'),
    words: [words.congratulation, words.getWell, words.souvenir],
    notes: [
      b(
        'お祝い vừa là lời chúc mừng, vừa là món quà mừng. お祝いをします là tổ chức chúc mừng, お祝いをあげます là tặng quà mừng.',
        'お祝い is both the good wishes and the gift. お祝いをします is to celebrate, お祝いをあげます is to give a gift for the occasion.'
      ),
      b(
        '舞 có nghĩa là múa, như trong 歌舞伎 (かぶき, kịch truyền thống Nhật). Trong お見舞い nó không còn nghĩa đó, nên hãy nhớ cả từ. Đi thăm người ốm là お見舞いに行きます.',
        '舞 means "dance", as in 歌舞伎 (かぶき, traditional theater). That meaning is gone in お見舞い, so learn it as a whole. To go and see someone who is ill is お見舞いに行きます.'
      ),
      b(
        '土産 đọc là みやげ, một cách đọc của cả từ. Không tách được chữ nào đọc là gì.',
        '土産 is read みやげ as a whole. You cannot split the reading between the two kanji.'
      )
    ]
  },
  {
    title: b('Người trong gia đình', 'People in the family'),
    words: [words.grandmother, words.daughter, words.son],
    notes: [
      b(
        'Cả ba từ đều nói về người nhà mình. Chữ 母 (Bài 7) đứng một mình đọc là はは, trong 祖母 đọc là ぼ.',
        'All three are for your own family. 母 (Unit 7) is はは on its own and ぼ in 祖母.'
      ),
      b(
        '息 nghĩa là hơi thở, chỉ đọc là むす trong 息子. Đừng nhầm 娘 (むすめ, một chữ) với 息子 (むすこ, hai chữ).',
        '息 means "breath" and is read むす only in 息子. Keep 娘 (むすめ, one kanji) apart from 息子 (むすこ, two kanji).'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.postcard, words.pictureBook, words.gloves, words.socks],
    notes: [
      b(
        '絵 (Bài 37) là tranh: 絵本 là sách có tranh, 絵はがき là bưu thiếp có tranh.',
        '絵 (Unit 37) is a picture: 絵本 is a book of pictures, 絵はがき a postcard with a picture.'
      ),
      b(
        '袋 (Bài 29) đứng một mình đọc là ふくろ. Trong 手袋 (cái túi cho bàn tay) nó thành ぶくろ. Trong 靴下, chữ 下 (Bài 7) có nghĩa là mặc bên trong: tất nằm bên trong giày.',
        '袋 (Unit 29) is ふくろ on its own. In 手袋, a "bag for the hand", it becomes ぶくろ. In 靴下, 下 (Unit 7) means worn underneath: socks go inside your shoes.'
      ),
      b(
        'Động từ đi kèm khác nhau: 手袋をします (đeo găng tay), 靴下をはきます (đi tất).',
        'They take different verbs: 手袋をします (put on gloves), 靴下をはきます (put on socks).'
      )
    ]
  }
];

const familyTable: SummaryTable<Bilingual> = {
  title: b(
    'Tóm tắt: người nhà mình và người nhà người khác',
    "Summary: your own family and someone else's"
  ),
  columns: [b('Là ai', 'Who'), b('Của mình', 'My own'), b('Của người khác', "Someone else's")],
  rows: [
    [b('bà', 'grandmother'), { ja: '{祖|そ}{母|ぼ}' }, { ja: 'おばあさん' }],
    [b('mẹ', 'mother'), { ja: '{母|はは}' }, { ja: 'お{母|かあ}さん' }],
    [b('con gái', 'daughter'), { ja: '{娘|むすめ}' }, { ja: '{娘|むすめ}さん' }],
    [b('con trai', 'son'), { ja: '{息|むす}{子|こ}' }, { ja: '{息|むす}{子|こ}さん' }]
  ],
  notes: [
    b(
      'Khi gọi bà mình, người Nhật nói おばあさん hoặc おばあちゃん, không gọi là 祖母.',
      'When you speak to your own grandmother, you say おばあさん or おばあちゃん, never 祖母.'
    )
  ]
};

const lookAlikesA = [
  b(
    '祝 và 祖 có bên trái giống 社 (Bài 3). Bên phải của 祝 là 兄 (Bài 19). Bên phải của 祖 giống hệt bên phải của 組 (Bài 34): một khung cao chia ba ngăn, đứng trên một nét ngang dài.',
    '祝 and 祖 have the left side of 社 (Unit 3). The right side of 祝 is 兄 (Unit 19). The right side of 祖 is the same as that of 組 (Unit 34): a tall frame with three spaces, standing on a long line.'
  ),
  b(
    '娘, 妹 và 姉 (Bài 19) đều có 女 ở bên trái. Bên phải của 娘 giống phần dưới của 食 (Bài 7).',
    '娘, 妹 and 姉 (Unit 19) all have 女 on the left. The right side of 娘 is like the lower part of 食 (Unit 7).'
  ),
  b(
    '息 và 思 (Bài 16) đều có 心 ở dưới. Phía trên của 息 là 自 (Bài 5), phía trên của 思 là 田.',
    '息 and 思 (Unit 16) both have 心 below. The top of 息 is 自 (Unit 5), that of 思 is 田.'
  ),
  b(
    'Bên trong 産 có 生 (Bài 3). 産 có thêm phần trên giống 立 (Bài 12) và một nét phẩy dài ở bên trái.',
    '産 holds 生 (Unit 3). It adds a top that looks like 立 (Unit 12) and a long stroke down the left.'
  ),
  b(
    'Phần trên của 舞 giống phần trên của 無 (Bài 38). Phần dưới của 無 là bốn nét chấm, còn phần dưới của 舞 có hai nửa, nửa trái là 夕 (Bài 32).',
    'The top of 舞 is like the top of 無 (Unit 38). 無 has four dots below, while the bottom of 舞 has two halves, the left one being 夕 (Unit 32).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('部長'),
      ja: '{来|らい}{月|げつ}、__{娘|むすめ}__が{結|けっ}{婚|こん}するんです。',
      meaning: b('Tháng sau con gái tôi kết hôn.', 'My daughter is getting married next month.')
    },
    {
      speaker: man('課長'),
      ja: 'おめでとうございます。__お{祝|いわ}い__は{何|なに}がいいですか？',
      meaning: b(
        'Chúc mừng chị. Chị thích quà mừng là gì?',
        'Congratulations. What would be a good present?'
      )
    }
  ],
  [
    {
      ja: 'きのう、__{祖|そ}{母|ぼ}__の__お{見|み}{舞|ま}い__に{行|い}きました。__{祖|そ}{母|ぼ}__はもう{自|じ}{分|ぶん}で{歩|ある}けるようになっていました。',
      meaning: b(
        'Hôm qua tôi đi thăm bà đang ốm. Bà đã tự đi lại được rồi.',
        'I went to see my grandmother, who is ill, yesterday. She was already able to walk on her own.'
      )
    }
  ],
  [
    {
      ja: '__{息|むす}{子|こ}__はこの__{絵|え}{本|ほん}__が{大|だい}{好|す}きで、{毎|まい}{晩|ばん}「{読|よ}んで」と{言|い}います。',
      meaning: b(
        'Con trai tôi rất thích quyển sách tranh này, tối nào cũng bảo "Đọc cho con đi".',
        'My son loves this picture book. Every night he says, "Read it to me."'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'すてきな__{手|て}{袋|ぶくろ}__ですね。',
      meaning: b('Găng tay đẹp nhỉ.', 'Those are nice gloves.')
    },
    {
      speaker: person('ワット'),
      ja: 'ありがとうございます。{妻|つま}が{誕|たん}{生|じょう}{日|び}にくれたんです。',
      meaning: b(
        'Cảm ơn chị. Vợ tôi tặng hôm sinh nhật đấy.',
        'Thank you. My wife gave them to me for my birthday.'
      )
    }
  ],
  [
    {
      ja: '{京|きょう}{都|と}で__お{土産|みやげ}__に__{絵|え}はがき__を{５|ご}{枚|まい}{買|か}いました。',
      meaning: b(
        'Tôi đã mua 5 tấm bưu thiếp tranh ở Kyoto để làm quà.',
        'I bought five picture postcards in Kyoto as souvenirs.'
      )
    }
  ],
  [
    {
      ja: 'わたしの{誕|たん}{生|じょう}{日|び}に、__{娘|むすめ}__と__{息|むす}{子|こ}__が__{靴|くつ}{下|した}__をくれました。',
      meaning: b(
        'Hôm sinh nhật tôi, con gái và con trai tặng tôi đôi tất.',
        'My daughter and son gave me socks on my birthday.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Học tiếng Nhật', 'Studying Japanese'),
    words: [words.composition, words.grammar, words.pronunciation, words.homework],
    notes: [
      b(
        '文 (câu văn) đọc là ぶん trong cả 作文 và 文法. Chữ 作 (Bài 12) đọc là さく trong 作文, đọc là つく trong 作ります.',
        '文 (a sentence, writing) is ぶん in both 作文 and 文法. 作 (Unit 12) is さく in 作文 and つく in 作ります.'
      ),
      b(
        '法 đọc là ほう. Trong 文法, nó đứng sau ん nên thành ぽう: ぶんぽう.',
        '法 is read ほう. In 文法 it follows ん and becomes ぽう: ぶんぽう.'
      ),
      b(
        '発音 là 発 (Bài 40) + 音 (Bài 17). Chữ 音 đọc là おん như trong 音楽, không đọc là おと.',
        '発音 is 発 (Unit 40) + 音 (Unit 17). 音 is read おん, as in 音楽, not おと.'
      ),
      b(
        'Để dễ nhớ: 宿 là chỗ trọ, 題 (Bài 24) là đề bài, nên 宿題 là đề bài mang về chỗ ở để làm.',
        'To remember it: 宿 is a place to stay and 題 (Unit 24) a question, so 宿題 is a question you take home.'
      )
    ]
  },
  {
    title: b('Sửa và thay', 'Fixing and replacing'),
    words: [words.method, words.fix, words.exchange, words.copier],
    notes: [
      b(
        '方法 là danh từ đứng riêng được: いい方法 (cách hay). Muốn nói cách làm một việc cụ thể thì dùng 方 (かた) sau động từ: 使い方 (cách dùng).',
        '方法 is a noun of its own: いい方法 (a good way). For how to do one particular thing, put 方 (かた) after a verb: 使い方 (how to use).'
      ),
      b(
        '直します dùng cho cả đồ hỏng và lỗi sai: 自転車を直します, 作文を直します.',
        '直します works for broken things and for mistakes: 自転車を直します, 作文を直します.'
      ),
      b(
        '取り替えます là bỏ cái cũ, lấy cái khác thế vào. Thay bằng cái gì thì dùng と: 新しいのと取り替えます (thay bằng cái mới).',
        '取り替えます is to take the old one away and put another in its place. The new one takes と: 新しいのと取り替えます (replace it with a new one).'
      )
    ]
  },
  {
    title: b('Vật hiếm, cắm hoa và tăng lương', 'Rare things, flowers and a pay raise'),
    words: [words.rare, words.ikebana, words.raise],
    notes: [
      b(
        'Chữ 生 (Bài 3) đọc là い trong 生け花, đọc là せい trong 学生. Chữ 花 (はな) ở đây thành ばな.',
        '生 (Unit 3) is い in 生け花 and せい in 学生. 花 (はな) becomes ばな here.'
      ),
      b(
        '上 (Bài 7) đứng một mình đọc là うえ (phía trên), trong 上げます đọc là あ. Ngược với 上げます là 下げます (さげます, giảm).',
        '上 (Unit 7) is うえ (above) on its own and あ in 上げます. Its opposite is 下げます (さげます, to lower).'
      )
    ]
  }
];

const lookAlikesB = [
  b(
    '文 và 父 (Bài 7) đều có hai nét dài bắt chéo nhau. Phía trên của 文 là một nét chấm và một nét ngang dài, phía trên của 父 là hai nét ngắn tách rời.',
    '文 and 父 (Unit 7) both have two long strokes that cross. On top, 文 has a dot and a long line, 父 has two short separate strokes.'
  ),
  b(
    'Bên phải của 法 là 去 (Bài 5). 法 có thêm ba nét chấm nước ở bên trái.',
    'The right side of 法 is 去 (Unit 5). 法 adds the three drops of water on the left.'
  ),
  b(
    '宿 và 室 (Bài 20) đều có mái nhà. Dưới mái nhà của 宿 là 亻 (người) và 百 (Bài 2).',
    '宿 and 室 (Unit 20) both have a roof. Under the roof of 宿 are 亻 (a person) and 百 (Unit 2).'
  ),
  b(
    '直 nằm trong 置 (Bài 30), chữ 置 có thêm một phần ở trên. 直 và 真 (Bài 10) cũng dễ nhầm: 直 có một nét gập ôm bên trái và bên dưới, còn dưới 真 có hai nét chấm như hai chân.',
    '直 is inside 置 (Unit 30), which has one more part on top. 直 and 真 (Unit 10) are easy to mix up too: 直 has a bent stroke around its left and bottom, while 真 stands on two short legs.'
  ),
  b(
    '替 có 日 ở dưới như 春 (Bài 18). Phía trên của 替 là một hình viết hai lần, đứng cạnh nhau.',
    '替 has 日 at the bottom, like 春 (Unit 18). Its top is one shape written twice, side by side.'
  ),
  b(
    '珍 và 理 (Bài 15) có bên trái giống nhau. Bên phải của 珍 có ba nét xiên song song dưới một mái nhọn.',
    '珍 and 理 (Unit 15) have the same left side. The right side of 珍 is three slanted strokes under a pointed roof.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('中川'),
      ja: '{先|せん}{生|せい}、__{作|さく}{文|ぶん}__を{書|か}いたんですが、__{直|なお}して__いただけませんか？',
      meaning: b(
        'Thưa thầy, em viết bài tập làm văn rồi, thầy sửa giúp em được không ạ?',
        "Sir, I've written my essay. Could you correct it for me?"
      )
    },
    {
      speaker: person('山田'),
      ja: 'いいですよ。あした{返|かえ}します。',
      meaning: b('Được chứ. Ngày mai thầy trả lại.', "Sure. I'll give it back tomorrow.")
    }
  ],
  [
    {
      ja: '{日|に}{本|ほん}{語|ご}の__{文|ぶん}{法|ぽう}__はだいたいわかりますが、__{発|はつ}{音|おん}__が{難|むずか}しいです。',
      meaning: b(
        'Ngữ pháp tiếng Nhật thì tôi hiểu gần hết, nhưng phát âm thì khó.',
        'I understand most Japanese grammar, but the pronunciation is difficult.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: '__{宿|しゅく}{題|だい}__はもう{終|お}わりましたか？',
      meaning: b('Bạn làm xong bài tập về nhà chưa?', 'Have you finished your homework yet?')
    },
    {
      speaker: person('トム'),
      ja: 'いいえ、まだです。{漢|かん}{字|じ}を{覚|おぼ}えるいい__{方|ほう}{法|ほう}__はありませんか？',
      meaning: b(
        'Chưa. Có cách nào hay để nhớ chữ Hán không bạn?',
        'No, not yet. Is there a good way to memorize kanji?'
      )
    }
  ],
  [
    {
      ja: 'この__コピー{機|き}__は{古|ふる}いので、{新|あたら}しいのと__{取|と}り{替|か}えます__。',
      meaning: b(
        'Máy photocopy này cũ rồi nên chúng tôi sẽ thay cái mới.',
        "This photocopier is old, so we're replacing it with a new one."
      )
    }
  ],
  [
    {
      ja: '{祖|そ}{母|ぼ}は__{生|い}け{花|ばな}__の{先|せん}{生|せい}で、{時|とき}{々|どき}__{珍|めずら}しい__{花|はな}を{使|つか}います。',
      meaning: b(
        'Bà tôi là cô giáo dạy cắm hoa, thỉnh thoảng bà dùng những loại hoa hiếm.',
        'My grandmother teaches ikebana and sometimes uses rare flowers.'
      )
    }
  ],
  [
    {
      ja: '{社|しゃ}{長|ちょう}は{来|らい}{年|ねん}{給|きゅう}{料|りょう}を__{上|あ}げる__と{言|い}っていました。',
      meaning: b(
        'Giám đốc nói rằng năm sau sẽ tăng lương.',
        'The company president was saying that our pay would go up next year.'
      )
    }
  ]
];

const fillQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{友|とも}{達|だち}が{結|けっ}{婚|こん}するので、（　　）をあげます。',
    choices: ['お見舞い', 'お祝い', 'お土産'],
    answer: 'お祝い',
    word: words.congratulation,
    why: b(
      'Một người bạn sắp kết hôn nên tôi tặng quà mừng.',
      'A friend is getting married, so I will give a wedding present.'
    )
  },
  {
    ja: '{友|とも}{達|だち}が{入|にゅう}{院|いん}したので、（　　）に{行|い}きます。',
    choices: ['お見舞い', 'お祝い', 'お土産'],
    answer: 'お見舞い',
    word: words.getWell,
    why: b(
      'Một người bạn nhập viện nên tôi đi thăm.',
      'A friend is in the hospital, so I am going to visit.'
    )
  },
  {
    ja: '{旅|りょ}{行|こう}に{行|い}った{友|とも}{達|だち}に（　　）をもらいました。',
    choices: ['お祝い', '宿題', 'お土産'],
    answer: 'お土産',
    word: words.souvenir,
    why: b(
      'Tôi được một người bạn đi du lịch về tặng quà.',
      'A friend who went on a trip gave me a souvenir.'
    )
  },
  {
    ja: '{外|そと}は{寒|さむ}いですから、（　　）をしてください。',
    choices: ['靴下', '手袋', '絵本'],
    answer: '手袋',
    word: words.gloves,
    why: b(
      'Ngoài trời lạnh nên anh/chị đeo găng tay vào nhé. Găng tay đi với します, tất đi với はきます.',
      "It's cold outside, so put on your gloves. Gloves take します, socks take はきます."
    )
  },
  {
    ja: '{寒|さむ}いので、（　　）をはいて{寝|ね}ます。',
    choices: ['靴下', '手袋', '絵はがき'],
    answer: '靴下',
    word: words.socks,
    why: b(
      'Trời lạnh nên tôi đi tất khi ngủ. Tất đi với はきます.',
      'It is cold, so I wear socks to bed. Socks take はきます.'
    )
  },
  {
    ja: '「わたしの{家|か}{族|ぞく}」という（　　）を{書|か}きました。',
    choices: ['発音', 'コピー機', '作文'],
    answer: '作文',
    word: words.composition,
    why: b('Tôi đã viết bài văn có tên "Gia đình tôi".', 'I wrote an essay called "My Family".')
  },
  {
    ja: '{古|ふる}い{皿|さら}を{新|あたら}しいの（　　）とりかえます。',
    choices: ['と', 'を', 'が'],
    answer: 'と',
    word: w('{新|あたら}しいのととりかえます', 'thay bằng cái mới', 'to replace with a new one'),
    why: b(
      'Tôi thay cái đĩa cũ bằng cái mới. Thay bằng cái gì thì dùng と.',
      'I replace the old plate with a new one. The new one takes と.'
    )
  }
];

/** The choices share a part: 礻, 且, 女, 心, the roof, 直 or 日. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '（　　）{母|ぼ}は{９０歳|きゅうじゅっさい}です。',
    choices: ['祝', '組', '祖'],
    answer: '祖',
    word: words.grandmother,
    why: b('Bà tôi 90 tuổi.', 'My grandmother is 90.')
  },
  {
    ja: 'うちの（　　）は{中|ちゅう}{学|がく}{生|せい}です。',
    choices: ['娘', '始', '好'],
    answer: '娘',
    word: words.daughter,
    why: b(
      'Con gái tôi là học sinh cấp hai. Bên trái là 女.',
      'My daughter is in junior high school. The left side is 女.'
    )
  },
  {
    ja: '（　　）{子|こ}は{５|ご}{歳|さい}です。',
    choices: ['思', '息', '意'],
    answer: '息',
    word: words.son,
    why: b('Con trai tôi 5 tuổi. Phía trên của 息 là 自.', 'My son is five. The top of 息 is 自.')
  },
  {
    ja: '（　　）{題|だい}をしてから、{遊|あそ}びます。',
    choices: ['室', '家', '宿'],
    answer: '宿',
    word: words.homework,
    why: b('Tôi làm bài tập về nhà xong rồi mới chơi.', 'I do my homework first and then play.')
  },
  {
    ja: 'まちがいを（　　）します。',
    choices: ['直', '置', '真'],
    answer: '直',
    word: words.fix,
    why: b('Tôi sửa lỗi sai.', 'I correct the mistakes.')
  },
  {
    ja: '{古|ふる}い{電|でん}{池|ち}を{取|と}り（　　）えます。',
    choices: ['春', '替', '者'],
    answer: '替',
    word: words.exchange,
    why: b('Tôi thay pin cũ.', 'I replace the old battery.')
  }
];

const readingTask: TaskQuestion<Bilingual>[] = [
  {
    ja: '{文|ぶん}__法__',
    choices: ['ほう', 'ぽう', 'ぼう'],
    answer: 'ぽう',
    word: words.grammar,
    why: b('Sau ぶん, chữ 法 đọc là ぽう.', 'After ぶん, 法 is read ぽう.')
  },
  {
    ja: '{方|ほう}__法__',
    choices: ['ほう', 'ぽう', 'ぼう'],
    answer: 'ほう',
    word: words.method,
    why: b('Trong 方法, chữ 法 giữ cách đọc ほう.', 'In 方法, 法 keeps its reading ほう.')
  },
  {
    ja: '{手|て}__袋__',
    choices: ['ふくろ', 'ぷくろ', 'ぶくろ'],
    answer: 'ぶくろ',
    word: words.gloves,
    why: b(
      'Đứng một mình là ふくろ, sau 手 thành ぶくろ.',
      'It is ふくろ on its own and ぶくろ after 手.'
    )
  },
  {
    ja: '{発|はつ}__音__',
    choices: ['おと', 'おん', 'うた'],
    answer: 'おん',
    word: words.pronunciation,
    why: b(
      'Chữ 音 đọc là おん như trong 音楽. Đứng một mình mới đọc là おと.',
      '音 is read おん, as in 音楽. It is おと only on its own.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{兄|あに}が{結|けっ}{婚|こん}したので、みんなで__お祝い__をしました。',
    meaning: b(
      'Anh trai tôi kết hôn nên mọi người cùng chúc mừng.',
      'My brother got married, so we all celebrated.'
    ),
    choices: ['おいわい', 'おねがい', 'おいらい'],
    answer: 'おいわい',
    word: words.congratulation
  },
  {
    ja: '{花|はな}を{持|も}って__お見舞い__に{行|い}きます。',
    meaning: b('Tôi mang hoa đi thăm người ốm.', 'I am taking flowers to someone who is ill.'),
    choices: ['おみやげ', 'おみあい', 'おみまい'],
    answer: 'おみまい',
    word: words.getWell
  },
  {
    ja: 'これは{北|ほっ}{海|かい}{道|どう}の__お土産__です。',
    meaning: b('Đây là quà mua ở Hokkaido.', 'This is a souvenir from Hokkaido.'),
    choices: ['おみやげ', 'おどさん', 'おみまい'],
    answer: 'おみやげ',
    word: words.souvenir
  },
  {
    ja: '__祖母__は{毎|まい}{朝|あさ}{散|さん}{歩|ぽ}します。',
    meaning: b('Bà tôi đi dạo mỗi sáng.', 'My grandmother takes a walk every morning.'),
    choices: ['じぼ', 'そぼ', 'しゃぼ'],
    answer: 'そぼ',
    word: words.grandmother
  },
  {
    ja: '__娘__は{銀|ぎん}{行|こう}で{働|はたら}いています。',
    meaning: b('Con gái tôi làm việc ở ngân hàng.', 'My daughter works at a bank.'),
    choices: ['むすこ', 'いもうと', 'むすめ'],
    answer: 'むすめ',
    word: words.daughter
  },
  {
    ja: '__息子__は{今|いま}アメリカに{住|す}んでいます。',
    meaning: b('Con trai tôi hiện sống ở Mỹ.', 'My son lives in the United States now.'),
    choices: ['むすこ', 'むすめ', 'おとこ'],
    answer: 'むすこ',
    word: words.son
  },
  {
    ja: '{動|どう}{物|ぶつ}{園|えん}で__珍しい__{鳥|とり}を{見|み}ました。',
    meaning: b('Tôi đã thấy một con chim lạ ở sở thú.', 'I saw a rare bird at the zoo.'),
    choices: ['うつくしい', 'めずらしい', 'むずかしい'],
    answer: 'めずらしい',
    word: words.rare
  },
  {
    ja: '{父|ちち}は{古|ふる}い{時計|とけい}を__直しました__。',
    meaning: b('Bố tôi đã sửa cái đồng hồ cũ.', 'My father fixed an old clock.'),
    choices: ['なおしました', 'かえしました', 'けしました'],
    answer: 'なおしました',
    word: w('{直|なお}しました', 'đã sửa', 'fixed')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'しゅくだい',
    after: '',
    choices: ['室題', '宿台', '宿題', '家題'],
    answer: '宿題',
    word: words.homework
  },
  {
    reading: 'えほん',
    after: '',
    choices: ['絵本', '紙本', '会本', '絵木'],
    answer: '絵本',
    word: words.pictureBook
  },
  {
    reading: 'さくぶん',
    after: '',
    choices: ['昨父', '作父', '使文', '作文'],
    answer: '作文',
    word: words.composition
  },
  {
    reading: 'くつした',
    after: '',
    choices: ['靴上', '靴下', '取下', '靴不'],
    answer: '靴下',
    word: words.socks
  },
  {
    reading: 'い',
    after: 'け{花|ばな}',
    choices: ['産', '主', '先', '生'],
    answer: '生',
    word: words.ikebana
  },
  {
    reading: 'あ',
    after: 'げます',
    choices: ['上', '土', '下', '止'],
    answer: '上',
    word: words.raise
  }
];

const meaningChoice = {
  celebrate: b('chúc mừng', 'celebrate'),
  dance: b('múa', 'dance'),
  produce: b('sinh ra, sản xuất', 'give birth, produce'),
  ancestor: b('tổ tiên', 'ancestor'),
  daughter: b('con gái', 'daughter'),
  breath: b('hơi thở', 'breath'),
  sentence: b('câu văn, chữ viết', 'sentence, writing'),
  law: b('phép tắc, cách làm', 'law, method'),
  lodging: b('chỗ trọ', 'lodging'),
  fix: b('sửa, thẳng', 'fix, straight'),
  replace: b('thay, thế', 'replace'),
  rare: b('hiếm, lạ', 'rare'),
  think: b('nghĩ', 'think'),
  olderBrother: b('anh trai', 'older brother'),
  room: b('phòng', 'room'),
  put: b('đặt, để', 'put'),
  father: b('bố', 'father'),
  youngerSister: b('em gái', 'younger sister'),
  nothing: b('không có', 'nothing, without'),
  goAway: b('rời đi, đã qua', 'go away, past'),
  spring: b('mùa xuân', 'spring (season)'),
  stand: b('đứng', 'stand')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '祝',
    choices: [
      meaningChoice.olderBrother,
      meaningChoice.celebrate,
      meaningChoice.ancestor,
      meaningChoice.room
    ],
    answer: meaningChoice.celebrate,
    word: words.congratulation
  },
  {
    kanji: '息',
    choices: [
      meaningChoice.think,
      meaningChoice.daughter,
      meaningChoice.breath,
      meaningChoice.spring
    ],
    answer: meaningChoice.breath,
    word: words.son
  },
  {
    kanji: '直',
    choices: [meaningChoice.fix, meaningChoice.put, meaningChoice.replace, meaningChoice.stand],
    answer: meaningChoice.fix,
    word: words.fix
  },
  {
    kanji: '娘',
    choices: [
      meaningChoice.youngerSister,
      meaningChoice.ancestor,
      meaningChoice.dance,
      meaningChoice.daughter
    ],
    answer: meaningChoice.daughter,
    word: words.daughter
  },
  {
    kanji: '文',
    choices: [
      meaningChoice.father,
      meaningChoice.sentence,
      meaningChoice.law,
      meaningChoice.goAway
    ],
    answer: meaningChoice.sentence,
    word: words.composition
  },
  {
    kanji: '宿',
    choices: [meaningChoice.lodging, meaningChoice.room, meaningChoice.father, meaningChoice.put],
    answer: meaningChoice.lodging,
    word: words.homework
  },
  {
    kanji: '替',
    choices: [meaningChoice.spring, meaningChoice.rare, meaningChoice.replace, meaningChoice.stand],
    answer: meaningChoice.replace,
    word: words.exchange
  },
  {
    kanji: '祖',
    choices: [
      meaningChoice.celebrate,
      meaningChoice.youngerSister,
      meaningChoice.olderBrother,
      meaningChoice.ancestor
    ],
    answer: meaningChoice.ancestor,
    word: words.grandmother
  },
  {
    kanji: '法',
    choices: [
      meaningChoice.goAway,
      meaningChoice.law,
      meaningChoice.sentence,
      meaningChoice.breath
    ],
    answer: meaningChoice.law,
    word: words.method
  },
  {
    kanji: '珍',
    choices: [
      meaningChoice.rare,
      meaningChoice.produce,
      meaningChoice.nothing,
      meaningChoice.celebrate
    ],
    answer: meaningChoice.rare,
    word: words.rare
  },
  {
    kanji: '舞',
    choices: [
      meaningChoice.nothing,
      meaningChoice.think,
      meaningChoice.dance,
      meaningChoice.lodging
    ],
    answer: meaningChoice.dance,
    word: words.getWell
  },
  {
    kanji: '産',
    choices: [
      meaningChoice.stand,
      meaningChoice.produce,
      meaningChoice.lodging,
      meaningChoice.rare
    ],
    answer: meaningChoice.produce,
    word: words.souvenir
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '祝',
    hanViet: 'CHÚC',
    meanings: [meaningChoice.celebrate],
    kun: ['いわ'],
    on: ['しゅく'],
    words: [words.congratulation],
    extraWords: [w('{祝|しゅく}{日|じつ}', 'ngày lễ', 'public holiday')]
  },
  {
    char: '舞',
    hanViet: 'VŨ',
    meanings: [meaningChoice.dance],
    kun: ['ま'],
    on: ['ぶ'],
    words: [words.getWell],
    extraWords: [
      w(
        '{歌|か}{舞|ぶ}{伎|き}',
        'kabuki (kịch truyền thống Nhật)',
        'kabuki (traditional Japanese theater)'
      )
    ]
  },
  {
    char: '産',
    hanViet: 'SẢN',
    meanings: [meaningChoice.produce],
    kun: [],
    on: ['さん'],
    words: [words.souvenir],
    extraWords: [
      w(
        '{産|さん}{業|ぎょう}',
        'ngành kinh tế (nông nghiệp, công nghiệp, ...)',
        'industry (farming, manufacturing, ...)'
      )
    ],
    note: b(
      'Trong お土産, hai chữ 土産 đọc chung là みやげ, không có phần nào là さん.',
      'In お土産 the two kanji 土産 are read みやげ together, with no さん in it.'
    )
  },
  {
    char: '祖',
    hanViet: 'TỔ',
    meanings: [meaningChoice.ancestor],
    kun: [],
    on: ['そ'],
    words: [words.grandmother],
    extraWords: [
      w(
        '{祖|そ}{父|ふ}',
        'ông (của tôi, không dùng để nói về ông của người khác)',
        "grandfather (my own, not for someone else's grandfather)"
      )
    ]
  },
  {
    char: '娘',
    hanViet: 'NƯƠNG',
    meanings: [meaningChoice.daughter],
    kun: ['むすめ'],
    on: [],
    words: [words.daughter]
  },
  {
    char: '息',
    hanViet: 'TỨC',
    meanings: [meaningChoice.breath],
    kun: ['むす', 'いき'],
    on: [],
    words: [words.son],
    extraWords: [w('{息|いき}', 'hơi thở', 'breath')]
  },
  {
    char: '文',
    hanViet: 'VĂN',
    meanings: [meaningChoice.sentence],
    kun: [],
    on: ['ぶん'],
    words: [words.composition, words.grammar],
    extraWords: [w('{文|ぶん}', 'câu, câu văn', 'sentence')]
  },
  {
    char: '法',
    hanViet: 'PHÁP',
    meanings: [meaningChoice.law],
    kun: [],
    on: ['ほう', 'ぽう'],
    words: [words.grammar, words.method]
  },
  {
    char: '宿',
    hanViet: 'TÚC',
    meanings: [meaningChoice.lodging],
    kun: [],
    on: ['しゅく'],
    words: [words.homework]
  },
  {
    char: '直',
    hanViet: 'TRỰC',
    meanings: [meaningChoice.fix],
    kun: ['なお'],
    on: ['じき'],
    words: [words.fix],
    extraWords: [
      w('{直|なお}ります', 'được sửa xong (đồ hỏng)', 'to be fixed (a broken thing)'),
      w('{正|しょう}{直|じき} [な]', 'thật thà', 'honest')
    ]
  },
  {
    char: '替',
    hanViet: 'THẾ',
    meanings: [meaningChoice.replace],
    kun: ['か', 'が'],
    on: [],
    words: [words.exchange],
    extraWords: [w('{着|き}{替|が}えます', 'thay quần áo', 'to change clothes')]
  },
  {
    char: '珍',
    hanViet: 'TRÂN',
    meanings: [meaningChoice.rare],
    kun: ['めずら'],
    on: [],
    words: [words.rare]
  }
];

const unit41Content: Unit41Content<Bilingual> = {
  picture: {
    occasions: [
      {
        id: 'wedding',
        word: 'お{祝|いわ}い',
        meaning: b('quà mừng', 'a gift to celebrate')
      },
      {
        id: 'hospital',
        word: 'お{見|み}{舞|ま}い',
        meaning: b('quà thăm người ốm', 'a gift for someone ill')
      },
      {
        id: 'trip',
        word: 'お{土産|みやげ}',
        meaning: b('quà đi xa về', 'a souvenir')
      }
    ],
    words: [
      {
        word: '{祖|そ}{母|ぼ}',
        meaning: b('bà của tôi', 'my grandmother')
      },
      {
        word: 'わたし',
        meaning: b('tôi', 'me')
      },
      {
        word: '{娘|むすめ}',
        meaning: b('con gái tôi', 'my daughter')
      },
      {
        word: '{息|むす}{子|こ}',
        meaning: b('con trai tôi', 'my son')
      }
    ],
    familyNote: b(
      'Tên gọi theo lời người mẹ (わたし): 祖母 là bà của tôi, 娘 là con gái tôi, 息子 là con trai tôi.',
      'The mother (わたし) names the people: 祖母 is my grandmother, 娘 my daughter and 息子 my son.'
    ),
    gifts: [
      {
        id: 'book',
        word: '{絵|え}{本|ほん}',
        meaning: b('sách tranh', 'picture book')
      },
      {
        id: 'postcard',
        word: '{絵|え}はがき',
        meaning: b('bưu thiếp tranh', 'picture postcard')
      },
      {
        id: 'gloves',
        word: '{手|て}{袋|ぶくろ}',
        meaning: b('găng tay', 'gloves')
      },
      {
        id: 'socks',
        word: '{靴|くつ}{下|した}',
        meaning: b('tất, vớ', 'socks')
      }
    ]
  },
  partA: {
    kanji: '祝舞産祖娘息',
    groups: groupsA,
    tables: [familyTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '文法宿直替珍',
    groups: groupsB,
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '41-A',
        '41-B'
      ),
      questions: fillQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '41-A',
        '41-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Cách đọc thay đổi trong từ ghép', 'Readings that change in a compound'),
      hint: taskHint(
        'Chọn cách đọc của chữ được gạch chân.',
        'Choose the reading of the underlined kanji.',
        '41-A',
        '41-B'
      ),
      questions: readingTask
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit41Content(locale: Locale): Unit41Content {
  return unitContentIn(unit41Content, locale);
}
