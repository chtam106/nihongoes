import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson3SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      items: [
        {
          prompt: {
            vi: 'Chỗ này là phòng học.',
            en: 'This place is a classroom.'
          },
          ja: 'ここは{教|きょう}{室|しつ}です。'
        },
        {
          prompt: {
            vi: 'Thang máy ở phía này ạ.',
            en: 'The elevator is this way. (polite)'
          },
          ja: 'エレベーターはこちらです。'
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      items: [
        {
          prompt: {
            vi: 'Điện thoại ở tầng 2.',
            en: 'The telephone is on the second floor.'
          },
          ja: '{電|でん}{話|わ}は{２|に}{階|かい}です。'
        },
        {
          prompt: {
            vi: 'Đôi giày này 3.000 yên.',
            en: 'These shoes are 3,000 yen.'
          },
          ja: 'この{靴|くつ}は{３,０００|さんぜん}{円|えん}です。'
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      items: [
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đâu? (dùng トイレ)',
            en: 'Where is the restroom? (use トイレ)'
          },
          ja: 'トイレはどこですか？'
        },
        {
          prompt: {
            vi: 'Anh/Chị làm ở công ty nào ạ? (lịch sự)',
            en: 'What company do you work for? (polite; use 会社は)'
          },
          ja: '{会|かい}{社|しゃ}はどちらですか？'
        }
      ]
    },
    {
      pattern: 'どこ の N ですか',
      items: [
        {
          prompt: {
            vi: 'Đây là giày của nước nào? (bắt đầu bằng これは)',
            en: 'What country are these shoes from? (start with これは)'
          },
          ja: 'これはどこの{靴|くつ}ですか？'
        },
        {
          prompt: {
            vi: 'Đồng hồ đó của nước nào? (dùng どこのですか) ...Hàng Mỹ.',
            en: 'What country is that watch from? (near the listener, use どこのですか) ...It is an American one.'
          },
          ja: 'その{時|と}{計|けい}はどこのですか？……アメリカのです。'
        }
      ]
    },
    {
      pattern: 'お + N',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị là người nước nào ạ? (lịch sự, dùng お国) ...Brazil.',
            en: 'What country are you from? (polite, use お国) ...Brazil.'
          },
          ja: 'お{国|くに}はどちらですか？……ブラジルです。'
        },
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đâu ạ? (lịch sự, dùng お手洗い)',
            en: 'Where is the restroom? (polite, use お手洗い)'
          },
          ja: 'お{手|て}{洗|あら}いはどちらですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Xin chào quý khách. (trong cửa hàng)',
        en: 'Welcome. (said to customers in a shop)'
      },
      ja: 'いらっしゃいませ。'
    },
    {
      prompt: {
        vi: 'Cho tôi cái này.',
        en: "I'll take this, please."
      },
      ja: 'これをください。'
    },
    {
      prompt: {
        vi: 'Cái này bao nhiêu tiền?',
        en: 'How much is this?'
      },
      ja: 'これはいくらですか？'
    },
    {
      prompt: {
        vi: 'Cho tôi xem một chút.',
        en: 'Let me have a quick look, please.'
      },
      ja: 'ちょっと{見|み}せてください。'
    },
    {
      prompt: {
        vi: 'Nhờ anh/chị ạ. (nói khi nhờ ai làm gì, đưa đồ cho ai xử lý, ...)',
        en: 'Please. (when asking someone to do something, handing something over to be taken care of, ...)'
      },
      ja: 'お{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Xin lỗi. / Anh/Chị ơi. (khi xin lỗi, gọi nhân viên, bắt chuyện với người lạ, ...)',
        en: "I'm sorry. / Excuse me. (when apologizing, calling a clerk, speaking to a stranger, ...)"
      },
      ja: 'すみません。'
    },
    {
      prompt: {
        vi: 'Cảm ơn. (nói ngắn gọn)',
        en: 'Thanks. (a short way to say it)'
      },
      ja: 'どうも。'
    },
    {
      prompt: {
        vi: 'Vậy thì cho tôi cái này.',
        en: "Well then, I'll take this, please."
      },
      ja: 'じゃ、これをください。'
    }
  ]
};
