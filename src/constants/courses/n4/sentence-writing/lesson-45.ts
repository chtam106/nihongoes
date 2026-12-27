import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson45SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N / V-た / Adj {普|ふ}{通|つう}{形|けい} {場|ば}{合|あい}は',

      items: [
        {
          prompt: {
            vi: 'Trường hợp máy tính bị hỏng, hãy xuất trình giấy bảo hành này.',
            en: 'If the computer breaks down, please show this warranty card. (use 場合)'
          },
          ja: 'パソコンが {故|こ}{障|しょう}した {場|ば}{合|あい}は、この {保|ほ}{証|しょう}{書|しょ}を {見|み}せて ください。'
        },
        {
          prompt: {
            vi: 'Trường hợp cần hóa đơn, hãy nói với nhân viên.',
            en: 'If you need a receipt, please tell a staff member. (use 場合)'
          },
          ja: '{領|りょう}{収|しゅう}{書|しょ}が {必|ひつ}{要|よう}な {場|ば}{合|あい}は、{係|かかり}{員|いん}に {言|い}って ください。'
        },
        {
          prompt: {
            vi: 'Trường hợp trời mưa thì hủy cắm trại.',
            en: 'In case of rain, the camping trip is canceled.'
          },
          ja: '{雨|あめ}の {場|ば}{合|あい}は、キャンプは {中|ちゅう}{止|し}です。'
        },
        {
          prompt: {
            vi: 'Trường hợp hỏa hoạn, hãy gọi số 119.',
            en: 'In case of a fire, please call 119.'
          },
          ja: '{火|か}{事|じ}の {場|ば}{合|あい}は、１１９{番|ばん}に {電|でん}{話|わ}して ください。'
        },
        {
          prompt: {
            vi: 'Trường hợp đột nhiên thấy khó chịu, hãy nghỉ ngay.',
            en: 'If you suddenly feel sick, please rest right away. (use 場合)'
          },
          ja: '{急|きゅう}に {気|き}{分|ぶん}が {悪|わる}く なった {場|ば}{合|あい}は、すぐ {休|やす}んで ください。'
        },
        {
          prompt: {
            vi: 'Trường hợp chuông báo không kêu, hãy cài lại lần nữa.',
            en: "If the alarm doesn't go off, please set it one more time. (use 場合)"
          },
          ja: 'アラームが {鳴|な}らない {場|ば}{合|あい}は、もう {一|いち}{度|ど} セットして ください。'
        }
      ]
    },
    {
      pattern: 'V-た / Adj {普|ふ}{通|つう}{形|けい} のに',

      items: [
        {
          prompt: {
            vi: 'Ngày nào cũng luyện tập vậy mà vẫn thua trận.',
            en: 'Even though I practiced every day, I ended up losing the match.'
          },
          ja: '{毎|まい}{日|にち} {練|れん}{習|しゅう}した のに、{試|し}{合|あい}に {負|ま}けて しまいました。'
        },
        {
          prompt: {
            vi: 'Xuất phát tốt vậy mà không giành được hạng nhất.',
            en: "Even though the start was good, I couldn't come in first."
          },
          ja: 'スタートは よかった のに、１{位|い}に なれませんでした。'
        },
        {
          prompt: {
            vi: 'Đã mong chờ vậy mà chuyến du lịch bị hủy.',
            en: 'Even though I was looking forward to it, the trip was canceled.'
          },
          ja: '{楽|たの}しみに していた のに、{旅|りょ}{行|こう}が {中|ちゅう}{止|し}に なりました。'
        },
        {
          prompt: {
            vi: 'Đang mùa đông vậy mà hôm nay ấm.',
            en: "Even though it's winter, it's warm today."
          },
          ja: '{冬|ふゆ}なのに、{今日|きょう}は {暖|あたた}かいです。'
        },
        {
          prompt: {
            vi: 'Đã cài cẩn thận vậy mà đồng hồ báo thức không kêu.',
            en: "Even though I set it properly, the alarm clock didn't go off."
          },
          ja: 'ちゃんと セットした のに、{目|め}{覚|ざ}まし{時|ど}{計|けい}が {鳴|な}りませんでした。'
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
      ja: '{楽|たの}しみに しています。'
    }
  ]
};
