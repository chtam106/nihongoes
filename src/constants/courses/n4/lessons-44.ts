import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 44 (〜すぎます, 〜やすい / にくい, N1 を 〜く / 〜に します, N に します). */
export const n4Lesson44: Lesson<Bilingual> = {
  id: 'lesson-44',
  number: 44,
  title: {
    vi: 'Tôi ăn nhiều bánh quá',
    en: 'I ate too much cake'
  },
  focus: {
    vi: 'Nói quá mức với 〜すぎます, nói dễ hay khó với 〜やすい / 〜にくい, nói làm cho thứ gì đó thay đổi với 〜く / 〜に します, và nói lựa chọn với N に します.',
    en: 'Say that something is too much with 〜すぎます, describe what is easy or hard to do with 〜やすい / 〜にくい, say that you change something with 〜く / 〜に します, and state a choice with N に します.'
  },
  vocab: [
    {
      word: '{泣|な}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khóc',
        en: 'to cry'
      }
    },
    {
      word: '{笑|わら}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cười',
        en: 'to laugh, to smile'
      }
    },
    {
      word: '{乾|かわ}きます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'khô [シャツが〜: áo sơ mi khô]',
        en: 'to dry [シャツが〜: a shirt dries]'
      }
    },
    {
      word: 'ぬれます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'ướt [シャツが〜: áo sơ mi ướt]',
        en: 'to get wet [シャツが〜: a shirt gets wet]'
      }
    },
    {
      word: '{滑|すべ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị trượt, trượt chân',
        en: 'to slip'
      }
    },
    {
      word: '{調|ちょう}{節|せつ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'điều chỉnh',
        en: 'to adjust'
      }
    },
    {
      word: '{安|あん}{全|ぜん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'an toàn',
        en: 'safe'
      }
    },
    {
      word: '{濃|こ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đặc, đậm (đồ uống, vị, màu, ...)',
        en: 'strong, dark, rich (drinks, taste, color, ...)'
      }
    },
    {
      word: '{薄|うす}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'loãng, nhạt (đồ uống, vị, màu, ...); mỏng (sách, vải, ...)',
        en: 'weak, bland, pale (drinks, taste, color, ...); thin (books, cloth, ...)'
      }
    },
    {
      word: '{厚|あつ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'dày (sách, vải, chăn, ...)',
        en: 'thick (books, cloth, blankets, ...)'
      }
    },
    {
      word: '{太|ふと}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'to, đậm (đường kẻ, nét chữ, sợi dây, ...)',
        en: 'bold, fat (lines, handwriting, strings, ...)'
      }
    },
    {
      word: '{細|ほそ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mảnh, nhỏ (đường kẻ, nét chữ, sợi dây, ...)',
        en: 'thin, fine (lines, handwriting, strings, ...)'
      }
    },
    {
      word: '{空|くう}{気|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'không khí',
        en: 'air'
      }
    },
    {
      word: '{涙|なみだ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nước mắt',
        en: 'tears'
      }
    },
    {
      word: '{和|わ}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'món ăn kiểu Nhật',
        en: 'Japanese-style food'
      }
    },
    {
      word: '{洋|よう}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'món ăn kiểu Tây',
        en: 'Western-style food'
      }
    },
    {
      word: 'おかず',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'món ăn với cơm (thịt, cá, rau, ...)',
        en: 'dish eaten with rice (meat, fish, vegetables, ...)'
      }
    },
    {
      word: '{量|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lượng (muối, nước, cơm, ...)',
        en: 'amount (of salt, water, rice, ...)'
      }
    },
    {
      word: '〜{倍|ばい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'gấp ~ lần',
        en: '~ times (as much)'
      }
    },
    {
      word: 'シングル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'single - phòng đơn',
        en: 'single room'
      }
    },
    {
      word: 'ツイン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'twin - phòng đôi (có hai giường đơn)',
        en: 'twin room (with two single beds)'
      }
    },
    {
      word: '{洗|せん}{濯|たく}{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quần áo giặt, đồ giặt',
        en: 'laundry'
      }
    },
    {
      word: '{ＤＶＤ|ディーブイディー}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'DVD',
        en: 'DVD'
      }
    },
    {
      word: '{嫌|いや}がります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tỏ ra khó chịu, không thích (nói về người khác)',
        en: 'to show dislike (said of other people)'
      }
    },
    {
      word: 'うまく',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'giỏi, khéo, suôn sẻ (đi với động từ)',
        en: 'well, skillfully'
      }
    },
    {
      word: '{順|じゅん}{序|じょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trình tự',
        en: 'order, sequence'
      }
    },
    {
      word: '{安|あん}{心|しん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'yên tâm',
        en: 'relieved, at ease'
      }
    },
    {
      word: '{表|ひょう}{現|げん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cách diễn đạt, cách nói',
        en: 'expression, way of saying something'
      }
    },
    {
      word: '{別|わか}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chia tay',
        en: 'to part, to break up'
      }
    },
    {
      word: 'これら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'những cái này, những điều này',
        en: 'these, these things'
      }
    },
    {
      word: '{縁|えん}{起|ぎ}が{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'xui, không may',
        en: 'unlucky, a bad omen'
      }
    },
    {
      word: 'カット',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cut - cắt tóc',
        en: 'haircut'
      }
    },
    {
      word: 'シャンプー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'shampoo - dầu gội (〜を します: gội đầu)',
        en: "shampoo (〜を します: to wash one's hair)"
      }
    },
    {
      word: 'ショート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'short - kiểu tóc ngắn',
        en: 'short hairstyle'
      }
    }
  ],
  phrases: [
    {
      word: 'どうなさいますか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị muốn làm tóc thế nào ạ? (thợ làm tóc hỏi khách)',
        en: 'What would you like to have done? (hairdresser to a customer)'
      }
    },
    {
      word: 'どういうふうになさいますか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị muốn cắt kiểu như thế nào ạ? (thợ cắt tóc hỏi khách)',
        en: 'How would you like it cut? (hairdresser to a customer)'
      }
    },
    {
      word: '〜みたいにしてください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị cắt giống ~ giúp tôi nhé. (nói với thợ cắt tóc)',
        en: 'Please cut it like ~. (to a hairdresser)'
      }
    },
    {
      word: 'これでよろしいでしょうか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Như thế này được chưa ạ?',
        en: 'Is this all right? (very polite)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson44-salon',
      title: {
        vi: 'Cắt như trong ảnh này',
        en: 'Please cut it like in this photo'
      },
      summary: {
        vi: 'Chị Lee đến tiệm cắt tóc và nói với thợ kiểu tóc mình muốn.',
        en: 'Ms. Lee goes to a hair salon and tells the stylist what haircut she wants.'
      },
      speakers: [
        {
          id: 'stylist',
          name: '美容師',
          gender: 'female'
        },
        {
          id: 'lee',
          name: 'リー',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'stylist',
          ja: 'いらっしゃいませ。{今日|きょう}はどうなさいますか？',
          meaning: {
            vi: 'Xin chào. Hôm nay chị muốn làm gì ạ?',
            en: 'Welcome. What would you like to have done today?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'カットをお{願|ねが}いします。',
          meaning: {
            vi: 'Cho tôi cắt tóc.',
            en: 'A haircut, please.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'かしこまりました。どういうふうになさいますか？',
          meaning: {
            vi: 'Vâng ạ. Chị muốn cắt như thế nào ạ?',
            en: 'Certainly. How would you like it cut?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ショートが{好|す}きです。この{写|しゃ}{真|しん}みたいにしてください。',
          meaning: {
            vi: 'Tôi thích kiểu tóc ngắn. Chị cắt giống trong ảnh này giúp tôi nhé.',
            en: 'I like it short. Please cut it like in this photo.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'すてきですね。では、まずシャンプーからどうぞ。',
          meaning: {
            vi: 'Kiểu này đẹp quá ạ. Vậy mời chị gội đầu trước ạ.',
            en: "That's lovely. Let's start with a shampoo, then. This way, please."
          }
        },
        {
          speakerId: 'lee',
          ja: 'はい。',
          meaning: {
            vi: 'Vâng.',
            en: 'All right.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'シャンプーが{終|お}わりました。これからカットを{始|はじ}めます。',
          meaning: {
            vi: 'Gội đầu xong rồi ạ. Giờ tôi bắt đầu cắt nhé.',
            en: "The shampoo is done. I'll start cutting now."
          }
        },
        {
          speakerId: 'lee',
          ja: 'お{願|ねが}いします。',
          meaning: {
            vi: 'Vâng, nhờ chị.',
            en: 'Yes, please.'
          }
        },
        {
          speakerId: 'stylist',
          ja: '{前|まえ}の{長|なが}さはこれでよろしいでしょうか？',
          meaning: {
            vi: 'Độ dài phía trước như thế này được chưa ạ?',
            en: 'Is this length all right in the front?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'もう{少|すこ}し{短|みじか}くしてください。',
          meaning: {
            vi: 'Cắt ngắn thêm một chút nữa nhé.',
            en: 'Please cut it a little shorter.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'かしこまりました。……はい、できました。どうもお{疲|つか}れさまでした。',
          meaning: {
            vi: 'Vâng ạ... Xong rồi ạ. Cảm ơn chị.',
            en: 'Certainly... All done. Thank you.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとうございました。',
          meaning: {
            vi: 'Cảm ơn chị nhiều.',
            en: 'Thank you very much.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ます / Adj ＋ すぎます',
      flashcardSentences: [
        {
          ja: 'この{靴|くつ}は{大|おお}きすぎます。',
          meaning: {
            vi: 'Đôi giày này to quá.',
            en: 'These shoes are too big.'
          }
        },
        {
          ja: 'ゆうべお{酒|さけ}を{飲|の}みすぎました。',
          meaning: {
            vi: 'Tối qua tôi uống quá nhiều rượu.',
            en: 'I drank too much alcohol last night.'
          }
        }
      ],
      clozes: [
        {
          before: 'ゆうべお{酒|さけ}を',
          answer: '{飲|の}み',
          after: 'すぎました。',
          distractors: ['{飲|の}む', '{飲|の}んで', '{飲|の}んだ'],
          meaning: {
            vi: 'Tối qua tôi uống rượu quá nhiều.',
            en: 'I drank too much last night.'
          }
        },
        {
          before: 'このセーターは',
          answer: '{大|おお}き',
          after: 'すぎます。',
          distractors: ['{大|おお}きい', '{大|おお}きく', '{大|おお}きな'],
          meaning: {
            vi: 'Cái áo len này to quá.',
            en: 'This sweater is too big.'
          }
        },
        {
          before: '{最|さい}{近|きん}の{車|くるま}は{操|そう}{作|さ}が{簡|かん}{単|たん}',
          answer: 'すぎて',
          after: '、{運|うん}{転|てん}がおもしろくないです。',
          distractors: ['なすぎて', 'すぎで', 'くすぎて'],
          meaning: {
            vi: 'Ô tô gần đây thao tác đơn giản quá nên lái chẳng thú vị.',
            en: "Cars these days are too simple to operate, so driving isn't fun."
          }
        }
      ],
      title: {
        vi: 'Quá mức',
        en: 'Too much'
      },
      explanation: {
        vi: '〜すぎます nói một việc hay một trạng thái quá mức cần thiết, nên thường mang ý không tốt.\n- Động từ: bỏ ます ({飲|の}みます → {飲|の}みすぎます).\n- Tính từ い: bỏ い ({大|おお}きい → {大|おお}きすぎます). Riêng いい thành よすぎます.\n- Tính từ な: bỏ な ({簡|かん}{単|たん}な → {簡|かん}{単|たん}すぎます).\nすぎます chia như động từ nhóm II: {飲|の}みすぎる, {飲|の}みすぎない, {飲|の}みすぎた, {飲|の}みすぎて.\nKhen "ngon quá" thì nói とても おいしいです, không dùng すぎます.',
        en: '〜すぎます says that an action or a state goes beyond what is right, so it usually means something bad.\n- Verbs: drop ます ({飲|の}みます → {飲|の}みすぎます).\n- い-adjectives: drop い ({大|おお}きい → {大|おお}きすぎます). The exception is いい, which becomes よすぎます.\n- な-adjectives: drop な ({簡|かん}{単|たん}な → {簡|かん}{単|たん}すぎます).\nすぎます conjugates like a Group 2 verb: {飲|の}みすぎる, {飲|の}みすぎない, {飲|の}みすぎた, {飲|の}みすぎて.\nTo praise food as "so good", say とても おいしいです, not すぎます.'
      },

      examples: [
        {
          ja: 'ゆうべお{酒|さけ}を{飲|の}みすぎました。',
          meaning: {
            vi: 'Tối qua tôi uống quá nhiều rượu.',
            en: 'I drank too much alcohol last night.'
          }
        },
        {
          ja: 'このセーターは{大|おお}きすぎます。',
          meaning: {
            vi: 'Cái áo len này rộng quá.',
            en: 'This sweater is too large.'
          }
        },
        {
          ja: '{最|さい}{近|きん}の{車|くるま}は{操|そう}{作|さ}が{簡|かん}{単|たん}すぎて、{運|うん}{転|てん}がおもしろくないです。',
          meaning: {
            vi: 'Ô tô gần đây thao tác đơn giản quá nên lái chẳng thú vị.',
            en: "Cars these days are too simple to operate, so driving isn't fun."
          }
        },
        {
          ja: 'いくら{好|す}きでも、{飲|の}みすぎると、{体|からだ}に{悪|わる}いですよ。',
          meaning: {
            vi: 'Dù thích đến mấy, uống nhiều quá cũng không tốt cho sức khỏe đâu.',
            en: 'No matter how much you like it, drinking too much is bad for your health.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{泣|な}いているんですか？',
            meaning: {
              vi: 'Chị đang khóc à?',
              en: 'Are you crying?'
            },
            dialogueGroup: 'qa-44-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、{笑|わら}いすぎて、{涙|なみだ}が{出|で}たんです。',
            meaning: {
              vi: 'Không, tôi cười nhiều quá nên chảy cả nước mắt.',
              en: 'No, I laughed so hard that tears came out.'
            },
            dialogueGroup: 'qa-44-1-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-ます ＋ やすい / にくい',
      flashcardSentences: [
        {
          ja: 'このペンは{書|か}きやすいです。',
          meaning: {
            vi: 'Cây bút này dễ viết.',
            en: 'This pen is easy to write with.'
          }
        },
        {
          ja: 'このコップは{割|わ}れやすいです。',
          meaning: {
            vi: 'Cái cốc này dễ vỡ.',
            en: 'This glass breaks easily.'
          }
        },
        {
          ja: 'この{薬|くすり}は{飲|の}みにくいです。',
          meaning: {
            vi: 'Thuốc này khó uống.',
            en: 'This medicine is hard to take.'
          }
        }
      ],
      clozes: [
        {
          before: 'このパソコンは',
          answer: '{使|つか}い',
          after: 'やすいです。',
          distractors: ['{使|つか}う', '{使|つか}って', '{使|つか}え'],
          meaning: {
            vi: 'Cái máy tính này dễ dùng.',
            en: 'This computer is easy to use.'
          }
        },
        {
          before: 'この{薬|くすり}は{砂|さ}{糖|とう}を{入|い}れると、{飲|の}み',
          answer: 'やすく',
          after: 'なりますよ。',
          distractors: ['やすい', 'やすくて', 'やすいに'],
          meaning: {
            vi: 'Thuốc này cho thêm đường vào thì sẽ dễ uống đấy.',
            en: 'This medicine gets easier to take if you add sugar.'
          }
        },
        {
          before: 'このコップは{割|わ}れ',
          answer: 'にくくて',
          after: '、{安|あん}{全|ぜん}ですよ。',
          distractors: ['やすくて', 'にくいて', 'にくいくて'],
          meaning: {
            vi: 'Cái cốc này khó vỡ nên an toàn đấy.',
            en: "This glass doesn't break easily, so it's safe."
          }
        }
      ],
      title: {
        vi: 'Dễ ~, khó ~',
        en: 'Easy to ~, hard to ~'
      },
      explanation: {
        vi: 'Bỏ ます rồi thêm やすい (dễ) hoặc にくい (khó): {使|つか}います → {使|つか}いやすい, {使|つか}いにくい.\n- Việc mình chủ động làm ({使|つか}います, {住|す}みます): làm việc đó dễ hay khó.\n- Việc tự xảy ra ({汚|よご}れます, {乾|かわ}きます): việc đó dễ hay khó xảy ra.\nやすい và にくい chia như tính từ い: {割|わ}れにくくて, {飲|の}みやすく なります.',
        en: 'Drop ます and add やすい (easy) or にくい (hard): {使|つか}います → {使|つか}いやすい, {使|つか}いにくい.\n- Things you do on purpose ({使|つか}います, {住|す}みます): easy or hard to do.\n- Things that happen by themselves ({汚|よご}れます, {乾|かわ}きます): happen easily, or do not happen easily.\nやすい and にくい conjugate like い-adjectives: {割|わ}れにくくて, {飲|の}みやすく なります.'
      },

      examples: [
        {
          ja: 'このパソコンは{使|つか}いやすいです。',
          meaning: {
            vi: 'Cái máy vi tính này dễ sử dụng.',
            en: 'This computer is easy to use.'
          }
        },
        {
          ja: '{東|とう}{京|きょう}は{住|す}みにくいです。',
          meaning: {
            vi: 'Tokyo khó sống.',
            en: 'Tokyo is a hard place to live.'
          }
        },
        {
          ja: '{白|しろ}いシャツは{汚|よご}れやすいです。',
          meaning: {
            vi: 'Áo sơ mi trắng dễ bẩn.',
            en: 'White shirts get dirty easily.'
          }
        },
        {
          ja: '{雨|あめ}の{日|ひ}は{洗|せん}{濯|たく}{物|もの}が{乾|かわ}きにくいです。',
          meaning: {
            vi: 'Ngày mưa thì quần áo giặt khó khô.',
            en: "On rainy days, laundry doesn't dry easily."
          }
        },
        {
          ja: 'この{薬|くすり}は{砂|さ}{糖|とう}を{入|い}れると、{飲|の}みやすくなりますよ。',
          meaning: {
            vi: 'Thuốc này cho thêm đường vào thì sẽ dễ uống đấy.',
            en: 'This medicine gets easier to take if you add sugar.'
          }
        },
        {
          ja: 'このコップは{割|わ}れにくくて、{安|あん}{全|ぜん}ですよ。',
          meaning: {
            vi: 'Cái cốc này khó vỡ nên an toàn đấy.',
            en: "This glass doesn't break easily, so it's safe."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{田舎|いなか}と{町|まち}とどちらが{住|す}みやすいですか？',
            meaning: {
              vi: 'Ở quê và ở phố, nơi nào dễ sống hơn?',
              en: 'Which is easier to live in, the country or the city?'
            },
            dialogueGroup: 'qa-44-2-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{田舎|いなか}のほうが{住|す}みやすいです。{物|ぶっ}{価|か}も{安|やす}いし、{空|くう}{気|き}もきれいですから。',
            meaning: {
              vi: 'Ở quê dễ sống hơn. Giá cả rẻ mà không khí cũng trong lành.',
              en: 'The country is easier to live in. Prices are low, and the air is clean too.'
            },
            dialogueGroup: 'qa-44-2-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 を い-adj-く / な-adj に / N2 に します',
      flashcardSentences: [
        {
          ja: '{部屋|へや}をきれいにします。',
          meaning: {
            vi: 'Tôi dọn phòng cho sạch sẽ.',
            en: "I'm going to clean up the room."
          }
        },
        {
          ja: '{音|おと}を{小|ちい}さくしてください。',
          meaning: {
            vi: 'Hãy vặn nhỏ tiếng lại.',
            en: 'Please turn the sound down.'
          }
        }
      ],
      clozes: [
        {
          before: '{音|おと}を',
          answer: '{大|おお}きく',
          after: 'してください。',
          distractors: ['{大|おお}きい', '{大|おお}きに', '{大|おお}きな'],
          meaning: {
            vi: 'Hãy vặn to âm thanh lên.',
            en: 'Please turn the sound up.'
          }
        },
        {
          before: '{部屋|へや}を',
          answer: 'きれいに',
          after: 'します。',
          distractors: ['きれいく', 'きれいな', 'きれい'],
          meaning: {
            vi: 'Tôi dọn phòng cho sạch.',
            en: "I'm going to make the room clean."
          }
        },
        {
          before: '{塩|しお}の{量|りょう}を{半|はん}{分|ぶん}',
          answer: 'に',
          after: 'しました。',
          distractors: ['く', 'で', 'を'],
          meaning: {
            vi: 'Tôi đã giảm lượng muối xuống còn một nửa.',
            en: 'I cut the amount of salt in half.'
          }
        }
      ],
      title: {
        vi: 'Làm cho thay đổi',
        en: 'Making something change'
      },
      explanation: {
        vi: 'Dùng khi có người chủ động làm cho một thứ (N1) thay đổi. Câu là N1 を 〜く / 〜に します:\n- Tính từ い: đổi い thành く ({大|おお}きく します).\n- Tính từ な: thay な bằng に (きれいに します).\n- Danh từ: thêm に để nói đổi N1 thành N2, hay gặp với số lượng ({半|はん}{分|ぶん}に します).\nLưu ý: [〜く / 〜に なります](n5-19: い-adj-く / な-adj に / N に なります) nói N1 tự thay đổi, còn 〜く / 〜に します nói có người làm cho N1 thay đổi: {音|おと}が {大|おお}きく なります (âm thanh to lên), {音|おと}を {大|おお}きく します (chỉnh âm thanh to hơn).',
        en: 'Use it when someone makes a thing (N1) change. The sentence is N1 を 〜く / 〜に します:\n- い-adjectives: change い to く ({大|おお}きく します).\n- な-adjectives: replace な with に (きれいに します).\n- Nouns: add に to say that N1 is changed into N2, often an amount ({半|はん}{分|ぶん}に します).\nNote: [〜く / 〜に なります](n5-19: い-adj-く / な-adj に / N に なります) says that N1 changes by itself, while 〜く / 〜に します says that someone makes N1 change: {音|おと}が {大|おお}きく なります (the sound gets louder), {音|おと}を {大|おお}きく します (turn the sound up).'
      },

      examples: [
        {
          ja: '{音|おと}を{大|おお}きくします。',
          meaning: {
            vi: 'Tôi chỉnh âm thanh to hơn.',
            en: "I'm going to turn the sound up."
          }
        },
        {
          ja: '{部屋|へや}をきれいにします。',
          meaning: {
            vi: 'Tôi làm sạch phòng.',
            en: "I'm going to clean the room."
          }
        },
        {
          ja: '{塩|しお}の{量|りょう}を{半|はん}{分|ぶん}にしました。',
          meaning: {
            vi: 'Tôi giảm lượng muối xuống còn một nửa.',
            en: 'I reduced the amount of salt to half.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'もう{夜|よる}{遅|おそ}いですから、{静|しず}かにしていただけませんか？',
            meaning: {
              vi: 'Đã khuya rồi, anh làm ơn giữ yên lặng được không ạ?',
              en: "It's late at night, so could you please be quiet?"
            },
            dialogueGroup: 'qa-44-3-1',
            speaker: {
              name: '受付',
              gender: 'female'
            }
          },
          {
            ja: 'はい。すみません。',
            meaning: {
              vi: 'Vâng. Tôi xin lỗi.',
              en: "Yes. I'm sorry."
            },
            dialogueGroup: 'qa-44-3-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N に します',
      flashcardSentences: [
        {
          ja: '{飲|の}み{物|もの}はコーヒーにします。',
          meaning: {
            vi: 'Đồ uống thì tôi chọn cà phê.',
            en: "For my drink, I'll have coffee."
          }
        }
      ],
      clozes: [
        {
          before: '{部屋|へや}はシングル',
          answer: 'に',
          after: 'しますか、ツインにしますか？',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Anh/Chị chọn phòng đơn hay phòng đôi?',
            en: 'Would you like a single room or a twin room?'
          }
        },
        {
          before: '{会|かい}{議|ぎ}はあしたに',
          answer: 'します',
          after: '。',
          distractors: ['{言|い}います', '{思|おも}います', '{行|い}きます'],
          meaning: {
            vi: 'Tôi quyết định họp vào ngày mai.',
            en: "I've decided to have the meeting tomorrow."
          }
        },
        {
          before: '{飲|の}み{物|もの}',
          answer: 'は',
          after: 'コーヒーにします。',
          distractors: ['で', 'に', 'へ'],
          meaning: {
            vi: 'Đồ uống thì tôi chọn cà phê.',
            en: "For my drink, I'll have coffee."
          }
        }
      ],
      title: {
        vi: 'Chọn, quyết định',
        en: 'Choosing, deciding'
      },
      explanation: {
        vi: 'N に します: chọn hoặc quyết định N, hay dùng khi gọi món, chọn phòng, chọn ngày, ...\nThứ được đem ra chọn thường đi với は: {飲|の}み{物|もの}は コーヒーに します.\nKhác với [N1 を N2 に します](n4-44: N1 を い-adj-く / な-adj に / N2 に します): ở đây không làm thay đổi thứ gì, chỉ chọn N.',
        en: 'N に します: choose or decide on N, often used when you order food, pick a room, set a day, ...\nWhat you are choosing for usually takes は: {飲|の}み{物|もの}は コーヒーに します.\nThis is different from [N1 を N2 に します](n4-44: N1 を い-adj-く / な-adj に / N2 に します): here nothing is changed, you only choose N.'
      },

      examples: [
        {
          ja: '{会|かい}{議|ぎ}はあしたにします。',
          meaning: {
            vi: 'Tôi quyết định họp vào ngày mai.',
            en: "I've decided to have the meeting tomorrow."
          }
        },
        {
          ja: '{飲|の}み{物|もの}はコーヒーにします。',
          meaning: {
            vi: 'Đồ uống thì tôi chọn cà phê.',
            en: "For my drink, I'll have coffee."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{部屋|へや}はシングルにしますか、ツインにしますか？',
            meaning: {
              vi: 'Anh chọn phòng đơn hay phòng đôi?',
              en: 'Will you take a single room or a twin room?'
            },
            dialogueGroup: 'qa-44-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'シングルにします。',
            meaning: {
              vi: 'Tôi chọn phòng đơn.',
              en: "I'll take a single room."
            },
            dialogueGroup: 'qa-44-4-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
