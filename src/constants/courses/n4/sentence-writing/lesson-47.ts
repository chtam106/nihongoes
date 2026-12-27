import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson47SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} そうです',

      items: [
        {
          prompt: {
            vi: 'Theo dự báo thời tiết, ngày mai trời sẽ mưa.',
            en: 'According to the weather forecast, it will rain tomorrow.'
          },
          ja: '{天|てん}{気|き}{予|よ}{報|ほう}に よると、あしたは {雨|あめ}が {降|ふ}る そうです。'
        },
        {
          prompt: {
            vi: 'Nghe nói thầy dạy khoa học đó rất nghiêm.',
            en: 'I hear that science teacher over there is very strict.'
          },
          ja: 'あの {科|か}{学|がく}の {先|せん}{生|せい}は とても {厳|きび}しい そうです。'
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} ようです',

      items: [
        {
          prompt: {
            vi: 'Có vẻ như cô ấy có người yêu.',
            en: 'It seems she has found a boyfriend. (use どうも)'
          },
          ja: 'どうも {恋|こい}{人|びと}が できた ようです。'
        },
        {
          prompt: {
            vi: 'Hình như đối phương là một người nam ở công ty.',
            en: 'It seems her partner is a man from the office.'
          },
          ja: '{相|あい}{手|て}は {会|かい}{社|しゃ}の {男|だん}{性|せい}の ようです。'
        }
      ]
    },
    {
      pattern: 'N が します',
      items: [
        {
          prompt: {
            vi: 'Có mùi gì đó đang cháy.',
            en: "There's a smell of something burning."
          },
          ja: '{何|なに}か {燃|も}える においが します。'
        },
        {
          prompt: {
            vi: 'Tôi nghe thấy xe cảnh sát và xe cấp cứu.',
            en: 'I can hear the sound of a police car and an ambulance.'
          },
          ja: 'パトカーと {救|きゅう}{急|きゅう}{車|しゃ}の {音|おと}が します。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Theo báo thì ngày mai trời mưa.',
        en: 'According to the newspaper, it will rain tomorrow.'
      },
      ja: '{新|しん}{聞|ぶん}に よると、あしたは {雨|あめ}が {降|ふ}る そうです。'
    },
    {
      prompt: {
        vi: 'Có vẻ như chị ấy mới có người yêu.',
        en: 'It seems she has a new boyfriend. (use どうも)'
      },
      ja: 'どうも {恋|こい}{人|びと}が できた ようです。'
    }
  ]
};
