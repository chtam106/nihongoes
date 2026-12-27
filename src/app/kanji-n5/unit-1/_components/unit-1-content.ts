import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { BookWord } from '@/features/kanji-n5/word-card.tsx';

/** Unit 1: the days of the week, mountain, river, rice field. Written for this page only. */

export const wordsA: BookWord[][] = [
  [
    { word: '{日|にち}{曜|よう}{日|び}', meaning: 'chủ nhật' },
    { word: '{月|げつ}{曜|よう}{日|び}', meaning: 'thứ hai (trong tuần)' },
    { word: '{火|か}{曜|よう}{日|び}', meaning: 'thứ ba (trong tuần)' },
    { word: '{水|すい}{曜|よう}{日|び}', meaning: 'thứ tư (trong tuần)' },
    { word: '{木|もく}{曜|よう}{日|び}', meaning: 'thứ năm (trong tuần)' }
  ]
];

export const usageA: UsageLine[][] = [
  [
    {
      speaker: 'A',
      ja: 'すみません、{今日|きょう}は{何|なん}{曜|よう}{日|び}ですか？',
      vi: 'Xin lỗi, hôm nay là thứ mấy?'
    },
    { speaker: 'B', ja: '__{木|もく}{曜|よう}{日|び}__です。', vi: 'Thứ năm.' }
  ],
  [
    {
      ja: '{美|び}{術|じゅつ}{館|かん}は__{火|か}{曜|よう}{日|び}__から__{日|にち}{曜|よう}{日|び}__までです。__{月|げつ}{曜|よう}{日|び}__は{休|やす}みです。',
      vi: 'Bảo tàng mỹ thuật mở cửa từ thứ ba đến chủ nhật. Thứ hai nghỉ.'
    }
  ],
  [
    {
      speaker: 'A',
      ja: '__{火|か}{曜|よう}{日|び}__にどこへ{行|い}きますか？',
      vi: 'Thứ ba bạn đi đâu?'
    },
    { speaker: 'B', ja: '{図|と}{書|しょ}{館|かん}へ{行|い}きます。', vi: 'Tôi đi thư viện.' }
  ],
  [
    {
      ja: '__{水|すい}{曜|よう}{日|び}__の{朝|あさ}、{６|ろく}{時|じ}に{起|お}きました。{夜|よる}、{１１|じゅういち}{時|じ}に{寝|ね}ました。',
      vi: 'Sáng hôm thứ tư tôi dậy lúc 6 giờ. Tối hôm đó tôi đi ngủ lúc 11 giờ.'
    }
  ]
];

export const wordsB: BookWord[][] = [
  [
    { word: '{金|きん}{曜|よう}{日|び}', meaning: 'thứ sáu (trong tuần)' },
    { word: '{土|ど}{曜|よう}{日|び}', meaning: 'thứ bảy (trong tuần)' }
  ],
  [
    { word: '{山|やま}{田|だ}さん', meaning: 'anh/chị Yamada' },
    { word: '{山|やま}{川|かわ}さん', meaning: 'anh/chị Yamakawa' },
    { word: '{田|た}{中|なか}さん', meaning: 'anh/chị Tanaka' },
    { word: '{中|なか}{川|がわ}さん', meaning: 'anh/chị Nakagawa' }
  ]
];

export const usageB: UsageLine[][] = [
  [
    {
      ja: 'はじめまして。__{山|やま}{田|だ}__です。{日|に}{本|ほん}{語|ご}の{教|きょう}{師|し}です。',
      vi: 'Rất vui được gặp bạn. Tôi là Yamada. Tôi là giáo viên tiếng Nhật.'
    }
  ],
  [
    {
      speaker: 'A',
      ja: '__{田|た}{中|なか}__さんはどこですか？',
      vi: 'Anh Tanaka ở đâu?'
    },
    { speaker: 'B', ja: '{会|かい}{議|ぎ}{室|しつ}です。', vi: 'Ở phòng họp.' }
  ],
  [
    {
      ja: '__{土|ど}{曜|よう}{日|び}__に__{中|なか}{川|がわ}__さんと{京|きょう}{都|と}へ{行|い}きます。{電|でん}{車|しゃ}で{行|い}きます。',
      vi: 'Thứ bảy tôi đi Kyoto với chị Nakagawa. Chúng tôi đi bằng tàu điện.'
    }
  ],
  [
    {
      speaker: 'A',
      ja: '__{金|きん}{曜|よう}{日|び}__、{働|はたら}きましたか？',
      vi: 'Hôm thứ sáu bạn có đi làm không?'
    },
    { speaker: 'B', ja: 'いいえ、{休|やす}みました。', vi: 'Không, tôi nghỉ.' }
  ],
  [
    { speaker: 'A', ja: 'あの{人|ひと}はだれですか？', vi: 'Người kia là ai?' },
    {
      speaker: 'B',
      ja: '__{山|やま}{川|かわ}__さんです。{銀|ぎん}{行|こう}{員|いん}です。',
      vi: 'Là anh Yamakawa. Anh ấy là nhân viên ngân hàng.'
    }
  ]
];

/** Before the first words: what the two kinds of reading are. */
export const readingNotes = [
  'Một kanji thường có nhiều cách đọc, chia làm hai loại.',
  'Âm ON là cách đọc bắt nguồn từ tiếng Hán, hay gặp khi ghép với chữ khác: chữ 月 trong 月曜日 đọc là げつ.',
  'Âm KUN là cách đọc thuần Nhật, hay gặp khi chữ đứng một mình: 月 (つき).',
  'Hai điều trên không phải lúc nào cũng đúng. Chưa cần thuộc hết các cách đọc, chỉ cần nhớ cách đọc trong các từ mẫu.'
];

export const notesA = [
  'Thứ nào cũng kết thúc bằng 曜日 (ようび).',
  'Chữ 曜 (よう) hầu như chỉ dùng trong tên các thứ. Chữ này khó, chỉ cần nhận ra và đọc được, chưa cần viết.',
  'Trong 日曜日 (にちようび), chữ 日 đầu đọc theo âm ON là にち. Chữ 日 cuối đọc theo âm KUN là ひ, thêm dấu ゛ (Tenten) thành び vì đứng sau chữ khác.',
  'Từ mùng 2 đến mùng 10, chữ 日 đọc là か: ２日 (ふつか), ３日 (みっか). Các ngày khác phần lớn đọc là にち: １１日 (じゅういちにち).',
  'Trong tên các tháng, chữ 月 đọc là がつ, như đã học ở bài 5 của khóa N5: ６月 (ろくがつ). Trong 月曜日 (げつようび) và 今月 (こんげつ), chữ 月 đọc là げつ.'
];

export const notesB = [
  'Tên người Nhật hay dùng âm KUN: 山田 (やまだ).',
  'Khi đứng sau một chữ khác, cách đọc của kanji có khi đổi âm đầu, thêm dấu ゛ (Tenten) cho dễ đọc: かわ -> がわ trong 中川 (なかがわ), た -> だ trong 山田 (やまだ).',
  'Đứng đầu từ thì giữ nguyên: 田中 (たなか).',
  'Không phải tên nào cũng đổi: 山川 vẫn đọc là やまかわ. Với tên người, hãy nhớ cách đọc của từng tên.',
  'Chữ 中 (なか) chỉ cần đọc được, chưa cần viết.'
];

/** た or だ, かわ or がわ: only names taught in this unit. */
export const nameReadings = [
  {
    before: '{山|やま}',
    target: '田',
    after: 'さん',
    choices: ['た', 'だ'],
    answer: 'だ',
    word: { word: '{山|やま}{田|だ}さん', meaning: 'anh/chị Yamada' },
    why: 'Chữ 田 đứng sau chữ khác nên đọc là だ.'
  },
  {
    before: '',
    target: '田',
    after: '{中|なか}さん',
    choices: ['た', 'だ'],
    answer: 'た',
    word: { word: '{田|た}{中|なか}さん', meaning: 'anh/chị Tanaka' },
    why: 'Chữ 田 đứng đầu tên nên đọc là た.'
  },
  {
    before: '{中|なか}',
    target: '川',
    after: 'さん',
    choices: ['かわ', 'がわ'],
    answer: 'がわ',
    word: { word: '{中|なか}{川|がわ}さん', meaning: 'anh/chị Nakagawa' },
    why: 'Chữ 川 đứng sau chữ khác nên đọc là がわ.'
  },
  {
    before: '{山|やま}',
    target: '川',
    after: 'さん',
    choices: ['かわ', 'がわ'],
    answer: 'かわ',
    word: { word: '{山|やま}{川|かわ}さん', meaning: 'anh/chị Yamakawa' },
    why: 'Chữ 川 cũng đứng sau chữ khác, nhưng trong tên này vẫn đọc là かわ.'
  }
];

/** One week of 山川さん; an empty place is a free day. */
export const week = [
  { day: '月', place: 'スーパー' },
  { day: '火', place: '' },
  { day: '水', place: '{病|びょう}{院|いん}' },
  { day: '木', place: '' },
  { day: '金', place: 'デパート' },
  { day: '土', place: '{京|きょう}{都|と}' },
  { day: '日', place: '' }
];

/** The word behind each answer about the calendar, shown once a question is solved. */
export const dayWords: Record<string, BookWord> = {
  げつようび: { word: '{月|げつ}{曜|よう}{日|び}', meaning: 'thứ hai (trong tuần)' },
  すいようび: { word: '{水|すい}{曜|よう}{日|び}', meaning: 'thứ tư (trong tuần)' },
  きんようび: { word: '{金|きん}{曜|よう}{日|び}', meaning: 'thứ sáu (trong tuần)' },
  どようび: { word: '{土|ど}{曜|よう}{日|び}', meaning: 'thứ bảy (trong tuần)' }
};

export const weekQuestions = [
  {
    ja: '{何|なん}{曜|よう}{日|び}にデパートへ{行|い}きますか？',
    vi: 'Anh ấy đi cửa hàng bách hóa vào thứ mấy?',
    choices: ['げつようび', 'きんようび', 'もくようび', 'どようび'],
    answer: 'きんようび'
  },
  {
    ja: '{何|なん}{曜|よう}{日|び}に{病|びょう}{院|いん}へ{行|い}きますか？',
    vi: 'Anh ấy đi bệnh viện vào thứ mấy?',
    choices: ['かようび', 'どようび', 'すいようび', 'もくようび'],
    answer: 'すいようび'
  },
  {
    ja: '{何|なん}{曜|よう}{日|び}に{京|きょう}{都|と}へ{行|い}きますか？',
    vi: 'Anh ấy đi Kyoto vào thứ mấy?',
    choices: ['どようび', 'にちようび', 'きんようび', 'かようび'],
    answer: 'どようび'
  },
  {
    ja: '{何|なん}{曜|よう}{日|び}にスーパーへ{行|い}きますか？',
    vi: 'Anh ấy đi siêu thị vào thứ mấy?',
    choices: ['すいようび', 'にちようび', 'もくようび', 'げつようび'],
    answer: 'げつようび'
  }
];

export const readingQuiz = [
  {
    ja: 'あしたは__木曜日__です。',
    vi: 'Ngày mai là thứ năm.',
    choices: ['もくようび', 'きんようび', 'すいようび'],
    answer: 'もくようび'
  },
  {
    ja: 'デパートの{休|やす}みは__火曜日__です。',
    vi: 'Ngày nghỉ của cửa hàng bách hóa là thứ ba.',
    choices: ['すいようび', 'かようび', 'どようび'],
    answer: 'かようび'
  },
  {
    ja: '__月曜日__から{金|きん}{曜|よう}{日|び}まで{勉|べん}{強|きょう}します。',
    vi: 'Tôi học từ thứ hai đến thứ sáu.',
    choices: ['がつようび', 'にちようび', 'げつようび'],
    answer: 'げつようび'
  },
  {
    ja: '__中川__さんと{美|び}{術|じゅつ}{館|かん}へ{行|い}きました。',
    vi: 'Tôi đã đi bảo tàng mỹ thuật với chị Nakagawa.',
    choices: ['なかがわ', 'なかかわ', 'やまかわ'],
    answer: 'なかがわ'
  }
];

export const kanjiQuiz = [
  {
    reading: 'ど',
    after: '{曜|よう}{日|び}',
    choices: ['土', '山', '木', '金'],
    answer: '土',
    word: dayWords['どようび']
  },
  {
    reading: 'すい',
    after: '{曜|よう}{日|び}',
    choices: ['火', '木', '水', '川'],
    answer: '水',
    word: dayWords['すいようび']
  },
  {
    reading: 'やまだ',
    after: 'さん',
    choices: ['山川', '川田', '山田', '田山'],
    answer: '山田',
    word: { word: '{山|やま}{田|だ}さん', meaning: 'anh/chị Yamada' }
  }
];

export const meaningQuiz = [
  {
    kanji: '川',
    choices: ['núi', 'sông', 'đất', 'nước'],
    answer: 'sông',
    word: { word: '{川|かわ}', meaning: 'sông' }
  },
  {
    kanji: '火',
    choices: ['nước', 'cây', 'lửa', 'mặt trăng'],
    answer: 'lửa',
    word: { word: '{火|ひ}', meaning: 'lửa' }
  },
  {
    kanji: '田',
    choices: ['ruộng', 'đất', 'mặt trời', 'núi'],
    answer: 'ruộng',
    word: { word: '{田|た}んぼ', meaning: 'ruộng' }
  },
  {
    kanji: '木',
    choices: ['lửa', 'sông', 'ruộng', 'cây'],
    answer: 'cây',
    word: { word: '{木|き}', meaning: 'cây, gỗ' }
  },
  {
    kanji: '山',
    choices: ['sông', 'núi', 'cây', 'ruộng'],
    answer: 'núi',
    word: { word: '{山|やま}', meaning: 'núi' }
  }
];

export const lookup: LookupKanji[] = [
  {
    char: '日',
    hanViet: 'NHẬT',
    meanings: ['mặt trời', 'ngày'],
    kun: ['ひ', 'か'],
    on: ['にち'],
    words: [
      { word: '{日|にち}{曜|よう}{日|び}', meaning: 'chủ nhật' },
      { word: '{今日|きょう}', meaning: 'hôm nay' },
      { word: '{日|に}{本|ほん}', meaning: 'Nhật Bản' },
      { word: '{２日|ふつか}', meaning: 'ngày mùng 2' }
    ],
    note: '今日 (きょう) và 日本 (にほん) có cách đọc riêng, hãy nhớ cả từ.'
  },
  {
    char: '月',
    hanViet: 'NGUYỆT',
    meanings: ['mặt trăng', 'tháng'],
    kun: ['つき'],
    on: ['げつ', 'がつ'],
    words: [
      { word: '{月|げつ}{曜|よう}{日|び}', meaning: 'thứ hai (trong tuần)' },
      { word: '{今|こん}{月|げつ}', meaning: 'tháng này' },
      { word: '{６|ろく}{月|がつ}', meaning: 'tháng 6' }
    ],
    extraWords: [{ word: '{月|つき}', meaning: 'mặt trăng' }]
  },
  {
    char: '火',
    hanViet: 'HỎA',
    meanings: ['lửa'],
    kun: ['ひ'],
    on: ['か'],
    words: [{ word: '{火|か}{曜|よう}{日|び}', meaning: 'thứ ba (trong tuần)' }],
    extraWords: [
      { word: '{火|ひ}', meaning: 'lửa' },
      { word: '{花|はな}{火|び}', meaning: 'pháo hoa' }
    ],
    note: 'Chữ 日 (mặt trời) cũng đọc là ひ, hãy phân biệt bằng mặt chữ và nghĩa. Trong 花火 (はなび), ひ thành び vì đứng sau chữ khác.'
  },
  {
    char: '水',
    hanViet: 'THỦY',
    meanings: ['nước'],
    kun: ['みず'],
    on: ['すい'],
    words: [
      { word: '{水|すい}{曜|よう}{日|び}', meaning: 'thứ tư (trong tuần)' },
      { word: '{水|みず}', meaning: 'nước (để uống, dùng)' }
    ],
    extraWords: [{ word: '{水|すい}{泳|えい}', meaning: 'bơi lội' }]
  },
  {
    char: '木',
    hanViet: 'MỘC',
    meanings: ['cây', 'gỗ'],
    kun: ['き'],
    on: ['もく'],
    words: [
      { word: '{木|もく}{曜|よう}{日|び}', meaning: 'thứ năm (trong tuần)' },
      { word: '{木|き}', meaning: 'cây, gỗ' }
    ]
  },
  {
    char: '金',
    hanViet: 'KIM',
    meanings: ['vàng (kim loại)', 'tiền'],
    kun: ['かね'],
    on: ['きん'],
    words: [
      { word: '{金|きん}{曜|よう}{日|び}', meaning: 'thứ sáu (trong tuần)' },
      { word: 'お{金|かね}', meaning: 'tiền' }
    ],
    extraWords: [{ word: '{金|きん}', meaning: 'vàng (kim loại)' }]
  },
  {
    char: '土',
    hanViet: 'THỔ',
    meanings: ['đất'],
    kun: ['つち'],
    on: ['ど', 'と'],
    words: [{ word: '{土|ど}{曜|よう}{日|び}', meaning: 'thứ bảy (trong tuần)' }],
    extraWords: [
      { word: '{土|つち}', meaning: 'đất' },
      { word: '{土|と}{地|ち}', meaning: 'đất đai' }
    ]
  },
  {
    char: '山',
    hanViet: 'SƠN',
    meanings: ['núi'],
    kun: ['やま'],
    on: ['さん'],
    words: [
      { word: '{山|やま}', meaning: 'núi' },
      { word: '{山|やま}{田|だ}さん', meaning: 'anh/chị Yamada' }
    ],
    extraWords: [{ word: '{火|か}{山|ざん}', meaning: 'núi lửa' }]
  },
  {
    char: '川',
    hanViet: 'XUYÊN',
    meanings: ['sông'],
    kun: ['かわ'],
    on: [],
    words: [
      { word: '{川|かわ}', meaning: 'sông' },
      { word: '{中|なか}{川|がわ}さん', meaning: 'anh/chị Nakagawa' }
    ]
  },
  {
    char: '田',
    hanViet: 'ĐIỀN',
    meanings: ['ruộng'],
    kun: ['た'],
    on: [],
    words: [{ word: '{田|た}{中|なか}さん', meaning: 'anh/chị Tanaka' }],
    extraWords: [{ word: '{田|た}んぼ', meaning: 'ruộng' }]
  }
];
