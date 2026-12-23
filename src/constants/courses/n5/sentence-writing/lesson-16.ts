import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson16SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V1-て、V2-て、V3',
      items: [
        {
          prompt: {
            en: 'I take a shower, eat breakfast, and go to the office.',
            vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.'
          },
          ja: 'シャワーを {浴|あ}びて、{朝|あさ}ごはんを {食|た}べて、{会|かい}{社|しゃ}へ {行|い}きます。'
        },
        {
          prompt: {
            en: 'I get on a train, transfer at Umeda, and take bus number 8.',
            vi: 'Tôi lên tàu điện, chuyển tàu ở Umeda, rồi lên xe buýt số 8.'
          },
          ja: '{電|でん}{車|しゃ}に {乗|の}って、{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}ります。'
        },
        {
          prompt: {
            en: 'I enter the bank, withdraw money, and leave.',
            vi: 'Tôi vào ngân hàng, rút tiền, rồi ra.'
          },
          ja: '{銀|ぎん}{行|こう}に {入|はい}って、お{金|かね}を {下|お}ろして、{出|で}ます。'
        },
        {
          prompt: {
            en: 'I go jogging, take a shower, and drink tea.',
            vi: 'Tôi chạy bộ, tắm vòi sen, rồi uống trà.'
          },
          ja: 'ジョギングを して、シャワーを {浴|あ}びて、お{茶|ちゃ}を {飲|の}みます。'
        },
        {
          prompt: {
            en: 'I visit a temple, go to a shrine, and call a friend.',
            vi: 'Tôi tham quan chùa, đến đền, rồi gọi điện cho một người bạn.'
          },
          ja: 'お{寺|てら}を {見|けん}{学|がく}して、{神|じん}{社|じゃ}へ {行|い}って、{友|とも}{達|だち}に {電|でん}{話|わ}します。'
        },
        {
          prompt: {
            en: 'Insert the card, enter your PIN, and withdraw the money.',
            vi: 'Cho thẻ vào, bấm mã số rồi rút tiền.'
          },
          ja: 'カードを {入|い}れて、{番|ばん}{号|ごう}を {押|お}して、お{金|かね}を {下|お}ろします。'
        },
        {
          prompt: {
            en: 'I go to the university, study Japanese, and go home.',
            vi: 'Tôi đến trường đại học, học tiếng Nhật rồi về nhà.'
          },
          ja: '{大|だい}{学|がく}へ {行|い}って、{日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}して、うちへ {帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'い-adj-くて、い-adj',
      items: [
        {
          prompt: { en: 'This road is long and dark.', vi: 'Con đường này dài và tối.' },
          ja: 'この {道|みち}は {長|なが}くて、{暗|くら}いです。'
        },
        {
          prompt: { en: 'He is young and tall.', vi: 'Anh ấy trẻ và cao.' },
          ja: '{彼|かれ}は {若|わか}くて、{背|せ}が {高|たか}いです。'
        },
        {
          prompt: { en: 'The room is bright and wide.', vi: 'Căn phòng sáng và rộng.' },
          ja: '{部|へ}{屋|や}は {明|あか}るくて、{広|ひろ}いです。'
        },
        {
          prompt: { en: 'This skirt is short and cheap.', vi: 'Váy này ngắn và rẻ.' },
          ja: 'この スカートは {短|みじか}くて、{安|やす}いです。'
        },
        {
          prompt: { en: 'Her hair is long and black.', vi: 'Tóc cô ấy dài và đen.' },
          ja: '{彼|かの}{女|じょ}の {髪|かみ}は {長|なが}くて、{黒|くろ}いです。'
        }
      ]
    },
    {
      pattern: 'な-adj/N で、～',
      items: [
        {
          prompt: {
            en: 'This shop is convenient and the service is good.',
            vi: 'Cửa hàng này tiện và dịch vụ tốt.'
          },
          ja: 'この {店|みせ}は {便|べん}{利|り}で、サービスが いいです。'
        },
        {
          prompt: {
            en: 'This place is quiet and there is a lot of greenery.',
            vi: 'Chỗ này yên tĩnh và nhiều cây xanh.'
          },
          ja: 'ここは {静|しず}かで、{緑|みどり}が {多|おお}いです。'
        },
        {
          prompt: { en: 'The shrine is famous and beautiful.', vi: 'Ngôi đền nổi tiếng và đẹp.' },
          ja: '{神|じん}{社|じゃ}は {有|ゆう}{名|めい}で、きれいです。'
        },
        {
          prompt: {
            en: 'The temple is quiet and very beautiful.',
            vi: 'Ngôi chùa yên tĩnh và rất đẹp.'
          },
          ja: 'お{寺|てら}は {静|しず}かで、とても きれいです。'
        },
        {
          prompt: {
            en: 'Yuki is a student and is good at Japanese.',
            vi: 'Yuki là học sinh và giỏi tiếng Nhật.'
          },
          ja: 'ゆきさんは {学|がく}{生|せい}で、{日|に}{本|ほん}{語|ご}が {上|じょう}{手|ず}です。'
        }
      ]
    },
    {
      pattern: 'V1-てから、V2',
      items: [
        {
          prompt: {
            en: 'After I take a shower, I eat breakfast.',
            vi: 'Sau khi tắm vòi sen, tôi ăn sáng.'
          },
          ja: 'シャワーを {浴|あ}びてから、{朝|あさ}ごはんを {食|た}べます。'
        },
        {
          prompt: {
            en: 'After I withdraw money, I go shopping.',
            vi: 'Sau khi rút tiền, tôi đi mua sắm.'
          },
          ja: 'お{金|かね}を {下|お}ろしてから、{買|か}い{物|もの}を します。'
        },
        {
          prompt: {
            en: 'After I graduate from university, I will enter a company.',
            vi: 'Sau khi tốt nghiệp đại học, tôi sẽ vào công ty.'
          },
          ja: '{大|だい}{学|がく}を {出|で}てから、{会|かい}{社|しゃ}に {入|はい}ります。'
        },
        {
          prompt: {
            en: 'After I make a phone call, I start work.',
            vi: 'Sau khi gọi điện, tôi bắt đầu làm việc.'
          },
          ja: '{電|でん}{話|わ}してから、{仕|し}{事|ごと}を {始|はじ}めます。'
        },
        {
          prompt: {
            en: 'After I get off the bus, I visit the shrine.',
            vi: 'Sau khi xuống xe buýt, tôi tham quan đền.'
          },
          ja: 'バスを {降|お}りてから、{神|じん}{社|じゃ}を {見|けん}{学|がく}します。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 が Adj',
      items: [
        {
          prompt: { en: 'Yuki has long hair.', vi: 'Yuki tóc dài.' },
          ja: 'ゆきさんは {髪|かみ}が {長|なが}いです。'
        },
        {
          prompt: { en: 'I have small eyes.', vi: 'Tôi mắt nhỏ.' },
          ja: '{私|わたし}は {目|め}が {小|ちい}さいです。'
        },
        {
          prompt: { en: 'My older brother is tall.', vi: 'Anh trai tôi cao.' },
          ja: '{兄|あに}は {背|せ}が {高|たか}いです。'
        },
        {
          prompt: { en: 'Tanaka has long legs.', vi: 'Anh Tanaka chân dài.' },
          ja: '{田|た}{中|なか}さんは {足|あし}が {長|なが}いです。'
        },
        {
          prompt: { en: 'Maria has a small face.', vi: 'Maria mặt nhỏ.' },
          ja: 'マリアさんは {顔|かお}が {小|ちい}さいです。'
        }
      ]
    },
    {
      pattern: 'どうやって V',
      items: [
        {
          prompt: { en: 'How do you go to the station?', vi: 'Đến ga bằng cách nào?' },
          ja: '{駅|えき}へ どうやって {行|い}きますか。'
        },
        {
          prompt: { en: 'How do you withdraw money?', vi: 'Rút tiền bằng cách nào?' },
          ja: 'お{金|かね}を どうやって {下|お}ろしますか。'
        },
        {
          prompt: { en: 'How do you go to the temple?', vi: 'Đến chùa bằng cách nào?' },
          ja: 'お{寺|てら}へ どうやって {行|い}きますか。'
        },
        {
          prompt: {
            en: 'How do you make a phone call in Japan?',
            vi: 'Ở Nhật gọi điện bằng cách nào?'
          },
          ja: '{日|に}{本|ほん}で どうやって {電|でん}{話|わ}しますか。'
        },
        {
          prompt: {
            en: 'How do you get to the university? ...By bus.',
            vi: 'Anh đến trường bằng cách nào? ...Bằng xe buýt.'
          },
          ja: '{大|だい}{学|がく}まで どうやって {来|き}ますか。……バスで {来|き}ます。'
        }
      ]
    },
    {
      pattern: 'どの N / どれ',
      items: [
        {
          prompt: { en: 'Which bus do you take?', vi: 'Anh/chị lên xe buýt nào?' },
          ja: 'どの バスに {乗|の}りますか。'
        },
        {
          prompt: { en: 'Which one is your bag?', vi: 'Cái nào là túi của anh/chị?' },
          ja: 'どれが あなたのかばんですか。'
        },
        {
          prompt: { en: 'Which temple will you visit?', vi: 'Anh/chị sẽ tham quan chùa nào?' },
          ja: 'どの お{寺|てら}を {見|けん}{学|がく}しますか。'
        },
        {
          prompt: { en: 'Which station do you get off at?', vi: 'Anh xuống ở ga nào?' },
          ja: 'どの {駅|えき}で {降|お}りますか。'
        },
        {
          prompt: { en: 'Which one is the coffee?', vi: 'Cà phê là cái nào?' },
          ja: 'コーヒーは どれですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'That is amazing!', vi: 'Tuyệt quá!' },
      ja: 'すごいですね。'
    },
    {
      prompt: {
        en: 'No, I still have a long way to go. (humble reply to praise)',
        vi: 'Không, còn kém lắm. (khiêm tốn khi được khen)'
      },
      ja: 'いいえ、まだまだです。'
    },
    {
      prompt: { en: 'Are you withdrawing money?', vi: 'Anh/Chị rút tiền phải không?' },
      ja: 'お{引|ひ}き{出|だ}しですか。'
    },
    {
      prompt: { en: 'first (of all)', vi: 'trước hết, đầu tiên' },
      ja: 'まず。'
    },
    {
      prompt: {
        en: 'next (the next step, when listing steps)',
        vi: 'tiếp đến, bước tiếp theo (khi kể các bước)'
      },
      ja: '{次|つぎ}に。'
    },
    {
      prompt: { en: 'cash card, ATM card', vi: 'thẻ ATM' },
      ja: 'キャッシュカード'
    },
    {
      prompt: { en: 'PIN (personal identification number)', vi: 'mã PIN' },
      ja: '{暗|あん}{証|しょう}{番|ばん}{号|ごう}'
    },
    {
      prompt: { en: 'amount of money', vi: 'số tiền' },
      ja: '{金|きん}{額|がく}'
    },
    {
      prompt: { en: 'confirmation', vi: 'xác nhận' },
      ja: '{確|かく}{認|にん}'
    },
    {
      prompt: { en: 'to confirm', vi: 'xác nhận' },
      ja: '{確|かく}{認|にん}します。'
    },
    {
      prompt: { en: 'button', vi: 'nút bấm' },
      ja: 'ボタン'
    }
  ]
};
