import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 47 (hearsay そうです, 〜ようです, 〜がします). */
export const n4Lesson47: Lesson<Bilingual> = {
  id: 'lesson-47',
  number: 47,
  title: {
    vi: 'Nghe nói ngày mai tuyết rơi',
    en: 'I hear it will snow tomorrow'
  },
  focus: {
    vi: 'Truyền đạt tin nghe được với thể thường + そうです, suy đoán từ dấu hiệu với 〜ようです, và mô tả giác quan với 〜がします.',
    en: 'Pass on what you heard with plain form + そうです, make a guess from what you notice with 〜ようです, and describe sounds, smells and tastes with 〜がします.'
  },
  vocab: [
    {
      word: '{吹|ふ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thổi [gió ~]',
        en: 'to blow [the wind ~]'
      }
    },
    {
      word: '{燃|も}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cháy [rác ~]',
        en: 'to burn [garbage ~]'
      }
    },
    {
      word: '{亡|な}くなります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'qua đời (cách nói tránh của 死にます)',
        en: 'to pass away (a softer way to say 死にます)'
      }
    },
    {
      word: '{集|あつ}まります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tập trung [người ~]',
        en: 'to gather [people ~]'
      }
    },
    {
      word: '{別|わか}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chia tay [người ~]',
        en: 'to part, to break up [people ~]'
      }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có [tiếng/âm thanh/vị/mùi ~]',
        en: 'to be heard, smelled or tasted [a voice/sound/taste/smell ~]'
      }
    },
    {
      word: '{厳|きび}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nghiêm khắc',
        en: 'strict'
      }
    },
    {
      word: 'ひどい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'khủng khiếp, tệ',
        en: 'terrible, awful'
      }
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'sợ, đáng sợ',
        en: 'scary, afraid'
      }
    },
    {
      word: '{実|じっ}{験|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thực nghiệm',
        en: 'experiment'
      }
    },
    {
      word: 'データ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'data - dữ liệu',
        en: 'data'
      }
    },
    {
      word: '{人|じん}{口|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dân số',
        en: 'population'
      }
    },
    {
      word: 'におい',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mùi',
        en: 'smell'
      }
    },
    {
      word: '{科|か}{学|がく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'khoa học',
        en: 'science'
      }
    },
    {
      word: '{医|い}{学|がく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'y học',
        en: 'medicine (the field of study)'
      }
    },
    {
      word: '{文|ぶん}{学|がく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'văn học',
        en: 'literature'
      }
    },
    {
      word: 'パトカー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'patrol car - xe tuần tra cảnh sát',
        en: 'police car, patrol car'
      }
    },
    {
      word: '{救|きゅう}{急|きゅう}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xe cấp cứu',
        en: 'ambulance'
      }
    },
    {
      word: '{賛|さん}{成|せい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'tán thành',
        en: 'agreement, being in favor'
      }
    },
    {
      word: '{反|はん}{対|たい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'phản đối',
        en: 'opposition, being against'
      }
    },
    {
      word: '{大|だい}{統|とう}{領|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tổng thống',
        en: 'president (of a country)'
      }
    },
    {
      word: '～に よると',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'theo ~ (nguồn thông tin)',
        en: 'according to ~ (source of information)'
      }
    },
    {
      word: '{婚|こん}{約|やく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đính hôn, ăn hỏi',
        en: 'to get engaged'
      }
    },
    {
      word: 'どうも',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'có vẻ như (khi suy đoán)',
        en: 'apparently, it seems (when guessing)'
      }
    },
    {
      word: '{恋|こい}{人|びと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người yêu',
        en: 'boyfriend, girlfriend'
      }
    },
    {
      word: '{相|あい}{手|て}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đối phương, hôn phu/hôn thê',
        en: 'the other person, partner, fiancé/fiancée'
      }
    },
    {
      word: '{知|し}り{合|あ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'quen biết',
        en: 'to meet, to get to know'
      }
    },
    {
      word: '{化|け}{粧|しょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'trang điểm (～を します: trang điểm)',
        en: 'makeup (～を します: to put on makeup)'
      }
    },
    {
      word: '{世|せ}{話|わ}を します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chăm sóc',
        en: 'to take care of'
      }
    },
    {
      word: '{女|じょ}{性|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phụ nữ, nữ',
        en: 'woman, female'
      }
    },
    {
      word: '{男|だん}{性|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nam giới, nam',
        en: 'man, male'
      }
    },
    {
      word: '{長|なが}{生|い}き',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'sống thọ (～します: sống lâu)',
        en: 'long life (～します: to live a long life)'
      }
    },
    {
      word: '{理|り}{由|ゆう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lý do',
        en: 'reason'
      }
    },
    {
      word: '{関|かん}{係|けい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quan hệ',
        en: 'relationship, connection'
      }
    }
  ],
  phrases: [
    {
      word: 'どうも {恋|こい}{人|びと}が できた ようです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Có vẻ như chị ấy mới có người yêu.',
        en: 'It seems she has a new boyfriend.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson47-engagement',
      title: {
        vi: 'Nghe nói chị ấy đính hôn',
        en: 'I hear she got engaged'
      },
      speakers: [
        {
          id: 'watanabe',
          name: '渡辺',
          gender: 'female'
        },
        {
          id: 'takahashi',
          name: '高橋',
          gender: 'male'
        },
        {
          id: 'hayashi',
          name: '林',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'watanabe',
          ja: '{失|しつ}{礼|れい}します。{先|さき}に {帰|かえ}ります。',
          meaning: {
            vi: 'Xin phép, tôi về trước.',
            en: "Excuse me, I'm heading home now."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'あ、{渡|わた}{辺|なべ}さん、ちょっと {待|ま}って。{私|わたし}も {帰|かえ}ります。',
          meaning: {
            vi: 'A, chị Watanabe, đợi một chút. Tôi cũng về luôn.',
            en: "Oh, Ms. Watanabe, wait a moment. I'm going home too."
          }
        },
        {
          speakerId: 'watanabe',
          ja: 'すみません。{急|いそ}いで いるんです。',
          meaning: {
            vi: 'Xin lỗi, tôi rất vội.',
            en: "Sorry, I'm in a hurry."
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{渡|わた}{辺|なべ}さん、{最|さい}{近|きん} {早|はや}く {帰|かえ}りますね。どうも {恋|こい}{人|びと}が できた ようです。',
          meaning: {
            vi: 'Chị Watanabe dạo này về sớm nhỉ. Có vẻ như chị ấy mới có người yêu.',
            en: "Ms. Watanabe has been going home early lately, hasn't she? It seems she has a new boyfriend."
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'えっ、{知|し}らないんですか。{最|さい}{近|きん} {婚|こん}{約|やく}した そうですよ。',
          meaning: {
            vi: 'Ô, anh không biết à. Gần đây nghe nói chị ấy mới đính hôn đấy.',
            en: "Oh, you didn't know? I hear she got engaged recently."
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{本|ほん}{当|とう}ですか。{相|あい}{手|て}は だれですか。',
          meaning: {
            vi: 'Thế à? Ai là đối phương?',
            en: 'Really? Who is she engaged to?'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'IMCの {鈴|すず}{木|き}さんです。ワットさんの {結|けっ}{婚|こん}{式|しき}で {知|し}り{合|あ}った そうです。',
          meaning: {
            vi: 'Là anh Suzuki ở công ty IMC. Nghe nói họ quen nhau trong đám cưới anh Watt.',
            en: "Mr. Suzuki from IMC. I hear they met at Mr. Watt's wedding."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'そうですか。',
          meaning: {
            vi: 'Thế à.',
            en: 'I see.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{高|たか}{橋|はし}さん、あなたは どうですか。',
          meaning: {
            vi: 'Anh Takahashi, thế còn anh thì thế nào?',
            en: 'What about you, Mr. Takahashi?'
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{私|わたし}ですか。{私|わたし}に とって {仕|し}{事|ごと}が {恋|こい}{人|びと}です。',
          meaning: {
            vi: 'Tôi ấy à? Đối với tôi thì công việc là người yêu.',
            en: 'Me? For me, my job is my girlfriend.'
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
            vi: 'Theo tin tức thì ngày mai có bão.',
            en: 'According to the news, a typhoon is coming tomorrow.'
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
            vi: 'Theo dự báo thời tiết thì nghe nói ngày mai trời trở lạnh.',
            en: 'According to the weather forecast, it will get cold tomorrow.'
          }
        },
        {
          before: '{渡|わた}{辺|なべ}さんは {最|さい}{近|きん} {婚|こん}{約|やく}',
          answer: 'した',
          after: ' そうです。',
          distractors: ['し', 'する', 'して'],
          meaning: {
            vi: 'Nghe nói chị Watanabe mới đính hôn. (nghe người khác kể)',
            en: 'I hear Ms. Watanabe got engaged recently. (heard from someone else)'
          }
        },
        {
          before: 'あの {店|みせ}の ケーキは とても {有|ゆう}{名|めい}',
          answer: 'だ',
          after: ' そうです。',
          distractors: ['な', 'です', 'の'],
          meaning: {
            vi: 'Nghe nói bánh của tiệm kia rất nổi tiếng. (nghe người khác kể)',
            en: "I hear that shop's cakes are very famous. (heard from someone else)"
          }
        }
      ],
      title: {
        vi: 'Nghe nói ~ (そうです truyền tin)',
        en: 'I hear that ~ (そうです for passing on information)'
      },
      explanation: {
        vi: 'Thể thường + そうです truyền lại tin nghe hoặc đọc được, không phải tả vẻ ngoài (đó là 〜そうです sau gốc ます ở Bài 43). Câu phủ định giữ nguyên ない.',
        en: 'Plain form + そうです passes on information you heard or read. It does not describe how something looks (that is 〜そうです after the ます stem, from Lesson 43). In a negative sentence, ない stays as it is.'
      },
      examples: [
        {
          ja: '{天|てん}{気|き}{予|よ}{報|ほう}によると、あした {寒|さむ}くなる そうです。',
          meaning: {
            vi: 'Theo dự báo thời tiết thì ngày mai trời trở lạnh.',
            en: 'According to the weather forecast, it will get cold tomorrow.'
          }
        },
        {
          ja: '{新|しん}{聞|ぶん}で {読|よ}みましたが、１{月|がつ}に スピーチ{大|たい}{会|かい}が ある そうです。',
          meaning: {
            vi: 'Tôi đọc báo thấy nói tháng 1 sẽ có cuộc thi hùng biện.',
            en: 'I read in the newspaper that there will be a speech contest in January.'
          }
        },
        {
          ja: '{渡|わた}{辺|なべ}さんは {最|さい}{近|きん} {婚|こん}{約|やく}した そうです。',
          meaning: {
            vi: 'Nghe nói gần đây chị Watanabe đính hôn.',
            en: 'I hear Ms. Watanabe got engaged recently.'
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
            vi: 'Hình như bên ngoài đang mưa. (phán đoán dựa trên những gì thấy, nghe)',
            en: 'It seems to be raining outside. (a guess from what you see or hear)'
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
            vi: 'Hình như có người ở phòng bên cạnh. (đoán từ tiếng động)',
            en: 'There seems to be someone in the next room. (a guess from the sounds)'
          }
        },
        {
          before: '{人|ひと}が たくさん {集|あつ}まっている から、{事|じ}{故|こ}',
          answer: 'が',
          after: ' あった ようです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Nhiều người tụ tập nên hình như đã có tai nạn.',
            en: 'A lot of people have gathered, so it seems there was an accident.'
          }
        },
        {
          before: '{田|た}{中|なか}さんは きょう {休|やす}み',
          answer: 'の',
          after: ' ようです。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            vi: 'Hình như hôm nay anh Tanaka nghỉ.',
            en: 'It seems Mr. Tanaka is off today.'
          }
        }
      ],
      title: {
        vi: 'Hình như ~ (〜ようです)',
        en: 'It seems ~ (〜ようです)'
      },
      explanation: {
        vi: 'Thể thường + ようです: hình như, có vẻ như. Khác với そうです (nghe nói), ようです dựa vào điều chính mình thấy hoặc cảm nhận.',
        en: 'Plain form + ようです means "it seems" or "it looks like". Unlike そうです (I hear that), ようです is based on what you yourself see or sense.'
      },
      examples: [
        {
          ja: '{隣|となり}の {部|へ}{屋|や}に {人|ひと}が いる ようです。',
          meaning: {
            vi: 'Hình như ở phòng bên cạnh có ai đó.',
            en: 'It seems there is someone in the next room.'
          }
        },
        {
          ja: 'どうも {恋|こい}{人|びと}が できた ようです。',
          meaning: {
            vi: 'Có vẻ như chị ấy mới có người yêu.',
            en: 'It seems she has a new boyfriend.'
          }
        },
        {
          ja: '{人|ひと}が たくさん {集|あつ}まっている から、{事|じ}{故|こ}が あった ようです。',
          meaning: {
            vi: 'Đông người tập trung nên hình như có tai nạn.',
            en: 'A lot of people have gathered, so it seems there was an accident.'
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
            vi: 'Từ bếp tỏa ra mùi thơm.',
            en: "There's a nice smell coming from the kitchen."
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
            vi: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.',
            en: 'I can hear a piano from the next room.'
          }
        },
        {
          before: 'いい {花|はな}の においが ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'できます', 'つきます'],
          meaning: {
            vi: 'Có mùi hoa thơm.',
            en: "There's a nice smell of flowers."
          }
        },
        {
          before: 'この スープは {少|すこ}し {辛|から}い {味|あじ}が ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'できます', 'つきます'],
          meaning: {
            vi: 'Món súp này có vị hơi cay.',
            en: 'This soup tastes a little spicy.'
          }
        }
      ],
      title: {
        vi: 'Có mùi/tiếng/vị ~ (〜がします)',
        en: 'There is a smell/sound/taste of ~ (〜がします)'
      },
      explanation: {
        vi: 'N が します mô tả điều cảm nhận bằng giác quan: {音|おと}/{声|こえ}/{味|あじ}/におい/{感|かん}じ が します.',
        en: 'N が します describes something you notice with your senses: {音|おと}/{声|こえ}/{味|あじ}/におい/{感|かん}じ が します (a sound, voice, taste, smell or feeling).'
      },

      examples: [
        {
          ja: '{隣|となり}の {部|へ}{屋|や}から ピアノの {音|おと}が しますね。',
          meaning: {
            vi: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.',
            en: 'I can hear a piano from the next room.'
          }
        },
        {
          ja: 'いい {花|はな}の においが します。',
          meaning: {
            vi: 'Có mùi hoa thơm.',
            en: "There's a nice smell of flowers."
          }
        },
        {
          ja: 'この スープは {少|すこ}し {辛|から}い {味|あじ}が します。',
          meaning: {
            vi: 'Súp này có vị hơi cay.',
            en: 'This soup tastes a little spicy.'
          }
        }
      ]
    }
  ]
};
