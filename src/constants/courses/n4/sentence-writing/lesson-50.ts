import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson50SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'お/ご 〜 します (kenjougo I)',
      items: [
        {
          prompt: {
            vi: 'Trước hết, tôi sẽ giải thích lịch hôm nay.',
            en: "First, I will explain today's schedule. (humble)"
          },
          ja: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}します。'
        },
        {
          prompt: {
            vi: 'Tôi mang cà phê đến cho anh nhé?',
            en: 'Shall I bring you some coffee? (humble)'
          },
          ja: 'コーヒーを お{持|も}ち しましょうか。'
        },
        {
          prompt: {
            vi: 'Trông nặng quá. Để tôi xách hành lý giúp.',
            en: 'That looks heavy. Let me carry your luggage. (humble)'
          },
          ja: '{重|おも}そうですね。{荷|に}{物|もつ}を お{持|も}ち します。'
        },
        {
          prompt: {
            vi: 'Tôi xin dẫn anh đến hội trường.',
            en: 'I will show you the way to the venue. (humble)'
          },
          ja: '{会|かい}{場|じょう}まで ご{案|あん}{内|ない}します。'
        },
        {
          prompt: {
            vi: 'Vậy tôi sẽ đợi anh ở cửa soát vé nhà ga.',
            en: 'Then I will wait for you at the station ticket gate. (humble)'
          },
          ja: 'では、{駅|えき}の {改|かい}{札|さつ}{口|ぐち}で お{待|ま}ち します。'
        },
        {
          prompt: {
            vi: 'Lát nữa tôi sẽ gọi lại cho anh.',
            en: 'I will call you back later. (humble)'
          },
          ja: '{後|あと}で こちらから お{電|でん}{話|わ}します。'
        }
      ]
    },
    {
      pattern: 'Special humble verbs',
      items: [
        {
          prompt: {
            vi: 'Tháng trước tôi được gặp giám đốc.',
            en: 'I met the company president last month. (humble)'
          },
          ja: '{先|せん}{月|げつ} {社|しゃ}{長|ちょう}に お{目|め}に かかりました。'
        },
        {
          prompt: {
            vi: 'Ngày mai 3 giờ tôi sẽ đến chỗ anh.',
            en: 'I will visit your place at 3:00 tomorrow. (humble)'
          },
          ja: 'あした ３{時|じ}に そちらへ {伺|うかが}います。'
        },
        {
          prompt: {
            vi: 'Tôi xem tài liệu này được không ạ?',
            en: 'May I look at these materials? (humble)'
          },
          ja: 'この {資|し}{料|りょう}を {拝|はい}{見|けん}しても よろしいですか。'
        },
        {
          prompt: {
            vi: 'Tôi biết rõ quý danh của ngài.',
            en: 'I know your name well. (humble)'
          },
          ja: 'お{名|な}{前|まえ}は よく {存|ぞん}じて います。'
        },
        {
          prompt: {
            vi: 'Vậy tôi xin phép không khách sáo nhé.',
            en: 'Then I will gladly have some, without holding back. (humble)'
          },
          ja: 'では、{遠|えん}{慮|りょ}なく いただきます。'
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}る, {申|もう}す, いたす, おります)',

      items: [
        {
          prompt: {
            vi: 'Rất hân hạnh. Tôi tên là Tanaka.',
            en: 'Nice to meet you. My name is Tanaka. (humble)'
          },
          ja: '{初|はじ}めまして。{田|た}{中|なか}と {申|もう}します。'
        },
        {
          prompt: {
            vi: 'Hiện tôi đang ở quầy lễ tân.',
            en: 'I am at the reception desk right now. (humble)'
          },
          ja: 'ただ{今|いま} {受|うけ}{付|つけ}に おります。'
        },
        {
          prompt: {
            vi: 'Bây giờ tôi xin đến công ty.',
            en: 'I am going to the office now. (humble)'
          },
          ja: 'これから {会|かい}{社|しゃ}へ {参|まい}ります。'
        },
        {
          prompt: {
            vi: 'Từ nhỏ tôi đã muốn làm công việc này.',
            en: 'I have wanted to do this job since I was little. (humble)'
          },
          ja: '{小|ちい}さい ころから この {仕|し}{事|ごと}が したいと {思|おも}っておりました。'
        },
        {
          prompt: {
            vi: 'Tôi xin chân thành cảm ơn mọi người.',
            en: 'I thank everyone from the bottom of my heart. (humble)'
          },
          ja: '{皆|みな}{様|さま}に {心|こころ}から {感|かん}{謝|しゃ} いたします。'
        },
        {
          prompt: {
            vi: 'Thật xin lỗi vì đã làm phiền.',
            en: 'I am very sorry for causing you trouble. (humble)'
          },
          ja: 'ご{迷|めい}{惑|わく}を おかけ して、{申|もう}し{訳|わけ} ありません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh chị có khỏe không ạ?',
        en: 'How are you? (respectful)'
      },
      ja: 'お{元|げん}{気|き}で いらっしゃいますか。'
    }
  ]
};
