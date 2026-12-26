import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 8 (i-adjectives, na-adjectives, どう / どんな). */
export const n5Lesson8: Lesson = {
  id: 'lesson-8',
  number: 8,
  title: 'Kyoto yên tĩnh và đẹp',
  focus: 'Miêu tả người và vật bằng tính từ い và な, hỏi cảm nhận với どう và どんな.',
  vocab: [
    {
      word: 'ハンサム [な]',
      partOfSpeech: 'adjective',
      meaning: 'đẹp trai'
    },
    {
      word: 'きれい [な]',
      partOfSpeech: 'adjective',
      meaning: 'đẹp (hoa, cảnh, chữ viết); sạch'
    },
    {
      word: '{静|しず}か [な]',
      partOfSpeech: 'adjective',
      meaning: 'yên tĩnh'
    },
    {
      word: 'にぎやか [な]',
      partOfSpeech: 'adjective',
      meaning: 'náo nhiệt'
    },
    {
      word: '{有|ゆう}{名|めい} [な]',
      partOfSpeech: 'adjective',
      meaning: 'nổi tiếng'
    },
    {
      word: '{親|しん}{切|せつ} [な]',
      partOfSpeech: 'adjective',
      meaning: 'tốt bụng, chu đáo (không dùng cho người trong gia đình mình)'
    },
    {
      word: '{元|げん}{気|き} [な]',
      partOfSpeech: 'adjective',
      meaning: 'khỏe, khỏe mạnh'
    },
    {
      word: '{暇|ひま} [な]',
      partOfSpeech: 'adjective',
      meaning: 'rảnh rỗi'
    },
    {
      word: '{便|べん}{利|り} [な]',
      partOfSpeech: 'adjective',
      meaning: 'tiện lợi'
    },
    {
      word: 'すてき [な]',
      partOfSpeech: 'adjective',
      meaning: 'đẹp, xinh (khen đồ vật, quần áo, người)'
    },
    {
      word: '{大|おお}きい',
      partOfSpeech: 'adjective',
      meaning: 'to, lớn'
    },
    {
      word: '{小|ちい}さい',
      partOfSpeech: 'adjective',
      meaning: 'nhỏ, bé'
    },
    {
      word: '{新|あたら}しい',
      partOfSpeech: 'adjective',
      meaning: 'mới; tươi (thức ăn)'
    },
    {
      word: '{古|ふる}い',
      partOfSpeech: 'adjective',
      meaning: 'cũ (đồ vật, nhà cửa); cổ (thành phố, chùa); không dùng cho tuổi người'
    },
    {
      word: '{良|い}い',
      partOfSpeech: 'adjective',
      meaning: 'tốt (cũng đọc よい)'
    },
    {
      word: '{悪|わる}い',
      partOfSpeech: 'adjective',
      meaning: 'xấu, tệ'
    },
    {
      word: '{暑|あつ}い',
      partOfSpeech: 'adjective',
      meaning: 'nóng (thời tiết)'
    },
    {
      word: '{熱|あつ}い',
      partOfSpeech: 'adjective',
      meaning: 'nóng (đồ vật, đồ ăn uống)'
    },
    {
      word: '{寒|さむ}い',
      partOfSpeech: 'adjective',
      meaning: 'lạnh, rét (thời tiết)'
    },
    {
      word: '{冷|つめ}たい',
      partOfSpeech: 'adjective',
      meaning: 'lạnh (khi chạm vào hoặc ăn uống)'
    },
    {
      word: '{難|むずか}しい',
      partOfSpeech: 'adjective',
      meaning: 'khó'
    },
    {
      word: '{易|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: 'dễ'
    },
    {
      word: '{高|たか}い',
      partOfSpeech: 'adjective',
      meaning: 'cao (núi, tòa nhà); đắt'
    },
    {
      word: '{安|やす}い',
      partOfSpeech: 'adjective',
      meaning: 'rẻ'
    },
    {
      word: '{低|ひく}い',
      partOfSpeech: 'adjective',
      meaning: 'thấp'
    },
    {
      word: 'おもしろい',
      partOfSpeech: 'adjective',
      meaning: 'thú vị, hay'
    },
    {
      word: 'おいしい',
      partOfSpeech: 'adjective',
      meaning: 'ngon'
    },
    {
      word: '{忙|いそが}しい',
      partOfSpeech: 'adjective',
      meaning: 'bận rộn, có nhiều việc phải làm'
    },
    {
      word: '{楽|たの}しい',
      partOfSpeech: 'adjective',
      meaning: 'vui'
    },
    {
      word: '{白|しろ}い',
      partOfSpeech: 'adjective',
      meaning: 'trắng'
    },
    {
      word: '{黒|くろ}い',
      partOfSpeech: 'adjective',
      meaning: 'đen'
    },
    {
      word: '{赤|あか}い',
      partOfSpeech: 'adjective',
      meaning: 'đỏ'
    },
    {
      word: '{青|あお}い',
      partOfSpeech: 'adjective',
      meaning: 'xanh da trời'
    },
    {
      word: '{桜|さくら}',
      partOfSpeech: 'noun',
      meaning: 'anh đào (hoa, cây)'
    },
    {
      word: '{山|やま}',
      partOfSpeech: 'noun',
      meaning: 'núi'
    },
    {
      word: '{町|まち}',
      partOfSpeech: 'noun',
      meaning: 'thị trấn, thị xã, thành phố'
    },
    {
      word: '{食|た}べ{物|もの}',
      partOfSpeech: 'noun',
      meaning: 'đồ ăn'
    },
    {
      word: '{所|ところ}',
      partOfSpeech: 'noun',
      meaning: 'nơi, chỗ'
    },
    {
      word: '{寮|りょう}',
      partOfSpeech: 'noun',
      meaning: 'kí túc xá'
    },
    {
      word: 'レストラン',
      partOfSpeech: 'noun',
      meaning: 'restaurant - nhà hàng'
    },
    {
      word: '{生|せい}{活|かつ}',
      partOfSpeech: 'noun',
      meaning: 'cuộc sống, sinh hoạt'
    },
    {
      word: 'お{仕|し}{事|ごと}',
      partOfSpeech: 'noun',
      meaning: 'công việc (của người khác; của mình thì nói しごと; しごとをします: làm việc)'
    },
    {
      word: 'どう',
      partOfSpeech: 'adverb',
      meaning: 'thế nào'
    },
    {
      word: 'どんな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adverb',
      meaning: '~ như thế nào (+ danh từ)'
    },
    {
      word: 'とても',
      partOfSpeech: 'adverb',
      meaning: 'rất, lắm'
    },
    {
      word: 'あまり',
      partOfSpeech: 'adverb',
      meaning: 'không ~ lắm (dùng với thể phủ định)'
    },
    {
      word: 'そして',
      partOfSpeech: 'conjunction',
      meaning: 'và (nối hai câu)'
    }
  ],
  phrases: [
    {
      word: '〜が、〜',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: '~, nhưng ~ (nối hai câu)'
    },
    {
      word: 'お{元|げん}{気|き}ですか？',
      partOfSpeech: 'expression',
      meaning: 'Anh/Chị có khỏe không?'
    },
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: 'Để tôi xem nào... (được hỏi, đang nghĩ câu trả lời)'
    },
    {
      word: 'もう{一|いっ}{杯|ぱい}いかがですか？',
      partOfSpeech: 'expression',
      meaning: 'Anh/Chị dùng thêm một chén/ly nữa nhé?'
    },
    {
      word: 'けっこうです。',
      partOfSpeech: 'expression',
      meaning: 'Đủ rồi ạ. (từ chối khi được mời thêm)'
    },
    {
      word: 'もう～ですね。',
      partOfSpeech: 'expression',
      meaning: 'Đã ~ rồi nhỉ. / Đã ~ rồi, đúng không?'
    },
    {
      word: 'そろそろ{失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: 'Cũng đến lúc tôi phải xin phép về rồi ạ.'
    },
    {
      word: 'いいえ。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: 'expression',
      meaning: 'Không có gì. / Không sao cả. (đáp ngắn gọn)'
    },
    {
      word: 'またいらっしゃってください。',
      partOfSpeech: 'expression',
      meaning: 'Lần sau anh/chị lại đến chơi nhé.'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson8-life-in-osaka',
      title: 'Cuộc sống ở Osaka',
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'ケンさん、{大|おお}{阪|さか}の{生|せい}{活|かつ}はどうですか？',
          meaning: 'Ken, cuộc sống ở Osaka thế nào?'
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。{仕|し}{事|ごと}は{難|むずか}しいですが、{毎|まい}{日|にち}{楽|たの}しいです。',
          meaning: 'Ừm... Công việc khó nhưng ngày nào cũng vui.'
        },
        {
          speakerId: 'yuki',
          ja: '{大|おお}{阪|さか}はどんな{町|まち}ですか？',
          meaning: 'Osaka là thành phố như thế nào?'
        },
        {
          speakerId: 'ken',
          ja: 'とてもにぎやかな{町|まち}です。そして、{食|た}べ{物|もの}もおいしいです。',
          meaning: 'Là thành phố rất náo nhiệt. Đồ ăn cũng ngon nữa.'
        },
        {
          speakerId: 'yuki',
          ja: '{食|た}べ{物|もの}は{高|たか}いですか？',
          meaning: 'Đồ ăn có đắt không?'
        },
        {
          speakerId: 'ken',
          ja: 'いいえ、あまり{高|たか}くないです。',
          meaning: 'Không, không đắt lắm.'
        },
        {
          speakerId: 'yuki',
          ja: 'いい{所|ところ}ですね。',
          meaning: 'Chỗ đó thích nhỉ.'
        }
      ]
    },
    {
      id: 'conv-lesson8-tea',
      title: 'Mời trà',
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'お{茶|ちゃ}、もう{一|いっ}{杯|ぱい}いかがですか？',
          meaning: 'Anh dùng thêm một chén trà nữa nhé?'
        },
        {
          speakerId: 'alex',
          ja: 'ありがとうございます。いただきます。',
          meaning: 'Cảm ơn chị. Cho tôi xin.'
        },
        {
          speakerId: 'mai',
          ja: 'パンはいかがですか？',
          meaning: 'Anh dùng bánh mì nhé?'
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、けっこうです。',
          meaning: 'Không, đủ rồi ạ.'
        }
      ]
    },
    {
      id: 'conv-lesson8-leaving',
      title: 'Đã đến lúc về',
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'yuki', name: 'ユキ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'あ、もう{9時|くじ}ですね。',
          meaning: 'Ồ, đã 9 giờ rồi nhỉ.'
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。そろそろ{失|しつ}{礼|れい}します。',
          meaning: 'Ừ nhỉ. Cũng đến lúc tôi phải xin phép về rồi ạ.'
        },
        {
          speakerId: 'lin',
          ja: 'ごちそうさまでした。ありがとうございました。',
          meaning: 'Bữa ăn ngon lắm. Cảm ơn bạn nhiều nhé.'
        },
        {
          speakerId: 'yuki',
          ja: 'いいえ。またいらっしゃってください。',
          meaning: 'Không có gì. Lần sau lại đến chơi nhé.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N は い-adj / な-adj です',
      flashcardSentences: [
        { ja: 'この{町|まち}は{静|しず}かです。', meaning: 'Thị trấn này yên tĩnh.' },
        { ja: 'このかばんは{高|たか}いです。', meaning: 'Cái túi này đắt.' },
        {
          ja: '{今日|きょう}は{寒|さむ}くないです。',
          meaning: 'Hôm nay trời không lạnh.'
        },
        {
          ja: 'あの{店|みせ}は{有|ゆう}{名|めい}じゃありません。',
          meaning: 'Cửa hàng kia không nổi tiếng.'
        },
        {
          ja: 'その{映|えい}{画|が}はおもしろいですか？',
          meaning: 'Bộ phim đó có hay không?'
        },
        {
          ja: 'いいえ、あまりおもしろくないです。',
          meaning: 'Không, không hay lắm. (trả lời câu "Bộ phim đó có hay không?")'
        }
      ],
      clozes: [
        {
          before: 'この{本|ほん}は',
          answer: 'おもしろくないです',
          after: '。',
          distractors: ['おもしろいです', 'おもしろじゃありません', 'おもしろいじゃありません'],
          meaning: 'Quyển sách này không hay.'
        },
        {
          before: 'あそこは',
          answer: '{静|しず}かじゃありません',
          after: '。',
          distractors: ['{静|しず}かです', '{静|しず}かくないです', '{静|しず}かなじゃありません'],
          meaning: 'Chỗ kia không yên tĩnh.'
        },
        {
          before: '「{大|おお}{阪|さか}はにぎやかですか？」「はい、',
          answer: 'にぎやかです',
          after: '。」',
          distractors: ['にぎやかいです', 'にぎやかなです', 'にぎやかじゃありません'],
          meaning: 'Osaka có náo nhiệt không? - Có, náo nhiệt.'
        }
      ],
      title: 'Tính từ làm vị ngữ',
      explanation:
        'Tính từ い giữ い trước です, tính từ な bỏ な trước です. Phủ định: tính từ な bỏ な rồi thêm じゃ ありません (văn viết, trang trọng: では ありません), tính từ い bỏ い cuối rồi thêm くないです (いい → よくないです). きれい và {有|ゆう}{名|めい} có âm い ở cuối nhưng là tính từ な: きれいじゃ ありません, きれいな {花|はな}.',
      examples: [
        { ja: '{富|ふ}{士|じ}{山|さん}は{高|たか}いです。', meaning: 'Núi Phú Sĩ cao.' },
        {
          ja: 'ワット{先|せん}{生|せい}は{親|しん}{切|せつ}です。',
          meaning: 'Thầy Watt tốt bụng.'
        },
        { ja: 'あそこは{静|しず}かじゃありません。', meaning: 'Chỗ kia không yên tĩnh.' },
        {
          ja: 'この{本|ほん}はおもしろくないです。',
          meaning: 'Quyển sách này không hay.'
        }
      ],
      answers: {
        explanation:
          'Thêm か để hỏi. Trả lời bằng chính tính từ: はい、～です hoặc いいえ、～じゃ ありません / ～くないです, không dùng そうです hay ちがいます.',
        examples: [
          {
            ja: '{大|おお}{阪|さか}はにぎやかですか？',
            meaning: 'Osaka có náo nhiệt không?',

            dialogueGroup: 'qa-8-1-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'はい、にぎやかです。',
            meaning: 'Có, náo nhiệt.',
            dialogueGroup: 'qa-8-1-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: '{東|とう}{京|きょう}は{静|しず}かですか？',
            meaning: 'Tokyo có yên tĩnh không?',

            dialogueGroup: 'qa-8-1-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'いいえ、{静|しず}かじゃありません。',
            meaning: 'Không, không yên tĩnh.',

            dialogueGroup: 'qa-8-1-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'い-adj N / な-adj[な] N',
      flashcardSentences: [
        {
          ja: '{京|きょう}{都|と}は{古|ふる}い{町|まち}です。',
          meaning: 'Kyoto là một thành phố cổ.'
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}は{有|ゆう}{名|めい}な{山|やま}です。',
          meaning: 'Núi Phú Sĩ là ngọn núi nổi tiếng.'
        }
      ],
      clozes: [
        {
          before: '{桜|さくら}はきれい',
          answer: 'な',
          after: '{花|はな}です。',
          distractors: ['の', 'い', 'で'],
          meaning: 'Hoa anh đào là loài hoa đẹp.'
        },
        {
          before: '{富|ふ}{士|じ}{山|さん}は',
          answer: '{高|たか}い',
          after: '{山|やま}です。',
          distractors: ['{高|たか}いな', '{高|たか}な', '{高|たか}くない'],
          meaning: 'Núi Phú Sĩ là ngọn núi cao.'
        },
        {
          before: 'ワット{先|せん}{生|せい}は',
          answer: '{親|しん}{切|せつ}な',
          after: '{先|せん}{生|せい}です。',
          distractors: ['{親|しん}{切|せつ}', '{親|しん}{切|せつ}の', '{親|しん}{切|せつ}い'],
          meaning: 'Thầy Watt là thầy giáo tốt bụng.'
        }
      ],
      title: 'Tính từ đứng trước danh từ',
      explanation:
        'Đặt tính từ ngay trước danh từ. Tính từ な giữ な, tính từ い giữ い, không thêm trợ từ.',
      examples: [
        {
          ja: '{桜|さくら}はきれいな{花|はな}です。',
          meaning: 'Hoa anh đào là loài hoa đẹp.'
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}は{高|たか}い{山|やま}です。',
          meaning: 'Núi Phú Sĩ là ngọn núi cao.'
        },
        {
          ja: 'きのう、おもしろい{映|えい}{画|が}を{見|み}ました。',
          meaning: 'Hôm qua tôi xem một bộ phim hay.'
        },
        {
          ja: 'ワット{先|せん}{生|せい}は{親|しん}{切|せつ}な{先|せん}{生|せい}です。',
          meaning: 'Thầy Watt là thầy giáo tốt bụng.'
        }
      ]
    },
    {
      pattern: 'A が、 B',
      flashcardSentences: [
        {
          ja: 'この{部|へ}{屋|や}は{小|ちい}さいですが、きれいです。',
          meaning: 'Phòng này nhỏ nhưng sạch.'
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}の{食|た}べ{物|もの}はおいしいです',
          answer: 'が',
          after: '、{高|たか}いです。',
          distractors: ['から', 'と', 'も'],
          meaning: 'Đồ ăn Nhật ngon nhưng đắt.'
        },
        {
          before: '{寮|りょう}は{古|ふる}いです',
          answer: 'が',
          after: '、{便|べん}{利|り}です。',
          distractors: ['から', 'と', 'も'],
          meaning: 'Kí túc xá cũ nhưng tiện lợi.'
        },
        {
          before: '{仕|し}{事|ごと}は{忙|いそが}しいです',
          answer: 'が',
          after: '、おもしろいです。',
          distractors: ['から', 'と', 'も'],
          meaning: 'Công việc bận nhưng thú vị.'
        }
      ],
      title: 'Tương phản với が',
      explanation:
        'が nối hai câu có ý trái nhau, nghĩa là "nhưng": một vế nêu điểm tốt, vế kia nêu điểm không tốt. が này đứng sau cả một câu (sau です, ます). Còn が ở bài 9 đứng ngay sau danh từ, là một trợ từ khác.',
      examples: [
        {
          ja: '{日|に}{本|ほん}の{食|た}べ{物|もの}はおいしいですが、{高|たか}いです。',
          meaning: 'Đồ ăn Nhật ngon nhưng đắt.'
        },
        {
          ja: '{寮|りょう}は{古|ふる}いですが、{便|べん}{利|り}です。',
          meaning: 'Kí túc xá cũ nhưng tiện lợi.'
        }
      ]
    },
    {
      pattern: 'とても / あまり',
      flashcardSentences: [
        {
          ja: 'この{本|ほん}はあまりおもしろくないです。',
          meaning: 'Cuốn sách này không thú vị lắm.'
        },
        {
          ja: 'この{本|ほん}はとてもおもしろいです。',
          meaning: 'Cuốn sách này rất thú vị.'
        }
      ],
      clozes: [
        {
          before: '{北|ペ}{京|キン}は',
          answer: 'とても',
          after: '{寒|さむ}いです。',
          distractors: ['あまり', 'ちょっと', 'いつも'],
          meaning: 'Bắc Kinh rất lạnh.'
        },
        {
          before: '{上|シャン}{海|ハイ}は',
          answer: 'あまり',
          after: '{寒|さむ}くないです。',
          distractors: ['とても', 'ちょっと', 'いつも'],
          meaning: 'Thượng Hải không lạnh lắm.'
        },
        {
          before: 'この{町|まち}はあまり',
          answer: 'にぎやかじゃありません',
          after: '。',
          distractors: ['にぎやかです', 'にぎやかくないです', 'にぎやかなじゃありません'],
          meaning: 'Thị trấn này không náo nhiệt lắm.'
        }
      ],
      title: 'Mức độ: とても và あまり',
      explanation:
        'Cả hai đứng trước tính từ. とても nghĩa "rất" trong câu khẳng định. あまり nghĩa "không ~ lắm" và phải đi với vị ngữ phủ định.',
      examples: [
        {
          ja: '{北|ペ}{京|キン}はとても{寒|さむ}いです。',
          meaning: 'Bắc Kinh rất lạnh.'
        },
        {
          ja: 'これはとても{有|ゆう}{名|めい}な{映|えい}{画|が}です。',
          meaning: 'Đây là bộ phim rất nổi tiếng.'
        },
        {
          ja: '{上|シャン}{海|ハイ}はあまり{寒|さむ}くないです。',
          meaning: 'Thượng Hải không lạnh lắm.'
        },
        {
          ja: 'さくら{大|だい}{学|がく}はあまり{有|ゆう}{名|めい}な{大|だい}{学|がく}じゃありません。',
          meaning: 'Trường Đại học Sakura không phải trường nổi tiếng lắm.'
        }
      ]
    },
    {
      pattern: 'N は どう ですか',
      flashcardSentences: [
        {
          ja: '{新|あたら}しいかばんはどうですか？',
          meaning: 'Cái túi mới thế nào? (hỏi thân thiện, không quá trang trọng)'
        },
        {
          ja: 'とても{便|べん}{利|り}です。',
          meaning: 'Rất tiện lợi. (trả lời câu "Cái túi mới thế nào?")'
        }
      ],
      clozes: [
        {
          before: 'お{仕|し}{事|ごと}は',
          answer: 'どう',
          after: 'ですか？',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: 'Công việc thế nào?'
        },
        {
          before: '{日|に}{本|ほん}の{生|せい}{活|かつ}は',
          answer: 'どう',
          after: 'ですか？',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: 'Cuộc sống ở Nhật thế nào?'
        },
        {
          before: '{寮|りょう}は',
          answer: 'どう',
          after: 'ですか？',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: 'Kí túc xá thế nào?'
        }
      ],
      title: 'Hỏi thế nào (どう)',
      explanation:
        'どう hỏi cảm nhận hoặc ý kiến về điều đã trải nghiệm, nơi đã đến, hoặc người đã gặp. いかがですか là cách nói lịch sự của どうですか ("thế nào?"). Khi đưa đồ ăn thức uống hoặc rủ ai, chính câu này trở thành lời mời ("... nhé?"): もう {一|いっ}{杯|ぱい} いかがですか. Muốn từ chối đồ ăn thức uống thì đáp いいえ、けっこうです (đủ rồi). Từ chối lời rủ thì nói ちょっと…… (bài 6).',
      examples: [],
      answers: {
        explanation:
          'Trả lời bằng tính từ hoặc câu ngắn. そうですね có thể dùng để suy nghĩ trước khi trả lời ("ừm..."), khác với bài 5, nơi そうですね là đồng ý.',
        examples: [
          {
            ja: 'お{仕|し}{事|ごと}はどうですか？',
            meaning: 'Công việc thế nào?',

            dialogueGroup: 'qa-8-5-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'そうですね。{忙|いそが}しいですが、おもしろいです。',
            meaning: 'Ừm... Bận rộn nhưng thú vị.',

            dialogueGroup: 'qa-8-5-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{日|に}{本|ほん}の{生|せい}{活|かつ}はどうですか？',
            meaning: 'Cuộc sống ở Nhật thế nào?',

            dialogueGroup: 'qa-8-5-2',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: '{楽|たの}しいです。',
            meaning: 'Vui ạ.',

            dialogueGroup: 'qa-8-5-2',
            speaker: { name: 'マリア', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N1 は どんな N2 ですか',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}はどんな{町|まち}ですか？',
          meaning: 'Tokyo là thành phố như thế nào?'
        },
        {
          ja: 'にぎやかな{町|まち}です。',
          meaning: 'Là một thành phố náo nhiệt. (trả lời câu "Tokyo là thành phố như thế nào?")'
        }
      ],
      clozes: [
        {
          before: '{奈|な}{良|ら}は',
          answer: 'どんな',
          after: '{町|まち}ですか？',
          distractors: ['どう', 'どれ', 'どの'],
          meaning: 'Nara là thành phố như thế nào?'
        },
        {
          before: 'ワット{先|せん}{生|せい}は',
          answer: 'どんな',
          after: '{先|せん}{生|せい}ですか？',
          distractors: ['どう', 'どれ', 'どの'],
          meaning: 'Thầy Watt là thầy giáo như thế nào?'
        },
        {
          before: '「{奈|な}{良|ら}はどんな{町|まち}ですか？」「',
          answer: '{古|ふる}い',
          after: '{町|まち}です。」',
          distractors: ['{古|ふる}いな', '{古|ふる}な', '{古|ふる}くない'],
          meaning: 'Nara là thành phố như thế nào? - Là một thành phố cổ.'
        }
      ],
      title: 'Như thế nào (どんな)',
      explanation:
        'どんな hỏi người, nơi chốn hoặc đồ vật như thế nào (tính chất, trạng thái). Nó đứng ngay trước danh từ.',
      examples: [],
      answers: {
        examples: [
          {
            ja: '{奈|な}{良|ら}はどんな{町|まち}ですか？',
            meaning: 'Nara là thành phố như thế nào?',

            dialogueGroup: 'qa-8-6-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{古|ふる}い{町|まち}です。',
            meaning: 'Là một thành phố cổ.',

            dialogueGroup: 'qa-8-6-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'さくら{大|だい}{学|がく}はどんな{大|だい}{学|がく}ですか？',
            meaning: 'Trường Đại học Sakura là trường như thế nào?',

            dialogueGroup: 'qa-8-6-2',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'きれいな{大|だい}{学|がく}です。',
            meaning: 'Là một trường đại học đẹp.',

            dialogueGroup: 'qa-8-6-2',
            speaker: { name: 'リン', gender: 'female' }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: 'Từ thêm trong bài',
      includeInQuiz: false,
      items: [
        {
          word: '{冬|ふゆ}',
          partOfSpeech: 'noun',
          meaning: 'mùa đông (tháng 12-2)'
        },
        {
          word: 'シャンハイ',
          partOfSpeech: 'noun',
          meaning: 'Shanghai - Thượng Hải'
        },
        {
          word: '{金|きん}{閣|かく}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: 'Chùa Kinkaku (Chùa Vàng)'
        },
        {
          word: '{奈|な}{良|ら}{公|こう}{園|えん}',
          partOfSpeech: 'noun',
          meaning: 'Công viên Nara'
        },
        {
          word: '{富|ふ}{士|じ}{山|さん}',
          partOfSpeech: 'noun',
          meaning: 'Núi Phú Sĩ'
        }
      ]
    }
  ]
};
