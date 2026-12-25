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

      meaning: { vi: 'quầy lễ tân' }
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
      word: '{家|うち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà (nơi một người đang sống, như trong: về nhà, ở nhà)' }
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

      meaning: { vi: 'quầy bán hàng (N～: quầy bán N)' }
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

      meaning: { vi: 'tầng ~ (đứng sau số)' }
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
      meaning: { vi: 'vậy thì, thế thì (cách nói thân mật)' }
    }
  ],
  phrases: [
    {
      word: 'いらっしゃいませ。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xin chào quý khách. (trong cửa hàng)' }
    },
    {
      word: 'これをください。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cho tôi cái này.' }
    },
    {
      word: 'これはいくらですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cái này bao nhiêu tiền?' }
    },
    {
      word: 'ちょっと{見|み}せてください。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cho tôi xem một chút.' }
    },
    {
      word: 'お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Nhờ anh/chị ạ. / Làm ơn.' }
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
        { id: 'clerk', name: '店員', gender: 'female' },
        { id: 'customer', name: '客', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'clerk',
          ja: 'いらっしゃいませ。',
          meaning: { vi: 'Xin chào quý khách.' }
        },
        {
          speakerId: 'customer',
          ja: 'これはいくらですか？',
          meaning: { vi: 'Cái này bao nhiêu tiền?' }
        },
        {
          speakerId: 'clerk',
          ja: 'それは{3,000|さんぜん}{円|えん}です。',
          meaning: { vi: 'Cái đó 3.000 yên.' }
        },
        {
          speakerId: 'customer',
          ja: 'ちょっと{見|み}せてください。',
          meaning: { vi: 'Cho tôi xem một chút.' }
        },
        {
          speakerId: 'clerk',
          ja: 'はい、どうぞ。',
          meaning: { vi: 'Vâng, mời anh xem.' }
        },
        {
          speakerId: 'customer',
          ja: 'これはどこのネクタイですか？',
          meaning: { vi: 'Đây là cà vạt của nước nào?' }
        },
        {
          speakerId: 'clerk',
          ja: 'アメリカのです。',
          meaning: { vi: 'Hàng Mỹ ạ.' }
        },
        {
          speakerId: 'customer',
          ja: 'じゃ、これをください。',
          meaning: { vi: 'Vậy cho tôi cái này.' }
        }
      ]
    },
    {
      id: 'conv-lesson3-direction',
      title: { vi: 'Hỏi đường' },
      speakers: [
        { id: 'visitor', name: '男の人', gender: 'male' },
        { id: 'reception', name: '受付', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'visitor',
          ja: 'すみません。トイレはどこですか？',
          meaning: { vi: 'Xin lỗi. Nhà vệ sinh ở đâu?' }
        },
        {
          speakerId: 'reception',
          ja: 'あちらです。',
          meaning: { vi: 'Ở phía kia.' }
        },
        {
          speakerId: 'visitor',
          ja: '{会|かい}{議|ぎ}{室|しつ}はどちらですか？',
          meaning: { vi: 'Phòng họp ở đâu?' }
        },
        {
          speakerId: 'reception',
          ja: '{会|かい}{議|ぎ}{室|しつ}は{3階|さんがい}です。エレベーターはそちらです。',
          meaning: { vi: 'Phòng họp ở tầng 3. Thang máy ở phía đó.' }
        }
      ]
    },
    {
      id: 'conv-lesson3-getting-to-know',
      title: { vi: 'Hỏi thăm' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: '{失|しつ}{礼|れい}ですが、お{国|くに}はどちらですか？',
          meaning: { vi: 'Xin lỗi, chị là người nước nào ạ?' }
        },
        {
          speakerId: 'maria',
          ja: 'ブラジルです。',
          meaning: { vi: 'Tôi đến từ Brazil.' }
        },
        {
          speakerId: 'yamada',
          ja: '{会|かい}{社|しゃ}はどちらですか？',
          meaning: { vi: 'Chị làm ở công ty nào?' }
        },
        {
          speakerId: 'maria',
          ja: 'さくら{商|しょう}{事|じ}です。',
          meaning: { vi: 'Tôi làm ở công ty Sakura.' }
        },
        {
          speakerId: 'yamada',
          ja: '{事|じ}{務|む}{所|しょ}は{何|なん}{階|がい}ですか？',
          meaning: { vi: 'Văn phòng ở tầng mấy ạ?' }
        },
        {
          speakerId: 'maria',
          ja: '{5|ご}{階|かい}です。',
          meaning: { vi: 'Ở tầng 5.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      flashcardSentences: [
        { ja: '{受|うけ}{付|つけ}はこちらです。', meaning: { vi: 'Quầy lễ tân ở phía này.' } },
        { ja: 'ここは{食|しょく}{堂|どう}です。', meaning: { vi: 'Chỗ này là nhà ăn.' } },
        { ja: 'トイレはあそこです。', meaning: { vi: 'Nhà vệ sinh ở đằng kia.' } }
      ],
      clozes: [
        {
          before: '',
          answer: 'ここ',
          after: 'は{教|きょう}{室|しつ}です。',
          distractors: ['そこ', 'あそこ', 'これ'],
          meaning: { vi: 'Đây là phòng học. (chỗ người nói đang đứng)' }
        },
        {
          before: '',
          answer: 'あそこ',
          after: 'は{食|しょく}{堂|どう}です。',
          distractors: ['ここ', 'そこ', 'あれ'],
          meaning: { vi: 'Chỗ kia là nhà ăn. (xa cả hai người)' }
        },
        {
          before: 'エレベーターは',
          answer: 'こちら',
          after: 'です。',
          distractors: ['そちら', 'あちら', 'これ'],
          meaning: { vi: 'Thang máy ở phía này ạ. (nói lịch sự)' }
        }
      ],
      title: { vi: 'ここ / そこ / あそこ / こちら / そちら / あちら' },
      explanation: {
        vi: 'Các từ này chỉ địa điểm. ここ gần người nói, そこ gần người nghe, あそこ xa cả hai. Khi hai người ở cùng một chỗ thì ここ là chỗ cả hai đang đứng, そこ là chỗ hơi xa, あそこ là chỗ xa hẳn. こちら/そちら/あちら là dạng lịch sự và cũng dùng để chỉ phương hướng. こちら còn dùng để giới thiệu người: こちらは ～さんです (Đây là anh/chị ~).\nCác nhóm từ này theo cùng một kiểu:\n- Đồ vật: これ, それ, あれ, どれ.\n- Đứng trước danh từ: この, その, あの, どの.\n- Nơi chốn: ここ, そこ, あそこ, どこ. "Đây là phòng học" thì dùng ここ, không dùng これ.\n- Phương hướng, nơi chốn lịch sự: こちら, そちら, あちら, どちら.'
      },
      examples: [
        { ja: 'ここは{教|きょう}{室|しつ}です。', meaning: { vi: 'Đây là phòng học.' } },
        { ja: 'そこは{事|じ}{務|む}{所|しょ}です。', meaning: { vi: 'Đó là văn phòng.' } },
        { ja: 'あそこは{食|しょく}{堂|どう}です。', meaning: { vi: 'Kia là nhà ăn.' } },
        { ja: 'エレベーターはこちらです。', meaning: { vi: 'Thang máy ở phía này.' } }
      ]
    },
    {
      pattern: 'N は 〜です',
      flashcardSentences: [
        { ja: '{食|しょく}{堂|どう}は{2|に}{階|かい}です。', meaning: { vi: 'Nhà ăn ở tầng 2.' } }
      ],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}い',
          answer: 'は',
          after: 'あそこです。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Nhà vệ sinh ở đằng kia.' }
        },
        {
          before: '{電|でん}{話|わ}',
          answer: 'は',
          after: '{2|に}{階|かい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Điện thoại ở tầng 2.' }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'は',
          after: '{事|じ}{務|む}{所|しょ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Anh Yamada đang ở văn phòng.' }
        }
      ],
      title: { vi: 'Danh từ は です (địa điểm)' },
      explanation: {
        vi: 'N は (nơi chốn) です: N ở (nơi chốn). Vật hoặc người đứng trước với は, nơi chốn đứng trước です. Đây là cách trả lời câu hỏi どこですか. Số tầng ghép với {階|かい}. Một số tầng bị biến âm: 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい) và 10 (じゅっかい). Cách đọc số xem ở phần Tham khảo của bài 1. Tầng hầm thì thêm {地|ち}{下|か} vào trước: {地|ち}{下|か}{1階|いっかい} (tầng hầm 1).'
      },
      examples: [
        { ja: 'お{手|て}{洗|あら}いはあそこです。', meaning: { vi: 'Nhà vệ sinh ở đằng kia.' } },
        {
          ja: '{電|でん}{話|わ}は{2|に}{階|かい}です。',
          meaning: { vi: 'Điện thoại ở tầng hai.' }
        },
        {
          ja: '{山|やま}{田|だ}さんは{事|じ}{務|む}{所|しょ}です。',
          meaning: { vi: 'Anh Yamada ở văn phòng.' }
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}はどこですか？',
          meaning: { vi: 'Phòng họp ở đâu? (hỏi bình thường, không phải cách hỏi lịch sự hơn)' }
        },
        {
          ja: 'エレベーターはどちらですか？',
          meaning: { vi: 'Thang máy ở đâu ạ? (hỏi lịch sự)' }
        },
        { ja: 'あそこです。', meaning: { vi: 'Ở đằng kia. (trả lời câu "Phòng họp ở đâu?")' } },
        { ja: 'あちらです。', meaning: { vi: 'Ở phía kia ạ. (trả lời câu "Thang máy ở đâu ạ?")' } }
      ],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}いは',
          answer: 'どこ',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { vi: 'Nhà vệ sinh ở đâu?' }
        },
        {
          before: 'エレベーターは',
          answer: 'どちら',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { vi: 'Thang máy ở phía nào ạ? (hỏi lịch sự)' }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}は',
          answer: 'どこ',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { vi: 'Phòng họp ở đâu?' }
        }
      ],
      title: { vi: 'どこ / どちら (câu hỏi)' },
      explanation: {
        vi: 'どこ hỏi vật, người hoặc địa điểm ở đâu. どちら lịch sự hơn, hỏi được phương hướng hoặc vị trí. Khi hỏi tên nước, trường, công ty hay tổ chức tương tự, dùng どこ hoặc どちら thay vì なん ({会|かい}{社|しゃ}は どちらですか). Câu ví dụ này thường dùng để hỏi tên công ty, không phải hỏi địa chỉ.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{手|て}{洗|あら}いはどこですか？',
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
            ja: '{会|かい}{社|しゃ}はどちらですか？',
            meaning: { vi: 'Anh/chị làm ở công ty nào?' },
            dialogueGroup: 'qa-3-3-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{IMC|アイエムシー}です。',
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
        { ja: 'それはどこのワインですか？', meaning: { vi: 'Đó là rượu vang của nước nào?' } },
        {
          ja: 'アメリカのワインです。',
          meaning: { vi: 'Là rượu vang của Mỹ. (trả lời câu "Đó là rượu vang của nước nào?")' }
        }
      ],
      clozes: [
        {
          before: 'これは',
          answer: 'どこの',
          after: 'コンピューターですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { vi: 'Đây là máy tính của hãng nào?' }
        },
        {
          before: 'それは',
          answer: 'どこの',
          after: '{車|くるま}ですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { vi: 'Đó là xe của nước nào?' }
        },
        {
          before: 'これは',
          answer: 'どこの',
          after: 'ワインですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { vi: 'Đây là rượu vang của nước nào?' }
        }
      ],
      title: { vi: 'Xuất xứ (どこの)' },
      explanation: {
        vi: 'Trong N1 の N2, khi N1 là nước hoặc công ty và N2 là sản phẩm, の nối nguồn gốc với đồ vật. どこの hỏi đồ vật đến từ nước hoặc hãng nào. Khi trả lời có thể bỏ N2: {日|に}{本|ほん}のです (là hàng Nhật). Khi danh từ đã nêu ở đầu câu thì câu hỏi cũng bỏ N2: この ワインは どこのですか.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'これはどこのコンピューターですか？',
            meaning: { vi: 'Đây là máy tính của nước/hãng nào?' },
            dialogueGroup: 'qa-3-4-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'さくら{電|でん}{気|き}のコンピューターです。',
            meaning: { vi: 'Là máy tính của công ty điện Sakura.' },

            dialogueGroup: 'qa-3-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'これはどこの{車|くるま}ですか？',
            meaning: { vi: 'Đây là xe của nước nào?' },

            dialogueGroup: 'qa-3-4-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{日|に}{本|ほん}の{車|くるま}です。',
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
          ja: 'お{名|な}{前|まえ}は{何|なん}ですか？',
          meaning: { vi: 'Tên của bạn là gì? (hỏi lịch sự)' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'お',
          after: '{国|くに}はどちらですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Anh/chị đến từ nước nào ạ?' }
        },
        {
          before: '',
          answer: 'お',
          after: '{手|て}{洗|あら}いはあそこです。',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Nhà vệ sinh ở đằng kia.' }
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}はアメリカですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: { vi: 'Anh/chị là người Mỹ phải không ạ?' }
        }
      ],
      title: { vi: 'Tiền tố lịch sự お' },
      explanation: {
        vi: 'Thêm お trước từ liên quan đến người nghe hoặc người thứ ba để bày tỏ sự kính trọng, không dùng cho mình. Không phải danh từ nào cũng thêm được (không nói おかいしゃ), nên hãy học theo từng từ. Vài từ luôn có sẵn お dù nói về ai, như お{手|て}{洗|あら}い, お{土|み}{産|やげ}.'
      },
      examples: [
        { ja: 'お{国|くに}はどちらですか？', meaning: { vi: 'Anh/Chị là người nước nào?' } }
      ]
    }
  ],
  reference: [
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
    }
  ]
};
