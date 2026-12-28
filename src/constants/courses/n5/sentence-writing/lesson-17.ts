import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson17SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ない',
      items: [
        {
          prompt: {
            vi: 'Hôm nay tôi không đi làm. (thân mật)',
            en: "I'm not going to the office today. (casual, use 会社)"
          },
          ja: '{今日|きょう}は{会|かい}{社|しゃ}へ{行|い}かない。'
        },
        {
          prompt: {
            vi: 'Tuần này tôi không làm thêm giờ. (thân mật)',
            en: "I'm not working overtime this week. (casual)"
          },
          ja: '{今|こん}{週|しゅう}は{残|ざん}{業|ぎょう}しない。'
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      items: [
        {
          prompt: {
            vi: 'Đừng quên bản báo cáo.',
            en: "Please don't forget the report."
          },
          ja: 'レポートを{忘|わす}れないでください。'
        },
        {
          prompt: {
            vi: 'Ở đây cấm hút thuốc. Đừng hút thuốc.',
            en: "This is a no-smoking area. Please don't smoke."
          },
          ja: 'ここは{禁|きん}{煙|えん}です。たばこを{吸|す}わないでください。'
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      items: [
        {
          prompt: {
            vi: 'Tôi phải uống thuốc.',
            en: 'I have to take medicine.'
          },
          ja: '{薬|くすり}を{飲|の}まなければなりません。'
        },
        {
          prompt: {
            vi: 'Ngày mai tôi phải đi công tác.',
            en: 'I have to go on a business trip tomorrow.'
          },
          ja: 'あした{出|しゅっ}{張|ちょう}しなければなりません。'
        }
      ]
    },
    {
      pattern: 'V-なくても いいです',
      items: [
        {
          prompt: {
            vi: 'Không cần mang ô đến.',
            en: "You don't have to bring an umbrella."
          },
          ja: '{傘|かさ}を{持|も}って{来|こ}なくてもいいです。'
        },
        {
          prompt: {
            vi: 'Không sao. Không cần lo.',
            en: "It's all right. You don't have to worry."
          },
          ja: '{大|だい}{丈|じょう}{夫|ぶ}です。{心|しん}{配|ぱい}しなくてもいいです。'
        }
      ]
    },
    {
      pattern: 'Topic は (を→は)',
      items: [
        {
          prompt: {
            vi: 'Bài tập thì tôi nộp rồi. (dùng もう)',
            en: 'I already handed in the homework. (topic: the homework)'
          },
          ja: '{宿|しゅく}{題|だい}はもう{出|だ}しました。'
        },
        {
          prompt: {
            vi: 'Rượu thì tôi không uống, nhưng thuốc lá thì có hút.',
            en: "I don't drink alcohol, but I do smoke cigarettes. (contrast the two)"
          },
          ja: 'お{酒|さけ}は{飲|の}みませんが、たばこは{吸|す}います。'
        }
      ]
    },
    {
      pattern: 'N までに V',
      items: [
        {
          prompt: {
            vi: 'Sách thì anh/chị trả chậm nhất là thứ hai nhé.',
            en: 'Please return the book by Monday. (topic: the book)'
          },
          ja: '{本|ほん}は{月|げつ}{曜|よう}{日|び}までに{返|かえ}してください。'
        },
        {
          prompt: {
            vi: 'Báo cáo thì tôi phải nộp chậm nhất là thứ bảy.',
            en: 'I have to hand in the report by Saturday. (topic: the report)'
          },
          ja: 'レポートは{土|ど}{曜|よう}{日|び}までに{出|だ}さなければなりません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/Chị bị sao ạ?',
        en: "What's the matter?"
      },
      ja: 'どうしましたか？'
    },
    {
      prompt: {
        vi: 'Tôi đau họng.',
        en: 'My throat hurts.'
      },
      ja: 'のどが{痛|いた}いです。'
    },
    {
      prompt: {
        vi: 'Giữ gìn sức khỏe nhé. (nói với người đang ốm)',
        en: 'Take care of yourself. (to someone who is sick)'
      },
      ja: 'お{大|だい}{事|じ}に。'
    }
  ]
};
