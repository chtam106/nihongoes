import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson40SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Question + か / かどうか',
      items: [
        {
          prompt: {
            vi: 'Hãy tra xem chuyến bay JL107 khởi hành lúc mấy giờ.',
            en: 'Please check what time flight JL107 departs.'
          },
          ja: '{JL|ジェーエル}{１０７|ひゃくなな}{便|びん}が {何|なん}{時|じ}に {出|しゅっ}{発|ぱつ}するか、{調|しら}べて ください。'
        },
        {
          prompt: {
            vi: 'Vì tuyết nên vẫn chưa biết máy bay có cất cánh được không.',
            en: "Because of the snow, we don't know yet whether the plane will fly."
          },
          ja: '{雪|ゆき}で {飛|ひ}{行|こう}{機|き}が {飛|と}ぶかどうか、まだ わかりません。'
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
          ja: 'この ズボンを {履|は}いて みます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ thử hỏi ý kiến giáo viên.',
            en: "I'll try talking it over with my teacher."
          },
          ja: '{先|せん}{生|せい}に {相|そう}{談|だん}して みます。'
        }
      ]
    },
    {
      pattern: 'i-adj さ / na-adj さ',
      items: [
        {
          prompt: {
            vi: 'Chiều dài cây gậy này là bao nhiêu?',
            en: 'What is the length of this stick in centimeters?'
          },
          ja: 'この {棒|ぼう}の {長|なが}さは {何|なん}センチですか。'
        },
        {
          prompt: {
            vi: 'Tôi chọn căn hộ này vì sự tiện lợi gần ga.',
            en: 'I chose this apartment for the convenience of being near the station.'
          },
          ja: '{駅|えき}に {近|ちか}い {便|べん}{利|り}さで、この アパートを {選|えら}びました。'
        }
      ]
    },
    {
      pattern: '～かな',
      items: [
        {
          prompt: {
            vi: 'Không biết tiệc đầu năm có suôn sẻ không.',
            en: "I wonder if the New Year's party will go well."
          },
          ja: '{新|しん}{年|ねん}{会|かい}は うまくいくかな。'
        },
        {
          prompt: {
            vi: 'Không biết anh Tanaka đã đến chưa nhỉ.',
            en: 'I wonder if Mr. Tanaka has arrived yet.'
          },
          ja: '{田|た}{中|なか}さん、もう {着|つ}いたかな。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.',
        en: 'Please check what time flight JL107 arrives.'
      },
      ja: '{JL|ジェーエル}{１０７|ひゃくなな}{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。'
    },
    {
      prompt: {
        vi: 'Tôi mặc thử cái quần này được không?',
        en: 'May I try on these pants?'
      },
      ja: 'この ズボン、{試|ため}しに {履|は}いて みて も いいですか。'
    }
  ]
};
