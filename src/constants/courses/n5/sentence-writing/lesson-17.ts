import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson17SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-ない',
      items: [
        {
          prompt: {
            en: 'I am not going to the office today. (casual)',
            vi: 'Hôm nay tôi không đi làm. (thân mật)'
          },
          ja: '{今日|きょう}は {会|かい}{社|しゃ}へ {行|い}かない。'
        },
        {
          prompt: { en: 'I do not eat breakfast. (casual)', vi: 'Tôi không ăn sáng. (thân mật)' },
          ja: '{朝|あさ}ごはんは {食|た}べない。'
        },
        {
          prompt: {
            en: 'I am not going anywhere tonight. (casual)',
            vi: 'Tối nay tôi không đi đâu cả. (thân mật)'
          },
          ja: '{今|こん}{晩|ばん}は どこへも {行|い}かない。'
        },
        {
          prompt: {
            en: 'I am not working overtime this week. (casual)',
            vi: 'Tuần này tôi không làm thêm giờ. (thân mật)'
          },
          ja: '{今|こん}{週|しゅう}は {残|ざん}{業|ぎょう}しない。'
        },
        {
          prompt: {
            en: 'Mr. Tanaka is not coming to the party. (casual)',
            vi: 'Anh Tanaka không đến bữa tiệc. (thân mật)'
          },
          ja: '{田|た}{中|なか}さんは パーティーに {来|こ}ない。'
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      items: [
        {
          prompt: { en: 'Please do not forget the report.', vi: 'Đừng quên báo cáo.' },
          ja: 'レポートを {忘|わす}れないで ください。'
        },
        {
          prompt: { en: 'Please do not lose the key.', vi: 'Đừng làm mất chìa khóa.' },
          ja: '{鍵|かぎ}を {無|な}くさないで ください。'
        },
        {
          prompt: { en: 'Please do not worry.', vi: 'Đừng lo lắng.' },
          ja: '{心|しん}{配|ぱい}しないで ください。'
        },
        {
          prompt: {
            en: 'Please do not take off your jacket here.',
            vi: 'Ở đây đừng cởi áo khoác.'
          },
          ja: 'ここで {上|うわ}{着|ぎ}を {脱|ぬ}がないで ください。'
        },
        {
          prompt: {
            en: 'This is a no-smoking area. Please do not smoke.',
            vi: 'Đây là khu cấm hút thuốc. Đừng hút thuốc.'
          },
          ja: 'ここは {禁|きん}{煙|えん}です。{吸|す}わないで ください。'
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      items: [
        {
          prompt: { en: 'I have to submit the report.', vi: 'Tôi phải nộp báo cáo.' },
          ja: 'レポートを {出|だ}さなければ なりません。'
        },
        {
          prompt: { en: 'I have to pay the money today.', vi: 'Hôm nay tôi phải trả tiền.' },
          ja: '{今日|きょう} お{金|かね}を {払|はら}わなければ なりません。'
        },
        {
          prompt: { en: 'I have to return this book.', vi: 'Tôi phải trả cuốn sách này.' },
          ja: 'この {本|ほん}を {返|かえ}さなければ なりません。'
        },
        {
          prompt: { en: 'I have to take medicine.', vi: 'Tôi phải uống thuốc.' },
          ja: '{薬|くすり}を {飲|の}まなければ なりません。'
        },
        {
          prompt: {
            en: 'I have to go on a business trip tomorrow.',
            vi: 'Ngày mai tôi phải đi công tác.'
          },
          ja: '{明|あ}{日|した} {出|しゅっ}{張|ちょう}しなければ なりません。'
        }
      ]
    },
    {
      pattern: 'V-なくても いいです',
      items: [
        {
          prompt: {
            en: 'You do not have to take off your underwear.',
            vi: 'Không cần cởi đồ lót.'
          },
          ja: '{下|した}{着|ぎ}を {脱|ぬ}がなくても いいです。'
        },
        {
          prompt: { en: 'You do not have to bring an umbrella.', vi: 'Không cần mang ô đến.' },
          ja: '{傘|かさ}を {持|も}って{来|こ}なくても いいです。'
        },
        {
          prompt: {
            en: 'You do not have to work overtime today.',
            vi: 'Hôm nay không cần làm thêm giờ.'
          },
          ja: '{今日|きょう}は {残|ざん}{業|ぎょう}しなくても いいです。'
        },
        {
          prompt: { en: 'You do not have to take medicine.', vi: 'Không cần uống thuốc.' },
          ja: '{薬|くすり}を {飲|の}まなくても いいです。'
        },
        {
          prompt: {
            en: 'It is all right. You do not have to worry.',
            vi: 'Không sao. Không cần lo.'
          },
          ja: '{大|だい}{丈|じょう}{夫|ぶ}です。{心|しん}{配|ぱい}しなくても いいです。'
        }
      ]
    },
    {
      pattern: 'Topic は (を→は)',
      items: [
        {
          prompt: {
            en: 'I will not take this important book.',
            vi: 'Cuốn sách quan trọng này thì tôi không mang đi.'
          },
          ja: 'この {大|たい}{切|せつ}な {本|ほん}は {持|も}って{行|い}きません。'
        },
        {
          prompt: { en: 'I will not drink that medicine.', vi: 'Thuốc kia thì tôi không uống.' },
          ja: 'その {薬|くすり}は {飲|の}みません。'
        },
        {
          prompt: { en: 'I already handed in the homework.', vi: 'Bài tập thì tôi nộp rồi.' },
          ja: '{宿|しゅく}{題|だい}は もう {出|だ}しました。'
        },
        {
          prompt: { en: 'Please leave your luggage here.', vi: 'Hành lý thì hãy để ở đây.' },
          ja: '{荷|に}{物|もつ}は ここに {置|お}いて ください。'
        },
        {
          prompt: {
            en: 'I do not drink, but I do smoke.',
            vi: 'Rượu thì tôi không uống, nhưng thuốc lá thì có hút.'
          },
          ja: 'お{酒|さけ}は {飲|の}みませんが、たばこは {吸|す}います。'
        }
      ]
    },
    {
      pattern: 'N までに V',
      items: [
        {
          prompt: {
            en: 'Please submit the report by Friday.',
            vi: 'Hãy nộp báo cáo chậm nhất là thứ Sáu.'
          },
          ja: '{金|きん}{曜|よう}{日|び}までに レポートを {出|だ}して ください。'
        },
        {
          prompt: {
            en: 'Please return the book by Monday.',
            vi: 'Hãy trả sách chậm nhất là thứ Hai.'
          },
          ja: '{月|げつ}{曜|よう}{日|び}までに {本|ほん}を {返|かえ}して ください。'
        },
        {
          prompt: { en: 'I have to be back by three.', vi: 'Tôi phải về chậm nhất là 3 giờ.' },
          ja: '3{時|じ}までに {帰|かえ}らなければ なりません。'
        },
        {
          prompt: {
            en: 'I have to read this book by Saturday.',
            vi: 'Tôi phải đọc xong cuốn sách này chậm nhất là thứ Bảy.'
          },
          ja: '{土|ど}{曜|よう}{日|び}までに この {本|ほん}を {読|よ}まなければ なりません。'
        },
        {
          prompt: {
            en: 'Tomorrow I have to be at the office by nine.',
            vi: 'Ngày mai tôi phải đến công ty chậm nhất là 9 giờ.'
          },
          ja: 'あしたは 9{時|じ}までに {会|かい}{社|しゃ}へ {行|い}かなければ なりません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'What is the matter?', vi: 'Anh/Chị bị sao ạ?' },
      ja: 'どうしましたか。'
    },
    {
      prompt: { en: 'throat', vi: 'họng' },
      ja: 'のど'
    },
    {
      prompt: { en: 'My throat hurts.', vi: 'Tôi bị đau họng.' },
      ja: 'のどが {痛|いた}いです。'
    },
    {
      prompt: { en: 'Take care of yourself.', vi: 'Giữ gìn sức khỏe nhé.' },
      ja: 'お{大|だい}{事|じ}に。'
    }
  ]
};
