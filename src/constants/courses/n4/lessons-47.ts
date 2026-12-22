import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 47 (hearsay そうです, 〜ようです, 〜がします). */
export const n4Lesson47: Lesson = {
  id: 'lesson-47',
  number: 47,
  title: {
    en: 'I heard it will snow tomorrow',
    vi: 'Nghe nói ngày mai tuyết rơi'
  },
  focus: {
    en: 'Report what you heard with plain form + そうです, infer from evidence with 〜ようです, and describe senses with 〜がします.',
    vi: 'Truyền đạt tin nghe được với thể thường + そうです, suy đoán từ dấu hiệu với 〜ようです, và mô tả giác quan với 〜がします.'
  },
  vocab: [
    {
      word: '{吹|ふ}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to blow [風が～: wind]', vi: 'thổi [gió ~]' }
    },
    {
      word: '{燃|も}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to burn [ごみが～: garbage]', vi: 'cháy [rác ~]' }
    },
    {
      word: '{亡|な}くなります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to pass away (euphemism for 死にます)',
        vi: 'qua đời (cách nói tránh của 死にます)'
      }
    },
    {
      word: '{集|あつ}まります',
      partOfSpeech: 'verb',
      meaning: { en: 'to gather [人が～: people]', vi: 'tập trung [người ~]' }
    },
    {
      word: '{別|わか}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to part, to separate [人が～: people]', vi: 'chia tay [người ~]' }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be sensed [音/声/味/においが～: sound/voice/taste/smell]',
        vi: 'có [tiếng/âm thanh/vị/mùi ~]'
      }
    },
    {
      word: '{厳|きび}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'strict, severe', vi: 'nghiêm khắc' }
    },
    {
      word: 'ひどい',
      partOfSpeech: 'adjective',
      meaning: { en: 'terrible, awful', vi: 'khủng khiếp, tệ' }
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'scary, frightening', vi: 'sợ, đáng sợ' }
    },
    {
      word: '{実|じっ}{験|けん}',
      partOfSpeech: 'noun',
      meaning: { en: 'experiment', vi: 'thực nghiệm' }
    },
    {
      word: 'データ',
      partOfSpeech: 'noun',
      meaning: { en: 'data', vi: 'data - dữ liệu' }
    },
    {
      word: '{人|じん}{口|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'population', vi: 'dân số' }
    },
    {
      word: 'におい',
      partOfSpeech: 'noun',
      meaning: { en: 'smell, odor', vi: 'mùi' }
    },
    {
      word: '{科|か}{学|がく}',
      partOfSpeech: 'noun',
      meaning: { en: 'science', vi: 'khoa học' }
    },
    {
      word: '{医|い}{学|がく}',
      partOfSpeech: 'noun',
      meaning: { en: 'medical science', vi: 'y học' }
    },
    {
      word: '{文|ぶん}{学|がく}',
      partOfSpeech: 'noun',
      meaning: { en: 'literature', vi: 'văn học' }
    },
    {
      word: 'パトカー',
      partOfSpeech: 'noun',
      meaning: { en: 'patrol car', vi: 'patrol car - xe tuần tra cảnh sát' }
    },
    {
      word: '{救|きゅう}{急|きゅう}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'ambulance', vi: 'xe cấp cứu' }
    },
    {
      word: '{賛|さん}{成|せい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'agreement, approval', vi: 'tán thành' }
    },
    {
      word: '{反|はん}{対|たい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'opposition, objection', vi: 'phản đối' }
    },
    {
      word: '{大|だい}{統|とう}{領|りょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'president (of a country)', vi: 'tổng thống' }
    },
    {
      word: '～に よると',
      partOfSpeech: 'expression',
      meaning: {
        en: 'according to ~ (information source)',
        vi: 'theo ~ (nguồn thông tin)'
      }
    },
    {
      word: '{婚|こん}{約|やく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to get engaged', vi: 'đính hôn, ăn hỏi' }
    },
    {
      word: 'どうも',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: {
        en: 'apparently, it seems (conjecture)',
        vi: 'có vẻ như (khi suy đoán)'
      }
    },
    {
      word: '{恋|こい}{人|びと}',
      partOfSpeech: 'noun',
      meaning: { en: 'lover, sweetheart', vi: 'người yêu' }
    },
    {
      word: '{相|あい}{手|て}',
      partOfSpeech: 'noun',
      meaning: { en: 'partner, the other person', vi: 'đối phương, hôn phu/hôn thê' }
    },
    {
      word: '{知|し}り{合|あ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to get acquainted', vi: 'quen biết' }
    },
    {
      word: '{化|け}{粧|しょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'makeup (～を します: to put on makeup)',
        vi: 'trang điểm (～を します: trang điểm)'
      }
    },
    {
      word: '{世|せ}{話|わ}を します',
      partOfSpeech: 'verb',
      meaning: { en: 'to take care of', vi: 'chăm sóc' }
    },
    {
      word: '{女|じょ}{性|せい}',
      partOfSpeech: 'noun',
      meaning: { en: 'woman, female', vi: 'phụ nữ, nữ' }
    },
    {
      word: '{男|だん}{性|せい}',
      partOfSpeech: 'noun',
      meaning: { en: 'man, male', vi: 'nam giới, nam' }
    },
    {
      word: '{長|なが}{生|い}き',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'long life (～します: to live long)', vi: 'sống thọ (～します: sống lâu)' }
    },
    {
      word: '{理|り}{由|ゆう}',
      partOfSpeech: 'noun',
      meaning: { en: 'reason', vi: 'lý do' }
    },
    {
      word: '{関|かん}{係|けい}',
      partOfSpeech: 'noun',
      meaning: { en: 'relation, connection', vi: 'quan hệ' }
    }
  ],
  phrases: [
    {
      word: '～によると',
      partOfSpeech: 'expression',
      meaning: { en: 'According to ~', vi: 'Theo ~' }
    },
    {
      word: 'どうも {恋|こい}{人|びと}が できた ようです。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'It seems she has gotten a boyfriend.',
        vi: 'Có vẻ như chị ấy mới có người yêu.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson47-engagement',
      title: { en: 'I hear she got engaged', vi: 'Nghe nói chị ấy đính hôn' },
      speakers: [
        { id: 'watanabe', name: '渡辺', gender: 'female' },
        { id: 'takahashi', name: '高橋', gender: 'male' },
        { id: 'hayashi', name: '林', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'watanabe',
          ja: '{失|しつ}{礼|れい}します。{先|さき}に {帰|かえ}ります。',
          meaning: { en: 'Excuse me. I am leaving first.', vi: 'Xin phép, tôi về trước.' }
        },
        {
          speakerId: 'takahashi',
          ja: 'あ、{渡|わた}{辺|なべ}さん、ちょっと {待|ま}って。{私|わたし}も {帰|かえ}ります。',
          meaning: {
            en: 'Oh, Ms. Watanabe, wait a moment. I am leaving too.',
            vi: 'A, chị Watanabe, đợi một chút. Tôi cũng về luôn.'
          }
        },
        {
          speakerId: 'watanabe',
          ja: 'すみません。{急|いそ}いで いるんです。',
          meaning: { en: 'Sorry. I am in a hurry.', vi: 'Xin lỗi, tôi rất vội.' }
        },
        {
          speakerId: 'takahashi',
          ja: '{渡|わた}{辺|なべ}さん、{最|さい}{近|きん} {早|はや}く {帰|かえ}りますね。どうも {恋|こい}{人|びと}が できた ようです。',
          meaning: {
            en: 'Ms. Watanabe, you have been leaving early lately. It seems you got a boyfriend.',
            vi: 'Chị Watanabe dạo này về sớm nhỉ. Có vẻ như chị ấy mới có người yêu.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'えっ、{知|し}らないんですか。{最|さい}{近|きん} {婚|こん}{約|やく}した そうですよ。',
          meaning: {
            en: 'What, you did not know? I hear she got engaged recently.',
            vi: 'Ô, anh không biết à. Gần đây nghe nói chị ấy mới đính hôn đấy.'
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{本|ほん}{当|とう}ですか。{相|あい}{手|て}は だれですか。',
          meaning: { en: 'Really? Who is her partner?', vi: 'Thế à? Ai là đối phương?' }
        },
        {
          speakerId: 'hayashi',
          ja: 'IMCの {鈴|すず}{木|き}さんです。ワットさんの {結|けっ}{婚|こん}{式|しき}で {知|し}り{合|あ}った そうです。',
          meaning: {
            en: "Mr. Suzuki from IMC. I hear they met at Mr. Watt's wedding.",
            vi: 'Là anh Suzuki ở công ty IMC. Nghe nói họ quen nhau trong đám cưới anh Watt.'
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'そうですか。',
          meaning: { en: 'I see.', vi: 'Thế à.' }
        },
        {
          speakerId: 'hayashi',
          ja: '{高|たか}{橋|はし}さん、あなたは どうですか。',
          meaning: {
            en: 'Mr. Takahashi, what about you?',
            vi: 'Anh Takahashi, thế còn anh thì thế nào?'
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{私|わたし}ですか。{私|わたし}に とって {仕|し}{事|ごと}が {恋|こい}{人|びと}です。',
          meaning: {
            en: 'Me? For me, work is my lover.',
            vi: 'Tôi ấy à? Đối với tôi thì công việc là người yêu.'
          }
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
          meaning: {
            en: 'According to the news, a typhoon is coming tomorrow.',
            vi: 'Theo tin tức thì ngày mai có bão.'
          }
        }
      ],

      clozes: [
        {
          before: '{天|てん}{気|き}{予|よ}{報|ほう}に よると、あした ',
          answer: '{寒|さむ}くなる',
          after: ' そうです。',
          distractors: ['{寒|さむ}くなり', '{寒|さむ}くなります', '{寒|さむ}くなって'],
          meaning: {
            en: 'According to the forecast, it will get cold tomorrow.',
            vi: 'Theo dự báo thời tiết thì nghe nói ngày mai trời trở lạnh.'
          }
        },
        {
          before: '{渡|わた}{辺|なべ}さんは {最|さい}{近|きん} {婚|こん}{約|やく}',
          answer: 'した',
          after: ' そうです。',
          distractors: ['し', 'する', 'して'],
          meaning: {
            en: 'I hear Ms. Watanabe recently got engaged. (heard from others)',
            vi: 'Nghe nói chị Watanabe mới đính hôn. (nghe người khác kể)'
          }
        },
        {
          before: 'あの {店|みせ}の ケーキは とても {有|ゆう}{名|めい}',
          answer: 'だ',
          after: ' そうです。',
          distractors: ['な', 'です', 'の'],
          meaning: {
            en: "I hear that shop's cakes are very famous. (heard from others)",
            vi: 'Nghe nói bánh của tiệm kia rất nổi tiếng. (nghe người khác kể)'
          }
        }
      ],
      highlights: ['そう'],
      title: { en: 'I hear that ~ (hearsay そうです)', vi: 'Nghe nói ~ (そうです truyền tin)' },
      explanation: {
        en: 'Plain form + そうです reports information you heard or read - NOT appearance (that is 〜そうです after masu-stem from Lesson 43). ない → なさそう is different; hearsay keeps ない.',
        vi: 'Thể thường + そうです truyền lại tin nghe hoặc đọc được, không phải tả vẻ ngoài (đó là 〜そうです sau gốc ます ở Bài 43). Câu phủ định giữ nguyên ない.'
      },
      examples: [
        {
          ja: '{天|てん}{気|き}{予|よ}{報|ほう}によると、あした {寒|さむ}くなる そうです。',
          meaning: {
            en: 'According to the weather forecast, it will get cold tomorrow.',
            vi: 'Theo dự báo thời tiết thì ngày mai trời trở lạnh.'
          }
        },
        {
          ja: '{新|しん}{聞|ぶん}で {読|よ}みましたが、1{月|がつ}に スピーチ{大|たい}{会|かい}が ある そうです。',
          meaning: {
            en: 'I read in the newspaper that there will be a speech contest in January.',
            vi: 'Tôi đọc báo thấy nói tháng 1 sẽ có cuộc thi hùng biện.'
          }
        },
        {
          ja: '{渡|わた}{辺|なべ}さんは {最|さい}{近|きん} {婚|こん}{約|やく}した そうです。',
          meaning: {
            en: 'I hear Ms. Watanabe got engaged recently.',
            vi: 'Nghe nói gần đây chị Watanabe đính hôn.'
          }
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} ようです',
      flashcardSentences: [
        {
          ja: '{外|そと}は {雨|あめ}が {降|ふ}って いる ようです。',
          meaning: {
            en: 'It seems to be raining outside. (a guess from what you see or hear)',
            vi: 'Hình như bên ngoài đang mưa. (phán đoán dựa trên những gì thấy, nghe)'
          }
        }
      ],

      clozes: [
        {
          before: '{隣|となり}の {部|へ}{屋|や}に {人|ひと}が いる ',
          answer: 'ようです',
          after: '。',
          distractors: ['そうです', 'ばかりです', 'ところです'],
          meaning: {
            en: 'There seems to be someone in the next room. (judging from the sounds)',
            vi: 'Hình như có người ở phòng bên cạnh. (đoán từ tiếng động)'
          }
        },
        {
          before: '{人|ひと}が たくさん {集|あつ}まっている から、{事|じ}{故|こ}',
          answer: 'が',
          after: ' あった ようです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            en: 'A lot of people have gathered, so there seems to have been an accident.',
            vi: 'Nhiều người tụ tập nên hình như đã có tai nạn.'
          }
        },
        {
          before: '{田|た}{中|なか}さんは きょう {休|やす}み',
          answer: 'の',
          after: ' ようです。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            en: 'It seems Mr. Tanaka is off today.',
            vi: 'Hình như hôm nay anh Tanaka nghỉ.'
          }
        }
      ],
      highlights: ['よう'],
      title: { en: 'It seems ~ (〜ようです)', vi: 'Hình như ~ (〜ようです)' },
      explanation: {
        en: 'Plain form + ようです expresses conjecture based on what you see or sense. It is stronger evidence than hearsay そうです.',
        vi: 'Thể thường + ようです: hình như, có vẻ như. Khác với そうです (nghe nói), ようです dựa vào điều chính mình thấy hoặc cảm nhận.'
      },
      examples: [
        {
          ja: '{隣|となり}の {部|へ}{屋|や}に {人|ひと}が いる ようです。',
          meaning: {
            en: 'It seems there is someone in the next room.',
            vi: 'Hình như ở phòng bên cạnh có ai đó.'
          }
        },
        {
          ja: 'どうも {恋|こい}{人|びと}が できた ようです。',
          meaning: {
            en: 'It seems she has gotten a boyfriend.',
            vi: 'Có vẻ như chị ấy mới có người yêu.'
          }
        },
        {
          ja: '{人|ひと}が たくさん {集|あつ}まっている から、{事|じ}{故|こ}が あった ようです。',
          meaning: {
            en: 'Many people are gathered, so it seems there was an accident.',
            vi: 'Đông người tập trung nên hình như có tai nạn.'
          }
        }
      ]
    },
    {
      pattern: 'N が します',
      flashcardSentences: [
        {
          ja: '{台|だい}{所|どころ}から いい においが します。',
          meaning: {
            en: "There's a nice smell coming from the kitchen.",
            vi: 'Từ bếp tỏa ra mùi thơm.'
          }
        }
      ],
      clozes: [
        {
          before: '{隣|となり}の {部|へ}{屋|や}から ピアノの {音|おと}',
          answer: 'が',
          after: ' しますね。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            en: 'I can hear a piano from the next room.',
            vi: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.'
          }
        },
        {
          before: 'いい {花|はな}の においが ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'できます', 'つきます'],
          meaning: { en: 'There is a nice smell of flowers.', vi: 'Có mùi hoa thơm.' }
        },
        {
          before: 'この スープは {少|すこ}し {辛|から}い {味|あじ}が ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'できます', 'つきます'],
          meaning: { en: 'This soup tastes a little spicy.', vi: 'Món súp này có vị hơi cay.' }
        }
      ],
      highlights: ['が', 'し'],
      title: { en: 'It smells/sounds/tastes ~ (〜がします)', vi: 'Có mùi/tiếng/vị ~ (〜がします)' },
      explanation: {
        en: 'N が します describes a sensory impression: {音|おと}/{声|こえ}/{味|あじ}/におい/{感|かん}じ が します. The noun names what you perceive.',
        vi: 'N が します mô tả điều cảm nhận bằng giác quan: {音|おと}/{声|こえ}/{味|あじ}/におい/{感|かん}じ が します.'
      },

      examples: [
        {
          ja: '{隣|となり}の {部|へ}{屋|や}から ピアノの {音|おと}が しますね。',
          meaning: {
            en: 'I can hear a piano from the next room.',
            vi: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.'
          }
        },
        {
          ja: 'いい {花|はな}の においが します。',
          meaning: { en: 'I smell nice flowers.', vi: 'Có mùi hoa thơm.' }
        },
        {
          ja: 'この スープは {少|すこ}し {辛|から}い {味|あじ}が します。',
          meaning: { en: 'This soup tastes a little spicy.', vi: 'Súp này có vị hơi cay.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson47-longlife',
      title: { en: 'Living a long life', vi: 'Sống lâu' },
      titleJa: '{長|なが}{生|い}き',

      lines: [
        {
          ja: 'ニュースに よると、{日|に}{本|ほん}は {世|せ}{界|かい}で いちばん {長|なが}{生|い}きの {国|くに}の {一|ひと}つだ そうです。',
          meaning: {
            en: 'According to the news, Japan is one of the countries where people live longest.',
            vi: 'Theo tin tức, Nhật Bản là một trong những nước có tuổi thọ cao nhất thế giới.'
          }
        },
        {
          ja: '{特|とく}に {女|じょ}{性|せい}は {男|だん}{性|せい}より {長|なが}く {生|い}きる そうです。',
          meaning: {
            en: 'Women in particular are said to live longer than men.',
            vi: 'Nghe nói đặc biệt phụ nữ sống lâu hơn nam giới.'
          }
        },
        {
          ja: '{理|り}{由|ゆう}は {食|しょく}{事|じ}や {生|せい}{活|かつ}の {習|しゅう}{慣|かん}に ある ようです。',
          meaning: {
            en: 'The reasons seem to lie in diet and daily habits.',
            vi: 'Lý do có vẻ nằm ở thói quen ăn uống và sinh hoạt.'
          }
        },
        {
          ja: '{例|たと}えば、{魚|さかな}や {野|や}{菜|さい}を よく {食|た}べる ことが {体|からだ}に いい そうです。',
          meaning: {
            en: 'For example, eating plenty of fish and vegetables is said to be good for you.',
            vi: 'Ví dụ, nghe nói ăn nhiều cá và rau rất tốt cho sức khỏe.'
          }
        },
        {
          ja: '{隣|となり}の おばあさんは 90{歳|さい}ですが、{毎|まい}{朝|あさ} {散|さん}{歩|ぽ}していて、とても {元|げん}{気|き}そうです。',
          meaning: {
            en: 'The old woman next door is 90, but she takes a walk every morning and looks very healthy.',
            vi: 'Bà cụ hàng xóm đã 90 tuổi nhưng sáng nào cũng đi dạo, trông rất khỏe.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Who is said to live longer, women or men?',
            vi: 'Nghe nói phụ nữ hay nam giới sống lâu hơn?'
          },
          ja: '{女|じょ}{性|せい}と {男|だん}{性|せい}と どちらが {長|なが}く {生|い}きる そうですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Women', vi: 'Phụ nữ' },
              ja: '{女|じょ}{性|せい}'
            },
            {
              id: 'b',
              label: { en: 'Men', vi: 'Nam giới' },
              ja: '{男|だん}{性|せい}'
            },
            {
              id: 'c',
              label: { en: 'The same', vi: 'Như nhau' },
              ja: '{同|おな}じ'
            },
            {
              id: 'd',
              label: { en: 'Unknown', vi: 'Không biết' },
              ja: 'わからない'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What is said to be good for your health?',
            vi: 'Nghe nói điều gì tốt cho sức khỏe?'
          },
          ja: '{体|からだ}に いい ことは {何|なん}だ そうですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Eating plenty of fish and vegetables', vi: 'Ăn nhiều cá và rau' },
              ja: '{魚|さかな}や {野|や}{菜|さい}を よく {食|た}べる こと'
            },
            {
              id: 'b',
              label: { en: 'Going to bed late every night', vi: 'Tối nào cũng ngủ muộn' },
              ja: '{毎|まい}{晩|ばん} {遅|おそ}く {寝|ね}る こと'
            },
            {
              id: 'c',
              label: { en: 'Eating only meat', vi: 'Chỉ ăn thịt' },
              ja: '{肉|にく}だけ {食|た}べる こと'
            },
            {
              id: 'd',
              label: { en: 'Not walking much', vi: 'Ít đi bộ' },
              ja: 'あまり {歩|ある}かない こと'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'Giongo and gitaigo', vi: 'Từ tượng thanh và tượng hình' },
      introTerm: {
        ja: '{擬|ぎ}{音|おん}{語|ご}・{擬|ぎ}{態|たい}{語|ご}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: 'ザーザー {降|ふ}る',

          meaning: { en: 'rain pouring hard', vi: '(mưa) lộp bộp, ào ào' }
        },
        {
          ja: 'ピューピュー {吹|ふ}く',

          meaning: { en: 'wind whistling', vi: '(gió) vù vù' }
        },
        {
          ja: 'ワンワン ほえる',
          meaning: { en: 'dog barking', vi: '(chó) gâu gâu' }
        },
        {
          ja: 'げらげら {笑|わら}う',

          meaning: { en: 'laughing loudly', vi: '(cười) ha hả' }
        },
        {
          ja: 'しくしく {泣|な}く',

          meaning: { en: 'sobbing quietly', vi: '(khóc) thút thít' }
        },
        {
          ja: 'きょろきょろ {見|み}る',

          meaning: { en: 'looking around restlessly', vi: '(nhìn) đảo mắt lia lịa' }
        },
        {
          ja: 'ぱくぱく {食|た}べる',

          meaning: { en: 'eating eagerly', vi: '(ăn) ngon lành' }
        },
        {
          ja: 'ぐうぐう {寝|ね}る',

          meaning: { en: 'sleeping soundly', vi: '(ngủ) khò khò' }
        },
        {
          ja: 'すらすら {読|よ}む',

          meaning: { en: 'reading smoothly', vi: '(đọc) trôi chảy' }
        },
        {
          ja: 'ざらざら している',
          meaning: { en: 'feeling rough', vi: '(cảm giác) ráp, nhám' }
        },
        {
          ja: 'べたべた している',
          meaning: { en: 'feeling sticky', vi: '(cảm giác) dính, bết' }
        },
        {
          ja: 'つるつる している',
          meaning: { en: 'feeling smooth/slippery', vi: '(cảm giác) trơn, nhẵn' }
        }
      ]
    }
  ]
};
