import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson5SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: 'Tôi đi học.',
          ja: '{学|がっ}{校|こう}へ{行|い}きます。'
        },
        {
          prompt: 'Buổi chiều tôi đi siêu thị.',
          ja: '{午|ご}{後|ご}スーパーへ{行|い}きます。'
        },
        {
          prompt: 'Ngày mai mấy giờ anh ra ga?',
          ja: 'あした{何|なん}{時|じ}に{駅|えき}へ{行|い}きますか？'
        },
        {
          prompt: 'Tôi đã đến Nhật Bản. (nói khi đang ở Nhật)',
          ja: '{日|に}{本|ほん}へ{来|き}ました。'
        },
        {
          prompt: 'Tôi về nhà.',
          ja: '{家|うち}へ{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',

      items: [
        {
          prompt: 'Hôm nay tôi không đi đâu cả. Tôi học bài. (dùng 今日は, どこも)',
          ja: '{今日|きょう}はどこも{行|い}きません。{勉|べん}{強|きょう}します。'
        },
        {
          prompt: 'Hôm chủ nhật tôi không đi đâu cả. (dùng どこへも)',
          ja: '{日|にち}{曜|よう}{日|び}どこへも{行|い}きませんでした。'
        },
        {
          prompt: 'Tuần trước tôi không đi đâu cả. (dùng どこへも)',
          ja: '{先|せん}{週|しゅう}どこへも{行|い}きませんでした。'
        },
        {
          prompt: 'Hôm qua không ai đến cả.',
          ja: 'きのうだれも{来|き}ませんでした。'
        },
        {
          prompt: 'Hôm chủ nhật anh đi đâu? ...Tôi không đi đâu cả. (dùng どこも)',
          ja: '{日|にち}{曜|よう}{日|び}どこへ{行|い}きましたか？……どこも{行|い}きませんでした。'
        }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: 'Ngày nào tôi cũng đi làm bằng tàu điện. (dùng 会社)',
          ja: '{毎|まい}{日|にち}、{電|でん}{車|しゃ}で{会|かい}{社|しゃ}へ{行|い}きます。'
        },
        {
          prompt: 'Tuần sau tôi đi Osaka bằng tàu Shinkansen.',
          ja: '{来|らい}{週|しゅう}、{新|しん}{幹|かん}{線|せん}で{大|おお}{阪|さか}へ{行|い}きます。'
        },
        {
          prompt: 'Hôm qua tôi đi học bằng xe buýt.',
          ja: 'きのう、バスで{学|がっ}{校|こう}へ{行|い}きました。'
        },
        {
          prompt: 'Tối nào tôi cũng về nhà bằng taxi.',
          ja: '{毎|まい}{晩|ばん}、タクシーで{家|うち}へ{帰|かえ}ります。'
        },
        {
          prompt: 'Hôm qua tôi đi bộ từ ga về.',
          ja: 'きのう、{駅|えき}から{歩|ある}いて{帰|かえ}りました。'
        }
      ]
    },
    {
      pattern: 'N と V',
      items: [
        {
          prompt: 'Ngày mai tôi đi bảo tàng mỹ thuật với bạn bè.',
          ja: 'あした、{友|とも}{達|だち}と{美|び}{術|じゅつ}{館|かん}へ{行|い}きます。'
        },
        {
          prompt: 'Chủ nhật tôi đã đi Kyoto với bạn trai.',
          ja: '{日|にち}{曜|よう}{日|び}、{彼|かれ}と{京|きょう}{都|と}へ{行|い}きました。'
        },
        {
          prompt: 'Hôm qua anh đến một mình à? ...Không, tôi đến cùng gia đình.',
          ja: 'きのう{一|ひと}{人|り}で{来|き}ましたか？……いいえ、{家|か}{族|ぞく}と{来|き}ました。'
        },
        {
          prompt: 'Tháng sau tôi về nước cùng gia đình.',
          ja: '{来|らい}{月|げつ}、{家|か}{族|ぞく}と{国|くに}へ{帰|かえ}ります。'
        },
        {
          prompt: 'Anh đi với ai? ...Tôi đi một mình.',
          ja: 'だれと{行|い}きますか？……{一|ひと}{人|り}で{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'いつ',
      items: [
        {
          prompt: 'Sinh nhật anh là khi nào? ...Ngày 3 tháng 3.',
          ja: '{誕|たん}{生|じょう}{日|び}はいつですか？……{3|さん}{月|がつ}{3日|みっか}です。'
        },
        {
          prompt: 'Anh đến Nhật khi nào? ...Tôi đến vào tháng 4 năm ngoái.',
          ja: 'いつ{日|に}{本|ほん}へ{来|き}ましたか？……{去|きょ}{年|ねん}の{4月|しがつ}に{来|き}ました。'
        },
        {
          prompt: 'Khi nào anh về nước? ...Tôi về vào ngày 15 tháng sau.',
          ja: 'いつ{国|くに}へ{帰|かえ}りますか？……{来|らい}{月|げつ}の{15|じゅうご}{日|にち}に{帰|かえ}ります。'
        },
        {
          prompt: 'Kỳ thi là khi nào? ...Thứ sáu tuần sau.',
          ja: '{試|し}{験|けん}はいつですか？……{来|らい}{週|しゅう}の{金|きん}{曜|よう}{日|び}です。'
        },
        {
          prompt: 'Anh đi Kyoto khi nào? ...Tôi đi tháng trước.',
          ja: 'いつ{京|きょう}{都|と}へ{行|い}きましたか？……{先|せん}{月|げつ}{行|い}きました。'
        }
      ]
    },
    {
      pattern: '～ よ',
      items: [
        {
          prompt: 'Ngày mai tôi đi Kyoto đấy.',
          ja: 'あした{京|きょう}{都|と}へ{行|い}きますよ。'
        },
        {
          prompt: 'Đây là nhà ga đấy.',
          ja: 'ここは{駅|えき}ですよ。'
        },
        {
          prompt: 'Tôi sẽ đi một mình đấy.',
          ja: '{一|ひと}{人|り}で{行|い}きますよ。'
        },
        {
          prompt: 'Tôi sẽ đi xe buýt đấy.',
          ja: 'バスで{行|い}きますよ。'
        },
        {
          prompt: 'Tuần sau tôi về nước đấy.',
          ja: '{来|らい}{週|しゅう}、{国|くに}へ{帰|かえ}りますよ。'
        }
      ]
    },
    {
      pattern: 'そうですね',
      items: [
        {
          prompt: 'Ngày mai được nghỉ nhỉ. ...Ừ nhỉ. (dùng 休みです)',
          ja: 'あしたは{休|やす}みですね。……そうですね。'
        },
        {
          prompt: 'Bây giờ là 5 giờ nhỉ. ...Ừ nhỉ. Thế thì tôi về đây.',
          ja: '{今|いま}{5|ご}{時|じ}ですね。……そうですね。じゃ、{帰|かえ}ります。'
        },
        {
          prompt: 'Tàu này đi Kyoto nhỉ. ...Ừ nhỉ.',
          ja: 'この{電|でん}{車|しゃ}は{京|きょう}{都|と}へ{行|い}きますね。……そうですね。'
        },
        {
          prompt: 'Ngày nghỉ của ngân hàng là chủ nhật nhỉ. ...Ừ nhỉ.',
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{日|にち}{曜|よう}{日|び}ですね。……そうですね。'
        },
        {
          prompt: 'Người kia là anh Tanaka nhỉ. ...Ừ nhỉ.',
          ja: 'あの{人|ひと}は{田|た}{中|なか}さんですね。……そうですね。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Ừ nhỉ. (đồng ý, đồng cảm)',
      ja: 'そうですね。'
    },
    {
      prompt: 'Xin cảm ơn anh/chị. (khi việc đã xong, không viết どうも)',
      ja: 'ありがとうございました。'
    },
    {
      prompt: 'Không có chi. (lịch sự, đáp lời cảm ơn)',
      ja: 'どういたしまして。'
    }
  ]
};
