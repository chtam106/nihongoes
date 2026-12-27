import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson18SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V (dictionary form)',
      items: [
        {
          prompt: {
            vi: 'Mỗi sáng tôi rửa tay. (thân mật)',
            en: 'I wash my hands every morning. (casual)'
          },
          ja: '{毎|まい}{朝|あさ}、{手|て}を{洗|あら}う。'
        },
        {
          prompt: {
            vi: 'Tôi vứt tạp chí cũ. (thân mật)',
            en: 'I throw away old magazines. (casual)'
          },
          ja: '{古|ふる}い{雑|ざっ}{誌|し}を{捨|す}てる。'
        }
      ]
    },
    {
      pattern: 'N が できます / V-ことが できます',

      items: [
        {
          prompt: {
            vi: 'Anh/chị biết tiếng Anh không?',
            en: 'Can you speak English? (use できます)'
          },
          ja: '{英|えい}{語|ご}ができますか？'
        },
        {
          prompt: {
            vi: 'Tôi bơi được 100 mét.',
            en: 'I can swim 100 meters.'
          },
          ja: '{１００|ひゃく}メートル{泳|およ}ぐことができます。'
        }
      ]
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',

      items: [
        {
          prompt: {
            vi: 'Sở thích của tôi là âm nhạc.',
            en: 'My hobby is music.'
          },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}です。'
        },
        {
          prompt: {
            vi: 'Sở thích của tôi là viết nhật ký.',
            en: 'My hobby is writing in my diary.'
          },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{日|にっ}{記|き}を{書|か}くことです。'
        }
      ]
    },
    {
      pattern: 'V / N の / time {前|まえ}に',
      items: [
        {
          prompt: {
            vi: 'Tôi rửa tay trước bữa ăn.',
            en: 'I wash my hands before a meal.'
          },
          ja: '{食|しょく}{事|じ}の{前|まえ}に、{手|て}を{洗|あら}います。'
        },
        {
          prompt: {
            vi: 'Tôi viết nhật ký trước khi ngủ.',
            en: 'I write in my diary before going to bed.'
          },
          ja: '{寝|ね}る{前|まえ}に、{日|にっ}{記|き}を{書|か}きます。'
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      items: [
        {
          prompt: {
            vi: 'Tem cổ thì khó mà mua được.',
            en: 'Old stamps are hard to buy. (use なかなか)'
          },
          ja: '{古|ふる}い{切|きっ}{手|て}はなかなか{買|か}うことができません。'
        },
        {
          prompt: {
            vi: 'Tôi mãi không ngủ được.',
            en: "I just can't get to sleep. (use なかなか)"
          },
          ja: 'なかなか{寝|ね}ることができません。'
        }
      ]
    },
    {
      pattern: 'ぜひ',
      items: [
        {
          prompt: {
            vi: 'Tôi rất muốn cưỡi ngựa.',
            en: "I'd really love to ride a horse. (use ぜひ)"
          },
          ja: 'ぜひ{馬|うま}に{乗|の}りたいです。'
        },
        {
          prompt: {
            vi: 'Nhất định anh/chị phải đến Nhật nhé.',
            en: 'Please do come to Japan. (use ぜひ)'
          },
          ja: 'ぜひ{日|に}{本|ほん}へ{来|き}てください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Thế á! (biểu thị sự ngạc nhiên)',
        en: 'Oh, wow! (shows surprise)'
      },
      ja: 'へえ。'
    },
    {
      prompt: {
        vi: 'Chuyện đó thú vị thật nhỉ.',
        en: "That's interesting, isn't it?"
      },
      ja: 'それは{面|おも}{白|しろ}いですね。'
    },
    {
      prompt: {
        vi: 'Thật không ạ?',
        en: 'Really? (polite)'
      },
      ja: '{本|ほん}{当|とう}ですか？'
    }
  ]
};
