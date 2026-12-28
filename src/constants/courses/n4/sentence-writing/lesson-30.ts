import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson30SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N1 に N2 が V-て あります',
      items: [
        {
          prompt: {
            vi: 'Trên tường lớp học có dán một tấm áp phích lớn.',
            en: 'A big poster has been put up on the classroom wall.'
          },
          ja: '{教|きょう}{室|しつ}の{壁|かべ}に{大|おお}きいポスターがはってあります。'
        },
        {
          prompt: {
            vi: 'Tờ thông báo được để ở góc quầy lễ tân.',
            en: 'The notice has been placed on the corner of the reception desk.'
          },
          ja: 'お{知|し}らせは{受|うけ}{付|つけ}の{隅|すみ}に{置|お}いてあります。'
        }
      ]
    },
    {
      pattern: 'V-て おきます',
      items: [
        {
          prompt: {
            vi: 'Dùng xong thì hãy để lại chỗ cũ.',
            en: "When you've finished using it, please put it back where it was."
          },
          ja: '{使|つか}ったら、{元|もと}の{所|ところ}に{戻|もど}しておいてください。'
        },
        {
          prompt: {
            vi: 'Trước chuyến du lịch, tôi sẽ đặt sẵn khách sạn.',
            en: "Before the trip, I'll reserve a hotel ahead of time."
          },
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、ホテルを{予|よ}{約|やく}しておきます。'
        }
      ]
    },
    {
      pattern: 'まだ ＋ affirmative',
      items: [
        {
          prompt: {
            vi: 'Bảng kế hoạch vẫn còn dán trên tường. (có người dán, dùng ～てあります)',
            en: 'The schedule is still up on the wall. (someone put it up)'
          },
          ja: '{予|よ}{定|てい}{表|ひょう}はまだ{壁|かべ}にはってあります。'
        },
        {
          prompt: {
            vi: 'Trời vẫn còn mưa.',
            en: "It's still raining."
          },
          ja: 'まだ{雨|あめ}が{降|ふ}っています。'
        }
      ]
    },
    {
      pattern: 'N とか、N とか',
      items: [
        {
          prompt: {
            vi: 'Trong phòng, tôi đã trưng mấy thứ như búp bê, hoa.',
            en: 'I displayed things like dolls and flowers in my room.'
          },
          ja: '{部|へ}{屋|や}に{人|にん}{形|ぎょう}とか{花|はな}とかを{飾|かざ}りました。'
        },
        {
          prompt: {
            vi: 'Về thể thao thì tôi thích mấy môn như bóng đá, quần vợt.',
            en: 'As for sports, I like things like soccer and tennis.'
          },
          ja: 'スポーツはサッカーとかテニスとかが{好|す}きです。'
        }
      ]
    },
    {
      pattern: 'Particle ＋ も',
      items: [
        {
          prompt: {
            vi: 'Ở lối vào nhà cũng có thùng rác.',
            en: 'There is a trash can in the entrance of the house too.'
          },
          ja: '{玄|げん}{関|かん}にもごみ{箱|ばこ}があります。'
        },
        {
          prompt: {
            vi: 'Sách hướng dẫn du lịch thì ở cửa hàng tiện lợi cũng có bán.',
            en: 'They sell guidebooks at convenience stores too.'
          },
          ja: 'ガイドブックはコンビニでも{売|う}っています。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi cũng phải chuẩn bị sẵn mới được. (cách nói tắt)',
        en: 'I have to get things ready too. (shortened expression)'
      },
      ja: '{私|わたし}も{準|じゅん}{備|び}しておかないと。'
    }
  ]
};
