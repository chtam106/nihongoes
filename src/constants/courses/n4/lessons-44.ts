import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 44 (〜すぎます, 〜やすい/にくい, Nを Adj く/に します, Nに します). */
export const n4Lesson44: Lesson<Bilingual> = {
  id: 'lesson-44',
  number: 44,
  title: {
    vi: 'Tôi ăn nhiều bánh quá',
    en: 'I ate too much cake'
  },
  focus: {
    vi: 'Nói quá mức với 〜すぎます, mô tả dễ/khó với 〜やすい/にくい, thay đổi đối tượng với Nを Adj く/に します, và nói lựa chọn với Nに します.',
    en: 'Say that something is too much with 〜すぎます, describe what is easy or hard to do with 〜やすい/にくい, change something with Nを Adj く/に します, and state a choice with Nに します.'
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
      word: '{眠|ねむ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngủ',
        en: 'to sleep'
      }
    },
    {
      word: '{乾|かわ}きます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'khô [áo sơ mi ~]',
        en: 'to dry [a shirt ~]'
      }
    },
    {
      word: 'ぬれます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'ướt [áo sơ mi ~]',
        en: 'to get wet [a shirt ~]'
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
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xảy ra [tai nạn ~]',
        en: 'to happen [an accident ~]'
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
      word: '{危|き}{険|けん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nguy hiểm',
        en: 'dangerous'
      }
    },
    {
      word: '{濃|こ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đặc, đậm',
        en: 'strong, thick, dark (drinks, taste, color)'
      }
    },
    {
      word: '{薄|うす}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'loãng, nhạt, mỏng',
        en: 'weak, bland, pale, thin'
      }
    },
    {
      word: '{厚|あつ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'dày (sách, vải)',
        en: 'thick (books, cloth)'
      }
    },
    {
      word: '{太|ふと}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'to, dày (nét, vật)',
        en: 'thick, fat (lines, objects)'
      }
    },
    {
      word: '{細|ほそ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mảnh, mỏng (nét, vật)',
        en: 'thin, slender (lines, objects)'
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
        vi: 'thức ăn phụ, món ăn kèm cơm',
        en: 'side dish (eaten with rice)'
      }
    },
    {
      word: '{量|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lượng, số lượng',
        en: 'amount, quantity'
      }
    },
    {
      word: '～{倍|ばい}',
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
        vi: 'twin - phòng đôi',
        en: 'twin room'
      }
    },
    {
      word: '{洗|せん}{濯|たく}{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'áo quần giặt',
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
        vi: 'ghét, không thích',
        en: 'to dislike, to show dislike'
      }
    },
    {
      word: 'また',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hơn nữa, lại',
        en: 'moreover, again'
      }
    },
    {
      word: 'うまく',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'tốt, giỏi',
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
        vi: 'biểu hiện, cách nói',
        en: 'expression, way of saying something'
      }
    },
    {
      word: '{例|たと}えば',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'ví dụ',
        en: 'for example'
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
        vi: 'những từ/cái này',
        en: 'these (words, things)'
      }
    },
    {
      word: '{縁|えん}{起|ぎ}が {悪|わる}い',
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
        vi: 'shampoo - dầu gội (～を します: gội đầu)',
        en: "shampoo (～を します: to wash one's hair)"
      }
    },
    {
      word: 'ショート',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'short - ngắn (tóc)',
        en: 'short (hair)'
      }
    }
  ],
  phrases: [
    {
      word: 'どう なさいますか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chị muốn làm gì?',
        en: 'What would you like to have done?'
      }
    },
    {
      word: 'どういう ふうに なさいますか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chị muốn cắt như thế nào?',
        en: 'How would you like it cut?'
      }
    },
    {
      word: '～ みたい に して ください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh hãy cắt như ~.',
        en: 'Please cut it like ~.'
      }
    },
    {
      word: 'これで よろしいでしょうか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Như thế này được chưa ạ?',
        en: 'Is this all right? (very polite)'
      }
    },
    {
      word: '［どうも］ お{疲|つか}れさまでした。',
      partOfSpeech: 'expression',
      speech: 'おつかれさまでした。',
      meaning: {
        vi: 'Xong rồi ạ, cảm ơn chị. (nhân viên nói với khách hàng)',
        en: 'All done. Thank you. (staff to a customer)'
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
          ja: 'いらっしゃいませ。{今日|きょう}は どう なさいますか。',
          meaning: {
            vi: 'Xin chào. Hôm nay chị muốn làm gì ạ?',
            en: 'Welcome. What would you like to have done today?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'カットを お{願|ねが}い します。',
          meaning: {
            vi: 'Cho tôi cắt tóc.',
            en: 'A haircut, please.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'かしこまりました。まず シャンプーから どうぞ。',
          meaning: {
            vi: 'Vâng ạ. Trước tiên mời chị gội đầu.',
            en: "Certainly. Let's start with a shampoo. This way, please."
          }
        },
        {
          speakerId: 'stylist',
          ja: 'どういう ふうに なさいますか。',
          meaning: {
            vi: 'Chị muốn cắt như thế nào ạ?',
            en: 'How would you like it cut?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ショートが {好|す}きです。この {写|しゃ}{真|しん}みたいに して ください。',
          meaning: {
            vi: 'Tôi thích cắt ngắn. Anh hãy cắt như trong tấm ảnh này.',
            en: 'I like it short. Please cut it like in this photo.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'いい スタイルですね。',
          meaning: {
            vi: 'Kiểu tóc đẹp đấy.',
            en: "That's a nice style."
          }
        },
        {
          speakerId: 'stylist',
          ja: '{前|まえ}の {長|なが}さは これで よろしいでしょうか。',
          meaning: {
            vi: 'Độ dài phía trước như thế này được chưa ạ?',
            en: 'Is this length all right in the front?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'もう {少|すこ}し {短|みじか}く してください。',
          meaning: {
            vi: 'Cắt ngắn thêm một chút nữa nhé.',
            en: 'Please cut it a little shorter.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'できました。どうも お{疲|つか}れさまでした。',
          meaning: {
            vi: 'Xong rồi ạ. Cảm ơn chị.',
            en: 'All done. Thank you.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとう ございました。',
          meaning: {
            vi: 'Cảm ơn anh nhiều.',
            en: 'Thank you very much.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ます すぎます / Adj すぎます',
      flashcardSentences: [
        {
          ja: 'この {靴|くつ}は {大|おお}きすぎます。',
          meaning: {
            vi: 'Đôi giày này to quá.',
            en: 'These shoes are too big.'
          }
        },
        {
          ja: 'ゆうべ お{酒|さけ}を {飲|の}みすぎました。',
          meaning: {
            vi: 'Tối qua tôi uống quá nhiều rượu.',
            en: 'I drank too much alcohol last night.'
          }
        }
      ],
      clozes: [
        {
          before: 'ゆうべ お{酒|さけ}を ',
          answer: '{飲|の}み',
          after: 'すぎました。',
          distractors: ['{飲|の}む', '{飲|の}んで', '{飲|の}んだ'],
          meaning: {
            vi: 'Tối qua tôi uống rượu quá nhiều.',
            en: 'I drank too much last night.'
          }
        },
        {
          before: 'この セーターは ',
          answer: '{大|おお}き',
          after: 'すぎます。',
          distractors: ['{大|おお}きい', '{大|おお}きく', '{大|おお}きな'],
          meaning: {
            vi: 'Cái áo len này to quá.',
            en: 'This sweater is too big.'
          }
        },
        {
          before: '{最|さい}{近|きん}の {車|くるま}は {操|そう}{作|さ}が {簡|かん}{単|たん}',
          answer: 'すぎて',
          after: '、{運|うん}{転|てん}が おもしろくないです。',
          distractors: ['なすぎて', 'すぎで', 'くすぎて'],
          meaning: {
            vi: 'Xe ô tô gần đây thao tác đơn giản quá nên lái chẳng thú vị.',
            en: "Cars these days are too simple to operate, so driving isn't fun."
          }
        }
      ],
      title: {
        vi: 'Quá mức (〜すぎます)',
        en: 'Too much (〜すぎます)'
      },
      explanation: {
        vi: 'Động từ thể ます + すぎます, tính từ い (bỏ い) + すぎます, hoặc tính từ な (bỏ な) + すぎます cho thấy hành động hoặc trạng thái vượt quá mức thích hợp, thường là điều không mong muốn.',
        en: 'A verb in the ます form (without ます) + すぎます, an い-adjective (without い) + すぎます, or a な-adjective (without な) + すぎます shows that an action or a state goes beyond what is right. It is usually something you do not want.'
      },

      examples: [
        {
          ja: 'ゆうべ お{酒|さけ}を {飲|の}みすぎました。',
          meaning: {
            vi: 'Tối qua tôi uống quá nhiều rượu.',
            en: 'I drank too much alcohol last night.'
          }
        },
        {
          ja: 'この セーターは {大|おお}きすぎます。',
          meaning: {
            vi: 'Cái áo len này rộng quá.',
            en: 'This sweater is too large.'
          }
        },
        {
          ja: '{最|さい}{近|きん}の {車|くるま}は {操|そう}{作|さ}が {簡|かん}{単|たん}すぎて、{運|うん}{転|てん}が おもしろくないです。',
          meaning: {
            vi: 'Ô tô gần đây thao tác đơn giản quá, nên việc lái xe không thú vị.',
            en: "Recent cars are too simple to operate, so driving them isn't interesting."
          }
        }
      ]
    },
    {
      pattern: 'V-ます やすい / V-ます にくい',
      flashcardSentences: [
        {
          ja: 'この ペンは {書|か}きやすいです。',
          meaning: {
            vi: 'Cây bút này dễ viết.',
            en: 'This pen is easy to write with.'
          }
        },
        {
          ja: 'この コップは {割|わ}れやすいです。',
          meaning: {
            vi: 'Cái cốc này dễ vỡ.',
            en: 'This glass breaks easily.'
          }
        }
      ],
      clozes: [
        {
          before: 'この パソコンは ',
          answer: '{使|つか}い',
          after: 'やすいです。',
          distractors: ['{使|つか}う', '{使|つか}って', '{使|つか}え'],
          meaning: {
            vi: 'Cái máy tính này dễ dùng.',
            en: 'This computer is easy to use.'
          }
        },
        {
          before: '{白|しろ}い シャツは {汚|よご}れ',
          answer: 'やすい',
          after: 'です。',
          distractors: ['にくい', 'たい', 'ながら'],
          meaning: {
            vi: 'Áo sơ mi trắng dễ bẩn.',
            en: 'White shirts get dirty easily.'
          }
        },
        {
          before: 'この {本|ほん}は {字|じ}が {大|おお}きくて、',
          answer: '{読|よ}み',
          after: 'やすいです。',
          distractors: ['{読|よ}む', '{読|よ}め', '{読|よ}んで'],
          meaning: {
            vi: 'Cuốn sách này chữ to nên dễ đọc.',
            en: "The print in this book is large, so it's easy to read."
          }
        }
      ],
      title: {
        vi: 'Dễ ~ (〜やすい)',
        en: 'Easy to ~ (〜やすい)'
      },
      explanation: {
        vi: 'Gốc ます + やすい: với động từ ý chí nghĩa "dễ làm", với động từ không ý chí nghĩa "dễ xảy ra". Chia như tính từ い.',
        en: 'The ます stem + やすい: with verbs for things you do on purpose, it means "easy to do". With verbs for things that just happen, it means "happens easily". It conjugates like an い-adjective.'
      },

      examples: [
        {
          ja: 'この パソコンは {使|つか}いやすいです。',
          meaning: {
            vi: 'Cái máy vi tính này dễ sử dụng.',
            en: 'This computer is easy to use.'
          }
        },
        {
          ja: '{白|しろ}い シャツは {汚|よご}れやすいです。',
          meaning: {
            vi: 'Áo sơ mi trắng dễ bẩn.',
            en: 'White shirts get dirty easily.'
          }
        }
      ]
    },
    {
      pattern: 'V-ます にくい',
      flashcardSentences: [
        {
          ja: 'この {薬|くすり}は {飲|の}みにくいです。',
          meaning: {
            vi: 'Thuốc này khó uống.',
            en: 'This medicine is hard to take.'
          }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}の {日|ひ}は {洗|せん}{濯|たく}{物|もの}が {乾|かわ}き',
          answer: 'にくい',
          after: 'です。',
          distractors: ['やすい', 'たい', 'ながら'],
          meaning: {
            vi: 'Ngày mưa quần áo giặt khó khô.',
            en: "Laundry doesn't dry easily on rainy days."
          }
        },
        {
          before: 'この コップは {割|わ}れ',
          answer: 'にくくて',
          after: '、{安|あん}{全|ぜん}ですよ。',
          distractors: ['にくいて', 'にくいで', 'にくく'],
          meaning: {
            vi: 'Cái cốc này khó vỡ nên an toàn đấy.',
            en: "This glass doesn't break easily, so it's safe."
          }
        },
        {
          before: 'この {薬|くすり}は {苦|にが}くて ',
          answer: '{飲|の}み',
          after: 'にくいです。',
          distractors: ['{飲|の}む', '{飲|の}んで', '{飲|の}め'],
          meaning: {
            vi: 'Thuốc này đắng nên khó uống.',
            en: "This medicine is bitter, so it's hard to take."
          }
        }
      ],
      title: {
        vi: 'Khó ~ (〜にくい)',
        en: 'Hard to ~ (〜にくい)'
      },
      explanation: {
        vi: 'Gốc ます + にくい: khó làm, hoặc khó xảy ra. Ví dụ: {読|よ}みます -> {読|よ}みにくい (khó đọc), {割|わ}れます -> {割|わ}れにくい (khó vỡ). Ngược với 〜やすい. Chia như tính từ い ({読|よ}みにくくて, {読|よ}みにくかった) và đứng được trước danh từ.',
        en: 'The ます stem + にくい: hard to do, or does not happen easily. For example: {読|よ}みます -> {読|よ}みにくい (hard to read), {割|わ}れます -> {割|わ}れにくい (does not break easily). It is the opposite of 〜やすい. It conjugates like an い-adjective ({読|よ}みにくくて, {読|よ}みにくかった) and can go before a noun.'
      },

      examples: [
        {
          ja: '{東|とう}{京|きょう}は {住|す}みにくいです。',
          meaning: {
            vi: 'Tokyo khó sống.',
            en: 'Tokyo is a hard place to live.'
          }
        },
        {
          ja: '{雨|あめ}の {日|ひ}は {洗|せん}{濯|たく}{物|もの}が {乾|かわ}きにくいです。',
          meaning: {
            vi: 'Ngày mưa thì quần áo giặt khó khô.',
            en: "On rainy days, laundry doesn't dry easily."
          }
        },
        {
          ja: 'この コップは {割|わ}れにくくて、{安|あん}{全|ぜん}ですよ。',
          meaning: {
            vi: 'Cái cốc này khó vỡ nên an toàn lắm.',
            en: "This glass is hard to break, so it's safe."
          }
        }
      ]
    },
    {
      pattern: 'N を Adj く/に します',
      flashcardSentences: [
        {
          ja: '{部|へ}{屋|や}を きれいに します。',
          meaning: {
            vi: 'Tôi dọn phòng cho sạch sẽ.',
            en: "I'm going to clean up the room."
          }
        },
        {
          ja: '{音|おと}を {小|ちい}さく して ください。',
          meaning: {
            vi: 'Hãy vặn nhỏ tiếng lại.',
            en: 'Please turn the sound down.'
          }
        }
      ],
      clozes: [
        {
          before: '{音|おと}を ',
          answer: '{大|おお}きく',
          after: ' して ください。',
          distractors: ['{大|おお}きい', '{大|おお}きに', '{大|おお}きな'],
          meaning: {
            vi: 'Hãy vặn to âm thanh lên.',
            en: 'Please turn the sound up.'
          }
        },
        {
          before: '{部|へ}{屋|や}を ',
          answer: 'きれいに',
          after: ' します。',
          distractors: ['きれいく', 'きれいな', 'きれい'],
          meaning: {
            vi: 'Tôi dọn phòng cho sạch.',
            en: "I'm going to make the room clean."
          }
        },
        {
          before: '{塩|しお}の {量|りょう}を {半|はん}{分|ぶん}',
          answer: 'に',
          after: ' しました。',
          distractors: ['く', 'で', 'を'],
          meaning: {
            vi: 'Tôi đã giảm lượng muối xuống còn một nửa.',
            en: 'I cut the amount of salt in half.'
          }
        }
      ],
      title: {
        vi: 'Làm cho ~ (N を Adj く/に します)',
        en: 'Make something ~ (N を Adj く/に します)'
      },
      explanation: {
        vi: 'Khác với 〜く/に なります (chủ thể tự thay đổi), N を tính từ い く します hoặc N を tính từ な に します là làm cho đối tượng thay đổi. N を N に します là đổi thành một mức, một số lượng nào đó.',
        en: 'With 〜く/に なります, something changes by itself. With N を い-adjective (い -> く) します or N を な-adjective に します, someone makes it change. N を N に します changes something to a certain level or amount.'
      },

      examples: [
        {
          ja: '{音|おと}を {大|おお}きく します。',
          meaning: {
            vi: 'Tôi chỉnh âm thanh to hơn.',
            en: "I'm going to turn the sound up."
          }
        },
        {
          ja: '{部|へ}{屋|や}を きれいに します。',
          meaning: {
            vi: 'Tôi làm sạch phòng.',
            en: "I'm going to clean the room."
          }
        },
        {
          ja: '{塩|しお}の {量|りょう}を {半|はん}{分|ぶん}に しました。',
          meaning: {
            vi: 'Tôi giảm lượng muối xuống còn một nửa.',
            en: 'I reduced the amount of salt to half.'
          }
        }
      ]
    },
    {
      pattern: 'N に します',
      flashcardSentences: [
        {
          ja: '{飲|の}み{物|もの}は コーヒーに します。',
          meaning: {
            vi: 'Đồ uống thì tôi chọn cà phê.',
            en: "For my drink, I'll have coffee."
          }
        }
      ],
      clozes: [
        {
          before: '{部|へ}{屋|や}は シングル',
          answer: 'に',
          after: ' しますか、ツインに しますか。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Bạn chọn phòng đơn hay phòng đôi?',
            en: 'Would you like a single room or a twin room?'
          }
        },
        {
          before: '{会|かい}{議|ぎ}は あした',
          answer: 'に',
          after: ' します。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Cuộc họp tôi quyết định để vào ngày mai.',
            en: "I've decided to have the meeting tomorrow."
          }
        },
        {
          before: '{飲|の}み{物|もの}は コーヒーに ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'あります', 'できます'],
          meaning: {
            vi: 'Đồ uống thì tôi chọn cà phê.',
            en: "For my drink, I'll have coffee."
          }
        }
      ],
      title: {
        vi: 'Chọn/quyết định ~ (N に します)',
        en: 'Choose or decide on ~ (N に します)'
      },
      explanation: {
        vi: 'N に します biểu thị sự lựa chọn hoặc quyết định: loại phòng, đồ uống, ngày họp, v.v.',
        en: 'N に します expresses a choice or a decision: a type of room, a drink, the day of a meeting, etc.'
      },

      examples: [
        {
          ja: '{部|へ}{屋|や}は シングルに しますか、ツインに しますか。',
          meaning: {
            vi: 'Anh/chị dùng phòng đơn hay phòng đôi ạ?',
            en: 'Will you take a single room or a twin room?'
          }
        },
        {
          ja: '{会|かい}{議|ぎ}は あしたに します。',
          meaning: {
            vi: 'Cuộc họp để ngày mai.',
            en: "We'll have the meeting tomorrow."
          }
        }
      ]
    }
  ]
};
