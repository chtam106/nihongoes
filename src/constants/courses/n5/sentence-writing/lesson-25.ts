import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson25SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-たら',
      items: [
        {
          prompt: { vi: 'Khi đến sân bay, tôi sẽ gửi email.' },
          ja: '{空|くう}{港|こう}に {着|つ}いたら、メールを {送|おく}ります。'
        },
        {
          prompt: { vi: 'Khi về quê, tôi sẽ gặp bà.' },
          ja: '{田|いな}{舎|か}へ {行|い}ったら、おばあちゃんに {会|あ}います。'
        },
        {
          prompt: { vi: 'Đến ga thì gọi điện cho tôi nhé.' },
          ja: '{駅|えき}に {着|つ}いたら、{電|でん}{話|わ}して ください。'
        },
        {
          prompt: { vi: 'Nếu bị chuyển công tác, tôi sẽ đến Osaka.' },
          ja: '{転|てん}{勤|きん}したら、{大|おお}{阪|さか}へ {行|い}きます。'
        },
        {
          prompt: { vi: 'Nếu có tiền, tôi muốn đi du học.' },
          ja: 'お{金|かね}が あったら、{留|りゅう}{学|がく}したいです。'
        }
      ]
    },
    {
      pattern: 'V-ても',
      items: [
        {
          prompt: { vi: 'Dù mưa, trận đấu vẫn diễn ra.' },
          ja: '{雨|あめ}が {降|ふ}っても、{試|し}{合|あい}は あります。'
        },
        {
          prompt: { vi: 'Dù già đi, tôi vẫn muốn làm việc.' },
          ja: '{年|とし}を {取|と}っても、{働|はたら}きたいです。'
        },
        {
          prompt: { vi: 'Dù suy nghĩ, tôi vẫn không hiểu.' },
          ja: '{考|かんが}えても、わかりません。'
        },
        {
          prompt: { vi: 'Dù uống thuốc, tôi vẫn không khỏe lại.' },
          ja: '{薬|くすり}を {飲|の}んでも、{元|げん}{気|き}に なりません。'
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
          ja: 'もし チャンスが あったら、{大|たい}{使|し}{館|かん}で {働|はたら}きたいです。'
        },
        {
          prompt: { vi: 'Nếu trời mưa thì không có trận đấu.' },
          ja: 'もし {雨|あめ}が {降|ふ}ったら、{試|し}{合|あい}は ありません。'
        },
        {
          prompt: { vi: 'Nếu có 100 triệu yên, tôi sẽ mua nhà.' },
          ja: 'もし 1{億|おく}{円|えん} あったら、{家|いえ}を {買|か}います。'
        },
        {
          prompt: { vi: 'Nếu chuyển công tác, tôi sẽ gọi điện.' },
          ja: 'もし {転|てん}{勤|きん}したら、{電|でん}{話|わ}します。'
        },
        {
          prompt: { vi: 'Nếu không đủ tiền, tôi sẽ không mua.' },
          ja: 'もし お{金|かね}が {足|た}りなかったら、{買|か}いません。'
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      items: [
        {
          prompt: { vi: 'Dù đợi bao lâu, xe buýt cũng không đến.' },
          ja: 'いくら {待|ま}っても、バスが {来|き}ません。'
        },
        {
          prompt: { vi: 'Dù ăn bao nhiêu cũng không đủ.' },
          ja: 'いくら {食|た}べても、{足|た}りません。'
        },
        {
          prompt: { vi: 'Dù nghĩ bao nhiêu cũng không biết nghĩa.' },
          ja: 'いくら {考|かんが}えても、{意|い}{味|み}が わかりません。'
        },
        {
          prompt: { vi: 'Dù đắt đến đâu tôi cũng muốn cái máy ảnh này.' },
          ja: 'いくら {高|たか}くても、この カメラが ほしいです。'
        },
        {
          prompt: { vi: 'Dù quê xa thế nào, tôi cũng về.' },
          ja: 'いくら {田|いな}{舎|か}が {遠|とお}くても、{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      items: [
        {
          prompt: { vi: 'Nếu xe buýt không đến, tôi sẽ đi bộ.' },
          ja: 'バスが {来|こ}なかったら、{歩|ある}いて {行|い}きます。'
        },
        {
          prompt: { vi: 'Khi bố về, chúng tôi sẽ ăn tối.' },
          ja: '{父|ちち}が {帰|かえ}ったら、{晩|ばん}ごはんを {食|た}べます。'
        },
        {
          prompt: { vi: 'Dù trời mưa, em gái tôi vẫn đi bể bơi.' },
          ja: '{雨|あめ}が {降|ふ}っても、{妹|いもうと}は プールへ {行|い}きます。'
        },
        {
          prompt: { vi: 'Dù bạn tôi không đến, tôi vẫn đi.' },
          ja: '{友|とも}{達|だち}が {来|こ}なくても、{私|わたし}は {行|い}きます。'
        },
        {
          prompt: { vi: 'Khi mẹ bận, tôi nấu ăn.' },
          ja: '{母|はは}が {忙|いそが}しい とき、{私|わたし}が {料|りょう}{理|り}を {作|つく}ります。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      items: [
        {
          prompt: { vi: 'Nói chuyện theo nhóm thì vui.' },
          ja: 'グループで {話|はな}す ことは {楽|たの}しいです。'
        },
        {
          prompt: { vi: 'Du học là giấc mơ của tôi.' },
          ja: '{留|りゅう}{学|がく}する ことが {夢|ゆめ}です。'
        },
        {
          prompt: { vi: 'Viết nhật ký bằng tiếng Nhật mỗi ngày thật vất vả.' },
          ja: '{毎|まい}{日|にち} {日|に}{本|ほん}{語|ご}で {日|にっ}{記|き}を {書|か}く ことは {大|たい}{変|へん}です。'
        },
        {
          prompt: { vi: 'Kết bạn mới thật vui.' },
          ja: '{新|あたら}しい {友|とも}{達|だち}を {作|つく}る ことは {楽|たの}しいです。'
        },
        {
          prompt: { vi: 'Đến sớm là việc quan trọng.' },
          ja: '{早|はや}く {着|つ}く ことは {大|たい}{切|せつ}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Uống một ly nhé.' },
      ja: '{一|いっ}{杯|ぱい} {飲|の}みましょう。'
    },
    {
      prompt: { vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều.' },
      ja: 'いろいろ お{世|せ}{話|わ}になりました。'
    },
    {
      prompt: { vi: 'Tôi sẽ cố gắng.' },
      ja: '{頑|がん}{張|ば}ります。'
    },
    {
      prompt: { vi: 'Chúc anh/chị mạnh khỏe. (tạm biệt)' },
      ja: 'どうぞ お{元|げん}{気|き}で。'
    }
  ]
};
