import type { Lesson, ReferenceCompareRow } from '@/constants/courses/types.ts';

/** 0 to 10, with the other readings. */
const DIGIT_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: '0' },
    words: [{ word: 'ゼロ', partOfSpeech: 'noun', meaning: { vi: 'zero - số 0' } }],
    note: { vi: 'れい' }
  },
  {
    label: { vi: '1' },
    words: [{ word: '{一|いち}', partOfSpeech: 'noun', meaning: { vi: '1' } }]
  },
  { label: { vi: '2' }, words: [{ word: '{二|に}', partOfSpeech: 'noun', meaning: { vi: '2' } }] },
  {
    label: { vi: '3' },
    words: [{ word: '{三|さん}', partOfSpeech: 'noun', meaning: { vi: '3' } }]
  },
  {
    label: { vi: '4' },
    words: [{ word: '{四|よん}', partOfSpeech: 'noun', meaning: { vi: '4' } }],
    note: { vi: 'し, よ (よ chỉ đi với một số từ như 4 giờ: よじ)' }
  },
  { label: { vi: '5' }, words: [{ word: '{五|ご}', partOfSpeech: 'noun', meaning: { vi: '5' } }] },
  {
    label: { vi: '6' },
    words: [{ word: '{六|ろく}', partOfSpeech: 'noun', meaning: { vi: '6' } }]
  },
  {
    label: { vi: '7' },
    words: [{ word: '{七|なな}', partOfSpeech: 'noun', meaning: { vi: '7' } }],
    note: { vi: 'しち' }
  },
  {
    label: { vi: '8' },
    words: [{ word: '{八|はち}', partOfSpeech: 'noun', meaning: { vi: '8' } }]
  },
  {
    label: { vi: '9' },
    words: [{ word: '{九|きゅう}', partOfSpeech: 'noun', meaning: { vi: '9' } }],
    note: { vi: 'く' }
  },
  {
    label: { vi: '10' },
    words: [{ word: '{十|じゅう}', partOfSpeech: 'noun', meaning: { vi: '10' } }]
  }
];

/** How the tens are put together. */
const TENS_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: '11' },
    words: [{ word: '{十|じゅう}{一|いち}', partOfSpeech: 'noun', meaning: { vi: '11' } }],
    note: { vi: '10 + 1' }
  },
  {
    label: { vi: '14' },
    words: [{ word: '{十|じゅう}{四|よん}', partOfSpeech: 'noun', meaning: { vi: '14' } }],
    note: { vi: '10 + 4' }
  },
  {
    label: { vi: '19' },
    words: [{ word: '{十|じゅう}{九|きゅう}', partOfSpeech: 'noun', meaning: { vi: '19' } }],
    note: { vi: '10 + 9' }
  },
  {
    label: { vi: '20' },
    words: [{ word: '{二|に}{十|じゅう}', partOfSpeech: 'noun', meaning: { vi: '20' } }],
    note: { vi: '2 x 10' }
  },
  {
    label: { vi: '25' },
    words: [{ word: '{二|に}{十|じゅう}{五|ご}', partOfSpeech: 'noun', meaning: { vi: '25' } }],
    note: { vi: '2 x 10 + 5' }
  },
  {
    label: { vi: '38' },
    words: [{ word: '{三|さん}{十|じゅう}{八|はち}', partOfSpeech: 'noun', meaning: { vi: '38' } }],
    note: { vi: '3 x 10 + 8' }
  },
  {
    label: { vi: '40' },
    words: [{ word: '{四|よん}{十|じゅう}', partOfSpeech: 'noun', meaning: { vi: '40' } }],
    note: { vi: '4 x 10' }
  },
  {
    label: { vi: '70' },
    words: [{ word: '{七|なな}{十|じゅう}', partOfSpeech: 'noun', meaning: { vi: '70' } }],
    note: { vi: '7 x 10' }
  },
  {
    label: { vi: '99' },
    words: [
      { word: '{九|きゅう}{十|じゅう}{九|きゅう}', partOfSpeech: 'noun', meaning: { vi: '99' } }
    ],
    note: { vi: '9 x 10 + 9' }
  }
];

/** Hundreds next to thousands, one digit a row. */
const HUNDRED_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: '1' },
    words: [
      { word: '{百|ひゃく}', partOfSpeech: 'noun', meaning: { vi: '100' } },
      { word: '{千|せん}', partOfSpeech: 'noun', meaning: { vi: '1.000' } }
    ]
  },
  {
    label: { vi: '2' },
    words: [
      { word: '{二|に}{百|ひゃく}', partOfSpeech: 'noun', meaning: { vi: '200' } },
      { word: '{二|に}{千|せん}', partOfSpeech: 'noun', meaning: { vi: '2.000' } }
    ]
  },
  {
    label: { vi: '3' },
    words: [
      { word: '{三|さん}{百|びゃく}', partOfSpeech: 'noun', meaning: { vi: '300' } },
      { word: '{三|さん}{千|ぜん}', partOfSpeech: 'noun', meaning: { vi: '3.000' } }
    ]
  },
  {
    label: { vi: '4' },
    words: [
      { word: '{四|よん}{百|ひゃく}', partOfSpeech: 'noun', meaning: { vi: '400' } },
      { word: '{四|よん}{千|せん}', partOfSpeech: 'noun', meaning: { vi: '4.000' } }
    ]
  },
  {
    label: { vi: '5' },
    words: [
      { word: '{五|ご}{百|ひゃく}', partOfSpeech: 'noun', meaning: { vi: '500' } },
      { word: '{五|ご}{千|せん}', partOfSpeech: 'noun', meaning: { vi: '5.000' } }
    ]
  },
  {
    label: { vi: '6' },
    words: [
      { word: '{六|ろっ}{百|ぴゃく}', partOfSpeech: 'noun', meaning: { vi: '600' } },
      { word: '{六|ろく}{千|せん}', partOfSpeech: 'noun', meaning: { vi: '6.000' } }
    ]
  },
  {
    label: { vi: '7' },
    words: [
      { word: '{七|なな}{百|ひゃく}', partOfSpeech: 'noun', meaning: { vi: '700' } },
      { word: '{七|なな}{千|せん}', partOfSpeech: 'noun', meaning: { vi: '7.000' } }
    ]
  },
  {
    label: { vi: '8' },
    words: [
      { word: '{八|はっ}{百|ぴゃく}', partOfSpeech: 'noun', meaning: { vi: '800' } },
      { word: '{八|はっ}{千|せん}', partOfSpeech: 'noun', meaning: { vi: '8.000' } }
    ]
  },
  {
    label: { vi: '9' },
    words: [
      { word: '{九|きゅう}{百|ひゃく}', partOfSpeech: 'noun', meaning: { vi: '900' } },
      { word: '{九|きゅう}{千|せん}', partOfSpeech: 'noun', meaning: { vi: '9.000' } }
    ]
  }
];

/** Japanese groups big numbers by four digits: 万, then 億. */
const MYRIAD_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: '10.000' },
    words: [{ word: '{一|いち}{万|まん}', partOfSpeech: 'noun', meaning: { vi: '10.000' } }],
    note: { vi: '1 vạn (1 0000)' }
  },
  {
    label: { vi: '20.000' },
    words: [{ word: '{二|に}{万|まん}', partOfSpeech: 'noun', meaning: { vi: '20.000' } }],
    note: { vi: '2 vạn (2 0000)' }
  },
  {
    label: { vi: '100.000' },
    words: [{ word: '{十|じゅう}{万|まん}', partOfSpeech: 'noun', meaning: { vi: '100.000' } }],
    note: { vi: '10 vạn (10 0000)' }
  },
  {
    label: { vi: '1 triệu' },
    words: [{ word: '{百|ひゃく}{万|まん}', partOfSpeech: 'noun', meaning: { vi: '1 triệu' } }],
    note: { vi: '100 vạn (100 0000)' }
  },
  {
    label: { vi: '10 triệu' },
    words: [
      { word: '{一|いっ}{千|せん}{万|まん}', partOfSpeech: 'noun', meaning: { vi: '10 triệu' } }
    ],
    note: { vi: '1.000 vạn (1000 0000)' }
  },
  {
    label: { vi: '100 triệu' },
    words: [{ word: '{一|いち}{億|おく}', partOfSpeech: 'noun', meaning: { vi: '100 triệu' } }],
    note: { vi: '1 ức (1 0000 0000)' }
  }
];

/** Whole numbers, from hundreds to over a million. */
const BIG_ROWS: ReferenceCompareRow[] = [
  {
    label: { vi: '105' },
    words: [{ word: '{百|ひゃく}{五|ご}', partOfSpeech: 'noun', meaning: { vi: '105' } }],
    note: { vi: '100 + 5' }
  },
  {
    label: { vi: '365' },
    words: [
      {
        word: '{三|さん}{百|びゃく}{六|ろく}{十|じゅう}{五|ご}',
        partOfSpeech: 'noun',
        meaning: { vi: '365' }
      }
    ],
    note: { vi: '300 + 60 + 5' }
  },
  {
    label: { vi: '880' },
    words: [
      {
        word: '{八|はっ}{百|ぴゃく}{八|はち}{十|じゅう}',
        partOfSpeech: 'noun',
        meaning: { vi: '880' }
      }
    ],
    note: { vi: '800 + 80' }
  },
  {
    label: { vi: '1.999' },
    words: [
      {
        word: '{千|せん}{九|きゅう}{百|ひゃく}{九|きゅう}{十|じゅう}{九|きゅう}',
        partOfSpeech: 'noun',
        meaning: { vi: '1.999' }
      }
    ],
    note: { vi: '1.000 + 900 + 90 + 9' }
  },
  {
    label: { vi: '2.026' },
    words: [
      {
        word: '{二|に}{千|せん}{二|に}{十|じゅう}{六|ろく}',
        partOfSpeech: 'noun',
        meaning: { vi: '2.026' }
      }
    ],
    note: { vi: '2.000 + 20 + 6' }
  },
  {
    label: { vi: '3.600' },
    words: [
      {
        word: '{三|さん}{千|ぜん}{六|ろっ}{百|ぴゃく}',
        partOfSpeech: 'noun',
        meaning: { vi: '3.600' }
      }
    ],
    note: { vi: '3.000 + 600' }
  },
  {
    label: { vi: '10.005' },
    words: [{ word: '{一|いち}{万|まん}{五|ご}', partOfSpeech: 'noun', meaning: { vi: '10.005' } }],
    note: { vi: '1 vạn + 5' }
  },
  {
    label: { vi: '12.500' },
    words: [
      {
        word: '{一|いち}{万|まん}{二|に}{千|せん}{五|ご}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: { vi: '12.500' }
      }
    ],
    note: { vi: '1 vạn + 2.000 + 500' }
  },
  {
    label: { vi: '38.000' },
    words: [
      {
        word: '{三|さん}{万|まん}{八|はっ}{千|せん}',
        partOfSpeech: 'noun',
        meaning: { vi: '38.000' }
      }
    ],
    note: { vi: '3 vạn + 8.000' }
  },
  {
    label: { vi: '125.680' },
    words: [
      {
        word: '{十|じゅう}{二|に}{万|まん}{五|ご}{千|せん}{六|ろっ}{百|ぴゃく}{八|はち}{十|じゅう}',
        partOfSpeech: 'noun',
        meaning: { vi: '125.680' }
      }
    ],
    note: { vi: '12 vạn + 5.000 + 600 + 80' }
  },
  {
    label: { vi: '1.500.000' },
    words: [
      {
        word: '{百|ひゃく}{五|ご}{十|じゅう}{万|まん}',
        partOfSpeech: 'noun',
        meaning: { vi: '1.500.000' }
      }
    ],
    note: { vi: '150 vạn' }
  }
];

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

      meaning: { vi: 'mọi người, các anh/chị (lịch sự, không tính mình)' }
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

      meaning: { vi: 'người ~ (hậu tố quốc tịch, đứng sau tên nước)' }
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
      meaning: { vi: 'mấy tuổi (cách hỏi thông thường)' }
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
      meaning: { vi: 'không (lời đáp, trái với "vâng")' }
    }
  ],
  phrases: [
    {
      word: 'はじめまして。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Rất hân hạnh được gặp bạn. (lần đầu gặp)' }
    },
    {
      word: 'どうぞよろしくお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Rất mong được giúp đỡ.' }
    },
    {
      word: 'お{名|な}{前|まえ}は{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Bạn tên là gì?' }
    },
    {
      word: '{失|しつ}{礼|れい}ですが。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Xin lỗi, cho hỏi... (mở đầu lịch sự)' }
    },
    {
      word: 'どこから{来|き}ましたか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Bạn đến từ đâu?' }
    },
    {
      word: 'アメリカから{来|き}ました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi đến từ Mỹ.' }
    },
    {
      word: 'こちらはアレックスさんです。',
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
          name: '山田',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'はじめまして。{私|わたし}はアレックス・リベラです。',
          meaning: { vi: 'Rất vui được gặp anh. Tôi là Alex Rivera.' }
        },
        {
          speakerId: 'alex',
          ja: 'アメリカから{来|き}ました。',
          meaning: { vi: 'Tôi đến từ Mỹ.' }
        },
        {
          speakerId: 'alex',
          ja: 'さくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。どうぞよろしくお{願|ねが}いします。',
          meaning: { vi: 'Tôi là nhân viên công ty Sakura. Rất mong được giúp đỡ.' }
        },
        {
          speakerId: 'yamada',
          ja: 'はじめまして。{山|やま}{田|だ}です。{日|に}{本|ほん}{語|ご}の{教|きょう}{師|し}です。どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Rất vui được gặp anh. Tôi là Yamada. Tôi là giáo viên tiếng Nhật. Rất mong được giúp đỡ.'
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
          ja: '{失|しつ}{礼|れい}ですが、お{名|な}{前|まえ}は{何|なん}ですか？',
          meaning: { vi: 'Xin lỗi, cho hỏi chị tên là gì?' }
        },
        {
          speakerId: 'maria',
          ja: 'マリア・コスタです。ブラジルから{来|き}ました。',
          meaning: { vi: 'Tôi là Maria Costa. Tôi đến từ Brazil.' }
        },
        {
          speakerId: 'alex',
          ja: 'マリアさんも{会|かい}{社|しゃ}{員|いん}ですか？',
          meaning: { vi: 'Chị Maria cũng là nhân viên công ty phải không?' }
        },
        {
          speakerId: 'maria',
          ja: 'はい、さくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Vâng, tôi là nhân viên công ty Sakura.' }
        },
        {
          speakerId: 'alex',
          ja: '{私|わたし}もさくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Tôi cũng là nhân viên công ty Sakura.' }
        }
      ]
    },
    {
      id: 'conv-3',
      title: { vi: 'Vị kia là ai?' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'マリアさん、あの{方|かた}はどなたですか？',
          meaning: { vi: 'Chị Maria, vị kia là ai ạ?' }
        },
        {
          speakerId: 'maria',
          ja: 'リンさんです。',
          meaning: { vi: 'Là chị Lin.' }
        },
        {
          speakerId: 'alex',
          ja: 'リンさんも{会|かい}{社|しゃ}{員|いん}ですか？',
          meaning: { vi: 'Chị Lin cũng là nhân viên công ty à?' }
        },
        {
          speakerId: 'maria',
          ja: 'いいえ、{会|かい}{社|しゃ}{員|いん}じゃありません。さくら{大|だい}{学|がく}の{研|けん}{究|きゅう}{者|しゃ}です。',
          meaning: {
            vi: 'Không, chị ấy không phải nhân viên công ty. Chị ấy là nhà nghiên cứu của trường đại học Sakura.'
          }
        }
      ]
    },
    {
      id: 'conv-4',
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
          ja: 'こちらはゆきちゃんです。',
          meaning: { vi: 'Đây là bé Yuki.' }
        },
        {
          speakerId: 'alex',
          ja: 'ゆきちゃんは{何|なん}{歳|さい}ですか？',
          meaning: { vi: 'Bé Yuki bao nhiêu tuổi?' }
        },
        {
          speakerId: 'maria',
          ja: '{9|きゅう}{歳|さい}です。',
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
          ja: '{田|た}{中|なか}さんは{先|せん}{生|せい}です。',
          meaning: { vi: 'Anh Tanaka là giáo viên.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'は',
          after: '{学|がく}{生|せい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Tôi là sinh viên.' }
        },
        {
          before: 'ワンさん',
          answer: 'は',
          after: '{医|い}{者|しゃ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Anh Wang là bác sĩ.' }
        },
        {
          before: 'ミラーさん',
          answer: 'は',
          after: '{銀|ぎん}{行|こう}{員|いん}です。',
          distractors: ['も', 'の', 'と'],
          meaning: { vi: 'Anh Miller là nhân viên ngân hàng.' }
        }
      ],
      title: { vi: 'N1 là N2 (câu khẳng định với です)' },
      explanation: {
        vi: 'は (đọc là "wa") đánh dấu chủ đề. です kết thúc câu lịch sự, tương đương "là".'
      },
      examples: [
        { ja: '{私|わたし}は{学|がく}{生|せい}です。', meaning: { vi: 'Tôi là học sinh.' } },
        {
          ja: 'アレックスさんは{会|かい}{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Anh Alex là nhân viên công ty.' }
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{医|い}{者|しゃ}じゃありません。',
          meaning: { vi: 'Tôi không phải là bác sĩ.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{会|かい}{社|しゃ}{員|いん}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'じゃありませんでした'],
          meaning: { vi: 'Tôi không phải là nhân viên công ty.' }
        },
        {
          before: 'ワンさんは{学|がく}{生|せい}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'ですか', 'じゃありませんでした'],
          meaning: { vi: 'Anh Wang không phải là sinh viên.' }
        },
        {
          before: 'あの{人|ひと}は{医|い}{者|しゃ}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'ですか'],
          meaning: { vi: 'Người kia không phải là bác sĩ.' }
        }
      ],
      title: { vi: 'N1 không phải là N2 (phủ định)' },
      explanation: {
        vi: 'Thay です bằng じゃありません hoặc ではありません để phủ định. Hai cách cùng nghĩa, nhưng ではありません trang trọng hơn, dùng khi phát biểu và trong văn viết. は trong ではありません đọc là "wa".'
      },
      examples: [
        {
          ja: '{私|わたし}は{会|かい}{社|しゃ}{員|いん}じゃありません。',
          meaning: { vi: 'Tôi không phải là nhân viên công ty.' }
        },
        {
          ja: 'アレックスさんは{医|い}{者|しゃ}じゃありません。',
          meaning: { vi: 'Anh Alex không phải là bác sĩ.' }
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      flashcardSentences: [
        {
          ja: 'マリアさんは{学|がく}{生|せい}ですか？',
          meaning: { vi: 'Chị Maria có phải là sinh viên không?' }
        },
        { ja: 'はい、{学|がく}{生|せい}です。', meaning: { vi: 'Vâng, tôi là sinh viên.' } },
        {
          ja: 'いいえ、{学|がく}{生|せい}じゃありません。',
          meaning: { vi: 'Không, tôi không phải là sinh viên.' }
        }
      ],
      clozes: [
        {
          before: '{学|がく}{生|せい}',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: { vi: 'Bạn là sinh viên phải không?' }
        },
        {
          before: 'あの{人|ひと}は{先|せん}{生|せい}',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: { vi: 'Người kia là giáo viên phải không?' }
        },
        {
          before: 'ワンさんはエンジニア',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: { vi: 'Anh Wang là kỹ sư phải không?' }
        }
      ],
      title: { vi: 'Câu hỏi với か' },
      explanation: {
        vi: 'Thêm か vào cuối câu để tạo câu hỏi, trật tự từ giữ nguyên như câu kể. Câu hỏi có từ để hỏi (だれ, {何|なん}{歳|さい}) cũng vậy: đặt từ để hỏi vào chỗ cần hỏi, rồi thêm か ở cuối. Đọc lên giọng ở cuối câu. Câu có か thường kết thúc bằng 。, không cần dấu chấm hỏi. Câu hỏi ngắn có thể dừng ở は, khi đó cần dấu ？: お{名|な}{前|まえ}は？ (tên bạn là...?).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Câu hỏi có/không thì trả lời はい、そうです ("vâng, đúng vậy") hoặc いいえ、ちがいます ("không, không phải"). Cũng có thể trả lời bằng cả câu - khẳng định (はい、～です) hoặc phủ định (いいえ、～じゃありません).'
        },
        examples: [
          {
            ja: '{学|がく}{生|せい}ですか？',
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
            ja: 'あの{人|ひと}は{先|せん}{生|せい}ですか？',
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
        ]
      }
    },
    {
      pattern: 'N も',
      flashcardSentences: [
        {
          ja: '{私|わたし}も{会|かい}{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Tôi cũng là nhân viên công ty.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'も',
          after: '{学|がく}{生|せい}です。',
          distractors: ['は', 'の', 'と'],
          meaning: { vi: 'Tôi cũng là sinh viên.' }
        },
        {
          before: 'アレックスさん',
          answer: 'も',
          after: '{会|かい}{社|しゃ}{員|いん}です。',
          distractors: ['は', 'の', 'と'],
          meaning: { vi: 'Anh Alex cũng là nhân viên công ty.' }
        },
        {
          before: 'ワンさん',
          answer: 'も',
          after: '{医|い}{者|しゃ}じゃありません。',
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
          ja: 'アレックスさんも{会|かい}{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Anh Alex cũng là nhân viên công ty.' }
        },
        { ja: '{私|わたし}も{学|がく}{生|せい}です。', meaning: { vi: 'Tôi cũng là học sinh.' } }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'ミラーさんはさくら{銀|ぎん}{行|こう}の{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Anh Miller là nhân viên của ngân hàng Sakura.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}はさくら{大|だい}{学|がく}',
          answer: 'の',
          after: '{学|がく}{生|せい}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Tôi là sinh viên trường đại học Sakura.' }
        },
        {
          before: 'ワンさんはさくら{病|びょう}{院|いん}',
          answer: 'の',
          after: '{医|い}{者|しゃ}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Anh Wang là bác sĩ của bệnh viện Sakura.' }
        },
        {
          before: 'ミラーさんは{IMC|アイエムシー}',
          answer: 'の',
          after: '{社|しゃ}{員|いん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: { vi: 'Anh Miller là nhân viên của công ty IMC.' }
        }
      ],
      title: { vi: 'の (nơi trực thuộc / thuộc về)' },
      explanation: {
        vi: 'の nối hai danh từ, danh từ chính đứng sau. Ở đây danh từ đầu (công ty, trường, quốc gia) cho biết danh từ sau thuộc nhóm nào. Danh từ đầu cũng có thể là môn dạy: {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい} (giáo viên tiếng Nhật). Nhân viên của một công ty nêu tên thì dùng {社|しゃ}{員|いん} (IMCの {社|しゃ}{員|いん}). {会|かい}{社|しゃ}{員|いん} chỉ nói về nghề, không nêu công ty.'
      },
      examples: [
        {
          ja: '{私|わたし}はさくら{大|だい}{学|がく}の{学|がく}{生|せい}です。',
          meaning: { vi: 'Tôi là sinh viên trường đại học Sakura.' }
        },
        {
          ja: 'あの{人|ひと}は{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}です。',
          meaning: { vi: 'Người kia là giáo viên tiếng Nhật.' }
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      flashcardSentences: [
        {
          ja: 'あの{人|ひと}はだれですか？',
          meaning: { vi: 'Người kia là ai? (hỏi bình thường, không phải cách hỏi kính trọng)' }
        },
        {
          ja: 'あの{方|かた}はどなたですか？',
          meaning: { vi: 'Vị kia là ai ạ? (hỏi kính trọng)' }
        },
        { ja: 'あの{人|ひと}はミラーさんです。', meaning: { vi: 'Người kia là anh Miller.' } }
      ],
      clozes: [
        {
          before: 'あの{人|ひと}は',
          answer: 'だれ',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { vi: 'Người kia là ai?' }
        },
        {
          before: 'あの{方|かた}は',
          answer: 'どなた',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { vi: 'Vị kia là ai ạ? (hỏi lịch sự)' }
        },
        {
          before: '{IMC|アイエムシー}の{社|しゃ}{員|いん}は',
          answer: 'だれ',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: { vi: 'Nhân viên của công ty IMC là ai?' }
        }
      ],
      title: { vi: 'Hỏi "ai" (だれ / どなた)' },
      explanation: {
        vi: 'Dùng だれ để hỏi người đó là ai. どなた là cách nói lịch sự, dùng với あの{方|かた}.'
      },

      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng N1 は N2 です, nêu tên hoặc vai trò của người đó.' },
        examples: [
          {
            ja: 'あの{人|ひと}はだれですか？',
            meaning: { vi: 'Người kia là ai?' },

            dialogueGroup: 'qa-1-6-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'あの{人|ひと}はアレックスさんです。',
            meaning: { vi: 'Người kia là anh Alex.' },

            dialogueGroup: 'qa-1-6-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'あの{方|かた}はどなたですか？',
            meaning: { vi: 'Vị kia là ai? (lịch sự)' },

            dialogueGroup: 'qa-1-6-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'あの{方|かた}は{山|やま}{田|だ}{先|せん}{生|せい}です。',
            meaning: { vi: 'Vị kia là thầy Yamada.' },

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
          meaning: {
            vi: 'Anh Tanaka bao nhiêu tuổi? (hỏi thẳng tuổi, không phải cách hỏi kính trọng)'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんはおいくつですか？',
          meaning: { vi: 'Anh Yamada bao nhiêu tuổi ạ? (hỏi lịch sự, kính trọng)' }
        },
        { ja: '{26|にじゅうろく}{歳|さい}です。', meaning: { vi: 'Tôi 26 tuổi.' } },
        { ja: 'はたちです。', meaning: { vi: 'Tôi 20 tuổi.' } }
      ],

      clozes: [
        {
          before: 'ゆきちゃんは',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { vi: 'Bé Yuki mấy tuổi?' }
        },
        {
          before: '{山|やま}{田|だ}さんは',
          answer: 'おいくつ',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { vi: 'Anh Yamada bao nhiêu tuổi ạ? (hỏi lịch sự)' }
        },
        {
          before: 'たろう{君|くん}は',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: { vi: 'Bé Taro mấy tuổi?' }
        }
      ],
      title: { vi: 'Hỏi tuổi ({何|なん}{歳|さい} / おいくつ)' },

      explanation: { vi: 'Dùng {何|なん}{歳|さい} để hỏi tuổi. おいくつ là cách nói lịch sự.' },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng số + {歳|さい}. 20 tuổi đọc đặc biệt là はたち. Cách đọc số xem ở phần Tham khảo cuối bài.'
        },

        examples: [
          {
            ja: 'アレックスさんは{何|なん}{歳|さい}ですか？',
            meaning: { vi: 'Anh Alex bao nhiêu tuổi?' },

            dialogueGroup: 'qa-1-7-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{26|にじゅうろく}{歳|さい}です。',
            meaning: { vi: 'Anh ấy 26 tuổi.' },

            dialogueGroup: 'qa-1-7-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'おいくつですか？',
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
        ]
      }
    },
    {
      pattern: '〜さん',
      flashcardSentences: [
        { ja: 'こちらは{山|やま}{田|だ}さんです。', meaning: { vi: 'Đây là anh Yamada.' } }
      ],
      clozes: [
        {
          before: 'あの{人|ひと}はアレックス',
          answer: 'さん',
          after: 'です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { vi: 'Người kia là anh Alex.' }
        },
        {
          before: '{山|やま}{田|だ}',
          answer: 'さん',
          after: 'は{先|せん}{生|せい}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { vi: 'Anh Yamada là giáo viên.' }
        },
        {
          before: 'ミラー',
          answer: 'さん',
          after: 'はアメリカ{人|じん}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: { vi: 'Anh Miller là người Mỹ.' }
        }
      ],
      title: { vi: 'Hậu tố lịch sự さん' },
      explanation: {
        vi: 'Thêm さん sau tên người khác. Không thêm vào tên của chính mình. Với trẻ nhỏ thì dùng ちゃん. Khi đã biết tên, gọi bằng tên + さん, không dùng あなた. あなた chủ yếu dùng giữa vợ chồng, người yêu, nói với người khác dễ gây ấn tượng không tốt. Chưa biết tên thì thường bỏ luôn từ chỉ người nghe. Ví dụ: {学|がく}{生|せい}ですか (bạn là học sinh à?).'
      },
      examples: [
        { ja: 'あの{人|ひと}はアレックスさんです。', meaning: { vi: 'Người kia là anh Alex.' } },
        { ja: '{私|わたし}はアレックスです。', meaning: { vi: 'Tôi là Alex.' } },
        { ja: 'ゆきちゃんは{9|きゅう}{歳|さい}です。', meaning: { vi: 'Bé Yuki 9 tuổi.' } }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Số đếm từ 0 đến 10' },
      includeInQuiz: false,
      intro: {
        vi: 'Học thuộc 11 số này trước, mọi số lớn hơn đều ghép từ đây. Số 4, 7, 9 có nhiều cách đọc, tùy từ đi sau.'
      },
      items: DIGIT_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [{ vi: 'Số' }, { vi: 'Cách đọc' }, { vi: 'Cách đọc khác' }],
        rows: DIGIT_ROWS
      },
      notes: [{ vi: 'Khi ghép số lớn hoặc đọc giá tiền, hãy dùng よん, なな, きゅう.' }]
    },
    {
      kind: 'vocab',
      title: { vi: 'Ghép số từ 11 đến 99' },
      includeInQuiz: false,
      intro: {
        vi: 'Đọc hàng chục trước, hàng đơn vị sau, không thêm từ nào ở giữa. Từ 20 trở lên thì nói số chục rồi đến じゅう: 20 là "hai mười" (にじゅう). Riêng 10 chỉ nói じゅう, không nói いちじゅう.'
      },
      items: TENS_ROWS.flatMap((row) => row.words),
      compare: { columns: [{ vi: 'Số' }, { vi: 'Cách đọc' }, { vi: 'Cách ghép' }], rows: TENS_ROWS }
    },
    {
      kind: 'vocab',
      title: { vi: 'Hàng trăm và hàng nghìn' },
      includeInQuiz: false,
      intro: {
        vi: 'Ghép chữ số với ひゃく (trăm) hoặc せん (nghìn). 100 chỉ nói ひゃく, 1.000 chỉ nói せん, không thêm いち.'
      },
      items: HUNDRED_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [{ vi: 'Chữ số' }, { vi: 'Hàng trăm' }, { vi: 'Hàng nghìn' }],
        rows: HUNDRED_ROWS
      },
      notes: [
        {
          vi: 'Có 5 số bị biến âm, cần nhớ riêng: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3.000 (さんぜん), 8.000 (はっせん).'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Hàng vạn trở lên' },
      includeInQuiz: false,
      intro: {
        vi: 'Tiếng Việt tách số lớn theo nhóm 3 chữ số (nghìn, triệu, tỷ), còn tiếng Nhật tách theo nhóm 4 chữ số: まん (vạn, 4 số 0) rồi đến おく (ức, 8 số 0). Vì vậy tiếng Nhật không có từ riêng cho "triệu": 1 triệu là 100 vạn.'
      },
      items: MYRIAD_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [{ vi: 'Số' }, { vi: 'Cách đọc' }, { vi: 'Cách hiểu' }],
        rows: MYRIAD_ROWS
      },
      notes: [
        { vi: 'Khác với 100 và 1.000, số 10.000 phải nói đủ いちまん, không nói まん một mình.' }
      ]
    },
    {
      kind: 'steps',
      title: { vi: 'Cách đọc một số lớn' },
      intro: { vi: 'Ví dụ với số 125.680:' },
      steps: [
        {
          text: { vi: 'Bỏ dấu chấm, đếm từ phải sang trái và tách mỗi nhóm 4 chữ số: 12 và 5680.' }
        },
        {
          text: {
            vi: 'Đọc nhóm bên trái như một số bình thường, rồi thêm まん: 12 là じゅうに, vậy là じゅうにまん.'
          }
        },
        {
          text: {
            vi: 'Đọc tiếp nhóm bên phải theo thứ tự nghìn, trăm, chục, đơn vị: ごせん, ろっぴゃく, はちじゅう.'
          }
        },
        { text: { vi: 'Nối lại: じゅうにまんごせんろっぴゃくはちじゅう.' } }
      ],
      notes: [
        {
          vi: 'Hàng nào là số 0 thì bỏ qua, không đọc gì và không có từ như "lẻ", "linh": 105 là ひゃくご.'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Ví dụ ghép số lớn' },
      includeInQuiz: false,
      intro: { vi: 'Hãy che cột giữa, thử tự đọc rồi bấm vào để nghe và so lại.' },
      items: BIG_ROWS.flatMap((row) => row.words),
      compare: { columns: [{ vi: 'Số' }, { vi: 'Cách đọc' }, { vi: 'Cách ghép' }], rows: BIG_ROWS }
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
    }
  ]
};
