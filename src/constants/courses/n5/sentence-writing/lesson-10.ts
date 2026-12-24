import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson10SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N が あります / います',
      items: [
        {
          prompt: {
            en: 'Excuse me, is there a convenience store near here? (use この近く, が)',
            vi: 'Xin lỗi, gần đây có cửa hàng tiện lợi không? (dùng この近く, が)'
          },
          ja: 'すみません、この {近|ちか}くに コンビニが ありますか。'
        },
        {
          prompt: { en: 'I have a meeting this afternoon.', vi: 'Chiều nay tôi có cuộc họp.' },
          ja: '{今日|きょう}の {午|ご}{後|ご} {会|かい}{議|ぎ}が あります。'
        },
        {
          prompt: {
            en: 'Oh, there is a cat. It is cute, is it not? (use よ)',
            vi: 'Ồ, có con mèo kìa. Dễ thương nhỉ. (dùng よ)'
          },
          ja: 'あ、{猫|ねこ}が いますよ。かわいいですね。'
        },
        {
          prompt: { en: 'There are pandas in China.', vi: 'Ở Trung Quốc có gấu trúc.' },
          ja: '{中|ちゅう}{国|ごく}に パンダが います。'
        },
        {
          prompt: {
            en: 'There is a man and a woman at the reception desk.',
            vi: 'Ở quầy tiếp tân có một người đàn ông và một người phụ nữ.'
          },
          ja: '{受|うけ}{付|つけ}に {男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が います。'
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      items: [
        {
          prompt: { en: 'There are trees in the park.', vi: 'Ở công viên có cây.' },
          ja: '{公|こう}{園|えん}に {木|き}が あります。'
        },
        {
          prompt: { en: 'There is a mailbox over there.', vi: 'Đằng kia có hòm thư.' },
          ja: 'あそこに ポストが あります。'
        },
        {
          prompt: { en: 'There is an ATM here.', vi: 'Ở đây có máy ATM.' },
          ja: 'ここに ATMが あります。'
        },
        {
          prompt: {
            en: 'There is a coffee shop in that building.',
            vi: 'Tòa nhà kia có quán cà phê.'
          },
          ja: 'あの ビルに {喫|きっ}{茶|さ}{店|てん}が あります。'
        },
        {
          prompt: {
            en: 'There is a cat under the table. (use テーブル)',
            vi: 'Dưới bàn có con mèo. (dùng テーブル)'
          },
          ja: 'テーブルの {下|した}に {猫|ねこ}が います。'
        },
        {
          prompt: {
            en: 'There are all kinds of things in the shop. (use いろいろ, 物)',
            vi: 'Ở cửa hàng có nhiều loại đồ. (dùng いろいろ, 物)'
          },
          ja: '{店|みせ}に いろいろな {物|もの}が あります。'
        }
      ]
    },
    {
      pattern: 'N は Place に あります / います',
      items: [
        {
          prompt: {
            en: 'The refrigerator is in the kitchen. (use あります)',
            vi: 'Tủ lạnh ở bếp. (dùng あります)'
          },
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}は {台|だい}{所|どころ}に あります。'
        },
        {
          prompt: {
            en: 'The bed is in the room. (use あります, without 中)',
            vi: 'Giường ở trong phòng. (dùng あります, không dùng 中)'
          },
          ja: 'ベッドは {部|へ}{屋|や}に あります。'
        },
        {
          prompt: {
            en: 'Alex is in the park. (use います)',
            vi: 'Anh Alex ở công viên. (dùng います)'
          },
          ja: 'アレックスさんは {公|こう}{園|えん}に います。'
        },
        {
          prompt: {
            en: 'The switch is next to the door. (use あります)',
            vi: 'Công tắc ở cạnh cửa. (dùng あります)'
          },
          ja: 'スイッチは ドアの {隣|となり}に あります。'
        },
        {
          prompt: {
            en: 'The taxi stand is in front of the station. (use あります)',
            vi: 'Điểm đón taxi ở trước ga. (dùng あります)'
          },
          ja: 'タクシーの {乗|の}り{場|ば}は {駅|えき}の {前|まえ}に あります。'
        }
      ]
    },
    {
      pattern: 'N1 の N2 (position)',

      items: [
        {
          prompt: {
            en: 'The book is on the shelf. (use あります)',
            vi: 'Sách ở trên kệ. (dùng あります)'
          },
          ja: '{本|ほん}は {棚|たな}の {上|うえ}に あります。'
        },
        {
          prompt: {
            en: 'The box is under the table. (use テーブル, あります)',
            vi: 'Hộp ở dưới bàn. (dùng テーブル, あります)'
          },
          ja: '{箱|はこ}は テーブルの {下|した}に あります。'
        },
        {
          prompt: {
            en: 'The dog is in front of the door. (use います)',
            vi: 'Con chó ở trước cửa. (dùng います)'
          },
          ja: '{犬|いぬ}は ドアの {前|まえ}に います。'
        },
        {
          prompt: {
            en: 'The cat is behind the refrigerator. (use います)',
            vi: 'Con mèo ở sau tủ lạnh. (dùng います)'
          },
          ja: '{猫|ねこ}は {冷|れい}{蔵|ぞう}{庫|こ}の うしろに います。'
        },
        {
          prompt: {
            en: 'The post office is on the left. (use あります)',
            vi: 'Bưu điện ở bên trái. (dùng あります)'
          },
          ja: '{郵|ゆう}{便|びん}{局|きょく}は {左|ひだり}に あります。'
        },
        {
          prompt: {
            en: 'The supermarket is inside the building. (use あります)',
            vi: 'Siêu thị ở trong tòa nhà. (dùng あります)'
          },
          ja: 'スーパーは ビルの {中|なか}に あります。'
        },
        {
          prompt: {
            en: 'The cafe is next to the park. (use あります)',
            vi: 'Quán cà phê ở cạnh công viên. (dùng あります)'
          },
          ja: '{喫|きっ}{茶|さ}{店|てん}は {公|こう}{園|えん}の {隣|となり}に あります。'
        },
        {
          prompt: {
            en: 'The convenience store is near the station. (use あります)',
            vi: 'Cửa hàng tiện lợi ở gần ga. (dùng あります)'
          },
          ja: 'コンビニは {駅|えき}の {近|ちか}くに あります。'
        },
        {
          prompt: {
            en: 'The bank is between the post office and the park. (use あります)',
            vi: 'Ngân hàng ở giữa bưu điện và công viên. (dùng あります)'
          },
          ja: '{銀|ぎん}{行|こう}は {郵|ゆう}{便|びん}{局|きょく}と {公|こう}{園|えん}の {間|あいだ}に あります。'
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      items: [
        {
          prompt: {
            en: 'There is a bookshop, a florist and a few other shops. (use や, without など)',
            vi: 'Có hiệu sách, hiệu hoa và vài cửa hàng khác. (dùng や, không dùng など)'
          },
          ja: '{本|ほん}{屋|や}や {花|はな}{屋|や}が あります。'
        },
        {
          prompt: {
            en: 'There are animals such as dogs and cats. (use など)',
            vi: 'Có những con vật như chó, mèo. (dùng など)'
          },
          ja: '{犬|いぬ}や {猫|ねこ}などが います。'
        },
        {
          prompt: {
            en: 'There are things such as a table and a bed. (use テーブル, など)',
            vi: 'Có những đồ như bàn, giường. (dùng テーブル, など)'
          },
          ja: 'テーブルや ベッドなどが あります。'
        },
        {
          prompt: {
            en: 'The supermarket has vegetables, fruit and a few other things. (use や, without など)',
            vi: 'Ở siêu thị có rau, hoa quả và vài thứ khác. (dùng や, không dùng など)'
          },
          ja: 'スーパーに {野|や}{菜|さい}や {果|くだ}{物|もの}が あります。'
        },
        {
          prompt: {
            en: 'There is a bank, a post office and such near the station. (use や, without など)',
            vi: 'Gần ga có ngân hàng, bưu điện... (dùng や, không dùng など)'
          },
          ja: '{駅|えき}の {近|ちか}くに {銀|ぎん}{行|こう}や {郵|ゆう}{便|びん}{局|きょく}が あります。'
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      items: [
        {
          prompt: {
            en: 'Where is Asia Store? ...Asia Store? It is in that building. (use あります)',
            vi: 'Siêu thị Asia ở đâu ạ? ...Siêu thị Asia à? Nó ở trong tòa nhà kia. (dùng あります)'
          },
          ja: 'アジアストアは どこですか。……アジアストアですか。あの ビルの {中|なか}に あります。'
        },
        {
          prompt: {
            en: 'Where are the batteries? ...Batteries? They are on the bottom shelf. (use あります)',
            vi: 'Pin ở đâu ạ? ...Pin à? Ở kệ dưới cùng. (dùng あります)'
          },
          ja: '{電|でん}{池|ち}は どこですか。……{電|でん}{池|ち}ですか。{一|いち}{番|ばん} {下|した}の {棚|たな}に あります。'
        },
        {
          prompt: {
            en: 'Is Mr. Tanaka in? ...Mr. Tanaka? He is in the meeting room now. (use います)',
            vi: 'Anh Tanaka có đó không? ...Anh Tanaka à? Giờ anh ấy ở phòng họp. (dùng います)'
          },
          ja: '{田|た}{中|なか}さんは いますか。……{田|た}{中|なか}さんですか。{今|いま} {会|かい}{議|ぎ}{室|しつ}に います。'
        },
        {
          prompt: {
            en: 'Where is the restroom? ...The restroom? It is on the second floor. (use トイレ, あります)',
            vi: 'Nhà vệ sinh ở đâu ạ? ...Nhà vệ sinh à? Ở tầng 2. (dùng トイレ, あります)'
          },
          ja: 'トイレは どこですか。……トイレですか。2{階|かい}に あります。'
        },
        {
          prompt: {
            en: 'Do you have fish sauce? ...Fish sauce? It is over there. (drop は, use あちら, あります)',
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
        en: 'Thank you (for the trouble). / Sorry. (use どうも, すみません)',
        vi: 'Cảm ơn (khi được giúp, thấy đã làm phiền người ta). / Xin lỗi. (dùng どうも, すみません)'
      },
      ja: 'どうも すみません。'
    },
    {
      prompt: { en: 'bottommost, on the lowest shelf', vi: 'dưới cùng' },
      ja: '{一|いち}{番|ばん} {下|した}'
    }
  ]
};
