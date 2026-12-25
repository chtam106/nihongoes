import type {
  ReferenceTableCell,
  ReferenceTableSection
} from '@/constants/courses/n5/reference/types.ts';

const COUNTER_COLS: ReferenceTableSection['columns'] = [{ vi: 'Số' }, { vi: 'Cách đọc' }];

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

function counterRows(
  readings: CounterReadings,
  question: string,
  example?: ReferenceTableCell
): ReferenceTableCell[][] {
  const rows: ReferenceTableCell[][] = [];

  if (example) {
    rows.push([{ label: 'ex.' }, example]);
  }

  for (let i = 0; i < 10; i++) {
    rows.push([{ label: String(i + 1) }, { ja: readings[i] }]);
  }

  rows.push([{ labelKey: 'referenceTableHowMany' }, { ja: question }]);

  return rows;
}

function counterSection(
  id: string,
  title: ReferenceTableSection['title'],
  readings: CounterReadings,
  question: string,
  example?: ReferenceTableCell
): ReferenceTableSection {
  return {
    id,
    title,
    columns: COUNTER_COLS,
    rowLabelColumn: true,
    rows: counterRows(readings, question, example)
  };
}

export const n5ReferenceAppendix: ReferenceTableSection[] = [
  {
    id: 'numbers-basic',
    title: { vi: 'I. Số đếm (0-90)' },
    columns: [{ vi: 'Số' }, { vi: 'Cách đọc' }],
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
    title: { vi: 'Số lớn & phân số' },
    columns: [{ vi: 'Số' }, { vi: 'Cách đọc' }],
    rowLabelColumn: true,
    rows: [
      [{ label: '100' }, { ja: 'ひゃく' }],
      [{ label: '300' }, { ja: 'さんびゃく' }],
      [{ label: '600' }, { ja: 'ろっぴゃく' }],
      [{ label: '800' }, { ja: 'はっぴゃく' }],
      [{ label: '1,000' }, { ja: 'せん' }],
      [{ label: '3,000' }, { ja: 'さんぜん' }],
      [{ label: '8,000' }, { ja: 'はっせん' }],
      [{ label: '10,000' }, { ja: 'いちまん' }],
      [{ label: '100,000,000' }, { ja: 'いちおく' }],
      [{ label: '17.5' }, { ja: 'じゅうななてんご' }],
      [{ label: '1/2' }, { ja: 'にぶんの いち' }],
      [{ label: '3/4' }, { ja: 'よんぶんの さん' }]
    ]
  },
  {
    id: 'time-relative',
    title: { vi: 'II. Cách nói thời gian (ngày)' },
    columns: [{ vi: 'Ngày' }, { vi: 'Sáng' }, { vi: 'Tối' }],
    rows: [
      [
        { ja: 'おととい', meaning: { vi: 'hôm kia (hai ngày trước)' } },
        { ja: 'おとといの あさ', meaning: { vi: 'sáng hôm kia' } },
        { ja: 'おとといの ばん', meaning: { vi: 'tối hôm kia' } }
      ],
      [
        { ja: 'きのう', meaning: { vi: 'hôm qua' } },
        { ja: 'きのうの あさ', meaning: { vi: 'sáng hôm qua' } },
        { ja: 'きのうの ばん', meaning: { vi: 'tối hôm qua' } }
      ],
      [
        { ja: 'きょう', meaning: { vi: 'hôm nay' } },
        { ja: 'けさ', meaning: { vi: 'sáng nay' } },
        { ja: 'こんばん', meaning: { vi: 'tối nay' } }
      ],
      [
        { ja: 'あした', meaning: { vi: 'ngày mai' } },
        { ja: 'あしたの あさ', meaning: { vi: 'sáng ngày mai' } },
        { ja: 'あしたの ばん', meaning: { vi: 'tối ngày mai' } }
      ],
      [
        { ja: 'まいにち', meaning: { vi: 'hàng ngày' } },
        { ja: 'まいあさ', meaning: { vi: 'mỗi sáng' } },
        { ja: 'まいばん', meaning: { vi: 'mỗi tối' } }
      ]
    ]
  },
  {
    id: 'time-week-month',
    title: { vi: 'Thời gian (tuần / tháng / năm)' },
    columns: [{ vi: 'Tuần' }, { vi: 'Tháng' }, { vi: 'Năm' }],
    rows: [
      [
        { ja: 'せんしゅう', meaning: { vi: 'tuần trước nữa' } },
        { ja: 'せんげつ', meaning: { vi: 'tháng trước nữa' } },
        { ja: 'おととし', meaning: { vi: 'năm kia' } }
      ],
      [
        { ja: 'こんしゅう', meaning: { vi: 'tuần này' } },
        { ja: 'こんげつ', meaning: { vi: 'tháng này' } },
        { ja: 'ことし', meaning: { vi: 'năm nay' } }
      ],
      [
        { ja: 'らいしゅう', meaning: { vi: 'tuần sau' } },
        { ja: 'らいげつ', meaning: { vi: 'tháng sau' } },
        { ja: 'らいねん', meaning: { vi: 'năm sau' } }
      ],
      [
        { ja: 'まいしゅう', meaning: { vi: 'hàng tuần' } },
        { ja: 'まいつき', meaning: { vi: 'hàng tháng' } },
        { ja: 'まいとし', meaning: { vi: 'hàng năm' } }
      ]
    ]
  },
  {
    id: 'clock-hours',
    title: { vi: 'Nói giờ - giờ' },
    columns: [{ vi: 'Giờ' }, { vi: 'Cách đọc' }],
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
    title: { vi: 'Nói giờ - phút' },
    columns: [{ vi: 'Phút' }, { vi: 'Cách đọc' }],
    rowLabelColumn: true,
    rows: [
      [{ label: '1' }, { ja: 'いっぷん' }],
      [{ label: '3' }, { ja: 'さんぷん' }],
      [{ label: '6' }, { ja: 'ろっぷん' }],
      [{ label: '8' }, { ja: 'はっぷん' }],
      [{ label: '10' }, { ja: 'じゅっぷん' }],
      [{ label: '30' }, { ja: 'さんじゅっぷん、はん' }],
      [{ labelKey: 'referenceTableHowManyMinutes' }, { ja: 'なんぷん' }]
    ]
  },
  {
    id: 'weekdays',
    title: { vi: 'Thứ trong tuần' },
    columns: [{ vi: 'Tiếng Nhật' }, { vi: 'Nghĩa' }],
    rows: [
      [{ ja: 'にちようび' }, { meaning: { vi: 'chủ nhật' } }],
      [{ ja: 'げつようび' }, { meaning: { vi: 'thứ hai (trong tuần)' } }],
      [{ ja: 'かようび' }, { meaning: { vi: 'thứ ba (trong tuần)' } }],
      [{ ja: 'すいようび' }, { meaning: { vi: 'thứ tư (trong tuần)' } }],
      [{ ja: 'もくようび' }, { meaning: { vi: 'thứ năm (trong tuần)' } }],
      [{ ja: 'きんようび' }, { meaning: { vi: 'thứ sáu (trong tuần)' } }],
      [{ ja: 'どようび' }, { meaning: { vi: 'thứ bảy (trong tuần)' } }],
      [{ ja: 'なんようび' }, { meaning: { vi: 'thứ mấy (hỏi ngày trong tuần)' } }]
    ]
  },
  {
    id: 'months',
    title: { vi: 'Tháng' },
    columns: [{ vi: 'Tháng' }, { vi: 'Cách đọc' }],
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
    title: { vi: 'III. Khoảng thời gian - giờ và phút' },
    intro: { vi: 'Trợ số từ cho khoảng thời gian theo giờ và phút.' },
    columns: [{ vi: 'Số' }, { vi: 'Giờ (~時間)' }, { vi: 'Phút (~分)' }],
    rowLabelColumn: true,
    rows: [
      [{ label: '1' }, { ja: 'いちじかん' }, { ja: 'いっぷん' }],
      [{ label: '2' }, { ja: 'にじかん' }, { ja: 'にふん' }],
      [{ label: '3' }, { ja: 'さんじかん' }, { ja: 'さんぷん' }],
      [{ label: '4' }, { ja: 'よじかん' }, { ja: 'よんぷん' }],
      [{ label: '5' }, { ja: 'ごじかん' }, { ja: 'ごふん' }],
      [{ label: '6' }, { ja: 'ろくじかん' }, { ja: 'ろっぷん' }],
      [{ label: '7' }, { ja: 'ななじかん、しちじかん' }, { ja: 'ななふん' }],
      [{ label: '8' }, { ja: 'はちじかん' }, { ja: 'はっぷん' }],
      [{ label: '9' }, { ja: 'くじかん' }, { ja: 'きゅうふん' }],
      [{ label: '10' }, { ja: 'じゅうじかん' }, { ja: 'じゅっぷん、じっぷん' }],
      [{ labelKey: 'referenceTableHowMany' }, { ja: 'なんじかん' }, { ja: 'なんぷん' }]
    ]
  },
  {
    id: 'duration-days-weeks-months-years',
    title: { vi: 'Khoảng thời gian - ngày, tuần, tháng và năm' },
    columns: [
      { vi: 'Số' },
      { vi: 'Ngày (~日)' },
      { vi: 'Tuần (~週間)' },
      { vi: 'Tháng (~か月)' },
      { vi: 'Năm (~年)' }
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
    title: { vi: 'IV. Trợ số từ - đồ vật chung' },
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
      { ja: 'ひとつ', meaning: { vi: 'một cái' } }
    )
  },
  counterSection(
    'counters-people',
    { vi: 'Trợ số từ - người (〜人)' },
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
    { ja: '一{人|にん}', speech: 'ひとり' }
  ),
  counterSection(
    'counters-ordinal',
    { vi: 'Trợ số từ - thứ tự (〜番)' },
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
    { ja: '一{番|ばん}', speech: 'いちばん' }
  ),
  counterSection(
    'counters-flat',
    { vi: 'Trợ số từ - vật mỏng (〜枚)' },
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
    { ja: '一{枚|まい}', speech: 'いちまい' }
  ),
  counterSection(
    'counters-machines',
    { vi: 'Trợ số từ - máy móc (〜台)' },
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
    { ja: '一{台|だい}', speech: 'いちだい' }
  ),
  counterSection(
    'counters-age',
    { vi: 'Trợ số từ - tuổi (〜歳)' },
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
    { ja: '一{歳|さい}', speech: 'いっさい' }
  ),
  counterSection(
    'counters-books',
    { vi: 'Trợ số từ - sách (〜冊)' },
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
    { ja: '一{冊|さつ}', speech: 'いっさつ' }
  ),
  counterSection(
    'counters-clothes',
    { vi: 'Trợ số từ - quần áo (〜着)' },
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
    { ja: '一{着|ちゃく}', speech: 'いっちゃく' }
  ),
  counterSection(
    'counters-times',
    { vi: 'Trợ số từ - lần (〜回)' },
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
    { ja: '一{回|かい}', speech: 'いっかい' }
  ),
  counterSection(
    'counters-small-objects',
    { vi: 'Trợ số từ - vật nhỏ (〜個)' },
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
    { ja: '一{個|こ}', speech: 'いっこ' }
  ),
  counterSection(
    'counters-footwear',
    { vi: 'Trợ số từ - giày, tất (〜足)' },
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
    { ja: '一{足|そく}', speech: 'いっそく' }
  ),
  counterSection(
    'counters-houses',
    { vi: 'Trợ số từ - nhà (〜軒)' },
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
    { ja: '一{軒|けん}', speech: 'いっけん' }
  ),
  counterSection(
    'counters-floors',
    { vi: 'Trợ số từ - tầng (〜階)' },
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
    { ja: '一{階|かい}', speech: 'いっかい' }
  ),
  counterSection(
    'counters-long',
    { vi: 'Trợ số từ - vật thon (〜本)' },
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
    { ja: '一{本|ぽん}', speech: 'いっぽん' }
  ),
  counterSection(
    'counters-cups',
    { vi: 'Trợ số từ - ly (〜杯)' },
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
    { ja: '一{杯|はい}', speech: 'いっぱい' }
  ),
  counterSection(
    'counters-animals',
    { vi: 'Trợ số từ - con vật nhỏ (〜匹)' },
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
    { ja: '一{匹|ひき}', speech: 'いっぴき' }
  )
];
