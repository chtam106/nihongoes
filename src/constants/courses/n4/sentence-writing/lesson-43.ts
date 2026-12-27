import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson43SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ます そうです / Adj そうです',
      items: [
        {
          prompt: {
            vi: 'Xăng sắp hết rồi, ghé cây xăng đi.',
            en: "It looks like we're about to run out of gasoline, so let's stop by a gas station."
          },
          ja: 'ガソリンが なくなりそうですから、スタンドに {寄|よ}りましょう。'
        },
        {
          prompt: {
            vi: 'Ồ, cái bánh này trông ngon quá.',
            en: 'Wow, this cake looks delicious!'
          },
          ja: 'わあ、この ケーキ、おいしそうですね。'
        }
      ]
    },
    {
      pattern: 'V-te {来|き}ます',

      items: [
        {
          prompt: {
            vi: 'Tôi ra tiệm hoa mua hoa hồng rồi về ngay.',
            en: "I'll go buy some roses at the flower shop and come back."
          },
          ja: '{花|はな}{屋|や}で ばらを {買|か}って {来|き}ます。'
        },
        {
          prompt: {
            vi: 'Tiếng gì vậy nhỉ? Để tôi đi xem một chút.',
            en: "I wonder what that sound is. I'll go take a quick look."
          },
          ja: '{何|なん}の {音|おと}でしょう。ちょっと {見|み}て {来|き}ます。'
        }
      ]
    },
    {
      pattern: 'V-te くれませんか',
      items: [
        {
          prompt: {
            vi: 'Anh giới thiệu cho tôi một giáo viên tiếng Nhật được không?',
            en: 'Could you introduce me to a Japanese language teacher?'
          },
          ja: '{日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}を {紹|しょう}{介|かい}して くれませんか。'
        },
        {
          prompt: {
            vi: 'Trên đường về mua giúp tôi hộp sữa được không?',
            en: 'Could you buy me some milk on your way home?'
          },
          ja: '{帰|かえ}りに {牛|ぎゅう}{乳|にゅう}を {買|か}って {来|き}て くれませんか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Trời có vẻ sắp mưa đến nơi rồi.',
        en: "It looks like it's going to rain at any moment."
      },
      ja: '{今|いま}にも {雨|あめ}が {降|ふ}りそうです。'
    },
    {
      prompt: {
        vi: 'Tôi đi mua vé một chút.',
        en: "I'm just going to buy a ticket. I'll be right back."
      },
      ja: 'ちょっと {切|きっ}{符|ぷ}を {買|か}って {来|き}ます。'
    }
  ]
};
