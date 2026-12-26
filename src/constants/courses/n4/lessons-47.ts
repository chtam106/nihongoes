import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 47 (hearsay そうです, 〜ようです, 〜がします). */
export const n4Lesson47: Lesson = {
  id: 'lesson-47',
  number: 47,
  title: 'Nghe nói ngày mai tuyết rơi',
  focus:
    'Truyền đạt tin nghe được với thể thường + そうです, suy đoán từ dấu hiệu với 〜ようです, và mô tả giác quan với 〜がします.',
  vocab: [
    {
      word: '{吹|ふ}きます',
      partOfSpeech: 'verb',
      meaning: 'thổi [gió ~]'
    },
    {
      word: '{燃|も}えます',
      partOfSpeech: 'verb',
      meaning: 'cháy [rác ~]'
    },
    {
      word: '{亡|な}くなります',
      partOfSpeech: 'verb',
      meaning: 'qua đời (cách nói tránh của 死にます)'
    },
    {
      word: '{集|あつ}まります',
      partOfSpeech: 'verb',
      meaning: 'tập trung [người ~]'
    },
    {
      word: '{別|わか}れます',
      partOfSpeech: 'verb',
      meaning: 'chia tay [người ~]'
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: 'có [tiếng/âm thanh/vị/mùi ~]'
    },
    {
      word: '{厳|きび}しい',
      partOfSpeech: 'adjective',
      meaning: 'nghiêm khắc'
    },
    {
      word: 'ひどい',
      partOfSpeech: 'adjective',
      meaning: 'khủng khiếp, tệ'
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: 'sợ, đáng sợ'
    },
    {
      word: '{実|じっ}{験|けん}',
      partOfSpeech: 'noun',
      meaning: 'thực nghiệm'
    },
    {
      word: 'データ',
      partOfSpeech: 'noun',
      meaning: 'data - dữ liệu'
    },
    {
      word: '{人|じん}{口|こう}',
      partOfSpeech: 'noun',
      meaning: 'dân số'
    },
    {
      word: 'におい',
      partOfSpeech: 'noun',
      meaning: 'mùi'
    },
    {
      word: '{科|か}{学|がく}',
      partOfSpeech: 'noun',
      meaning: 'khoa học'
    },
    {
      word: '{医|い}{学|がく}',
      partOfSpeech: 'noun',
      meaning: 'y học'
    },
    {
      word: '{文|ぶん}{学|がく}',
      partOfSpeech: 'noun',
      meaning: 'văn học'
    },
    {
      word: 'パトカー',
      partOfSpeech: 'noun',
      meaning: 'patrol car - xe tuần tra cảnh sát'
    },
    {
      word: '{救|きゅう}{急|きゅう}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: 'xe cấp cứu'
    },
    {
      word: '{賛|さん}{成|せい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'tán thành'
    },
    {
      word: '{反|はん}{対|たい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'phản đối'
    },
    {
      word: '{大|だい}{統|とう}{領|りょう}',
      partOfSpeech: 'noun',
      meaning: 'tổng thống'
    },
    {
      word: '～に よると',
      partOfSpeech: 'expression',
      meaning: 'theo ~ (nguồn thông tin)'
    },
    {
      word: '{婚|こん}{約|やく}します',
      partOfSpeech: 'verb',
      meaning: 'đính hôn, ăn hỏi'
    },
    {
      word: 'どうも',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'expression',
      meaning: 'có vẻ như (khi suy đoán)'
    },
    {
      word: '{恋|こい}{人|びと}',
      partOfSpeech: 'noun',
      meaning: 'người yêu'
    },
    {
      word: '{相|あい}{手|て}',
      partOfSpeech: 'noun',
      meaning: 'đối phương, hôn phu/hôn thê'
    },
    {
      word: '{知|し}り{合|あ}います',
      partOfSpeech: 'verb',
      meaning: 'quen biết'
    },
    {
      word: '{化|け}{粧|しょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'trang điểm (～を します: trang điểm)'
    },
    {
      word: '{世|せ}{話|わ}を します',
      partOfSpeech: 'verb',
      meaning: 'chăm sóc'
    },
    {
      word: '{女|じょ}{性|せい}',
      partOfSpeech: 'noun',
      meaning: 'phụ nữ, nữ'
    },
    {
      word: '{男|だん}{性|せい}',
      partOfSpeech: 'noun',
      meaning: 'nam giới, nam'
    },
    {
      word: '{長|なが}{生|い}き',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'sống thọ (～します: sống lâu)'
    },
    {
      word: '{理|り}{由|ゆう}',
      partOfSpeech: 'noun',
      meaning: 'lý do'
    },
    {
      word: '{関|かん}{係|けい}',
      partOfSpeech: 'noun',
      meaning: 'quan hệ'
    }
  ],
  phrases: [
    {
      word: 'どうも {恋|こい}{人|びと}が できた ようです。',
      partOfSpeech: 'expression',
      meaning: 'Có vẻ như chị ấy mới có người yêu.'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson47-engagement',
      title: 'Nghe nói chị ấy đính hôn',
      speakers: [
        { id: 'watanabe', name: '渡辺', gender: 'female' },
        { id: 'takahashi', name: '高橋', gender: 'male' },
        { id: 'hayashi', name: '林', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'watanabe',
          ja: '{失|しつ}{礼|れい}します。{先|さき}に {帰|かえ}ります。',
          meaning: 'Xin phép, tôi về trước.'
        },
        {
          speakerId: 'takahashi',
          ja: 'あ、{渡|わた}{辺|なべ}さん、ちょっと {待|ま}って。{私|わたし}も {帰|かえ}ります。',
          meaning: 'A, chị Watanabe, đợi một chút. Tôi cũng về luôn.'
        },
        {
          speakerId: 'watanabe',
          ja: 'すみません。{急|いそ}いで いるんです。',
          meaning: 'Xin lỗi, tôi rất vội.'
        },
        {
          speakerId: 'takahashi',
          ja: '{渡|わた}{辺|なべ}さん、{最|さい}{近|きん} {早|はや}く {帰|かえ}りますね。どうも {恋|こい}{人|びと}が できた ようです。',
          meaning: 'Chị Watanabe dạo này về sớm nhỉ. Có vẻ như chị ấy mới có người yêu.'
        },
        {
          speakerId: 'hayashi',
          ja: 'えっ、{知|し}らないんですか。{最|さい}{近|きん} {婚|こん}{約|やく}した そうですよ。',
          meaning: 'Ô, anh không biết à. Gần đây nghe nói chị ấy mới đính hôn đấy.'
        },
        {
          speakerId: 'takahashi',
          ja: '{本|ほん}{当|とう}ですか。{相|あい}{手|て}は だれですか。',
          meaning: 'Thế à? Ai là đối phương?'
        },
        {
          speakerId: 'hayashi',
          ja: 'IMCの {鈴|すず}{木|き}さんです。ワットさんの {結|けっ}{婚|こん}{式|しき}で {知|し}り{合|あ}った そうです。',
          meaning: 'Là anh Suzuki ở công ty IMC. Nghe nói họ quen nhau trong đám cưới anh Watt.'
        },
        {
          speakerId: 'takahashi',
          ja: 'そうですか。',
          meaning: 'Thế à.'
        },
        {
          speakerId: 'hayashi',
          ja: '{高|たか}{橋|はし}さん、あなたは どうですか。',
          meaning: 'Anh Takahashi, thế còn anh thì thế nào?'
        },
        {
          speakerId: 'takahashi',
          ja: '{私|わたし}ですか。{私|わたし}に とって {仕|し}{事|ごと}が {恋|こい}{人|びと}です。',
          meaning: 'Tôi ấy à? Đối với tôi thì công việc là người yêu.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} そうです',
      flashcardSentences: [
        {
          ja: 'ニュースに よると、あした {台|たい}{風|ふう}が {来|く}る そうです。',
          meaning: 'Theo tin tức thì ngày mai có bão.'
        }
      ],

      clozes: [
        {
          before: '{天|てん}{気|き}{予|よ}{報|ほう}に よると、あした ',
          answer: '{寒|さむ}くなる',
          after: ' そうです。',
          distractors: ['{寒|さむ}くなり', '{寒|さむ}くなります', '{寒|さむ}くなって'],
          meaning: 'Theo dự báo thời tiết thì nghe nói ngày mai trời trở lạnh.'
        },
        {
          before: '{渡|わた}{辺|なべ}さんは {最|さい}{近|きん} {婚|こん}{約|やく}',
          answer: 'した',
          after: ' そうです。',
          distractors: ['し', 'する', 'して'],
          meaning: 'Nghe nói chị Watanabe mới đính hôn. (nghe người khác kể)'
        },
        {
          before: 'あの {店|みせ}の ケーキは とても {有|ゆう}{名|めい}',
          answer: 'だ',
          after: ' そうです。',
          distractors: ['な', 'です', 'の'],
          meaning: 'Nghe nói bánh của tiệm kia rất nổi tiếng. (nghe người khác kể)'
        }
      ],
      title: 'Nghe nói ~ (そうです truyền tin)',
      explanation:
        'Thể thường + そうです truyền lại tin nghe hoặc đọc được, không phải tả vẻ ngoài (đó là 〜そうです sau gốc ます ở Bài 43). Câu phủ định giữ nguyên ない.',
      examples: [
        {
          ja: '{天|てん}{気|き}{予|よ}{報|ほう}によると、あした {寒|さむ}くなる そうです。',
          meaning: 'Theo dự báo thời tiết thì ngày mai trời trở lạnh.'
        },
        {
          ja: '{新|しん}{聞|ぶん}で {読|よ}みましたが、1{月|がつ}に スピーチ{大|たい}{会|かい}が ある そうです。',
          meaning: 'Tôi đọc báo thấy nói tháng 1 sẽ có cuộc thi hùng biện.'
        },
        {
          ja: '{渡|わた}{辺|なべ}さんは {最|さい}{近|きん} {婚|こん}{約|やく}した そうです。',
          meaning: 'Nghe nói gần đây chị Watanabe đính hôn.'
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} ようです',
      flashcardSentences: [
        {
          ja: '{外|そと}は {雨|あめ}が {降|ふ}って いる ようです。',
          meaning: 'Hình như bên ngoài đang mưa. (phán đoán dựa trên những gì thấy, nghe)'
        }
      ],

      clozes: [
        {
          before: '{隣|となり}の {部|へ}{屋|や}に {人|ひと}が いる ',
          answer: 'ようです',
          after: '。',
          distractors: ['そうです', 'ばかりです', 'ところです'],
          meaning: 'Hình như có người ở phòng bên cạnh. (đoán từ tiếng động)'
        },
        {
          before: '{人|ひと}が たくさん {集|あつ}まっている から、{事|じ}{故|こ}',
          answer: 'が',
          after: ' あった ようです。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Nhiều người tụ tập nên hình như đã có tai nạn.'
        },
        {
          before: '{田|た}{中|なか}さんは きょう {休|やす}み',
          answer: 'の',
          after: ' ようです。',
          distractors: ['な', 'だ', 'に'],
          meaning: 'Hình như hôm nay anh Tanaka nghỉ.'
        }
      ],
      title: 'Hình như ~ (〜ようです)',
      explanation:
        'Thể thường + ようです: hình như, có vẻ như. Khác với そうです (nghe nói), ようです dựa vào điều chính mình thấy hoặc cảm nhận.',
      examples: [
        {
          ja: '{隣|となり}の {部|へ}{屋|や}に {人|ひと}が いる ようです。',
          meaning: 'Hình như ở phòng bên cạnh có ai đó.'
        },
        {
          ja: 'どうも {恋|こい}{人|びと}が できた ようです。',
          meaning: 'Có vẻ như chị ấy mới có người yêu.'
        },
        {
          ja: '{人|ひと}が たくさん {集|あつ}まっている から、{事|じ}{故|こ}が あった ようです。',
          meaning: 'Đông người tập trung nên hình như có tai nạn.'
        }
      ]
    },
    {
      pattern: 'N が します',
      flashcardSentences: [
        {
          ja: '{台|だい}{所|どころ}から いい においが します。',
          meaning: 'Từ bếp tỏa ra mùi thơm.'
        }
      ],
      clozes: [
        {
          before: '{隣|となり}の {部|へ}{屋|や}から ピアノの {音|おと}',
          answer: 'が',
          after: ' しますね。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.'
        },
        {
          before: 'いい {花|はな}の においが ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'できます', 'つきます'],
          meaning: 'Có mùi hoa thơm.'
        },
        {
          before: 'この スープは {少|すこ}し {辛|から}い {味|あじ}が ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'できます', 'つきます'],
          meaning: 'Món súp này có vị hơi cay.'
        }
      ],
      title: 'Có mùi/tiếng/vị ~ (〜がします)',
      explanation:
        'N が します mô tả điều cảm nhận bằng giác quan: {音|おと}/{声|こえ}/{味|あじ}/におい/{感|かん}じ が します.',

      examples: [
        {
          ja: '{隣|となり}の {部|へ}{屋|や}から ピアノの {音|おと}が しますね。',
          meaning: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.'
        },
        { ja: 'いい {花|はな}の においが します。', meaning: 'Có mùi hoa thơm.' },
        {
          ja: 'この スープは {少|すこ}し {辛|から}い {味|あじ}が します。',
          meaning: 'Súp này có vị hơi cay.'
        }
      ]
    }
  ]
};
