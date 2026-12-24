import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson20SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      items: [
        {
          prompt: {
            en: 'You are going to America? Do you need a visa? ...Yeah, I do.',
            vi: 'Cậu đi Mỹ à? Có cần visa không? ...Ừ, cần.'
          },
          ja: 'アメリカへ {行|い}くの？ビザが {要|い}る？……うん、{要|い}る。'
        },
        {
          prompt: {
            en: 'Tanaka is a salaried worker.',
            vi: 'Tanaka là người làm công ăn lương.'
          },
          ja: '{田|た}{中|なか}くんは サラリーマンだ。'
        },
        {
          prompt: {
            en: 'I am free today, so I am going to see a movie. (casual)',
            vi: 'Hôm nay rảnh nên tôi đi xem phim. (nói thân mật)'
          },
          ja: '{今日|きょう}は {暇|ひま}だから、{映|えい}{画|が}を {見|み}に {行|い}く。'
        },
        {
          prompt: {
            en: 'I am really busy this week. (casual)',
            vi: 'Tuần này tôi rất bận. (nói thân mật)'
          },
          ja: '{今|こん}{週|しゅう}は とても {忙|いそが}しい。'
        },
        {
          prompt: { en: 'This word is difficult.', vi: 'Từ này khó.' },
          ja: 'この {言|こと}{葉|ば}は {難|むずか}しい。'
        },
        {
          prompt: {
            en: 'Prices are high in Tokyo. (casual)',
            vi: 'Giá cả ở Tokyo cao. (nói thân mật)'
          },
          ja: '{東|とう}{京|きょう}は {物|ぶっ}{価|か}が {高|たか}い。'
        },
        {
          prompt: {
            en: 'Will you look up this word? ...Yeah, I will.',
            vi: 'Cậu có tra từ này không? ...Ừ, tớ tra.'
          },
          ja: 'この {言|こと}{葉|ば}、{調|しら}べる？……うん、{調|しら}べる。'
        },
        {
          prompt: {
            en: 'Will you get this watch repaired? ...No. I will buy a new one.',
            vi: 'Cậu có sửa cái đồng hồ này không? ...Không. Tớ mua cái mới.'
          },
          ja: 'この {時|と}{計|けい}、{修|しゅう}{理|り}する？……ううん、しない。{新|あたら}しいのを {買|か}う。'
        },
        {
          prompt: { en: 'This kimono is pretty.', vi: 'Kimono này đẹp.' },
          ja: 'この {着|き}{物|もの}は きれいだ。'
        }
      ]
    },
    {
      pattern: 'Particle omission',
      items: [
        {
          prompt: {
            en: 'Tanaka, will you call? (casual)',
            vi: 'Tanaka, cậu có gọi điện không? (nói thân mật)'
          },
          ja: '{田|た}{中|なか}くん、{電|でん}{話|わ}する？'
        },
        {
          prompt: { en: 'Which one will you buy?', vi: 'Cậu mua cái nào?' },
          ja: 'どっち {買|か}う？'
        },
        {
          prompt: {
            en: 'Are you coming this way? (casual)',
            vi: 'Cậu có sang bên này không? (nói thân mật)'
          },
          ja: 'こっち {来|く}る？'
        },
        {
          prompt: { en: 'Want some coffee? (casual)', vi: 'Uống cà phê không? (nói thân mật)' },
          ja: 'コーヒー {飲|の}む？'
        },
        {
          prompt: {
            en: 'What time are you coming tomorrow? (casual)',
            vi: 'Mai mấy giờ cậu đến? (nói thân mật)'
          },
          ja: 'あした {何|なん}{時|じ}に {来|く}る？'
        },
        {
          prompt: {
            en: 'What did you all eat together the other day? (casual)',
            vi: 'Hôm nọ mọi người cùng nhau ăn gì vậy? (nói thân mật)'
          },
          ja: 'この {間|あいだ} みんなで {何|なに} {食|た}べた？'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      items: [
        {
          prompt: {
            en: 'I want this book, but it is expensive. (casual)',
            vi: 'Tớ muốn cuốn sách này nhưng nó đắt. (nói thân mật)'
          },
          ja: 'この {本|ほん}、ほしいけど、{高|たか}い。'
        },
        {
          prompt: {
            en: 'I want to repair it, but I have no time. (casual)',
            vi: 'Tớ muốn sửa nhưng không có thời gian. (nói thân mật)'
          },
          ja: '{修|しゅう}{理|り}したいけど、{時|じ}{間|かん}が ない。'
        },
        {
          prompt: {
            en: 'Prices are high, but it is convenient.',
            vi: 'Giá cả cao, nhưng tiện.'
          },
          ja: '{物|ぶっ}{価|か}は {高|たか}いけど、{便|べん}{利|り}だ。'
        },
        {
          prompt: { en: 'I am busy, but I will go.', vi: 'Tôi bận, nhưng vẫn đi.' },
          ja: '{忙|いそが}しいけど、{行|い}く。'
        },
        {
          prompt: {
            en: 'I do not need a visa, but I need a passport.',
            vi: 'Không cần visa, nhưng cần hộ chiếu.'
          },
          ja: 'ビザは {要|い}らないけど、パスポートは {要|い}る。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Are you going back to your country?', vi: 'Cậu về nước à?' },
      ja: '{国|くに}へ {帰|かえ}るの？'
    },
    {
      prompt: { en: 'What will you do?', vi: 'Cậu tính sao? / Cậu sẽ làm gì?' },
      ja: 'どうするの？'
    },
    {
      prompt: { en: 'What shall I do?', vi: 'Làm sao nhỉ? (tự hỏi khi đang phân vân)' },
      ja: 'どうしようかな。'
    },
    {
      prompt: { en: 'if you like', vi: 'nếu bạn thích thì' },
      ja: 'よかったら'
    },
    {
      prompt: { en: 'various, various things', vi: 'nhiều thứ, đủ loại' },
      ja: 'いろいろ'
    },
    {
      prompt: { en: 'I am full.', vi: 'Tôi no rồi.' },
      ja: 'お{腹|なか}が いっぱいです。'
    }
  ]
};
