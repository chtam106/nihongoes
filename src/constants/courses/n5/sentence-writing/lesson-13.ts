import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson13SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N が {欲|ほ}しい',

      items: [
        {
          prompt: {
            vi: 'Tôi muốn có một căn phòng rộng.',
            en: 'I want a big room. (use 広い)'
          },
          ja: '{広|ひろ}い{部|へ}{屋|や}が{欲|ほ}しいです。'
        },
        {
          prompt: {
            vi: 'Anh có muốn một chiếc xe mới không? ...Không, tôi không muốn.',
            en: "Do you want a new car? ...No, I don't."
          },
          ja: '{新|あたら}しい{車|くるま}が{欲|ほ}しいですか？……いいえ、{欲|ほ}しくないです。'
        }
      ]
    },
    {
      pattern: 'V-stem + たい',
      items: [
        {
          prompt: {
            vi: 'Nóng quá nhỉ. Tôi muốn bơi ở biển.',
            en: "It's hot, isn't it? I want to swim in the sea."
          },
          ja: '{暑|あつ}いですね。{海|うみ}で{泳|およ}ぎたいです。'
        },
        {
          prompt: {
            vi: 'Tôi mệt rồi. Tôi không muốn làm gì cả.',
            en: "I'm tired. I don't want to do anything."
          },
          ja: '{疲|つか}れました。{何|なに}もしたくないです。'
        }
      ]
    },
    {
      pattern: 'Place へ V / N に {行|い}きます',

      items: [
        {
          prompt: {
            vi: 'Tôi ra sông câu cá.',
            en: "I'm going to the river to fish."
          },
          ja: '{川|かわ}へ{釣|つ}りに{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tôi ra sân bay đón bạn tôi.',
            en: "I'm going to the airport to pick up a friend."
          },
          ja: '{空|くう}{港|こう}へ{友|とも}{達|だち}を{迎|むか}えに{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'どこか / {何|なに}か',

      items: [
        {
          prompt: {
            vi: 'Cùng đi đâu đó với tôi không?',
            en: 'Would you like to go somewhere with me? (use いっしょに)'
          },
          ja: 'いっしょにどこか{行|い}きませんか？'
        },
        {
          prompt: {
            vi: 'Tôi muốn ăn gì đó.',
            en: 'I want to eat something.'
          },
          ja: '{何|なに}か{食|た}べたいです。'
        }
      ]
    },
    {
      pattern: 'ご～',
      items: [
        {
          prompt: {
            vi: 'Gia đình anh/chị có mấy người ạ?',
            en: 'How many people are in your family? (polite)'
          },
          ja: 'ご{家|か}{族|ぞく}は{何|なん}{人|にん}ですか？'
        },
        {
          prompt: {
            vi: 'Chồng chị có khỏe không ạ?',
            en: 'How is your husband? (polite)'
          },
          ja: 'ご{主|しゅ}{人|じん}はお{元|げん}{気|き}ですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi khát nước rồi.',
        en: "I'm thirsty. (right now)"
      },
      ja: 'のどが{渇|かわ}きました。'
    },
    {
      prompt: {
        vi: 'Tôi đói bụng rồi.',
        en: "I'm hungry. (right now)"
      },
      ja: 'おなかがすきました。'
    },
    {
      prompt: {
        vi: 'Vậy đi. (đồng ý với lời đề nghị)',
        en: "Let's do that. (agreeing to a suggestion)"
      },
      ja: 'そうしましょう。'
    },
    {
      prompt: {
        vi: 'Anh/Chị dùng món gì ạ?',
        en: 'What would you like to order? (said by staff)'
      },
      ja: 'ご{注|ちゅう}{文|もん}は？'
    },
    {
      prompt: {
        vi: 'suất ăn (cơm, món chính, canh)',
        en: 'set meal (rice, main dish, soup)'
      },
      ja: '{定|てい}{食|しょく}'
    },
    {
      prompt: {
        vi: 'bát cơm phủ thịt bò',
        en: 'beef bowl (rice topped with beef)'
      },
      ja: '{牛|ぎゅう}どん'
    },
    {
      prompt: {
        vi: 'Xin vui lòng đợi một chút.',
        en: 'Please wait a moment. (very polite, said by staff)'
      },
      ja: '{少|しょう}{々|しょう}お{待|ま}ちください。'
    },
    {
      prompt: {
        vi: 'Hết 1.680 yên ạ. (nhân viên nói với khách)',
        en: 'That will be 1,680 yen. (said by staff to a customer)'
      },
      ja: '{１,６８０|せんろっぴゃくはちじゅう}{円|えん}でございます。'
    },
    {
      prompt: {
        vi: 'riêng ra, tính riêng từng người',
        en: 'separately, each person paying for their own'
      },
      ja: '{別|べつ}{々|べつ}に'
    }
  ]
};
