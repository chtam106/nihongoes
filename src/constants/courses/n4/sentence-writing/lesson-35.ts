import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson35SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ば',
      items: [
        {
          prompt: {
            vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.',
            en: 'If the weather is good, you can see an island over there.'
          },
          ja: '{天|てん}{気|き}が よければ、{向|む}こうに {島|しま}が {見|み}えます。'
        },
        {
          prompt: {
            vi: 'Nếu kéo cần gạt này thì máy sẽ dừng.',
            en: 'If you pull this lever, the machine stops.'
          },
          ja: 'この レバーを {引|ひ}けば、{機|き}{械|かい}が {止|と}まります。'
        }
      ]
    },
    {
      pattern: 'N なら',
      items: [
        {
          prompt: {
            vi: 'Nếu là khu trượt tuyết thì Hokkaido là hay nhất.',
            en: "If it's a ski resort you want, Hokkaido is good."
          },
          ja: 'スキー{場|じょう}なら、{北|ほっ}{海|かい}{道|どう}が いいですよ。'
        },
        {
          prompt: {
            vi: 'Nếu cần thì hãy dùng thiết bị này.',
            en: 'If necessary, please use this equipment.'
          },
          ja: '{必|ひつ}{要|よう}なら、この {設|せつ}{備|び}を {使|つか}って ください。'
        }
      ]
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} + V-ば いいですか',

      items: [
        {
          prompt: {
            vi: 'Nên nhập furigana ở đâu? Nhập phía trên tên.',
            en: 'Where should I enter the furigana? You enter it above the name.'
          },
          ja: 'ふりがなは どこに {入|にゅう}{力|りょく}すれば いいですか。……{名|な}{前|まえ}の {上|うえ}に {入|にゅう}{力|りょく}します。'
        },
        {
          prompt: {
            vi: 'Dây rèm cửa bị đứt rồi. Nên làm thế nào?',
            en: 'The curtain cord broke. What should I do?'
          },
          ja: 'カーテンの ひもが {切|き}れました。どうすれば いいですか。'
        }
      ]
    },
    {
      pattern: '～ば ～ほど',
      items: [
        {
          prompt: {
            vi: 'Tục ngữ càng biết nhiều càng thấy thú vị.',
            en: 'The more you know about proverbs, the more interesting they are.'
          },
          ja: '{諺|ことわざ}は {知|し}れば {知|し}るほど おもしろいです。'
        },
        {
          prompt: {
            vi: 'Tôi đánh dấu tròn vào câu trả lời đúng. Càng học thì dấu tròn càng nhiều.',
            en: 'I mark the correct answers with circles. The more I study, the more circles there are.'
          },
          ja: '{正|ただ}しい {答|こた}えに {丸|まる}を {付|つ}けます。{勉|べん}{強|きょう}すれば するほど、{丸|まる}が {増|ふ}えます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/chị biết chỗ nào hay không?',
        en: 'Do you know a good place?'
      },
      ja: 'いい {所|ところ}、{知|し}っていますか。'
    },
    {
      prompt: {
        vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy.',
        en: 'In that case, Kusatsu or Shiga-Kogen would be good.'
      },
      ja: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。'
    },
    {
      prompt: {
        vi: 'Chúng ta dừng ở đây nhé.',
        en: "Let's finish here."
      },
      ja: 'これで おわりましょう。'
    }
  ]
};
