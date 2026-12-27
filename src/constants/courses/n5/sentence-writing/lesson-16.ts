import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson16SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V1-て、V2-て、V3',
      items: [
        {
          prompt: {
            vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.',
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
        },
        {
          prompt: {
            vi: 'Tôi đi ngân hàng, rút tiền, rồi đi siêu thị.',
            en: 'I go to the bank, withdraw money, and go to the supermarket.'
          },
          ja: '{銀|ぎん}{行|こう}へ{行|い}って、お{金|かね}を{下|お}ろして、スーパーへ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tôi chạy bộ, tắm vòi sen, rồi uống trà.',
            en: 'I go jogging, take a shower, and drink tea.'
          },
          ja: 'ジョギングをして、シャワーを{浴|あ}びて、お{茶|ちゃ}を{飲|の}みます。'
        },
        {
          prompt: {
            vi: 'Tôi tham quan chùa, đi đền, rồi uống trà.',
            en: 'I tour a temple, go to a shrine, and drink tea.'
          },
          ja: 'お{寺|てら}を{見|けん}{学|がく}して、{神|じん}{社|じゃ}へ{行|い}って、お{茶|ちゃ}を{飲|の}みます。'
        },
        {
          prompt: {
            vi: 'Tôi cho thẻ vào, bấm mã PIN rồi rút tiền.',
            en: 'I insert the card, key in the PIN, and withdraw money. (use 押します)'
          },
          ja: 'カードを{入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を{押|お}して、お{金|かね}を{下|お}ろします。'
        },
        {
          prompt: {
            vi: 'Tôi đến trường đại học, học tiếng Nhật rồi về nhà.',
            en: 'I go to the university, study Japanese, and go home.'
          },
          ja: '{大|だい}{学|がく}へ{行|い}って、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}して、{家|うち}へ{帰|かえ}ります。'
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
        },
        {
          prompt: {
            vi: 'Căn phòng này sáng và rộng.',
            en: 'This room is bright and spacious.'
          },
          ja: 'この{部|へ}{屋|や}は{明|あか}るくて、{広|ひろ}いです。'
        },
        {
          prompt: {
            vi: 'Cà vạt này ngắn và rẻ.',
            en: 'This necktie is short and cheap.'
          },
          ja: 'このネクタイは{短|みじか}くて、{安|やす}いです。'
        },
        {
          prompt: {
            vi: 'Tóc cô ấy dài và đen.',
            en: 'Her hair is long and black.'
          },
          ja: '{彼|かの}{女|じょ}の{髪|かみ}は{長|なが}くて、{黒|くろ}いです。'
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
            vi: 'Chỗ này yên tĩnh và nhiều cây xanh.',
            en: 'This place is quiet and there is a lot of greenery.'
          },
          ja: 'ここは{静|しず}かで、{緑|みどり}が{多|おお}いです。'
        },
        {
          prompt: {
            vi: 'Ngôi đền này nổi tiếng và đẹp.',
            en: 'This shrine is famous and beautiful.'
          },
          ja: 'この{神|じん}{社|じゃ}は{有|ゆう}{名|めい}で、きれいです。'
        },
        {
          prompt: {
            vi: 'Ngôi chùa này yên tĩnh và rất đẹp.',
            en: 'This temple is quiet and very beautiful.'
          },
          ja: 'このお{寺|てら}は{静|しず}かで、とてもきれいです。'
        },
        {
          prompt: {
            vi: 'Tom là sinh viên, giỏi tiếng Nhật.',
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
            vi: 'Sau khi tắm vòi sen, tôi ăn sáng.',
            en: 'After I take a shower, I eat breakfast.'
          },
          ja: 'シャワーを{浴|あ}びてから、{朝|あさ}ごはんを{食|た}べます。'
        },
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
        },
        {
          prompt: {
            vi: 'Sau khi uống cà phê, tôi bắt đầu làm việc.',
            en: 'After I drink coffee, I start work.'
          },
          ja: 'コーヒーを{飲|の}んでから、{仕|し}{事|ごと}を{始|はじ}めます。'
        },
        {
          prompt: {
            vi: 'Sau khi xuống xe buýt, tôi tham quan đền.',
            en: 'After I get off the bus, I tour the shrine.'
          },
          ja: 'バスを{降|お}りてから、{神|じん}{社|じゃ}を{見|けん}{学|がく}します。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 が Adj',
      items: [
        {
          prompt: {
            vi: 'Yuki tóc dài.',
            en: 'Yuki has long hair.'
          },
          ja: 'ユキさんは{髪|かみ}が{長|なが}いです。'
        },
        {
          prompt: {
            vi: 'Con chó này tai dài.',
            en: 'This dog has long ears.'
          },
          ja: 'この{犬|いぬ}は{耳|みみ}が{長|なが}いです。'
        },
        {
          prompt: {
            vi: 'Anh trai tôi cao.',
            en: 'My older brother is tall.'
          },
          ja: '{兄|あに}は{背|せ}が{高|たか}いです。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka chân dài.',
            en: 'Mr. Tanaka has long legs.'
          },
          ja: '{田|た}{中|なか}さんは{足|あし}が{長|なが}いです。'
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
        },
        {
          prompt: {
            vi: 'Tôi đã ra khỏi công ty lúc 6 giờ.',
            en: "I left the office at 6 o'clock. (use 会社)"
          },
          ja: '{６|ろく}{時|じ}に{会|かい}{社|しゃ}を{出|で}ました。'
        },
        {
          prompt: {
            vi: 'Hãy xuống tàu điện ở ga này.',
            en: 'Please get off the train at this station.'
          },
          ja: 'この{駅|えき}で{電|でん}{車|しゃ}を{降|お}りてください。'
        },
        {
          prompt: {
            vi: 'Anh trai tôi tốt nghiệp đại học năm ngoái.',
            en: 'My older brother graduated from university last year.'
          },
          ja: '{兄|あに}は{去|きょ}{年|ねん}、{大|だい}{学|がく}を{出|で}ました。'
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
        },
        {
          prompt: {
            vi: 'Đến chùa bằng cách nào?',
            en: 'How do you get to the temple?'
          },
          ja: 'お{寺|てら}へどうやって{行|い}きますか？'
        },
        {
          prompt: {
            vi: 'Máy ảnh này dùng thế nào?',
            en: 'How do you use this camera?'
          },
          ja: 'このカメラはどうやって{使|つか}いますか？'
        },
        {
          prompt: {
            vi: 'Món này làm thế nào?',
            en: 'How do you make this dish?'
          },
          ja: 'この{料|りょう}{理|り}はどうやって{作|つく}りますか？'
        }
      ]
    },
    {
      pattern: 'どの N / どれ',
      items: [
        {
          prompt: {
            vi: 'Anh/chị lên xe buýt nào?',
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
        },
        {
          prompt: {
            vi: 'Anh/chị sẽ tham quan chùa nào?',
            en: 'Which temple will you tour?'
          },
          ja: 'どのお{寺|てら}を{見|けん}{学|がく}しますか？'
        },
        {
          prompt: {
            vi: 'Anh/chị xuống ở ga nào?',
            en: 'Which station do you get off at?'
          },
          ja: 'どの{駅|えき}で{降|お}りますか？'
        },
        {
          prompt: {
            vi: 'Cà phê là cái nào?',
            en: 'Which one is the coffee?'
          },
          ja: 'コーヒーはどれですか？'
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
        vi: 'Anh/Chị rút tiền phải không?',
        en: 'Are you withdrawing money?'
      },
      ja: 'お{引|ひ}き{出|だ}しですか？'
    }
  ]
};
