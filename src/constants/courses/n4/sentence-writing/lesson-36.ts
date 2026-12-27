import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson36SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-dict ように',
      items: [
        {
          prompt: {
            vi: 'Tôi cố gắng tiết kiệm tiền hàng tháng.',
            en: 'I try to save money every month.'
          },
          ja: '{毎|まい}{月|つき} {貯|ちょ}{金|きん}する ように しています。'
        },
        {
          prompt: {
            vi: 'Tôi cho thức ăn vào tủ lạnh để không bị thiu.',
            en: "I put food in the refrigerator so that it doesn't go bad."
          },
          ja: '{食|た}べ{物|もの}が {腐|くさ}らない ように {冷|れい}{蔵|ぞう}{庫|こ}に {入|い}れます。'
        }
      ]
    },
    {
      pattern: 'V-dict / ない ようになりました',
      items: [
        {
          prompt: {
            vi: 'Cuối cùng tôi cũng đọc được báo tiếng Nhật.',
            en: 'I can finally read Japanese newspapers.'
          },
          ja: 'やっと {日|に}{本|ほん}{語|ご}の {新|しん}{聞|ぶん}が {読|よ}める ようになりました。'
        },
        {
          prompt: {
            vi: 'Con tôi đã chịu ăn rau rồi.',
            en: 'My child has started eating vegetables.'
          },
          ja: '{子|こ}どもが {野|や}{菜|さい}を {食|た}べる ようになりました。'
        }
      ]
    },
    {
      pattern: 'V-dict / ない ように (request)',
      items: [
        {
          prompt: {
            vi: 'Hãy cố gắng đừng đến họp muộn.',
            en: 'Please try not to be late for the meeting.'
          },
          ja: '{会|かい}{議|ぎ}には {遅|おく}れない ように して ください。'
        },
        {
          prompt: {
            vi: 'Ngày mai hãy đến trước 8 giờ nhé.',
            en: "Please make sure to come by eight o'clock tomorrow."
          },
          ja: 'あしたは ８{時|じ}までに {来|く}る ように して ください。'
        }
      ]
    },
    {
      pattern: 'na-adj / N + だから',
      items: [
        {
          prompt: {
            vi: 'Hôm nay rảnh nên đi xem phim đi.',
            en: "I'm free today, so let's go see a movie or something. (casual)"
          },
          ja: '{今日|きょう}は {暇|ひま}だから、{映|えい}{画|が}でも {見|み}に {行|い}こう。'
        },
        {
          prompt: {
            vi: 'Mai trời mưa nên nhớ mang ô.',
            en: "It'll be rainy tomorrow, so please take an umbrella with you. (use 雨だ)"
          },
          ja: 'あしたは {雨|あめ}だから、{傘|かさ}を {持|も}って {行|い}って ください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Quý khách hôm nay có làm điều gì đặc biệt không?',
        en: 'Are you doing anything special today? (respectful, to a guest)'
      },
      ja: 'お{客|きゃく}{様|さま}、{今日|きょう}は {特|とく}{別|べつ}な ことを していらっしゃいますか。'
    },
    {
      prompt: {
        vi: 'Tôi cố gắng vận động mỗi ngày.',
        en: 'I make an effort to exercise every day.'
      },
      ja: '{毎|まい}{日|にち} {運|うん}{動|どう}する ように しています。'
    }
  ]
};
