import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 37 (passive, から/で materials, N1 の N2, この/その/あの + position). */
export const n4Lesson37: Lesson<Bilingual> = {
  id: 'lesson-37',
  number: 37,
  title: {
    vi: 'Tôi bị thầy mắng',
    en: 'I was scolded by my teacher'
  },
  focus: {
    vi: 'Dùng thể bị động khi mình được hay bị ai làm gì, khi đồ của mình bị ai làm gì, và khi nói sự việc mà không nêu người làm. Nói nguyên liệu với から / で, nói N2 là gì với N1 の N2, và nói "trong đó, trên đó" với この / その / あの.',
    en: 'Use the passive for things people do to you or to your belongings and for events where the doer is not named. Talk about materials with から / で, say what N2 is with N1 の N2, and say "in there, on it" with この / その / あの.'
  },
  vocab: [
    {
      word: '{褒|ほ}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khen',
        en: 'to praise'
      }
    },
    {
      word: 'しかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mắng',
        en: 'to scold'
      }
    },
    {
      word: '{招|しょう}{待|たい}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mời (trang trọng)',
        en: 'to invite (formal)'
      }
    },
    {
      word: '{頼|たの}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhờ',
        en: 'to ask (someone to do something)'
      }
    },
    {
      word: '{注|ちゅう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhắc nhở',
        en: 'to warn, to caution'
      }
    },
    {
      word: 'とります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lấy cắp',
        en: 'to steal'
      }
    },
    {
      word: '{踏|ふ}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dẫm, giẫm lên',
        en: 'to step on'
      }
    },
    {
      word: '{壊|こわ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm hỏng',
        en: 'to break'
      }
    },
    {
      word: '{汚|よご}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm bẩn',
        en: 'to make dirty'
      }
    },
    {
      word: '{行|おこな}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tổ chức (cuộc họp, lễ hội, ...)',
        en: 'to hold (a meeting, a festival, ...)'
      }
    },
    {
      word: '{輸|ゆ}{出|しゅつ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xuất khẩu',
        en: 'to export'
      }
    },
    {
      word: '{輸|ゆ}{入|にゅう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhập khẩu',
        en: 'to import'
      }
    },
    {
      word: '{翻|ほん}{訳|やく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'biên dịch',
        en: 'to translate'
      }
    },
    {
      word: '{発|はつ}{明|めい}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'phát minh',
        en: 'to invent'
      }
    },
    {
      word: '{発|はっ}{見|けん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'phát hiện',
        en: 'to discover'
      }
    },
    {
      word: '{米|こめ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gạo',
        en: 'rice (uncooked)'
      }
    },
    {
      word: '{麦|むぎ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lúa mạch',
        en: 'barley'
      }
    },
    {
      word: '{石|せき}{油|ゆ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dầu mỏ',
        en: 'oil, petroleum'
      }
    },
    {
      word: '{原|げん}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nguyên liệu thô (để sản xuất: lúa mạch làm bia, dầu mỏ làm nhựa, ...)',
        en: 'raw material (for production: barley for beer, oil for plastic, ...)'
      }
    },
    {
      word: 'インスタントラーメン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'instant ramen - mì ăn liền, mì gói',
        en: 'instant noodles'
      }
    },
    {
      word: 'デート',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'date - hẹn hò',
        en: 'date (a romantic meeting)'
      }
    },
    {
      word: '{泥|どろ}{棒|ぼう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kẻ trộm',
        en: 'thief'
      }
    },
    {
      word: '{警|けい}{官|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'viên cảnh sát (người)',
        en: 'police officer'
      }
    },
    {
      word: '{世|せ}{界|かい}{中|じゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'trên toàn thế giới',
        en: 'all over the world'
      }
    },
    {
      word: '～{中|じゅう}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'khắp ~, cả ~ (世界中: khắp thế giới)',
        en: 'all over ~, the whole ~ (世界中: all over the world)'
      }
    },
    {
      word: '{何|なに}{語|ご}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiếng gì',
        en: 'what language'
      }
    },
    {
      word: 'だれか',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'ai đó',
        en: 'someone'
      }
    },
    {
      word: 'オリンピック',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Olympics - Thế vận hội',
        en: 'the Olympics'
      }
    },
    {
      word: '{皆|みな}{様|さま}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'quý vị',
        en: 'everyone, ladies and gentlemen (very polite)'
      }
    },
    {
      word: '{焼|や}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cháy, bị cháy [うちが～: nhà bị cháy]',
        en: 'to burn, to burn down [うちが～: a house burns down]'
      }
    },
    {
      word: 'その{後|ご}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'sau đó, từ đó về sau (một thời gian sau)',
        en: 'after that, since then (some time later)'
      }
    },
    {
      word: '{世|せ}{界|かい}{遺|い}{産|さん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'di sản thế giới',
        en: 'World Heritage Site'
      }
    },
    {
      word: '～の{一|ひと}つ',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'một trong những ~',
        en: 'one of the ~'
      }
    },
    {
      word: '{金|きん}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu vàng kim (màu của vàng)',
        en: 'gold (the color)'
      }
    },
    {
      word: '{本|ほん}{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ thật',
        en: 'the real thing'
      }
    },
    {
      word: '{金|きん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vàng (kim loại quý)',
        en: 'gold (the precious metal)'
      }
    },
    {
      word: '～キロ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ kilôgam, ~ kilômét',
        en: '~ kilograms, ~ kilometers'
      }
    },
    {
      word: '{美|うつく}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đẹp (trang trọng hơn きれい, hay dùng khi viết)',
        en: 'beautiful (more formal than きれい, common in writing)'
      }
    },
    {
      word: '{豪|ごう}{華|か} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'sang trọng, hoành tráng',
        en: 'luxurious, magnificent'
      }
    },
    {
      word: '{彫|ちょう}{刻|こく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điêu khắc',
        en: 'sculpture, carving'
      }
    },
    {
      word: '{言|い}い{伝|つた}え',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'truyền thuyết',
        en: 'legend'
      }
    },
    {
      word: '{眠|ねむ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngủ, chìm vào giấc ngủ',
        en: 'to sleep, to fall asleep'
      }
    },
    {
      word: '{彫|ほ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khắc, chạm (gỗ, đá, ...)',
        en: 'to carve (wood, stone, ...)'
      }
    },
    {
      word: '{仲|なか}{間|ま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bạn (cùng nhóm, cùng làm, ...)',
        en: 'fellow, companion (in the same group, at work, ...)'
      }
    },
    {
      word: 'しかし',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'nhưng, tuy nhiên (trang trọng, hay dùng khi viết)',
        en: 'but, however (formal, common in writing)'
      }
    },
    {
      word: 'そのあと',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'sau đó (sau việc vừa nói)',
        en: 'then, after that (after what was just mentioned)'
      }
    },
    {
      word: '{一|いっ}{生|しょう}{懸|けん}{命|めい}',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'chăm chỉ, gắng hết sức',
        en: "hard, with all one's effort"
      }
    },
    {
      word: 'ねずみ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con chuột',
        en: 'mouse, rat'
      }
    }
  ],
  phrases: [
    {
      word: 'よかったですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tốt quá rồi nhỉ. / May quá nhỉ. (mừng cho người kia vì việc đã xong tốt đẹp)',
        en: "That's great. / I'm glad to hear that. (you are happy for someone because things turned out well)"
      }
    },
    {
      word: 'あの{中|なか}に{入|はい}れますか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Có vào được trong đó không?',
        en: 'Can we go in there?'
      }
    },
    {
      word: '{１匹|いっぴき}もいません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Không có một con nào cả.',
        en: "There isn't a single one. (small animals)"
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson37-kinkakuji',
      title: {
        vi: 'Tham quan Kinkakuji',
        en: 'Visiting Kinkakuji'
      },
      summary: {
        vi: 'Hướng dẫn viên giới thiệu chùa Kinkakuji và trả lời câu hỏi của chị Karina.',
        en: "A tour guide talks about Kinkakuji Temple and answers Karina's questions."
      },
      speakers: [
        {
          id: 'guide',
          name: 'ガイド',
          gender: 'female'
        },
        {
          id: 'karina',
          name: 'カリナ',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'guide',
          ja: '{皆|みな}{様|さま}、あちらが{有|ゆう}{名|めい}な{金|きん}{閣|かく}{寺|じ}です。',
          meaning: {
            vi: 'Thưa quý vị, kia là ngôi chùa Kinkakuji nổi tiếng.',
            en: 'Ladies and gentlemen, over there is the famous Kinkakuji Temple.'
          }
        },
        {
          speakerId: 'guide',
          ja: '{金|きん}{閣|かく}{寺|じ}は{１４|じゅうよん}{世|せい}{紀|き}に{建|た}てられました。{１９５０|せんきゅうひゃくごじゅう}{年|ねん}に{一|いち}{度|ど}{焼|や}けましたが、また{建|た}てられました。そして、{１９９４年|せんきゅうひゃくきゅうじゅうよねん}に{世|せ}{界|かい}{遺|い}{産|さん}になりました。',
          meaning: {
            vi: 'Chùa Kinkakuji được xây dựng vào thế kỷ 14. Năm 1950 chùa bị cháy một lần nhưng đã được xây lại. Đến năm 1994, chùa trở thành di sản thế giới.',
            en: 'Kinkakuji was built in the 14th century. It burned down once in 1950, but it was rebuilt. Then, in 1994, it became a World Heritage Site.'
          }
        },
        {
          speakerId: 'karina',
          ja: 'きれいですね。あの{金|きん}{色|いろ}は{本|ほん}{物|もの}の{金|きん}ですか？',
          meaning: {
            vi: 'Đẹp quá nhỉ. Màu vàng kia có phải vàng thật không?',
            en: "It's beautiful, isn't it? Is that gold color real gold?"
          }
        },
        {
          speakerId: 'guide',
          ja: 'はい。{２０|にじゅっ}キロぐらい{使|つか}われました。',
          meaning: {
            vi: 'Vâng. Khoảng 20 kg vàng đã được dùng.',
            en: 'Yes. About 20 kilograms of gold were used.'
          }
        },
        {
          speakerId: 'karina',
          ja: 'あの{中|なか}に{入|はい}れますか？',
          meaning: {
            vi: 'Có vào được trong đó không?',
            en: 'Can we go in there?'
          }
        },
        {
          speakerId: 'guide',
          ja: '{中|なか}は{見|けん}{学|がく}できません。{池|いけ}の{周|まわ}りを{歩|ある}いて、{外|そと}から{見|み}てください。',
          meaning: {
            vi: 'Bên trong thì không vào tham quan được. Chị hãy đi quanh hồ và ngắm từ bên ngoài nhé.',
            en: 'The inside is not open to visitors. Please walk around the pond and enjoy the view from outside.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 は N2 に V-passive',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}に{褒|ほ}められました。',
          meaning: {
            vi: 'Tôi được thầy giáo khen.',
            en: 'I was praised by my teacher.'
          }
        }
      ],
      clozes: [
        {
          before: '{母|はは}に{買|か}い{物|もの}を',
          answer: '{頼|たの}まれました',
          after: '。',
          distractors: ['{頼|たの}みました', '{頼|たの}められました', '{頼|たの}ませました'],
          meaning: {
            vi: 'Tôi bị mẹ nhờ đi mua đồ.',
            en: 'I was asked by my mother to do the shopping.'
          }
        },
        {
          before: '{部|ぶ}{長|ちょう}',
          answer: 'に',
          after: '{呼|よ}ばれました。',
          distractors: ['が', 'を', 'で'],
          meaning: {
            vi: 'Tôi bị trưởng phòng gọi.',
            en: 'I was called by the department manager.'
          }
        },
        {
          before: '{弟|おとうと}',
          answer: 'は',
          after: '{犬|いぬ}にかまれました。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            vi: 'Em trai tôi bị chó cắn.',
            en: 'My younger brother was bitten by a dog.'
          }
        }
      ],
      title: {
        vi: 'Mình được hay bị ai làm gì (bị động)',
        en: 'Someone does something to you (passive)'
      },
      explanation: {
        vi: 'Khi ai làm gì với mình, nói từ phía mình: mình đi với は (thường lược), người làm đi với に. Tùy việc tốt hay xấu mà dịch là "được" hay "bị". Người làm cũng có thể là con vật hay xe cộ. Việc được nhờ, được hỏi vẫn đi với を: {母|はは}に {買|か}い{物|もの}を {頼|たの}まれました.\nCách chia xem bảng bên dưới. Chia xong, động từ này đổi dạng như nhóm II ({書|か}かれる, {書|か}かれない, {書|か}かれて).\nĐộng từ nhóm II và {来|き}ます có thể bị động giống hệt thể khả năng (bài 27), nên nhìn trợ từ và ngữ cảnh để phân biệt.',
        en: 'When someone does something to you, say it from your side: you take は (often left out), and the one who does it takes に. It works for good things and bad things alike. The one who does it can also be an animal or a vehicle. What you are asked to do, or asked about, still takes を: {母|はは}に {買|か}い{物|もの}を {頼|たの}まれました.\nSee the tables below for how to make it. The new verb then conjugates like a Group 2 verb ({書|か}かれる, {書|か}かれない, {書|か}かれて).\nThe passive of Group 2 verbs and {来|き}ます looks exactly like the potential form (Lesson 27), so use the particles and the context to tell them apart.'
      },
      formTables: [
        {
          title: {
            vi: 'Nhóm I',
            en: 'Group 1'
          },
          summary: {
            vi: 'Đổi âm trước ます từ hàng い sang hàng あ rồi thêm れます. Riêng い đổi thành わ.',
            en: 'Change the sound before ます from the い row to the あ row, then add れます. The exception is い, which becomes わ.'
          },
          rows: [
            {
              label: {
                vi: 'いいます',
                en: 'いいます'
              },
              polite: { ja: '{言|い}われます' },
              plain: { ja: '{言|い}われる' }
            },
            {
              label: {
                vi: 'かきます',
                en: 'かきます'
              },
              polite: { ja: '{書|か}かれます' },
              plain: { ja: '{書|か}かれる' }
            },
            {
              label: {
                vi: 'こわします',
                en: 'こわします'
              },
              polite: { ja: '{壊|こわ}されます' },
              plain: { ja: '{壊|こわ}される' }
            },
            {
              label: {
                vi: 'まちます',
                en: 'まちます'
              },
              polite: { ja: '{待|ま}たれます' },
              plain: { ja: '{待|ま}たれる' }
            },
            {
              label: {
                vi: 'よびます',
                en: 'よびます'
              },
              polite: { ja: '{呼|よ}ばれます' },
              plain: { ja: '{呼|よ}ばれる' }
            },
            {
              label: {
                vi: 'ふみます',
                en: 'ふみます'
              },
              polite: { ja: '{踏|ふ}まれます' },
              plain: { ja: '{踏|ふ}まれる' }
            },
            {
              label: {
                vi: 'しかります',
                en: 'しかります'
              },
              polite: { ja: 'しかられます' },
              plain: { ja: 'しかられる' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm II',
            en: 'Group 2'
          },
          summary: {
            vi: 'Bỏ ます, thêm られます.',
            en: 'Drop ます and add られます.'
          },
          rows: [
            {
              label: {
                vi: 'ほめます',
                en: 'ほめます'
              },
              polite: { ja: '{褒|ほ}められます' },
              plain: { ja: '{褒|ほ}められる' }
            },
            {
              label: {
                vi: 'しらべます',
                en: 'しらべます'
              },
              polite: { ja: '{調|しら}べられます' },
              plain: { ja: '{調|しら}べられる' }
            },
            {
              label: {
                vi: 'みます',
                en: 'みます'
              },
              polite: { ja: '{見|み}られます' },
              plain: { ja: '{見|み}られる' }
            }
          ]
        },
        {
          title: {
            vi: 'Nhóm III',
            en: 'Group 3'
          },
          summary: {
            vi: 'Học thuộc.',
            en: 'Learn these by heart.'
          },
          rows: [
            {
              label: {
                vi: 'きます',
                en: 'きます'
              },
              polite: { ja: '{来|こ}られます' },
              plain: { ja: '{来|こ}られる' }
            },
            {
              label: {
                vi: 'します',
                en: 'します'
              },
              polite: { ja: 'されます' },
              plain: { ja: 'される' }
            }
          ]
        }
      ],
      examples: [
        {
          ja: '{母|はは}に{買|か}い{物|もの}を{頼|たの}まれました。',
          meaning: {
            vi: 'Mẹ nhờ tôi mua đồ.',
            en: 'My mother asked me to do the shopping.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}に{呼|よ}ばれました。',
          meaning: {
            vi: 'Tôi bị trưởng phòng gọi lên.',
            en: 'I was called in by the department manager.'
          }
        },
        {
          ja: '{犬|いぬ}にかまれました。',
          meaning: {
            vi: 'Tôi bị chó cắn.',
            en: 'I was bitten by a dog.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は N2 に N3 を V-passive',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}の{中|なか}で{足|あし}を{踏|ふ}まれました。',
          meaning: {
            vi: 'Tôi bị giẫm vào chân trên tàu điện.',
            en: 'I had my foot stepped on in the train.'
          }
        }
      ],
      clozes: [
        {
          before: '{弟|おとうと}にパソコンを',
          answer: '{壊|こわ}されました',
          after: '。',
          distractors: ['{壊|こわ}れました', '{壊|こわ}しました', '{壊|こわ}られました'],
          meaning: {
            vi: 'Tôi bị em trai làm hỏng máy tính.',
            en: 'I had my computer broken by my younger brother.'
          }
        },
        {
          before: '{犬|いぬ}に{手|て}',
          answer: 'を',
          after: 'かまれました。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Tôi bị chó cắn vào tay.',
            en: 'I had my hand bitten by a dog.'
          }
        },
        {
          before: '{私|わたし}はだれか',
          answer: 'に',
          after: '{傘|かさ}をまちがえられました。',
          distractors: ['が', 'を', 'で'],
          meaning: {
            vi: 'Tôi bị ai đó cầm nhầm ô.',
            en: 'Someone took my umbrella by mistake.'
          }
        }
      ],
      title: {
        vi: 'Bị động: việc bị làm với đồ của mình',
        en: 'Passive: something is done to your belongings'
      },
      explanation: {
        vi: 'Người khác làm gì đó với đồ vật hay bộ phận cơ thể của mình, và thường là mình thấy phiền: mình đi với は (thường lược), người làm đi với に, đồ vật đi với を. Người làm cũng có thể là con vật.\n- Chủ đề là người bị phiền, không phải đồ vật.\nSai: {私|わたし}の パソコンは {弟|おとうと}に {壊|こわ}されました.\nĐúng: {私|わたし}は {弟|おとうと}に パソコンを {壊|こわ}されました.\n- Khi được giúp và thấy biết ơn thì không dùng mẫu này, mà dùng V-て もらいます (bài 24). Ví dụ: {友|とも}{達|だち}に {自|じ}{転|てん}{車|しゃ}を {修|しゅう}{理|り}して もらいました.\n- Riêng {褒|ほ}めます thì không có ý phiền: {先|せん}{生|せい}に {絵|え}を {褒|ほ}められました (tranh của tôi được thầy khen).',
        en: 'Someone does something to your belongings or to a part of your body, and it usually bothers you: you take は (often left out), the one who does it takes に, and the thing takes を. The one who does it can also be an animal.\n- The topic is the person who is bothered, not the thing.\nWrong: {私|わたし}の パソコンは {弟|おとうと}に {壊|こわ}されました.\nRight: {私|わたし}は {弟|おとうと}に パソコンを {壊|こわ}されました.\n- When someone helps you and you are grateful, do not use this pattern. Use V-て もらいます (Lesson 24) instead. Example: {友|とも}{達|だち}に {自|じ}{転|てん}{車|しゃ}を {修|しゅう}{理|り}して もらいました.\n- {褒|ほ}めます is different, since it does not bother you: {先|せん}{生|せい}に {絵|え}を {褒|ほ}められました (the teacher praised my picture).'
      },
      examples: [
        {
          ja: '{弟|おとうと}にパソコンを{壊|こわ}されました。',
          meaning: {
            vi: 'Em trai làm hỏng máy vi tính của tôi.',
            en: 'My younger brother broke my computer.'
          }
        },
        {
          ja: '{犬|いぬ}に{手|て}をかまれました。',
          meaning: {
            vi: 'Tôi bị chó cắn vào tay.',
            en: 'A dog bit my hand.'
          }
        }
      ]
    },
    {
      pattern: 'N が / は V-passive (event)',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}でオリンピックが{開|ひら}かれました。',
          meaning: {
            vi: 'Thế vận hội đã được tổ chức ở Tokyo.',
            en: 'The Olympics were held in Tokyo.'
          }
        }
      ],
      clozes: [
        {
          before: '{世|せ}{界|かい}{子|こ}ども{会|かい}{議|ぎ}が{広|ひろ}{島|しま}で',
          answer: '{開|ひら}かれます',
          after: '。',
          distractors: ['{開|ひら}きます', '{開|ひら}けます', '{開|ひら}かせます'],
          meaning: {
            vi: 'Hội nghị trẻ em thế giới sẽ được tổ chức ở Hiroshima.',
            en: "The World Children's Conference will be held in Hiroshima."
          }
        },
        {
          before: 'このお{寺|てら}は{６００|ろっぴゃく}{年|ねん}{前|まえ}に',
          answer: '{建|た}てられました',
          after: '。',
          distractors: ['{建|た}ちました', '{建|た}てました', '{建|た}たれました'],
          meaning: {
            vi: 'Ngôi chùa này được xây cách đây 600 năm.',
            en: 'This temple was built 600 years ago.'
          }
        },
        {
          before: 'この{車|くるま}',
          answer: 'は',
          after: '{世|せ}{界|かい}{中|じゅう}に{輸|ゆ}{出|しゅつ}されています。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            vi: 'Chiếc xe này được xuất khẩu đi khắp thế giới.',
            en: 'This car is exported all over the world.'
          }
        }
      ],
      title: {
        vi: 'Bị động sự kiện (không nêu tác nhân)',
        en: 'Passive for events (the doer is not named)'
      },
      explanation: {
        vi: 'Khi chỉ cần nói sự việc, không cần nói ai làm, thì dùng bị động. Sự vật hay sự việc đi với が (báo tin mới) hoặc は (khi đang nói về nó). Hay gặp khi nói về sự kiện, công trình, sản phẩm. Việc đang diễn ra rộng rãi hoặc lặp lại thường xuyên thì dùng ～て います ({読|よ}まれて います).',
        en: 'Use the passive when only the event matters and there is no need to say who did it. The thing or event takes が (when it is news) or は (when you are already talking about it). It is common when talking about events, buildings and products. For something that many people are doing or that happens again and again, use ～て います ({読|よ}まれて います).'
      },
      examples: [
        {
          ja: '{新|あたら}しい{星|ほし}が{発|はっ}{見|けん}されました。',
          meaning: {
            vi: 'Một ngôi sao mới được phát hiện.',
            en: 'A new star was discovered.'
          }
        },
        {
          ja: '{世|せ}{界|かい}{子|こ}ども{会|かい}{議|ぎ}が{広|ひろ}{島|しま}で{開|ひら}かれます。',
          meaning: {
            vi: 'Hội nghị trẻ em thế giới sẽ được tổ chức ở Hiroshima.',
            en: "The World Children's Conference will be held in Hiroshima."
          }
        },
        {
          ja: 'この{本|ほん}は{世|せ}{界|かい}{中|じゅう}で{読|よ}まれています。',
          meaning: {
            vi: 'Quyển sách này được đọc trên khắp thế giới.',
            en: 'This book is read all over the world.'
          }
        }
      ]
    },
    {
      pattern: 'N から / N で {作|つく}ります',
      flashcardSentences: [
        {
          ja: 'お{酒|さけ}は{米|こめ}から{造|つく}られます。',
          meaning: {
            vi: 'Rượu Nhật được làm từ gạo. (nói chung về cách người ta làm)',
            en: 'Sake is made from rice. (how people make it in general)'
          }
        },
        {
          ja: 'この{箱|はこ}は{紙|かみ}で{作|つく}りました。',
          meaning: {
            vi: 'Tôi đã làm chiếc hộp này bằng giấy.',
            en: 'I made this box out of paper.'
          }
        }
      ],

      clozes: [
        {
          before: 'ビールは{麦|むぎ}',
          answer: 'から',
          after: '{造|つく}られます。',
          distractors: ['で', 'に', 'を'],
          meaning: {
            vi: 'Bia được làm từ lúa mạch. (nguyên liệu biến đổi, nhìn không ra)',
            en: "Beer is made from barley. (the material has changed and you can't see it)"
          }
        },
        {
          before: 'この{机|つくえ}は{木|き}',
          answer: 'で',
          after: '{作|つく}りました。',
          distractors: ['から', 'に', 'を'],
          meaning: {
            vi: 'Tôi đã đóng cái bàn này bằng gỗ. (nhìn ra chất liệu)',
            en: 'I made this desk out of wood. (you can see the material)'
          }
        },
        {
          before: '「ビールは',
          answer: '{何|なに}から',
          after: '{造|つく}られますか？」「{麦|むぎ}からです。」',
          distractors: ['{何|なに}を', '{何|なに}に', '{何|なに}が'],
          meaning: {
            vi: 'Bia được làm từ gì? - Từ lúa mạch.',
            en: 'What is beer made from? - From barley.'
          }
        }
      ],
      title: {
        vi: 'Nguyên liệu: から và で',
        en: 'Materials: から and で'
      },
      explanation: {
        vi: 'から chỉ nguyên liệu bị biến đổi khi làm ra sản phẩm. で chỉ vật liệu vẫn nhìn thấy được trong sản phẩm.\nNói chung về cách một thứ được làm ra thì hay dùng bị động つくられます. {造|つく}ります đọc và nghĩa như {作|つく}ります, thường viết khi nói về rượu bia, nhà cửa, tàu thuyền, ...',
        en: 'から marks a raw material that changes when the product is made. で marks a material you can still see in the product.\nTo say how something is made in general, the passive つくられます is common. {造|つく}ります is read the same and means the same as {作|つく}ります. It is often the spelling for alcohol, houses, ships, ...'
      },
      examples: [
        {
          ja: 'ビールは{麦|むぎ}から{造|つく}られます。',
          meaning: {
            vi: 'Bia được làm từ lúa mạch.',
            en: 'Beer is made from barley.'
          }
        },
        {
          ja: '{昔|むかし}、{日|に}{本|ほん}の{家|いえ}は{木|き}で{造|つく}られました。',
          meaning: {
            vi: 'Ngày xưa, nhà ở Nhật được làm bằng gỗ.',
            en: 'Long ago, houses in Japan were made of wood.'
          }
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}の{佐|さ}{藤|とう}さんと{映|えい}{画|が}を{見|み}ました。',
          meaning: {
            vi: 'Tôi đã xem phim với chị Sato, bạn tôi.',
            en: 'I watched a movie with my friend Ms. Sato.'
          }
        }
      ],
      clozes: [
        {
          before: 'ビールは{麦|むぎ}から{造|つく}られます。これが',
          answer: '{原|げん}{料|りょう}の{麦|むぎ}',
          after: 'です。',
          distractors: [
            '{麦|むぎ}の{原|げん}{料|りょう}',
            '{原|げん}{料|りょう}な{麦|むぎ}',
            '{原|げん}{料|りょう}が{麦|むぎ}'
          ],
          meaning: {
            vi: 'Bia được làm từ lúa mạch. Đây là lúa mạch dùng làm nguyên liệu.',
            en: 'Beer is made from barley. This is the barley used as the raw material.'
          }
        },
        {
          before: 'ペット',
          answer: 'の',
          after: '{犬|いぬ}と{散|さん}{歩|ぽ}します。',
          distractors: ['で', 'な', 'を'],
          meaning: {
            vi: 'Tôi đi dạo với chú chó cưng.',
            en: 'I take a walk with my pet dog.'
          }
        },
        {
          before: '',
          answer: '{友|とも}{達|だち}の{佐|さ}{藤|とう}さん',
          after: 'に{花|はな}をもらいました。',
          distractors: [
            '{友|とも}{達|だち}を{佐|さ}{藤|とう}さん',
            '{友|とも}{達|だち}に{佐|さ}{藤|とう}さん',
            '{友|とも}{達|だち}な{佐|さ}{藤|とう}さん'
          ],
          meaning: {
            vi: 'Tôi được chị Sato, bạn tôi, tặng hoa.',
            en: 'I got flowers from my friend Ms. Sato.'
          }
        }
      ],
      title: {
        vi: 'N1 cho biết N2 là gì ({原|げん}{料|りょう}の {麦|むぎ})',
        en: 'N1 tells what N2 is ({原|げん}{料|りょう}の {麦|むぎ})'
      },
      explanation: {
        vi: 'N1 và N2 là cùng một thứ hoặc cùng một người: N1 cho biết N2 là gì. {原|げん}{料|りょう}の {麦|むぎ} là "lúa mạch, thứ dùng làm nguyên liệu".\nKhác với の chỉ sở hữu (bài 2): {私|わたし}の {犬|いぬ} là con chó của tôi, còn ペットの {犬|いぬ} là con chó nuôi làm thú cưng, không phải chó của thú cưng.',
        en: 'N1 and N2 are the same thing or the same person: N1 tells what N2 is. {原|げん}{料|りょう}の {麦|むぎ} is "barley, which is the raw material".\nThis is not the の that shows an owner (Lesson 2): {私|わたし}の {犬|いぬ} is my dog, but ペットの {犬|いぬ} is a dog kept as a pet, not a dog that belongs to a pet.'
      },
      examples: [
        {
          ja: 'ビールは{麦|むぎ}から{造|つく}られます。これが{原|げん}{料|りょう}の{麦|むぎ}です。',
          meaning: {
            vi: 'Bia được làm từ lúa mạch. Đây là lúa mạch dùng làm nguyên liệu.',
            en: 'Beer is made from barley. This is the barley used as the raw material.'
          }
        },
        {
          ja: 'ペットの{犬|いぬ}と{散|さん}{歩|ぽ}します。',
          meaning: {
            vi: 'Tôi đi dạo với chú chó cưng.',
            en: 'I take a walk with my pet dog.'
          }
        }
      ]
    },
    {
      pattern: 'この / その / あの ＋ N (position)',
      flashcardSentences: [
        {
          ja: '{駅|えき}の{前|まえ}にデパートがあります。{郵|ゆう}{便|びん}{局|きょく}はその{隣|となり}です。',
          meaning: {
            vi: 'Trước ga có cửa hàng bách hóa. Bưu điện ở bên cạnh đó.',
            en: 'There is a department store in front of the station. The post office is next to it.'
          }
        }
      ],
      clozes: [
        {
          before: 'あの{建|たて}{物|もの}はきれいですね。',
          answer: 'あの',
          after: '{中|なか}に{入|はい}れますか？',
          distractors: ['あれ', 'あそこ', 'あちら'],
          meaning: {
            vi: 'Tòa nhà kia đẹp nhỉ. Có vào được trong đó không?',
            en: 'That building over there is beautiful. Can we go in there?'
          }
        },
        {
          before: '{窓|まど}の{近|ちか}くに{机|つくえ}があります。{眼鏡|めがね}はその{上|うえ}',
          answer: 'に',
          after: 'あります。',
          distractors: ['で', 'を', 'へ'],
          meaning: {
            vi: 'Gần cửa sổ có một cái bàn. Kính ở trên đó.',
            en: 'There is a desk near the window. The glasses are on it.'
          }
        },
        {
          before: 'きれいな{箱|はこ}ですね。',
          answer: 'その{中|なか}',
          after: 'に{何|なに}が{入|はい}っていますか？',
          distractors: ['{中|なか}のその', 'それの', 'その'],
          meaning: {
            vi: 'Cái hộp đẹp quá. Trong đó có gì vậy?',
            en: 'What a pretty box. What is in it?'
          }
        }
      ],
      title: {
        vi: 'Trong đó, trên đó, ... (この / その / あの ＋ từ chỉ vị trí)',
        en: 'In there, on it, ... (この / その / あの ＋ position word)'
      },
      explanation: {
        vi: 'この, その, あの đứng trước từ chỉ vị trí ({上|うえ}, {下|した}, {中|なか}, {隣|となり}, {近|ちか}く, ...) để khỏi nhắc lại đồ vật hay nơi vừa nói tới. Ví dụ: chỉ vào một tòa nhà rồi nói あの {中|なか}, tức là あの {建|たて}{物|もの}の {中|なか} (bên trong tòa nhà kia).\nLần đầu nói tới đồ vật thì vẫn dùng N の + từ chỉ vị trí (bài 10).',
        en: 'この, その and あの go before a position word ({上|うえ}, {下|した}, {中|なか}, {隣|となり}, {近|ちか}く, ...) so that you do not have to repeat the thing or place just mentioned. Example: point at a building and say あの {中|なか}, which means あの {建|たて}{物|もの}の {中|なか} (inside that building over there).\nWhen you mention the thing for the first time, still use N の + position word (Lesson 10).'
      },
      examples: [
        {
          ja: '{窓|まど}の{近|ちか}くに{机|つくえ}があります。{眼鏡|めがね}はその{上|うえ}にあります。',
          meaning: {
            vi: 'Gần cửa sổ có một cái bàn. Kính ở trên đó.',
            en: 'There is a desk near the window. The glasses are on it.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'あの{中|なか}に{入|はい}れますか？',
            meaning: {
              vi: 'Có vào được trong đó không anh?',
              en: 'Can we go in there?'
            },
            dialogueGroup: 'qa-37-6-1',
            speaker: {
              name: 'カリナ',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{中|なか}には{入|はい}れないんです。',
            meaning: {
              vi: 'Không, bên trong thì không vào được.',
              en: "No, you can't go inside."
            },
            dialogueGroup: 'qa-37-6-1',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
