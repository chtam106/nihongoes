import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 3 (Places and shopping (ここ/そこ, prices)). */
export const n5Lesson3: Lesson = {
  id: 'lesson-3',
  number: 3,
  title: {
    en: 'Where is the restroom?',
    vi: 'Nhà vệ sinh ở đâu?'
  },
  focus: {
    en: 'Point out places with ここ/そこ/あそこ, ask where things are, and talk about prices.',
    vi: 'Chỉ nơi chốn với ここ/そこ/あそこ, hỏi vật ở đâu và nói về giá cả.'
  },
  vocab: [
    {
      word: 'ここ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'here', vi: 'chỗ này, đây' }
    },
    {
      word: 'そこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'there', vi: 'chỗ đó, đó' }
    },
    {
      word: 'あそこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'over there', vi: 'chỗ kia, đằng kia' }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      meaning: { en: 'this way, here (polite)', vi: 'phía này, ở đây (lịch sự)' }
    },
    {
      word: 'そちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      meaning: { en: 'that way, there (polite)', vi: 'phía đó (lịch sự)' }
    },
    {
      word: 'あちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      meaning: { en: 'that way over there (polite)', vi: 'phía kia (lịch sự)' }
    },
    {
      word: 'どこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'where', vi: 'ở đâu' }
    },
    {
      word: 'どちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'noun' },
      meaning: { en: 'where, which (polite)', vi: 'ở đâu, phía nào (lịch sự)' }
    },
    {
      word: '{教|きょう}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: { en: 'classroom', vi: 'phòng học' }
    },
    {
      word: '{食|しょく}{堂|どう}',
      partOfSpeech: 'noun',

      meaning: { en: 'cafeteria, dining hall', vi: 'nhà ăn, căng tin' }
    },
    {
      word: '{事|じ}{務|む}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'office', vi: 'văn phòng' }
    },
    {
      word: '{会|かい}{議|ぎ}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: { en: 'meeting room', vi: 'phòng họp' }
    },
    {
      word: '{受|うけ}{付|つけ}',
      partOfSpeech: 'noun',

      meaning: { en: 'reception', vi: 'quầy tiếp tân' }
    },
    {
      word: 'ロビー',
      partOfSpeech: 'noun',
      meaning: { en: 'lobby', vi: 'lobby - sảnh' }
    },
    {
      word: '{部|へ}{屋|や}',
      partOfSpeech: 'noun',

      meaning: { en: 'room', vi: 'phòng' }
    },
    {
      word: 'トイレ',
      partOfSpeech: 'noun',
      meaning: { en: 'toilet', vi: 'toilet - nhà vệ sinh' }
    },
    {
      word: 'お{手|て}{洗|あら}い',
      partOfSpeech: 'noun',

      meaning: { en: 'restroom (polite)', vi: 'nhà vệ sinh (lịch sự)' }
    },
    {
      word: '{階|かい}{段|だん}',
      partOfSpeech: 'noun',

      meaning: { en: 'stairs', vi: 'cầu thang' }
    },
    {
      word: 'エレベーター',
      partOfSpeech: 'noun',
      meaning: { en: 'elevator', vi: 'elevator - thang máy' }
    },
    {
      word: 'エスカレーター',
      partOfSpeech: 'noun',
      meaning: { en: 'escalator', vi: 'escalator - thang cuốn' }
    },
    {
      word: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}',
      partOfSpeech: 'noun',

      meaning: { en: 'vending machine', vi: 'máy bán hàng tự động' }
    },
    {
      word: '{電|でん}{話|わ}',
      partOfSpeech: 'noun',

      meaning: { en: 'telephone', vi: 'điện thoại' }
    },
    {
      word: '{国|くに}',
      partOfSpeech: 'noun',

      meaning: { en: 'country', vi: 'đất nước' }
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'school', vi: 'trường học' }
    },
    {
      word: '{会|かい}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'company', vi: 'công ty' }
    },
    {
      word: 'うち',
      partOfSpeech: 'noun',
      meaning: { en: 'home, (my) house', vi: 'nhà, nhà mình' }
    },
    {
      word: '{靴|くつ}',
      partOfSpeech: 'noun',

      meaning: { en: 'shoes', vi: 'giày' }
    },
    {
      word: 'ネクタイ',
      partOfSpeech: 'noun',
      meaning: { en: 'necktie', vi: 'necktie - cà vạt' }
    },
    {
      word: 'ワイン',
      partOfSpeech: 'noun',
      meaning: { en: 'wine', vi: 'wine - rượu vang' }
    },
    {
      word: '{売|う}り{場|ば}',
      partOfSpeech: 'noun',

      meaning: { en: 'sales floor, department', vi: 'quầy hàng, khu bán' }
    },
    {
      word: '{地|ち}{下|か}',
      partOfSpeech: 'noun',

      meaning: { en: 'underground level, basement', vi: 'tầng hầm, dưới mặt đất' }
    },
    {
      word: '〜{階|かい}',
      partOfSpeech: 'suffix',
      speech: 'かい',

      meaning: { en: '~th floor (counter)', vi: 'tầng thứ ~' }
    },
    {
      word: '{何|なん}{階|がい}',
      partOfSpeech: 'noun',

      meaning: { en: 'what floor', vi: 'tầng mấy' }
    },
    {
      word: '〜{円|えん}',
      partOfSpeech: 'suffix',
      speech: 'えん',

      meaning: { en: '~ yen', vi: '~ yên' }
    },
    {
      word: 'いくら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { en: 'how much', vi: 'bao nhiêu tiền' }
    },
    {
      word: 'じゃ',
      partOfSpeech: 'conjunction',
      meaning: { en: 'Well then. / In that case.', vi: 'Thế thì. / Vậy thì.' }
    }
  ],
  phrases: [
    {
      word: 'いらっしゃいませ。',
      partOfSpeech: 'expression',
      meaning: { en: 'Welcome. (in a shop)', vi: 'Xin chào quý khách. (trong cửa hàng)' }
    },
    {
      word: 'これを ください。',
      partOfSpeech: 'expression',
      meaning: { en: "I'll take this, please.", vi: 'Cho tôi cái này.' }
    },
    {
      word: 'これは いくらですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'How much is this?', vi: 'Cái này bao nhiêu tiền?' }
    },
    {
      word: 'ちょっと みせて ください。',
      partOfSpeech: 'expression',
      meaning: { en: 'Could you show me that for a moment?', vi: 'Cho tôi xem một chút.' }
    },
    {
      word: 'おねがいします。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please. (making a request)', vi: 'Làm ơn / nhờ bạn.' }
    },
    {
      word: 'すみません。',
      partOfSpeech: 'expression',
      meaning: { en: 'Excuse me. / I am sorry.', vi: 'Xin lỗi. / Làm phiền.' }
    },
    {
      word: 'どうも。',
      partOfSpeech: 'interjection',
      meaning: {
        en: 'Thanks. (short for どうもありがとうございます)',
        vi: 'Cảm ơn. (rút gọn của どうもありがとうございます)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson3-shop',
      title: { en: 'At the shop', vi: 'Ở cửa hàng' },
      speakers: [
        { id: 'clerk', name: 'てんいん', gender: 'female' },
        { id: 'customer', name: 'おきゃくさま', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'clerk',
          ja: 'いらっしゃいませ。',
          meaning: { en: 'Welcome.', vi: 'Xin chào quý khách.' }
        },
        {
          speakerId: 'customer',
          ja: 'これは いくらですか。',
          meaning: { en: 'How much is this?', vi: 'Cái này bao nhiêu tiền?' }
        },
        {
          speakerId: 'clerk',
          ja: 'それは 3000{円|えん}です。',
          meaning: { en: 'That is 3000 yen.', vi: 'Cái đó 3000 yên.' }
        },
        {
          speakerId: 'customer',
          ja: 'ちょっと {見|み}せて ください。',
          meaning: { en: 'Could you show me that for a moment?', vi: 'Cho tôi xem một chút.' }
        },
        {
          speakerId: 'clerk',
          ja: 'はい、どうぞ。',
          meaning: { en: 'Here you are.', vi: 'Vâng, mời anh xem.' }
        },
        {
          speakerId: 'customer',
          ja: 'これを ください。',
          meaning: { en: "I'll take this, please.", vi: 'Cho tôi cái này.' }
        }
      ]
    },
    {
      id: 'conv-lesson3-direction',
      title: { en: 'Asking for directions', vi: 'Hỏi đường' },
      speakers: [
        { id: 'visitor', name: 'おとこのひと', gender: 'male' },
        { id: 'reception', name: 'うけつけ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'visitor',
          ja: 'すみません。トイレは どこですか。',
          meaning: { en: 'Excuse me. Where is the toilet?', vi: 'Xin lỗi. Nhà vệ sinh ở đâu?' }
        },
        {
          speakerId: 'reception',
          ja: 'あちらです。',
          meaning: { en: 'It is over there.', vi: 'Ở phía kia.' }
        },
        {
          speakerId: 'visitor',
          ja: '{会|かい}{議|ぎ}{室|しつ}は どちらですか。',
          meaning: { en: 'Where is the meeting room?', vi: 'Phòng họp ở đâu?' }
        },
        {
          speakerId: 'reception',
          ja: '{会|かい}{議|ぎ}{室|しつ}は そちらです。',
          meaning: { en: 'The meeting room is there.', vi: 'Phòng họp ở phía đó.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      flashcardSentences: [
        {
          ja: '{受|うけ}{付|つけ}は こちらです。',
          meaning: { en: 'The reception desk is this way.', vi: 'Quầy tiếp tân ở phía này.' }
        },
        {
          ja: 'ここは {食|しょく}{堂|どう}です。',
          meaning: { en: 'This place is the cafeteria.', vi: 'Chỗ này là nhà ăn.' }
        },
        {
          ja: 'トイレは あそこです。',
          meaning: { en: 'The toilet is over there.', vi: 'Nhà vệ sinh ở đằng kia.' }
        }
      ],
      highlights: [['ここ', 'そこ', 'あそこ'], ['こちら', 'そちら', 'あちら'], 'は', 'です'],
      clozes: [
        {
          before: '',
          answer: 'ここ',
          after: 'は {教|きょう}{室|しつ}です。',
          distractors: ['そこ', 'あそこ', 'これ'],
          meaning: {
            en: 'This place is the classroom. (where the speaker is)',
            vi: 'Đây là phòng học. (chỗ người nói đang đứng)'
          }
        },
        {
          before: '',
          answer: 'あそこ',
          after: 'は {食|しょく}{堂|どう}です。',
          distractors: ['ここ', 'そこ', 'あれ'],
          meaning: {
            en: 'Over there is the cafeteria. (far from both)',
            vi: 'Chỗ kia là nhà ăn. (xa cả hai người)'
          }
        },
        {
          before: 'エレベーターは ',
          answer: 'こちら',
          after: 'です。',
          distractors: ['そちら', 'あちら', 'これ'],
          meaning: {
            en: 'The elevator is this way. (polite)',
            vi: 'Thang máy ở phía này ạ. (nói lịch sự)'
          }
        }
      ],
      title: {
        en: 'ここ / そこ / あそこ / こちら / そちら / あちら',
        vi: 'ここ / そこ / あそこ / こちら / そちら / あちら'
      },
      explanation: {
        en: 'These words point to a place. ここ is near the speaker, そこ is near the listener, and あそこ is far from both. When the two are in the same place, ここ is where both are, そこ is a little away, and あそこ is far away. こちら/そちら/あちら are the polite forms and may also refer to direction. The こちら that introduces a person (こちらは ～さんです) is this same word.\nThe words follow one pattern:\n- Things: これ, それ, あれ.\n- Before a noun: この, その, あの.\n- Places: ここ, そこ, あそこ, どこ. For "this is a classroom" use ここ, not これ.\n- Directions, polite places: こちら, そちら, あちら, どちら.',
        vi: 'Các từ này chỉ địa điểm. ここ gần người nói, そこ gần người nghe, あそこ xa cả hai. Khi hai người ở cùng một chỗ thì ここ là chỗ cả hai đang đứng, そこ là chỗ hơi xa, あそこ là chỗ xa hẳn. こちら/そちら/あちら là dạng lịch sự và cũng dùng để chỉ phương hướng. こちら khi giới thiệu người (こちらは ～さんです) cũng chính là từ này.\nCác nhóm từ này theo cùng một kiểu:\n- Đồ vật: これ, それ, あれ.\n- Đứng trước danh từ: この, その, あの.\n- Nơi chốn: ここ, そこ, あそこ, どこ. "Đây là phòng học" thì dùng ここ, không dùng これ.\n- Phương hướng, nơi chốn lịch sự: こちら, そちら, あちら, どちら.'
      },
      examples: [
        {
          ja: 'ここは {教|きょう}{室|しつ}です。',
          meaning: { en: 'This place is the classroom.', vi: 'Đây là phòng học.' }
        },
        {
          ja: 'そこは {事|じ}{務|む}{所|しょ}です。',
          meaning: { en: 'That place is the office.', vi: 'Đó là văn phòng.' }
        },
        {
          ja: 'あそこは {食|しょく}{堂|どう}です。',
          meaning: { en: 'Over there is the cafeteria.', vi: 'Kia là nhà ăn.' }
        },
        {
          ja: 'エレベーターは こちらです。',
          meaning: { en: 'The elevator is this way.', vi: 'Thang máy ở phía này.' }
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      flashcardSentences: [
        {
          ja: '{食|しょく}{堂|どう}は 2{階|かい}です。',
          meaning: { en: 'The cafeteria is on the second floor.', vi: 'Nhà ăn ở tầng 2.' }
        }
      ],
      highlights: ['は', 'です'],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}い',
          answer: 'は',
          after: ' あそこです。',
          distractors: ['も', 'の', 'と'],
          meaning: { en: 'The restroom is over there.', vi: 'Nhà vệ sinh ở đằng kia.' }
        },
        {
          before: '{電|でん}{話|わ}',
          answer: 'は',
          after: ' 2{階|かい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { en: 'The phone is on the second floor.', vi: 'Điện thoại ở tầng 2.' }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'は',
          after: ' {事|じ}{務|む}{所|しょ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { en: 'Mr. Yamada is in the office.', vi: 'Anh Yamada đang ở văn phòng.' }
        }
      ],
      title: { en: 'Noun + です for location', vi: 'Danh từ は です (địa điểm)' },
      explanation: {
        en: 'N は Place です: N is at Place. The thing or person comes first with は, the place goes before です. It answers どこですか. A floor is a number + {階|かい}. Some change sound, such as 1{階|かい} いっかい and 3{階|がい} さんがい (see Reference).',
        vi: 'N は (nơi chốn) です: N ở (nơi chốn). Vật hoặc người đứng trước với は, nơi chốn đứng trước です. Đây là cách trả lời câu hỏi どこですか. Số tầng ghép với {階|かい}. Một số tầng bị biến âm, như 1{階|かい} いっかい, 3{階|がい} さんがい (xem phần Tham khảo).'
      },
      examples: [
        {
          ja: 'お{手|て}{洗|あら}いは あそこです。',
          meaning: { en: 'The restroom is over there.', vi: 'Nhà vệ sinh ở đằng kia.' }
        },
        {
          ja: '{電|でん}{話|わ}は ２{階|かい}です。',
          meaning: { en: 'The phone is on the second floor.', vi: 'Điện thoại ở tầng hai.' }
        },
        {
          ja: '{山|やま}{田|だ}さんは {事|じ}{務|む}{所|しょ}です。',
          meaning: { en: 'Mr. Yamada is in the office.', vi: 'Anh Yamada ở văn phòng.' }
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}は どこですか。',
          meaning: {
            en: 'Where is the meeting room? (everyday question, not the more polite way)',
            vi: 'Phòng họp ở đâu? (hỏi bình thường, không phải cách hỏi lịch sự hơn)'
          }
        },
        {
          ja: 'エレベーターは どちらですか。',
          meaning: { en: 'Where is the elevator? (polite)', vi: 'Thang máy ở đâu ạ? (hỏi lịch sự)' }
        },
        {
          ja: 'あそこです。',
          meaning: {
            en: 'It\'s over there. (answer to "Where is the meeting room?")',
            vi: 'Ở đằng kia. (trả lời câu "Phòng họp ở đâu?")'
          }
        },
        {
          ja: 'あちらです。',
          meaning: {
            en: 'It\'s that way. (answer to "Where is the elevator? (polite)")',
            vi: 'Ở phía kia ạ. (trả lời câu "Thang máy ở đâu ạ?")'
          }
        }
      ],
      highlights: [['どこ', 'どちら'], 'は', 'です', 'か'],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}いは ',
          answer: 'どこ',
          after: 'ですか。',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { en: 'Where is the restroom?', vi: 'Nhà vệ sinh ở đâu?' }
        },
        {
          before: 'エレベーターは ',
          answer: 'どちら',
          after: 'ですか。',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: {
            en: 'Which way is the elevator? (polite)',
            vi: 'Thang máy ở phía nào ạ? (hỏi lịch sự)'
          }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}は ',
          answer: 'どこ',
          after: 'ですか。',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: { en: 'Where is the meeting room?', vi: 'Phòng họp ở đâu?' }
        }
      ],
      title: { en: 'どこ / どちら (questions)', vi: 'どこ / どちら (câu hỏi)' },
      explanation: {
        en: 'どこ asks where a thing, person or place is. どちら is more polite and can ask direction or location. When asking the name of a country, school, company, or similar organization, use どこ or どちら instead of なん ({会|かい}{社|しゃ}は どちらですか).',
        vi: 'どこ hỏi vật, người hoặc địa điểm ở đâu. どちら lịch sự hơn, hỏi được phương hướng hoặc vị trí. Khi hỏi tên nước, trường, công ty hay tổ chức tương tự, dùng どこ hoặc どちら thay vì なん ({会|かい}{社|しゃ}は どちらですか).'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{手|て}{洗|あら}いは どこですか。',
            meaning: { en: 'Where is the restroom?', vi: 'Nhà vệ sinh ở đâu?' },

            dialogueGroup: 'qa-3-3-1'
          },
          {
            ja: 'あそこです。',
            meaning: { en: 'Over there.', vi: 'Ở đằng kia.' },
            dialogueGroup: 'qa-3-3-1'
          },
          {
            ja: '{会|かい}{社|しゃ}は どちらですか。',
            meaning: { en: 'What company are you with?', vi: 'Anh/chị làm ở công ty nào?' },
            dialogueGroup: 'qa-3-3-2'
          },
          {
            ja: 'IMCです。',
            meaning: { en: 'IMC.', vi: 'Công ty IMC.' },
            dialogueGroup: 'qa-3-3-2'
          }
        ]
      }
    },
    {
      pattern: 'どこ の N ですか',
      flashcardSentences: [
        {
          ja: 'それは どこの ワインですか。',
          meaning: { en: 'Where is that wine from?', vi: 'Đó là rượu vang của nước nào?' }
        },
        {
          ja: 'フランスの ワインです。',
          meaning: {
            en: 'It\'s French wine. (answer to "Where is that wine from?")',
            vi: 'Là rượu vang của Pháp. (trả lời câu "Đó là rượu vang của nước nào?")'
          }
        }
      ],
      highlights: ['どこ', 'の', 'です', 'か'],
      clozes: [
        {
          before: 'これは ',
          answer: 'どこの',
          after: ' コンピューターですか。',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: {
            en: 'Which company is this computer from?',
            vi: 'Đây là máy tính của hãng nào?'
          }
        },
        {
          before: 'それは ',
          answer: 'どこの',
          after: ' {車|くるま}ですか。',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { en: 'Which country is that car from?', vi: 'Đó là xe của nước nào?' }
        },
        {
          before: 'これは ',
          answer: 'どこの',
          after: ' ワインですか。',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: { en: 'Which country is this wine from?', vi: 'Đây là rượu vang của nước nào?' }
        }
      ],
      title: { en: 'Where it is from (どこの)', vi: 'Xuất xứ (どこの)' },
      explanation: {
        en: 'When N1 is a country or company and N2 is a product, の links the maker or origin to the item. どこの asks which country or company it is from. The answer can drop N2: {日|に}{本|ほん}のです (it is a Japanese one). When the noun is already named at the start, the question drops N2 too: この ワインは どこのですか.',
        vi: 'Khi N1 là nước hoặc công ty và N2 là sản phẩm, の nối nguồn gốc với đồ vật. どこの hỏi đồ vật đến từ nước hoặc hãng nào. Khi trả lời có thể bỏ N2: {日|に}{本|ほん}のです (là hàng Nhật). Khi danh từ đã nêu ở đầu câu thì câu hỏi cũng bỏ N2: この ワインは どこのですか.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'これは どこの コンピューターですか。',
            meaning: {
              en: 'Which country or company is this computer from?',
              vi: 'Đây là máy tính của nước/hãng nào?'
            },
            dialogueGroup: 'qa-3-4-1'
          },
          {
            ja: 'さくら {電|でん}{気|き}の コンピューターです。',
            meaning: {
              en: 'It is a computer from Sakura Electric.',
              vi: 'Là máy tính của công ty điện Sakura.'
            },

            dialogueGroup: 'qa-3-4-1'
          },
          {
            ja: 'これは どこの {車|くるま}ですか。',
            meaning: { en: 'Which country is this car from?', vi: 'Đây là xe của nước nào?' },

            dialogueGroup: 'qa-3-4-2'
          },
          {
            ja: '{日|に}{本|ほん}の {車|くるま}です。',
            meaning: { en: 'It is a Japanese car.', vi: 'Là xe của Nhật.' },

            dialogueGroup: 'qa-3-4-2'
          }
        ]
      }
    },
    {
      pattern: 'お + N',
      flashcardSentences: [
        {
          ja: 'お{名|な}{前|まえ}は {何|なん}ですか。',
          meaning: {
            en: 'What is your name? (polite question)',
            vi: 'Tên của bạn là gì? (hỏi lịch sự)'
          }
        }
      ],
      highlights: ['お', 'どちら', 'です', 'か'],
      clozes: [
        {
          before: '',
          answer: 'お',
          after: '{国|くに}は どちらですか。',
          distractors: ['ご', 'の', 'も'],
          meaning: { en: 'Which country are you from?', vi: 'Anh/chị đến từ nước nào ạ?' }
        },
        {
          before: '',
          answer: 'お',
          after: '{手|て}{洗|あら}いは あそこです。',
          distractors: ['ご', 'の', 'も'],
          meaning: { en: 'The restroom is over there.', vi: 'Nhà vệ sinh ở đằng kia.' }
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}は アメリカですか。',
          distractors: ['ご', 'の', 'も'],
          meaning: { en: 'Are you from America?', vi: 'Anh/chị là người Mỹ phải không ạ?' }
        }
      ],
      title: { en: 'Honorific prefix お', vi: 'Tiền tố lịch sự お' },
      explanation: {
        en: 'Add お before a word related to the listener or a third person to show respect, not about yourself. It does not go on every noun (not おかいしゃ), so learn each word with its お. A few words always have it, whoever they are about, like お{手|て}{洗|あら}い and お{土|み}{産|やげ}.',
        vi: 'Thêm お trước từ liên quan đến người nghe hoặc người thứ ba để bày tỏ sự kính trọng, không dùng cho mình. Không phải danh từ nào cũng thêm được (không nói おかいしゃ), nên hãy học theo từng từ. Vài từ luôn có sẵn お dù nói về ai, như お{手|て}{洗|あら}い, お{土|み}{産|やげ}.'
      },
      examples: [
        {
          ja: 'お{国|くに}は どちらですか。',
          meaning: { en: 'What country are you from?', vi: 'Anh/Chị là người nước nào?' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { en: 'At the shop', vi: 'Ở cửa hàng' },
      titleJa: 'いくらですか',

      lines: [
        {
          ja: 'すみません、その {靴|くつ}は いくらですか。',
          meaning: {
            en: 'Excuse me, how much are those shoes?',
            vi: 'Xin lỗi, đôi giày đó bao nhiêu tiền?'
          }
        },
        {
          ja: 'これですか。8000{円|えん}です。',
          meaning: { en: 'These? They are 8000 yen.', vi: 'Đôi này à? 8000 yên.' }
        },
        {
          ja: 'じゃ、それを ください。',
          meaning: { en: "Then I'll take them, please.", vi: 'Vậy cho tôi đôi đó.' }
        },
        {
          ja: 'どうも ありがとうございます。',
          meaning: { en: 'Thank you.', vi: 'Cảm ơn quý khách.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How much are the shoes?', vi: 'Đôi giày bao nhiêu tiền?' },
          ja: '{靴|くつ}は いくらですか。',

          choices: [
            {
              id: 'a',
              label: { en: '8000 yen', vi: '8000 yên' },
              ja: '8000{円|えん}'
            },
            {
              id: 'b',
              label: { en: '5000 yen', vi: '5000 yên' },
              ja: '5000{円|えん}'
            },
            {
              id: 'c',
              label: { en: '3000 yen', vi: '3000 yên' },
              ja: '3000{円|えん}'
            },
            {
              id: 'd',
              label: { en: '1000 yen', vi: '1000 yên' },
              ja: '1000{円|えん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What does the customer say to buy the shoes?',
            vi: 'Khách nói câu nào để mua giày?'
          },

          choices: [
            {
              id: 'a',
              label: { en: 'That one, please.', vi: 'Cho tôi cái đó.' },
              ja: 'それを ください'
            },
            {
              id: 'b',
              label: { en: 'Please show me.', vi: 'Cho tôi xem một chút.' },
              ja: 'ちょっと みせて ください'
            },
            {
              id: 'c',
              label: { en: 'How much is this?', vi: 'Cái này bao nhiêu tiền?' },
              ja: 'これは いくらですか'
            },
            {
              id: 'd',
              label: { en: 'Welcome! (to a customer)', vi: 'Xin chào quý khách.' },
              ja: 'いらっしゃいませ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { en: 'Asking for directions', vi: 'Hỏi đường' },
      titleJa: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は どこですか',
      lines: [
        {
          ja: 'すみません。{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は どこですか。',
          meaning: {
            en: 'Excuse me. Where is the vending machine?',
            vi: 'Xin lỗi. Máy bán hàng tự động ở đâu?'
          }
        },
        {
          ja: '{地|ち}{下|か}です。',
          meaning: { en: 'It is in the basement.', vi: 'Ở tầng hầm.' }
        },
        {
          ja: 'エスカレーターは どちらですか。',
          meaning: { en: 'Which way is the escalator?', vi: 'Thang cuốn ở phía nào ạ?' }
        },
        { ja: 'こちらです。', meaning: { en: 'It is this way.', vi: 'Ở phía này.' } },
        { ja: 'どうも。', meaning: { en: 'Thanks.', vi: 'Cảm ơn.' } }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where is the vending machine?', vi: 'Máy bán hàng tự động ở đâu?' },
          ja: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は どこですか。',
          choices: [
            { id: 'a', label: { en: 'On the 1st floor', vi: 'Tầng 1' }, ja: '1{階|かい}です' },
            { id: 'b', label: { en: 'In the basement', vi: 'Tầng hầm' }, ja: '{地|ち}{下|か}です' },
            { id: 'c', label: { en: 'On the 2nd floor', vi: 'Tầng 2' }, ja: '2{階|かい}です' },
            { id: 'd', label: { en: 'In the lobby', vi: 'Sảnh' }, ja: 'ロビーです' }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { en: 'Which way is the escalator?', vi: 'Thang cuốn ở phía nào?' },
          ja: 'エスカレーターは どちらですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'That way (そちら)', vi: 'Phía đó (そちら)' },
              ja: 'そちらです'
            },
            {
              id: 'b',
              label: { en: 'Over that way (あちら)', vi: 'Phía kia (あちら)' },
              ja: 'あちらです'
            },
            { id: 'c', label: { en: 'On the 2nd floor', vi: 'Tầng 2' }, ja: '2{階|かい}です' },
            {
              id: 'd',
              label: { en: 'This way (こちら)', vi: 'Phía này (こちら)' },
              ja: 'こちらです'
            }
          ],
          correctId: 'd'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { en: 'Inside the building', vi: 'Trong tòa nhà' },
      titleJa: 'ここは {受|うけ}{付|つけ}です',

      lines: [
        {
          ja: 'ここは {受|うけ}{付|つけ}です。',
          meaning: { en: 'This is the reception.', vi: 'Đây là quầy tiếp tân.' }
        },
        {
          ja: '{食|しょく}{堂|どう}は あそこです。',
          meaning: { en: 'The cafeteria is over there.', vi: 'Nhà ăn ở đằng kia.' }
        },
        {
          ja: '{教|きょう}{室|しつ}は 2{階|かい}です。',
          meaning: { en: 'The classroom is on the 2nd floor.', vi: 'Phòng học ở tầng 2.' }
        },
        {
          ja: 'エレベーターは こちらです。',
          meaning: { en: 'The elevator is this way.', vi: 'Thang máy ở phía này.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where is the cafeteria?', vi: 'Nhà ăn ở đâu?' },
          ja: '{食|しょく}{堂|どう}は どこですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Over there (あそこ)', vi: 'Đằng kia (あそこ)' },
              ja: 'あそこです'
            },
            { id: 'b', label: { en: 'Here (ここ)', vi: 'Ở đây (ここ)' }, ja: 'ここです' },
            {
              id: 'c',
              label: { en: 'This way (こちら)', vi: 'Phía này (こちら)' },
              ja: 'こちらです'
            },
            {
              id: 'd',
              label: { en: 'On the 2nd floor', vi: 'Tầng 2' },
              ja: '2{階|かい}です'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What floor is the classroom on?', vi: 'Phòng học ở tầng mấy?' },
          ja: '{教|きょう}{室|しつ}は {何|なん}{階|がい}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: '2nd floor', vi: 'Tầng 2' },
              ja: '2{階|かい}'
            },
            {
              id: 'b',
              label: { en: '1st floor', vi: 'Tầng 1' },
              ja: '1{階|かい}'
            },
            {
              id: 'c',
              label: { en: 'Basement', vi: 'Tầng hầm' },
              ja: '{地|ち}{下|か}'
            },
            {
              id: 'd',
              label: { en: '3rd floor', vi: 'Tầng 3' },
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
      title: { en: 'Department store floors', vi: 'Sơ đồ tầng cửa hàng bách hóa' },
      layout: 'stacked',
      intro: {
        en: 'Typical floor layout in a Japanese department store (デパート). The words on a floor are in the same order as their meanings.',
        vi: 'Bố trí tầng thường gặp trong cửa hàng bách hóa (デパート) ở Nhật. Thứ tự các từ trong một tầng giống thứ tự nghĩa bên dưới.'
      },
      rows: [
        {
          number: '{屋|おく}{上|じょう}',
          numberMeaning: { en: 'Rooftop', vi: 'Tầng thượng' },

          ja: '{遊|ゆう}{園|えん}{地|ち}',

          meaning: { en: 'Amusement park', vi: 'Công viên giải trí' }
        },
        {
          number: '8{階|かい}',
          numberMeaning: { en: '8th floor', vi: 'Tầng 8' },

          ja: 'レストラン・{催|もよお}し{物|もの}{会|かい}{場|じょう}',

          meaning: {
            en: 'Restaurants, event hall',
            vi: 'Nhà hàng, phòng tổ chức sự kiện'
          }
        },
        {
          number: '7{階|かい}',
          numberMeaning: { en: '7th floor', vi: 'Tầng 7' },

          ja: '{時|と}{計|けい}・{眼|め}{鏡|がね}',

          meaning: { en: 'Watches, eyeglasses', vi: 'Đồng hồ, kính mắt' }
        },
        {
          number: '6{階|かい}',
          numberMeaning: { en: '6th floor', vi: 'Tầng 6' },

          ja: 'スポーツ{用|よう}{品|ひん}・{旅|りょ}{行|こう}{用|よう}{品|ひん}',

          meaning: {
            en: 'Sports goods, travel goods',
            vi: 'Dụng cụ thể thao, đồ du lịch'
          }
        },
        {
          number: '5{階|かい}',
          numberMeaning: { en: '5th floor', vi: 'Tầng 5' },

          ja: '{子|こ}ども{服|ふく}・おもちゃ・{本|ほん}・{文|ぶん}{房|ぼう}{具|ぐ}',

          meaning: {
            en: "Children's clothes, toys, books, stationery",
            vi: 'Quần áo trẻ em, đồ chơi, sách, văn phòng phẩm'
          }
        },
        {
          number: '4{階|かい}',
          numberMeaning: { en: '4th floor', vi: 'Tầng 4' },

          ja: '{家|か}{具|ぐ}・{食|しょっ}{器|き}・{電|でん}{化|か}{製|せい}{品|ひん}',

          meaning: {
            en: 'Furniture, tableware, home appliances',
            vi: 'Nội thất, bát đũa, đồ điện gia dụng'
          }
        },
        {
          number: '3{階|がい}',
          numberMeaning: { en: '3rd floor', vi: 'Tầng 3' },

          ja: '{紳|しん}{士|し}{服|ふく}',

          meaning: { en: "Men's clothing", vi: 'Quần áo nam' }
        },
        {
          number: '2{階|かい}',
          numberMeaning: { en: '2nd floor', vi: 'Tầng 2' },

          ja: '{婦|ふ}{人|じん}{服|ふく}',

          meaning: { en: "Women's clothing", vi: 'Quần áo nữ' }
        },
        {
          number: '1{階|かい}',
          numberMeaning: { en: '1st floor', vi: 'Tầng 1' },

          ja: '{靴|くつ}・かばん・アクセサリー・{化|け}{粧|しょう}{品|ひん}',

          meaning: {
            en: 'Shoes, bags, accessories, cosmetics',
            vi: 'Giày, túi xách, phụ kiện, mỹ phẩm'
          }
        },
        {
          number: '{地|ち}{下|か}1{階|かい}',
          numberMeaning: { en: 'Basement 1', vi: 'Tầng hầm 1' },

          ja: '{食|しょく}{品|ひん}',

          meaning: { en: 'Food', vi: 'Thực phẩm' }
        },
        {
          number: '{地|ち}{下|か}2{階|かい}',
          numberMeaning: { en: 'Basement 2', vi: 'Tầng hầm 2' },

          ja: '{駐|ちゅう}{車|しゃ}{場|じょう}',

          meaning: { en: 'Parking lot', vi: 'Bãi đỗ xe' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Floor terms', vi: 'Tầng (thuật ngữ)' },
      intro: {
        en: 'Number + かい. The sound changes at 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい) and 10 (じゅっかい). "What floor" is なんがい; some people say なんかい.',
        vi: 'Số + かい. Biến âm ở tầng 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい) và 10 (じゅっかい). "Tầng mấy" đọc là なんがい, cũng có người đọc なんかい.'
      },
      items: [
        {
          word: '{屋|おく}{上|じょう}',
          partOfSpeech: 'noun',

          meaning: { en: 'rooftop, top floor', vi: 'tầng thượng, sân thượng' }
        },
        {
          word: '{地|ち}{下|か}',
          partOfSpeech: 'noun',

          meaning: { en: 'basement, underground level', vi: 'tầng hầm, dưới mặt đất' }
        },
        {
          word: '2{階|かい}',
          reading: 'にかい',
          partOfSpeech: 'noun',

          meaning: { en: '2nd floor', vi: 'tầng 2' }
        },
        {
          word: '3{階|がい}',
          reading: 'さんがい',
          partOfSpeech: 'noun',

          meaning: { en: '3rd floor', vi: 'tầng 3' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Around town', vi: 'Địa điểm quanh phố' },
      items: [
        {
          word: '{銀|ぎん}{行|こう}',
          partOfSpeech: 'noun',

          meaning: { en: 'bank', vi: 'ngân hàng' }
        },
        {
          word: '{郵|ゆう}{便|びん}{局|きょく}',
          partOfSpeech: 'noun',

          meaning: { en: 'post office', vi: 'bưu điện' }
        },
        {
          word: '{駅|えき}',
          partOfSpeech: 'noun',

          meaning: { en: 'station', vi: 'nhà ga' }
        },
        {
          word: '{図|と}{書|しょ}{館|かん}',
          partOfSpeech: 'noun',

          meaning: { en: 'library', vi: 'thư viện' }
        },
        {
          word: 'デパート',
          partOfSpeech: 'noun',
          meaning: { en: 'department store', vi: 'department store - cửa hàng bách hóa' }
        },
        {
          word: 'スーパー',
          partOfSpeech: 'noun',
          meaning: { en: 'supermarket', vi: 'supermarket - siêu thị' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Big numbers (for prices)', vi: 'Số lớn (cho giá tiền)' },
      intro: {
        en: 'The sound changes at 300, 600, 800, 3,000 and 8,000. The rest just join: 200 is にひゃく, 5,000 is ごせん. 10,000 is always いちまん, never just まん. 100 and 1,000 are the opposite: just ひゃく and せん, with no いち.',
        vi: 'Biến âm ở 300, 600, 800, 3.000 và 8.000. Các số còn lại ghép bình thường: 200 là にひゃく, 5.000 là ごせん. 10.000 luôn nói là いちまん, không nói まん một mình. Ngược lại, 100 chỉ nói ひゃく, 1.000 chỉ nói せん, không thêm いち.'
      },
      items: [
        {
          word: '{百|ひゃく}',
          partOfSpeech: 'noun',

          meaning: { en: '100', vi: '100' }
        },
        {
          word: '{三|さん}{百|びゃく}',
          partOfSpeech: 'noun',

          meaning: { en: '300', vi: '300' }
        },
        {
          word: '{六|ろっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: { en: '600', vi: '600' }
        },
        {
          word: '{八|はっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: { en: '800', vi: '800' }
        },
        {
          word: '{千|せん}',
          partOfSpeech: 'noun',

          meaning: { en: '1,000', vi: '1.000' }
        },
        {
          word: '{三|さん}{千|ぜん}',
          partOfSpeech: 'noun',
          meaning: { en: '3,000', vi: '3.000' }
        },
        {
          word: '{八|はっ}{千|せん}',
          partOfSpeech: 'noun',

          meaning: { en: '8,000', vi: '8.000' }
        },
        {
          word: '{一|いち}{万|まん}',
          partOfSpeech: 'noun',

          meaning: { en: '10,000', vi: '10.000' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Place names', vi: 'Địa danh' },
      includeInQuiz: false,
      items: [
        {
          word: 'イタリア',
          partOfSpeech: 'noun',
          meaning: { en: 'Italy', vi: 'Italy - Ý' }
        },
        {
          word: 'スイス',
          partOfSpeech: 'noun',
          meaning: { en: 'Switzerland', vi: 'Switzerland - Thụy Sĩ' }
        },
        {
          word: 'フランス',
          partOfSpeech: 'noun',
          meaning: { en: 'France', vi: 'France - Pháp' }
        },
        {
          word: 'ジャカルタ',
          partOfSpeech: 'noun',
          meaning: { en: 'Jakarta', vi: 'Jakarta - Gia-các-ta' }
        },
        {
          word: 'バンコク',
          partOfSpeech: 'noun',
          meaning: { en: 'Bangkok', vi: 'Bangkok - Băng-cốc' }
        },
        {
          word: 'ベルリン',
          partOfSpeech: 'noun',
          meaning: { en: 'Berlin', vi: 'Berlin - Béc-lin' }
        },
        {
          word: '{新|しん}{大|おお}{阪|さか}',
          partOfSpeech: 'noun',

          meaning: { en: 'Shin-Osaka (station in Osaka)', vi: 'Shin-Osaka (ga ở Osaka)' }
        }
      ]
    }
  ]
};
