import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson5SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: { vi: 'Tôi đi học.' },
          ja: '{学|がっ}{校|こう}へ{行|い}きます。'
        },
        {
          prompt: { vi: 'Buổi chiều tôi đi siêu thị.' },
          ja: '{午|ご}{後|ご}スーパーへ{行|い}きます。'
        },
        {
          prompt: { vi: 'Ngày mai mấy giờ anh ra ga?' },
          ja: 'あした{何|なん}{時|じ}に{駅|えき}へ{行|い}きますか？'
        },
        {
          prompt: { vi: 'Tôi đã đến Nhật Bản.' },
          ja: '{日|に}{本|ほん}へ{来|き}ました。'
        },
        {
          prompt: { vi: 'Tôi về nhà.' },
          ja: '{家|うち}へ{帰|かえ}ります。'
        }
      ]
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',

      items: [
        {
          prompt: { vi: 'Hôm nay tôi không đi đâu cả. Tôi nghỉ. (dùng 今日は, どこも)' },
          ja: '{今日|きょう}はどこも{行|い}きません。{休|やす}みます。'
        },
        {
          prompt: { vi: 'Hôm chủ nhật tôi không đi đâu cả. (dùng どこへも)' },
          ja: '{日|にち}{曜|よう}{日|び}どこへも{行|い}きませんでした。'
        },
        {
          prompt: { vi: 'Tuần trước tôi không đi đâu cả. (dùng どこへも)' },
          ja: '{先|せん}{週|しゅう}どこへも{行|い}きませんでした。'
        },
        {
          prompt: { vi: 'Hôm qua không ai đến cả.' },
          ja: 'きのうだれも{来|き}ませんでした。'
        },
        {
          prompt: { vi: 'Hôm chủ nhật anh đi đâu? ...Tôi không đi đâu cả. (dùng どこも)' },
          ja: '{日|にち}{曜|よう}{日|び}どこへ{行|い}きましたか？……どこも{行|い}きませんでした。'
        }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: { vi: 'Ngày nào tôi cũng đi làm bằng tàu điện. (dùng 会社)' },
          ja: '{毎|まい}{日|にち}、{電|でん}{車|しゃ}で{会|かい}{社|しゃ}へ{行|い}きます。'
        },
        {
          prompt: { vi: 'Tuần sau tôi đi Osaka bằng tàu Shinkansen.' },
          ja: '{来|らい}{週|しゅう}、{新|しん}{幹|かん}{線|せん}で{大|おお}{阪|さか}へ{行|い}きます。'
        },
        {
          prompt: { vi: 'Hôm qua tôi đi học bằng xe buýt.' },
          ja: 'きのう、バスで{学|がっ}{校|こう}へ{行|い}きました。'
        },
        {
          prompt: { vi: 'Tối nào tôi cũng về nhà bằng taxi.' },
          ja: '{毎|まい}{晩|ばん}、タクシーで{家|うち}へ{帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Tôi đã đi bộ từ ga về nhà.' },
          ja: '{駅|えき}から{歩|ある}いて{帰|かえ}りました。'
        }
      ]
    },
    {
      pattern: 'N と V',
      items: [
        {
          prompt: { vi: 'Ngày mai tôi đi bảo tàng mỹ thuật với bạn bè.' },
          ja: 'あした、{友|とも}{達|だち}と{美|び}{術|じゅつ}{館|かん}へ{行|い}きます。'
        },
        {
          prompt: { vi: 'Chủ nhật tôi đã đi Kyoto với bạn trai.' },
          ja: '{日|にち}{曜|よう}{日|び}、{彼|かれ}と{京|きょう}{都|と}へ{行|い}きました。'
        },
        {
          prompt: { vi: 'Anh đã đến một mình à? ...Không, tôi đã đến cùng gia đình.' },
          ja: '{一|ひと}{人|り}で{来|き}ましたか？……いいえ、{家|か}{族|ぞく}と{来|き}ました。'
        },
        {
          prompt: { vi: 'Tháng sau tôi về nước cùng gia đình.' },
          ja: '{来|らい}{月|げつ}、{家|か}{族|ぞく}と{国|くに}へ{帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Anh đi với ai? ...Tôi đi một mình.' },
          ja: 'だれと{行|い}きますか？……{一|ひと}{人|り}で{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'いつ',
      items: [
        {
          prompt: { vi: 'Sinh nhật anh là khi nào? ...Ngày 3 tháng 3.' },
          ja: '{誕|たん}{生|じょう}{日|び}はいつですか？……{3|さん}{月|がつ}{3日|みっか}です。'
        },
        {
          prompt: { vi: 'Anh đến Nhật khi nào? ...Tôi đến vào tháng 4 năm ngoái.' },
          ja: 'いつ{日|に}{本|ほん}へ{来|き}ましたか？……{去|きょ}{年|ねん}の{4月|しがつ}に{来|き}ました。'
        },
        {
          prompt: { vi: 'Khi nào anh về nước? ...Tôi về vào ngày 15 tháng sau.' },
          ja: 'いつ{国|くに}へ{帰|かえ}りますか？……{来|らい}{月|げつ}の{15|じゅうご}{日|にち}に{帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Kỳ thi là khi nào? ...Thứ sáu tuần sau.' },
          ja: '{試|し}{験|けん}はいつですか？……{来|らい}{週|しゅう}の{金|きん}{曜|よう}{日|び}です。'
        },
        {
          prompt: { vi: 'Anh đi Kyoto khi nào? ...Tôi đi tháng trước.' },
          ja: 'いつ{京|きょう}{都|と}へ{行|い}きましたか？……{先|せん}{月|げつ}{行|い}きました。'
        }
      ]
    },
    {
      pattern: '～ よ',
      items: [
        {
          prompt: { vi: 'Ngày mai tôi đi Kyoto đấy.' },
          ja: 'あした{京|きょう}{都|と}へ{行|い}きますよ。'
        },
        {
          prompt: { vi: 'Đây là nhà ga đấy.' },
          ja: 'ここは{駅|えき}ですよ。'
        },
        {
          prompt: { vi: 'Tôi sẽ đi một mình đấy.' },
          ja: '{一|ひと}{人|り}で{行|い}きますよ。'
        },
        {
          prompt: { vi: 'Tôi sẽ đi xe buýt đấy.' },
          ja: 'バスで{行|い}きますよ。'
        },
        {
          prompt: { vi: 'Tuần sau tôi về đấy.' },
          ja: '{来|らい}{週|しゅう}{帰|かえ}りますよ。'
        }
      ]
    },
    {
      pattern: 'そうですね',
      items: [
        {
          prompt: { vi: 'Ngày mai được nghỉ nhỉ. ...Ừ nhỉ. (dùng 休みです)' },
          ja: 'あしたは{休|やす}みですね。……そうですね。'
        },
        {
          prompt: { vi: 'Bây giờ là 5 giờ nhỉ. ...Ừ nhỉ. Thế thì tôi về đây.' },
          ja: '{今|いま}{5|ご}{時|じ}ですね。……そうですね。じゃ、{帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Tàu này đi Kyoto nhỉ. ...Ừ nhỉ.' },
          ja: 'この{電|でん}{車|しゃ}は{京|きょう}{都|と}へ{行|い}きますね。……そうですね。'
        },
        {
          prompt: { vi: 'Ngày nghỉ của ngân hàng là chủ nhật nhỉ. ...Ừ nhỉ.' },
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{日|にち}{曜|よう}{日|び}ですね。……そうですね。'
        },
        {
          prompt: { vi: 'Người kia là anh Tanaka nhỉ. ...Ừ nhỉ.' },
          ja: 'あの{人|ひと}は{田|た}{中|なか}さんですね。……そうですね。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Ừ nhỉ. (đồng ý, đồng cảm)' },
      ja: 'そうですね。'
    },
    {
      prompt: { vi: 'Xin cảm ơn anh/chị rất nhiều. (khi việc đã xong, không viết どうも)' },
      ja: 'ありがとうございました。'
    },
    {
      prompt: { vi: 'Không có chi. (câu đầy đủ, lịch sự, đáp lời cảm ơn)' },
      ja: 'どういたしまして。'
    }
  ]
};
