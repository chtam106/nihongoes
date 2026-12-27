import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson42SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-dict / N の ＋ ために、～',
      items: [
        {
          prompt: {
            vi: 'Tôi học luật để trở thành luật sư.',
            en: 'I study law in order to become a lawyer.'
          },
          ja: '{弁|べん}{護|ご}{士|し}に なる ために、{法|ほう}{律|りつ}を {勉|べん}{強|きょう}します。'
        },
        {
          prompt: {
            vi: 'Tôi làm việc chăm chỉ vì gia đình.',
            en: 'I work hard for my family.'
          },
          ja: '{家|か}{族|ぞく}の ために、{一|いっ}{生|しょう}{懸|けん}{命|めい} {働|はたら}いています。'
        }
      ]
    },
    {
      pattern: 'V-dict の / N ＋ に ～',
      items: [
        {
          prompt: {
            vi: 'Furoshiki được dùng để gói quà.',
            en: 'A furoshiki is used for wrapping gifts.'
          },
          ja: 'ふろしきは {贈|おく}り{物|もの}を {包|つつ}むのに {使|つか}います。'
        },
        {
          prompt: {
            vi: 'Túi này chắc chắn và tiện cho du lịch.',
            en: 'This bag is sturdy and handy for traveling.'
          },
          ja: 'この かばんは {丈|じょう}{夫|ぶ}で、{旅|りょ}{行|こう}に {便|べん}{利|り}です。'
        }
      ]
    },
    {
      pattern: 'Quantifier ＋ は / も',
      items: [
        {
          prompt: {
            vi: 'Anh để dành tới một nửa luôn sao?',
            en: "You're saving as much as half?"
          },
          ja: '{半|はん}{分|ぶん}も {貯|ちょ}{金|きん}するんですか。'
        },
        {
          prompt: {
            vi: 'Công việc này ít nhất cũng mất ba ngày.',
            en: 'This job will take at least three days.'
          },
          ja: 'この {仕|し}{事|ごと}は {少|すく}なくとも {３日|みっか}は かかります。'
        }
      ]
    },
    {
      pattern: 'N ＋ によって',
      items: [
        {
          prompt: {
            vi: 'Mì cốc được phát minh bởi Ando Momofuku.',
            en: 'Cup noodles were invented by Momofuku Ando.'
          },
          ja: 'カップめんは {安|あん}{藤|どう}{百|もも}{福|ふく}によって {発|はつ}{明|めい}されました。'
        },
        {
          prompt: {
            vi: 'Giá cả khác nhau tùy theo cửa hàng.',
            en: 'Prices differ depending on the shop.'
          },
          ja: '{値|ね}{段|だん}は {店|みせ}によって {違|ちが}います。'
        }
      ]
    }
  ],
  phrases: []
};
