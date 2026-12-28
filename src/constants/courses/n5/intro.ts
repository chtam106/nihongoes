import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { ReferenceArticle } from '@/constants/courses/n5/reference/types.ts';

export type N5IntroContent<T = string> = {
  title: T;
  intro: T;
  articles: ReferenceArticle<T>[];
};

/** Minna grammar book pp. 21-26 (basics + classroom/greetings; pronunciation detail omitted). */
const n5IntroArticles: ReferenceArticle<Bilingual>[] = [
  {
    id: 'guide-basics',
    title: {
      vi: 'Đặc điểm chung của tiếng Nhật',
      en: 'How Japanese works'
    },
    intro: {
      vi: 'Những điểm ngữ pháp nền xuất hiện xuyên suốt các bài Minna.',
      en: 'Basic grammar points that come up throughout the Minna lessons.'
    },
    paragraphs: [],
    subsections: [
      {
        title: {
          vi: 'Từ loại và trật tự từ',
          en: 'Word types and word order'
        },
        paragraphs: [
          {
            vi: 'Tiếng Nhật có động từ, tính từ, danh từ, trợ từ và các loại từ khác. Vị ngữ (động từ hoặc cụm vị ngữ) đứng cuối câu. Thành phần bổ nghĩa luôn đứng trước từ được bổ nghĩa.',
            en: 'Japanese has verbs, adjectives, nouns, particles, and other word classes. The verb (or predicate) comes at the end of the sentence. A modifier always comes before the word it modifies.'
          }
        ]
      },
      {
        title: {
          vi: 'Vị ngữ và trợ từ',
          en: 'Predicates and particles'
        },
        paragraphs: [
          {
            vi: 'Vị ngữ có thể là động từ, tính từ hoặc danh từ kèm です. Vị ngữ không chia theo ngôi, giống hay số. Trợ từ đứng sau từ (hoặc cuối câu) để thể hiện quan hệ giữa các thành phần - chủ đề, chủ ngữ, tân ngữ, hướng, v.v.',
            en: 'The predicate can be a verb, an adjective, or a noun with です. It does not change for person, gender, or number. Particles come after a word (or at the end of the sentence) and show the relationship between parts - topic, subject, object, direction, and so on.'
          }
        ]
      },
      {
        title: {
          vi: 'Lược bỏ',
          en: 'Omission'
        },
        paragraphs: [
          {
            vi: 'Khi nghĩa đã rõ từ ngữ cảnh, chủ ngữ và tân ngữ thường được lược bỏ.',
            en: 'When the meaning is clear from context, subjects and objects are often left out.'
          }
        ]
      },
      {
        title: {
          vi: 'Hệ thống chữ viết',
          en: 'Writing systems'
        },
        paragraphs: [
          {
            vi: 'Tiếng Nhật dùng ba bảng chữ: hiragana và katakana (âm tiết) cùng kanji (chữ Hán mang nghĩa). Câu thường ngày trộn cả ba. Katakana dùng cho từ mượn và tên nước ngoài, còn hiragana ghi phần ngữ pháp (trợ từ, đuôi động từ). Romaji chủ yếu gặp trên biển báo và tên người nước ngoài.',
            en: 'Japanese uses three scripts: hiragana and katakana (syllabaries) and kanji (characters with meaning). Everyday sentences mix all three. Katakana is used for loanwords and foreign names; hiragana also marks grammar (particles, verb endings). Romaji appears mainly on signs and in the names of foreigners.'
          },
          {
            vi: 'Độ dài nguyên âm và trọng âm có thể làm đổi nghĩa. Dùng mục Bảng chữ cái trên site để xem bảng kana và luyện nghe.',
            en: 'Vowel length and pitch accent can change meaning. Use the Alphabet section of this site for kana charts and listening practice.'
          }
        ],
        examples: [
          {
            ja: '{田|た}{中|なか}さんは デパートへ {行|い}きます。',
            meaning: {
              vi: 'Anh Tanaka đi cửa hàng bách hóa.',
              en: 'Mr. Tanaka goes to the department store.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'guide-classroom',
    title: {
      vi: 'Trong lớp học',
      en: 'In the classroom'
    },
    intro: {
      vi: 'Các câu thường gặp ngay từ bài 1.',
      en: 'Phrases you hear from lesson 1 onward.'
    },
    paragraphs: [],
    examples: [
      {
        ja: 'はじめましょう。',
        meaning: {
          vi: 'Chúng ta (hay) bắt đầu.',
          en: "Let's begin."
        }
      },
      {
        ja: '{終|お}わりましょう。',
        meaning: {
          vi: 'Chúng ta (hay) dừng ở đây.',
          en: "Let's stop here."
        }
      },
      {
        ja: '{休|やす}みましょう。',
        meaning: {
          vi: 'Chúng ta (hay) nghỉ.',
          en: "Let's take a break."
        }
      },
      {
        ja: '{分|わ}かりますか。',
        meaning: {
          vi: 'Anh/Chị có hiểu không?',
          en: 'Do you understand?'
        }
      },
      {
        ja: 'はい、{分|わ}かります。',
        meaning: {
          vi: 'Vâng, tôi hiểu.',
          en: 'Yes, I understand.'
        }
      },
      {
        ja: 'いいえ、{分|わ}かりません。',
        meaning: {
          vi: 'Không, tôi không hiểu.',
          en: "No, I don't understand."
        }
      },
      {
        ja: 'もう{一|いち}{度|ど} お{願|ねが}いします。',
        meaning: {
          vi: 'Làm ơn nhắc lại một lần nữa.',
          en: 'Once more, please.'
        }
      },
      {
        ja: 'はい。',
        meaning: {
          vi: 'Vâng. (đúng)',
          en: 'Yes. (correct)'
        }
      },
      {
        ja: 'いいえ。',
        meaning: {
          vi: 'Không. (sai)',
          en: 'No. (incorrect)'
        }
      },
      {
        ja: '{試|し}{験|けん}',
        meaning: {
          vi: 'bài thi',
          en: 'test, exam'
        }
      },
      {
        ja: '{宿|しゅく}{題|だい}',
        meaning: {
          vi: 'bài tập về nhà',
          en: 'homework'
        }
      },
      {
        ja: '{例|れい}、{質|しつ}{問|もん}、{答|こた}え',
        meaning: {
          vi: 'ví dụ; câu hỏi; câu trả lời',
          en: 'example; question; answer'
        }
      }
    ]
  },
  {
    id: 'guide-greetings',
    title: {
      vi: 'Chào hỏi và cách nói hàng ngày',
      en: 'Greetings and daily phrases'
    },
    paragraphs: [],
    examples: [
      {
        ja: 'おはようございます。',
        meaning: {
          vi: 'Chào buổi sáng.',
          en: 'Good morning.'
        }
      },
      {
        ja: 'こんにちは。',
        meaning: {
          vi: 'Xin chào. (ban ngày)',
          en: 'Hello. (daytime)'
        }
      },
      {
        ja: 'こんばんは。',
        meaning: {
          vi: 'Chào buổi tối.',
          en: 'Good evening.'
        }
      },
      {
        ja: 'おやすみなさい。',
        meaning: {
          vi: 'Chúc ngủ ngon.',
          en: 'Good night.'
        }
      },
      {
        ja: 'さようなら。',
        meaning: {
          vi: 'Tạm biệt.',
          en: 'Goodbye.'
        }
      },
      {
        ja: 'ありがとうございます。',
        meaning: {
          vi: 'Cảm ơn.',
          en: 'Thank you.'
        }
      },
      {
        ja: 'すみません。',
        meaning: {
          vi: 'Xin lỗi.',
          en: 'Excuse me. / Sorry.'
        }
      },
      {
        ja: 'お{願|ねが}いします。',
        meaning: {
          vi: 'Làm ơn.',
          en: 'Please. (request)'
        }
      }
    ]
  }
];

const n5Intro: N5IntroContent<Bilingual> = {
  title: {
    vi: 'Mở đầu',
    en: 'Getting started'
  },
  intro: {
    vi: 'Đọc trước Bài 1 - đặc điểm tiếng Nhật, câu trong lớp và chào hỏi hàng ngày theo Minna no Nihongo Sơ cấp I.',
    en: 'Read this before Lesson 1 - basics of Japanese, classroom phrases, and everyday greetings from Minna no Nihongo Elementary I.'
  },
  articles: n5IntroArticles
};

export function getN5Intro(locale: Locale): N5IntroContent {
  return inLocale(n5Intro, locale);
}
