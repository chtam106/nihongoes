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
          ja: '{弁|べん}{護|ご}{士|し}になるために、{法|ほう}{律|りつ}を{勉|べん}{強|きょう}します。'
        },
        {
          prompt: {
            vi: 'Tôi làm việc chăm chỉ vì gia đình.',
            en: 'I work hard for my family.'
          },
          ja: '{家|か}{族|ぞく}のために、{一|いっ}{生|しょう}{懸|けん}{命|めい}{働|はたら}いています。'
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
          ja: 'ふろしきは{贈|おく}り{物|もの}を{包|つつ}むのに{使|つか}います。'
        },
        {
          prompt: {
            vi: 'Túi này chắc chắn và tiện cho du lịch.',
            en: 'This bag is sturdy and handy for traveling.'
          },
          ja: 'このかばんは{丈|じょう}{夫|ぶ}で、{旅|りょ}{行|こう}に{便|べん}{利|り}です。'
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
          ja: '{半|はん}{分|ぶん}も{貯|ちょ}{金|きん}するんですか？'
        },
        {
          prompt: {
            vi: 'Công việc này ít nhất cũng mất ba ngày.',
            en: 'This job will take at least three days.'
          },
          ja: 'この{仕|し}{事|ごと}は{３日|みっか}はかかります。'
        }
      ]
    },
    {
      pattern: 'N ＋ によって',
      items: [
        {
          prompt: {
            vi: 'Mì ly do Ando Momofuku phát minh.',
            en: 'Cup noodles were invented by Momofuku Ando.'
          },
          ja: 'カップめんは{安|あん}{藤|どう}{百|もも}{福|ふく}によって{発|はつ}{明|めい}されました。'
        },
        {
          prompt: {
            vi: 'Bài hát này do một nhạc sĩ nổi tiếng sáng tác.',
            en: 'This song was written by a famous musician.'
          },
          ja: 'この{歌|うた}は{有|ゆう}{名|めい}な{音|おん}{楽|がく}{家|か}によって{作|つく}られました。'
        }
      ]
    }
  ],
  phrases: []
};
