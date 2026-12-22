import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson50SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'お/ご 〜 します (kenjougo I)',
      items: [
        {
          prompt: {
            en: "First, I will explain today's schedule.",
            vi: 'Trước hết, tôi sẽ giải thích lịch hôm nay.'
          },
          ja: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}します。'
        },
        {
          prompt: { en: 'Shall I bring you some coffee?', vi: 'Tôi mang cà phê đến cho anh nhé?' },
          ja: 'コーヒーを お{持|も}ち しましょうか。'
        },
        {
          prompt: {
            en: 'That looks heavy. Let me carry your bag.',
            vi: 'Trông nặng quá. Để tôi xách hành lý giúp.'
          },
          ja: '{重|おも}そうですね。{荷|に}{物|もつ}を お{持|も}ち します。'
        },
        {
          prompt: { en: 'I will show you to the venue.', vi: 'Tôi xin dẫn anh đến hội trường.' },
          ja: '{会|かい}{場|じょう}まで ご{案|あん}{内|ない}します。'
        },
        {
          prompt: {
            en: 'Then I will wait for you at the station ticket gate.',
            vi: 'Vậy tôi sẽ đợi anh ở cửa soát vé nhà ga.'
          },
          ja: 'では、{駅|えき}の {改|かい}{札|さつ}{口|ぐち}で お{待|ま}ち します。'
        },
        {
          prompt: { en: 'I will call you back later.', vi: 'Lát nữa tôi sẽ gọi lại cho anh.' },
          ja: '{後|あと}で こちらから お{電|でん}{話|わ}します。'
        }
      ]
    },
    {
      pattern: 'Special humble verbs',
      items: [
        {
          prompt: {
            en: 'I had the honor of meeting the company president last month.',
            vi: 'Tháng trước tôi đã được gặp giám đốc.'
          },
          ja: '{先|せん}{月|げつ} {社|しゃ}{長|ちょう}に お{目|め}に かかりました。'
        },
        {
          prompt: {
            en: 'I will visit you tomorrow at three.',
            vi: 'Ngày mai 3 giờ tôi sẽ đến chỗ anh.'
          },
          ja: 'あした 3{時|じ}に そちらへ {伺|うかが}います。'
        },
        {
          prompt: {
            en: 'May I take a look at these materials?',
            vi: 'Tôi xem tài liệu này được không ạ?'
          },
          ja: 'この {資|し}{料|りょう}を {拝|はい}{見|けん}しても よろしいですか。'
        },
        {
          prompt: { en: 'I know your name well.', vi: 'Tôi biết rõ quý danh của ngài.' },
          ja: 'お{名|な}{前|まえ}は よく {存|ぞん}じて います。'
        },
        {
          prompt: { en: 'Then I will gladly accept.', vi: 'Vậy tôi xin phép không khách sáo nhé.' },
          ja: 'では、{遠|えん}{慮|りょ}なく いただきます。'
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}る, {申|もう}す, いたす, おります)',

      items: [
        {
          prompt: {
            en: 'How do you do? My name is Tanaka.',
            vi: 'Rất hân hạnh. Tôi tên là Tanaka.'
          },
          ja: '{初|はじ}めまして。{田|た}{中|なか}と {申|もう}します。'
        },
        {
          prompt: {
            en: 'I am at the reception desk right now.',
            vi: 'Hiện tôi đang ở quầy lễ tân.'
          },
          ja: 'ただ{今|いま} {受|うけ}{付|つけ}に おります。'
        },
        {
          prompt: { en: 'I am heading to the office now.', vi: 'Bây giờ tôi xin đến công ty.' },
          ja: 'これから {会|かい}{社|しゃ}へ {参|まい}ります。'
        },
        {
          prompt: {
            en: 'I have wanted to do this job since I was small.',
            vi: 'Từ nhỏ tôi đã muốn làm công việc này.'
          },
          ja: '{小|ちい}さい ころから この {仕|し}{事|ごと}が したいと {思|おも}っておりました。'
        },
        {
          prompt: {
            en: 'I am sincerely grateful to everyone.',
            vi: 'Tôi xin chân thành cảm ơn mọi người.'
          },
          ja: '{皆|みな}{様|さま}に {心|こころ}から {感|かん}{謝|しゃ} いたします。'
        },
        {
          prompt: {
            en: 'I am very sorry for the trouble I caused.',
            vi: 'Thật xin lỗi vì đã làm phiền.'
          },
          ja: 'ご{迷|めい}{惑|わく}を おかけ して、{申|もう}し{訳|わけ} ありません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'How are you? (honorific)',
        vi: 'Anh chị có khỏe không ạ?'
      },
      ja: 'お{元|げん}{気|き}で いらっしゃいますか。'
    }
  ]
};
