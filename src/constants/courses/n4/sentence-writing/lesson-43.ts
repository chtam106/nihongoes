import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson43SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ます そうです / Adj そうです',
      items: [
        {
          prompt: {
            vi: 'Xăng có vẻ sắp hết rồi đấy.',
            en: "It looks like we're about to run out of gasoline."
          },
          ja: 'ガソリンがなくなりそうですよ。'
        },
        {
          prompt: {
            vi: 'Ồ, cái bánh này trông ngon quá.',
            en: 'Wow, this cake looks delicious!'
          },
          ja: 'わあ、このケーキ、おいしそうですね。'
        }
      ]
    },
    {
      pattern: 'V-て {来|き}ます',
      items: [
        {
          prompt: {
            vi: 'Tôi ra tiệm hoa mua hoa hồng rồi về ngay.',
            en: "I'll go buy some roses at the flower shop and come back."
          },
          ja: '{花|はな}{屋|や}でばらを{買|か}って{来|き}ます。'
        },
        {
          prompt: {
            vi: 'Tiếng gì vậy nhỉ? Để tôi đi xem một chút.',
            en: "I wonder what that sound is. I'll go take a quick look."
          },
          ja: '{何|なん}の{音|おと}でしょう。ちょっと{見|み}て{来|き}ます。'
        }
      ]
    },
    {
      pattern: 'V-て くれませんか',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị giới thiệu cho tôi một giáo viên tiếng Nhật được không?',
            en: 'Could you introduce me to a Japanese language teacher?'
          },
          ja: '{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}を{紹|しょう}{介|かい}してくれませんか？'
        },
        {
          prompt: {
            vi: 'Trên đường về mua giúp tôi hộp sữa được không?',
            en: 'Could you buy me some milk on your way home?'
          },
          ja: '{帰|かえ}りに{牛|ぎゅう}{乳|にゅう}を{買|か}って{来|き}てくれませんか？'
        }
      ]
    }
  ],
  phrases: []
};
