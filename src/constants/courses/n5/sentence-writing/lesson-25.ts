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
            vi: 'Khi về quê, tôi sẽ gặp bà.',
            en: "When I go back to the countryside, I'll see Grandma."
          },
          ja: '{田|いな}{舎|か}へ{帰|かえ}ったら、おばあちゃんに{会|あ}います。'
        },
        {
          prompt: {
            vi: 'Đến ga thì gọi điện cho tôi nhé.',
            en: 'Please call me when you get to the station.'
          },
          ja: '{駅|えき}に{着|つ}いたら、{電|でん}{話|わ}してください。'
        },
        {
          prompt: {
            vi: 'Nếu chuyển công tác, tôi sẽ đến Osaka.',
            en: "If I'm transferred, I'll go to Osaka."
          },
          ja: '{転|てん}{勤|きん}したら、{大|おお}{阪|さか}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Nếu có tiền, tôi muốn đi du học.',
            en: "If I had money, I'd like to study abroad."
          },
          ja: 'お{金|かね}があったら、{留|りゅう}{学|がく}したいです。'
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
            vi: 'Dù già đi, tôi vẫn muốn làm việc.',
            en: 'Even if I get old, I want to work.'
          },
          ja: '{年|とし}を{取|と}っても、{働|はたら}きたいです。'
        },
        {
          prompt: {
            vi: 'Tôi có nghĩ cũng không hiểu.',
            en: "Even if I think about it, I don't understand."
          },
          ja: '{考|かんが}えても、わかりません。'
        },
        {
          prompt: {
            vi: 'Dù đã uống thuốc, tôi vẫn không khỏe lại.',
            en: "Even though I take medicine, I don't get better."
          },
          ja: '{薬|くすり}を{飲|の}んでも、{元|げん}{気|き}になりません。'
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
      pattern: 'もし ～ たら',
      items: [
        {
          prompt: {
            vi: 'Nếu có cơ hội, tôi muốn làm ở đại sứ quán.',
            en: 'If I get the chance, I want to work at an embassy.'
          },
          ja: 'もしチャンスがあったら、{大|たい}{使|し}{館|かん}で{働|はたら}きたいです。'
        },
        {
          prompt: {
            vi: 'Nếu trời mưa thì không có trận đấu.',
            en: 'If it rains, there will be no game.'
          },
          ja: 'もし{雨|あめ}が{降|ふ}ったら、{試|し}{合|あい}はありません。'
        },
        {
          prompt: {
            vi: 'Nếu có 100 triệu yên, tôi sẽ mua nhà.',
            en: "If I had 100 million yen, I'd buy a house."
          },
          ja: 'もし{１|いち}{億|おく}{円|えん}あったら、{家|いえ}を{買|か}います。'
        },
        {
          prompt: {
            vi: 'Nếu chuyển công tác, tôi sẽ gọi điện.',
            en: "If I'm transferred, I'll call you."
          },
          ja: 'もし{転|てん}{勤|きん}したら、{電|でん}{話|わ}します。'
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
      pattern: 'いくら ～ ても',
      items: [
        {
          prompt: {
            vi: 'Dù đợi bao lâu cũng không ai đến.',
            en: 'No matter how long I wait, no one comes. (use いくら)'
          },
          ja: 'いくら{待|ま}っても、だれも{来|き}ません。'
        },
        {
          prompt: {
            vi: 'Dù ăn bao nhiêu cũng không đủ.',
            en: "No matter how much I eat, it's not enough."
          },
          ja: 'いくら{食|た}べても、{足|た}りません。'
        },
        {
          prompt: {
            vi: 'Dù nghĩ thế nào tôi cũng không hiểu ý nghĩa.',
            en: "No matter how much I think about it, I don't understand the meaning."
          },
          ja: 'いくら{考|かんが}えても、{意|い}{味|み}がわかりません。'
        },
        {
          prompt: {
            vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.',
            en: 'No matter how expensive it is, I want this camera.'
          },
          ja: 'いくら{高|たか}くても、このカメラが{欲|ほ}しいです。'
        },
        {
          prompt: {
            vi: 'Dù xa đến đâu, tôi cũng về quê.',
            en: "No matter how far it is, I'll go back to the countryside."
          },
          ja: 'いくら{遠|とお}くても、{田|いな}{舎|か}へ{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      items: [
        {
          prompt: {
            vi: 'Nếu xe buýt không đến, tôi sẽ đi bộ.',
            en: "If the bus doesn't come, I'll walk there."
          },
          ja: 'バスが{来|こ}なかったら、{歩|ある}いて{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Khi bố về, chúng tôi sẽ ăn tối.',
            en: "When my father comes home, we'll have dinner."
          },
          ja: '{父|ちち}が{帰|かえ}ったら、{晩|ばん}ごはんを{食|た}べます。'
        },
        {
          prompt: {
            vi: 'Dù trời mưa, em gái tôi vẫn đi bể bơi.',
            en: 'Even if it rains, my younger sister goes to the pool.'
          },
          ja: '{雨|あめ}が{降|ふ}っても、{妹|いもうと}はプールへ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Dù bạn tôi không đến, tôi vẫn đi.',
            en: "Even if my friend doesn't come, I'll go."
          },
          ja: '{友|とも}{達|だち}が{来|こ}なくても、{私|わたし}は{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Khi mẹ bận, tôi nấu ăn.',
            en: 'When my mother is busy, I cook.'
          },
          ja: '{母|はは}が{忙|いそが}しいとき、{私|わたし}は{料|りょう}{理|り}を{作|つく}ります。'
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
            vi: 'Giấc mơ của tôi là đi du học.',
            en: 'My dream is to study abroad.'
          },
          ja: '{私|わたし}の{夢|ゆめ}は{留|りゅう}{学|がく}することです。'
        },
        {
          prompt: {
            vi: 'Viết nhật ký bằng tiếng Nhật mỗi ngày thật vất vả.',
            en: 'Writing a diary in Japanese every day is hard. (use 大変)'
          },
          ja: '{毎|まい}{日|にち}、{日|に}{本|ほん}{語|ご}で{日|にっ}{記|き}を{書|か}くことは{大|たい}{変|へん}です。'
        },
        {
          prompt: {
            vi: 'Leo núi thật vui.',
            en: 'Climbing mountains is fun.'
          },
          ja: '{山|やま}に{登|のぼ}ることは{楽|たの}しいです。'
        },
        {
          prompt: {
            vi: 'Đến nơi sớm là điều quan trọng.',
            en: 'Arriving early is important.'
          },
          ja: '{早|はや}く{着|つ}くことは{大|たい}{切|せつ}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Uống một ly nhé.',
        en: "Let's have a drink."
      },
      ja: '{一|いっ}{杯|ぱい}{飲|の}みましょう。'
    },
    {
      prompt: {
        vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều.',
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
