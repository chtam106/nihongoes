import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson5SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: { en: 'I go to school.', vi: 'Tôi đi học.' },
          ja: '{学|がっ}{校|こう}へ {行|い}きます。'
        },
        {
          prompt: {
            en: 'I am going to the supermarket in the afternoon.',
            vi: 'Buổi chiều tôi đi siêu thị.'
          },
          ja: '{午|ご}{後|ご} スーパーへ {行|い}きます。'
        },
        {
          prompt: {
            en: 'What time are you going to the station tomorrow?',
            vi: 'Ngày mai mấy giờ anh ra ga?'
          },
          ja: 'あした {何|なん}{時|じ}に {駅|えき}へ {行|い}きますか。'
        },
        {
          prompt: { en: 'I came to Japan.', vi: 'Tôi đã đến Nhật Bản.' },
          ja: '{日|に}{本|ほん}へ {来|き}ました。'
        },
        {
          prompt: { en: 'I go home.', vi: 'Tôi về nhà.' },
          ja: 'うちへ {帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',

      items: [
        {
          prompt: {
            en: 'I am not going anywhere today. (use 今日は, どこも) I will rest.',
            vi: 'Hôm nay tôi không đi đâu cả. (dùng 今日は, どこも) Tôi nghỉ.'
          },
          ja: '{今日|きょう}は どこも {行|い}きません。{休|やす}みます。'
        },
        {
          prompt: {
            en: 'I did not go anywhere on Sunday. (use どこへも)',
            vi: 'Chủ nhật tôi đã không đi đâu cả. (dùng どこへも)'
          },
          ja: '{日|にち}{曜|よう}{日|び} どこへも {行|い}きませんでした。'
        },
        {
          prompt: {
            en: 'I did not go anywhere last week. (use どこへも)',
            vi: 'Tuần trước tôi đã không đi đâu cả. (dùng どこへも)'
          },
          ja: '{先|せん}{週|しゅう} どこへも {行|い}きませんでした。'
        },
        {
          prompt: { en: 'No one came yesterday.', vi: 'Hôm qua không ai đến cả.' },
          ja: 'きのう だれも {来|き}ませんでした。'
        },
        {
          prompt: {
            en: 'Where did you go on Sunday? ...I did not go anywhere. (use どこも)',
            vi: 'Chủ nhật anh đã đi đâu? ...Tôi đã không đi đâu cả. (dùng どこも)'
          },
          ja: '{日|にち}{曜|よう}{日|び} どこへ {行|い}きましたか。……どこも {行|い}きませんでした。'
        }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: {
            en: 'I go to the office by train every day.',
            vi: 'Ngày nào tôi cũng đi tàu điện đến công ty.'
          },
          ja: '{毎|まい}{日|にち} {電|でん}{車|しゃ}で {会|かい}{社|しゃ}へ {行|い}きます。'
        },
        {
          prompt: {
            en: 'I am going to Osaka by shinkansen next week.',
            vi: 'Tuần sau tôi đi đến Osaka bằng tàu Shinkansen.'
          },
          ja: '{来|らい}{週|しゅう} {新|しん}{幹|かん}{線|せん}で {大|おお}{阪|さか}へ {行|い}きます。'
        },
        {
          prompt: {
            en: 'Yesterday I went to school by bus.',
            vi: 'Hôm qua tôi đã đi học bằng xe buýt.'
          },
          ja: 'きのう バスで {学|がっ}{校|こう}へ {行|い}きました。'
        },
        {
          prompt: {
            en: 'I go home by taxi every evening.',
            vi: 'Tối nào tôi cũng về nhà bằng tắc-xi.'
          },
          ja: '{毎|まい}{晩|ばん} タクシーで うちへ {帰|かえ}ります。'
        },
        {
          prompt: { en: 'I walked home from the station.', vi: 'Tôi đã đi bộ từ ga về nhà.' },
          ja: '{駅|えき}から {歩|ある}いて {帰|かえ}りました。'
        }
      ]
    },
    {
      pattern: 'N と V',
      items: [
        {
          prompt: {
            en: 'Tomorrow I am going to the art museum with a friend.',
            vi: 'Ngày mai tôi đi bảo tàng mỹ thuật với bạn bè.'
          },
          ja: 'あした {友|とも}{達|だち}と {美|び}{術|じゅつ}{館|かん}へ {行|い}きます。'
        },
        {
          prompt: {
            en: 'I went to Kyoto with my boyfriend on Sunday.',
            vi: 'Chủ nhật tôi đã đi đến Kyoto với bạn trai.'
          },
          ja: '{日|にち}{曜|よう}{日|び} {彼|かれ}と {京|きょう}{都|と}へ {行|い}きました。'
        },
        {
          prompt: {
            en: 'Did you come alone? ...No, I came with my family.',
            vi: 'Anh đã đến một mình à? ...Không, tôi đã đến cùng gia đình.'
          },
          ja: '{一|ひと}{人|り}で {来|き}ましたか。……いいえ、{家|か}{族|ぞく}と {来|き}ました。'
        },
        {
          prompt: {
            en: 'I am going back to my home country with my family next month.',
            vi: 'Tháng sau tôi về nước cùng gia đình.'
          },
          ja: '{来|らい}{月|げつ} {家|か}{族|ぞく}と {国|くに}へ {帰|かえ}ります。'
        },
        {
          prompt: {
            en: 'Who are you going with? ...I am going alone.',
            vi: 'Anh đi với ai? ...Tôi đi một mình.'
          },
          ja: 'だれと {行|い}きますか。……{一|ひと}{人|り}で {行|い}きます。'
        }
      ]
    },
    {
      pattern: 'いつ',
      items: [
        {
          prompt: {
            en: 'When is your birthday? ...March 3rd.',
            vi: 'Sinh nhật anh là khi nào? ...Ngày 3 tháng 3.'
          },
          ja: '{誕|たん}{生|じょう}{日|び}は いつですか。……3{月|がつ}{3日|みっか}です。'
        },
        {
          prompt: {
            en: 'When did you come to Japan? ...I came in April last year.',
            vi: 'Anh đã đến Nhật khi nào? ...Tôi đã đến vào tháng 4 năm ngoái.'
          },
          ja: 'いつ {日|に}{本|ほん}へ {来|き}ましたか。……{去|きょ}{年|ねん}の 4{月|がつ}に {来|き}ました。'
        },
        {
          prompt: {
            en: 'When are you going back to your country? ...I am going back on the 15th of next month.',
            vi: 'Khi nào anh về nước? ...Tôi về vào ngày 15 tháng sau.'
          },
          ja: 'いつ {国|くに}へ {帰|かえ}りますか。……{来|らい}{月|げつ}の 15{日|にち}に {帰|かえ}ります。'
        },
        {
          prompt: {
            en: 'When is the exam? ...Next Friday.',
            vi: 'Kỳ thi là khi nào? ...Thứ sáu tuần sau.'
          },
          ja: '{試|し}{験|けん}は いつですか。……{来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}です。'
        },
        {
          prompt: {
            en: 'When did you go to Kyoto? ...I went last month.',
            vi: 'Anh đã đi đến Kyoto khi nào? ...Tôi đã đi tháng trước.'
          },
          ja: 'いつ {京|きょう}{都|と}へ {行|い}きましたか。……{先|せん}{月|げつ} {行|い}きました。'
        }
      ]
    },
    {
      pattern: '～ よ',
      items: [
        {
          prompt: {
            en: 'I am going to Kyoto tomorrow (I tell you).',
            vi: 'Ngày mai tôi đi đến Kyoto đấy.'
          },
          ja: 'あした {京|きょう}{都|と}へ {行|い}きますよ。'
        },
        {
          prompt: { en: 'This is the station (I tell you).', vi: 'Đây là nhà ga đấy.' },
          ja: 'ここは {駅|えき}ですよ。'
        },
        {
          prompt: { en: 'I will go alone (I tell you).', vi: 'Tôi sẽ đi một mình đấy.' },
          ja: '{一|ひと}{人|り}で {行|い}きますよ。'
        },
        {
          prompt: { en: 'I will go by bus (I tell you).', vi: 'Tôi sẽ đi xe buýt đấy.' },
          ja: 'バスで {行|い}きますよ。'
        },
        {
          prompt: { en: 'I will go home next week (I tell you).', vi: 'Tuần sau tôi về đấy.' },
          ja: '{来|らい}{週|しゅう} {帰|かえ}りますよ。'
        }
      ]
    },
    {
      pattern: 'そうですね',
      items: [
        {
          prompt: {
            en: 'Tomorrow is a holiday, is it not? ...Yes, that is right.',
            vi: 'Mai được nghỉ nhỉ. ...Ừ nhỉ.'
          },
          ja: 'あしたは {休|やす}みですね。……そうですね。'
        },
        {
          prompt: {
            en: "It is 5 o'clock now, isn't it? ...Yes, it is. Well then, I will go home.",
            vi: 'Bây giờ là 5 giờ nhỉ. ...Ừ nhỉ. Thế thì tôi về đây.'
          },
          ja: '{今|いま} 5{時|じ}ですね。……そうですね。じゃ、{帰|かえ}ります。'
        },
        {
          prompt: {
            en: 'This train goes to Kyoto, does it not? ...Yes, it does.',
            vi: 'Tàu này đi đến Kyoto nhỉ. ...Ừ nhỉ.'
          },
          ja: 'この {電|でん}{車|しゃ}は {京|きょう}{都|と}へ {行|い}きますね。……そうですね。'
        },
        {
          prompt: {
            en: "The bank's day off is Sunday, isn't it? ...Yes, it is.",
            vi: 'Ngày nghỉ của ngân hàng là chủ nhật nhỉ. ...Ừ nhỉ.'
          },
          ja: '{銀|ぎん}{行|こう}の {休|やす}みは {日|にち}{曜|よう}{日|び}ですね。……そうですね。'
        },
        {
          prompt: {
            en: 'That is Mr. Tanaka, is it not? ...Yes, it is.',
            vi: 'Người kia là anh Tanaka nhỉ. ...Ừ nhỉ.'
          },
          ja: 'あの {人|ひと}は {田|た}{中|なか}さんですね。……そうですね。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: "That's right. / Yes, that's true. (agreement)",
        vi: 'Ừ, nhỉ. (đồng ý, đồng cảm)'
      },
      ja: 'そうですね。'
    },
    {
      prompt: {
        en: 'Thank you very much. (for something already done, without どうも)',
        vi: 'Xin cảm ơn anh/chị rất nhiều. (khi việc đã xong, không viết どうも)'
      },
      ja: 'ありがとうございました。'
    },
    {
      prompt: { en: "You're welcome.", vi: 'Không có gì đâu (đừng bận tâm).' },
      ja: 'どういたしまして。'
    },
    {
      prompt: { en: 'platform ~', vi: 'sân ga số ~' },
      ja: '〜{番|ばん}{線|せん}'
    },
    {
      prompt: {
        en: 'next, the following (before a noun)',
        vi: 'tiếp theo, kế tiếp (đứng trước danh từ)'
      },
      ja: '{次|つぎ}の'
    },
    {
      prompt: {
        en: 'local train (stops at every station)',
        vi: 'tàu thường (dừng cả ở các ga lẻ)'
      },
      ja: '{普|ふ}{通|つう}'
    },
    {
      prompt: { en: 'express train', vi: 'tàu tốc hành' },
      ja: '{急|きゅう}{行|こう}'
    },
    {
      prompt: { en: 'limited express', vi: 'tàu tốc hành đặc biệt' },
      ja: '{特|とっ}{急|きゅう}'
    }
  ]
};
