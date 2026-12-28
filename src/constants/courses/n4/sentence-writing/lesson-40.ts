import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson40SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Question ＋ か / かどうか',
      items: [
        {
          prompt: {
            vi: 'Hãy tra xem chuyến bay JL107 khởi hành lúc mấy giờ.',
            en: 'Please check what time flight JL107 departs.'
          },
          ja: '{JL|ジェーエル}{１０７|ひゃくなな}{便|びん}が{何|なん}{時|じ}に{出|しゅっ}{発|ぱつ}するか、{調|しら}べてください。'
        },
        {
          prompt: {
            vi: 'Vì tuyết nên vẫn chưa biết máy bay có cất cánh được không.',
            en: "Because of the snow, we don't know yet whether the plane will fly."
          },
          ja: '{雪|ゆき}で{飛|ひ}{行|こう}{機|き}が{飛|と}ぶかどうか、まだわかりません。'
        }
      ]
    },
    {
      pattern: 'V-て みます',
      items: [
        {
          prompt: {
            vi: 'Tôi sẽ mặc thử chiếc quần này.',
            en: "I'll try on these pants."
          },
          ja: 'このズボンをはいてみます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ thử hỏi ý kiến giáo viên.',
            en: "I'll try talking it over with my teacher."
          },
          ja: '{先|せん}{生|せい}に{相|そう}{談|だん}してみます。'
        }
      ]
    },
    {
      pattern: 'i-adj さ / na-adj さ',
      items: [
        {
          prompt: {
            vi: 'Cái bàn này dài bao nhiêu xăng ti mét? (dùng ～さ)',
            en: 'How many centimeters long is this desk? (use ～さ)'
          },
          ja: 'この{机|つくえ}の{長|なが}さは{何|なん}センチですか？'
        },
        {
          prompt: {
            vi: 'Hãy cân xem hành lý nặng bao nhiêu. (dùng ～さ)',
            en: 'Please weigh the luggage to see how heavy it is. (use ～さ)'
          },
          ja: '{荷|に}{物|もつ}の{重|おも}さを{量|はか}ってください。'
        }
      ]
    },
    {
      pattern: '～でしょうか',
      items: [
        {
          prompt: {
            vi: 'Không biết tiệc đầu năm có suôn sẻ không ạ? (dùng でしょうか)',
            en: "Do you think the New Year's party will go well? (use でしょうか)"
          },
          ja: '{新|しん}{年|ねん}{会|かい}はうまくいくでしょうか？'
        },
        {
          prompt: {
            vi: 'Không biết anh Tanaka đã đến nơi chưa ạ? (dùng でしょうか)',
            en: 'Do you think Mr. Tanaka has arrived yet? (use でしょうか)'
          },
          ja: '{田|た}{中|なか}さんはもう{着|つ}いたでしょうか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Thế nào ạ? (lịch sự hơn どうですか)',
        en: 'How is it? (more polite than どうですか)'
      },
      ja: 'どうでしょうか？'
    }
  ]
};
