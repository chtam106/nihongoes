import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson41SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N を あげます / N を くれます / N を もらいます',
      items: [
        {
          prompt: {
            vi: 'Trưởng ban đã tặng tôi chiếc khăn tay nhân dịp sinh nhật.',
            en: 'The section chief gave me a handkerchief on my birthday. (respectful)'
          },
          ja: '{課|か}{長|ちょう}が {誕|たん}{生|じょう}{日|び}に ハンカチを くださいました。'
        },
        {
          prompt: {
            vi: 'Dịp Tết tôi được bà cho tiền mừng tuổi.',
            en: "At New Year's, I received New Year's gift money from my grandmother. (humble)"
          },
          ja: 'お{正|しょう}{月|がつ}に {祖|そ}{母|ぼ}から お{年|とし}{玉|だま}を いただきました。'
        }
      ]
    },
    {
      pattern: '～て あげます / ～て もらいます / ～て くれます',
      items: [
        {
          prompt: {
            vi: 'Tôi đọc sách tranh cho em gái.',
            en: 'I read picture books to my younger sister. (use あげる)'
          },
          ja: '{私|わたし}は {妹|いもうと}に {絵|え}{本|ほん}を {読|よ}んで あげます。'
        },
        {
          prompt: {
            vi: 'Tôi được đàn anh chỉ cách làm việc.',
            en: 'I had a senior coworker teach me how to do the job.'
          },
          ja: '{先|せん}{輩|ぱい}に {仕|し}{事|ごと}の やり{方|かた}を {教|おし}えて もらいました。'
        }
      ]
    },
    {
      pattern: '～て ください / ～ていただけませんか',
      items: [
        {
          prompt: {
            vi: 'Anh/chị bật máy lạnh giúp được không?',
            en: 'Could you please turn on the air conditioner for me? (very polite)'
          },
          ja: '{冷|れい}{房|ぼう}を つけて いただけませんか。'
        },
        {
          prompt: {
            vi: 'Nếu có quyển sách nào hay thì cho tôi mượn nhé.',
            en: 'If you have an interesting book, please lend it to me.'
          },
          ja: 'おもしろい {本|ほん}が あったら、{貸|か}して ください。'
        }
      ]
    },
    {
      pattern: 'N に V-て あげます (commemorative)',
      items: [
        {
          prompt: {
            vi: 'Tôi tặng đĩa làm quà cưới.',
            en: "I'll give a plate as a wedding present."
          },
          ja: '{結|けっ}{婚|こん}の お{祝|いわ}いに {皿|さら}を あげます。'
        },
        {
          prompt: {
            vi: 'Cả lớp chụp ảnh chung làm kỷ niệm tốt nghiệp.',
            en: 'We all took a photo together as a memento of our graduation.'
          },
          ja: '{卒|そつ}{業|ぎょう}の {記|き}{念|ねん}に みんなで {写|しゃ}{真|しん}を {撮|と}りました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Chúc mừng đám cưới.',
        en: 'Congratulations on your marriage.'
      },
      ja: '{結|けっ}{婚|こん} おめでとう ございます。'
    },
    {
      prompt: {
        vi: 'Chúc hai người hạnh phúc.',
        en: 'I wish you both every happiness.'
      },
      ja: 'どうぞ お{幸|しあわ}せに。'
    }
  ]
};
