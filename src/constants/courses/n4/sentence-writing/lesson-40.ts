import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson40SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Question + か / かどうか',
      items: [
        {
          prompt: {
            en: 'Please check whether the size fits.',
            vi: 'Hãy kiểm tra xem có vừa không.'
          },
          ja: 'サイズが {合|あ}うか どうか、{確|たし}かめて ください。'
        },
        {
          prompt: {
            en: 'Please check what time flight JL107 departs.',
            vi: 'Hãy tra xem chuyến bay JL107 khởi hành lúc mấy giờ.'
          },
          ja: 'JL107{便|びん}が {何|なん}{時|じ}に {出|しゅっ}{発|ぱつ}するか、{調|しら}べて ください。'
        },
        {
          prompt: {
            en: 'We do not know yet whether the plane will fly because of the snow.',
            vi: 'Vì tuyết nên vẫn chưa biết máy bay có cất cánh được không.'
          },
          ja: '{雪|ゆき}で {飛|ひ}{行|こう}{機|き}が {飛|と}ぶかどうか、まだ わかりません。'
        },
        {
          prompt: {
            en: 'Please tell me whether you can come to the year-end party.',
            vi: 'Hãy cho biết anh/chị có đến tiệc tất niên được không.'
          },
          ja: '{忘|ぼう}{年|ねん}{会|かい}に {来|こ}られるかどうか、{教|おし}えて ください。'
        },
        {
          prompt: {
            en: 'I asked the teacher whether this question will be on the test.',
            vi: 'Tôi đã hỏi thầy xem câu này có ra trong bài kiểm tra không.'
          },
          ja: 'この {問|もん}{題|だい}が テストに {出|で}るかどうか、{先|せん}{生|せい}に {聞|き}きました。'
        },
        {
          prompt: {
            en: 'Please count how many apples there are.',
            vi: 'Hãy đếm xem có bao nhiêu quả táo.'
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
            en: 'I will try on these trousers.',
            vi: 'Tôi sẽ mặc thử chiếc quần này.'
          },
          ja: 'この ズボンを {履|は}いて みます。'
        },
        {
          prompt: {
            en: 'I will try measuring the length.',
            vi: 'Tôi sẽ thử đo chiều dài.'
          },
          ja: '{長|なが}さを {測|はか}って みます。'
        },
        {
          prompt: {
            en: 'I will try weighing it.',
            vi: 'Tôi sẽ thử cân.'
          },
          ja: '{重|おも}さを {量|はか}って みます。'
        },
        {
          prompt: {
            en: 'I will try consulting the teacher.',
            vi: 'Tôi sẽ thử hỏi ý kiến giáo viên.'
          },
          ja: '{先|せん}{生|せい}に {相|そう}{談|だん}して みます。'
        },
        {
          prompt: {
            en: 'I will try running a marathon.',
            vi: 'Tôi sẽ thử chạy marathon.'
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
            en: 'What is the length of this stick?',
            vi: 'Chiều dài cây gậy này là bao nhiêu?'
          },
          ja: 'この {棒|ぼう}の {長|なが}さは {何|なん}センチですか。'
        },
        {
          prompt: { en: 'This package weighs 200 grams.', vi: 'Gói hàng này nặng 200 gam.' },
          ja: 'この {荷|に}{物|もつ}の {重|おも}さは 200グラムです。'
        },
        {
          prompt: { en: 'Mount Fuji is 3,776 meters high.', vi: 'Núi Phú Sĩ cao 3776 mét.' },
          ja: '{富|ふ}{士|じ}{山|さん}の {高|たか}さは 3776メートルです。'
        },
        {
          prompt: {
            en: 'Please measure the size of this box.',
            vi: 'Hãy đo kích thước cái hộp này.'
          },
          ja: 'この {箱|はこ}の {大|おお}きさを {測|はか}って ください。'
        },
        {
          prompt: {
            en: 'I am still not used to the heat of Japanese summers.',
            vi: 'Tôi vẫn chưa quen với cái nóng mùa hè Nhật Bản.'
          },
          ja: '{日|に}{本|ほん}の {夏|なつ}の {暑|あつ}さには まだ {慣|な}れません。'
        },
        {
          prompt: {
            en: 'I chose this apartment for the convenience of being near the station.',
            vi: 'Tôi chọn căn hộ này vì sự tiện lợi gần ga.'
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
            en: 'I wonder if the New Year party will go well.',
            vi: 'Không biết tiệc đầu năm có suôn sẻ không.'
          },
          ja: '{新|しん}{年|ねん}{会|かい}は うまくいくかな。'
        },
        {
          prompt: {
            en: 'I wonder if there is an after-party.',
            vi: 'Không biết có tiệc sau không.'
          },
          ja: '{二|に}{次|じ}{会|かい}が あるかな。'
        },
        {
          prompt: {
            en: 'I wonder if I can do well at the recital.',
            vi: 'Không biết buổi biểu diễn mình có làm tốt không nhỉ.'
          },
          ja: '{発|はっ}{表|ぴょう}{会|かい}、うまく できるかな。'
        },
        {
          prompt: {
            en: 'I wonder if it will be sunny tomorrow.',
            vi: 'Không biết mai trời có nắng không nhỉ.'
          },
          ja: 'あしたは {晴|は}れるかな。'
        },
        {
          prompt: {
            en: 'I wonder if Mr. Tanaka has arrived yet.',
            vi: 'Không biết anh Tanaka đã đến chưa nhỉ.'
          },
          ja: '{田|た}{中|なか}さん、もう {着|つ}いたかな。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'Please check what time JL107 arrives.',
        vi: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.'
      },
      ja: 'JL107{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。'
    },
    {
      prompt: {
        en: 'May I try on these pants?',
        vi: 'Tôi mặc thử cái quần này được không?'
      },
      ja: 'この ズボン、{試|ため}しに {履|は}いて みて も いいですか。'
    }
  ]
};
