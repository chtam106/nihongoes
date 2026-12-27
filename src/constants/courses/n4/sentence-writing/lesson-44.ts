import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson44SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ます すぎます / Adj すぎます',
      items: [
        {
          prompt: {
            vi: 'Tối qua uống quá chén nên giờ đau đầu.',
            en: 'I drank too much last night, so I have a headache.'
          },
          ja: 'ゆうべ {飲|の}みすぎて、{頭|あたま}が {痛|いた}いです。'
        },
        {
          prompt: {
            vi: 'Món canh này hơi nhạt quá nhỉ.',
            en: "This soup is a little too bland, isn't it?"
          },
          ja: 'この スープは {少|すこ}し {薄|うす}すぎますね。'
        }
      ]
    },
    {
      pattern: 'V-ます やすい / V-ます にくい',
      items: [
        {
          prompt: {
            vi: 'Ngày mưa sàn dễ trơn, hãy cẩn thận.',
            en: 'On rainy days, the floor is easy to slip on, so please be careful.'
          },
          ja: '{雨|あめ}の {日|ひ}は {床|ゆか}が {滑|すべ}りやすいですから、{気|き}を つけて ください。'
        },
        {
          prompt: {
            vi: 'Cây bút này nhẹ nên dễ viết.',
            en: 'This pen is light and easy to write with.'
          },
          ja: 'この ペンは {軽|かる}くて {書|か}きやすいです。'
        }
      ]
    },
    {
      pattern: 'V-ます にくい',
      items: [
        {
          prompt: {
            vi: 'Cái kéo này khó dùng.',
            en: 'These scissors are hard to use.'
          },
          ja: 'この はさみは {使|つか}いにくいです。'
        },
        {
          prompt: {
            vi: 'Cốc này khó vỡ nên an toàn.',
            en: "This glass doesn't break easily, so it's safe."
          },
          ja: 'この コップは {割|わ}れにくくて、{安|あん}{全|ぜん}です。'
        }
      ]
    },
    {
      pattern: 'N を Adj く/に します',
      items: [
        {
          prompt: {
            vi: 'Tôi bật điều hòa cho phòng dễ chịu.',
            en: 'I made the room comfortable with the air conditioner.'
          },
          ja: 'エアコンで {部|へ}{屋|や}を {快|かい}{適|てき}に しました。'
        },
        {
          prompt: {
            vi: 'Hãy vặn nhỏ tiếng ti vi.',
            en: 'Please turn down the sound on the TV.'
          },
          ja: 'テレビの {音|おと}を {小|ちい}さく して ください。'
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
          ja: '{部|へ}{屋|や}は シングルに します。'
        },
        {
          prompt: {
            vi: 'Vậy thì họp vào thứ sáu nhé.',
            en: "Then let's make the meeting Friday."
          },
          ja: 'じゃ、{会|かい}{議|ぎ}は {金|きん}{曜|よう}{日|び}に しましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Chị muốn làm gì?',
        en: 'What would you like to have done? (hairdresser to a customer)'
      },
      ja: 'どう なさいますか。'
    },
    {
      prompt: {
        vi: 'Cắt tóc.',
        en: 'A haircut, please.'
      },
      ja: 'カットをお{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Xin gội đầu giúp.',
        en: 'A shampoo, please.'
      },
      ja: 'シャンプーを お{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Chị muốn cắt như thế nào?',
        en: 'How would you like it cut? (hairdresser to a customer)'
      },
      ja: 'どういう ふうに なさいますか。'
    },
    {
      prompt: {
        vi: 'Xin cắt ngắn.',
        en: 'Please make it short. (use ショート)'
      },
      ja: 'ショートに してください。'
    },
    {
      prompt: {
        vi: 'Xin cắt như tấm ảnh này.',
        en: 'Please make it like this photo.'
      },
      ja: 'この {写|しゃ}{真|しん}みたいに して ください。'
    },
    {
      prompt: {
        vi: 'Như thế này được chưa ạ?',
        en: 'Is this all right? (very polite)'
      },
      ja: 'これで よろしいでしょうか。'
    },
    {
      prompt: {
        vi: 'Xong rồi ạ, cảm ơn chị.',
        en: 'All done. Thank you. (staff to a customer)'
      },
      ja: '［どうも］ お{疲|つか}れさまでした。'
    }
  ]
};
