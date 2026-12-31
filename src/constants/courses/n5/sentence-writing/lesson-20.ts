import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson20SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      items: [
        {
          prompt: {
            vi: 'Tanaka là người làm công ăn lương. (nói thân mật, gọi là 〜君)',
            en: 'Tanaka is a salaried worker. (casual, call him 〜君)'
          },
          ja: '{田|た}{中|なか}{君|くん}はサラリーマンだ。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi không viết nhật ký. (nói thân mật)',
            en: "I didn't write in my diary yesterday. (casual)"
          },
          ja: 'きのう{日|にっ}{記|き}を{書|か}かなかった。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ ？ (casual question)',
      items: [
        {
          prompt: {
            vi: 'Thứ bảy cậu có rảnh không? (nói thân mật)',
            en: 'Are you free on Saturday? (casual)'
          },
          ja: '{土|ど}{曜|よう}{日|び}、{暇|ひま}？'
        },
        {
          prompt: {
            vi: 'Không, tớ không xem. (nói thân mật, đáp câu "Hôm qua cậu có xem tivi không?")',
            en: 'No, I didn\'t. (casual, answering "Did you watch TV yesterday?")'
          },
          ja: 'ううん、{見|み}なかった。'
        }
      ]
    },
    {
      pattern: 'Particle omission',
      items: [
        {
          prompt: {
            vi: 'Trong hai cái, cậu mua cái nào? (nói thân mật, bỏ trợ từ)',
            en: 'Which of the two are you going to buy? (casual, drop the particle)'
          },
          ja: 'どっち{買|か}う？'
        },
        {
          prompt: {
            vi: 'Cậu có sang bên này không? (nói thân mật, bỏ trợ từ)',
            en: 'Are you coming over here? (casual, drop the particle)'
          },
          ja: 'こっち{来|く}る？'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      items: [
        {
          prompt: {
            vi: 'Tokyo thì đông người nhưng tiện. (nói thân mật)',
            en: "Tokyo has a lot of people, but it's convenient. (casual, topic: Tokyo)"
          },
          ja: '{東|とう}{京|きょう}は{人|ひと}が{多|おお}いけど、{便|べん}{利|り}だ。'
        },
        {
          prompt: {
            vi: 'Không cần visa, nhưng cần hộ chiếu. (nói thân mật)',
            en: "You don't need a visa, but you need a passport. (casual)"
          },
          ja: 'ビザは{要|い}らないけど、パスポートは{要|い}る。'
        }
      ]
    },
    {
      pattern: 'V-て(い)る',
      items: [
        {
          prompt: {
            vi: 'Anh trai tôi đang ngủ. (nói thân mật, bỏ い)',
            en: 'My older brother is sleeping. (casual, drop い)'
          },
          ja: '{兄|あに}は{寝|ね}てる。'
        },
        {
          prompt: {
            vi: 'Cậu có biết anh Miller không? (nói thân mật, bỏ trợ từ và い)',
            en: 'Do you know Mr. Miller? (casual, drop the particle and い)'
          },
          ja: 'ミラーさん{知|し}ってる？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cậu về nước à? (nói thân mật, kết thúc bằng の)',
        en: 'Are you going back to your country? (casual, ending in の)'
      },
      ja: '{国|くに}へ{帰|かえ}るの？'
    },
    {
      prompt: {
        vi: 'Cậu tính sao? (nói thân mật)',
        en: 'What are you going to do? (casual, ending in の)'
      },
      ja: 'どうするの？'
    },
    {
      prompt: {
        vi: 'Làm sao đây nhỉ? (tự hỏi khi đang phân vân)',
        en: 'What should I do...? (wondering to yourself)'
      },
      ja: 'どうしようかな。'
    },
    {
      prompt: {
        vi: 'Nếu cậu thích thì mình cùng đi nhé? (nói thân mật)',
        en: "If you like, why don't we go together? (casual)"
      },
      ja: 'よかったら、いっしょに{行|い}かない？'
    },
    {
      prompt: {
        vi: 'Tôi no rồi. (dùng です)',
        en: "I'm full. (polite)"
      },
      ja: 'お{腹|なか}がいっぱいです。'
    }
  ]
};
