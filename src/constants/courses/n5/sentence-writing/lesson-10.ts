import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson10SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N が あります / います',
      items: [
        {
          prompt: { vi: 'Xin lỗi, gần đây có cửa hàng tiện lợi không? (dùng この近く, が)' },
          ja: 'すみません、この{近|ちか}くにコンビニがありますか？'
        },
        {
          prompt: { vi: 'Chiều nay tôi có cuộc họp.' },
          ja: '{今日|きょう}の{午|ご}{後|ご}、{会|かい}{議|ぎ}があります。'
        },
        {
          prompt: { vi: 'Ồ, có con mèo kìa. Nó nhỏ nhỉ. (dùng あ, よ)' },
          ja: 'あ、{猫|ねこ}がいますよ。{小|ちい}さいですね。'
        },
        {
          prompt: { vi: 'Ở Trung Quốc có gấu trúc.' },
          ja: '{中|ちゅう}{国|ごく}にパンダがいます。'
        },
        {
          prompt: { vi: 'Ở quầy lễ tân có một người đàn ông và một người phụ nữ.' },
          ja: '{受|うけ}{付|つけ}に{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}がいます。'
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      items: [
        {
          prompt: { vi: 'Trong công viên có cây. (không dùng 中)' },
          ja: '{公|こう}{園|えん}に{木|き}があります。'
        },
        {
          prompt: { vi: 'Đằng kia có hòm thư. (dùng あそこ)' },
          ja: 'あそこにポストがあります。'
        },
        {
          prompt: { vi: 'Ở đây có máy ATM.' },
          ja: 'ここに{ATM|エーティーエム}があります。'
        },
        {
          prompt: { vi: 'Tòa nhà kia có quán cà phê.' },
          ja: 'あのビルに{喫|きっ}{茶|さ}{店|てん}があります。'
        },
        {
          prompt: { vi: 'Dưới bàn có con mèo. (dùng テーブル)' },
          ja: 'テーブルの{下|した}に{猫|ねこ}がいます。'
        },
        {
          prompt: { vi: 'Ở cửa hàng có nhiều loại đồ khác nhau. (dùng いろいろ, 物)' },
          ja: '{店|みせ}にいろいろな{物|もの}があります。'
        }
      ]
    },
    {
      pattern: 'N は Place に あります / います',
      items: [
        {
          prompt: { vi: 'Tủ lạnh ở nhà ăn. (dùng あります)' },
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}は{食|しょく}{堂|どう}にあります。'
        },
        {
          prompt: { vi: 'Giường ở trong phòng. (dùng あります, không dùng 中)' },
          ja: 'ベッドは{部|へ}{屋|や}にあります。'
        },
        {
          prompt: { vi: 'Anh Alex đang ở công viên. (dùng います)' },
          ja: 'アレックスさんは{公|こう}{園|えん}にいます。'
        },
        {
          prompt: { vi: 'Công tắc ở bên phải cửa. (dùng あります)' },
          ja: 'スイッチはドアの{右|みぎ}にあります。'
        },
        {
          prompt: { vi: 'Điểm đón taxi ở trước ga. (dùng あります, không dùng の sau タクシー)' },
          ja: 'タクシー{乗|の}り{場|ば}は{駅|えき}の{前|まえ}にあります。'
        }
      ]
    },
    {
      pattern: 'N1 の N2 (position)',

      items: [
        {
          prompt: { vi: 'Sách ở trên bàn. (dùng 机, あります)' },
          ja: '{本|ほん}は{机|つくえ}の{上|うえ}にあります。'
        },
        {
          prompt: { vi: 'Hộp ở dưới bàn. (dùng テーブル, あります)' },
          ja: '{箱|はこ}はテーブルの{下|した}にあります。'
        },
        {
          prompt: { vi: 'Con chó ở trước cửa. (dùng います)' },
          ja: '{犬|いぬ}はドアの{前|まえ}にいます。'
        },
        {
          prompt: { vi: 'Con mèo ở sau tủ lạnh. (dùng います)' },
          ja: '{猫|ねこ}は{冷|れい}{蔵|ぞう}{庫|こ}の{後|うし}ろにいます。'
        },
        {
          prompt: { vi: 'Bưu điện ở bên trái. (dùng あります)' },
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{左|ひだり}にあります。'
        },
        {
          prompt: { vi: 'Siêu thị ở trong tòa nhà. (dùng あります)' },
          ja: 'スーパーはビルの{中|なか}にあります。'
        },
        {
          prompt: { vi: 'Quán cà phê ở cạnh công viên. (dùng あります)' },
          ja: '{喫|きっ}{茶|さ}{店|てん}は{公|こう}{園|えん}の{隣|となり}にあります。'
        },
        {
          prompt: { vi: 'Cửa hàng tiện lợi ở gần ga. (dùng あります)' },
          ja: 'コンビニは{駅|えき}の{近|ちか}くにあります。'
        },
        {
          prompt: { vi: 'Ngân hàng ở giữa bưu điện và công viên. (dùng あります)' },
          ja: '{銀|ぎん}{行|こう}は{郵|ゆう}{便|びん}{局|きょく}と{公|こう}{園|えん}の{間|あいだ}にあります。'
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      items: [
        {
          prompt: {
            vi: 'Trước ga có hiệu sách, hiệu hoa và vài cửa hàng khác. (dùng や, không dùng など)'
          },
          ja: '{駅|えき}の{前|まえ}に{本|ほん}{屋|や}や{花|はな}{屋|や}があります。'
        },
        {
          prompt: {
            vi: 'Trong công viên có mấy con vật như chó, mèo. (dùng など, không dùng 中)'
          },
          ja: '{公|こう}{園|えん}に{犬|いぬ}や{猫|ねこ}などがいます。'
        },
        {
          prompt: {
            vi: 'Trong phòng tôi có bàn, giường các thứ. (dùng テーブル, など, không dùng 中)'
          },
          ja: '{私|わたし}の{部|へ}{屋|や}にテーブルやベッドなどがあります。'
        },
        {
          prompt: { vi: 'Ở siêu thị có rau, hoa quả và vài thứ khác. (dùng や, không dùng など)' },
          ja: 'スーパーに{野|や}{菜|さい}や{果|くだ}{物|もの}があります。'
        },
        {
          prompt: { vi: 'Gần ga có ngân hàng, bưu điện... (dùng や, không dùng など)' },
          ja: '{駅|えき}の{近|ちか}くに{銀|ぎん}{行|こう}や{郵|ゆう}{便|びん}{局|きょく}があります。'
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      items: [
        {
          prompt: {
            vi: 'Siêu thị Asia ở đâu ạ? ...Siêu thị Asia à? Ở trong tòa nhà kia. (câu hỏi dùng どこですか, câu trả lời dùng あります)'
          },
          ja: 'アジアストアはどこですか？……アジアストアですか。あのビルの{中|なか}にあります。'
        },
        {
          prompt: {
            vi: 'Pin ở đâu ạ? ...Pin à? Ở kệ dưới cùng. (câu hỏi dùng どこですか, câu trả lời dùng あります)'
          },
          ja: '{電|でん}{池|ち}はどこですか？……{電|でん}{池|ち}ですか。{一|いち}{番|ばん}{下|した}の{棚|たな}にあります。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka có đó không? ...Anh Tanaka à? Giờ anh ấy ở phòng họp. (dùng います)'
          },
          ja: '{田|た}{中|なか}さんはいますか？……{田|た}{中|なか}さんですか。{今|いま}、{会|かい}{議|ぎ}{室|しつ}にいます。'
        },
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đâu ạ? ...Nhà vệ sinh à? Ở tầng 2. (dùng トイレ, câu hỏi dùng どこですか, câu trả lời dùng あります)'
          },
          ja: 'トイレはどこですか？……トイレですか。{2|に}{階|かい}にあります。'
        },
        {
          prompt: {
            vi: 'Có nước mắm không ạ? ...Nước mắm à? Ở đằng kia. (lược は, dùng あちら, あります)'
          },
          ja: 'ナンプラー、ありますか？……ナンプラーですか。あちらにあります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cảm ơn (khi được giúp và thấy ngại vì làm phiền người ta). / Xin lỗi. (dùng どうも, すみません)'
      },
      ja: 'どうもすみません。'
    },
    {
      prompt: { vi: 'dưới cùng' },
      ja: '{一|いち}{番|ばん}{下|した}'
    }
  ]
};
