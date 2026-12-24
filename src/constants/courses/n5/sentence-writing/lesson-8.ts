import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson8SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N は い-adj / な-adj です',
      items: [
        {
          prompt: { vi: 'Anh Alex đẹp trai.' },
          ja: 'アレックスさんは ハンサムです。'
        },
        {
          prompt: { vi: 'Kí túc xá thì yên tĩnh.' },
          ja: '{寮|りょう}は {静|しず}かです。'
        },
        {
          prompt: { vi: 'Thị trấn này náo nhiệt.' },
          ja: 'この {町|まち}は にぎやかです。'
        },
        {
          prompt: { vi: 'Cô Yamada tốt bụng.' },
          ja: '{山|やま}{田|だ}さんは {親|しん}{切|せつ}です。'
        },
        {
          prompt: { vi: 'Bé Yuki khỏe khoắn.' },
          ja: 'ゆきちゃんは {元|げん}{気|き}です。'
        },
        {
          prompt: { vi: 'Hôm nay tôi rảnh.' },
          ja: '{今日|きょう}は {暇|ひま}です。'
        },
        {
          prompt: { vi: 'Nước này lạnh.' },
          ja: 'この {水|みず}は {冷|つめ}たいです。'
        },
        {
          prompt: { vi: 'Quyển sách này dễ.' },
          ja: 'この {本|ほん}は {易|やさ}しいです。'
        },
        {
          prompt: { vi: 'Cái túi kia rẻ.' },
          ja: 'あの かばんは {安|やす}いです。'
        },
        {
          prompt: { vi: 'Nhà hàng này nổi tiếng.' },
          ja: 'この レストランは {有|ゆう}{名|めい}です。'
        },
        {
          prompt: { vi: 'Kí túc xá thì mới. Và yên tĩnh.' },
          ja: '{寮|りょう}は {新|あたら}しいです。そして、{静|しず}かです。'
        }
      ]
    },
    {
      pattern: 'い-adj N / な-adj[な] N',
      items: [
        {
          prompt: { vi: 'Kyoto là một thành phố đẹp. (dùng きれい)' },
          ja: '{京|きょう}{都|と}は きれいな {町|まち}です。'
        },
        {
          prompt: { vi: 'Đó là cái túi đẹp. (dùng すてき)' },
          ja: 'それは すてきな かばんです。'
        },
        {
          prompt: { vi: 'Kia là ngọn núi lớn.' },
          ja: 'あれは {大|おお}きい {山|やま}です。'
        },
        {
          prompt: { vi: 'Chỗ này là một thị trấn nhỏ.' },
          ja: 'ここは {小|ちい}さい {町|まち}です。'
        },
        {
          prompt: { vi: 'Đó là cái túi đen.' },
          ja: 'それは {黒|くろ}い かばんです。'
        },
        {
          prompt: { vi: 'Đây là bông hoa đỏ.' },
          ja: 'これは {赤|あか}い {花|はな}です。'
        }
      ]
    },
    {
      pattern: 'A が、 B',
      items: [
        {
          prompt: { vi: 'Đồ ăn của quán này ngon nhưng đắt.' },
          ja: 'この {店|みせ}の {食|た}べ{物|もの}は おいしいですが、{高|たか}いです。'
        },
        {
          prompt: { vi: 'Cái máy ảnh này cũ nhưng tốt.' },
          ja: 'この カメラは {古|ふる}いですが、いいです。'
        },
        {
          prompt: { vi: 'Tiếng Nhật khó nhưng thú vị.' },
          ja: '{日|に}{本|ほん}{語|ご}は {難|むずか}しいですが、おもしろいです。'
        },
        {
          prompt: { vi: 'Cái túi này mới nhưng không to.' },
          ja: 'この かばんは {新|あたら}しいですが、{大|おお}きくないです。'
        },
        {
          prompt: { vi: 'Quyển sách này dễ nhưng không thú vị.' },
          ja: 'この {本|ほん}は {易|やさ}しいですが、おもしろくないです。'
        }
      ]
    },
    {
      pattern: 'とても / あまり',
      items: [
        {
          prompt: { vi: 'Hôm nay rất nóng.' },
          ja: '{今日|きょう}は とても {暑|あつ}いです。'
        },
        {
          prompt: { vi: 'Mùa đông ở Hokkaido rất lạnh.' },
          ja: '{北|ほっ}{海|かい}{道|どう}の {冬|ふゆ}は とても {寒|さむ}いです。'
        },
        {
          prompt: { vi: 'Bộ phim này rất nổi tiếng.' },
          ja: 'この {映|えい}{画|が}は とても {有|ゆう}{名|めい}です。'
        },
        {
          prompt: { vi: 'Thị trấn này không náo nhiệt lắm.' },
          ja: 'この {町|まち}は あまり にぎやかじゃ ありません。'
        },
        {
          prompt: { vi: 'Quyển sách này không khó lắm.' },
          ja: 'この {本|ほん}は あまり {難|むずか}しくないです。'
        }
      ]
    },
    {
      pattern: 'N は どう ですか',
      items: [
        {
          prompt: { vi: 'Cuộc sống ở Osaka thế nào?' },
          ja: '{大|おお}{阪|さか}の {生|せい}{活|かつ}は どうですか。'
        },
        {
          prompt: { vi: 'Đồ ăn Nhật thế nào? ...Rất ngon.' },
          ja: '{日|に}{本|ほん}の {食|た}べ{物|もの}は どうですか。……とても おいしいです。'
        },
        {
          prompt: { vi: 'Nhà hàng kia thế nào?' },
          ja: 'あの レストランは どうですか。'
        },
        {
          prompt: { vi: 'Công việc của anh thế nào? (dùng お仕事) ...Bận nhưng vui.' },
          ja: 'お{仕|し}{事|ごと}は どうですか。……{忙|いそが}しいですが、{楽|たの}しいです。'
        },
        {
          prompt: { vi: 'Phòng mới thế nào?' },
          ja: '{新|あたら}しい {部|へ}{屋|や}は どうですか。'
        }
      ]
    },
    {
      pattern: 'N1 は どんな N2 ですか',
      items: [
        {
          prompt: { vi: 'Nara là thành phố như thế nào? ...Là một thành phố cổ.' },
          ja: '{奈|な}{良|ら}は どんな {町|まち}ですか。……{古|ふる}い {町|まち}です。'
        },
        {
          prompt: { vi: 'Ngọn núi kia là ngọn núi như thế nào?' },
          ja: 'あの {山|やま}は どんな {山|やま}ですか。'
        },
        {
          prompt: { vi: 'Đây là món ăn như thế nào?' },
          ja: 'これは どんな {食|た}べ{物|もの}ですか。'
        },
        {
          prompt: { vi: 'Chỗ này là nơi như thế nào?' },
          ja: 'ここは どんな {所|ところ}ですか。'
        },
        {
          prompt: { vi: 'Núi Phú Sĩ là ngọn núi như thế nào? ...Là ngọn núi rất cao.' },
          ja: '{富|ふ}{士|じ}{山|さん}は どんな {山|やま}ですか。……とても {高|たか}い {山|やま}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Anh/Chị có khỏe không?' },
      ja: 'お{元|げん}{気|き}ですか。'
    },
    {
      prompt: { vi: 'Ừm... / Để tôi xem nào... (khi suy nghĩ câu trả lời)' },
      ja: 'そうですね。'
    },
    {
      prompt: { vi: 'Anh/Chị dùng thêm một chén/ly nữa nhé?' },
      ja: 'もう {一|いっ}{杯|ぱい} いかがですか。'
    },
    {
      prompt: { vi: 'Đủ rồi ạ. (từ chối khi được mời thêm)' },
      ja: 'けっこうです。'
    },
    {
      prompt: { vi: 'Đã 10 giờ rồi nhỉ.' },
      ja: 'もう 10{時|じ}ですね。'
    },
    {
      prompt: { vi: 'Cũng đến lúc tôi phải xin phép về rồi ạ.' },
      ja: 'そろそろ {失|しつ}{礼|れい}します。'
    },
    {
      prompt: { vi: 'Không có gì. / Không sao cả. (đáp lời cảm ơn, chỉ một từ)' },
      ja: 'いいえ。'
    },
    {
      prompt: { vi: 'Lần sau anh/chị lại đến chơi nhé.' },
      ja: 'また いらっしゃって ください。'
    }
  ]
};
