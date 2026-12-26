import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson50SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'お/ご 〜 します (kenjougo I)',
      items: [
        {
          prompt: 'Trước hết, tôi sẽ giải thích lịch hôm nay.',
          ja: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}します。'
        },
        {
          prompt: 'Tôi mang cà phê đến cho anh nhé?',
          ja: 'コーヒーを お{持|も}ち しましょうか。'
        },
        {
          prompt: 'Trông nặng quá. Để tôi xách hành lý giúp.',
          ja: '{重|おも}そうですね。{荷|に}{物|もつ}を お{持|も}ち します。'
        },
        {
          prompt: 'Tôi xin dẫn anh đến hội trường.',
          ja: '{会|かい}{場|じょう}まで ご{案|あん}{内|ない}します。'
        },
        {
          prompt: 'Vậy tôi sẽ đợi anh ở cửa soát vé nhà ga.',
          ja: 'では、{駅|えき}の {改|かい}{札|さつ}{口|ぐち}で お{待|ま}ち します。'
        },
        {
          prompt: 'Lát nữa tôi sẽ gọi lại cho anh.',
          ja: '{後|あと}で こちらから お{電|でん}{話|わ}します。'
        }
      ]
    },
    {
      pattern: 'Special humble verbs',
      items: [
        {
          prompt: 'Tháng trước tôi được gặp giám đốc.',
          ja: '{先|せん}{月|げつ} {社|しゃ}{長|ちょう}に お{目|め}に かかりました。'
        },
        {
          prompt: 'Ngày mai 3 giờ tôi sẽ đến chỗ anh.',
          ja: 'あした 3{時|じ}に そちらへ {伺|うかが}います。'
        },
        {
          prompt: 'Tôi xem tài liệu này được không ạ?',
          ja: 'この {資|し}{料|りょう}を {拝|はい}{見|けん}しても よろしいですか。'
        },
        {
          prompt: 'Tôi biết rõ quý danh của ngài.',
          ja: 'お{名|な}{前|まえ}は よく {存|ぞん}じて います。'
        },
        {
          prompt: 'Vậy tôi xin phép không khách sáo nhé.',
          ja: 'では、{遠|えん}{慮|りょ}なく いただきます。'
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}る, {申|もう}す, いたす, おります)',

      items: [
        {
          prompt: 'Rất hân hạnh. Tôi tên là Tanaka.',
          ja: '{初|はじ}めまして。{田|た}{中|なか}と {申|もう}します。'
        },
        {
          prompt: 'Hiện tôi đang ở quầy lễ tân.',
          ja: 'ただ{今|いま} {受|うけ}{付|つけ}に おります。'
        },
        {
          prompt: 'Bây giờ tôi xin đến công ty.',
          ja: 'これから {会|かい}{社|しゃ}へ {参|まい}ります。'
        },
        {
          prompt: 'Từ nhỏ tôi đã muốn làm công việc này.',
          ja: '{小|ちい}さい ころから この {仕|し}{事|ごと}が したいと {思|おも}っておりました。'
        },
        {
          prompt: 'Tôi xin chân thành cảm ơn mọi người.',
          ja: '{皆|みな}{様|さま}に {心|こころ}から {感|かん}{謝|しゃ} いたします。'
        },
        {
          prompt: 'Thật xin lỗi vì đã làm phiền.',
          ja: 'ご{迷|めい}{惑|わく}を おかけ して、{申|もう}し{訳|わけ} ありません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Anh chị có khỏe không ạ?',
      ja: 'お{元|げん}{気|き}で いらっしゃいますか。'
    }
  ]
};
