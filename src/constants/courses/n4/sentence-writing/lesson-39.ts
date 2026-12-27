import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson39SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Sentence から、Sentence',
      items: [
        {
          prompt: {
            vi: 'Vì có động đất nên tàu điện đang ngừng chạy.',
            en: 'There was an earthquake, so the trains are stopped. (use から)'
          },
          ja: '{地|じ}{震|しん}が あったから、{電|でん}{車|しゃ}が {止|と}まっています。'
        },
        {
          prompt: {
            vi: 'Cả nhà đều bình an nên tôi yên tâm.',
            en: 'Everyone in my family was safe, so I felt relieved. (use から)'
          },
          ja: '{家|か}{族|ぞく}が みんな {無|ぶ}{事|じ}だったから、{安|あん}{心|しん}しました。'
        }
      ]
    },
    {
      pattern: 'Sentence ので、Sentence',
      items: [
        {
          prompt: {
            vi: 'Thao tác phức tạp quá, anh chỉ tôi cách dùng được không?',
            en: 'The operation is complicated, so could you please show me how to use it? (very polite, use ので)'
          },
          ja: '{操|そう}{作|さ}が {複|ふく}{雑|ざつ}なので、{使|つか}い{方|かた}を {教|おし}えて いただけませんか。'
        },
        {
          prompt: {
            vi: 'Tôi bị đau đầu, tôi về sớm có được không?',
            en: 'I have a headache, so may I go home early? (use ので)'
          },
          ja: '{頭|あたま}が {痛|いた}いので、{早|はや}く {帰|かえ}っても いいですか。'
        }
      ]
    },
    {
      pattern: 'V-て / i-adj くて / na-adj で / N で',
      items: [
        {
          prompt: {
            vi: 'Bánh mì này cứng quá, không ăn được.',
            en: "This bread is so hard that I can't eat it."
          },
          ja: 'この パンは {硬|かた}くて {食|た}べられません。'
        },
        {
          prompt: {
            vi: 'Nghe tin đó tôi đã rất ngạc nhiên.',
            en: 'I was surprised to hear that news.'
          },
          ja: 'その ニュースを {聞|き}いて、びっくりしました。'
        }
      ]
    },
    {
      pattern: '{途|と}{中|ちゅう}で',

      items: [
        {
          prompt: {
            vi: 'Trên đường đến công ty tôi đã va phải một chiếc xe đạp.',
            en: 'On my way here to the office, I crashed into a bicycle.'
          },
          ja: '{会|かい}{社|しゃ}へ {来|く}る {途|と}{中|ちゅう}で、{自|じ}{転|てん}{車|しゃ}に ぶつかりました。'
        },
        {
          prompt: {
            vi: 'Đang đi dạo thì trời đổ mưa.',
            en: 'It started to rain in the middle of my walk.'
          },
          ja: '{散|さん}{歩|ぽ}の {途|と}{中|ちゅう}で、{雨|あめ}が {降|ふ}って きました。'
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
      ja: '{遅|ち}{刻|こく}して すみません。'
    },
    {
      prompt: {
        vi: 'Anh/chị đã vất vả quá.',
        en: 'Thank you for your hard work. (to a coworker when the work is done)'
      },
      ja: 'お{疲|つか}れさまでした。'
    }
  ]
};
