import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson25SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-たら',
      items: [
        {
          prompt: {
            vi: 'Khi đến sân bay, tôi sẽ gửi email.',
            en: "When I arrive at the airport, I'll send an email."
          },
          ja: '{空|くう}{港|こう}に{着|つ}いたら、メールを{送|おく}ります。'
        },
        {
          prompt: {
            vi: 'Nếu trời đẹp thì tôi sẽ đi biển.',
            en: "If the weather is nice, I'll go to the beach."
          },
          ja: '{天|てん}{気|き}がよかったら、{海|うみ}へ{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'V-ても',
      items: [
        {
          prompt: {
            vi: 'Dù trời mưa, trận đấu vẫn diễn ra.',
            en: 'Even if it rains, the game will be held.'
          },
          ja: '{雨|あめ}が{降|ふ}っても、{試|し}{合|あい}はあります。'
        },
        {
          prompt: {
            vi: 'Dù rẻ tôi cũng không cần.',
            en: "Even if it's cheap, I don't need it."
          },
          ja: '{安|やす}くても、{要|い}りません。'
        }
      ]
    },
    {
      pattern: 'もし 〜 たら',
      items: [
        {
          prompt: {
            vi: 'Nếu có 100 triệu yên, tôi sẽ mua nhà.',
            en: "If I had 100 million yen, I'd buy a house."
          },
          ja: 'もし{１|いち}{億|おく}{円|えん}あったら、{家|いえ}を{買|か}います。'
        },
        {
          prompt: {
            vi: 'Nếu không đủ tiền, tôi sẽ không mua.',
            en: "If I don't have enough money, I won't buy it."
          },
          ja: 'もしお{金|かね}が{足|た}りなかったら、{買|か}いません。'
        }
      ]
    },
    {
      pattern: 'いくら 〜 ても',
      items: [
        {
          prompt: {
            vi: 'Dù đợi bao lâu cũng không ai đến. (dùng いくら)',
            en: 'No matter how long I wait, no one comes. (use いくら)'
          },
          ja: 'いくら{待|ま}っても、だれも{来|き}ません。'
        },
        {
          prompt: {
            vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.',
            en: 'No matter how expensive it is, I want this camera.'
          },
          ja: 'いくら{高|たか}くても、このカメラが{欲|ほ}しいです。'
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      items: [
        {
          prompt: {
            vi: 'Khi bố về, chúng tôi sẽ ăn tối.',
            en: "When my father comes home, we'll have dinner."
          },
          ja: '{父|ちち}が{帰|かえ}ったら、{晩|ばん}ごはんを{食|た}べます。'
        },
        {
          prompt: {
            vi: 'Dù bạn tôi không đến, tôi vẫn đi.',
            en: "Even if my friend doesn't come, I'll go."
          },
          ja: '{友|とも}{達|だち}が{来|こ}なくても、{私|わたし}は{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      items: [
        {
          prompt: {
            vi: 'Nói chuyện theo nhóm thật vui.',
            en: 'Talking in a group is fun.'
          },
          ja: 'グループで{話|はな}すことは{楽|たの}しいです。'
        },
        {
          prompt: {
            vi: 'Ước mơ của tôi là đi du học.',
            en: 'My dream is to study abroad.'
          },
          ja: '{私|わたし}の{夢|ゆめ}は{留|りゅう}{学|がく}することです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'A lô, anh Tanaka phải không ạ? (gọi điện thoại)',
        en: 'Hello, is this Mr. Tanaka? (on the phone)'
      },
      ja: 'もしもし、{田|た}{中|なか}さんですか？'
    },
    {
      prompt: {
        vi: 'Uống một ly nhé.',
        en: "Let's have a drink."
      },
      ja: '{一|いっ}{杯|ぱい}{飲|の}みましょう。'
    },
    {
      prompt: {
        vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều. (nói khi chia tay)',
        en: 'Thank you for all your help. (said when parting)'
      },
      ja: 'いろいろお{世|せ}{話|わ}になりました。'
    },
    {
      prompt: {
        vi: 'Chúc anh/chị mạnh khỏe. (nói khi chia tay)',
        en: 'Take care of yourself. (said when parting)'
      },
      ja: 'どうぞお{元|げん}{気|き}で。'
    }
  ]
};
