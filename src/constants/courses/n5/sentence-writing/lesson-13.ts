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
        },
        {
          prompt: {
            vi: 'Tôi muốn có một quyển sách mỹ thuật.',
            en: 'I want an art book.'
          },
          ja: '{美|び}{術|じゅつ}の{本|ほん}が{欲|ほ}しいです。'
        },
        {
          prompt: {
            vi: 'Anh muốn có gì?',
            en: 'What do you want?'
          },
          ja: '{何|なに}が{欲|ほ}しいですか？'
        },
        {
          prompt: {
            vi: 'Tôi muốn có một chiếc máy ảnh mới.',
            en: 'I want a new camera.'
          },
          ja: '{新|あたら}しいカメラが{欲|ほ}しいです。'
        }
      ]
    },
    {
      pattern: 'V-stem + たい',
      items: [
        {
          prompt: {
            vi: 'Tôi muốn chơi với con.',
            en: 'I want to play with my child.'
          },
          ja: '{子|こ}どもと{遊|あそ}びたいです。'
        },
        {
          prompt: {
            vi: 'Nóng quá nhỉ. Tôi muốn bơi ở biển.',
            en: "It's hot, isn't it? I want to swim in the sea."
          },
          ja: '{暑|あつ}いですね。{海|うみ}で{泳|およ}ぎたいです。'
        },
        {
          prompt: {
            vi: 'Tôi muốn gặp gia đình.',
            en: 'I want to see my family. (use 会います)'
          },
          ja: '{家|か}{族|ぞく}に{会|あ}いたいです。'
        },
        {
          prompt: {
            vi: 'Anh muốn kết hôn khi nào?',
            en: 'When do you want to get married?'
          },
          ja: 'いつ{結|けっ}{婚|こん}したいですか？'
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
            vi: 'Tôi ra bể bơi để bơi.',
            en: "I'm going to the pool to swim."
          },
          ja: 'プールへ{泳|およ}ぎに{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tôi ra sông câu cá.',
            en: "I'm going to the river to fish."
          },
          ja: '{川|かわ}へ{釣|つ}りに{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tôi đi Hokkaido trượt tuyết.',
            en: "I'm going to Hokkaido to ski."
          },
          ja: '{北|ほっ}{海|かい}{道|どう}へスキーに{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tôi ra sân bay đón bạn tôi.',
            en: "I'm going to the airport to pick up a friend."
          },
          ja: '{空|くう}{港|こう}へ{友|とも}{達|だち}を{迎|むか}えに{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Khoảng 3 giờ tôi ra công viên đi dạo.',
            en: "I'm going to the park for a walk at around 3 o'clock."
          },
          ja: '{３|さん}{時|じ}ごろ、{公|こう}{園|えん}へ{散|さん}{歩|ぽ}に{行|い}きます。'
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
        },
        {
          prompt: {
            vi: 'Sáng nay anh có ăn gì không?',
            en: 'Did you eat something this morning?'
          },
          ja: 'けさ{何|なに}か{食|た}べましたか？'
        },
        {
          prompt: {
            vi: 'Tôi muốn đi đâu đó.',
            en: 'I want to go somewhere.'
          },
          ja: 'どこか{行|い}きたいです。'
        },
        {
          prompt: {
            vi: 'Tôi muốn mua gì đó.',
            en: 'I want to buy something.'
          },
          ja: '{何|なに}か{買|か}いたいです。'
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
            vi: 'Gia đình anh/chị có khỏe không ạ?',
            en: 'How is your family? (polite)'
          },
          ja: 'ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？'
        },
        {
          prompt: {
            vi: 'Chồng chị có khỏe không ạ?',
            en: 'How is your husband? (polite)'
          },
          ja: 'ご{主|しゅ}{人|じん}はお{元|げん}{気|き}ですか？'
        },
        {
          prompt: {
            vi: 'Anh chị em của anh cũng là sinh viên ạ?',
            en: 'Are your brothers and sisters students too? (polite)'
          },
          ja: 'ご{兄|きょう}{弟|だい}も{学|がく}{生|せい}ですか？'
        },
        {
          prompt: {
            vi: 'Chồng chị là nhân viên công ty ạ?',
            en: 'Is your husband a company employee? (polite)'
          },
          ja: 'ご{主|しゅ}{人|じん}は{会|かい}{社|しゃ}{員|いん}ですか？'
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
