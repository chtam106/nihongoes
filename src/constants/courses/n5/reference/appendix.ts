import { rubySegments } from '@/utils/ruby-text.ts';
import type { Bilingual } from '@/i18n/bilingual.ts';
import type {
  ReferenceTableCell,
  ReferenceTableSection
} from '@/constants/courses/n5/reference/types.ts';

const COUNTER_COLS: ReferenceTableSection<Bilingual>['columns'] = [
  {
    vi: 'Số',
    en: 'Number'
  },
  {
    vi: 'Cách đọc',
    en: 'Reading'
  }
];

type CounterReadings = readonly [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string
];

const COUNTER_NUMBERS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

/**
 * A cell shows kana only (にほん), so it is read from the kanji of its number and counter, taken from
 * the example (`一{本|ぽん}`): 二本, not 日本. One with two readings (じゅっさい、じっさい) stays as it is.
 */
function counterCell(
  reading: string,
  number: string,
  example?: ReferenceTableCell<Bilingual>
): ReferenceTableCell<Bilingual> {
  const counter = example?.ja && rubySegments(example.ja)?.at(-1)?.base;

  return {
    ja: reading,
    ...(counter && !reading.includes('、') && { speech: `{${number}${counter}|${reading}}` })
  };
}

/** `questionLabel`: what the question word asks when it is not a plain "how many". */
function counterRows(
  readings: CounterReadings,
  question: string,
  example?: ReferenceTableCell<Bilingual>,
  questionLabel?: Bilingual
): ReferenceTableCell<Bilingual>[][] {
  const rows: ReferenceTableCell<Bilingual>[][] = [];

  if (example) {
    rows.push([
      {
        label: {
          vi: 'Ví dụ',
          en: 'Example'
        }
      },
      example
    ]);
  }

  for (let i = 0; i < 10; i++) {
    rows.push([{ label: String(i + 1) }, counterCell(readings[i], COUNTER_NUMBERS[i], example)]);
  }

  rows.push([
    questionLabel ? { label: questionLabel } : { labelKey: 'referenceTableHowMany' },
    counterCell(question, '何', example)
  ]);

  return rows;
}

function counterSection(
  id: string,
  title: ReferenceTableSection<Bilingual>['title'],
  readings: CounterReadings,
  question: string,
  example?: ReferenceTableCell<Bilingual>,
  questionLabel?: Bilingual
): ReferenceTableSection<Bilingual> {
  return {
    id,
    title,
    columns: COUNTER_COLS,
    rowLabelColumn: true,
    rows: counterRows(readings, question, example, questionLabel)
  };
}

export const n5ReferenceAppendix: ReferenceTableSection<Bilingual>[] = [
  {
    id: 'numbers-basic',
    title: {
      vi: 'I. Số đếm (0-90)',
      en: 'I. Numbers (0-90)'
    },
    columns: [
      {
        vi: 'Số',
        en: 'Number'
      },
      {
        vi: 'Cách đọc',
        en: 'Reading'
      }
    ],
    rowLabelColumn: true,
    rows: [
      [{ label: '0' }, { ja: 'ゼロ、れい' }],
      [{ label: '1' }, { ja: 'いち' }],
      [{ label: '2' }, { ja: 'に' }],
      [{ label: '3' }, { ja: 'さん' }],
      [{ label: '4' }, { ja: 'よん、し' }],
      [{ label: '5' }, { ja: 'ご' }],
      [{ label: '6' }, { ja: 'ろく' }],
      [{ label: '7' }, { ja: 'なな、しち' }],
      [{ label: '8' }, { ja: 'はち' }],
      [{ label: '9' }, { ja: 'きゅう、く' }],
      [{ label: '10' }, { ja: 'じゅう' }],
      [{ label: '11' }, { ja: 'じゅういち' }],
      [{ label: '12' }, { ja: 'じゅうに' }],
      [{ label: '20' }, { ja: 'にじゅう' }],
      [{ label: '30' }, { ja: 'さんじゅう' }],
      [{ label: '90' }, { ja: 'きゅうじゅう' }]
    ]
  },
  {
    id: 'numbers-large',
    title: {
      vi: 'Số lớn & phân số',
      en: 'Large numbers & fractions'
    },
    columns: [
      {
        vi: 'Số',
        en: 'Number'
      },
      {
        vi: 'Cách đọc',
        en: 'Reading'
      }
    ],
    rowLabelColumn: true,
    rows: [
      [{ label: '100' }, { ja: 'ひゃく' }],
      [{ label: '300' }, { ja: 'さんびゃく' }],
      [{ label: '600' }, { ja: 'ろっぴゃく' }],
      [{ label: '800' }, { ja: 'はっぴゃく' }],
      [
        {
          label: {
            vi: '1,000',
            en: '1,000'
          }
        },
        {
          ja: 'せん',
          speech: '{千|せん}'
        }
      ],
      [
        {
          label: {
            vi: '3,000',
            en: '3,000'
          }
        },
        { ja: 'さんぜん' }
      ],
      [
        {
          label: {
            vi: '8,000',
            en: '8,000'
          }
        },
        { ja: 'はっせん' }
      ],
      [
        {
          label: {
            vi: '10,000',
            en: '10,000'
          }
        },
        { ja: 'いちまん' }
      ],
      [
        {
          label: {
            vi: '100,000,000',
            en: '100,000,000'
          }
        },
        { ja: 'いちおく' }
      ],
      [
        {
          label: {
            vi: '17.5',
            en: '17.5'
          }
        },
        { ja: 'じゅうななてんご' }
      ],
      [
        {
          label: {
            vi: '1/2',
            en: '1/2'
          }
        },
        { ja: 'にぶんの いち' }
      ],
      [
        {
          label: {
            vi: '3/4',
            en: '3/4'
          }
        },
        { ja: 'よんぶんの さん' }
      ]
    ]
  },
  {
    id: 'time-relative',
    title: {
      vi: 'II. Cách nói thời gian (ngày)',
      en: 'II. Relative time (days)'
    },
    columns: [
      {
        vi: 'Ngày',
        en: 'Day'
      },
      {
        vi: 'Sáng',
        en: 'Morning'
      },
      {
        vi: 'Tối',
        en: 'Evening'
      }
    ],
    rows: [
      [
        {
          ja: 'おととい',
          meaning: {
            vi: 'hôm kia (hai ngày trước)',
            en: 'day before yesterday'
          }
        },
        {
          ja: 'おとといの あさ',
          meaning: {
            vi: 'sáng hôm kia',
            en: 'the morning of the day before yesterday'
          }
        },
        {
          ja: 'おとといの ばん',
          meaning: {
            vi: 'tối hôm kia',
            en: 'the evening of the day before yesterday'
          }
        }
      ],
      [
        {
          ja: 'きのう',
          meaning: {
            vi: 'hôm qua',
            en: 'yesterday'
          }
        },
        {
          ja: 'きのうの あさ',
          meaning: {
            vi: 'sáng hôm qua',
            en: 'yesterday morning'
          }
        },
        {
          ja: 'きのうの ばん',
          meaning: {
            vi: 'tối hôm qua',
            en: 'yesterday evening'
          }
        }
      ],
      [
        {
          ja: 'きょう',
          meaning: {
            vi: 'hôm nay',
            en: 'today'
          }
        },
        {
          ja: 'けさ',
          meaning: {
            vi: 'sáng nay',
            en: 'this morning'
          }
        },
        {
          ja: 'こんばん',
          meaning: {
            vi: 'tối nay',
            en: 'this evening'
          }
        }
      ],
      [
        {
          ja: 'あした',
          meaning: {
            vi: 'ngày mai',
            en: 'tomorrow'
          }
        },
        {
          ja: 'あしたの あさ',
          meaning: {
            vi: 'sáng ngày mai',
            en: 'tomorrow morning'
          }
        },
        {
          ja: 'あしたの ばん',
          meaning: {
            vi: 'tối ngày mai',
            en: 'tomorrow evening'
          }
        }
      ],
      [
        {
          ja: 'まいにち',
          meaning: {
            vi: 'hàng ngày',
            en: 'every day'
          }
        },
        {
          ja: 'まいあさ',
          meaning: {
            vi: 'mỗi sáng',
            en: 'every morning'
          }
        },
        {
          ja: 'まいばん',
          meaning: {
            vi: 'mỗi tối',
            en: 'every evening'
          }
        }
      ]
    ]
  },
  {
    id: 'time-week-month',
    title: {
      vi: 'Thời gian (tuần / tháng / năm)',
      en: 'Relative time (week / month / year)'
    },
    columns: [
      {
        vi: 'Tuần',
        en: 'Week'
      },
      {
        vi: 'Tháng',
        en: 'Month'
      },
      {
        vi: 'Năm',
        en: 'Year'
      }
    ],
    rows: [
      [
        {
          ja: 'せんせんしゅう',
          meaning: {
            vi: 'tuần trước nữa',
            en: 'week before last'
          }
        },
        {
          ja: 'せんせんげつ',
          meaning: {
            vi: 'tháng trước nữa',
            en: 'month before last'
          }
        },
        {
          ja: 'おととし',
          meaning: {
            vi: 'năm kia',
            en: 'year before last'
          }
        }
      ],
      [
        {
          ja: 'せんしゅう',
          meaning: {
            vi: 'tuần trước',
            en: 'last week'
          }
        },
        {
          ja: 'せんげつ',
          meaning: {
            vi: 'tháng trước',
            en: 'last month'
          }
        },
        {
          ja: 'きょねん',
          meaning: {
            vi: 'năm ngoái',
            en: 'last year'
          }
        }
      ],
      [
        {
          ja: 'こんしゅう',
          meaning: {
            vi: 'tuần này',
            en: 'this week'
          }
        },
        {
          ja: 'こんげつ',
          meaning: {
            vi: 'tháng này',
            en: 'this month'
          }
        },
        {
          ja: 'ことし',
          meaning: {
            vi: 'năm nay',
            en: 'this year'
          }
        }
      ],
      [
        {
          ja: 'らいしゅう',
          meaning: {
            vi: 'tuần sau',
            en: 'next week'
          }
        },
        {
          ja: 'らいげつ',
          meaning: {
            vi: 'tháng sau',
            en: 'next month'
          }
        },
        {
          ja: 'らいねん',
          meaning: {
            vi: 'năm sau',
            en: 'next year'
          }
        }
      ],
      [
        {
          ja: 'まいしゅう',
          meaning: {
            vi: 'hàng tuần',
            en: 'every week'
          }
        },
        {
          ja: 'まいつき',
          meaning: {
            vi: 'hàng tháng',
            en: 'every month'
          }
        },
        {
          ja: 'まいとし',
          meaning: {
            vi: 'hàng năm',
            en: 'every year'
          }
        }
      ]
    ]
  },
  {
    id: 'clock-hours',
    title: {
      vi: 'Nói giờ - giờ',
      en: 'Telling time - hours'
    },
    columns: [
      {
        vi: 'Giờ',
        en: 'Hour'
      },
      {
        vi: 'Cách đọc',
        en: 'Reading'
      }
    ],
    rowLabelColumn: true,
    rows: [
      [{ label: '1' }, { ja: 'いちじ' }],
      [{ label: '4' }, { ja: 'よじ' }],
      [{ label: '7' }, { ja: 'しちじ' }],
      [{ label: '9' }, { ja: 'くじ' }],
      [{ label: '12' }, { ja: 'じゅうにじ' }],
      [{ labelKey: 'referenceTableWhatTime' }, { ja: 'なんじ' }]
    ]
  },
  {
    id: 'clock-minutes',
    title: {
      vi: 'Nói giờ - phút',
      en: 'Telling time - minutes'
    },
    columns: [
      {
        vi: 'Phút',
        en: 'Min.'
      },
      {
        vi: 'Cách đọc',
        en: 'Reading'
      }
    ],
    rowLabelColumn: true,
    rows: [
      [{ label: '1' }, { ja: 'いっぷん' }],
      [{ label: '3' }, { ja: 'さんぷん' }],
      [{ label: '6' }, { ja: 'ろっぷん' }],
      [
        { label: '8' },
        {
          ja: 'はっぷん',
          speech: '{八|はっ}{分|ぷん}'
        }
      ],
      [{ label: '10' }, { ja: 'じゅっぷん' }],
      [{ label: '30' }, { ja: 'さんじゅっぷん、はん' }],
      [{ labelKey: 'referenceTableHowManyMinutes' }, { ja: 'なんぷん' }]
    ]
  },
  {
    id: 'weekdays',
    title: {
      vi: 'Thứ trong tuần',
      en: 'Days of the week'
    },
    columns: [
      {
        vi: 'Tiếng Nhật',
        en: 'Japanese'
      },
      {
        vi: 'Nghĩa',
        en: 'Meaning'
      }
    ],
    rows: [
      [
        { ja: 'にちようび' },
        {
          meaning: {
            vi: 'chủ nhật',
            en: 'Sunday'
          }
        }
      ],
      [
        { ja: 'げつようび' },
        {
          meaning: {
            vi: 'thứ hai (trong tuần)',
            en: 'Monday'
          }
        }
      ],
      [
        { ja: 'かようび' },
        {
          meaning: {
            vi: 'thứ ba (trong tuần)',
            en: 'Tuesday'
          }
        }
      ],
      [
        { ja: 'すいようび' },
        {
          meaning: {
            vi: 'thứ tư (trong tuần)',
            en: 'Wednesday'
          }
        }
      ],
      [
        { ja: 'もくようび' },
        {
          meaning: {
            vi: 'thứ năm (trong tuần)',
            en: 'Thursday'
          }
        }
      ],
      [
        { ja: 'きんようび' },
        {
          meaning: {
            vi: 'thứ sáu (trong tuần)',
            en: 'Friday'
          }
        }
      ],
      [
        { ja: 'どようび' },
        {
          meaning: {
            vi: 'thứ bảy (trong tuần)',
            en: 'Saturday'
          }
        }
      ],
      [
        { ja: 'なんようび' },
        {
          meaning: {
            vi: 'thứ mấy (hỏi ngày trong tuần)',
            en: 'what day of the week?'
          }
        }
      ]
    ]
  },
  {
    id: 'months',
    title: {
      vi: 'Tháng',
      en: 'Month'
    },
    columns: [
      {
        vi: 'Tháng',
        en: 'Month'
      },
      {
        vi: 'Cách đọc',
        en: 'Reading'
      }
    ],
    rowLabelColumn: true,
    rows: [
      [{ label: '1' }, { ja: 'いちがつ' }],
      [{ label: '4' }, { ja: 'しがつ' }],
      [{ label: '7' }, { ja: 'しちがつ' }],
      [{ label: '9' }, { ja: 'くがつ' }],
      [{ label: '12' }, { ja: 'じゅうにがつ' }],
      [{ labelKey: 'referenceTableWhichMonth' }, { ja: 'なんがつ' }]
    ]
  },
  {
    id: 'duration-hours-minutes',
    title: {
      vi: 'III. Khoảng thời gian - giờ và phút',
      en: 'III. Duration - hours and minutes'
    },
    intro: {
      vi: 'Trợ số từ cho khoảng thời gian theo giờ và phút.',
      en: 'Counters for hours and minutes of duration.'
    },
    columns: [
      {
        vi: 'Số',
        en: 'Number'
      },
      {
        vi: 'Giờ (〜時間)',
        en: 'Hours (〜時間)'
      },
      {
        vi: 'Phút (〜分)',
        en: 'Minutes (〜分)'
      }
    ],
    rowLabelColumn: true,
    rows: [
      [{ label: '1' }, { ja: 'いちじかん' }, { ja: 'いっぷん' }],
      [{ label: '2' }, { ja: 'にじかん' }, { ja: 'にふん' }],
      [{ label: '3' }, { ja: 'さんじかん' }, { ja: 'さんぷん' }],
      [{ label: '4' }, { ja: 'よじかん' }, { ja: 'よんぷん' }],
      [{ label: '5' }, { ja: 'ごじかん' }, { ja: 'ごふん' }],
      [{ label: '6' }, { ja: 'ろくじかん' }, { ja: 'ろっぷん' }],
      [{ label: '7' }, { ja: 'ななじかん、しちじかん' }, { ja: 'ななふん' }],
      [
        { label: '8' },
        { ja: 'はちじかん' },
        {
          ja: 'はっぷん',
          speech: '{八|はっ}{分|ぷん}'
        }
      ],
      [{ label: '9' }, { ja: 'くじかん' }, { ja: 'きゅうふん' }],
      [{ label: '10' }, { ja: 'じゅうじかん' }, { ja: 'じゅっぷん、じっぷん' }],
      [{ labelKey: 'referenceTableHowMany' }, { ja: 'なんじかん' }, { ja: 'なんぷん' }]
    ]
  },
  {
    id: 'duration-days-weeks-months-years',
    title: {
      vi: 'Khoảng thời gian - ngày, tuần, tháng và năm',
      en: 'Duration - days, weeks, months, and years'
    },
    columns: [
      {
        vi: 'Số',
        en: 'Number'
      },
      {
        vi: 'Ngày (〜日)',
        en: 'Days (〜日)'
      },
      {
        vi: 'Tuần (〜週間)',
        en: 'Weeks (〜週間)'
      },
      {
        vi: 'Tháng (〜か月)',
        en: 'Months (〜か月)'
      },
      {
        vi: 'Năm (〜年)',
        en: 'Years (〜年)'
      }
    ],
    rowLabelColumn: true,
    rows: [
      [
        { label: '1' },
        { ja: 'いちにち' },
        { ja: 'いっしゅうかん' },
        { ja: 'いっかげつ' },
        { ja: 'いちねん' }
      ],
      [
        { label: '2' },
        { ja: 'ふつか' },
        { ja: 'にしゅうかん' },
        { ja: 'にかげつ' },
        { ja: 'にねん' }
      ],
      [
        { label: '3' },
        { ja: 'みっか' },
        { ja: 'さんしゅうかん' },
        { ja: 'さんかげつ' },
        { ja: 'さんねん' }
      ],
      [
        { label: '4' },
        { ja: 'よっか' },
        { ja: 'よんしゅうかん' },
        { ja: 'よんかげつ' },
        { ja: 'よねん' }
      ],
      [
        { label: '5' },
        { ja: 'いつか' },
        { ja: 'ごしゅうかん' },
        { ja: 'ごかげつ' },
        { ja: 'ごねん' }
      ],
      [
        { label: '6' },
        { ja: 'むいか' },
        { ja: 'ろくしゅうかん' },
        { ja: 'ろっかげつ、はんとし' },
        { ja: 'ろくねん' }
      ],
      [
        { label: '7' },
        { ja: 'なのか' },
        { ja: 'ななしゅうかん' },
        { ja: 'ななかげつ' },
        { ja: 'ななねん、しちねん' }
      ],
      [
        { label: '8' },
        { ja: 'ようか' },
        { ja: 'はっしゅうかん' },
        { ja: 'はちかげつ、はっかげつ' },
        { ja: 'はちねん' }
      ],
      [
        { label: '9' },
        { ja: 'ここのか' },
        { ja: 'きゅうしゅうかん' },
        { ja: 'きゅうかげつ' },
        { ja: 'きゅうねん' }
      ],
      [
        { label: '10' },
        { ja: 'とおか' },
        { ja: 'じゅうしゅうかん、じっしゅうかん' },
        { ja: 'じゅうかげつ、じっかげつ' },
        { ja: 'じゅうねん' }
      ],
      [
        { labelKey: 'referenceTableHowMany' },
        { ja: 'なんにち' },
        { ja: 'なんしゅうかん' },
        { ja: 'なんかげつ' },
        { ja: 'なんねん' }
      ]
    ]
  },
  {
    id: 'counters-general',
    title: {
      vi: 'IV. Trợ số từ - đồ vật chung',
      en: 'IV. Counters - general objects'
    },
    columns: COUNTER_COLS,
    rowLabelColumn: true,
    rows: counterRows(
      [
        'ひとつ',
        'ふたつ',
        'みっつ',
        'よっつ',
        'いつつ',
        'むっつ',
        'ななつ',
        'やっつ',
        'ここのつ',
        'とお'
      ],
      'いくつ',
      {
        ja: 'ひとつ',
        meaning: {
          vi: 'một cái',
          en: 'one (thing)'
        }
      }
    )
  },
  counterSection(
    'counters-people',
    {
      vi: 'Trợ số từ - người (〜人)',
      en: 'Counters - people (〜人)'
    },
    [
      'ひとり',
      'ふたり',
      'さんにん',
      'よにん',
      'ごにん',
      'ろくにん',
      'ななにん、しちにん',
      'はちにん',
      'きゅうにん',
      'じゅうにん'
    ],
    'なんにん',
    {
      ja: '一{人|にん}',
      speech: 'ひとり'
    }
  ),
  counterSection(
    'counters-ordinal',
    {
      vi: 'Trợ số từ - thứ tự (〜番)',
      en: 'Counters - order (〜番)'
    },
    [
      'いちばん',
      'にばん',
      'さんばん',
      'よんばん',
      'ごばん',
      'ろくばん',
      'ななばん',
      'はちばん',
      'きゅうばん',
      'じゅうばん'
    ],
    'なんばん',
    {
      ja: '一{番|ばん}',
      speech: 'いちばん'
    },
    {
      vi: 'Số mấy?',
      en: 'What number?'
    }
  ),
  counterSection(
    'counters-flat',
    {
      vi: 'Trợ số từ - vật mỏng (〜枚)',
      en: 'Counters - flat objects (〜枚)'
    },
    [
      'いちまい',
      'にまい',
      'さんまい',
      'よんまい',
      'ごまい',
      'ろくまい',
      'ななまい',
      'はちまい',
      'きゅうまい',
      'じゅうまい'
    ],
    'なんまい',
    {
      ja: '一{枚|まい}',
      speech: 'いちまい'
    }
  ),
  counterSection(
    'counters-machines',
    {
      vi: 'Trợ số từ - máy móc (〜台)',
      en: 'Counters - machines (〜台)'
    },
    [
      'いちだい',
      'にだい',
      'さんだい',
      'よんだい',
      'ごだい',
      'ろくだい',
      'ななだい',
      'はちだい',
      'きゅうだい',
      'じゅうだい'
    ],
    'なんだい',
    {
      ja: '一{台|だい}',
      speech: 'いちだい'
    }
  ),
  counterSection(
    'counters-age',
    {
      vi: 'Trợ số từ - tuổi (〜歳)',
      en: 'Counters - age (〜歳)'
    },
    [
      'いっさい',
      'にさい',
      'さんさい',
      'よんさい',
      'ごさい',
      'ろくさい',
      'ななさい',
      'はっさい',
      'きゅうさい',
      'じゅっさい、じっさい'
    ],
    'なんさい',
    {
      ja: '一{歳|さい}',
      speech: 'いっさい'
    },
    {
      vi: 'Mấy tuổi?',
      en: 'How old?'
    }
  ),
  counterSection(
    'counters-books',
    {
      vi: 'Trợ số từ - sách (〜冊)',
      en: 'Counters - books (〜冊)'
    },
    [
      'いっさつ',
      'にさつ',
      'さんさつ',
      'よんさつ',
      'ごさつ',
      'ろくさつ',
      'ななさつ',
      'はっさつ',
      'きゅうさつ',
      'じゅっさつ、じっさつ'
    ],
    'なんさつ',
    {
      ja: '一{冊|さつ}',
      speech: 'いっさつ'
    }
  ),
  counterSection(
    'counters-clothes',
    {
      vi: 'Trợ số từ - quần áo (〜着)',
      en: 'Counters - clothes (〜着)'
    },
    [
      'いっちゃく',
      'にちゃく',
      'さんちゃく',
      'よんちゃく',
      'ごちゃく',
      'ろくちゃく',
      'ななちゃく',
      'はっちゃく',
      'きゅうちゃく',
      'じゅっちゃく、じっちゃく'
    ],
    'なんちゃく',
    {
      ja: '一{着|ちゃく}',
      speech: 'いっちゃく'
    }
  ),
  counterSection(
    'counters-times',
    {
      vi: 'Trợ số từ - lần (〜回)',
      en: 'Counters - times (〜回)'
    },
    [
      'いっかい',
      'にかい',
      'さんかい',
      'よんかい',
      'ごかい',
      'ろっかい',
      'ななかい',
      'はっかい',
      'きゅうかい',
      'じゅっかい、じっかい'
    ],
    'なんかい',
    {
      ja: '一{回|かい}',
      speech: 'いっかい'
    }
  ),
  counterSection(
    'counters-small-objects',
    {
      vi: 'Trợ số từ - vật nhỏ (〜個)',
      en: 'Counters - small objects (〜個)'
    },
    [
      'いっこ',
      'にこ',
      'さんこ',
      'よんこ',
      'ごこ',
      'ろっこ',
      'ななこ',
      'はっこ',
      'きゅうこ',
      'じゅっこ、じっこ'
    ],
    'なんこ',
    {
      ja: '一{個|こ}',
      speech: 'いっこ'
    }
  ),
  counterSection(
    'counters-footwear',
    {
      vi: 'Trợ số từ - giày, tất (〜足)',
      en: 'Counters - footwear (〜足)'
    },
    [
      'いっそく',
      'にそく',
      'さんぞく',
      'よんそく',
      'ごそく',
      'ろくそく',
      'ななそく',
      'はっそく',
      'きゅうそく',
      'じゅっそく、じっそく'
    ],
    'なんぞく',
    {
      ja: '一{足|そく}',
      speech: 'いっそく'
    }
  ),
  counterSection(
    'counters-houses',
    {
      vi: 'Trợ số từ - nhà (〜軒)',
      en: 'Counters - houses (〜軒)'
    },
    [
      'いっけん',
      'にけん',
      'さんげん',
      'よんけん',
      'ごけん',
      'ろっけん',
      'ななけん',
      'はっけん',
      'きゅうけん',
      'じゅっけん、じっけん'
    ],
    'なんげん',
    {
      ja: '一{軒|けん}',
      speech: 'いっけん'
    }
  ),
  counterSection(
    'counters-floors',
    {
      vi: 'Trợ số từ - tầng (〜階)',
      en: 'Counters - floors (〜階)'
    },
    [
      'いっかい',
      'にかい',
      'さんがい',
      'よんかい',
      'ごかい',
      'ろっかい',
      'ななかい',
      'はっかい',
      'きゅうかい',
      'じゅっかい、じっかい'
    ],
    'なんがい',
    {
      ja: '一{階|かい}',
      speech: 'いっかい'
    },
    {
      vi: 'Tầng mấy?',
      en: 'Which floor?'
    }
  ),
  counterSection(
    'counters-long',
    {
      vi: 'Trợ số từ - vật thon (〜本)',
      en: 'Counters - long objects (〜本)'
    },
    [
      'いっぽん',
      'にほん',
      'さんぼん',
      'よんほん',
      'ごほん',
      'ろっぽん',
      'ななほん',
      'はっぽん',
      'きゅうほん',
      'じゅっぽん、じっぽん'
    ],
    'なんぼん',
    {
      ja: '一{本|ぽん}',
      speech: 'いっぽん'
    }
  ),
  counterSection(
    'counters-cups',
    {
      vi: 'Trợ số từ - ly (〜杯)',
      en: 'Counters - cups (〜杯)'
    },
    [
      'いっぱい',
      'にはい',
      'さんばい',
      'よんはい',
      'ごはい',
      'ろっぱい',
      'ななはい',
      'はっぱい',
      'きゅうはい',
      'じゅっぱい、じっぱい'
    ],
    'なんばい',
    {
      ja: '一{杯|ぱい}',
      speech: 'いっぱい'
    }
  ),
  counterSection(
    'counters-animals',
    {
      vi: 'Trợ số từ - con vật nhỏ (〜匹)',
      en: 'Counters - small animals (〜匹)'
    },
    [
      'いっぴき',
      'にひき',
      'さんびき',
      'よんひき',
      'ごひき',
      'ろっぴき',
      'ななひき',
      'はっぴき',
      'きゅうひき',
      'じゅっぴき、じっぴき'
    ],
    'なんびき',
    {
      ja: '一{匹|ぴき}',
      speech: 'いっぴき'
    }
  )
];
