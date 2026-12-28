import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson44SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ます / Adj ＋ すぎます',
      items: [
        {
          prompt: {
            vi: 'Tối qua uống quá chén nên giờ đau đầu.',
            en: 'I drank too much last night, so I have a headache.'
          },
          ja: 'ゆうべ{飲|の}みすぎて、{頭|あたま}が{痛|いた}いです。'
        },
        {
          prompt: {
            vi: 'Món canh này hơi nhạt quá nhỉ.',
            en: "This soup is a little too bland, isn't it?"
          },
          ja: 'このスープは{少|すこ}し{薄|うす}すぎますね。'
        }
      ]
    },
    {
      pattern: 'V-ます ＋ やすい / にくい',
      items: [
        {
          prompt: {
            vi: 'Cây bút này nhẹ nên dễ viết.',
            en: 'This pen is light and easy to write with.'
          },
          ja: 'このペンは{軽|かる}くて、{書|か}きやすいです。'
        },
        {
          prompt: {
            vi: 'Cái kéo này khó dùng.',
            en: 'These scissors are hard to use.'
          },
          ja: 'このはさみは{使|つか}いにくいです。'
        }
      ]
    },
    {
      pattern: 'N1 を い-adj-く / な-adj に / N2 に します',
      items: [
        {
          prompt: {
            vi: 'Vì có khách đến nên hãy dọn phòng cho sạch.',
            en: "We're having guests, so please make the room clean."
          },
          ja: 'お{客|きゃく}さんが{来|き}ますから、{部|へ}{屋|や}をきれいにしてください。'
        },
        {
          prompt: {
            vi: 'Hãy vặn nhỏ tiếng tivi.',
            en: 'Please turn down the sound on the TV.'
          },
          ja: 'テレビの{音|おと}を{小|ちい}さくしてください。'
        }
      ]
    },
    {
      pattern: 'N に します',
      items: [
        {
          prompt: {
            vi: 'Tôi chọn phòng đơn.',
            en: "I'll take a single room."
          },
          ja: '{部|へ}{屋|や}はシングルにします。'
        },
        {
          prompt: {
            vi: 'Vậy thì họp vào thứ sáu nhé.',
            en: "Then let's make the meeting Friday."
          },
          ja: 'じゃ、{会|かい}{議|ぎ}は{金|きん}{曜|よう}{日|び}にしましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/Chị muốn làm tóc thế nào ạ? (thợ làm tóc hỏi khách)',
        en: 'What would you like to have done? (hairdresser to a customer)'
      },
      ja: 'どうなさいますか？'
    },
    {
      prompt: {
        vi: 'Cho tôi cắt tóc.',
        en: 'A haircut, please.'
      },
      ja: 'カットをお{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Cho tôi gội đầu.',
        en: 'A shampoo, please.'
      },
      ja: 'シャンプーをお{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Anh/Chị muốn cắt kiểu như thế nào ạ? (thợ cắt tóc hỏi khách)',
        en: 'How would you like it cut? (hairdresser to a customer)'
      },
      ja: 'どういうふうになさいますか？'
    },
    {
      prompt: {
        vi: 'Cắt cho tôi kiểu tóc ngắn nhé. (dùng ショート)',
        en: 'Please make it short. (use ショート)'
      },
      ja: 'ショートにしてください。'
    },
    {
      prompt: {
        vi: 'Cắt giống trong ảnh này giúp tôi nhé.',
        en: 'Please make it like this photo.'
      },
      ja: 'この{写|しゃ}{真|しん}みたいにしてください。'
    },
    {
      prompt: {
        vi: 'Như thế này được chưa ạ? (rất lịch sự)',
        en: 'Is this all right? (very polite)'
      },
      ja: 'これでよろしいでしょうか？'
    },
    {
      prompt: {
        vi: 'Xong rồi ạ, cảm ơn anh/chị. (nhân viên nói với khách)',
        en: 'All done. Thank you. (staff to a customer)'
      },
      ja: 'どうもお{疲|つか}れさまでした。'
    }
  ]
};
