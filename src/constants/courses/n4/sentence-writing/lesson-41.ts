import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson41SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N を いただきます / N を くださいます / N を やります',
      items: [
        {
          prompt: {
            vi: 'Tổ trưởng đã tặng tôi chiếc khăn tay vào ngày sinh nhật. (dùng くださいます)',
            en: 'The section chief gave me a handkerchief on my birthday. (use くださいます)'
          },
          ja: '{課|か}{長|ちょう}が{誕|たん}{生|じょう}{日|び}にハンカチをくださいました。'
        },
        {
          prompt: {
            vi: 'Dịp Tết tôi đã cho cháu nội tiền mừng tuổi. (dùng やります)',
            en: "At New Year's, I gave my grandchild New Year's gift money. (use やります)"
          },
          ja: 'お{正|しょう}{月|がつ}に{孫|まご}にお{年|とし}{玉|だま}をやりました。'
        }
      ]
    },
    {
      pattern: '～て いただきます / ～て くださいます / ～て やります',
      items: [
        {
          prompt: {
            vi: 'Tôi đã đọc sách tranh cho con trai. (dùng やります)',
            en: 'I read a picture book to my son. (use やります)'
          },
          ja: '{息|むす}{子|こ}に{絵|え}{本|ほん}を{読|よ}んでやりました。'
        },
        {
          prompt: {
            vi: 'Tôi được thầy giáo sửa phát âm cho. (dùng いただきます)',
            en: 'My teacher corrected my pronunciation for me. (use いただきます)'
          },
          ja: '{先|せん}{生|せい}に{発|はつ}{音|おん}を{直|なお}していただきました。'
        }
      ]
    },
    {
      pattern: '～て くださいませんか',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị tăng nhiệt độ máy sưởi giúp tôi được không ạ? (dùng くださいませんか)',
            en: 'Could you please raise the temperature of the heater? (use くださいませんか)'
          },
          ja: '{暖|だん}{房|ぼう}の{温|おん}{度|ど}を{上|あ}げてくださいませんか？'
        },
        {
          prompt: {
            vi: 'Anh/Chị nói chậm hơn một chút được không ạ? (dùng くださいませんか)',
            en: 'Could you please speak a little more slowly? (use くださいませんか)'
          },
          ja: 'もう{少|すこ}しゆっくり{話|はな}してくださいませんか？'
        }
      ]
    },
    {
      pattern: 'N に V',
      items: [
        {
          prompt: {
            vi: 'Tôi sẽ tặng đĩa làm quà cưới.',
            en: "I'll give a plate as a wedding present."
          },
          ja: '{結|けっ}{婚|こん}のお{祝|いわ}いに{皿|さら}をあげます。'
        },
        {
          prompt: {
            vi: 'Tất cả chúng tôi đã cùng chụp ảnh làm kỷ niệm tốt nghiệp.',
            en: 'We all took a photo together as a memento of our graduation.'
          },
          ja: '{卒|そつ}{業|ぎょう}の{記|き}{念|ねん}にみんなで{写|しゃ}{真|しん}を{撮|と}りました。'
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
      ja: 'ご{結|けっ}{婚|こん}おめでとうございます。'
    },
    {
      prompt: {
        vi: 'Chúc hai người hạnh phúc.',
        en: 'I wish you both every happiness.'
      },
      ja: 'どうぞお{幸|しあわ}せに。'
    }
  ]
};
