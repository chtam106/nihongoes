import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson20SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      items: [
        {
          prompt: { vi: 'Cậu đi Mỹ à? (nói thân mật, giữ trợ từ)' },
          ja: 'アメリカへ{行|い}くの？'
        },
        {
          prompt: { vi: 'Tanaka là người làm công ăn lương. (nói thân mật, gọi là ～君)' },
          ja: '{田|た}{中|なか}{君|くん}はサラリーマンだ。'
        },
        {
          prompt: { vi: 'Hôm nay rảnh nên tôi đi xem phim. (nói thân mật)' },
          ja: '{今日|きょう}は{暇|ひま}だから、{映|えい}{画|が}を{見|み}に{行|い}く。'
        },
        {
          prompt: { vi: 'Tuần này tôi rất bận. (nói thân mật)' },
          ja: '{今|こん}{週|しゅう}はとても{忙|いそが}しい。'
        },
        {
          prompt: { vi: 'Từ này khó. (nói thân mật)' },
          ja: 'この{言|こと}{葉|ば}は{難|むずか}しい。'
        },
        {
          prompt: { vi: 'Phòng này không rộng. (nói thân mật)' },
          ja: 'この{部|へ}{屋|や}は{広|ひろ}くない。'
        },
        {
          prompt: { vi: 'Tôi sẽ tra từ này. (nói thân mật)' },
          ja: 'この{言|こと}{葉|ば}を{調|しら}べる。'
        },
        {
          prompt: { vi: 'Hôm qua tôi không viết nhật ký. (nói thân mật)' },
          ja: 'きのう{日|にっ}{記|き}を{書|か}かなかった。'
        },
        {
          prompt: { vi: 'Kimono này đẹp. (nói thân mật)' },
          ja: 'この{着|き}{物|もの}はきれいだ。'
        }
      ]
    },
    {
      pattern: 'Particle omission',
      items: [
        {
          prompt: { vi: 'Cậu có gọi điện cho chị Kimura không? (nói thân mật)' },
          ja: '{木|き}{村|むら}さんに{電|でん}{話|わ}する？'
        },
        {
          prompt: { vi: 'Trong hai cái, cậu mua cái nào? (nói thân mật, bỏ trợ từ)' },
          ja: 'どっち{買|か}う？'
        },
        {
          prompt: { vi: 'Cậu có sang bên này không? (nói thân mật, bỏ trợ từ)' },
          ja: 'こっち{来|く}る？'
        },
        {
          prompt: { vi: 'Uống cà phê không? (nói thân mật, bỏ trợ từ)' },
          ja: 'コーヒー{飲|の}む？'
        },
        {
          prompt: { vi: 'Mai mấy giờ cậu đến? (nói thân mật)' },
          ja: 'あした{何|なん}{時|じ}に{来|く}る？'
        },
        {
          prompt: { vi: 'Hôm nọ mọi người cùng nhau ăn gì vậy? (nói thân mật, bỏ trợ từ)' },
          ja: 'この{間|あいだ}、みんなで{何|なに}{食|た}べた？'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      items: [
        {
          prompt: { vi: 'Tôi muốn có xe đạp mới nhưng không có tiền. (nói thân mật)' },
          ja: '{新|あたら}しい{自|じ}{転|てん}{車|しゃ}が{欲|ほ}しいけど、お{金|かね}がない。'
        },
        {
          prompt: { vi: 'Tôi muốn về nước nhưng không có thời gian. (nói thân mật)' },
          ja: '{国|くに}へ{帰|かえ}りたいけど、{時|じ}{間|かん}がない。'
        },
        {
          prompt: { vi: 'Tokyo thì giá cả cao nhưng tiện. (nói thân mật)' },
          ja: '{東|とう}{京|きょう}は{物|ぶっ}{価|か}が{高|たか}いけど、{便|べん}{利|り}だ。'
        },
        {
          prompt: { vi: 'Tôi bận, nhưng vẫn đi. (nói thân mật)' },
          ja: '{忙|いそが}しいけど、{行|い}く。'
        },
        {
          prompt: { vi: 'Không cần visa, nhưng cần hộ chiếu. (nói thân mật)' },
          ja: 'ビザは{要|い}らないけど、パスポートは{要|い}る。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Cậu về nước à?' },
      ja: '{国|くに}へ{帰|かえ}るの？'
    },
    {
      prompt: { vi: 'Cậu tính sao? (nói thân mật)' },
      ja: 'どうするの？'
    },
    {
      prompt: { vi: 'Làm sao đây nhỉ? (tự hỏi khi đang phân vân)' },
      ja: 'どうしようかな。'
    },
    {
      prompt: { vi: 'Nếu cậu thích thì mình cùng đi nhé? (nói thân mật)' },
      ja: 'よかったら、いっしょに{行|い}かない？'
    },
    {
      prompt: { vi: 'Tôi no rồi.' },
      ja: 'お{腹|なか}がいっぱいです。'
    }
  ]
};
