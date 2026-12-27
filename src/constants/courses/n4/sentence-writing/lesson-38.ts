import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson38SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-plain の は / が ～',
      items: [
        {
          prompt: {
            vi: 'Đi du lịch cùng mọi người thật vui.',
            en: 'Traveling together with everyone is fun.'
          },
          ja: 'みんなで {旅|りょ}{行|こう}する のは {楽|たの}しいです。'
        },
        {
          prompt: {
            vi: 'Nằm viện một mình thật vất vả.',
            en: 'Being in the hospital alone is hard.'
          },
          ja: '{一|ひと}{人|り}で {入|にゅう}{院|いん}する のは {大|たい}{変|へん}です。'
        }
      ]
    },
    {
      pattern: 'V-plain の が {好|す}き / {上|じょう}{手|ず} / {下|へ}{手|た}',

      items: [
        {
          prompt: {
            vi: 'Chị tôi nấu ăn giỏi.',
            en: 'My older sister is good at cooking.'
          },
          ja: '{姉|あね}は {料|りょう}{理|り}を {作|つく}る のが {上|じょう}{手|ず}です。'
        },
        {
          prompt: {
            vi: 'Tôi thích đi dạo dọc bờ biển vào buổi sáng.',
            en: 'I like walking along the coast in the morning.'
          },
          ja: '{朝|あさ} {海|かい}{岸|がん}を {歩|ある}く のが {好|す}きです。'
        }
      ]
    },
    {
      pattern: 'V-plain の に なれます / {忘|わす}れます',

      items: [
        {
          prompt: {
            vi: 'Tôi đã quen với việc dậy sớm rồi.',
            en: "I've already gotten used to getting up early in the morning."
          },
          ja: '{朝|あさ} {早|はや}く {起|お}きる のに もう {慣|な}れました。'
        },
        {
          prompt: {
            vi: 'Tôi quên tắt điều hòa.',
            en: 'I forgot to turn off the air conditioner. (use 電源)'
          },
          ja: 'エアコンの {電|でん}{源|げん}を {切|き}る のを {忘|わす}れました。'
        }
      ]
    },
    {
      pattern: '～{知|し}っていますか',

      items: [
        {
          prompt: {
            vi: 'Anh có biết anh Tanaka tháng sau cưới không?',
            en: 'Do you know that Mr. Tanaka is getting married next month?'
          },
          ja: '{田|た}{中|なか}さんが {来|らい}{月|げつ} {結|けっ}{婚|こん}する のを {知|し}っていますか。'
        },
        {
          prompt: {
            vi: 'Anh có biết trưởng phòng sắp chuyển công tác không? ...Không, tôi không biết.',
            en: "Do you know that the department manager is being transferred? ...No, I didn't know."
          },
          ja: '{部|ぶ}{長|ちょう}が {転|てん}{勤|きん}する のを {知|し}っていますか。……いいえ、{知|し}りませんでした。'
        }
      ]
    },
    {
      pattern: 'N / V-plain {時|じ}',

      items: [
        {
          prompt: {
            vi: 'Hồi tiểu học tôi hay bơi ở sông.',
            en: 'When I was in elementary school, I often swam in the river.'
          },
          ja: '{小|しょう}{学|がっ}{校|こう}の {時|とき}、よく {川|かわ}で {泳|およ}ぎました。'
        },
        {
          prompt: {
            vi: 'Khi về trước người khác thì nói "Osaki ni shitsurei shimasu".',
            en: 'When you go home before others, you say "Osaki ni shitsurei shimasu."'
          },
          ja: '{先|さき}に {帰|かえ}る {時|とき}は、「お{先|さき}に {失|しつ}{礼|れい}します」と {言|い}います。'
        }
      ]
    },
    {
      pattern: '～のに',
      items: [
        {
          prompt: {
            vi: 'Đã hứa rồi vậy mà anh ấy không đến.',
            en: "Even though he promised, he didn't come."
          },
          ja: '{約|やく}{束|そく}した のに、{彼|かれ}は {来|き}ませんでした。'
        },
        {
          prompt: {
            vi: 'Là sinh đôi vậy mà tính cách khác hẳn nhau.',
            en: 'Even though they are twins, their personalities are completely different.'
          },
          ja: '{双|ふた}{子|ご}なのに、{性|せい}{格|かく}が ぜんぜん {違|ちが}います。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi thích dọn dẹp.',
        en: 'I like organizing things. (explaining, use んです)'
      },
      ja: '{整|せい}{理|り}する のが {好|す}き なんです。'
    },
    {
      prompt: {
        vi: 'Tôi xin phép về trước.',
        en: 'Excuse me for leaving before you.'
      },
      ja: 'お{先|さき}に {失|しつ}{礼|れい}します。'
    }
  ]
};
