import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 10 (あります/います existence, location に, position の). */
export const n5Lesson10: Lesson = {
  id: 'lesson-10',
  number: 10,
  title: 'Có con mèo ở dưới bàn',
  focus:
    'Nói cái gì hoặc ai ở đâu bằng あります/います, và mô tả vị trí bằng các từ như trên, dưới, bên cạnh.',
  vocab: [
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: 'có, ở (đồ vật, cây cối, nơi chốn)'
    },
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: 'có, ở (người, động vật)'
    },
    {
      word: 'いろいろ [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'noun',
      meaning: 'nhiều loại, đa dạng'
    },
    {
      word: '{男|おとこ}の{人|ひと}',
      partOfSpeech: 'noun',
      meaning: 'người đàn ông'
    },
    {
      word: '{女|おんな}の{人|ひと}',
      partOfSpeech: 'noun',
      meaning: 'người phụ nữ'
    },
    {
      word: '{男|おとこ}の{子|こ}',
      partOfSpeech: 'noun',
      meaning: 'bé trai, cậu bé'
    },
    {
      word: '{女|おんな}の{子|こ}',
      partOfSpeech: 'noun',
      meaning: 'bé gái, cô bé'
    },
    {
      word: '{犬|いぬ}',
      partOfSpeech: 'noun',
      meaning: 'chó'
    },
    {
      word: '{猫|ねこ}',
      partOfSpeech: 'noun',
      meaning: 'mèo'
    },
    {
      word: 'パンダ',
      partOfSpeech: 'noun',
      meaning: 'panda - gấu trúc'
    },
    {
      word: '{象|ぞう}',
      partOfSpeech: 'noun',
      meaning: 'voi'
    },
    {
      word: '{木|き}',
      partOfSpeech: 'noun',
      meaning: 'cây, gỗ'
    },
    {
      word: '{物|もの}',
      partOfSpeech: 'noun',
      meaning: 'vật, đồ vật'
    },
    {
      word: '{電|でん}{池|ち}',
      partOfSpeech: 'noun',
      meaning: 'pin'
    },
    {
      word: '{箱|はこ}',
      partOfSpeech: 'noun',
      meaning: 'hộp'
    },
    {
      word: 'スイッチ',
      partOfSpeech: 'noun',
      meaning: 'switch - công tắc'
    },
    {
      word: '{冷|れい}{蔵|ぞう}{庫|こ}',
      partOfSpeech: 'noun',
      meaning: 'tủ lạnh'
    },
    {
      word: 'テーブル',
      partOfSpeech: 'noun',
      meaning: 'table - bàn ăn, bàn'
    },
    {
      word: 'ベッド',
      partOfSpeech: 'noun',
      meaning: 'bed - giường'
    },
    {
      word: '{棚|たな}',
      partOfSpeech: 'noun',
      meaning: 'kệ, giá (để đồ)'
    },
    {
      word: 'ドア',
      partOfSpeech: 'noun',
      meaning: 'door - cửa'
    },
    {
      word: '{窓|まど}',
      partOfSpeech: 'noun',
      meaning: 'cửa sổ'
    },
    {
      word: 'ポスト',
      partOfSpeech: 'noun',
      meaning: 'post - thùng thư, hòm thư (ngoài đường)'
    },
    {
      word: 'ビル',
      partOfSpeech: 'noun',
      meaning: 'building - tòa nhà cao tầng'
    },
    {
      word: '{ATM|エーティーエム}',
      partOfSpeech: 'noun',
      meaning: 'máy rút tiền tự động'
    },
    {
      word: 'コンビニ',
      partOfSpeech: 'noun',
      meaning: 'convenience store - cửa hàng tiện lợi'
    },
    {
      word: '{公|こう}{園|えん}',
      partOfSpeech: 'noun',
      meaning: 'công viên'
    },
    {
      word: '{喫|きっ}{茶|さ}{店|てん}',
      partOfSpeech: 'noun',
      meaning: 'quán giải khát, quán cà phê'
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: 'hiệu ~, cửa hàng ~'
    },
    {
      word: '{乗|の}り{場|ば}',
      partOfSpeech: 'noun',
      meaning: 'điểm đón (taxi, tàu, ...)'
    },
    {
      word: '{県|けん}',
      partOfSpeech: 'noun',
      meaning: 'tỉnh (đơn vị hành chính)'
    },
    {
      word: '{上|うえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'phía trên, bên trên'
    },
    {
      word: '{下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'phía dưới, bên dưới'
    },
    {
      word: '{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'phía trước, đằng trước'
    },
    {
      word: 'うしろ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'phía sau, đằng sau'
    },
    {
      word: '{右|みぎ}',
      partOfSpeech: 'noun',
      meaning: 'bên phải'
    },
    {
      word: '{左|ひだり}',
      partOfSpeech: 'noun',
      meaning: 'bên trái'
    },
    {
      word: '{中|なか}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'bên trong'
    },
    {
      word: '{外|そと}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'bên ngoài'
    },
    {
      word: '{隣|となり}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'kế bên, sát bên (thường cùng loại: hai nhà, hai người)'
    },
    {
      word: '{近|ちか}く',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: 'ở gần, khu vực lân cận'
    },
    {
      word: '{間|あいだ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'ở giữa (hai vật)'
    },
    {
      word: '～や～[など]',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: '~ và ~, [v.v.]'
    },
    {
      word: 'ナンプラー',
      partOfSpeech: 'noun',
      meaning: 'nước mắm'
    },
    {
      word: 'コーナー',
      partOfSpeech: 'noun',
      meaning: 'corner - quầy, khu (trong siêu thị)'
    },
    {
      word: '{一|いち}{番|ばん}{下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'dưới cùng, thấp nhất'
    }
  ],
  phrases: [
    {
      word: '[どうも]すみません。',
      partOfSpeech: 'expression',
      meaning: 'Cảm ơn (khi được giúp và thấy ngại vì làm phiền người ta). / Xin lỗi.'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson10-flower-shop',
      title: 'Tìm hiệu hoa',
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'passerby', name: '男の人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。この{近|ちか}くに{花|はな}{屋|や}はありますか？',
          meaning: 'Xin lỗi, cho hỏi gần đây có hiệu hoa không ạ?'
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}ですか。あそこに{公|こう}{園|えん}がありますね。',
          meaning: 'Hiệu hoa ấy à? Anh thấy công viên đằng kia chứ?'
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}はあの{公|こう}{園|えん}の{前|まえ}にあります。{銀|ぎん}{行|こう}の{隣|となり}です。',
          meaning: 'Hiệu hoa ở trước công viên kia. Cạnh ngân hàng.'
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。どうもすみません。',
          meaning: 'Tôi hiểu rồi. Cảm ơn anh.'
        },
        {
          speakerId: 'passerby',
          ja: 'いいえ。',
          meaning: 'Không có gì.'
        }
      ]
    },
    {
      id: 'conv-lesson10-batteries',
      title: 'Tìm pin',
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'clerk', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。{電|でん}{池|ち}はどこにありますか？',
          meaning: 'Chị ơi, pin ở đâu ạ?'
        },
        {
          speakerId: 'clerk',
          ja: '{電|でん}{池|ち}ですか。カメラのコーナーにあります。{一|いち}{番|ばん}{下|した}の{棚|たな}に{電|でん}{池|ち}や{CD|シーディー}などがあります。',
          meaning: 'Pin ạ? Ở quầy máy ảnh. Kệ dưới cùng có pin, đĩa CD các thứ ạ.'
        },
        {
          speakerId: 'tom',
          ja: 'カメラのコーナーはどこですか？',
          meaning: 'Quầy máy ảnh ở đâu ạ?'
        },
        {
          speakerId: 'clerk',
          ja: 'あちらです。エレベーターの{前|まえ}にあります。',
          meaning: 'Ở phía kia ạ. Trước thang máy.'
        },
        {
          speakerId: 'tom',
          ja: 'あのう、ナンプラーもありますか？',
          meaning: 'À, ở đây có cả nước mắm không ạ?'
        },
        {
          speakerId: 'clerk',
          ja: 'すみません。ナンプラーはありません。',
          meaning: 'Xin lỗi anh. Nước mắm thì không có ạ.'
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。ありがとうございます。',
          meaning: 'Tôi hiểu rồi. Cảm ơn chị.'
        }
      ]
    },
    {
      id: 'conv-lesson10-cat',
      title: 'Con mèo ở đâu?',
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ケンさん、{私|わたし}の{猫|ねこ}はどこにいますか？',
          meaning: 'Ken, con mèo của tôi ở đâu?'
        },
        {
          speakerId: 'ken',
          ja: '{猫|ねこ}ですか。{庭|にわ}にいますよ。',
          meaning: 'Con mèo à? Ở ngoài vườn đấy.'
        },
        {
          speakerId: 'lin',
          ja: '{庭|にわ}ですか。いませんよ。',
          meaning: 'Ngoài vườn à? Không có đâu.'
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{部|へ}{屋|や}の{中|なか}ですね。',
          meaning: 'Vậy thì ở trong phòng rồi.'
        },
        {
          speakerId: 'lin',
          ja: 'あ、いました。ベッドの{下|した}にいます。',
          meaning: 'A, thấy rồi. Nó ở dưới gầm giường.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N が あります / います',
      flashcardSentences: [
        { ja: 'あ、{猫|ねこ}がいます。', meaning: 'Ồ, có con mèo kìa.' },
        { ja: 'あ、コンビニがあります。', meaning: 'Ồ, có cửa hàng tiện lợi kìa.' }
      ],
      clozes: [
        {
          before: '{公|こう}{園|えん}に{木|き}が',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'いません', 'ありません'],
          meaning: 'Trong công viên có cây.'
        },
        {
          before: 'あそこに{男|おとこ}の{人|ひと}が',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'ありません', 'いません'],
          meaning: 'Ở đằng kia có một người đàn ông.'
        },
        {
          before: '{庭|にわ}に{猫|ねこ}が',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'ありません', 'いません'],
          meaning: 'Ngoài vườn có một con mèo.'
        }
      ],
      title: 'Sự tồn tại (あります / います)',
      explanation:
        'Dùng あります cho đồ vật, cây cối, địa điểm. Dùng います cho người và động vật. Cả hai nghĩa là "có". あります ở bài 9 (có xe, có thời gian) cũng là từ này.\nCâu phủ định hay dùng は: {猫|ねこ}は いません (mèo thì không có). Dùng が cũng đúng, như お{金|かね}が ありません.',
      examples: [
        { ja: 'コンビニがあります。', meaning: 'Có cửa hàng tiện lợi.' },
        { ja: '{木|き}があります。', meaning: 'Có cây.' },
        { ja: '{男|おとこ}の{人|ひと}がいます。', meaning: 'Có một người đàn ông.' },
        { ja: '{犬|いぬ}がいます。', meaning: 'Có một con chó.' }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      flashcardSentences: [
        {
          ja: '{公|こう}{園|えん}に{子|こ}どもがいます。',
          meaning: 'Có mấy đứa trẻ ở công viên.'
        },
        {
          ja: '{公|こう}{園|えん}に{木|き}があります。',
          meaning: 'Trong công viên có cây.'
        },
        {
          ja: '{箱|はこ}の{中|なか}に{何|なに}がありますか？',
          meaning: 'Trong hộp có gì?'
        },
        { ja: '{教|きょう}{室|しつ}にだれがいますか？', meaning: 'Trong lớp học có ai?' }
      ],
      clozes: [
        {
          before: '{私|わたし}の{部|へ}{屋|や}',
          answer: 'に',
          after: '{机|つくえ}があります。',
          distractors: ['で', 'を', 'へ'],
          meaning: 'Trong phòng tôi có một cái bàn.'
        },
        {
          before: '{地|ち}{下|か}に{何|なに}',
          answer: 'が',
          after: 'ありますか？',
          distractors: ['を', 'は', 'に'],
          meaning: 'Ở tầng hầm có gì?'
        },
        {
          before: '{受|うけ}{付|つけ}に',
          answer: 'だれ',
          after: 'がいますか？',
          distractors: ['{何|なに}', 'どこ', 'いつ'],
          meaning: 'Ở quầy lễ tân có ai?'
        }
      ],
      title: 'Ở đâu có gì (に)',
      explanation:
        'Đặt nơi chốn lên đầu câu rồi thêm に: nơi đó có cái gì, có ai. に này nghĩa là "ở", khác に sau giờ giấc (6{時|じ}に) ở bài 4. Còn làm việc gì ở một nơi thì dùng で (bài 6).',
      examples: [
        {
          ja: '{私|わたし}の{部|へ}{屋|や}に{机|つくえ}があります。',
          meaning: 'Trong phòng tôi có một cái bàn.'
        },
        {
          ja: '{事|じ}{務|む}{所|しょ}にミラーさんがいます。',
          meaning: 'Ở văn phòng có anh Miller.'
        }
      ],
      answers: {
        explanation:
          'Hỏi đồ vật: {何|なに}が ありますか, hỏi người: だれが いますか. Trong mẫu này, sau {何|なに} và だれ dùng が, không dùng は. Khi hỏi thứ mình đang tìm có ở đó không thì hay dùng は, dùng が cũng đúng: ここに ATMは ありますか (Ở đây có ATM không?). Có thì đáp はい、あります. Không có thì đáp いいえ、ありません.',

        examples: [
          {
            ja: '{地|ち}{下|か}に{何|なに}がありますか？',
            meaning: 'Ở tầng hầm có gì?',

            dialogueGroup: 'qa-10-2-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'レストランがあります。',
            meaning: 'Có nhà hàng.',
            dialogueGroup: 'qa-10-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{受|うけ}{付|つけ}にだれがいますか？',
            meaning: 'Ở quầy lễ tân có ai?',

            dialogueGroup: 'qa-10-2-2',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: '{木|き}{村|むら}さんがいます。',
            meaning: 'Có chị Kimura.',

            dialogueGroup: 'qa-10-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N は Place に あります / います',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは{事|じ}{務|む}{所|しょ}にいます。',
          meaning: 'Anh Tanaka đang ở văn phòng.'
        },
        {
          ja: '{本|ほん}{屋|や}は{駅|えき}の{中|なか}にあります。',
          meaning: 'Hiệu sách ở trong nhà ga.'
        },
        {
          ja: '{田|た}{中|なか}さんはどこにいますか？',
          meaning: 'Anh Tanaka đang ở đâu?'
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは{事|じ}{務|む}{所|しょ}',
          answer: 'に',
          after: 'います。',
          distractors: ['で', 'へ', 'が'],
          meaning: 'Anh Miller đang ở văn phòng.'
        },
        {
          before: '{東|とう}{京|きょう}ディズニーランドは',
          answer: 'どこ',
          after: 'にありますか？',
          distractors: ['{何|なに}', 'だれ', 'いつ'],
          meaning: 'Tokyo Disneyland ở đâu?'
        },
        {
          before: '{猫|ねこ}は{机|つくえ}の{下|した}に',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'いません', 'ありません'],
          meaning: 'Con mèo ở dưới bàn.'
        }
      ],
      title: 'Cái đó ở đâu (は làm chủ đề)',
      explanation:
        'Khi sự vật hoặc người đã rõ, đánh dấu bằng は và nói nơi chốn với に. So với điểm 2: "nơi chốn に N が" cho biết ở đó có gì, còn "N は nơi chốn に" cho biết N ở đâu.',
      examples: [
        {
          ja: '{東|とう}{京|きょう}ディズニーランドは{千|ち}{葉|ば}{県|けん}にあります。',
          meaning: 'Tokyo Disneyland ở tỉnh Chiba.'
        },
        {
          ja: 'ミラーさんは{事|じ}{務|む}{所|しょ}にいます。',
          meaning: 'Anh Miller đang ở văn phòng.'
        }
      ],
      answers: {
        explanation:
          'Hỏi vị trí: どこに ありますか / いますか. Cũng có thể hỏi bằng ～は どこですか (bài 3). Khi nói vị trí, "N は nơi chốn です" và "N は nơi chốn に あります / います" cùng một nghĩa, dùng câu nào cũng được. Trước です không có に: {千|ち}{葉|ば}{県|けん}です, không nói {千|ち}{葉|ば}{県|けん}に です.',
        examples: [
          {
            ja: '{東|とう}{京|きょう}ディズニーランドはどこにありますか？',
            meaning: 'Tokyo Disneyland ở đâu?',

            dialogueGroup: 'qa-10-3-1',
            speaker: { name: 'アレックス', gender: 'male' }
          },
          {
            ja: '{千|ち}{葉|ば}{県|けん}です。',
            meaning: 'Ở tỉnh Chiba.',

            dialogueGroup: 'qa-10-3-1',
            speaker: { name: 'マイ', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N1 の N2 (position)',
      flashcardSentences: [
        {
          ja: '{駅|えき}の{前|まえ}に{銀|ぎん}{行|こう}があります。',
          meaning: 'Trước nhà ga có ngân hàng.'
        }
      ],

      clozes: [
        {
          before: '{机|つくえ}の',
          answer: '{上|うえ}',
          after: 'に{写|しゃ}{真|しん}があります。',
          distractors: ['{下|した}', '{中|なか}', '{前|まえ}'],
          meaning: 'Trên bàn có một tấm ảnh.'
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}は{銀|ぎん}{行|こう}',
          answer: 'の',
          after: '{隣|となり}にあります。',
          distractors: ['に', 'が', 'と'],
          meaning: 'Bưu điện ở bên cạnh ngân hàng.'
        },
        {
          before: '{本|ほん}{屋|や}は{花|はな}{屋|や}とスーパーの',
          answer: '{間|あいだ}',
          after: 'にあります。',
          distractors: ['{隣|となり}', '{前|まえ}', '{中|なか}'],
          meaning: 'Hiệu sách ở giữa hiệu hoa và siêu thị.'
        }
      ],
      title: 'Vị trí tương đối (N1 の N2)',
      explanation:
        'Đặt từ chỉ vị trí sau N の để nói vị trí so với N. Thứ tự ngược với tiếng Việt: "trên bàn" là {机|つくえ}の {上|うえ}, không phải {上|うえ}の {机|つくえ}. Thêm に trước あります/います. Làm việc gì ở chỗ đó thì dùng で: {駅|えき}の {近|ちか}くで {友|とも}{達|だち}に {会|あ}いました (Tôi đã gặp một người bạn ở gần ga). Riêng {間|あいだ} thì nêu cả hai vật: A と B の {間|あいだ} (ở giữa A và B).',

      examples: [
        {
          ja: '{机|つくえ}の{上|うえ}に{写|しゃ}{真|しん}があります。',
          meaning: 'Trên bàn có một tấm ảnh.'
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{銀|ぎん}{行|こう}の{隣|となり}にあります。',
          meaning: 'Bưu điện ở bên cạnh ngân hàng.'
        },
        {
          ja: '{本|ほん}{屋|や}は{花|はな}{屋|や}とスーパーの{間|あいだ}にあります。',
          meaning: 'Hiệu sách ở giữa hiệu hoa và siêu thị.'
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      flashcardSentences: [
        {
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}に{卵|たまご}や{牛|ぎゅう}{乳|にゅう}があります。',
          meaning: 'Trong tủ lạnh có trứng, sữa và vài thứ khác.'
        }
      ],
      clozes: [
        {
          before: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}',
          answer: 'や',
          after: '{写|しゃ}{真|しん}があります。',
          distractors: ['の', 'も', 'を'],
          meaning: 'Trong hộp có thư, ảnh và vài thứ khác.'
        },
        {
          before: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}や{写|しゃ}{真|しん}',
          answer: 'など',
          after: 'があります。',
          distractors: ['や', 'も', 'の'],
          meaning: 'Trong hộp có mấy thứ như thư, ảnh.'
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}の{中|なか}に{卵|たまご}',
          answer: 'や',
          after: '{肉|にく}などがあります。',
          distractors: ['の', 'も', 'を'],
          meaning: 'Trong tủ lạnh có trứng, thịt và vài thứ khác.'
        }
      ],
      title: 'Liệt kê một phần (や / など)',
      explanation:
        'や liệt kê vài ví dụ, không phải tất cả (khác と). Thêm など sau mục cuối nghĩa "v.v.". Có など hay không thì nghĩa cũng gần như nhau.',
      examples: [
        {
          ja: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}や{写|しゃ}{真|しん}があります。',
          meaning: 'Trong hộp có thư, ảnh và vài thứ khác.'
        },
        {
          ja: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}や{写|しゃ}{真|しん}などがあります。',
          meaning: 'Trong hộp có mấy thứ như thư, ảnh.'
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}ですか。あの{銀|ぎん}{行|こう}の{隣|となり}です。',
          meaning: 'Bưu điện à? Ở cạnh ngân hàng kia.'
        }
      ],
      clozes: [
        {
          before: '「アジアストアはどこですか？」「アジアストア',
          answer: 'ですか',
          after: '。あのビルの{中|なか}です。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: 'Siêu thị Asia ở đâu ạ? - Siêu thị Asia à? Ở trong tòa nhà kia.'
        },
        {
          before: '「{ATM|エーティーエム}はどこですか？」「{ATM|エーティーエム}',
          answer: 'ですか',
          after: '。あそこです。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: 'Máy rút tiền ở đâu ạ? - Máy rút tiền à? Ở đằng kia.'
        },
        {
          before: '「ナンプラーはありますか？」「ナンプラー',
          answer: 'ですか',
          after: '。あのコーナーにあります。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: 'Ở đây có nước mắm không ạ? - Nước mắm à? Ở quầy đằng kia.'
        }
      ],
      title: 'Xác nhận lại điều vừa nghe',
      explanation:
        'Nhắc lại từ then chốt trong câu hỏi của đối phương kèm ですか để xác nhận trước khi trả lời.',
      examples: [],
      answers: {
        examples: [
          {
            ja: 'アジアストアはどこですか？',
            meaning: 'Siêu thị Asia ở đâu ạ?',
            dialogueGroup: 'qa-10-6-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'アジアストアですか。あのビルの{中|なか}です。',
            meaning: 'Siêu thị Asia à? Ở trong tòa nhà kia.',

            dialogueGroup: 'qa-10-6-1',
            speaker: { name: '男の人', gender: 'male' }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: 'Tên riêng trong bài',
      includeInQuiz: false,
      items: [
        {
          word: '{東|とう}{京|きょう}ディズニーランド',
          partOfSpeech: 'noun',
          meaning: 'Tokyo Disneyland'
        },
        {
          word: '{千|ち}{葉|ば}{県|けん}',
          partOfSpeech: 'noun',
          meaning: 'Tỉnh Chiba'
        }
      ]
    }
  ]
};
