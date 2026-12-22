import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson25SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-たら',
      items: [
        {
          prompt: {
            en: 'When I arrive at the airport, I will send an email.',
            vi: 'Đến sân bay tôi sẽ gửi email.'
          },
          ja: '{空|くう}{港|こう}に {着|つ}いたら メールを します。'
        },
        {
          prompt: {
            en: 'When I go to the countryside, I will see Grandma.',
            vi: 'Đến quê tôi sẽ gặp bà.'
          },
          ja: '{田|いな}{舎|か}へ {行|い}ったら、おばあちゃんに {会|あ}います。'
        },
        {
          prompt: {
            en: 'Please call me when you get to the station.',
            vi: 'Đến ga thì gọi điện cho tôi nhé.'
          },
          ja: '{駅|えき}に {着|つ}いたら、{電|でん}{話|わ}して ください。'
        },
        {
          prompt: {
            en: 'If I am transferred, I will move to Osaka.',
            vi: 'Nếu bị chuyển công tác, tôi sẽ chuyển đến Osaka.'
          },
          ja: '{転|てん}{勤|きん}したら、{大|おお}{阪|さか}へ {行|い}きます。'
        },
        {
          prompt: {
            en: 'If I had the money, I would like to study abroad.',
            vi: 'Nếu có tiền tôi muốn đi du học.'
          },
          ja: 'お{金|かね}が あったら、{留|りゅう}{学|がく}したいです。'
        }
      ]
    },
    {
      pattern: 'V-ても',
      items: [
        {
          prompt: {
            en: 'Even if it rains, the game will be held.',
            vi: 'Dù mưa, trận đấu vẫn diễn ra.'
          },
          ja: '{雨|あめ}が {降|ふ}っても、{試|し}{合|あい}は あります。'
        },
        {
          prompt: {
            en: 'Even if I grow older, I want to stay healthy.',
            vi: 'Dù già đi, tôi vẫn muốn khỏe mạnh.'
          },
          ja: '{年|とし}を {取|と}っても、{元|げん}{気|き}で いたいです。'
        },
        {
          prompt: {
            en: 'Even if I think, I do not understand.',
            vi: 'Dù suy nghĩ, tôi vẫn không hiểu.'
          },
          ja: '{考|かんが}えても、わかりません。'
        },
        {
          prompt: {
            en: 'Even though I took medicine, my fever will not go down.',
            vi: 'Uống thuốc rồi mà vẫn không hạ sốt.'
          },
          ja: '{薬|くすり}を {飲|の}んでも、{熱|ねつ}が {下|さ}がりません。'
        },
        {
          prompt: { en: 'Even if it is cheap, I do not need it.', vi: 'Dù rẻ tôi cũng không cần.' },
          ja: '{安|やす}くても、{要|い}りません。'
        }
      ]
    },
    {
      pattern: 'もし ～ たら',
      items: [
        {
          prompt: {
            en: 'If I get a chance, I want to work at the embassy.',
            vi: 'Nếu có cơ hội, tôi muốn làm ở đại sứ quán.'
          },
          ja: 'もし チャンスが あったら、{大|たい}{使|し}{館|かん}で {働|はたら}きたいです。'
        },
        {
          prompt: {
            en: 'If it rains, the game will be canceled.',
            vi: 'Nếu trời mưa thì trận đấu sẽ bị hủy.'
          },
          ja: 'もし {雨|あめ}が {降|ふ}ったら、{試|し}{合|あい}は {中|ちゅう}{止|し}です。'
        },
        {
          prompt: {
            en: 'If I had 100 million yen, I would buy a house.',
            vi: 'Nếu có một ức yên, tôi sẽ mua nhà.'
          },
          ja: 'もし 1{億|おく}{円|えん}が あったら、{家|いえ}を {買|か}います。'
        },
        {
          prompt: {
            en: 'If there is a job transfer, I will tell you.',
            vi: 'Nếu có chuyển công tác, tôi sẽ nói.'
          },
          ja: 'もし {転|てん}{勤|きん}が あったら、{知|し}らせます。'
        },
        {
          prompt: {
            en: 'If money is not enough, I will wait.',
            vi: 'Nếu tiền không đủ, tôi sẽ đợi.'
          },
          ja: 'もし お{金|かね}が {足|た}りなかったら、{待|ま}ちます。'
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      items: [
        {
          prompt: {
            en: 'No matter how long I wait, there is no reply.',
            vi: 'Dù đợi bao lâu cũng không có trả lời.'
          },
          ja: 'いくら {待|ま}っても、{返|へん}{事|じ}が ありません。'
        },
        {
          prompt: {
            en: 'No matter how much I eat, it is not enough.',
            vi: 'Dù ăn bao nhiêu cũng không đủ.'
          },
          ja: 'いくら {食|た}べても {足|た}りません。'
        },
        {
          prompt: {
            en: 'No matter how much I think, I do not know the meaning.',
            vi: 'Dù nghĩ bao nhiêu cũng không biết nghĩa.'
          },
          ja: 'いくら {考|かんが}えても {意|い}{味|み}が わかりません。'
        },
        {
          prompt: {
            en: 'No matter how expensive it is, I want this camera.',
            vi: 'Dù đắt đến đâu tôi cũng muốn cái máy ảnh này.'
          },
          ja: 'いくら {高|たか}くても、この カメラが ほしいです。'
        },
        {
          prompt: {
            en: 'No matter how far the countryside is, I will go home.',
            vi: 'Dù quê xa thế nào, tôi cũng về.'
          },
          ja: 'いくら {田|いな}{舎|か}が {遠|とお}くても、{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      items: [
        {
          prompt: {
            en: 'This town is small, but very quiet.',
            vi: 'Thị trấn này nhỏ nhưng rất yên tĩnh.'
          },
          ja: 'この {町|まち}は {小|ちい}さいですが、とても {静|しず}かです。'
        },
        {
          prompt: {
            en: 'The group is small, but everyone is kind.',
            vi: 'Nhóm nhỏ, nhưng mọi người đều tốt bụng.'
          },
          ja: 'グループは {小|ちい}さいですが、{皆|みな}が {親|しん}{切|せつ}です。'
        },
        {
          prompt: {
            en: 'I called many times, but nobody answered.',
            vi: 'Tôi đã gọi điện mấy lần nhưng không ai nghe máy.'
          },
          ja: '{何|なん}{度|ど}も {電|でん}{話|わ}しましたが、だれも {出|で}ませんでした。'
        },
        {
          prompt: {
            en: 'I arrived at the embassy, but it was closed.',
            vi: 'Tôi đến đại sứ quán, nhưng cửa đã đóng.'
          },
          ja: '{大|たい}{使|し}{館|かん}に {着|つ}きましたが、{閉|し}まって いました。'
        },
        {
          prompt: {
            en: 'I thought about the meaning, but I still do not know.',
            vi: 'Tôi đã nghĩ về nghĩa, nhưng vẫn chưa biết.'
          },
          ja: '{意|い}{味|み}を {考|かんが}えましたが、まだ わかりません。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      items: [
        {
          prompt: {
            en: 'Talking in a group is fun.',
            vi: 'Nói chuyện theo nhóm thì vui.'
          },
          ja: 'グループで {話|はな}す ことは {楽|たの}しいです。'
        },
        {
          prompt: {
            en: 'Studying abroad is my dream.',
            vi: 'Du học là giấc mơ của tôi.'
          },
          ja: '{留|りゅう}{学|がく}する ことが {夢|ゆめ}です。'
        },
        {
          prompt: {
            en: 'Writing a diary in Japanese every day is hard.',
            vi: 'Viết nhật ký bằng tiếng Nhật mỗi ngày thật vất vả.'
          },
          ja: '{毎|まい}{日|にち} {日|に}{本|ほん}{語|ご}で {日|にっ}{記|き}を {書|か}く ことは {大|たい}{変|へん}です。'
        },
        {
          prompt: { en: 'Making new friends is fun.', vi: 'Kết bạn mới thật vui.' },
          ja: '{新|あたら}しい {友|とも}{達|だち}を {作|つく}る ことは {楽|たの}しいです。'
        },
        {
          prompt: {
            en: 'Arriving early is important.',
            vi: 'Đến sớm là việc quan trọng.'
          },
          ja: '{早|はや}く {着|つ}く ことは {大|たい}{切|せつ}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Let us have a drink.', vi: 'Uống một ly nhé.' },
      ja: '{一|いっ}{杯|ぱい} {飲|の}みましょう。'
    },
    {
      prompt: { en: 'Thank you for all your help.', vi: 'Cảm ơn đã giúp đỡ nhiều.' },
      ja: 'いろいろ お{世|せ}{話|わ}になりました。'
    },
    {
      prompt: { en: 'I will do my best.', vi: 'Tôi sẽ cố gắng.' },
      ja: '{頑|がん}{張|ば}ります。'
    },
    {
      prompt: { en: 'Please take care. (farewell)', vi: 'Chúc anh/chị mạnh khỏe. (tạm biệt)' },
      ja: 'どうぞ お{元|げん}{気|き}で。'
    }
  ]
};
