import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson10SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N が あります / います',
      items: [
        {
          prompt: {
            vi: 'Xin lỗi, cho hỏi gần đây có cửa hàng tiện lợi không ạ? (dùng この近く, が)',
            en: 'Excuse me, is there a convenience store near here? (use この近く, が)'
          },
          ja: 'すみません、この{近|ちか}くにコンビニがありますか？'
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
            vi: 'Dưới bàn có con mèo. (dùng テーブル)',
            en: 'There is a cat under the table. (use テーブル)'
          },
          ja: 'テーブルの{下|した}に{猫|ねこ}がいます。'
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
            vi: 'Anh Alex đang ở công viên. (dùng います)',
            en: 'Alex is in the park. (use います)'
          },
          ja: 'アレックスさんは{公|こう}{園|えん}にいます。'
        }
      ]
    },
    {
      pattern: 'N1 の N2 (position)',

      items: [
        {
          prompt: {
            vi: 'Quyển sách ở trên bàn. (dùng 机, あります)',
            en: 'The book is on the desk. (use 机, あります)'
          },
          ja: '{本|ほん}は{机|つくえ}の{上|うえ}にあります。'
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
            vi: 'Anh Tanaka có đó không? ...Anh Tanaka à? Giờ anh ấy ở phòng họp. (dùng います)',
            en: 'Is Mr. Tanaka there? ...Mr. Tanaka? He is in the meeting room now. (use います)'
          },
          ja: '{田|た}{中|なか}さんはいますか？……{田|た}{中|なか}さんですか。{今|いま}、{会|かい}{議|ぎ}{室|しつ}にいます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cảm ơn. (khi được giúp và thấy ngại vì làm phiền người ta) / Xin lỗi. (dùng どうも, すみません)',
        en: "Thank you. (when someone helps you and you feel bad for troubling them) / I'm sorry. (use どうも, すみません)"
      },
      ja: 'どうもすみません。'
    },
    {
      prompt: {
        vi: 'Pin ở kệ dưới cùng. (dùng あります)',
        en: 'The batteries are on the bottom shelf. (use あります)'
      },
      ja: '{電|でん}{池|ち}は{一|いち}{番|ばん}{下|した}の{棚|たな}にあります。'
    }
  ]
};
