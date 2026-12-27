import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson20SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      items: [
        {
          prompt: {
            vi: 'Cậu đi Mỹ à? (nói thân mật, giữ trợ từ)',
            en: 'Are you going to the US? (casual, ending in の, keep the particle)'
          },
          ja: 'アメリカへ{行|い}くの？'
        },
        {
          prompt: {
            vi: 'Tanaka là người làm công ăn lương. (nói thân mật, gọi là ～君)',
            en: 'Tanaka is a salaried worker. (casual, call him ～君)'
          },
          ja: '{田|た}{中|なか}{君|くん}はサラリーマンだ。'
        },
        {
          prompt: {
            vi: 'Hôm nay rảnh nên tôi đi xem phim. (nói thân mật)',
            en: "I'm free today, so I'm going to go see a movie. (casual)"
          },
          ja: '{今日|きょう}は{暇|ひま}だから、{映|えい}{画|が}を{見|み}に{行|い}く。'
        },
        {
          prompt: {
            vi: 'Tuần này tôi rất bận. (nói thân mật)',
            en: "I'm very busy this week. (casual)"
          },
          ja: '{今|こん}{週|しゅう}はとても{忙|いそが}しい。'
        },
        {
          prompt: {
            vi: 'Từ này khó. (nói thân mật)',
            en: 'This word is difficult. (casual)'
          },
          ja: 'この{言|こと}{葉|ば}は{難|むずか}しい。'
        },
        {
          prompt: {
            vi: 'Phòng này không rộng. (nói thân mật)',
            en: "This room isn't big. (casual, about space)"
          },
          ja: 'この{部|へ}{屋|や}は{広|ひろ}くない。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ tra từ này. (nói thân mật)',
            en: "I'll look up this word. (casual)"
          },
          ja: 'この{言|こと}{葉|ば}を{調|しら}べる。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi không viết nhật ký. (nói thân mật)',
            en: "I didn't write in my diary yesterday. (casual)"
          },
          ja: 'きのう{日|にっ}{記|き}を{書|か}かなかった。'
        },
        {
          prompt: {
            vi: 'Kimono này đẹp. (nói thân mật)',
            en: 'This kimono is pretty. (casual)'
          },
          ja: 'この{着|き}{物|もの}はきれいだ。'
        }
      ]
    },
    {
      pattern: 'Particle omission',
      items: [
        {
          prompt: {
            vi: 'Cậu có gọi điện cho chị Kimura không? (nói thân mật)',
            en: 'Are you going to call Ms. Kimura? (casual)'
          },
          ja: '{木|き}{村|むら}さんに{電|でん}{話|わ}する？'
        },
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
        },
        {
          prompt: {
            vi: 'Uống cà phê không? (nói thân mật, bỏ trợ từ)',
            en: 'Want to drink some coffee? (casual, drop the particle)'
          },
          ja: 'コーヒー{飲|の}む？'
        },
        {
          prompt: {
            vi: 'Mai mấy giờ cậu đến? (nói thân mật)',
            en: 'What time are you coming tomorrow? (casual)'
          },
          ja: 'あした{何|なん}{時|じ}に{来|く}る？'
        },
        {
          prompt: {
            vi: 'Hôm nọ mọi người cùng nhau ăn gì vậy? (nói thân mật, bỏ trợ từ)',
            en: 'What did you all eat together the other day? (casual, drop the particle)'
          },
          ja: 'この{間|あいだ}、みんなで{何|なに}{食|た}べた？'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      items: [
        {
          prompt: {
            vi: 'Tôi muốn có xe đạp mới nhưng không có tiền. (nói thân mật)',
            en: "I want a new bicycle, but I don't have any money. (casual)"
          },
          ja: '{新|あたら}しい{自|じ}{転|てん}{車|しゃ}が{欲|ほ}しいけど、お{金|かね}がない。'
        },
        {
          prompt: {
            vi: 'Tôi muốn về nước nhưng không có thời gian. (nói thân mật)',
            en: "I want to go back to my country, but I don't have time. (casual)"
          },
          ja: '{国|くに}へ{帰|かえ}りたいけど、{時|じ}{間|かん}がない。'
        },
        {
          prompt: {
            vi: 'Tokyo thì giá cả cao nhưng tiện. (nói thân mật)',
            en: "Prices are high in Tokyo, but it's convenient. (casual, topic: Tokyo)"
          },
          ja: '{東|とう}{京|きょう}は{物|ぶっ}{価|か}が{高|たか}いけど、{便|べん}{利|り}だ。'
        },
        {
          prompt: {
            vi: 'Tôi bận, nhưng vẫn đi. (nói thân mật)',
            en: "I'm busy, but I'll go. (casual)"
          },
          ja: '{忙|いそが}しいけど、{行|い}く。'
        },
        {
          prompt: {
            vi: 'Không cần visa, nhưng cần hộ chiếu. (nói thân mật)',
            en: "You don't need a visa, but you need a passport. (casual)"
          },
          ja: 'ビザは{要|い}らないけど、パスポートは{要|い}る。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cậu về nước à?',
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
        vi: 'Tôi no rồi.',
        en: "I'm full. (polite)"
      },
      ja: 'お{腹|なか}がいっぱいです。'
    }
  ]
};
