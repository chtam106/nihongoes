import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson10SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N が あります / います',
      items: [
        {
          prompt: {
            en: 'Excuse me, is there a convenience store near here?',
            vi: 'Xin lỗi, gần đây có cửa hàng tiện lợi không?'
          },
          ja: 'すみません、この {近|ちか}くに コンビニが ありますか。'
        },
        {
          prompt: { en: 'I have a meeting this afternoon.', vi: 'Chiều nay tôi có cuộc họp.' },
          ja: '{今|きょ}{日|う}は {午|ご}{後|ご} {会|かい}{議|ぎ}が あります。'
        },
        {
          prompt: {
            en: 'Oh, there is a cat. It is cute, is it not?',
            vi: 'Ồ, có con mèo kìa. Dễ thương nhỉ.'
          },
          ja: 'あ、{猫|ねこ}が いますよ。かわいいですね。'
        },
        {
          prompt: { en: 'There are pandas at Ueno Zoo.', vi: 'Ở sở thú Ueno có gấu trúc.' },
          ja: '{上|うえ}{野|の}{動|どう}{物|ぶつ}{園|えん}には パンダが います。'
        },
        {
          prompt: {
            en: 'There is a man and a woman at the reception desk.',
            vi: 'Ở quầy lễ tân có một người đàn ông và một người phụ nữ.'
          },
          ja: '{受|うけ}{付|つけ}に {男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が います。'
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      items: [
        {
          prompt: { en: 'There are trees in the park.', vi: 'Trong công viên có cây.' },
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
            vi: 'Trong tòa nhà kia có quán cà phê.'
          },
          ja: 'あの ビルに {喫|きっ}{茶|さ}{店|てん}が あります。'
        },
        {
          prompt: { en: 'There is a cat under the table.', vi: 'Dưới bàn có con mèo.' },
          ja: 'テーブルの {下|した}に {猫|ねこ}が います。'
        },
        {
          prompt: {
            en: 'There are various things in the store.',
            vi: 'Trong cửa hàng có nhiều thứ.'
          },
          ja: '{店|みせ}に いろいろな {物|もの}が あります。'
        }
      ]
    },
    {
      pattern: 'N は Place に あります / います',
      items: [
        {
          prompt: { en: 'The refrigerator is in the kitchen.', vi: 'Tủ lạnh ở trong bếp.' },
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}は {台|だい}{所|どころ}に あります。'
        },
        {
          prompt: { en: 'The bed is in the room.', vi: 'Giường ở trong phòng.' },
          ja: 'ベッドは {部|へ}{屋|や}に あります。'
        },
        {
          prompt: { en: 'Alex is in the park.', vi: 'Anh Alex ở công viên.' },
          ja: 'アレックスさんは {公|こう}{園|えん}に います。'
        },
        {
          prompt: { en: 'The switch is next to the door.', vi: 'Công tắc ở cạnh cửa.' },
          ja: 'スイッチは ドアの {隣|となり}に あります。'
        },
        {
          prompt: {
            en: 'The taxi stand is in front of the station.',
            vi: 'Điểm đón taxi ở trước ga.'
          },
          ja: 'タクシーの {乗|の}り{場|ば}は {駅|えき}の {前|まえ}に あります。'
        }
      ]
    },
    {
      pattern: 'N1 の N2 (position)',

      items: [
        {
          prompt: { en: 'The book is on the shelf.', vi: 'Sách ở trên kệ.' },
          ja: '{本|ほん}は {棚|たな}の {上|うえ}に あります。'
        },
        {
          prompt: { en: 'The box is under the table.', vi: 'Hộp ở dưới bàn.' },
          ja: '{箱|はこ}は テーブルの {下|した}に あります。'
        },
        {
          prompt: { en: 'The dog is in front of the door.', vi: 'Con chó ở trước cửa.' },
          ja: '{犬|いぬ}は ドアの {前|まえ}に います。'
        },
        {
          prompt: { en: 'The cat is behind the refrigerator.', vi: 'Con mèo ở sau tủ lạnh.' },
          ja: '{猫|ねこ}は {冷|れい}{蔵|ぞう}{庫|こ}の うしろに います。'
        },
        {
          prompt: { en: 'The post office is on the left.', vi: 'Bưu điện ở bên trái.' },
          ja: '{郵|ゆう}{便|びん}{局|きょく}は {左|ひだり}に あります。'
        },
        {
          prompt: {
            en: 'The supermarket is inside the building.',
            vi: 'Siêu thị ở trong tòa nhà.'
          },
          ja: 'スーパーは ビルの {中|なか}に あります。'
        },
        {
          prompt: { en: 'The cafe is next to the park.', vi: 'Quán cà phê ở cạnh công viên.' },
          ja: '{喫|きっ}{茶|さ}{店|てん}は {公|こう}{園|えん}の {隣|となり}に あります。'
        },
        {
          prompt: {
            en: 'The convenience store is near the station.',
            vi: 'Cửa hàng tiện lợi ở gần ga.'
          },
          ja: 'コンビニは {駅|えき}の {近|ちか}くに あります。'
        },
        {
          prompt: {
            en: 'The bank is between the post office and the park.',
            vi: 'Ngân hàng ở giữa bưu điện và công viên.'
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
            en: 'There is a bookstore and a flower shop.',
            vi: 'Có hiệu sách và hiệu hoa.'
          },
          ja: '{本|ほん}{屋|や}や {花|はな}{屋|や}が あります。'
        },
        {
          prompt: {
            en: 'There are dogs and cats and so on.',
            vi: 'Có chó và mèo v.v.'
          },
          ja: '{犬|いぬ}や {猫|ねこ}などが います。'
        },
        {
          prompt: {
            en: 'There is a table, a bed, and so on.',
            vi: 'Có bàn, giường, v.v.'
          },
          ja: 'テーブルや ベッドなどが あります。'
        },
        {
          prompt: {
            en: 'Fish sauce, coconut milk and such are in that section over there.',
            vi: 'Nước mắm, nước cốt dừa... ở khu bên kia.'
          },
          ja: 'ナンプラーや ココナッツミルクは あちらの コーナーに あります。'
        },
        {
          prompt: {
            en: 'There is a bank, a post office and such near the station.',
            vi: 'Gần ga có ngân hàng, bưu điện...'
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
            en: 'Where is Asia Store? ...Asia Store? It is in that building.',
            vi: 'Cửa hàng Asia Store ở đâu ạ? ...Asia Store à? Nó ở trong tòa nhà kia.'
          },
          ja: 'アジアストアは どこですか。……アジアストアですか。あの ビルの {中|なか}に あります。'
        },
        {
          prompt: {
            en: 'Where are the batteries? ...Batteries? They are next to the register.',
            vi: 'Pin ở đâu ạ? ...Pin à? Ở cạnh quầy thu ngân.'
          },
          ja: '{電|でん}{池|ち}は どこですか。……{電|でん}{池|ち}ですか。レジの {隣|となり}に あります。'
        },
        {
          prompt: {
            en: 'Is Mr. Tanaka here? ...Mr. Tanaka? He is in the meeting room now.',
            vi: 'Có anh Tanaka ở đây không? ...Anh Tanaka à? Giờ anh ấy đang ở phòng họp.'
          },
          ja: '{田|た}{中|なか}さんは いますか。……{田|た}{中|なか}さんですか。{今|いま} {会|かい}{議|ぎ}{室|しつ}に います。'
        },
        {
          prompt: {
            en: 'Where is the restroom? ...The restroom? It is on the second floor.',
            vi: 'Nhà vệ sinh ở đâu ạ? ...Nhà vệ sinh à? Ở tầng 2.'
          },
          ja: 'トイレは どこですか。……トイレですか。2{階|かい}に あります。'
        },
        {
          prompt: {
            en: 'Do you have fish sauce? ...Fish sauce? It is over there.',
            vi: 'Có nước mắm không ạ? ...Nước mắm à? Ở đằng kia.'
          },
          ja: 'ナンプラー、ありますか。……ナンプラーですか。あちらに あります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'Thank you (for the trouble). / Sorry.',
        vi: 'Cảm ơn (khi được giúp, thấy đã làm phiền người ta). / Xin lỗi.'
      },
      ja: 'どうも すみません。'
    },
    {
      prompt: { en: 'bottommost, on the lowest shelf', vi: 'ở dưới cùng' },
      ja: '{一|いち}{番|ばん} {下|した}'
    }
  ]
};
