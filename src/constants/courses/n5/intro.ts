import type { ReferenceArticle } from '@/constants/courses/n5/reference/types.ts';

export type N5IntroContent = {
  title: string;
  intro: string;
  articles: ReferenceArticle[];
};

/** Minna grammar book pp. 21-26 (basics + classroom/greetings; pronunciation detail omitted). */
const n5IntroArticles: ReferenceArticle[] = [
  {
    id: 'guide-basics',
    title: 'Đặc điểm chung của tiếng Nhật',
    intro: 'Những điểm ngữ pháp nền xuất hiện xuyên suốt các bài Minna.',
    paragraphs: [],
    subsections: [
      {
        title: 'Từ loại và trật tự từ',
        paragraphs: [
          'Tiếng Nhật có động từ, tính từ, danh từ, trợ từ và các loại từ khác. Vị ngữ (động từ hoặc cụm vị ngữ) đứng cuối câu. Thành phần bổ nghĩa luôn đứng trước từ được bổ nghĩa.'
        ]
      },
      {
        title: 'Vị ngữ và trợ từ',
        paragraphs: [
          'Vị ngữ có thể là động từ, tính từ hoặc danh từ kèm です. Vị ngữ không chia theo ngôi, giống hay số. Trợ từ đứng sau từ (hoặc cuối câu) để thể hiện quan hệ giữa các thành phần - chủ đề, chủ ngữ, tân ngữ, hướng, v.v.'
        ]
      },
      {
        title: 'Lược bỏ',
        paragraphs: ['Khi nghĩa đã rõ từ ngữ cảnh, chủ ngữ và tân ngữ thường được lược bỏ.']
      },
      {
        title: 'Hệ thống chữ viết',
        paragraphs: [
          'Tiếng Nhật dùng ba bảng chữ: hiragana và katakana (âm tiết) cùng kanji (chữ Hán mang nghĩa). Câu thường ngày trộn cả ba. Katakana dùng cho từ mượn và tên nước ngoài, còn hiragana ghi phần ngữ pháp (trợ từ, đuôi động từ). Romaji chủ yếu gặp trên biển báo và tên người nước ngoài.',
          'Độ dài nguyên âm và trọng âm có thể làm đổi nghĩa. Dùng mục Bảng chữ cái trên site để xem bảng kana và luyện nghe.'
        ],
        examples: [
          {
            ja: '{田|た}{中|なか}さんは デパートへ {行|い}きます。',
            meaning: 'Anh Tanaka đi cửa hàng bách hóa.'
          }
        ]
      }
    ]
  },
  {
    id: 'guide-classroom',
    title: 'Trong lớp học',
    intro: 'Các câu thường gặp ngay từ bài 1.',
    paragraphs: [],
    examples: [
      { ja: 'はじめましょう。', meaning: 'Chúng ta (hay) bắt đầu.' },
      { ja: '{終|お}わりましょう。', meaning: 'Chúng ta (hay) dừng ở đây.' },
      { ja: '{休|やす}みましょう。', meaning: 'Chúng ta (hay) nghỉ.' },
      { ja: '{分|わ}かりますか。', meaning: 'Anh/chị có hiểu không?' },
      { ja: 'はい、{分|わ}かります。', meaning: 'Vâng, tôi hiểu.' },
      { ja: 'いいえ、{分|わ}かりません。', meaning: 'Không, tôi không hiểu.' },
      {
        ja: 'もう{一|いち}{度|ど} お{願|ねが}いします。',
        meaning: 'Làm ơn nhắc lại một lần nữa.'
      },
      { ja: 'はい。', meaning: 'Vâng. (đúng)' },
      { ja: 'いいえ。', meaning: 'Không. (sai)' },
      { ja: '{試|し}{験|けん}', meaning: 'bài thi' },
      { ja: '{宿|しゅく}{題|だい}', meaning: 'bài tập về nhà' },
      {
        ja: '{例|れい}、{質|しつ}{問|もん}、{答|こた}え',
        meaning: 'ví dụ; câu hỏi; câu trả lời'
      }
    ]
  },
  {
    id: 'guide-greetings',
    title: 'Chào hỏi và cách nói hàng ngày',
    paragraphs: [],
    examples: [
      { ja: 'おはようございます。', meaning: 'Chào buổi sáng.' },
      { ja: 'こんにちは。', meaning: 'Xin chào. (ban ngày)' },
      { ja: 'こんばんは。', meaning: 'Chào buổi tối.' },
      { ja: 'おやすみなさい。', meaning: 'Chúc ngủ ngon.' },
      { ja: 'さようなら。', meaning: 'Tạm biệt.' },
      { ja: 'ありがとうございます。', meaning: 'Cảm ơn.' },
      { ja: 'すみません。', meaning: 'Xin lỗi.' },
      { ja: 'お{願|ねが}いします。', meaning: 'Làm ơn.' }
    ]
  }
];

export const n5Intro: N5IntroContent = {
  title: 'Mở đầu',
  intro:
    'Đọc trước Bài 1 - đặc điểm tiếng Nhật, câu trong lớp và chào hỏi hàng ngày theo Minna no Nihongo Sơ cấp I.',
  articles: n5IntroArticles
};
