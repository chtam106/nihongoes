import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson5SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: {
            vi: 'Tôi đi học.',
            en: 'I go to school.'
          },
          ja: '{学|がっ}{校|こう}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Buổi chiều tôi đi siêu thị.',
            en: 'I am going to the supermarket in the afternoon.'
          },
          ja: '{午|ご}{後|ご}スーパーへ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Ngày mai mấy giờ anh ra ga?',
            en: 'What time are you going to the station tomorrow?'
          },
          ja: 'あした{何|なん}{時|じ}に{駅|えき}へ{行|い}きますか？'
        },
        {
          prompt: {
            vi: 'Tôi đã đến Nhật Bản. (nói khi đang ở Nhật)',
            en: 'I came to Japan. (said while in Japan)'
          },
          ja: '{日|に}{本|ほん}へ{来|き}ました。'
        },
        {
          prompt: {
            vi: 'Tôi về nhà.',
            en: 'I am going home.'
          },
          ja: '{家|うち}へ{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',

      items: [
        {
          prompt: {
            vi: 'Hôm nay tôi không đi đâu cả. Tôi học bài. (dùng 今日は, どこも)',
            en: 'I am not going anywhere today. I am going to study. (use 今日は, どこも)'
          },
          ja: '{今日|きょう}はどこも{行|い}きません。{勉|べん}{強|きょう}します。'
        },
        {
          prompt: {
            vi: 'Hôm chủ nhật tôi không đi đâu cả. (dùng どこへも)',
            en: 'I did not go anywhere on Sunday. (use どこへも)'
          },
          ja: '{日|にち}{曜|よう}{日|び}どこへも{行|い}きませんでした。'
        },
        {
          prompt: {
            vi: 'Tuần trước tôi không đi đâu cả. (dùng どこへも)',
            en: 'I did not go anywhere last week. (use どこへも)'
          },
          ja: '{先|せん}{週|しゅう}どこへも{行|い}きませんでした。'
        },
        {
          prompt: {
            vi: 'Hôm qua không ai đến cả.',
            en: 'No one came yesterday.'
          },
          ja: 'きのうだれも{来|き}ませんでした。'
        },
        {
          prompt: {
            vi: 'Hôm chủ nhật anh đi đâu? ...Tôi không đi đâu cả. (dùng どこも)',
            en: 'Where did you go on Sunday? ...I did not go anywhere. (use どこも)'
          },
          ja: '{日|にち}{曜|よう}{日|び}どこへ{行|い}きましたか？……どこも{行|い}きませんでした。'
        }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: {
            vi: 'Ngày nào tôi cũng đi làm bằng tàu điện. (dùng 会社)',
            en: 'I go to work by train every day. (use 会社)'
          },
          ja: '{毎|まい}{日|にち}、{電|でん}{車|しゃ}で{会|かい}{社|しゃ}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tuần sau tôi đi Osaka bằng tàu Shinkansen.',
            en: 'I am going to Osaka by Shinkansen next week.'
          },
          ja: '{来|らい}{週|しゅう}、{新|しん}{幹|かん}{線|せん}で{大|おお}{阪|さか}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi đi học bằng xe buýt.',
            en: 'Yesterday I went to school by bus.'
          },
          ja: 'きのう、バスで{学|がっ}{校|こう}へ{行|い}きました。'
        },
        {
          prompt: {
            vi: 'Tối nào tôi cũng về nhà bằng taxi.',
            en: 'I go home by taxi every night.'
          },
          ja: '{毎|まい}{晩|ばん}、タクシーで{家|うち}へ{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi đi bộ từ ga về.',
            en: 'Yesterday I walked home from the station.'
          },
          ja: 'きのう、{駅|えき}から{歩|ある}いて{帰|かえ}りました。'
        }
      ]
    },
    {
      pattern: 'N と V',
      items: [
        {
          prompt: {
            vi: 'Ngày mai tôi đi bảo tàng mỹ thuật với bạn bè.',
            en: 'Tomorrow I am going to the art museum with a friend.'
          },
          ja: 'あした、{友|とも}{達|だち}と{美|び}{術|じゅつ}{館|かん}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Chủ nhật tôi đã đi Kyoto với bạn trai.',
            en: 'I went to Kyoto with my boyfriend on Sunday.'
          },
          ja: '{日|にち}{曜|よう}{日|び}、{彼|かれ}と{京|きょう}{都|と}へ{行|い}きました。'
        },
        {
          prompt: {
            vi: 'Hôm qua anh đến một mình à? ...Không, tôi đến cùng gia đình.',
            en: 'Did you come alone yesterday? ...No, I came with my family.'
          },
          ja: 'きのう{一|ひと}{人|り}で{来|き}ましたか？……いいえ、{家|か}{族|ぞく}と{来|き}ました。'
        },
        {
          prompt: {
            vi: 'Tháng sau tôi về nước cùng gia đình.',
            en: 'I am going back to my country with my family next month.'
          },
          ja: '{来|らい}{月|げつ}、{家|か}{族|ぞく}と{国|くに}へ{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Anh đi với ai? ...Tôi đi một mình.',
            en: 'Who are you going with? ...I am going alone.'
          },
          ja: 'だれと{行|い}きますか？……{一|ひと}{人|り}で{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'いつ',
      items: [
        {
          prompt: {
            vi: 'Sinh nhật anh là khi nào? ...Ngày 3 tháng 3.',
            en: 'When is your birthday? ...It is March 3rd.'
          },
          ja: '{誕|たん}{生|じょう}{日|び}はいつですか？……{３|さん}{月|がつ}{３日|みっか}です。'
        },
        {
          prompt: {
            vi: 'Anh đến Nhật khi nào? ...Tôi đến vào tháng 4 năm ngoái.',
            en: 'When did you come to Japan? ...I came in April last year.'
          },
          ja: 'いつ{日|に}{本|ほん}へ{来|き}ましたか？……{去|きょ}{年|ねん}の{４月|しがつ}に{来|き}ました。'
        },
        {
          prompt: {
            vi: 'Khi nào anh về nước? ...Tôi về vào ngày 15 tháng sau.',
            en: 'When are you going back to your country? ...I am going back on the 15th of next month.'
          },
          ja: 'いつ{国|くに}へ{帰|かえ}りますか？……{来|らい}{月|げつ}の{１５|じゅうご}{日|にち}に{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Kỳ thi là khi nào? ...Thứ sáu tuần sau.',
            en: 'When is the exam? ...It is on Friday next week.'
          },
          ja: '{試|し}{験|けん}はいつですか？……{来|らい}{週|しゅう}の{金|きん}{曜|よう}{日|び}です。'
        },
        {
          prompt: {
            vi: 'Anh đi Kyoto khi nào? ...Tôi đi tháng trước.',
            en: 'When did you go to Kyoto? ...I went last month.'
          },
          ja: 'いつ{京|きょう}{都|と}へ{行|い}きましたか？……{先|せん}{月|げつ}{行|い}きました。'
        }
      ]
    },
    {
      pattern: '～ よ',
      items: [
        {
          prompt: {
            vi: 'Ngày mai tôi đi Kyoto đấy.',
            en: 'I am going to Kyoto tomorrow, you know. (use よ)'
          },
          ja: 'あした{京|きょう}{都|と}へ{行|い}きますよ。'
        },
        {
          prompt: {
            vi: 'Đây là nhà ga đấy.',
            en: 'This place is the station, you know. (use よ)'
          },
          ja: 'ここは{駅|えき}ですよ。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ đi một mình đấy.',
            en: 'I am going alone, you know. (use よ)'
          },
          ja: '{一|ひと}{人|り}で{行|い}きますよ。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ đi xe buýt đấy.',
            en: 'I am going by bus, you know. (use よ)'
          },
          ja: 'バスで{行|い}きますよ。'
        },
        {
          prompt: {
            vi: 'Tuần sau tôi về nước đấy.',
            en: 'I am going back to my country next week, you know. (use よ)'
          },
          ja: '{来|らい}{週|しゅう}、{国|くに}へ{帰|かえ}りますよ。'
        }
      ]
    },
    {
      pattern: 'そうですね',
      items: [
        {
          prompt: {
            vi: 'Ngày mai được nghỉ nhỉ. ...Ừ nhỉ. (dùng 休みです)',
            en: "Tomorrow is a day off, isn't it? ...That's true. (use 休みです)"
          },
          ja: 'あしたは{休|やす}みですね。……そうですね。'
        },
        {
          prompt: {
            vi: 'Bây giờ là 5 giờ nhỉ. ...Ừ nhỉ. Thế thì tôi về đây.',
            en: "It is 5 o'clock now, isn't it? ...That's true. Well then, I am going home. (use 帰ります)"
          },
          ja: '{今|いま}{５|ご}{時|じ}ですね。……そうですね。じゃ、{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Tàu này đi Kyoto nhỉ. ...Ừ nhỉ.',
            en: "This train goes to Kyoto, doesn't it? ...That's true."
          },
          ja: 'この{電|でん}{車|しゃ}は{京|きょう}{都|と}へ{行|い}きますね。……そうですね。'
        },
        {
          prompt: {
            vi: 'Ngày nghỉ của ngân hàng là chủ nhật nhỉ. ...Ừ nhỉ.',
            en: "The bank's day off is Sunday, isn't it? ...That's true."
          },
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{日|にち}{曜|よう}{日|び}ですね。……そうですね。'
        },
        {
          prompt: {
            vi: 'Người kia là anh Tanaka nhỉ. ...Ừ nhỉ.',
            en: "That person over there is Mr. Tanaka, isn't he? ...That's true."
          },
          ja: 'あの{人|ひと}は{田|た}{中|なか}さんですね。……そうですね。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Ừ nhỉ. (đồng ý, đồng cảm)',
        en: "That's true. / Right. (agreeing, sharing a feeling)"
      },
      ja: 'そうですね。'
    },
    {
      prompt: {
        vi: 'Xin cảm ơn anh/chị. (khi việc đã xong, không viết どうも)',
        en: 'Thank you very much. (for something already done, do not write どうも)'
      },
      ja: 'ありがとうございました。'
    },
    {
      prompt: {
        vi: 'Không có chi. (lịch sự, đáp lời cảm ơn)',
        en: "You're welcome. (a polite reply to thanks)"
      },
      ja: 'どういたしまして。'
    }
  ]
};
