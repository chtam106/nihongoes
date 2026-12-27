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
            vi: 'Tôi không ăn sáng. (thân mật)',
            en: "I don't eat breakfast. (casual)"
          },
          ja: '{朝|あさ}ごはんを{食|た}べない。'
        },
        {
          prompt: {
            vi: 'Tối nay tôi không xem tivi. (thân mật)',
            en: "I'm not watching TV tonight. (casual)"
          },
          ja: '{今|こん}{晩|ばん}はテレビを{見|み}ない。'
        },
        {
          prompt: {
            vi: 'Tuần này tôi không làm thêm giờ. (thân mật)',
            en: "I'm not working overtime this week. (casual)"
          },
          ja: '{今|こん}{週|しゅう}は{残|ざん}{業|ぎょう}しない。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka không đến bữa tiệc. (thân mật)',
            en: "Mr. Tanaka isn't coming to the party. (casual)"
          },
          ja: '{田|た}{中|なか}さんはパーティーに{来|こ}ない。'
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      items: [
        {
          prompt: {
            vi: 'Đừng quên báo cáo.',
            en: "Please don't forget the report."
          },
          ja: 'レポートを{忘|わす}れないでください。'
        },
        {
          prompt: {
            vi: 'Đừng làm mất chìa khóa.',
            en: "Please don't lose the key."
          },
          ja: '{鍵|かぎ}を{無|な}くさないでください。'
        },
        {
          prompt: {
            vi: 'Đừng lo.',
            en: "Please don't worry."
          },
          ja: '{心|しん}{配|ぱい}しないでください。'
        },
        {
          prompt: {
            vi: 'Đừng cởi giày ở đây.',
            en: "Please don't take off your shoes here."
          },
          ja: 'ここで{靴|くつ}を{脱|ぬ}がないでください。'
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
            vi: 'Tôi phải nộp báo cáo.',
            en: 'I have to hand in the report.'
          },
          ja: 'レポートを{出|だ}さなければなりません。'
        },
        {
          prompt: {
            vi: 'Hôm nay tôi phải trả tiền.',
            en: 'I have to pay the money today.'
          },
          ja: '{今日|きょう}はお{金|かね}を{払|はら}わなければなりません。'
        },
        {
          prompt: {
            vi: 'Tôi phải trả cuốn sách này.',
            en: 'I have to return this book.'
          },
          ja: 'この{本|ほん}を{返|かえ}さなければなりません。'
        },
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
            vi: 'Không cần cởi đồ lót.',
            en: "You don't have to take off your underwear."
          },
          ja: '{下|した}{着|ぎ}を{脱|ぬ}がなくてもいいです。'
        },
        {
          prompt: {
            vi: 'Không cần mang ô đến.',
            en: "You don't have to bring an umbrella."
          },
          ja: '{傘|かさ}を{持|も}って{来|こ}なくてもいいです。'
        },
        {
          prompt: {
            vi: 'Hôm nay anh/chị không cần làm thêm giờ.',
            en: "You don't have to work overtime today."
          },
          ja: '{今日|きょう}は{残|ざん}{業|ぎょう}しなくてもいいです。'
        },
        {
          prompt: {
            vi: 'Không cần uống thuốc.',
            en: "You don't have to take medicine."
          },
          ja: '{薬|くすり}を{飲|の}まなくてもいいです。'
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
            vi: 'Cuốn sách quan trọng này thì tôi không mang đi.',
            en: "I won't take this important book with me. (topic: the book)"
          },
          ja: 'この{大|たい}{切|せつ}な{本|ほん}は{持|も}って{行|い}きません。'
        },
        {
          prompt: {
            vi: 'Thuốc đó thì tôi không uống.',
            en: "I won't take that medicine. (topic: the medicine)"
          },
          ja: 'その{薬|くすり}は{飲|の}みません。'
        },
        {
          prompt: {
            vi: 'Bài tập thì tôi nộp rồi.',
            en: 'I already handed in the homework. (topic: the homework)'
          },
          ja: '{宿|しゅく}{題|だい}はもう{出|だ}しました。'
        },
        {
          prompt: {
            vi: 'Hành lý thì anh/chị để ở đây nhé.',
            en: 'Please put your luggage here. (topic: the luggage)'
          },
          ja: '{荷|に}{物|もつ}はここに{置|お}いてください。'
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
            vi: 'Cuộc họp sẽ kết thúc chậm nhất là 5 giờ.',
            en: 'The meeting will end by 5.'
          },
          ja: '{会|かい}{議|ぎ}は{５|ご}{時|じ}までに{終|お}わります。'
        },
        {
          prompt: {
            vi: 'Sách thì anh/chị trả chậm nhất là thứ hai nhé.',
            en: 'Please return the book by Monday. (topic: the book)'
          },
          ja: '{本|ほん}は{月|げつ}{曜|よう}{日|び}までに{返|かえ}してください。'
        },
        {
          prompt: {
            vi: 'Chậm nhất là 3 giờ tôi phải về.',
            en: 'I have to go home by 3.'
          },
          ja: '{３|さん}{時|じ}までに{帰|かえ}らなければなりません。'
        },
        {
          prompt: {
            vi: 'Báo cáo thì tôi phải nộp chậm nhất là thứ bảy.',
            en: 'I have to hand in the report by Saturday. (topic: the report)'
          },
          ja: 'レポートは{土|ど}{曜|よう}{日|び}までに{出|だ}さなければなりません。'
        },
        {
          prompt: {
            vi: 'Chậm nhất là 7 giờ tôi phải dậy.',
            en: 'I have to get up by 7.'
          },
          ja: '{７時|しちじ}までに{起|お}きなければなりません。'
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
        vi: 'Giữ gìn sức khỏe nhé.',
        en: 'Take care of yourself. (to someone who is sick)'
      },
      ja: 'お{大|だい}{事|じ}に。'
    }
  ]
};
