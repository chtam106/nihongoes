import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson45SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain form ＋ {場|ば}{合|あい}は',

      items: [
        {
          prompt: {
            vi: 'Trường hợp máy tính bị hỏng, hãy xuất trình phiếu bảo hành này. (dùng 場合)',
            en: 'If the computer breaks down, please show this warranty card. (use 場合)'
          },
          ja: 'パソコンが{故|こ}{障|しょう}した{場|ば}{合|あい}は、この{保|ほ}{証|しょう}{書|しょ}を{見|み}せてください。'
        },
        {
          prompt: {
            vi: 'Trường hợp trời mưa thì hủy cắm trại.',
            en: 'In case of rain, the camping trip is canceled.'
          },
          ja: '{雨|あめ}の{場|ば}{合|あい}は、キャンプは{中|ちゅう}{止|し}です。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ のに',

      items: [
        {
          prompt: {
            vi: 'Ngày nào cũng luyện tập vậy mà vẫn thua trận.',
            en: 'Even though I practiced every day, I ended up losing the match.'
          },
          ja: '{毎|まい}{日|にち}{練|れん}{習|しゅう}したのに、{試|し}{合|あい}に{負|ま}けてしまいました。'
        },
        {
          prompt: {
            vi: 'Xuất phát tốt vậy mà không giành được hạng nhất.',
            en: "Even though the start was good, I couldn't come in first."
          },
          ja: 'スタートはよかったのに、{１|いち}{位|い}になれませんでした。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Xin hết.',
        en: "That's all."
      },
      ja: '{以|い}{上|じょう}です。'
    },
    {
      prompt: {
        vi: 'Tôi rất mong chờ.',
        en: "I'm looking forward to it."
      },
      ja: '{楽|たの}しみにしています。'
    }
  ]
};
