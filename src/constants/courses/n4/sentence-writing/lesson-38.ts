import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson38SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-dictionary ＋ のは Adj です',
      items: [
        {
          prompt: {
            vi: 'Đi du lịch cùng mọi người thật vui.',
            en: 'Traveling together with everyone is fun.'
          },
          ja: 'みんなで{旅|りょ}{行|こう}するのは{楽|たの}しいです。'
        },
        {
          prompt: {
            vi: 'Nằm viện một mình thật vất vả.',
            en: 'Being in the hospital alone is hard.'
          },
          ja: '{一|ひと}{人|り}で{入|にゅう}{院|いん}するのは{大|たい}{変|へん}です。'
        }
      ]
    },
    {
      pattern: 'V-dictionary ＋ のが Adj です',

      items: [
        {
          prompt: {
            vi: 'Chị tôi nấu ăn giỏi.',
            en: 'My older sister is good at cooking.'
          },
          ja: '{姉|あね}は{料|りょう}{理|り}を{作|つく}るのが{上|じょう}{手|ず}です。'
        },
        {
          prompt: {
            vi: 'Tôi thích đi bộ dọc bờ biển vào buổi sáng.',
            en: 'I like walking along the coast in the morning.'
          },
          ja: '{朝|あさ}、{海|かい}{岸|がん}を{歩|ある}くのが{好|す}きです。'
        }
      ]
    },
    {
      pattern: 'V-dictionary ＋ のを {忘|わす}れました',
      items: [
        {
          prompt: {
            vi: 'Tôi quên uống thuốc.',
            en: 'I forgot to take my medicine.'
          },
          ja: '{薬|くすり}を{飲|の}むのを{忘|わす}れました。'
        },
        {
          prompt: {
            vi: 'Tôi quên tắt nguồn điều hòa. (dùng 電源)',
            en: 'I forgot to turn off the air conditioner. (use 電源)'
          },
          ja: 'エアコンの{電|でん}{源|げん}を{切|き}るのを{忘|わす}れました。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ のを {知|し}っていますか',

      items: [
        {
          prompt: {
            vi: 'Anh/Chị có biết anh Tanaka tháng sau cưới không?',
            en: 'Do you know that Mr. Tanaka is getting married next month?'
          },
          ja: '{田|た}{中|なか}さんが{来|らい}{月|げつ}{結|けっ}{婚|こん}するのを{知|し}っていますか？'
        },
        {
          prompt: {
            vi: 'Anh/Chị có biết trưởng phòng sắp chuyển công tác không? ...Không, tôi không biết. (nghe hỏi mới biết)',
            en: "Do you know that the department manager is being transferred? ...No, I didn't know."
          },
          ja: '{部|ぶ}{長|ちょう}が{転|てん}{勤|きん}するのを{知|し}っていますか？……いいえ、{知|し}りませんでした。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ のは N です',
      items: [
        {
          prompt: {
            vi: 'Lần đầu tiên hai người gặp nhau là khi nào? (dùng のは)',
            en: 'When was it that you two first met? (use のは)'
          },
          ja: '{初|はじ}めて{会|あ}ったのはいつですか？'
        },
        {
          prompt: {
            vi: 'Nơi chị tôi sinh ra là một ngôi làng nhỏ. (dùng のは)',
            en: 'The place where my older sister was born is a small village. (use のは)'
          },
          ja: '{姉|あね}が{生|う}まれたのは{小|ちい}さな{村|むら}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Ôi, chết rồi! (vừa nhớ ra mình quên một việc)',
        en: 'Oh no! (you just remembered that you forgot something)'
      },
      ja: 'あ、いけない。'
    },
    {
      prompt: {
        vi: 'Tôi thích sắp xếp đồ đạc. (đang giải thích, dùng んです)',
        en: 'I like organizing things. (explaining, use んです)'
      },
      ja: '{整|せい}{理|り}するのが{好|す}きなんです。'
    },
    {
      prompt: {
        vi: 'Tôi xin phép về trước.',
        en: 'Excuse me for leaving before you.'
      },
      ja: 'お{先|さき}に{失|しつ}{礼|れい}します。'
    }
  ]
};
