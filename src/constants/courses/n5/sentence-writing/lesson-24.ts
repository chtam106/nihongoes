import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson24SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      items: [
        {
          prompt: {
            vi: 'Mẹ đã cho tôi cơm hộp.',
            en: 'My mother gave me a boxed lunch.'
          },
          ja: '{母|はは}が{私|わたし}に{弁|べん}{当|とう}をくれました。'
        },
        {
          prompt: {
            vi: 'Chị Sato đã cho em gái tôi bánh kẹo.',
            en: 'Ms. Sato gave my younger sister sweets.'
          },
          ja: '{佐|さ}{藤|とう}さんが{妹|いもうと}にお{菓|か}{子|し}をくれました。'
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      items: [
        {
          prompt: {
            vi: 'Tôi sẽ đưa chị Yuki ra ga. (dùng 送ります, ～てあげます)',
            en: 'I will take Yuki to the station. (use 送ります, あげます)'
          },
          ja: '{私|わたし}はユキさんを{駅|えき}まで{送|おく}ってあげます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ pha cà phê cho ông.',
            en: 'I will make coffee for Grandpa.'
          },
          ja: '{私|わたし}はおじいちゃんにコーヒーをいれてあげます。'
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      items: [
        {
          prompt: {
            vi: 'Tôi đã nhờ anh Tanaka giới thiệu chị Maria. (dùng ～てもらいました)',
            en: 'I had Mr. Tanaka introduce Maria to me. (use もらいました)'
          },
          ja: '{私|わたし}は{田|た}{中|なか}さんにマリアさんを{紹|しょう}{介|かい}してもらいました。'
        },
        {
          prompt: {
            vi: 'Tôi đã được bạn bè giúp chuyển nhà. (dùng ～てもらいました)',
            en: 'I had my friends help me move. (use もらいました)'
          },
          ja: '{友|とも}{達|だち}に{引|ひ}っ{越|こ}しを{手|て}{伝|つだ}ってもらいました。'
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      items: [
        {
          prompt: {
            vi: 'Bà sẽ mua bánh kẹo cho tôi.',
            en: 'Grandma will buy sweets for me.'
          },
          ja: 'おばあちゃんがお{菓|か}{子|し}を{買|か}ってくれます。'
        },
        {
          prompt: {
            vi: 'Bố đã dẫn con tôi đi công viên giúp tôi.',
            en: 'My father took my child to the park for me.'
          },
          ja: '{父|ちち}が{子|こ}どもを{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれました。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 が V',
      items: [
        {
          prompt: {
            vi: 'Chiếc đồng hồ này là bố tôi tặng. (dùng くれました)',
            en: 'My father gave me this watch. (make the watch the topic)'
          },
          ja: 'この{時|と}{計|けい}は{父|ちち}がくれました。'
        },
        {
          prompt: {
            vi: 'Từ này chị Sato đã giải thích cho tôi. (dùng ～てくれました)',
            en: 'Ms. Sato explained this word to me. (make the word the topic; use くれました)'
          },
          ja: 'この{言|こと}{葉|ば}は{佐|さ}{藤|とう}さんが{説|せつ}{明|めい}してくれました。'
        }
      ]
    }
  ],
  phrases: []
};
