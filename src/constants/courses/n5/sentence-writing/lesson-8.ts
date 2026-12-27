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
            vi: 'Kí túc xá thì yên tĩnh.',
            en: 'The dormitory is quiet.'
          },
          ja: '{寮|りょう}は{静|しず}かです。'
        },
        {
          prompt: {
            vi: 'Thị trấn này náo nhiệt.',
            en: 'This town is lively.'
          },
          ja: 'この{町|まち}はにぎやかです。'
        },
        {
          prompt: {
            vi: 'Anh Yamada tốt bụng.',
            en: 'Mr. Yamada is kind.'
          },
          ja: '{山|やま}{田|だ}さんは{親|しん}{切|せつ}です。'
        },
        {
          prompt: {
            vi: 'Bé Yuki khỏe mạnh.',
            en: 'Yuki is healthy. (a little girl, use ちゃん)'
          },
          ja: 'ゆきちゃんは{元|げん}{気|き}です。'
        },
        {
          prompt: {
            vi: 'Hôm nay tôi rảnh. (chủ đề là "hôm nay", không dùng 私は)',
            en: 'I\'m free today. (the topic is "today", do not use 私は)'
          },
          ja: '{今日|きょう}は{暇|ひま}です。'
        },
        {
          prompt: {
            vi: 'Nước này lạnh.',
            en: 'This water is cold.'
          },
          ja: 'この{水|みず}は{冷|つめ}たいです。'
        },
        {
          prompt: {
            vi: 'Quyển sách này dễ.',
            en: 'This book is easy.'
          },
          ja: 'この{本|ほん}は{易|やさ}しいです。'
        },
        {
          prompt: {
            vi: 'Cái túi kia rẻ.',
            en: 'That bag over there is cheap.'
          },
          ja: 'あのかばんは{安|やす}いです。'
        },
        {
          prompt: {
            vi: 'Nhà hàng này nổi tiếng.',
            en: 'This restaurant is famous.'
          },
          ja: 'このレストランは{有|ゆう}{名|めい}です。'
        },
        {
          prompt: {
            vi: 'Kí túc xá thì mới. Lại yên tĩnh nữa. (dùng そして)',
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
            vi: 'Đó là cái túi đẹp. (dùng すてき)',
            en: 'That is a lovely bag. (use それ, すてき)'
          },
          ja: 'それはすてきなかばんです。'
        },
        {
          prompt: {
            vi: 'Kia là ngọn núi lớn.',
            en: 'That over there is a big mountain.'
          },
          ja: 'あれは{大|おお}きい{山|やま}です。'
        },
        {
          prompt: {
            vi: 'Chỗ này là một thị trấn nhỏ.',
            en: 'This place is a small town. (use ここ)'
          },
          ja: 'ここは{小|ちい}さい{町|まち}です。'
        },
        {
          prompt: {
            vi: 'Đó là cái túi đen.',
            en: 'That is a black bag. (use それ)'
          },
          ja: 'それは{黒|くろ}いかばんです。'
        },
        {
          prompt: {
            vi: 'Đây là bông hoa đỏ.',
            en: 'This is a red flower.'
          },
          ja: 'これは{赤|あか}い{花|はな}です。'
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
            vi: 'Cái máy ảnh này cũ nhưng tốt.',
            en: 'This camera is old, but good.'
          },
          ja: 'このカメラは{古|ふる}いですが、{良|い}いです。'
        },
        {
          prompt: {
            vi: 'Tiếng Nhật khó nhưng thú vị.',
            en: 'Japanese is difficult, but interesting.'
          },
          ja: '{日|に}{本|ほん}{語|ご}は{難|むずか}しいですが、おもしろいです。'
        },
        {
          prompt: {
            vi: 'Cái túi này mới nhưng không to.',
            en: 'This bag is new, but it is not big.'
          },
          ja: 'このかばんは{新|あたら}しいですが、{大|おお}きくないです。'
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
            vi: 'Mùa đông ở Hokkaido rất lạnh.',
            en: 'Winter in Hokkaido is very cold.'
          },
          ja: '{北|ほっ}{海|かい}{道|どう}の{冬|ふゆ}はとても{寒|さむ}いです。'
        },
        {
          prompt: {
            vi: 'Bộ phim này rất nổi tiếng.',
            en: 'This movie is very famous.'
          },
          ja: 'この{映|えい}{画|が}はとても{有|ゆう}{名|めい}です。'
        },
        {
          prompt: {
            vi: 'Thị trấn này không náo nhiệt lắm.',
            en: 'This town is not very lively.'
          },
          ja: 'この{町|まち}はあまりにぎやかじゃありません。'
        },
        {
          prompt: {
            vi: 'Quyển sách này không khó lắm.',
            en: 'This book is not very difficult.'
          },
          ja: 'この{本|ほん}はあまり{難|むずか}しくないです。'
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
            vi: 'Đồ ăn Nhật thế nào? ...Rất ngon.',
            en: 'How is Japanese food? ...It is very delicious.'
          },
          ja: '{日|に}{本|ほん}の{食|た}べ{物|もの}はどうですか？……とてもおいしいです。'
        },
        {
          prompt: {
            vi: 'Nhà hàng kia thế nào?',
            en: 'How is that restaurant over there?'
          },
          ja: 'あのレストランはどうですか？'
        },
        {
          prompt: {
            vi: 'Công việc thế nào? (hỏi người khác, dùng お仕事) ...Bận nhưng vui.',
            en: 'How is your work? (asking someone else, use お仕事) ...It is busy, but fun.'
          },
          ja: 'お{仕|し}{事|ごと}はどうですか？……{忙|いそが}しいですが、{楽|たの}しいです。'
        },
        {
          prompt: {
            vi: 'Phòng mới thế nào?',
            en: 'How is the new room?'
          },
          ja: '{新|あたら}しい{部|へ}{屋|や}はどうですか？'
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
            vi: 'Núi kia là ngọn núi như thế nào?',
            en: 'What kind of mountain is that mountain over there?'
          },
          ja: 'あの{山|やま}はどんな{山|やま}ですか？'
        },
        {
          prompt: {
            vi: 'Đây là món ăn như thế nào?',
            en: 'What kind of food is this?'
          },
          ja: 'これはどんな{食|た}べ{物|もの}ですか？'
        },
        {
          prompt: {
            vi: 'Chỗ này là nơi như thế nào?',
            en: 'What kind of place is this? (use ここ)'
          },
          ja: 'ここはどんな{所|ところ}ですか？'
        },
        {
          prompt: {
            vi: 'Núi Phú Sĩ là ngọn núi như thế nào? ...Là ngọn núi rất cao.',
            en: 'What kind of mountain is Mt. Fuji? ...It is a very high mountain.'
          },
          ja: '{富|ふ}{士|じ}{山|さん}はどんな{山|やま}ですか？……とても{高|たか}い{山|やま}です。'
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
        vi: 'Để tôi xem nào... (được hỏi, đang nghĩ câu trả lời)',
        en: 'Let me see... (you were asked something and are thinking of an answer)'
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
        vi: 'Đủ rồi ạ. (từ chối khi được mời thêm, không kèm いいえ)',
        en: "I'm fine, thank you. (declining when offered more, without いいえ)"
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
