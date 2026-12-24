import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 10 (あります/います existence, location に, position の). */
export const n5Lesson10: Lesson = {
  id: 'lesson-10',
  number: 10,
  title: {
    en: 'There is a cat under the desk',
    vi: 'Có con mèo ở dưới bàn'
  },
  focus: {
    en: 'Say what or who exists somewhere with あります/います, and describe where things are with location words.',
    vi: 'Nói cái gì hoặc ai ở đâu bằng あります/います, và mô tả vị trí bằng các từ như trên, dưới, bên cạnh.'
  },
  vocab: [
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'there is, to be (things, plants, places)',
        vi: 'có, ở (đồ vật, cây cối, nơi chốn)'
      }
    },
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: {
        en: 'there is, to be (people, animals)',
        vi: 'có, ở (người, động vật)'
      }
    },
    {
      word: 'いろいろ [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { en: 'various', vi: 'nhiều loại, đa dạng' }
    },
    {
      word: '{男|おとこ}の {人|ひと}',
      partOfSpeech: 'noun',
      meaning: { en: 'man', vi: 'người đàn ông' }
    },
    {
      word: '{女|おんな}の {人|ひと}',
      partOfSpeech: 'noun',
      meaning: { en: 'woman', vi: 'người phụ nữ' }
    },
    {
      word: '{男|おとこ}の {子|こ}',
      partOfSpeech: 'noun',
      meaning: { en: 'boy', vi: 'bé trai, cậu bé' }
    },
    {
      word: '{女|おんな}の {子|こ}',
      partOfSpeech: 'noun',
      meaning: { en: 'girl', vi: 'bé gái, cô bé' }
    },
    {
      word: '{犬|いぬ}',
      partOfSpeech: 'noun',
      meaning: { en: 'dog', vi: 'chó' }
    },
    {
      word: '{猫|ねこ}',
      partOfSpeech: 'noun',
      meaning: { en: 'cat', vi: 'mèo' }
    },
    {
      word: 'パンダ',
      partOfSpeech: 'noun',
      meaning: { en: 'panda', vi: 'panda - gấu trúc' }
    },
    {
      word: '{象|ぞう}',
      partOfSpeech: 'noun',
      meaning: { en: 'elephant', vi: 'voi' }
    },
    {
      word: '{木|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'tree, wood', vi: 'cây, gỗ' }
    },
    {
      word: '{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'thing', vi: 'vật, đồ vật' }
    },
    {
      word: '{電|でん}{池|ち}',
      partOfSpeech: 'noun',
      meaning: { en: 'battery', vi: 'pin' }
    },
    {
      word: '{箱|はこ}',
      partOfSpeech: 'noun',
      meaning: { en: 'box', vi: 'hộp' }
    },
    {
      word: 'スイッチ',
      partOfSpeech: 'noun',
      meaning: { en: 'switch', vi: 'switch - công tắc' }
    },
    {
      word: '{冷|れい}{蔵|ぞう}{庫|こ}',
      partOfSpeech: 'noun',
      meaning: { en: 'refrigerator', vi: 'tủ lạnh' }
    },
    {
      word: 'テーブル',
      partOfSpeech: 'noun',
      meaning: { en: 'table', vi: 'table - bàn ăn, bàn' }
    },
    {
      word: 'ベッド',
      partOfSpeech: 'noun',
      meaning: { en: 'bed', vi: 'bed - giường' }
    },
    {
      word: '{棚|たな}',
      partOfSpeech: 'noun',
      meaning: { en: 'shelf', vi: 'kệ, giá (để đồ)' }
    },
    {
      word: 'ドア',
      partOfSpeech: 'noun',
      meaning: { en: 'door', vi: 'door - cửa' }
    },
    {
      word: '{窓|まど}',
      partOfSpeech: 'noun',
      meaning: { en: 'window', vi: 'cửa sổ' }
    },
    {
      word: 'ポスト',
      partOfSpeech: 'noun',
      meaning: { en: 'mailbox', vi: 'post - thùng thư, hòm thư (ngoài đường)' }
    },
    {
      word: 'ビル',
      partOfSpeech: 'noun',
      meaning: { en: 'building', vi: 'building - tòa nhà' }
    },
    {
      word: 'ATM',
      partOfSpeech: 'noun',
      meaning: { en: 'ATM', vi: 'máy rút tiền tự động' }
    },
    {
      word: 'コンビニ',
      partOfSpeech: 'noun',
      meaning: { en: 'convenience store', vi: 'convenience store - cửa hàng tiện lợi' }
    },
    {
      word: '{公|こう}{園|えん}',
      partOfSpeech: 'noun',
      meaning: { en: 'park', vi: 'công viên' }
    },
    {
      word: '{喫|きっ}{茶|さ}{店|てん}',
      partOfSpeech: 'noun',
      meaning: { en: 'coffee shop, cafe', vi: 'quán giải khát, quán cà phê' }
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ shop (suffix)', vi: 'hiệu ~, cửa hàng ~' }
    },
    {
      word: '{乗|の}り{場|ば}',
      partOfSpeech: 'noun',
      meaning: { en: 'boarding place, stop', vi: 'điểm đón (tắc-xi, tàu...)' }
    },
    {
      word: '{県|けん}',
      partOfSpeech: 'noun',
      meaning: { en: 'prefecture', vi: 'tỉnh (đơn vị hành chính)' }
    },
    {
      word: '{上|うえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'on, above (position)', vi: 'phía trên, bên trên' }
    },
    {
      word: '{下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'under, below (position)', vi: 'phía dưới, bên dưới' }
    },
    {
      word: '{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { en: 'in front (position)', vi: 'phía trước, đằng trước' }
    },
    {
      word: 'うしろ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'behind (position)', vi: 'phía sau, đằng sau' }
    },
    {
      word: '{右|みぎ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'right', vi: 'bên phải' }
    },
    {
      word: '{左|ひだり}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'left', vi: 'bên trái' }
    },
    {
      word: '{中|なか}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'inside (position)', vi: 'bên trong' }
    },
    {
      word: '{外|そと}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'outside (position)', vi: 'bên ngoài' }
    },
    {
      word: '{隣|となり}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'expression', vi: 'adverb' },
      meaning: { en: 'next to', vi: 'bên cạnh' }
    },
    {
      word: '{近|ちか}く',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adjective' },
      meaning: { en: 'nearby, the surrounding area', vi: 'ở gần, khu vực lân cận' }
    },
    {
      word: '{間|あいだ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'between (two things)', vi: 'ở giữa (hai vật)' }
    },
    {
      word: '～や ～[など]',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      meaning: { en: '~ and ~, [and so on]', vi: '~ và ~, [v.v.]' }
    },
    {
      word: 'ナンプラー',
      partOfSpeech: 'noun',
      meaning: { en: 'fish sauce (nampla)', vi: 'nước mắm' }
    },
    {
      word: 'コーナー',
      partOfSpeech: 'noun',
      meaning: { en: 'corner section (in a store)', vi: 'corner - quầy, khu (trong siêu thị)' }
    },
    {
      word: '{一|いち}{番|ばん} {下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adverb' },
      meaning: { en: 'bottommost, on the lowest shelf', vi: 'dưới cùng, thấp nhất' }
    }
  ],
  phrases: [
    {
      word: '[どうも] すみません。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Thank you (for the trouble). / Sorry.',
        vi: 'Cảm ơn (khi được giúp, thấy đã làm phiền người ta). / Xin lỗi.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson10-flower-shop',
      title: { en: 'Looking for a florist', vi: 'Tìm hiệu hoa' },
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'passerby', name: '通行人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。この {近|ちか}くに {花|はな}{屋|や}は ありますか。',
          meaning: {
            en: 'Excuse me. Is there a florist near here?',
            vi: 'Xin lỗi. Gần đây có hiệu hoa không ạ?'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}ですか。あそこに {公|こう}{園|えん}が ありますね。',
          meaning: {
            en: 'A florist? There is a park over there, you see.',
            vi: 'Hiệu hoa ấy à? Đằng kia có công viên đấy.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}は あの {公|こう}{園|えん}の {前|まえ}に あります。{銀|ぎん}{行|こう}の {隣|となり}です。',
          meaning: {
            en: 'The florist is in front of that park. It is next to the bank.',
            vi: 'Hiệu hoa ở trước công viên kia. Cạnh ngân hàng.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。どうも すみません。',
          meaning: { en: 'I see. Thank you.', vi: 'Tôi hiểu rồi. Cảm ơn anh.' }
        },
        {
          speakerId: 'passerby',
          ja: 'いいえ。',
          meaning: { en: 'Not at all.', vi: 'Không có gì.' }
        }
      ]
    },
    {
      id: 'conv-lesson10-batteries',
      title: { en: 'Looking for batteries', vi: 'Tìm pin' },
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'clerk', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。{電|でん}{池|ち}は どこに ありますか。',
          meaning: { en: 'Excuse me. Where are the batteries?', vi: 'Chị ơi, pin ở đâu ạ?' }
        },
        {
          speakerId: 'clerk',
          ja: '{電|でん}{池|ち}ですか。カメラの コーナーに あります。{一|いち}{番|ばん} {下|した}の {棚|たな}です。',
          meaning: {
            en: 'Batteries? They are in the camera section, on the bottom shelf.',
            vi: 'Pin ạ? Ở quầy máy ảnh. Kệ dưới cùng ạ.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'カメラの コーナーは どこですか。',
          meaning: { en: 'Where is the camera section?', vi: 'Quầy máy ảnh ở đâu ạ?' }
        },
        {
          speakerId: 'clerk',
          ja: 'あちらです。エレベーターの {前|まえ}に あります。',
          meaning: {
            en: 'Over there. It is in front of the lift.',
            vi: 'Ở đằng kia ạ. Trước thang máy.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'あのう、ナンプラーも ありますか。',
          meaning: { en: 'Um, do you have fish sauce too?', vi: 'À, ở đây có cả nước mắm không ạ?' }
        },
        {
          speakerId: 'clerk',
          ja: 'すみません。ナンプラーは ありません。',
          meaning: {
            en: 'I am sorry. We do not have fish sauce.',
            vi: 'Xin lỗi anh. Nước mắm thì không có ạ.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。ありがとう ございます。',
          meaning: { en: 'I see. Thank you.', vi: 'Tôi hiểu rồi. Cảm ơn chị.' }
        }
      ]
    },
    {
      id: 'conv-lesson10-cat',
      title: { en: 'Where is the cat?', vi: 'Con mèo ở đâu?' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ケンさん、{私|わたし}の {猫|ねこ}は どこに いますか。',
          meaning: { en: 'Ken, where is my cat?', vi: 'Anh Ken, con mèo của tôi ở đâu?' }
        },
        {
          speakerId: 'ken',
          ja: '{猫|ねこ}ですか。{庭|にわ}に いますよ。',
          meaning: { en: 'The cat? It is in the garden.', vi: 'Con mèo à? Ở ngoài vườn đấy.' }
        },
        {
          speakerId: 'lin',
          ja: '{庭|にわ}ですか。いませんよ。',
          meaning: { en: 'In the garden? It is not there.', vi: 'Ngoài vườn à? Không có đâu.' }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{部|へ}{屋|や}の {中|なか}ですね。',
          meaning: { en: 'Then it must be in the room.', vi: 'Vậy thì ở trong phòng rồi.' }
        },
        {
          speakerId: 'lin',
          ja: 'あ、いました。ベッドの {下|した}に います。',
          meaning: {
            en: 'Oh, there it is. It is under the bed.',
            vi: 'A, thấy rồi. Nó ở dưới gầm giường.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N が あります / います',
      flashcardSentences: [
        {
          ja: 'あ、{猫|ねこ}が います。',
          meaning: { en: "Oh, there's a cat.", vi: 'Ồ, có con mèo kìa.' }
        },
        {
          ja: 'あ、コンビニが あります。',
          meaning: { en: "Oh, there's a convenience store.", vi: 'Ồ, có cửa hàng tiện lợi kìa.' }
        }
      ],
      clozes: [
        {
          before: '{公|こう}{園|えん}に {木|き}が ',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'いません', 'ありません'],
          meaning: { en: 'There are trees in the park.', vi: 'Trong công viên có cây.' }
        },
        {
          before: 'あそこに {男|おとこ}の {人|ひと}が ',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'ありません', 'いません'],
          meaning: { en: 'There is a man over there.', vi: 'Ở đằng kia có một người đàn ông.' }
        },
        {
          before: '{庭|にわ}に {猫|ねこ}が ',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'ありません', 'いません'],
          meaning: { en: 'There is a cat in the garden.', vi: 'Ngoài vườn có một con mèo.' }
        }
      ],
      highlights: ['が', 'あります', 'います'],
      title: { en: 'Existence (あります / います)', vi: 'Sự tồn tại (あります / います)' },
      explanation: {
        en: 'Use あります for things, plants and places. Use います for people and animals. Both mean "there is" or "there are". あります in Lesson 9 ("to have") is the same verb.\nThe negative often takes は: {猫|ねこ}は いません (there is no cat). が is correct too, as in お{金|かね}が ありません.',
        vi: 'Dùng あります cho đồ vật, cây cối, địa điểm. Dùng います cho người và động vật. Cả hai nghĩa là "có". あります ở bài 9 (có xe, có thời gian) cũng là từ này.\nCâu phủ định hay dùng は: {猫|ねこ}は いません (mèo thì không có). Dùng が cũng đúng, như お{金|かね}が ありません.'
      },
      examples: [
        {
          ja: 'コンビニが あります。',
          meaning: { en: 'There is a convenience store.', vi: 'Có cửa hàng tiện lợi.' }
        },
        {
          ja: '{木|き}が あります。',
          meaning: { en: 'There is a tree.', vi: 'Có cây.' }
        },
        {
          ja: '{男|おとこ}の {人|ひと}が います。',
          meaning: { en: 'There is a man.', vi: 'Có một người đàn ông.' }
        },
        {
          ja: '{犬|いぬ}が います。',
          meaning: { en: 'There is a dog.', vi: 'Có một con chó.' }
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      flashcardSentences: [
        {
          ja: '{公|こう}{園|えん}に {子|こ}どもが います。',
          meaning: { en: 'There are children in the park.', vi: 'Có mấy đứa trẻ ở công viên.' }
        },
        {
          ja: '{公|こう}{園|えん}に {木|き}が あります。',
          meaning: { en: 'There are trees in the park.', vi: 'Trong công viên có cây.' }
        },
        {
          ja: '{箱|はこ}の {中|なか}に {何|なに}が ありますか。',
          meaning: { en: "What's in the box?", vi: 'Trong hộp có gì?' }
        },
        {
          ja: '{教|きょう}{室|しつ}に だれが いますか。',
          meaning: { en: 'Who is in the classroom?', vi: 'Trong lớp học có ai?' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}の {部|へ}{屋|や}',
          answer: 'に',
          after: ' {机|つくえ}が あります。',
          distractors: ['で', 'を', 'へ'],
          meaning: { en: 'There is a desk in my room.', vi: 'Trong phòng tôi có một cái bàn.' }
        },
        {
          before: '{地|ち}{下|か}に {何|なに}',
          answer: 'が',
          after: ' ありますか。',
          distractors: ['を', 'は', 'に'],
          meaning: { en: 'What is in the basement?', vi: 'Ở tầng hầm có gì?' }
        },
        {
          before: '{受|うけ}{付|つけ}に ',
          answer: 'だれ',
          after: 'が いますか。',
          distractors: ['{何|なに}', 'どこ', 'いつ'],
          meaning: { en: 'Who is at the reception?', vi: 'Ở quầy tiếp tân có ai?' }
        }
      ],
      highlights: ['に', 'が', 'あります', 'います', '何', 'だれ', 'か'],
      title: { en: 'Something at a place (に)', vi: 'Cái gì ở đâu (に)' },
      explanation: {
        en: 'Put the place first and add に to it: this says where something is. に after a time (6{時|じ}に) is a different use. When you do something at a place, use で (Lesson 6).',
        vi: 'Đặt nơi chốn lên đầu câu rồi thêm に: nơi đó có cái gì, có ai. に này nghĩa là "ở", khác に sau giờ giấc (6{時|じ}に) ở bài 4. Còn làm việc gì ở một nơi thì dùng で (bài 6).'
      },
      examples: [
        {
          ja: '{私|わたし}の {部|へ}{屋|や}に {机|つくえ}が あります。',
          meaning: { en: 'There is a desk in my room.', vi: 'Trong phòng tôi có bàn.' }
        },
        {
          ja: '{事|じ}{務|む}{所|しょ}に ミラーさんが います。',
          meaning: { en: 'Mr. Miller is in the office.', vi: 'Ở văn phòng có anh Miller.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask about things with {何|なに}が ありますか and about people with だれが いますか. Question words take が, not は. To check whether something you are looking for is there, use は: ここに ATMは ありますか (Is there an ATM here?). If there is none: いいえ、ありません.',
          vi: 'Hỏi đồ vật: {何|なに}が ありますか, hỏi người: だれが いますか. Từ nghi vấn đi với が, không dùng は. Khi hỏi thứ mình đang tìm có ở đó không thì dùng は: ここに ATMは ありますか (Ở đây có ATM không?). Không có thì đáp いいえ、ありません.'
        },

        examples: [
          {
            ja: '{地|ち}{下|か}に {何|なに}が ありますか。',
            meaning: { en: 'What is in the basement?', vi: 'Ở tầng hầm có cái gì?' },

            dialogueGroup: 'qa-10-2-1'
          },
          {
            ja: 'レストランが あります。',
            meaning: { en: 'There is a restaurant.', vi: 'Có nhà hàng.' },
            dialogueGroup: 'qa-10-2-1'
          },
          {
            ja: '{受|うけ}{付|つけ}に だれが いますか。',
            meaning: { en: 'Who is at reception?', vi: 'Ở quầy tiếp tân có ai?' },

            dialogueGroup: 'qa-10-2-2'
          },
          {
            ja: '{木|き}{村|むら}さんが います。',
            meaning: { en: 'Kimura-san is there.', vi: 'Có chị Kimura.' },

            dialogueGroup: 'qa-10-2-2'
          }
        ]
      }
    },
    {
      pattern: 'N は Place に あります / います',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは {事|じ}{務|む}{所|しょ}に います。',
          meaning: { en: 'Mr. Tanaka is in the office.', vi: 'Anh Tanaka đang ở văn phòng.' }
        },
        {
          ja: '{本|ほん}{屋|や}は {駅|えき}の {中|なか}に あります。',
          meaning: { en: 'The bookstore is inside the station.', vi: 'Hiệu sách ở trong nhà ga.' }
        },
        {
          ja: '{田|た}{中|なか}さんは どこに いますか。',
          meaning: { en: 'Where is Mr. Tanaka?', vi: 'Anh Tanaka đang ở đâu?' }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは {事|じ}{務|む}{所|しょ}',
          answer: 'に',
          after: ' います。',
          distractors: ['で', 'へ', 'が'],
          meaning: { en: 'Mr. Miller is in the office.', vi: 'Anh Miller đang ở văn phòng.' }
        },
        {
          before: '{東|とう}{京|きょう}ディズニーランドは ',
          answer: 'どこ',
          after: 'に ありますか。',
          distractors: ['{何|なに}', 'だれ', 'いつ'],
          meaning: { en: 'Where is Tokyo Disneyland?', vi: 'Tokyo Disneyland ở đâu?' }
        },
        {
          before: '{猫|ねこ}は {机|つくえ}の {下|した}に ',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'いません', 'ありません'],
          meaning: { en: 'The cat is under the desk.', vi: 'Con mèo ở dưới bàn.' }
        }
      ],
      highlights: ['は', 'に', 'あります', 'います', 'どこ', 'か'],
      title: { en: 'Where something is (topic は)', vi: 'Cái đó ở đâu (は làm chủ đề)' },
      explanation: {
        en: 'When the thing or person is already known, mark it with は and state the place with に. Compared with point 2: Place に N が says what is there, N は Place に says where N is.',
        vi: 'Khi sự vật hoặc người đã rõ, đánh dấu bằng は và nói nơi chốn với に. So với điểm 2: "nơi chốn に N が" cho biết ở đó có gì, còn "N は nơi chốn に" cho biết N ở đâu.'
      },
      examples: [
        {
          ja: '{東|とう}{京|きょう}ディズニーランドは {千|ち}{葉|ば}{県|けん}に あります。',
          meaning: {
            en: 'Tokyo Disneyland is in Chiba Prefecture.',
            vi: 'Tokyo Disneyland ở tỉnh Chiba.'
          }
        },
        {
          ja: 'ミラーさんは {事|じ}{務|む}{所|しょ}に います。',
          meaning: { en: 'Mr. Miller is in the office.', vi: 'Anh Miller ở văn phòng.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask where with どこに ありますか / いますか. You can also ask with ～は どこですか from Lesson 3. For where something is, "N は place です" and "N は place に あります / います" mean the same, so use either. Do not put に before です: {千|ち}{葉|ば}{県|けん}です, not {千|ち}{葉|ば}{県|けん}に です.',
          vi: 'Hỏi vị trí: どこに ありますか / いますか. Cũng có thể hỏi bằng ～は どこですか (bài 3). Khi nói vị trí, "N は nơi chốn です" và "N は nơi chốn に あります / います" cùng một nghĩa, dùng câu nào cũng được. Trước です không có に: {千|ち}{葉|ば}{県|けん}です, không nói {千|ち}{葉|ば}{県|けん}に です.'
        },
        examples: [
          {
            ja: '{東|とう}{京|きょう}ディズニーランドは どこに ありますか。',
            meaning: { en: 'Where is Tokyo Disneyland?', vi: 'Tokyo Disneyland ở đâu?' },

            dialogueGroup: 'qa-10-3-1'
          },
          {
            ja: '{千|ち}{葉|ば}{県|けん}です。',
            meaning: { en: 'In Chiba Prefecture.', vi: 'Ở tỉnh Chiba.' },

            dialogueGroup: 'qa-10-3-1'
          }
        ]
      }
    },
    {
      pattern: 'N1 の N2 (position)',
      flashcardSentences: [
        {
          ja: '{駅|えき}の {前|まえ}に {銀|ぎん}{行|こう}が あります。',
          meaning: {
            en: 'There is a bank in front of the station.',
            vi: 'Trước nhà ga có ngân hàng.'
          }
        }
      ],

      clozes: [
        {
          before: '{机|つくえ}の ',
          answer: '{上|うえ}',
          after: 'に {写|しゃ}{真|しん}が あります。',
          distractors: ['{下|した}', '{中|なか}', '{前|まえ}'],
          meaning: { en: 'There is a photo on the desk.', vi: 'Có tấm ảnh ở trên bàn.' }
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}は {銀|ぎん}{行|こう}',
          answer: 'の',
          after: ' {隣|となり}に あります。',
          distractors: ['に', 'が', 'と'],
          meaning: {
            en: 'The post office is next to the bank.',
            vi: 'Bưu điện ở bên cạnh ngân hàng.'
          }
        },
        {
          before: '{本|ほん}{屋|や}は {花|はな}{屋|や}と スーパーの ',
          answer: '{間|あいだ}',
          after: 'に あります。',
          distractors: ['{隣|となり}', '{前|まえ}', '{中|なか}'],
          meaning: {
            en: 'The bookshop is between the flower shop and the supermarket.',
            vi: 'Hiệu sách ở giữa hiệu hoa và siêu thị.'
          }
        }
      ],
      highlights: ['の', 'に', 'あります'],
      title: { en: 'Relative position (N1 の N2)', vi: 'Vị trí tương đối (N1 の N2)' },
      explanation: {
        en: 'Use a location noun after の to show position: {机|つくえ}の {上|うえ} (on the desk), not {上|うえ}の {机|つくえ}. Add に before あります/います. For doing something there, use で: {駅|えき}の {近|ちか}くで {友|とも}{達|だち}に {会|あ}いました (I met a friend near the station). With {間|あいだ}, name both things: A と B の {間|あいだ}.',
        vi: 'Đặt từ chỉ vị trí sau N の để nói vị trí so với N. Thứ tự ngược với tiếng Việt: "trên bàn" là {机|つくえ}の {上|うえ}, không phải {上|うえ}の {机|つくえ}. Thêm に trước あります/います. Làm việc gì ở chỗ đó thì dùng で: {駅|えき}の {近|ちか}くで {友|とも}{達|だち}に {会|あ}いました (Tôi đã gặp một người bạn ở gần ga). Riêng {間|あいだ} thì nêu cả hai vật: A と B の {間|あいだ} (ở giữa A và B).'
      },

      examples: [
        {
          ja: '{机|つくえ}の {上|うえ}に {写|しゃ}{真|しん}が あります。',
          meaning: { en: 'There is a photo on the desk.', vi: 'Trên bàn có ảnh.' }
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は {銀|ぎん}{行|こう}の {隣|となり}に あります。',
          meaning: {
            en: 'The post office is next to the bank.',
            vi: 'Bưu điện ở bên cạnh ngân hàng.'
          }
        },
        {
          ja: '{本|ほん}{屋|や}は {花|はな}{屋|や}と スーパーの {間|あいだ}に あります。',
          meaning: {
            en: 'The bookstore is between the flower shop and the supermarket.',
            vi: 'Hiệu sách ở giữa hiệu hoa và siêu thị.'
          }
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      flashcardSentences: [
        {
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}に {卵|たまご}や {牛|ぎゅう}{乳|にゅう}が あります。',
          meaning: {
            en: 'There are eggs, milk and so on in the fridge.',
            vi: 'Trong tủ lạnh có trứng, sữa và vài thứ khác.'
          }
        }
      ],
      clozes: [
        {
          before: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}',
          answer: 'や',
          after: ' {写|しゃ}{真|しん}が あります。',
          distractors: ['の', 'も', 'を'],
          meaning: {
            en: 'There are letters, photos and other things in the box.',
            vi: 'Trong hộp có thư, ảnh và vài thứ khác.'
          }
        },
        {
          before: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}や {写|しゃ}{真|しん}',
          answer: 'など',
          after: 'が あります。',
          distractors: ['や', 'も', 'の'],
          meaning: {
            en: 'There are things like letters and photos in the box.',
            vi: 'Trong hộp có những thứ như thư, ảnh...'
          }
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}の {中|なか}に {卵|たまご}',
          answer: 'や',
          after: ' {肉|にく}などが あります。',
          distractors: ['の', 'も', 'を'],
          meaning: {
            en: 'There are eggs, meat and other things in the fridge.',
            vi: 'Trong tủ lạnh có trứng, thịt và vài thứ khác.'
          }
        }
      ],
      highlights: ['や', 'など', 'が', 'あります'],
      title: { en: 'Partial listing (や / など)', vi: 'Liệt kê một phần (や / など)' },
      explanation: {
        en: 'や lists a few examples, not everything (unlike と). Add など after the last item to mean "and things like that". The meaning is nearly the same without など.',
        vi: 'や liệt kê vài ví dụ, không phải tất cả (khác と). Thêm など sau mục cuối nghĩa "v.v.". Có など hay không thì nghĩa cũng gần như nhau.'
      },
      examples: [
        {
          ja: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}や {写|しゃ}{真|しん}が あります。',
          meaning: {
            en: 'There are letters, photos and other things in the box.',
            vi: 'Trong hộp có thư, ảnh và vài thứ khác.'
          }
        },
        {
          ja: '{箱|はこ}の {中|なか}に {手|て}{紙|がみ}や {写|しゃ}{真|しん}などが あります。',
          meaning: {
            en: 'There are things like letters and photos in the box.',
            vi: 'Trong hộp có những thứ như thư, ảnh.'
          }
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}ですか。あの {銀|ぎん}{行|こう}の {隣|となり}です。',
          meaning: {
            en: "The post office? It's next to that bank.",
            vi: 'Bưu điện à? Ở cạnh ngân hàng kia.'
          }
        }
      ],
      clozes: [
        {
          before: '「アジアストアは どこですか。」「アジアストア',
          answer: 'ですか',
          after: '。あの ビルの {中|なか}です。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            en: 'Where is Asia Store? - Asia Store? It is in that building.',
            vi: 'Siêu thị Asia ở đâu ạ? - Siêu thị Asia à? Ở trong tòa nhà kia.'
          }
        },
        {
          before: '「ATMは どこですか。」「ATM',
          answer: 'ですか',
          after: '。あそこです。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            en: 'Where is the ATM? - The ATM? Over there.',
            vi: 'Máy rút tiền ở đâu ạ? - Máy rút tiền à? Ở đằng kia.'
          }
        },
        {
          before: '「ナンプラーは ありますか。」「ナンプラー',
          answer: 'ですか',
          after: '。あの コーナーに あります。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            en: 'Do you have fish sauce? - Fish sauce? It is in that corner.',
            vi: 'Ở đây có nước mắm không ạ? - Nước mắm à? Ở khu vực kia.'
          }
        }
      ],
      highlights: ['です', 'か'],
      title: { en: 'Confirming what you heard', vi: 'Xác nhận lại điều vừa nghe' },
      explanation: {
        en: "Repeat the key word from the listener's question with ですか to confirm before you answer.",
        vi: 'Nhắc lại từ then chốt trong câu hỏi của đối phương kèm ですか để xác nhận trước khi trả lời.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'アジアストアは どこですか。',
            meaning: { en: 'Where is Asia Store?', vi: 'Siêu thị Asia ở đâu?' },
            dialogueGroup: 'qa-10-6-1'
          },
          {
            ja: 'アジアストアですか。あの ビルの {中|なか}です。',
            meaning: {
              en: 'Asia Store? It is in that building.',
              vi: 'Siêu thị Asia ấy à? Ở trong tòa nhà kia.'
            },

            dialogueGroup: 'qa-10-6-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson10-park',
      title: { en: 'In the park', vi: 'Trong công viên' },
      titleJa: '{公|こう}{園|えん}',

      lines: [
        {
          ja: '{公|こう}{園|えん}に {男|おとこ}の {子|こ}と {女|おんな}の {子|こ}が います。',
          meaning: {
            en: 'In the park there are a boy and a girl.',
            vi: 'Trong công viên có cậu bé và cô bé.'
          }
        },
        {
          ja: '{木|き}の {下|した}に {犬|いぬ}が います。{猫|ねこ}は いません。',
          meaning: {
            en: 'Under a tree there is a dog. There is no cat.',
            vi: 'Dưới cây có con chó. Không có mèo.'
          }
        },
        {
          ja: '{木|き}の {近|ちか}くに {女|おんな}の {人|ひと}が います。',
          meaning: {
            en: 'Near the tree there is a woman.',
            vi: 'Gần cây có một người phụ nữ.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Who is in the park?', vi: 'Trong công viên có những ai?' },
          ja: '{公|こう}{園|えん}に だれが いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A boy, a girl and a woman', vi: 'Cậu bé, cô bé và người phụ nữ' },
              ja: '{男|おとこ}の {子|こ}と {女|おんな}の {子|こ}と {女|おんな}の {人|ひと}'
            },
            {
              id: 'b',
              label: { en: 'A man and a boy', vi: 'Người đàn ông và cậu bé' },
              ja: '{男|おとこ}の {人|ひと}と {男|おとこ}の {子|こ}'
            },
            {
              id: 'c',
              label: { en: 'A man and a woman', vi: 'Người đàn ông và người phụ nữ' },
              ja: '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}'
            },
            { id: 'd', label: { en: 'Nobody', vi: 'Không ai' }, ja: 'だれも いません' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where is the dog?', vi: 'Con chó ở đâu?' },
          ja: '{犬|いぬ}は どこに いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Under a tree', vi: 'Dưới cây' },
              ja: '{木|き}の {下|した}'
            },
            {
              id: 'b',
              label: { en: 'In front of the tree', vi: 'Trước cây' },
              ja: '{木|き}の {前|まえ}'
            },
            {
              id: 'c',
              label: { en: 'Inside a box', vi: 'Trong hộp' },
              ja: '{箱|はこ}の {中|なか}'
            },
            {
              id: 'd',
              label: { en: 'Behind the building', vi: 'Sau tòa nhà' },
              ja: 'ビルの うしろ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson10-room',
      title: { en: 'My room', vi: 'Phòng của tôi' },
      titleJa: '{私|わたし}の {部|へ}{屋|や}',

      lines: [
        {
          ja: '{私|わたし}の {部|へ}{屋|や}に ベッドと {机|つくえ}が あります。',
          meaning: {
            en: 'In my room there are a bed and a desk.',
            vi: 'Trong phòng tôi có giường và bàn.'
          }
        },
        {
          ja: '{机|つくえ}の {上|うえ}に {本|ほん}や ノートなどが あります。',
          meaning: {
            en: 'On the desk there are books, notebooks and so on.',
            vi: 'Trên bàn có sách, vở và vài thứ khác.'
          }
        },
        {
          ja: '{窓|まど}の {外|そと}に {木|き}が あります。',
          meaning: { en: 'Outside the window there is a tree.', vi: 'Ngoài cửa sổ có cây.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What is in the room?', vi: 'Trong phòng có gì?' },
          ja: '{部|へ}{屋|や}に {何|なに}が ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A bed and a desk', vi: 'Giường và bàn' },
              ja: 'ベッドと {机|つくえ}'
            },
            {
              id: 'b',
              label: { en: 'A refrigerator', vi: 'Tủ lạnh' },
              ja: '{冷|れい}{蔵|ぞう}{庫|こ}'
            },
            {
              id: 'c',
              label: { en: 'A shelf and a table', vi: 'Kệ và bàn ăn' },
              ja: '{棚|たな}と テーブル'
            },
            { id: 'd', label: { en: 'An ATM', vi: 'ATM' }, ja: 'ATM' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What is on the desk?', vi: 'Trên bàn có gì?' },
          ja: '{机|つくえ}の {上|うえ}に {何|なに}が ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Books and notebooks', vi: 'Sách và vở' },
              ja: '{本|ほん}や ノート'
            },
            {
              id: 'b',
              label: { en: 'A dog', vi: 'Con chó' },
              ja: '{犬|いぬ}'
            },
            {
              id: 'c',
              label: { en: 'Fish sauce', vi: 'Nước mắm' },
              ja: 'ナンプラー'
            },
            {
              id: 'd',
              label: { en: 'Nothing', vi: 'Không có gì' },
              ja: '{何|なに}も ありません'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson10-town',
      title: { en: 'Near the station', vi: 'Gần nhà ga' },
      titleJa: '{駅|えき}の {近|ちか}く',

      lines: [
        {
          ja: '{駅|えき}の {前|まえ}に コンビニが あります。',
          meaning: {
            en: 'In front of the station there is a convenience store.',
            vi: 'Trước ga có cửa hàng tiện lợi.'
          }
        },
        {
          ja: '{銀|ぎん}{行|こう}は {郵|ゆう}{便|びん}{局|きょく}の {隣|となり}に あります。',
          meaning: { en: 'The bank is next to the post office.', vi: 'Ngân hàng ở cạnh bưu điện.' }
        },
        {
          ja: '{公|こう}{園|えん}は {駅|えき}の {近|ちか}くに あります。きのう {子|こ}どもが たくさん いました。',
          meaning: {
            en: 'The park is near the station. Yesterday there were many children.',
            vi: 'Công viên ở gần ga. Hôm qua ở đó có nhiều trẻ em.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What is in front of the station?', vi: 'Trước ga có gì?' },
          ja: '{駅|えき}の {前|まえ}に {何|なに}が ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A convenience store', vi: 'Cửa hàng tiện lợi' },
              ja: 'コンビニ'
            },
            {
              id: 'b',
              label: { en: 'A post office', vi: 'Bưu điện' },
              ja: '{郵|ゆう}{便|びん}{局|きょく}'
            },
            {
              id: 'c',
              label: { en: 'Tokyo Disneyland', vi: 'Tokyo Disneyland' },
              ja: '{東|とう}{京|きょう}ディズニーランド'
            },
            {
              id: 'd',
              label: { en: 'An elephant', vi: 'Con voi' },
              ja: '{象|ぞう}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where is the bank?', vi: 'Ngân hàng ở đâu?' },
          ja: '{銀|ぎん}{行|こう}は どこに ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Next to the post office', vi: 'Cạnh bưu điện' },
              ja: '{郵|ゆう}{便|びん}{局|きょく}の {隣|となり}'
            },
            {
              id: 'b',
              label: { en: 'Inside the park', vi: 'Trong công viên' },
              ja: '{公|こう}{園|えん}の {中|なか}'
            },
            {
              id: 'c',
              label: { en: 'On the 3rd floor', vi: 'Tầng 3' },
              ja: '3{階|がい}'
            },
            {
              id: 'd',
              label: { en: 'Behind the school', vi: 'Sau trường' },
              ja: '{学|がっ}{校|こう}の うしろ'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Who was at the park yesterday?', vi: 'Hôm qua ở công viên có ai?' },
          ja: 'きのう {公|こう}{園|えん}に だれが いましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Many children', vi: 'Nhiều trẻ em' },
              ja: '{子|こ}どもが たくさん'
            },
            {
              id: 'b',
              label: { en: 'Many cats', vi: 'Nhiều mèo' },
              ja: '{猫|ねこ}が たくさん'
            },
            { id: 'c', label: { en: 'Nobody', vi: 'Không ai' }, ja: 'だれも いませんでした' },
            { id: 'd', label: { en: 'Mr. Miller', vi: 'Anh Miller' }, ja: 'ミラーさん' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Inside the house', vi: 'Trong nhà' },
      includeInQuiz: false,
      items: [
        {
          word: '{玄|げん}{関|かん}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'entrance hall (where you take off your shoes)',
            vi: 'lối vào nhà (chỗ cởi giày)'
          }
        },
        {
          word: 'トイレ',
          partOfSpeech: 'noun',
          meaning: { en: 'toilet', vi: 'toilet - nhà vệ sinh' }
        },
        {
          word: '{風|ふ}{呂|ろ}{場|ば}',
          partOfSpeech: 'noun',
          meaning: { en: 'bathroom (tub area)', vi: 'phòng tắm (có bồn tắm)' }
        },
        {
          word: '{洗|せん}{面|めん}{所|じょ}',
          partOfSpeech: 'noun',
          meaning: { en: 'washroom, sink area', vi: 'phòng rửa mặt (có bồn rửa)' }
        },
        {
          word: '{台|だい}{所|どころ}',
          partOfSpeech: 'noun',
          meaning: { en: 'kitchen', vi: 'nhà bếp' }
        },
        {
          word: '{食|しょく}{堂|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'dining room', vi: 'phòng ăn' }
        },
        {
          word: '{居|い}{間|ま}',
          partOfSpeech: 'noun',
          meaning: { en: 'living room', vi: 'phòng khách' }
        },
        {
          word: '{寝|しん}{室|しつ}',
          partOfSpeech: 'noun',
          meaning: { en: 'bedroom', vi: 'phòng ngủ' }
        },
        {
          word: '{廊|ろう}{下|か}',
          partOfSpeech: 'noun',
          meaning: { en: 'hallway', vi: 'hành lang' }
        },
        {
          word: 'ベランダ',
          partOfSpeech: 'noun',
          meaning: { en: 'balcony', vi: 'veranda - ban công' }
        }
      ]
    },
    {
      kind: 'steps',
      title: { en: 'Using a Japanese bath', vi: 'Cách dùng phòng tắm Nhật' },
      intro: {
        en: 'In a typical Japanese home the tub is for soaking, not soaping.',
        vi: 'Trong nhà Nhật, bồn tắm dùng để ngâm mình, không phải chỗ để kỳ cọ.'
      },
      steps: [
        {
          text: {
            en: 'Wash and rinse your body outside the tub first.',
            vi: 'Tắm và xả sạch người ở ngoài bồn trước.'
          }
        },
        {
          text: {
            en: 'Do not use soap or a towel in the tub - soak and relax.',
            vi: 'Vào bồn ngâm mình thư giãn, không dùng xà phòng hay khăn trong bồn.'
          }
        },
        {
          text: {
            en: 'When finished, cover the tub so the next person can reuse the water.',
            vi: 'Ngâm xong thì đậy nắp bồn, giữ nước cho người sau dùng.'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{東|とう}{京|きょう}ディズニーランド',
          partOfSpeech: 'noun',
          meaning: { en: 'Tokyo Disneyland', vi: 'Tokyo Disneyland' }
        },
        {
          word: 'アジアストア',
          partOfSpeech: 'noun',
          meaning: { en: 'Asia Store (fictional supermarket)', vi: 'Siêu thị Asia (giả định)' }
        },
        {
          word: '{千|ち}{葉|ば}{県|けん}',
          partOfSpeech: 'noun',
          meaning: { en: 'Chiba Prefecture', vi: 'Tỉnh Chiba' }
        }
      ]
    }
  ]
};
