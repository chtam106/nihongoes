import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 1 (Introductions (は, です, も, の)). */
export const n5Lesson1: Lesson = {
  id: 'lesson-1',
  number: 1,
  title: {
    en: 'I am Tanaka',
    vi: 'Tôi là Tanaka'
  },
  focus: {
    en: 'Introduce yourself and others: state nationality, job, and affiliation with は, です, も, and の.',
    vi: 'Giới thiệu bản thân và người khác: nói quốc tịch, nghề nghiệp và nơi trực thuộc với は, です, も và の.'
  },
  vocab: [
    {
      word: '{私|わたし}',
      partOfSpeech: 'pronoun',

      meaning: { en: 'I, me', vi: 'tôi' }
    },
    {
      word: '{私|わたし}たち',
      partOfSpeech: 'pronoun',

      meaning: { en: 'we, us', vi: 'chúng tôi, chúng ta' }
    },
    {
      word: 'あなた',
      partOfSpeech: 'pronoun',
      meaning: { en: 'you', vi: 'bạn, anh/chị' }
    },
    {
      word: 'あの{人|ひと}',
      partOfSpeech: 'noun',

      meaning: { en: 'that person, he/she', vi: 'người kia, người đó' }
    },
    {
      word: 'あの{方|かた}',
      partOfSpeech: 'noun',

      meaning: { en: 'that person (polite)', vi: 'vị kia (lịch sự)' }
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',

      meaning: { en: 'everyone, all of you', vi: 'mọi người, các bạn' }
    },
    {
      word: '〜さん',
      partOfSpeech: 'suffix',
      speech: 'さん',
      meaning: { en: 'Mr./Ms. (polite suffix)', vi: 'anh/chị/ông/bà (hậu tố lịch sự)' }
    },
    {
      word: '〜ちゃん',
      partOfSpeech: 'suffix',
      speech: 'ちゃん',
      meaning: {
        en: '~chan (affectionate suffix, especially for little girls)',
        vi: 'bé ~ (hậu tố thân mật, nhất là với bé gái)'
      }
    },
    {
      word: '〜{君|くん}',
      partOfSpeech: 'suffix',
      speech: 'くん',

      meaning: {
        en: '~kun (familiar suffix, especially for boys)',
        vi: 'em ~, cậu ~ (hậu tố thân mật, nhất là với bé trai)'
      }
    },
    {
      word: '〜{人|じん}',
      partOfSpeech: 'suffix',
      speech: 'じん',

      meaning: { en: '~ people (nationality suffix)', vi: 'người ~ (hậu tố quốc tịch)' }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',

      meaning: {
        en: 'teacher (respectful, not about yourself)',
        vi: 'thầy, cô, giáo viên (cách gọi kính trọng, không nói về mình)'
      }
    },
    {
      word: '{教|きょう}{師|し}',
      partOfSpeech: 'noun',

      meaning: {
        en: 'teacher (the job, used about yourself)',
        vi: 'giáo viên (tên nghề, dùng khi nói nghề của mình)'
      }
    },
    {
      word: '{学|がく}{生|せい}',
      partOfSpeech: 'noun',

      meaning: {
        en: 'student (not for young schoolchildren)',
        vi: 'sinh viên, học sinh (không dùng cho trẻ tiểu học)'
      }
    },
    {
      word: '{会|かい}{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: { en: 'company employee', vi: 'nhân viên công ty' }
    },
    {
      word: '{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: { en: 'employee (of ~ company)', vi: 'nhân viên (của một công ty nêu tên)' }
    },
    {
      word: '{銀|ぎん}{行|こう}{員|いん}',
      partOfSpeech: 'noun',

      meaning: { en: 'bank employee', vi: 'nhân viên ngân hàng' }
    },
    {
      word: '{医|い}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: { en: 'doctor', vi: 'bác sĩ' }
    },
    {
      word: '{研|けん}{究|きゅう}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: { en: 'researcher', vi: 'nhà nghiên cứu' }
    },
    {
      word: 'エンジニア',
      partOfSpeech: 'noun',
      meaning: { en: 'engineer', vi: 'engineer - kỹ sư' }
    },
    {
      word: '{大|だい}{学|がく}',
      partOfSpeech: 'noun',

      meaning: { en: 'university', vi: 'trường đại học' }
    },
    {
      word: '{病|びょう}{院|いん}',
      partOfSpeech: 'noun',

      meaning: { en: 'hospital', vi: 'bệnh viện' }
    },
    { word: 'だれ', partOfSpeech: 'pronoun', meaning: { en: 'who', vi: 'ai' } },
    {
      word: 'どなた',
      partOfSpeech: 'pronoun',
      meaning: { en: 'who (polite)', vi: 'vị nào (lịch sự)' }
    },
    {
      word: '〜{歳|さい}',
      partOfSpeech: 'suffix',
      speech: 'さい',

      meaning: { en: '~ years old', vi: '~ tuổi' }
    },
    {
      word: '{何|なん}{歳|さい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective' },

      meaning: { en: 'how old (plain)', vi: 'mấy tuổi (thường)' }
    },
    {
      word: 'おいくつ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'noun' },
      meaning: { en: 'how old (polite)', vi: 'bao nhiêu tuổi (lịch sự)' }
    },
    {
      word: 'はい',
      partOfSpeech: 'interjection',
      meaning: { en: 'yes', vi: 'vâng, đúng' }
    },
    {
      word: 'いいえ',
      partOfSpeech: 'interjection',
      meaning: { en: 'no', vi: 'không, không phải' }
    }
  ],
  phrases: [
    {
      word: 'はじめまして。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'How do you do? (first meeting)',
        vi: 'Rất hân hạnh được gặp bạn. (lần đầu gặp)'
      }
    },
    {
      word: 'どうぞ よろしく おねがいします。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Nice to meet you; I look forward to your kindness.',
        vi: 'Rất mong được giúp đỡ.'
      }
    },
    {
      word: 'お{名|な}{前|まえ}は{何|なん}ですか。',
      reading: 'おなまえは なんですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What is your name?', vi: 'Bạn tên là gì?' }
    },
    {
      word: '{失|しつ}{礼|れい}ですが。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Excuse me, but... (polite lead-in)',
        vi: 'Xin lỗi, cho hỏi... (mở đầu lịch sự)'
      }
    },
    {
      word: 'どこから きましたか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Where are you from?', vi: 'Bạn đến từ đâu?' }
    },
    {
      word: 'アメリカから きました。',
      partOfSpeech: 'expression',
      meaning: { en: 'I came from America.', vi: 'Tôi đến từ Mỹ.' }
    },
    {
      word: 'こちらは アレックスさんです。',
      partOfSpeech: 'expression',
      meaning: { en: 'This is Alex.', vi: 'Đây là anh Alex.' }
    }
  ],
  conversation: [
    {
      id: 'conv-1',
      title: { en: 'First meeting', vi: 'Lần đầu gặp mặt' },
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
          meaning: {
            en: 'Nice to meet you. I am Alex Rivera.',
            vi: 'Rất vui được gặp. Tôi là Alex Rivera.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'アメリカから {来|き}ました。',
          meaning: { en: 'I came from America.', vi: 'Tôi đến từ Mỹ.' }
        },
        {
          speakerId: 'alex',
          ja: 'さくら{商|しょう}{事|じ}の {社|しゃ}{員|いん}です。どうぞ よろしく お{願|ねが}いします。',
          meaning: {
            en: 'I am an employee at Sakura Trading. Pleased to meet you.',
            vi: 'Tôi là nhân viên công ty Sakura. Rất mong được giúp đỡ.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'はじめまして。やまだです。{日|に}{本|ほん}{語|ご}の {教|きょう}{師|し}です。どうぞ よろしく お{願|ねが}いします。',
          meaning: {
            en: 'How do you do? I am Yamada. I teach Japanese. Nice to meet you.',
            vi: 'Rất vui được gặp. Tôi là Yamada. Tôi là giáo viên tiếng Nhật. Rất mong được giúp đỡ.'
          }
        }
      ]
    },
    {
      id: 'conv-2',
      title: { en: 'At the office', vi: 'Tại văn phòng' },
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
          meaning: {
            en: 'Excuse me, but what is your name?',
            vi: 'Xin lỗi, cho hỏi bạn tên là gì?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'マリア・コスタです。ブラジルから {来|き}ました。',
          meaning: {
            en: 'I am Maria Costa. I came from Brazil.',
            vi: 'Tôi là Maria Costa. Tôi đến từ Brazil.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'マリアさんも {会|かい}{社|しゃ}{員|いん}ですか。',
          meaning: {
            en: 'Are you a company employee too, Maria?',
            vi: 'Chị Maria cũng là nhân viên công ty phải không?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'はい、さくら{商|しょう}{事|じ}の {社|しゃ}{員|いん}です。',
          meaning: {
            en: 'Yes, I am an employee at Sakura Trading.',
            vi: 'Vâng, tôi là nhân viên công ty Sakura.'
          }
        },
        {
          speakerId: 'alex',
          ja: '{私|わたし}も さくら{商|しょう}{事|じ}の {社|しゃ}{員|いん}です。',
          meaning: {
            en: 'I work for Sakura Trading too.',
            vi: 'Tôi cũng là nhân viên công ty Sakura.'
          }
        }
      ]
    },
    {
      id: 'conv-3',
      title: { en: 'Introducing Yuki', vi: 'Giới thiệu Yuki' },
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
          meaning: { en: 'This is Yuki.', vi: 'Đây là bé Yuki.' }
        },
        {
          speakerId: 'alex',
          ja: 'ゆきちゃんは {何|なん}{歳|さい}ですか。',
          meaning: { en: 'How old is Yuki?', vi: 'Bé Yuki bao nhiêu tuổi?' }
        },
        {
          speakerId: 'maria',
          ja: '9{歳|さい}です。',
          meaning: { en: 'She is nine years old.', vi: 'Bé 9 tuổi.' }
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
          meaning: { en: 'Mr. Tanaka is a teacher.', vi: 'Anh Tanaka là giáo viên.' }
        }
      ],
      highlights: ['は', 'です'],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'は',
          after: ' {学|がく}{生|せい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { en: 'I am a student.', vi: 'Tôi là sinh viên.' }
        },
        {
          before: 'ワンさん',
          answer: 'は',
          after: ' {医|い}{者|しゃ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { en: 'Mr. Wang is a doctor.', vi: 'Anh Wang là bác sĩ.' }
        },
        {
          before: '{山|やま}{田|だ}さん',
          answer: 'は',
          after: ' {銀|ぎん}{行|こう}{員|いん}です。',
          distractors: ['も', 'の', 'と'],
          meaning: {
            en: 'Mr. Yamada is a bank employee.',
            vi: 'Anh Yamada là nhân viên ngân hàng.'
          }
        }
      ],
      title: {
        en: 'N1 is N2 (statement with です)',
        vi: 'N1 là N2 (câu khẳng định với です)'
      },
      explanation: {
        en: 'は (read "wa") marks the topic; です ends a polite statement and works like "is/am/are".',
        vi: 'は (đọc là "wa") đánh dấu chủ đề. です kết thúc câu lịch sự, tương đương "là".'
      },
      examples: [
        {
          ja: '{私|わたし}は {学|がく}{生|せい}です。',
          meaning: { en: 'I am a student.', vi: 'Tôi là học sinh.' }
        },
        {
          ja: 'アレックスさんは {会|かい}{社|しゃ}{員|いん}です。',
          meaning: {
            en: 'Alex is a company employee.',
            vi: 'Anh Alex là nhân viên công ty.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {医|い}{者|しゃ}じゃ ありません。',
          meaning: { en: 'I am not a doctor.', vi: 'Tôi không phải là bác sĩ.' }
        }
      ],
      highlights: ['は', 'じゃありません'],
      clozes: [
        {
          before: '{私|わたし}は {会|かい}{社|しゃ}{員|いん}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'じゃありませんでした'],
          meaning: {
            en: 'I am not a company employee.',
            vi: 'Tôi không phải là nhân viên công ty.'
          }
        },
        {
          before: 'ワンさんは {学|がく}{生|せい}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'ですか', 'じゃありませんでした'],
          meaning: { en: 'Mr. Wang is not a student.', vi: 'Anh Wang không phải là sinh viên.' }
        },
        {
          before: 'あの{人|ひと}は {医|い}{者|しゃ}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'ですか'],
          meaning: { en: 'That person is not a doctor.', vi: 'Người kia không phải là bác sĩ.' }
        }
      ],
      title: { en: 'N1 is not N2 (negative)', vi: 'N1 không phải là N2 (phủ định)' },
      explanation: {
        en: 'Replace です with じゃありません (or the more formal ではありません) to make it negative. The は in ではありません is read "wa".',
        vi: 'Thay です bằng じゃありません (hoặc ではありません trang trọng hơn) để phủ định. は trong ではありません đọc là "wa".'
      },
      examples: [
        {
          ja: '{私|わたし}は {会|かい}{社|しゃ}{員|いん}じゃありません。',
          meaning: {
            en: 'I am not a company employee.',
            vi: 'Tôi không phải là nhân viên công ty.'
          }
        },
        {
          ja: 'アレックスさんは {医|い}{者|しゃ}じゃありません。',
          meaning: { en: 'Alex is not a doctor.', vi: 'Anh Alex không phải là bác sĩ.' }
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      flashcardSentences: [
        {
          ja: 'マリアさんは {学|がく}{生|せい}ですか。',
          meaning: { en: 'Is Maria a student?', vi: 'Chị Maria có phải là sinh viên không?' }
        },
        {
          ja: 'はい、{学|がく}{生|せい}です。',
          meaning: {
            en: "Yes, I'm a student.",
            vi: 'Vâng, tôi là sinh viên.'
          }
        },
        {
          ja: 'いいえ、{学|がく}{生|せい}じゃ ありません。',
          meaning: {
            en: "No, I'm not a student.",
            vi: 'Không, tôi không phải là sinh viên.'
          }
        }
      ],
      highlights: ['は', 'です', 'か'],
      clozes: [
        {
          before: 'あなたは {学|がく}{生|せい}',
          answer: 'ですか',
          after: '。',
          distractors: ['です', 'じゃありません', 'でした'],
          meaning: { en: 'Are you a student?', vi: 'Bạn là sinh viên phải không?' }
        },
        {
          before: 'あの{人|ひと}は {先|せん}{生|せい}',
          answer: 'ですか',
          after: '。',
          distractors: ['です', 'じゃありません', 'でしたか'],
          meaning: { en: 'Is that person a teacher?', vi: 'Người kia là giáo viên phải không?' }
        },
        {
          before: 'ワンさんは エンジニア',
          answer: 'ですか',
          after: '。',
          distractors: ['です', 'じゃありません', 'でしたか'],
          meaning: { en: 'Is Mr. Wang an engineer?', vi: 'Anh Wang là kỹ sư phải không?' }
        }
      ],
      title: {
        en: 'Yes/no question with か',
        vi: 'Câu hỏi có/không với か'
      },
      explanation: {
        en: 'Add か to the end to make a yes/no question. No question mark is needed in Japanese. Raise your voice at the end. A short question can stop at は: お{名|な}{前|まえ}は？ (your name?).',
        vi: 'Thêm か vào cuối câu để tạo câu hỏi có/không. Tiếng Nhật không cần dấu chấm hỏi. Đọc lên giọng ở cuối câu. Câu hỏi ngắn có thể dừng ở は: お{名|な}{前|まえ}は？ (tên bạn là...?).'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer はい、そうです ("yes, that\'s right") or いいえ、ちがいます ("no, that\'s wrong"); you can also answer with the full sentence - affirmative (はい、～です) or negative (いいえ、～じゃありません).',
          vi: 'Trả lời はい、そうです ("vâng, đúng vậy") hoặc いいえ、ちがいます ("không, không phải"). Cũng có thể trả lời bằng cả câu - khẳng định (はい、～です) hoặc phủ định (いいえ、～じゃありません).'
        },
        examples: [
          {
            ja: 'あなたは {学|がく}{生|せい}ですか。',
            meaning: { en: 'Are you a student?', vi: 'Bạn là học sinh phải không?' },

            dialogueGroup: 'qa-1-3-1'
          },
          {
            ja: 'はい、{学|がく}{生|せい}です。',
            meaning: { en: "Yes, I'm a student.", vi: 'Vâng, tôi là học sinh.' },

            dialogueGroup: 'qa-1-3-1'
          },
          {
            ja: 'あの{人|ひと}は {先|せん}{生|せい}ですか。',
            meaning: { en: 'Is that person a teacher?', vi: 'Người kia là giáo viên phải không?' },

            dialogueGroup: 'qa-1-3-2'
          },
          {
            ja: 'いいえ、{違|ちが}います。',
            meaning: { en: "No, that's wrong.", vi: 'Không, không phải.' },

            dialogueGroup: 'qa-1-3-2'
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
          meaning: { en: 'I am a company employee too.', vi: 'Tôi cũng là nhân viên công ty.' }
        }
      ],
      highlights: ['も'],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'も',
          after: ' {学|がく}{生|せい}です。',
          distractors: ['は', 'の', 'と'],
          meaning: { en: 'I am a student too.', vi: 'Tôi cũng là sinh viên.' }
        },
        {
          before: 'アレックスさん',
          answer: 'も',
          after: ' {会|かい}{社|しゃ}{員|いん}です。',
          distractors: ['は', 'の', 'と'],
          meaning: {
            en: 'Alex is a company employee too.',
            vi: 'Anh Alex cũng là nhân viên công ty.'
          }
        },
        {
          before: 'ワンさん',
          answer: 'も',
          after: ' {医|い}{者|しゃ}じゃありません。',
          distractors: ['は', 'の', 'と'],
          meaning: {
            en: 'Mr. Wang is not a doctor either.',
            vi: 'Anh Wang cũng không phải là bác sĩ.'
          }
        }
      ],
      title: { en: 'も (also, too)', vi: 'も (cũng)' },
      explanation: {
        en: 'も replaces は to say the same thing is also true for another topic ("...too"). When the answer to a question with も is no, go back to は: いいえ、マリアさんは {学|がく}{生|せい}じゃありません.',
        vi: 'も thay cho は để nói điều đó cũng đúng với một chủ đề khác ("... cũng ..."). Khi trả lời "không" cho câu hỏi có も thì quay về は: いいえ、マリアさんは {学|がく}{生|せい}じゃありません.'
      },
      examples: [
        {
          ja: 'アレックスさんも {会|かい}{社|しゃ}{員|いん}です。',
          meaning: {
            en: 'Alex is a company employee too.',
            vi: 'Anh Alex cũng là nhân viên công ty.'
          }
        },
        {
          ja: '{私|わたし}も {学|がく}{生|せい}です。',
          meaning: { en: 'I am a student too.', vi: 'Tôi cũng là học sinh.' }
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'ミラーさんは さくら{銀|ぎん}{行|こう}の {社|しゃ}{員|いん}です。',
          meaning: {
            en: 'Mr. Miller works for Sakura Bank.',
            vi: 'Anh Miller là nhân viên của ngân hàng Sakura.'
          }
        }
      ],
      highlights: ['の'],
      clozes: [
        {
          before: '{私|わたし}は さくら{大|だい}{学|がく}',
          answer: 'の',
          after: ' {学|がく}{生|せい}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            en: 'I am a student at Sakura University.',
            vi: 'Tôi là sinh viên trường đại học Sakura.'
          }
        },
        {
          before: 'ワンさんは さくら{病|びょう}{院|いん}',
          answer: 'の',
          after: ' {医|い}{者|しゃ}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            en: 'Mr. Wang is a doctor at Sakura Hospital.',
            vi: 'Anh Wang là bác sĩ của bệnh viện Sakura.'
          }
        },
        {
          before: 'ミラーさんは IMC',
          answer: 'の',
          after: ' {社|しゃ}{員|いん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            en: 'Mr. Miller is an IMC employee.',
            vi: 'Anh Miller là nhân viên của công ty IMC.'
          }
        }
      ],
      excludeHighlights: ['この', 'その', 'あの', 'どの'],
      title: { en: 'の (affiliation / belonging)', vi: 'の (nơi trực thuộc / thuộc về)' },
      explanation: {
        en: 'の links two nouns, and the main noun comes last. Here the first noun (company, school, country) tells which group the second belongs to. It can also be the subject taught: {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい} (a teacher of Japanese). For an employee of a named company use {社|しゃ}{員|いん} (IMCの {社|しゃ}{員|いん}). {会|かい}{社|しゃ}{員|いん} only names the job, with no company.',
        vi: 'の nối hai danh từ, danh từ chính đứng sau. Ở đây danh từ đầu (công ty, trường, quốc gia) cho biết danh từ sau thuộc nhóm nào. Danh từ đầu cũng có thể là môn dạy: {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい} (giáo viên tiếng Nhật). Nhân viên của một công ty nêu tên thì dùng {社|しゃ}{員|いん} (IMCの {社|しゃ}{員|いん}). {会|かい}{社|しゃ}{員|いん} chỉ nói về nghề, không nêu công ty.'
      },
      examples: [
        {
          ja: '{私|わたし}は さくら{大|だい}{学|がく}の {学|がく}{生|せい}です。',
          meaning: {
            en: 'I am a student at Sakura University.',
            vi: 'Tôi là sinh viên trường đại học Sakura.'
          }
        },
        {
          ja: 'あの{人|ひと}は {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}です。',
          meaning: {
            en: 'That person is a Japanese teacher.',
            vi: 'Người kia là giáo viên tiếng Nhật.'
          }
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      flashcardSentences: [
        {
          ja: 'あの {学|がく}{生|せい}は だれですか。',
          meaning: {
            en: 'Who is that student? (plain question, not the respectful word)',
            vi: 'Sinh viên kia là ai? (hỏi bình thường, không phải cách hỏi kính trọng)'
          }
        },
        {
          ja: 'あの {方|かた}は どなたですか。',
          meaning: {
            en: 'Who is that person? (respectful)',
            vi: 'Vị kia là ai ạ? (hỏi kính trọng)'
          }
        },
        {
          ja: 'あの {人|ひと}は ミラーさんです。',
          meaning: {
            en: 'That person is Mr. Miller.',
            vi: 'Người kia là anh Miller.'
          }
        }
      ],
      highlights: ['は', 'だれ', 'どなた', 'です', 'か'],
      clozes: [
        {
          before: 'あの{人|ひと}は ',
          answer: 'だれ',
          after: 'ですか。',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { en: 'Who is that person?', vi: 'Người kia là ai?' }
        },
        {
          before: 'あの{方|かた}は ',
          answer: 'どなた',
          after: 'ですか。',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { en: 'Who is that person? (polite)', vi: 'Vị kia là ai ạ? (hỏi lịch sự)' }
        },
        {
          before: 'IMCの {社|しゃ}{員|いん}は ',
          answer: 'だれ',
          after: 'ですか。',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { en: 'Who is the IMC employee?', vi: 'Nhân viên của công ty IMC là ai?' }
        }
      ],
      excludeHighlights: ['あの方'],
      title: { en: 'Asking who (だれ / どなた)', vi: 'Hỏi "ai" (だれ / どなた)' },
      explanation: {
        en: 'Ask who someone is with だれ. どなた is the polite version, used with あの{方|かた}.',
        vi: 'Dùng だれ để hỏi người đó là ai. どなた là cách nói lịch sự, dùng với あの{方|かた}.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Answer by naming the person or their role with N1 は N2 です.',
          vi: 'Trả lời bằng N1 は N2 です, nêu tên hoặc vai trò của người đó.'
        },
        examples: [
          {
            ja: 'あの{人|ひと}は だれですか。',
            meaning: { en: 'Who is that person?', vi: 'Người kia là ai?' },

            dialogueGroup: 'qa-1-6-1'
          },
          {
            ja: 'あの{人|ひと}は アレックスさんです。',
            meaning: { en: 'That person is Alex.', vi: 'Người kia là anh Alex.' },

            dialogueGroup: 'qa-1-6-1'
          },
          {
            ja: 'あの{方|かた}は どなたですか。',
            meaning: { en: 'Who is that person? (polite)', vi: 'Vị kia là ai? (lịch sự)' },

            dialogueGroup: 'qa-1-6-2'
          },
          {
            ja: 'あの{方|かた}は やまだ{先|せん}{生|せい}です。',
            meaning: { en: 'That person is Professor Yamada.', vi: 'Vị kia là thầy Yamada.' },

            dialogueGroup: 'qa-1-6-2'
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
            en: 'How old is Mr. Tanaka? (direct question, not the respectful way)',
            vi: 'Anh Tanaka bao nhiêu tuổi? (hỏi thẳng tuổi, không phải cách hỏi kính trọng)'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんは おいくつですか。',
          meaning: {
            en: 'How old is Mr. Yamada? (polite, respectful)',
            vi: 'Anh Yamada bao nhiêu tuổi ạ? (hỏi lịch sự, kính trọng)'
          }
        },
        {
          ja: '26{歳|さい}です。',
          meaning: {
            en: "I'm 26.",
            vi: 'Tôi 26 tuổi.'
          }
        },
        {
          ja: 'はたちです。',
          meaning: {
            en: "I'm 20.",
            vi: 'Tôi 20 tuổi.'
          }
        }
      ],

      highlights: ['は', '何', '歳', 'おいくつ', 'です', 'か'],
      clozes: [
        {
          before: 'ゆきちゃんは ',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { en: 'How old is Yuki?', vi: 'Bé Yuki mấy tuổi?' }
        },
        {
          before: '{山|やま}{田|だ}さんは ',
          answer: 'おいくつ',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: {
            en: 'How old is Mr. Yamada? (polite)',
            vi: 'Anh Yamada bao nhiêu tuổi ạ? (hỏi lịch sự)'
          }
        },
        {
          before: 'たろう{君|くん}は ',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか。',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { en: 'How old is Taro?', vi: 'Bé Taro mấy tuổi?' }
        }
      ],
      title: {
        en: 'Asking age ({何|なん}{歳|さい} / おいくつ)',
        vi: 'Hỏi tuổi ({何|なん}{歳|さい} / おいくつ)'
      },

      explanation: {
        en: 'Ask age with {何|なん}{歳|さい}. おいくつ is the polite version.',
        vi: 'Dùng {何|なん}{歳|さい} để hỏi tuổi. おいくつ là cách nói lịch sự.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Answer with a number + {歳|さい}; 20 years old is the special reading はたち.',
          vi: 'Trả lời bằng số + {歳|さい}. 20 tuổi đọc đặc biệt là はたち.'
        },

        examples: [
          {
            ja: 'アレックスさんは {何|なん}{歳|さい}ですか。',
            meaning: { en: 'How old is Alex?', vi: 'Anh Alex bao nhiêu tuổi?' },

            dialogueGroup: 'qa-1-7-1'
          },
          {
            ja: '26{歳|さい}です。',
            meaning: { en: 'He is 26 years old.', vi: 'Anh ấy 26 tuổi.' },

            dialogueGroup: 'qa-1-7-1'
          },
          {
            ja: 'おいくつですか。',
            meaning: { en: 'How old are you? (polite)', vi: 'Anh/chị bao nhiêu tuổi? (lịch sự)' },
            dialogueGroup: 'qa-1-7-2'
          },
          {
            ja: 'はたちです。',
            meaning: {
              en: "I'm 20 years old. (special reading)",
              vi: 'Tôi 20 tuổi. (cách đọc đặc biệt)'
            },
            dialogueGroup: 'qa-1-7-2'
          }
        ],
        highlights: ['歳', 'です'],
        excludeHighlights: ['はたち']
      }
    },
    {
      pattern: '〜さん',
      flashcardSentences: [
        {
          ja: 'こちらは {山|やま}{田|だ}さんです。',
          meaning: { en: 'This is Mr. Yamada.', vi: 'Đây là anh Yamada.' }
        }
      ],
      highlights: ['さん'],
      clozes: [
        {
          before: 'あの{人|ひと}は アレックス',
          answer: 'さん',
          after: 'です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { en: 'That person is Mr. Alex.', vi: 'Người kia là anh Alex.' }
        },
        {
          before: '{山|やま}{田|だ}',
          answer: 'さん',
          after: 'は {先|せん}{生|せい}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { en: 'Mr. Yamada is a teacher.', vi: 'Anh Yamada là giáo viên.' }
        },
        {
          before: 'ミラー',
          answer: 'さん',
          after: 'は アメリカ{人|じん}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { en: 'Mr. Miller is American.', vi: 'Anh Miller là người Mỹ.' }
        }
      ],
      title: { en: 'Polite name suffix さん', vi: 'Hậu tố lịch sự さん' },
      explanation: {
        en: "Add さん after the other person's name. Do not add it to your own name. For a small child, use ちゃん instead. Once you know the name, say that name plus さん, not あなた. あなた is mostly used between husband and wife or lovers, and can sound rude to others.",
        vi: 'Thêm さん sau tên người khác. Không thêm vào tên của chính mình. Với trẻ nhỏ thì dùng ちゃん. Khi đã biết tên, gọi bằng tên + さん, không dùng あなた. あなた chủ yếu dùng giữa vợ chồng, người yêu, nói với người khác dễ gây ấn tượng không tốt.'
      },
      examples: [
        {
          ja: 'あの{人|ひと}は アレックスさんです。',
          meaning: { en: 'That person is Alex.', vi: 'Người kia là anh Alex.' }
        },
        {
          ja: '{私|わたし}は アレックスです。',
          meaning: { en: 'I am Alex.', vi: 'Tôi là Alex.' }
        },
        {
          ja: 'ゆきちゃんは 9{歳|さい}です。',
          meaning: { en: 'Yuki is 9 years old.', vi: 'Bé Yuki 9 tuổi.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { en: 'Who is that person?', vi: 'Vị kia là ai?' },
      titleJa: 'あの{方|かた}は どなたですか',
      lines: [
        {
          ja: 'あの{方|かた}は ワンさんです。',
          meaning: { en: 'That person is Mr. Wang.', vi: 'Vị kia là anh Wang.' }
        },
        {
          ja: '{中|ちゅう}{国|ごく}から {来|き}ました。さくら{病|びょう}{院|いん}の {医|い}{者|しゃ}です。',
          meaning: {
            en: 'He came from China. He is a doctor at Sakura Hospital.',
            vi: 'Anh ấy đến từ Trung Quốc. Anh ấy là bác sĩ của bệnh viện Sakura.'
          }
        },
        {
          ja: 'ミラーさんは {医|い}{者|しゃ}じゃありません。{銀|ぎん}{行|こう}{員|いん}です。',
          meaning: {
            en: 'Mr. Miller is not a doctor. He is a bank employee.',
            vi: 'Anh Miller không phải là bác sĩ. Anh ấy là nhân viên ngân hàng.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where did Mr. Wang come from?', vi: 'Anh Wang đến từ đâu?' },
          ja: 'ワンさんは どこから {来|き}ましたか。',
          choices: [
            { id: 'a', label: { en: 'Japan', vi: 'Nhật Bản' }, ja: '{日|に}{本|ほん}' },
            { id: 'b', label: { en: 'America', vi: 'Mỹ' }, ja: 'アメリカ' },
            { id: 'c', label: { en: 'China', vi: 'Trung Quốc' }, ja: '{中|ちゅう}{国|ごく}' },
            { id: 'd', label: { en: 'Vietnam', vi: 'Việt Nam' }, ja: 'ベトナム' }
          ],
          correctId: 'c'
        },
        {
          id: 'q2',
          question: { en: "What is Mr. Miller's job?", vi: 'Anh Miller làm nghề gì?' },
          ja: 'ミラーさんは （　　）です。',
          choices: [
            { id: 'a', label: { en: 'Doctor', vi: 'Bác sĩ' }, ja: '{医|い}{者|しゃ}' },
            {
              id: 'b',
              label: { en: 'Bank employee', vi: 'Nhân viên ngân hàng' },
              ja: '{銀|ぎん}{行|こう}{員|いん}'
            },
            { id: 'c', label: { en: 'Teacher', vi: 'Giáo viên' }, ja: '{先|せん}{生|せい}' },
            { id: 'd', label: { en: 'Student', vi: 'Học sinh' }, ja: '{学|がく}{生|せい}' }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { en: 'Nam', vi: 'Anh Nam' },
      titleJa: 'ナムさん',
      lines: [
        {
          ja: 'ナムさんは ベトナムから {来|き}ました。',
          meaning: { en: 'Nam came from Vietnam.', vi: 'Anh Nam đến từ Việt Nam.' }
        },
        {
          ja: 'ナムさんは {先|せん}{生|せい}じゃありません。さくら{大|だい}{学|がく}の {学|がく}{生|せい}です。',
          meaning: {
            en: 'Nam is not a teacher. He is a student at Sakura University.',
            vi: 'Anh Nam không phải là giáo viên. Anh ấy là sinh viên trường đại học Sakura.'
          }
        },
        {
          ja: '{私|わたし}も さくら{大|だい}{学|がく}の {学|がく}{生|せい}です。',
          meaning: {
            en: 'I am a student at Sakura University too.',
            vi: 'Tôi cũng là sinh viên trường đại học Sakura.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where is Nam from?', vi: 'Anh Nam đến từ đâu?' },
          ja: 'ナムさんは どこから {来|き}ましたか。',
          choices: [
            { id: 'a', label: { en: 'Vietnam', vi: 'Việt Nam' }, ja: 'ベトナム' },
            { id: 'b', label: { en: 'Brazil', vi: 'Brazil' }, ja: 'ブラジル' },
            { id: 'c', label: { en: 'Japan', vi: 'Nhật Bản' }, ja: '{日|に}{本|ほん}' },
            { id: 'd', label: { en: 'America', vi: 'Mỹ' }, ja: 'アメリカ' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Which school does the speaker study at?',
            vi: 'Người nói là sinh viên của nơi nào?'
          },
          ja: '{私|わたし}は （　　）の {学|がく}{生|せい}です。',
          choices: [
            {
              id: 'a',
              label: { en: 'Sakura Trading', vi: 'Công ty Sakura' },
              ja: 'さくら{商|しょう}{事|じ}'
            },
            { id: 'b', label: { en: 'A hospital', vi: 'Bệnh viện' }, ja: '{病|びょう}{院|いん}' },
            {
              id: 'c',
              label: { en: 'Power Electric', vi: 'Điện Power' },
              ja: 'パワー{電|でん}{気|き}'
            },
            {
              id: 'd',
              label: { en: 'Sakura University', vi: 'Trường đại học Sakura' },
              ja: 'さくら{大|だい}{学|がく}'
            }
          ],
          correctId: 'd'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { en: 'Introducing Taro', vi: 'Giới thiệu Taro' },
      titleJa: 'たろう{君|くん}',
      lines: [
        {
          ja: 'こちらは たろう{君|くん}です。',
          meaning: { en: 'This is Taro.', vi: 'Đây là cậu Taro.' }
        },
        {
          ja: 'たろう{君|くん}は 6{歳|さい}です。',
          meaning: { en: 'Taro is six years old.', vi: 'Cậu Taro 6 tuổi.' }
        },
        {
          ja: 'ゆきちゃんは {日|に}{本|ほん}{人|じん}です。たろう{君|くん}も {日|に}{本|ほん}{人|じん}です。',
          meaning: {
            en: 'Yuki is Japanese. Taro is Japanese too.',
            vi: 'Bé Yuki là người Nhật. Cậu Taro cũng là người Nhật.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Who is being introduced?', vi: 'Người được giới thiệu là ai?' },
          ja: 'こちらは どなたですか。',
          choices: [
            { id: 'a', label: { en: 'Yuki', vi: 'Yuki' }, ja: 'ゆき' },
            { id: 'b', label: { en: 'Taro', vi: 'Taro' }, ja: 'たろう' },
            { id: 'c', label: { en: 'Maria', vi: 'Maria' }, ja: 'マリア' },
            { id: 'd', label: { en: 'Alex', vi: 'Alex' }, ja: 'アレックス' }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { en: 'How old is Taro?', vi: 'Cậu Taro mấy tuổi?' },
          ja: 'たろう{君|くん}は {何|なん}{歳|さい}ですか。',
          choices: [
            { id: 'a', label: { en: '6 years old', vi: '6 tuổi' }, ja: '6{歳|さい}' },
            { id: 'b', label: { en: '9 years old', vi: '9 tuổi' }, ja: '9{歳|さい}' },
            { id: 'c', label: { en: '8 years old', vi: '8 tuổi' }, ja: '8{歳|さい}' },
            { id: 'd', label: { en: '20 years old', vi: '20 tuổi' }, ja: 'はたち' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Numbers', vi: 'Số đếm' },
      includeInQuiz: false,
      intro: {
        en: "Tens come first: 11 is 10, 1 (じゅういち) and 25 is 2, 10, 5 (にじゅうご). 4, 7 and 9 have more than one reading (4 is よん, し or よ), and the word after them decides which one: 4 years old is よんさい, 4 o'clock is よじ.",
        vi: 'Ghép từ hàng chục đến hàng đơn vị: 11 là 10, 1 (じゅういち), còn 25 là 2, 10, 5 (にじゅうご). Số 4, 7, 9 có nhiều cách đọc (4 đọc là よん, し hoặc よ), tùy từ đi sau: 4 tuổi là よんさい, 4 giờ là よじ.'
      },
      items: [
        {
          word: 'ゼロ',
          partOfSpeech: 'noun',
          meaning: { en: '0 (also れい)', vi: 'zero - số 0 (cũng đọc れい)' }
        },
        { word: '{一|いち}', partOfSpeech: 'noun', meaning: { en: '1', vi: '1' } },
        { word: '{二|に}', partOfSpeech: 'noun', meaning: { en: '2', vi: '2' } },
        { word: '{三|さん}', partOfSpeech: 'noun', meaning: { en: '3', vi: '3' } },
        {
          word: '{四|よん}',
          partOfSpeech: 'noun',
          meaning: { en: '4 (also し)', vi: '4 (cũng đọc し)' }
        },
        { word: '{五|ご}', partOfSpeech: 'noun', meaning: { en: '5', vi: '5' } },
        { word: '{六|ろく}', partOfSpeech: 'noun', meaning: { en: '6', vi: '6' } },
        {
          word: '{七|なな}',
          partOfSpeech: 'noun',
          meaning: { en: '7 (also しち)', vi: '7 (cũng đọc しち)' }
        },
        { word: '{八|はち}', partOfSpeech: 'noun', meaning: { en: '8', vi: '8' } },
        {
          word: '{九|きゅう}',
          partOfSpeech: 'noun',
          meaning: { en: '9 (also く)', vi: '9 (cũng đọc く)' }
        },
        { word: '{十|じゅう}', partOfSpeech: 'noun', meaning: { en: '10', vi: '10' } },
        { word: '{二|に}{十|じゅう}', partOfSpeech: 'noun', meaning: { en: '20', vi: '20' } },
        { word: '{二|に}{十|じゅう}{五|ご}', partOfSpeech: 'noun', meaning: { en: '25', vi: '25' } }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Ages', vi: 'Tuổi' },
      includeInQuiz: false,
      intro: {
        en: 'Number + {歳|さい}. The sound changes at 1, 8 and 10, and 20 years old has its own word. Bigger numbers change the same way: 18 is じゅうはっさい, 21 is にじゅういっさい.',
        vi: 'Số + {歳|さい}. Số 1, 8, 10 bị biến âm, còn 20 tuổi có từ riêng. Số lớn hơn cũng biến âm như vậy: 18 tuổi là じゅうはっさい, 21 tuổi là にじゅういっさい.'
      },
      items: [
        {
          word: '{一|いっ}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { en: '1 year old', vi: '1 tuổi' }
        },
        {
          word: '{四|よん}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { en: '4 years old', vi: '4 tuổi' }
        },
        {
          word: '{七|なな}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { en: '7 years old', vi: '7 tuổi' }
        },
        {
          word: '{八|はっ}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { en: '8 years old', vi: '8 tuổi' }
        },
        {
          word: '{九|きゅう}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { en: '9 years old', vi: '9 tuổi' }
        },
        {
          word: '{十|じゅっ}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { en: '10 years old', vi: '10 tuổi' }
        },
        {
          word: '{二十歳|はたち}',
          partOfSpeech: 'noun',
          meaning: { en: '20 years old', vi: '20 tuổi' }
        },
        {
          word: '{二|に}{十|じゅう}{五|ご}{歳|さい}',
          partOfSpeech: 'noun',
          meaning: { en: '25 years old', vi: '25 tuổi' }
        }
      ]
    },
    {
      kind: 'table',
      title: { en: 'Countries, people & languages', vi: 'Nước, người & ngôn ngữ' },
      intro: {
        en: 'Country names ({国|くに}), nationalities with 〜{人|じん}, and languages with 〜{語|ご}.',
        vi: 'Tên nước ({国|くに}), quốc tịch với 〜{人|じん} và ngôn ngữ với 〜{語|ご}.'
      },
      columns: {
        country: { en: 'Country (国)', vi: 'Nước (国)' },
        person: { en: 'Person (人)', vi: 'Người (人)' },
        language: { en: 'Language (語)', vi: 'Ngôn ngữ (語)' }
      },
      rows: [
        {
          country: { ja: 'アメリカ', meaning: { en: 'USA', vi: 'Mỹ' } },
          person: {
            ja: 'アメリカ{人|じん}',

            speech: 'アメリカじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { en: 'English', vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'イギリス', meaning: { en: 'UK', vi: 'Anh' } },
          person: {
            ja: 'イギリス{人|じん}',

            speech: 'イギリスじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { en: 'English', vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'イタリア', meaning: { en: 'Italy', vi: 'Ý' } },
          person: {
            ja: 'イタリア{人|じん}',

            speech: 'イタリアじん'
          },
          languages: [
            {
              ja: 'イタリア{語|ご}',

              meaning: { en: 'Italian', vi: 'tiếng Ý' },
              speech: 'イタリアご'
            }
          ]
        },
        {
          country: { ja: 'イラン', meaning: { en: 'Iran', vi: 'Iran' } },
          person: {
            ja: 'イラン{人|じん}',

            speech: 'イランじん'
          },
          languages: [
            {
              ja: 'ペルシア{語|ご}',

              meaning: { en: 'Persian', vi: 'tiếng Ba Tư' },
              speech: 'ペルシアご'
            }
          ]
        },
        {
          country: { ja: 'インド', meaning: { en: 'India', vi: 'Ấn Độ' } },
          person: {
            ja: 'インド{人|じん}',

            speech: 'インドじん'
          },
          languages: [
            {
              ja: 'ヒンディー{語|ご}',

              meaning: { en: 'Hindi', vi: 'tiếng Hin-đi' },
              speech: 'ヒンディーご'
            }
          ]
        },
        {
          country: { ja: 'インドネシア', meaning: { en: 'Indonesia', vi: 'In-đô-nê-xi-a' } },
          person: {
            ja: 'インドネシア{人|じん}',

            speech: 'インドネシアじん'
          },
          languages: [
            {
              ja: 'インドネシア{語|ご}',

              meaning: { en: 'Indonesian', vi: 'tiếng In-đô-nê-xi-a' },
              speech: 'インドネシアご'
            }
          ]
        },
        {
          country: { ja: 'エジプト', meaning: { en: 'Egypt', vi: 'Ai Cập' } },
          person: {
            ja: 'エジプト{人|じん}',

            speech: 'エジプトじん'
          },
          languages: [
            {
              ja: 'アラビア{語|ご}',

              meaning: { en: 'Arabic', vi: 'tiếng Ả-rập' },
              speech: 'アラビアご'
            }
          ]
        },
        {
          country: { ja: 'オーストラリア', meaning: { en: 'Australia', vi: 'Úc' } },
          person: {
            ja: 'オーストラリア{人|じん}',

            speech: 'オーストラリアじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { en: 'English', vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'カナダ', meaning: { en: 'Canada', vi: 'Canada' } },
          person: {
            ja: 'カナダ{人|じん}',

            speech: 'カナダじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { en: 'English', vi: 'tiếng Anh' },
              speech: 'えいご'
            },
            {
              ja: 'フランス{語|ご}',

              meaning: { en: 'French', vi: 'tiếng Pháp' },
              speech: 'フランスご'
            }
          ]
        },
        {
          country: {
            ja: '{韓|かん}{国|こく}',

            meaning: { en: 'South Korea', vi: 'Hàn Quốc' },
            speech: 'かんこく'
          },
          person: {
            ja: '{韓|かん}{国|こく}{人|じん}',

            speech: 'かんこくじん'
          },
          languages: [
            {
              ja: '{韓|かん}{国|こく}{語|ご}',

              meaning: { en: 'Korean', vi: 'tiếng Hàn Quốc' },
              speech: 'かんこくご'
            }
          ]
        },
        {
          country: { ja: 'サウジアラビア', meaning: { en: 'Saudi Arabia', vi: 'Ả-rập Xê-út' } },
          person: {
            ja: 'サウジアラビア{人|じん}',

            speech: 'サウジアラビアじん'
          },
          languages: [
            {
              ja: 'アラビア{語|ご}',

              meaning: { en: 'Arabic', vi: 'tiếng Ả-rập' },
              speech: 'アラビアご'
            }
          ]
        },
        {
          country: { ja: 'シンガポール', meaning: { en: 'Singapore', vi: 'Singapore' } },
          person: {
            ja: 'シンガポール{人|じん}',

            speech: 'シンガポールじん'
          },
          languages: [
            {
              ja: '{英|えい}{語|ご}',

              meaning: { en: 'English', vi: 'tiếng Anh' },
              speech: 'えいご'
            }
          ]
        },
        {
          country: { ja: 'スペイン', meaning: { en: 'Spain', vi: 'Tây Ban Nha' } },
          person: {
            ja: 'スペイン{人|じん}',

            speech: 'スペインじん'
          },
          languages: [
            {
              ja: 'スペイン{語|ご}',

              meaning: { en: 'Spanish', vi: 'tiếng Tây Ban Nha' },
              speech: 'スペインご'
            }
          ]
        },
        {
          country: { ja: 'タイ', meaning: { en: 'Thailand', vi: 'Thái Lan' } },
          person: { ja: 'タイ{人|じん}', speech: 'タイじん' },
          languages: [
            {
              ja: 'タイ{語|ご}',

              meaning: { en: 'Thai', vi: 'tiếng Thái' },
              speech: 'タイご'
            }
          ]
        },
        {
          country: {
            ja: '{中|ちゅう}{国|ごく}',

            meaning: { en: 'China', vi: 'Trung Quốc' },
            speech: 'ちゅうごく'
          },
          person: {
            ja: '{中|ちゅう}{国|ごく}{人|じん}',

            speech: 'ちゅうごくじん'
          },
          languages: [
            {
              ja: '{中|ちゅう}{国|ごく}{語|ご}',

              meaning: { en: 'Chinese', vi: 'tiếng Trung Quốc' },
              speech: 'ちゅうごくご'
            }
          ]
        },
        {
          country: { ja: 'ドイツ', meaning: { en: 'Germany', vi: 'Đức' } },
          person: {
            ja: 'ドイツ{人|じん}',

            speech: 'ドイツじん'
          },
          languages: [
            {
              ja: 'ドイツ{語|ご}',

              meaning: { en: 'German', vi: 'tiếng Đức' },
              speech: 'ドイツご'
            }
          ]
        },
        {
          country: {
            ja: '{日|に}{本|ほん}',

            meaning: { en: 'Japan', vi: 'Nhật Bản' },
            speech: 'にほん'
          },
          person: {
            ja: '{日|に}{本|ほん}{人|じん}',

            speech: 'にほんじん'
          },
          languages: [
            {
              ja: '{日|に}{本|ほん}{語|ご}',

              meaning: { en: 'Japanese', vi: 'tiếng Nhật' },
              speech: 'にほんご'
            }
          ]
        },
        {
          country: { ja: 'フランス', meaning: { en: 'France', vi: 'Pháp' } },
          person: {
            ja: 'フランス{人|じん}',

            speech: 'フランスじん'
          },
          languages: [
            {
              ja: 'フランス{語|ご}',

              meaning: { en: 'French', vi: 'tiếng Pháp' },
              speech: 'フランスご'
            }
          ]
        },
        {
          country: { ja: 'フィリピン', meaning: { en: 'Philippines', vi: 'Philippine' } },
          person: {
            ja: 'フィリピン{人|じん}',

            speech: 'フィリピンじん'
          },
          languages: [
            {
              ja: 'フィリピノ{語|ご}',

              meaning: { en: 'Filipino', vi: 'tiếng Filipino' },
              speech: 'フィリピノご'
            }
          ]
        },
        {
          country: { ja: 'ブラジル', meaning: { en: 'Brazil', vi: 'Brazil' } },
          person: {
            ja: 'ブラジル{人|じん}',

            speech: 'ブラジルじん'
          },
          languages: [
            {
              ja: 'ポルトガル{語|ご}',

              meaning: { en: 'Portuguese', vi: 'tiếng Bồ Đào Nha' },
              speech: 'ポルトガルご'
            }
          ]
        },
        {
          country: { ja: 'ベトナム', meaning: { en: 'Vietnam', vi: 'Việt Nam' } },
          person: {
            ja: 'ベトナム{人|じん}',

            speech: 'ベトナムじん'
          },
          languages: [
            {
              ja: 'ベトナム{語|ご}',

              meaning: { en: 'Vietnamese', vi: 'tiếng Việt' },
              speech: 'ベトナムご'
            }
          ]
        },
        {
          country: { ja: 'マレーシア', meaning: { en: 'Malaysia', vi: 'Malaysia' } },
          person: {
            ja: 'マレーシア{人|じん}',

            speech: 'マレーシアじん'
          },
          languages: [
            {
              ja: 'マレーシア{語|ご}',

              meaning: { en: 'Malay', vi: 'tiếng Mã Lai' },
              speech: 'マレーシアご'
            }
          ]
        },
        {
          country: { ja: 'メキシコ', meaning: { en: 'Mexico', vi: 'Mexico' } },
          person: {
            ja: 'メキシコ{人|じん}',

            speech: 'メキシコじん'
          },
          languages: [
            {
              ja: 'スペイン{語|ご}',

              meaning: { en: 'Spanish', vi: 'tiếng Tây Ban Nha' },
              speech: 'スペインご'
            }
          ]
        },
        {
          country: { ja: 'ロシア', meaning: { en: 'Russia', vi: 'Nga' } },
          person: {
            ja: 'ロシア{人|じん}',

            speech: 'ロシアじん'
          },
          languages: [
            {
              ja: 'ロシア{語|ご}',

              meaning: { en: 'Russian', vi: 'tiếng Nga' },
              speech: 'ロシアご'
            }
          ]
        }
      ]
    },

    {
      kind: 'vocab',
      title: { en: 'More occupations', vi: 'Nghề nghiệp khác' },
      items: [
        {
          word: '{公|こう}{務|む}{員|いん}',
          partOfSpeech: 'noun',

          meaning: { en: 'civil servant', vi: 'công chức' }
        },
        {
          word: '{弁|べん}{護|ご}{士|し}',
          partOfSpeech: 'noun',

          meaning: { en: 'lawyer', vi: 'luật sư' }
        },
        {
          word: '{看|かん}{護|ご}{師|し}',
          partOfSpeech: 'noun',

          meaning: { en: 'nurse', vi: 'y tá' }
        },
        {
          word: '{主|しゅ}{婦|ふ}',
          partOfSpeech: 'noun',

          meaning: { en: 'homemaker (a woman)', vi: 'người nội trợ (nữ)' }
        },
        {
          word: '{警|けい}{察|さつ}{官|かん}',
          partOfSpeech: 'noun',

          meaning: { en: 'police officer', vi: 'cảnh sát (người)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      intro: {
        en: 'Fictional companies and a university used in the examples.',
        vi: 'Công ty và trường đại học giả định xuất hiện trong các ví dụ.'
      },
      items: [
        {
          word: 'IMC',
          partOfSpeech: 'noun',
          meaning: { en: 'IMC (fictional company)', vi: 'IMC (công ty giả định)' }
        },
        {
          word: 'さくら{商|しょう}{事|じ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Sakura Trading (fictional company)',
            vi: 'Thương mại Sakura (công ty giả định)'
          }
        },
        {
          word: 'さくら{電|でん}{気|き}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Sakura Electric (fictional company)',
            vi: 'Điện Sakura (công ty giả định)'
          }
        },
        {
          word: 'パワー{電|でん}{気|き}',
          partOfSpeech: 'noun',

          meaning: { en: 'Power Electric (fictional company)', vi: 'Điện Power (công ty giả định)' }
        },
        {
          word: 'さくら{大|だい}{学|がく}',
          partOfSpeech: 'noun',

          meaning: { en: 'Sakura University (fictional)', vi: 'Đại học Sakura (giả định)' }
        }
      ]
    }
  ]
};
