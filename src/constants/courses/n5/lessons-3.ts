import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 3 (Places and shopping (ここ/そこ, prices)). */
export const n5Lesson3: Lesson<Bilingual> = {
  id: 'lesson-3',
  number: 3,
  title: {
    vi: 'Nhà vệ sinh ở đâu?',
    en: 'Where is the restroom?'
  },
  focus: {
    vi: 'Chỉ nơi chốn với ここ/そこ/あそこ, hỏi vật ở đâu và nói về giá cả.',
    en: 'Point out places with ここ/そこ/あそこ, ask where things are, and talk about prices.'
  },
  vocab: [
    {
      word: 'ここ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'chỗ này, ở đây (gần tôi)',
        en: 'this place, here (near me)'
      }
    },
    {
      word: 'そこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'chỗ đó, ở đó (gần bạn)',
        en: 'that place, there (near you)'
      }
    },
    {
      word: 'あそこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'chỗ kia, đằng kia (xa cả hai)',
        en: 'that place over there, over there (far from both of us)'
      }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'phía này, ở đây (lịch sự)',
        en: 'this way, here (polite)'
      }
    },
    {
      word: 'そちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'phía đó (lịch sự)',
        en: 'that way (toward you; polite)'
      }
    },
    {
      word: 'あちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'phía kia (lịch sự)',
        en: 'over that way (away from both of us; polite)'
      }
    },
    {
      word: 'どこ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'ở đâu (cách hỏi thông thường)',
        en: 'where (the ordinary way to ask)'
      }
    },
    {
      word: 'どちら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'ở đâu, phía nào (lịch sự)',
        en: 'where, which way (polite)'
      }
    },
    {
      word: '{教|きょう}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'phòng học',
        en: 'classroom'
      }
    },
    {
      word: '{食|しょく}{堂|どう}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'nhà ăn, căng tin',
        en: 'cafeteria, dining hall'
      }
    },
    {
      word: '{事|じ}{務|む}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'văn phòng',
        en: 'office'
      }
    },
    {
      word: '{会|かい}{議|ぎ}{室|しつ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'phòng họp',
        en: 'meeting room'
      }
    },
    {
      word: '{受|うけ}{付|つけ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'quầy lễ tân',
        en: 'reception desk'
      }
    },
    {
      word: 'ロビー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lobby - sảnh',
        en: 'lobby'
      }
    },
    {
      word: '{部屋|へや}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'căn phòng (trong nhà, khách sạn, ...)',
        en: 'room (in a house, a hotel, ...)'
      }
    },
    {
      word: 'トイレ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'toilet - nhà vệ sinh (cách nói thông thường)',
        en: 'toilet, restroom (the ordinary word)'
      }
    },
    {
      word: 'お{手|て}{洗|あら}い',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'nhà vệ sinh (lịch sự)',
        en: 'restroom (polite)'
      }
    },
    {
      word: '{階|かい}{段|だん}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'cầu thang',
        en: 'stairs'
      }
    },
    {
      word: 'エレベーター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'elevator - thang máy',
        en: 'elevator'
      }
    },
    {
      word: 'エスカレーター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'escalator - thang cuốn',
        en: 'escalator'
      }
    },
    {
      word: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'máy bán hàng tự động',
        en: 'vending machine'
      }
    },
    {
      word: '{電|でん}{話|わ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'điện thoại',
        en: 'telephone'
      }
    },
    {
      word: '{国|くに}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'đất nước',
        en: 'country'
      }
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường học',
        en: 'school'
      }
    },
    {
      word: '{会|かい}{社|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'công ty',
        en: 'company'
      }
    },
    {
      word: '{家|うち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà (nơi một người đang sống, ví dụ: về nhà, ở nhà, ...)',
        en: 'home, house (where a person lives, as in: go home, at home, ...)'
      }
    },
    {
      word: '{靴|くつ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'giày',
        en: 'shoes'
      }
    },
    {
      word: 'ネクタイ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'necktie - cà vạt',
        en: 'necktie'
      }
    },
    {
      word: 'ワイン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'wine - rượu vang',
        en: 'wine'
      }
    },
    {
      word: '{売|う}り{場|ば}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'quầy bán hàng (ワイン～: quầy bán rượu vang)',
        en: 'sales counter, department in a store (ワイン～: wine department)'
      }
    },
    {
      word: '{地|ち}{下|か}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'tầng hầm, dưới mặt đất',
        en: 'basement, underground'
      }
    },
    {
      word: '〜{階|かい}',
      partOfSpeech: 'suffix',
      speech: 'かい',

      meaning: {
        vi: 'tầng ~ (đứng sau số)',
        en: '~ floor (added after a number)'
      }
    },
    {
      word: '{何|なん}{階|がい}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'tầng mấy',
        en: 'what floor'
      }
    },
    {
      word: '〜{円|えん}',
      partOfSpeech: 'suffix',
      speech: 'えん',

      meaning: {
        vi: '~ yên',
        en: '~ yen'
      }
    },
    {
      word: 'いくら',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'bao nhiêu tiền',
        en: 'how much (money)'
      }
    },
    {
      word: 'じゃ',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'vậy thì, thế thì (cách nói thường ngày)',
        en: 'well then, in that case (everyday speech)'
      }
    }
  ],
  phrases: [
    {
      word: 'いらっしゃいませ。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin chào quý khách. (trong cửa hàng)',
        en: 'Welcome. (said to customers in a shop)'
      }
    },
    {
      word: 'これをください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cho tôi cái này.',
        en: "I'll take this, please."
      }
    },
    {
      word: 'これはいくらですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cái này bao nhiêu tiền?',
        en: 'How much is this?'
      }
    },
    {
      word: 'ちょっと{見|み}せてください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cho tôi xem một chút.',
        en: 'Let me have a quick look, please.'
      }
    },
    {
      word: 'お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Nhờ anh/chị ạ. (nói khi nhờ ai làm gì, đưa đồ cho ai xử lý, ...)',
        en: 'Please. (when asking someone to do something, handing something over to be taken care of, ...)'
      }
    },
    {
      word: 'すみません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin lỗi. / Anh/Chị ơi. (khi xin lỗi, gọi nhân viên, bắt chuyện với người lạ, ...)',
        en: "I'm sorry. / Excuse me. (when apologizing, calling a clerk, speaking to a stranger, ...)"
      }
    },
    {
      word: 'どうも。',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Cảm ơn. (nói ngắn gọn)',
        en: 'Thanks. (a short way to say it)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson3-shop',
      title: {
        vi: 'Ở cửa hàng',
        en: 'At the shop'
      },
      summary: {
        vi: 'Một người khách hỏi nhân viên cửa hàng về một chiếc cà vạt.',
        en: 'A customer asks the clerk about a necktie.'
      },
      speakers: [
        {
          id: 'clerk',
          name: '店員',
          gender: 'female'
        },
        {
          id: 'customer',
          name: '客',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'clerk',
          ja: 'いらっしゃいませ。',
          meaning: {
            vi: 'Xin chào quý khách.',
            en: 'Welcome.'
          }
        },
        {
          speakerId: 'customer',
          ja: 'これはいくらですか？',
          meaning: {
            vi: 'Cái này bao nhiêu tiền?',
            en: 'How much is this?'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'それは{３,０００|さんぜん}{円|えん}です。',
          meaning: {
            vi: 'Cái đó 3.000 yên ạ.',
            en: "That's 3,000 yen."
          }
        },
        {
          speakerId: 'customer',
          ja: 'ちょっと{見|み}せてください。',
          meaning: {
            vi: 'Cho tôi xem một chút.',
            en: 'Let me have a quick look, please.'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'はい、どうぞ。',
          meaning: {
            vi: 'Vâng, mời anh xem.',
            en: 'Sure, here you are.'
          }
        },
        {
          speakerId: 'customer',
          ja: 'これはどこのネクタイですか？',
          meaning: {
            vi: 'Đây là cà vạt của nước nào?',
            en: 'What country is this necktie from?'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'アメリカのです。',
          meaning: {
            vi: 'Hàng Mỹ ạ.',
            en: "It's from the US."
          }
        },
        {
          speakerId: 'customer',
          ja: 'じゃ、これをください。',
          meaning: {
            vi: 'Vậy thì cho tôi cái này.',
            en: "I'll take this one, then."
          }
        }
      ]
    },
    {
      id: 'conv-lesson3-direction',
      title: {
        vi: 'Hỏi đường',
        en: 'Asking for directions'
      },
      summary: {
        vi: 'Một người đàn ông hỏi lễ tân nhà vệ sinh và phòng họp ở đâu.',
        en: 'A man asks the receptionist where the restroom and the meeting room are.'
      },
      speakers: [
        {
          id: 'visitor',
          name: '男の人',
          gender: 'male'
        },
        {
          id: 'reception',
          name: '受付',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'visitor',
          ja: 'すみません。トイレはどこですか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi nhà vệ sinh ở đâu?',
            en: 'Excuse me. Where is the restroom?'
          }
        },
        {
          speakerId: 'reception',
          ja: 'あちらです。',
          meaning: {
            vi: 'Ở phía kia ạ.',
            en: "It's over that way."
          }
        },
        {
          speakerId: 'visitor',
          ja: 'どうも。{会|かい}{議|ぎ}{室|しつ}はどちらですか？',
          meaning: {
            vi: 'Cảm ơn chị. Phòng họp ở đâu ạ?',
            en: 'Thanks. And where is the meeting room?'
          }
        },
        {
          speakerId: 'reception',
          ja: '{会|かい}{議|ぎ}{室|しつ}は{３階|さんがい}です。エレベーターはそちらです。',
          meaning: {
            vi: 'Phòng họp ở tầng 3. Thang máy ở phía đó ạ.',
            en: 'The meeting room is on the third floor. The elevator is that way.'
          }
        },
        {
          speakerId: 'visitor',
          ja: 'そうですか。どうもありがとうございます。',
          meaning: {
            vi: 'Vậy à. Cảm ơn chị rất nhiều.',
            en: 'I see. Thank you very much.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson3-getting-to-know',
      title: {
        vi: 'Làm quen ở sảnh',
        en: 'Getting to know each other in the lobby'
      },
      summary: {
        vi: 'Anh Yamada gặp chị Maria lần đầu, hỏi chị về đất nước và công ty.',
        en: 'Mr. Yamada meets Maria for the first time and asks about her country and company.'
      },
      speakers: [
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        },
        {
          id: 'maria',
          name: 'マリア',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'はじめまして。{山|やま}{田|だ}です。',
          meaning: {
            vi: 'Rất vui được gặp chị. Tôi là Yamada.',
            en: "Nice to meet you. I'm Yamada."
          }
        },
        {
          speakerId: 'maria',
          ja: 'はじめまして。マリアです。',
          meaning: {
            vi: 'Rất vui được gặp anh. Tôi là Maria.',
            en: "Nice to meet you. I'm Maria."
          }
        },
        {
          speakerId: 'yamada',
          ja: '{失|しつ}{礼|れい}ですが、お{国|くに}はどちらですか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi chị là người nước nào ạ?',
            en: 'Excuse me, may I ask what country you are from?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'ブラジルです。',
          meaning: {
            vi: 'Tôi là người Brazil.',
            en: "I'm from Brazil."
          }
        },
        {
          speakerId: 'yamada',
          ja: '{会|かい}{社|しゃ}はどちらですか？',
          meaning: {
            vi: 'Chị làm ở công ty nào ạ?',
            en: 'What company do you work for?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'さくら{商|しょう}{事|じ}です。{事|じ}{務|む}{所|しょ}はここです。',
          meaning: {
            vi: 'Tôi làm ở công ty Sakura. Văn phòng ở ngay tòa nhà này.',
            en: 'I work for Sakura Trading. Our office is right here in this building.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{何|なん}{階|がい}ですか？',
          meaning: {
            vi: 'Ở tầng mấy ạ?',
            en: 'What floor is it on?'
          }
        },
        {
          speakerId: 'maria',
          ja: '{５|ご}{階|かい}です。',
          meaning: {
            vi: 'Ở tầng 5.',
            en: "It's on the fifth floor."
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Vậy à. Rất mong được giúp đỡ.',
            en: 'I see. I look forward to your support.'
          }
        },
        {
          speakerId: 'maria',
          ja: 'こちらこそ、どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Tôi cũng rất mong được anh giúp đỡ.',
            en: 'I look forward to your support too.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      flashcardSentences: [
        {
          ja: '{受|うけ}{付|つけ}はこちらです。',
          meaning: {
            vi: 'Quầy lễ tân ở phía này ạ.',
            en: 'The reception desk is this way.'
          }
        },
        {
          ja: 'ここは{食|しょく}{堂|どう}です。',
          meaning: {
            vi: 'Chỗ này là nhà ăn.',
            en: 'This place is the cafeteria.'
          }
        },
        {
          ja: 'トイレはあそこです。',
          meaning: {
            vi: 'Nhà vệ sinh ở đằng kia.',
            en: 'The restroom is over there.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ここ',
          after: 'は{教|きょう}{室|しつ}です。',
          distractors: ['そこ', 'あそこ', 'これ'],
          meaning: {
            vi: 'Chỗ này là phòng học. (chỗ người nói đang đứng)',
            en: 'This place is a classroom. (where the speaker is standing)'
          }
        },
        {
          before: '',
          answer: 'あそこ',
          after: 'は{食|しょく}{堂|どう}です。',
          distractors: ['ここ', 'そこ', 'あれ'],
          meaning: {
            vi: 'Chỗ kia là nhà ăn. (xa cả hai người)',
            en: 'That place over there is the cafeteria. (far from both people)'
          }
        },
        {
          before: 'エレベーターは',
          answer: 'こちら',
          after: 'です。',
          distractors: ['そちら', 'あちら', 'これ'],
          meaning: {
            vi: 'Thang máy ở phía này ạ. (lịch sự)',
            en: 'The elevator is this way. (polite)'
          }
        }
      ],
      title: {
        vi: 'ここ / そこ / あそこ / こちら / そちら / あちら',
        en: 'ここ / そこ / あそこ / こちら / そちら / あちら'
      },
      explanation: {
        vi: 'Các từ này chỉ địa điểm. ここ gần người nói, そこ gần người nghe, あそこ xa cả hai. Khi hai người ở cùng một chỗ thì ここ là chỗ cả hai đang đứng, そこ là chỗ hơi xa, あそこ là chỗ xa hẳn. こちら/そちら/あちら là dạng lịch sự và cũng dùng để chỉ phương hướng. こちら còn dùng để giới thiệu người: こちらは ～さんです (Đây là anh/chị ~).\nCác nhóm từ này theo cùng một kiểu:\n- Đồ vật: これ, それ, あれ, どれ.\n- Đứng trước danh từ: この, その, あの, どの.\n- Nơi chốn: ここ, そこ, あそこ, どこ. "Đây là phòng học" thì dùng ここ, không dùng これ.\n- Phương hướng, nơi chốn lịch sự: こちら, そちら, あちら, どちら.',
        en: 'These words point to places. ここ is near the speaker, そこ is near the listener, and あそこ is far from both. When two people are in the same spot, ここ is where they both are, そこ is a little way off, and あそこ is clearly far away. こちら/そちら/あちら are the polite forms and also point out directions. こちら is also used to introduce a person: こちらは ～さんです (This is Mr. / Ms. ~).\nAll of these words follow the same pattern:\n- Things: これ, それ, あれ, どれ.\n- Before a noun: この, その, あの, どの.\n- Places: ここ, そこ, あそこ, どこ. When you are in a room and say "This is a classroom", use ここ, not これ.\n- Directions, and places in polite speech: こちら, そちら, あちら, どちら.'
      },
      examples: [
        {
          ja: 'ここは{教|きょう}{室|しつ}です。',
          meaning: {
            vi: 'Chỗ này là phòng học.',
            en: 'This place is a classroom.'
          }
        },
        {
          ja: 'そこは{事|じ}{務|む}{所|しょ}です。',
          meaning: {
            vi: 'Chỗ đó là văn phòng.',
            en: 'That place is the office.'
          }
        },
        {
          ja: 'あそこは{食|しょく}{堂|どう}です。',
          meaning: {
            vi: 'Chỗ kia là nhà ăn.',
            en: 'That place over there is the cafeteria.'
          }
        },
        {
          ja: 'エレベーターはこちらです。',
          meaning: {
            vi: 'Thang máy ở phía này ạ.',
            en: 'The elevator is this way.'
          }
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      flashcardSentences: [
        {
          ja: '{食|しょく}{堂|どう}は{２|に}{階|かい}です。',
          meaning: {
            vi: 'Nhà ăn ở tầng 2.',
            en: 'The cafeteria is on the second floor.'
          }
        }
      ],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}い',
          answer: 'は',
          after: 'あそこです。',
          distractors: ['も', 'の', 'と'],
          meaning: {
            vi: 'Nhà vệ sinh ở đằng kia.',
            en: 'The restroom is over there.'
          }
        },
        {
          before: '{電|でん}{話|わ}は',
          answer: '{２|に}{階|かい}',
          after: 'です。',
          distractors: ['{３階|さんがい}', '{何|なん}{階|がい}', '{２|に}{円|えん}'],
          meaning: {
            vi: 'Điện thoại ở tầng 2.',
            en: 'The telephone is on the second floor.'
          }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'は',
          after: '{事|じ}{務|む}{所|しょ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: {
            vi: 'Anh Yamada đang ở văn phòng.',
            en: 'Mr. Yamada is in the office.'
          }
        }
      ],
      title: {
        vi: 'Danh từ は です (địa điểm)',
        en: 'Noun は (place) です (where something is)'
      },
      explanation: {
        vi: 'N は (nơi chốn) です: N ở (nơi chốn). Vật hoặc người đứng đầu câu, theo sau là は. Nơi chốn đứng ngay trước です. Đây là cách trả lời câu hỏi どこですか. Số tầng ghép với {階|かい}. Một số tầng bị biến âm: 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい) và 10 (じゅっかい). Cách đọc số xem ở phần Tham khảo của bài 1. Tầng hầm thì thêm {地|ち}{下|か} vào trước: {地|ち}{下|か}{１階|いっかい} (tầng hầm 1).',
        en: 'N は (place) です: N is at (place). The thing or person comes first, followed by は. The place comes right before です. This is how you answer the question どこですか. For floors, put a number before {階|かい}. Some floors change sound: 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい) and 10 (じゅっかい). See the Reference section of lesson 1 for how to read numbers. For basement floors, add {地|ち}{下|か} in front: {地|ち}{下|か}{１階|いっかい} (first basement floor).'
      },
      examples: [
        {
          ja: 'お{手|て}{洗|あら}いはあそこです。',
          meaning: {
            vi: 'Nhà vệ sinh ở đằng kia.',
            en: 'The restroom is over there.'
          }
        },
        {
          ja: '{電|でん}{話|わ}は{２|に}{階|かい}です。',
          meaning: {
            vi: 'Điện thoại ở tầng 2.',
            en: 'The telephone is on the second floor.'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんは{事|じ}{務|む}{所|しょ}です。',
          meaning: {
            vi: 'Anh Yamada đang ở văn phòng.',
            en: 'Mr. Yamada is in the office.'
          }
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      flashcardSentences: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}はどこですか？',
          meaning: {
            vi: 'Phòng họp ở đâu? (hỏi bình thường)',
            en: 'Where is the meeting room? (the ordinary way to ask)'
          }
        },
        {
          ja: 'エレベーターはどちらですか？',
          meaning: {
            vi: 'Thang máy ở đâu ạ? (lịch sự)',
            en: 'Where is the elevator? (polite)'
          }
        },
        {
          ja: 'あそこです。',
          meaning: {
            vi: 'Ở đằng kia. (trả lời câu "Phòng họp ở đâu?")',
            en: 'It\'s over there. (answer to "Where is the meeting room?")'
          }
        },
        {
          ja: 'あちらです。',
          meaning: {
            vi: 'Ở phía kia ạ. (trả lời câu "Thang máy ở đâu ạ?")',
            en: 'It\'s over that way. (answer to the polite question "Where is the elevator?")'
          }
        }
      ],
      clozes: [
        {
          before: 'お{手|て}{洗|あら}いは',
          answer: 'どこ',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: {
            vi: 'Nhà vệ sinh ở đâu?',
            en: 'Where is the restroom?'
          }
        },
        {
          before: 'エレベーターは',
          answer: 'どちら',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: {
            vi: 'Thang máy ở đâu ạ? (lịch sự)',
            en: 'Where is the elevator? (polite)'
          }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}は',
          answer: 'どこ',
          after: 'ですか？',
          distractors: ['だれ', '{何|なん}', 'いくら'],
          meaning: {
            vi: 'Phòng họp ở đâu?',
            en: 'Where is the meeting room?'
          }
        }
      ],
      title: {
        vi: 'どこ / どちら (câu hỏi)',
        en: 'どこ / どちら (questions)'
      },
      explanation: {
        vi: 'どこ hỏi vật, người hoặc địa điểm ở đâu. どちら lịch sự hơn, hỏi được phương hướng hoặc vị trí. Khi hỏi tên nước, trường, công ty hay tổ chức tương tự, dùng どこ hoặc どちら thay vì なん ({会|かい}{社|しゃ}は どちらですか). Câu ví dụ này thường dùng để hỏi tên công ty, không phải hỏi địa chỉ.',
        en: "どこ asks where a thing, a person or a place is. どちら is more polite, and can ask about a direction or a location. To ask the name of a country, a school, a company or a similar organization, use どこ or どちら, not なん ({会|かい}{社|しゃ}は どちらですか). This example is usually a way to ask the name of someone's company, not its address."
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{手|て}{洗|あら}いはどこですか？',
            meaning: {
              vi: 'Nhà vệ sinh ở đâu?',
              en: 'Where is the restroom?'
            },

            dialogueGroup: 'qa-3-3-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'あそこです。',
            meaning: {
              vi: 'Ở đằng kia.',
              en: "It's over there."
            },
            dialogueGroup: 'qa-3-3-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          },
          {
            ja: '{会|かい}{社|しゃ}はどちらですか？',
            meaning: {
              vi: 'Anh làm ở công ty nào ạ?',
              en: 'What company do you work for? (polite)'
            },
            dialogueGroup: 'qa-3-3-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{IMC|アイエムシー}です。',
            meaning: {
              vi: 'Công ty IMC.',
              en: 'IMC.'
            },
            dialogueGroup: 'qa-3-3-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'どこ の N ですか',
      flashcardSentences: [
        {
          ja: 'それはどこのワインですか？',
          meaning: {
            vi: 'Đó là rượu vang của nước nào?',
            en: 'What country is that wine from?'
          }
        },
        {
          ja: 'アメリカのワインです。',
          meaning: {
            vi: 'Rượu vang Mỹ. (trả lời câu "Đó là rượu vang của nước nào?")',
            en: 'It\'s American wine. (answer to "What country is that wine from?")'
          }
        }
      ],
      clozes: [
        {
          before: 'これは',
          answer: 'どこの',
          after: 'コンピューターですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: {
            vi: 'Đây là máy tính của hãng nào?',
            en: 'What company makes this computer?'
          }
        },
        {
          before: 'それは',
          answer: 'どこの',
          after: '{車|くるま}ですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: {
            vi: 'Đó là xe hơi của nước nào?',
            en: 'What country is that car from?'
          }
        },
        {
          before: 'これは',
          answer: 'どこの',
          after: 'ワインですか？',
          distractors: ['だれの', '{何|なん}の', 'どこ'],
          meaning: {
            vi: 'Đây là rượu vang của nước nào?',
            en: 'What country is this wine from?'
          }
        }
      ],
      title: {
        vi: 'Xuất xứ (どこの)',
        en: 'Where something is from (どこの)'
      },
      explanation: {
        vi: 'Trong N1 の N2, khi N1 là nước hoặc công ty và N2 là sản phẩm, の cho biết đồ vật đó là hàng của nước nào hoặc hãng nào. どこの dùng để hỏi điều đó. Khi trả lời có thể bỏ N2: {日|に}{本|ほん}のです (là hàng Nhật). Khi danh từ đã nêu ở đầu câu thì câu hỏi cũng bỏ N2: この ワインは どこのですか.',
        en: "In N1 の N2, when N1 is a country or a company and N2 is a product, の tells you which country or company the product comes from. Use どこの to ask about this. In the answer you can leave out N2: {日|に}{本|ほん}のです (it's a Japanese one). When the noun has already come at the start of the sentence, the question leaves out N2 too: この ワインは どこのですか."
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'これはどこのコンピューターですか？',
            meaning: {
              vi: 'Đây là máy tính của hãng nào?',
              en: 'What company makes this computer?'
            },
            dialogueGroup: 'qa-3-4-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'さくら{電|でん}{気|き}のコンピューターです。',
            meaning: {
              vi: 'Máy tính của hãng điện tử Sakura.',
              en: "It's a Sakura Electric computer."
            },

            dialogueGroup: 'qa-3-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'これはどこの{車|くるま}ですか？',
            meaning: {
              vi: 'Đây là xe hơi của nước nào?',
              en: 'What country is this car from?'
            },

            dialogueGroup: 'qa-3-4-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{日|に}{本|ほん}の{車|くるま}です。',
            meaning: {
              vi: 'Xe hơi Nhật.',
              en: "It's a Japanese car."
            },

            dialogueGroup: 'qa-3-4-2',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'お + N',
      flashcardSentences: [
        {
          ja: 'お{名|な}{前|まえ}は{何|なん}ですか？',
          meaning: {
            vi: 'Anh/Chị tên là gì?',
            en: 'What is your name?'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'お',
          after: '{国|くに}はどちらですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: {
            vi: 'Anh/Chị là người nước nào ạ?',
            en: 'What country are you from? (polite)'
          }
        },
        {
          before: '',
          answer: 'お',
          after: '{手|て}{洗|あら}いはあそこです。',
          distractors: ['ご', 'の', 'も'],
          meaning: {
            vi: 'Nhà vệ sinh ở đằng kia.',
            en: 'The restroom is over there.'
          }
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}はアメリカですか？',
          distractors: ['ご', 'の', 'も'],
          meaning: {
            vi: 'Anh/Chị là người Mỹ phải không ạ?',
            en: 'Are you from the US? (polite)'
          }
        }
      ],
      title: {
        vi: 'Tiền tố lịch sự お',
        en: 'Polite prefix お'
      },
      explanation: {
        vi: 'Thêm お trước từ liên quan đến người nghe hoặc người thứ ba để bày tỏ sự kính trọng, không dùng cho mình. Không phải danh từ nào cũng thêm được (không nói おかいしゃ), nên hãy học theo từng từ. Vài từ luôn có sẵn お dù nói về ai, như お{手|て}{洗|あら}い, お{土産|みやげ}.',
        en: 'Add お before a word connected with the listener or a third person to show respect. Do not use it about yourself. You cannot add it to every noun (おかいしゃ is not said), so learn it word by word. A few words always have お, no matter who they are about, like お{手|て}{洗|あら}い and お{土産|みやげ}.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'お{国|くに}はどちらですか？',
            meaning: {
              vi: 'Anh là người nước nào ạ?',
              en: 'What country are you from?'
            },
            dialogueGroup: 'qa-3-5-1',
            speaker: {
              name: '木村',
              gender: 'female'
            }
          },
          {
            ja: 'アメリカです。',
            meaning: {
              vi: 'Tôi là người Mỹ.',
              en: "I'm from the US."
            },
            dialogueGroup: 'qa-3-5-1',
            speaker: {
              name: 'アレックス',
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
        vi: 'Số lớn (cho giá tiền)',
        en: 'Big numbers (for prices)'
      },
      intro: {
        vi: 'Biến âm ở 300, 600, 800, 3.000 và 8.000. Các số còn lại ghép bình thường: 200 là にひゃく, 5.000 là ごせん. 10.000 luôn nói là いちまん, không nói まん một mình. Ngược lại, 100 chỉ nói ひゃく, 1.000 chỉ nói せん, không thêm いち.',
        en: 'The sound changes at 300, 600, 800, 3,000 and 8,000. The others are put together as usual: 200 is にひゃく, 5,000 is ごせん. 10,000 is always いちまん, never まん alone. 100 and 1,000 are the opposite: just ひゃく and せん, with no いち.'
      },
      items: [
        {
          word: '{百|ひゃく}',
          partOfSpeech: 'noun',

          meaning: {
            vi: '100',
            en: '100'
          }
        },
        {
          word: '{三|さん}{百|びゃく}',
          partOfSpeech: 'noun',

          meaning: {
            vi: '300',
            en: '300'
          }
        },
        {
          word: '{六|ろっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: {
            vi: '600',
            en: '600'
          }
        },
        {
          word: '{八|はっ}{百|ぴゃく}',
          partOfSpeech: 'noun',

          meaning: {
            vi: '800',
            en: '800'
          }
        },
        {
          word: '{千|せん}',
          partOfSpeech: 'noun',

          meaning: {
            vi: '1.000',
            en: '1,000'
          }
        },
        {
          word: '{三|さん}{千|ぜん}',
          partOfSpeech: 'noun',
          meaning: {
            vi: '3.000',
            en: '3,000'
          }
        },
        {
          word: '{八|はっ}{千|せん}',
          partOfSpeech: 'noun',

          meaning: {
            vi: '8.000',
            en: '8,000'
          }
        },
        {
          word: '{一|いち}{万|まん}',
          partOfSpeech: 'noun',

          meaning: {
            vi: '10.000',
            en: '10,000'
          }
        }
      ]
    }
  ]
};
