import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson, ReferenceCompareRow } from '@/constants/courses/types.ts';

/** 0 to 10, then 100, 1.000, 10.000 and 100 million (億): every other number is made of these. */
const BASE_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: '0',
      en: '0'
    },
    words: [
      {
        word: 'ゼロ',
        partOfSpeech: 'noun',
        meaning: {
          vi: 'zero - số 0',
          en: '0'
        }
      }
    ],
    note: {
      vi: 'cũng đọc là れい',
      en: 'also read れい'
    }
  },
  {
    label: {
      vi: '1',
      en: '1'
    },
    words: [
      {
        word: '{一|いち}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '1',
          en: '1'
        }
      }
    ]
  },
  {
    label: {
      vi: '2',
      en: '2'
    },
    words: [
      {
        word: '{二|に}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '2',
          en: '2'
        }
      }
    ]
  },
  {
    label: {
      vi: '3',
      en: '3'
    },
    words: [
      {
        word: '{三|さん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '3',
          en: '3'
        }
      }
    ]
  },
  {
    label: {
      vi: '4',
      en: '4'
    },
    words: [
      {
        word: '{四|よん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '4',
          en: '4'
        }
      }
    ],
    note: {
      vi: 'cũng đọc là し, hoặc よ trong một số từ như よじ (4 giờ), よえん (4 yên). Khi ghép số lớn như 40, 400, 4.000 thì dùng よん',
      en: "also read し, or よ in some words such as よじ (4 o'clock) and よえん (4 yen). In larger numbers such as 40, 400 and 4,000, use よん"
    }
  },
  {
    label: {
      vi: '5',
      en: '5'
    },
    words: [
      {
        word: '{五|ご}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '5',
          en: '5'
        }
      }
    ]
  },
  {
    label: {
      vi: '6',
      en: '6'
    },
    words: [
      {
        word: '{六|ろく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '6',
          en: '6'
        }
      }
    ]
  },
  {
    label: {
      vi: '7',
      en: '7'
    },
    words: [
      {
        word: '{七|なな}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '7',
          en: '7'
        }
      }
    ],
    note: {
      vi: 'cũng đọc là しち, khi ghép số lớn hoặc đọc giá tiền thì dùng なな',
      en: 'also read しち; use なな in larger numbers and in prices'
    }
  },
  {
    label: {
      vi: '8',
      en: '8'
    },
    words: [
      {
        word: '{八|はち}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '8',
          en: '8'
        }
      }
    ]
  },
  {
    label: {
      vi: '9',
      en: '9'
    },
    words: [
      {
        word: '{九|きゅう}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '9',
          en: '9'
        }
      }
    ],
    note: {
      vi: 'cũng đọc là く, khi ghép số lớn hoặc đọc giá tiền thì dùng きゅう',
      en: 'also read く; use きゅう in larger numbers and in prices'
    }
  },
  {
    label: {
      vi: '10',
      en: '10'
    },
    words: [
      {
        word: '{十|じゅう}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '10',
          en: '10'
        }
      }
    ],
    note: {
      vi: 'không thêm いち',
      en: 'no いち in front'
    }
  },
  {
    label: {
      vi: '100',
      en: '100'
    },
    words: [
      {
        word: '{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '100',
          en: '100'
        }
      }
    ],
    note: {
      vi: 'không thêm いち',
      en: 'no いち in front'
    }
  },
  {
    label: {
      vi: '1.000',
      en: '1,000'
    },
    words: [
      {
        word: '{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '1.000',
          en: '1,000'
        }
      }
    ],
    note: {
      vi: 'không thêm いち',
      en: 'no いち in front'
    }
  },
  {
    label: {
      vi: '10.000',
      en: '10,000'
    },
    words: [
      {
        word: '{一|いち}{万|まん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '10.000',
          en: '10,000'
        }
      }
    ],
    note: {
      vi: '1 vạn, luôn có いち, không nói まん một mình',
      en: 'a new unit, まん = 10,000. Always say いち: まん is never used alone'
    }
  },
  {
    label: {
      vi: '100 triệu',
      en: '100 million'
    },
    words: [
      {
        word: '{一|いち}{億|おく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '100 triệu',
          en: '100 million'
        }
      }
    ],
    note: {
      vi: '1 ức, luôn có いち',
      en: 'the next unit, おく = 100 million. It always has いち too'
    }
  }
];

/** Hundreds next to thousands, one digit a row. */
const HUNDRED_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: '2',
      en: '2'
    },
    words: [
      {
        word: '{二|に}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '200',
          en: '200'
        }
      },
      {
        word: '{二|に}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '2.000',
          en: '2,000'
        }
      }
    ]
  },
  {
    label: {
      vi: '3',
      en: '3'
    },
    words: [
      {
        word: '{三|さん}{百|びゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '300',
          en: '300'
        }
      },
      {
        word: '{三|さん}{千|ぜん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '3.000',
          en: '3,000'
        }
      }
    ]
  },
  {
    label: {
      vi: '4',
      en: '4'
    },
    words: [
      {
        word: '{四|よん}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '400',
          en: '400'
        }
      },
      {
        word: '{四|よん}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '4.000',
          en: '4,000'
        }
      }
    ]
  },
  {
    label: {
      vi: '5',
      en: '5'
    },
    words: [
      {
        word: '{五|ご}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '500',
          en: '500'
        }
      },
      {
        word: '{五|ご}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '5.000',
          en: '5,000'
        }
      }
    ]
  },
  {
    label: {
      vi: '6',
      en: '6'
    },
    words: [
      {
        word: '{六|ろっ}{百|ぴゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '600',
          en: '600'
        }
      },
      {
        word: '{六|ろく}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '6.000',
          en: '6,000'
        }
      }
    ]
  },
  {
    label: {
      vi: '7',
      en: '7'
    },
    words: [
      {
        word: '{七|なな}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '700',
          en: '700'
        }
      },
      {
        word: '{七|なな}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '7.000',
          en: '7,000'
        }
      }
    ]
  },
  {
    label: {
      vi: '8',
      en: '8'
    },
    words: [
      {
        word: '{八|はっ}{百|ぴゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '800',
          en: '800'
        }
      },
      {
        word: '{八|はっ}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '8.000',
          en: '8,000'
        }
      }
    ]
  },
  {
    label: {
      vi: '9',
      en: '9'
    },
    words: [
      {
        word: '{九|きゅう}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '900',
          en: '900'
        }
      },
      {
        word: '{九|きゅう}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '9.000',
          en: '9,000'
        }
      }
    ]
  }
];

/** How numbers under 10.000 are put together. */
const JOINED_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: '11',
      en: '11'
    },
    words: [
      {
        word: '{十|じゅう}{一|いち}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '11',
          en: '11'
        }
      }
    ],
    note: {
      vi: '10 + 1',
      en: '10 + 1'
    }
  },
  {
    label: {
      vi: '20',
      en: '20'
    },
    words: [
      {
        word: '{二|に}{十|じゅう}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '20',
          en: '20'
        }
      }
    ],
    note: {
      vi: '2 x 10',
      en: '2 x 10'
    }
  },
  {
    label: {
      vi: '25',
      en: '25'
    },
    words: [
      {
        word: '{二|に}{十|じゅう}{五|ご}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '25',
          en: '25'
        }
      }
    ],
    note: {
      vi: '2 x 10 + 5',
      en: '2 x 10 + 5'
    }
  },
  {
    label: {
      vi: '99',
      en: '99'
    },
    words: [
      {
        word: '{九|きゅう}{十|じゅう}{九|きゅう}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '99',
          en: '99'
        }
      }
    ],
    note: {
      vi: '9 x 10 + 9',
      en: '9 x 10 + 9'
    }
  },
  {
    label: {
      vi: '105',
      en: '105'
    },
    words: [
      {
        word: '{百|ひゃく}{五|ご}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '105',
          en: '105'
        }
      }
    ],
    note: {
      vi: '100 + 5',
      en: '100 + 5'
    }
  },
  {
    label: {
      vi: '365',
      en: '365'
    },
    words: [
      {
        word: '{三|さん}{百|びゃく}{六|ろく}{十|じゅう}{五|ご}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '365',
          en: '365'
        }
      }
    ],
    note: {
      vi: '300 + 60 + 5',
      en: '300 + 60 + 5'
    }
  },
  {
    label: {
      vi: '2.026',
      en: '2,026'
    },
    words: [
      {
        word: '{二|に}{千|せん}{二|に}{十|じゅう}{六|ろく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '2.026',
          en: '2,026'
        }
      }
    ],
    note: {
      vi: '2.000 + 20 + 6',
      en: '2,000 + 20 + 6'
    }
  },
  {
    label: {
      vi: '3.600',
      en: '3,600'
    },
    words: [
      {
        word: '{三|さん}{千|ぜん}{六|ろっ}{百|ぴゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '3.600',
          en: '3,600'
        }
      }
    ],
    note: {
      vi: '3.000 + 600',
      en: '3,000 + 600'
    }
  }
];

/** Japanese groups big numbers by four digits, each group closed by 万. */
const MYRIAD_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: '12.500',
      en: '12,500'
    },
    words: [
      {
        word: '{一|いち}{万|まん}{二|に}{千|せん}{五|ご}{百|ひゃく}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '12.500',
          en: '12,500'
        }
      }
    ],
    note: {
      vi: '1 vạn + 2.000 + 500',
      en: '1 x 10,000 + 2,000 + 500'
    }
  },
  {
    label: {
      vi: '38.000',
      en: '38,000'
    },
    words: [
      {
        word: '{三|さん}{万|まん}{八|はっ}{千|せん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '38.000',
          en: '38,000'
        }
      }
    ],
    note: {
      vi: '3 vạn + 8.000',
      en: '3 x 10,000 + 8,000'
    }
  },
  {
    label: {
      vi: '100.000',
      en: '100,000'
    },
    words: [
      {
        word: '{十|じゅう}{万|まん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '100.000',
          en: '100,000'
        }
      }
    ],
    note: {
      vi: '10 vạn',
      en: '10 x 10,000'
    }
  },
  {
    label: {
      vi: '125.680',
      en: '125,680'
    },
    words: [
      {
        word: '{十|じゅう}{二|に}{万|まん}{五|ご}{千|せん}{六|ろっ}{百|ぴゃく}{八|はち}{十|じゅう}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '125.680',
          en: '125,680'
        }
      }
    ],
    note: {
      vi: '12 vạn + 5.000 + 600 + 80',
      en: '12 x 10,000 + 5,000 + 600 + 80'
    }
  },
  {
    label: {
      vi: '1 triệu',
      en: '1 million'
    },
    words: [
      {
        word: '{百|ひゃく}{万|まん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '1 triệu',
          en: '1 million'
        }
      }
    ],
    note: {
      vi: '100 vạn',
      en: '100 x 10,000'
    }
  },
  {
    label: {
      vi: '10 triệu',
      en: '10 million'
    },
    words: [
      {
        word: '{一|いっ}{千|せん}{万|まん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '10 triệu',
          en: '10 million'
        }
      }
    ],
    note: {
      vi: '1.000 vạn',
      en: '1,000 x 10,000'
    }
  },
  {
    label: {
      vi: '250 triệu',
      en: '250 million'
    },
    words: [
      {
        word: '{二|に}{億|おく}{五|ご}{千|せん}{万|まん}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '250 triệu',
          en: '250 million'
        }
      }
    ],
    note: {
      vi: '2 ức + 5.000 vạn',
      en: '2 x 100 million + 5,000 x 10,000'
    }
  }
];

/** Ages: number + 歳, with the sound changes. */
const AGE_ROWS: ReferenceCompareRow<Bilingual>[] = [
  {
    label: {
      vi: '1 tuổi',
      en: '1 year old'
    },
    words: [
      {
        word: '{一|いっ}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '1 tuổi',
          en: '1 year old'
        }
      }
    ],
    note: {
      vi: 'いち → いっ',
      en: 'いち → いっ'
    }
  },
  {
    label: {
      vi: '4 tuổi',
      en: '4 years old'
    },
    words: [
      {
        word: '{四|よん}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '4 tuổi',
          en: '4 years old'
        }
      }
    ],
    note: {
      vi: 'dùng よん',
      en: 'use よん'
    }
  },
  {
    label: {
      vi: '7 tuổi',
      en: '7 years old'
    },
    words: [
      {
        word: '{七|なな}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '7 tuổi',
          en: '7 years old'
        }
      }
    ],
    note: {
      vi: 'dùng なな',
      en: 'use なな'
    }
  },
  {
    label: {
      vi: '8 tuổi',
      en: '8 years old'
    },
    words: [
      {
        word: '{八|はっ}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '8 tuổi',
          en: '8 years old'
        }
      }
    ],
    note: {
      vi: 'はち → はっ',
      en: 'はち → はっ'
    }
  },
  {
    label: {
      vi: '9 tuổi',
      en: '9 years old'
    },
    words: [
      {
        word: '{九|きゅう}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '9 tuổi',
          en: '9 years old'
        }
      }
    ],
    note: {
      vi: 'dùng きゅう',
      en: 'use きゅう'
    }
  },
  {
    label: {
      vi: '10 tuổi',
      en: '10 years old'
    },
    words: [
      {
        word: '{十|じゅっ}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '10 tuổi',
          en: '10 years old'
        }
      }
    ],
    note: {
      vi: 'じゅう → じゅっ (cũng đọc là じっさい)',
      en: 'じゅう → じゅっ (also read じっさい)'
    }
  },
  {
    label: {
      vi: '20 tuổi',
      en: '20 years old'
    },
    words: [
      {
        word: '{二十歳|はたち}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '20 tuổi',
          en: '20 years old'
        }
      }
    ],
    note: {
      vi: 'từ riêng, không theo cách ghép số + さい',
      en: 'a word of its own, not number + さい'
    }
  },
  {
    label: {
      vi: '25 tuổi',
      en: '25 years old'
    },
    words: [
      {
        word: '{二|に}{十|じゅう}{五|ご}{歳|さい}',
        partOfSpeech: 'noun',
        meaning: {
          vi: '25 tuổi',
          en: '25 years old'
        }
      }
    ]
  }
];

/** Minna no Nihongo Shokyu I - Lesson 1 (Introductions (は, です, も, の)). */
export const n5Lesson1: Lesson<Bilingual> = {
  id: 'lesson-1',
  number: 1,
  title: {
    vi: 'Tôi là Tanaka',
    en: "I'm Tanaka"
  },
  focus: {
    vi: 'Giới thiệu bản thân và người khác: nói quốc tịch, nghề nghiệp, nơi làm việc hoặc nơi học với は, です, も và の.',
    en: 'Introduce yourself and other people: nationality, job, and where someone works or studies, with は, です, も and の.'
  },
  vocab: [
    {
      word: '{私|わたし}',
      partOfSpeech: 'pronoun',

      meaning: {
        vi: 'tôi',
        en: 'I, me'
      }
    },
    {
      word: '{私|わたし}たち',
      partOfSpeech: 'pronoun',

      meaning: {
        vi: 'chúng tôi, chúng ta',
        en: 'we, us'
      }
    },
    {
      word: 'あなた',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'bạn, anh, chị, ...',
        en: 'you'
      }
    },
    {
      word: 'あの{人|ひと}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'người kia, người đó',
        en: 'that person (over there)'
      }
    },
    {
      word: 'あの{方|かた}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'vị kia (lịch sự)',
        en: 'that person (over there; polite)'
      }
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',

      meaning: {
        vi: 'mọi người, các anh/chị (lịch sự, không tính mình)',
        en: 'everyone, all of you (polite; does not include yourself)'
      }
    },
    {
      word: '〜さん',
      partOfSpeech: 'suffix',
      speech: 'さん',
      meaning: {
        vi: 'anh ~, chị ~, ông ~, bà ~, ... (hậu tố lịch sự, đứng sau tên)',
        en: 'Mr. ~, Ms. ~, ... (polite suffix, added after a name)'
      }
    },
    {
      word: '〜ちゃん',
      partOfSpeech: 'suffix',
      speech: 'ちゃん',
      meaning: {
        vi: 'bé ~ (hậu tố thân mật, nhất là với bé gái)',
        en: 'little ~ (affectionate suffix, especially for girls)'
      }
    },
    {
      word: '〜{君|くん}',
      partOfSpeech: 'suffix',
      speech: 'くん',

      meaning: {
        vi: 'bé ~, cậu ~, ... (hậu tố thân mật, nhất là với bé trai)',
        en: 'little ~, young ~, ... (friendly suffix, especially for boys)'
      }
    },
    {
      word: '〜{人|じん}',
      partOfSpeech: 'suffix',
      speech: 'じん',

      meaning: {
        vi: 'người ~ (hậu tố quốc tịch, đứng sau tên nước)',
        en: 'person from ~ (nationality suffix, added after a country name)'
      }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'thầy, cô, giáo viên (cách gọi kính trọng, không nói về mình)',
        en: 'teacher (respectful; not used for yourself)'
      }
    },
    {
      word: '{教|きょう}{師|し}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'giáo viên (tên nghề, dùng khi nói nghề của mình)',
        en: 'teacher (the name of the job, used for yourself)'
      }
    },
    {
      word: '{学|がく}{生|せい}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'sinh viên, học sinh (không dùng cho trẻ tiểu học)',
        en: 'student (not used for children in elementary school)'
      }
    },
    {
      word: '{会|かい}{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'nhân viên công ty (nói chung, không nêu tên công ty)',
        en: 'company employee (in general, the company is not named)'
      }
    },
    {
      word: '{社|しゃ}{員|いん}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'nhân viên (dùng khi có nêu tên công ty)',
        en: 'employee (used when the company is named)'
      }
    },
    {
      word: '{銀|ぎん}{行|こう}{員|いん}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'nhân viên ngân hàng',
        en: 'bank employee'
      }
    },
    {
      word: '{医|い}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'bác sĩ',
        en: 'doctor'
      }
    },
    {
      word: '{研|けん}{究|きゅう}{者|しゃ}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'nhà nghiên cứu',
        en: 'researcher'
      }
    },
    {
      word: 'エンジニア',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'engineer - kỹ sư',
        en: 'engineer'
      }
    },
    {
      word: '{大|だい}{学|がく}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'trường đại học',
        en: 'university'
      }
    },
    {
      word: '{病|びょう}{院|いん}',
      partOfSpeech: 'noun',

      meaning: {
        vi: 'bệnh viện',
        en: 'hospital'
      }
    },
    {
      word: 'だれ',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'ai (cách hỏi thông thường)',
        en: 'who (the ordinary way to ask)'
      }
    },
    {
      word: 'どなた',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'ai, vị nào (lịch sự)',
        en: 'who (polite)'
      }
    },
    {
      word: '〜{歳|さい}',
      partOfSpeech: 'suffix',
      speech: 'さい',

      meaning: {
        vi: '~ tuổi',
        en: '~ years old'
      }
    },
    {
      word: '{何|なん}{歳|さい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mấy tuổi, bao nhiêu tuổi (cách hỏi thông thường)',
        en: 'how old (the ordinary way to ask)'
      }
    },
    {
      word: 'おいくつ',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'bao nhiêu tuổi (lịch sự)',
        en: 'how old (polite)'
      }
    },
    {
      word: 'はい',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'vâng, đúng',
        en: "yes, that's right"
      }
    },
    {
      word: 'いいえ',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'không (lời đáp, trái với "vâng")',
        en: 'no'
      }
    }
  ],
  phrases: [
    {
      word: 'はじめまして。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Rất vui được gặp anh/chị. (lần đầu gặp)',
        en: 'Nice to meet you. (when meeting for the first time)'
      }
    },
    {
      word: 'どうぞよろしくお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Rất mong được giúp đỡ.',
        en: 'I look forward to your support.'
      }
    },
    {
      word: 'お{名|な}{前|まえ}は{何|なん}ですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị tên là gì?',
        en: 'What is your name?'
      }
    },
    {
      word: '{失|しつ}{礼|れい}ですが。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin lỗi, cho hỏi... (mở đầu lịch sự khi hỏi tên, tuổi, ...)',
        en: 'Excuse me, may I ask... (a polite opening before asking for a name, an age, ...)'
      }
    },
    {
      word: 'どこから{来|き}ましたか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị đến từ đâu?',
        en: 'Where are you from?'
      }
    },
    {
      word: 'アメリカから{来|き}ました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi đến từ Mỹ.',
        en: "I'm from the US."
      }
    },
    {
      word: 'こちらはアレックスさんです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Đây là anh Alex.',
        en: 'This is Alex.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-1',
      title: {
        vi: 'Lần đầu gặp mặt',
        en: 'Meeting for the first time'
      },
      summary: {
        vi: 'Anh Alex gặp anh Yamada lần đầu, hai người tự giới thiệu.',
        en: 'Alex meets Mr. Yamada for the first time, and they introduce themselves.'
      },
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
          meaning: {
            vi: 'Rất vui được gặp anh. Tôi là Alex Rivera.',
            en: "Nice to meet you. I'm Alex Rivera."
          }
        },
        {
          speakerId: 'alex',
          ja: 'アメリカから{来|き}ました。',
          meaning: {
            vi: 'Tôi đến từ Mỹ.',
            en: "I'm from the US."
          }
        },
        {
          speakerId: 'alex',
          ja: 'さくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Tôi là nhân viên công ty Sakura. Rất mong được giúp đỡ.',
            en: "I'm an employee of Sakura Trading. I look forward to your support."
          }
        },
        {
          speakerId: 'yamada',
          ja: 'はじめまして。{山|やま}{田|だ}です。{日|に}{本|ほん}{語|ご}の{教|きょう}{師|し}です。どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Rất vui được gặp anh. Tôi là Yamada. Tôi là giáo viên tiếng Nhật. Rất mong được giúp đỡ.',
            en: "Nice to meet you. I'm Yamada. I'm a Japanese language teacher. I look forward to your support."
          }
        }
      ]
    },
    {
      id: 'conv-2',
      title: {
        vi: 'Làm cùng công ty',
        en: 'Working at the same company'
      },
      summary: {
        vi: 'Anh Alex làm quen với chị Maria và hỏi về công việc của chị.',
        en: 'Alex gets to know Maria and asks about her job.'
      },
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
          meaning: {
            vi: 'Rất vui được gặp chị. Tôi là Alex. Tôi là nhân viên công ty. Xin lỗi, cho hỏi chị tên là gì?',
            en: "Nice to meet you. I'm Alex. I'm a company employee. Excuse me, may I ask your name?"
          }
        },
        {
          speakerId: 'maria',
          ja: 'はじめまして。マリア・コスタです。ブラジルから{来|き}ました。',
          meaning: {
            vi: 'Rất vui được gặp anh. Tôi là Maria Costa. Tôi đến từ Brazil.',
            en: "Nice to meet you. I'm Maria Costa. I'm from Brazil."
          }
        },
        {
          speakerId: 'alex',
          ja: 'マリアさんも{会|かい}{社|しゃ}{員|いん}ですか？',
          meaning: {
            vi: 'Chị Maria cũng là nhân viên công ty phải không?',
            en: 'Are you a company employee too, Maria?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'はい、さくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。',
          meaning: {
            vi: 'Vâng, tôi là nhân viên công ty Sakura.',
            en: "Yes, I'm an employee of Sakura Trading."
          }
        },
        {
          speakerId: 'alex',
          ja: '{私|わたし}もさくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Tôi cũng là nhân viên công ty Sakura. Rất mong được giúp đỡ.',
            en: "I'm an employee of Sakura Trading too. I look forward to your support."
          }
        },
        {
          speakerId: 'maria',
          ja: 'どうぞよろしくお{願|ねが}いします。',
          meaning: {
            vi: 'Rất mong được giúp đỡ.',
            en: 'I look forward to your support.'
          }
        }
      ]
    },
    {
      id: 'conv-3',
      title: {
        vi: 'Vị kia là ai?',
        en: 'Who is that?'
      },
      summary: {
        vi: 'Anh Alex hỏi chị Maria về một người anh chưa quen.',
        en: "Alex asks Maria about someone he doesn't know yet."
      },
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
          ja: 'マリアさん、あの{方|かた}はどなたですか？',
          meaning: {
            vi: 'Chị Maria, vị kia là ai ạ?',
            en: 'Maria, who is that person over there?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'リンさんです。',
          meaning: {
            vi: 'Là chị Lin.',
            en: "That's Ms. Lin."
          }
        },
        {
          speakerId: 'alex',
          ja: 'リンさんも{会|かい}{社|しゃ}{員|いん}ですか？',
          meaning: {
            vi: 'Chị Lin cũng là nhân viên công ty à?',
            en: 'Is Ms. Lin a company employee too?'
          }
        },
        {
          speakerId: 'maria',
          ja: 'いいえ、{会|かい}{社|しゃ}{員|いん}じゃありません。さくら{大|だい}{学|がく}の{研|けん}{究|きゅう}{者|しゃ}です。',
          meaning: {
            vi: 'Không, chị ấy không phải nhân viên công ty. Chị ấy là nhà nghiên cứu của trường đại học Sakura.',
            en: "No, she isn't a company employee. She's a researcher at Sakura University."
          }
        }
      ]
    },
    {
      id: 'conv-4',
      title: {
        vi: 'Giới thiệu Yuki',
        en: 'Introducing Yuki'
      },
      summary: {
        vi: 'Chị Maria giới thiệu một bé gái với anh Alex.',
        en: 'Maria introduces a little girl to Alex.'
      },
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
          meaning: {
            vi: 'Đây là bé Yuki.',
            en: 'This is Yuki.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'はじめまして。アレックスです。ゆきちゃんは{何|なん}{歳|さい}ですか？',
          meaning: {
            vi: 'Rất vui được gặp cháu. Chú là Alex. Yuki mấy tuổi rồi?',
            en: "Nice to meet you. I'm Alex. How old are you, Yuki?"
          }
        },
        {
          speakerId: 'yuki',
          ja: '{９|きゅう}{歳|さい}です。',
          meaning: {
            vi: 'Cháu 9 tuổi ạ.',
            en: "I'm 9."
          }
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
          meaning: {
            vi: 'Anh Yamada là giáo viên.',
            en: 'Mr. Yamada is a teacher.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'は',
          after: '{学|がく}{生|せい}です。',
          distractors: ['も', 'の', 'と'],
          meaning: {
            vi: 'Tôi là sinh viên.',
            en: 'I am a student.'
          }
        },
        {
          before: 'ワンさん',
          answer: 'は',
          after: '{医|い}{者|しゃ}です。',
          distractors: ['も', 'の', 'と'],
          meaning: {
            vi: 'Anh Wang là bác sĩ.',
            en: 'Mr. Wang is a doctor.'
          }
        },
        {
          before: 'ミラーさん',
          answer: 'は',
          after: '{会|かい}{社|しゃ}{員|いん}です。',
          distractors: ['も', 'の', 'と'],
          meaning: {
            vi: 'Anh Miller là nhân viên công ty.',
            en: 'Mr. Miller is a company employee.'
          }
        }
      ],
      title: {
        vi: 'N1 là N2',
        en: 'N1 is N2'
      },
      explanation: {
        vi: 'Dùng để nói một người hay một vật là gì, như khi giới thiệu tên, nghề, quốc tịch: "N1 là N2".\n- は (đọc là "wa") đứng sau N1 để báo N1 là chủ đề của câu. は không dịch thành chữ nào.\n- です đứng cuối câu, tương đương "là", và làm cho câu lịch sự.',
        en: 'Use this to say what a person or thing is, as when you give your name, job or nationality: "N1 is N2".\n- は (read "wa") comes after N1 to show that N1 is the topic of the sentence. は has no English word of its own.\n- です ends the sentence. It works like "am / is / are" and makes the sentence polite.'
      },
      examples: [
        {
          ja: '{私|わたし}は{学|がく}{生|せい}です。',
          meaning: {
            vi: 'Tôi là sinh viên.',
            en: 'I am a student.'
          }
        },
        {
          ja: 'アレックスさんは{会|かい}{社|しゃ}{員|いん}です。',
          meaning: {
            vi: 'Anh Alex là nhân viên công ty.',
            en: 'Alex is a company employee.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{医|い}{者|しゃ}じゃありません。',
          meaning: {
            vi: 'Tôi không phải là bác sĩ.',
            en: 'I am not a doctor.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{会|かい}{社|しゃ}{員|いん}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'じゃありませんでした'],
          meaning: {
            vi: 'Tôi không phải là nhân viên công ty.',
            en: 'I am not a company employee.'
          }
        },
        {
          before: 'ワンさんは{学|がく}{生|せい}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'ですか', 'じゃありませんでした'],
          meaning: {
            vi: 'Anh Wang không phải là sinh viên.',
            en: 'Mr. Wang is not a student.'
          }
        },
        {
          before: 'あの{人|ひと}は{医|い}{者|しゃ}',
          answer: 'じゃありません',
          after: '。',
          distractors: ['です', 'でした', 'ですか'],
          meaning: {
            vi: 'Người kia không phải là bác sĩ.',
            en: 'That person is not a doctor.'
          }
        }
      ],
      title: {
        vi: 'N1 không phải là N2',
        en: 'N1 is not N2'
      },
      explanation: {
        vi: 'Thay です bằng じゃありません hoặc ではありません để phủ định. Hai cách cùng nghĩa, nhưng ではありません trang trọng hơn, dùng khi phát biểu và trong văn viết. は trong ではありません đọc là "wa".',
        en: 'To say "is not", replace です with じゃありません or ではありません. Both mean the same, but ではありません is more formal and is used in speeches and in writing. The は in ではありません is read "wa".'
      },
      examples: [
        {
          ja: '{私|わたし}は{会|かい}{社|しゃ}{員|いん}じゃありません。',
          meaning: {
            vi: 'Tôi không phải là nhân viên công ty.',
            en: 'I am not a company employee.'
          }
        },
        {
          ja: 'アレックスさんは{医|い}{者|しゃ}じゃありません。',
          meaning: {
            vi: 'Anh Alex không phải là bác sĩ.',
            en: 'Alex is not a doctor.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      flashcardSentences: [
        {
          ja: 'マリアさんは{学|がく}{生|せい}ですか？',
          meaning: {
            vi: 'Chị Maria có phải là sinh viên không?',
            en: 'Is Maria a student?'
          }
        },
        {
          ja: 'はい、{学|がく}{生|せい}です。',
          meaning: {
            vi: 'Vâng, tôi là sinh viên.',
            en: "Yes, I'm a student."
          }
        },
        {
          ja: 'いいえ、{学|がく}{生|せい}じゃありません。',
          meaning: {
            vi: 'Không, tôi không phải là sinh viên.',
            en: "No, I'm not a student."
          }
        }
      ],
      clozes: [
        {
          before: '{学|がく}{生|せい}',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: {
            vi: 'Anh/Chị là sinh viên phải không?',
            en: 'Are you a student?'
          }
        },
        {
          before: 'あの{人|ひと}は{先|せん}{生|せい}',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: {
            vi: 'Người kia là giáo viên phải không?',
            en: 'Is that person a teacher?'
          }
        },
        {
          before: 'ワンさんはエンジニア',
          answer: 'ですか？',
          after: '',
          distractors: ['です。', 'じゃありません。', 'でしたか？'],
          meaning: {
            vi: 'Anh Wang là kỹ sư phải không?',
            en: 'Is Mr. Wang an engineer?'
          }
        }
      ],
      title: {
        vi: 'Câu hỏi với か',
        en: 'Questions with か'
      },
      explanation: {
        vi: 'Thêm か vào cuối câu để hỏi, giống "... phải không?". Trật tự từ giữ nguyên như câu kể. Câu hỏi có từ để hỏi như [だれ](n5-1: N は だれ ですか) (ai), [{何|なん}{歳|さい}](n5-1: N は {何|なん}{歳|さい} ですか) (mấy tuổi) cũng vậy: đặt từ để hỏi vào chỗ cần hỏi, cuối câu vẫn có か.\nLưu ý:\n- Đọc lên giọng ở cuối câu.\n- Câu có か thường kết thúc bằng 。, không cần dấu chấm hỏi.\n- Câu hỏi ngắn có thể dừng ở は, khi đó cần dấu ？: お{名|な}{前|まえ}は？ (tên bạn là...?).',
        en: 'Add か to the end of a sentence to make it a question. The word order stays the same as in a statement. This also works with question words such as [だれ](n5-1: N は だれ ですか) (who) and [{何|なん}{歳|さい}](n5-1: N は {何|なん}{歳|さい} ですか) (how old): put the question word where the answer would go, and the sentence still ends with か.\nNote:\n- Your voice goes up at the end.\n- A sentence with か usually ends with 。, without a question mark.\n- A short question can stop at は, and then it needs ？: お{名|な}{前|まえ}は？ (Your name is...?).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Câu hỏi có/không thì trả lời はい、そうです ("vâng, đúng vậy") hoặc いいえ、ちがいます ("không, không phải"). Cũng có thể trả lời bằng cả câu - khẳng định (はい、〜です) hoặc phủ định (いいえ、〜じゃありません).',
          en: 'Answer a yes/no question with はい、そうです ("yes, that\'s right") or いいえ、ちがいます ("no, that\'s not right"). You can also answer with a sentence: はい、〜です for yes, or いいえ、〜じゃありません for no.'
        },
        examples: [
          {
            ja: '{学|がく}{生|せい}ですか？',
            meaning: {
              vi: 'Anh là sinh viên phải không?',
              en: 'Are you a student?'
            },

            dialogueGroup: 'qa-1-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はい、{学|がく}{生|せい}です。',
            meaning: {
              vi: 'Vâng, tôi là sinh viên.',
              en: "Yes, I'm a student."
            },

            dialogueGroup: 'qa-1-3-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'あの{人|ひと}は{先|せん}{生|せい}ですか？',
            meaning: {
              vi: 'Người kia là giáo viên phải không?',
              en: 'Is that person a teacher?'
            },

            dialogueGroup: 'qa-1-3-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、{違|ちが}います。',
            meaning: {
              vi: 'Không, không phải.',
              en: "No, that's not right."
            },

            dialogueGroup: 'qa-1-3-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N も',
      flashcardSentences: [
        {
          ja: '{私|わたし}も{会|かい}{社|しゃ}{員|いん}です。',
          meaning: {
            vi: 'Tôi cũng là nhân viên công ty.',
            en: 'I am a company employee too.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}',
          answer: 'も',
          after: '{学|がく}{生|せい}です。',
          distractors: ['は', 'の', 'と'],
          meaning: {
            vi: 'Tôi cũng là sinh viên.',
            en: 'I am a student too.'
          }
        },
        {
          before: 'アレックスさん',
          answer: 'も',
          after: '{会|かい}{社|しゃ}{員|いん}です。',
          distractors: ['は', 'の', 'と'],
          meaning: {
            vi: 'Anh Alex cũng là nhân viên công ty.',
            en: 'Alex is a company employee too.'
          }
        },
        {
          before: 'ミラーさん',
          answer: 'も',
          after: '{医|い}{者|しゃ}じゃありません。',
          distractors: ['は', 'の', 'と'],
          meaning: {
            vi: 'Anh Miller cũng không phải là bác sĩ.',
            en: 'Mr. Miller is not a doctor either.'
          }
        }
      ],
      title: {
        vi: 'も (cũng)',
        en: 'も (also, too)'
      },
      explanation: {
        vi: 'Dùng khi điều vừa nói về một người hay vật cũng đúng với một người khác. も đứng ở chỗ của は và nghĩa là "cũng".\nLưu ý: khi trả lời "không" cho câu hỏi có も thì đổi も lại thành は, vì "cũng" không còn đúng nữa.\nVí dụ: マリアさんも {学|がく}{生|せい}ですか → いいえ、マリアさんは {学|がく}{生|せい}じゃありません.',
        en: 'Use this when what you just said about one person or thing is also true of another. も takes the place of は and means "also" or "too".\nNote: when you answer "no" to a question with も, change も back to は, because "also" is no longer true.\nExample: マリアさんも {学|がく}{生|せい}ですか → いいえ、マリアさんは {学|がく}{生|せい}じゃありません.'
      },
      examples: [
        {
          ja: 'アレックスさんも{会|かい}{社|しゃ}{員|いん}です。',
          meaning: {
            vi: 'Anh Alex cũng là nhân viên công ty.',
            en: 'Alex is a company employee too.'
          }
        },
        {
          ja: '{私|わたし}も{学|がく}{生|せい}です。',
          meaning: {
            vi: 'Tôi cũng là sinh viên.',
            en: 'I am a student too.'
          }
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      flashcardSentences: [
        {
          ja: 'アレックスさんはさくら{商|しょう}{事|じ}の{社|しゃ}{員|いん}です。',
          meaning: {
            vi: 'Anh Alex là nhân viên của công ty Sakura.',
            en: 'Alex is an employee of Sakura Trading.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}はさくら{大|だい}{学|がく}',
          answer: 'の',
          after: '{学|がく}{生|せい}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            vi: 'Tôi là sinh viên trường đại học Sakura.',
            en: 'I am a student at Sakura University.'
          }
        },
        {
          before: 'ワンさんはさくら{病|びょう}{院|いん}',
          answer: 'の',
          after: '{医|い}{者|しゃ}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            vi: 'Anh Wang là bác sĩ của bệnh viện Sakura.',
            en: 'Mr. Wang is a doctor at Sakura Hospital.'
          }
        },
        {
          before: 'ミラーさんは{IMC|アイエムシー}',
          answer: 'の',
          after: '{社|しゃ}{員|いん}です。',
          distractors: ['は', 'も', 'と'],
          meaning: {
            vi: 'Anh Miller là nhân viên của công ty IMC.',
            en: 'Mr. Miller is an employee of IMC.'
          }
        }
      ],
      title: {
        vi: 'Thuộc công ty, trường nào',
        en: 'Belonging to a company or school'
      },
      explanation: {
        vi: 'Dùng để nói một người thuộc công ty, trường hay nước nào. Thứ tự ngược với tiếng Việt: nơi người đó thuộc về (N1) đứng trước, の ở giữa, người đó (N2) đứng sau. N1 cũng có thể là môn dạy: {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}.\nLưu ý: {会|かい}{社|しゃ}{員|いん} (nhân viên công ty) chỉ nói về nghề. Khi nêu tên công ty thì dùng {社|しゃ}{員|いん}: {IMC|アイエムシー}の {社|しゃ}{員|いん} (nhân viên công ty IMC).',
        en: 'Use this to say which company, school or country a person belongs to. The place the person belongs to (N1) comes first, then の, then the person (N2). N1 can also be the subject someone teaches: {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい} (a teacher of Japanese).\nNote: {会|かい}{社|しゃ}{員|いん} (company employee) only says what kind of job someone has. When you name the company, use {社|しゃ}{員|いん}: {IMC|アイエムシー}の {社|しゃ}{員|いん} (an IMC employee).'
      },
      examples: [
        {
          ja: '{私|わたし}はさくら{大|だい}{学|がく}の{学|がく}{生|せい}です。',
          meaning: {
            vi: 'Tôi là sinh viên trường đại học Sakura.',
            en: 'I am a student at Sakura University.'
          }
        },
        {
          ja: 'あの{人|ひと}は{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}です。',
          meaning: {
            vi: 'Người kia là giáo viên tiếng Nhật.',
            en: 'That person is a Japanese language teacher.'
          }
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      flashcardSentences: [
        {
          ja: 'あの{人|ひと}はだれですか？',
          meaning: {
            vi: 'Người kia là ai? (hỏi bình thường)',
            en: 'Who is that person?'
          }
        },
        {
          ja: 'あの{方|かた}はどなたですか？',
          meaning: {
            vi: 'Vị kia là ai ạ? (lịch sự)',
            en: 'Who is that person? (polite)'
          }
        },
        {
          ja: 'あの{人|ひと}はミラーさんです。',
          meaning: {
            vi: 'Người kia là anh Miller.',
            en: 'That person is Mr. Miller.'
          }
        }
      ],
      clozes: [
        {
          before: 'あの{人|ひと}は',
          answer: 'だれ',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: {
            vi: 'Người kia là ai?',
            en: 'Who is that person?'
          }
        },
        {
          before: 'あの{方|かた}は',
          answer: 'どなた',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: {
            vi: 'Vị kia là ai ạ? (lịch sự)',
            en: 'Who is that person? (polite)'
          }
        },
        {
          before: '{IMC|アイエムシー}の{社|しゃ}{員|いん}は',
          answer: 'だれ',
          after: 'ですか？',
          distractors: ['{何|なん}', '{何|なん}{歳|さい}', 'おいくつ'],
          meaning: {
            vi: 'Ai là nhân viên của công ty IMC?',
            en: 'Who is the IMC employee?'
          }
        }
      ],
      title: {
        vi: 'Hỏi ai',
        en: 'Asking who'
      },
      explanation: {
        vi: 'Dùng だれ (ai) để hỏi một người là ai. どなた lịch sự hơn, thường đi với あの{方|かた} (vị kia), cách nói lịch sự của あの{人|ひと} (người kia).',
        en: 'Use だれ (who) to ask who someone is. どなた is more polite and often goes with あの{方|かた}, the polite way to say あの{人|ひと} (that person).'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng N1 は N2 です, nêu tên hoặc vai trò của người đó.',
          en: "Answer with N1 は N2 です, giving the person's name or role."
        },
        examples: [
          {
            ja: 'あの{人|ひと}はだれですか？',
            meaning: {
              vi: 'Người kia là ai?',
              en: 'Who is that person?'
            },

            dialogueGroup: 'qa-1-6-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'あの{人|ひと}はアレックスさんです。',
            meaning: {
              vi: 'Người kia là anh Alex.',
              en: 'That person is Alex.'
            },

            dialogueGroup: 'qa-1-6-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'あの{方|かた}はどなたですか？',
            meaning: {
              vi: 'Vị kia là ai ạ? (lịch sự)',
              en: 'Who is that person? (polite)'
            },

            dialogueGroup: 'qa-1-6-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'あの{方|かた}は{山|やま}{田|だ}{先|せん}{生|せい}です。',
            meaning: {
              vi: 'Vị kia là thầy Yamada.',
              en: 'That person is Mr. Yamada, the teacher. (polite)'
            },

            dialogueGroup: 'qa-1-6-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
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
            vi: 'Anh Tanaka bao nhiêu tuổi? (hỏi bình thường)',
            en: 'How old is Mr. Tanaka?'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんはおいくつですか？',
          meaning: {
            vi: 'Anh Yamada bao nhiêu tuổi ạ? (lịch sự)',
            en: 'How old is Mr. Yamada? (polite)'
          }
        },
        {
          ja: '{２６|にじゅうろく}{歳|さい}です。',
          meaning: {
            vi: 'Tôi 26 tuổi.',
            en: 'I am 26 years old.'
          }
        },
        {
          ja: 'はたちです。',
          meaning: {
            vi: 'Tôi 20 tuổi.',
            en: 'I am 20 years old. (special reading)'
          }
        }
      ],

      clozes: [
        {
          before: 'ゆきちゃんは',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: {
            vi: 'Bé Yuki mấy tuổi?',
            en: 'How old is Yuki?'
          }
        },
        {
          before: '{山|やま}{田|だ}さんは',
          answer: 'おいくつ',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: {
            vi: 'Anh Yamada bao nhiêu tuổi ạ? (lịch sự)',
            en: 'How old is Mr. Yamada? (polite)'
          }
        },
        {
          before: 'たろう{君|くん}は',
          answer: '{何|なん}{歳|さい}',
          after: 'ですか？',
          distractors: ['だれ', 'どなた', '{何|なん}'],
          meaning: {
            vi: 'Bé Taro mấy tuổi?',
            en: 'How old is Taro?'
          }
        }
      ],
      title: {
        vi: 'Hỏi tuổi',
        en: "Asking someone's age"
      },

      explanation: {
        vi: 'Dùng {何|なん}{歳|さい} để hỏi tuổi. おいくつ là cách nói lịch sự.',
        en: 'Use {何|なん}{歳|さい} to ask how old someone is. おいくつ is the polite way to ask.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng số + {歳|さい}. Riêng 20 tuổi có cách đọc đặc biệt là はたち. Cách đọc số xem ở phần Tham khảo cuối bài.',
          en: 'Answer with a number + {歳|さい}. The age 20 has its own reading, はたち. See the Reference section at the end of the lesson for how to read numbers.'
        },

        examples: [
          {
            ja: 'アレックスさんは{何|なん}{歳|さい}ですか？',
            meaning: {
              vi: 'Anh Alex bao nhiêu tuổi?',
              en: 'How old is Alex?'
            },

            dialogueGroup: 'qa-1-7-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{２６|にじゅうろく}{歳|さい}です。',
            meaning: {
              vi: 'Anh ấy 26 tuổi.',
              en: 'He is 26 years old.'
            },

            dialogueGroup: 'qa-1-7-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: '{失|しつ}{礼|れい}ですが、おいくつですか？',
            meaning: {
              vi: 'Xin lỗi, cho hỏi anh bao nhiêu tuổi ạ? (lịch sự)',
              en: 'Excuse me, may I ask how old you are? (polite)'
            },
            dialogueGroup: 'qa-1-7-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はたちです。',
            meaning: {
              vi: 'Tôi 20 tuổi. (cách đọc đặc biệt)',
              en: 'I am 20 years old. (special reading)'
            },
            dialogueGroup: 'qa-1-7-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: '〜さん',
      flashcardSentences: [
        {
          ja: 'こちらは{山|やま}{田|だ}さんです。',
          meaning: {
            vi: 'Đây là anh Yamada.',
            en: 'This is Mr. Yamada.'
          }
        }
      ],
      clozes: [
        {
          before: 'あの{人|ひと}はアレックス',
          answer: 'さん',
          after: 'です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: {
            vi: 'Người kia là anh Alex.',
            en: 'That person is Alex.'
          }
        },
        {
          before: '{山|やま}{田|だ}',
          answer: 'さん',
          after: 'は{先|せん}{生|せい}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: {
            vi: 'Anh Yamada là giáo viên.',
            en: 'Mr. Yamada is a teacher.'
          }
        },
        {
          before: 'ミラー',
          answer: 'さん',
          after: 'はアメリカ{人|じん}です。',
          distractors: ['ちゃん', '{君|くん}', '{人|じん}'],
          meaning: {
            vi: 'Anh Miller là người Mỹ.',
            en: 'Mr. Miller is American.'
          }
        }
      ],
      title: {
        vi: 'Hậu tố lịch sự さん',
        en: 'さん after a name'
      },
      explanation: {
        vi: 'Khi gọi hoặc nhắc đến người khác, thêm さん sau tên của họ cho lịch sự. Tùy người mà dịch là anh, chị, ông, bà, ... さん dùng cho cả nam lẫn nữ, người hơn tuổi hay kém tuổi mình. Không thêm さん vào tên của chính mình.\nLưu ý:\n- Với trẻ nhỏ thì dùng ちゃん thay cho さん: ゆきちゃん. Với bé trai cũng hay dùng くん.\n- Đã biết tên người nghe thì gọi tên + さん, không dùng あなた (bạn). あなた chủ yếu dùng giữa vợ chồng, người yêu, nói với người khác dễ gây ấn tượng không tốt.\n- Chưa biết tên thì thường bỏ luôn từ chỉ người nghe: {学|がく}{生|せい}ですか.',
        en: 'When you address or talk about another person, add さん after their name to be polite. With a family name it is close to "Mr." or "Ms.", but with a first name English has no word for it: アレックスさん is simply "Alex", but in Japanese you still need さん. It is used for men and women, and for people older or younger than you. Do not add さん to your own name.\nNote:\n- For small children use ちゃん instead of さん: ゆきちゃん. For boys くん is also common.\n- Once you know the listener\'s name, call them by name + さん, not あなた (you). あなた is mainly used between husband and wife or partners, and can make a bad impression on anyone else.\n- If you do not know the name, you usually leave out "you" altogether: {学|がく}{生|せい}ですか.'
      },
      examples: [
        {
          ja: 'あの{人|ひと}はアレックスさんです。',
          meaning: {
            vi: 'Người kia là anh Alex.',
            en: 'That person is Alex.'
          }
        },
        {
          ja: '{私|わたし}はアレックスです。',
          meaning: {
            vi: 'Tôi là Alex.',
            en: "I'm Alex."
          }
        },
        {
          ja: 'ゆきちゃんは{９|きゅう}{歳|さい}です。',
          meaning: {
            vi: 'Bé Yuki 9 tuổi.',
            en: 'Yuki is 9 years old.'
          }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: {
        vi: 'Các số gốc',
        en: 'Basic numbers'
      },
      includeInQuiz: false,
      intro: {
        vi: 'Học thuộc các số này trước, các số khác hầu hết đều ghép từ đây.',
        en: 'Learn these by heart first. Almost every other number is made from them.'
      },
      items: BASE_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [
          {
            vi: 'Số',
            en: 'Number'
          },
          {
            vi: 'Cách đọc',
            en: 'Reading'
          },
          {
            vi: 'Lưu ý',
            en: 'Note'
          }
        ],
        rows: BASE_ROWS,
        widths: [20, 25, 55]
      }
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Hàng trăm và hàng nghìn',
        en: 'Hundreds and thousands'
      },
      includeInQuiz: false,
      intro: {
        vi: 'Đọc chữ số rồi thêm ひゃく (trăm) hoặc せん (nghìn). Có 5 số bị biến âm, cần nhớ riêng: 300, 600, 800, 3.000 và 8.000.',
        en: 'Say the digit, then add ひゃく (hundred) or せん (thousand). Five of them change sound and have to be learned: 300, 600, 800, 3,000 and 8,000.'
      },
      items: HUNDRED_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [
          {
            vi: 'Chữ số',
            en: 'Digit'
          },
          {
            vi: 'Hàng trăm',
            en: 'Hundreds'
          },
          {
            vi: 'Hàng nghìn',
            en: 'Thousands'
          }
        ],
        rows: HUNDRED_ROWS,
        widths: [20, 40, 40]
      }
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Cách ghép số',
        en: 'Putting numbers together'
      },
      includeInQuiz: false,
      intro: {
        vi: 'Đọc lần lượt từ hàng lớn đến hàng nhỏ: nghìn, trăm, chục, đơn vị. Hàng nào là 0 thì bỏ qua, không có từ như "lẻ" hay "linh".',
        en: 'Read from the largest place to the smallest: thousands, hundreds, tens, ones. Skip any place that is 0. There is no word like the "and" in "one hundred and five".'
      },
      items: JOINED_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [
          {
            vi: 'Số',
            en: 'Number'
          },
          {
            vi: 'Cách ghép',
            en: 'Made from'
          },
          {
            vi: 'Cách đọc',
            en: 'Reading'
          }
        ],
        rows: JOINED_ROWS,
        widths: [20, 30, 50],
        noteFirst: true
      }
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Số từ 10.000 trở lên',
        en: 'Numbers from 10,000 up'
      },
      includeInQuiz: false,
      intro: {
        vi: 'Tiếng Nhật tách số lớn theo nhóm 4 chữ số, không phải 3 như tiếng Việt. Đếm 4 chữ số từ phải sang, đọc phần bên trái rồi thêm まん (vạn), sau đó đọc 4 chữ số còn lại. Ví dụ: 125.680 tách thành 12 và 5680, đọc là じゅうにまん + ごせんろっぴゃくはちじゅう.',
        en: 'English groups large numbers by three digits (thousand, million). Japanese groups them by four. Count four digits from the right, read the part on the left and add まん (ten thousand), then read the four digits that remain. For example, 125,680 splits into 12 and 5680, read じゅうにまん + ごせんろっぴゃくはちじゅう.'
      },
      items: MYRIAD_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [
          {
            vi: 'Số',
            en: 'Number'
          },
          {
            vi: 'Cách ghép',
            en: 'Made from'
          },
          {
            vi: 'Cách đọc',
            en: 'Reading'
          }
        ],
        rows: MYRIAD_ROWS,
        widths: [20, 30, 50],
        noteFirst: true
      },
      notes: [
        {
          vi: 'Tiếng Nhật không có từ riêng cho "triệu": 1 triệu là 100 vạn, 10 triệu là 1.000 vạn. Riêng 10 triệu phải có いっ ở đầu: いっせんまん. Từ 100 triệu trở lên thì tách thêm một nhóm 4 chữ số nữa, đọc với おく (ức).',
          en: 'Japanese has no separate word for "million": 1 million is 100 x 10,000 and 10 million is 1,000 x 10,000. For 10 million you must say いっ at the start: いっせんまん. From 100 million up, split off one more group of four digits and read it with おく (100 million).'
        }
      ]
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Tuổi',
        en: 'Age'
      },
      includeInQuiz: false,
      intro: {
        vi: 'Đọc số rồi thêm {歳|さい}. Với 1, 8, 10, âm cuối của số đổi thành っ (ngắt lại một nhịp) trước さい. Số lớn hơn có chữ số cuối là 1, 8 hoặc là số tròn chục (30, 40...) cũng đổi như vậy: 18 tuổi là じゅうはっさい, 21 tuổi là にじゅういっさい, 30 tuổi là さんじゅっさい. Riêng 20 tuổi là はたち, còn 100 tuổi là ひゃくさい, không biến âm.',
        en: 'Say the number, then add {歳|さい}. With 1, 8 and 10, the end of the number becomes っ (a short pause of one beat) before さい. Larger numbers ending in 1 or 8, and round tens (30, 40...), change in the same way: 18 is じゅうはっさい, 21 is にじゅういっさい, 30 is さんじゅっさい. But 20 is はたち, and 100 is ひゃくさい with no sound change.'
      },
      items: AGE_ROWS.flatMap((row) => row.words),
      compare: {
        columns: [
          {
            vi: 'Tuổi',
            en: 'Age'
          },
          {
            vi: 'Cách đọc',
            en: 'Reading'
          },
          {
            vi: 'Lưu ý',
            en: 'Note'
          }
        ],
        rows: AGE_ROWS,
        widths: [20, 30, 50]
      }
    }
  ]
};
