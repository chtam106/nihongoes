import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import type {
  KanjiQuestion,
  MeaningQuestion,
  SentenceQuestion
} from '@/features/kanji-n5/questions.ts';
import type { HintPart } from '@/features/kanji-n5/sheet.tsx';
import { person } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { BookWord } from '@/features/kanji-n5/word-card.tsx';
import type { WordGroup } from '@/features/kanji-n5/word-rows.tsx';
import type { RubyText } from '@/utils/ruby-text.ts';

/** Unit 3: jobs, countries and people. Written for this page only. */

/** Everything the page shows that is not a shared label (`kanjiN5` messages), in one language or both. */
export type Unit3Content<T = string> = {
  labels: Unit3Labels<T>;
  people: Person<T>[];
  groupsA: WordGroup<T>[];
  lookAlikesA: T[];
  usageA: UsageLine<T>[][];
  groupsB: WordGroup<T>[];
  /** How 人 and 国 are read where, side by side: page B explains it, the second task asks it. */
  readingTable: ReadingRow<T>[];
  peopleNote: T;
  lookAlikesB: T[];
  /** The last look-alike note of page B, which links back to page A. */
  sameReadingNote: HintPart<T>[];
  usageB: UsageLine<T>[][];
  peopleQuestions: WordQuestion<T>[];
  readingChoices: ReadingChoice<T>[];
  readingQuiz: WordQuestion<T>[];
  kanjiQuiz: KanjiQuestion<T>[];
  meaningQuiz: MeaningQuestion<T>[];
  lookup: LookupKanji<T>[];
};

export type Unit3Labels<T = string> = {
  peopleCaption: T;
  /** Column heads of the table of people: name, job, country. */
  peopleColumns: T[];
  readingTableTitle: T;
  /** Column heads of the table: kanji, where it stands, reading, example. */
  readingColumns: T[];
  endingsNote: HintPart<T>[];
  peopleTask: T;
  peopleHint: HintPart<T>[];
  readingTask: T;
  readingHint: HintPart<T>[];
  readingQuestion: T;
  kanjiQuestion: T;
  meaningQuestion: T;
  extraWords: T;
};

/** A name badge of the opening picture: who, what job, from where. */
export type Person<T = string> = {
  name: RubyText;
  job: RubyText;
  country: RubyText;
  /** What the job and the country mean, each under its own word. */
  jobMeaning: T;
  countryMeaning: T;
  color: string;
};

/** One way to read a kanji: where it stands, the reading, a word that shows it. */
export type ReadingRow<T = string> = {
  kanji: string;
  where: T;
  reading: string;
  example: RubyText;
};

/** A sentence question whose answer is shown as a full word once solved. */
export type WordQuestion<T = string> = SentenceQuestion<T> & {
  word: BookWord<T>;
};

/** One kanji underlined inside a word, and its readings to choose from. */
export type ReadingChoice<T = string> = {
  before: RubyText;
  target: string;
  after: RubyText;
  choices: string[];
  answer: string;
  word: BookWord<T>;
  why: T;
};

const b = (vi: string, en: string): Bilingual => ({
  vi,
  en
});

const w = (word: RubyText, vi: string, en: string): BookWord<Bilingual> => ({
  word,
  meaning: b(vi, en)
});

const words = {
  student: w('{学|がく}{生|せい}', 'sinh viên, học sinh', 'student'),
  university: w('{大|だい}{学|がく}', 'trường đại học', 'university'),
  school: w('{学|がっ}{校|こう}', 'trường học', 'school'),
  teacher: w('{先|せん}{生|せい}', 'thầy, cô, giáo viên', 'teacher'),
  lastMonth: w('{先|せん}{月|げつ}', 'tháng trước', 'last month'),
  lastWeek: w('{先|せん}{週|しゅう}', 'tuần trước', 'last week'),
  company: w('{会|かい}{社|しゃ}', 'công ty', 'company'),
  companyEmployee: w('{会|かい}{社|しゃ}{員|いん}', 'nhân viên công ty', 'company employee'),
  bankEmployee: w('{銀|ぎん}{行|こう}{員|いん}', 'nhân viên ngân hàng', 'bank employee'),
  doctor: w('{医|い}{者|しゃ}', 'bác sĩ', 'doctor'),
  book: w('{本|ほん}', 'sách', 'book'),
  japan: w('{日|に}{本|ほん}', 'Nhật Bản', 'Japan'),
  japanese: w('{日|に}{本|ほん}{語|ご}', 'tiếng Nhật', 'Japanese (language)'),
  china: w('{中|ちゅう}{国|ごく}', 'Trung Quốc', 'China'),
  country: w('{国|くに}', 'đất nước', 'country'),
  yourCountry: w(
    'お{国|くに}',
    'đất nước (của người khác, cách nói lịch sự)',
    "country (someone else's, polite)"
  ),
  tanaka: w('{田|た}{中|なか}さん', 'anh/chị Tanaka', 'Mr./Ms. Tanaka'),
  nakagawa: w('{中|なか}{川|がわ}さん', 'anh/chị Nakagawa', 'Mr./Ms. Nakagawa'),
  person: w('{人|ひと}', 'người', 'person'),
  thatPerson: w('あの{人|ひと}', 'người kia, người đó', 'that person'),
  japanesePerson: w('{日|に}{本|ほん}{人|じん}', 'người Nhật', 'Japanese person'),
  chinesePerson: w('{中|ちゅう}{国|ごく}{人|じん}', 'người Trung Quốc', 'Chinese person')
};

const labels: Unit3Labels<Bilingual> = {
  peopleCaption: b('Năm người: tên, nghề và đất nước', 'Five people: name, job and country'),
  peopleColumns: [b('Tên', 'Name'), b('Nghề', 'Job'), b('Đất nước', 'Country')],
  readingTableTitle: b('Tóm tắt: cách đọc của 人 và 国', 'Summary: how 人 and 国 are read'),
  readingColumns: [
    b('Chữ', 'Kanji'),
    b('Vị trí', 'Where'),
    b('Cách đọc', 'Reading'),
    b('Ví dụ', 'Example')
  ],
  endingsNote: [
    {
      text: b(
        'Nhiều từ chỉ người kết thúc bằng một chữ cho biết đó là người thế nào: 員 là người làm việc ở một nơi như công ty hoặc ngân hàng, 者 là người làm một nghề, 生 là người đi học, 人 đứng sau tên nước là người nước đó. Riêng trong 先生, chữ 生 mang nghĩa sinh ra, xem ',
        'Many words for people end in a kanji that says what kind of person it is: 員 is someone who works at a place such as a company or a bank, 者 is someone with a profession, 生 is someone who studies, and 人 after a country is a person from that country. In 先生, 生 has its other meaning, "born": see '
      )
    },
    {
      text: b('phần 3-A', 'section 3-A'),
      to: '3-a'
    },
    {
      text: b('.', '.')
    }
  ],
  peopleTask: b('Ai làm nghề gì, người nước nào?', 'Who does what, and where are they from?'),
  peopleHint: [
    {
      text: b(
        'Tìm người được hỏi trong bảng, rồi chọn cách đọc của nghề hoặc tên nước của người đó. Quên thì xem lại ',
        'Find the person in the table, then choose the reading of their job or country. If you forget, go back to '
      )
    },
    {
      text: b('phần 3-A', 'section 3-A'),
      to: '3-a'
    },
    {
      text: b(' và ', ' and ')
    },
    {
      text: b('phần 3-B', 'section 3-B'),
      to: '3-b'
    },
    {
      text: b('.', '.')
    }
  ],
  readingTask: b('Chữ 人 và chữ 国 đọc thế nào?', 'How are 人 and 国 read?'),
  readingHint: [
    {
      text: b(
        'Chọn cách đọc của chữ gạch chân. Quên thì xem lại ',
        'Choose the reading of the underlined kanji. If you forget, go back to '
      )
    },
    {
      text: b('phần 3-B', 'section 3-B'),
      to: '3-b'
    },
    {
      text: b('.', '.')
    }
  ],
  readingQuestion: b('Từ gạch chân đọc thế nào?', 'How do you read the underlined word?'),
  kanjiQuestion: b('Chọn kanji cho ô trống.', 'Choose the kanji for the empty box.'),
  meaningQuestion: b('Chữ này có nghĩa là gì?', 'What does this kanji mean?'),
  extraWords: b(
    'Các từ nằm dưới đường nét đứt là từ mở rộng, chưa cần nhớ ngay.',
    'Words below the dashed line are extra. You do not need to remember them yet.'
  )
};

/** The five people of the opening picture; the first task asks about them. */
const people: Person<Bilingual>[] = [
  {
    name: '山田',
    job: '{先|せん}{生|せい}',
    country: '日{本|ほん}',
    jobMeaning: b('giáo viên', 'teacher'),
    countryMeaning: b('Nhật Bản', 'Japan'),
    color: '#bbdefb'
  },
  {
    name: '山川',
    job: '{銀|ぎん}{行|こう}{員|いん}',
    country: '日{本|ほん}',
    jobMeaning: b('nhân viên ngân hàng', 'bank employee'),
    countryMeaning: b('Nhật Bản', 'Japan'),
    color: '#f8bbd0'
  },
  {
    name: '田中',
    job: '{会|かい}{社|しゃ}{員|いん}',
    country: '日{本|ほん}',
    jobMeaning: b('nhân viên công ty', 'company employee'),
    countryMeaning: b('Nhật Bản', 'Japan'),
    color: '#c8e6c9'
  },
  {
    name: '中川',
    job: '{学|がく}{生|せい}',
    country: '日{本|ほん}',
    jobMeaning: b('sinh viên', 'student'),
    countryMeaning: b('Nhật Bản', 'Japan'),
    color: '#ffe0b2'
  },
  {
    name: 'ワン',
    job: '{医|い}{者|しゃ}',
    country: '{中|ちゅう}{国|ごく}',
    jobMeaning: b('bác sĩ', 'doctor'),
    countryMeaning: b('Trung Quốc', 'China'),
    color: '#d1c4e9'
  }
];

const groupsA: WordGroup<Bilingual>[] = [
  {
    title: b('Người đi học và người dạy', 'People who study and people who teach'),
    words: [words.student, words.university, words.school],
    notes: [
      b(
        'Chữ 学 đọc là がく: 学生 (がくせい), 大学 (だいがく). Trong 学校 (がっこう) nó đọc gọn thành がっ.',
        '学 is read がく: 学生 (がくせい), 大学 (だいがく). In 学校 (がっこう) it is shortened to がっ.'
      ),
      b(
        'Chữ 大 (だい) và chữ 校 (こう) chỉ cần đọc được, chưa cần viết.',
        'You only need to read 大 (だい) and 校 (こう), not write them yet.'
      )
    ]
  },
  {
    words: [words.teacher, words.lastMonth, words.lastWeek],
    notes: [
      b(
        'Chữ 先 (せん) nghĩa là trước: 先月 là tháng trước, 先週 là tuần trước. 先生 là người sinh ra trước, tức thầy cô.',
        '先 (せん) means "before" or "previous": 先月 is last month and 先週 is last week. 先生 is literally someone born before you, which is how it came to mean a teacher.'
      ),
      b(
        '先生 là cách gọi kính trọng, không dùng để nói về nghề của mình. Nói về mình thì dùng 教師 (きょうし): 山田です。日本語の教師です。',
        '先生 is a respectful word: you do not use it for your own job. For yourself, say 教師 (きょうし): 山田です。日本語の教師です。'
      ),
      b(
        '先 (trước) và 千 (nghìn, Bài 2) cùng đọc là せん, hãy phân biệt bằng mặt chữ.',
        '先 (before) and 千 (thousand, Unit 2) are both read せん: tell them apart by their shape.'
      ),
      b(
        'Trong 先月, chữ 月 đọc là げつ như trong 月曜日 (Bài 1). Chữ 週 (しゅう) chỉ cần đọc được, chưa cần viết.',
        'In 先月, 月 is read げつ as in 月曜日 (Unit 1). You only need to read 週 (しゅう), not write it yet.'
      )
    ]
  },
  {
    title: b('Công ty và người đi làm', 'Companies and people who work'),
    words: [words.company, words.companyEmployee, words.bankEmployee],
    notes: [
      b(
        '会 (かい) là gặp, họp, còn 社 (しゃ) là công ty. Hai chữ ghép lại thành 会社, công ty.',
        '会 (かい) is to meet and 社 (しゃ) is a company. Together they make 会社, company.'
      ),
      b(
        'Chữ 員 (いん) đứng cuối từ, chỉ người làm việc ở một nơi: 会社 (công ty) thêm 員 thành 会社員.',
        '員 (いん) comes at the end of a word and means someone who works at a certain place: 会社 (company) plus 員 makes 会社員.'
      ),
      b(
        'Hai chữ 銀行 (ぎんこう, ngân hàng) chỉ cần đọc được, chưa cần viết.',
        'You only need to read 銀行 (ぎんこう, bank), not write it yet.'
      )
    ]
  }
];

const lookAlikesA = [
  b(
    'Dễ nhầm: 先 và 生 đều mở đầu bằng một nét xiên ngắn và hai nét ngang. 先 có hai chân ở dưới, 生 có ba nét ngang và một nét dọc xuyên giữa.',
    'Easy to mix up: 先 and 生 both start with a short slanted stroke and two horizontal lines. 先 has two legs at the bottom, 生 has three horizontal lines and one vertical line through the middle.'
  ),
  b(
    '会社 (かいしゃ, công ty) và 社会 (しゃかい, xã hội) dùng cùng hai chữ, chỉ khác thứ tự.',
    '会社 (かいしゃ, company) and 社会 (しゃかい, society) use the same two kanji in a different order.'
  ),
  b(
    '会 và 金 (kim loại, Bài 1) đều có mái nhọn ở trên. Dưới mái, 会 có hai nét ngang rồi một nét gập và một nét chấm, 金 có nhiều nét ngang, một nét dọc ở giữa và hai nét chấm.',
    '会 and 金 (metal, Unit 1) both have a pointed roof on top. Under it, 会 has two horizontal lines, then a bent stroke and a dot, while 金 has more horizontal lines, a vertical line in the middle and two dots.'
  )
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('マリア'),
      ja: '{田|た}{中|なか}さんは__{学|がく}{生|せい}__ですか？',
      meaning: b('Anh Tanaka có phải là sinh viên không?', 'Is Mr. Tanaka a student?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、__{会|かい}{社|しゃ}{員|いん}__です。',
      meaning: b('Không, anh ấy là nhân viên công ty.', "No, he's a company employee.")
    }
  ],
  [
    {
      ja: '{山|やま}{川|かわ}さんは__{銀|ぎん}{行|こう}{員|いん}__です。{月|げつ}{曜|よう}{日|び}から{金|きん}{曜|よう}{日|び}まで{働|はたら}きます。',
      meaning: b(
        'Anh Yamakawa là nhân viên ngân hàng. Anh ấy làm việc từ thứ hai đến thứ sáu.',
        'Mr. Yamakawa is a bank employee. He works from Monday to Friday.'
      )
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'あの{方|かた}はどなたですか？',
      meaning: b('Vị kia là ai ạ?', 'Who is that person over there?')
    },
    {
      speaker: person('トム'),
      ja: '{山|やま}{田|だ}__{先|せん}{生|せい}__です。{日|に}{本|ほん}{語|ご}の__{先|せん}{生|せい}__です。',
      meaning: b(
        'Là thầy Yamada. Thầy ấy là giáo viên tiếng Nhật.',
        "That's Mr. Yamada. He's a Japanese-language teacher."
      )
    }
  ],
  [
    {
      ja: '__{先|せん}{月|げつ}__、{友|とも}{達|だち}と__{大|だい}{学|がく}__の{図|と}{書|しょ}{館|かん}へ{行|い}きました。',
      meaning: b(
        'Tháng trước tôi đi thư viện của trường đại học với một người bạn.',
        'Last month I went to the university library with a friend.'
      )
    }
  ],
  [
    {
      speaker: person('マリア'),
      ja: '__{会|かい}{社|しゃ}__はどちらですか？',
      meaning: b('Anh làm ở công ty nào ạ?', 'What company do you work for?')
    },
    {
      speaker: person('ミラー'),
      ja: '{IMC|アイエムシー}です。',
      meaning: b('Công ty IMC.', 'IMC.')
    }
  ]
];

const groupsB: WordGroup<Bilingual>[] = [
  {
    title: b('Bác sĩ, sách và nước Nhật', 'Doctor, book and Japan'),
    words: [words.doctor, words.book, words.japan, words.japanese],
    notes: [
      b(
        'Chữ 者 (しゃ) đứng cuối từ, chỉ người làm một nghề hay một việc: 医 (chữa bệnh) thêm 者 thành 医者.',
        '者 (しゃ) comes at the end of a word and means someone who does a job: 医 (medicine) plus 者 makes 医者.'
      ),
      b(
        'Chữ 本 đọc là ほん. Trong 日本 (にほん), chữ 日 đọc là に, hãy nhớ cả từ như ở Bài 1. Chữ 語 (ご) chỉ cần đọc được, chưa cần viết.',
        '本 is read ほん. In 日本 (にほん), 日 is read に: learn it as a whole word, as in Unit 1. You only need to read 語 (ご), not write it yet.'
      )
    ]
  },
  {
    title: b('Đất nước và con người', 'Countries and people'),
    words: [words.china, words.tanaka, words.nakagawa],
    notes: [
      b(
        'Chữ 中 nghĩa là ở giữa: 中国 là "nước ở giữa". Trong từ này nó đọc là ちゅう, còn trong tên người như 田中, 中川 (Bài 1) nó đọc là なか.',
        '中 means "in the middle": 中国 is "the country in the middle". There it is read ちゅう, while in family names such as 田中 and 中川 (Unit 1) it is なか.'
      )
    ]
  },
  {
    words: [words.country, words.yourCountry],
    notes: [
      b(
        'Chữ 国 đứng một mình đọc là くに. Ghép với chữ khác nó đọc là こく: 韓国 (かんこく, Hàn Quốc). Trong 中国 (ちゅうごく), âm đầu こ đổi thành ご nên nó đọc là ごく, giống かわ thành がわ trong 中川 (Bài 1).',
        'On its own 国 is read くに. Joined to another kanji it is こく: 韓国 (かんこく, South Korea). In 中国 (ちゅうごく) the first sound こ changes to ご, so it is read ごく, just as かわ becomes がわ in 中川 (Unit 1).'
      ),
      b(
        'お国 là cách nói lịch sự khi hỏi về nước của người khác: お国はどちらですか (Anh/chị là người nước nào ạ?).',
        "お国 is the polite word for someone else's country: お国はどちらですか (What country are you from?)."
      )
    ]
  },
  {
    words: [words.person, words.thatPerson, words.japanesePerson, words.chinesePerson],
    notes: [
      b(
        'Chữ 人 đứng một mình đọc là ひと, kể cả sau この, あの hoặc の: 銀行の人 (ぎんこうのひと). Đứng liền sau tên nước nó đọc là じん: 日本人 (にほんじん).',
        'On its own 人 is read ひと, also after この, あの or の: 銀行の人 (ぎんこうのひと). Right after the name of a country it is じん: 日本人 (にほんじん).'
      ),
      b(
        'Khi đếm người, 人 đọc là にん: ３人 (さんにん). Bốn người là ４人 (よにん), không đọc よんにん. Riêng 一人 (ひとり) và 二人 (ふたり) đọc cả từ, không tách được theo từng chữ, như đã gặp ở Bài 2.',
        'When you count people, 人 is read にん: ３人 (さんにん). Four people is ４人 (よにん), not よんにん. Only 一人 (ひとり) and 二人 (ふたり) are read as whole words that cannot be split between the two kanji, as you saw in Unit 2.'
      )
    ]
  }
];

const readingTable: ReadingRow<Bilingual>[] = [
  {
    kanji: '人',
    where: b('đứng một mình', 'on its own'),
    reading: 'ひと',
    example: 'あの{人|ひと}'
  },
  {
    kanji: '人',
    where: b('sau tên nước', 'after a country'),
    reading: 'じん',
    example: '{日|に}{本|ほん}{人|じん}'
  },
  {
    kanji: '人',
    where: b('sau con số', 'after a number'),
    reading: 'にん',
    example: '{３|さん}{人|にん}'
  },
  {
    kanji: '国',
    where: b('đứng một mình', 'on its own'),
    reading: 'くに',
    example: 'お{国|くに}'
  },
  {
    kanji: '国',
    where: b('ghép với chữ khác', 'joined to a kanji'),
    reading: 'こく',
    example: '{韓|かん}{国|こく}'
  },
  {
    kanji: '国',
    where: b('trong 中国', 'in 中国'),
    reading: 'ごく',
    example: '{中|ちゅう}{国|ごく}'
  }
];

const peopleNote = b(
  'Bốn chữ chỉ người của bài này: 人 là người nói chung, 者 là người làm một nghề, 員 là người làm việc ở một nơi, 生 (trong 学生) là người đi học. 先生 là ngoại lệ: ở đó 生 mang nghĩa sinh ra.',
  'The four kanji for people in this unit: 人 is a person in general, 者 is someone with a profession, 員 is someone who works at a certain place, and 生 (in 学生) is someone who studies. 先生 is the exception: there 生 means "born".'
);

const lookAlikesB = [
  b(
    'Dễ nhầm: 本 (sách) là chữ 木 (cây, Bài 1) thêm một nét ngang ngắn ở gần gốc.',
    'Easy to mix up: 本 (book) is 木 (tree, Unit 1) with one short horizontal line near the bottom.'
  ),
  b(
    '人 (người) có hai nét chạm nhau ở trên. 八 (tám, Bài 2) có hai nét rời nhau.',
    'The two strokes of 人 (person) touch at the top. The two strokes of 八 (eight, Unit 2) stay apart.'
  ),
  b(
    '国 (đất nước), 田 (ruộng, Bài 1) và 四 (bốn, Bài 2) đều là khung kín. Bên trong 国 có nhiều nét nhất, bên trong 田 là một dấu cộng, bên trong 四 chỉ có hai nét cong. 医 thì hở bên phải.',
    '国 (country), 田 (rice field, Unit 1) and 四 (four, Unit 2) are all closed frames. 国 has the most strokes inside, 田 has a plus sign, and 四 has only two curved strokes. 医 is open on the right.'
  )
];

const sameReadingNote: HintPart<Bilingual>[] = [
  {
    text: b('者 (trong 医者) và 社 (trong 会社, ', '者 (in 医者) and 社 (in 会社, ')
  },
  {
    text: b('phần 3-A', 'section 3-A'),
    to: '3-a'
  },
  {
    text: b(
      ') đều đọc là しゃ nhưng là hai chữ khác nhau: 者 là người, 社 là công ty.',
      ') are both read しゃ, but they are different kanji: 者 is a person, 社 is a company.'
    )
  }
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: 'ワンさんは__{日|に}{本|ほん}{人|じん}__ですか？',
      meaning: b('Anh Wang có phải là người Nhật không?', 'Is Mr. Wang Japanese?')
    },
    {
      speaker: person('ミラー'),
      ja: 'いいえ、__{中|ちゅう}{国|ごく}{人|じん}__です。__{医|い}{者|しゃ}__です。',
      meaning: b(
        'Không, anh ấy là người Trung Quốc. Anh ấy là bác sĩ.',
        "No, he's Chinese. He's a doctor."
      )
    }
  ],
  [
    {
      ja: 'これは__{日|に}{本|ほん}{語|ご}__の__{本|ほん}__です。{山|やま}{田|だ}__{先|せん}{生|せい}__の__{本|ほん}__です。',
      meaning: b(
        'Đây là sách tiếng Nhật. Là sách của thầy Yamada.',
        "This is a book in Japanese. It is Mr. Yamada's."
      )
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: 'あの__{人|ひと}__はだれですか？',
      meaning: b('Người kia là ai?', 'Who is that person?')
    },
    {
      speaker: person('トム'),
      ja: '__{中|なか}{川|がわ}__さんです。さくら__{大|だい}{学|がく}__の__{学|がく}{生|せい}__です。',
      meaning: b(
        'Là chị Nakagawa. Chị ấy là sinh viên Đại học Sakura.',
        "That's Ms. Nakagawa. She's a student at Sakura University."
      )
    }
  ],
  [
    {
      ja: '{４月|しがつ}に__{日|に}{本|ほん}__へ{来|き}ました。{来|らい}{月|げつ}、__{国|くに}__へ{帰|かえ}ります。',
      meaning: b(
        'Tôi đến Nhật vào tháng 4. Tháng sau tôi về nước.',
        "I came to Japan in April. Next month I'm going back to my country."
      )
    }
  ]
];

/** Each question is about one person of the table; the answer is the reading of that person's job or country. */
const peopleQuestions: WordQuestion<Bilingual>[] = [
  {
    ja: '{山|やま}{川|かわ}さんは（　　）です。',
    meaning: b('Anh Yamakawa là nhân viên ngân hàng.', 'Mr. Yamakawa is a bank employee.'),
    choices: ['かいしゃいん', 'ぎんこういん', 'がくせい'],
    answer: 'ぎんこういん',
    word: words.bankEmployee
  },
  {
    ja: '{中|なか}{川|がわ}さんは（　　）です。',
    meaning: b('Chị Nakagawa là sinh viên.', 'Ms. Nakagawa is a student.'),
    choices: ['せんせい', 'がくせい', 'いしゃ'],
    answer: 'がくせい',
    word: words.student
  },
  {
    ja: 'ワンさんは（　　）です。',
    meaning: b('Anh Wang là bác sĩ.', 'Mr. Wang is a doctor.'),
    choices: ['いしゃ', 'せんせい', 'かいしゃいん'],
    answer: 'いしゃ',
    word: words.doctor
  },
  {
    ja: '{田|た}{中|なか}さんは（　　）です。',
    meaning: b('Anh Tanaka là nhân viên công ty.', 'Mr. Tanaka is a company employee.'),
    choices: ['ぎんこういん', 'かいしゃ', 'かいしゃいん'],
    answer: 'かいしゃいん',
    word: words.companyEmployee
  },
  {
    ja: 'ワンさんは（　　）から{来|き}ました。',
    meaning: b('Anh Wang đến từ Trung Quốc.', 'Mr. Wang is from China.'),
    choices: ['にほん', 'ちゅうこく', 'ちゅうごく'],
    answer: 'ちゅうごく',
    word: words.china
  }
];

/** ひと, じん or にん; くに, こく or ごく. */
const readingChoices: ReadingChoice<Bilingual>[] = [
  {
    before: 'この',
    target: '人',
    after: '',
    choices: ['ひと', 'じん', 'にん'],
    answer: 'ひと',
    word: w('この{人|ひと}', 'người này', 'this person'),
    why: b(
      'Chữ 人 không đi liền sau tên nước hay con số nên đọc là ひと.',
      '人 does not follow a country or a number here, so it is read ひと.'
    )
  },
  {
    before: '{日|に}{本|ほん}',
    target: '人',
    after: '',
    choices: ['ひと', 'じん', 'にん'],
    answer: 'じん',
    word: words.japanesePerson,
    why: b('Sau tên nước, 人 đọc là じん.', 'After the name of a country, 人 is read じん.')
  },
  {
    before: '{銀|ぎん}{行|こう}の',
    target: '人',
    after: '',
    choices: ['ひと', 'じん', 'にん'],
    answer: 'ひと',
    word: w('{銀|ぎん}{行|こう}の{人|ひと}', 'người của ngân hàng', 'person from the bank'),
    why: b(
      'Có の ở giữa nên 人 là một từ riêng, đọc là ひと.',
      'There is の in between, so 人 is a word on its own and is read ひと.'
    )
  },
  {
    before: '{韓|かん}',
    target: '国',
    after: '',
    choices: ['くに', 'こく', 'ごく'],
    answer: 'こく',
    word: w('{韓|かん}{国|こく}', 'Hàn Quốc', 'South Korea'),
    why: b(
      'Ghép với chữ khác, 国 đọc là こく. Trong 中国, âm đầu こ mới đổi thành ご.',
      'Joined to another kanji, 国 is read こく. It is in 中国 that the first sound こ changes to ご.'
    )
  },
  {
    before: 'お',
    target: '国',
    after: '',
    choices: ['くに', 'こく', 'ごく'],
    answer: 'くに',
    word: words.yourCountry,
    why: b(
      'お chỉ thêm vào cho lịch sự, 国 vẫn đứng một mình nên đọc là くに.',
      'お is only added to be polite: 国 still stands on its own, so it is read くに.'
    )
  },
  {
    before: '{３|さん}',
    target: '人',
    after: '',
    choices: ['じん', 'にん', 'ひと'],
    answer: 'にん',
    word: w('{３|さん}{人|にん}', 'ba người', 'three people'),
    why: b('Sau con số, 人 đọc là にん.', 'After a number, 人 is read にん.')
  }
];

const readingQuiz: WordQuestion<Bilingual>[] = [
  {
    ja: 'わたしは__学生__です。',
    meaning: b('Tôi là sinh viên.', 'I am a student.'),
    choices: ['せんせい', 'がくせい', 'がっせい'],
    answer: 'がくせい',
    word: words.student
  },
  {
    ja: '__先月__、{友|とも}{達|だち}と{京|きょう}{都|と}へ{行|い}きました。',
    meaning: b(
      'Tháng trước tôi đi Kyoto với một người bạn.',
      'Last month I went to Kyoto with a friend.'
    ),
    choices: ['せんげつ', 'せんがつ', 'こんげつ'],
    answer: 'せんげつ',
    word: words.lastMonth
  },
  {
    ja: '{田|た}{中|なか}さんは__会社員__です。',
    meaning: b('Anh Tanaka là nhân viên công ty.', 'Mr. Tanaka is a company employee.'),
    choices: ['かいしゃいん', 'ぎんこういん', 'しゃかいいん'],
    answer: 'かいしゃいん',
    word: words.companyEmployee
  },
  {
    ja: '{金|きん}{曜|よう}{日|び}に__大学__へ{行|い}きます。',
    meaning: b('Thứ sáu tôi đến trường đại học.', "I'm going to the university on Friday."),
    choices: ['たいがく', 'だいがく', 'おおがく'],
    answer: 'だいがく',
    word: words.university
  },
  {
    ja: 'ワンさんは__中国人__です。',
    meaning: b('Anh Wang là người Trung Quốc.', 'Mr. Wang is Chinese.'),
    choices: ['ちゅうこくじん', 'ちゅうごくにん', 'ちゅうごくじん'],
    answer: 'ちゅうごくじん',
    word: words.chinesePerson
  },
  {
    ja: '{山|やま}{川|かわ}さんは__銀行員__です。',
    meaning: b('Anh Yamakawa là nhân viên ngân hàng.', 'Mr. Yamakawa is a bank employee.'),
    choices: ['かいしゃいん', 'ぎんこういん', 'ぎんこうしゃ'],
    answer: 'ぎんこういん',
    word: words.bankEmployee
  },
  {
    ja: '__先週__の{土|ど}{曜|よう}{日|び}に{働|はたら}きました。',
    meaning: b('Thứ bảy tuần trước tôi đi làm.', 'I worked last Saturday.'),
    choices: ['せんしゅう', 'せんしゅ', 'こんしゅう'],
    answer: 'せんしゅう',
    word: words.lastWeek
  },
  {
    ja: 'あした__学校__へ{行|い}きます。',
    meaning: b('Ngày mai tôi đi học.', "I'm going to school tomorrow."),
    choices: ['がくこう', 'がっこう', 'がこう'],
    answer: 'がっこう',
    word: words.school
  }
];

/** The wrong choices are kanji that look like the answer or words built from the same kanji. */
const kanjiQuiz: KanjiQuestion<Bilingual>[] = [
  {
    reading: 'ほん',
    after: '',
    choices: ['木', '本', '水', '千'],
    answer: '本',
    word: words.book
  },
  {
    reading: 'ひと',
    after: '',
    choices: ['八', '川', '人', '六'],
    answer: '人',
    word: words.person
  },
  {
    reading: 'かいしゃ',
    after: '',
    choices: ['社会', '会社', '会員', '社員'],
    answer: '会社',
    word: words.company
  },
  {
    reading: 'せんせい',
    after: '',
    choices: ['学生', '生先', '先月', '先生'],
    answer: '先生',
    word: words.teacher
  },
  {
    reading: 'くに',
    after: '',
    choices: ['国', '田', '円', '中'],
    answer: '国',
    word: words.country
  },
  {
    reading: 'いしゃ',
    after: '',
    choices: ['医社', '会者', '医者', '医員'],
    answer: '医者',
    word: words.doctor
  }
];

const meaningChoice = {
  medicine: b('y học, chữa bệnh', 'medicine, healing'),
  country: b('đất nước', 'country'),
  person: b('người', 'person'),
  book: b('sách', 'book'),
  before: b('trước (thời gian, thứ tự)', 'before, previous'),
  study: b('học', 'study'),
  company: b('công ty', 'company'),
  inside: b('bên trong, ở giữa', 'inside, middle'),
  member: b('nhân viên, thành viên', 'staff, member'),
  tree: b('cây', 'tree'),
  meet: b('gặp, họp', 'meet, meeting'),
  worker: b('người (làm một nghề, một việc)', 'person who does a job'),
  birth: b('sinh ra, sống', 'birth, life')
};

const meaningQuiz: MeaningQuestion<Bilingual>[] = [
  {
    kanji: '医',
    choices: [
      meaningChoice.study,
      meaningChoice.medicine,
      meaningChoice.company,
      meaningChoice.book
    ],
    answer: meaningChoice.medicine,
    word: words.doctor
  },
  {
    kanji: '国',
    choices: [
      meaningChoice.country,
      meaningChoice.inside,
      meaningChoice.person,
      meaningChoice.company
    ],
    answer: meaningChoice.country,
    word: words.country
  },
  {
    kanji: '先',
    choices: [
      meaningChoice.study,
      meaningChoice.person,
      meaningChoice.before,
      meaningChoice.inside
    ],
    answer: meaningChoice.before,
    word: words.lastMonth
  },
  {
    kanji: '本',
    choices: [
      meaningChoice.tree,
      meaningChoice.country,
      meaningChoice.medicine,
      meaningChoice.book
    ],
    answer: meaningChoice.book,
    word: words.book
  },
  {
    kanji: '員',
    choices: [
      meaningChoice.member,
      meaningChoice.before,
      meaningChoice.study,
      meaningChoice.country
    ],
    answer: meaningChoice.member,
    word: words.companyEmployee
  },
  {
    kanji: '中',
    choices: [meaningChoice.person, meaningChoice.book, meaningChoice.inside, meaningChoice.member],
    answer: meaningChoice.inside,
    word: words.china
  },
  {
    kanji: '会',
    choices: [meaningChoice.inside, meaningChoice.meet, meaningChoice.study, meaningChoice.before],
    answer: meaningChoice.meet,
    word: words.company
  },
  {
    kanji: '社',
    choices: [
      meaningChoice.medicine,
      meaningChoice.country,
      meaningChoice.company,
      meaningChoice.member
    ],
    answer: meaningChoice.company,
    word: words.company
  },
  {
    kanji: '者',
    choices: [meaningChoice.worker, meaningChoice.book, meaningChoice.company, meaningChoice.birth],
    answer: meaningChoice.worker,
    word: words.doctor
  },
  {
    kanji: '生',
    choices: [
      meaningChoice.before,
      meaningChoice.medicine,
      meaningChoice.meet,
      meaningChoice.birth
    ],
    answer: meaningChoice.birth,
    word: words.teacher
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '学',
    hanViet: 'HỌC',
    meanings: [b('học', 'study')],
    kun: [],
    on: ['がく', 'がっ'],
    words: [words.student, words.university, words.school]
  },
  {
    char: '生',
    hanViet: 'SINH',
    meanings: [
      b('sinh ra, sống', 'birth, life'),
      b('người đi học (như trong 学生)', 'learner (as in 学生)')
    ],
    kun: ['う'],
    on: ['せい'],
    words: [words.student, words.teacher],
    extraWords: [w('{生|う}まれます', 'được sinh ra', 'to be born')]
  },
  {
    char: '先',
    hanViet: 'TIÊN',
    meanings: [b('trước (thời gian, thứ tự)', 'before, previous')],
    kun: [],
    on: ['せん'],
    words: [words.teacher, words.lastMonth, words.lastWeek]
  },
  {
    char: '会',
    hanViet: 'HỘI',
    meanings: [b('gặp, họp', 'meet, meeting')],
    kun: ['あ'],
    on: ['かい'],
    words: [words.company, words.companyEmployee],
    extraWords: [w('{会|あ}います', 'gặp (ai đó)', 'to meet (someone)')]
  },
  {
    char: '社',
    hanViet: 'XÃ',
    meanings: [b('công ty', 'company')],
    kun: [],
    on: ['しゃ'],
    words: [words.company, words.companyEmployee],
    extraWords: [
      w(
        '{社|しゃ}{員|いん}',
        'nhân viên (dùng khi có nêu tên công ty)',
        'employee (used when the company is named)'
      )
    ],
    note: b(
      '社員 dùng khi nêu tên công ty: IMCの社員. 会社員 là nói chung về nghề.',
      '社員 is used with the name of the company: IMCの社員. 会社員 names the job in general.'
    )
  },
  {
    char: '員',
    hanViet: 'VIÊN',
    meanings: [b('nhân viên, thành viên', 'staff, member')],
    kun: [],
    on: ['いん'],
    words: [words.companyEmployee, words.bankEmployee],
    note: b(
      '円 (yên, Bài 2) cũng có tên Hán-Việt là VIÊN, nhưng là chữ khác, đọc là えん.',
      '員 is read いん and 円 (yen, Unit 2) is read えん: the two sound alike.'
    )
  },
  {
    char: '医',
    hanViet: 'Y',
    meanings: [b('y học, chữa bệnh', 'medicine, healing')],
    kun: [],
    on: ['い'],
    words: [words.doctor]
  },
  {
    char: '者',
    hanViet: 'GIẢ',
    meanings: [b('người (làm một nghề, một việc)', 'person who does a job')],
    kun: [],
    on: ['しゃ'],
    words: [words.doctor],
    extraWords: [w('{研|けん}{究|きゅう}{者|しゃ}', 'nhà nghiên cứu', 'researcher')]
  },
  {
    char: '本',
    hanViet: 'BẢN',
    meanings: [b('sách', 'book'), b('gốc', 'origin')],
    kun: [],
    on: ['ほん'],
    words: [words.book, words.japan, words.japanese],
    extraWords: [w('{本|ほん}{屋|や}', 'hiệu sách', 'bookstore')]
  },
  {
    char: '中',
    hanViet: 'TRUNG',
    meanings: [b('bên trong, ở giữa', 'inside, middle')],
    kun: ['なか'],
    on: ['ちゅう'],
    words: [words.china, words.tanaka, words.nakagawa],
    extraWords: [w('{中|なか}', 'bên trong', 'inside')]
  },
  {
    char: '国',
    hanViet: 'QUỐC',
    meanings: [b('đất nước', 'country')],
    kun: ['くに'],
    on: ['こく', 'ごく'],
    words: [words.country, words.china, words.chinesePerson],
    extraWords: [
      w('{韓|かん}{国|こく}', 'Hàn Quốc', 'South Korea'),
      w('{外|がい}{国|こく}', 'nước ngoài', 'foreign country')
    ]
  },
  {
    char: '人',
    hanViet: 'NHÂN',
    meanings: [b('người', 'person')],
    kun: ['ひと'],
    on: ['じん', 'にん'],
    words: [words.person, words.thatPerson, words.japanesePerson, words.chinesePerson],
    extraWords: [
      w('{３|さん}{人|にん}', 'ba người', 'three people'),
      w('{大人|おとな}', 'người lớn', 'adult')
    ],
    note: b(
      '大人 (おとな) có cách đọc riêng cho cả từ.',
      '大人 (おとな) has a reading of its own for the whole word.'
    )
  }
];

const unit3Content: Unit3Content<Bilingual> = {
  labels,
  people,
  groupsA,
  lookAlikesA,
  usageA,
  groupsB,
  readingTable,
  peopleNote,
  lookAlikesB,
  sameReadingNote,
  usageB,
  peopleQuestions,
  readingChoices,
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. English has no Hán-Việt (per the user's choice). */
export function getUnit3Content(locale: Locale): Unit3Content {
  const content = inLocale(unit3Content, locale);

  return locale === 'vi'
    ? content
    : {
        ...content,
        lookup: content.lookup.map((entry) => ({
          ...entry,
          hanViet: undefined
        }))
      };
}
