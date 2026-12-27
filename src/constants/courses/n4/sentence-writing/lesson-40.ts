import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson40SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Question + か / かどうか',
      items: [
        {
          prompt: {
            vi: 'Hãy kiểm tra xem có vừa không.',
            en: 'Please check whether the size fits.'
          },
          ja: 'サイズが {合|あ}うか どうか、{確|たし}かめて ください。'
        },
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
        },
        {
          prompt: {
            vi: 'Hãy cho biết anh/chị có đến tiệc tất niên được không.',
            en: 'Please tell me whether you can come to the year-end party.'
          },
          ja: '{忘|ぼう}{年|ねん}{会|かい}に {来|こ}られるかどうか、{教|おし}えて ください。'
        },
        {
          prompt: {
            vi: 'Tôi đã hỏi thầy xem câu này có ra trong bài kiểm tra không.',
            en: 'I asked the teacher whether this question will come up on the test.'
          },
          ja: 'この {問|もん}{題|だい}が テストに {出|で}るかどうか、{先|せん}{生|せい}に {聞|き}きました。'
        },
        {
          prompt: {
            vi: 'Hãy đếm xem có bao nhiêu quả táo.',
            en: 'Please count how many apples there are.'
          },
          ja: 'りんごが {何|なん}{個|こ} あるか、{数|かぞ}えて ください。'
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
            vi: 'Tôi sẽ thử đo chiều dài.',
            en: "I'll try measuring the length."
          },
          ja: '{長|なが}さを {測|はか}って みます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ thử cân.',
            en: "I'll try measuring the weight."
          },
          ja: '{重|おも}さを {量|はか}って みます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ thử hỏi ý kiến giáo viên.',
            en: "I'll try talking it over with my teacher."
          },
          ja: '{先|せん}{生|せい}に {相|そう}{談|だん}して みます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ thử chạy marathon.',
            en: "I'll try running a marathon."
          },
          ja: 'マラソンを {走|はし}って みます。'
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
            vi: 'Gói hàng này nặng 200 gam.',
            en: 'The weight of this package is 200 grams.'
          },
          ja: 'この {荷|に}{物|もつ}の {重|おも}さは ２００グラムです。'
        },
        {
          prompt: {
            vi: 'Núi Phú Sĩ cao 3776 mét.',
            en: 'The height of Mount Fuji is 3,776 meters.'
          },
          ja: '{富|ふ}{士|じ}{山|さん}の {高|たか}さは ３７７６メートルです。'
        },
        {
          prompt: {
            vi: 'Hãy đo kích thước cái hộp này.',
            en: 'Please measure the size of this box.'
          },
          ja: 'この {箱|はこ}の {大|おお}きさを {測|はか}って ください。'
        },
        {
          prompt: {
            vi: 'Tôi vẫn chưa quen với cái nóng mùa hè Nhật Bản.',
            en: "I'm still not used to the heat of summer in Japan."
          },
          ja: '{日|に}{本|ほん}の {夏|なつ}の {暑|あつ}さには まだ {慣|な}れません。'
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
            vi: 'Không biết có tiệc sau không.',
            en: "I wonder if there'll be an after-party."
          },
          ja: '{二|に}{次|じ}{会|かい}が あるかな。'
        },
        {
          prompt: {
            vi: 'Không biết buổi biểu diễn mình có làm tốt không nhỉ.',
            en: 'I wonder if I can do well at the recital.'
          },
          ja: '{発|はっ}{表|ぴょう}{会|かい}、うまく できるかな。'
        },
        {
          prompt: {
            vi: 'Không biết mai trời có nắng không nhỉ.',
            en: "I wonder if it'll be sunny tomorrow."
          },
          ja: 'あしたは {晴|は}れるかな。'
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
