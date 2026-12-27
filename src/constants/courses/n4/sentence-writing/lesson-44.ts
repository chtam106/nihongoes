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
            vi: 'Cười nhiều quá đến đau cả bụng.',
            en: 'I laughed too much, and my stomach started to hurt.'
          },
          ja: '{笑|わら}いすぎて、おなかが {痛|いた}く なりました。'
        },
        {
          prompt: {
            vi: 'Cuối tuần ngủ nhiều quá nên lại thấy mệt hơn.',
            en: 'I slept too much on the weekend and got tired instead.'
          },
          ja: '{週|しゅう}{末|まつ}に {寝|ね}すぎて、かえって {疲|つか}れました。'
        },
        {
          prompt: {
            vi: 'Cà phê này đặc quá, không uống được.',
            en: "This coffee is too strong, so I can't drink it."
          },
          ja: 'この コーヒーは {濃|こ}すぎて {飲|の}めません。'
        },
        {
          prompt: {
            vi: 'Món canh này hơi nhạt quá nhỉ.',
            en: "This soup is a little too bland, isn't it?"
          },
          ja: 'この スープは {少|すこ}し {薄|うす}すぎますね。'
        },
        {
          prompt: {
            vi: 'Quyển sách này dày quá, không vừa cặp.',
            en: "This book is too thick, so it doesn't fit in my bag."
          },
          ja: 'この {本|ほん}は {厚|あつ}すぎて、かばんに {入|はい}りません。'
        },
        {
          prompt: {
            vi: 'Phòng này chật quá, không kê được giường.',
            en: "This room is too small, so I can't put a bed in it. (use 狭い)"
          },
          ja: 'この {部|へ}{屋|や}は {狭|せま}すぎて、ベッドが {置|お}けません。'
        }
      ]
    },
    {
      pattern: 'V-ます やすい / V-ます にくい',
      items: [
        {
          prompt: {
            vi: 'Áo sơ mi này mỏng nên mau khô.',
            en: 'This shirt is thin and dries easily.'
          },
          ja: 'この シャツは {薄|うす}くて {乾|かわ}きやすいです。'
        },
        {
          prompt: {
            vi: 'Ngày mưa sàn dễ trơn, hãy cẩn thận.',
            en: 'On rainy days, the floor is easy to slip on, so please be careful.'
          },
          ja: '{雨|あめ}の {日|ひ}は {床|ゆか}が {滑|すべ}りやすいですから、{気|き}を つけて ください。'
        },
        {
          prompt: {
            vi: 'Ngã tư này dễ xảy ra tai nạn.',
            en: 'Accidents happen easily at this intersection.'
          },
          ja: 'この {交|こう}{差|さ}{点|てん}は {事|じ}{故|こ}が {起|お}きやすいです。'
        },
        {
          prompt: {
            vi: 'Cây bút này nhẹ nên dễ viết.',
            en: 'This pen is light and easy to write with.'
          },
          ja: 'この ペンは {軽|かる}くて {書|か}きやすいです。'
        },
        {
          prompt: {
            vi: 'Tấm bản đồ này chữ to nên dễ xem.',
            en: "The print on this map is large, so it's easy to see."
          },
          ja: 'この {地|ち}{図|ず}は {字|じ}が {大|おお}きくて {見|み}やすいです。'
        }
      ]
    },
    {
      pattern: 'V-ます にくい',
      items: [
        {
          prompt: {
            vi: 'Chiếc áo khoác này khó bị ướt khi mưa.',
            en: "This coat doesn't get wet easily in the rain."
          },
          ja: 'この コートは {雨|あめ}に ぬれにくいです。'
        },
        {
          prompt: {
            vi: 'Cái kéo này khó dùng.',
            en: 'These scissors are hard to use.'
          },
          ja: 'この はさみは {使|つか}いにくいです。'
        },
        {
          prompt: {
            vi: 'Tên người Nhật khó nhớ.',
            en: "Japanese people's names are hard to remember."
          },
          ja: '{日|に}{本|ほん}{人|じん}の {名|な}{前|まえ}は {覚|おぼ}えにくいです。'
        },
        {
          prompt: {
            vi: 'Cốc này khó vỡ nên an toàn.',
            en: "This glass doesn't break easily, so it's safe."
          },
          ja: 'この コップは {割|わ}れにくくて、{安|あん}{全|ぜん}です。'
        },
        {
          prompt: {
            vi: 'Đường này khó đi nên nguy hiểm.',
            en: "This road is hard to walk on, so it's dangerous."
          },
          ja: 'この {道|みち}は {歩|ある}きにくくて、{危|き}{険|けん}です。'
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
            vi: 'Tôi sẽ tăng lượng thức ăn lên gấp đôi.',
            en: "I'm going to double the amount of side dishes."
          },
          ja: 'おかずの {量|りょう}を ２{倍|ばい}に します。'
        },
        {
          prompt: {
            vi: 'Pha cà phê loãng hơn một chút giúp tôi.',
            en: 'Please make the coffee a little weaker.'
          },
          ja: 'コーヒーを もう {少|すこ}し {薄|うす}く して ください。'
        },
        {
          prompt: {
            vi: 'Hãy vặn nhỏ tiếng ti vi.',
            en: 'Please turn down the sound on the TV.'
          },
          ja: 'テレビの {音|おと}を {小|ちい}さく して ください。'
        },
        {
          prompt: {
            vi: 'Sắp có em bé nên chúng tôi đã làm cho căn phòng an toàn.',
            en: "We're having a baby, so we made the room safe."
          },
          ja: '{子|こ}どもが {生|う}まれるので、{部|へ}{屋|や}を {安|あん}{全|ぜん}に しました。'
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
            vi: 'Tôi chọn phòng đôi.',
            en: "I'll take a twin room."
          },
          ja: '{部|へ}{屋|や}は ツインに します。'
        },
        {
          prompt: {
            vi: 'Đồ uống thì tôi chọn cà phê.',
            en: "For my drink, I'll have coffee."
          },
          ja: '{飲|の}み{物|もの}は コーヒーに します。'
        },
        {
          prompt: {
            vi: 'Đám cưới sẽ tổ chức vào ngày tốt.',
            en: "We'll choose a lucky day for the wedding."
          },
          ja: '{結|けっ}{婚|こん}{式|しき}は {縁|えん}{起|ぎ}の いい {日|ひ}に します。'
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
