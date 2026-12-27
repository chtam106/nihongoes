import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson8SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N は い-adj / な-adj です',
      items: [
        {
          prompt: {
            vi: 'Anh Alex đẹp trai.',
            en: 'Alex is handsome.'
          },
          ja: 'アレックスさんはハンサムです。'
        },
        {
          prompt: {
            vi: 'Ký túc xá thì mới. Lại yên tĩnh nữa. (dùng そして)',
            en: 'The dormitory is new. And it is quiet. (use そして)'
          },
          ja: '{寮|りょう}は{新|あたら}しいです。そして、{静|しず}かです。'
        }
      ]
    },
    {
      pattern: 'い-adj N / な-adj[な] N',
      items: [
        {
          prompt: {
            vi: 'Kyoto là một thành phố đẹp. (dùng きれい)',
            en: 'Kyoto is a beautiful city. (use きれい)'
          },
          ja: '{京|きょう}{都|と}はきれいな{町|まち}です。'
        },
        {
          prompt: {
            vi: 'Kia là ngọn núi lớn.',
            en: 'That over there is a big mountain.'
          },
          ja: 'あれは{大|おお}きい{山|やま}です。'
        }
      ]
    },
    {
      pattern: 'A が、 B',
      items: [
        {
          prompt: {
            vi: 'Đồ ăn của quán này ngon nhưng đắt.',
            en: 'The food at this place is delicious, but expensive. (use 店)'
          },
          ja: 'この{店|みせ}の{食|た}べ{物|もの}はおいしいですが、{高|たか}いです。'
        },
        {
          prompt: {
            vi: 'Quyển sách này dễ nhưng không thú vị.',
            en: 'This book is easy, but it is not interesting.'
          },
          ja: 'この{本|ほん}は{易|やさ}しいですが、おもしろくないです。'
        }
      ]
    },
    {
      pattern: 'とても / あまり',
      items: [
        {
          prompt: {
            vi: 'Hôm nay rất nóng.',
            en: 'It is very hot today.'
          },
          ja: '{今日|きょう}はとても{暑|あつ}いです。'
        },
        {
          prompt: {
            vi: 'Thị trấn này không náo nhiệt lắm.',
            en: 'This town is not very lively.'
          },
          ja: 'この{町|まち}はあまりにぎやかじゃありません。'
        }
      ]
    },
    {
      pattern: 'N は どう ですか',
      items: [
        {
          prompt: {
            vi: 'Cuộc sống ở Osaka thế nào?',
            en: 'How is life in Osaka?'
          },
          ja: '{大|おお}{阪|さか}の{生|せい}{活|かつ}はどうですか？'
        },
        {
          prompt: {
            vi: 'Công việc thế nào? (hỏi người khác, dùng お仕事) ...Bận nhưng vui.',
            en: 'How is your work? (asking someone else, use お仕事) ...It is busy, but fun.'
          },
          ja: 'お{仕|し}{事|ごと}はどうですか？……{忙|いそが}しいですが、{楽|たの}しいです。'
        }
      ]
    },
    {
      pattern: 'N1 は どんな N2 ですか',
      items: [
        {
          prompt: {
            vi: 'Nara là thành phố như thế nào? ...Là một thành phố cổ.',
            en: 'What kind of city is Nara? ...It is an old city.'
          },
          ja: '{奈|な}{良|ら}はどんな{町|まち}ですか？……{古|ふる}い{町|まち}です。'
        },
        {
          prompt: {
            vi: 'Đây là món ăn như thế nào?',
            en: 'What kind of food is this? (use どんな)'
          },
          ja: 'これはどんな{食|た}べ{物|もの}ですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/Chị có khỏe không?',
        en: 'How are you?'
      },
      ja: 'お{元|げん}{気|き}ですか？'
    },
    {
      prompt: {
        vi: 'Ừm... / Để tôi xem nào... (được hỏi, đang nghĩ câu trả lời)',
        en: 'Well... / Let me see... (you were asked something and are thinking of an answer)'
      },
      ja: 'そうですね。'
    },
    {
      prompt: {
        vi: 'Anh/Chị dùng thêm một chén/ly nữa nhé?',
        en: 'Would you like another cup/glass?'
      },
      ja: 'もう{一|いっ}{杯|ぱい}いかがですか？'
    },
    {
      prompt: {
        vi: 'Tôi đủ rồi ạ. (từ chối khi được mời ăn uống, không kèm いいえ)',
        en: "I'm fine, thank you. (declining food or drink, without いいえ)"
      },
      ja: 'けっこうです。'
    },
    {
      prompt: {
        vi: 'Đã 10 giờ rồi nhỉ.',
        en: "It's already 10 o'clock, isn't it?"
      },
      ja: 'もう{１０|じゅう}{時|じ}ですね。'
    },
    {
      prompt: {
        vi: 'Cũng đến lúc tôi phải xin phép về rồi ạ.',
        en: 'I should be going now.'
      },
      ja: 'そろそろ{失|しつ}{礼|れい}します。'
    },
    {
      prompt: {
        vi: 'Không có gì. / Không sao cả. (đáp lời cảm ơn, dùng từ vốn nghĩa là "không")',
        en: 'You\'re welcome. / Not at all. (reply to thanks, use the word that normally means "no")'
      },
      ja: 'いいえ。'
    },
    {
      prompt: {
        vi: 'Lần sau anh/chị lại đến chơi nhé.',
        en: 'Please come again.'
      },
      ja: 'またいらっしゃってください。'
    }
  ]
};
