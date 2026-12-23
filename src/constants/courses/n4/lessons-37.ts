import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 37 (passive, から/で materials, location particles). */
export const n4Lesson37: Lesson = {
  id: 'lesson-37',
  number: 37,
  title: {
    en: 'I got scolded by the teacher',
    vi: 'Tôi bị thầy mắng'
  },
  focus: {
    en: 'Use passive for actions received, things done to you, events without a named agent, materials with から/で, and location relations with 中/外/上/下/前/後/右/左.',
    vi: 'Dùng bị động cho hành vi nhận được, việc bị làm, sự kiện không nêu tác nhân, nguyên liệu với から/で, và quan hệ vị trí với 中/外/上/下/前/後/右/左.'
  },
  vocab: [
    {
      word: '{褒|ほ}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to praise', vi: 'khen' }
    },
    {
      word: 'しかります',
      partOfSpeech: 'verb',
      meaning: { en: 'to scold', vi: 'mắng' }
    },
    {
      word: '{誘|さそ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to invite', vi: 'mời, rủ' }
    },
    {
      word: '{招|しょう}{待|たい}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to invite (formally)', vi: 'mời (trang trọng)' }
    },
    {
      word: '{頼|たの}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to ask a favor', vi: 'nhờ' }
    },
    {
      word: '{注|ちゅう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to warn, to caution', vi: 'nhắc nhở' }
    },
    {
      word: 'とります',
      partOfSpeech: 'verb',
      meaning: { en: 'to steal', vi: 'lấy cắp' }
    },
    {
      word: '{踏|ふ}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to step on', vi: 'dẫm, giẫm lên' }
    },
    {
      word: '{壊|こわ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to break, to destroy', vi: 'làm hỏng' }
    },
    {
      word: '{汚|よご}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to make dirty', vi: 'làm bẩn' }
    },
    {
      word: '{行|おこな}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to hold, to carry out [event]', vi: 'tổ chức' }
    },
    {
      word: '{輸|ゆ}{出|しゅつ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to export', vi: 'xuất khẩu' }
    },
    {
      word: '{輸|ゆ}{入|にゅう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to import', vi: 'nhập khẩu' }
    },
    {
      word: '{翻|ほん}{訳|やく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to translate', vi: 'biên dịch' }
    },
    {
      word: '{発|はつ}{明|めい}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to invent', vi: 'phát minh' }
    },
    {
      word: '{発|はっ}{見|けん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to discover', vi: 'phát hiện' }
    },
    {
      word: '{米|こめ}',
      partOfSpeech: 'noun',
      meaning: { en: 'rice (grain)', vi: 'gạo' }
    },
    {
      word: '{麦|むぎ}',
      partOfSpeech: 'noun',
      meaning: { en: 'wheat, barley', vi: 'lúa mạch' }
    },
    {
      word: '{石|せき}{油|ゆ}',
      partOfSpeech: 'noun',
      meaning: { en: 'petroleum, oil', vi: 'dầu mỏ' }
    },
    {
      word: '{原|げん}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'raw materials', vi: 'nguyên liệu' }
    },
    {
      word: 'インスタントラーメン',
      partOfSpeech: 'noun',
      meaning: { en: 'instant noodles', vi: 'instant ramen - mì ăn liền, mì gói' }
    },
    {
      word: 'デート',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'date (romantic)', vi: 'date - hẹn hò' }
    },
    {
      word: '{泥|どろ}{棒|ぼう}',
      partOfSpeech: 'noun',
      meaning: { en: 'thief', vi: 'kẻ trộm' }
    },
    {
      word: '{警|けい}{官|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'police officer', vi: 'cảnh sát' }
    },
    {
      word: '{世|せ}{界|かい}{中|じゅう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'all over the world', vi: 'trên toàn thế giới' }
    },
    {
      word: '～{中|じゅう}',
      partOfSpeech: 'suffix',
      meaning: { en: 'throughout ~', vi: 'toàn ~' }
    },
    {
      word: '～{世|せい}{紀|き}',
      partOfSpeech: 'suffix',
      meaning: { en: 'century', vi: 'thế kỷ ~' }
    },
    {
      word: '{何|なに}{語|ご}',
      partOfSpeech: 'noun',
      meaning: { en: 'what language', vi: 'tiếng gì' }
    },
    {
      word: 'だれか',
      partOfSpeech: 'pronoun',
      meaning: { en: 'someone', vi: 'ai đó' }
    },
    {
      word: 'よかったですね',
      partOfSpeech: 'expression',
      meaning: { en: 'That is great, is it not?', vi: 'Hay quá nhỉ. / Vui quá nhỉ.' }
    },
    {
      word: '{皆|みな}{様|さま}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'everyone (honorific)', vi: 'quý vị' }
    },
    {
      word: '{焼|や}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to burn [家が～: a house]', vi: 'cháy [nhà ~]' }
    },
    {
      word: 'その{後|ご}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: {
        en: 'after that, afterwards (some time later)',
        vi: 'sau đó, từ đó về sau (một thời gian sau)'
      }
    },
    {
      word: '{世|せ}{界|かい}{遺|い}{産|さん}',
      partOfSpeech: 'noun',
      meaning: { en: 'World Heritage site', vi: 'di sản thế giới' }
    },
    {
      word: '{金|きん}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: { en: 'golden color', vi: 'màu vàng' }
    },
    {
      word: '{本|ほん}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'the real thing, genuine', vi: 'đồ thật' }
    },
    {
      word: '{金|きん}',
      partOfSpeech: 'noun',
      meaning: { en: 'gold', vi: 'vàng (kim loại quý)' }
    },
    {
      word: '{美|うつく}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'beautiful', vi: 'đẹp' }
    },
    {
      word: '{豪|ごう}{華|か} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'luxurious', vi: 'sang trọng, hoành tráng' }
    },
    {
      word: '{彫|ちょう}{刻|こく}',
      partOfSpeech: 'noun',
      meaning: { en: 'sculpture, carving', vi: 'điêu khắc' }
    },
    {
      word: '{言|い}い{伝|つた}え',
      partOfSpeech: 'noun',
      meaning: { en: 'legend, tradition', vi: 'truyền thuyết' }
    },
    {
      word: '{鼠|ねずみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'mouse, rat', vi: 'con chuột' }
    }
  ],
  phrases: [
    {
      word: 'きれいですね。',
      partOfSpeech: 'expression',
      meaning: { en: 'It is beautiful, is it not?', vi: 'Đẹp quá nhỉ.' }
    },
    {
      word: '{中|なか}に {入|はい}れますか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Can we go inside?', vi: 'Có vào được bên trong không?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson37-kinkakuji',
      title: { en: 'Visiting Kinkakuji', vi: 'Tham quan Kinkakuji' },
      speakers: [
        { id: 'guide', name: 'ガイド', gender: 'female' },
        { id: 'karina', name: 'カリナ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'guide',
          ja: '{皆|みな}{様|さま}、あちらが {有|ゆう}{名|めい}な {金|きん}{閣|かく}{寺|じ}です。',
          meaning: {
            en: 'Everyone, that famous temple over there is Kinkakuji.',
            vi: 'Thưa quý vị, kia là ngôi chùa Kinkakuji nổi tiếng.'
          }
        },
        {
          speakerId: 'guide',
          ja: '{金|きん}{閣|かく}{寺|じ}は 14{世|せい}{紀|き}に {建|た}てられました。1950{年|ねん}に {一|いち}{度|ど} {焼|や}けて、{再|さい}{建|た}され、1994{年|ねん}に {世|せ}{界|かい}{遺|い}{産|さん}に なりました。',
          meaning: {
            en: 'Kinkakuji was built in the 14th century. It burned once in 1950, was rebuilt, and became a World Heritage site in 1994.',
            vi: 'Chùa Kinkakuji được xây dựng vào thế kỷ 14. Năm 1950 cháy một lần, được xây lại, và năm 1994 trở thành di sản thế giới.'
          }
        },
        {
          speakerId: 'karina',
          ja: 'きれいですね。あの {金|きん}{色|いろ}は {本|ほん}{物|もの}の {金|きん}ですか。',
          meaning: {
            en: 'It is beautiful. Is that gold color real gold?',
            vi: 'Đẹp quá nhỉ. Màu vàng kia có phải vàng thật không?'
          }
        },
        {
          speakerId: 'guide',
          ja: 'はい。{約|やく} 20キロ {使|つか}われました。',
          meaning: {
            en: 'Yes. About 20 kilograms were used.',
            vi: 'Vâng. Khoảng 20 kg vàng đã được dùng.'
          }
        },
        {
          speakerId: 'karina',
          ja: '{中|なか}に {入|はい}れますか。',
          meaning: { en: 'Can we go inside?', vi: 'Có vào được bên trong không?' }
        },
        {
          speakerId: 'guide',
          ja: '{中|なか}は {見|けん}{学|がく}できません。{池|いけ}の {周|まわ}りを {歩|ある}いて ご{覧|らん} ください。',
          meaning: {
            en: 'You cannot tour inside. Please walk around the pond and look.',
            vi: 'Không vào được bên trong. Chi hãy đi quanh hồ và ngắm xem nhé.'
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
          meaning: { en: 'I was praised by my teacher.', vi: 'Tôi được thầy giáo khen.' }
        }
      ],
      clozes: [
        {
          before: '{母|はは}に {買|か}い{物|もの}を ',
          answer: '{頼|たの}まれました',
          after: '。',
          distractors: ['{頼|たの}みました', '{頼|たの}められました', '{頼|たの}ませました'],
          meaning: { en: 'My mother asked me to do the shopping.', vi: 'Tôi bị mẹ nhờ đi mua đồ.' }
        },
        {
          before: '{部|ぶ}{長|ちょう}',
          answer: 'に',
          after: ' {呼|よ}ばれました。',
          distractors: ['が', 'を', 'で'],
          meaning: { en: 'I was called by the department manager.', vi: 'Tôi bị trưởng phòng gọi.' }
        },
        {
          before: '{先|せん}{生|せい}に ',
          answer: '{叱|しか}られました',
          after: '。',
          distractors: ['{叱|しか}りました', '{叱|しか}れました', '{叱|しか}らせました'],
          meaning: { en: 'I was scolded by the teacher.', vi: 'Tôi bị thầy mắng.' }
        }
      ],
      highlights: ['に', 'が'],
      title: { en: 'Passive with a person agent (に)', vi: 'Bị động với tác nhân người (に)' },
      explanation: {
        en: 'When someone does something to you, the doer takes に and you are the subject. Making the passive: Group I: change the sound before ます to the あ row and add れます (い becomes わ): {書|か}きます→{書|か}かれます, {言|い}います→{言|い}われます. Group II: drop ます and add られます: {褒|ほ}めます→{褒|ほ}められます. Group III: します→されます, {来|き}ます→{来|こ}られます (read こられます). The passive verb then conjugates like Group II.',
        vi: 'Khi ai làm gì với bạn, người làm đi với に, còn bạn là chủ ngữ. Cách chia thể bị động: Nhóm I: đổi âm trước ます sang hàng あ rồi thêm れます (い đổi thành わ): {書|か}きます→{書|か}かれます, {言|い}います→{言|い}われます. Nhóm II: bỏ ます, thêm られます: {褒|ほ}めます→{褒|ほ}められます. Nhóm III: します→されます, {来|き}ます→{来|こ}られます (đọc là こられます). Sau đó động từ bị động chia tiếp như nhóm II.'
      },

      examples: [
        {
          ja: '{母|はは}に {買|か}い{物|もの}を {頼|たの}まれました。',
          meaning: { en: 'My mother asked me to shop.', vi: 'Mẹ nhờ tôi mua đồ.' }
        },
        {
          ja: '{部|ぶ}{長|ちょう}に {呼|よ}ばれました。',
          meaning: { en: 'The department head called me in.', vi: 'Tôi bị trưởng phòng gọi lên.' }
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V-passive',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}の {中|なか}で {足|あし}を {踏|ふ}まれました。',
          meaning: {
            en: 'Someone stepped on my foot on the train.',
            vi: 'Tôi bị giẫm vào chân trên tàu điện.'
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
            en: 'My younger brother broke my computer.',
            vi: 'Tôi bị em trai làm hỏng máy tính.'
          }
        },
        {
          before: '{犬|いぬ}に {手|て}',
          answer: 'を',
          after: ' {踏|ふ}まれました。',
          distractors: ['が', 'に', 'で'],
          meaning: { en: 'A dog stepped on my hand.', vi: 'Tôi bị con chó giẫm vào tay.' }
        },
        {
          before: '{電|でん}{車|しゃ}の {中|なか}で {足|あし}を ',
          answer: '{踏|ふ}まれました',
          after: '。',
          distractors: ['{踏|ふ}みました', '{踏|ふ}めました', '{踏|ふ}ませました'],
          meaning: {
            en: 'Someone stepped on my foot on the train.',
            vi: 'Tôi bị giẫm vào chân trên tàu điện.'
          }
        }
      ],
      highlights: ['に', 'を'],
      title: {
        en: 'Passive: something done to your thing',
        vi: 'Bị động: việc bị làm với đồ của mình'
      },
      explanation: {
        en: 'Someone does something to something you own. Often implies annoyance; for a favor use てくれる instead.',
        vi: 'Dùng khi ai đó làm gì với đồ vật hay người thân của mình, thường gây phiền cho mình. Nếu là được giúp thì dùng 〜て くれます.'
      },
      examples: [
        {
          ja: '{弟|おとうと}に パソコンを {壊|こわ}されました。',
          meaning: {
            en: 'My younger brother broke my computer (on me).',
            vi: 'Em trai làm hỏng máy vi tính của tôi.'
          }
        },
        {
          ja: '{犬|いぬ}に {手|て}を {踏|ふ}まれました。',
          meaning: { en: 'A dog stepped on my hand.', vi: 'Tôi bị chó cẫm vào tay.' }
        }
      ]
    },
    {
      pattern: 'N が V-passive (event)',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}で オリンピックが {開|ひら}かれました。',
          meaning: {
            en: 'The Olympics were held in Tokyo.',
            vi: 'Thế vận hội đã được tổ chức ở Tokyo.'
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
            en: "The World Children's Conference will be held in Hiroshima.",
            vi: 'Hội nghị trẻ em thế giới sẽ được tổ chức ở Hiroshima.'
          }
        },
        {
          before: 'この お{寺|てら}は 600{年|ねん}{前|まえ}に ',
          answer: '{建|た}てられました',
          after: '。',
          distractors: ['{建|た}ちました', '{建|た}てました', '{建|た}たれました'],
          meaning: {
            en: 'This temple was built 600 years ago.',
            vi: 'Ngôi chùa này được xây cách đây 600 năm.'
          }
        },
        {
          before: 'この {車|くるま}は {世|せ}{界|かい}{中|じゅう}',
          answer: 'に',
          after: ' {輸|ゆ}{出|しゅつ}されて います。',
          distractors: ['を', 'が', 'で'],
          meaning: {
            en: 'This car is exported all over the world.',
            vi: 'Chiếc xe này được xuất khẩu đi khắp thế giới.'
          }
        }
      ],
      highlights: ['が'],
      title: { en: 'Passive for events (no agent)', vi: 'Bị động sự kiện (không nêu tác nhân)' },
      explanation: {
        en: 'Focus on the event, not who did it. Natural phenomena and public events fit well.',
        vi: 'Khi chỉ cần nói sự việc, không cần nói ai làm, thì dùng bị động. Hay gặp khi nói về sự kiện, công trình, sản phẩm.'
      },
      examples: [
        {
          ja: '{新|あたら}しい {星|ほし}が {見|み}つかりました。',
          meaning: { en: 'A new star was discovered.', vi: 'Một ngôi sao mới được tìm thấy.' }
        },
        {
          ja: '{世|せ}{界|かい}{子|こ}ども{会|かい}{議|ぎ}が {広|ひろ}{島|しま}で {開|ひら}かれます。',
          meaning: {
            en: "The World Children's Conference will be held in Hiroshima.",
            vi: 'Hội nghị trẻ em thế giới sẽ được tổ chức ở Hiroshima.'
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
            en: 'Wine is made from grapes. (how people in general make it)',
            vi: 'Rượu vang được làm từ nho. (nói chung về cách người ta làm)'
          }
        },
        {
          ja: 'この {箱|はこ}は {紙|かみ}で {作|つく}りました。',
          meaning: {
            en: 'I made this box out of paper.',
            vi: 'Tôi đã làm chiếc hộp này bằng giấy.'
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
            en: 'Beer is made from barley. (the material is transformed)',
            vi: 'Bia được làm từ lúa mạch. (nguyên liệu biến đổi, nhìn không ra)'
          }
        },
        {
          before: 'この {机|つくえ}は {木|き}',
          answer: 'で',
          after: ' {作|つく}りました。',
          distractors: ['から', 'に', 'を'],
          meaning: {
            en: 'This desk is made of wood. (the material is visible)',
            vi: 'Cái bàn này được làm bằng gỗ. (nhìn ra chất liệu)'
          }
        },
        {
          before: 'お{酒|さけ}は {米|こめ}',
          answer: 'から',
          after: ' {作|つく}られます。',
          distractors: ['で', 'に', 'を'],
          meaning: {
            en: 'Sake is made from rice. (the material is transformed)',
            vi: 'Rượu sake được làm từ gạo. (nguyên liệu biến đổi, nhìn không ra)'
          }
        }
      ],
      highlights: ['から', 'で', '作'],
      title: { en: 'Materials: から and で', vi: 'Nguyên liệu: から và で' },
      explanation: {
        en: 'から marks a raw material that changes form in the making. で marks a material you can still see in the product.',
        vi: 'から chỉ nguyên liệu bị biến đổi khi làm ra sản phẩm. で chỉ vật liệu vẫn nhìn thấy được trong sản phẩm.'
      },
      examples: [
        {
          ja: 'ビールは {麦|むぎ}から {作|つく}ります。',
          meaning: { en: 'Beer is made from barley.', vi: 'Bia làm từ lúa mạch.' }
        },
        {
          ja: 'この お{酒|さけ}は {米|こめ}から {作|つく}ります。',
          meaning: { en: 'This sake is made from rice.', vi: 'Loại rượu này được làm từ gạo.' }
        }
      ]
    },
    {
      pattern:
        'N の {中|なか} / {外|そと} / {上|うえ} / {下|した} / {前|まえ} / {後|うし}ろ / {右|みぎ} / {左|ひだり}',
      flashcardSentences: [
        {
          ja: 'かばんの {中|なか}に {財|さい}{布|ふ}が {入|はい}って います。',
          meaning: { en: 'My wallet is in the bag.', vi: 'Ví ở trong cặp.' }
        }
      ],

      clozes: [
        {
          before: '{箱|はこ}の {中|なか}',
          answer: 'に',
          after: ' {何|なに}が {入|はい}っていますか。',
          distractors: ['で', 'を', 'へ'],
          meaning: { en: "What's inside the box?", vi: 'Trong hộp có gì vậy?' }
        },
        {
          before: '{眼|め}{鏡|がね}は {机|つくえ}',
          answer: 'の',
          after: ' {上|うえ}に ありますよ。',
          distractors: ['に', 'で', 'が'],
          meaning: { en: 'Your glasses are on the desk.', vi: 'Kính ở trên bàn đấy.' }
        },
        {
          before: '{駅|えき}の {前|まえ}',
          answer: 'で',
          after: ' {友|とも}{達|だち}を {待|ま}ちます。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            en: 'I wait for my friends in front of the station.',
            vi: 'Tôi đợi bạn bè ở trước ga.'
          }
        }
      ],
      highlights: ['中', '外', '上', '下', '前', '後', '右', '左'],
      title: { en: 'Location particles', vi: 'Trợ từ vị trí' },
      explanation: {
        en: 'の links a place noun to a position. に marks the destination for entering.',
        vi: 'N1 の + từ chỉ vị trí nói vị trí so với N1. Thêm に để chỉ nơi đi vào hoặc đặt vào.'
      },
      examples: [
        {
          ja: '{箱|はこ}の {中|なか}に {何|なに}が {入|はい}っていますか。',
          meaning: { en: 'What is inside the box?', vi: 'Trong hộp có gì vậy?' }
        },
        {
          ja: '{眼|め}{鏡|がね}は {机|つくえ}の {上|うえ}に ありますよ。',
          meaning: { en: 'Your glasses are on the desk.', vi: 'Kính ở trên bàn đấy.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson37-history',
      title: { en: 'Horyuji Temple', vi: 'Chùa Horyuji' },
      titleJa: '{法|ほう}{隆|りゅう}{寺|じ}',

      lines: [
        {
          ja: '{法|ほう}{隆|りゅう}{寺|じ}は {奈|な}{良|ら}に ある {古|ふる}い お{寺|てら}です。',
          meaning: {
            en: 'Horyuji is an old temple in Nara.',
            vi: 'Horyuji là một ngôi chùa cổ ở Nara.'
          }
        },
        {
          ja: 'この お{寺|てら}は 607{年|ねん}に {建|た}てられました。',
          meaning: {
            en: 'This temple was built in 607.',
            vi: 'Ngôi chùa này được xây vào năm 607.'
          }
        },
        {
          ja: '{世|せ}{界|かい}で いちばん {古|ふる}い {木|き}の {建|たて}{物|もの}だと {言|い}われています。',
          meaning: {
            en: 'It is said to be the oldest wooden building in the world.',
            vi: 'Người ta nói đây là công trình bằng gỗ cổ nhất thế giới.'
          }
        },
        {
          ja: '1993{年|ねん}に {世|せ}{界|かい}{遺|い}{産|さん}に {選|えら}ばれました。',
          meaning: {
            en: 'In 1993 it was chosen as a World Heritage site.',
            vi: 'Năm 1993 chùa được chọn là Di sản Thế giới.'
          }
        },
        {
          ja: '{今|いま}も {世|せ}{界|かい}{中|じゅう}から {大|おお}{勢|ぜい}の {人|ひと}が {見|み}に {来|き}ます。',
          meaning: {
            en: 'Even today, crowds of people come from all over the world to see it.',
            vi: 'Ngày nay vẫn có rất nhiều người từ khắp thế giới đến tham quan.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When was Horyuji built?', vi: 'Chùa Horyuji được xây khi nào?' },
          ja: '{法|ほう}{隆|りゅう}{寺|じ}は いつ {建|た}てられましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'In 607', vi: 'Năm 607' },
              ja: '607{年|ねん}'
            },
            {
              id: 'b',
              label: { en: 'In 1993', vi: 'Năm 1993' },
              ja: '1993{年|ねん}'
            },
            {
              id: 'c',
              label: { en: 'In 1607', vi: 'Năm 1607' },
              ja: '1607{年|ねん}'
            },
            {
              id: 'd',
              label: { en: 'In 701', vi: 'Năm 701' },
              ja: '701{年|ねん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What was Horyuji chosen as?', vi: 'Chùa Horyuji được chọn làm gì?' },
          ja: '{法|ほう}{隆|りゅう}{寺|じ}は {何|なに}に {選|えら}ばれましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A World Heritage site', vi: 'Di sản Thế giới' },
              ja: '{世|せ}{界|かい}{遺|い}{産|さん}'
            },
            {
              id: 'b',
              label: { en: 'The best park in Japan', vi: 'Công viên đẹp nhất Nhật Bản' },
              ja: '{日|に}{本|ほん}{一|いち}の {公|こう}{園|えん}'
            },
            {
              id: 'c',
              label: { en: 'A new museum', vi: 'Một bảo tàng mới' },
              ja: '{新|あたら}しい {博|はく}{物|ぶつ}{館|かん}'
            },
            {
              id: 'd',
              label: { en: 'A national university', vi: 'Một trường đại học quốc lập' },
              ja: '{国|こく}{立|りつ}{大|だい}{学|がく}'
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
      title: { en: 'Accidents and incidents', vi: 'Tai nạn và vụ án' },
      introTerm: {
        ja: '{事|じ}{故|こ}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: 'ぶつかる',
          meaning: { en: 'to collide, to bump', vi: 'đâm, va chạm' }
        },
        {
          ja: 'ひき{逃|に}げ',

          meaning: { en: 'hit-and-run', vi: 'đâm người rồi bỏ chạy' }
        },
        {
          ja: '{逮|たい}{捕|ほ}',

          meaning: { en: 'arrest', vi: 'bắt giữ' }
        },
        {
          ja: 'ハイジャック',
          meaning: { en: 'hijacking', vi: 'cướp máy bay' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{金|きん}{閣|かく}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Kinkakuji Temple (Kyoto)', vi: 'Chùa Kinkakuji (Kyoto)' }
        },
        {
          word: '{法|ほう}{隆|りゅう}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Hōryūji Temple (Nara)', vi: 'Chùa Hōryūji (Nara)' }
        },
        {
          word: '{東|とう}{大|だい}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Tōdaiji Temple (Nara)', vi: 'Chùa Todaiji' }
        }
      ]
    }
  ]
};
