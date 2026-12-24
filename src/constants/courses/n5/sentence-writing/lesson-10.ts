import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson10SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N が あります / います',
      items: [
        {
          prompt: { vi: 'Xin lỗi, gần đây có cửa hàng tiện lợi không? (dùng この近く, が)' },
          ja: 'すみません、この {近|ちか}くに コンビニが ありますか。'
        },
        {
          prompt: { vi: 'Chiều nay tôi có cuộc họp.' },
          ja: '{今日|きょう}の {午|ご}{後|ご} {会|かい}{議|ぎ}が あります。'
        },
        {
          prompt: { vi: 'Ồ, có con mèo kìa. Dễ thương nhỉ. (dùng よ)' },
          ja: 'あ、{猫|ねこ}が いますよ。かわいいですね。'
        },
        {
          prompt: { vi: 'Ở Trung Quốc có gấu trúc.' },
          ja: '{中|ちゅう}{国|ごく}に パンダが います。'
        },
        {
          prompt: { vi: 'Ở quầy tiếp tân có một người đàn ông và một người phụ nữ.' },
          ja: '{受|うけ}{付|つけ}に {男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が います。'
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      items: [
        {
          prompt: { vi: 'Ở công viên có cây.' },
          ja: '{公|こう}{園|えん}に {木|き}が あります。'
        },
        {
          prompt: { vi: 'Đằng kia có hòm thư.' },
          ja: 'あそこに ポストが あります。'
        },
        {
          prompt: { vi: 'Ở đây có máy ATM.' },
          ja: 'ここに ATMが あります。'
        },
        {
          prompt: { vi: 'Tòa nhà kia có quán cà phê.' },
          ja: 'あの ビルに {喫|きっ}{茶|さ}{店|てん}が あります。'
        },
        {
          prompt: { vi: 'Dưới bàn có con mèo. (dùng テーブル)' },
          ja: 'テーブルの {下|した}に {猫|ねこ}が います。'
        },
        {
          prompt: { vi: 'Ở cửa hàng có nhiều loại đồ. (dùng いろいろ, 物)' },
          ja: '{店|みせ}に いろいろな {物|もの}が あります。'
        }
      ]
    },
    {
      pattern: 'N は Place に あります / います',
      items: [
        {
          prompt: { vi: 'Tủ lạnh ở bếp. (dùng あります)' },
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}は {台|だい}{所|どころ}に あります。'
        },
        {
          prompt: { vi: 'Giường ở trong phòng. (dùng あります, không dùng 中)' },
          ja: 'ベッドは {部|へ}{屋|や}に あります。'
        },
        {
          prompt: { vi: 'Anh Alex ở công viên. (dùng います)' },
          ja: 'アレックスさんは {公|こう}{園|えん}に います。'
        },
        {
          prompt: { vi: 'Công tắc ở cạnh cửa. (dùng あります)' },
          ja: 'スイッチは ドアの {隣|となり}に あります。'
        },
        {
          prompt: { vi: 'Điểm đón taxi ở trước ga. (dùng あります)' },
          ja: 'タクシーの {乗|の}り{場|ば}は {駅|えき}の {前|まえ}に あります。'
        }
      ]
    },
    {
      pattern: 'N1 の N2 (position)',

      items: [
        {
          prompt: { vi: 'Sách ở trên kệ. (dùng あります)' },
          ja: '{本|ほん}は {棚|たな}の {上|うえ}に あります。'
        },
        {
          prompt: { vi: 'Hộp ở dưới bàn. (dùng テーブル, あります)' },
          ja: '{箱|はこ}は テーブルの {下|した}に あります。'
        },
        {
          prompt: { vi: 'Con chó ở trước cửa. (dùng います)' },
          ja: '{犬|いぬ}は ドアの {前|まえ}に います。'
        },
        {
          prompt: { vi: 'Con mèo ở sau tủ lạnh. (dùng います)' },
          ja: '{猫|ねこ}は {冷|れい}{蔵|ぞう}{庫|こ}の うしろに います。'
        },
        {
          prompt: { vi: 'Bưu điện ở bên trái. (dùng あります)' },
          ja: '{郵|ゆう}{便|びん}{局|きょく}は {左|ひだり}に あります。'
        },
        {
          prompt: { vi: 'Siêu thị ở trong tòa nhà. (dùng あります)' },
          ja: 'スーパーは ビルの {中|なか}に あります。'
        },
        {
          prompt: { vi: 'Quán cà phê ở cạnh công viên. (dùng あります)' },
          ja: '{喫|きっ}{茶|さ}{店|てん}は {公|こう}{園|えん}の {隣|となり}に あります。'
        },
        {
          prompt: { vi: 'Cửa hàng tiện lợi ở gần ga. (dùng あります)' },
          ja: 'コンビニは {駅|えき}の {近|ちか}くに あります。'
        },
        {
          prompt: { vi: 'Ngân hàng ở giữa bưu điện và công viên. (dùng あります)' },
          ja: '{銀|ぎん}{行|こう}は {郵|ゆう}{便|びん}{局|きょく}と {公|こう}{園|えん}の {間|あいだ}に あります。'
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      items: [
        {
          prompt: { vi: 'Có hiệu sách, hiệu hoa và vài cửa hàng khác. (dùng や, không dùng など)' },
          ja: '{本|ほん}{屋|や}や {花|はな}{屋|や}が あります。'
        },
        {
          prompt: { vi: 'Có những con vật như chó, mèo. (dùng など)' },
          ja: '{犬|いぬ}や {猫|ねこ}などが います。'
        },
        {
          prompt: { vi: 'Có những đồ như bàn, giường. (dùng テーブル, など)' },
          ja: 'テーブルや ベッドなどが あります。'
        },
        {
          prompt: { vi: 'Ở siêu thị có rau, hoa quả và vài thứ khác. (dùng や, không dùng など)' },
          ja: 'スーパーに {野|や}{菜|さい}や {果|くだ}{物|もの}が あります。'
        },
        {
          prompt: { vi: 'Gần ga có ngân hàng, bưu điện... (dùng や, không dùng など)' },
          ja: '{駅|えき}の {近|ちか}くに {銀|ぎん}{行|こう}や {郵|ゆう}{便|びん}{局|きょく}が あります。'
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      items: [
        {
          prompt: {
            vi: 'Siêu thị Asia ở đâu ạ? ...Siêu thị Asia à? Nó ở trong tòa nhà kia. (dùng あります)'
          },
          ja: 'アジアストアは どこですか。……アジアストアですか。あの ビルの {中|なか}に あります。'
        },
        {
          prompt: { vi: 'Pin ở đâu ạ? ...Pin à? Ở kệ dưới cùng. (dùng あります)' },
          ja: '{電|でん}{池|ち}は どこですか。……{電|でん}{池|ち}ですか。{一|いち}{番|ばん} {下|した}の {棚|たな}に あります。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka có đó không? ...Anh Tanaka à? Giờ anh ấy ở phòng họp. (dùng います)'
          },
          ja: '{田|た}{中|なか}さんは いますか。……{田|た}{中|なか}さんですか。{今|いま} {会|かい}{議|ぎ}{室|しつ}に います。'
        },
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đâu ạ? ...Nhà vệ sinh à? Ở tầng 2. (dùng トイレ, あります)'
          },
          ja: 'トイレは どこですか。……トイレですか。2{階|かい}に あります。'
        },
        {
          prompt: {
            vi: 'Có nước mắm không ạ? ...Nước mắm à? Ở đằng kia. (lược は, dùng あちら, あります)'
          },
          ja: 'ナンプラー、ありますか。……ナンプラーですか。あちらに あります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cảm ơn (khi được giúp, thấy đã làm phiền người ta). / Xin lỗi. (dùng どうも, すみません)'
      },
      ja: 'どうも すみません。'
    },
    {
      prompt: { vi: 'dưới cùng' },
      ja: '{一|いち}{番|ばん} {下|した}'
    }
  ]
};
