import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson20SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      items: [
        {
          prompt: { vi: 'Cậu đi Mỹ à? Có cần visa không? ...Ừ, cần.' },
          ja: 'アメリカへ {行|い}くの？ビザが {要|い}る？……うん、{要|い}る。'
        },
        {
          prompt: { vi: 'Tanaka là người làm công ăn lương.' },
          ja: '{田|た}{中|なか}くんは サラリーマンだ。'
        },
        {
          prompt: { vi: 'Hôm nay rảnh nên tôi đi xem phim. (nói thân mật)' },
          ja: '{今日|きょう}は {暇|ひま}だから、{映|えい}{画|が}を {見|み}に {行|い}く。'
        },
        {
          prompt: { vi: 'Tuần này tôi rất bận. (nói thân mật)' },
          ja: '{今|こん}{週|しゅう}は とても {忙|いそが}しい。'
        },
        {
          prompt: { vi: 'Từ này khó.' },
          ja: 'この {言|こと}{葉|ば}は {難|むずか}しい。'
        },
        {
          prompt: { vi: 'Giá cả ở Tokyo cao. (nói thân mật)' },
          ja: '{東|とう}{京|きょう}は {物|ぶっ}{価|か}が {高|たか}い。'
        },
        {
          prompt: { vi: 'Cậu có tra từ này không? ...Ừ, tớ tra.' },
          ja: 'この {言|こと}{葉|ば}、{調|しら}べる？……うん、{調|しら}べる。'
        },
        {
          prompt: { vi: 'Cậu có sửa cái đồng hồ này không? ...Không. Tớ mua cái mới.' },
          ja: 'この {時|と}{計|けい}、{修|しゅう}{理|り}する？……ううん、しない。{新|あたら}しいのを {買|か}う。'
        },
        {
          prompt: { vi: 'Kimono này đẹp.' },
          ja: 'この {着|き}{物|もの}は きれいだ。'
        }
      ]
    },
    {
      pattern: 'Particle omission',
      items: [
        {
          prompt: { vi: 'Tanaka, cậu có gọi điện không? (nói thân mật)' },
          ja: '{田|た}{中|なか}くん、{電|でん}{話|わ}する？'
        },
        {
          prompt: { vi: 'Cậu mua cái nào?' },
          ja: 'どっち {買|か}う？'
        },
        {
          prompt: { vi: 'Cậu có sang bên này không? (nói thân mật)' },
          ja: 'こっち {来|く}る？'
        },
        {
          prompt: { vi: 'Uống cà phê không? (nói thân mật)' },
          ja: 'コーヒー {飲|の}む？'
        },
        {
          prompt: { vi: 'Mai mấy giờ cậu đến? (nói thân mật)' },
          ja: 'あした {何|なん}{時|じ}に {来|く}る？'
        },
        {
          prompt: { vi: 'Hôm nọ mọi người cùng nhau ăn gì vậy? (nói thân mật)' },
          ja: 'この {間|あいだ} みんなで {何|なに} {食|た}べた？'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      items: [
        {
          prompt: { vi: 'Tớ muốn cuốn sách này nhưng nó đắt. (nói thân mật)' },
          ja: 'この {本|ほん}、ほしいけど、{高|たか}い。'
        },
        {
          prompt: { vi: 'Tớ muốn sửa nhưng không có thời gian. (nói thân mật)' },
          ja: '{修|しゅう}{理|り}したいけど、{時|じ}{間|かん}が ない。'
        },
        {
          prompt: { vi: 'Giá cả cao, nhưng tiện.' },
          ja: '{物|ぶっ}{価|か}は {高|たか}いけど、{便|べん}{利|り}だ。'
        },
        {
          prompt: { vi: 'Tôi bận, nhưng vẫn đi.' },
          ja: '{忙|いそが}しいけど、{行|い}く。'
        },
        {
          prompt: { vi: 'Không cần visa, nhưng cần hộ chiếu.' },
          ja: 'ビザは {要|い}らないけど、パスポートは {要|い}る。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Cậu về nước à?' },
      ja: '{国|くに}へ {帰|かえ}るの？'
    },
    {
      prompt: { vi: 'Cậu tính sao? / Cậu sẽ làm gì?' },
      ja: 'どうするの？'
    },
    {
      prompt: { vi: 'Làm sao nhỉ? (tự hỏi khi đang phân vân)' },
      ja: 'どうしようかな。'
    },
    {
      prompt: { vi: 'nếu bạn thích thì' },
      ja: 'よかったら'
    },
    {
      prompt: { vi: 'nhiều thứ, đủ loại' },
      ja: 'いろいろ'
    },
    {
      prompt: { vi: 'Tôi no rồi.' },
      ja: 'お{腹|なか}が いっぱいです。'
    }
  ]
};
