import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 44 (〜すぎます, 〜やすい/にくい, Nを Adj く/に します, Nに します). */
export const n4Lesson44: Lesson = {
  id: 'lesson-44',
  number: 44,
  title: { vi: 'Tôi ăn nhiều bánh quá' },
  focus: {
    vi: 'Nói quá mức với 〜すぎます, mô tả dễ/khó với 〜やすい/にくい, thay đổi đối tượng với Nを Adj く/に します, và nói lựa chọn với Nに します.'
  },
  vocab: [
    {
      word: '{泣|な}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'khóc' }
    },
    {
      word: '{笑|わら}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'cười' }
    },
    {
      word: '{眠|ねむ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'ngủ' }
    },
    {
      word: '{乾|かわ}きます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'khô [áo sơ-mi ~]' }
    },
    {
      word: 'ぬれます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'ướt [áo sơ-mi ~]' }
    },
    {
      word: '{滑|すべ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'bị trượt, trượt chân' }
    },
    {
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'xảy ra [tai nạn ~]' }
    },
    {
      word: '{調|ちょう}{節|せつ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'điều chỉnh' }
    },
    {
      word: '{安|あん}{全|ぜん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'an toàn' }
    },
    {
      word: '{危|き}{険|けん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nguy hiểm' }
    },
    {
      word: '{濃|こ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'đặc, đậm' }
    },
    {
      word: '{薄|うす}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'loãng, nhạt, mỏng' }
    },
    {
      word: '{厚|あつ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'dày (sách, vải)' }
    },
    {
      word: '{太|ふと}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'to, dày (nét, vật)' }
    },
    {
      word: '{細|ほそ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'mảnh, mỏng (nét, vật)' }
    },
    {
      word: '{空|くう}{気|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'không khí' }
    },
    {
      word: '{涙|なみだ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nước mắt' }
    },
    {
      word: '{和|わ}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'món ăn kiểu Nhật' }
    },
    {
      word: '{洋|よう}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'món ăn kiểu Tây' }
    },
    {
      word: 'おかず',
      partOfSpeech: 'noun',
      meaning: { vi: 'thức ăn phụ, món ăn kèm cơm' }
    },
    {
      word: '{量|りょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lượng, số lượng' }
    },
    {
      word: '～{倍|ばい}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'gấp ~ lần' }
    },
    {
      word: 'シングル',
      partOfSpeech: 'noun',
      meaning: { vi: 'single - phòng đơn' }
    },
    {
      word: 'ツイン',
      partOfSpeech: 'noun',
      meaning: { vi: 'twin - phòng đôi' }
    },
    {
      word: '{洗|せん}{濯|たく}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { vi: 'áo quần giặt' }
    },
    {
      word: 'ＤＶＤ',
      partOfSpeech: 'noun',
      meaning: { vi: 'DVD' }
    },
    {
      word: '{嫌|いや}がります',
      partOfSpeech: 'verb',
      meaning: { vi: 'ghét, không thích' }
    },
    {
      word: 'また',
      partOfSpeech: 'adverb',
      meaning: { vi: 'hơn nữa, lại' }
    },
    {
      word: 'うまく',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'tốt, giỏi' }
    },
    {
      word: '{順|じゅん}{序|じょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trình tự' }
    },
    {
      word: '{安|あん}{心|しん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'yên tâm' }
    },
    {
      word: '{表|ひょう}{現|げん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'biểu hiện, cách nói' }
    },
    {
      word: '{例|たと}えば',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'ví dụ' }
    },
    {
      word: '{別|わか}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'chia tay' }
    },
    {
      word: 'これら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'những từ/cái này' }
    },
    {
      word: '{縁|えん}{起|ぎ}が {悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'xui, không may' }
    },
    {
      word: 'カット',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'cut - cắt tóc' }
    },
    {
      word: 'シャンプー',
      partOfSpeech: 'noun',
      meaning: { vi: 'shampoo - dầu gội (～を します: gội đầu)' }
    },
    {
      word: 'ショート',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'short - ngắn (tóc)' }
    }
  ],
  phrases: [
    {
      word: 'どう なさいますか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chị muốn làm gì?' }
    },
    {
      word: 'どういう ふうに なさいますか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chị muốn cắt như thế nào?' }
    },
    {
      word: '～ みたい に して ください。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh hãy cắt như ~.' }
    },
    {
      word: 'これで よろしいでしょうか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Như thế này được chưa ạ?' }
    },
    {
      word: '［どうも］ お{疲|つか}れさまでした。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xong rồi ạ, cảm ơn chị. (nhân viên nói với khách hàng)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson44-salon',
      title: { vi: 'Cắt như trong ảnh này' },
      speakers: [
        { id: 'stylist', name: '美容師', gender: 'female' },
        { id: 'lee', name: 'リー', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'stylist',
          ja: 'いらっしゃいませ。{今日|きょう}は どう なさいますか。',
          meaning: { vi: 'Xin chào. Hôm nay chị muốn làm gì ạ?' }
        },
        {
          speakerId: 'lee',
          ja: 'カットを お{願|ねが}い します。',
          meaning: { vi: 'Cho tôi cắt tóc.' }
        },
        {
          speakerId: 'stylist',
          ja: 'かしこまりました。まず シャンプーから どうぞ。',
          meaning: { vi: 'Vâng ạ. Trước tiên mời chị gội đầu.' }
        },
        {
          speakerId: 'stylist',
          ja: 'どういう ふうに なさいますか。',
          meaning: { vi: 'Chị muốn cắt như thế nào ạ?' }
        },
        {
          speakerId: 'lee',
          ja: 'ショートが {好|す}きです。この {写|しゃ}{真|しん}みたいに して ください。',
          meaning: { vi: 'Tôi thích cắt ngắn. Anh hãy cắt như trong tấm ảnh này.' }
        },
        {
          speakerId: 'stylist',
          ja: 'いい スタイルですね。',
          meaning: { vi: 'Kiểu tóc đẹp đấy.' }
        },
        {
          speakerId: 'stylist',
          ja: '{前|まえ}の {長|なが}さは これで よろしいでしょうか。',
          meaning: { vi: 'Độ dài phía trước như thế này được chưa ạ?' }
        },
        {
          speakerId: 'lee',
          ja: 'もう {少|すこ}し {短|みじか}く してください。',
          meaning: { vi: 'Cắt ngắn thêm một chút nữa nhé.' }
        },
        {
          speakerId: 'stylist',
          ja: 'できました。どうも お{疲|つか}れさまでした。',
          meaning: { vi: 'Xong rồi ạ. Cảm ơn chị.' }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとう ございました。',
          meaning: { vi: 'Cảm ơn anh nhiều.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ます すぎます / Adj すぎます',
      flashcardSentences: [
        { ja: 'この {靴|くつ}は {大|おお}きすぎます。', meaning: { vi: 'Đôi giày này to quá.' } },
        {
          ja: 'ゆうべ お{酒|さけ}を {飲|の}みすぎました。',
          meaning: { vi: 'Tối qua tôi đã uống quá nhiều rượu.' }
        }
      ],
      clozes: [
        {
          before: 'ゆうべ お{酒|さけ}を ',
          answer: '{飲|の}み',
          after: 'すぎました。',
          distractors: ['{飲|の}む', '{飲|の}んで', '{飲|の}んだ'],
          meaning: { vi: 'Tối qua tôi uống rượu quá nhiều.' }
        },
        {
          before: 'この セーターは ',
          answer: '{大|おお}き',
          after: 'すぎます。',
          distractors: ['{大|おお}きい', '{大|おお}きく', '{大|おお}きな'],
          meaning: { vi: 'Cái áo len này to quá.' }
        },
        {
          before: '{最|さい}{近|きん}の {車|くるま}は {操|そう}{作|さ}が {簡|かん}{単|たん}',
          answer: 'すぎて',
          after: '、{運|うん}{転|てん}が おもしろくないです。',
          distractors: ['なすぎて', 'すぎで', 'くすぎて'],
          meaning: { vi: 'Xe ô tô gần đây thao tác đơn giản quá nên lái chẳng thú vị.' }
        }
      ],
      highlights: ['すぎ'],
      title: { vi: 'Quá mức (〜すぎます)' },
      explanation: {
        vi: 'Động từ thể ます + すぎます, tính từ い (bỏ い) + すぎます, hoặc tính từ な (bỏ な) + すぎます cho thấy hành động hoặc trạng thái vượt quá mức thích hợp, thường là điều không mong muốn.'
      },

      examples: [
        {
          ja: 'ゆうべ お{酒|さけ}を {飲|の}みすぎました。',
          meaning: { vi: 'Tối qua tôi uống quá nhiều rượu.' }
        },
        {
          ja: 'この セーターは {大|おお}きすぎます。',
          meaning: { vi: 'Cái áo len này rộng quá.' }
        },
        {
          ja: '{最|さい}{近|きん}の {車|くるま}は {操|そう}{作|さ}が {簡|かん}{単|たん}すぎて、{運|うん}{転|てん}が おもしろくないです。',
          meaning: { vi: 'Ô-tô gần đây thao tác đơn giản quá, nên việc lái xe không thú vị.' }
        }
      ]
    },
    {
      pattern: 'V-ます やすい / V-ます にくい',
      flashcardSentences: [
        { ja: 'この ペンは {書|か}きやすいです。', meaning: { vi: 'Cây bút này dễ viết.' } },
        { ja: 'この コップは {割|わ}れやすいです。', meaning: { vi: 'Cái cốc này dễ vỡ.' } }
      ],
      clozes: [
        {
          before: 'この パソコンは ',
          answer: '{使|つか}い',
          after: 'やすいです。',
          distractors: ['{使|つか}う', '{使|つか}って', '{使|つか}え'],
          meaning: { vi: 'Cái máy tính này dễ dùng.' }
        },
        {
          before: '{白|しろ}い シャツは {汚|よご}れ',
          answer: 'やすい',
          after: 'です。',
          distractors: ['にくい', 'たい', 'ながら'],
          meaning: { vi: 'Áo sơ mi trắng dễ bẩn.' }
        },
        {
          before: 'この {本|ほん}は {字|じ}が {大|おお}きくて、',
          answer: '{読|よ}み',
          after: 'やすいです。',
          distractors: ['{読|よ}む', '{読|よ}め', '{読|よ}んで'],
          meaning: { vi: 'Cuốn sách này chữ to nên dễ đọc.' }
        }
      ],
      highlights: ['やすい'],
      title: { vi: 'Dễ ~ (〜やすい)' },
      explanation: {
        vi: 'Gốc ます + やすい: với động từ ý chí nghĩa "dễ làm", với động từ không ý chí nghĩa "dễ xảy ra". Chia như tính từ い.'
      },

      examples: [
        {
          ja: 'この パソコンは {使|つか}いやすいです。',
          meaning: { vi: 'Cái máy vi tính này dễ sử dụng.' }
        },
        {
          ja: '{白|しろ}い シャツは {汚|よご}れやすいです。',
          meaning: { vi: 'Áo sơ-mi trắng dễ bẩn.' }
        }
      ]
    },
    {
      pattern: 'V-ます にくい',
      flashcardSentences: [
        { ja: 'この {薬|くすり}は {飲|の}みにくいです。', meaning: { vi: 'Thuốc này khó uống.' } }
      ],
      clozes: [
        {
          before: '{雨|あめ}の {日|ひ}は {洗|せん}{濯|たく}{物|もの}が {乾|かわ}き',
          answer: 'にくい',
          after: 'です。',
          distractors: ['やすい', 'たい', 'ながら'],
          meaning: { vi: 'Ngày mưa quần áo giặt khó khô.' }
        },
        {
          before: 'この コップは {割|わ}れ',
          answer: 'にくくて',
          after: '、{安|あん}{全|ぜん}ですよ。',
          distractors: ['にくいて', 'にくいで', 'にくく'],
          meaning: { vi: 'Cái cốc này khó vỡ nên an toàn đấy.' }
        },
        {
          before: 'この {薬|くすり}は {苦|にが}くて ',
          answer: '{飲|の}み',
          after: 'にくいです。',
          distractors: ['{飲|の}む', '{飲|の}んで', '{飲|の}め'],
          meaning: { vi: 'Thuốc này đắng nên khó uống.' }
        }
      ],
      highlights: ['にくい'],
      title: { vi: 'Khó ~ (〜にくい)' },
      explanation: {
        vi: 'Gốc ます + にくい: khó làm, hoặc khó xảy ra. Ví dụ: {読|よ}みます -> {読|よ}みにくい (khó đọc), {割|わ}れます -> {割|わ}れにくい (khó vỡ). Ngược với 〜やすい. Chia như tính từ い ({読|よ}みにくくて, {読|よ}みにくかった) và đứng được trước danh từ.'
      },

      examples: [
        { ja: '{東|とう}{京|きょう}は {住|す}みにくいです。', meaning: { vi: 'Tokyo khó sống.' } },
        {
          ja: '{雨|あめ}の {日|ひ}は {洗|せん}{濯|たく}{物|もの}が {乾|かわ}きにくいです。',
          meaning: { vi: 'Ngày mưa thì quần áo giặt khó khô.' }
        },
        {
          ja: 'この コップは {割|わ}れにくくて、{安|あん}{全|ぜん}ですよ。',
          meaning: { vi: 'Cái cốc này khó vỡ nên an toàn lắm.' }
        }
      ]
    },
    {
      pattern: 'N を Adj く/に します',
      flashcardSentences: [
        { ja: '{部|へ}{屋|や}を きれいに します。', meaning: { vi: 'Tôi dọn phòng cho sạch sẽ.' } },
        {
          ja: '{音|おと}を {小|ちい}さく して ください。',
          meaning: { vi: 'Hãy vặn nhỏ tiếng lại.' }
        }
      ],
      clozes: [
        {
          before: '{音|おと}を ',
          answer: '{大|おお}きく',
          after: ' して ください。',
          distractors: ['{大|おお}きい', '{大|おお}きに', '{大|おお}きな'],
          meaning: { vi: 'Hãy vặn to âm thanh lên.' }
        },
        {
          before: '{部|へ}{屋|や}を ',
          answer: 'きれいに',
          after: ' します。',
          distractors: ['きれいく', 'きれいな', 'きれい'],
          meaning: { vi: 'Tôi dọn phòng cho sạch.' }
        },
        {
          before: '{塩|しお}の {量|りょう}を {半|はん}{分|ぶん}',
          answer: 'に',
          after: ' しました。',
          distractors: ['く', 'で', 'を'],
          meaning: { vi: 'Tôi đã giảm lượng muối xuống còn một nửa.' }
        }
      ],
      highlights: ['を', 'く', 'に', 'し'],
      title: { vi: 'Làm cho ~ (N を Adj く/に します)' },
      explanation: {
        vi: 'Khác với 〜く/に なります (chủ thể tự thay đổi), N を tính từ い く します hoặc N を tính từ な に します là làm cho đối tượng thay đổi. N を N に します là đổi thành một mức, một số lượng nào đó.'
      },

      examples: [
        { ja: '{音|おと}を {大|おお}きく します。', meaning: { vi: 'Tôi chỉnh âm thanh to hơn.' } },
        { ja: '{部|へ}{屋|や}を きれいに します。', meaning: { vi: 'Tôi làm sạch phòng.' } },
        {
          ja: '{塩|しお}の {量|りょう}を {半|はん}{分|ぶん}に しました。',
          meaning: { vi: 'Tôi giảm lượng muối xuống còn một nửa.' }
        }
      ]
    },
    {
      pattern: 'N に します',
      flashcardSentences: [
        {
          ja: '{飲|の}み{物|もの}は コーヒーに します。',
          meaning: { vi: 'Đồ uống thì tôi chọn cà phê.' }
        }
      ],
      clozes: [
        {
          before: '{部|へ}{屋|や}は シングル',
          answer: 'に',
          after: ' しますか、ツインに しますか。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Bạn chọn phòng đơn hay phòng đôi?' }
        },
        {
          before: '{会|かい}{議|ぎ}は あした',
          answer: 'に',
          after: ' します。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Cuộc họp tôi quyết định để vào ngày mai.' }
        },
        {
          before: '{飲|の}み{物|もの}は コーヒーに ',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'あります', 'できます'],
          meaning: { vi: 'Đồ uống thì tôi chọn cà phê.' }
        }
      ],
      highlights: ['に', 'し'],
      title: { vi: 'Chọn/quyết định ~ (N に します)' },
      explanation: {
        vi: 'N に します biểu thị sự lựa chọn hoặc quyết định: loại phòng, đồ uống, ngày họp, v.v.'
      },

      examples: [
        {
          ja: '{部|へ}{屋|や}は シングルに しますか、ツインに しますか。',
          meaning: { vi: 'Anh/chị dùng phòng đơn hay phòng đôi ạ?' }
        },
        { ja: '{会|かい}{議|ぎ}は あしたに します。', meaning: { vi: 'Cuộc họp để ngày mai.' } }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson44-taboo',
      title: { vi: 'Từ nên tránh trong đám cưới' },
      titleJa: '{結|けっ}{婚|こん}{式|しき}で {避|さ}ける {言|こと}{葉|ば}',

      lines: [
        {
          ja: '{日|に}{本|ほん}では {結|けっ}{婚|こん}{式|しき}で {使|つか}わない ほうが いい {言|こと}{葉|ば}が あります。',
          meaning: { vi: 'Ở Nhật có những từ không nên dùng trong lễ cưới.' }
        },
        {
          ja: 'たとえば 「{別|わか}れる」や 「{嫌|いや}がる」などは {縁|えん}{起|ぎ}が {悪|わる}いので、{人|ひと}は うまく {言|い}い{換|か}えます。',
          meaning: { vi: 'Ví dụ 「別れる」 hay 「嫌がる」 xui nên mọi người nói khéo léo.' }
        },
        {
          ja: 'また {安|あん}{心|しん}できる {表|ひょう}{現|げん}を {使|つか}うと、みんな {気|き}{持|も}ちよく {祝|いわ}えます。',
          meaning: {
            vi: 'Hơn nữa, dùng cách nói khiến mọi người yên tâm thì ai cũng chúc mừng vui vẻ.'
          }
        },
        {
          ja: 'これらの {言|こと}{葉|ば}は {日|にち}{常|じょう}でも {便|べん}{利|り}です。',
          meaning: { vi: 'Những từ này tiện trong đời sống hàng ngày.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Tại sao người ta tránh một số từ trong đám cưới?' },
          ja: 'どうして {結|けっ}{婚|こん}{式|しき}で ある {言|こと}{葉|ば}を {避|さ}けますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Vì xui, không may' },
              ja: '{縁|えん}{起|ぎ}が {悪|わる}いからです'
            },
            {
              id: 'b',
              label: { vi: 'Vì quá dài' },
              ja: '{長|なが}すぎるからです'
            },
            {
              id: 'c',
              label: { vi: 'Vì là từ ngoại lai' },
              ja: '{外|がい}{来|らい}{語|ご}だからです'
            },
            {
              id: 'd',
              label: { vi: 'Vì khó phát âm' },
              ja: '{発|はつ}{音|おん}が {難|むずか}しいからです'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Bài đọc nói gì về việc nói khéo?' },
          ja: '{言|い}い{換|か}える ことについて、{何|なん}と {書|か}いて ありますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Mọi người nói khéo léo' },
              ja: '{人|ひと}は うまく {言|い}い{換|か}えます'
            },
            {
              id: 'b',
              label: { vi: 'Mọi người không bao giờ đổi từ' },
              ja: '{言|こと}{葉|ば}を {変|か}えません'
            },
            {
              id: 'c',
              label: { vi: 'Chỉ người nước ngoài nói khéo' },
              ja: '{外|がい}{国|こく}{人|じん}だけが {言|い}い{換|か}えます'
            },
            {
              id: 'd',
              label: { vi: 'Nói khéo là trái phép' },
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
      title: { vi: 'Dịch vụ hiệu làm đẹp' },
      introTerm: {
        ja: '{美|び}{容|よう}{院|いん}・{理|り}{髪|はつ}{店|てん}'
      },
      layout: 'stacked',
      rows: [
        { ja: 'カット', meaning: { vi: 'cắt tóc' } },
        { ja: 'パーマ', meaning: { vi: 'uốn tóc' } },
        { ja: 'シャンプー', meaning: { vi: 'gội đầu' } },
        { ja: 'トリートメント', meaning: { vi: 'dưỡng tóc' } },
        { ja: 'ブロー', meaning: { vi: 'sấy tóc' } },
        { ja: 'カラー', meaning: { vi: 'nhuộm màu' } },
        { ja: 'メイク', meaning: { vi: 'trang điểm' } }
      ]
    },
    {
      kind: 'list',
      title: { vi: 'Cách yêu cầu cắt tóc' },
      layout: 'stacked',
      rows: [
        {
          ja: '{耳|みみ}が {見|み}えるくらいに {切|き}って ください',
          meaning: { vi: 'Cắt để hở tai' }
        },
        { ja: '{肩|かた}に かかるくらいに {切|き}って ください', meaning: { vi: 'Cắt ngang vai' } },
        {
          ja: 'この {写|しゃ}{真|しん} みたいに {切|き}って ください',
          meaning: { vi: 'Cắt như trong ảnh này' }
        }
      ]
    }
  ]
};
