import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson17SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-ない',
      items: [
        {
          prompt: { vi: 'Hôm nay tôi không đi làm. (thân mật)' },
          ja: '{今日|きょう}は{会|かい}{社|しゃ}へ{行|い}かない。'
        },
        {
          prompt: { vi: 'Tôi không ăn sáng. (thân mật)' },
          ja: '{朝|あさ}ごはんを{食|た}べない。'
        },
        {
          prompt: { vi: 'Tối nay tôi không xem tivi. (thân mật)' },
          ja: '{今|こん}{晩|ばん}はテレビを{見|み}ない。'
        },
        {
          prompt: { vi: 'Tuần này tôi không làm thêm giờ. (thân mật)' },
          ja: '{今|こん}{週|しゅう}は{残|ざん}{業|ぎょう}しない。'
        },
        {
          prompt: { vi: 'Anh Tanaka không đến bữa tiệc. (thân mật)' },
          ja: '{田|た}{中|なか}さんはパーティーに{来|こ}ない。'
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      items: [
        {
          prompt: { vi: 'Đừng quên báo cáo.' },
          ja: 'レポートを{忘|わす}れないでください。'
        },
        {
          prompt: { vi: 'Đừng làm mất chìa khóa.' },
          ja: '{鍵|かぎ}を{無|な}くさないでください。'
        },
        {
          prompt: { vi: 'Đừng lo.' },
          ja: '{心|しん}{配|ぱい}しないでください。'
        },
        {
          prompt: { vi: 'Đừng cởi giày ở đây.' },
          ja: 'ここで{靴|くつ}を{脱|ぬ}がないでください。'
        },
        {
          prompt: { vi: 'Ở đây cấm hút thuốc. Đừng hút thuốc.' },
          ja: 'ここは{禁|きん}{煙|えん}です。たばこを{吸|す}わないでください。'
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      items: [
        {
          prompt: { vi: 'Tôi phải nộp báo cáo.' },
          ja: 'レポートを{出|だ}さなければなりません。'
        },
        {
          prompt: { vi: 'Hôm nay tôi phải trả tiền.' },
          ja: '{今日|きょう}はお{金|かね}を{払|はら}わなければなりません。'
        },
        {
          prompt: { vi: 'Tôi phải trả cuốn sách này.' },
          ja: 'この{本|ほん}を{返|かえ}さなければなりません。'
        },
        {
          prompt: { vi: 'Tôi phải uống thuốc.' },
          ja: '{薬|くすり}を{飲|の}まなければなりません。'
        },
        {
          prompt: { vi: 'Ngày mai tôi phải đi công tác.' },
          ja: 'あした{出|しゅっ}{張|ちょう}しなければなりません。'
        }
      ]
    },
    {
      pattern: 'V-なくても いいです',
      items: [
        {
          prompt: { vi: 'Không cần cởi đồ lót.' },
          ja: '{下|した}{着|ぎ}を{脱|ぬ}がなくてもいいです。'
        },
        {
          prompt: { vi: 'Không cần mang ô đến.' },
          ja: '{傘|かさ}を{持|も}って{来|こ}なくてもいいです。'
        },
        {
          prompt: { vi: 'Hôm nay anh/chị không cần làm thêm giờ.' },
          ja: '{今日|きょう}は{残|ざん}{業|ぎょう}しなくてもいいです。'
        },
        {
          prompt: { vi: 'Không cần uống thuốc.' },
          ja: '{薬|くすり}を{飲|の}まなくてもいいです。'
        },
        {
          prompt: { vi: 'Không sao. Không cần lo.' },
          ja: '{大|だい}{丈|じょう}{夫|ぶ}です。{心|しん}{配|ぱい}しなくてもいいです。'
        }
      ]
    },
    {
      pattern: 'Topic は (を→は)',
      items: [
        {
          prompt: { vi: 'Cuốn sách quan trọng này thì tôi không mang đi.' },
          ja: 'この{大|たい}{切|せつ}な{本|ほん}は{持|も}って{行|い}きません。'
        },
        {
          prompt: { vi: 'Thuốc đó thì tôi không uống.' },
          ja: 'その{薬|くすり}は{飲|の}みません。'
        },
        {
          prompt: { vi: 'Bài tập thì tôi nộp rồi.' },
          ja: '{宿|しゅく}{題|だい}はもう{出|だ}しました。'
        },
        {
          prompt: { vi: 'Hành lý thì anh/chị để ở đây nhé.' },
          ja: '{荷|に}{物|もつ}はここに{置|お}いてください。'
        },
        {
          prompt: { vi: 'Rượu thì tôi không uống, nhưng thuốc lá thì có hút.' },
          ja: 'お{酒|さけ}は{飲|の}みませんが、たばこは{吸|す}います。'
        }
      ]
    },
    {
      pattern: 'N までに V',
      items: [
        {
          prompt: { vi: 'Cuộc họp sẽ kết thúc chậm nhất là 5 giờ.' },
          ja: '{会|かい}{議|ぎ}は{5|ご}{時|じ}までに{終|お}わります。'
        },
        {
          prompt: { vi: 'Sách thì anh/chị trả chậm nhất là thứ hai nhé.' },
          ja: '{本|ほん}は{月|げつ}{曜|よう}{日|び}までに{返|かえ}してください。'
        },
        {
          prompt: { vi: 'Chậm nhất là 3 giờ tôi phải về.' },
          ja: '{3|さん}{時|じ}までに{帰|かえ}らなければなりません。'
        },
        {
          prompt: { vi: 'Báo cáo thì tôi phải nộp chậm nhất là thứ bảy.' },
          ja: 'レポートは{土|ど}{曜|よう}{日|び}までに{出|だ}さなければなりません。'
        },
        {
          prompt: { vi: 'Chậm nhất là 7 giờ tôi phải dậy.' },
          ja: '{7|しち}{時|じ}までに{起|お}きなければなりません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Anh/Chị bị sao ạ?' },
      ja: 'どうしましたか？'
    },
    {
      prompt: { vi: 'Tôi đau họng.' },
      ja: 'のどが{痛|いた}いです。'
    },
    {
      prompt: { vi: 'Giữ gìn sức khỏe nhé.' },
      ja: 'お{大|だい}{事|じ}に。'
    }
  ]
};
