import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson5SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: {
            vi: 'Ngày mai mấy giờ anh/chị ra ga?',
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
        }
      ]
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',

      items: [
        {
          prompt: {
            vi: 'Tuần trước tôi không đi đâu cả. (dùng どこへも)',
            en: 'I did not go anywhere last week. (use どこへも)'
          },
          ja: '{先|せん}{週|しゅう}どこへも{行|い}きませんでした。'
        },
        {
          prompt: {
            vi: 'Hôm chủ nhật anh/chị đi đâu? ...Tôi không đi đâu cả. (dùng どこも)',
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
            vi: 'Anh/Chị đi với ai? ...Tôi đi một mình.',
            en: 'Who are you going with? ...I am going alone.'
          },
          ja: 'だれと{行|い}きますか？……{一人|ひとり}で{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'Time words',
      items: [
        {
          prompt: {
            vi: 'Thứ sáu tuần sau tôi về nước.',
            en: 'I am going back to my country on Friday next week.'
          },
          ja: '{来|らい}{週|しゅう}の{金|きん}{曜|よう}{日|び}に{国|くに}へ{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Tháng trước tôi đi Tokyo.',
            en: 'I went to Tokyo last month.'
          },
          ja: '{先|せん}{月|げつ}{東|とう}{京|きょう}へ{行|い}きました。'
        }
      ]
    },
    {
      pattern: 'いつ',
      items: [
        {
          prompt: {
            vi: 'Sinh nhật anh/chị là khi nào? ...Ngày 3 tháng 3.',
            en: 'When is your birthday? ...It is March 3rd.'
          },
          ja: '{誕|たん}{生|じょう}{日|び}はいつですか？……{３|さん}{月|がつ}{３日|みっか}です。'
        },
        {
          prompt: {
            vi: 'Anh/Chị đến Nhật khi nào? ...Tôi đến vào tháng 4 năm ngoái.',
            en: 'When did you come to Japan? ...I came in April last year.'
          },
          ja: 'いつ{日|に}{本|ほん}へ{来|き}ましたか？……{去|きょ}{年|ねん}の{４月|しがつ}に{来|き}ました。'
        }
      ]
    },
    {
      pattern: '〜 よ',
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
            vi: 'Chỗ này là nhà ga đấy.',
            en: 'This place is the station, you know. (use よ)'
          },
          ja: 'ここは{駅|えき}ですよ。'
        }
      ]
    },
    {
      pattern: 'そうですね',
      items: [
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
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Đúng vậy nhỉ. (đồng ý, đồng cảm)',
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
        vi: 'Không có gì. (lịch sự, đáp lời cảm ơn)',
        en: "You're welcome. (a polite reply to thanks)"
      },
      ja: 'どういたしまして。'
    }
  ]
};
