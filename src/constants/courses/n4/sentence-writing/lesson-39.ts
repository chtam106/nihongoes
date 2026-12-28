import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson39SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-て / V-なくて / い-adj くて / な-adj で / N で',
      items: [
        {
          prompt: {
            vi: 'Bánh mì này cứng quá, không ăn được.',
            en: "This bread is so hard that I can't eat it."
          },
          ja: 'このパンは{硬|かた}くて、{食|た}べられません。'
        },
        {
          prompt: {
            vi: 'Nghe tin đó tôi đã rất ngạc nhiên.',
            en: 'I was surprised to hear that news.'
          },
          ja: 'そのニュースを{聞|き}いて、びっくりしました。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ ので',
      items: [
        {
          prompt: {
            vi: 'Thao tác phức tạp nên anh/chị làm ơn chỉ cho tôi cách dùng được không ạ? (rất lịch sự, dùng ので)',
            en: 'The operation is complicated, so could you please show me how to use it? (very polite, use ので)'
          },
          ja: '{操|そう}{作|さ}が{複|ふく}{雑|ざつ}なので、{使|つか}い{方|かた}を{教|おし}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Tôi bị đau đầu nên về sớm có được không ạ? (dùng ので)',
            en: 'I have a headache, so may I go home early? (use ので)'
          },
          ja: '{頭|あたま}が{痛|いた}いので、{早|はや}く{帰|かえ}ってもいいですか？'
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の ＋ {途|と}{中|ちゅう}で',

      items: [
        {
          prompt: {
            vi: 'Trên đường đến công ty tôi đã va phải một chiếc xe đạp. (đang ở công ty kể lại)',
            en: 'On my way here to the office, I crashed into a bicycle.'
          },
          ja: '{会|かい}{社|しゃ}へ{来|く}る{途|と}{中|ちゅう}で、{自|じ}{転|てん}{車|しゃ}にぶつかりました。'
        },
        {
          prompt: {
            vi: 'Đang đi du lịch thì tôi bị ốm. (dùng 途中)',
            en: 'I got sick partway through my trip. (use 途中)'
          },
          ja: '{旅|りょ}{行|こう}の{途|と}{中|ちゅう}で、{病|びょう}{気|き}になりました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Xin lỗi tôi đến muộn.',
        en: "I'm sorry I'm late."
      },
      ja: '{遅|おく}れて、すみません。'
    },
    {
      prompt: {
        vi: 'Anh/Chị vất vả rồi. (nói với đồng nghiệp khi xong việc)',
        en: 'Thank you for your hard work. (to a coworker when the work is done)'
      },
      ja: 'お{疲|つか}れさまでした。'
    },
    {
      prompt: {
        vi: 'Tôi sẽ đến chỗ anh/chị ạ. (cách nói khiêm nhường)',
        en: "I'll come to see you. (humble)"
      },
      ja: '{伺|うかが}います。'
    }
  ]
};
