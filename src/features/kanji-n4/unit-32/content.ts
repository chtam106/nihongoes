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

/** Unit 32: the sky, snow, matches, crowds, practice and health. Written for this page only. */

export type Unit32Scene<T = string> = {
  id: 'play' | 'practice' | 'win' | 'chill';
  word: string;
  meaning: T;
};

/** What the opening picture says. */
export type Unit32Picture<T = string> = {
  /** The words of the big drawing, listed under it. */
  words: {
    word: string;
    meaning: T;
  }[];
  skyCaption: T;
  skyNote: T;
  scenesCaption: T;
  scenes: Unit32Scene<T>[];
};

export type Unit32Content<T = string> = UnitContent<T> & { picture: Unit32Picture<T> };

const words = {
  star: w('{星|ほし}', 'ngôi sao', 'star'),
  snow: w('{雪|ゆき}', 'tuyết', 'snow'),
  sky: w('{空|そら}', 'bầu trời', 'sky'),
  moon: w('{月|つき}', 'mặt trăng, trăng', 'moon'),
  evening: w(
    '{夕|ゆう}{方|がた}',
    'chiều tối (lúc mặt trời sắp lặn)',
    'early evening (around sunset)'
  ),
  tonight: w('{今|こん}{夜|や}', 'đêm nay, tối nay', 'tonight'),
  economy: w('{経|けい}{済|ざい}', 'kinh tế', 'economy'),
  match: w('{試|し}{合|あい}', 'trận đấu', 'match, game'),
  inTime: w('{間|ま}に{合|あ}います', 'kịp giờ, đến kịp', 'to be in time'),
  crowded: w('{込|こ}みます', 'đông (đường, tàu, ...)', 'to get crowded'),
  waterSupply: w('{水|すい}{道|どう}', 'nước máy', 'running water, water supply'),
  enough: w('{十|じゅう}{分|ぶん} [な]', 'đủ, đầy đủ', 'enough'),
  chill: w('{冷|ひ}やします', 'làm mát, làm lạnh', 'to chill, to cool'),
  practice: w('{練|れん}{習|しゅう}します', 'luyện tập', 'to practice'),
  win: w('{勝|か}ちます', 'thắng', 'to win'),
  goOn: w('{続|つづ}きます', 'kéo dài, tiếp diễn', 'to continue, to go on'),
  play: w('{遊|あそ}びます', 'chơi, đi chơi', 'to play, to have fun'),
  recently: w('{最|さい}{近|きん}', 'dạo này, gần đây (thời gian)', 'recently, lately'),
  internationalCall: w(
    '{国|こく}{際|さい}{電|でん}{話|わ}',
    'cuộc gọi quốc tế',
    'international call'
  ),
  condition: w(
    '{調|ちょう}{子|し}',
    'tình trạng (sức khỏe, máy móc)',
    'condition (of health, a machine)'
  ),
  exercise: w('{運|うん}{動|どう}します', 'vận động, tập thể dục', 'to exercise')
};

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Trên bầu trời', 'In the sky'),
    words: [words.sky, words.star, words.moon, words.snow],
    notes: [
      b(
        '月 (Bài 1) đứng một mình đọc là つき, có nghĩa là mặt trăng.',
        '月 (Unit 1) on its own is read つき and means the moon.'
      ),
      b(
        'Tuyết rơi là 雪が降ります, dùng cùng động từ với mưa: 雨が降ります (Bài 16).',
        'For falling snow say 雪が降ります, with the same verb as for rain: 雨が降ります (Unit 16).'
      )
    ]
  },
  {
    title: b('Chiều tối và đêm nay', 'Evening and tonight'),
    words: [words.evening, words.tonight],
    notes: [
      b(
        '夕方 là lúc trời sắp tối, trước 夜 và 晩. Chữ 方 đọc là がた trong từ này.',
        '夕方 is when it is getting dark, before 夜 and 晩. 方 is read がた in this word.'
      ),
      b(
        '今夜 có nghĩa gần giống 今晩 (Bài 4), hay gặp trong tin tức và dự báo thời tiết. Chữ 夜 đọc là よる khi đứng một mình, đọc là や ở đây.',
        '今夜 means almost the same as 今晩 (Unit 4) and is common in the news and weather forecasts. 夜 is よる on its own and や here.'
      )
    ]
  },
  {
    title: b('Trận đấu, kịp giờ và đông người', 'Matches, being in time and crowds'),
    words: [words.match, words.inTime, words.crowded],
    notes: [
      b(
        'Chữ 合 (hợp, khớp) đọc là あい trong 試合, đọc là あ trong 間に合います.',
        '合 (fit, match) is read あい in 試合 and あ in 間に合います.'
      ),
      b(
        '間に合います đi với に: 会議に間に合います (kịp cuộc họp). Chữ 間 (Bài 8) đọc là ま ở đây.',
        '間に合います takes に: 会議に間に合います (be in time for the meeting). 間 (Unit 8) is read ま here.'
      ),
      b(
        'Khi nói bây giờ đang đông thì dùng 込んでいます: 道が込んでいます. Trái nghĩa là すいています.',
        'To say a place is crowded now, use 込んでいます: 道が込んでいます. The opposite is すいています.'
      )
    ]
  },
  {
    title: b('Kinh tế và cuộc sống', 'The economy and daily life'),
    words: [words.economy, words.waterSupply, words.enough],
    notes: [
      b(
        '経済 là 経 (Bài 28) + 済. Chữ 済 đọc là ざい trong từ này.',
        '経済 is 経 (Unit 28) + 済. 済 is read ざい in this word.'
      ),
      b(
        '水道 là 水 (nước) + 道 (đường, Bài 18): đường dẫn nước đến từng nhà, tức là nước máy.',
        '水道 is 水 (water) + 道 (way, Unit 18): the way water comes to each home.'
      ),
      b(
        '十分 đọc là じゅうぶん, có nghĩa là "đủ". Trước động từ dùng 十分に: 時間が十分にあります. "10 phút" thường viết là １０分 và đọc là じゅっぷん.',
        '十分 is read じゅうぶん and means "enough". Before a verb it is 十分に: 時間が十分にあります. "Ten minutes" is usually written １０分 and read じゅっぷん.'
      )
    ]
  }
];

const readingTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: một chữ, nhiều cách đọc', 'Summary: one kanji, several readings'),
  columns: [
    b('Chữ', 'Kanji'),
    b('Đứng một mình, động từ', 'Alone, or in a verb'),
    b('Ghép với chữ khác', 'With another kanji')
  ],
  rows: [
    [{ ja: '月' }, { ja: '{月|つき}' }, { ja: '{来|らい}{月|げつ}、{正|しょう}{月|がつ}' }],
    [{ ja: '水' }, { ja: '{水|みず}' }, { ja: '{水|すい}{道|どう}' }],
    [{ ja: '空' }, { ja: '{空|そら}' }, { ja: '{空|くう}{港|こう}' }],
    [{ ja: '夜' }, { ja: '{夜|よる}' }, { ja: '{今|こん}{夜|や}' }],
    [{ ja: '動' }, { ja: '{動|うご}きます' }, { ja: '{運|うん}{動|どう}' }]
  ],
  notes: [
    b(
      '空港 (sân bay) là từ của khóa học N5. Chữ 港 học ở Bài 35.',
      '空港 (airport) is a word from the N5 course. 港 comes in Unit 35.'
    )
  ]
};

const lookAlikesA = [
  b(
    'Dễ nhầm nhất: 合 và 会 (Bài 3) có phần trên giống nhau. Phần dưới của 合 là 口. 合 cũng nằm bên trong 答 (Bài 24).',
    'The easiest to mix up: 合 and 会 (Unit 3) have the same top. The bottom of 合 is 口. 合 is also inside 答 (Unit 24).'
  ),
  b(
    '雪 và 電 (Bài 5) đều có 雨 ở trên. Phía dưới của 雪 là ba nét ngang nối với một nét dọc bên phải.',
    '雪 and 電 (Unit 5) both have 雨 on top. The bottom of 雪 is three horizontal lines joined by a vertical one on the right.'
  ),
  b(
    '空, 窓 (Bài 20) và 究 (Bài 24) có phần trên giống nhau. Phía dưới của 窓 có 心, của 究 là 九 (Bài 2), của 空 là hai nét ngang nối bằng một nét dọc.',
    '空, 窓 (Unit 20) and 究 (Unit 24) have the same top. The bottom of 窓 has 心, that of 究 is 九 (Unit 2), and that of 空 is two horizontal lines joined by a vertical one.'
  ),
  b(
    '夕 nằm trong nhiều chữ đã biết: 外 (Bài 8) có 夕 ở bên trái, 名 (Bài 14) có 夕 ở trên, 多 (Bài 13) là hai chữ 夕. 夕 cũng rất giống chữ katakana タ (ta), nhưng trong 夕方 nó là kanji, đọc là ゆう.',
    '夕 is part of several kanji you know: 外 (Unit 8) has it on the left, 名 (Unit 14) on top, and 多 (Unit 13) is 夕 twice. 夕 also looks very much like the katakana タ (ta), but in 夕方 it is a kanji, read ゆう.'
  ),
  b(
    '星 là 日 (Bài 1) ở trên và 生 (Bài 3) ở dưới. 早 (Bài 13) cũng có 日 ở trên.',
    '星 is 日 (Unit 1) over 生 (Unit 3). 早 (Unit 13) has 日 on top too.'
  ),
  b(
    '込 và 辺 (Bài 29) có phần bên trái và phía dưới giống nhau. Bên trong 込 là 入 (vào, Bài 12): nhiều người vào thì đông.',
    '込 and 辺 (Unit 29) share the part on the left and below. Inside 込 is 入 (enter, Unit 12): when many people come in, it gets crowded.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('木村'),
      ja: 'あ、__{空|そら}__に__{月|つき}__が{出|で}ていますね。',
      meaning: b('A, trên trời có trăng kìa.', 'Oh, the moon is out in the sky.')
    },
    {
      speaker: person('ミラー'),
      ja: 'ええ。{今日|きょう}はとても{大|おお}きいですね。',
      meaning: b('Vâng. Hôm nay trăng to thật nhỉ.', "Yes. It's really big today, isn't it?")
    }
  ],
  [
    {
      ja: '{田舎|いなか}では__{星|ほし}__がたくさん{見|み}えますが、{東|とう}{京|きょう}ではあまり{見|み}えません。',
      meaning: b(
        'Ở quê thì nhìn thấy nhiều sao, nhưng ở Tokyo thì không thấy được mấy.',
        'You can see a lot of stars in the country, but not many in Tokyo.'
      )
    }
  ],
  [
    {
      ja: 'あしたは__{夕|ゆう}{方|がた}__から__{雪|ゆき}__が{降|ふ}るでしょう。',
      meaning: b(
        'Ngày mai chắc tuyết sẽ rơi từ chiều tối.',
        'Tomorrow it will probably snow from early evening.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'サッカーの__{試|し}{合|あい}__は{何|なん}{時|じ}からですか？',
      meaning: b(
        'Trận bóng đá bắt đầu lúc mấy giờ vậy bạn?',
        'What time does the soccer match start?'
      )
    },
    {
      speaker: person('トム'),
      ja: '__{今|こん}{夜|や}__{７時|しちじ}からです。いっしょに{見|み}ませんか？',
      meaning: b(
        '7 giờ tối nay. Bạn xem cùng tôi không?',
        'At 7 tonight. Would you like to watch it with me?'
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'この{電|でん}{車|しゃ}は__{込|こ}んで__いますね。',
      meaning: b('Chuyến tàu này đông nhỉ.', "This train is crowded, isn't it?")
    },
    {
      speaker: person('鈴木'),
      ja: '{次|つぎ}の{電|でん}{車|しゃ}でも__{間|ま}に{合|あ}います__から、{待|ま}ちましょう。',
      meaning: b(
        'Đi chuyến sau vẫn kịp nên mình đợi đi.',
        "We'll still be in time with the next one, so let's wait."
      )
    }
  ],
  [
    {
      ja: '{兄|あに}は{大|だい}{学|がく}で__{経|けい}{済|ざい}__を{教|おし}えています。',
      meaning: b(
        'Anh trai tôi dạy kinh tế ở trường đại học.',
        'My older brother teaches economics at a university.'
      )
    }
  ],
  [
    {
      ja: '{地|じ}{震|しん}のとき、__{水|すい}{道|どう}__は{使|つか}えませんでしたが、{水|みず}は__{十|じゅう}{分|ぶん}に__ありました。',
      meaning: b(
        'Lúc động đất không dùng được nước máy, nhưng nước thì có đủ.',
        "During the earthquake the running water didn't work, but we had enough water."
      )
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Làm lạnh', 'Chilling'),
    words: [words.chill],
    notes: [
      b(
        '冷やします đi với を: ビールを冷やします (ướp lạnh bia). Cùng chữ đó trong 冷たい (lạnh khi chạm vào) thì đọc là つめ.',
        '冷やします takes を: ビールを冷やします (chill the beer). In 冷たい (cold to the touch) the same kanji is read つめ.'
      )
    ]
  },
  {
    title: b('Luyện tập và chiến thắng', 'Practicing and winning'),
    words: [words.practice, words.win, words.exercise],
    notes: [
      b(
        '練習, 予習 và 復習 (Bài 30) đều có 習 (しゅう). 練習 là làm đi làm lại cho giỏi: ピアノを練習します.',
        '練習, 予習 and 復習 (Unit 30) all have 習 (しゅう). 練習 is doing something again and again to get good at it: ピアノを練習します.'
      ),
      b(
        '勝ちます đi với に: 試合に勝ちます (thắng trận đấu). Trái nghĩa là 負けます (まけます, thua).',
        '勝ちます takes に: 試合に勝ちます (win a match). The opposite is 負けます (まけます, to lose).'
      ),
      b(
        '運動 là 運 (Bài 18) + 動 (Bài 16). 運動します là vận động cơ thể, chơi thể thao cho khỏe.',
        '運動 is 運 (Unit 18) + 動 (Unit 16). 運動します is moving your body to stay healthy.'
      )
    ]
  },
  {
    title: b('Kéo dài và đi chơi', 'Going on and having fun'),
    words: [words.goOn, words.play],
    notes: [
      b(
        '続きます đi với が, tự nó kéo dài: 雨が続きます. Có người làm tiếp thì là 続けます với を: 仕事を続けます. Viết là つづ, không phải つず.',
        '続きます takes が and goes on by itself: 雨が続きます. When someone carries on with something, it is 続けます with を: 仕事を続けます. It is written つづ, not つず.'
      ),
      b(
        '遊びます là chơi, đi chơi. Chơi một môn thể thao thì dùng します: サッカーをします.',
        '遊びます is to play or have fun. For a sport, use します: サッカーをします.'
      )
    ]
  },
  {
    title: b('Dạo này và quốc tế', 'Lately and international'),
    words: [words.recently, words.condition, words.internationalCall],
    notes: [
      b(
        '最近 là 最 (nhất) + 近 (gần, Bài 8): thời gian gần đây nhất.',
        '最近 is 最 (most) + 近 (near, Unit 8): the most recent time.'
      ),
      b(
        '調 (Bài 29) đọc là ちょう trong 調子, đọc là しら trong 調べます. Hay gặp: 体の調子 (tình trạng sức khỏe), 車の調子 (tình trạng xe).',
        '調 (Unit 29) is ちょう in 調子 and しら in 調べます. Common phrases: 体の調子 (how your body feels), 車の調子 (how the car is running).'
      ),
      b(
        '国際 đứng ngay trước danh từ, không cần の: 国際電話, 国際結婚 (こくさいけっこん, kết hôn giữa hai người khác quốc tịch).',
        '国際 comes right before a noun, with no の: 国際電話, 国際結婚 (こくさいけっこん, marriage between people of two countries).'
      )
    ]
  }
];

const oppositeTable: SummaryTable<Bilingual> = {
  title: b('Tóm tắt: các cặp trái nghĩa', 'Summary: opposites'),
  columns: [
    b('Từ của bài', 'Word of this unit'),
    b('Trái nghĩa', 'Opposite'),
    b('Nghĩa của từ trái nghĩa', 'Meaning of the opposite')
  ],
  rows: [
    [{ ja: '{勝|か}ちます' }, { ja: '{負|ま}けます' }, b('thua', 'to lose')],
    [{ ja: '{込|こ}みます' }, { ja: 'すきます' }, b('vắng', 'to become less crowded')],
    [{ ja: '{続|つづ}きます' }, { ja: '{終|お}わります' }, b('kết thúc', 'to end')],
    [{ ja: '{遊|あそ}びます' }, { ja: '{働|はたら}きます' }, b('làm việc', 'to work')]
  ]
};

const lookAlikesB = [
  b(
    'Dễ nhầm nhất: 練, 続 và 約 (Bài 30) có bên trái giống nhau. Bên phải của 練 là 東 (Bài 15), của 続 là 売 (Bài 12).',
    'The easiest to mix up: 練, 続 and 約 (Unit 30) have the same left side. The right side of 練 is 東 (Unit 15), that of 続 is 売 (Unit 12).'
  ),
  b(
    '冷 chỉ có hai nét ở bên trái (băng), còn 洗 (Bài 29) và 決 (Bài 31) có ba nét (nước). Bên phải của 冷 gần giống 今 (Bài 4).',
    '冷 has only two strokes on the left (ice), while 洗 (Unit 29) and 決 (Unit 31) have three (water). Its right side is close to 今 (Unit 4).'
  ),
  b(
    '最 là 日 ở trên và 取 (Bài 29) ở dưới, với nét ngang trên cùng của 取 kéo dài ra.',
    '最 is 日 on top and 取 (Unit 29) below, with the top line of 取 made longer.'
  ),
  b(
    '遊 và 連 (Bài 30) có phần bên trái và phía dưới giống nhau. Bên trong 遊 có 方 (Bài 16) và 子 (Bài 7). Để dễ nhớ: trẻ con (子) đi ra ngoài chơi.',
    '遊 and 連 (Unit 30) share the part on the left and below. Inside 遊 there are 方 (Unit 16) and 子 (Unit 7). To remember it: children (子) go out to play.'
  ),
  b(
    '際 và 隅 (Bài 30) có bên trái giống nhau. Phần dưới bên phải của 際 có một nét dọc có móc và hai nét ngắn hai bên.',
    '際 and 隅 (Unit 30) have the same left side. The lower right of 際 has a vertical stroke with a hook and a short stroke on each side.'
  ),
  b(
    '勝 có 力 (sức, Bài 28) ở góc dưới bên phải. Để dễ nhớ: có sức thì thắng.',
    '勝 has 力 (strength, Unit 28) in the lower right corner. To remember it: with strength, you win.'
  )
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('渡辺'),
      ja: 'ジュースはもう__{冷|ひ}やして__ありますか？',
      meaning: b('Nước hoa quả đã ướp lạnh chưa anh?', 'Is the juice chilled yet?')
    },
    {
      speaker: person('高橋'),
      ja: 'ええ、{冷|れい}{蔵|ぞう}{庫|こ}に{入|い}れてあります。',
      meaning: b('Rồi, tôi để sẵn trong tủ lạnh.', "Yes, it's in the refrigerator.")
    }
  ],
  [
    {
      ja: '{来|らい}{月|げつ}コンサートがありますから、{毎|まい}{晩|ばん}ピアノを__{練|れん}{習|しゅう}して__います。',
      meaning: b(
        'Tháng sau có buổi hòa nhạc nên tối nào tôi cũng tập piano.',
        "There's a concert next month, so I practice the piano every night."
      )
    }
  ],
  [
    {
      speaker: person('マイ'),
      ja: 'テニスの{試|し}{合|あい}はどうでしたか？',
      meaning: b('Trận quần vợt thế nào anh?', 'How was the tennis match?')
    },
    {
      speaker: person('アレックス'),
      ja: '{初|はじ}めて{兄|あに}に__{勝|か}ちました__。',
      meaning: b(
        'Lần đầu tiên tôi thắng anh trai tôi.',
        'I beat my older brother for the first time.'
      )
    }
  ],
  [
    {
      speaker: woman('社員'),
      ja: '{熱|ねつ}が{３日|みっか}__{続|つづ}いて__います。',
      meaning: b('Tôi bị sốt suốt ba ngày rồi ạ.', "I've had a fever for three days.")
    },
    {
      speaker: man('課長'),
      ja: 'それはいけませんね。{早|はや}く{病|びょう}{院|いん}へ{行|い}ったほうがいいですよ。',
      meaning: b(
        'Vậy thì không ổn rồi. Chị nên đi bệnh viện sớm.',
        "That's not good. You should go to the hospital soon."
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '__{最|さい}{近|きん}__、{体|からだ}の__{調|ちょう}{子|し}__はどうですか？',
      meaning: b('Dạo này sức khỏe anh thế nào?', 'How have you been feeling lately?')
    },
    {
      speaker: person('ケン'),
      ja: 'とてもいいです。{毎|まい}{朝|あさ}__{運|うん}{動|どう}して__いますから。',
      meaning: b(
        'Rất tốt. Vì sáng nào tôi cũng tập thể dục.',
        'Very well, because I exercise every morning.'
      )
    }
  ],
  [
    {
      ja: '{子|こ}どもたちが{雪|ゆき}の{中|なか}で__{遊|あそ}んで__います。',
      meaning: b('Bọn trẻ đang chơi trong tuyết.', 'The children are playing in the snow.')
    }
  ],
  [
    {
      ja: '{国|くに}の{母|はは}に__{国|こく}{際|さい}{電|でん}{話|わ}__をかけました。',
      meaning: b(
        'Tôi đã gọi điện thoại quốc tế cho mẹ ở quê nhà.',
        'I made an international call to my mother back home.'
      )
    }
  ]
];

const blankQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{飛|ひ}{行|こう}{機|き}が{青|あお}い（　　）を{飛|と}んでいます。',
    choices: ['空', '雪', '夕方'],
    answer: '空',
    word: words.sky,
    why: b('Máy bay đang bay trên bầu trời xanh.', 'An airplane is flying in the blue sky.')
  },
  {
    ja: '{冬|ふゆ}になると、（　　）がたくさん{降|ふ}ります。',
    choices: ['星', '空', '雪'],
    answer: '雪',
    word: words.snow,
    why: b('Hễ sang mùa đông thì tuyết rơi nhiều.', 'When winter comes, it snows a lot.')
  },
  {
    ja: '{弟|おとうと}は{野|や}{球|きゅう}の（　　）に{出|で}ます。',
    choices: ['試合', '水道', '経済'],
    answer: '試合',
    word: words.match,
    why: b(
      'Em trai tôi ra thi đấu trận bóng chày.',
      'My younger brother is playing in a baseball game.'
    )
  },
  {
    ja: '{日|に}{本|ほん}では（　　）の{水|みず}が{飲|の}めます。',
    choices: ['経済', '水道', '試合'],
    answer: '水道',
    word: words.waterSupply,
    why: b('Ở Nhật có thể uống nước máy.', 'In Japan you can drink tap water.')
  },
  {
    ja: 'もう（　　）ですから、うちへ{帰|かえ}りましょう。',
    choices: ['経済', '星', '夕方'],
    answer: '夕方',
    word: words.evening,
    why: b(
      'Chiều tối rồi nên chúng ta về nhà thôi.',
      "It's already getting dark, so let's go home."
    )
  }
];

/** Verbs told apart by the situation. */
const verbQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{日|にち}{曜|よう}{日|び}のデパートは{人|ひと}が{多|おお}いです。とても（　　）います。',
    choices: ['冷やして', '勝って', '込んで'],
    answer: '込んで',
    word: w('{込|こ}んで', 'đông (thể て)', 'to get crowded (て-form)'),
    why: b(
      'Cửa hàng bách hóa vào chủ nhật có nhiều người. Rất đông.',
      'There are a lot of people in department stores on Sundays. They are very crowded.'
    )
  },
  {
    ja: '{先|せん}{週|しゅう}からずっと{雨|あめ}が（　　）います。',
    choices: ['続いて', '遊んで', '間に合って'],
    answer: '続いて',
    word: w('{続|つづ}いて', 'kéo dài (thể て)', 'to go on (て-form)'),
    why: b('Trời mưa suốt từ tuần trước.', 'It has been raining since last week.')
  },
  {
    ja: '{走|はし}りましたから、{電|でん}{車|しゃ}に（　　）。',
    choices: ['勝ちました', '間に合いました', '続きました'],
    answer: '間に合いました',
    word: w('{間|ま}に{合|あ}いました', 'đã kịp', 'was in time'),
    why: b('Vì chạy nên tôi đã kịp chuyến tàu.', 'I ran, so I made it in time for the train.')
  },
  {
    ja: 'パーティーの{前|まえ}に、ビールを（　　）おきます。',
    choices: ['冷やして', '勝って', '込んで'],
    answer: '冷やして',
    word: w('{冷|ひ}やして', 'làm lạnh (thể て)', 'to chill (て-form)'),
    why: b('Trước bữa tiệc tôi ướp lạnh sẵn bia.', 'I chill the beer before the party.')
  }
];

/** The choices share a part: 糸, 阝, 日 over something, the water strokes or the left-and-below part. */
const lookAlikeQuestions: TaskQuestion<Bilingual>[] = [
  {
    ja: '{毎|まい}{日|にち}、{漢|かん}{字|じ}を{書|か}く（　　）{習|しゅう}をしています。',
    choices: ['続', '練', '終'],
    answer: '練',
    word: w('{練|れん}{習|しゅう}', 'việc luyện tập', 'practice'),
    why: b(
      'Hằng ngày tôi luyện viết chữ Hán. Bên phải của 練 là 東.',
      'I practice writing kanji every day. The right side of 練 is 東.'
    )
  },
  {
    ja: '{姉|あね}は{国|こく}（　　）{結|けっ}{婚|こん}をしました。',
    choices: ['隅', '院', '際'],
    answer: '際',
    word: w(
      '{国|こく}{際|さい}{結|けっ}{婚|こん}',
      'kết hôn với người nước ngoài',
      'international marriage'
    ),
    why: b(
      'Chị tôi đã kết hôn với người nước ngoài.',
      'My older sister married someone from another country.'
    )
  },
  {
    ja: '{新|しん}{聞|ぶん}で{世|せ}{界|かい}の経（　　）について{読|よ}みました。',
    choices: ['済', '決', '洗'],
    answer: '済',
    word: words.economy,
    why: b(
      'Tôi đã đọc về kinh tế thế giới trên báo.',
      'I read about the world economy in the newspaper.'
    )
  },
  {
    ja: '{公|こう}{園|えん}で{友|とも}{達|だち}と（　　）びました。',
    choices: ['連', '遊', '近'],
    answer: '遊',
    word: w('{遊|あそ}びました', 'đã chơi', 'played'),
    why: b('Tôi đã chơi với bạn bè ở công viên.', 'I played with my friends in the park.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'いっしょに__試合__を{見|み}に{行|い}きませんか？',
    meaning: b(
      'Bạn đi xem trận đấu với tôi không?',
      'Would you like to go and see the match with me?'
    ),
    choices: ['しごう', 'しあい', 'しあう'],
    answer: 'しあい',
    word: words.match
  },
  {
    ja: '__夕方__、{犬|いぬ}と{散|さん}{歩|ぽ}します。',
    meaning: b('Chiều tối tôi dắt chó đi dạo.', 'I take my dog for a walk in the early evening.'),
    choices: ['ゆうがた', 'ゆうほう', 'ゆうかた'],
    answer: 'ゆうがた',
    word: words.evening
  },
  {
    ja: 'お{金|かね}は__十分に__あります。',
    meaning: b('Tiền thì có đủ.', 'There is enough money.'),
    choices: ['じゅっぷんに', 'じゅうぶんに', 'じゅうふんに'],
    answer: 'じゅうぶんに',
    word: w('{十|じゅう}{分|ぶん}に', 'đủ, đầy đủ (trước động từ)', 'enough (before a verb)')
  },
  {
    ja: '{日|に}{本|ほん}の__経済__を{勉|べん}{強|きょう}しています。',
    meaning: b('Tôi đang học về kinh tế Nhật Bản.', 'I am studying the Japanese economy.'),
    choices: ['けいさい', 'けざい', 'けいざい'],
    answer: 'けいざい',
    word: words.economy
  },
  {
    ja: 'タクシーで{行|い}ったら、{会|かい}{議|ぎ}に__間に合います__。',
    meaning: b(
      'Nếu đi taxi thì kịp cuộc họp.',
      "If you go by taxi, you'll be in time for the meeting."
    ),
    choices: ['かんにあいます', 'まにあいます', 'あいだにあいます'],
    answer: 'まにあいます',
    word: words.inTime
  },
  {
    ja: '__今夜__は{早|はや}く{寝|ね}ます。',
    meaning: b('Tối nay tôi đi ngủ sớm.', "I'm going to bed early tonight."),
    choices: ['こんや', 'こんよる', 'いまや'],
    answer: 'こんや',
    word: words.tonight
  },
  {
    ja: 'この{村|むら}には__水道__がありません。',
    meaning: b('Ngôi làng này không có nước máy.', 'This village has no running water.'),
    choices: ['みずみち', 'すいど', 'すいどう'],
    answer: 'すいどう',
    word: words.waterSupply
  },
  {
    ja: '{車|くるま}の__調子__が{悪|わる}いです。',
    meaning: b('Xe tôi đang trục trặc.', "My car isn't running well."),
    choices: ['ちょうし', 'ちょうこ', 'ちょし'],
    answer: 'ちょうし',
    word: words.condition
  },
  {
    ja: '{暑|あつ}い{日|ひ}が__続きます__。',
    meaning: b('Những ngày nóng kéo dài.', 'The hot days go on.'),
    choices: ['つずきます', 'つづきます', 'つつきます'],
    answer: 'つづきます',
    word: words.goOn
  }
];

const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'ほし',
    after: '',
    choices: ['早', '昼', '星', '晩'],
    answer: '星',
    word: words.star
  },
  {
    reading: 'か',
    after: 'ちます',
    choices: ['勝', '服', '朝', '買'],
    answer: '勝',
    word: words.win
  },
  {
    reading: 'ひ',
    after: 'やします',
    choices: ['今', '洗', '合', '冷'],
    answer: '冷',
    word: words.chill
  },
  {
    reading: 'さいきん',
    after: '',
    choices: ['取近', '最近', '最辺', '昼近'],
    answer: '最近',
    word: words.recently
  },
  {
    reading: 'あそ',
    after: 'びます',
    choices: ['遊', '連', '達', '道'],
    answer: '遊',
    word: words.play
  },
  {
    reading: 'うんどう',
    after: 'します',
    choices: ['連動', '運重', '運動', '連重'],
    answer: '運動',
    word: words.exercise
  }
];

const meaningChoice = {
  star: b('sao', 'star'),
  snow: b('tuyết', 'snow'),
  sky: b('bầu trời; trống', 'sky; empty'),
  evening: b('chiều tối', 'evening'),
  settle: b('xong, giúp đỡ', 'settle, help'),
  fit: b('hợp, khớp', 'fit, match'),
  crowded: b('đông, dồn vào', 'crowded, packed in'),
  cold: b('lạnh', 'cold'),
  train: b('rèn luyện', 'train, drill'),
  win: b('thắng', 'win'),
  goOn: b('tiếp tục', 'continue'),
  play: b('chơi', 'play'),
  most: b('nhất', 'most'),
  between: b('giữa các bên; dịp', 'between; occasion'),
  early: b('sớm', 'early'),
  electricity: b('điện', 'electricity'),
  window: b('cửa sổ', 'window'),
  many: b('nhiều', 'many'),
  outside: b('bên ngoài', 'outside'),
  meet: b('gặp', 'meet'),
  answer: b('trả lời', 'answer'),
  near: b('gần', 'near'),
  now: b('bây giờ', 'now'),
  wash: b('rửa, giặt', 'wash'),
  promise: b('hẹn, hứa', 'promise'),
  sell: b('bán', 'sell'),
  take: b('lấy', 'take')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '星',
    choices: [meaningChoice.early, meaningChoice.star, meaningChoice.most, meaningChoice.snow],
    answer: meaningChoice.star,
    word: words.star
  },
  {
    kanji: '雪',
    choices: [
      meaningChoice.electricity,
      meaningChoice.cold,
      meaningChoice.star,
      meaningChoice.snow
    ],
    answer: meaningChoice.snow,
    word: words.snow
  },
  {
    kanji: '空',
    choices: [meaningChoice.sky, meaningChoice.window, meaningChoice.outside, meaningChoice.near],
    answer: meaningChoice.sky,
    word: words.sky
  },
  {
    kanji: '夕',
    choices: [meaningChoice.many, meaningChoice.outside, meaningChoice.evening, meaningChoice.now],
    answer: meaningChoice.evening,
    word: words.evening
  },
  {
    kanji: '合',
    choices: [meaningChoice.answer, meaningChoice.fit, meaningChoice.now, meaningChoice.meet],
    answer: meaningChoice.fit,
    word: words.match
  },
  {
    kanji: '込',
    choices: [meaningChoice.crowded, meaningChoice.near, meaningChoice.play, meaningChoice.sell],
    answer: meaningChoice.crowded,
    word: words.crowded
  },
  {
    kanji: '冷',
    choices: [meaningChoice.now, meaningChoice.wash, meaningChoice.settle, meaningChoice.cold],
    answer: meaningChoice.cold,
    word: words.chill
  },
  {
    kanji: '勝',
    choices: [meaningChoice.goOn, meaningChoice.evening, meaningChoice.win, meaningChoice.train],
    answer: meaningChoice.win,
    word: words.win
  },
  {
    kanji: '続',
    choices: [meaningChoice.promise, meaningChoice.sell, meaningChoice.train, meaningChoice.goOn],
    answer: meaningChoice.goOn,
    word: words.goOn
  },
  {
    kanji: '最',
    choices: [meaningChoice.most, meaningChoice.take, meaningChoice.early, meaningChoice.between],
    answer: meaningChoice.most,
    word: words.recently
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '星',
    hanViet: 'TINH',
    meanings: [meaningChoice.star],
    kun: ['ほし'],
    on: [],
    words: [words.star]
  },
  {
    char: '雪',
    hanViet: 'TUYẾT',
    meanings: [meaningChoice.snow],
    kun: ['ゆき'],
    on: [],
    words: [words.snow],
    extraWords: [w('{大|おお}{雪|ゆき}', 'tuyết lớn, tuyết dày', 'heavy snow')]
  },
  {
    char: '空',
    hanViet: 'KHÔNG',
    meanings: [meaningChoice.sky],
    kun: ['そら'],
    on: ['くう'],
    words: [words.sky],
    extraWords: [w('{空|くう}{港|こう}', 'sân bay', 'airport')]
  },
  {
    char: '夕',
    hanViet: 'TỊCH',
    meanings: [meaningChoice.evening],
    kun: ['ゆう'],
    on: [],
    words: [words.evening]
  },
  {
    char: '済',
    hanViet: 'TẾ',
    meanings: [meaningChoice.settle],
    kun: [],
    on: ['ざい'],
    words: [words.economy]
  },
  {
    char: '合',
    hanViet: 'HỢP',
    meanings: [meaningChoice.fit],
    kun: ['あ', 'あい'],
    on: [],
    words: [words.match, words.inTime]
  },
  {
    char: '込',
    hanViet: 'VU',
    meanings: [meaningChoice.crowded],
    kun: ['こ'],
    on: [],
    words: [words.crowded],
    extraWords: [w('{申|もう}し{込|こ}みます', 'đăng ký', 'to apply, to sign up')]
  },
  {
    char: '冷',
    hanViet: 'LÃNH',
    meanings: [meaningChoice.cold],
    kun: ['ひ', 'つめ'],
    on: [],
    words: [words.chill],
    extraWords: [w('{冷|つめ}たい', 'lạnh (khi chạm vào)', 'cold (to the touch)')]
  },
  {
    char: '練',
    hanViet: 'LUYỆN',
    meanings: [meaningChoice.train],
    kun: [],
    on: ['れん'],
    words: [words.practice]
  },
  {
    char: '勝',
    hanViet: 'THẮNG',
    meanings: [meaningChoice.win],
    kun: ['か'],
    on: ['しょう'],
    words: [words.win],
    extraWords: [w('{優|ゆう}{勝|しょう}します', 'vô địch', 'to win the championship')]
  },
  {
    char: '続',
    hanViet: 'TỤC',
    meanings: [meaningChoice.goOn],
    kun: ['つづ'],
    on: [],
    words: [words.goOn],
    extraWords: [w('{続|つづ}けます', 'tiếp tục (làm việc gì)', 'to continue, to keep doing')]
  },
  {
    char: '遊',
    hanViet: 'DU',
    meanings: [meaningChoice.play],
    kun: ['あそ'],
    on: [],
    words: [words.play]
  },
  {
    char: '最',
    hanViet: 'TỐI',
    meanings: [meaningChoice.most],
    kun: [],
    on: ['さい'],
    words: [words.recently],
    extraWords: [
      w('{最|さい}{初|しょ}に', 'đầu tiên', 'first of all'),
      w('{最|さい}{後|ご}に', 'cuối cùng', 'finally')
    ]
  },
  {
    char: '際',
    hanViet: 'TẾ',
    meanings: [meaningChoice.between],
    kun: [],
    on: ['さい'],
    words: [words.internationalCall]
  }
];

const unit32Content: Unit32Content<Bilingual> = {
  picture: {
    words: [
      {
        word: '{空|そら}',
        meaning: b('bầu trời', 'sky')
      },
      {
        word: '{月|つき}',
        meaning: b('mặt trăng', 'moon')
      },
      {
        word: '{星|ほし}',
        meaning: b('ngôi sao', 'star')
      },
      {
        word: '{雪|ゆき}',
        meaning: b('tuyết', 'snow')
      }
    ],
    skyCaption: b('Một đêm mùa đông', 'A winter night'),
    skyNote: b(
      'Trên bầu trời (空) có trăng (月) và sao (星). Trên núi và mái nhà có tuyết (雪).',
      'In the sky (空) you can see the moon (月) and the stars (星). There is snow (雪) on the mountains and on the roofs.'
    ),
    scenesCaption: b(
      'Chơi, luyện tập, chiến thắng và ướp lạnh',
      'Playing, practicing, winning and chilling'
    ),
    scenes: [
      {
        id: 'play',
        word: '{遊|あそ}びます',
        meaning: b('chơi', 'to play')
      },
      {
        id: 'practice',
        word: '{練|れん}{習|しゅう}します',
        meaning: b('luyện tập', 'to practice')
      },
      {
        id: 'win',
        word: '{勝|か}ちます',
        meaning: b('thắng', 'to win')
      },
      {
        id: 'chill',
        word: '{冷|ひ}やします',
        meaning: b('làm lạnh', 'to chill')
      }
    ]
  },
  partA: {
    kanji: '星雪空夕済合込',
    groups: groupsA,
    tables: [readingTable],
    lookAlikes: lookAlikesA,
    usage: usageA
  },
  partB: {
    kanji: '冷練勝続遊最際',
    groups: groupsB,
    tables: [oppositeTable],
    lookAlikes: lookAlikesB,
    usage: usageB
  },
  tasks: [
    {
      title: b('Điền từ còn thiếu', 'Fill in the missing word'),
      hint: taskHint('Chọn từ hợp với câu.', 'Choose the word that fits the sentence.', '32-A'),
      questions: blankQuestions
    },
    {
      title: b('Chọn động từ', 'Choose the verb'),
      hint: taskHint(
        'Đọc cả câu xem đang nói về việc gì rồi chọn động từ đúng.',
        'Read the whole sentence to see what is going on, then choose the right verb.',
        '32-A',
        '32-B'
      ),
      questions: verbQuestions
    },
    {
      title: b('Các chữ nhìn giống nhau', 'Kanji that look alike'),
      hint: taskHint(
        'Chọn chữ đúng cho chỗ trống.',
        'Choose the right kanji for the blank.',
        '32-A',
        '32-B'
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
export function getUnit32Content(locale: Locale): Unit32Content {
  return unitContentIn(unit32Content, locale);
}
