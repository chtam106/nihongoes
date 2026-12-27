import type { Lesson, ReferenceCompareRow } from '@/constants/courses/types.ts';

/** 0 to 10, then 100, 1.000, 10.000 and 100 million (億): every other number is made of these. */
const BASE_ROWS: ReferenceCompareRow[] = [
  {
    label: '0',
    words: [{ word: 'ゼロ', partOfSpeech: 'noun', meaning: 'zero - số 0' }],
    note: 'cũng đọc là れい'
  },
  {
    label: '1',
    words: [{ word: '{一|いち}', partOfSpeech: 'noun', meaning: '1' }]
  },
  { label: '2', words: [{ word: '{二|に}', partOfSpeech: 'noun', meaning: '2' }] },
  {
    label: '3',
    words: [{ word: '{三|さん}', partOfSpeech: 'noun', meaning: '3' }]
  },
  {
    label: '4',
    words: [{ word: '{四|よん}', partOfSpeech: 'noun', meaning: '4' }],
    note: 'cũng đọc là し, hoặc よ trong một số từ như よじ (4 giờ), よえん (4 yên). Khi ghép số lớn như 40, 400, 4.000 thì dùng よん'
  },
  { label: '5', words: [{ word: '{五|ご}', partOfSpeech: 'noun', meaning: '5' }] },
  {
    label: '6',
    words: [{ word: '{六|ろく}', partOfSpeech: 'noun', meaning: '6' }]
  },
  {
    label: '7',
    words: [{ word: '{七|なな}', partOfSpeech: 'noun', meaning: '7' }],
    note: 'cũng đọc là しち, khi ghép số lớn hoặc đọc giá tiền thì dùng なな'
  },
  {
    label: '8',
    words: [{ word: '{八|はち}', partOfSpeech: 'noun', meaning: '8' }]
  },
  {
    label: '9',
    words: [{ word: '{九|きゅう}', partOfSpeech: 'noun', meaning: '9' }],
    note: 'cũng đọc là く, khi ghép số lớn hoặc đọc giá tiền thì dùng きゅう'
  },
  {
    label: '10',
    words: [{ word: '{十|じゅう}', partOfSpeech: 'noun', meaning: '10' }],
    note: 'không thêm いち'
  },
  {
    label: '100',
    words: [{ word: '{百|ひゃく}', partOfSpeech: 'noun', meaning: '100' }],
    note: 'không thêm いち'
  },
  {
    label: '1.000',
    words: [{ word: '{千|せん}', partOfSpeech: 'noun', meaning: '1.000' }],
    note: 'không thêm いち'
  },
  {
    label: '10.000',
    words: [{ word: '{一|いち}{万|まん}', partOfSpeech: 'noun', meaning: '10.000' }],
    note: '1 vạn, luôn có いち, không nói まん một mình'
  },
  {
    label: '100 triệu',
    words: [{ word: '{一|いち}{億|おく}', partOfSpeech: 'noun', meaning: '100 triệu' }],
    note: '1 ức, luôn có いち'
  }
];

/** Hundreds next to thousands, one digit a row. */
const HUNDRED_ROWS: ReferenceCompareRow[] = [
  {
    label: '2',
    words: [
      { word: '{二|に}{百|ひゃく}', partOfSpeech: 'noun', meaning: '200' },
      { word: '{二|に}{千|せん}', partOfSpeech: 'noun', meaning: '2.000' }
    ]
  },
  {
    label: '3',
    words: [
      { word: '{三|さん}{百|びゃく}', partOfSpeech: 'noun', meaning: '300' },
      { word: '{三|さん}{千|ぜん}', partOfSpeech: 'noun', meaning: '3.000' }
    ]
  },
  {
    label: '4',
    words: [
      { word: '{四|よん}{百|ひゃく}', partOfSpeech: 'noun', meaning: '400' },
      { word: '{四|よん}{千|せん}', partOfSpeech: 'noun', meaning: '4.000' }
    ]
  },
  {
    label: '5',
    words: [
      { word: '{五|ご}{百|ひゃく}', partOfSpeech: 'noun', meaning: '500' },
      { word: '{五|ご}{千|せん}', partOfSpeech: 'noun', meaning: '5.000' }
    ]
  },
  {
    label: '6',
    words: [
      { word: '{六|ろっ}{百|ぴゃく}', partOfSpeech: 'noun', meaning: '600' },
      { word: '{六|ろく}{千|せん}', partOfSpeech: 'noun', meaning: '6.000' }
    ]
  },
  {
    label: '7',
    words: [
      { word: '{七|なな}{百|ひゃく}', partOfSpeech: 'noun', meaning: '700' },
      { word: '{七|なな}{千|せん}', partOfSpeech: 'noun', meaning: '7.000' }
    ]
  },
  {
    label: '8',
    words: [
      { word: '{八|はっ}{百|ぴゃく}', partOfSpeech: 'noun', meaning: '800' },
      { word: '{八|はっ}{千|せん}', partOfSpeech: 'noun', meaning: '8.000' }
    ]
  },
  {
    label: '9',
    words: [
      { word: '{九|きゅう}{百|ひゃく}', partOfSpeech: 'noun', meaning: '900' },
      { word: '{九|きゅう}{千|せん}', partOfSpeech: 'noun', meaning: '9.000' }
    ]
  }
];

/** How numbers under 10.000 are put together. */
const JOINED_ROWS: ReferenceCompareRow[] = [
  {
    label: '11',
    words: [{ word: '{十|じゅう}{一|いち}', partOfSpeech: 'noun', meaning: '11' }],
    note: '10 + 1'
  },
  {
    label: '20',
    words: [{ word: '{二|に}{十|じゅう}', partOfSpeech: 'noun', meaning: '20' }],
    note: '2 x 10'
  },
  {
    label: '25',
    words: [{ word: '{二|に}{十|じゅう}{五|ご}', partOfSpeech: 'noun', meaning: '25' }],
    note: '2 x 10 + 5'
  },
  {
    label: '99',
    words: [{ word: '{九|きゅう}{十|じゅう}{九|きゅう}', partOfSpeech: 'noun', meaning: '99' }],
    note: '9 x 10 + 9'
  },
  {
    label: '105',
    words: [{ word: '{百|ひゃく}{五|ご}', partOfSpeech: 'noun', meaning: '105' }],
    note: '100 + 5'
  },
  {
    label: '365',
    words: [
      {
        word: '{三|さん}{百|びゃく}{六|ろく}{十|じゅう}{五|ご}',
        partOfSpeech: 'noun',
        meaning: '365'
      }
    ],
    note: '300 + 60 + 5'
  },
  {
    label: '2.026',
    words: [
      {
        word: '{二|に}{千|せん}{二|に}{十|じゅう}{六|ろく}',
        partOfSpeech: 'noun',
        meaning: '2.026'
      }
    ],
    note: '2.000 + 20 + 6'
  },
  {
    label: '3.600',
    words: [
      {
        word: '{三|さん}{千|ぜん}{六|ろっ}{百|ぴゃく}',
        partOfSpeech: 'noun',
        meaning: '3.600'
      }
    ],
    note: '3.000 + 600'
  }
];

/** Japanese groups big numbers by four digits, each group closed by 万. */
const MYRIAD_ROWS: ReferenceCompareRow[] = [
  {
    label: '12.500',
    words: [
      {
        word: '{一|いち}{万|まん}{二|に}{千|せん}{五|ご}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: '12.500'
      }
    ],
    note: '1 vạn + 2.000 + 500'
  },
  {
    label: '38.000',
    words: [
      {
        word: '{三|さん}{万|まん}{八|はっ}{千|せん}',
        partOfSpeech: 'noun',
        meaning: '38.000'
      }
    ],
    note: '3 vạn + 8.000'
  },
  {
    label: '100.000',
    words: [{ word: '{十|じゅう}{万|まん}', partOfSpeech: 'noun', meaning: '100.000' }],
    note: '10 vạn'
  },
  {
    label: '125.680',
    words: [
      {
        word: '{十|じゅう}{二|に}{万|まん}{五|ご}{千|せん}{六|ろっ}{百|ぴゃく}{八|はち}{十|じゅう}',
        partOfSpeech: 'noun',
        meaning: '125.680'
      }
    ],
    note: '12 vạn + 5.000 + 600 + 80'
  },
  {
    label: '1 triệu',
    words: [{ word: '{百|ひゃく}{万|まん}', partOfSpeech: 'noun', meaning: '1 triệu' }],
    note: '100 vạn'
  },
  {
    label: '10 triệu',
    words: [{ word: '{一|いっ}{千|せん}{万|まん}', partOfSpeech: 'noun', meaning: '10 triệu' }],
    note: '1.000 vạn'
  },
  {
    label: '250 triệu',
    words: [
      {
        word: '{二|に}{億|おく}{五|ご}{千|せん}{万|まん}',
        partOfSpeech: 'noun',
        meaning: '250 triệu'
      }
    ],
    note: '2 ức + 5.000 vạn'
  }
];

/** Ages: number + 歳, with the sound changes. */
const AGE_ROWS: ReferenceCompareRow[] = [
  {
    label: '1 tuổi',
    words: [{ word: '{一|いっ}{歳|さい}', partOfSpeech: 'noun', meaning: '1 tuổi' }],
    note: 'いち → いっ'
  },
  {
    label: '4 tuổi',
    words: [{ word: '{四|よん}{歳|さい}', partOfSpeech: 'noun', meaning: '4 tuổi' }],
    note: 'dùng よん'
  },
  {
    label: '7 tuổi',
    words: [{ word: '{七|なな}{歳|さい}', partOfSpeech: 'noun', meaning: '7 tuổi' }],
    note: 'dùng なな'
  },
  {
    label: '8 tuổi',
    words: [{ word: '{八|はっ}{歳|さい}', partOfSpeech: 'noun', meaning: '8 tuổi' }],
    note: 'はち → はっ'
  },
  {
    label: '9 tuổi',
    words: [{ word: '{九|きゅう}{歳|さい}', partOfSpeech: 'noun', meaning: '9 tuổi' }],
    note: 'dùng きゅう'
  },
  {
    label: '10 tuổi',
    words: [{ word: '{十|じゅっ}{歳|さい}', partOfSpeech: 'noun', meaning: '10 tuổi' }],
    note: 'じゅう → じゅっ (cũng đọc là じっさい)'
  },
  {
    label: '20 tuổi',
    words: [{ word: '{二十歳|はたち}', partOfSpeech: 'noun', meaning: '20 tuổi' }],
    note: 'từ riêng, không theo cách ghép số + さい'
  },
  {
    label: '25 tuổi',
    words: [
      {
        word: '{二|に}{十|じゅう}{五|ご}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: '25 tuổi'
      }
    ]
  }
];

/** Minna no Nihongo Shokyu I - Lesson 1 (Introductions (は, です, も, の)). */
export const n5Lesson1: Lesson = {
  id: 'lesson-1',
  number: 1,
  title: 'Tôi là Tanaka',
  focus:
    'Giới thiệu bản thân và người khác: nói quốc tịch, nghề nghiệp, nơi làm việc hoặc nơi học với は, です, も và の.',
  vocab: [
    {
      word: '{私|わたし}',
      partOfSpeech: 'pronoun',

      meaning: 'tôi'
    },
    {
      word: '{私|わたし}たち',
      partOfSpeech: 'pronoun',

      meaning: 'chúng tôi, chúng ta'
    },
    {
      word: 'あなた',
      partOfSpeech: 'pronoun',
      meaning: 'bạn, anh, chị, ...'
    },
    {
      word: 'あの{人|ひと}',
      partOfSpeech: 'noun',

      meaning: 'người kia, người đó'
    },
    {
      word: 'あの{方|かた}',
      partOfSpeech: 'noun',

      meaning: 'vị kia (lịch sự)'
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',

      meaning: 'mọi người, các anh/chị (lịch sự, không tính mình)'
    },
    {
      word: '〜さん',
      partOfSpeech: 'suffix',
      speech: 'さん',
      meaning: 'anh ~, chị ~, ông ~, bà ~, ... (hậu tố lịch sự, đứng sau tên)'
    },
    {
      word: '〜ちゃん',
      partOfSpeech: 'suffix',
      speech: 'ちゃん',
      meaning: 'bé ~ (hậu tố thân mật, nhất là với bé gái)'
    },
    {
      word: '〜{君|くん}',
      partOfSpeech: 'suffix',
      speech: 'くん',

      meaning: 'bé ~, cậu ~, ... (hậu tố thân mật, nhất là với bé trai)'
    },
    {
      word: '〜{人|じん}',
      partOfSpeech: 'suffix',
      speech: 'じん',

      meaning: 'người ~ (hậu tố quốc tịch, đứng sau tên nước)'
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',

      meaning: 'thầy, cô, giáo viên (cách gọi kính trọng, không nói về mình)'
    },
    {
      word: '{教|きょう}{師|し}',
      partOfSpeech: 'noun',

      meaning: 'giáo viên (tên nghề, dùng khi nói nghề của mình)'
    },
    {
      word: '{学|がく}{生|せい}',
      partOfSpeech: 'noun',

      meaning: 'sinh viên, học sinh (không dùng cho trẻ tiểu học)'
    },
    {
      word: '{会|かい}{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: 'nhân viên công ty (nói chung, không nêu tên công ty)'
    },
    {
      word: '{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: 'nhân viên (dùng khi có nêu tên công ty)'
    },
    {
      word: '{銀|ぎん}{行|こう}{員|いん}',
      partOfSpeech: 'noun',

      meaning: 'nhân viên ngân hàng'
    },
    {
      word: '{医|い}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: 'bác sĩ'
    },
    {
      word: '{研|けん}{究|きゅう}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: 'nhà nghiên cứu'
    },
    {
      word: 'エンジニア',
      partOfSpeech: 'noun',
      meaning: 'engineer - kỹ sư'
    },
    {
      word: '{大|だい}{学|がく}',
      partOfSpeech: 'noun',

      meaning: 'trường đại học'
    },
    {
      word: '{病|びょう}{院|いん}',
      partOfSpeech: 'noun',

      meaning: 'bệnh viện'
    },
    { word: 'だれ', partOfSpeech: 'pronoun', meaning: 'ai (cách hỏi thông thường)' },
    {
      word: 'どなた',
      partOfSpeech: 'pronoun',
      meaning: 'ai, vị nào (lịch sự)'
    },
    {
      word: '〜{歳|さい}',
      partOfSpeech: 'suffix',
      speech: 'さい',

      meaning: '~ tuổi'
    },
    {
      word: '{何|なん}{歳|さい}',
      partOfSpeech: 'noun',
      meaning: 'mấy tuổi, bao nhiêu tuổi (cách hỏi thông thường)'
    },
    {
      word: 'おいくつ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: 'bao nhiêu tuổi (lịch sự)'
    },
    {
      word: 'はい',
      partOfSpeech: 'interjection',
      meaning: 'vâng, đúng'
    },
    {
      word: 'いいえ',
      partOfSpeech: 'interjection',
      meaning: 'không (lời đáp, trái với "vâng")'
    }
  ],
  phrases: [
    {
      word: 'はじめまして。',
      partOfSpeech: 'expression',
      meaning: 'Rất vui được gặp bạn. (lần đầu gặp)'
    },
    {
      word: 'どうぞよろしくお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: 'Rất mong được giúp đỡ.'
    },
    {
      word: 'お{名|な}{前|まえ}は{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: 'Bạn tên là gì?'
    },
    {
      word: '{失|しつ}{礼|れい}ですが。',
      partOfSpeech: 'expression',
      meaning: 'Xin lỗi, cho hỏi... (mở đầu lịch sự khi hỏi tên, tuổi, ...)'
    },
    {
      word: 'どこから{来|き}ましたか？',
      partOfSpeech: 'expression',
      meaning: 'Bạn đến từ đâu?'
    },
    {
      word: 'アメリカから{来|き}ました。',
      partOfSpeech: 'expression',
      meaning: 'Tôi đến từ Mỹ.'
    },
    {
      word: 'こちらはアレックスさんです。',
      partOfSpeech: 'expression',
      meaning: 'Đây là anh Alex.'
    }
  ],
  conversation: [
    {
      id: 'conv-1',
      title: 'Lần đầu gặp mặt',
      speakers: [
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        },
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'はじめまして。{私|わたし}はアレックス・リベラです。',
          meaning: 'Rất vui được gặp anh. Tôi là Alex Rivera.'
        },
        {
          speakerId: 'alex',
          ja: 'アメリカから{来|き}ました。',
          meaning: 'Tôi đến từ Mỹ.'
        },
        {
          speakerId: 'alex',
          ja: 'さくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。どうぞよろしくお{願|ねが}いします。',
          meaning: 'Tôi là nhân viên công ty Sakura. Rất mong được giúp đỡ.'
        },
        {
          speakerId: 'yamada',
          ja: 'はじめまして。{山|やま}{田|だ}です。{日|に}{本|ほん}{語|ご}の{教|きょう}{師|し}です。どうぞよろしくお{願|ねが}いします。',
          meaning:
            'Rất vui được gặp anh. Tôi là Yamada. Tôi là giáo viên tiếng Nhật. Rất mong được giúp đỡ.'
        }
      ]
    },
    {
      id: 'conv-2',
      title: 'Làm cùng công ty',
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
          ja: 'はじめまして。アレックスです。{会|かい}{社|しゃ}{員|いん}です。{失|しつ}{礼|れい}ですが、お{名|な}{前|まえ}は{何|なん}ですか？',
          meaning:
            'Rất vui được gặp chị. Tôi là Alex. Tôi là nhân viên công ty. Xin lỗi, cho hỏi chị tên là gì?'
        },
        {
          speakerId: 'maria',
          ja: 'はじめまして。マリア・コスタです。ブラジルから{来|き}ました。',
          meaning: 'Rất vui được gặp anh. Tôi là Maria Costa. Tôi đến từ Brazil.'
        },
        {
          speakerId: 'alex',
          ja: 'マリアさんも{会|かい}{社|しゃ}{員|いん}ですか？',
          meaning: 'Chị Maria cũng là nhân viên công ty phải không?'
        },
        {
          speakerId: 'maria',
          ja: 'はい、さくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。',
          meaning: 'Vâng, tôi là nhân viên công ty Sakura.'
        },
        {
          speakerId: 'alex',
          ja: '{私|わたし}もさくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。どうぞよろしくお{願|ねが}いします。',
          meaning: 'Tôi cũng là nhân viên công ty Sakura. Rất mong được giúp đỡ.'
        },
        {
          speakerId: 'maria',
          ja: 'どうぞよろしくお{願|ねが}いします。',
          meaning: 'Rất mong được giúp đỡ.'
        }
      ]
    },
    {
      id: 'conv-3',
      title: 'Vị kia là ai?',
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'マリアさん、あの{方|かた}はどなたですか？',
          meaning: 'Chị Maria, vị kia là ai ạ?'
        },
        {
          speakerId: 'maria',
          ja: 'リンさんです。',
          meaning: 'Là chị Lin.'
        },
        {
          speakerId: 'alex',
          ja: 'リンさんも{会|かい}{社|しゃ}{員|いん}ですか？',
          meaning: 'Chị Lin cũng là nhân viên công ty à?'
        },
        {
          speakerId: 'maria',
          ja: 'いいえ、{会|かい}{社|しゃ}{員|いん}じゃありません。さくら{大|だい}{学|がく}の{研|けん}{究|きゅう}{者|しゃ}です。',
          meaning:
            'Không, chị ấy không phải nhân viên công ty. Chị ấy là nhà nghiên cứu của trường đại học Sakura.'
        }
      ]
    },
    {
      id: 'conv-4',
      title: 'Giới thiệu Yuki',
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
          ja: 'こちらはゆきちゃんです。',
          meaning: 'Đây là bé Yuki.'
        },
        {
          speakerId: 'alex',
          ja: 'はじめまして。アレックスです。ゆきちゃんは{何|なん}{歳|さい}ですか？',
          meaning: 'Rất vui được gặp cháu. Chú là Alex. Yuki mấy tuổi rồi?'
        },
        {
          speakerId: 'yuki',
          ja: '{9|きゅう}{歳|さい}です。',
          meaning: 'Cháu 9 tuổi ạ.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 は N2 です',
      flashcardSentences: [
        {
          ja: '{山|やま}{田|だ}さんは{先|せん}{生|せい}です。',
          meaning: 'Anh Yamada là giáo viên.'
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'は',
          after: '{学|がく}{生|せい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: 'Tôi là sinh viên.'
        },
        {
          before: 'ワンさん',
          answer: 'は',
          after: '{医|い}{者|しゃ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: 'Anh Wang là bác sĩ.'
        },
        {
          before: 'ミラーさん',
          answer: 'は',
          after: '{会|かい}{社|しゃ}{員|いん}です。',
          distractors: ['も', 'の', 'と'],
          meaning: 'Anh Miller là nhân viên công ty.'
        }
      ],
      title: 'N1 là N2 (câu khẳng định với です)',
      explanation: 'は (đọc là "wa") đánh dấu chủ đề. です kết thúc câu lịch sự, tương đương "là".',
      examples: [
        { ja: '{私|わたし}は{学|がく}{生|せい}です。', meaning: 'Tôi là sinh viên.' },
        {
          ja: 'アレックスさんは{会|かい}{社|しゃ}{員|いん}です。',
          meaning: 'Anh Alex là nhân viên công ty.'
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{医|い}{者|しゃ}じゃありません。',
          meaning: 'Tôi không phải là bác sĩ.'
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{会|かい}{社|しゃ}{員|いん}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'じゃありませんでした'],
          meaning: 'Tôi không phải là nhân viên công ty.'
        },
        {
          before: 'ワンさんは{学|がく}{生|せい}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'ですか', 'じゃありませんでした'],
          meaning: 'Anh Wang không phải là sinh viên.'
        },
        {
          before: 'あの{人|ひと}は{医|い}{者|しゃ}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'ですか'],
          meaning: 'Người kia không phải là bác sĩ.'
        }
      ],
      title: 'N1 không phải là N2 (phủ định)',
      explanation:
        'Thay です bằng じゃありません hoặc ではありません để phủ định. Hai cách cùng nghĩa, nhưng ではありません trang trọng hơn, dùng khi phát biểu và trong văn viết. は trong ではありません đọc là "wa".',
      examples: [
        {
          ja: '{私|わたし}は{会|かい}{社|しゃ}{員|いん}じゃありません。',
          meaning: 'Tôi không phải là nhân viên công ty.'
        },
        {
          ja: 'アレックスさんは{医|い}{者|しゃ}じゃありません。',
          meaning: 'Anh Alex không phải là bác sĩ.'
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      flashcardSentences: [
        {
          ja: 'マリアさんは{学|がく}{生|せい}ですか？',
          meaning: 'Chị Maria có phải là sinh viên không?'
        },
        { ja: 'はい、{学|がく}{生|せい}です。', meaning: 'Vâng, tôi là sinh viên.' },
        {
          ja: 'いいえ、{学|がく}{生|せい}じゃありません。',
          meaning: 'Không, tôi không phải là sinh viên.'
        }
      ],
      clozes: [
        {
          before: '{学|がく}{生|せい}',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: 'Bạn là sinh viên phải không?'
        },
        {
          before: 'あの{人|ひと}は{先|せん}{生|せい}',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: 'Người kia là giáo viên phải không?'
        },
        {
          before: 'ワンさんはエンジニア',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: 'Anh Wang là kỹ sư phải không?'
        }
      ],
      title: 'Câu hỏi với か',
      explanation:
        'Thêm か vào cuối câu để tạo câu hỏi, trật tự từ giữ nguyên như câu kể. Câu hỏi có từ để hỏi (だれ, {何|なん}{歳|さい}) cũng vậy: đặt từ để hỏi vào chỗ cần hỏi, rồi thêm か ở cuối. Đọc lên giọng ở cuối câu. Câu có か thường kết thúc bằng 。, không cần dấu chấm hỏi. Câu hỏi ngắn có thể dừng ở は, khi đó cần dấu ？: お{名|な}{前|まえ}は？ (tên bạn là...?).',
      examples: [],
      answers: {
        explanation:
          'Câu hỏi có/không thì trả lời はい、そうです ("vâng, đúng vậy") hoặc いいえ、ちがいます ("không, không phải"). Cũng có thể trả lời bằng cả câu - khẳng định (はい、～です) hoặc phủ định (いいえ、～じゃありません).',
        examples: [
          {
            ja: '{学|がく}{生|せい}ですか？',
            meaning: 'Anh là sinh viên phải không?',

            dialogueGroup: 'qa-1-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい、{学|がく}{生|せい}です。',
            meaning: 'Vâng, tôi là sinh viên.',

            dialogueGroup: 'qa-1-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'あの{人|ひと}は{先|せん}{生|せい}ですか？',
            meaning: 'Người kia là giáo viên phải không?',

            dialogueGroup: 'qa-1-3-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'いいえ、{違|ちが}います。',
            meaning: 'Không, không phải.',

            dialogueGroup: 'qa-1-3-2',
            speaker: { name: 'リン', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N も',
      flashcardSentences: [
        {
          ja: '{私|わたし}も{会|かい}{社|しゃ}{員|いん}です。',
          meaning: 'Tôi cũng là nhân viên công ty.'
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'も',
          after: '{学|がく}{生|せい}です。',
          distractors: ['は', 'の', 'と'],
          meaning: 'Tôi cũng là sinh viên.'
        },
        {
          before: 'アレックスさん',
          answer: 'も',
          after: '{会|かい}{社|しゃ}{員|いん}です。',
          distractors: ['は', 'の', 'と'],
          meaning: 'Anh Alex cũng là nhân viên công ty.'
        },
        {
          before: 'ミラーさん',
          answer: 'も',
          after: '{医|い}{者|しゃ}じゃありません。',
          distractors: ['は', 'の', 'と'],
          meaning: 'Anh Miller cũng không phải là bác sĩ.'
        }
      ],
      title: 'も (cũng)',
      explanation:
        'も thay cho は để nói điều đó cũng đúng với một chủ đề khác ("... cũng ..."). Khi trả lời "không" cho câu hỏi có も thì quay về は: いいえ、マリアさんは {学|がく}{生|せい}じゃありません.',
      examples: [
        {
          ja: 'アレックスさんも{会|かい}{社|しゃ}{員|いん}です。',
          meaning: 'Anh Alex cũng là nhân viên công ty.'
        },
        { ja: '{私|わたし}も{学|がく}{生|せい}です。', meaning: 'Tôi cũng là sinh viên.' }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'アレックスさんはさくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。',
          meaning: 'Anh Alex là nhân viên của công ty Sakura.'
        }
      ],
      clozes: [
        {
          before: '{私|わたし}はさくら{大|だい}{学|がく}',
          answer: 'の',
          after: '{学|がく}{生|せい}です。',
          distractors: ['は', 'も', 'と'],
          meaning: 'Tôi là sinh viên trường đại học Sakura.'
        },
        {
          before: 'ワンさんはさくら{病|びょう}{院|いん}',
          answer: 'の',
          after: '{医|い}{者|しゃ}です。',
          distractors: ['は', 'も', 'と'],
          meaning: 'Anh Wang là bác sĩ của bệnh viện Sakura.'
        },
        {
          before: 'ミラーさんは{IMC|アイエムシー}',
          answer: 'の',
          after: '{社|しゃ}{員|いん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: 'Anh Miller là nhân viên của công ty IMC.'
        }
      ],
      title: 'の (nói người thuộc công ty, trường học nào)',
      explanation:
        'の nối hai danh từ, danh từ chính đứng sau. Ở đây danh từ đầu (công ty, trường, quốc gia) cho biết người ở danh từ sau thuộc nơi nào. Danh từ đầu cũng có thể là môn dạy: {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい} (giáo viên tiếng Nhật). Khi có nêu tên công ty thì dùng {社|しゃ}{員|いん} (IMCの {社|しゃ}{員|いん}). {会|かい}{社|しゃ}{員|いん} chỉ nói về nghề, không nêu công ty.',
      examples: [
        {
          ja: '{私|わたし}はさくら{大|だい}{学|がく}の{学|がく}{生|せい}です。',
          meaning: 'Tôi là sinh viên trường đại học Sakura.'
        },
        {
          ja: 'あの{人|ひと}は{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}です。',
          meaning: 'Người kia là giáo viên tiếng Nhật.'
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      flashcardSentences: [
        {
          ja: 'あの{人|ひと}はだれですか？',
          meaning: 'Người kia là ai? (hỏi bình thường)'
        },
        {
          ja: 'あの{方|かた}はどなたですか？',
          meaning: 'Vị kia là ai ạ? (lịch sự)'
        },
        { ja: 'あの{人|ひと}はミラーさんです。', meaning: 'Người kia là anh Miller.' }
      ],
      clozes: [
        {
          before: 'あの{人|ひと}は',
          answer: 'だれ',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: 'Người kia là ai?'
        },
        {
          before: 'あの{方|かた}は',
          answer: 'どなた',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: 'Vị kia là ai ạ? (lịch sự)'
        },
        {
          before: '{IMC|アイエムシー}の{社|しゃ}{員|いん}は',
          answer: 'だれ',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: 'Ai là nhân viên của công ty IMC?'
        }
      ],
      title: 'Hỏi "ai" (だれ / どなた)',
      explanation:
        'Dùng だれ để hỏi người đó là ai. どなた là cách nói lịch sự, dùng với あの{方|かた}.',

      examples: [],
      answers: {
        explanation: 'Trả lời bằng N1 は N2 です, nêu tên hoặc vai trò của người đó.',
        examples: [
          {
            ja: 'あの{人|ひと}はだれですか？',
            meaning: 'Người kia là ai?',

            dialogueGroup: 'qa-1-6-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'あの{人|ひと}はアレックスさんです。',
            meaning: 'Người kia là anh Alex.',

            dialogueGroup: 'qa-1-6-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'あの{方|かた}はどなたですか？',
            meaning: 'Vị kia là ai ạ? (lịch sự)',

            dialogueGroup: 'qa-1-6-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'あの{方|かた}は{山|やま}{田|だ}{先|せん}{生|せい}です。',
            meaning: 'Vị kia là thầy Yamada.',

            dialogueGroup: 'qa-1-6-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N は {何|なん}{歳|さい} ですか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは{何|なん}{歳|さい}ですか？',
          meaning: 'Anh Tanaka bao nhiêu tuổi? (hỏi bình thường)'
        },
        {
          ja: '{山|やま}{田|だ}さんはおいくつですか？',
          meaning: 'Anh Yamada bao nhiêu tuổi ạ? (lịch sự)'
        },
        { ja: '{26|にじゅうろく}{歳|さい}です。', meaning: 'Tôi 26 tuổi.' },
        { ja: 'はたちです。', meaning: 'Tôi 20 tuổi.' }
      ],

      clozes: [
        {
          before: 'ゆきちゃんは',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: 'Bé Yuki mấy tuổi?'
        },
        {
          before: '{山|やま}{田|だ}さんは',
          answer: 'おいくつ',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: 'Anh Yamada bao nhiêu tuổi ạ? (lịch sự)'
        },
        {
          before: 'たろう{君|くん}は',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: 'Bé Taro mấy tuổi?'
        }
      ],
      title: 'Hỏi tuổi ({何|なん}{歳|さい} / おいくつ)',

      explanation: 'Dùng {何|なん}{歳|さい} để hỏi tuổi. おいくつ là cách nói lịch sự.',

      examples: [],
      answers: {
        explanation:
          'Trả lời bằng số + {歳|さい}. Riêng 20 tuổi có cách đọc đặc biệt là はたち. Cách đọc số xem ở phần Tham khảo cuối bài.',

        examples: [
          {
            ja: 'アレックスさんは{何|なん}{歳|さい}ですか？',
            meaning: 'Anh Alex bao nhiêu tuổi?',

            dialogueGroup: 'qa-1-7-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{26|にじゅうろく}{歳|さい}です。',
            meaning: 'Anh ấy 26 tuổi.',

            dialogueGroup: 'qa-1-7-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: '{失|しつ}{礼|れい}ですが、おいくつですか？',
            meaning: 'Xin lỗi, cho hỏi anh bao nhiêu tuổi ạ? (lịch sự)',
            dialogueGroup: 'qa-1-7-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はたちです。',
            meaning: 'Tôi 20 tuổi. (cách đọc đặc biệt)',
            dialogueGroup: 'qa-1-7-2',
            speaker: { name: 'トム', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: '〜さん',
      flashcardSentences: [
        { ja: 'こちらは{山|やま}{田|だ}さんです。', meaning: 'Đây là anh Yamada.' }
      ],
      clozes: [
        {
          before: 'あの{人|ひと}はアレックス',
          answer: 'さん',
          after: 'です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: 'Người kia là anh Alex.'
        },
        {
          before: '{山|やま}{田|だ}',
          answer: 'さん',
          after: 'は{先|せん}{生|せい}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: 'Anh Yamada là giáo viên.'
        },
        {
          before: 'ミラー',
          answer: 'さん',
          after: 'はアメリカ{人|じん}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: 'Anh Miller là người Mỹ.'
        }
      ],
      title: 'Hậu tố lịch sự さん',
      explanation:
        'Thêm さん sau tên người khác. Không thêm vào tên của chính mình. Với trẻ nhỏ thì dùng ちゃん, với bé trai cũng hay dùng くん. Khi đã biết tên, gọi bằng tên + さん, không dùng あなた. あなた chủ yếu dùng giữa vợ chồng, người yêu, nói với người khác dễ gây ấn tượng không tốt. Chưa biết tên thì thường bỏ luôn từ chỉ người nghe. Ví dụ: {学|がく}{生|せい}ですか (bạn là sinh viên à?).',
      examples: [
        { ja: 'あの{人|ひと}はアレックスさんです。', meaning: 'Người kia là anh Alex.' },
        { ja: '{私|わたし}はアレックスです。', meaning: 'Tôi là Alex.' },
        { ja: 'ゆきちゃんは{9|きゅう}{歳|さい}です。', meaning: 'Bé Yuki 9 tuổi.' }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: 'Các số gốc',
      includeInQuiz: false,
      intro: 'Học thuộc các số này trước, các số khác hầu hết đều ghép từ đây.',
      items: BASE_ROWS.flatMap((row) => row.words),
      compare: {
        columns: ['Số', 'Cách đọc', 'Lưu ý'],
        rows: BASE_ROWS,
        widths: [20, 25, 55]
      }
    },
    {
      kind: 'vocab',
      title: 'Hàng trăm và hàng nghìn',
      includeInQuiz: false,
      intro:
        'Đọc chữ số rồi thêm ひゃく (trăm) hoặc せん (nghìn). Có 5 số bị biến âm, cần nhớ riêng: 300, 600, 800, 3.000 và 8.000.',
      items: HUNDRED_ROWS.flatMap((row) => row.words),
      compare: {
        columns: ['Chữ số', 'Hàng trăm', 'Hàng nghìn'],
        rows: HUNDRED_ROWS,
        widths: [20, 40, 40]
      }
    },
    {
      kind: 'vocab',
      title: 'Cách ghép số',
      includeInQuiz: false,
      intro:
        'Đọc lần lượt từ hàng lớn đến hàng nhỏ: nghìn, trăm, chục, đơn vị. Hàng nào là 0 thì bỏ qua, không có từ như "lẻ" hay "linh".',
      items: JOINED_ROWS.flatMap((row) => row.words),
      compare: {
        columns: ['Số', 'Cách ghép', 'Cách đọc'],
        rows: JOINED_ROWS,
        widths: [20, 30, 50],
        noteFirst: true
      }
    },
    {
      kind: 'vocab',
      title: 'Số từ 10.000 trở lên',
      includeInQuiz: false,
      intro:
        'Tiếng Nhật tách số lớn theo nhóm 4 chữ số, không phải 3 như tiếng Việt. Đếm 4 chữ số từ phải sang, đọc phần bên trái rồi thêm まん (vạn), sau đó đọc 4 chữ số còn lại. Ví dụ: 125.680 tách thành 12 và 5680, đọc là じゅうにまん + ごせんろっぴゃくはちじゅう.',
      items: MYRIAD_ROWS.flatMap((row) => row.words),
      compare: {
        columns: ['Số', 'Cách ghép', 'Cách đọc'],
        rows: MYRIAD_ROWS,
        widths: [20, 30, 50],
        noteFirst: true
      },
      notes: [
        'Tiếng Nhật không có từ riêng cho "triệu": 1 triệu là 100 vạn, 10 triệu là 1.000 vạn. Riêng 10 triệu phải có いっ ở đầu: いっせんまん. Từ 100 triệu trở lên thì tách thêm một nhóm 4 chữ số nữa, đọc với おく (ức).'
      ]
    },
    {
      kind: 'vocab',
      title: 'Tuổi',
      includeInQuiz: false,
      intro:
        'Đọc số rồi thêm {歳|さい}. Với 1, 8, 10, âm cuối của số đổi thành っ (ngắt lại một nhịp) trước さい. Số lớn hơn có chữ số cuối là 1, 8 hoặc là số tròn chục (30, 40...) cũng đổi như vậy: 18 tuổi là じゅうはっさい, 21 tuổi là にじゅういっさい, 30 tuổi là さんじゅっさい. Riêng 20 tuổi là はたち, còn 100 tuổi là ひゃくさい, không biến âm.',
      items: AGE_ROWS.flatMap((row) => row.words),
      compare: {
        columns: ['Tuổi', 'Cách đọc', 'Lưu ý'],
        rows: AGE_ROWS,
        widths: [20, 30, 50]
      }
    }
  ]
};
