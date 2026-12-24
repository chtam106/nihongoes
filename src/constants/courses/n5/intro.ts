import type { ViText } from '@/constants/courses/types.ts';
import type { ReferenceArticle } from '@/constants/courses/n5/reference/types.ts';

export type N5IntroContent = {
  title: ViText;
  intro: ViText;
  articles: ReferenceArticle[];
};

/** Minna grammar book pp. 21-26 (basics + classroom/greetings; pronunciation detail omitted). */
const n5IntroArticles: ReferenceArticle[] = [
  {
    id: 'guide-basics',
    title: { vi: 'Đặc điểm chung của tiếng Nhật' },
    intro: { vi: 'Những điểm ngữ pháp nền xuất hiện xuyên suốt các bài Minna.' },
    paragraphs: [],
    subsections: [
      {
        title: { vi: 'Từ loại và trật tự từ' },
        paragraphs: [
          {
            vi: 'Tiếng Nhật có động từ, tính từ, danh từ, trợ từ và các loại từ khác. Vị ngữ (động từ hoặc cụm vị ngữ) đứng cuối câu. Thành phần bổ nghĩa luôn đứng trước từ được bổ nghĩa.'
          }
        ]
      },
      {
        title: { vi: 'Vị ngữ và trợ từ' },
        paragraphs: [
          {
            vi: 'Vị ngữ có thể là động từ, tính từ hoặc danh từ kèm です. Vị ngữ không chia theo ngôi, giống hay số. Trợ từ đứng sau từ (hoặc cuối câu) để thể hiện quan hệ giữa các thành phần - chủ đề, chủ ngữ, tân ngữ, hướng, v.v.'
          }
        ]
      },
      {
        title: { vi: 'Lược bỏ' },
        paragraphs: [{ vi: 'Khi nghĩa đã rõ từ ngữ cảnh, chủ ngữ và tân ngữ thường được lược bỏ.' }]
      },
      {
        title: { vi: 'Hệ thống chữ viết' },
        paragraphs: [
          {
            vi: 'Tiếng Nhật dùng ba bảng chữ: hiragana và katakana (âm tiết) cùng kanji (chữ Hán mang nghĩa). Câu thường ngày trộn cả ba. Katakana dùng cho từ mượn và tên nước ngoài, còn hiragana ghi phần ngữ pháp (trợ từ, đuôi động từ). Romaji chủ yếu gặp trên biển báo và tên người nước ngoài.'
          },
          {
            vi: 'Độ dài nguyên âm và trọng âm có thể làm đổi nghĩa. Dùng mục Bảng chữ cái trên site để xem bảng kana và luyện nghe.'
          }
        ],
        examples: [
          {
            ja: '{田|た}{中|なか}さんは デパートへ {行|い}きます。',
            meaning: { vi: 'Anh Tanaka đi cửa hàng bách hóa.' }
          }
        ]
      }
    ]
  },
  {
    id: 'guide-classroom',
    title: { vi: 'Trong lớp học' },
    intro: { vi: 'Các câu thường gặp ngay từ bài 1.' },
    paragraphs: [],
    examples: [
      { ja: 'はじめましょう。', meaning: { vi: 'Chúng ta (hay) bắt đầu.' } },
      { ja: '{終|お}わりましょう。', meaning: { vi: 'Chúng ta (hay) dừng ở đây.' } },
      { ja: '{休|やす}みましょう。', meaning: { vi: 'Chúng ta (hay) nghỉ.' } },
      { ja: '{分|わ}かりますか。', meaning: { vi: 'Anh/chị có hiểu không?' } },
      { ja: 'はい、{分|わ}かります。', meaning: { vi: 'Vâng, tôi hiểu.' } },
      { ja: 'いいえ、{分|わ}かりません。', meaning: { vi: 'Không, tôi không hiểu.' } },
      {
        ja: 'もう{一|いち}{度|ど} お{願|ねが}いします。',
        meaning: { vi: 'Làm ơn nhắc lại một lần nữa.' }
      },
      { ja: 'はい。', meaning: { vi: 'Vâng. (đúng)' } },
      { ja: 'いいえ。', meaning: { vi: 'Không. (sai)' } },
      { ja: '{試|し}{験|けん}', meaning: { vi: 'bài thi' } },
      { ja: '{宿|しゅく}{題|だい}', meaning: { vi: 'bài tập về nhà' } },
      {
        ja: '{例|れい}、{質|しつ}{問|もん}、{答|こた}え',
        meaning: { vi: 'ví dụ; câu hỏi; câu trả lời' }
      }
    ]
  },
  {
    id: 'guide-greetings',
    title: { vi: 'Chào hỏi và cách nói hàng ngày' },
    paragraphs: [],
    examples: [
      { ja: 'おはようございます。', meaning: { vi: 'Chào buổi sáng.' } },
      { ja: 'こんにちは。', meaning: { vi: 'Xin chào. (ban ngày)' } },
      { ja: 'こんばんは。', meaning: { vi: 'Chào buổi tối.' } },
      { ja: 'おやすみなさい。', meaning: { vi: 'Chúc ngủ ngon.' } },
      { ja: 'さようなら。', meaning: { vi: 'Tạm biệt.' } },
      { ja: 'ありがとうございます。', meaning: { vi: 'Cảm ơn.' } },
      { ja: 'すみません。', meaning: { vi: 'Xin lỗi.' } },
      { ja: 'お{願|ねが}いします。', meaning: { vi: 'Làm ơn.' } }
    ]
  }
];

export const n5Intro: N5IntroContent = {
  title: { vi: 'Mở đầu' },
  intro: {
    vi: 'Đọc trước Bài 1 - đặc điểm tiếng Nhật, câu trong lớp và chào hỏi hàng ngày theo Minna no Nihongo Sơ cấp I.'
  },
  articles: n5IntroArticles
};
