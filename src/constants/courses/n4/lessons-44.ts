import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 44 (〜すぎます, 〜やすい/にくい, Nを Adj く/に します, Nに します). */
export const n4Lesson44: Lesson = {
  id: 'lesson-44',
  number: 44,
  title: {
    en: 'I ate too much cake',
    vi: 'Tôi ăn nhiều bánh quá'
  },
  focus: {
    en: 'Say something is excessive with 〜すぎます, describe ease or difficulty with 〜やすい/にくい, change something with Nを Adj く/に します, and state a choice with Nに します.',
    vi: 'Nói quá mức với 〜すぎます, mô tả dễ/khó với 〜やすい/にくい, thay đổi đối tượng với Nを Adj く/に します, và nói lựa chọn với Nに します.'
  },
  vocab: [
    {
      word: '{泣|な}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to cry', vi: 'khóc' }
    },
    {
      word: '{笑|わら}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to laugh', vi: 'cười' }
    },
    {
      word: '{眠|ねむ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to sleep', vi: 'ngủ' }
    },
    {
      word: '{乾|かわ}きます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to dry [シャツが～: a shirt]', vi: 'khô [áo sơ-mi ~]' }
    },
    {
      word: 'ぬれます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to get wet [シャツが～: a shirt]', vi: 'ướt [áo sơ-mi ~]' }
    },
    {
      word: '{滑|すべ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to slip', vi: 'bị trượt, trượt chân' }
    },
    {
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to happen [事故が～: an accident]', vi: 'xảy ra [tai nạn ~]' }
    },
    {
      word: '{調|ちょう}{節|せつ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to adjust', vi: 'điều chỉnh' }
    },
    {
      word: '{安|あん}{全|ぜん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'safe', vi: 'an toàn' }
    },
    {
      word: '{危|き}{険|けん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'dangerous', vi: 'nguy hiểm' }
    },
    {
      word: '{濃|こ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'strong, thick, dark', vi: 'đặc, đậm' }
    },
    {
      word: '{薄|うす}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'thin, weak, pale', vi: 'loãng, nhạt, mỏng' }
    },
    {
      word: '{厚|あつ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'thick', vi: 'dày (sách, vải)' }
    },
    {
      word: '{太|ふと}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'thick (lines, objects)', vi: 'to, dày (nét, vật)' }
    },
    {
      word: '{細|ほそ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'thin (lines, objects)', vi: 'mảnh, mỏng (nét, vật)' }
    },
    {
      word: '{空|くう}{気|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'air, atmosphere', vi: 'không khí' }
    },
    {
      word: '{涙|なみだ}',
      partOfSpeech: 'noun',
      meaning: { en: 'tear', vi: 'nước mắt' }
    },
    {
      word: '{和|わ}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: { en: 'Japanese food', vi: 'món ăn kiểu Nhật' }
    },
    {
      word: '{洋|よう}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: { en: 'Western food', vi: 'món ăn kiểu Tây' }
    },
    {
      word: 'おかず',
      partOfSpeech: 'noun',
      meaning: { en: 'side dish', vi: 'thức ăn phụ, món ăn kèm cơm' }
    },
    {
      word: '{量|りょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'amount, quantity', vi: 'lượng, số lượng' }
    },
    {
      word: '～{倍|ばい}',
      partOfSpeech: 'suffix',
      meaning: { en: '～ times (as much)', vi: 'gấp ~ lần' }
    },
    {
      word: 'シングル',
      partOfSpeech: 'noun',
      meaning: { en: 'single (hotel room)', vi: 'single - phòng đơn' }
    },
    {
      word: 'ツイン',
      partOfSpeech: 'noun',
      meaning: { en: 'twin (hotel room)', vi: 'twin - phòng đôi' }
    },
    {
      word: '{洗|せん}{濯|たく}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'laundry', vi: 'áo quần giặt' }
    },
    {
      word: 'ＤＶＤ',
      partOfSpeech: 'noun',
      meaning: { en: 'DVD', vi: 'DVD' }
    },
    {
      word: '{嫌|いや}がります',
      partOfSpeech: 'verb',
      meaning: { en: 'to dislike, to show dislike', vi: 'ghét, không thích' }
    },
    {
      word: 'また',
      partOfSpeech: 'adverb',
      meaning: { en: 'also, again, moreover', vi: 'hơn nữa, lại' }
    },
    {
      word: 'うまく',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'well, skillfully', vi: 'tốt, giỏi' }
    },
    {
      word: '{順|じゅん}{序|じょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'order, sequence', vi: 'trình tự' }
    },
    {
      word: '{安|あん}{心|しん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'relieved, at ease', vi: 'yên tâm' }
    },
    {
      word: '{表|ひょう}{現|げん}',
      partOfSpeech: 'noun',
      meaning: { en: 'expression, way of saying', vi: 'biểu hiện, cách nói' }
    },
    {
      word: '{例|たと}えば',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { en: 'for example', vi: 'ví dụ' }
    },
    {
      word: '{別|わか}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to part, to separate', vi: 'chia tay' }
    },
    {
      word: 'これら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { en: 'these (words/things)', vi: 'những từ/cái này' }
    },
    {
      word: '{縁|えん}{起|ぎ}が {悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      meaning: { en: 'unlucky, bad omen', vi: 'xui, không may' }
    }
  ],
  phrases: [
    {
      word: 'どう なさいますか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What would you like to have done?', vi: 'Chị muốn làm gì?' }
    },
    {
      word: 'カット',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'cut (haircut)', vi: 'cut - cắt tóc' }
    },
    {
      word: 'シャンプー',
      partOfSpeech: 'noun',
      meaning: {
        en: 'shampoo (～を します: to wash hair)',
        vi: 'shampoo - dầu gội (～を します: gội đầu)'
      }
    },
    {
      word: 'どういう ふうに なさいますか。',
      partOfSpeech: 'expression',
      meaning: { en: 'How would you like it done?', vi: 'Chị muốn cắt như thế nào?' }
    },
    {
      word: 'ショート',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'short (hair)', vi: 'short - ngắn (tóc)' }
    },
    {
      word: '～ みたい に して ください。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please make it like ~.', vi: 'Anh hãy cắt như ~.' }
    },
    {
      word: 'これで よろしいでしょうか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Is this alright?', vi: 'Như thế này được chưa ạ?' }
    },
    {
      word: '［どうも］ お{疲|つか}れさまでした。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Thank you, we are finished. (staff to customer)',
        vi: 'Xong rồi ạ, cảm ơn chị. (nhân viên nói với khách hàng)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson44-salon',
      title: { en: 'Like in this photo', vi: 'Cắt như trong ảnh này' },
      speakers: [
        { id: 'stylist', name: '美容師', gender: 'female' },
        { id: 'lee', name: 'リー', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'stylist',
          ja: 'いらっしゃいませ。{今日|きょう}は どう なさいますか。',
          meaning: {
            en: 'Welcome. What would you like today?',
            vi: 'Xin chào. Hôm nay chị muốn làm gì ạ?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'カットを お{願|ねが}い します。',
          meaning: { en: 'A haircut, please.', vi: 'Cho tôi cắt tóc.' }
        },
        {
          speakerId: 'stylist',
          ja: 'かしこまりました。まず シャンプーから どうぞ。',
          meaning: {
            en: 'Certainly. Please start with a shampoo.',
            vi: 'Vâng ạ. Trước tiên mời chị gội đầu.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'どういう ふうに なさいますか。',
          meaning: { en: 'How would you like it cut?', vi: 'Chị muốn cắt như thế nào ạ?' }
        },
        {
          speakerId: 'lee',
          ja: 'ショートが {好|す}きです。この {写|しゃ}{真|しん}みたいに して ください。',
          meaning: {
            en: 'I like it short. Please make it like in this photo.',
            vi: 'Tôi thích cắt ngắn. Anh hãy cắt như trong tấm ảnh này.'
          }
        },
        {
          speakerId: 'stylist',
          ja: 'いい スタイルですね。',
          meaning: { en: 'That is a nice style.', vi: 'Kiểu tóc đẹp đấy.' }
        },
        {
          speakerId: 'stylist',
          ja: '{前|まえ}の {長|なが}さは これで よろしいでしょうか。',
          meaning: {
            en: 'Is this length for the front alright?',
            vi: 'Độ dài phía trước như thế này được chưa ạ?'
          }
        },
        {
          speakerId: 'lee',
          ja: 'もう {少|すこ}し {短|みじか}く してください。',
          meaning: { en: 'Please cut it a little shorter.', vi: 'Cắt ngắn thêm một chút nữa nhé.' }
        },
        {
          speakerId: 'stylist',
          ja: 'できました。どうも お{疲|つか}れさまでした。',
          meaning: { en: 'It is done. Thank you very much.', vi: 'Xong rồi ạ. Cảm ơn chị.' }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとう ございました。',
          meaning: { en: 'Thank you very much.', vi: 'Cảm ơn anh nhiều.' }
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
          meaning: { en: 'These shoes are too big.', vi: 'Đôi giày này to quá.' }
        },
        {
          ja: 'ゆうべ お{酒|さけ}を {飲|の}みすぎました。',
          meaning: {
            en: 'I drank too much last night.',
            vi: 'Tối qua tôi đã uống quá nhiều rượu.'
          }
        }
      ],
      clozes: [
        {
          before: 'ゆうべ お{酒|さけ}を ',
          answer: '{飲|の}み',
          after: 'すぎました。',
          distractors: ['{飲|の}む', '{飲|の}んで', '{飲|の}んだ'],
          meaning: { en: 'I drank too much last night.', vi: 'Tối qua tôi uống rượu quá nhiều.' }
        },
        {
          before: 'この セーターは ',
          answer: '{大|おお}き',
          after: 'すぎます。',
          distractors: ['{大|おお}きい', '{大|おお}きく', '{大|おお}きな'],
          meaning: { en: 'This sweater is too big.', vi: 'Cái áo len này to quá.' }
        },
        {
          before: '{最|さい}{近|きん}の {車|くるま}は {操|そう}{作|さ}が {簡|かん}{単|たん}',
          answer: 'すぎて',
          after: '、{運|うん}{転|てん}が おもしろくないです。',
          distractors: ['なすぎて', 'すぎで', 'くすぎて'],
          meaning: {
            en: "Cars these days are too easy to operate, so driving isn't fun.",
            vi: 'Xe ô tô gần đây thao tác đơn giản quá nên lái chẳng thú vị.'
          }
        }
      ],
      highlights: ['すぎ'],
      title: { en: 'Too much (〜すぎます)', vi: 'Quá mức (〜すぎます)' },
      explanation: {
        en: 'Verb masu-stem + すぎます, i-adj (drop い) + すぎます, or na-adj stem + すぎます shows an action or state has gone beyond what is appropriate. It often describes something undesirable.',
        vi: 'Động từ thể ます + すぎます, tính từ い (bỏ い) + すぎます, hoặc tính từ な (bỏ な) + すぎます cho thấy hành động hoặc trạng thái vượt quá mức thích hợp, thường là điều không mong muốn.'
      },

      examples: [
        {
          ja: 'ゆうべ お{酒|さけ}を {飲|の}みすぎました。',
          meaning: {
            en: 'I drank too much alcohol last night.',
            vi: 'Tối qua tôi uống quá nhiều rượu.'
          }
        },
        {
          ja: 'この セーターは {大|おお}きすぎます。',
          meaning: { en: 'This sweater is too big.', vi: 'Cái áo len này rộng quá.' }
        },
        {
          ja: '{最|さい}{近|きん}の {車|くるま}は {操|そう}{作|さ}が {簡|かん}{単|たん}すぎて、{運|うん}{転|てん}が おもしろくないです。',
          meaning: {
            en: 'Recent cars are too simple to operate, so driving is not fun.',
            vi: 'Ô-tô gần đây thao tác đơn giản quá, nên việc lái xe không thú vị.'
          }
        }
      ]
    },
    {
      pattern: 'V-ます やすい / V-ます にくい',
      flashcardSentences: [
        {
          ja: 'この ペンは {書|か}きやすいです。',
          meaning: { en: 'This pen is easy to write with.', vi: 'Cây bút này dễ viết.' }
        },
        {
          ja: 'この コップは {割|わ}れやすいです。',
          meaning: { en: 'This glass breaks easily.', vi: 'Cái cốc này dễ vỡ.' }
        }
      ],
      clozes: [
        {
          before: 'この パソコンは ',
          answer: '{使|つか}い',
          after: 'やすいです。',
          distractors: ['{使|つか}う', '{使|つか}って', '{使|つか}え'],
          meaning: { en: 'This computer is easy to use.', vi: 'Cái máy tính này dễ dùng.' }
        },
        {
          before: '{白|しろ}い シャツは {汚|よご}れ',
          answer: 'やすい',
          after: 'です。',
          distractors: ['にくい', 'たい', 'ながら'],
          meaning: { en: 'White shirts get dirty easily.', vi: 'Áo sơ mi trắng dễ bẩn.' }
        },
        {
          before: 'この {本|ほん}は {字|じ}が {大|おお}きくて、',
          answer: '{読|よ}み',
          after: 'やすいです。',
          distractors: ['{読|よ}む', '{読|よ}め', '{読|よ}んで'],
          meaning: {
            en: 'This book has large print, so it is easy to read.',
            vi: 'Cuốn sách này chữ to nên dễ đọc.'
          }
        }
      ],
      highlights: ['やすい'],
      title: { en: 'Easy to ~ (〜やすい)', vi: 'Dễ ~ (〜やすい)' },
      explanation: {
        en: 'Verb masu-stem + やすい means easy to do (volitional verbs) or prone to happen (non-volitional verbs). It conjugates like an i-adjective.',
        vi: 'Gốc ます + やすい: với động từ ý chí nghĩa "dễ làm", với động từ không ý chí nghĩa "dễ xảy ra". Chia như tính từ い.'
      },

      examples: [
        {
          ja: 'この パソコンは {使|つか}いやすいです。',
          meaning: { en: 'This computer is easy to use.', vi: 'Cái máy vi tính này dễ sử dụng.' }
        },
        {
          ja: '{白|しろ}い シャツは {汚|よご}れやすいです。',
          meaning: { en: 'White shirts get dirty easily.', vi: 'Áo sơ-mi trắng dễ bẩn.' }
        }
      ]
    },
    {
      pattern: 'V-ます にくい',
      flashcardSentences: [
        {
          ja: 'この {薬|くすり}は {飲|の}みにくいです。',
          meaning: { en: 'This medicine is hard to swallow.', vi: 'Thuốc này khó uống.' }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}の {日|ひ}は {洗|せん}{濯|たく}{物|もの}が {乾|かわ}き',
          answer: 'にくい',
          after: 'です。',
          distractors: ['やすい', 'たい', 'ながら'],
          meaning: {
            en: "On rainy days the laundry doesn't dry easily.",
            vi: 'Ngày mưa quần áo giặt khó khô.'
          }
        },
        {
          before: 'この コップは {割|わ}れ',
          answer: 'にくくて',
          after: '、{安|あん}{全|ぜん}ですよ。',
          distractors: ['にくいて', 'にくいで', 'にくく'],
          meaning: {
            en: "This cup doesn't break easily, so it's safe.",
            vi: 'Cái cốc này khó vỡ nên an toàn đấy.'
          }
        },
        {
          before: 'この {薬|くすり}は {苦|にが}くて ',
          answer: '{飲|の}み',
          after: 'にくいです。',
          distractors: ['{飲|の}む', '{飲|の}んで', '{飲|の}め'],
          meaning: {
            en: 'This medicine is bitter and hard to take.',
            vi: 'Thuốc này đắng nên khó uống.'
          }
        }
      ],
      highlights: ['にくい'],
      title: { en: 'Hard to ~ (〜にくい)', vi: 'Khó ~ (〜にくい)' },
      explanation: {
        en: 'V-ます stem + にくい: hard to do, or unlikely to happen. For example: {読|よ}みます -> {読|よ}みにくい (hard to read), {割|わ}れます -> {割|わ}れにくい (hard to break). The opposite is 〜やすい. It conjugates like an い-adjective ({読|よ}みにくくて, {読|よ}みにくかった) and can go before a noun.',
        vi: 'Gốc ます + にくい: khó làm, hoặc khó xảy ra. Ví dụ: {読|よ}みます -> {読|よ}みにくい (khó đọc), {割|わ}れます -> {割|わ}れにくい (khó vỡ). Ngược với 〜やすい. Chia như tính từ い ({読|よ}みにくくて, {読|よ}みにくかった) và đứng được trước danh từ.'
      },

      examples: [
        {
          ja: '{東|とう}{京|きょう}は {住|す}みにくいです。',
          meaning: { en: 'Tokyo is hard to live in.', vi: 'Tokyo khó sống.' }
        },
        {
          ja: '{雨|あめ}の {日|ひ}は {洗|せん}{濯|たく}{物|もの}が {乾|かわ}きにくいです。',
          meaning: {
            en: 'On rainy days laundry is hard to dry.',
            vi: 'Ngày mưa thì quần áo giặt khó khô.'
          }
        },
        {
          ja: 'この コップは {割|わ}れにくくて、{安|あん}{全|ぜん}ですよ。',
          meaning: {
            en: 'This cup is hard to break, so it is safe.',
            vi: 'Cái cốc này khó vỡ nên an toàn lắm.'
          }
        }
      ]
    },
    {
      pattern: 'N を Adj く/に します',
      flashcardSentences: [
        {
          ja: '{部|へ}{屋|や}を きれいに します。',
          meaning: { en: "I'll tidy up the room.", vi: 'Tôi dọn phòng cho sạch sẽ.' }
        },
        {
          ja: '{音|おと}を {小|ちい}さく して ください。',
          meaning: { en: 'Please turn the sound down.', vi: 'Hãy vặn nhỏ tiếng lại.' }
        }
      ],
      clozes: [
        {
          before: '{音|おと}を ',
          answer: '{大|おお}きく',
          after: ' して ください。',
          distractors: ['{大|おお}きい', '{大|おお}きに', '{大|おお}きな'],
          meaning: { en: 'Please turn up the volume.', vi: 'Hãy vặn to âm thanh lên.' }
        },
        {
          before: '{部|へ}{屋|や}を ',
          answer: 'きれいに',
          after: ' します。',
          distractors: ['きれいく', 'きれいな', 'きれい'],
          meaning: { en: 'I clean up the room.', vi: 'Tôi dọn phòng cho sạch.' }
        },
        {
          before: '{塩|しお}の {量|りょう}を {半|はん}{分|ぶん}',
          answer: 'に',
          after: ' しました。',
          distractors: ['く', 'で', 'を'],
          meaning: {
            en: 'I cut the amount of salt in half.',
            vi: 'Tôi đã giảm lượng muối xuống còn một nửa.'
          }
        }
      ],
      highlights: ['を', 'く', 'に', 'し'],
      title: {
        en: 'Make something ~ (N を Adj く/に します)',
        vi: 'Làm cho ~ (N を Adj く/に します)'
      },
      explanation: {
        en: 'Unlike 〜く/に なります (the subject changes), N を i-adj く します or N を na-adj に します means you deliberately change something. N を N に します sets an amount.',
        vi: 'Khác với 〜く/に なります (chủ thể tự thay đổi), N を tính từ い く します hoặc N を tính từ な に します là làm cho đối tượng thay đổi. N を N に します là đổi thành một mức, một số lượng nào đó.'
      },

      examples: [
        {
          ja: '{音|おと}を {大|おお}きく します。',
          meaning: { en: 'I will turn the sound up.', vi: 'Tôi chỉnh âm thanh to hơn.' }
        },
        {
          ja: '{部|へ}{屋|や}を きれいに します。',
          meaning: { en: 'I will clean the room.', vi: 'Tôi làm sạch phòng.' }
        },
        {
          ja: '{塩|しお}の {量|りょう}を {半|はん}{分|ぶん}に しました。',
          meaning: {
            en: 'I reduced the amount of salt to half.',
            vi: 'Tôi giảm lượng muối xuống còn một nửa.'
          }
        }
      ]
    },
    {
      pattern: 'N に します',
      flashcardSentences: [
        {
          ja: '{飲|の}み{物|もの}は コーヒーに します。',
          meaning: { en: "I'll have coffee to drink.", vi: 'Đồ uống thì tôi chọn cà phê.' }
        }
      ],
      clozes: [
        {
          before: '{部|へ}{屋|や}は シングル',
          answer: 'に',
          after: ' しますか、ツインに しますか。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            en: 'Would you like a single room or a twin?',
            vi: 'Bạn chọn phòng đơn hay phòng đôi?'
          }
        },
        {
          before: '{会|かい}{議|ぎ}は あした',
          answer: 'に',
          after: ' します。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            en: "We'll make the meeting tomorrow.",
            vi: 'Cuộc họp tôi quyết định để vào ngày mai.'
          }
        },
        {
          before: '{飲|の}み{物|もの}は コーヒーに ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'あります', 'できます'],
          meaning: { en: "I'll have coffee to drink.", vi: 'Đồ uống thì tôi chọn cà phê.' }
        }
      ],
      highlights: ['に', 'し'],
      title: { en: 'Decide on ~ (N に します)', vi: 'Chọn/quyết định ~ (N に します)' },
      explanation: {
        en: 'N に します expresses a choice or decision: a room type, a drink, a date, and so on.',
        vi: 'N に します biểu thị sự lựa chọn hoặc quyết định: loại phòng, đồ uống, ngày họp, v.v.'
      },

      examples: [
        {
          ja: '{部|へ}{屋|や}は シングルに しますか、ツインに しますか。',
          meaning: {
            en: 'Will you take a single room or a twin room?',
            vi: 'Anh/chị dùng phòng đơn hay phòng đôi ạ?'
          }
        },
        {
          ja: '{会|かい}{議|ぎ}は あしたに します。',
          meaning: {
            en: 'I have decided to hold the meeting tomorrow.',
            vi: 'Cuộc họp để ngày mai.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson44-taboo',
      title: { en: 'Words to avoid at weddings', vi: 'Từ nên tránh trong đám cưới' },
      titleJa: '{結|けっ}{婚|こん}{式|しき}で {避|さ}ける {言|こと}{葉|ば}',

      lines: [
        {
          ja: '{日|に}{本|ほん}では {結|けっ}{婚|こん}{式|しき}で {使|つか}わない ほうが いい {言|こと}{葉|ば}が あります。',
          meaning: {
            en: 'In Japan there are words you had better not use at weddings.',
            vi: 'Ở Nhật có những từ không nên dùng trong lễ cưới.'
          }
        },
        {
          ja: 'たとえば 「{別|わか}れる」や 「{嫌|いや}がる」などは {縁|えん}{起|ぎ}が {悪|わる}いので、{人|ひと}は うまく {言|こと}い{換|か}えます。',
          meaning: {
            en: 'For example, words like "to part" or "to dislike" are unlucky, so people rephrase them skillfully.',
            vi: 'Ví dụ 「別れる」 hay 「嫌がる」 xui nên mọi người nói khéo léo.'
          }
        },
        {
          ja: 'また {安|あん}{心|しん}できる {表|ひょう}{現|げん}を {使|つか}うと、みんな {気|き}{持|も}ちよく {祝|いわ}えます。',
          meaning: {
            en: 'Also, when you use expressions that put people at ease, everyone can celebrate comfortably.',
            vi: 'Hơn nữa, dùng cách nói khiến mọi người yên tâm thì ai cũng chúc mừng vui vẻ.'
          }
        },
        {
          ja: 'これらの {言|こと}{葉|ば}は {日|にち}{常|じょう}でも {便|べん}{利|り}です。',
          meaning: {
            en: 'These words are useful in daily life too.',
            vi: 'Những từ này tiện trong đời sống hàng ngày.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Why do people avoid certain words at weddings?',
            vi: 'Tại sao người ta tránh một số từ trong đám cưới?'
          },
          ja: 'どうして {結|けっ}{婚|こん}{式|しき}で ある {言|こと}{葉|ば}を {避|さ}けますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'They are unlucky', vi: 'Vì xui, không may' },
              ja: '{縁|えん}{起|ぎ}が {悪|わる}いからです'
            },
            {
              id: 'b',
              label: { en: 'They are too long', vi: 'Vì quá dài' },
              ja: '{長|なが}すぎるからです'
            },
            {
              id: 'c',
              label: { en: 'They are foreign words', vi: 'Vì là từ ngoại lai' },
              ja: '{外|がい}{来|らい}{語|ご}だからです'
            },
            {
              id: 'd',
              label: { en: 'They are hard to pronounce', vi: 'Vì khó phát âm' },
              ja: '{発|はつ}{音|おん}が {難|むずか}しいからです'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What does the passage say about rephrasing?',
            vi: 'Bài đọc nói gì về việc nói khéo?'
          },
          ja: '{言|い}い{換|か}える ことについて、{何|なに}と {書|か}いて ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'People rephrase skillfully', vi: 'Mọi người nói khéo léo' },
              ja: '{人|ひと}は うまく {言|い}い{換|か}えます'
            },
            {
              id: 'b',
              label: { en: 'People never change words', vi: 'Mọi người không bao giờ đổi từ' },
              ja: '{言|こと}{葉|ば}を {変|か}えません'
            },
            {
              id: 'c',
              label: { en: 'Only foreigners rephrase', vi: 'Chỉ người nước ngoài nói khéo' },
              ja: '{外|がい}{国|こく}{人|じん}だけが {言|い}い{換|か}えます'
            },
            {
              id: 'd',
              label: { en: 'Rephrasing is illegal', vi: 'Nói khéo là trái phép' },
              ja: '{言|い}い{換|か}えるのは {法|ほう}{律|りつ}{違|い}{反|はん}です'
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
      title: { en: 'Beauty salon services', vi: 'Dịch vụ hiệu làm đẹp' },
      introTerm: {
        ja: '{美|び}{容|よう}{院|いん}・{理|り}{髪|はつ}{店|てん}'
      },
      layout: 'stacked',
      rows: [
        { ja: 'カット', meaning: { en: 'haircut', vi: 'cắt tóc' } },
        { ja: 'パーマ', meaning: { en: 'perm', vi: 'uốn tóc' } },
        { ja: 'シャンプー', meaning: { en: 'shampoo', vi: 'gội đầu' } },
        { ja: 'トリートメント', meaning: { en: 'hair treatment', vi: 'dưỡng tóc' } },
        { ja: 'ブロー', meaning: { en: 'blow dry', vi: 'sấy tóc' } },
        { ja: 'カラー', meaning: { en: 'hair color', vi: 'nhuộm màu' } },
        { ja: 'メイク', meaning: { en: 'makeup', vi: 'trang điểm' } }
      ]
    },
    {
      kind: 'list',
      title: { en: 'How to ask for a cut', vi: 'Cách yêu cầu cắt tóc' },
      layout: 'stacked',
      rows: [
        {
          ja: '{耳|みみ}が {見|み}えるくらいに {切|き}って ください',

          meaning: { en: 'Please cut it so the ears show', vi: 'Cắt để hở tai' }
        },
        {
          ja: '{肩|かた}に かかるくらいに {切|き}って ください',

          meaning: { en: 'Please cut it to shoulder length', vi: 'Cắt ngang vai' }
        },
        {
          ja: 'この {写|しゃ}{真|しん} みたいに {切|き}って ください',

          meaning: { en: 'Please cut it like in this photo', vi: 'Cắt như trong ảnh này' }
        }
      ]
    }
  ]
};
