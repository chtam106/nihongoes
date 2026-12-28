import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson16SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V1-て、V2-て、V3',
      items: [
        {
          prompt: {
            vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm. (dùng 会社)',
            en: 'I take a shower, eat breakfast, and go to work. (use 会社)'
          },
          ja: 'シャワーを{浴|あ}びて、{朝|あさ}ごはんを{食|た}べて、{会|かい}{社|しゃ}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tôi lên tàu điện, đổi xe ở Umeda, rồi lên xe buýt số 8.',
            en: 'I take a train, change at Umeda, and take the number 8 bus.'
          },
          ja: '{電|でん}{車|しゃ}に{乗|の}って、{梅|うめ}{田|だ}で{乗|の}り{換|か}えて、{８|はち}{番|ばん}のバスに{乗|の}ります。'
        }
      ]
    },
    {
      pattern: 'い-adj-くて、い-adj',
      items: [
        {
          prompt: {
            vi: 'Con đường này dài và tối.',
            en: 'This road is long and dark.'
          },
          ja: 'この{道|みち}は{長|なが}くて、{暗|くら}いです。'
        },
        {
          prompt: {
            vi: 'Anh ấy trẻ và cao.',
            en: 'He is young and tall.'
          },
          ja: '{彼|かれ}は{若|わか}くて、{背|せ}が{高|たか}いです。'
        }
      ]
    },
    {
      pattern: 'な-adj / N で、～',
      items: [
        {
          prompt: {
            vi: 'Cửa hàng này tiện và dịch vụ tốt.',
            en: 'This shop is convenient and the service is good.'
          },
          ja: 'この{店|みせ}は{便|べん}{利|り}で、サービスがいいです。'
        },
        {
          prompt: {
            vi: 'Anh Tom là sinh viên, giỏi tiếng Nhật.',
            en: 'Tom is a student, and his Japanese is good.'
          },
          ja: 'トムさんは{学|がく}{生|せい}で、{日|に}{本|ほん}{語|ご}が{上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'V1-てから、V2',
      items: [
        {
          prompt: {
            vi: 'Sau khi rút tiền, tôi đi mua sắm.',
            en: 'After I withdraw money, I go shopping.'
          },
          ja: 'お{金|かね}を{下|お}ろしてから、{買|か}い{物|もの}に{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Sau khi tốt nghiệp đại học, tôi đã kết hôn.',
            en: 'After I graduated from university, I got married.'
          },
          ja: '{大|だい}{学|がく}を{出|で}てから、{結|けっ}{婚|こん}しました。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 が Adj',
      items: [
        {
          prompt: {
            vi: 'Chị Yuki tóc dài.',
            en: 'Yuki has long hair.'
          },
          ja: 'ユキさんは{髪|かみ}が{長|なが}いです。'
        },
        {
          prompt: {
            vi: 'Osaka thì đồ ăn ngon.',
            en: 'Osaka has delicious food.'
          },
          ja: '{大|おお}{阪|さか}は{食|た}べ{物|もの}がおいしいです。'
        }
      ]
    },
    {
      pattern: 'N を {出|で}ます / {降|お}ります',
      items: [
        {
          prompt: {
            vi: 'Tôi ra khỏi nhà lúc 8 giờ.',
            en: "I leave home at 8 o'clock."
          },
          ja: '{８|はち}{時|じ}に{家|うち}を{出|で}ます。'
        },
        {
          prompt: {
            vi: 'Tôi xuống xe buýt ở trước ngân hàng.',
            en: 'I get off the bus in front of the bank.'
          },
          ja: '{銀|ぎん}{行|こう}の{前|まえ}でバスを{降|お}ります。'
        }
      ]
    },
    {
      pattern: 'どうやって V',
      items: [
        {
          prompt: {
            vi: 'Đến ga bằng cách nào?',
            en: 'How do you get to the station?'
          },
          ja: '{駅|えき}へどうやって{行|い}きますか？'
        },
        {
          prompt: {
            vi: 'Rút tiền bằng cách nào?',
            en: 'How do you withdraw money?'
          },
          ja: 'お{金|かね}をどうやって{下|お}ろしますか？'
        }
      ]
    },
    {
      pattern: 'どの N / どれ',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị lên xe buýt nào?',
            en: 'Which bus do you take?'
          },
          ja: 'どのバスに{乗|の}りますか？'
        },
        {
          prompt: {
            vi: 'Cái nào là túi của anh/chị?',
            en: 'Which one is your bag?'
          },
          ja: 'どれがあなたのかばんですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Giỏi quá! / Đáng nể thật! (thán phục)',
        en: "That's great! / That's amazing! (admiration)"
      },
      ja: 'すごいですね。'
    },
    {
      prompt: {
        vi: 'Không, tôi còn kém lắm. (khiêm tốn khi được khen)',
        en: 'No, I still have a long way to go. (a modest reply to praise)'
      },
      ja: 'いいえ、まだまだです。'
    },
    {
      prompt: {
        vi: 'Anh/Chị rút tiền phải không? (nhân viên ngân hàng hỏi khách, nói lịch sự)',
        en: 'Are you withdrawing money? (a bank clerk politely asking a customer)'
      },
      ja: 'お{引|ひ}き{出|だ}しですか？'
    }
  ]
};
