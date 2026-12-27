import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 37 (passive, から/で materials, location particles). */
export const n4Lesson37: Lesson<Bilingual> = {
  id: 'lesson-37',
  number: 37,
  title: {
    vi: 'Tôi bị thầy mắng',
    en: 'I was scolded by my teacher'
  },
  focus: {
    vi: 'Dùng bị động cho hành vi nhận được, việc bị làm, sự kiện không nêu tác nhân, nguyên liệu với から/で, và quan hệ vị trí với 中/外/上/下/前/後/右/左.',
    en: 'Use the passive for things people do to you or to your belongings and for events where the doer is not named, talk about materials with から/で, and describe positions with 中/外/上/下/前/後/右/左.'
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
      word: '{誘|さそ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mời, rủ',
        en: 'to invite, to ask (someone) to join you'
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
        vi: 'tổ chức',
        en: 'to hold (an event)'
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
        vi: 'nguyên liệu',
        en: 'raw material'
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
        vi: 'cảnh sát',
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
        vi: 'toàn ~',
        en: 'all over ~, the whole ~'
      }
    },
    {
      word: '～{世|せい}{紀|き}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'thế kỷ ~',
        en: '~ century'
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
      word: 'よかったですね',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tốt quá rồi nhỉ. / May quá nhỉ. (mừng cho người kia vì việc đã xong tốt đẹp)',
        en: "That's great. / I'm glad to hear that. (you are happy for someone because things turned out well)"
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
        vi: 'cháy [nhà ~]',
        en: 'to burn [a house ~]'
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
      word: '{金|きん}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu vàng',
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
      word: '{美|うつく}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đẹp',
        en: 'beautiful'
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
      word: '{鼠|ねずみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con chuột',
        en: 'mouse, rat'
      }
    }
  ],
  phrases: [
    {
      word: 'きれいですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Đẹp quá nhỉ. (khen cảnh, hoa, tòa nhà)',
        en: "It's beautiful, isn't it? (praising a view, flowers, a building)"
      }
    },
    {
      word: '{中|なか}に {入|はい}れますか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Có vào được bên trong không?',
        en: 'Can we go inside?'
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
          ja: '{皆|みな}{様|さま}、あちらが {有|ゆう}{名|めい}な {金|きん}{閣|かく}{寺|じ}です。',
          meaning: {
            vi: 'Thưa quý vị, kia là ngôi chùa Kinkakuji nổi tiếng.',
            en: 'Ladies and gentlemen, over there is the famous Kinkakuji Temple.'
          }
        },
        {
          speakerId: 'guide',
          ja: '{金|きん}{閣|かく}{寺|じ}は １４{世|せい}{紀|き}に {建|た}てられました。１９５０{年|ねん}に {一|いち}{度|ど} {焼|や}けて、{再|さい}{建|た}され、１９９４{年|ねん}に {世|せ}{界|かい}{遺|い}{産|さん}に なりました。',
          meaning: {
            vi: 'Chùa Kinkakuji được xây dựng vào thế kỷ 14. Năm 1950 cháy một lần, được xây lại, và năm 1994 trở thành di sản thế giới.',
            en: 'Kinkakuji was built in the 14th century. It burned down once in 1950, was rebuilt, and became a World Heritage Site in 1994.'
          }
        },
        {
          speakerId: 'karina',
          ja: 'きれいですね。あの {金|きん}{色|いろ}は {本|ほん}{物|もの}の {金|きん}ですか。',
          meaning: {
            vi: 'Đẹp quá nhỉ. Màu vàng kia có phải vàng thật không?',
            en: "It's beautiful, isn't it? Is that gold color real gold?"
          }
        },
        {
          speakerId: 'guide',
          ja: 'はい。{約|やく} ２０キロ {使|つか}われました。',
          meaning: {
            vi: 'Vâng. Khoảng 20 kg vàng đã được dùng.',
            en: 'Yes. About 20 kilograms of gold were used.'
          }
        },
        {
          speakerId: 'karina',
          ja: '{中|なか}に {入|はい}れますか。',
          meaning: {
            vi: 'Có vào được bên trong không?',
            en: 'Can we go inside?'
          }
        },
        {
          speakerId: 'guide',
          ja: '{中|なか}は {見|けん}{学|がく}できません。{池|いけ}の {周|まわ}りを {歩|ある}いて ご{覧|らん} ください。',
          meaning: {
            vi: 'Không vào được bên trong. Chi hãy đi quanh hồ và ngắm xem nhé.',
            en: 'The inside is not open to visitors. Please walk around the pond and enjoy the view.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 に N2 が V-passive',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}に {褒|ほ}められました。',
          meaning: {
            vi: 'Tôi được thầy giáo khen.',
            en: 'I was praised by my teacher.'
          }
        }
      ],
      clozes: [
        {
          before: '{母|はは}に {買|か}い{物|もの}を ',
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
          after: ' {呼|よ}ばれました。',
          distractors: ['が', 'を', 'で'],
          meaning: {
            vi: 'Tôi bị trưởng phòng gọi.',
            en: 'I was called by the department manager.'
          }
        },
        {
          before: '{先|せん}{生|せい}に ',
          answer: '{叱|しか}られました',
          after: '。',
          distractors: ['{叱|しか}りました', '{叱|しか}れました', '{叱|しか}らせました'],
          meaning: {
            vi: 'Tôi bị thầy mắng.',
            en: 'I was scolded by my teacher.'
          }
        }
      ],
      title: {
        vi: 'Bị động với tác nhân người (に)',
        en: 'Passive with the person who does it (に)'
      },
      explanation: {
        vi: 'Khi ai làm gì với bạn, người làm đi với に, còn bạn là chủ ngữ. Cách chia thể bị động: Nhóm I: đổi âm trước ます sang hàng あ rồi thêm れます (い đổi thành わ): {書|か}きます→{書|か}かれます, {言|い}います→{言|い}われます. Nhóm II: bỏ ます, thêm られます: {褒|ほ}めます→{褒|ほ}められます. Nhóm III: します→されます, {来|き}ます→{来|こ}られます (đọc là こられます). Sau đó động từ bị động chia tiếp như nhóm II.',
        en: 'When someone does something to you, the person who does it takes に and you are the subject. How to make the passive form: Group 1: change the sound before ます to the あ row and add れます (い becomes わ): {書|か}きます→{書|か}かれます, {言|い}います→{言|い}われます. Group 2: drop ます and add られます: {褒|ほ}めます→{褒|ほ}められます. Group 3: します→されます, {来|き}ます→{来|こ}られます (read こられます). The passive verb then conjugates like a Group 2 verb.'
      },

      examples: [
        {
          ja: '{母|はは}に {買|か}い{物|もの}を {頼|たの}まれました。',
          meaning: {
            vi: 'Mẹ nhờ tôi mua đồ.',
            en: 'My mother asked me to do the shopping.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}に {呼|よ}ばれました。',
          meaning: {
            vi: 'Tôi bị trưởng phòng gọi lên.',
            en: 'I was called in by the department manager.'
          }
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V-passive',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}の {中|なか}で {足|あし}を {踏|ふ}まれました。',
          meaning: {
            vi: 'Tôi bị giẫm vào chân trên tàu điện.',
            en: 'I had my foot stepped on in the train.'
          }
        }
      ],
      clozes: [
        {
          before: '{弟|おとうと}に パソコンを ',
          answer: '{壊|こわ}されました',
          after: '。',
          distractors: ['{壊|こわ}れました', '{壊|こわ}しました', '{壊|こわ}られました'],
          meaning: {
            vi: 'Tôi bị em trai làm hỏng máy tính.',
            en: 'I had my computer broken by my younger brother.'
          }
        },
        {
          before: '{犬|いぬ}に {手|て}',
          answer: 'を',
          after: ' {踏|ふ}まれました。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Tôi bị con chó giẫm vào tay.',
            en: 'I had my hand stepped on by a dog.'
          }
        },
        {
          before: '{電|でん}{車|しゃ}の {中|なか}で {足|あし}を ',
          answer: '{踏|ふ}まれました',
          after: '。',
          distractors: ['{踏|ふ}みました', '{踏|ふ}めました', '{踏|ふ}ませました'],
          meaning: {
            vi: 'Tôi bị giẫm vào chân trên tàu điện.',
            en: 'I had my foot stepped on in the train.'
          }
        }
      ],
      title: {
        vi: 'Bị động: việc bị làm với đồ của mình',
        en: 'Passive: something is done to your belongings'
      },
      explanation: {
        vi: 'Dùng khi ai đó làm gì với đồ vật hay người thân của mình, thường gây phiền cho mình. Nếu là được giúp thì dùng 〜て くれます.',
        en: 'Use this when someone does something to your belongings or to someone close to you, usually causing you trouble. If the person did you a favor, use 〜て くれます instead.'
      },
      examples: [
        {
          ja: '{弟|おとうと}に パソコンを {壊|こわ}されました。',
          meaning: {
            vi: 'Em trai làm hỏng máy vi tính của tôi.',
            en: 'My younger brother broke my computer.'
          }
        },
        {
          ja: '{犬|いぬ}に {手|て}を {踏|ふ}まれました。',
          meaning: {
            vi: 'Tôi bị chó cẫm vào tay.',
            en: 'A dog stepped on my hand.'
          }
        }
      ]
    },
    {
      pattern: 'N が V-passive (event)',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}で オリンピックが {開|ひら}かれました。',
          meaning: {
            vi: 'Thế vận hội đã được tổ chức ở Tokyo.',
            en: 'The Olympics were held in Tokyo.'
          }
        }
      ],
      clozes: [
        {
          before: '{世|せ}{界|かい}{子|こ}ども{会|かい}{議|ぎ}が {広|ひろ}{島|しま}で ',
          answer: '{開|ひら}かれます',
          after: '。',
          distractors: ['{開|ひら}きます', '{開|ひら}けます', '{開|ひら}かせます'],
          meaning: {
            vi: 'Hội nghị trẻ em thế giới sẽ được tổ chức ở Hiroshima.',
            en: "The World Children's Conference will be held in Hiroshima."
          }
        },
        {
          before: 'この お{寺|てら}は ６００{年|ねん}{前|まえ}に ',
          answer: '{建|た}てられました',
          after: '。',
          distractors: ['{建|た}ちました', '{建|た}てました', '{建|た}たれました'],
          meaning: {
            vi: 'Ngôi chùa này được xây cách đây 600 năm.',
            en: 'This temple was built 600 years ago.'
          }
        },
        {
          before: 'この {車|くるま}は {世|せ}{界|かい}{中|じゅう}',
          answer: 'に',
          after: ' {輸|ゆ}{出|しゅつ}されて います。',
          distractors: ['を', 'が', 'で'],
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
        vi: 'Khi chỉ cần nói sự việc, không cần nói ai làm, thì dùng bị động. Hay gặp khi nói về sự kiện, công trình, sản phẩm.',
        en: 'Use the passive when only the event matters and there is no need to say who did it. It is common when talking about events, buildings and products.'
      },
      examples: [
        {
          ja: '{新|あたら}しい {星|ほし}が {見|み}つかりました。',
          meaning: {
            vi: 'Một ngôi sao mới được tìm thấy.',
            en: 'A new star was found.'
          }
        },
        {
          ja: '{世|せ}{界|かい}{子|こ}ども{会|かい}{議|ぎ}が {広|ひろ}{島|しま}で {開|ひら}かれます。',
          meaning: {
            vi: 'Hội nghị trẻ em thế giới sẽ được tổ chức ở Hiroshima.',
            en: "The World Children's Conference will be held in Hiroshima."
          }
        }
      ]
    },
    {
      pattern: 'N から / N で {作|つく}ります',
      flashcardSentences: [
        {
          ja: 'ワインは ぶどうから {作|つく}ります。',
          meaning: {
            vi: 'Rượu vang được làm từ nho. (nói chung về cách người ta làm)',
            en: 'Wine is made from grapes. (how people make it in general)'
          }
        },
        {
          ja: 'この {箱|はこ}は {紙|かみ}で {作|つく}りました。',
          meaning: {
            vi: 'Tôi đã làm chiếc hộp này bằng giấy.',
            en: 'I made this box out of paper.'
          }
        }
      ],

      clozes: [
        {
          before: 'ビールは {麦|むぎ}',
          answer: 'から',
          after: ' {作|つく}ります。',
          distractors: ['で', 'に', 'を'],
          meaning: {
            vi: 'Bia được làm từ lúa mạch. (nguyên liệu biến đổi, nhìn không ra)',
            en: "Beer is made from barley. (the material has changed and you can't see it)"
          }
        },
        {
          before: 'この {机|つくえ}は {木|き}',
          answer: 'で',
          after: ' {作|つく}りました。',
          distractors: ['から', 'に', 'を'],
          meaning: {
            vi: 'Cái bàn này được làm bằng gỗ. (nhìn ra chất liệu)',
            en: 'This desk is made of wood. (you can see the material)'
          }
        },
        {
          before: 'お{酒|さけ}は {米|こめ}',
          answer: 'から',
          after: ' {作|つく}られます。',
          distractors: ['で', 'に', 'を'],
          meaning: {
            vi: 'Rượu sake được làm từ gạo. (nguyên liệu biến đổi, nhìn không ra)',
            en: "Sake is made from rice. (the material has changed and you can't see it)"
          }
        }
      ],
      title: {
        vi: 'Nguyên liệu: から và で',
        en: 'Materials: から and で'
      },
      explanation: {
        vi: 'から chỉ nguyên liệu bị biến đổi khi làm ra sản phẩm. で chỉ vật liệu vẫn nhìn thấy được trong sản phẩm.',
        en: 'から marks a raw material that changes when the product is made. で marks a material you can still see in the product.'
      },
      examples: [
        {
          ja: 'ビールは {麦|むぎ}から {作|つく}ります。',
          meaning: {
            vi: 'Bia làm từ lúa mạch.',
            en: 'Beer is made from barley.'
          }
        },
        {
          ja: 'この お{酒|さけ}は {米|こめ}から {作|つく}ります。',
          meaning: {
            vi: 'Loại rượu này được làm từ gạo.',
            en: 'This sake is made from rice.'
          }
        }
      ]
    },
    {
      pattern:
        'N の {中|なか} / {外|そと} / {上|うえ} / {下|した} / {前|まえ} / {後|うし}ろ / {右|みぎ} / {左|ひだり}',
      flashcardSentences: [
        {
          ja: 'かばんの {中|なか}に {財|さい}{布|ふ}が {入|はい}って います。',
          meaning: {
            vi: 'Ví ở trong cặp.',
            en: 'The wallet is in the bag.'
          }
        }
      ],

      clozes: [
        {
          before: '{箱|はこ}の {中|なか}',
          answer: 'に',
          after: ' {何|なに}が {入|はい}っていますか。',
          distractors: ['で', 'を', 'へ'],
          meaning: {
            vi: 'Trong hộp có gì vậy?',
            en: 'What is in the box?'
          }
        },
        {
          before: '{眼|め}{鏡|がね}は {机|つくえ}',
          answer: 'の',
          after: ' {上|うえ}に ありますよ。',
          distractors: ['に', 'で', 'が'],
          meaning: {
            vi: 'Kính ở trên bàn đấy.',
            en: 'The glasses are on the desk.'
          }
        },
        {
          before: '{駅|えき}の {前|まえ}',
          answer: 'で',
          after: ' {友|とも}{達|だち}を {待|ま}ちます。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Tôi đợi bạn bè ở trước ga.',
            en: "I'll wait for my friend in front of the station."
          }
        }
      ],
      title: {
        vi: 'Trợ từ vị trí',
        en: 'Particles with position words'
      },
      explanation: {
        vi: 'N1 の + từ chỉ vị trí nói vị trí so với N1. Thêm に để chỉ nơi đi vào hoặc đặt vào.',
        en: 'N1 の + a position word (inside, on, in front of, ...) tells where something is in relation to N1. Add に to mark the place where something goes in or is put.'
      },
      examples: [
        {
          ja: '{箱|はこ}の {中|なか}に {何|なに}が {入|はい}っていますか。',
          meaning: {
            vi: 'Trong hộp có gì vậy?',
            en: 'What is in the box?'
          }
        },
        {
          ja: '{眼|め}{鏡|がね}は {机|つくえ}の {上|うえ}に ありますよ。',
          meaning: {
            vi: 'Kính ở trên bàn đấy.',
            en: 'The glasses are on the desk.'
          }
        }
      ]
    }
  ]
};
