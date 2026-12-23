import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson8SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N は い-adj / な-adj です',
      items: [
        {
          prompt: { en: 'Alex is handsome.', vi: 'Anh Alex đẹp trai.' },
          ja: 'アレックスさんは ハンサムです。'
        },
        {
          prompt: { en: 'The dorm is quiet.', vi: 'Kí túc xá thì yên tĩnh.' },
          ja: '{寮|りょう}は {静|しず}かです。'
        },
        {
          prompt: { en: 'This town is lively.', vi: 'Thị trấn này náo nhiệt.' },
          ja: 'この {町|まち}は にぎやかです。'
        },
        {
          prompt: { en: 'Ms. Yamada is kind.', vi: 'Cô Yamada tốt bụng.' },
          ja: 'やまださんは {親|しん}{切|せつ}です。'
        },
        {
          prompt: { en: 'Yuki is energetic.', vi: 'Bé Yuki khỏe khoắn.' },
          ja: 'ゆきちゃんは {元|げん}{気|き}です。'
        },
        {
          prompt: { en: 'Today I am free.', vi: 'Hôm nay tôi rảnh.' },
          ja: 'きょうは {暇|ひま}です。'
        },
        {
          prompt: { en: 'This water is cold (to the touch).', vi: 'Nước này lạnh.' },
          ja: 'この {水|みず}は {冷|つめ}たいです。'
        },
        {
          prompt: { en: 'This book is easy.', vi: 'Quyển sách này dễ.' },
          ja: 'この {本|ほん}は {易|やさ}しいです。'
        },
        {
          prompt: { en: 'That bag is cheap.', vi: 'Cái túi kia rẻ.' },
          ja: 'あの かばんは {安|やす}いです。'
        },
        {
          prompt: { en: 'This restaurant is famous.', vi: 'Nhà hàng này nổi tiếng.' },
          ja: 'この レストランは {有|ゆう}{名|めい}です。'
        },
        {
          prompt: {
            en: 'The dorm is new. And it is quiet.',
            vi: 'Kí túc xá thì mới. Và yên tĩnh.'
          },
          ja: '{寮|りょう}は {新|あたら}しいです。そして、{静|しず}かです。'
        }
      ]
    },
    {
      pattern: 'い-adj N / な-adj[な] N',
      items: [
        {
          prompt: { en: 'Kyoto is a beautiful town.', vi: 'Kyoto là một thành phố đẹp.' },
          ja: '{京|きょう}{都|と}は きれいな {町|まち}です。'
        },
        {
          prompt: { en: 'That is a lovely bag.', vi: 'Đó là cái túi đẹp.' },
          ja: 'それは すてきな かばんです。'
        },
        {
          prompt: { en: 'That is a big mountain.', vi: 'Đó là ngọn núi lớn.' },
          ja: 'あれは {大|おお}きい {山|やま}です。'
        },
        {
          prompt: { en: 'This is a small town.', vi: 'Đây là thị trấn nhỏ.' },
          ja: 'ここは {小|ちい}さい {町|まち}です。'
        },
        {
          prompt: { en: 'That is a black bag.', vi: 'Đó là cái túi đen.' },
          ja: 'それは {黒|くろ}い かばんです。'
        },
        {
          prompt: { en: 'This is a red flower.', vi: 'Đây là bông hoa đỏ.' },
          ja: 'これは {赤|あか}い {花|はな}です。'
        }
      ]
    },
    {
      pattern: 'A が、 B',
      items: [
        {
          prompt: {
            en: 'The food is delicious, but expensive.',
            vi: 'Đồ ăn ngon nhưng đắt.'
          },
          ja: '{食|た}べ{物|もの}は おいしいですが、{高|たか}いです。'
        },
        {
          prompt: {
            en: 'The dorm is old, but convenient.',
            vi: 'Kí túc xá cũ nhưng tiện lợi.'
          },
          ja: '{寮|りょう}は {古|ふる}いですが、{便|べん}{利|り}です。'
        },
        {
          prompt: {
            en: 'Japanese is difficult, but interesting.',
            vi: 'Tiếng Nhật khó nhưng thú vị.'
          },
          ja: '{日|に}{本|ほん}{語|ご}は {難|むずか}しいですが、おもしろいです。'
        },
        {
          prompt: {
            en: 'The bag is new, but it is not large.',
            vi: 'Cái túi mới nhưng không to.'
          },
          ja: 'かばんは {新|あたら}しいですが、{大|おお}きくないです。'
        },
        {
          prompt: {
            en: 'This book is easy, but it is not interesting.',
            vi: 'Quyển sách này dễ nhưng không thú vị.'
          },
          ja: 'この {本|ほん}は {易|やさ}しいですが、おもしろくないです。'
        }
      ]
    },
    {
      pattern: 'とても / あまり',
      items: [
        {
          prompt: { en: 'Today is very hot.', vi: 'Hôm nay rất nóng.' },
          ja: 'きょうは とても {暑|あつ}いです。'
        },
        {
          prompt: { en: 'Winters in Hokkaido are very cold.', vi: 'Mùa đông ở Hokkaido rất lạnh.' },
          ja: '{北|ほっ}{海|かい}{道|どう}の {冬|ふゆ}は とても {寒|さむ}いです。'
        },
        {
          prompt: { en: 'This film is very famous.', vi: 'Bộ phim này rất nổi tiếng.' },
          ja: 'この {映|えい}{画|が}は とても {有|ゆう}{名|めい}です。'
        },
        {
          prompt: { en: 'This town is not very lively.', vi: 'Thị trấn này không náo nhiệt lắm.' },
          ja: 'この {町|まち}は あまり にぎやかじゃ ありません。'
        },
        {
          prompt: { en: 'This book is not very difficult.', vi: 'Quyển sách này không khó lắm.' },
          ja: 'この {本|ほん}は あまり {難|むずか}しくないです。'
        }
      ]
    },
    {
      pattern: 'N は どう ですか',
      items: [
        {
          prompt: { en: 'How is life in Osaka?', vi: 'Cuộc sống ở Osaka thế nào?' },
          ja: '{大|おお}{阪|さか}の {生|せい}{活|かつ}は どうですか。'
        },
        {
          prompt: {
            en: 'How do you find Japanese food? ...It is very good.',
            vi: 'Đồ ăn Nhật thấy thế nào? ...Rất ngon.'
          },
          ja: '{日|に}{本|ほん}の {食|た}べ{物|もの}は どうですか。……とても おいしいです。'
        },
        {
          prompt: { en: 'How is the restaurant?', vi: 'Nhà hàng thế nào?' },
          ja: 'レストランは どうですか。'
        },
        {
          prompt: {
            en: 'How is work? ...Busy, but fun.',
            vi: 'Công việc thế nào? ...Bận nhưng vui.'
          },
          ja: 'お{仕|し}{事|ごと}は どうですか。……{忙|いそが}しいですが、{楽|たの}しいです。'
        },
        {
          prompt: { en: 'How is the dorm?', vi: 'Kí túc xá thế nào?' },
          ja: '{寮|りょう}は どうですか。'
        }
      ]
    },
    {
      pattern: 'N1 は どんな N2 ですか',
      items: [
        {
          prompt: {
            en: 'What kind of town is Nara? ...It is an old town.',
            vi: 'Nara là thành phố như thế nào? ...Là một thành phố cổ.'
          },
          ja: '{奈|な}{良|ら}は どんな {町|まち}ですか。……{古|ふる}い {町|まち}です。'
        },
        {
          prompt: { en: 'What kind of mountain is that?', vi: 'Ngọn núi kia như thế nào?' },
          ja: 'あの {山|やま}は どんな {山|やま}ですか。'
        },
        {
          prompt: { en: 'What kind of food is this?', vi: 'Đồ ăn này như thế nào?' },
          ja: 'これは どんな {食|た}べ{物|もの}ですか。'
        },
        {
          prompt: { en: 'What kind of place is this?', vi: 'Chỗ này là nơi như thế nào?' },
          ja: 'ここは どんな {所|ところ}ですか。'
        },
        {
          prompt: {
            en: 'What kind of mountain is Mt. Fuji? ...It is a very tall mountain.',
            vi: 'Núi Phú Sĩ là ngọn núi như thế nào? ...Là ngọn núi rất cao.'
          },
          ja: '{富|ふ}{士|じ}{山|さん}は どんな {山|やま}ですか。……とても {高|たか}い {山|やま}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'How are you?', vi: 'Anh/Chị có khỏe không?' },
      ja: 'お{元|げん}{気|き}ですか。'
    },
    {
      prompt: {
        en: 'Let me see... / Well... (while thinking of an answer)',
        vi: 'Ừm... / Để tôi xem nào... (khi suy nghĩ câu trả lời)'
      },
      ja: 'そうですね。'
    },
    {
      prompt: {
        en: 'Would you like another cup/glass?',
        vi: 'Anh/Chị dùng thêm một chén/ly nữa nhé?'
      },
      ja: 'もう {一|いっ}{杯|ぱい} いかがですか。'
    },
    {
      prompt: { en: 'No thank you, I am fine.', vi: 'Không, đủ rồi ạ.' },
      ja: 'けっこうです。'
    },
    {
      prompt: {
        en: "It is already 9 o'clock, is it not?",
        vi: 'Đã 9 giờ rồi nhỉ.'
      },
      ja: 'もう 9{時|じ}ですね。'
    },
    {
      prompt: { en: 'I must be going now.', vi: 'Cũng đến lúc tôi phải xin phép về rồi ạ.' },
      ja: 'そろそろ {失|しつ}{礼|れい}します。'
    },
    {
      prompt: {
        en: 'Not at all. / You are welcome. (reply to thanks)',
        vi: 'Không có gì. / Không sao cả.'
      },
      ja: 'いいえ。'
    },
    {
      prompt: { en: 'Please come again.', vi: 'Lần sau anh/chị lại đến chơi nhé.' },
      ja: 'また いらっしゃって ください。'
    }
  ]
};
