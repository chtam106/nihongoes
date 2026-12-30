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

/** Unit 45: marks, pay, rent and prices, wind, and what to do in an emergency. Written for this page only. */

export type Unit45Scene = 'score' | 'papers' | 'pay' | 'rent' | 'price' | 'work';

/** What the opening picture says. */
export type Unit45Picture<T = string> = {
  windyCaption: T;
  /** The words of the drawing, listed under it. */
  words: { word: string; meaning: T }[];
  windyNote: T;
  scenesCaption: T;
  scenes: {
    id: Unit45Scene;
    word: string;
    meaning: T;
  }[];
};

export type Unit45Content<T = string> = UnitContent<T> & { picture: Unit45Picture<T> };

const words = {
  score: w('{点|てん}', 'điểm, điểm số', 'point, score'),
  everyone: w(
    '{皆|みな}さん',
    'mọi người, các anh/chị (lịch sự, không tính mình)',
    'everyone (polite, not including yourself)'
  ),
  material: w('{資|し}{料|りょう}', 'tài liệu', 'documents, materials'),
  thatIsAll: w(
    '{以|い}{上|じょう}です',
    'xin hết (lời kết thúc bài phát biểu)',
    'that is all (at the end of a talk)'
  ),
  salary: w('{給|きゅう}{料|りょう}', 'tiền lương', 'salary, pay'),
  rent: w('{家|や}{賃|ちん}', 'tiền thuê nhà', 'rent (for a home)'),
  inform: w('{知|し}らせます', 'thông báo, báo tin', 'to let someone know, to inform'),
  case: w('{場|ば}{合|あい}', 'trường hợp', 'case, situation'),
  price: w('{値|ね}{段|だん}', 'giá tiền (của một món hàng)', 'price (of an item)'),
  work: w('{働|はたら}きます', 'làm việc', 'to work'),
  wind: w('{風|かぜ}', 'gió', 'wind'),
  cancelled: w(
    '{中|ちゅう}{止|し}',
    'việc hủy bỏ (sự kiện, chuyến đi, ...)',
    'cancellation (of an event, a trip)'
  ),
  pity: w('{残|ざん}{念|ねん}です', 'thật đáng tiếc', 'it is a pity, that is too bad'),
  suddenly: w('{急|きゅう}に', 'đột nhiên', 'suddenly'),
  byForce: w(
    '{無|む}{理|り}に',
    'cố, ép (dù quá sức hoặc không muốn)',
    'by force, against your limits or wishes'
  ),
  fire: w(
    '{１１９|ひゃくじゅうきゅう}{番|ばん}',
    'số 119 (báo cháy, gọi cấp cứu)',
    '119 (fire and ambulance)'
  ),
  police: w('{１１０番|ひゃくとおばん}', 'số 110 (gọi cảnh sát)', '110 (police)')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Điểm thi và cuộc họp', 'Test scores and meetings'),
    words: [words.score, words.everyone, words.material, words.thatIsAll],
    notes: [
      b(
        'Số điểm là số + 点: ８０点 (はちじゅってん) là 80 điểm. Đạt điểm thì dùng 取ります: １００点を取りました.',
        'A score is a number + 点: ８０点 (はちじゅってん) is 80 points. To get a score is 取ります: １００点を取りました.'
      ),
      b(
        '皆さん dùng để gọi hoặc nói về người khác, nên không tính mình trong đó.',
        '皆さん is for speaking to or about other people, so it leaves yourself out.'
      ),
      b(
        '以上 ghép từ 以 (Bài 40) và 上. Nói xong bài phát biểu, người Nhật khép lại bằng 以上です, nghĩa là "những điều cần nói là đến đây".',
        '以上 is 以 (Unit 40) + 上. A speaker closes a talk with 以上です, "that is everything I had to say".'
      )
    ]
  },
  {
    title: b('Tiền nhận và tiền trả', 'Money you get and money you pay'),
    words: [words.salary, words.rent],
    notes: [
      b(
        'Chữ 料 (Bài 15) trong 資料 và 給料 đều đọc là りょう, giống như trong 料理. Nhìn chữ đứng trước để phân biệt: し là tài liệu, きゅう là tiền lương.',
        '料 (Unit 15) is read りょう in 資料 and 給料, as in 料理. The kanji before it tells them apart: し for documents, きゅう for pay.'
      ),
      b(
        'Trong 家賃, chữ 家 (Bài 19) đọc là や. Nó đọc là いえ khi đứng một mình và か trong 家族.',
        'In 家賃, 家 (Unit 19) is read や. It is いえ on its own and か in 家族.'
      )
    ]
  },
  {
    title: b('Chữ đã biết, từ mới', 'Known kanji, new words'),
    words: [words.inform, words.case],
    notes: [
      b(
        '知ります là biết, 知らせます là làm cho người khác biết. Người nhận tin đi với に, tin đi với を: 先生に時間を知らせます.',
        '知ります is to get to know, 知らせます is to let someone else know. The person takes に and the news を: 先生に時間を知らせます.'
      ),
      b(
        '場合 đứng sau câu ở thể thường hoặc sau danh từ + の: 遅れる場合は (trường hợp đến muộn thì), 雨の場合は (trường hợp trời mưa thì).',
        '場合 follows a plain form, or a noun + の: 遅れる場合は (if you are going to be late), 雨の場合は (in case of rain).'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    '資, 賃, 質 (Bài 34) và 負 (Bài 38) có phần dưới giống hệt nhau. Phía trên của 資 là chữ 次 (Bài 34). Phía trên của 賃 có 亻 ở bên trái.',
    '資, 賃, 質 (Unit 34) and 負 (Unit 38) end in exactly the same part. The top of 資 is 次 (Unit 34). The top of 賃 has 亻 on the left.'
  ),
  b(
    '給 và 絵 (Bài 37) đều có 糸 ở bên trái. Bên phải của 給 là 合 (Bài 32), bên phải của 絵 là 会 (Bài 3).',
    '給 and 絵 (Unit 37) both have 糸 on the left. The right side of 給 is 合 (Unit 32), that of 絵 is 会 (Unit 3).'
  ),
  b(
    '点 và 店 (Bài 10) có chung phần 占. Trong 店 nó nằm dưới mái nhà, trong 点 nó nằm trên bốn nét chấm, giống bốn nét chấm của 黒 (Bài 6).',
    '点 and 店 (Unit 10) share the part 占. In 店 it is under a roof, in 点 it sits on four dots like those of 黒 (Unit 6).'
  ),
  b(
    '皆 là phần bên phải của 階 (Bài 27). Phần dưới của 皆 là 白 (Bài 6).',
    '皆 is the right side of 階 (Unit 27). The bottom of 皆 is 白 (Unit 6).'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('リン'),
      ja: '{試|し}{験|けん}の__{点|てん}__はどうでしたか？',
      meaning: b('Điểm thi của bạn thế nào?', 'How was your test score?')
    },
    {
      speaker: person('トム'),
      ja: '{前|まえ}の{試|し}{験|けん}より__{１０点|じゅってん}__{高|たか}かったです。',
      meaning: b('Cao hơn kỳ thi trước 10 điểm.', 'It was 10 points higher than last time.')
    }
  ],
  [
    {
      ja: '__{皆|みな}さん__、あしたの{会|かい}{議|ぎ}の__{資|し}{料|りょう}__です。{１人|ひとり}{１|いち}{枚|まい}ずつ{取|と}ってください。',
      meaning: b(
        'Thưa mọi người, đây là tài liệu cho cuộc họp ngày mai. Mỗi người lấy một tờ nhé.',
        "Everyone, here are the documents for tomorrow's meeting. Please take one sheet each."
      )
    }
  ],
  [
    {
      speaker: person('中川'),
      ja: '{発|はっ}{表|ぴょう}は__{以|い}{上|じょう}です__。{質|しつ}{問|もん}がありますか？',
      meaning: b(
        'Bài phát biểu của tôi xin hết. Bạn có câu hỏi nào không?',
        'That is all for my presentation. Do you have any questions?'
      )
    },
    {
      speaker: man('学生'),
      ja: 'はい。その__{資|し}{料|りょう}__はどこで{見|み}つけましたか？',
      meaning: b('Có. Bạn tìm thấy tài liệu đó ở đâu?', 'Yes. Where did you find that material?')
    }
  ],
  [
    {
      ja: 'この{町|まち}は__{家|や}{賃|ちん}__が{高|たか}いですが、{駅|えき}が{近|ちか}くて{便|べん}{利|り}です。',
      meaning: b(
        'Khu này tiền thuê nhà cao nhưng gần ga nên tiện.',
        'Rent is high in this part of town, but it is close to the station and convenient.'
      )
    }
  ],
  [
    {
      speaker: person('林'),
      ja: '__{家|や}{賃|ちん}__が{上|あ}がる__{場|ば}{合|あい}__は、{早|はや}く__{知|し}らせて__ください。',
      meaning: b(
        'Trường hợp tiền thuê nhà tăng thì anh báo sớm cho tôi nhé.',
        'If the rent is going up, please let me know early.'
      )
    },
    {
      speaker: man('大家'),
      ja: 'わかりました。{来|らい}{月|げつ}までに__{知|し}らせます__。',
      meaning: b(
        'Vâng, chậm nhất là tháng sau tôi sẽ báo.',
        "All right. I'll let you know by next month."
      )
    }
  ],
  [
    {
      ja: '{来|らい}{月|げつ}から__{給|きゅう}{料|りょう}__が{上|あ}がるので、とてもうれしいです。',
      meaning: b(
        'Từ tháng sau tiền lương của tôi tăng nên tôi rất vui.',
        "My salary goes up from next month, so I'm very happy."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Giá cả và công việc', 'Prices and work'),
    words: [words.price, words.work],
    notes: [
      b(
        'Trong 値段, chữ 値 đọc là ね và chữ 段 đọc là だん. Giá tăng là 値段が上がります, giá giảm là 値段が下がります.',
        'In 値段, 値 is read ね and 段 is read だん. Prices go up with 値段が上がります and down with 値段が下がります.'
      ),
      b(
        'Nơi làm việc đi với で: 工場で働きます. Để dễ nhớ: 働 là 亻 (người) đứng cạnh 動 (chuyển động, Bài 16), người chuyển động là người đang làm việc.',
        'The place of work takes で: 工場で働きます. To remember it: 働 is 亻 (a person) next to 動 (to move, Unit 16), and a person on the move is working.'
      )
    ]
  },
  {
    title: b('Gió và sự kiện bị hủy', 'Wind and cancelled events'),
    words: [words.wind, words.cancelled, words.pity],
    notes: [
      b(
        'Gió mạnh là 風が強い, gió nhẹ là 風が弱い. "Bệnh cảm" cũng đọc là かぜ nhưng viết khác: 風邪.',
        'A strong wind is 風が強い, a light one 風が弱い. "A cold" is also かぜ, but it is written 風邪.'
      ),
      b(
        'Sự kiện bị hủy thì nói 〜は中止です hoặc 〜が中止になりました.',
        'When an event is called off, say 〜は中止です or 〜が中止になりました.'
      ),
      b(
        'Chữ 残 đọc là ざん trong 残念 và đọc là のこ trong 残ります (Bài 40).',
        '残 is read ざん in 残念 and のこ in 残ります (Unit 40).'
      )
    ]
  },
  {
    title: b('Chữ đã biết, từ mới', 'Known kanji, new words'),
    words: [words.suddenly, words.byForce, words.fire, words.police],
    notes: [
      b(
        'Hai từ có に đứng trước động từ: 急に止まります (đột nhiên dừng lại), 無理に食べます (cố ăn). Chữ 急 đọc là きゅう trong 急に và 急行, đọc là いそ trong 急ぎます (Bài 25).',
        'The two words with に come before a verb: 急に止まります (to stop suddenly), 無理に食べます (to force yourself to eat). 急 is きゅう in 急に and 急行, and いそ in 急ぎます (Unit 25).'
      ),
      b(
        'Số 110 có cách đọc riêng: ひゃくとお. Số 119 đọc như số đếm: ひゃくじゅうきゅう. Gọi đến số nào thì số đó đi với に: １１９番に電話します.',
        '110 has a reading of its own, ひゃくとお, while 119 is read as a normal number, ひゃくじゅうきゅう. The number you call takes に: １１９番に電話します.'
      )
    ]
  }
];

const moneyTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các từ về tiền', 'Summary: words about money'),
  columns: [b('Nghĩa', 'Meaning'), b('Từ', 'Word'), b('Đi với', 'Goes with')],
  rows: [
    [b('tiền lương', 'salary'), { ja: '{給|きゅう}{料|りょう}' }, { ja: 'をもらいます' }],
    [b('tiền thuê nhà', 'rent'), { ja: '{家|や}{賃|ちん}' }, { ja: 'を{払|はら}います' }],
    [b('giá tiền', 'price'), { ja: '{値|ね}{段|だん}' }, { ja: 'を{調|しら}べます' }]
  ],
  notes: [
    b(
      'Cả ba đều nói được với 高い và 上がります. Ngược với 高い là 安い, ngược với 上がります là 下がります.',
      'All three go with 高い and 上がります. The opposites are 安い and 下がります.'
    )
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 働 và 動 (Bài 16). 働 có thêm 亻 ở bên trái.',
    'The easiest to mix up: 働 and 動 (Unit 16). 働 has 亻 added on the left.'
  ),
  b(
    '値 và 直 (Bài 41): 値 là 直 thêm 亻 ở bên trái.',
    '値 and 直 (Unit 41): 値 is 直 with 亻 on the left.'
  ),
  b(
    '段, 役 (Bài 26) và 投 (Bài 33) có bên phải giống nhau. Bên trái của 役 là 彳, của 投 là 扌, còn của 段 có một nét dọc dài với vài nét ngắn bên cạnh.',
    '段, 役 (Unit 26) and 投 (Unit 33) have the same right side. On the left, 役 has 彳, 投 has 扌, and 段 has a long vertical line with a few short strokes beside it.'
  ),
  b(
    '念, 忘 (Bài 29) và 急 (Bài 25) đều có 心 (trái tim) ở dưới. Phía trên của 念 là 今 (Bài 4), của 忘 là 亡.',
    '念, 忘 (Unit 29) and 急 (Unit 25) all have 心 (heart) below. The top of 念 is 今 (Unit 4), that of 忘 is 亡.'
  ),
  b(
    '風 và 同 (Bài 16) đều có khung ngoài hở ở dưới. Hai nét của khung 風 xòe ra hai bên, còn hai nét của khung 同 thẳng.',
    '風 and 同 (Unit 16) both have an outer frame open at the bottom. The two sides of 風 spread outward, those of 同 are straight.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: woman('客'),
      ja: '{野|や}{菜|さい}の__{値|ね}{段|だん}__がずいぶん{上|あ}がりましたね。',
      meaning: b(
        'Giá rau tăng nhiều quá nhỉ.',
        "Vegetable prices have gone up a lot, haven't they?"
      )
    },
    {
      speaker: man('店員'),
      ja: 'ええ。{雨|あめ}が{降|ふ}らなかったので、{先|せん}{月|げつ}の{２|に}{倍|ばい}になりました。',
      meaning: b(
        'Vâng ạ. Vì trời không mưa nên giá gấp đôi tháng trước.',
        "Yes. There was no rain, so they are twice last month's."
      )
    }
  ],
  [
    {
      ja: '{姉|あね}は{昼|ひる}は{銀|ぎん}{行|こう}で__{働|はたら}いて__、{夜|よる}は{大|だい}{学|がく}で{勉|べん}{強|きょう}しています。',
      meaning: b(
        'Chị tôi ban ngày làm việc ở ngân hàng, buổi tối học ở đại học.',
        'My older sister works at a bank during the day and studies at a university at night.'
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: '__{風|かぜ}__が{強|つよ}いので、{今|こん}{夜|や}の{花|はな}{火|び}は__{中|ちゅう}{止|し}__です。',
      meaning: b(
        'Vì gió mạnh nên buổi bắn pháo hoa tối nay bị hủy.',
        "Tonight's fireworks are cancelled because of the strong wind."
      )
    },
    {
      speaker: person('アレックス'),
      ja: 'それは__{残|ざん}{念|ねん}です__ね。とても{楽|たの}しみにしていたのに。',
      meaning: b(
        'Tiếc quá nhỉ. Vậy mà tôi đã rất mong đợi.',
        'What a pity. I was really looking forward to them.'
      )
    }
  ],
  [
    {
      ja: '{朝|あさ}はいい{天|てん}{気|き}だったのに、__{急|きゅう}に__{雨|あめ}が{降|ふ}って、{服|ふく}がぬれてしまいました。',
      meaning: b(
        'Buổi sáng trời đẹp, vậy mà đột nhiên đổ mưa nên quần áo của tôi bị ướt.',
        'The weather was nice in the morning, but it suddenly rained and my clothes got wet.'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '{頭|あたま}が{痛|いた}いんですが、{仕|し}{事|ごと}がまだ{残|のこ}っているんです。',
      meaning: b(
        'Tôi bị đau đầu, nhưng công việc vẫn còn.',
        'I have a headache, but I still have work left to do.'
      )
    },
    {
      speaker: person('ミラー'),
      ja: '__{無|む}{理|り}に____{働|はたら}かない__ほうがいいですよ。{早|はや}く{帰|かえ}って{休|やす}んでください。',
      meaning: b(
        'Chị không nên cố làm đâu. Chị về sớm nghỉ đi.',
        "You shouldn't push yourself to work. Go home early and get some rest."
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'あの{家|いえ}から{火|ひ}が{出|で}ています！',
      meaning: b('Có lửa bốc ra từ ngôi nhà kia!', 'There are flames coming from that house!')
    },
    {
      speaker: person('ケン'),
      ja: '{火|か}{事|じ}です。すぐ__{１１９|ひゃくじゅうきゅう}{番|ばん}__に{電|でん}{話|わ}しましょう。',
      meaning: b('Cháy rồi. Gọi ngay 119 thôi.', "It's a fire. Let's call 119 right away.")
    }
  ],
  [
    {
      ja: '{夜|よる}、{店|みせ}に{泥|どろ}{棒|ぼう}が{入|はい}ったので、__{１１０番|ひゃくとおばん}__に{電|でん}{話|わ}しました。',
      meaning: b(
        'Ban đêm có trộm vào cửa hàng nên tôi đã gọi 110.',
        'A thief got into the shop at night, so I called 110.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{会|かい}{社|しゃ}を{辞|や}めたので、{来|らい}{月|げつ}から（　　）がもらえません。',
    choices: ['家賃', '給料', '値段'],
    answer: '給料',
    word: words.salary,
    why: b(
      'Tôi đã nghỉ việc ở công ty nên từ tháng sau không được nhận lương.',
      "I quit my job, so I won't get a salary from next month."
    )
  },
  {
    ja: '{毎|まい}{月|つき}、アパートの（　　）を{払|はら}います。',
    choices: ['給料', '資料', '家賃'],
    answer: '家賃',
    word: words.rent,
    why: b('Hằng tháng tôi trả tiền thuê căn hộ.', 'I pay the rent for my apartment every month.')
  },
  {
    ja: '{会|かい}{議|ぎ}の{前|まえ}に、（　　）をコピーしておきます。',
    choices: ['資料', '家賃', '値段'],
    answer: '資料',
    word: words.material,
    why: b(
      'Trước cuộc họp tôi photocopy sẵn tài liệu.',
      'I make copies of the documents before the meeting.'
    )
  },
  {
    ja: '（　　）が{強|つよ}くて、{自|じ}{転|てん}{車|しゃ}が{倒|たお}れました。',
    choices: ['点', '風', '星'],
    answer: '風',
    word: words.wind,
    why: b('Gió mạnh nên xe đạp bị đổ.', 'The wind was so strong that the bicycle fell over.')
  },
  {
    ja: '{雨|あめ}が{強|つよ}いので、{今日|きょう}の{運|うん}{動|どう}{会|かい}は（　　）です。',
    choices: ['中止', '禁止', '場合'],
    answer: '中止',
    word: words.cancelled,
    why: b(
      'Vì mưa to nên hội thao hôm nay bị hủy. 禁止 (Bài 33) là cấm làm một việc.',
      "The rain is heavy, so today's sports day is cancelled. 禁止 (Unit 33) means that something is not allowed."
    )
  },
  {
    ja: '{家|いえ}に{泥|どろ}{棒|ぼう}が{入|はい}ったら、（　　）に{電|でん}{話|わ}します。',
    choices: ['１１９番', '１１０番', '１番'],
    answer: '１１０番',
    word: words.police,
    why: b(
      'Nếu có trộm vào nhà thì gọi 110, số của cảnh sát.',
      'If a thief gets into your house, you call 110, the police.'
    )
  }
];

/** The choices share a part: 占, 貝, 糸, 重, 直 or 比. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{試|し}{験|けん}で{１００|ひゃく}（　　）を{取|と}りました。',
    choices: ['店', '黒', '点'],
    answer: '点',
    word: w('{１００|ひゃく}{点|てん}', '100 điểm', '100 points'),
    why: b('Tôi được 100 điểm trong bài thi.', 'I got 100 points on the test.')
  },
  {
    ja: '{発|はっ}{表|ぴょう}の（　　）料を{集|あつ}めます。',
    choices: ['資', '質', '賃'],
    answer: '資',
    word: words.material,
    why: b(
      'Tôi thu thập tài liệu cho bài phát biểu. Phía trên của 資 là 次.',
      'I collect material for my presentation. The top of 資 is 次.'
    )
  },
  {
    ja: 'この{会|かい}{社|しゃ}は（　　）料が{高|たか}いです。',
    choices: ['絵', '給', '終'],
    answer: '給',
    word: words.salary,
    why: b(
      'Công ty này trả lương cao. Bên phải của 給 là 合.',
      'This company pays well. The right side of 給 is 合.'
    )
  },
  {
    ja: '{妹|いもうと}は{花|はな}{屋|や}で（　　）いています。',
    choices: ['動', '重', '働'],
    answer: '働',
    word: w('{働|はたら}いています', 'đang làm việc', 'to be working'),
    why: b(
      'Em gái tôi làm việc ở hiệu hoa. Chữ này có 亻 (người) ở bên trái.',
      'My younger sister works at a flower shop. This kanji has 亻 (a person) on the left.'
    )
  },
  {
    ja: '（　　）段を{見|み}てから{買|か}います。',
    choices: ['直', '真', '値'],
    answer: '値',
    word: words.price,
    why: b('Tôi xem giá rồi mới mua.', 'I look at the price before I buy.')
  },
  {
    ja: '（　　）さん、{静|しず}かにしてください。',
    choices: ['皆', '階', '白'],
    answer: '皆',
    word: words.everyone,
    why: b('Mọi người ơi, xin giữ yên lặng.', 'Everyone, please be quiet.')
  }
];

/** Known kanji of this unit's words, in another word where they are read differently. */
const otherReadingQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{時|じ}{間|かん}がないので、__急ぎます__。',
    choices: ['いそぎます', 'きゅうぎます', 'およぎます'],
    answer: 'いそぎます',
    word: w('{急|いそ}ぎます', 'vội, gấp', 'to hurry'),
    why: b('Vì không có thời gian nên tôi vội.', "I don't have time, so I'm in a hurry.")
  },
  {
    ja: 'あしたは__都合__が{悪|わる}いです。',
    choices: ['つあい', 'つごう', 'とごう'],
    answer: 'つごう',
    word: w(
      '{都|つ}{合|ごう}',
      'sự thuận tiện (về thời gian)',
      'convenience (whether a time suits you)'
    ),
    why: b(
      'Ngày mai tôi không tiện. Trong từ này 合 đọc là ごう.',
      "Tomorrow doesn't suit me. In this word 合 is read ごう."
    )
  },
  {
    ja: '{夏|なつ}{休|やす}みに__家族__と{海|うみ}へ{行|い}きます。',
    choices: ['いえぞく', 'やぞく', 'かぞく'],
    answer: 'かぞく',
    word: w('{家|か}{族|ぞく}', 'gia đình', 'family'),
    why: b(
      'Kỳ nghỉ hè tôi đi biển với gia đình. Trong từ này 家 đọc là か.',
      "I'm going to the sea with my family in the summer vacation. In this word 家 is read か."
    )
  },
  {
    ja: 'ケーキがまだ__残って__います。',
    choices: ['ざんって', 'のこって', 'かざって'],
    answer: 'のこって',
    word: w('{残|のこ}っています', 'vẫn còn, còn lại', 'to be left, to remain'),
    why: b('Bánh kem vẫn còn.', 'There is still some cake left.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: '{東|とう}{京|きょう}の__家賃__は{高|たか}いです。',
    meaning: b('Tiền thuê nhà ở Tokyo cao.', 'Rent in Tokyo is high.'),
    choices: ['かちん', 'やちん', 'いえちん'],
    answer: 'やちん',
    word: words.rent
  },
  {
    ja: '{初|はじ}めての__給料__で{母|はは}に{花|はな}を{買|か}いました。',
    meaning: b(
      'Tôi đã mua hoa tặng mẹ bằng tháng lương đầu tiên.',
      'I bought my mother flowers with my first pay.'
    ),
    choices: ['きゅうりょう', 'ごうりょう', 'しりょう'],
    answer: 'きゅうりょう',
    word: words.salary
  },
  {
    ja: 'お{米|こめ}の__値段__を{調|しら}べます。',
    meaning: b('Tôi tìm hiểu giá gạo.', 'I check the price of rice.'),
    choices: ['ちだん', 'ねたん', 'ねだん'],
    answer: 'ねだん',
    word: words.price
  },
  {
    ja: '{父|ちち}は{毎|まい}{日|にち}{８|はち}{時|じ}{間|かん}__働きます__。',
    meaning: b('Bố tôi làm việc 8 tiếng mỗi ngày.', 'My father works eight hours a day.'),
    choices: ['うごきます', 'はたらきます', 'あるきます'],
    answer: 'はたらきます',
    word: words.work
  },
  {
    ja: '{会|あ}えなくて、とても__残念です__。',
    meaning: b('Không gặp được nên tôi rất tiếc.', "It's a great pity that we can't meet."),
    choices: ['ざんねんです', 'さんねんです', 'のこねんです'],
    answer: 'ざんねんです',
    word: words.pity
  },
  {
    ja: '{前|まえ}の{車|くるま}が__急に__{止|と}まりました。',
    meaning: b('Xe phía trước đột nhiên dừng lại.', 'The car in front suddenly stopped.'),
    choices: ['いそに', 'とくに', 'きゅうに'],
    answer: 'きゅうに',
    word: words.suddenly
  },
  {
    ja: '{雨|あめ}の__場合__は{体|たい}{育|いく}{館|かん}でします。',
    meaning: b(
      'Trường hợp trời mưa thì tổ chức trong nhà thể thao.',
      'In case of rain, it will be held in the gym.'
    ),
    choices: ['ばあい', 'じょうごう', 'ばごう'],
    answer: 'ばあい',
    word: words.case
  },
  {
    ja: '{疲|つか}れた{日|ひ}は、__無理に__{走|はし}らなくてもいいです。',
    meaning: b(
      'Ngày nào mệt thì không cần cố chạy.',
      "You don't have to force yourself to run on days when you are tired."
    ),
    choices: ['ぶりに', 'むりに', 'むりょうに'],
    answer: 'むりに',
    word: words.byForce
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'かぜ',
    after: '',
    choices: ['風', '同', '円', '飛'],
    answer: '風',
    word: words.wind
  },
  {
    reading: 'しりょう',
    after: '',
    choices: ['質料', '賃料', '資料', '資科'],
    answer: '資料',
    word: words.material
  },
  {
    reading: 'みな',
    after: 'さん',
    choices: ['階', '皆', '白', '点'],
    answer: '皆',
    word: words.everyone
  },
  {
    reading: 'てん',
    after: '',
    choices: ['点', '熱', '無', '黒'],
    answer: '点',
    word: words.score
  },
  {
    reading: 'し',
    after: 'らせます',
    choices: ['短', '近', '初', '知'],
    answer: '知',
    word: words.inform
  },
  {
    reading: 'ちゅうし',
    after: '',
    choices: ['中正', '申止', '中止', '虫止'],
    answer: '中止',
    word: words.cancelled
  }
];

const meaningChoice = {
  point: b('điểm, điểm số', 'point, score'),
  everyone: b('mọi người, tất cả', 'everyone, all'),
  funds: b('vốn, của cải', 'funds, resources'),
  supply: b('cấp, cung cấp', 'to supply, to provide'),
  fee: b('tiền thuê, tiền công', 'hire charge, wages'),
  value: b('giá, giá trị', 'price, value'),
  step: b('bậc, nấc', 'step, level'),
  wind: b('gió', 'wind'),
  work: b('làm việc', 'to work'),
  thought: b('ý nghĩ, nỗi lòng', 'thought, feeling'),
  shop: b('cửa hàng', 'shop'),
  move: b('chuyển động', 'to move'),
  picture: b('bức tranh', 'picture'),
  throw: b('ném', 'to throw'),
  forget: b('quên', 'to forget'),
  now: b('bây giờ', 'now'),
  floor: b('tầng (nhà)', 'floor (of a building)'),
  heavy: b('nặng', 'heavy'),
  black: b('màu đen', 'black'),
  end: b('kết thúc', 'to end'),
  lose: b('thua', 'to lose (a match)'),
  same: b('giống nhau', 'same'),
  fix: b('sửa cho đúng', 'to fix, to correct'),
  next: b('tiếp theo', 'next')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '働',
    choices: [meaningChoice.move, meaningChoice.heavy, meaningChoice.work, meaningChoice.throw],
    answer: meaningChoice.work,
    word: words.work
  },
  {
    kanji: '点',
    choices: [meaningChoice.point, meaningChoice.shop, meaningChoice.black, meaningChoice.now],
    answer: meaningChoice.point,
    word: words.score
  },
  {
    kanji: '給',
    choices: [meaningChoice.picture, meaningChoice.end, meaningChoice.same, meaningChoice.supply],
    answer: meaningChoice.supply,
    word: words.salary
  },
  {
    kanji: '皆',
    choices: [meaningChoice.floor, meaningChoice.everyone, meaningChoice.wind, meaningChoice.shop],
    answer: meaningChoice.everyone,
    word: words.everyone
  },
  {
    kanji: '賃',
    choices: [meaningChoice.lose, meaningChoice.next, meaningChoice.fee, meaningChoice.thought],
    answer: meaningChoice.fee,
    word: words.rent
  },
  {
    kanji: '値',
    choices: [meaningChoice.value, meaningChoice.fix, meaningChoice.forget, meaningChoice.work],
    answer: meaningChoice.value,
    word: words.price
  },
  {
    kanji: '風',
    choices: [meaningChoice.same, meaningChoice.black, meaningChoice.now, meaningChoice.wind],
    answer: meaningChoice.wind,
    word: words.wind
  },
  {
    kanji: '資',
    choices: [meaningChoice.next, meaningChoice.funds, meaningChoice.lose, meaningChoice.floor],
    answer: meaningChoice.funds,
    word: words.material
  },
  {
    kanji: '念',
    choices: [meaningChoice.now, meaningChoice.forget, meaningChoice.thought, meaningChoice.end],
    answer: meaningChoice.thought,
    word: words.pity
  },
  {
    kanji: '段',
    choices: [meaningChoice.throw, meaningChoice.step, meaningChoice.move, meaningChoice.point],
    answer: meaningChoice.step,
    word: words.price
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '点',
    hanViet: 'ĐIỂM',
    meanings: [meaningChoice.point],
    kun: [],
    on: ['てん'],
    words: [words.score],
    extraWords: [
      w('{要|よう}{点|てん}', 'điểm quan trọng, ý chính', 'main point'),
      w('{弱|じゃく}{点|てん}', 'nhược điểm, điểm yếu', 'weak point')
    ]
  },
  {
    char: '皆',
    hanViet: 'GIAI',
    meanings: [meaningChoice.everyone],
    kun: ['みな'],
    on: [],
    words: [words.everyone]
  },
  {
    char: '資',
    hanViet: 'TƯ',
    meanings: [meaningChoice.funds],
    kun: [],
    on: ['し'],
    words: [words.material],
    extraWords: [w('{資|し}{金|きん}', 'vốn, tiền đầu tư', 'funds, capital')]
  },
  {
    char: '給',
    hanViet: 'CẤP',
    meanings: [meaningChoice.supply],
    kun: [],
    on: ['きゅう'],
    words: [words.salary]
  },
  {
    char: '賃',
    hanViet: 'NHẪM',
    meanings: [meaningChoice.fee],
    kun: [],
    on: ['ちん'],
    words: [words.rent],
    extraWords: [w('{電|でん}{車|しゃ}{賃|ちん}', 'tiền vé tàu điện', 'train fare')]
  },
  {
    char: '値',
    hanViet: 'TRỊ',
    meanings: [meaningChoice.value],
    kun: ['ね'],
    on: [],
    words: [words.price]
  },
  {
    char: '段',
    hanViet: 'ĐOẠN',
    meanings: [meaningChoice.step],
    kun: [],
    on: ['だん'],
    words: [words.price],
    extraWords: [w('{階|かい}{段|だん}', 'cầu thang', 'stairs')]
  },
  {
    char: '風',
    hanViet: 'PHONG',
    meanings: [meaningChoice.wind],
    kun: ['かぜ'],
    on: ['ふう'],
    words: [words.wind],
    extraWords: [
      w('{強|きょう}{風|ふう}', 'gió mạnh', 'strong wind'),
      w('{風|ふう}{景|けい}', 'phong cảnh', 'scenery')
    ]
  },
  {
    char: '働',
    hanViet: 'ĐỘNG',
    meanings: [meaningChoice.work],
    kun: ['はたら'],
    on: [],
    words: [words.work]
  },
  {
    char: '念',
    hanViet: 'NIỆM',
    meanings: [meaningChoice.thought],
    kun: [],
    on: ['ねん'],
    words: [words.pity]
  }
];

const unit45Content: Unit45Content<Bilingual> = {
  picture: {
    windyCaption: b(
      'Buổi bắn pháo hoa bị hủy vì gió mạnh',
      'The fireworks are off because of the wind'
    ),
    words: [
      {
        word: '{花|はな}{火|び}{大|たい}{会|かい}',
        meaning: b('hội bắn pháo hoa', 'fireworks festival')
      },
      {
        word: '{中|ちゅう}{止|し}',
        meaning: b('hủy, không tổ chức nữa', 'called off')
      },
      {
        word: '{風|かぜ}',
        meaning: b('gió', 'wind')
      }
    ],
    windyNote: b(
      'Tấm biển ghi 花火大会 (hội bắn pháo hoa) và 中止: hôm nay không bắn nữa. Gió (風) thổi cong cả cây, còn hai người đến xem thì thấy thật đáng tiếc (残念).',
      'The board says 花火大会 (fireworks festival) and 中止: it is called off. The wind (風) is bending the tree, and the two people who came to watch think it is a pity (残念).'
    ),
    scenesCaption: b('Điểm số, công việc và tiền bạc', 'Scores, work and money'),
    scenes: [
      {
        id: 'score',
        word: '{点|てん}',
        meaning: b('điểm số', 'score')
      },
      {
        id: 'papers',
        word: '{資|し}{料|りょう}',
        meaning: b('tài liệu', 'documents')
      },
      {
        id: 'work',
        word: '{働|はたら}きます',
        meaning: b('làm việc', 'to work')
      },
      {
        id: 'pay',
        word: '{給|きゅう}{料|りょう}',
        meaning: b('tiền lương', 'salary')
      },
      {
        id: 'rent',
        word: '{家|や}{賃|ちん}',
        meaning: b('tiền thuê nhà', 'rent')
      },
      {
        id: 'price',
        word: '{値|ね}{段|だん}',
        meaning: b('giá tiền', 'price')
      }
    ]
  },
  partA: {
    kanji: '点皆資給賃',
    groups: groupsA,
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '値段風働念',
    groups: groupsB,
    tables: [moneyTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint(
        'Chọn từ hợp với câu.',
        'Choose the word that fits the sentence.',
        '45-A',
        '45-B'
      ),
      questions: blankQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '45-A',
        '45-B'
      ),
      questions: lookAlikeQuestions
    },
    {
      title: b('Chữ đã biết, cách đọc khác', 'Known kanji, another reading'),
      hint: taskHint(
        'Các chữ này cũng có trong từ của bài, nhưng ở đây đọc khác. Chọn cách đọc đúng của từ gạch chân.',
        'These kanji are also in words of this unit, but are read differently here. Choose the right reading of the underlined word.',
        '45-A',
        '45-B'
      ),
      questions: otherReadingQuestions
    }
  ],
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. */
export function getUnit45Content(locale: Locale): Unit45Content {
  return unitContentIn(unit45Content, locale);
}
