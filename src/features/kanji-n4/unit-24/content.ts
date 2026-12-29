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

/** Unit 24: exams, errands, starting, collecting, research. Written for this page only. */

/** What the opening picture says. */
export type Unit24Picture<T = string> = {
  /** The words written on the test sheet, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  examCaption: T;
  examNote: T;
  scenesCaption: T;
  scenes: Unit24Scene<T>[];
};

export type Unit24Scene<T = string> = {
  id: 'ear' | 'errand' | 'start' | 'collect' | 'research' | 'count';
  word: string;
  meaning: T;
};

export type Unit24Content<T = string> = UnitContent<T> & { picture: Unit24Picture<T> };

const words = {
  exam: w('{試|し}{験|けん}', 'bài thi, kỳ thi', 'exam, test'),
  problem: w('{問|もん}{題|だい}', 'câu hỏi, vấn đề', 'question, problem'),
  answer: w('{答|こた}え', 'câu trả lời', 'answer'),
  ear: w('{耳|みみ}', 'tai', 'ear'),
  errand: w('{用|よう}{事|じ}', 'việc bận, công chuyện', 'something to do, errand'),
  start: w('{始|はじ}めます', 'bắt đầu (làm gì đó)', 'to start, to begin (something)'),
  collect: w('{集|あつ}めます', 'sưu tầm, thu thập', 'to collect, to gather'),
  research: w('{研|けん}{究|きゅう}します', 'nghiên cứu', 'to research, to study in depth'),
  researcher: w('{研|けん}{究|きゅう}{者|しゃ}', 'nhà nghiên cứu', 'researcher'),
  counter: w('〜{台|だい}', 'đơn vị đếm máy móc, xe cộ', 'counter for machines and vehicles'),
  twoMachines: w('{２|に}{台|だい}', '2 chiếc, 2 cái (máy, xe)', 'two (machines, vehicles)'),
  threeMachines: w('{３|さん}{台|だい}', '3 chiếc, 3 cái (máy, xe)', 'three (machines, vehicles)'),
  homework: w('{宿|しゅく}{題|だい}', 'bài tập về nhà', 'homework'),
  match: w('{試|し}{合|あい}', 'trận đấu', 'match, game')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Bài thi, câu hỏi và câu trả lời', 'Exams, questions and answers'),
    words: [words.exam, words.problem, words.answer],
    notes: [
      b(
        '試験 là bài thi, kỳ thi, không phải thí nghiệm: 試 là thử, 験 là kiểm chứng. Có bài thi là 試験があります.',
        '試験 is an exam: 試 means to try and 験 to check. To have an exam is 試験があります.'
      ),
      b(
        '問題 có hai nghĩa: câu hỏi trong bài thi (問題を読みます) và vấn đề, rắc rối (問題があります).',
        '問題 has two meanings: a question in an exam (問題を読みます) and a problem, a difficulty (問題があります).'
      ),
      b(
        '答え là danh từ, viết một chữ kanji rồi え. Hay gặp: 答えを書きます (viết câu trả lời), 答えがわかりません (không biết câu trả lời).',
        '答え is a noun, one kanji and then え. You will often see 答えを書きます (to write the answer) and 答えがわかりません (to not know the answer).'
      )
    ]
  },
  {
    title: b('Cái tai', 'The ear'),
    words: [words.ear],
    notes: [
      b(
        'Chữ 耳 vốn vẽ một cái tai. Bạn đã gặp nó trong 聞 (Kanji N5): cái tai ở trong cổng (門), nên có nghĩa là nghe.',
        '耳 was once a picture of an ear. You met it inside 聞 (Kanji N5): an ear in a gate (門), to listen.'
      )
    ]
  },
  {
    title: b('Việc bận', 'Things to do'),
    words: [words.errand],
    notes: [
      b(
        '用事 là việc riêng phải làm, khác với 仕事 (công việc để kiếm sống). 事 đọc là じ như trong 食事. Câu ちょっと用事があります hay dùng để từ chối lời rủ.',
        '用事 is something you have to take care of, unlike 仕事 (your job). 事 is じ, as in 食事. People often say ちょっと用事があります to turn down an invitation.'
      )
    ]
  }
];

const bodyTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các bộ phận cơ thể đã học', 'Summary: parts of the body you can write'),
  columns: [b('Bộ phận', 'Part'), b('Từ', 'Word')],
  rows: [
    [b('mắt', 'eye'), { ja: '{目|め}' }],
    [b('tai', 'ear'), { ja: '{耳|みみ}' }],
    [b('miệng', 'mouth'), { ja: '{口|くち}' }],
    [b('tay', 'hand, arm'), { ja: '{手|て}' }],
    [b('chân', 'foot, leg'), { ja: '{足|あし}' }],
    [b('cơ thể', 'body'), { ja: '{体|からだ}' }]
  ],
  notes: [
    b(
      'Nói ai đó có mắt, tai, chân thế nào thì dùng は và が: 象は耳が大きいです (voi có đôi tai to; 象 đọc là ぞう).',
      'To say what eyes, ears or legs are like, use は and が: 象は耳が大きいです (elephants have big ears; 象 is read ぞう).'
    )
  ]
};

const lookAlikesA = [
  b(
    '問, 間, 聞 và 開 đều có cổng 門. Bên trong 問 là 口 (hỏi bằng miệng), trong 間 là 日, trong 聞 là 耳 (nghe bằng tai).',
    '問, 間, 聞 and 開 are all framed by the gate 門. Inside 問 there is 口 (you ask with your mouth), inside 間 there is 日, and inside 聞 there is 耳 (you listen with your ears).'
  ),
  b(
    '験 và 駅 có bên trái giống nhau (馬, con ngựa). Bên phải của 験 có một mái nhọn ở trên.',
    '験 and 駅 have the same left side (馬, horse). The right side of 験 has a pointed roof on top.'
  ),
  b(
    '試, 話, 語 và 読 đều có 言 (lời nói) ở bên trái. Bên phải của 試 có một nét dài kéo xuống, móc lên ở cuối, và một nét chấm ở góc trên.',
    '試, 話, 語 and 読 all have 言 (words) on the left. The right side of 試 has a long stroke that sweeps down and hooks up at the end, and a dot in the top corner.'
  ),
  b(
    '耳 và 目 dễ nhầm: ở 耳, nét ngang trên cùng và nét ngang dưới cùng dài ra ngoài, nét dọc bên phải kéo dài xuống dưới.',
    '耳 and 目 are easy to mix up: in 耳 the top and bottom lines stick out at the sides, and the right line runs on below.'
  ),
  b(
    '用 và 月 khác nhau ở nét dọc giữa: 用 có thêm một nét dọc chạy từ trên xuống.',
    '用 and 月 differ in the middle: 用 has one more line, running from top to bottom.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: 'あしたの__{試|し}{験|けん}__は{何|なん}{時|じ}からですか？',
      meaning: b(
        'Bài thi ngày mai bắt đầu lúc mấy giờ vậy bạn?',
        "What time does tomorrow's exam start?"
      )
    },
    {
      speaker: person('トム'),
      ja: '{９時|くじ}からです。{８|はち}{時|じ}{半|はん}までに{教|きょう}{室|しつ}に{入|はい}らなければなりません。',
      meaning: b(
        'Từ 9 giờ. Phải vào phòng trước 8 giờ rưỡi.',
        'At 9. We have to be in the classroom by 8:30.'
      )
    }
  ],
  [
    {
      ja: '{弟|おとうと}は{毎|まい}{晩|ばん}{１１|じゅういち}{時|じ}まで__{試|し}{験|けん}__の{勉|べん}{強|きょう}をしています。',
      meaning: b(
        'Tối nào em trai tôi cũng học thi đến 11 giờ.',
        'My younger brother studies for his exams until 11 every night.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'この__{問|もん}{題|だい}__、わかりますか？',
      meaning: b('Câu này anh có biết làm không?', 'Can you do this question?')
    },
    {
      speaker: person('アレックス'),
      ja: 'いいえ。{先|せん}{生|せい}に{聞|き}きましょう。',
      meaning: b('Không. Mình hỏi thầy đi.', "No. Let's ask the teacher.")
    }
  ],
  [
    {
      ja: 'この{町|まち}は{車|くるま}が{多|おお}くて、{交|こう}{通|つう}の__{問|もん}{題|だい}__があります。',
      meaning: b(
        'Thành phố này nhiều xe nên có vấn đề về giao thông.',
        'This town has a lot of cars, so it has traffic problems.'
      )
    }
  ],
  [
    {
      ja: '__{答|こた}え__はこの{紙|かみ}に{書|か}いてください。',
      meaning: b(
        'Hãy viết câu trả lời vào tờ giấy này.',
        'Please write your answers on this sheet of paper.'
      )
    }
  ],
  [
    {
      ja: '{祖|そ}{父|ふ}は__{耳|みみ}__が{悪|わる}いですから、ゆっくり{話|はな}してください。',
      meaning: b(
        'Ông tôi nghe kém nên anh/chị nói chậm nhé.',
        "My grandfather doesn't hear well, so please speak slowly."
      )
    }
  ],
  [
    {
      ja: '{土|ど}{曜|よう}{日|び}は__{用|よう}{事|じ}__がありますから、パーティーに{行|い}くことができません。',
      meaning: b(
        'Thứ bảy tôi có việc bận nên không đi dự tiệc được.',
        "I have something to do on Saturday, so I can't go to the party."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Bắt đầu và sưu tầm', 'Starting and collecting'),
    words: [words.start, words.collect],
    notes: [
      b(
        'Hai từ này đi với を: 会議を始めます (bắt đầu cuộc họp; 会議 đọc là かいぎ), 切手を集めます (sưu tầm tem). Trái nghĩa của 始 là 終: 始めます là bắt đầu một việc, 終わります là việc đó kết thúc.',
        'Both take を: 会議を始めます (to start a meeting; 会議 is read かいぎ), 切手を集めます (to collect stamps). The opposite of 始 is 終: 始めます is to start something, 終わります is when it ends.'
      ),
      b(
        'Để dễ nhớ: ngày xưa 集 vẽ những con chim đậu lại trên một cái cây (木).',
        'To remember it: 集 was once a picture of birds gathered on a tree (木).'
      )
    ]
  },
  {
    title: b('Nghiên cứu', 'Research'),
    words: [words.research, words.researcher],
    notes: [
      b(
        '研究 + します là động từ, 研究 + 者 (người, như trong 医者) là người làm việc đó. Điều được nghiên cứu đi với を: 経済を研究します (nghiên cứu kinh tế; 経済 đọc là けいざい).',
        '研究 + します is the verb, and 研究 + 者 (person, as in 医者) is someone who does it. What you study takes を: 経済を研究します (to research the economy; 経済 is read けいざい).'
      )
    ]
  },
  {
    title: b('Đếm máy và xe', 'Counting machines and vehicles'),
    words: [words.counter, words.twoMachines, words.threeMachines],
    notes: [
      b(
        'Số lượng đứng ngay trước động từ, không có trợ từ ở giữa: 車が３台あります.',
        'The number comes right before the verb with no particle between them: 車が３台あります.'
      )
    ]
  }
];

const counterTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: đếm với 台', 'Summary: counting with 台'),
  columns: [b('Số lượng', 'How many'), b('Cách đọc', 'Reading')],
  rows: [
    [b('1 chiếc', 'one'), { ja: '{１台|いちだい}' }],
    [b('2 chiếc', 'two'), { ja: '{２台|にだい}' }],
    [b('3 chiếc', 'three'), { ja: '{３台|さんだい}' }],
    [b('4 chiếc', 'four'), { ja: '{４台|よんだい}' }],
    [b('5 chiếc', 'five'), { ja: '{５台|ごだい}' }],
    [b('mấy chiếc', 'how many'), { ja: '{何|なん}{台|だい}' }]
  ],
  notes: [
    b(
      'Âm だい không đổi khi ghép với số. 台 đếm ô tô, xe đạp, tivi, máy tính, máy ảnh, ...',
      'The sound だい never changes after a number. 台 counts cars, bicycles, TVs, computers, cameras and so on.'
    )
  ]
};

const lookAlikesB = [
  b(
    '始 là 女 cộng với 台, hai chữ bạn đều biết sau bài này. 姉, 妹 và 好 cũng có 女 ở bên trái, chỉ khác bên phải.',
    '始 is 女 plus 台, and after this unit you know both. 姉, 妹 and 好 also have 女 on the left and differ on the right.'
  ),
  b(
    'Bên phải của 研 giống phần bên trong của 開: hai nét ngang và hai nét dọc.',
    'The right side of 研 is the same shape as the inside of 開: two horizontal and two vertical strokes.'
  ),
  b(
    '究, 窓 và 室 đều bắt đầu bằng mái nhà có nét chấm. Phần dưới của 究 là 九 (chín), đọc là きゅう, giống cách đọc của cả chữ.',
    '究, 窓 and 室 all start with a roof and a dot. The bottom of 究 is 九 (nine), read きゅう, and so is 究 itself.'
  ),
  b(
    '集 và 楽 đều có 木 ở dưới. Bên trên của 集 giống phần dưới bên phải của 曜.',
    '集 and 楽 both have 木 at the bottom. The top of 集 looks like the lower right part of 曜.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('課長'),
      ja: '{会|かい}{議|ぎ}を__{始|はじ}めましょう__か？',
      meaning: b('Mình bắt đầu họp nhé?', 'Shall we start the meeting?')
    },
    {
      speaker: man('社員'),
      ja: 'すみません。{小|お}{川|がわ}さんがまだですから、もう{少|すこ}し{待|ま}ってください。',
      meaning: b(
        'Xin lỗi, anh Ogawa chưa đến, chị đợi thêm một chút nhé.',
        "I'm sorry. Mr. Ogawa isn't here yet, so please wait a little longer."
      )
    }
  ],
  [
    {
      ja: '{去|きょ}{年|ねん}の{春|はる}から、{日|に}{本|ほん}{語|ご}の{勉|べん}{強|きょう}を__{始|はじ}めました__。',
      meaning: b(
        'Tôi bắt đầu học tiếng Nhật từ mùa xuân năm ngoái.',
        'I started studying Japanese in the spring of last year.'
      )
    }
  ],
  [
    {
      speaker: woman('記者'),
      ja: 'ご{趣|しゅ}{味|み}は{何|なん}ですか？',
      meaning: b('Sở thích của anh là gì?', 'What is your hobby?')
    },
    {
      speaker: person('小川'),
      ja: '{古|ふる}い{時計|とけい}を__{集|あつ}める__ことです。',
      meaning: b('Tôi thích sưu tầm đồng hồ cổ.', 'I collect old clocks.')
    }
  ],
  [
    {
      ja: '{姉|あね}は{大|だい}{学|がく}で{日|に}{本|ほん}の{経|けい}{済|ざい}を__{研|けん}{究|きゅう}して__います。',
      meaning: b(
        'Chị gái tôi nghiên cứu kinh tế Nhật Bản ở trường đại học.',
        'My older sister does research on the Japanese economy at a university.'
      )
    }
  ],
  [
    {
      ja: 'あの{方|かた}は{有|ゆう}{名|めい}な{漢|かん}{字|じ}の__{研|けん}{究|きゅう}{者|しゃ}__です。',
      meaning: b(
        'Vị kia là một nhà nghiên cứu chữ Hán nổi tiếng.',
        'That person over there is a famous kanji researcher.'
      )
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: '{先|せん}{生|せい}のうちに{自|じ}{転|てん}{車|しゃ}が__{何|なん}{台|だい}__ありますか？',
      meaning: b('Nhà thầy có mấy chiếc xe đạp ạ?', 'How many bicycles do you have at home?')
    },
    {
      speaker: person('山田'),
      ja: '__{３|さん}{台|だい}__あります。{子|こ}どものが__{２|に}{台|だい}__と、{妻|つま}のが__{１|いち}{台|だい}__です。',
      meaning: b(
        'Có 3 chiếc. Của các con 2 chiếc, của vợ tôi 1 chiếc.',
        "Three. Two are my children's and one is my wife's."
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{来|らい}{週|しゅう}、{漢|かん}{字|じ}の（　　）があります。',
    choices: ['耳', '試験', '用事'],
    answer: '試験',
    word: words.exam,
    why: b('Tuần sau có bài thi chữ Hán.', 'There is a kanji test next week.')
  },
  {
    ja: '（　　）がわかりましたから、{紙|かみ}に{書|か}きました。',
    choices: ['答え', '用事', '耳'],
    answer: '答え',
    word: words.answer,
    why: b(
      'Tôi đã biết câu trả lời nên viết ra giấy.',
      'I knew the answer, so I wrote it down on the paper.'
    )
  },
  {
    ja: 'この{動|どう}{物|ぶつ}は（　　）が{長|なが}くて、{体|からだ}が{小|ちい}さいです。',
    choices: ['問題', '試験', '耳'],
    answer: '耳',
    word: words.ear,
    why: b('Con vật này tai dài, mình nhỏ.', 'This animal has long ears and a small body.')
  },
  {
    ja: 'すみません。{日|にち}{曜|よう}{日|び}はちょっと（　　）がありますから、いっしょに{行|い}くことができません。',
    choices: ['答え', '用事', '耳'],
    answer: '用事',
    word: words.errand,
    why: b(
      'Xin lỗi, chủ nhật tôi có chút việc bận nên không đi cùng được.',
      "I'm sorry, I have something to do on Sunday, so I can't go with you."
    )
  },
  {
    ja: 'みんな{来|き}ましたから、{会|かい}{議|ぎ}を（　　）ましょう。',
    choices: ['集め', '始め', '足り'],
    answer: '始め',
    word: words.start,
    why: b(
      'Mọi người đến đủ rồi, mình bắt đầu họp thôi.',
      "Everyone is here, so let's start the meeting."
    )
  },
  {
    ja: '{父|ちち}は{病|びょう}{院|いん}で{新|あたら}しい{薬|くすり}を（　　）しています。',
    choices: ['研究', '食事', '用事'],
    answer: '研究',
    word: words.research,
    why: b(
      'Bố tôi nghiên cứu thuốc mới ở bệnh viện.',
      'My father does research on new medicines at a hospital.'
    )
  }
];

/** The choices share a part with the answer. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: 'すみません。もう{少|すこ}しゆっくり（　　）してください。',
    choices: ['語', '試', '話'],
    answer: '話',
    word: w('{話|はな}します', 'nói chuyện', 'to talk, to speak'),
    why: b(
      'Xin lỗi, anh/chị nói chậm hơn một chút nhé. Cả ba chữ có 言 ở bên trái.',
      'Excuse me. Please speak a little more slowly. All three kanji have 言 on the left.'
    )
  },
  {
    ja: 'プールで（　　）に{水|みず}が{入|はい}りました。',
    choices: ['耳', '自', '日'],
    answer: '耳',
    word: words.ear,
    why: b('Ở bể bơi, nước vào tai tôi.', 'I got water in my ear at the pool.')
  },
  {
    ja: '{来|らい}{月|げつ}からピアノの{練|れん}{習|しゅう}を（　　）めます。',
    choices: ['好', '始', '姉'],
    answer: '始',
    word: words.start,
    why: b(
      'Tôi sẽ bắt đầu tập piano từ tháng sau. Cả ba chữ có 女 ở bên trái.',
      "I'm going to start practicing the piano next month. All three kanji have 女 on the left."
    )
  },
  {
    ja: '{妹|いもうと}はきれいな{切|きっ}{手|て}を（　　）めています。',
    choices: ['楽', '英', '集'],
    answer: '集',
    word: words.collect,
    why: b('Em gái tôi sưu tầm tem đẹp.', 'My younger sister collects beautiful stamps.')
  },
  {
    ja: '{今|こん}{晩|ばん}は{宿|しゅく}（　　）がたくさんあります。',
    choices: ['館', '題', '室'],
    answer: '題',
    word: words.homework,
    why: b('Tối nay tôi có nhiều bài tập về nhà.', 'I have a lot of homework tonight.')
  },
  {
    ja: '{先|せん}{月|げつ}、カメラを{２|に}（　　）{買|か}いました。',
    choices: ['台', '会', '兄'],
    answer: '台',
    word: words.twoMachines,
    why: b('Tháng trước tôi mua 2 cái máy ảnh.', 'I bought two cameras last month.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{先|せん}{生|せい}、この__問題__がわかりません。',
    meaning: b(
      'Thưa thầy, em không hiểu câu hỏi này.',
      "Excuse me, I don't understand this question."
    ),
    choices: ['もんたい', 'もんだい', 'とんだい'],
    answer: 'もんだい',
    word: words.problem
  },
  {
    ja: '{紙|かみ}に__答え__を{書|か}きました。',
    meaning: b('Tôi đã viết câu trả lời ra giấy.', 'I wrote the answer on the paper.'),
    choices: ['こたえ', 'おしえ', 'とうえ'],
    answer: 'こたえ',
    word: words.answer
  },
  {
    ja: '__用事__がありますから、{早|はや}く{帰|かえ}ります。',
    meaning: b('Tôi có việc bận nên về sớm.', "I have something to do, so I'm going home early."),
    choices: ['ようごと', 'よじ', 'ようじ'],
    answer: 'ようじ',
    word: words.errand
  },
  {
    ja: '{兄|あに}は{古|ふる}い{本|ほん}を__集めています__。',
    meaning: b('Anh trai tôi sưu tầm sách cổ.', 'My older brother collects old books.'),
    choices: ['しめています', 'あつめています', 'やめています'],
    answer: 'あつめています',
    word: w('{集|あつ}めています', 'đang sưu tầm', 'to be collecting')
  },
  {
    ja: '{店|みせ}の{前|まえ}に{車|くるま}が__３台__あります。',
    meaning: b('Trước cửa hàng có 3 chiếc ô tô.', 'There are three cars in front of the shop.'),
    choices: ['さんだい', 'さんたい', 'さんばん'],
    answer: 'さんだい',
    word: words.threeMachines
  },
  {
    ja: '{会|かい}{議|ぎ}は{５|ご}{時|じ}に__終わります__。',
    meaning: b('Cuộc họp kết thúc lúc 5 giờ.', 'The meeting ends at 5.'),
    choices: ['まわります', 'かわります', 'おわります'],
    answer: 'おわります',
    word: w('{終|お}わります', 'kết thúc, xong', 'to end, to finish')
  },
  {
    ja: 'あの{猫|ねこ}は__目__が{青|あお}いです。',
    meaning: b('Con mèo kia mắt xanh.', 'That cat has blue eyes.'),
    choices: ['みみ', 'め', 'もく'],
    answer: 'め',
    word: w('{目|め}', 'mắt', 'eye')
  },
  {
    ja: '{田|た}{中|なか}さんの__意見__を{聞|き}きました。',
    meaning: b('Tôi đã hỏi ý kiến anh Tanaka.', 'I asked Mr. Tanaka for his opinion.'),
    choices: ['いけん', 'いみ', 'いっけん'],
    answer: 'いけん',
    word: w('{意|い}{見|けん}', 'ý kiến', 'opinion')
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'しけん',
    after: '',
    choices: ['話験', '試駅', '試験', '語験'],
    answer: '試験',
    word: words.exam
  },
  {
    reading: 'みみ',
    after: '',
    choices: ['目', '耳', '自', '月'],
    answer: '耳',
    word: words.ear
  },
  {
    reading: 'はじ',
    after: 'めます',
    choices: ['始', '妹', '台', '好'],
    answer: '始',
    word: words.start
  },
  {
    reading: 'けんきゅうしゃ',
    after: '',
    choices: ['開究者', '研窓者', '研究考', '研究者'],
    answer: '研究者',
    word: words.researcher
  },
  {
    reading: 'あいだ',
    after: '',
    choices: ['問', '間', '聞', '開'],
    answer: '間',
    word: w('{間|あいだ}', 'ở giữa (hai vật)', 'between (two things)')
  },
  {
    reading: 'えき',
    after: '',
    choices: ['験', '試', '駅', '題'],
    answer: '駅',
    word: w('{駅|えき}', 'ga, nhà ga', 'train station')
  }
];

const meaningChoice = {
  try: b('thử', 'try, test'),
  check: b('kiểm chứng', 'check, examine'),
  ask: b('hỏi', 'ask, question'),
  topic: b('đề, đề bài', 'topic, title'),
  answer: b('trả lời', 'answer'),
  ear: b('tai', 'ear'),
  use: b('dùng', 'use'),
  start: b('bắt đầu', 'start'),
  gather: b('tập hợp, gom lại', 'gather'),
  polish: b('mài giũa, nghiên cứu', 'polish, study'),
  inquire: b('tìm hiểu đến cùng', 'study thoroughly'),
  stand: b('bệ, giá đỡ', 'stand, platform'),
  eye: b('mắt', 'eye'),
  between: b('ở giữa, khoảng', 'between'),
  listen: b('nghe', 'listen'),
  end: b('kết thúc', 'end'),
  station: b('nhà ga', 'station'),
  fun: b('vui', 'fun'),
  window: b('cửa sổ', 'window'),
  tea: b('trà', 'tea'),
  month: b('mặt trăng', 'moon'),
  olderSister: b('chị gái', 'older sister'),
  open: b('mở', 'open'),
  talk: b('nói chuyện', 'talk'),
  mouth: b('miệng', 'mouth')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '問',
    choices: [meaningChoice.between, meaningChoice.listen, meaningChoice.ask, meaningChoice.open],
    answer: meaningChoice.ask,
    word: words.problem
  },
  {
    kanji: '始',
    choices: [
      meaningChoice.start,
      meaningChoice.olderSister,
      meaningChoice.stand,
      meaningChoice.end
    ],
    answer: meaningChoice.start,
    word: words.start
  },
  {
    kanji: '集',
    choices: [meaningChoice.fun, meaningChoice.gather, meaningChoice.tea, meaningChoice.use],
    answer: meaningChoice.gather,
    word: words.collect
  },
  {
    kanji: '答',
    choices: [meaningChoice.talk, meaningChoice.topic, meaningChoice.mouth, meaningChoice.answer],
    answer: meaningChoice.answer,
    word: words.answer
  },
  {
    kanji: '用',
    choices: [meaningChoice.month, meaningChoice.ear, meaningChoice.use, meaningChoice.eye],
    answer: meaningChoice.use,
    word: words.errand
  },
  {
    kanji: '試',
    choices: [meaningChoice.try, meaningChoice.talk, meaningChoice.listen, meaningChoice.station],
    answer: meaningChoice.try,
    word: words.exam
  },
  {
    kanji: '題',
    choices: [meaningChoice.eye, meaningChoice.topic, meaningChoice.window, meaningChoice.start],
    answer: meaningChoice.topic,
    word: words.problem
  },
  {
    kanji: '耳',
    choices: [meaningChoice.eye, meaningChoice.mouth, meaningChoice.month, meaningChoice.ear],
    answer: meaningChoice.ear,
    word: words.ear
  },
  {
    kanji: '究',
    choices: [
      meaningChoice.window,
      meaningChoice.inquire,
      meaningChoice.open,
      meaningChoice.gather
    ],
    answer: meaningChoice.inquire,
    word: words.researcher
  },
  {
    kanji: '台',
    choices: [meaningChoice.stand, meaningChoice.mouth, meaningChoice.answer, meaningChoice.end],
    answer: meaningChoice.stand,
    word: words.twoMachines
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '試',
    hanViet: 'THÍ',
    meanings: [meaningChoice.try],
    kun: [],
    on: ['し'],
    words: [words.exam],
    extraWords: [words.match]
  },
  {
    char: '験',
    hanViet: 'NGHIỆM',
    meanings: [meaningChoice.check],
    kun: [],
    on: ['けん'],
    words: [words.exam],
    extraWords: [w('{経|けい}{験|けん}', 'kinh nghiệm', 'experience')]
  },
  {
    char: '問',
    hanViet: 'VẤN',
    meanings: [meaningChoice.ask],
    kun: [],
    on: ['もん'],
    words: [words.problem],
    extraWords: [w('{質|しつ}{問|もん}します', 'hỏi, đặt câu hỏi', 'to ask a question')]
  },
  {
    char: '題',
    hanViet: 'ĐỀ',
    meanings: [meaningChoice.topic],
    kun: [],
    on: ['だい'],
    words: [words.problem, words.homework]
  },
  {
    char: '答',
    hanViet: 'ĐÁP',
    meanings: [meaningChoice.answer],
    kun: ['こた'],
    on: [],
    words: [words.answer],
    extraWords: [w('{答|こた}えます', 'trả lời (câu hỏi)', 'to answer (a question)')]
  },
  {
    char: '耳',
    hanViet: 'NHĨ',
    meanings: [meaningChoice.ear],
    kun: ['みみ'],
    on: [],
    words: [words.ear]
  },
  {
    char: '用',
    hanViet: 'DỤNG',
    meanings: [meaningChoice.use, b('việc cần làm', 'something to do')],
    kun: [],
    on: ['よう'],
    words: [words.errand],
    extraWords: [w('{利|り}{用|よう}します', 'sử dụng, tận dụng', 'to use, to make use of')]
  },
  {
    char: '始',
    hanViet: 'THỦY',
    meanings: [meaningChoice.start],
    kun: ['はじ'],
    on: [],
    words: [words.start],
    extraWords: [w('{始|はじ}まります', 'bắt đầu (việc tự bắt đầu)', 'to start (something starts)')]
  },
  {
    char: '集',
    hanViet: 'TẬP',
    meanings: [meaningChoice.gather],
    kun: ['あつ'],
    on: [],
    words: [words.collect],
    extraWords: [w('{集|あつ}まります', 'tập trung, tụ họp', 'to gather, to get together')]
  },
  {
    char: '研',
    hanViet: 'NGHIÊN',
    meanings: [meaningChoice.polish],
    kun: [],
    on: ['けん'],
    words: [words.research, words.researcher],
    extraWords: [
      w(
        '{研|けん}{究|きゅう}{室|しつ}',
        'phòng nghiên cứu, phòng làm việc của giáo sư',
        "research room, professor's office"
      )
    ]
  },
  {
    char: '究',
    hanViet: 'CỨU',
    meanings: [meaningChoice.inquire],
    kun: [],
    on: ['きゅう'],
    words: [words.research, words.researcher]
  },
  {
    char: '台',
    hanViet: 'ĐÀI',
    meanings: [meaningChoice.stand, b('đơn vị đếm máy, xe', 'counter for machines and vehicles')],
    kun: [],
    on: ['だい', 'たい'],
    words: [words.counter, words.twoMachines, words.threeMachines],
    extraWords: [
      w('{台|だい}{所|どころ}', 'nhà bếp', 'kitchen'),
      w('{台|たい}{風|ふう}', 'bão', 'typhoon')
    ]
  }
];

const unit24Content: Unit24Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{試|し}{験|けん}',
        meaning: b('bài thi', 'exam')
      },
      {
        word: '{問|もん}{題|だい}',
        meaning: b('câu hỏi', 'question')
      },
      {
        word: '{答|こた}え',
        meaning: b('câu trả lời', 'answer')
      }
    ],
    examCaption: b('Một bài thi nhỏ', 'A short test'),
    examNote: b(
      'Trên tờ giấy có ba từ của bài: 試験 là bài thi, 問題 là câu hỏi, 答え là câu trả lời.',
      'The sheet shows three words of this unit: 試験 is the exam, 問題 the question and 答え the answer.'
    ),
    scenesCaption: b(
      'Tai, việc bận, bắt đầu, sưu tầm, nghiên cứu và đếm xe',
      'Ears, errands, starting, collecting, research and counting cars'
    ),
    scenes: [
      {
        id: 'ear',
        word: '{耳|みみ}',
        meaning: b('tai', 'ear')
      },
      {
        id: 'errand',
        word: '{用|よう}{事|じ}',
        meaning: b('việc bận', 'something to do')
      },
      {
        id: 'start',
        word: '{始|はじ}めます',
        meaning: b('bắt đầu', 'to start')
      },
      {
        id: 'collect',
        word: '{集|あつ}めます',
        meaning: b('sưu tầm', 'to collect')
      },
      {
        id: 'research',
        word: '{研|けん}{究|きゅう}します',
        meaning: b('nghiên cứu', 'to research')
      },
      {
        id: 'count',
        word: '{２台|にだい}',
        meaning: b('2 chiếc (xe)', 'two (cars)')
      }
    ]
  },
  partA: {
    kanji: '試験問題答耳用',
    groups: groupsA,
    tables: [bodyTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '始集研究台',
    groups: groupsB,
    tables: [counterTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '24-A',
        '24-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống, để ý phần hiragana đứng sau.',
        'Choose the right kanji for the blank, and watch the hiragana after it.',
        '24-A',
        '24-B'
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
export function getUnit24Content(locale: Locale): Unit24Content {
  return unitContentIn(unit24Content, locale);
}
