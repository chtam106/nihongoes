import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 10 (あります/います existence, location に, position の). */
export const n5Lesson10: Lesson<Bilingual> = {
  id: 'lesson-10',
  number: 10,
  title: {
    vi: 'Có con mèo ở dưới bàn',
    en: 'There is a cat under the desk'
  },
  focus: {
    vi: 'Nói cái gì hoặc ai ở đâu bằng あります/います, và mô tả vị trí bằng các từ như trên, dưới, bên cạnh.',
    en: 'Say what or who is somewhere with あります/います, and describe positions with words such as on, under and next to.'
  },
  vocab: [
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có, ở (đồ vật, cây cối, nơi chốn)',
        en: 'there is, to be (things, plants, places)'
      }
    },
    {
      word: 'います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có, ở (người, động vật)',
        en: 'there is, to be (people, animals)'
      }
    },
    {
      word: 'いろいろ [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'nhiều loại, đa dạng',
        en: 'various, many kinds of'
      }
    },
    {
      word: '{男|おとこ}の{人|ひと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người đàn ông',
        en: 'man'
      }
    },
    {
      word: '{女|おんな}の{人|ひと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người phụ nữ',
        en: 'woman'
      }
    },
    {
      word: '{男|おとこ}の{子|こ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bé trai, cậu bé',
        en: 'boy'
      }
    },
    {
      word: '{女|おんな}の{子|こ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bé gái, cô bé',
        en: 'girl'
      }
    },
    {
      word: '{犬|いぬ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chó',
        en: 'dog'
      }
    },
    {
      word: '{猫|ねこ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mèo',
        en: 'cat'
      }
    },
    {
      word: 'パンダ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'panda - gấu trúc',
        en: 'panda'
      }
    },
    {
      word: '{象|ぞう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'voi',
        en: 'elephant'
      }
    },
    {
      word: '{木|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cây, gỗ',
        en: 'tree, wood'
      }
    },
    {
      word: '{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vật, đồ vật',
        en: 'thing, object'
      }
    },
    {
      word: '{電|でん}{池|ち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'pin',
        en: 'battery'
      }
    },
    {
      word: '{箱|はこ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hộp',
        en: 'box'
      }
    },
    {
      word: 'スイッチ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'switch - công tắc',
        en: 'switch'
      }
    },
    {
      word: '{冷|れい}{蔵|ぞう}{庫|こ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tủ lạnh',
        en: 'refrigerator'
      }
    },
    {
      word: 'テーブル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'table - bàn (bàn ăn, bàn trà, ...)',
        en: 'table'
      }
    },
    {
      word: 'ベッド',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bed - giường',
        en: 'bed'
      }
    },
    {
      word: '{棚|たな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kệ, giá (để đồ)',
        en: 'shelf'
      }
    },
    {
      word: 'ドア',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'door - cửa',
        en: 'door'
      }
    },
    {
      word: '{窓|まど}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cửa sổ',
        en: 'window'
      }
    },
    {
      word: 'ポスト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'post - thùng thư, hòm thư (ngoài đường)',
        en: 'mailbox (on the street)'
      }
    },
    {
      word: 'ビル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'building - tòa nhà cao tầng',
        en: 'building (with many floors)'
      }
    },
    {
      word: '{ATM|エーティーエム}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'máy rút tiền tự động',
        en: 'ATM'
      }
    },
    {
      word: 'コンビニ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'convenience store - cửa hàng tiện lợi',
        en: 'convenience store'
      }
    },
    {
      word: '{公|こう}{園|えん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'công viên',
        en: 'park'
      }
    },
    {
      word: '{喫|きっ}{茶|さ}{店|てん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quán giải khát, quán cà phê',
        en: 'coffee shop, cafe'
      }
    },
    {
      word: '〜{屋|や}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'hiệu ~, cửa hàng ~ (đứng sau tên món hàng: sách, hoa, ...)',
        en: '~ shop, ~ store (added after the name of what it sells: books, flowers, ...)'
      }
    },
    {
      word: '{乗|の}り{場|ば}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điểm đón (taxi, tàu, ...)',
        en: 'boarding area, stand (for taxis, trains, ...)'
      }
    },
    {
      word: '{県|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tỉnh (đơn vị hành chính)',
        en: 'prefecture'
      }
    },
    {
      word: '{上|うえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'phía trên, bên trên',
        en: 'on, above'
      }
    },
    {
      word: '{下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'phía dưới, bên dưới',
        en: 'under, below'
      }
    },
    {
      word: '{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'phía trước, đằng trước',
        en: 'in front'
      }
    },
    {
      word: 'うしろ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'phía sau, đằng sau',
        en: 'behind, at the back'
      }
    },
    {
      word: '{右|みぎ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bên phải',
        en: 'right (side)'
      }
    },
    {
      word: '{左|ひだり}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bên trái',
        en: 'left (side)'
      }
    },
    {
      word: '{中|なか}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'bên trong',
        en: 'inside'
      }
    },
    {
      word: '{外|そと}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'bên ngoài',
        en: 'outside'
      }
    },
    {
      word: '{隣|となり}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'bên cạnh, kế bên (thường cùng loại: hai nhà, hai người, ...)',
        en: 'next to, next door (usually two of the same kind: two houses, two people, ...)'
      }
    },
    {
      word: '{近|ちか}く',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'ở gần, khu vực lân cận',
        en: 'near, the area nearby'
      }
    },
    {
      word: '{間|あいだ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'ở giữa (hai vật)',
        en: 'between (two things)'
      }
    },
    {
      word: '〜や〜[など]',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: '~, ~ và vài thứ khác (chỉ nêu ví dụ, không kể hết)',
        en: '~, ~ and other things (a few examples, not the full list)'
      }
    },
    {
      word: 'ナンプラー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nước mắm',
        en: 'fish sauce'
      }
    },
    {
      word: 'コーナー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'corner - quầy, khu (một góc trong siêu thị, cửa hàng bách hóa, ...)',
        en: 'section, corner (part of a supermarket, a department store, ...)'
      }
    },
    {
      word: '{一|いち}{番|ばん}{下|した}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'dưới cùng (kệ, ngăn, ...)',
        en: 'the very bottom (of shelves, drawers, ...)'
      }
    }
  ],
  phrases: [
    {
      word: '[どうも]すみません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cảm ơn. (khi được giúp và thấy ngại vì làm phiền người ta) / Xin lỗi.',
        en: "Thank you. (when someone helps you and you feel bad for troubling them) / I'm sorry."
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson10-flower-shop',
      title: {
        vi: 'Tìm hiệu hoa',
        en: 'Looking for a flower shop'
      },
      summary: {
        vi: 'Tom hỏi một người đi đường gần đó có hiệu hoa không.',
        en: 'Tom asks a passerby whether there is a flower shop nearby.'
      },
      speakers: [
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        },
        {
          id: 'passerby',
          name: '男の人',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。この{近|ちか}くに{花|はな}{屋|や}はありますか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi gần đây có hiệu hoa không ạ?',
            en: 'Excuse me, is there a flower shop near here?'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}ですか。あそこに{公|こう}{園|えん}がありますね。',
          meaning: {
            vi: 'Hiệu hoa ấy à? Anh thấy công viên đằng kia chứ?',
            en: 'A flower shop? You see the park over there?'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{花|はな}{屋|や}はあの{公|こう}{園|えん}の{前|まえ}にあります。{銀|ぎん}{行|こう}の{隣|となり}です。',
          meaning: {
            vi: 'Hiệu hoa ở trước công viên kia. Cạnh ngân hàng.',
            en: "The flower shop is in front of that park. It's next to the bank."
          }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。どうもすみません。',
          meaning: {
            vi: 'Tôi hiểu rồi. Cảm ơn anh.',
            en: 'I see. Thank you.'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'いいえ。',
          meaning: {
            vi: 'Không có gì.',
            en: "You're welcome."
          }
        }
      ]
    },
    {
      id: 'conv-lesson10-batteries',
      title: {
        vi: 'Tìm pin',
        en: 'Looking for batteries'
      },
      summary: {
        vi: 'Tom hỏi nhân viên cửa hàng chỗ bán pin.',
        en: 'Tom asks a store clerk where the batteries are.'
      },
      speakers: [
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        },
        {
          id: 'clerk',
          name: '店員',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'すみません。{電|でん}{池|ち}はどこにありますか？',
          meaning: {
            vi: 'Chị ơi, pin ở đâu ạ?',
            en: 'Excuse me. Where are the batteries?'
          }
        },
        {
          speakerId: 'clerk',
          ja: '{電|でん}{池|ち}ですか。カメラのコーナーにあります。{一|いち}{番|ばん}{下|した}の{棚|たな}に{電|でん}{池|ち}や{CD|シーディー}などがあります。',
          meaning: {
            vi: 'Pin ạ? Ở quầy máy ảnh. Kệ dưới cùng có pin, đĩa CD các thứ ạ.',
            en: "Batteries? They're in the camera section. The bottom shelf has batteries, CDs and so on."
          }
        },
        {
          speakerId: 'tom',
          ja: 'カメラのコーナーはどこですか？',
          meaning: {
            vi: 'Quầy máy ảnh ở đâu ạ?',
            en: 'Where is the camera section?'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'あちらです。エレベーターの{前|まえ}にあります。',
          meaning: {
            vi: 'Ở phía kia ạ. Trước thang máy.',
            en: "It's over there, in front of the elevator."
          }
        },
        {
          speakerId: 'tom',
          ja: 'あのう、ナンプラーもありますか？',
          meaning: {
            vi: 'À, ở đây có cả nước mắm không ạ?',
            en: 'Um, do you have fish sauce too?'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'すみません。ナンプラーはありません。',
          meaning: {
            vi: 'Xin lỗi anh. Nước mắm thì không có ạ.',
            en: "I'm sorry. We don't have fish sauce."
          }
        },
        {
          speakerId: 'tom',
          ja: 'わかりました。ありがとうございます。',
          meaning: {
            vi: 'Vâng ạ. Cảm ơn chị.',
            en: 'I see. Thank you.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson10-cat',
      title: {
        vi: 'Con mèo ở đâu?',
        en: 'Where is the cat?'
      },
      summary: {
        vi: 'Lin không thấy con mèo của mình nên hỏi Ken.',
        en: "Lin can't find her cat, so she asks Ken."
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ケンさん、{私|わたし}の{猫|ねこ}はどこにいますか？',
          meaning: {
            vi: 'Ken, con mèo của tôi ở đâu?',
            en: 'Ken, where is my cat?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{猫|ねこ}ですか。{庭|にわ}にいますよ。',
          meaning: {
            vi: 'Con mèo à? Ở ngoài vườn đấy.',
            en: "Your cat? It's in the garden."
          }
        },
        {
          speakerId: 'lin',
          ja: '{庭|にわ}ですか。いませんよ。',
          meaning: {
            vi: 'Ngoài vườn à? Không thấy đâu.',
            en: "In the garden? I don't see it there."
          }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{部屋|へや}の{中|なか}ですね。',
          meaning: {
            vi: 'Vậy thì ở trong phòng rồi.',
            en: 'Then it must be in the room.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'あ、ベッドの{下|した}にいますよ。',
          meaning: {
            vi: 'A, nó ở dưới gầm giường này.',
            en: "Oh, it's under the bed."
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
          ja: 'あ、{猫|ねこ}がいます。',
          meaning: {
            vi: 'Ồ, có con mèo kìa.',
            en: "Oh, there's a cat."
          }
        },
        {
          ja: 'あ、コンビニがあります。',
          meaning: {
            vi: 'Ồ, có cửa hàng tiện lợi kìa.',
            en: "Oh, there's a convenience store."
          }
        }
      ],
      clozes: [
        {
          before: '{公|こう}{園|えん}に{木|き}が',
          answer: 'あります',
          after: '。',
          distractors: ['います', 'いません', 'ありません'],
          meaning: {
            vi: 'Trong công viên có cây.',
            en: 'There are trees in the park.'
          }
        },
        {
          before: 'あそこに{男|おとこ}の{人|ひと}が',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'ありません', 'いません'],
          meaning: {
            vi: 'Ở đằng kia có một người đàn ông.',
            en: 'There is a man over there.'
          }
        },
        {
          before: '{庭|にわ}に{猫|ねこ}',
          answer: 'が',
          after: 'います。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Ngoài vườn có một con mèo.',
            en: 'There is a cat in the garden.'
          }
        }
      ],
      title: {
        vi: 'Có cái gì, có ai',
        en: 'There is, there are'
      },
      explanation: {
        vi: 'Dùng あります cho đồ vật, cây cối, địa điểm. Dùng います cho người và động vật. Cả hai nghĩa là "có". [あります](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です) (có xe hơi, có thời gian) cũng là từ này.\nCâu phủ định hay dùng は: {猫|ねこ}は いません (mèo thì không có). Dùng が cũng đúng, như お{金|かね}が ありません.',
        en: 'Use あります for things, plants and places. Use います for people and animals. Both mean "there is" or "there are". The [あります](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です) of "have a car" or "have time" is the same verb.\nNegative sentences often use は: {猫|ねこ}は いません (there is no cat). が is also correct, as in お{金|かね}が ありません.'
      },
      examples: [
        {
          ja: 'コンビニがあります。',
          meaning: {
            vi: 'Có cửa hàng tiện lợi.',
            en: 'There is a convenience store.'
          }
        },
        {
          ja: '{木|き}があります。',
          meaning: {
            vi: 'Có một cái cây.',
            en: 'There is a tree.'
          }
        },
        {
          ja: '{男|おとこ}の{人|ひと}がいます。',
          meaning: {
            vi: 'Có một người đàn ông.',
            en: 'There is a man.'
          }
        },
        {
          ja: '{犬|いぬ}がいます。',
          meaning: {
            vi: 'Có một con chó.',
            en: 'There is a dog.'
          }
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      flashcardSentences: [
        {
          ja: '{公|こう}{園|えん}に{子|こ}どもがいます。',
          meaning: {
            vi: 'Có mấy đứa trẻ ở công viên.',
            en: 'There are some children in the park.'
          }
        },
        {
          ja: '{公|こう}{園|えん}に{木|き}があります。',
          meaning: {
            vi: 'Trong công viên có cây.',
            en: 'There are trees in the park.'
          }
        },
        {
          ja: '{箱|はこ}の{中|なか}に{何|なに}がありますか？',
          meaning: {
            vi: 'Trong hộp có gì?',
            en: 'What is in the box?'
          }
        },
        {
          ja: '{教|きょう}{室|しつ}にだれがいますか？',
          meaning: {
            vi: 'Trong phòng học có ai?',
            en: 'Who is in the classroom?'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}の{部屋|へや}',
          answer: 'に',
          after: '{机|つくえ}があります。',
          distractors: ['で', 'を', 'へ'],
          meaning: {
            vi: 'Trong phòng tôi có một cái bàn.',
            en: 'There is a desk in my room.'
          }
        },
        {
          before: '{地|ち}{下|か}に{何|なに}',
          answer: 'が',
          after: 'ありますか？',
          distractors: ['を', 'は', 'に'],
          meaning: {
            vi: 'Ở tầng hầm có gì?',
            en: 'What is in the basement?'
          }
        },
        {
          before: '{受|うけ}{付|つけ}に',
          answer: 'だれ',
          after: 'がいますか？',
          distractors: ['{何|なに}', 'どこ', 'いつ'],
          meaning: {
            vi: 'Ở quầy lễ tân có ai?',
            en: 'Who is at the reception desk?'
          }
        }
      ],
      title: {
        vi: 'Ở đâu có gì (に)',
        en: 'What is in a place (に)'
      },
      explanation: {
        vi: 'Đặt nơi chốn lên đầu câu rồi thêm に để nói ở đó có cái gì, có ai. に này nghĩa là "ở", khác [に](n5-4: N (time) に V) sau giờ giấc (６{時|じ}に). Còn làm việc gì ở một nơi thì dùng [で](n5-6: N で V).',
        en: 'Put the place at the start of the sentence and add に to say what or who is there. This に means "in" or "at", unlike the [に](n5-4: N (time) に V) after a time (６{時|じ}に). For doing something in a place, use [で](n5-6: N で V).'
      },
      examples: [
        {
          ja: '{私|わたし}の{部屋|へや}に{机|つくえ}があります。',
          meaning: {
            vi: 'Trong phòng tôi có một cái bàn.',
            en: 'There is a desk in my room.'
          }
        },
        {
          ja: '{事|じ}{務|む}{所|しょ}にミラーさんがいます。',
          meaning: {
            vi: 'Ở văn phòng có anh Miller.',
            en: 'Mr. Miller is in the office. (tells who is there)'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi đồ vật: {何|なに}が ありますか, hỏi người: だれが いますか. Trong mẫu này, sau {何|なに} và だれ dùng が, không dùng は. Khi hỏi thứ mình đang tìm có ở đó không thì hay dùng は, dùng が cũng đúng: ここに ATMは ありますか (Ở đây có ATM không?). Có thì đáp はい、あります. Không có thì đáp いいえ、ありません.',
          en: 'To ask about things, say {何|なに}が ありますか. To ask about people, say だれが いますか. In this pattern, use が after {何|なに} and だれ, not は. When you ask whether something you are looking for is there, は is common, but が is also correct: ここに ATMは ありますか (Is there an ATM here?). If there is, answer はい、あります. If there is not, answer いいえ、ありません.'
        },

        examples: [
          {
            ja: '{地|ち}{下|か}に{何|なに}がありますか？',
            meaning: {
              vi: 'Ở tầng hầm có gì?',
              en: 'What is in the basement?'
            },

            dialogueGroup: 'qa-10-2-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'レストランがあります。',
            meaning: {
              vi: 'Có nhà hàng.',
              en: 'There is a restaurant.'
            },
            dialogueGroup: 'qa-10-2-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{受|うけ}{付|つけ}にだれがいますか？',
            meaning: {
              vi: 'Ở quầy lễ tân có ai?',
              en: 'Who is at the reception desk?'
            },

            dialogueGroup: 'qa-10-2-2',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: '{木|き}{村|むら}さんがいます。',
            meaning: {
              vi: 'Có chị Kimura.',
              en: 'Ms. Kimura is there.'
            },

            dialogueGroup: 'qa-10-2-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N は Place に あります / います',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは{事|じ}{務|む}{所|しょ}にいます。',
          meaning: {
            vi: 'Anh Tanaka đang ở văn phòng.',
            en: 'Mr. Tanaka is in the office.'
          }
        },
        {
          ja: '{本|ほん}{屋|や}は{駅|えき}の{中|なか}にあります。',
          meaning: {
            vi: 'Hiệu sách ở trong nhà ga.',
            en: 'The bookstore is inside the station.'
          }
        },
        {
          ja: '{田|た}{中|なか}さんはどこにいますか？',
          meaning: {
            vi: 'Anh Tanaka đang ở đâu?',
            en: 'Where is Mr. Tanaka?'
          }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは{事|じ}{務|む}{所|しょ}',
          answer: 'に',
          after: 'います。',
          distractors: ['で', 'へ', 'が'],
          meaning: {
            vi: 'Anh Miller đang ở văn phòng.',
            en: 'Mr. Miller is in the office.'
          }
        },
        {
          before: '{東|とう}{京|きょう}ディズニーランドは',
          answer: 'どこ',
          after: 'にありますか？',
          distractors: ['{何|なに}', 'だれ', 'いつ'],
          meaning: {
            vi: 'Tokyo Disneyland ở đâu?',
            en: 'Where is Tokyo Disneyland?'
          }
        },
        {
          before: '{猫|ねこ}は{机|つくえ}の{下|した}に',
          answer: 'います',
          after: '。',
          distractors: ['あります', 'いません', 'ありません'],
          meaning: {
            vi: 'Con mèo ở dưới bàn.',
            en: 'The cat is under the desk.'
          }
        }
      ],
      title: {
        vi: 'Cái đó ở đâu',
        en: 'Where something is'
      },
      explanation: {
        vi: 'Khi đã biết đang nói về vật nào, người nào thì đặt は sau vật hoặc người đó, rồi nói nơi chốn kèm に. [Nơi chốn に N が](n5-10: Place に N が あります / います) cho biết ở đó có gì, còn "N は nơi chốn に" cho biết N ở đâu.',
        en: 'When it is already clear which thing or person you mean, mark it with は and give the place with に. [Place に N が](n5-10: Place に N が あります / います) tells you what is there, while "N は place に" tells you where N is.'
      },
      examples: [
        {
          ja: '{東|とう}{京|きょう}ディズニーランドは{千|ち}{葉|ば}{県|けん}にあります。',
          meaning: {
            vi: 'Tokyo Disneyland ở tỉnh Chiba.',
            en: 'Tokyo Disneyland is in Chiba Prefecture.'
          }
        },
        {
          ja: 'ミラーさんは{事|じ}{務|む}{所|しょ}にいます。',
          meaning: {
            vi: 'Anh Miller đang ở văn phòng.',
            en: 'Mr. Miller is in the office.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi vị trí: どこに ありますか / いますか. Cũng có thể hỏi bằng [〜は どこですか](n5-3: N は どこ / どちら ですか). Khi nói vị trí, "N は nơi chốn です" và "N は nơi chốn に あります / います" cùng một nghĩa, dùng câu nào cũng được. Trước です không có に: {千|ち}{葉|ば}{県|けん}です, không nói {千|ち}{葉|ば}{県|けん}に です.',
          en: 'Ask where something is with どこに ありますか / いますか. You can also ask with [〜は どこですか](n5-3: N は どこ / どちら ですか). To say where something is, "N は place です" and "N は place に あります / います" mean the same, so you can use either one. Do not put に before です: say {千|ち}{葉|ば}{県|けん}です, not {千|ち}{葉|ば}{県|けん}に です.'
        },
        examples: [
          {
            ja: '{東|とう}{京|きょう}ディズニーランドはどこにありますか？',
            meaning: {
              vi: 'Tokyo Disneyland ở đâu?',
              en: 'Where is Tokyo Disneyland?'
            },

            dialogueGroup: 'qa-10-3-1',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          },
          {
            ja: '{千|ち}{葉|ば}{県|けん}です。',
            meaning: {
              vi: 'Ở tỉnh Chiba.',
              en: "It's in Chiba Prefecture."
            },

            dialogueGroup: 'qa-10-3-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 の N2 (position)',
      flashcardSentences: [
        {
          ja: '{駅|えき}の{前|まえ}に{銀|ぎん}{行|こう}があります。',
          meaning: {
            vi: 'Trước nhà ga có ngân hàng.',
            en: 'There is a bank in front of the station.'
          }
        }
      ],

      clozes: [
        {
          before: '{机|つくえ}の',
          answer: '{上|うえ}',
          after: 'に{写|しゃ}{真|しん}があります。',
          distractors: ['{下|した}', '{中|なか}', '{前|まえ}'],
          meaning: {
            vi: 'Trên bàn có một tấm ảnh.',
            en: 'There is a photo on the desk.'
          }
        },
        {
          before: '{郵|ゆう}{便|びん}{局|きょく}は{銀|ぎん}{行|こう}',
          answer: 'の',
          after: '{隣|となり}にあります。',
          distractors: ['に', 'が', 'と'],
          meaning: {
            vi: 'Bưu điện ở bên cạnh ngân hàng.',
            en: 'The post office is next to the bank.'
          }
        },
        {
          before: '{本|ほん}{屋|や}は{花|はな}{屋|や}とスーパーの',
          answer: '{間|あいだ}',
          after: 'にあります。',
          distractors: ['{隣|となり}', '{前|まえ}', '{中|なか}'],
          meaning: {
            vi: 'Hiệu sách ở giữa hiệu hoa và siêu thị.',
            en: 'The bookstore is between the flower shop and the supermarket.'
          }
        }
      ],
      title: {
        vi: 'Vị trí: trên, dưới, cạnh',
        en: 'Position: on, under, next to'
      },
      explanation: {
        vi: 'Đặt từ chỉ vị trí sau N の để nói vị trí so với N. Thứ tự ngược với tiếng Việt: "trên bàn" là {机|つくえ}の {上|うえ}, không phải {上|うえ}の {机|つくえ}. Thêm に trước あります/います. Làm việc gì ở chỗ đó thì dùng で: {駅|えき}の {近|ちか}くで {友|とも}{達|だち}に {会|あ}いました (Tôi đã gặp một người bạn ở gần ga). Riêng {間|あいだ} thì nêu cả hai vật: A と B の {間|あいだ} (ở giữa A và B).',
        en: 'Put a position word after N の to say where something is in relation to N. The order is the opposite of English: "on the desk" is {机|つくえ}の {上|うえ} (desk + の + on), not {上|うえ}の {机|つくえ}. Add に before あります/います. For doing something there, use で: {駅|えき}の {近|ちか}くで {友|とも}{達|だち}に {会|あ}いました (I met a friend near the station). With {間|あいだ}, name both things: A と B の {間|あいだ} (between A and B).'
      },

      examples: [
        {
          ja: '{机|つくえ}の{上|うえ}に{写|しゃ}{真|しん}があります。',
          meaning: {
            vi: 'Trên bàn có một tấm ảnh.',
            en: 'There is a photo on the desk.'
          }
        },
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{銀|ぎん}{行|こう}の{隣|となり}にあります。',
          meaning: {
            vi: 'Bưu điện ở bên cạnh ngân hàng.',
            en: 'The post office is next to the bank.'
          }
        },
        {
          ja: '{本|ほん}{屋|や}は{花|はな}{屋|や}とスーパーの{間|あいだ}にあります。',
          meaning: {
            vi: 'Hiệu sách ở giữa hiệu hoa và siêu thị.',
            en: 'The bookstore is between the flower shop and the supermarket.'
          }
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      flashcardSentences: [
        {
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}に{卵|たまご}や{牛|ぎゅう}{乳|にゅう}があります。',
          meaning: {
            vi: 'Trong tủ lạnh có trứng, sữa và vài thứ khác.',
            en: 'There are eggs, milk and a few other things in the refrigerator.'
          }
        }
      ],
      clozes: [
        {
          before: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}',
          answer: 'や',
          after: '{写|しゃ}{真|しん}があります。',
          distractors: ['と', 'も', 'を'],
          meaning: {
            vi: 'Trong hộp có thư, ảnh và vài thứ khác.',
            en: 'There are letters, photos and a few other things in the box.'
          }
        },
        {
          before: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}や{写|しゃ}{真|しん}',
          answer: 'など',
          after: 'があります。',
          distractors: ['や', 'も', 'の'],
          meaning: {
            vi: 'Trong hộp có mấy thứ như thư, ảnh.',
            en: 'There are things like letters and photos in the box.'
          }
        },
        {
          before: '{冷|れい}{蔵|ぞう}{庫|こ}の{中|なか}に{卵|たまご}',
          answer: 'や',
          after: '{肉|にく}などがあります。',
          distractors: ['の', 'も', 'を'],
          meaning: {
            vi: 'Trong tủ lạnh có trứng, thịt và vài thứ khác.',
            en: 'There are eggs, meat and a few other things in the refrigerator.'
          }
        }
      ],
      title: {
        vi: 'Liệt kê một phần',
        en: 'Listing some examples'
      },
      explanation: {
        vi: 'や liệt kê vài ví dụ, không phải tất cả (còn [と](n5-4: N1 と N2) thì kể đủ hết). Thêm など sau từ cuối cùng, nghĩa là "v.v.". Có など hay không thì nghĩa cũng gần như nhau.',
        en: 'や lists a few examples, not everything (while [と](n5-4: N1 と N2) lists them all). Add など after the last item to mean "and so on". The meaning is almost the same with or without など.'
      },
      examples: [
        {
          ja: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}や{写|しゃ}{真|しん}があります。',
          meaning: {
            vi: 'Trong hộp có thư, ảnh và vài thứ khác.',
            en: 'There are letters, photos and a few other things in the box.'
          }
        },
        {
          ja: '{箱|はこ}の{中|なか}に{手|て}{紙|がみ}や{写|しゃ}{真|しん}などがあります。',
          meaning: {
            vi: 'Trong hộp có mấy thứ như thư, ảnh.',
            en: 'There are things like letters and photos in the box.'
          }
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}ですか。あの{銀|ぎん}{行|こう}の{隣|となり}です。',
          meaning: {
            vi: 'Bưu điện à? Ở cạnh ngân hàng kia.',
            en: "The post office? It's next to that bank over there."
          }
        }
      ],
      clozes: [
        {
          before: '「アジアストアはどこですか？」「アジアストア',
          answer: 'ですか',
          after: '。あのビルの{中|なか}です。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            vi: 'Siêu thị Asia ở đâu ạ? - Siêu thị Asia à? Ở trong tòa nhà kia.',
            en: "Where is Asia Store? - Asia Store? It's in that building over there."
          }
        },
        {
          before: '「{ATM|エーティーエム}はどこですか？」「{ATM|エーティーエム}',
          answer: 'ですか',
          after: '。あそこです。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            vi: 'Máy rút tiền ở đâu ạ? - Máy rút tiền à? Ở đằng kia.',
            en: "Where is the ATM? - The ATM? It's over there."
          }
        },
        {
          before: '「ナンプラーはありますか？」「ナンプラー',
          answer: 'ですか',
          after: '。あのコーナーにあります。」',
          distractors: ['です', 'でした', 'じゃありません'],
          meaning: {
            vi: 'Ở đây có nước mắm không ạ? - Nước mắm ạ? Ở quầy đằng kia ạ.',
            en: "Do you have fish sauce? - Fish sauce? It's in that section over there."
          }
        }
      ],
      explanation: {
        vi: 'Dùng khi có người hỏi mình về một thứ: mình nhắc lại tên thứ đó rồi thêm ですか trước khi trả lời, để chắc là mình nghe đúng, giống "... à?". Đọc xuống giọng ở ですか rồi nói tiếp luôn câu trả lời, không chờ người kia đáp.\nLưu ý: còn một mẫu [N ですか](n5-6: N ですか) khác, như {京|きょう}{都|と}ですか. Hai mẫu đọc giống nhau. Ở mẫu đó, mình nhắc lại một điều mới nghe người kia kể. Ở đây, mình nhắc lại thứ người kia vừa hỏi, rồi mới trả lời.',
        en: 'Use this when someone asks you about something: repeat its name and add ですか before you answer, to make sure you heard right, the way English echoes "The bank?". Your voice goes down on ですか, and you go straight on to your answer without waiting for a reply.\nNote: there is another [N ですか](n5-6: N ですか) pattern, as in {京|きょう}{都|と}ですか. The two sound the same. In that one, you repeat something new the other person has just told you. Here, you repeat what the other person has just asked about, then answer.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'すみません。アジアストアはどこですか？',
            meaning: {
              vi: 'Xin lỗi, cho hỏi siêu thị Asia ở đâu ạ?',
              en: 'Excuse me, where is Asia Store?'
            },
            dialogueGroup: 'qa-10-6-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'アジアストアですか。あのビルの{中|なか}です。',
            meaning: {
              vi: 'Siêu thị Asia à? Ở trong tòa nhà kia.',
              en: "Asia Store? It's in that building over there."
            },

            dialogueGroup: 'qa-10-6-1',
            speaker: {
              name: '男の人',
              gender: 'male'
            }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: {
        vi: 'Tên riêng trong bài',
        en: 'Names in this lesson'
      },
      includeInQuiz: false,
      items: [
        {
          word: '{東|とう}{京|きょう}ディズニーランド',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Tokyo Disneyland',
            en: 'Tokyo Disneyland'
          }
        },
        {
          word: '{千|ち}{葉|ば}{県|けん}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Tỉnh Chiba',
            en: 'Chiba Prefecture'
          }
        }
      ]
    }
  ]
};
