import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type {
  KanjiQuestion,
  MeaningQuestion,
  SentenceQuestion
} from '@/features/kanji-n5/questions.ts';
import type { LookupKanji } from '@/features/kanji-n5/kanji-lookup.tsx';
import { person } from '@/features/kanji-n5/people.ts';
import type { UsageLine } from '@/features/kanji-n5/usage-section.tsx';
import type { BookWord } from '@/features/kanji-n5/word-card.tsx';
import type { RubyText } from '@/utils/ruby-text.ts';

/** Unit 1: the days of the week, mountain, river, rice field. Written for this page only. */

/** Everything the page shows that is not a shared label (`kanjiN5` messages), in one language or both. */
export type Unit1Content<T = string> = {
  labels: Unit1Labels<T>;
  readingNotes: T[];
  wordsA: BookWord<T>[][];
  notesA: T[];
  usageA: UsageLine<T>[][];
  wordsB: BookWord<T>[][];
  notesB: T[];
  lookAlikes: T[];
  usageB: UsageLine<T>[][];
  nameReadings: NameReading<T>[];
  week: { day: string; place: RubyText }[];
  dayWords: Record<string, BookWord<T>>;
  weekQuestions: SentenceQuestion<T>[];
  readingQuiz: (SentenceQuestion<T> & { word: BookWord<T> })[];
  kanjiQuiz: KanjiQuestion<T>[];
  meaningQuiz: MeaningQuestion<T>[];
  lookup: LookupKanji<T>[];
};

export type Unit1Labels<T = string> = {
  /** The month of the calendar, under ６月. */
  month: T;
  /** Short day names, from Sunday. */
  days: T[];
  weekdayNote: T;
  landscape: T;
  /** The words of the landscape, listed under it. */
  landscapeWords: { word: string; meaning: T }[];
  surnameNote: T;
  nameTask: T;
  /** The hint of the first task: text, link to section 1-B, text. */
  nameTaskHint: { before: T; link: T; after: T };
  scheduleTask: T;
  scheduleHint: T;
  readingQuestion: T;
  kanjiQuestion: T;
  meaningQuestion: T;
  extraWords: T;
};

export type NameReading<T = string> = {
  before: RubyText;
  target: string;
  after: RubyText;
  choices: string[];
  answer: string;
  word: BookWord<T>;
  why: T;
};

const labels: Unit1Labels<Bilingual> = {
  month: {
    vi: 'tháng 6',
    en: 'June'
  },
  days: [
    {
      vi: 'CN',
      en: 'Sun'
    },
    {
      vi: 'T2',
      en: 'Mon'
    },
    {
      vi: 'T3',
      en: 'Tue'
    },
    {
      vi: 'T4',
      en: 'Wed'
    },
    {
      vi: 'T5',
      en: 'Thu'
    },
    {
      vi: 'T6',
      en: 'Fri'
    },
    {
      vi: 'T7',
      en: 'Sat'
    }
  ],
  weekdayNote: {
    vi: 'Tiếng Nhật không đánh số các ngày trong tuần như tiếng Việt, mà gọi theo mặt trời (日), mặt trăng (月) và ngũ hành: hỏa (火), thủy (水), mộc (木), kim (金), thổ (土).',
    en: 'Two days match their English names: Sunday is the sun (日) and Monday is the moon (月). The other five are named after fire (火), water (水), wood (木), metal (金) and earth (土).'
  },
  landscape: {
    vi: 'Núi 山, sông 川 và ruộng 田',
    en: 'Mountains 山, a river 川 and a rice field 田'
  },
  landscapeWords: [
    {
      word: '{山|やま}',
      meaning: {
        vi: 'núi',
        en: 'mountain'
      }
    },
    {
      word: '{川|かわ}',
      meaning: {
        vi: 'sông',
        en: 'river'
      }
    },
    {
      word: '{田|た}',
      meaning: {
        vi: 'ruộng lúa',
        en: 'rice field'
      }
    }
  ],
  surnameNote: {
    vi: 'Các chữ 山, 川, 田 hay có trong họ của người Nhật, như 山田 (やまだ) và 中川 (なかがわ).',
    en: 'The kanji 山, 川 and 田 are common in Japanese family names, such as 山田 (やまだ) and 中川 (なかがわ).'
  },
  nameTask: {
    vi: 'Đọc tên người',
    en: 'Reading names'
  },
  nameTaskHint: {
    before: {
      vi: 'Chọn cách đọc của chữ gạch chân. Quên thì xem lại ',
      en: 'Choose the reading of the underlined kanji. If you forget, go back to '
    },
    link: {
      vi: 'phần 1-B',
      en: 'section 1-B'
    },
    after: {
      vi: '.',
      en: '.'
    }
  },
  scheduleTask: {
    vi: 'Lịch của anh Miller',
    en: "Mr. Miller's schedule"
  },
  scheduleHint: {
    vi: 'Lịch chỉ ghi chữ đầu của tên thứ: 日 là 日曜日. Đọc câu hỏi, tìm thứ trong lịch rồi chọn cách đọc của thứ đó.',
    en: 'The schedule shows only the first kanji of each day: 日 stands for 日曜日. Read the question, find the day in the schedule, then choose how that day is read.'
  },
  readingQuestion: {
    vi: 'Từ gạch chân đọc thế nào?',
    en: 'How do you read the underlined word?'
  },
  kanjiQuestion: {
    vi: 'Chọn kanji cho ô trống.',
    en: 'Choose the kanji for the empty box.'
  },
  meaningQuestion: {
    vi: 'Chữ này có nghĩa là gì?',
    en: 'What does this kanji mean?'
  },
  extraWords: {
    vi: 'Các từ nằm dưới đường nét đứt là từ mở rộng, chưa cần nhớ ngay.',
    en: 'Words below the dashed line are extra. You do not need to remember them yet.'
  }
};

const wordsA: BookWord<Bilingual>[][] = [
  [
    {
      word: '{日|にち}{曜|よう}{日|び}',
      meaning: {
        vi: 'chủ nhật',
        en: 'Sunday'
      }
    },
    {
      word: '{月|げつ}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ hai (trong tuần)',
        en: 'Monday'
      }
    },
    {
      word: '{火|か}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ ba (trong tuần)',
        en: 'Tuesday'
      }
    },
    {
      word: '{水|すい}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ tư (trong tuần)',
        en: 'Wednesday'
      }
    },
    {
      word: '{木|もく}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ năm (trong tuần)',
        en: 'Thursday'
      }
    }
  ]
];

const usageA: UsageLine<Bilingual>[][] = [
  [
    {
      speaker: person('佐藤'),
      ja: 'すみません、{今日|きょう}は{何|なん}{曜|よう}{日|び}ですか？',
      meaning: {
        vi: 'Xin lỗi, hôm nay là thứ mấy?',
        en: 'Excuse me, what day is it today?'
      }
    },
    {
      speaker: person('ミラー'),
      ja: '__{木|もく}{曜|よう}{日|び}__です。',
      meaning: {
        vi: 'Thứ năm.',
        en: "It's Thursday."
      }
    }
  ],
  [
    {
      ja: '{美|び}{術|じゅつ}{館|かん}は__{火|か}{曜|よう}{日|び}__から__{日|にち}{曜|よう}{日|び}__までです。__{月|げつ}{曜|よう}{日|び}__は{休|やす}みです。',
      meaning: {
        vi: 'Bảo tàng mỹ thuật mở cửa từ thứ ba đến chủ nhật. Thứ hai nghỉ.',
        en: 'The art museum is open from Tuesday to Sunday. It is closed on Mondays.'
      }
    }
  ],
  [
    {
      speaker: person('リン'),
      ja: '__{火|か}{曜|よう}{日|び}__にどこへ{行|い}きますか？',
      meaning: {
        vi: 'Thứ ba bạn đi đâu?',
        en: 'Where are you going on Tuesday?'
      }
    },
    {
      speaker: person('トム'),
      ja: '{図|と}{書|しょ}{館|かん}へ{行|い}きます。',
      meaning: {
        vi: 'Tôi đi thư viện.',
        en: "I'm going to the library."
      }
    }
  ],
  [
    {
      ja: '__{水|すい}{曜|よう}{日|び}__の{朝|あさ}、{６|ろく}{時|じ}に{起|お}きました。{夜|よる}、{１１|じゅういち}{時|じ}に{寝|ね}ました。',
      meaning: {
        vi: 'Sáng hôm thứ tư tôi dậy lúc 6 giờ. Tối hôm đó tôi đi ngủ lúc 11 giờ.',
        en: 'On Wednesday morning I got up at 6. That night I went to bed at 11.'
      }
    }
  ]
];

const wordsB: BookWord<Bilingual>[][] = [
  [
    {
      word: '{金|きん}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ sáu (trong tuần)',
        en: 'Friday'
      }
    },
    {
      word: '{土|ど}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ bảy (trong tuần)',
        en: 'Saturday'
      }
    }
  ],
  [
    {
      word: '{山|やま}{田|だ}さん',
      meaning: {
        vi: 'anh/chị Yamada',
        en: 'Mr./Ms. Yamada'
      }
    },
    {
      word: '{山|やま}{川|かわ}さん',
      meaning: {
        vi: 'anh/chị Yamakawa',
        en: 'Mr./Ms. Yamakawa'
      }
    },
    {
      word: '{田|た}{中|なか}さん',
      meaning: {
        vi: 'anh/chị Tanaka',
        en: 'Mr./Ms. Tanaka'
      }
    },
    {
      word: '{中|なか}{川|がわ}さん',
      meaning: {
        vi: 'anh/chị Nakagawa',
        en: 'Mr./Ms. Nakagawa'
      }
    }
  ]
];

const usageB: UsageLine<Bilingual>[][] = [
  [
    {
      ja: 'はじめまして。__{山|やま}{田|だ}__です。{日|に}{本|ほん}{語|ご}の{教|きょう}{師|し}です。',
      meaning: {
        vi: 'Rất vui được gặp bạn. Tôi là Yamada. Tôi là giáo viên tiếng Nhật.',
        en: "Nice to meet you. I'm Yamada. I'm a Japanese language teacher."
      }
    }
  ],
  [
    {
      speaker: person('佐藤'),
      ja: '__{田|た}{中|なか}__さんはどこですか？',
      meaning: {
        vi: 'Anh Tanaka ở đâu?',
        en: 'Where is Mr. Tanaka?'
      }
    },
    {
      speaker: person('ミラー'),
      ja: '{会|かい}{議|ぎ}{室|しつ}です。',
      meaning: {
        vi: 'Ở phòng họp.',
        en: "He's in the meeting room."
      }
    }
  ],
  [
    {
      ja: '__{土|ど}{曜|よう}{日|び}__に__{中|なか}{川|がわ}__さんと{京|きょう}{都|と}へ{行|い}きます。{電|でん}{車|しゃ}で{行|い}きます。',
      meaning: {
        vi: 'Thứ bảy tôi đi Kyoto với chị Nakagawa. Chúng tôi đi bằng tàu điện.',
        en: "On Saturday I'm going to Kyoto with Ms. Nakagawa. We're going by train."
      }
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: '__{金|きん}{曜|よう}{日|び}__、{働|はたら}きましたか？',
      meaning: {
        vi: 'Hôm thứ sáu bạn có đi làm không?',
        en: 'Did you work on Friday?'
      }
    },
    {
      speaker: person('ケン'),
      ja: 'いいえ、{休|やす}みました。',
      meaning: {
        vi: 'Không, tôi nghỉ.',
        en: 'No, I took the day off.'
      }
    }
  ],
  [
    {
      speaker: person('ユキ'),
      ja: 'あの{人|ひと}はだれですか？',
      meaning: {
        vi: 'Người kia là ai?',
        en: 'Who is that person?'
      }
    },
    {
      speaker: person('トム'),
      ja: '__{山|やま}{川|かわ}__さんです。{銀|ぎん}{行|こう}{員|いん}です。',
      meaning: {
        vi: 'Là anh Yamakawa. Anh ấy là nhân viên ngân hàng.',
        en: "That's Mr. Yamakawa. He's a bank employee."
      }
    }
  ]
];

/** Before the first words: what the two kinds of reading are. */
const readingNotes = [
  {
    vi: 'Một kanji thường có nhiều cách đọc, chia làm hai loại.',
    en: 'Most kanji have more than one reading. There are two kinds.'
  },
  {
    vi: 'Âm ON là cách đọc bắt nguồn từ tiếng Hán, hay gặp khi ghép với chữ khác: chữ 月 trong 月曜日 đọc là げつ.',
    en: 'The ON reading came from Chinese. It is common when a kanji is joined to other kanji: 月 in 月曜日 is read げつ.'
  },
  {
    vi: 'Âm KUN là cách đọc thuần Nhật, hay gặp khi chữ đứng một mình: 月 (つき).',
    en: 'The KUN reading is the native Japanese one. It is common when a kanji stands alone: 月 (つき).'
  },
  {
    vi: 'Hai điều trên không phải lúc nào cũng đúng. Chưa cần thuộc hết các cách đọc, chỉ cần nhớ cách đọc trong các từ mẫu.',
    en: 'These two rules do not always hold. You do not have to learn every reading, only the ones in the sample words.'
  }
];

const notesA = [
  {
    vi: 'Thứ nào cũng kết thúc bằng 曜日 (ようび).',
    en: 'Every day of the week ends in 曜日 (ようび).'
  },
  {
    vi: 'Chữ 曜 (よう) hầu như chỉ dùng trong tên các thứ. Chữ này khó, chỉ cần nhận ra và đọc được, chưa cần viết.',
    en: '曜 (よう) is used almost only in the days of the week. It is a hard kanji: just learn to recognize and read it. You do not have to write it yet.'
  },
  {
    vi: 'Trong 日曜日 (にちようび), chữ 日 đầu đọc theo âm ON là にち. Chữ 日 cuối đọc theo âm KUN là ひ, thêm dấu ゛ (Tenten) thành び vì đứng sau chữ khác.',
    en: 'In 日曜日 (にちようび), the first 日 has its ON reading, にち. The last 日 has its KUN reading ひ, which takes the mark ゛ (tenten) and becomes び because it comes after another character.'
  },
  {
    vi: 'Từ mùng 2 đến mùng 10, chữ 日 đọc là か: ２日 (ふつか), ３日 (みっか). Các ngày khác phần lớn đọc là にち: １１日 (じゅういちにち).',
    en: 'From the 2nd to the 10th of the month, 日 is read か: ２日 (ふつか), ３日 (みっか). Most other dates use にち: １１日 (じゅういちにち).'
  },
  {
    vi: 'Trong tên các tháng, chữ 月 đọc là がつ, như đã học ở bài 5 của khóa N5: ６月 (ろくがつ). Trong 月曜日 (げつようび) và 今月 (こんげつ), chữ 月 đọc là げつ.',
    en: 'In the names of the months, 月 is read がつ, as you learned in Lesson 5 of the N5 course: ６月 (ろくがつ). In 月曜日 (げつようび) and 今月 (こんげつ) it is read げつ.'
  }
];

const lookAlikes = [
  {
    vi: 'Dễ nhầm: 日 (mặt trời), 月 (mặt trăng) và 田 (ruộng). 日 và 田 đóng kín đáy, 月 hở đáy. Bên trong 日 có một nét ngang, bên trong 田 là một dấu cộng.',
    en: 'Easy to mix up: 日 (sun), 月 (moon) and 田 (rice field). 日 and 田 are closed at the bottom, 月 is open. 日 has one horizontal line inside, 田 has a plus sign.'
  },
  {
    vi: '木 (cây) có một nét ngang dài cắt qua nét dọc. 水 (nước) không có nét ngang đó, nét giữa có móc ở chân. 火 (lửa) có một nét ngắn ở mỗi bên.',
    en: '木 (tree) has a long horizontal line across the vertical one. 水 (water) does not have that line, and its middle stroke ends in a hook. 火 (fire) has a short stroke on each side.'
  }
];

const notesB = [
  {
    vi: 'Tên người Nhật hay dùng âm KUN: 山田 (やまだ).',
    en: 'Japanese family names often use KUN readings: 山田 (やまだ).'
  },
  {
    vi: 'Khi đứng sau một chữ khác, cách đọc của kanji có khi đổi âm đầu, thêm dấu ゛ (Tenten) cho dễ đọc: かわ -> がわ trong 中川 (なかがわ), た -> だ trong 山田 (やまだ).',
    en: 'After another character, the first sound of a kanji sometimes changes and takes the mark ゛ (tenten), which makes the word easier to say: かわ -> がわ in 中川 (なかがわ), た -> だ in 山田 (やまだ).'
  },
  {
    vi: 'Đứng đầu từ thì giữ nguyên: 田中 (たなか).',
    en: 'At the start of a word it stays the same: 田中 (たなか).'
  },
  {
    vi: 'Không phải tên nào cũng đổi: 山川 vẫn đọc là やまかわ. Với tên người, hãy nhớ cách đọc của từng tên.',
    en: 'Not every name changes: 山川 is still やまかわ. Learn how each name is read.'
  },
  {
    vi: 'Chữ 中 (なか) chỉ cần đọc được, chưa cần viết.',
    en: 'You only need to read 中 (なか), not write it yet.'
  }
];

/** た or だ, かわ or がわ: only names taught in this unit. */
const nameReadings = [
  {
    before: '{山|やま}',
    target: '田',
    after: 'さん',
    choices: ['た', 'だ'],
    answer: 'だ',
    word: {
      word: '{山|やま}{田|だ}さん',
      meaning: {
        vi: 'anh/chị Yamada',
        en: 'Mr./Ms. Yamada'
      }
    },
    why: {
      vi: 'Chữ 田 đứng sau chữ khác nên đọc là だ.',
      en: '田 comes after another character here, so it is read だ.'
    }
  },
  {
    before: '',
    target: '田',
    after: '{中|なか}さん',
    choices: ['た', 'だ'],
    answer: 'た',
    word: {
      word: '{田|た}{中|なか}さん',
      meaning: {
        vi: 'anh/chị Tanaka',
        en: 'Mr./Ms. Tanaka'
      }
    },
    why: {
      vi: 'Chữ 田 đứng đầu tên nên đọc là た.',
      en: '田 is at the start of the name, so it is read た.'
    }
  },
  {
    before: '{中|なか}',
    target: '川',
    after: 'さん',
    choices: ['かわ', 'がわ'],
    answer: 'がわ',
    word: {
      word: '{中|なか}{川|がわ}さん',
      meaning: {
        vi: 'anh/chị Nakagawa',
        en: 'Mr./Ms. Nakagawa'
      }
    },
    why: {
      vi: 'Chữ 川 đứng sau chữ khác nên đọc là がわ.',
      en: '川 comes after another character here, so it is read がわ.'
    }
  },
  {
    before: '{山|やま}',
    target: '川',
    after: 'さん',
    choices: ['かわ', 'がわ'],
    answer: 'かわ',
    word: {
      word: '{山|やま}{川|かわ}さん',
      meaning: {
        vi: 'anh/chị Yamakawa',
        en: 'Mr./Ms. Yamakawa'
      }
    },
    why: {
      vi: 'Chữ 川 cũng đứng sau chữ khác, nhưng trong tên này vẫn đọc là かわ.',
      en: '川 comes after another character here too, but in this name it is still read かわ.'
    }
  }
];

/** One week of ミラーさん; an empty place is a free day. */
const week = [
  {
    day: '月',
    place: 'スーパー'
  },
  {
    day: '火',
    place: ''
  },
  {
    day: '水',
    place: '{病|びょう}{院|いん}'
  },
  {
    day: '木',
    place: ''
  },
  {
    day: '金',
    place: 'デパート'
  },
  {
    day: '土',
    place: '{京|きょう}{都|と}'
  },
  {
    day: '日',
    place: ''
  }
];

/** The word behind each answer about the calendar, shown once a question is solved. */
const dayWords: Record<string, BookWord<Bilingual>> = {
  げつようび: {
    word: '{月|げつ}{曜|よう}{日|び}',
    meaning: {
      vi: 'thứ hai (trong tuần)',
      en: 'Monday'
    }
  },
  すいようび: {
    word: '{水|すい}{曜|よう}{日|び}',
    meaning: {
      vi: 'thứ tư (trong tuần)',
      en: 'Wednesday'
    }
  },
  きんようび: {
    word: '{金|きん}{曜|よう}{日|び}',
    meaning: {
      vi: 'thứ sáu (trong tuần)',
      en: 'Friday'
    }
  },
  どようび: {
    word: '{土|ど}{曜|よう}{日|び}',
    meaning: {
      vi: 'thứ bảy (trong tuần)',
      en: 'Saturday'
    }
  }
};

const weekQuestions = [
  {
    ja: '{何|なん}{曜|よう}{日|び}にデパートへ{行|い}きますか？',
    meaning: {
      vi: 'Anh ấy đi cửa hàng bách hóa vào thứ mấy?',
      en: 'What day is he going to the department store?'
    },
    choices: ['げつようび', 'きんようび', 'もくようび', 'どようび'],
    answer: 'きんようび'
  },
  {
    ja: '{何|なん}{曜|よう}{日|び}に{病|びょう}{院|いん}へ{行|い}きますか？',
    meaning: {
      vi: 'Anh ấy đi bệnh viện vào thứ mấy?',
      en: 'What day is he going to the hospital?'
    },
    choices: ['かようび', 'どようび', 'すいようび', 'もくようび'],
    answer: 'すいようび'
  },
  {
    ja: '{何|なん}{曜|よう}{日|び}に{京|きょう}{都|と}へ{行|い}きますか？',
    meaning: {
      vi: 'Anh ấy đi Kyoto vào thứ mấy?',
      en: 'What day is he going to Kyoto?'
    },
    choices: ['どようび', 'にちようび', 'きんようび', 'かようび'],
    answer: 'どようび'
  },
  {
    ja: '{何|なん}{曜|よう}{日|び}にスーパーへ{行|い}きますか？',
    meaning: {
      vi: 'Anh ấy đi siêu thị vào thứ mấy?',
      en: 'What day is he going to the supermarket?'
    },
    choices: ['すいようび', 'にちようび', 'もくようび', 'げつようび'],
    answer: 'げつようび'
  }
];

const readingQuiz = [
  {
    ja: 'あしたは__木曜日__です。',
    meaning: {
      vi: 'Ngày mai là thứ năm.',
      en: 'Tomorrow is Thursday.'
    },
    choices: ['もくようび', 'きんようび', 'すいようび'],
    answer: 'もくようび',
    word: {
      word: '{木|もく}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ năm (trong tuần)',
        en: 'Thursday'
      }
    }
  },
  {
    ja: 'デパートの{休|やす}みは__火曜日__です。',
    meaning: {
      vi: 'Ngày nghỉ của cửa hàng bách hóa là thứ ba.',
      en: 'The department store is closed on Tuesdays.'
    },
    choices: ['すいようび', 'かようび', 'どようび'],
    answer: 'かようび',
    word: {
      word: '{火|か}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ ba (trong tuần)',
        en: 'Tuesday'
      }
    }
  },
  {
    ja: '__月曜日__の{夜|よる}、{友|とも}{達|だち}と{勉|べん}{強|きょう}します。',
    meaning: {
      vi: 'Tối thứ hai tôi học với bạn bè.',
      en: 'On Monday evening I study with my friends.'
    },
    choices: ['がつようび', 'にちようび', 'げつようび'],
    answer: 'げつようび',
    word: {
      word: '{月|げつ}{曜|よう}{日|び}',
      meaning: {
        vi: 'thứ hai (trong tuần)',
        en: 'Monday'
      }
    }
  },
  {
    ja: '{家|か}{族|ぞく}は__日曜日__に{来|き}ます。',
    meaning: {
      vi: 'Gia đình tôi đến vào chủ nhật.',
      en: 'My family is coming on Sunday.'
    },
    choices: ['ひようび', 'げつようび', 'にちようび'],
    answer: 'にちようび',
    word: {
      word: '{日|にち}{曜|よう}{日|び}',
      meaning: {
        vi: 'chủ nhật',
        en: 'Sunday'
      }
    }
  },
  {
    ja: '__中川__さんと{美|び}{術|じゅつ}{館|かん}へ{行|い}きました。',
    meaning: {
      vi: 'Tôi đã đi bảo tàng mỹ thuật với chị Nakagawa.',
      en: 'I went to the art museum with Ms. Nakagawa.'
    },
    choices: ['なかがわ', 'なかかわ', 'やまかわ'],
    answer: 'なかがわ',
    word: {
      word: '{中|なか}{川|がわ}さん',
      meaning: {
        vi: 'anh/chị Nakagawa',
        en: 'Mr./Ms. Nakagawa'
      }
    }
  }
];

const kanjiQuiz = [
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
    word: {
      word: '{山|やま}{田|だ}さん',
      meaning: {
        vi: 'anh/chị Yamada',
        en: 'Mr./Ms. Yamada'
      }
    }
  }
];

const meaningQuiz = [
  {
    kanji: '川',
    choices: [
      {
        vi: 'núi',
        en: 'mountain'
      },
      {
        vi: 'sông',
        en: 'river'
      },
      {
        vi: 'đất',
        en: 'soil'
      },
      {
        vi: 'nước',
        en: 'water'
      }
    ],
    answer: {
      vi: 'sông',
      en: 'river'
    },
    word: {
      word: '{川|かわ}',
      meaning: {
        vi: 'sông',
        en: 'river'
      }
    }
  },
  {
    kanji: '火',
    choices: [
      {
        vi: 'nước',
        en: 'water'
      },
      {
        vi: 'cây',
        en: 'tree'
      },
      {
        vi: 'lửa',
        en: 'fire'
      },
      {
        vi: 'mặt trăng',
        en: 'moon'
      }
    ],
    answer: {
      vi: 'lửa',
      en: 'fire'
    },
    word: {
      word: '{火|ひ}',
      meaning: {
        vi: 'lửa',
        en: 'fire'
      }
    }
  },
  {
    kanji: '田',
    choices: [
      {
        vi: 'ruộng',
        en: 'rice field'
      },
      {
        vi: 'đất',
        en: 'soil'
      },
      {
        vi: 'mặt trời',
        en: 'sun'
      },
      {
        vi: 'núi',
        en: 'mountain'
      }
    ],
    answer: {
      vi: 'ruộng',
      en: 'rice field'
    },
    word: {
      word: '{田|た}んぼ',
      meaning: {
        vi: 'ruộng',
        en: 'rice field'
      }
    }
  },
  {
    kanji: '木',
    choices: [
      {
        vi: 'lửa',
        en: 'fire'
      },
      {
        vi: 'sông',
        en: 'river'
      },
      {
        vi: 'ruộng',
        en: 'rice field'
      },
      {
        vi: 'cây',
        en: 'tree'
      }
    ],
    answer: {
      vi: 'cây',
      en: 'tree'
    },
    word: {
      word: '{木|き}',
      meaning: {
        vi: 'cây, gỗ',
        en: 'tree, wood'
      }
    }
  },
  {
    kanji: '山',
    choices: [
      {
        vi: 'sông',
        en: 'river'
      },
      {
        vi: 'núi',
        en: 'mountain'
      },
      {
        vi: 'cây',
        en: 'tree'
      },
      {
        vi: 'ruộng',
        en: 'rice field'
      }
    ],
    answer: {
      vi: 'núi',
      en: 'mountain'
    },
    word: {
      word: '{山|やま}',
      meaning: {
        vi: 'núi',
        en: 'mountain'
      }
    }
  }
];

const lookup: LookupKanji<Bilingual>[] = [
  {
    char: '日',
    hanViet: 'NHẬT',
    meanings: [
      {
        vi: 'mặt trời',
        en: 'sun'
      },
      {
        vi: 'ngày',
        en: 'day'
      }
    ],
    kun: ['ひ', 'か'],
    on: ['にち'],
    words: [
      {
        word: '{日|にち}{曜|よう}{日|び}',
        meaning: {
          vi: 'chủ nhật',
          en: 'Sunday'
        }
      },
      {
        word: '{今日|きょう}',
        meaning: {
          vi: 'hôm nay',
          en: 'today'
        }
      },
      {
        word: '{日|に}{本|ほん}',
        meaning: {
          vi: 'Nhật Bản',
          en: 'Japan'
        }
      },
      {
        word: '{２日|ふつか}',
        meaning: {
          vi: 'ngày mùng 2',
          en: 'the 2nd (of the month)'
        }
      }
    ],
    note: {
      vi: '今日 (きょう) và 日本 (にほん) có cách đọc riêng, hãy nhớ cả từ.',
      en: '今日 (きょう) and 日本 (にほん) have readings of their own: learn each as a whole word.'
    }
  },
  {
    char: '月',
    hanViet: 'NGUYỆT',
    meanings: [
      {
        vi: 'mặt trăng',
        en: 'moon'
      },
      {
        vi: 'tháng',
        en: 'month'
      }
    ],
    kun: ['つき'],
    on: ['げつ', 'がつ'],
    words: [
      {
        word: '{月|げつ}{曜|よう}{日|び}',
        meaning: {
          vi: 'thứ hai (trong tuần)',
          en: 'Monday'
        }
      },
      {
        word: '{今|こん}{月|げつ}',
        meaning: {
          vi: 'tháng này',
          en: 'this month'
        }
      },
      {
        word: '{６|ろく}{月|がつ}',
        meaning: {
          vi: 'tháng 6',
          en: 'June'
        }
      }
    ],
    extraWords: [
      {
        word: '{月|つき}',
        meaning: {
          vi: 'mặt trăng',
          en: 'moon'
        }
      }
    ]
  },
  {
    char: '火',
    hanViet: 'HỎA',
    meanings: [
      {
        vi: 'lửa',
        en: 'fire'
      }
    ],
    kun: ['ひ'],
    on: ['か'],
    words: [
      {
        word: '{火|か}{曜|よう}{日|び}',
        meaning: {
          vi: 'thứ ba (trong tuần)',
          en: 'Tuesday'
        }
      }
    ],
    extraWords: [
      {
        word: '{火|ひ}',
        meaning: {
          vi: 'lửa',
          en: 'fire'
        }
      },
      {
        word: '{花|はな}{火|び}',
        meaning: {
          vi: 'pháo hoa',
          en: 'fireworks'
        }
      }
    ],
    note: {
      vi: 'Chữ 日 (mặt trời) cũng đọc là ひ, hãy phân biệt bằng mặt chữ và nghĩa. Trong 花火 (はなび), ひ thành び vì đứng sau chữ khác.',
      en: '日 (sun) is also read ひ: tell them apart by the character and the meaning. In 花火 (はなび), ひ becomes び because it comes after another character.'
    }
  },
  {
    char: '水',
    hanViet: 'THỦY',
    meanings: [
      {
        vi: 'nước',
        en: 'water'
      }
    ],
    kun: ['みず'],
    on: ['すい'],
    words: [
      {
        word: '{水|すい}{曜|よう}{日|び}',
        meaning: {
          vi: 'thứ tư (trong tuần)',
          en: 'Wednesday'
        }
      },
      {
        word: '{水|みず}',
        meaning: {
          vi: 'nước (để uống, dùng)',
          en: 'water'
        }
      }
    ],
    extraWords: [
      {
        word: '{水|すい}{泳|えい}',
        meaning: {
          vi: 'bơi lội',
          en: 'swimming'
        }
      }
    ]
  },
  {
    char: '木',
    hanViet: 'MỘC',
    meanings: [
      {
        vi: 'cây',
        en: 'tree'
      },
      {
        vi: 'gỗ',
        en: 'wood'
      }
    ],
    kun: ['き'],
    on: ['もく'],
    words: [
      {
        word: '{木|もく}{曜|よう}{日|び}',
        meaning: {
          vi: 'thứ năm (trong tuần)',
          en: 'Thursday'
        }
      },
      {
        word: '{木|き}',
        meaning: {
          vi: 'cây, gỗ',
          en: 'tree, wood'
        }
      }
    ]
  },
  {
    char: '金',
    hanViet: 'KIM',
    meanings: [
      {
        vi: 'vàng (kim loại)',
        en: 'gold (the metal)'
      },
      {
        vi: 'tiền',
        en: 'money'
      }
    ],
    kun: ['かね'],
    on: ['きん'],
    words: [
      {
        word: '{金|きん}{曜|よう}{日|び}',
        meaning: {
          vi: 'thứ sáu (trong tuần)',
          en: 'Friday'
        }
      },
      {
        word: 'お{金|かね}',
        meaning: {
          vi: 'tiền',
          en: 'money'
        }
      }
    ],
    extraWords: [
      {
        word: '{金|きん}',
        meaning: {
          vi: 'vàng (kim loại)',
          en: 'gold (the metal)'
        }
      }
    ]
  },
  {
    char: '土',
    hanViet: 'THỔ',
    meanings: [
      {
        vi: 'đất',
        en: 'earth, soil'
      }
    ],
    kun: ['つち'],
    on: ['ど', 'と'],
    words: [
      {
        word: '{土|ど}{曜|よう}{日|び}',
        meaning: {
          vi: 'thứ bảy (trong tuần)',
          en: 'Saturday'
        }
      }
    ],
    extraWords: [
      {
        word: '{土|つち}',
        meaning: {
          vi: 'đất',
          en: 'earth, soil'
        }
      },
      {
        word: '{土|と}{地|ち}',
        meaning: {
          vi: 'đất đai',
          en: 'land'
        }
      }
    ]
  },
  {
    char: '山',
    hanViet: 'SƠN',
    meanings: [
      {
        vi: 'núi',
        en: 'mountain'
      }
    ],
    kun: ['やま'],
    on: ['さん'],
    words: [
      {
        word: '{山|やま}',
        meaning: {
          vi: 'núi',
          en: 'mountain'
        }
      },
      {
        word: '{山|やま}{田|だ}さん',
        meaning: {
          vi: 'anh/chị Yamada',
          en: 'Mr./Ms. Yamada'
        }
      }
    ],
    extraWords: [
      {
        word: '{火|か}{山|ざん}',
        meaning: {
          vi: 'núi lửa',
          en: 'volcano'
        }
      }
    ]
  },
  {
    char: '川',
    hanViet: 'XUYÊN',
    meanings: [
      {
        vi: 'sông',
        en: 'river'
      }
    ],
    kun: ['かわ'],
    on: [],
    words: [
      {
        word: '{川|かわ}',
        meaning: {
          vi: 'sông',
          en: 'river'
        }
      },
      {
        word: '{中|なか}{川|がわ}さん',
        meaning: {
          vi: 'anh/chị Nakagawa',
          en: 'Mr./Ms. Nakagawa'
        }
      }
    ]
  },
  {
    char: '田',
    hanViet: 'ĐIỀN',
    meanings: [
      {
        vi: 'ruộng',
        en: 'rice field'
      }
    ],
    kun: ['た'],
    on: [],
    words: [
      {
        word: '{田|た}{中|なか}さん',
        meaning: {
          vi: 'anh/chị Tanaka',
          en: 'Mr./Ms. Tanaka'
        }
      }
    ],
    extraWords: [
      {
        word: '{田|た}んぼ',
        meaning: {
          vi: 'ruộng',
          en: 'rice field'
        }
      }
    ]
  }
];

const unit1Content: Unit1Content<Bilingual> = {
  labels,
  readingNotes,
  wordsA,
  notesA,
  usageA,
  wordsB,
  notesB,
  lookAlikes,
  usageB,
  nameReadings,
  week,
  dayWords,
  weekQuestions,
  readingQuiz,
  kanjiQuiz,
  meaningQuiz,
  lookup
};

/** The unit in one language. English has no Hán-Việt (per the user's choice). */
export function getUnit1Content(locale: Locale): Unit1Content {
  const content = inLocale(unit1Content, locale);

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
