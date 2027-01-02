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
        vi: 'thổi [風が〜: gió thổi]',
        en: 'to blow [風が〜: the wind blows]'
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
        vi: 'tập trung [人が〜: mọi người tập trung]',
        en: 'to gather [人が〜: people gather]'
      }
    },
    {
      word: 'します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có (tiếng, mùi, vị, ...) [音が〜: có tiếng động, においが〜: có mùi]',
        en: 'there is (a sound, a smell, a taste, ...) [音が〜: there is a sound, においが〜: there is a smell]'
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
      word: '{実|じっ}{験|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thí nghiệm',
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
      word: '〜によると',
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
      word: '{化|け}{粧|しょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'trang điểm (〜を します: trang điểm)',
        en: 'makeup (〜を します: to put on makeup)'
      }
    },
    {
      word: '{女|じょ}{性|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phụ nữ, nữ (trang trọng hơn 女の人)',
        en: 'woman, female (more formal than 女の人)'
      }
    },
    {
      word: '{男|だん}{性|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nam giới, nam (trang trọng hơn 男の人)',
        en: 'man, male (more formal than 男の人)'
      }
    },
    {
      word: '{長|なが}{生|い}き',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'sống thọ (〜します: sống lâu)',
        en: 'long life (〜します: to live a long life)'
      }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson47-engagement',
      title: {
        vi: 'Nghe nói chị ấy đính hôn',
        en: 'I hear she got engaged'
      },
      summary: {
        vi: 'Anh Takahashi và chị Hayashi nói chuyện về chị Watanabe, đồng nghiệp của họ.',
        en: 'Mr. Takahashi and Ms. Hayashi talk about their coworker, Ms. Watanabe.'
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
          ja: '{失|しつ}{礼|れい}します。{先|さき}に{帰|かえ}ります。',
          meaning: {
            vi: 'Xin phép, tôi về trước.',
            en: "Excuse me, I'm heading home now."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'あ、{渡|わた}{辺|なべ}さん、ちょっと{待|ま}って。{私|わたし}も{帰|かえ}ります。',
          meaning: {
            vi: 'A, chị Watanabe, đợi một chút. Tôi cũng về luôn.',
            en: "Oh, Ms. Watanabe, wait a moment. I'm going home too."
          }
        },
        {
          speakerId: 'watanabe',
          ja: 'すみません。{急|いそ}いでいるんです。',
          meaning: {
            vi: 'Xin lỗi, tôi rất vội.',
            en: "Sorry, I'm in a hurry."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'あ、{行|い}ってしまいました……。{林|はやし}さん、{渡|わた}{辺|なべ}さんは{最|さい}{近|きん}、{早|はや}く{帰|かえ}りますね。どうも{恋|こい}{人|びと}ができたようです。',
          meaning: {
            vi: 'Ơ, đi mất rồi... Chị Hayashi này, chị Watanabe dạo này về sớm nhỉ. Có vẻ như chị ấy mới có người yêu.',
            en: "Oh, she's gone... You know, Ms. Hayashi, Ms. Watanabe has been going home early lately. It seems she has a new boyfriend."
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'えっ、{知|し}らないんですか？{最|さい}{近|きん}、{婚|こん}{約|やく}したそうですよ。',
          meaning: {
            vi: 'Ô, anh không biết à? Nghe nói chị ấy mới đính hôn gần đây đấy.',
            en: "Oh, you didn't know? I hear she got engaged recently."
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{本|ほん}{当|とう}ですか？{相|あい}{手|て}はだれですか？',
          meaning: {
            vi: 'Thật à? Chị ấy đính hôn với ai thế?',
            en: 'Really? Who is she engaged to?'
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{IMC|アイエムシー}の{鈴|すず}{木|き}さんです。ワットさんの{結|けっ}{婚|こん}{式|しき}で{知|し}り{合|あ}ったそうです。',
          meaning: {
            vi: 'Là anh Suzuki ở công ty IMC. Nghe nói họ quen nhau trong đám cưới anh Watt.',
            en: "Mr. Suzuki from IMC. I hear they met at Mr. Watt's wedding."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: '{高|たか}{橋|はし}さんはどうですか？',
          meaning: {
            vi: 'Anh Takahashi, thế còn anh thì thế nào?',
            en: 'What about you, Mr. Takahashi?'
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{私|わたし}ですか？{私|わたし}の{恋|こい}{人|びと}は{仕|し}{事|ごと}です。',
          meaning: {
            vi: 'Tôi ấy à? Người yêu của tôi là công việc.',
            en: 'Me? My girlfriend is my job.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ そうです',
      flashcardSentences: [
        {
          ja: 'ニュースによると、あした{台|たい}{風|ふう}が{来|く}るそうです。',
          meaning: {
            vi: 'Theo tin tức thì ngày mai có bão.',
            en: 'According to the news, a typhoon is coming tomorrow.'
          }
        }
      ],

      clozes: [
        {
          before: '{天|てん}{気|き}{予|よ}{報|ほう}によると、あした',
          answer: '{寒|さむ}くなる',
          after: 'そうです。',
          distractors: ['{寒|さむ}くなろう', '{寒|さむ}くなります', '{寒|さむ}くなって'],
          meaning: {
            vi: 'Theo dự báo thời tiết thì ngày mai trời trở lạnh.',
            en: 'According to the weather forecast, it will get cold tomorrow.'
          }
        },
        {
          before: '{渡|わた}{辺|なべ}さんは{最|さい}{近|きん}、{婚|こん}{約|やく}',
          answer: 'した',
          after: 'そうです。',
          distractors: ['しました', 'したの', 'して'],
          meaning: {
            vi: 'Nghe nói chị Watanabe mới đính hôn. (nghe người khác kể)',
            en: 'I hear Ms. Watanabe got engaged recently. (heard from someone else)'
          }
        },
        {
          before: 'あの{店|みせ}のケーキはとても{有|ゆう}{名|めい}',
          answer: 'だ',
          after: 'そうです。',
          distractors: ['な', 'です', 'の'],
          meaning: {
            vi: 'Nghe nói bánh của tiệm kia rất nổi tiếng. (nghe người khác kể)',
            en: "I hear that shop's cakes are very famous. (heard from someone else)"
          }
        }
      ],
      title: {
        vi: 'Nghe nói ~',
        en: 'I hear that ~'
      },
      explanation: {
        vi: 'Truyền lại tin mình nghe hoặc đọc được, không thêm ý kiến của mình. Muốn nói rõ nguồn tin thì đặt 〜に よると ở đầu câu.\n- Động từ: thể thường ({降|ふ}る そうです, {降|ふ}らない そうです).\n- Tính từ い: giữ nguyên (おいしい そうです).\n- Tính từ な, danh từ: thêm だ (きれいだ そうです, {曇|くも}りだ そうです).\nĐừng nhầm với [そうです chỉ vẻ bề ngoài](n4-43: V-ます そうです / Adj そうです):\n- {雨|あめ}が {降|ふ}りそうです: trông trời sắp mưa. {雨|あめ}が {降|ふ}る そうです: nghe nói trời mưa.\n- おいしそうです: trông ngon. おいしい そうです: nghe nói ngon.\nKhác với [〜と {言|い}って いました](n4-33: 「〜」/ Plain form ＋ と {言|い}って いました): mẫu đó cho biết chính người được nhắc đến đã nói, còn với そうです thì có thể nghe từ người đó hoặc từ người khác.',
        en: 'Passes on something you heard or read, without adding your own opinion. To name the source, put 〜に よると at the start of the sentence.\n- Verbs: plain form ({降|ふ}る そうです, {降|ふ}らない そうです).\n- い-adjectives: no change (おいしい そうです).\n- な-adjectives, nouns: add だ (きれいだ そうです, {曇|くも}りだ そうです).\nDo not mix it up with [そうです for how things look](n4-43: V-ます そうです / Adj そうです):\n- {雨|あめ}が {降|ふ}りそうです: it looks like rain. {雨|あめ}が {降|ふ}る そうです: I hear it will rain.\n- おいしそうです: it looks delicious. おいしい そうです: I hear it is delicious.\nIt also differs from [〜と {言|い}って いました](n4-33: 「〜」/ Plain form ＋ と {言|い}って いました): that pattern says the person themselves said it, while with そうです you may have heard it from that person or from someone else.'
      },
      examples: [
        {
          ja: '{天|てん}{気|き}{予|よ}{報|ほう}によると、あした{寒|さむ}くなるそうです。',
          meaning: {
            vi: 'Theo dự báo thời tiết thì ngày mai trời trở lạnh.',
            en: 'According to the weather forecast, it will get cold tomorrow.'
          }
        },
        {
          ja: '{新|しん}{聞|ぶん}で{読|よ}みましたが、{１|いち}{月|がつ}にスピーチ{大|たい}{会|かい}があるそうです。',
          meaning: {
            vi: 'Tôi đọc báo thấy nói tháng 1 sẽ có cuộc thi hùng biện.',
            en: 'I read in the newspaper that there will be a speech contest in January.'
          }
        },
        {
          ja: '{渡|わた}{辺|なべ}さんは{最|さい}{近|きん}、{婚|こん}{約|やく}したそうです。',
          meaning: {
            vi: 'Nghe nói gần đây chị Watanabe đính hôn.',
            en: 'I hear Ms. Watanabe got engaged recently.'
          }
        },
        {
          ja: 'この{料|りょう}{理|り}はおいしいそうです。',
          meaning: {
            vi: 'Nghe nói món này ngon.',
            en: 'I hear this dish is delicious.'
          }
        },
        {
          ja: 'あしたの{天|てん}{気|き}は{曇|くも}りだそうです。',
          meaning: {
            vi: 'Nghe nói ngày mai trời nhiều mây.',
            en: 'I hear it will be cloudy tomorrow.'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ ようです',
      flashcardSentences: [
        {
          ja: '{外|そと}は{雨|あめ}が{降|ふ}っているようです。',
          meaning: {
            vi: 'Hình như bên ngoài đang mưa. (phán đoán dựa trên những gì thấy, nghe)',
            en: 'It seems to be raining outside. (a guess from what you see or hear)'
          }
        }
      ],

      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}は{甘|あま}い{物|もの}が{好|す}きな',
          answer: 'ようです',
          after: '。',
          distractors: ['そうです', 'でしょう', 'かもしれません'],
          meaning: {
            vi: 'Hình như trưởng phòng thích đồ ngọt.',
            en: 'It seems the department manager likes sweets.'
          }
        },
        {
          before:
            '「{人|ひと}が{大|おお}{勢|ぜい}{集|あつ}まっていますね。」「ええ、{事|じ}{故|こ}が',
          answer: 'あった',
          after: 'ようですね。」',
          distractors: ['ありました', 'あって', 'あり'],
          meaning: {
            vi: 'Đông người tụ tập nhỉ. - Ừ, hình như đã có tai nạn.',
            en: 'There are a lot of people gathered there. - Yes, it seems there was an accident.'
          }
        },
        {
          before: '{田|た}{中|なか}さんはきょう{休|やす}み',
          answer: 'の',
          after: 'ようです。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            vi: 'Hình như hôm nay anh Tanaka nghỉ.',
            en: 'It seems Mr. Tanaka is off today.'
          }
        }
      ],
      title: {
        vi: 'Hình như ~',
        en: 'It seems ~'
      },
      explanation: {
        vi: 'Người nói đoán dựa vào điều mình thấy, nghe hoặc cảm nhận được: "hình như". Hay đi với どうも, cho biết người nói không dám khẳng định chắc.\n- Động từ: thể thường (いる ようです, {降|ふ}った ようです).\n- Tính từ い: giữ nguyên ({寒|さむ}い ようです).\n- Tính từ な: giữ な ({好|す}きな ようです).\n- Danh từ: thêm の ({事|じ}{故|こ}の ようです).\n- Tính từ な, danh từ ở quá khứ hoặc phủ định: thể thường ({好|す}きだった ようです, {事|じ}{故|こ}じゃない ようです).\nSo với hai mẫu そうです:\n- {忙|いそが}しい ようです: đoán từ tình huống, ví dụ gọi mãi không được nên nghĩ là đang bận.\n- [{忙|いそが}しそうです](n4-43: V-ます そうです / Adj そうです): chỉ tả vẻ bề ngoài, trông có vẻ bận.\n- [{忙|いそが}しい そうです](n4-47: Plain form ＋ そうです): nghe người khác nói là bận.',
        en: 'The speaker makes a guess from what they see, hear or sense: "it seems". It often goes with どうも, which shows that the speaker cannot say so for certain.\n- Verbs: plain form (いる ようです, {降|ふ}った ようです).\n- い-adjectives: no change ({寒|さむ}い ようです).\n- な-adjectives: keep な ({好|す}きな ようです).\n- Nouns: add の ({事|じ}{故|こ}の ようです).\n- な-adjectives and nouns in the past or negative: plain form ({好|す}きだった ようです, {事|じ}{故|こ}じゃない ようです).\nCompared with the two そうです patterns:\n- {忙|いそが}しい ようです: a guess from the situation. For example, you keep calling and get no answer, so you think the person is busy.\n- [{忙|いそが}しそうです](n4-43: V-ます そうです / Adj そうです): only describes how the person looks: they look busy.\n- [{忙|いそが}しい そうです](n4-47: Plain form ＋ そうです): you heard from someone that the person is busy.'
      },
      examples: [
        {
          ja: '{隣|となり}の{部屋|へや}に{人|ひと}がいるようです。',
          meaning: {
            vi: 'Hình như ở phòng bên cạnh có ai đó.',
            en: 'It seems there is someone in the next room.'
          }
        },
        {
          ja: 'どうも{恋|こい}{人|びと}ができたようです。',
          meaning: {
            vi: 'Có vẻ như chị ấy mới có người yêu.',
            en: 'It seems she has a new boyfriend.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}は{甘|あま}い{物|もの}が{好|す}きなようです。',
          meaning: {
            vi: 'Hình như trưởng phòng thích đồ ngọt.',
            en: 'It seems the department manager likes sweets.'
          }
        },
        {
          ja: '{人|ひと}が{大|おお}{勢|ぜい}{集|あつ}まっていますね。',
          meaning: {
            vi: 'Đông người tụ tập nhỉ.',
            en: 'There are a lot of people gathered there.'
          },
          dialogueGroup: 'qa-47-2-1',
          speaker: {
            name: 'マリア',
            gender: 'female'
          }
        },
        {
          ja: 'ええ、{事|じ}{故|こ}のようですね。',
          meaning: {
            vi: 'Ừ, hình như có tai nạn.',
            en: 'Yes, it seems there was an accident.'
          },
          dialogueGroup: 'qa-47-2-1',
          speaker: {
            name: 'ミラー',
            gender: 'male'
          }
        }
      ]
    },
    {
      pattern: 'N が します',
      flashcardSentences: [
        {
          ja: '{台|だい}{所|どころ}からいいにおいがします。',
          meaning: {
            vi: 'Từ bếp tỏa ra mùi thơm.',
            en: "There's a nice smell coming from the kitchen."
          }
        }
      ],
      clozes: [
        {
          before: '{隣|となり}の{部屋|へや}からピアノの{音|おと}',
          answer: 'が',
          after: 'しますね。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.',
            en: 'I can hear a piano from the next room.'
          }
        },
        {
          before: '{花|はな}のいいにおいが',
          answer: 'します',
          after: '。',
          distractors: ['なります', '{見|み}えます', '{聞|き}こえます'],
          meaning: {
            vi: 'Có mùi hoa thơm.',
            en: "There's a nice smell of flowers."
          }
        },
        {
          before: 'このスープは{少|すこ}し{辛|から}い',
          answer: '{味|あじ}',
          after: 'がします。',
          distractors: ['{色|いろ}', '{形|かたち}', '{物|もの}'],
          meaning: {
            vi: 'Món súp này có vị hơi cay.',
            en: 'This soup tastes a little spicy.'
          }
        }
      ],
      title: {
        vi: 'Có mùi, tiếng, vị ~',
        en: 'There is a smell, sound, taste of ~'
      },
      explanation: {
        vi: 'Nói về tiếng, mùi, vị mà người nói cảm nhận được: {音|おと} (âm thanh), {声|こえ} (tiếng người, con vật), におい (mùi), {味|あじ} (vị) + が します. Dùng が, không dùng を.\nVới tiếng thì nói [〜が {聞|き}こえます](n4-27: N が {見|み}えます / {聞|き}こえます) cũng được, còn 〜が します dùng được cả cho mùi và vị.',
        en: 'Describes a sound, smell or taste that the speaker notices: {音|おと} (sound), {声|こえ} (the voice of a person or animal), におい (smell), {味|あじ} (taste) + が します. Use が, not を.\nFor sounds you can also say [〜が {聞|き}こえます](n4-27: N が {見|み}えます / {聞|き}こえます), but 〜が します works for smells and tastes too.'
      },

      examples: [
        {
          ja: '{隣|となり}の{部屋|へや}からピアノの{音|おと}がしますね。',
          meaning: {
            vi: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.',
            en: 'I can hear a piano from the next room.'
          }
        },
        {
          ja: '{花|はな}のいいにおいがします。',
          meaning: {
            vi: 'Có mùi hoa thơm.',
            en: "There's a nice smell of flowers."
          }
        },
        {
          ja: 'このスープは{少|すこ}し{辛|から}い{味|あじ}がします。',
          meaning: {
            vi: 'Súp này có vị hơi cay.',
            en: 'This soup tastes a little spicy.'
          }
        },
        {
          ja: '{外|そと}から{子|こ}どもの{声|こえ}がします。',
          meaning: {
            vi: 'Có tiếng trẻ con từ bên ngoài.',
            en: 'I can hear children outside.'
          }
        },
        {
          ja: '{変|へん}なにおいがしますね。',
          meaning: {
            vi: 'Có mùi gì lạ nhỉ.',
            en: "There's a strange smell, isn't there?"
          },
          dialogueGroup: 'qa-47-3-1',
          speaker: {
            name: '佐藤',
            gender: 'female'
          }
        },
        {
          ja: 'ええ、{何|なに}か{燃|も}えているようです。',
          meaning: {
            vi: 'Ừ, hình như có gì đó đang cháy.',
            en: 'Yes, it seems something is burning.'
          },
          dialogueGroup: 'qa-47-3-1',
          speaker: {
            name: '鈴木',
            gender: 'male'
          }
        }
      ]
    }
  ]
};
