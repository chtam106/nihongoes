import type { Bilingual } from '@/constants/courses/types.ts';
import type { ReferenceArticle } from '@/constants/courses/n5/reference/types.ts';

export type N5IntroContent = {
  title: Bilingual;
  intro: Bilingual;
  articles: ReferenceArticle[];
};

/** Minna grammar book pp. 21-26 (basics + classroom/greetings; pronunciation detail omitted). */
const n5IntroArticles: ReferenceArticle[] = [
  {
    id: 'guide-basics',
    title: { en: 'How Japanese works', vi: 'Đặc điểm chung của tiếng Nhật' },
    intro: {
      en: 'Core grammar habits that show up in every Minna lesson.',
      vi: 'Những điểm ngữ pháp nền xuất hiện xuyên suốt các bài Minna.'
    },
    paragraphs: [],
    subsections: [
      {
        title: { en: 'Word types and word order', vi: 'Từ loại và trật tự từ' },
        paragraphs: [
          {
            en: 'Japanese has verbs, adjectives, nouns, particles, and other word classes. The verb (or predicate) comes at the end of the sentence. A modifier always comes before the word it modifies.',
            vi: 'Tiếng Nhật có động từ, tính từ, danh từ, trợ từ và các loại từ khác. Vị ngữ (động từ hoặc cụm vị ngữ) đứng cuối câu. Thành phần bổ nghĩa luôn đứng trước từ được bổ nghĩa.'
          }
        ]
      },
      {
        title: { en: 'Predicates and particles', vi: 'Vị ngữ và trợ từ' },
        paragraphs: [
          {
            en: 'The predicate can be a verb, an adjective, or a noun with です. It does not change for person, gender, or number. Particles come after a word (or at the end of the sentence) and show the relationship between parts - topic, subject, object, direction, and so on.',
            vi: 'Vị ngữ có thể là động từ, tính từ hoặc danh từ kèm です. Vị ngữ không chia theo ngôi, giống hay số. Trợ từ đứng sau từ (hoặc cuối câu) để thể hiện quan hệ giữa các thành phần - chủ đề, chủ ngữ, tân ngữ, hướng, v.v.'
          }
        ]
      },
      {
        title: { en: 'Omission', vi: 'Lược bỏ' },
        paragraphs: [
          {
            en: 'When the meaning is clear from context, subjects and objects are often left out.',
            vi: 'Khi nghĩa đã rõ từ ngữ cảnh, chủ ngữ và tân ngữ thường được lược bỏ.'
          }
        ]
      },
      {
        title: { en: 'Writing systems', vi: 'Hệ thống chữ viết' },
        paragraphs: [
          {
            en: 'Japanese uses three scripts: hiragana and katakana (syllabaries) and kanji (characters with meaning). Everyday sentences mix all three. Katakana is used for loanwords and foreign names; hiragana also marks grammar (particles, verb endings). Romaji appears mainly for foreign names on signs and forms.',
            vi: 'Tiếng Nhật dùng ba bảng chữ: hiragana và katakana (âm tiết) cùng kanji (chữ Hán mang nghĩa). Câu thường ngày trộn cả ba. Katakana dùng cho từ mượn và tên nước ngoài, còn hiragana ghi phần ngữ pháp (trợ từ, đuôi động từ). Romaji chủ yếu gặp trên biển báo và tên người nước ngoài.'
          },
          {
            en: 'Vowel length and pitch accent can change meaning. Use the Alphabet section of this site for kana charts and listening practice.',
            vi: 'Độ dài nguyên âm và trọng âm có thể làm đổi nghĩa. Dùng mục Bảng chữ cái trên site để xem bảng kana và luyện nghe.'
          }
        ],
        examples: [
          {
            ja: '{田|た}{中|なか}さんは デパートへ {行|い}きます。',
            meaning: {
              en: 'Mr. Tanaka goes to the department store.',
              vi: 'Anh Tanaka đi cửa hàng bách hóa.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'guide-classroom',
    title: { en: 'In the classroom', vi: 'Trong lớp học' },
    intro: {
      en: 'Phrases you hear from lesson 1 onward.',
      vi: 'Các câu thường gặp ngay từ bài 1.'
    },
    paragraphs: [],
    examples: [
      {
        ja: 'はじめましょう。',
        meaning: { en: "Let's begin.", vi: 'Chúng ta (hay) bắt đầu.' }
      },
      {
        ja: '{終|お}わりましょう。',
        meaning: { en: "Let's stop here.", vi: 'Chúng ta (hay) dừng ở đây.' }
      },
      {
        ja: '{休|やす}みましょう。',
        meaning: { en: "Let's take a break.", vi: 'Chúng ta (hay) nghỉ.' }
      },
      {
        ja: '{分|わ}かりますか。',
        meaning: { en: 'Do you understand?', vi: 'Anh/chị có hiểu không?' }
      },
      {
        ja: 'はい、{分|わ}かります。',
        meaning: { en: 'Yes, I understand.', vi: 'Vâng, tôi hiểu.' }
      },
      {
        ja: 'いいえ、{分|わ}かりません。',
        meaning: { en: "No, I don't understand.", vi: 'Không, tôi không hiểu.' }
      },
      {
        ja: 'もう{一|いち}{度|ど} お{願|ねが}いします。',
        meaning: { en: 'Once more, please.', vi: 'Làm ơn nhắc lại một lần nữa.' }
      },
      {
        ja: 'はい。',
        meaning: { en: 'Yes. (correct)', vi: 'Vâng. (đúng)' }
      },
      {
        ja: 'いいえ。',
        meaning: { en: 'No. (incorrect)', vi: 'Không. (sai)' }
      },
      {
        ja: '{試|し}{験|けん}',
        meaning: { en: 'test, exam', vi: 'bài thi' }
      },
      {
        ja: '{宿|しゅく}{題|だい}',
        meaning: { en: 'homework', vi: 'bài tập về nhà' }
      },
      {
        ja: '{例|れい}、{質|しつ}{問|もん}、{答|こた}え',
        meaning: { en: 'example; question; answer', vi: 'ví dụ; câu hỏi; câu trả lời' }
      }
    ]
  },
  {
    id: 'guide-greetings',
    title: { en: 'Greetings and daily phrases', vi: 'Chào hỏi và cách nói hàng ngày' },
    paragraphs: [],
    examples: [
      {
        ja: 'おはようございます。',
        meaning: { en: 'Good morning.', vi: 'Chào buổi sáng.' }
      },
      {
        ja: 'こんにちは。',
        meaning: { en: 'Hello. (daytime)', vi: 'Xin chào. (ban ngày)' }
      },
      {
        ja: 'こんばんは。',
        meaning: { en: 'Good evening.', vi: 'Chào buổi tối.' }
      },
      {
        ja: 'おやすみなさい。',
        meaning: { en: 'Good night.', vi: 'Chúc ngủ ngon.' }
      },
      {
        ja: 'さようなら。',
        meaning: { en: 'Goodbye.', vi: 'Tạm biệt.' }
      },
      {
        ja: 'ありがとうございます。',
        meaning: { en: 'Thank you.', vi: 'Cảm ơn.' }
      },
      {
        ja: 'すみません。',
        meaning: { en: 'Excuse me. / Sorry.', vi: 'Xin lỗi.' }
      },
      {
        ja: 'お{願|ねが}いします。',
        meaning: { en: 'Please. (request)', vi: 'Làm ơn.' }
      }
    ]
  }
];

export const n5Intro: N5IntroContent = {
  title: { en: 'Getting started', vi: 'Mở đầu' },
  intro: {
    en: 'Read this before Lesson 1 - basics of Japanese, classroom phrases, and everyday greetings from Minna no Nihongo Shokyu I.',
    vi: 'Đọc trước Bài 1 - đặc điểm tiếng Nhật, câu trong lớp và chào hỏi hàng ngày theo Minna no Nihongo Sơ cấp I.'
  },
  articles: n5IntroArticles
};
