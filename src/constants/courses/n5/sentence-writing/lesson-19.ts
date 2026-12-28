import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson19SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-た',
      items: [
        {
          prompt: {
            vi: 'Năm ngoái tôi leo núi Phú Sĩ. (nói thân mật)',
            en: 'I climbed Mount Fuji last year. (casual)'
          },
          ja: '{去|きょ}{年|ねん}、{富|ふ}{士|じ}{山|さん}に{登|のぼ}った。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi dọn phòng. (nói thân mật)',
            en: 'I cleaned my room yesterday. (casual)'
          },
          ja: 'きのう{部|へ}{屋|や}を{掃|そう}{除|じ}した。'
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',

      items: [
        {
          prompt: {
            vi: 'Anh/Chị đã từng trượt tuyết chưa? ...Rồi, một lần.',
            en: 'Have you ever skied? ...Yes, once.'
          },
          ja: 'スキーをしたことがありますか？……はい、{一|いち}{度|ど}あります。'
        },
        {
          prompt: {
            vi: 'Anh/Chị đã từng cưỡi ngựa chưa? ...Chưa, chưa lần nào.',
            en: 'Have you ever ridden a horse? ...No, never.'
          },
          ja: '{馬|うま}に{乗|の}ったことがありますか？……いいえ、{一|いち}{度|ど}もありません。'
        }
      ]
    },
    {
      pattern: 'V-たり、V-たり します',
      items: [
        {
          prompt: {
            vi: 'Ngày nghỉ tôi dọn dẹp, giặt giũ, v.v.',
            en: 'On my days off I do things like cleaning and laundry.'
          },
          ja: '{休|やす}みの{日|ひ}は{掃|そう}{除|じ}したり、{洗|せん}{濯|たく}したりします。'
        },
        {
          prompt: {
            vi: 'Tháng trước tôi bơi ở biển, leo núi, v.v.',
            en: 'Last month I did things like swimming in the sea and climbing mountains.'
          },
          ja: '{先|せん}{月|げつ}、{海|うみ}で{泳|およ}いだり、{山|やま}に{登|のぼ}ったりしました。'
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に / N に なります',
      items: [
        {
          prompt: {
            vi: 'Tôi thấy buồn ngủ dần rồi.',
            en: 'I gradually got sleepy.'
          },
          ja: 'だんだん{眠|ねむ}くなりました。'
        },
        {
          prompt: {
            vi: 'Anh Miller giỏi tiếng Nhật lên rồi.',
            en: 'Mr. Miller has gotten good at Japanese.'
          },
          ja: 'ミラーさんは{日|に}{本|ほん}{語|ご}が{上|じょう}{手|ず}になりました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cạn ly! / Nâng ly!',
        en: 'Cheers!'
      },
      ja: '{乾|かん}{杯|ぱい}'
    },
    {
      prompt: {
        vi: 'Việc đó thì quá sức.',
        en: "That's too much. (it can't be done)"
      },
      ja: 'それは{無|む}{理|り}です。'
    },
    {
      prompt: {
        vi: 'Rau tốt cho sức khỏe.',
        en: 'Vegetables are good for your health.'
      },
      ja: '{野|や}{菜|さい}は{体|からだ}にいいです。'
    },
    {
      prompt: {
        vi: 'Đúng vậy nhỉ. / Tôi cũng thấy thế.',
        en: "That's true. / I agree."
      },
      ja: 'そうですね。'
    }
  ]
};
