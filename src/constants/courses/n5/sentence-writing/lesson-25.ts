import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson25SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-たら',
      items: [
        {
          prompt: { vi: 'Khi đến sân bay, tôi sẽ gửi email.' },
          ja: '{空|くう}{港|こう}に{着|つ}いたら、メールを{送|おく}ります。'
        },
        {
          prompt: { vi: 'Khi về quê, tôi sẽ gặp bà.' },
          ja: '{田|いな}{舎|か}へ{帰|かえ}ったら、おばあちゃんに{会|あ}います。'
        },
        {
          prompt: { vi: 'Đến ga thì gọi điện cho tôi nhé.' },
          ja: '{駅|えき}に{着|つ}いたら、{電|でん}{話|わ}してください。'
        },
        {
          prompt: { vi: 'Nếu chuyển công tác, tôi sẽ đến Osaka.' },
          ja: '{転|てん}{勤|きん}したら、{大|おお}{阪|さか}へ{行|い}きます。'
        },
        {
          prompt: { vi: 'Nếu có tiền, tôi muốn đi du học.' },
          ja: 'お{金|かね}があったら、{留|りゅう}{学|がく}したいです。'
        }
      ]
    },
    {
      pattern: 'V-ても',
      items: [
        {
          prompt: { vi: 'Dù trời mưa, trận đấu vẫn diễn ra.' },
          ja: '{雨|あめ}が{降|ふ}っても、{試|し}{合|あい}はあります。'
        },
        {
          prompt: { vi: 'Dù già đi, tôi vẫn muốn làm việc.' },
          ja: '{年|とし}を{取|と}っても、{働|はたら}きたいです。'
        },
        {
          prompt: { vi: 'Tôi có nghĩ cũng không hiểu.' },
          ja: '{考|かんが}えても、わかりません。'
        },
        {
          prompt: { vi: 'Dù đã uống thuốc, tôi vẫn không khỏe lại.' },
          ja: '{薬|くすり}を{飲|の}んでも、{元|げん}{気|き}になりません。'
        },
        {
          prompt: { vi: 'Dù rẻ tôi cũng không cần.' },
          ja: '{安|やす}くても、{要|い}りません。'
        }
      ]
    },
    {
      pattern: 'もし ～ たら',
      items: [
        {
          prompt: { vi: 'Nếu có cơ hội, tôi muốn làm ở đại sứ quán.' },
          ja: 'もしチャンスがあったら、{大|たい}{使|し}{館|かん}で{働|はたら}きたいです。'
        },
        {
          prompt: { vi: 'Nếu trời mưa thì không có trận đấu.' },
          ja: 'もし{雨|あめ}が{降|ふ}ったら、{試|し}{合|あい}はありません。'
        },
        {
          prompt: { vi: 'Nếu có 100 triệu yên, tôi sẽ mua nhà.' },
          ja: 'もし{1|いち}{億|おく}{円|えん}あったら、{家|いえ}を{買|か}います。'
        },
        {
          prompt: { vi: 'Nếu chuyển công tác, tôi sẽ gọi điện.' },
          ja: 'もし{転|てん}{勤|きん}したら、{電|でん}{話|わ}します。'
        },
        {
          prompt: { vi: 'Nếu không đủ tiền, tôi sẽ không mua.' },
          ja: 'もしお{金|かね}が{足|た}りなかったら、{買|か}いません。'
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      items: [
        {
          prompt: { vi: 'Dù đợi bao lâu cũng không ai đến.' },
          ja: 'いくら{待|ま}っても、だれも{来|き}ません。'
        },
        {
          prompt: { vi: 'Dù ăn bao nhiêu cũng không đủ.' },
          ja: 'いくら{食|た}べても、{足|た}りません。'
        },
        {
          prompt: { vi: 'Dù nghĩ thế nào tôi cũng không hiểu ý nghĩa.' },
          ja: 'いくら{考|かんが}えても、{意|い}{味|み}がわかりません。'
        },
        {
          prompt: { vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.' },
          ja: 'いくら{高|たか}くても、このカメラが{欲|ほ}しいです。'
        },
        {
          prompt: { vi: 'Dù xa đến đâu, tôi cũng về quê.' },
          ja: 'いくら{遠|とお}くても、{田|いな}{舎|か}へ{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      items: [
        {
          prompt: { vi: 'Nếu xe buýt không đến, tôi sẽ đi bộ.' },
          ja: 'バスが{来|こ}なかったら、{歩|ある}いて{行|い}きます。'
        },
        {
          prompt: { vi: 'Khi bố về, chúng tôi sẽ ăn tối.' },
          ja: '{父|ちち}が{帰|かえ}ったら、{晩|ばん}ごはんを{食|た}べます。'
        },
        {
          prompt: { vi: 'Dù trời mưa, em gái tôi vẫn đi bể bơi.' },
          ja: '{雨|あめ}が{降|ふ}っても、{妹|いもうと}はプールへ{行|い}きます。'
        },
        {
          prompt: { vi: 'Dù bạn tôi không đến, tôi vẫn đi.' },
          ja: '{友|とも}{達|だち}が{来|こ}なくても、{私|わたし}は{行|い}きます。'
        },
        {
          prompt: { vi: 'Khi mẹ bận, tôi nấu ăn.' },
          ja: '{母|はは}が{忙|いそが}しいとき、{私|わたし}は{料|りょう}{理|り}を{作|つく}ります。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      items: [
        {
          prompt: { vi: 'Nói chuyện theo nhóm thật vui.' },
          ja: 'グループで{話|はな}すことは{楽|たの}しいです。'
        },
        {
          prompt: { vi: 'Giấc mơ của tôi là đi du học.' },
          ja: '{私|わたし}の{夢|ゆめ}は{留|りゅう}{学|がく}することです。'
        },
        {
          prompt: { vi: 'Viết nhật ký bằng tiếng Nhật mỗi ngày thật vất vả.' },
          ja: '{毎|まい}{日|にち}、{日|に}{本|ほん}{語|ご}で{日|にっ}{記|き}を{書|か}くことは{大|たい}{変|へん}です。'
        },
        {
          prompt: { vi: 'Leo núi thật vui.' },
          ja: '{山|やま}に{登|のぼ}ることは{楽|たの}しいです。'
        },
        {
          prompt: { vi: 'Đến nơi sớm là điều quan trọng.' },
          ja: '{早|はや}く{着|つ}くことは{大|たい}{切|せつ}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Uống một ly nhé.' },
      ja: '{一|いっ}{杯|ぱい}{飲|の}みましょう。'
    },
    {
      prompt: { vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều.' },
      ja: 'いろいろお{世|せ}{話|わ}になりました。'
    },
    {
      prompt: { vi: 'Chúc anh/chị mạnh khỏe. (nói khi chia tay)' },
      ja: 'どうぞお{元|げん}{気|き}で。'
    }
  ]
};
