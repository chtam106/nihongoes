import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 3 (Places and shopping (ここ/そこ, prices)). */
export const n5Lesson3: Lesson = {
  id: 'lesson-3',
  number: 3,
  title: 'Nhà vệ sinh ở đâu?',
  focus: 'Chỉ nơi chốn với ここ/そこ/あそこ, hỏi vật ở đâu và nói về giá cả.',
  vocab: [
    {
      word: 'ここ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'chỗ này, ở đây (gần tôi)'
    },
    {
      word: 'そこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'chỗ đó, ở đó (gần bạn)'
    },
    {
      word: 'あそこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'chỗ kia, đằng kia (xa cả hai)'
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: 'phía này, ở đây (lịch sự)'
    },
    {
      word: 'そちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: 'phía đó (lịch sự)'
    },
    {
      word: 'あちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: 'phía kia (lịch sự)'
    },
    {
      word: 'どこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'ở đâu (cách hỏi thông thường)'
    },
    {
      word: 'どちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: 'ở đâu, phía nào (lịch sự)'
    },
    {
      word: '{教|きょう}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: 'phòng học'
    },
    {
      word: '{食|しょく}{堂|どう}',
      partOfSpeech: 'noun',

      meaning: 'nhà ăn, căng tin'
    },
    {
      word: '{事|じ}{務|む}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: 'văn phòng'
    },
    {
      word: '{会|かい}{議|ぎ}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: 'phòng họp'
    },
    {
      word: '{受|うけ}{付|つけ}',
      partOfSpeech: 'noun',

      meaning: 'quầy lễ tân'
    },
    {
      word: 'ロビー',
      partOfSpeech: 'noun',
      meaning: 'lobby - sảnh'
    },
    {
      word: '{部|へ}{屋|や}',
      partOfSpeech: 'noun',

      meaning: 'căn phòng (trong nhà, khách sạn, ...)'
    },
    {
      word: 'トイレ',
      partOfSpeech: 'noun',
      meaning: 'toilet - nhà vệ sinh (cách nói thông thường)'
    },
    {
      word: 'お{手|て}{洗|あら}い',
      partOfSpeech: 'noun',

      meaning: 'nhà vệ sinh (lịch sự)'
    },
    {
      word: '{階|かい}{段|だん}',
      partOfSpeech: 'noun',

      meaning: 'cầu thang'
    },
    {
      word: 'エレベーター',
      partOfSpeech: 'noun',
      meaning: 'elevator - thang máy'
    },
    {
      word: 'エスカレーター',
      partOfSpeech: 'noun',
      meaning: 'escalator - thang cuốn'
    },
    {
      word: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}',
      partOfSpeech: 'noun',

      meaning: 'máy bán hàng tự động'
    },
    {
      word: '{電|でん}{話|わ}',
      partOfSpeech: 'noun',

      meaning: 'điện thoại'
    },
    {
      word: '{国|くに}',
      partOfSpeech: 'noun',

      meaning: 'đất nước'
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: 'trường học'
    },
    {
      word: '{会|かい}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: 'công ty'
    },
    {
      word: '{家|うち}',
      partOfSpeech: 'noun',
      meaning: 'nhà (nơi một người đang sống, ví dụ: về nhà, ở nhà, ...)'
    },
    {
      word: '{靴|くつ}',
      partOfSpeech: 'noun',

      meaning: 'giày'
    },
    {
      word: 'ネクタイ',
      partOfSpeech: 'noun',
      meaning: 'necktie - cà vạt'
    },
    {
      word: 'ワイン',
      partOfSpeech: 'noun',
      meaning: 'wine - rượu vang'
    },
    {
      word: '{売|う}り{場|ば}',
      partOfSpeech: 'noun',

      meaning: 'quầy bán hàng (ワイン～: quầy bán rượu vang)'
    },
    {
      word: '{地|ち}{下|か}',
      partOfSpeech: 'noun',

      meaning: 'tầng hầm, dưới mặt đất'
    },
    {
      word: '〜{階|かい}',
      partOfSpeech: 'suffix',
      speech: 'かい',

      meaning: 'tầng ~ (đứng sau số)'
    },
    {
      word: '{何|なん}{階|がい}',
      partOfSpeech: 'noun',

      meaning: 'tầng mấy'
    },
    {
      word: '〜{円|えん}',
      partOfSpeech: 'suffix',
      speech: 'えん',

      meaning: '~ yên'
    },
    {
      word: 'いくら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: 'bao nhiêu tiền'
    },
    {
      word: 'じゃ',
      partOfSpeech: 'conjunction',
      meaning: 'vậy thì, thế thì (cách nói thường ngày)'
    }
  ],
  phrases: [
    {
      word: 'いらっしゃいませ。',
      partOfSpeech: 'expression',
      meaning: 'Xin chào quý khách. (trong cửa hàng)'
    },
    {
      word: 'これをください。',
      partOfSpeech: 'expression',
      meaning: 'Cho tôi cái này.'
    },
    {
      word: 'これはいくらですか？',
      partOfSpeech: 'expression',
      meaning: 'Cái này bao nhiêu tiền?'
    },
    {
      word: 'ちょっと{見|み}せてください。',
      partOfSpeech: 'expression',
      meaning: 'Cho tôi xem một chút.'
    },
    {
      word: 'お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: 'Nhờ anh/chị ạ. (nói khi nhờ ai làm gì, đưa đồ cho ai xử lý, ...)'
    },
    {
      word: 'すみません。',
      partOfSpeech: 'expression',
      meaning: 'Xin lỗi. / Anh/chị ơi. (khi xin lỗi, gọi nhân viên, bắt chuyện với người lạ, ...)'
    },
    {
      word: 'どうも。',
      partOfSpeech: 'interjection',
      meaning: 'Cảm ơn. (nói ngắn gọn)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson3-shop',
      title: 'Ở cửa hàng',
      speakers: [
        { id: 'clerk', name: '店員', gender: 'female' },
        { id: 'customer', name: '客', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'clerk',
          ja: 'いらっしゃいませ。',
          meaning: 'Xin chào quý khách.'
        },
        {
          speakerId: 'customer',
          ja: 'これはいくらですか？',
          meaning: 'Cái này bao nhiêu tiền?'
        },
        {
          speakerId: 'clerk',
          ja: 'それは{３,０００|さんぜん}{円|えん}です。',
          meaning: 'Cái đó 3.000 yên ạ.'
        },
        {
          speakerId: 'customer',
          ja: 'ちょっと{見|み}せてください。',
          meaning: 'Cho tôi xem một chút.'
        },
        {
          speakerId: 'clerk',
          ja: 'はい、どうぞ。',
          meaning: 'Vâng, mời anh xem.'
        },
        {
          speakerId: 'customer',
          ja: 'これはどこのネクタイですか？',
          meaning: 'Đây là cà vạt của nước nào?'
        },
        {
          speakerId: 'clerk',
          ja: 'アメリカのです。',
          meaning: 'Hàng Mỹ ạ.'
        },
        {
          speakerId: 'customer',
          ja: 'じゃ、これをください。',
          meaning: 'Vậy thì cho tôi cái này.'
        }
      ]
    },
    {
      id: 'conv-lesson3-direction',
      title: 'Hỏi đường',
      speakers: [
        { id: 'visitor', name: '男の人', gender: 'male' },
        { id: 'reception', name: '受付', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'visitor',
          ja: 'すみません。トイレはどこですか？',
          meaning: 'Xin lỗi, cho hỏi nhà vệ sinh ở đâu?'
        },
        {
          speakerId: 'reception',
          ja: 'あちらです。',
          meaning: 'Ở phía kia ạ.'
        },
        {
          speakerId: 'visitor',
          ja: 'どうも。{会|かい}{議|ぎ}{室|しつ}はどちらですか？',
          meaning: 'Cảm ơn chị. Phòng họp ở đâu ạ?'
        },
        {
          speakerId: 'reception',
          ja: '{会|かい}{議|ぎ}{室|しつ}は{３階|さんがい}です。エレベーターはそちらです。',
          meaning: 'Phòng họp ở tầng 3. Thang máy ở phía đó ạ.'
        },
        {
          speakerId: 'visitor',
          ja: 'そうですか。どうもありがとうございます。',
          meaning: 'Vậy à. Cảm ơn chị rất nhiều.'
        }
      ]
    },
    {
      id: 'conv-lesson3-getting-to-know',
      title: 'Làm quen ở sảnh',
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'はじめまして。{山|やま}{田|だ}です。',
          meaning: 'Rất vui được gặp chị. Tôi là Yamada.'
        },
        {
          speakerId: 'maria',
          ja: 'はじめまして。マリアです。',
          meaning: 'Rất vui được gặp anh. Tôi là Maria.'
        },
        {
          speakerId: 'yamada',
          ja: '{失|しつ}{礼|れい}ですが、お{国|くに}はどちらですか？',
          meaning: 'Xin lỗi, cho hỏi chị là người nước nào ạ?'
        },
        {
          speakerId: 'maria',
          ja: 'ブラジルです。',
          meaning: 'Tôi là người Brazil.'
        },
        {
          speakerId: 'yamada',
          ja: '{会|かい}{社|しゃ}はどちらですか？',
          meaning: 'Chị làm ở công ty nào ạ?'
        },
        {
          speakerId: 'maria',
          ja: 'さくら{商|しょう}{事|じ}です。{事|じ}{務|む}{所|しょ}はここです。',
          meaning: 'Tôi làm ở công ty Sakura. Văn phòng ở ngay tòa nhà này.'
        },
        {
          speakerId: 'yamada',
          ja: '{何|なん}{階|がい}ですか？',
          meaning: 'Ở tầng mấy ạ?'
        },
        {
          speakerId: 'maria',
          ja: '{５|ご}{階|かい}です。',
          meaning: 'Ở tầng 5.'
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。どうぞよろしくお{願|ねが}いします。',
          meaning: 'Vậy à. Rất mong được giúp đỡ.'
        },
        {
          speakerId: 'maria',
          ja: 'こちらこそ、どうぞよろしくお{願|ねが}いします。',
          meaning: 'Tôi cũng rất mong được anh giúp đỡ.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      flashcardSentences: [
        { ja: '{受|うけ}{付|つけ}はこちらです。', meaning: 'Quầy lễ tân ở phía này ạ.' },
        { ja: 'ここは{食|しょく}{堂|どう}です。', meaning: 'Chỗ này là nhà ăn.' },
        { ja: 'トイレはあそこです。', meaning: 'Nhà vệ sinh ở đằng kia.' }
      ],
      clozes: [
        {
          before: '',
          answer: 'ここ',
          after: 'は{教|きょう}{室|しつ}です。',
          distractors: ['そこ', 'あそこ', 'これ'],
          meaning: 'Chỗ này là phòng học. (chỗ người nói đang đứng)'
        },
        {
          before: '',
          answer: 'あそこ',
          after: 'は{食|しょく}{堂|どう}です。',
          distractors: ['ここ', 'そこ', 'あれ'],
          meaning: 'Chỗ kia là nhà ăn. (xa cả hai người)'
        },
        {
          before: 'エレベーターは',
          answer: 'こちら',
          after: 'です。',
          distractors: ['そちら', 'あちら', 'これ'],
          meaning: 'Thang máy ở phía này ạ. (lịch sự)'
        }
      ],
      title: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      explanation:
        'Các từ này chỉ địa điểm. ここ gần người nói, そこ gần người nghe, あそこ xa cả hai. Khi hai người ở cùng một chỗ thì ここ là chỗ cả hai đang đứng, そこ là chỗ hơi xa, あそこ là chỗ xa hẳn. こちら/そちら/あちら là dạng lịch sự và cũng dùng để chỉ phương hướng. こちら còn dùng để giới thiệu người: こちらは ～さんです (Đây là anh/chị ~).\nCác nhóm từ này theo cùng một kiểu:\n- Đồ vật: これ, それ, あれ, どれ.\n- Đứng trước danh từ: この, その, あの, どの.\n- Nơi chốn: ここ, そこ, あそこ, どこ. "Đây là phòng học" thì dùng ここ, không dùng これ.\n- Phương hướng, nơi chốn lịch sự: こちら, そちら, あちら, どちら.',
      examples: [
        { ja: 'ここは{教|きょう}{室|しつ}です。', meaning: 'Chỗ này là phòng học.' },
        { ja: 'そこは{事|じ}{務|む}{所|しょ}です。', meaning: 'Chỗ đó là văn phòng.' },
        { ja: 'あそこは{食|しょく}{堂|どう}です。', meaning: 'Chỗ kia là nhà ăn.' },
        { ja: 'エレベーターはこちらです。', meaning: 'Thang máy ở phía này ạ.' }
      ]
    },
    {
      pattern: 'N は 〜です',
      flashcardSentences: [
        { ja: '{食|しょく}{堂|どう}は{２|に}{階|かい}です。', meaning: 'Nhà ăn ở tầng 2.' }
      ],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}い',
          answer: 'は',
          after: 'あそこです。',
          distractors: ['も', 'の', 'と'],
          meaning: 'Nhà vệ sinh ở đằng kia.'
        },
        {
          before: '{電|でん}{話|わ}は',
          answer: '{２|に}{階|かい}',
          after: 'です。',
          distractors: ['{３階|さんがい}', '{何|なん}{階|がい}', '{２|に}{円|えん}'],
          meaning: 'Điện thoại ở tầng 2.'
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'は',
          after: '{事|じ}{務|む}{所|しょ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: 'Anh Yamada đang ở văn phòng.'
        }
      ],
      title: 'Danh từ は です (địa điểm)',
      explanation:
        'N は (nơi chốn) です: N ở (nơi chốn). Vật hoặc người đứng đầu câu, theo sau là は. Nơi chốn đứng ngay trước です. Đây là cách trả lời câu hỏi どこですか. Số tầng ghép với {階|かい}. Một số tầng bị biến âm: 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい) và 10 (じゅっかい). Cách đọc số xem ở phần Tham khảo của bài 1. Tầng hầm thì thêm {地|ち}{下|か} vào trước: {地|ち}{下|か}{１階|いっかい} (tầng hầm 1).',
      examples: [
        { ja: 'お{手|て}{洗|あら}いはあそこです。', meaning: 'Nhà vệ sinh ở đằng kia.' },
        {
          ja: '{電|でん}{話|わ}は{２|に}{階|かい}です。',
          meaning: 'Điện thoại ở tầng 2.'
        },
        {
          ja: '{山|やま}{田|だ}さんは{事|じ}{務|む}{所|しょ}です。',
          meaning: 'Anh Yamada đang ở văn phòng.'
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}はどこですか？',
          meaning: 'Phòng họp ở đâu? (hỏi bình thường)'
        },
        {
          ja: 'エレベーターはどちらですか？',
          meaning: 'Thang máy ở đâu ạ? (lịch sự)'
        },
        { ja: 'あそこです。', meaning: 'Ở đằng kia. (trả lời câu "Phòng họp ở đâu?")' },
        { ja: 'あちらです。', meaning: 'Ở phía kia ạ. (trả lời câu "Thang máy ở đâu ạ?")' }
      ],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}いは',
          answer: 'どこ',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: 'Nhà vệ sinh ở đâu?'
        },
        {
          before: 'エレベーターは',
          answer: 'どちら',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: 'Thang máy ở đâu ạ? (lịch sự)'
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}は',
          answer: 'どこ',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: 'Phòng họp ở đâu?'
        }
      ],
      title: 'どこ / どちら (câu hỏi)',
      explanation:
        'どこ hỏi vật, người hoặc địa điểm ở đâu. どちら lịch sự hơn, hỏi được phương hướng hoặc vị trí. Khi hỏi tên nước, trường, công ty hay tổ chức tương tự, dùng どこ hoặc どちら thay vì なん ({会|かい}{社|しゃ}は どちらですか). Câu ví dụ này thường dùng để hỏi tên công ty, không phải hỏi địa chỉ.',
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{手|て}{洗|あら}いはどこですか？',
            meaning: 'Nhà vệ sinh ở đâu?',

            dialogueGroup: 'qa-3-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'あそこです。',
            meaning: 'Ở đằng kia.',
            dialogueGroup: 'qa-3-3-1',
            speaker: { name: '店員', gender: 'female' }
          },
          {
            ja: '{会|かい}{社|しゃ}はどちらですか？',
            meaning: 'Anh làm ở công ty nào ạ?',
            dialogueGroup: 'qa-3-3-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{IMC|アイエムシー}です。',
            meaning: 'Công ty IMC.',
            dialogueGroup: 'qa-3-3-2',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'どこ の N ですか',
      flashcardSentences: [
        { ja: 'それはどこのワインですか？', meaning: 'Đó là rượu vang của nước nào?' },
        {
          ja: 'アメリカのワインです。',
          meaning: 'Rượu vang Mỹ. (trả lời câu "Đó là rượu vang của nước nào?")'
        }
      ],
      clozes: [
        {
          before: 'これは',
          answer: 'どこの',
          after: 'コンピューターですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: 'Đây là máy tính của hãng nào?'
        },
        {
          before: 'それは',
          answer: 'どこの',
          after: '{車|くるま}ですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: 'Đó là xe hơi của nước nào?'
        },
        {
          before: 'これは',
          answer: 'どこの',
          after: 'ワインですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: 'Đây là rượu vang của nước nào?'
        }
      ],
      title: 'Xuất xứ (どこの)',
      explanation:
        'Trong N1 の N2, khi N1 là nước hoặc công ty và N2 là sản phẩm, の cho biết đồ vật đó là hàng của nước nào hoặc hãng nào. どこの dùng để hỏi điều đó. Khi trả lời có thể bỏ N2: {日|に}{本|ほん}のです (là hàng Nhật). Khi danh từ đã nêu ở đầu câu thì câu hỏi cũng bỏ N2: この ワインは どこのですか.',
      examples: [],
      answers: {
        examples: [
          {
            ja: 'これはどこのコンピューターですか？',
            meaning: 'Đây là máy tính của hãng nào?',
            dialogueGroup: 'qa-3-4-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'さくら{電|でん}{気|き}のコンピューターです。',
            meaning: 'Máy tính của hãng điện tử Sakura.',

            dialogueGroup: 'qa-3-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'これはどこの{車|くるま}ですか？',
            meaning: 'Đây là xe hơi của nước nào?',

            dialogueGroup: 'qa-3-4-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{日|に}{本|ほん}の{車|くるま}です。',
            meaning: 'Xe hơi Nhật.',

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
          meaning: 'Bạn tên là gì?'
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'お',
          after: '{国|くに}はどちらですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: 'Anh/chị là người nước nào ạ?'
        },
        {
          before: '',
          answer: 'お',
          after: '{手|て}{洗|あら}いはあそこです。',
          distractors: ['ご', 'の', 'も'],
          meaning: 'Nhà vệ sinh ở đằng kia.'
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}はアメリカですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: 'Anh/chị là người Mỹ phải không ạ?'
        }
      ],
      title: 'Tiền tố lịch sự お',
      explanation:
        'Thêm お trước từ liên quan đến người nghe hoặc người thứ ba để bày tỏ sự kính trọng, không dùng cho mình. Không phải danh từ nào cũng thêm được (không nói おかいしゃ), nên hãy học theo từng từ. Vài từ luôn có sẵn お dù nói về ai, như お{手|て}{洗|あら}い, お{土|み}{産|やげ}.',
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{国|くに}はどちらですか？',
            meaning: 'Anh là người nước nào ạ?',
            dialogueGroup: 'qa-3-5-1',
            speaker: { name: '木村', gender: 'female' }
          },
          {
            ja: 'アメリカです。',
            meaning: 'Tôi là người Mỹ.',
            dialogueGroup: 'qa-3-5-1',
            speaker: { name: 'アレックス', gender: 'male' }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: 'Số lớn (cho giá tiền)',
      intro:
        'Biến âm ở 300, 600, 800, 3.000 và 8.000. Các số còn lại ghép bình thường: 200 là にひゃく, 5.000 là ごせん. 10.000 luôn nói là いちまん, không nói まん một mình. Ngược lại, 100 chỉ nói ひゃく, 1.000 chỉ nói せん, không thêm いち.',
      items: [
        {
          word: '{百|ひゃく}',
          partOfSpeech: 'noun',

          meaning: '100'
        },
        {
          word: '{三|さん}{百|びゃく}',
          partOfSpeech: 'noun',

          meaning: '300'
        },
        {
          word: '{六|ろっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: '600'
        },
        {
          word: '{八|はっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: '800'
        },
        {
          word: '{千|せん}',
          partOfSpeech: 'noun',

          meaning: '1.000'
        },
        {
          word: '{三|さん}{千|ぜん}',
          partOfSpeech: 'noun',
          meaning: '3.000'
        },
        {
          word: '{八|はっ}{千|せん}',
          partOfSpeech: 'noun',

          meaning: '8.000'
        },
        {
          word: '{一|いち}{万|まん}',
          partOfSpeech: 'noun',

          meaning: '10.000'
        }
      ]
    }
  ]
};
