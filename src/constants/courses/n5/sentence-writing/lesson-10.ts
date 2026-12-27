import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson10SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N が あります / います',
      items: [
        {
          prompt: {
            vi: 'Xin lỗi, gần đây có cửa hàng tiện lợi không? (dùng この近く, が)',
            en: 'Excuse me, is there a convenience store near here? (use この近く, が)'
          },
          ja: 'すみません、この{近|ちか}くにコンビニがありますか？'
        },
        {
          prompt: {
            vi: 'Chiều nay tôi có cuộc họp.',
            en: 'I have a meeting this afternoon.'
          },
          ja: '{今日|きょう}の{午|ご}{後|ご}、{会|かい}{議|ぎ}があります。'
        },
        {
          prompt: {
            vi: 'Ồ, có con mèo kìa. Nó nhỏ nhỉ. (dùng あ, よ)',
            en: "Oh, there's a cat. It's small, isn't it? (use あ, よ)"
          },
          ja: 'あ、{猫|ねこ}がいますよ。{小|ちい}さいですね。'
        },
        {
          prompt: {
            vi: 'Ở Trung Quốc có gấu trúc.',
            en: 'There are pandas in China.'
          },
          ja: '{中|ちゅう}{国|ごく}にパンダがいます。'
        },
        {
          prompt: {
            vi: 'Ở quầy lễ tân có một người đàn ông và một người phụ nữ.',
            en: 'There is a man and a woman at the reception desk.'
          },
          ja: '{受|うけ}{付|つけ}に{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}がいます。'
        }
      ]
    },
    {
      pattern: 'Place に N が あります / います',
      items: [
        {
          prompt: {
            vi: 'Trong công viên có cây. (không dùng 中)',
            en: 'There are trees in the park. (do not use 中)'
          },
          ja: '{公|こう}{園|えん}に{木|き}があります。'
        },
        {
          prompt: {
            vi: 'Đằng kia có hòm thư. (dùng あそこ)',
            en: 'There is a mailbox over there. (use あそこ)'
          },
          ja: 'あそこにポストがあります。'
        },
        {
          prompt: {
            vi: 'Ở đây có máy ATM.',
            en: 'There is an ATM here.'
          },
          ja: 'ここに{ATM|エーティーエム}があります。'
        },
        {
          prompt: {
            vi: 'Tòa nhà kia có quán cà phê.',
            en: 'There is a coffee shop in that building over there. (do not use 中)'
          },
          ja: 'あのビルに{喫|きっ}{茶|さ}{店|てん}があります。'
        },
        {
          prompt: {
            vi: 'Dưới bàn có con mèo. (dùng テーブル)',
            en: 'There is a cat under the table. (use テーブル)'
          },
          ja: 'テーブルの{下|した}に{猫|ねこ}がいます。'
        },
        {
          prompt: {
            vi: 'Ở cửa hàng có nhiều loại đồ khác nhau. (dùng いろいろ, 物)',
            en: 'There are many kinds of things in the shop. (use いろいろ, 物)'
          },
          ja: '{店|みせ}にいろいろな{物|もの}があります。'
        }
      ]
    },
    {
      pattern: 'N は Place に あります / います',
      items: [
        {
          prompt: {
            vi: 'Tủ lạnh ở nhà ăn. (dùng あります)',
            en: 'The refrigerator is in the cafeteria. (use あります)'
          },
          ja: '{冷|れい}{蔵|ぞう}{庫|こ}は{食|しょく}{堂|どう}にあります。'
        },
        {
          prompt: {
            vi: 'Giường ở trong phòng. (dùng あります, không dùng 中)',
            en: 'The bed is in the room. (use あります, do not use 中)'
          },
          ja: 'ベッドは{部|へ}{屋|や}にあります。'
        },
        {
          prompt: {
            vi: 'Anh Alex đang ở công viên. (dùng います)',
            en: 'Alex is in the park. (use います)'
          },
          ja: 'アレックスさんは{公|こう}{園|えん}にいます。'
        },
        {
          prompt: {
            vi: 'Công tắc ở bên phải cửa. (dùng あります)',
            en: 'The switch is to the right of the door. (use あります)'
          },
          ja: 'スイッチはドアの{右|みぎ}にあります。'
        },
        {
          prompt: {
            vi: 'Điểm đón taxi ở trước ga. (dùng あります, không dùng の sau タクシー)',
            en: 'The taxi stand is in front of the station. (use あります, do not use の after タクシー)'
          },
          ja: 'タクシー{乗|の}り{場|ば}は{駅|えき}の{前|まえ}にあります。'
        }
      ]
    },
    {
      pattern: 'N1 の N2 (position)',

      items: [
        {
          prompt: {
            vi: 'Sách ở trên bàn. (dùng 机, あります)',
            en: 'The book is on the desk. (use 机, あります)'
          },
          ja: '{本|ほん}は{机|つくえ}の{上|うえ}にあります。'
        },
        {
          prompt: {
            vi: 'Hộp ở dưới bàn. (dùng テーブル, あります)',
            en: 'The box is under the table. (use テーブル, あります)'
          },
          ja: '{箱|はこ}はテーブルの{下|した}にあります。'
        },
        {
          prompt: {
            vi: 'Con chó ở trước cửa. (dùng います)',
            en: 'The dog is in front of the door. (use います)'
          },
          ja: '{犬|いぬ}はドアの{前|まえ}にいます。'
        },
        {
          prompt: {
            vi: 'Con mèo ở sau tủ lạnh. (dùng います)',
            en: 'The cat is behind the refrigerator. (use います)'
          },
          ja: '{猫|ねこ}は{冷|れい}{蔵|ぞう}{庫|こ}の{後|うし}ろにいます。'
        },
        {
          prompt: {
            vi: 'Bưu điện ở bên trái. (dùng あります)',
            en: 'The post office is on the left. (use あります)'
          },
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{左|ひだり}にあります。'
        },
        {
          prompt: {
            vi: 'Siêu thị ở trong tòa nhà. (dùng あります)',
            en: 'The supermarket is inside the building. (use あります)'
          },
          ja: 'スーパーはビルの{中|なか}にあります。'
        },
        {
          prompt: {
            vi: 'Quán cà phê ở cạnh công viên. (dùng あります)',
            en: 'The coffee shop is next to the park. (use あります)'
          },
          ja: '{喫|きっ}{茶|さ}{店|てん}は{公|こう}{園|えん}の{隣|となり}にあります。'
        },
        {
          prompt: {
            vi: 'Cửa hàng tiện lợi ở gần ga. (dùng あります)',
            en: 'The convenience store is near the station. (use あります)'
          },
          ja: 'コンビニは{駅|えき}の{近|ちか}くにあります。'
        },
        {
          prompt: {
            vi: 'Ngân hàng ở giữa bưu điện và công viên. (dùng あります)',
            en: 'The bank is between the post office and the park. (use あります)'
          },
          ja: '{銀|ぎん}{行|こう}は{郵|ゆう}{便|びん}{局|きょく}と{公|こう}{園|えん}の{間|あいだ}にあります。'
        }
      ]
    },
    {
      pattern: 'N1 や N2 [など]',
      items: [
        {
          prompt: {
            vi: 'Trước ga có hiệu sách, hiệu hoa và vài cửa hàng khác. (dùng や, không dùng など)',
            en: 'There is a bookstore, a flower shop and a few other shops in front of the station. (use や, do not use など)'
          },
          ja: '{駅|えき}の{前|まえ}に{本|ほん}{屋|や}や{花|はな}{屋|や}があります。'
        },
        {
          prompt: {
            vi: 'Trong công viên có mấy con vật như chó, mèo. (dùng など, không dùng 中)',
            en: 'There are animals like dogs and cats in the park. (use など, do not use 中)'
          },
          ja: '{公|こう}{園|えん}に{犬|いぬ}や{猫|ねこ}などがいます。'
        },
        {
          prompt: {
            vi: 'Trong phòng tôi có bàn, giường các thứ. (dùng テーブル, など, không dùng 中)',
            en: 'There is a table, a bed and so on in my room. (use テーブル, など, do not use 中)'
          },
          ja: '{私|わたし}の{部|へ}{屋|や}にテーブルやベッドなどがあります。'
        },
        {
          prompt: {
            vi: 'Ở siêu thị có rau, hoa quả và vài thứ khác. (dùng や, không dùng など)',
            en: 'There are vegetables, fruit and a few other things at the supermarket. (use や, do not use など)'
          },
          ja: 'スーパーに{野|や}{菜|さい}や{果|くだ}{物|もの}があります。'
        },
        {
          prompt: {
            vi: 'Gần ga có ngân hàng, bưu điện... (dùng や, không dùng など)',
            en: 'There is a bank, a post office and so on near the station. (use や, do not use など)'
          },
          ja: '{駅|えき}の{近|ちか}くに{銀|ぎん}{行|こう}や{郵|ゆう}{便|びん}{局|きょく}があります。'
        }
      ]
    },
    {
      pattern: 'N ですか (confirmation)',
      items: [
        {
          prompt: {
            vi: 'Siêu thị Asia ở đâu ạ? ...Siêu thị Asia à? Ở trong tòa nhà kia. (câu hỏi dùng どこですか, câu trả lời dùng あります)',
            en: 'Where is Asia Store? ...Asia Store? It is inside that building over there. (use どこですか in the question and あります in the answer)'
          },
          ja: 'アジアストアはどこですか？……アジアストアですか。あのビルの{中|なか}にあります。'
        },
        {
          prompt: {
            vi: 'Pin ở đâu ạ? ...Pin à? Ở kệ dưới cùng. (câu hỏi dùng どこですか, câu trả lời dùng あります)',
            en: 'Where are the batteries? ...Batteries? They are on the bottom shelf. (use どこですか in the question and あります in the answer)'
          },
          ja: '{電|でん}{池|ち}はどこですか？……{電|でん}{池|ち}ですか。{一|いち}{番|ばん}{下|した}の{棚|たな}にあります。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka có đó không? ...Anh Tanaka à? Giờ anh ấy ở phòng họp. (dùng います)',
            en: 'Is Mr. Tanaka there? ...Mr. Tanaka? He is in the meeting room now. (use います)'
          },
          ja: '{田|た}{中|なか}さんはいますか？……{田|た}{中|なか}さんですか。{今|いま}、{会|かい}{議|ぎ}{室|しつ}にいます。'
        },
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đâu ạ? ...Nhà vệ sinh à? Ở tầng 2. (dùng トイレ, câu hỏi dùng どこですか, câu trả lời dùng あります)',
            en: 'Where is the restroom? ...The restroom? It is on the second floor. (use トイレ, どこですか in the question and あります in the answer)'
          },
          ja: 'トイレはどこですか？……トイレですか。{２|に}{階|かい}にあります。'
        },
        {
          prompt: {
            vi: 'Có nước mắm không ạ? ...Nước mắm à? Ở đằng kia. (lược は, dùng あちら, あります)',
            en: 'Do you have fish sauce? ...Fish sauce? It is over there. (drop は, use あちら, あります)'
          },
          ja: 'ナンプラー、ありますか？……ナンプラーですか。あちらにあります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cảm ơn (khi được giúp và thấy ngại vì làm phiền người ta). / Xin lỗi. (dùng どうも, すみません)',
        en: "Thank you. (when someone helps you and you feel bad for troubling them) / I'm sorry. (use どうも, すみません)"
      },
      ja: 'どうもすみません。'
    },
    {
      prompt: {
        vi: 'dưới cùng',
        en: 'the very bottom'
      },
      ja: '{一|いち}{番|ばん}{下|した}'
    }
  ]
};
