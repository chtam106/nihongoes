import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 10 (あります/います existence, location に, position の). */
export const n5Lesson10: Lesson = {
  id: 'lesson-10',
  number: 10,
  title: { vi: 'Có con mèo ở dưới bàn' },
  focus: {
    vi: 'Nói cái gì hoặc ai ở đâu bằng あります/います, và mô tả vị trí bằng các từ như trên, dưới, bên cạnh.'
  },
  vocab: [
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: { vi: 'có, ở (đồ vật, cây cối, nơi chốn)' }
    },
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: { vi: 'có, ở (người, động vật)' }
    },
    {
      word: 'いろいろ [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'nhiều loại, đa dạng' }
    },
    {
      word: '{男|おとこ}の {人|ひと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'người đàn ông' }
    },
    {
      word: '{女|おんな}の {人|ひと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'người phụ nữ' }
    },
    {
      word: '{男|おとこ}の {子|こ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bé trai, cậu bé' }
    },
    {
      word: '{女|おんな}の {子|こ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bé gái, cô bé' }
    },
    {
      word: '{犬|いぬ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chó' }
    },
    {
      word: '{猫|ねこ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mèo' }
    },
    {
      word: 'パンダ',
      partOfSpeech: 'noun',
      meaning: { vi: 'panda - gấu trúc' }
    },
    {
      word: '{象|ぞう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'voi' }
    },
    {
      word: '{木|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cây, gỗ' }
    },
    {
      word: '{物|もの}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vật, đồ vật' }
    },
    {
      word: '{電|でん}{池|ち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'pin' }
    },
    {
      word: '{箱|はこ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hộp' }
    },
    {
      word: 'スイッチ',
      partOfSpeech: 'noun',
      meaning: { vi: 'switch - công tắc' }
    },
    {
      word: '{冷|れい}{蔵|ぞう}{庫|こ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tủ lạnh' }
    },
    {
      word: 'テーブル',
      partOfSpeech: 'noun',
      meaning: { vi: 'table - bàn ăn, bàn' }
    },
    {
      word: 'ベッド',
      partOfSpeech: 'noun',
      meaning: { vi: 'bed - giường' }
    },
    {
      word: '{棚|たな}',
      partOfSpeech: 'noun',
      meaning: { vi: 'kệ, giá (để đồ)' }
    },
    {
      word: 'ドア',
      partOfSpeech: 'noun',
      meaning: { vi: 'door - cửa' }
    },
    {
      word: '{窓|まど}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cửa sổ' }
    },
    {
      word: 'ポスト',
      partOfSpeech: 'noun',
      meaning: { vi: 'post - thùng thư, hòm thư (ngoài đường)' }
    },
    {
      word: 'ビル',
      partOfSpeech: 'noun',
      meaning: { vi: 'building - tòa nhà' }
    },
    {
      word: 'ATM',
      partOfSpeech: 'noun',
      meaning: { vi: 'máy rút tiền tự động' }
    },
    {
      word: 'コンビニ',
      partOfSpeech: 'noun',
      meaning: { vi: 'convenience store - cửa hàng tiện lợi' }
    },
    {
      word: '{公|こう}{園|えん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'công viên' }
    },
    {
      word: '{喫|きっ}{茶|さ}{店|てん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'quán giải khát, quán cà phê' }
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'hiệu ~, cửa hàng ~' }
    },
    {
      word: '{乗|の}り{場|ば}',
      partOfSpeech: 'noun',
      meaning: { vi: 'điểm đón (tắc-xi, tàu...)' }
    },
    {
      word: '{県|けん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tỉnh (đơn vị hành chính)' }
    },
    {
      word: '{上|うえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'phía trên, bên trên' }
    },
    {
      word: '{下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'phía dưới, bên dưới' }
    },
    {
      word: '{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'phía trước, đằng trước' }
    },
    {
      word: 'うしろ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'phía sau, đằng sau' }
    },
    {
      word: '{右|みぎ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bên phải' }
    },
    {
      word: '{左|ひだり}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bên trái' }
    },
    {
      word: '{中|なか}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'bên trong' }
    },
    {
      word: '{外|そと}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'bên ngoài' }
    },
    {
      word: '{隣|となり}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'bên cạnh' }
    },
    {
      word: '{近|ちか}く',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'ở gần, khu vực lân cận' }
    },
    {
      word: '{間|あいだ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'ở giữa (hai vật)' }
    },
    {
      word: '～や ～[など]',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { vi: 'conjunction' },
      meaning: { vi: '~ và ~, [v.v.]' }
    },
    {
      word: 'ナンプラー',
      partOfSpeech: 'noun',
      meaning: { vi: 'nước mắm' }
    },
    {
      word: 'コーナー',
      partOfSpeech: 'noun',
      meaning: { vi: 'corner - quầy, khu (trong siêu thị)' }
    },
    {
      word: '{一|いち}{番|ばん} {下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'dưới cùng, thấp nhất' }
    }
  ],
  phrases: [
    {
      word: '[どうも] すみません。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cảm ơn (khi được giúp, thấy đã làm phiền người ta). / Xin lỗi.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson10-flower-shop',
      title: { vi: 'Tìm hiệu hoa' },
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'passerby', name: '通行人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。この {近|ちか}くに {花|はな}{屋|や}は ありますか。',
          meaning: { vi: 'Xin lỗi. Gần đây có hiệu hoa không ạ?' }
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}ですか。あそこに {公|こう}{園|えん}が ありますね。',
          meaning: { vi: 'Hiệu hoa ấy à? Đằng kia có công viên đấy.' }
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}は あの {公|こう}{園|えん}の {前|まえ}に あります。{銀|ぎん}{行|こう}の {隣|となり}です。',
          meaning: { vi: 'Hiệu hoa ở trước công viên kia. Cạnh ngân hàng.' }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。どうも すみません。',
          meaning: { vi: 'Tôi hiểu rồi. Cảm ơn anh.' }
        },
        {
          speakerId: 'passerby',
          ja: 'いいえ。',
          meaning: { vi: 'Không có gì.' }
        }
      ]
    },
    {
      id: 'conv-lesson10-batteries',
      title: { vi: 'Tìm pin' },
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'clerk', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。{電|でん}{池|ち}は どこに ありますか。',
          meaning: { vi: 'Chị ơi, pin ở đâu ạ?' }
        },
        {
          speakerId: 'clerk',
          ja: '{電|でん}{池|ち}ですか。カメラの コーナーに あります。{一|いち}{番|ばん} {下|した}の {棚|たな}です。',
          meaning: { vi: 'Pin ạ? Ở quầy máy ảnh. Kệ dưới cùng ạ.' }
        },
        {
          speakerId: 'tom',
          ja: 'カメラの コーナーは どこですか。',
          meaning: { vi: 'Quầy máy ảnh ở đâu ạ?' }
        },
        {
          speakerId: 'clerk',
          ja: 'あちらです。エレベーターの {前|まえ}に あります。',
          meaning: { vi: 'Ở đằng kia ạ. Trước thang máy.' }
        },
        {
          speakerId: 'tom',
          ja: 'あのう、ナンプラーも ありますか。',
          meaning: { vi: 'À, ở đây có cả nước mắm không ạ?' }
        },
        {
          speakerId: 'clerk',
          ja: 'すみません。ナンプラーは ありません。',
          meaning: { vi: 'Xin lỗi anh. Nước mắm thì không có ạ.' }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。ありがとう ございます。',
          meaning: { vi: 'Tôi hiểu rồi. Cảm ơn chị.' }
        }
      ]
    },
    {
      id: 'conv-lesson10-cat',
      title: { vi: 'Con mèo ở đâu?' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ケンさん、{私|わたし}の {猫|ねこ}は どこに いますか。',
          meaning: { vi: 'Anh Ken, con mèo của tôi ở đâu?' }
        },
        {
          speakerId: 'ken',
          ja: '{猫|ねこ}ですか。{庭|にわ}に いますよ。',
          meaning: { vi: 'Con mèo à? Ở ngoài vườn đấy.' }
        },
        {
          speakerId: 'lin',
          ja: '{庭|にわ}ですか。いませんよ。',
          meaning: { vi: 'Ngoài vườn à? Không có đâu.' }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{部|へ}{屋|や}の {中|なか}ですね。',
          meaning: { vi: 'Vậy thì ở trong phòng rồi.' }
        },
        {
          speakerId: 'lin',
          ja: 'あ、いました。ベッドの {下|した}に います。',
          meaning: { vi: 'A, thấy rồi. Nó ở dưới gầm giường.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N が あります / います',
      flashcardSentences: [
        { ja: 'あ、{猫|ねこ}が います。', meaning: { vi: 'Ồ, có con mèo kìa.' } },
        { ja: 'あ、コンビニが あります。', meaning: { vi: 'Ồ, có cửa hàng tiện lợi kìa.' } }
      ],
      clozes: [
        {
          before: '{公|こう}{園|えん}に {木|き}が ',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'いません', 'ありません'],
          meaning: { vi: 'Trong công viên có cây.' }
        },
        {
          before: 'あそこに {男|おとこ}の {人|ひと}が ',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'ありません', 'いません'],
          meaning: { vi: 'Ở đằng kia có một người đàn ông.' }
        },
        {
          before: '{庭|にわ}に {猫|ねこ}が ',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'ありません', 'いません'],
          meaning: { vi: 'Ngoài vườn có một con mèo.' }
        }
      ],
      highlights: ['が', 'あります', 'います'],
      title: { vi: 'Sự tồn tại (あります / います)' },
      explanation: {
        vi: 'Dùng あります cho đồ vật, cây cối, địa điểm. Dùng います cho người và động vật. Cả hai nghĩa là "có". あります ở bài 9 (có xe, có thời gian) cũng là từ này.\nCâu phủ định hay dùng は: {猫|ねこ}は いません (mèo thì không có). Dùng が cũng đúng, như お{金|かね}が ありません.'
      },
      examples: [
        { ja: 'コンビニが あります。', meaning: { vi: 'Có cửa hàng tiện lợi.' } },
        { ja: '{木|き}が あります。', meaning: { vi: 'Có cây.' } },
        { ja: '{男|おとこ}の {人|ひと}が います。', meaning: { vi: 'Có một người đàn ông.' } },
        { ja: '{犬|いぬ}が います。', meaning: { vi: 'Có một con chó.' } }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      flashcardSentences: [
        {
          ja: '{公|こう}{園|えん}に {子|こ}どもが います。',
          meaning: { vi: 'Có mấy đứa trẻ ở công viên.' }
        },
        {
          ja: '{公|こう}{園|えん}に {木|き}が あります。',
          meaning: { vi: 'Trong công viên có cây.' }
        },
        {
          ja: '{箱|はこ}の {中|なか}に {何|なに}が ありますか。',
          meaning: { vi: 'Trong hộp có gì?' }
        },
        { ja: '{教|きょう}{室|しつ}に だれが いますか。', meaning: { vi: 'Trong lớp học có ai?' } }
      ],
      clozes: [
        {
          before: '{私|わたし}の {部|へ}{屋|や}',
          answer: 'に',
          after: ' {机|つくえ}が あります。',
          distractors: ['で', 'を', 'へ'],
          meaning: { vi: 'Trong phòng tôi có một cái bàn.' }
        },
        {
          before: '{地|ち}{下|か}に {何|なに}',
          answer: 'が',
          after: ' ありますか。',
          distractors: ['を', 'は', 'に'],
          meaning: { vi: 'Ở tầng hầm có gì?' }
        },
        {
          before: '{受|うけ}{付|つけ}に ',
          answer: 'だれ',
          after: 'が いますか。',
          distractors: ['{何|なに}', 'どこ', 'いつ'],
          meaning: { vi: 'Ở quầy tiếp tân có ai?' }
        }
      ],
      highlights: ['に', 'が', 'あります', 'います', '何', 'だれ', 'か'],
      title: { vi: 'Cái gì ở đâu (に)' },
      explanation: {
        vi: 'Đặt nơi chốn lên đầu câu rồi thêm に: nơi đó có cái gì, có ai. に này nghĩa là "ở", khác に sau giờ giấc (6{時|じ}に) ở bài 4. Còn làm việc gì ở một nơi thì dùng で (bài 6).'
      },
      examples: [
        {
          ja: '{私|わたし}の {部|へ}{屋|や}に {机|つくえ}が あります。',
          meaning: { vi: 'Trong phòng tôi có bàn.' }
        },
        {
          ja: '{事|じ}{務|む}{所|しょ}に ミラーさんが います。',
          meaning: { vi: 'Ở văn phòng có anh Miller.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi đồ vật: {何|なに}が ありますか, hỏi người: だれが いますか. Từ nghi vấn đi với が, không dùng は. Khi hỏi thứ mình đang tìm có ở đó không thì dùng は: ここに ATMは ありますか (Ở đây có ATM không?). Không có thì đáp いいえ、ありません.'
        },

        examples: [
          {
            ja: '{地|ち}{下|か}に {何|なに}が ありますか。',
            meaning: { vi: 'Ở tầng hầm có cái gì?' },

            dialogueGroup: 'qa-10-2-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'レストランが あります。',
            meaning: { vi: 'Có nhà hàng.' },
            dialogueGroup: 'qa-10-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{受|うけ}{付|つけ}に だれが いますか。',
            meaning: { vi: 'Ở quầy tiếp tân có ai?' },

            dialogueGroup: 'qa-10-2-2',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: '{木|き}{村|むら}さんが います。',
            meaning: { vi: 'Có chị Kimura.' },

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
          ja: '{田|た}{中|なか}さんは {事|じ}{務|む}{所|しょ}に います。',
          meaning: { vi: 'Anh Tanaka đang ở văn phòng.' }
        },
        {
          ja: '{本|ほん}{屋|や}は {駅|えき}の {中|なか}に あります。',
          meaning: { vi: 'Hiệu sách ở trong nhà ga.' }
        },
        {
          ja: '{田|た}{中|なか}さんは どこに いますか。',
          meaning: { vi: 'Anh Tanaka đang ở đâu?' }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは {事|じ}{務|む}{所|しょ}',
          answer: 'に',
          after: ' います。',
          distractors: ['で', 'へ', 'が'],
          meaning: { vi: 'Anh Miller đang ở văn phòng.' }
        },
        {
          before: '{東|とう}{京|きょう}ディズニーランドは ',
          answer: 'どこ',
          after: 'に ありますか。',
          distractors: ['{何|なに}', 'だれ', 'いつ'],
          meaning: { vi: 'Tokyo Disneyland ở đâu?' }
        },
        {
          before: '{猫|ねこ}は {机|つくえ}の {下|した}に ',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'いません', 'ありません'],
          meaning: { vi: 'Con mèo ở dưới bàn.' }
        }
      ],
      highlights: ['は', 'に', 'あります', 'います', 'どこ', 'か'],
      title: { vi: 'Cái đó ở đâu (は làm chủ đề)' },
      explanation: {
        vi: 'Khi sự vật hoặc người đã rõ, đánh dấu bằng は và nói nơi chốn với に. So với điểm 2: "nơi chốn に N が" cho biết ở đó có gì, còn "N は nơi chốn に" cho biết N ở đâu.'
      },
      examples: [
        {
          ja: '{東|とう}{京|きょう}ディズニーランドは {千|ち}{葉|ば}{県|けん}に あります。',
          meaning: { vi: 'Tokyo Disneyland ở tỉnh Chiba.' }
        },
        {
          ja: 'ミラーさんは {事|じ}{務|む}{所|しょ}に います。',
          meaning: { vi: 'Anh Miller ở văn phòng.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi vị trí: どこに ありますか / いますか. Cũng có thể hỏi bằng ～は どこですか (bài 3). Khi nói vị trí, "N は nơi chốn です" và "N は nơi chốn に あります / います" cùng một nghĩa, dùng câu nào cũng được. Trước です không có に: {千|ち}{葉|ば}{県|けん}です, không nói {千|ち}{葉|ば}{県|けん}に です.'
        },
        examples: [
          {
            ja: '{東|とう}{京|きょう}ディズニーランドは どこに ありますか。',
            meaning: { vi: 'Tokyo Disneyland ở đâu?' },

            dialogueGroup: 'qa-10-3-1',
            speaker: { name: 'アレックス', gender: 'male' }
          },
          {
            ja: '{千|ち}{葉|ば}{県|けん}です。',
            meaning: { vi: 'Ở tỉnh Chiba.' },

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
          ja: '{駅|えき}の {前|まえ}に {銀|ぎん}{行|こう}が あります。',
          meaning: { vi: 'Trước nhà ga có ngân hàng.' }
        }
      ],

      clozes: [
        {
          before: '{机|つくえ}の ',
          answer: '{上|うえ}',
          after: 'に {写|しゃ}{真|しん}が あります。',
          distractors: ['{下|した}', '{中|なか}', '{前|まえ}'],
          meaning: { vi: 'Có tấm ảnh ở trên bàn.' }
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}は {銀|ぎん}{行|こう}',
          answer: 'の',
          after: ' {隣|となり}に あります。',
          distractors: ['に', 'が', 'と'],
          meaning: { vi: 'Bưu điện ở bên cạnh ngân hàng.' }
        },
        {
          before: '{本|ほん}{屋|や}は {花|はな}{屋|や}と スーパーの ',
          answer: '{間|あいだ}',
          after: 'に あります。',
          distractors: ['{隣|となり}', '{前|まえ}', '{中|なか}'],
          meaning: { vi: 'Hiệu sách ở giữa hiệu hoa và siêu thị.' }
        }
      ],
      highlights: ['の', 'に', 'あります'],
      title: { vi: 'Vị trí tương đối (N1 の N2)' },
      explanation: {
        vi: 'Đặt từ chỉ vị trí sau N の để nói vị trí so với N. Thứ tự ngược với tiếng Việt: "trên bàn" là {机|つくえ}の {上|うえ}, không phải {上|うえ}の {机|つくえ}. Thêm に trước あります/います. Làm việc gì ở chỗ đó thì dùng で: {駅|えき}の {近|ちか}くで {友|とも}{達|だち}に {会|あ}いました (Tôi đã gặp một người bạn ở gần ga). Riêng {間|あいだ} thì nêu cả hai vật: A と B の {間|あいだ} (ở giữa A và B).'
      },

      examples: [
        {
          ja: '{机|つくえ}の {上|うえ}に {写|しゃ}{真|しん}が あります。',
          meaning: { vi: 'Trên bàn có ảnh.' }
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は {銀|ぎん}{行|こう}の {隣|となり}に あります。',
          meaning: { vi: 'Bưu điện ở bên cạnh ngân hàng.' }
        },
        {
          ja: '{本|ほん}{屋|や}は {花|はな}{屋|や}と スーパーの {間|あいだ}に あります。',
          meaning: { vi: 'Hiệu sách ở giữa hiệu hoa và siêu thị.' }
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      flashcardSentences: [
        {
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}に {卵|たまご}や {牛|ぎゅう}{乳|にゅう}が あります。',
          meaning: { vi: 'Trong tủ lạnh có trứng, sữa và vài thứ khác.' }
        }
      ],
      clozes: [
        {
          before: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}',
          answer: 'や',
          after: ' {写|しゃ}{真|しん}が あります。',
          distractors: ['の', 'も', 'を'],
          meaning: { vi: 'Trong hộp có thư, ảnh và vài thứ khác.' }
        },
        {
          before: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}や {写|しゃ}{真|しん}',
          answer: 'など',
          after: 'が あります。',
          distractors: ['や', 'も', 'の'],
          meaning: { vi: 'Trong hộp có những thứ như thư, ảnh...' }
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}の {中|なか}に {卵|たまご}',
          answer: 'や',
          after: ' {肉|にく}などが あります。',
          distractors: ['の', 'も', 'を'],
          meaning: { vi: 'Trong tủ lạnh có trứng, thịt và vài thứ khác.' }
        }
      ],
      highlights: ['や', 'など', 'が', 'あります'],
      title: { vi: 'Liệt kê một phần (や / など)' },
      explanation: {
        vi: 'や liệt kê vài ví dụ, không phải tất cả (khác と). Thêm など sau mục cuối nghĩa "v.v.". Có など hay không thì nghĩa cũng gần như nhau.'
      },
      examples: [
        {
          ja: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}や {写|しゃ}{真|しん}が あります。',
          meaning: { vi: 'Trong hộp có thư, ảnh và vài thứ khác.' }
        },
        {
          ja: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}や {写|しゃ}{真|しん}などが あります。',
          meaning: { vi: 'Trong hộp có những thứ như thư, ảnh.' }
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}ですか。あの {銀|ぎん}{行|こう}の {隣|となり}です。',
          meaning: { vi: 'Bưu điện à? Ở cạnh ngân hàng kia.' }
        }
      ],
      clozes: [
        {
          before: '「アジアストアは どこですか。」「アジアストア',
          answer: 'ですか',
          after: '。あの ビルの {中|なか}です。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Siêu thị Asia ở đâu ạ? - Siêu thị Asia à? Ở trong tòa nhà kia.' }
        },
        {
          before: '「ATMは どこですか。」「ATM',
          answer: 'ですか',
          after: '。あそこです。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Máy rút tiền ở đâu ạ? - Máy rút tiền à? Ở đằng kia.' }
        },
        {
          before: '「ナンプラーは ありますか。」「ナンプラー',
          answer: 'ですか',
          after: '。あの コーナーに あります。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: { vi: 'Ở đây có nước mắm không ạ? - Nước mắm à? Ở khu vực kia.' }
        }
      ],
      highlights: ['です', 'か'],
      title: { vi: 'Xác nhận lại điều vừa nghe' },
      explanation: {
        vi: 'Nhắc lại từ then chốt trong câu hỏi của đối phương kèm ですか để xác nhận trước khi trả lời.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'アジアストアは どこですか。',
            meaning: { vi: 'Siêu thị Asia ở đâu?' },
            dialogueGroup: 'qa-10-6-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'アジアストアですか。あの ビルの {中|なか}です。',
            meaning: { vi: 'Siêu thị Asia ấy à? Ở trong tòa nhà kia.' },

            dialogueGroup: 'qa-10-6-1',
            speaker: { name: '通行人', gender: 'male' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson10-park',
      title: { vi: 'Trong công viên' },
      titleJa: '{公|こう}{園|えん}',

      lines: [
        {
          ja: '{公|こう}{園|えん}に {男|おとこ}の {子|こ}と {女|おんな}の {子|こ}が います。',
          meaning: { vi: 'Trong công viên có cậu bé và cô bé.' }
        },
        {
          ja: '{木|き}の {下|した}に {犬|いぬ}が います。{猫|ねこ}は いません。',
          meaning: { vi: 'Dưới cây có con chó. Không có mèo.' }
        },
        {
          ja: '{木|き}の {近|ちか}くに {女|おんな}の {人|ひと}が います。',
          meaning: { vi: 'Gần cây có một người phụ nữ.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Trong công viên có những ai?' },
          ja: '{公|こう}{園|えん}に だれが いますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Cậu bé, cô bé và người phụ nữ' },
              ja: '{男|おとこ}の {子|こ}と {女|おんな}の {子|こ}と {女|おんな}の {人|ひと}'
            },
            {
              id: 'b',
              label: { vi: 'Người đàn ông và cậu bé' },
              ja: '{男|おとこ}の {人|ひと}と {男|おとこ}の {子|こ}'
            },
            {
              id: 'c',
              label: { vi: 'Người đàn ông và người phụ nữ' },
              ja: '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}'
            },
            { id: 'd', label: { vi: 'Không ai' }, ja: 'だれも いません' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Con chó ở đâu?' },
          ja: '{犬|いぬ}は どこに いますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Dưới cây' },
              ja: '{木|き}の {下|した}'
            },
            {
              id: 'b',
              label: { vi: 'Trước cây' },
              ja: '{木|き}の {前|まえ}'
            },
            {
              id: 'c',
              label: { vi: 'Trong hộp' },
              ja: '{箱|はこ}の {中|なか}'
            },
            {
              id: 'd',
              label: { vi: 'Sau tòa nhà' },
              ja: 'ビルの うしろ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson10-room',
      title: { vi: 'Phòng của tôi' },
      titleJa: '{私|わたし}の {部|へ}{屋|や}',

      lines: [
        {
          ja: '{私|わたし}の {部|へ}{屋|や}に ベッドと {机|つくえ}が あります。',
          meaning: { vi: 'Trong phòng tôi có giường và bàn.' }
        },
        {
          ja: '{机|つくえ}の {上|うえ}に {本|ほん}や ノートなどが あります。',
          meaning: { vi: 'Trên bàn có sách, vở và vài thứ khác.' }
        },
        {
          ja: '{窓|まど}の {外|そと}に {木|き}が あります。',
          meaning: { vi: 'Ngoài cửa sổ có cây.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Trong phòng có gì?' },
          ja: '{部|へ}{屋|や}に {何|なに}が ありますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Giường và bàn' },
              ja: 'ベッドと {机|つくえ}'
            },
            {
              id: 'b',
              label: { vi: 'Tủ lạnh' },
              ja: '{冷|れい}{蔵|ぞう}{庫|こ}'
            },
            {
              id: 'c',
              label: { vi: 'Kệ và bàn ăn' },
              ja: '{棚|たな}と テーブル'
            },
            { id: 'd', label: { vi: 'ATM' }, ja: 'ATM' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Trên bàn có gì?' },
          ja: '{机|つくえ}の {上|うえ}に {何|なに}が ありますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Sách và vở' },
              ja: '{本|ほん}や ノート'
            },
            {
              id: 'b',
              label: { vi: 'Con chó' },
              ja: '{犬|いぬ}'
            },
            {
              id: 'c',
              label: { vi: 'Nước mắm' },
              ja: 'ナンプラー'
            },
            {
              id: 'd',
              label: { vi: 'Không có gì' },
              ja: '{何|なに}も ありません'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson10-town',
      title: { vi: 'Gần nhà ga' },
      titleJa: '{駅|えき}の {近|ちか}く',

      lines: [
        {
          ja: '{駅|えき}の {前|まえ}に コンビニが あります。',
          meaning: { vi: 'Trước ga có cửa hàng tiện lợi.' }
        },
        {
          ja: '{銀|ぎん}{行|こう}は {郵|ゆう}{便|びん}{局|きょく}の {隣|となり}に あります。',
          meaning: { vi: 'Ngân hàng ở cạnh bưu điện.' }
        },
        {
          ja: '{公|こう}{園|えん}は {駅|えき}の {近|ちか}くに あります。きのう {子|こ}どもが たくさん いました。',
          meaning: { vi: 'Công viên ở gần ga. Hôm qua ở đó có nhiều trẻ em.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Trước ga có gì?' },
          ja: '{駅|えき}の {前|まえ}に {何|なに}が ありますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Cửa hàng tiện lợi' },
              ja: 'コンビニ'
            },
            {
              id: 'b',
              label: { vi: 'Bưu điện' },
              ja: '{郵|ゆう}{便|びん}{局|きょく}'
            },
            {
              id: 'c',
              label: { vi: 'Tokyo Disneyland' },
              ja: '{東|とう}{京|きょう}ディズニーランド'
            },
            {
              id: 'd',
              label: { vi: 'Con voi' },
              ja: '{象|ぞう}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Ngân hàng ở đâu?' },
          ja: '{銀|ぎん}{行|こう}は どこに ありますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Cạnh bưu điện' },
              ja: '{郵|ゆう}{便|びん}{局|きょく}の {隣|となり}'
            },
            {
              id: 'b',
              label: { vi: 'Trong công viên' },
              ja: '{公|こう}{園|えん}の {中|なか}'
            },
            {
              id: 'c',
              label: { vi: 'Tầng 3' },
              ja: '3{階|がい}'
            },
            {
              id: 'd',
              label: { vi: 'Sau trường' },
              ja: '{学|がっ}{校|こう}の うしろ'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Hôm qua ở công viên có ai?' },
          ja: 'きのう {公|こう}{園|えん}に だれが いましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Nhiều trẻ em' },
              ja: '{子|こ}どもが たくさん'
            },
            {
              id: 'b',
              label: { vi: 'Nhiều mèo' },
              ja: '{猫|ねこ}が たくさん'
            },
            { id: 'c', label: { vi: 'Không ai' }, ja: 'だれも いませんでした' },
            { id: 'd', label: { vi: 'Anh Miller' }, ja: 'ミラーさん' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Trong nhà' },
      includeInQuiz: false,
      items: [
        {
          word: '{玄|げん}{関|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'lối vào nhà (chỗ cởi giày)' }
        },
        {
          word: 'トイレ',
          partOfSpeech: 'noun',
          meaning: { vi: 'toilet - nhà vệ sinh' }
        },
        {
          word: '{風|ふ}{呂|ろ}{場|ば}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng tắm (có bồn tắm)' }
        },
        {
          word: '{洗|せん}{面|めん}{所|じょ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng rửa mặt (có bồn rửa)' }
        },
        {
          word: '{台|だい}{所|どころ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhà bếp' }
        },
        {
          word: '{食|しょく}{堂|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng ăn' }
        },
        {
          word: '{居|い}{間|ま}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng khách' }
        },
        {
          word: '{寝|しん}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'phòng ngủ' }
        },
        {
          word: '{廊|ろう}{下|か}',
          partOfSpeech: 'noun',
          meaning: { vi: 'hành lang' }
        },
        {
          word: 'ベランダ',
          partOfSpeech: 'noun',
          meaning: { vi: 'veranda - ban công' }
        }
      ]
    },
    {
      kind: 'steps',
      title: { vi: 'Cách dùng phòng tắm Nhật' },
      intro: { vi: 'Trong nhà Nhật, bồn tắm dùng để ngâm mình, không phải chỗ để kỳ cọ.' },
      steps: [
        {
          text: { vi: 'Tắm và xả sạch người ở ngoài bồn trước.' }
        },
        {
          text: { vi: 'Vào bồn ngâm mình thư giãn, không dùng xà phòng hay khăn trong bồn.' }
        },
        {
          text: { vi: 'Ngâm xong thì đậy nắp bồn, giữ nước cho người sau dùng.' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{東|とう}{京|きょう}ディズニーランド',
          partOfSpeech: 'noun',
          meaning: { vi: 'Tokyo Disneyland' }
        },
        {
          word: 'アジアストア',
          partOfSpeech: 'noun',
          meaning: { vi: 'Siêu thị Asia (giả định)' }
        },
        {
          word: '{千|ち}{葉|ば}{県|けん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Tỉnh Chiba' }
        }
      ]
    }
  ]
};
