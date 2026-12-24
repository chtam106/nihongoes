import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 1 (Introductions (は, です, も, の)). */
export const n5Lesson1: Lesson = {
  id: 'lesson-1',
  number: 1,
  title: { vi: 'Tôi là Tanaka' },
  focus: {
    vi: 'Giới thiệu bản thân và người khác: nói quốc tịch, nghề nghiệp và nơi trực thuộc với は, です, も và の.'
  },
  vocab: [
    {
      word: '{私|わたし}',
      partOfSpeech: 'pronoun',

      meaning: { vi: 'tôi' }
    },
    {
      word: '{私|わたし}たち',
      partOfSpeech: 'pronoun',

      meaning: { vi: 'chúng tôi, chúng ta' }
    },
    {
      word: 'あなた',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'bạn, anh/chị' }
    },
    {
      word: 'あの{人|ひと}',
      partOfSpeech: 'noun',

      meaning: { vi: 'người kia, người đó' }
    },
    {
      word: 'あの{方|かた}',
      partOfSpeech: 'noun',

      meaning: { vi: 'vị kia (lịch sự)' }
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',

      meaning: { vi: 'mọi người, các bạn' }
    },
    {
      word: '〜さん',
      partOfSpeech: 'suffix',
      speech: 'さん',
      meaning: { vi: 'anh/chị/ông/bà (hậu tố lịch sự)' }
    },
    {
      word: '〜ちゃん',
      partOfSpeech: 'suffix',
      speech: 'ちゃん',
      meaning: { vi: 'bé ~ (hậu tố thân mật, nhất là với bé gái)' }
    },
    {
      word: '〜{君|くん}',
      partOfSpeech: 'suffix',
      speech: 'くん',

      meaning: { vi: 'em ~, cậu ~ (hậu tố thân mật, nhất là với bé trai)' }
    },
    {
      word: '〜{人|じん}',
      partOfSpeech: 'suffix',
      speech: 'じん',

      meaning: { vi: 'người ~ (hậu tố quốc tịch)' }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',

      meaning: { vi: 'thầy, cô, giáo viên (cách gọi kính trọng, không nói về mình)' }
    },
    {
      word: '{教|きょう}{師|し}',
      partOfSpeech: 'noun',

      meaning: { vi: 'giáo viên (tên nghề, dùng khi nói nghề của mình)' }
    },
    {
      word: '{学|がく}{生|せい}',
      partOfSpeech: 'noun',

      meaning: { vi: 'sinh viên, học sinh (không dùng cho trẻ tiểu học)' }
    },
    {
      word: '{会|かい}{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: { vi: 'nhân viên công ty' }
    },
    {
      word: '{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: { vi: 'nhân viên (của một công ty nêu tên)' }
    },
    {
      word: '{銀|ぎん}{行|こう}{員|いん}',
      partOfSpeech: 'noun',

      meaning: { vi: 'nhân viên ngân hàng' }
    },
    {
      word: '{医|い}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'bác sĩ' }
    },
    {
      word: '{研|けん}{究|きゅう}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: { vi: 'nhà nghiên cứu' }
    },
    {
      word: 'エンジニア',
      partOfSpeech: 'noun',
      meaning: { vi: 'engineer - kỹ sư' }
    },
    {
      word: '{大|だい}{学|がく}',
      partOfSpeech: 'noun',

      meaning: { vi: 'trường đại học' }
    },
    {
      word: '{病|びょう}{院|いん}',
      partOfSpeech: 'noun',

      meaning: { vi: 'bệnh viện' }
    },
    { word: 'だれ', partOfSpeech: 'pronoun', meaning: { vi: 'ai' } },
    {
      word: 'どなた',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'vị nào (lịch sự)' }
    },
    {
      word: '〜{歳|さい}',
      partOfSpeech: 'suffix',
      speech: 'さい',

      meaning: { vi: '~ tuổi' }
    },
    {
      word: '{何|なん}{歳|さい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mấy tuổi (thường)' }
    },
    {
      word: 'おいくつ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { vi: 'bao nhiêu tuổi (lịch sự)' }
    },
    {
      word: 'はい',
      partOfSpeech: 'interjection',
      meaning: { vi: 'vâng, đúng' }
    },
    {
      word: 'いいえ',
      partOfSpeech: 'interjection',
      meaning: { vi: 'không, không phải' }
    }
  ],
  phrases: [
    {
      word: 'はじめまして。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Rất hân hạnh được gặp bạn. (lần đầu gặp)' }
    },
    {
      word: 'どうぞ よろしく おねがいします。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Rất mong được giúp đỡ.' }
    },
    {
      word: 'お{名|な}{前|まえ}は{何|なん}ですか。',
      reading: 'おなまえは なんですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Bạn tên là gì?' }
    },
    {
      word: '{失|しつ}{礼|れい}ですが。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xin lỗi, cho hỏi... (mở đầu lịch sự)' }
    },
    {
      word: 'どこから きましたか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Bạn đến từ đâu?' }
    },
    {
      word: 'アメリカから きました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi đến từ Mỹ.' }
    },
    {
      word: 'こちらは アレックスさんです。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Đây là anh Alex.' }
    }
  ],
  conversation: [
    {
      id: 'conv-1',
      title: { vi: 'Lần đầu gặp mặt' },
      speakers: [
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        },
        {
          id: 'yamada',
          name: 'やまだ',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'はじめまして。{私|わたし}は アレックス・リベラです。',
          meaning: { vi: 'Rất vui được gặp. Tôi là Alex Rivera.' }
        },
        {
          speakerId: 'alex',
          ja: 'アメリカから {来|き}ました。',
          meaning: { vi: 'Tôi đến từ Mỹ.' }
        },
        {
          speakerId: 'alex',
          ja: 'さくら{商|しょう}{事|じ}の {社|しゃ}{員|いん}です。どうぞ よろしく お{願|ねが}いします。',
          meaning: { vi: 'Tôi là nhân viên công ty Sakura. Rất mong được giúp đỡ.' }
        },
        {
          speakerId: 'yamada',
          ja: 'はじめまして。やまだです。{日|に}{本|ほん}{語|ご}の {教|きょう}{師|し}です。どうぞ よろしく お{願|ねが}いします。',
          meaning: {
            vi: 'Rất vui được gặp. Tôi là Yamada. Tôi là giáo viên tiếng Nhật. Rất mong được giúp đỡ.'
          }
        }
      ]
    },
    {
      id: 'conv-2',
      title: { vi: 'Tại văn phòng' },
      speakers: [
        {
          id: 'alex',
          name: 'アレックス',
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
          speakerId: 'alex',
          ja: '{失|しつ}{礼|れい}ですが、お{名|な}{前|まえ}は {何|なん}ですか。',
          meaning: { vi: 'Xin lỗi, cho hỏi bạn tên là gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'マリア・コスタです。ブラジルから {来|き}ました。',
          meaning: { vi: 'Tôi là Maria Costa. Tôi đến từ Brazil.' }
        },
        {
          speakerId: 'alex',
          ja: 'マリアさんも {会|かい}{社|しゃ}{員|いん}ですか。',
          meaning: { vi: 'Chị Maria cũng là nhân viên công ty phải không?' }
        },
        {
          speakerId: 'maria',
          ja: 'はい、さくら{商|しょう}{事|じ}の {社|しゃ}{員|いん}です。',
          meaning: { vi: 'Vâng, tôi là nhân viên công ty Sakura.' }
        },
        {
          speakerId: 'alex',
          ja: '{私|わたし}も さくら{商|しょう}{事|じ}の {社|しゃ}{員|いん}です。',
          meaning: { vi: 'Tôi cũng là nhân viên công ty Sakura.' }
        }
      ]
    },
    {
      id: 'conv-3',
      title: { vi: 'Giới thiệu Yuki' },
      speakers: [
        {
          id: 'maria',
          name: 'マリア',
          gender: 'female'
        },
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        },
        {
          id: 'yuki',
          name: 'ゆき',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'maria',
          ja: 'こちらは ゆきちゃんです。',
          meaning: { vi: 'Đây là bé Yuki.' }
        },
        {
          speakerId: 'alex',
          ja: 'ゆきちゃんは {何|なん}{歳|さい}ですか。',
          meaning: { vi: 'Bé Yuki bao nhiêu tuổi?' }
        },
        {
          speakerId: 'maria',
          ja: '9{歳|さい}です。',
          meaning: { vi: 'Bé 9 tuổi.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 は N2 です',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは {先|せん}{生|せい}です。',
          meaning: { vi: 'Anh Tanaka là giáo viên.' }
        }
      ],
      highlights: ['は', 'です'],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'は',
          after: ' {学|がく}{生|せい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Tôi là sinh viên.' }
        },
        {
          before: 'ワンさん',
          answer: 'は',
          after: ' {医|い}{者|しゃ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Anh Wang là bác sĩ.' }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'は',
          after: ' {銀|ぎん}{行|こう}{員|いん}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Anh Yamada là nhân viên ngân hàng.' }
        }
      ],
      title: { vi: 'N1 là N2 (câu khẳng định với です)' },
      explanation: {
        vi: 'は (đọc là "wa") đánh dấu chủ đề. です kết thúc câu lịch sự, tương đương "là".'
      },
      examples: [
        { ja: '{私|わたし}は {学|がく}{生|せい}です。', meaning: { vi: 'Tôi là học sinh.' } },
        {
          ja: 'アレックスさんは {会|かい}{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Anh Alex là nhân viên công ty.' }
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {医|い}{者|しゃ}じゃ ありません。',
          meaning: { vi: 'Tôi không phải là bác sĩ.' }
        }
      ],
      highlights: ['は', 'じゃありません'],
      clozes: [
        {
          before: '{私|わたし}は {会|かい}{社|しゃ}{員|いん}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'じゃありませんでした'],
          meaning: { vi: 'Tôi không phải là nhân viên công ty.' }
        },
        {
          before: 'ワンさんは {学|がく}{生|せい}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'ですか', 'じゃありませんでした'],
          meaning: { vi: 'Anh Wang không phải là sinh viên.' }
        },
        {
          before: 'あの{人|ひと}は {医|い}{者|しゃ}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'ですか'],
          meaning: { vi: 'Người kia không phải là bác sĩ.' }
        }
      ],
      title: { vi: 'N1 không phải là N2 (phủ định)' },
      explanation: {
        vi: 'Thay です bằng じゃありません (hoặc ではありません trang trọng hơn) để phủ định. は trong ではありません đọc là "wa".'
      },
      examples: [
        {
          ja: '{私|わたし}は {会|かい}{社|しゃ}{員|いん}じゃありません。',
          meaning: { vi: 'Tôi không phải là nhân viên công ty.' }
        },
        {
          ja: 'アレックスさんは {医|い}{者|しゃ}じゃありません。',
          meaning: { vi: 'Anh Alex không phải là bác sĩ.' }
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      flashcardSentences: [
        {
          ja: 'マリアさんは {学|がく}{生|せい}ですか。',
          meaning: { vi: 'Chị Maria có phải là sinh viên không?' }
        },
        { ja: 'はい、{学|がく}{生|せい}です。', meaning: { vi: 'Vâng, tôi là sinh viên.' } },
        {
          ja: 'いいえ、{学|がく}{生|せい}じゃ ありません。',
          meaning: { vi: 'Không, tôi không phải là sinh viên.' }
        }
      ],
      highlights: ['は', 'です', 'か'],
      clozes: [
        {
          before: 'あなたは {学|がく}{生|せい}',
          answer: 'ですか',
          after: '。',
          distractors: ['です', 'じゃありません', 'でした'],
          meaning: { vi: 'Bạn là sinh viên phải không?' }
        },
        {
          before: 'あの{人|ひと}は {先|せん}{生|せい}',
          answer: 'ですか',
          after: '。',
          distractors: ['です', 'じゃありません', 'でしたか'],
          meaning: { vi: 'Người kia là giáo viên phải không?' }
        },
        {
          before: 'ワンさんは エンジニア',
          answer: 'ですか',
          after: '。',
          distractors: ['です', 'じゃありません', 'でしたか'],
          meaning: { vi: 'Anh Wang là kỹ sư phải không?' }
        }
      ],
      title: { vi: 'Câu hỏi có/không với か' },
      explanation: {
        vi: 'Thêm か vào cuối câu để tạo câu hỏi có/không. Tiếng Nhật không cần dấu chấm hỏi. Đọc lên giọng ở cuối câu. Câu hỏi ngắn có thể dừng ở は: お{名|な}{前|まえ}は？ (tên bạn là...?).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời はい、そうです ("vâng, đúng vậy") hoặc いいえ、ちがいます ("không, không phải"). Cũng có thể trả lời bằng cả câu - khẳng định (はい、～です) hoặc phủ định (いいえ、～じゃありません).'
        },
        examples: [
          {
            ja: 'あなたは {学|がく}{生|せい}ですか。',
            meaning: { vi: 'Bạn là học sinh phải không?' },

            dialogueGroup: 'qa-1-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい、{学|がく}{生|せい}です。',
            meaning: { vi: 'Vâng, tôi là học sinh.' },

            dialogueGroup: 'qa-1-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'あの{人|ひと}は {先|せん}{生|せい}ですか。',
            meaning: { vi: 'Người kia là giáo viên phải không?' },

            dialogueGroup: 'qa-1-3-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'いいえ、{違|ちが}います。',
            meaning: { vi: 'Không, không phải.' },

            dialogueGroup: 'qa-1-3-2',
            speaker: { name: 'リン', gender: 'female' }
          }
        ],
        highlights: ['です', 'じゃありません', 'そうです', 'ちがいます']
      }
    },
    {
      pattern: 'N も',
      flashcardSentences: [
        {
          ja: '{私|わたし}も {会|かい}{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Tôi cũng là nhân viên công ty.' }
        }
      ],
      highlights: ['も'],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'も',
          after: ' {学|がく}{生|せい}です。',
          distractors: ['は', 'の', 'と'],
          meaning: { vi: 'Tôi cũng là sinh viên.' }
        },
        {
          before: 'アレックスさん',
          answer: 'も',
          after: ' {会|かい}{社|しゃ}{員|いん}です。',
          distractors: ['は', 'の', 'と'],
          meaning: { vi: 'Anh Alex cũng là nhân viên công ty.' }
        },
        {
          before: 'ワンさん',
          answer: 'も',
          after: ' {医|い}{者|しゃ}じゃありません。',
          distractors: ['は', 'の', 'と'],
          meaning: { vi: 'Anh Wang cũng không phải là bác sĩ.' }
        }
      ],
      title: { vi: 'も (cũng)' },
      explanation: {
        vi: 'も thay cho は để nói điều đó cũng đúng với một chủ đề khác ("... cũng ..."). Khi trả lời "không" cho câu hỏi có も thì quay về は: いいえ、マリアさんは {学|がく}{生|せい}じゃありません.'
      },
      examples: [
        {
          ja: 'アレックスさんも {会|かい}{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Anh Alex cũng là nhân viên công ty.' }
        },
        { ja: '{私|わたし}も {学|がく}{生|せい}です。', meaning: { vi: 'Tôi cũng là học sinh.' } }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'ミラーさんは さくら{銀|ぎん}{行|こう}の {社|しゃ}{員|いん}です。',
          meaning: { vi: 'Anh Miller là nhân viên của ngân hàng Sakura.' }
        }
      ],
      highlights: ['の'],
      clozes: [
        {
          before: '{私|わたし}は さくら{大|だい}{学|がく}',
          answer: 'の',
          after: ' {学|がく}{生|せい}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Tôi là sinh viên trường đại học Sakura.' }
        },
        {
          before: 'ワンさんは さくら{病|びょう}{院|いん}',
          answer: 'の',
          after: ' {医|い}{者|しゃ}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Anh Wang là bác sĩ của bệnh viện Sakura.' }
        },
        {
          before: 'ミラーさんは IMC',
          answer: 'の',
          after: ' {社|しゃ}{員|いん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Anh Miller là nhân viên của công ty IMC.' }
        }
      ],
      excludeHighlights: ['この', 'その', 'あの', 'どの'],
      title: { vi: 'の (nơi trực thuộc / thuộc về)' },
      explanation: {
        vi: 'の nối hai danh từ, danh từ chính đứng sau. Ở đây danh từ đầu (công ty, trường, quốc gia) cho biết danh từ sau thuộc nhóm nào. Danh từ đầu cũng có thể là môn dạy: {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい} (giáo viên tiếng Nhật). Nhân viên của một công ty nêu tên thì dùng {社|しゃ}{員|いん} (IMCの {社|しゃ}{員|いん}). {会|かい}{社|しゃ}{員|いん} chỉ nói về nghề, không nêu công ty.'
      },
      examples: [
        {
          ja: '{私|わたし}は さくら{大|だい}{学|がく}の {学|がく}{生|せい}です。',
          meaning: { vi: 'Tôi là sinh viên trường đại học Sakura.' }
        },
        {
          ja: 'あの{人|ひと}は {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}です。',
          meaning: { vi: 'Người kia là giáo viên tiếng Nhật.' }
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      flashcardSentences: [
        {
          ja: 'あの {学|がく}{生|せい}は だれですか。',
          meaning: { vi: 'Sinh viên kia là ai? (hỏi bình thường, không phải cách hỏi kính trọng)' }
        },
        {
          ja: 'あの {方|かた}は どなたですか。',
          meaning: { vi: 'Vị kia là ai ạ? (hỏi kính trọng)' }
        },
        { ja: 'あの {人|ひと}は ミラーさんです。', meaning: { vi: 'Người kia là anh Miller.' } }
      ],
      highlights: ['は', 'だれ', 'どなた', 'です', 'か'],
      clozes: [
        {
          before: 'あの{人|ひと}は ',
          answer: 'だれ',
          after: 'ですか。',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { vi: 'Người kia là ai?' }
        },
        {
          before: 'あの{方|かた}は ',
          answer: 'どなた',
          after: 'ですか。',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { vi: 'Vị kia là ai ạ? (hỏi lịch sự)' }
        },
        {
          before: 'IMCの {社|しゃ}{員|いん}は ',
          answer: 'だれ',
          after: 'ですか。',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { vi: 'Nhân viên của công ty IMC là ai?' }
        }
      ],
      excludeHighlights: ['あの方'],
      title: { vi: 'Hỏi "ai" (だれ / どなた)' },
      explanation: {
        vi: 'Dùng だれ để hỏi người đó là ai. どなた là cách nói lịch sự, dùng với あの{方|かた}.'
      },

      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng N1 は N2 です, nêu tên hoặc vai trò của người đó.' },
        examples: [
          {
            ja: 'あの{人|ひと}は だれですか。',
            meaning: { vi: 'Người kia là ai?' },

            dialogueGroup: 'qa-1-6-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'あの{人|ひと}は アレックスさんです。',
            meaning: { vi: 'Người kia là anh Alex.' },

            dialogueGroup: 'qa-1-6-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'あの{方|かた}は どなたですか。',
            meaning: { vi: 'Vị kia là ai? (lịch sự)' },

            dialogueGroup: 'qa-1-6-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'あの{方|かた}は やまだ{先|せん}{生|せい}です。',
            meaning: { vi: 'Vị kia là thầy Yamada.' },

            dialogueGroup: 'qa-1-6-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ],
        highlights: ['は', 'です']
      }
    },
    {
      pattern: 'N は {何|なん}{歳|さい} ですか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは {何|なん}{歳|さい}ですか。',
          meaning: {
            vi: 'Anh Tanaka bao nhiêu tuổi? (hỏi thẳng tuổi, không phải cách hỏi kính trọng)'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんは おいくつですか。',
          meaning: { vi: 'Anh Yamada bao nhiêu tuổi ạ? (hỏi lịch sự, kính trọng)' }
        },
        { ja: '26{歳|さい}です。', meaning: { vi: 'Tôi 26 tuổi.' } },
        { ja: 'はたちです。', meaning: { vi: 'Tôi 20 tuổi.' } }
      ],

      highlights: ['は', '何', '歳', 'おいくつ', 'です', 'か'],
      clozes: [
        {
          before: 'ゆきちゃんは ',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { vi: 'Bé Yuki mấy tuổi?' }
        },
        {
          before: '{山|やま}{田|だ}さんは ',
          answer: 'おいくつ',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { vi: 'Anh Yamada bao nhiêu tuổi ạ? (hỏi lịch sự)' }
        },
        {
          before: 'たろう{君|くん}は ',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { vi: 'Bé Taro mấy tuổi?' }
        }
      ],
      title: { vi: 'Hỏi tuổi ({何|なん}{歳|さい} / おいくつ)' },

      explanation: { vi: 'Dùng {何|なん}{歳|さい} để hỏi tuổi. おいくつ là cách nói lịch sự.' },

      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng số + {歳|さい}. 20 tuổi đọc đặc biệt là はたち.' },

        examples: [
          {
            ja: 'アレックスさんは {何|なん}{歳|さい}ですか。',
            meaning: { vi: 'Anh Alex bao nhiêu tuổi?' },

            dialogueGroup: 'qa-1-7-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '26{歳|さい}です。',
            meaning: { vi: 'Anh ấy 26 tuổi.' },

            dialogueGroup: 'qa-1-7-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'おいくつですか。',
            meaning: { vi: 'Anh/chị bao nhiêu tuổi? (lịch sự)' },
            dialogueGroup: 'qa-1-7-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はたちです。',
            meaning: { vi: 'Tôi 20 tuổi. (cách đọc đặc biệt)' },
            dialogueGroup: 'qa-1-7-2',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ],
        highlights: ['歳', 'です'],
        excludeHighlights: ['はたち']
      }
    },
    {
      pattern: '〜さん',
      flashcardSentences: [
        { ja: 'こちらは {山|やま}{田|だ}さんです。', meaning: { vi: 'Đây là anh Yamada.' } }
      ],
      highlights: ['さん'],
      clozes: [
        {
          before: 'あの{人|ひと}は アレックス',
          answer: 'さん',
          after: 'です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { vi: 'Người kia là anh Alex.' }
        },
        {
          before: '{山|やま}{田|だ}',
          answer: 'さん',
          after: 'は {先|せん}{生|せい}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { vi: 'Anh Yamada là giáo viên.' }
        },
        {
          before: 'ミラー',
          answer: 'さん',
          after: 'は アメリカ{人|じん}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { vi: 'Anh Miller là người Mỹ.' }
        }
      ],
      title: { vi: 'Hậu tố lịch sự さん' },
      explanation: {
        vi: 'Thêm さん sau tên người khác. Không thêm vào tên của chính mình. Với trẻ nhỏ thì dùng ちゃん. Khi đã biết tên, gọi bằng tên + さん, không dùng あなた. あなた chủ yếu dùng giữa vợ chồng, người yêu, nói với người khác dễ gây ấn tượng không tốt.'
      },
      examples: [
        { ja: 'あの{人|ひと}は アレックスさんです。', meaning: { vi: 'Người kia là anh Alex.' } },
        { ja: '{私|わたし}は アレックスです。', meaning: { vi: 'Tôi là Alex.' } },
        { ja: 'ゆきちゃんは 9{歳|さい}です。', meaning: { vi: 'Bé Yuki 9 tuổi.' } }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { vi: 'Vị kia là ai?' },
      titleJa: 'あの{方|かた}は どなたですか',
      lines: [
        { ja: 'あの{方|かた}は ワンさんです。', meaning: { vi: 'Vị kia là anh Wang.' } },
        {
          ja: '{中|ちゅう}{国|ごく}から {来|き}ました。さくら{病|びょう}{院|いん}の {医|い}{者|しゃ}です。',
          meaning: { vi: 'Anh ấy đến từ Trung Quốc. Anh ấy là bác sĩ của bệnh viện Sakura.' }
        },
        {
          ja: 'ミラーさんは {医|い}{者|しゃ}じゃありません。{銀|ぎん}{行|こう}{員|いん}です。',
          meaning: { vi: 'Anh Miller không phải là bác sĩ. Anh ấy là nhân viên ngân hàng.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Anh Wang đến từ đâu?' },
          ja: 'ワンさんは どこから {来|き}ましたか。',
          choices: [
            { id: 'a', label: { vi: 'Nhật Bản' }, ja: '{日|に}{本|ほん}' },
            { id: 'b', label: { vi: 'Mỹ' }, ja: 'アメリカ' },
            { id: 'c', label: { vi: 'Trung Quốc' }, ja: '{中|ちゅう}{国|ごく}' },
            { id: 'd', label: { vi: 'Việt Nam' }, ja: 'ベトナム' }
          ],
          correctId: 'c'
        },
        {
          id: 'q2',
          question: { vi: 'Anh Miller làm nghề gì?' },
          ja: 'ミラーさんは （　　）です。',
          choices: [
            { id: 'a', label: { vi: 'Bác sĩ' }, ja: '{医|い}{者|しゃ}' },
            {
              id: 'b',
              label: { vi: 'Nhân viên ngân hàng' },
              ja: '{銀|ぎん}{行|こう}{員|いん}'
            },
            { id: 'c', label: { vi: 'Giáo viên' }, ja: '{先|せん}{生|せい}' },
            { id: 'd', label: { vi: 'Học sinh' }, ja: '{学|がく}{生|せい}' }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { vi: 'Anh Nam' },
      titleJa: 'ナムさん',
      lines: [
        {
          ja: 'ナムさんは ベトナムから {来|き}ました。',
          meaning: { vi: 'Anh Nam đến từ Việt Nam.' }
        },
        {
          ja: 'ナムさんは {先|せん}{生|せい}じゃありません。さくら{大|だい}{学|がく}の {学|がく}{生|せい}です。',
          meaning: {
            vi: 'Anh Nam không phải là giáo viên. Anh ấy là sinh viên trường đại học Sakura.'
          }
        },
        {
          ja: '{私|わたし}も さくら{大|だい}{学|がく}の {学|がく}{生|せい}です。',
          meaning: { vi: 'Tôi cũng là sinh viên trường đại học Sakura.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Anh Nam đến từ đâu?' },
          ja: 'ナムさんは どこから {来|き}ましたか。',
          choices: [
            { id: 'a', label: { vi: 'Việt Nam' }, ja: 'ベトナム' },
            { id: 'b', label: { vi: 'Brazil' }, ja: 'ブラジル' },
            { id: 'c', label: { vi: 'Nhật Bản' }, ja: '{日|に}{本|ほん}' },
            { id: 'd', label: { vi: 'Mỹ' }, ja: 'アメリカ' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Người nói là sinh viên của nơi nào?' },
          ja: '{私|わたし}は （　　）の {学|がく}{生|せい}です。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Công ty Sakura' },
              ja: 'さくら{商|しょう}{事|じ}'
            },
            { id: 'b', label: { vi: 'Bệnh viện' }, ja: '{病|びょう}{院|いん}' },
            {
              id: 'c',
              label: { vi: 'Điện Power' },
              ja: 'パワー{電|でん}{気|き}'
            },
            {
              id: 'd',
              label: { vi: 'Trường đại học Sakura' },
              ja: 'さくら{大|だい}{学|がく}'
            }
          ],
          correctId: 'd'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { vi: 'Giới thiệu Taro' },
      titleJa: 'たろう{君|くん}',
      lines: [
        { ja: 'こちらは たろう{君|くん}です。', meaning: { vi: 'Đây là cậu Taro.' } },
        { ja: 'たろう{君|くん}は 6{歳|さい}です。', meaning: { vi: 'Cậu Taro 6 tuổi.' } },
        {
          ja: 'ゆきちゃんは {日|に}{本|ほん}{人|じん}です。たろう{君|くん}も {日|に}{本|ほん}{人|じん}です。',
          meaning: { vi: 'Bé Yuki là người Nhật. Cậu Taro cũng là người Nhật.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người được giới thiệu là ai?' },
          ja: 'こちらは どなたですか。',
          choices: [
            { id: 'a', label: { vi: 'Yuki' }, ja: 'ゆき' },
            { id: 'b', label: { vi: 'Taro' }, ja: 'たろう' },
            { id: 'c', label: { vi: 'Maria' }, ja: 'マリア' },
            { id: 'd', label: { vi: 'Alex' }, ja: 'アレックス' }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { vi: 'Cậu Taro mấy tuổi?' },
          ja: 'たろう{君|くん}は {何|なん}{歳|さい}ですか。',
          choices: [
            { id: 'a', label: { vi: '6 tuổi' }, ja: '6{歳|さい}' },
            { id: 'b', label: { vi: '9 tuổi' }, ja: '9{歳|さい}' },
            { id: 'c', label: { vi: '8 tuổi' }, ja: '8{歳|さい}' },
            { id: 'd', label: { vi: '20 tuổi' }, ja: 'はたち' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Số đếm' },
      includeInQuiz: false,
      intro: {
        vi: 'Ghép từ hàng chục đến hàng đơn vị: 11 là 10, 1 (じゅういち), còn 25 là 2, 10, 5 (にじゅうご). Số 4, 7, 9 có nhiều cách đọc (4 đọc là よん, し hoặc よ), tùy từ đi sau: 4 tuổi là よんさい, 4 giờ là よじ.'
      },
      items: [
        {
          word: 'ゼロ',
          partOfSpeech: 'noun',
          meaning: { vi: 'zero - số 0 (cũng đọc れい)' }
        },
        { word: '{一|いち}', partOfSpeech: 'noun', meaning: { vi: '1' } },
        { word: '{二|に}', partOfSpeech: 'noun', meaning: { vi: '2' } },
        { word: '{三|さん}', partOfSpeech: 'noun', meaning: { vi: '3' } },
        {
          word: '{四|よん}',
          partOfSpeech: 'noun',
          meaning: { vi: '4 (cũng đọc し)' }
        },
        { word: '{五|ご}', partOfSpeech: 'noun', meaning: { vi: '5' } },
        { word: '{六|ろく}', partOfSpeech: 'noun', meaning: { vi: '6' } },
        {
          word: '{七|なな}',
          partOfSpeech: 'noun',
          meaning: { vi: '7 (cũng đọc しち)' }
        },
        { word: '{八|はち}', partOfSpeech: 'noun', meaning: { vi: '8' } },
        {
          word: '{九|きゅう}',
          partOfSpeech: 'noun',
          meaning: { vi: '9 (cũng đọc く)' }
        },
        { word: '{十|じゅう}', partOfSpeech: 'noun', meaning: { vi: '10' } },
        { word: '{二|に}{十|じゅう}', partOfSpeech: 'noun', meaning: { vi: '20' } },
        { word: '{二|に}{十|じゅう}{五|ご}', partOfSpeech: 'noun', meaning: { vi: '25' } }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tuổi' },
      includeInQuiz: false,
      intro: {
        vi: 'Số + {歳|さい}. Số 1, 8, 10 bị biến âm, còn 20 tuổi có từ riêng. Số lớn hơn cũng biến âm như vậy: 18 tuổi là じゅうはっさい, 21 tuổi là にじゅういっさい.'
      },
      items: [
        {
          word: '{一|いっ}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: '1 tuổi' }
        },
        {
          word: '{四|よん}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: '4 tuổi' }
        },
        {
          word: '{七|なな}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: '7 tuổi' }
        },
        {
          word: '{八|はっ}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: '8 tuổi' }
        },
        {
          word: '{九|きゅう}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: '9 tuổi' }
        },
        {
          word: '{十|じゅっ}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: '10 tuổi' }
        },
        {
          word: '{二十歳|はたち}',
          partOfSpeech: 'noun',
          meaning: { vi: '20 tuổi' }
        },
        {
          word: '{二|に}{十|じゅう}{五|ご}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { vi: '25 tuổi' }
        }
      ]
    },
    {
      kind: 'table',
      title: { vi: 'Nước, người & ngôn ngữ' },
      intro: { vi: 'Tên nước ({国|くに}), quốc tịch với 〜{人|じん} và ngôn ngữ với 〜{語|ご}.' },
      columns: {
        country: { vi: 'Nước (国)' },
        person: { vi: 'Người (人)' },
        language: { vi: 'Ngôn ngữ (語)' }
      },
      rows: [
        {
          country: { ja: 'アメリカ', meaning: { vi: 'Mỹ' } },
          person: {
            ja: 'アメリカ{人|じん}',

            speech: 'アメリカじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'イギリス', meaning: { vi: 'Anh' } },
          person: {
            ja: 'イギリス{人|じん}',

            speech: 'イギリスじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'イタリア', meaning: { vi: 'Ý' } },
          person: {
            ja: 'イタリア{人|じん}',

            speech: 'イタリアじん'
          },
          languages: [
            {
              ja: 'イタリア{語|ご}',

              meaning: { vi: 'tiếng Ý' },
              speech: 'イタリアご'
            }
          ]
        },
        {
          country: { ja: 'イラン', meaning: { vi: 'Iran' } },
          person: {
            ja: 'イラン{人|じん}',

            speech: 'イランじん'
          },
          languages: [
            {
              ja: 'ペルシア{語|ご}',

              meaning: { vi: 'tiếng Ba Tư' },
              speech: 'ペルシアご'
            }
          ]
        },
        {
          country: { ja: 'インド', meaning: { vi: 'Ấn Độ' } },
          person: {
            ja: 'インド{人|じん}',

            speech: 'インドじん'
          },
          languages: [
            {
              ja: 'ヒンディー{語|ご}',

              meaning: { vi: 'tiếng Hin-đi' },
              speech: 'ヒンディーご'
            }
          ]
        },
        {
          country: { ja: 'インドネシア', meaning: { vi: 'In-đô-nê-xi-a' } },
          person: {
            ja: 'インドネシア{人|じん}',

            speech: 'インドネシアじん'
          },
          languages: [
            {
              ja: 'インドネシア{語|ご}',

              meaning: { vi: 'tiếng In-đô-nê-xi-a' },
              speech: 'インドネシアご'
            }
          ]
        },
        {
          country: { ja: 'エジプト', meaning: { vi: 'Ai Cập' } },
          person: {
            ja: 'エジプト{人|じん}',

            speech: 'エジプトじん'
          },
          languages: [
            {
              ja: 'アラビア{語|ご}',

              meaning: { vi: 'tiếng Ả-rập' },
              speech: 'アラビアご'
            }
          ]
        },
        {
          country: { ja: 'オーストラリア', meaning: { vi: 'Úc' } },
          person: {
            ja: 'オーストラリア{人|じん}',

            speech: 'オーストラリアじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'カナダ', meaning: { vi: 'Canada' } },
          person: {
            ja: 'カナダ{人|じん}',

            speech: 'カナダじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { vi: 'tiếng Anh' },
              speech: 'えいご'
            },
            {
              ja: 'フランス{語|ご}',

              meaning: { vi: 'tiếng Pháp' },
              speech: 'フランスご'
            }
          ]
        },
        {
          country: {
            ja: '{韓|かん}{国|こく}',

            meaning: { vi: 'Hàn Quốc' },
            speech: 'かんこく'
          },
          person: {
            ja: '{韓|かん}{国|こく}{人|じん}',

            speech: 'かんこくじん'
          },
          languages: [
            {
              ja: '{韓|かん}{国|こく}{語|ご}',

              meaning: { vi: 'tiếng Hàn Quốc' },
              speech: 'かんこくご'
            }
          ]
        },
        {
          country: { ja: 'サウジアラビア', meaning: { vi: 'Ả-rập Xê-út' } },
          person: {
            ja: 'サウジアラビア{人|じん}',

            speech: 'サウジアラビアじん'
          },
          languages: [
            {
              ja: 'アラビア{語|ご}',

              meaning: { vi: 'tiếng Ả-rập' },
              speech: 'アラビアご'
            }
          ]
        },
        {
          country: { ja: 'シンガポール', meaning: { vi: 'Singapore' } },
          person: {
            ja: 'シンガポール{人|じん}',

            speech: 'シンガポールじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'スペイン', meaning: { vi: 'Tây Ban Nha' } },
          person: {
            ja: 'スペイン{人|じん}',

            speech: 'スペインじん'
          },
          languages: [
            {
              ja: 'スペイン{語|ご}',

              meaning: { vi: 'tiếng Tây Ban Nha' },
              speech: 'スペインご'
            }
          ]
        },
        {
          country: { ja: 'タイ', meaning: { vi: 'Thái Lan' } },
          person: { ja: 'タイ{人|じん}', speech: 'タイじん' },
          languages: [
            {
              ja: 'タイ{語|ご}',

              meaning: { vi: 'tiếng Thái' },
              speech: 'タイご'
            }
          ]
        },
        {
          country: {
            ja: '{中|ちゅう}{国|ごく}',

            meaning: { vi: 'Trung Quốc' },
            speech: 'ちゅうごく'
          },
          person: {
            ja: '{中|ちゅう}{国|ごく}{人|じん}',

            speech: 'ちゅうごくじん'
          },
          languages: [
            {
              ja: '{中|ちゅう}{国|ごく}{語|ご}',

              meaning: { vi: 'tiếng Trung Quốc' },
              speech: 'ちゅうごくご'
            }
          ]
        },
        {
          country: { ja: 'ドイツ', meaning: { vi: 'Đức' } },
          person: {
            ja: 'ドイツ{人|じん}',

            speech: 'ドイツじん'
          },
          languages: [
            {
              ja: 'ドイツ{語|ご}',

              meaning: { vi: 'tiếng Đức' },
              speech: 'ドイツご'
            }
          ]
        },
        {
          country: {
            ja: '{日|に}{本|ほん}',

            meaning: { vi: 'Nhật Bản' },
            speech: 'にほん'
          },
          person: {
            ja: '{日|に}{本|ほん}{人|じん}',

            speech: 'にほんじん'
          },
          languages: [
            {
              ja: '{日|に}{本|ほん}{語|ご}',

              meaning: { vi: 'tiếng Nhật' },
              speech: 'にほんご'
            }
          ]
        },
        {
          country: { ja: 'フランス', meaning: { vi: 'Pháp' } },
          person: {
            ja: 'フランス{人|じん}',

            speech: 'フランスじん'
          },
          languages: [
            {
              ja: 'フランス{語|ご}',

              meaning: { vi: 'tiếng Pháp' },
              speech: 'フランスご'
            }
          ]
        },
        {
          country: { ja: 'フィリピン', meaning: { vi: 'Philippine' } },
          person: {
            ja: 'フィリピン{人|じん}',

            speech: 'フィリピンじん'
          },
          languages: [
            {
              ja: 'フィリピノ{語|ご}',

              meaning: { vi: 'tiếng Filipino' },
              speech: 'フィリピノご'
            }
          ]
        },
        {
          country: { ja: 'ブラジル', meaning: { vi: 'Brazil' } },
          person: {
            ja: 'ブラジル{人|じん}',

            speech: 'ブラジルじん'
          },
          languages: [
            {
              ja: 'ポルトガル{語|ご}',

              meaning: { vi: 'tiếng Bồ Đào Nha' },
              speech: 'ポルトガルご'
            }
          ]
        },
        {
          country: { ja: 'ベトナム', meaning: { vi: 'Việt Nam' } },
          person: {
            ja: 'ベトナム{人|じん}',

            speech: 'ベトナムじん'
          },
          languages: [
            {
              ja: 'ベトナム{語|ご}',

              meaning: { vi: 'tiếng Việt' },
              speech: 'ベトナムご'
            }
          ]
        },
        {
          country: { ja: 'マレーシア', meaning: { vi: 'Malaysia' } },
          person: {
            ja: 'マレーシア{人|じん}',

            speech: 'マレーシアじん'
          },
          languages: [
            {
              ja: 'マレーシア{語|ご}',

              meaning: { vi: 'tiếng Mã Lai' },
              speech: 'マレーシアご'
            }
          ]
        },
        {
          country: { ja: 'メキシコ', meaning: { vi: 'Mexico' } },
          person: {
            ja: 'メキシコ{人|じん}',

            speech: 'メキシコじん'
          },
          languages: [
            {
              ja: 'スペイン{語|ご}',

              meaning: { vi: 'tiếng Tây Ban Nha' },
              speech: 'スペインご'
            }
          ]
        },
        {
          country: { ja: 'ロシア', meaning: { vi: 'Nga' } },
          person: {
            ja: 'ロシア{人|じん}',

            speech: 'ロシアじん'
          },
          languages: [
            {
              ja: 'ロシア{語|ご}',

              meaning: { vi: 'tiếng Nga' },
              speech: 'ロシアご'
            }
          ]
        }
      ]
    },

    {
      kind: 'vocab',
      title: { vi: 'Nghề nghiệp khác' },
      items: [
        {
          word: '{公|こう}{務|む}{員|いん}',
          partOfSpeech: 'noun',

          meaning: { vi: 'công chức' }
        },
        {
          word: '{弁|べん}{護|ご}{士|し}',
          partOfSpeech: 'noun',

          meaning: { vi: 'luật sư' }
        },
        {
          word: '{看|かん}{護|ご}{師|し}',
          partOfSpeech: 'noun',

          meaning: { vi: 'y tá' }
        },
        {
          word: '{主|しゅ}{婦|ふ}',
          partOfSpeech: 'noun',

          meaning: { vi: 'người nội trợ (nữ)' }
        },
        {
          word: '{警|けい}{察|さつ}{官|かん}',
          partOfSpeech: 'noun',

          meaning: { vi: 'cảnh sát (người)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      intro: { vi: 'Công ty và trường đại học giả định xuất hiện trong các ví dụ.' },
      items: [
        {
          word: 'IMC',
          partOfSpeech: 'noun',
          meaning: { vi: 'IMC (công ty giả định)' }
        },
        {
          word: 'さくら{商|しょう}{事|じ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Thương mại Sakura (công ty giả định)' }
        },
        {
          word: 'さくら{電|でん}{気|き}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Điện Sakura (công ty giả định)' }
        },
        {
          word: 'パワー{電|でん}{気|き}',
          partOfSpeech: 'noun',

          meaning: { vi: 'Điện Power (công ty giả định)' }
        },
        {
          word: 'さくら{大|だい}{学|がく}',
          partOfSpeech: 'noun',

          meaning: { vi: 'Đại học Sakura (giả định)' }
        }
      ]
    }
  ]
};
