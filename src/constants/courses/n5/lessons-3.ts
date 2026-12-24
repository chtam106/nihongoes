import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 3 (Places and shopping (ここ/そこ, prices)). */
export const n5Lesson3: Lesson = {
  id: 'lesson-3',
  number: 3,
  title: { vi: 'Nhà vệ sinh ở đâu?' },
  focus: { vi: 'Chỉ nơi chốn với ここ/そこ/あそこ, hỏi vật ở đâu và nói về giá cả.' },
  vocab: [
    {
      word: 'ここ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'chỗ này, đây' }
    },
    {
      word: 'そこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'chỗ đó, đó' }
    },
    {
      word: 'あそこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'chỗ kia, đằng kia' }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'phía này, ở đây (lịch sự)' }
    },
    {
      word: 'そちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'phía đó (lịch sự)' }
    },
    {
      word: 'あちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'phía kia (lịch sự)' }
    },
    {
      word: 'どこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'ở đâu' }
    },
    {
      word: 'どちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'ở đâu, phía nào (lịch sự)' }
    },
    {
      word: '{教|きょう}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'phòng học' }
    },
    {
      word: '{食|しょく}{堂|どう}',
      partOfSpeech: 'noun',

      meaning: { vi: 'nhà ăn, căng tin' }
    },
    {
      word: '{事|じ}{務|む}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'văn phòng' }
    },
    {
      word: '{会|かい}{議|ぎ}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'phòng họp' }
    },
    {
      word: '{受|うけ}{付|つけ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'quầy tiếp tân' }
    },
    {
      word: 'ロビー',
      partOfSpeech: 'noun',
      meaning: { vi: 'lobby - sảnh' }
    },
    {
      word: '{部|へ}{屋|や}',
      partOfSpeech: 'noun',

      meaning: { vi: 'phòng' }
    },
    {
      word: 'トイレ',
      partOfSpeech: 'noun',
      meaning: { vi: 'toilet - nhà vệ sinh' }
    },
    {
      word: 'お{手|て}{洗|あら}い',
      partOfSpeech: 'noun',

      meaning: { vi: 'nhà vệ sinh (lịch sự)' }
    },
    {
      word: '{階|かい}{段|だん}',
      partOfSpeech: 'noun',

      meaning: { vi: 'cầu thang' }
    },
    {
      word: 'エレベーター',
      partOfSpeech: 'noun',
      meaning: { vi: 'elevator - thang máy' }
    },
    {
      word: 'エスカレーター',
      partOfSpeech: 'noun',
      meaning: { vi: 'escalator - thang cuốn' }
    },
    {
      word: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}',
      partOfSpeech: 'noun',

      meaning: { vi: 'máy bán hàng tự động' }
    },
    {
      word: '{電|でん}{話|わ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'điện thoại' }
    },
    {
      word: '{国|くに}',
      partOfSpeech: 'noun',

      meaning: { vi: 'đất nước' }
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trường học' }
    },
    {
      word: '{会|かい}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'công ty' }
    },
    {
      word: 'うち',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà, nhà mình' }
    },
    {
      word: '{靴|くつ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'giày' }
    },
    {
      word: 'ネクタイ',
      partOfSpeech: 'noun',
      meaning: { vi: 'necktie - cà vạt' }
    },
    {
      word: 'ワイン',
      partOfSpeech: 'noun',
      meaning: { vi: 'wine - rượu vang' }
    },
    {
      word: '{売|う}り{場|ば}',
      partOfSpeech: 'noun',

      meaning: { vi: 'quầy hàng, khu bán' }
    },
    {
      word: '{地|ち}{下|か}',
      partOfSpeech: 'noun',

      meaning: { vi: 'tầng hầm, dưới mặt đất' }
    },
    {
      word: '〜{階|かい}',
      partOfSpeech: 'suffix',
      speech: 'かい',

      meaning: { vi: 'tầng thứ ~' }
    },
    {
      word: '{何|なん}{階|がい}',
      partOfSpeech: 'noun',

      meaning: { vi: 'tầng mấy' }
    },
    {
      word: '〜{円|えん}',
      partOfSpeech: 'suffix',
      speech: 'えん',

      meaning: { vi: '~ yên' }
    },
    {
      word: 'いくら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'bao nhiêu tiền' }
    },
    {
      word: 'じゃ',
      partOfSpeech: 'conjunction',
      meaning: { vi: 'Thế thì. / Vậy thì.' }
    }
  ],
  phrases: [
    {
      word: 'いらっしゃいませ。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xin chào quý khách. (trong cửa hàng)' }
    },
    {
      word: 'これを ください。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cho tôi cái này.' }
    },
    {
      word: 'これは いくらですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cái này bao nhiêu tiền?' }
    },
    {
      word: 'ちょっと みせて ください。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cho tôi xem một chút.' }
    },
    {
      word: 'おねがいします。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Làm ơn / nhờ bạn.' }
    },
    {
      word: 'すみません。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xin lỗi. / Làm phiền.' }
    },
    {
      word: 'どうも。',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Cảm ơn. (rút gọn của どうもありがとうございます)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson3-shop',
      title: { vi: 'Ở cửa hàng' },
      speakers: [
        { id: 'clerk', name: 'てんいん', gender: 'female' },
        { id: 'customer', name: 'おきゃくさま', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'clerk',
          ja: 'いらっしゃいませ。',
          meaning: { vi: 'Xin chào quý khách.' }
        },
        {
          speakerId: 'customer',
          ja: 'これは いくらですか。',
          meaning: { vi: 'Cái này bao nhiêu tiền?' }
        },
        {
          speakerId: 'clerk',
          ja: 'それは 3000{円|えん}です。',
          meaning: { vi: 'Cái đó 3000 yên.' }
        },
        {
          speakerId: 'customer',
          ja: 'ちょっと {見|み}せて ください。',
          meaning: { vi: 'Cho tôi xem một chút.' }
        },
        {
          speakerId: 'clerk',
          ja: 'はい、どうぞ。',
          meaning: { vi: 'Vâng, mời anh xem.' }
        },
        {
          speakerId: 'customer',
          ja: 'これを ください。',
          meaning: { vi: 'Cho tôi cái này.' }
        }
      ]
    },
    {
      id: 'conv-lesson3-direction',
      title: { vi: 'Hỏi đường' },
      speakers: [
        { id: 'visitor', name: 'おとこのひと', gender: 'male' },
        { id: 'reception', name: 'うけつけ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'visitor',
          ja: 'すみません。トイレは どこですか。',
          meaning: { vi: 'Xin lỗi. Nhà vệ sinh ở đâu?' }
        },
        {
          speakerId: 'reception',
          ja: 'あちらです。',
          meaning: { vi: 'Ở phía kia.' }
        },
        {
          speakerId: 'visitor',
          ja: '{会|かい}{議|ぎ}{室|しつ}は どちらですか。',
          meaning: { vi: 'Phòng họp ở đâu?' }
        },
        {
          speakerId: 'reception',
          ja: '{会|かい}{議|ぎ}{室|しつ}は そちらです。',
          meaning: { vi: 'Phòng họp ở phía đó.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      flashcardSentences: [
        { ja: '{受|うけ}{付|つけ}は こちらです。', meaning: { vi: 'Quầy tiếp tân ở phía này.' } },
        { ja: 'ここは {食|しょく}{堂|どう}です。', meaning: { vi: 'Chỗ này là nhà ăn.' } },
        { ja: 'トイレは あそこです。', meaning: { vi: 'Nhà vệ sinh ở đằng kia.' } }
      ],
      highlights: [['ここ', 'そこ', 'あそこ'], ['こちら', 'そちら', 'あちら'], 'は', 'です'],
      clozes: [
        {
          before: '',
          answer: 'ここ',
          after: 'は {教|きょう}{室|しつ}です。',
          distractors: ['そこ', 'あそこ', 'これ'],
          meaning: { vi: 'Đây là phòng học. (chỗ người nói đang đứng)' }
        },
        {
          before: '',
          answer: 'あそこ',
          after: 'は {食|しょく}{堂|どう}です。',
          distractors: ['ここ', 'そこ', 'あれ'],
          meaning: { vi: 'Chỗ kia là nhà ăn. (xa cả hai người)' }
        },
        {
          before: 'エレベーターは ',
          answer: 'こちら',
          after: 'です。',
          distractors: ['そちら', 'あちら', 'これ'],
          meaning: { vi: 'Thang máy ở phía này ạ. (nói lịch sự)' }
        }
      ],
      title: { vi: 'ここ / そこ / あそこ / こちら / そちら / あちら' },
      explanation: {
        vi: 'Các từ này chỉ địa điểm. ここ gần người nói, そこ gần người nghe, あそこ xa cả hai. Khi hai người ở cùng một chỗ thì ここ là chỗ cả hai đang đứng, そこ là chỗ hơi xa, あそこ là chỗ xa hẳn. こちら/そちら/あちら là dạng lịch sự và cũng dùng để chỉ phương hướng. こちら khi giới thiệu người (こちらは ～さんです) cũng chính là từ này.\nCác nhóm từ này theo cùng một kiểu:\n- Đồ vật: これ, それ, あれ.\n- Đứng trước danh từ: この, その, あの.\n- Nơi chốn: ここ, そこ, あそこ, どこ. "Đây là phòng học" thì dùng ここ, không dùng これ.\n- Phương hướng, nơi chốn lịch sự: こちら, そちら, あちら, どちら.'
      },
      examples: [
        { ja: 'ここは {教|きょう}{室|しつ}です。', meaning: { vi: 'Đây là phòng học.' } },
        { ja: 'そこは {事|じ}{務|む}{所|しょ}です。', meaning: { vi: 'Đó là văn phòng.' } },
        { ja: 'あそこは {食|しょく}{堂|どう}です。', meaning: { vi: 'Kia là nhà ăn.' } },
        { ja: 'エレベーターは こちらです。', meaning: { vi: 'Thang máy ở phía này.' } }
      ]
    },
    {
      pattern: 'N は 〜です',
      flashcardSentences: [
        { ja: '{食|しょく}{堂|どう}は 2{階|かい}です。', meaning: { vi: 'Nhà ăn ở tầng 2.' } }
      ],
      highlights: ['は', 'です'],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}い',
          answer: 'は',
          after: ' あそこです。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Nhà vệ sinh ở đằng kia.' }
        },
        {
          before: '{電|でん}{話|わ}',
          answer: 'は',
          after: ' 2{階|かい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Điện thoại ở tầng 2.' }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'は',
          after: ' {事|じ}{務|む}{所|しょ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Anh Yamada đang ở văn phòng.' }
        }
      ],
      title: { vi: 'Danh từ は です (địa điểm)' },
      explanation: {
        vi: 'N は (nơi chốn) です: N ở (nơi chốn). Vật hoặc người đứng trước với は, nơi chốn đứng trước です. Đây là cách trả lời câu hỏi どこですか. Số tầng ghép với {階|かい}. Một số tầng bị biến âm, như 1{階|かい} いっかい, 3{階|がい} さんがい (xem phần Tham khảo).'
      },
      examples: [
        { ja: 'お{手|て}{洗|あら}いは あそこです。', meaning: { vi: 'Nhà vệ sinh ở đằng kia.' } },
        { ja: '{電|でん}{話|わ}は ２{階|かい}です。', meaning: { vi: 'Điện thoại ở tầng hai.' } },
        {
          ja: '{山|やま}{田|だ}さんは {事|じ}{務|む}{所|しょ}です。',
          meaning: { vi: 'Anh Yamada ở văn phòng.' }
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}は どこですか。',
          meaning: { vi: 'Phòng họp ở đâu? (hỏi bình thường, không phải cách hỏi lịch sự hơn)' }
        },
        {
          ja: 'エレベーターは どちらですか。',
          meaning: { vi: 'Thang máy ở đâu ạ? (hỏi lịch sự)' }
        },
        { ja: 'あそこです。', meaning: { vi: 'Ở đằng kia. (trả lời câu "Phòng họp ở đâu?")' } },
        { ja: 'あちらです。', meaning: { vi: 'Ở phía kia ạ. (trả lời câu "Thang máy ở đâu ạ?")' } }
      ],
      highlights: [['どこ', 'どちら'], 'は', 'です', 'か'],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}いは ',
          answer: 'どこ',
          after: 'ですか。',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { vi: 'Nhà vệ sinh ở đâu?' }
        },
        {
          before: 'エレベーターは ',
          answer: 'どちら',
          after: 'ですか。',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { vi: 'Thang máy ở phía nào ạ? (hỏi lịch sự)' }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}は ',
          answer: 'どこ',
          after: 'ですか。',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { vi: 'Phòng họp ở đâu?' }
        }
      ],
      title: { vi: 'どこ / どちら (câu hỏi)' },
      explanation: {
        vi: 'どこ hỏi vật, người hoặc địa điểm ở đâu. どちら lịch sự hơn, hỏi được phương hướng hoặc vị trí. Khi hỏi tên nước, trường, công ty hay tổ chức tương tự, dùng どこ hoặc どちら thay vì なん ({会|かい}{社|しゃ}は どちらですか).'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{手|て}{洗|あら}いは どこですか。',
            meaning: { vi: 'Nhà vệ sinh ở đâu?' },

            dialogueGroup: 'qa-3-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'あそこです。',
            meaning: { vi: 'Ở đằng kia.' },
            dialogueGroup: 'qa-3-3-1',
            speaker: { name: '店員', gender: 'female' }
          },
          {
            ja: '{会|かい}{社|しゃ}は どちらですか。',
            meaning: { vi: 'Anh/chị làm ở công ty nào?' },
            dialogueGroup: 'qa-3-3-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'IMCです。',
            meaning: { vi: 'Công ty IMC.' },
            dialogueGroup: 'qa-3-3-2',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'どこ の N ですか',
      flashcardSentences: [
        { ja: 'それは どこの ワインですか。', meaning: { vi: 'Đó là rượu vang của nước nào?' } },
        {
          ja: 'フランスの ワインです。',
          meaning: { vi: 'Là rượu vang của Pháp. (trả lời câu "Đó là rượu vang của nước nào?")' }
        }
      ],
      highlights: ['どこ', 'の', 'です', 'か'],
      clozes: [
        {
          before: 'これは ',
          answer: 'どこの',
          after: ' コンピューターですか。',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { vi: 'Đây là máy tính của hãng nào?' }
        },
        {
          before: 'それは ',
          answer: 'どこの',
          after: ' {車|くるま}ですか。',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { vi: 'Đó là xe của nước nào?' }
        },
        {
          before: 'これは ',
          answer: 'どこの',
          after: ' ワインですか。',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { vi: 'Đây là rượu vang của nước nào?' }
        }
      ],
      title: { vi: 'Xuất xứ (どこの)' },
      explanation: {
        vi: 'Khi N1 là nước hoặc công ty và N2 là sản phẩm, の nối nguồn gốc với đồ vật. どこの hỏi đồ vật đến từ nước hoặc hãng nào. Khi trả lời có thể bỏ N2: {日|に}{本|ほん}のです (là hàng Nhật). Khi danh từ đã nêu ở đầu câu thì câu hỏi cũng bỏ N2: この ワインは どこのですか.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'これは どこの コンピューターですか。',
            meaning: { vi: 'Đây là máy tính của nước/hãng nào?' },
            dialogueGroup: 'qa-3-4-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'さくら {電|でん}{気|き}の コンピューターです。',
            meaning: { vi: 'Là máy tính của công ty điện Sakura.' },

            dialogueGroup: 'qa-3-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'これは どこの {車|くるま}ですか。',
            meaning: { vi: 'Đây là xe của nước nào?' },

            dialogueGroup: 'qa-3-4-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{日|に}{本|ほん}の {車|くるま}です。',
            meaning: { vi: 'Là xe của Nhật.' },

            dialogueGroup: 'qa-3-4-2',
            speaker: { name: '鈴木', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'お + N',
      flashcardSentences: [
        {
          ja: 'お{名|な}{前|まえ}は {何|なん}ですか。',
          meaning: { vi: 'Tên của bạn là gì? (hỏi lịch sự)' }
        }
      ],
      highlights: ['お', 'どちら', 'です', 'か'],
      clozes: [
        {
          before: '',
          answer: 'お',
          after: '{国|くに}は どちらですか。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Anh/chị đến từ nước nào ạ?' }
        },
        {
          before: '',
          answer: 'お',
          after: '{手|て}{洗|あら}いは あそこです。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Nhà vệ sinh ở đằng kia.' }
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}は アメリカですか。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Anh/chị là người Mỹ phải không ạ?' }
        }
      ],
      title: { vi: 'Tiền tố lịch sự お' },
      explanation: {
        vi: 'Thêm お trước từ liên quan đến người nghe hoặc người thứ ba để bày tỏ sự kính trọng, không dùng cho mình. Không phải danh từ nào cũng thêm được (không nói おかいしゃ), nên hãy học theo từng từ. Vài từ luôn có sẵn お dù nói về ai, như お{手|て}{洗|あら}い, お{土|み}{産|やげ}.'
      },
      examples: [
        { ja: 'お{国|くに}は どちらですか。', meaning: { vi: 'Anh/Chị là người nước nào?' } }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { vi: 'Ở cửa hàng' },
      titleJa: 'いくらですか',

      lines: [
        {
          ja: 'すみません、その {靴|くつ}は いくらですか。',
          meaning: { vi: 'Xin lỗi, đôi giày đó bao nhiêu tiền?' }
        },
        { ja: 'これですか。8000{円|えん}です。', meaning: { vi: 'Đôi này à? 8000 yên.' } },
        { ja: 'じゃ、それを ください。', meaning: { vi: 'Vậy cho tôi đôi đó.' } },
        { ja: 'どうも ありがとうございます。', meaning: { vi: 'Cảm ơn quý khách.' } }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Đôi giày bao nhiêu tiền?' },
          ja: '{靴|くつ}は いくらですか。',

          choices: [
            {
              id: 'a',
              label: { vi: '8000 yên' },
              ja: '8000{円|えん}'
            },
            {
              id: 'b',
              label: { vi: '5000 yên' },
              ja: '5000{円|えん}'
            },
            {
              id: 'c',
              label: { vi: '3000 yên' },
              ja: '3000{円|えん}'
            },
            {
              id: 'd',
              label: { vi: '1000 yên' },
              ja: '1000{円|えん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Khách nói câu nào để mua giày?' },

          choices: [
            {
              id: 'a',
              label: { vi: 'Cho tôi cái đó.' },
              ja: 'それを ください'
            },
            {
              id: 'b',
              label: { vi: 'Cho tôi xem một chút.' },
              ja: 'ちょっと みせて ください'
            },
            {
              id: 'c',
              label: { vi: 'Cái này bao nhiêu tiền?' },
              ja: 'これは いくらですか'
            },
            {
              id: 'd',
              label: { vi: 'Xin chào quý khách.' },
              ja: 'いらっしゃいませ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { vi: 'Hỏi đường' },
      titleJa: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は どこですか',
      lines: [
        {
          ja: 'すみません。{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は どこですか。',
          meaning: { vi: 'Xin lỗi. Máy bán hàng tự động ở đâu?' }
        },
        { ja: '{地|ち}{下|か}です。', meaning: { vi: 'Ở tầng hầm.' } },
        { ja: 'エスカレーターは どちらですか。', meaning: { vi: 'Thang cuốn ở phía nào ạ?' } },
        { ja: 'こちらです。', meaning: { vi: 'Ở phía này.' } },
        { ja: 'どうも。', meaning: { vi: 'Cảm ơn.' } }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Máy bán hàng tự động ở đâu?' },
          ja: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は どこですか。',
          choices: [
            { id: 'a', label: { vi: 'Tầng 1' }, ja: '1{階|かい}です' },
            { id: 'b', label: { vi: 'Tầng hầm' }, ja: '{地|ち}{下|か}です' },
            { id: 'c', label: { vi: 'Tầng 2' }, ja: '2{階|かい}です' },
            { id: 'd', label: { vi: 'Sảnh' }, ja: 'ロビーです' }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { vi: 'Thang cuốn ở phía nào?' },
          ja: 'エスカレーターは どちらですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Phía đó (そちら)' },
              ja: 'そちらです'
            },
            {
              id: 'b',
              label: { vi: 'Phía kia (あちら)' },
              ja: 'あちらです'
            },
            { id: 'c', label: { vi: 'Tầng 2' }, ja: '2{階|かい}です' },
            {
              id: 'd',
              label: { vi: 'Phía này (こちら)' },
              ja: 'こちらです'
            }
          ],
          correctId: 'd'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { vi: 'Trong tòa nhà' },
      titleJa: 'ここは {受|うけ}{付|つけ}です',

      lines: [
        { ja: 'ここは {受|うけ}{付|つけ}です。', meaning: { vi: 'Đây là quầy tiếp tân.' } },
        { ja: '{食|しょく}{堂|どう}は あそこです。', meaning: { vi: 'Nhà ăn ở đằng kia.' } },
        { ja: '{教|きょう}{室|しつ}は 2{階|かい}です。', meaning: { vi: 'Phòng học ở tầng 2.' } },
        { ja: 'エレベーターは こちらです。', meaning: { vi: 'Thang máy ở phía này.' } }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Nhà ăn ở đâu?' },
          ja: '{食|しょく}{堂|どう}は どこですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Đằng kia (あそこ)' },
              ja: 'あそこです'
            },
            { id: 'b', label: { vi: 'Ở đây (ここ)' }, ja: 'ここです' },
            {
              id: 'c',
              label: { vi: 'Phía này (こちら)' },
              ja: 'こちらです'
            },
            {
              id: 'd',
              label: { vi: 'Tầng 2' },
              ja: '2{階|かい}です'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Phòng học ở tầng mấy?' },
          ja: '{教|きょう}{室|しつ}は {何|なん}{階|がい}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Tầng 2' },
              ja: '2{階|かい}'
            },
            {
              id: 'b',
              label: { vi: 'Tầng 1' },
              ja: '1{階|かい}'
            },
            {
              id: 'c',
              label: { vi: 'Tầng hầm' },
              ja: '{地|ち}{下|か}'
            },
            {
              id: 'd',
              label: { vi: 'Tầng 3' },
              ja: '3{階|がい}'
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
      title: { vi: 'Sơ đồ tầng cửa hàng bách hóa' },
      layout: 'stacked',
      intro: {
        vi: 'Bố trí tầng thường gặp trong cửa hàng bách hóa (デパート) ở Nhật. Thứ tự các từ trong một tầng giống thứ tự nghĩa bên dưới.'
      },
      rows: [
        {
          number: '{屋|おく}{上|じょう}',
          numberMeaning: { vi: 'Tầng thượng' },

          ja: '{遊|ゆう}{園|えん}{地|ち}',

          meaning: { vi: 'Công viên giải trí' }
        },
        {
          number: '8{階|かい}',
          numberMeaning: { vi: 'Tầng 8' },

          ja: 'レストラン・{催|もよお}し{物|もの}{会|かい}{場|じょう}',

          meaning: { vi: 'Nhà hàng, phòng tổ chức sự kiện' }
        },
        {
          number: '7{階|かい}',
          numberMeaning: { vi: 'Tầng 7' },

          ja: '{時|と}{計|けい}・{眼|め}{鏡|がね}',

          meaning: { vi: 'Đồng hồ, kính mắt' }
        },
        {
          number: '6{階|かい}',
          numberMeaning: { vi: 'Tầng 6' },

          ja: 'スポーツ{用|よう}{品|ひん}・{旅|りょ}{行|こう}{用|よう}{品|ひん}',

          meaning: { vi: 'Dụng cụ thể thao, đồ du lịch' }
        },
        {
          number: '5{階|かい}',
          numberMeaning: { vi: 'Tầng 5' },

          ja: '{子|こ}ども{服|ふく}・おもちゃ・{本|ほん}・{文|ぶん}{房|ぼう}{具|ぐ}',

          meaning: { vi: 'Quần áo trẻ em, đồ chơi, sách, văn phòng phẩm' }
        },
        {
          number: '4{階|かい}',
          numberMeaning: { vi: 'Tầng 4' },

          ja: '{家|か}{具|ぐ}・{食|しょっ}{器|き}・{電|でん}{化|か}{製|せい}{品|ひん}',

          meaning: { vi: 'Nội thất, bát đũa, đồ điện gia dụng' }
        },
        {
          number: '3{階|がい}',
          numberMeaning: { vi: 'Tầng 3' },

          ja: '{紳|しん}{士|し}{服|ふく}',

          meaning: { vi: 'Quần áo nam' }
        },
        {
          number: '2{階|かい}',
          numberMeaning: { vi: 'Tầng 2' },

          ja: '{婦|ふ}{人|じん}{服|ふく}',

          meaning: { vi: 'Quần áo nữ' }
        },
        {
          number: '1{階|かい}',
          numberMeaning: { vi: 'Tầng 1' },

          ja: '{靴|くつ}・かばん・アクセサリー・{化|け}{粧|しょう}{品|ひん}',

          meaning: { vi: 'Giày, túi xách, phụ kiện, mỹ phẩm' }
        },
        {
          number: '{地|ち}{下|か}1{階|かい}',
          numberMeaning: { vi: 'Tầng hầm 1' },

          ja: '{食|しょく}{品|ひん}',

          meaning: { vi: 'Thực phẩm' }
        },
        {
          number: '{地|ち}{下|か}2{階|かい}',
          numberMeaning: { vi: 'Tầng hầm 2' },

          ja: '{駐|ちゅう}{車|しゃ}{場|じょう}',

          meaning: { vi: 'Bãi đỗ xe' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tầng (thuật ngữ)' },
      intro: {
        vi: 'Số + かい. Biến âm ở tầng 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい) và 10 (じゅっかい). "Tầng mấy" đọc là なんがい, cũng có người đọc なんかい.'
      },
      items: [
        {
          word: '{屋|おく}{上|じょう}',
          partOfSpeech: 'noun',

          meaning: { vi: 'tầng thượng, sân thượng' }
        },
        {
          word: '{地|ち}{下|か}',
          partOfSpeech: 'noun',

          meaning: { vi: 'tầng hầm, dưới mặt đất' }
        },
        {
          word: '2{階|かい}',
          reading: 'にかい',
          partOfSpeech: 'noun',

          meaning: { vi: 'tầng 2' }
        },
        {
          word: '3{階|がい}',
          reading: 'さんがい',
          partOfSpeech: 'noun',

          meaning: { vi: 'tầng 3' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Địa điểm quanh phố' },
      items: [
        {
          word: '{銀|ぎん}{行|こう}',
          partOfSpeech: 'noun',

          meaning: { vi: 'ngân hàng' }
        },
        {
          word: '{郵|ゆう}{便|びん}{局|きょく}',
          partOfSpeech: 'noun',

          meaning: { vi: 'bưu điện' }
        },
        {
          word: '{駅|えき}',
          partOfSpeech: 'noun',

          meaning: { vi: 'nhà ga' }
        },
        {
          word: '{図|と}{書|しょ}{館|かん}',
          partOfSpeech: 'noun',

          meaning: { vi: 'thư viện' }
        },
        {
          word: 'デパート',
          partOfSpeech: 'noun',
          meaning: { vi: 'department store - cửa hàng bách hóa' }
        },
        {
          word: 'スーパー',
          partOfSpeech: 'noun',
          meaning: { vi: 'supermarket - siêu thị' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Số lớn (cho giá tiền)' },
      intro: {
        vi: 'Biến âm ở 300, 600, 800, 3.000 và 8.000. Các số còn lại ghép bình thường: 200 là にひゃく, 5.000 là ごせん. 10.000 luôn nói là いちまん, không nói まん một mình. Ngược lại, 100 chỉ nói ひゃく, 1.000 chỉ nói せん, không thêm いち.'
      },
      items: [
        {
          word: '{百|ひゃく}',
          partOfSpeech: 'noun',

          meaning: { vi: '100' }
        },
        {
          word: '{三|さん}{百|びゃく}',
          partOfSpeech: 'noun',

          meaning: { vi: '300' }
        },
        {
          word: '{六|ろっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: { vi: '600' }
        },
        {
          word: '{八|はっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: { vi: '800' }
        },
        {
          word: '{千|せん}',
          partOfSpeech: 'noun',

          meaning: { vi: '1.000' }
        },
        {
          word: '{三|さん}{千|ぜん}',
          partOfSpeech: 'noun',
          meaning: { vi: '3.000' }
        },
        {
          word: '{八|はっ}{千|せん}',
          partOfSpeech: 'noun',

          meaning: { vi: '8.000' }
        },
        {
          word: '{一|いち}{万|まん}',
          partOfSpeech: 'noun',

          meaning: { vi: '10.000' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Địa danh' },
      includeInQuiz: false,
      items: [
        {
          word: 'イタリア',
          partOfSpeech: 'noun',
          meaning: { vi: 'Italy - Ý' }
        },
        {
          word: 'スイス',
          partOfSpeech: 'noun',
          meaning: { vi: 'Switzerland - Thụy Sĩ' }
        },
        {
          word: 'フランス',
          partOfSpeech: 'noun',
          meaning: { vi: 'France - Pháp' }
        },
        {
          word: 'ジャカルタ',
          partOfSpeech: 'noun',
          meaning: { vi: 'Jakarta - Gia-các-ta' }
        },
        {
          word: 'バンコク',
          partOfSpeech: 'noun',
          meaning: { vi: 'Bangkok - Băng-cốc' }
        },
        {
          word: 'ベルリン',
          partOfSpeech: 'noun',
          meaning: { vi: 'Berlin - Béc-lin' }
        },
        {
          word: '{新|しん}{大|おお}{阪|さか}',
          partOfSpeech: 'noun',

          meaning: { vi: 'Shin-Osaka (ga ở Osaka)' }
        }
      ]
    }
  ]
};
