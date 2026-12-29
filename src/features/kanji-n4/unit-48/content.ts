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
/** Unit 48: school, milk and judo, getting ready, business, studying abroad. Written for this page only. */

/** What the opening picture says. */
export type Unit48Picture<T = string> = {
  shopCaption: T;
  shopNote: T;
  /** The words on the two doors, from left to right. */
  words: {
    word: string;
    meaning: T;
  }[];
  scenesCaption: T;
  scenes: Unit48Scene<T>[];
};

export type Unit48Content<T = string> = UnitContent<T> & { picture: Unit48Picture<T> };

export type Unit48Scene<T = string> = {
  id: 'milk' | 'judo' | 'busy';
  word: string;
  meaning: T;
};

const words = {
  student: w(
    '{生|せい}{徒|と}',
    'học sinh (ở trường, ở lớp học thêm, ...)',
    'pupil, student (at school or in private lessons)'
  ),
  kun: w(
    '〜{君|くん}',
    'cậu ~, em ~ (gắn sau tên con trai, thân mật)',
    "friendly ending put after a boy's name"
  ),
  milk: w('{牛|ぎゅう}{乳|にゅう}', 'sữa bò (để uống)', 'milk (to drink)'),
  judo: w('{柔|じゅう}{道|どう}', 'judo', 'judo'),
  deliver: w('{届|とど}けます', 'đưa đến, giao đến (tận nơi)', 'to deliver, to take to (a place)'),
  takeDown: w(
    '{下|お}ろします',
    'lấy xuống, dỡ xuống (đồ đạc)',
    'to take down, to unload (things)'
  ),
  lookAfter: w('{世|せ}{話|わ}をします', 'chăm sóc', 'to look after'),
  prepare: w('{準|じゅん}{備|び}', 'sự chuẩn bị', 'preparation'),
  business: w(
    '{営|えい}{業|ぎょう}',
    'việc kinh doanh, bán hàng; sự mở cửa (của cửa hàng)',
    'business, sales; being open (of a shop)'
  ),
  busy: w('{忙|いそが}しい', 'bận', 'busy'),
  studyAbroad: w('{留|りゅう}{学|がく}します', 'du học', 'to study abroad'),
  freely: w('{自|じ}{由|ゆう}に', 'một cách tự do, theo ý mình', 'freely, as one likes'),
  help: w('{手|て}{伝|つだ}います', 'giúp (làm việc gì)', 'to help (with a task)'),
  enjoy: w('{楽|たの}しみます', 'tận hưởng, vui với', 'to enjoy'),
  actually: w('{実|じつ}は', 'thật ra, chuyện là', 'actually, the fact is')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Ở trường', 'At school'),
    words: [words.student, words.kun],
    notes: [
      b(
        '生徒 là học sinh ở trường phổ thông hoặc người học một lớp như lớp piano. Sinh viên đại học là 学生 (Bài 3). Chữ 生 trong hai từ đều đọc là せい.',
        '生徒 is a pupil at a school, or someone taking lessons such as piano. A university student is 学生 (Unit 3). 生 is read せい in both words.'
      ),
      b(
        '君 đọc là くん khi đứng sau tên: ハンス君. Thầy cô gọi học sinh nam, bạn bè gọi nhau, hoặc cấp trên gọi nhân viên nam đều dùng được. Không dùng với người trên mình.',
        'After a name 君 is read くん: ハンス君. Teachers use it for boys, friends for each other, and a boss for a man on the team. Do not use it for someone above you.'
      ),
      b(
        'Khi đứng một mình, 君 đọc là きみ, nghĩa là "cậu, em".',
        'On its own 君 is read きみ and is a casual word for "you".'
      )
    ]
  },
  {
    title: b('Sữa bò và judo', 'Milk and judo'),
    words: [words.milk, words.judo],
    notes: [
      b(
        '牛乳 là 牛 (con bò) + 乳 (sữa). Cả hai chữ đều có âm kéo dài: ぎゅう, にゅう. Chữ 牛 cũng đọc là ぎゅう trong 牛肉 (thịt bò).',
        '牛乳 is 牛 (cow) + 乳 (milk). Both kanji have a long vowel: ぎゅう, にゅう. 牛 is also ぎゅう in 牛肉 (beef).'
      ),
      b(
        '柔道 là 柔 (mềm) + 道 (con đường, Bài 18). Ở đây 道 đọc là どう, không phải みち.',
        '柔道 is 柔 (soft) + 道 (way, Unit 18): "the soft way". Here 道 is read どう, not みち.'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.deliver, words.takeDown, words.lookAfter],
    notes: [
      b(
        '届けます là người ta mang đồ đến tận nơi: 花を届けます. 届きます (Bài 46) là đồ tự đến nơi: 荷物が届きます.',
        '届けます is what a person does: 花を届けます (deliver flowers). 届きます (Unit 46) is what the thing does: 荷物が届きます (a package arrives).'
      ),
      b(
        '下ろします đi với を, nơi có đồ đi với から: 車から荷物を下ろします (dỡ đồ từ trên xe xuống).',
        '下ろします takes を, and から for where the thing is: 車から荷物を下ろします (unload the car).'
      ),
      b(
        'Người hay con vật được chăm sóc đi với の: 犬の世話をします. Chữ 世 đọc là せ, như trong 世界 (Bài 25).',
        'The person or animal you look after takes の: 犬の世話をします. 世 is read せ, as in 世界 (Unit 25).'
      )
    ]
  }
];

const downTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cách đọc của 下', 'Summary: the readings of 下'),
  columns: [b('Cách đọc', 'Reading'), b('Từ', 'Words')],
  rows: [
    [{ ja: 'した' }, { ja: '{下|した}、{下|した}{着|ぎ}、{靴|くつ}{下|した}' }],
    [{ ja: 'お' }, { ja: '{下|お}ろします' }],
    [{ ja: 'さ' }, { ja: '{下|さ}げます' }],
    [{ ja: 'か' }, { ja: '{地|ち}{下|か}、{地|ち}{下|か}{鉄|てつ}、〜{以|い}{下|か}' }],
    [b('đọc cả từ', 'whole word'), { ja: '{下手|へた}' }]
  ],
  notes: [
    b(
      'Phần hiragana đứng sau cho biết cách đọc: 下ろします là お, 下げます là さ.',
      'The hiragana that follows shows the reading: 下ろします has お, 下げます has さ.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 徒 và 待 (Bài 12) có bên trái giống nhau. Bên phải của 徒 là 走 (Bài 27), bên phải của 待 là 寺 (Bài 37).',
    'The easiest to mix up: 徒 and 待 (Unit 12) have the same left side. On the right, 徒 has 走 (Unit 27) and 待 has 寺 (Unit 37).'
  ),
  b(
    '牛 và 午 (Bài 4): nét dọc của 牛 nhô lên trên nét ngang, còn nét dọc của 午 thì không. 生 (trong 生徒) thì có thêm một nét ngang dài ở dưới cùng.',
    '牛 and 午 (Unit 4): the vertical line of 牛 sticks out above the top horizontal line, that of 午 does not. 生 (in 生徒) has one more long horizontal line at the very bottom.'
  ),
  b(
    '君, 名 (Bài 14) và 右 (Bài 8) đều có 口 ở dưới. Phần trên của 君 có ba nét ngang, nét giữa dài nhất, và một nét phẩy dài.',
    '君, 名 (Unit 14) and 右 (Unit 8) all have 口 at the bottom. The top of 君 has three horizontal lines, the middle one the longest, crossed by a long slanted stroke.'
  ),
  b(
    'Góc dưới bên trái của 乳 là 子 (Bài 7), giống phần bên phải của 好.',
    'The lower left of 乳 is 子 (Unit 7), which is also the right side of 好.'
  ),
  b(
    'Phần trên của 柔 giống 予 (Bài 30) nhưng thêm một nét phẩy bên trái. Phần dưới là 木.',
    'The top of 柔 is like 予 (Unit 30) with one more slanted stroke on the left. The bottom is 木.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: man('係員'),
      ja: 'ハンス__{君|くん}__はもう{帰|かえ}りましたか？',
      meaning: b('Em Hans đã về chưa cô?', 'Has Hans gone home yet?')
    },
    {
      speaker: person('伊藤'),
      ja: 'いいえ、{教|きょう}{室|しつ}でほかの__{生|せい}{徒|と}__と{話|はな}しています。',
      meaning: b(
        'Chưa, em ấy đang nói chuyện với các học sinh khác trong lớp.',
        "No, he's in the classroom, talking with the other students."
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は{高|こう}{校|こう}に{入|はい}ってから、__{柔|じゅう}{道|どう}__を{始|はじ}めました。{来|らい}{月|げつ}、{初|はじ}めて{試|し}{合|あい}に{出|で}ます。',
      meaning: b(
        'Em trai tôi bắt đầu tập judo từ khi vào cấp 3. Tháng sau em ấy thi đấu lần đầu.',
        'My younger brother took up judo after starting high school. Next month he has his first match.'
      )
    }
  ],
  [
    {
      ja: '{冷|れい}{蔵|ぞう}{庫|こ}に__{牛|ぎゅう}{乳|にゅう}__がないので、スーパーへ{買|か}いに{行|い}きます。',
      meaning: b(
        'Trong tủ lạnh không còn sữa nên tôi đi siêu thị mua.',
        "There's no milk in the fridge, so I'm going to the supermarket to get some."
      )
    }
  ],
  [
    {
      speaker: woman('客'),
      ja: 'この{花|はな}を{土|ど}{曜|よう}{日|び}に__{届|とど}けて__いただけませんか？',
      meaning: b(
        'Thứ bảy anh giao giúp tôi bó hoa này được không?',
        'Could you deliver these flowers on Saturday?'
      )
    },
    {
      speaker: man('店員'),
      ja: 'はい。では、こちらに{住|じゅう}{所|しょ}を{書|か}いてください。',
      meaning: b(
        'Vâng ạ. Vậy chị viết địa chỉ vào đây giúp tôi.',
        'Certainly. Please write the address here.'
      )
    }
  ],
  [
    {
      speaker: person('木村'),
      ja: '{棚|たな}の{上|うえ}の{箱|はこ}を{取|と}りたいんですが、{高|たか}くて……。',
      meaning: b(
        'Tôi muốn lấy cái hộp trên kệ, nhưng cao quá...',
        "I'd like to get the box on the shelf, but it's too high..."
      )
    },
    {
      speaker: person('ミラー'),
      ja: 'じゃ、わたしが__{下|お}ろします__。',
      meaning: b('Vậy để tôi lấy xuống cho.', "I'll take it down for you, then.")
    }
  ],
  [
    {
      ja: '{息|むす}{子|こ}に{犬|いぬ}の__{世|せ}{話|わ}をさせて__います。{毎|まい}{朝|あさ}、{犬|いぬ}と{散|さん}{歩|ぽ}しています。',
      meaning: b(
        'Tôi để con trai chăm sóc con chó. Mỗi sáng cháu đều dắt chó đi dạo.',
        'I have my son look after the dog. He takes it for a walk every morning.'
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Chuẩn bị và công việc', 'Getting ready and work'),
    words: [words.prepare, words.business, words.busy],
    notes: [
      b(
        'Việc được chuẩn bị đi với の: 会議の準備. Khi là động từ thì đi với を: 会議の資料を準備します.',
        'What you prepare for takes の: 会議の準備 (preparing for a meeting). The verb takes を: 会議の資料を準備します.'
      ),
      b(
        'Ở công ty, 営業 là công việc kinh doanh, bán hàng. Trên cửa của cửa hàng, 営業中 là "đang mở cửa", 準備中 là "đang chuẩn bị", tức là chưa mở. Giờ mở cửa là 営業時間.',
        'In a company 営業 is sales work. On a shop door 営業中 means "open" and 準備中 means "getting ready", so not open yet. Opening hours are 営業時間.'
      ),
      b(
        '業 đọc là ぎょう, như trong 卒業します (Bài 46).',
        '業 is read ぎょう, as in 卒業します (Unit 46).'
      ),
      b(
        'Riêng chữ 忙 đã đọc là いそが, sau đó chỉ viết thêm しい.',
        'The kanji 忙 alone is read いそが, and only しい is written after it.'
      )
    ]
  },
  {
    title: b('Du học và tự do', 'Studying abroad and freedom'),
    words: [words.studyAbroad, words.freely],
    notes: [
      b(
        'Nước hoặc trường đến học đi với に: 日本に留学します. Người đi du học là 留学生.',
        'The country or school takes に: 日本に留学します. A student from abroad is a 留学生.'
      ),
      b(
        '自由に đứng trước động từ: 自由に話します (nói chuyện thoải mái). Trước danh từ thì dùng 自由な. Chữ 由 cũng có trong 理由 (りゆう, lý do).',
        '自由に goes before a verb: 自由に話します (talk freely). Before a noun it is 自由な. 由 is also in 理由 (りゆう, reason).'
      )
    ]
  },
  {
    title: b('Từ mới viết bằng chữ đã học', 'New words with known kanji'),
    words: [words.help, words.enjoy, words.actually],
    notes: [
      b(
        'Chữ 伝 đọc là つだ trong 手伝います, còn trong 伝えます (Bài 33) đọc là つた. Việc được giúp đi với を: 準備を手伝います.',
        '伝 is つだ in 手伝います but つた in 伝えます (Unit 33). The task you help with takes を: 準備を手伝います.'
      ),
      b(
        '楽しい (Bài 17) là tính từ "vui", còn 楽しみます là động từ, đi với を: 旅行を楽しみます (tận hưởng chuyến đi).',
        '楽しい (Unit 17) is the adjective "fun", 楽しみます is the verb and takes を: 旅行を楽しみます (enjoy a trip).'
      ),
      b(
        '実は đứng đầu câu, khi sắp nói ra điều người nghe chưa biết.',
        '実は opens a sentence that tells the listener something they do not know yet.'
      )
    ]
  }
];

const readingsTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cách đọc của 楽 và 実', 'Summary: the readings of 楽 and 実'),
  columns: [b('Chữ', 'Kanji'), b('Cách đọc', 'Reading'), b('Từ', 'Words')],
  rows: [
    [{ ja: '楽' }, { ja: 'たの' }, { ja: '{楽|たの}しい、{楽|たの}しみます' }],
    [{ ja: '楽' }, { ja: 'らく' }, { ja: '{楽|らく} [な]' }],
    [{ ja: '楽' }, { ja: 'がく' }, { ja: '{音|おん}{楽|がく}' }],
    [{ ja: '実' }, { ja: 'じつ' }, { ja: '{実|じつ}は' }],
    [{ ja: '実' }, { ja: 'じっ' }, { ja: '{実|じっ}{験|けん}' }]
  ],
  notes: [
    b(
      '楽な là "nhàn, dễ chịu" (楽な仕事: công việc nhàn), khác với 楽しい là "vui".',
      '楽な means "easy, comfortable" (楽な仕事: an easy job), while 楽しい means "fun".'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 忙 và 忘 (Bài 29) có cùng hai phần là 心 (trái tim) và 亡 (Bài 47). Trong 忙 trái tim đứng bên trái, trong 忘 trái tim nằm ở dưới.',
    'The easiest to mix up: 忙 and 忘 (Unit 29) are made of the same two parts, 心 (heart) and 亡 (Unit 47). In 忙 the heart stands on the left, in 忘 it lies at the bottom.'
  ),
  b(
    '由 và 田 (Bài 1): nét dọc giữa của 由 nhô lên trên. 由 cũng nằm trong 油 (Bài 37) và 届 (Bài 46).',
    '由 and 田 (Unit 1): the middle line of 由 sticks out at the top. 由 is also inside 油 (Unit 37) and 届 (Unit 46).'
  ),
  b(
    '留, 男 (Bài 8) và 番 (Bài 29) đều có 田. Trong 留 và 番, 田 nằm ở dưới, trong 男 nó nằm ở trên.',
    '留, 男 (Unit 8) and 番 (Unit 29) all have 田. It is at the bottom of 留 and 番, and at the top of 男.'
  ),
  b(
    '準 và 集 (Bài 24) cùng có 隹. Trong 集, 隹 nằm trên 木. Trong 準, bên trái có ba nét nước, bên dưới là 十.',
    '準 and 集 (Unit 24) share the part 隹. In 集 it sits on 木. 準 has the three drops of water on its left and 十 below.'
  ),
  b(
    '営, 学 (Bài 3) và 覚 (Bài 29) có phần trên giống nhau. Phần dưới của 営 là hai ô vuông nối bằng một nét ngắn.',
    '営, 学 (Unit 3) and 覚 (Unit 29) have the same top. The bottom of 営 is two boxes joined by a short stroke.'
  ),
  b(
    'Góc dưới bên phải của 備 là 用 (Bài 24), bên trái là 亻 như trong 使 (Bài 12).',
    'The lower right of 備 is 用 (Unit 24), and its left side is the 亻 of 使 (Unit 12).'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('渡辺'),
      ja: 'パーティーの__{準|じゅん}{備|び}__はもう{終|お}わりましたか？',
      meaning: b('Anh chuẩn bị tiệc xong chưa?', 'Is everything ready for the party?')
    },
    {
      speaker: person('高橋'),
      ja: 'まだです。すみませんが、__{手|て}{伝|つだ}って__いただけませんか？',
      meaning: b(
        'Chưa xong. Xin lỗi, chị giúp tôi một tay được không?',
        "Not yet. I'm sorry, but could you help me?"
      )
    }
  ],
  [
    {
      ja: '{銀|ぎん}{行|こう}の__{営|えい}{業|ぎょう}__{時|じ}{間|かん}は{３|さん}{時|じ}までですから、{急|いそ}いだほうがいいですよ。',
      meaning: b(
        'Ngân hàng chỉ làm việc đến 3 giờ nên nhanh lên thì hơn.',
        "The bank is only open until 3, so you'd better hurry."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{新|あたら}しい{仕|し}{事|ごと}は__{忙|いそが}しい__ですか？',
      meaning: b('Công việc mới của anh có bận không?', 'Is your new job busy?')
    },
    {
      speaker: person('田中'),
      ja: 'ええ。でも、おもしろいので、{毎|まい}{日|にち}__{楽|たの}しんで__います。',
      meaning: b(
        'Có. Nhưng việc thú vị nên ngày nào tôi cũng thấy vui.',
        "Yes. But it's interesting, so I'm enjoying every day."
      )
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: '{来|らい}{年|ねん}もいっしょにスキーに{行|い}きませんか？',
      meaning: b(
        'Sang năm mình lại đi trượt tuyết cùng nhau nhé?',
        'Shall we go skiing together again next year?'
      )
    },
    {
      speaker: man('学生'),
      ja: 'すみません。__{実|じつ}は__、{来|らい}{年|ねん}からフランスに__{留|りゅう}{学|がく}する__んです。',
      meaning: b(
        'Xin lỗi bạn. Thật ra, từ sang năm mình đi du học ở Pháp.',
        "I'm sorry. Actually, I'll be studying in France from next year."
      )
    }
  ],
  [
    {
      ja: 'わたしは{子|こ}どもに{好|す}きな{本|ほん}を__{自|じ}{由|ゆう}に__{選|えら}ばせます。',
      meaning: b(
        'Tôi để con tự do chọn cuốn sách mình thích.',
        'I let my child freely choose any book they like.'
      )
    }
  ],
  [
    {
      ja: '{姉|あね}は{会|かい}{社|しゃ}で__{営|えい}{業|ぎょう}__の{仕|し}{事|ごと}をしています。{土|ど}{曜|よう}{日|び}も__{忙|いそが}しい__です。',
      meaning: b(
        'Chị tôi làm công việc kinh doanh ở công ty. Thứ bảy chị ấy cũng bận.',
        'My older sister works in sales at a company. She is busy on Saturdays too.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{伊|い}{藤|とう}{先|せん}{生|せい}のクラスには（　　）が{３０|さんじゅう}{人|にん}います。',
    choices: ['世話', '生徒', '営業'],
    answer: '生徒',
    word: words.student,
    why: b('Lớp của cô Ito có 30 học sinh.', "There are 30 students in Ms. Ito's class.")
  },
  {
    ja: 'あしたの{会|かい}{議|ぎ}の（　　）をしました。コピーもできています。',
    choices: ['準備', '留学', '自由'],
    answer: '準備',
    word: words.prepare,
    why: b(
      'Tôi đã chuẩn bị cho cuộc họp ngày mai. Bản photocopy cũng xong rồi.',
      "I got everything ready for tomorrow's meeting. The copies are done too."
    )
  },
  {
    ja: '{外|がい}{国|こく}の{大|だい}{学|がく}に（　　）したいです。',
    choices: ['世話', '準備', '留学'],
    answer: '留学',
    word: words.studyAbroad,
    why: b(
      'Tôi muốn đi du học ở một trường đại học nước ngoài.',
      'I want to study at a university abroad.'
    )
  },
  {
    ja: '{思|おも}ったことを（　　）に{話|はな}してください。',
    choices: ['準備', '自由', '世話'],
    answer: '自由',
    word: words.freely,
    why: b('Anh/Chị cứ thoải mái nói điều mình nghĩ.', 'Please feel free to say what you think.')
  },
  {
    ja: '{旅|りょ}{行|こう}に{行|い}くとき、{友|とも}{達|だち}に{猫|ねこ}の（　　）を{頼|たの}みました。',
    choices: ['世話', '営業', '留学'],
    answer: '世話',
    word: words.lookAfter,
    why: b(
      'Khi đi du lịch, tôi nhờ một người bạn chăm sóc con mèo.',
      'When I went on a trip, I asked a friend to look after my cat.'
    )
  },
  {
    ja: 'この{店|みせ}は{夜|よる}{１０|じゅう}{時|じ}まで（　　）しています。',
    choices: ['留学', '営業', '卒業'],
    answer: '営業',
    word: words.business,
    why: b('Cửa hàng này mở cửa đến 10 giờ tối.', 'This shop is open until 10 at night.')
  }
];

/** The choices share a part: 亡, 牛 and 午, 木 and 隹, 口. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{電|でん}{車|しゃ}に{傘|かさ}を（　　）れました。',
    choices: ['忙', '忘', '亡'],
    answer: '忘',
    word: w('{忘|わす}れます', 'quên', 'to forget'),
    why: b(
      'Tôi để quên ô trên tàu điện. Trong 忘, trái tim nằm ở dưới.',
      'I left my umbrella on the train. In 忘 the heart is at the bottom.'
    )
  },
  {
    ja: '{今|こん}{週|しゅう}は{仕|し}{事|ごと}が{多|おお}くて、とても（　　）しいです。',
    choices: ['忘', '亡', '忙'],
    answer: '忙',
    word: words.busy,
    why: b(
      'Tuần này nhiều việc nên tôi rất bận. Trong 忙, trái tim đứng bên trái.',
      "I have a lot of work this week, so I'm very busy. In 忙 the heart is on the left."
    )
  },
  {
    ja: '{晩|ばん}ごはんに（　　）{肉|にく}を{食|た}べました。',
    choices: ['牛', '午', '半'],
    answer: '牛',
    word: w('{牛|ぎゅう}{肉|にく}', 'thịt bò', 'beef'),
    why: b(
      'Bữa tối tôi đã ăn thịt bò. Nét dọc của 牛 nhô lên trên.',
      'I had beef for dinner. The vertical line of 牛 sticks out at the top.'
    )
  },
  {
    ja: '（　　）{後|ご}から{雨|あめ}が{降|ふ}るそうです。',
    choices: ['半', '牛', '午'],
    answer: '午',
    word: w('{午|ご}{後|ご}', 'buổi chiều', 'afternoon'),
    why: b('Nghe nói từ chiều trời sẽ mưa.', "I hear it's going to rain from the afternoon.")
  },
  {
    ja: '{兄|あに}は（　　）{道|どう}の{先|せん}{生|せい}です。',
    choices: ['菜', '柔', '集'],
    answer: '柔',
    word: words.judo,
    why: b(
      'Anh trai tôi là thầy dạy judo. Cả ba chữ đều có 木 ở dưới.',
      'My older brother is a judo teacher. All three kanji have 木 at the bottom.'
    )
  },
  {
    ja: '{鈴|すず}{木|き}（　　）、ちょっと{来|き}てください。',
    choices: ['右', '名', '君'],
    answer: '君',
    word: words.kun,
    why: b(
      'Cậu Suzuki, lại đây một chút nhé. Cấp trên gọi nhân viên nam như vậy.',
      'Suzuki, could you come here a moment? This is how a boss calls a man on the team.'
    )
  }
];

/** The same kanji in words with different readings. */
const manyReadingsQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '__地下鉄__で{会|かい}{社|しゃ}へ{行|い}きます。',
    choices: ['ちしたてつ', 'ちかてつ', 'ちげてつ'],
    answer: 'ちかてつ',
    word: w('{地|ち}{下|か}{鉄|てつ}', 'tàu điện ngầm', 'subway'),
    why: b('Tôi đi làm bằng tàu điện ngầm.', 'I take the subway to work.')
  },
  {
    ja: '{引|ひ}き{出|だ}しに__靴下__をしまいました。',
    choices: ['くつか', 'くつげ', 'くつした'],
    answer: 'くつした',
    word: w('{靴|くつ}{下|した}', 'tất (mang ở chân)', 'socks'),
    why: b('Tôi đã cất tất vào ngăn kéo.', 'I put my socks away in the drawer.')
  },
  {
    ja: 'きのうのパーティーは__楽し__かったです。',
    choices: ['たのし', 'らくし', 'うれし'],
    answer: 'たのし',
    word: w('{楽|たの}しい', 'vui', 'fun'),
    why: b('Bữa tiệc hôm qua rất vui.', "Yesterday's party was fun.")
  },
  {
    ja: '{音|おと}が{大|おお}きいですから、__音楽__を{止|と}めてください。',
    choices: ['おんらく', 'おんがく', 'おとがく'],
    answer: 'おんがく',
    word: w('{音|おん}{楽|がく}', 'âm nhạc', 'music'),
    why: b('Tiếng to quá, anh/chị tắt nhạc đi nhé.', "It's loud, so please stop the music.")
  },
  {
    ja: '{大|だい}{学|がく}で{新|あたら}しい{薬|くすり}の__実験__をしています。',
    choices: ['じっけん', 'じつけん', 'みけん'],
    answer: 'じっけん',
    word: w('{実|じっ}{験|けん}', 'thực nghiệm, thí nghiệm', 'experiment'),
    why: b(
      'Ở trường đại học, người ta đang thí nghiệm một loại thuốc mới.',
      'They are doing experiments on a new drug at the university.'
    )
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'この{学|がっ}{校|こう}には__生徒__が{何|なん}{人|にん}いますか？',
    meaning: b('Trường này có bao nhiêu học sinh?', 'How many students does this school have?'),
    choices: ['せいど', 'がくせい', 'せいと'],
    answer: 'せいと',
    word: words.student
  },
  {
    ja: '{子|こ}どもに__柔道__を{習|なら}わせたいです。',
    meaning: b('Tôi muốn cho con học judo.', 'I want my child to learn judo.'),
    choices: ['じゅうどう', 'しゅうどう', 'じゅどう'],
    answer: 'じゅうどう',
    word: words.judo
  },
  {
    ja: '{田|た}{中|なか}さんは__営業__の{仕|し}{事|ごと}をしています。',
    meaning: b('Anh Tanaka làm công việc kinh doanh.', 'Mr. Tanaka works in sales.'),
    choices: ['えいごう', 'えいぎょう', 'えいぎょ'],
    answer: 'えいぎょう',
    word: words.business
  },
  {
    ja: '{朝|あさ}はいつも__忙しい__です。',
    meaning: b('Buổi sáng lúc nào tôi cũng bận.', "I'm always busy in the morning."),
    choices: ['いそがしい', 'いそしい', 'さびしい'],
    answer: 'いそがしい',
    word: words.busy
  },
  {
    ja: '{日|にち}{曜|よう}{日|び}は{母|はは}の{料|りょう}{理|り}を__手伝います__。',
    meaning: b('Chủ nhật tôi giúp mẹ nấu ăn.', 'On Sundays I help my mother cook.'),
    choices: ['てつたいます', 'しゅだいます', 'てつだいます'],
    answer: 'てつだいます',
    word: words.help
  },
  {
    ja: '{二人|ふたり}で{重|おも}い{荷|に}{物|もつ}を__下ろします__。',
    meaning: b('Hai người cùng dỡ hành lý nặng xuống.', 'Two of us will take the heavy bags down.'),
    choices: ['くだろします', 'おろします', 'さろします'],
    answer: 'おろします',
    word: words.takeDown
  },
  {
    ja: 'お{祭|まつ}りでおいしい{食|た}べ{物|もの}を__楽しみます__。',
    meaning: b(
      'Tôi thưởng thức những món ngon ở lễ hội.',
      "I'll enjoy the good food at the festival."
    ),
    choices: ['うれしみます', 'たのしみます', 'かなしみます'],
    answer: 'たのしみます',
    word: words.enjoy
  },
  {
    ja: '__実は__、わたしは{魚|さかな}が{好|す}きじゃないんです。',
    meaning: b('Thật ra tôi không thích cá.', "Actually, I don't like fish."),
    choices: ['じつは', 'みは', 'じっは'],
    answer: 'じつは',
    word: words.actually
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'じゅんび',
    after: '',
    choices: ['集備', '準備', '準使', '集使'],
    answer: '準備',
    word: words.prepare
  },
  {
    reading: 'りゅう',
    after: '{学|がく}します',
    choices: ['男', '番', '由', '留'],
    answer: '留',
    word: words.studyAbroad
  },
  {
    reading: 'じゆう',
    after: 'に',
    choices: ['自由', '自田', '白由', '自油'],
    answer: '自由',
    word: words.freely
  },
  {
    reading: 'ぎゅうにゅう',
    after: '',
    choices: ['午乳', '半好', '牛乳', '牛好'],
    answer: '牛乳',
    word: words.milk
  },
  {
    reading: 'とど',
    after: 'けます',
    choices: ['油', '届', '屋', '由'],
    answer: '届',
    word: words.deliver
  },
  {
    reading: 'せわ',
    after: 'をします',
    choices: ['世話', '世語', '生話', '世読'],
    answer: '世話',
    word: words.lookAfter
  }
];

const meaningChoice = {
  pupil: b('học trò', 'pupil'),
  you: b('cậu, em (gọi thân mật)', 'friendly word for a boy or "you"'),
  cow: b('con bò', 'cow'),
  milk: b('sữa', 'milk'),
  soft: b('mềm', 'soft'),
  standard: b('chuẩn, mức', 'level, standard'),
  provide: b('chuẩn bị sẵn, trang bị', 'provide, equip'),
  run: b('kinh doanh, điều hành', 'run a business'),
  busy: b('bận', 'busy'),
  stay: b('ở lại, giữ lại', 'stay, keep'),
  reason: b('lý do, nguồn gốc', 'reason, origin'),
  noon: b('trưa', 'noon'),
  wait: b('chờ, đợi', 'wait'),
  forget: b('quên', 'forget'),
  name: b('tên', 'name'),
  like: b('thích', 'like'),
  vegetable: b('rau', 'vegetable'),
  oil: b('dầu', 'oil'),
  gather: b('tập hợp', 'gather'),
  study: b('học', 'study'),
  man: b('đàn ông, con trai', 'man'),
  use: b('dùng', 'use'),
  field: b('ruộng', 'rice field'),
  run2: b('chạy', 'run (on foot)')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '徒',
    choices: [meaningChoice.wait, meaningChoice.pupil, meaningChoice.run2, meaningChoice.name],
    answer: meaningChoice.pupil,
    word: words.student
  },
  {
    kanji: '忙',
    choices: [meaningChoice.forget, meaningChoice.stay, meaningChoice.busy, meaningChoice.soft],
    answer: meaningChoice.busy,
    word: words.busy
  },
  {
    kanji: '牛',
    choices: [meaningChoice.cow, meaningChoice.noon, meaningChoice.milk, meaningChoice.man],
    answer: meaningChoice.cow,
    word: words.milk
  },
  {
    kanji: '留',
    choices: [meaningChoice.man, meaningChoice.field, meaningChoice.study, meaningChoice.stay],
    answer: meaningChoice.stay,
    word: words.studyAbroad
  },
  {
    kanji: '乳',
    choices: [meaningChoice.like, meaningChoice.milk, meaningChoice.oil, meaningChoice.cow],
    answer: meaningChoice.milk,
    word: words.milk
  },
  {
    kanji: '由',
    choices: [meaningChoice.reason, meaningChoice.field, meaningChoice.oil, meaningChoice.busy],
    answer: meaningChoice.reason,
    word: words.freely
  },
  {
    kanji: '柔',
    choices: [meaningChoice.vegetable, meaningChoice.gather, meaningChoice.soft, meaningChoice.use],
    answer: meaningChoice.soft,
    word: words.judo
  },
  {
    kanji: '営',
    choices: [meaningChoice.study, meaningChoice.run, meaningChoice.gather, meaningChoice.provide],
    answer: meaningChoice.run,
    word: words.business
  },
  {
    kanji: '備',
    choices: [meaningChoice.use, meaningChoice.stay, meaningChoice.forget, meaningChoice.provide],
    answer: meaningChoice.provide,
    word: words.prepare
  },
  {
    kanji: '君',
    choices: [meaningChoice.you, meaningChoice.name, meaningChoice.pupil, meaningChoice.reason],
    answer: meaningChoice.you,
    word: words.kun
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '徒',
    hanViet: 'ĐỒ',
    meanings: [meaningChoice.pupil],
    kun: [],
    on: ['と'],
    words: [words.student]
  },
  {
    char: '君',
    hanViet: 'QUÂN',
    meanings: [meaningChoice.you],
    kun: ['きみ'],
    on: ['くん'],
    words: [words.kun],
    extraWords: [w('{君|きみ}', 'cậu, em (thân mật)', 'you (casual)')]
  },
  {
    char: '牛',
    hanViet: 'NGƯU',
    meanings: [meaningChoice.cow],
    kun: ['うし'],
    on: ['ぎゅう'],
    words: [words.milk],
    extraWords: [w('{牛|うし}', 'con bò', 'cow'), w('{牛|ぎゅう}{肉|にく}', 'thịt bò', 'beef')]
  },
  {
    char: '乳',
    hanViet: 'NHŨ',
    meanings: [meaningChoice.milk],
    kun: [],
    on: ['にゅう'],
    words: [words.milk]
  },
  {
    char: '柔',
    hanViet: 'NHU',
    meanings: [meaningChoice.soft],
    kun: [],
    on: ['じゅう'],
    words: [words.judo]
  },
  {
    char: '準',
    hanViet: 'CHUẨN',
    meanings: [meaningChoice.standard],
    kun: [],
    on: ['じゅん'],
    words: [words.prepare]
  },
  {
    char: '備',
    hanViet: 'BỊ',
    meanings: [meaningChoice.provide],
    kun: [],
    on: ['び'],
    words: [words.prepare]
  },
  {
    char: '営',
    hanViet: 'DOANH',
    meanings: [meaningChoice.run],
    kun: [],
    on: ['えい'],
    words: [words.business],
    extraWords: [
      w(
        '{営|えい}{業|ぎょう}{中|ちゅう}',
        'đang mở cửa (biển ở cửa hàng)',
        'open (sign on a shop)'
      ),
      w('{営|えい}{業|ぎょう}{時|じ}{間|かん}', 'giờ mở cửa', 'opening hours')
    ]
  },
  {
    char: '忙',
    hanViet: 'MANG',
    meanings: [meaningChoice.busy],
    kun: ['いそが'],
    on: [],
    words: [words.busy],
    note: b(
      'Để dễ nhớ: 忙 là 心 (trái tim, ở dạng đứng) + 亡 (mất). Bận quá nên không còn tâm trí cho việc khác.',
      'To remember it: 忙 is 心 (heart, in its upright form) + 亡 (lose). You are so busy that you lose your head.'
    )
  },
  {
    char: '留',
    hanViet: 'LƯU',
    meanings: [meaningChoice.stay],
    kun: [],
    on: ['りゅう'],
    words: [words.studyAbroad],
    extraWords: [
      w(
        '{留|りゅう}{学|がく}{生|せい}',
        'du học sinh',
        'student from abroad, international student'
      )
    ]
  },
  {
    char: '由',
    hanViet: 'DO',
    meanings: [meaningChoice.reason],
    kun: [],
    on: ['ゆう'],
    words: [words.freely],
    extraWords: [w('{理|り}{由|ゆう}', 'lý do', 'reason')]
  }
];

const unit48Content: Unit48Content<Bilingual> = {
  picture: {
    shopCaption: b(
      'Cùng một quán, trước và sau giờ mở cửa',
      'The same restaurant, before and after it opens'
    ),
    shopNote: b(
      'Nhìn biển trên cửa: 準備中 là quán đang chuẩn bị, chưa vào được. 営業中 là quán đang mở cửa.',
      'Look at the sign on the door: 準備中 means they are getting ready and you cannot go in yet. 営業中 means they are open.'
    ),
    words: [
      {
        word: '{準|じゅん}{備|び}{中|ちゅう}',
        meaning: b('đang chuẩn bị', 'getting ready')
      },
      {
        word: '{営|えい}{業|ぎょう}{中|ちゅう}',
        meaning: b('đang mở cửa', 'open')
      }
    ],
    scenesCaption: b('Sữa bò, judo và một ngày bận rộn', 'Milk, judo and a busy day'),
    scenes: [
      {
        id: 'milk',
        word: '{牛|ぎゅう}{乳|にゅう}',
        meaning: b('sữa bò', 'milk')
      },
      {
        id: 'judo',
        word: '{柔|じゅう}{道|どう}',
        meaning: b('judo', 'judo')
      },
      {
        id: 'busy',
        word: '{忙|いそが}しい',
        meaning: b('bận', 'busy')
      }
    ]
  },
  partA: {
    kanji: '徒君牛乳柔',
    groups: groupsA,
    tables: [downTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '準備営忙留由',
    groups: groupsB,
    tables: [readingsTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '48-A',
        '48-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ điền vào （　　）.',
        'Choose the kanji that goes in （　　）.',
        '48-A',
        '48-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Một chữ, nhiều cách đọc', 'One kanji, many readings'),
      hint: taskHint(
        'Từ gạch chân đọc thế nào? Mỗi chữ 下, 楽, 実 có nhiều cách đọc.',
        'How is the underlined word read? 下, 楽 and 実 each have several readings.',
        '48-A',
        '48-B'
      ),
      questions: manyReadingsQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit48Content(locale: Locale): Unit48Content {
  return unitContentIn(unit48Content, locale);
}
