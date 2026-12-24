import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson40SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Question + か / かどうか',
      items: [
        {
          prompt: { vi: 'Hãy kiểm tra xem có vừa không.' },
          ja: 'サイズが {合|あ}うか どうか、{確|たし}かめて ください。'
        },
        {
          prompt: { vi: 'Hãy tra xem chuyến bay JL107 khởi hành lúc mấy giờ.' },
          ja: '{JL|ジェーエル}{107|ひゃくなな}{便|びん}が {何|なん}{時|じ}に {出|しゅっ}{発|ぱつ}するか、{調|しら}べて ください。'
        },
        {
          prompt: { vi: 'Vì tuyết nên vẫn chưa biết máy bay có cất cánh được không.' },
          ja: '{雪|ゆき}で {飛|ひ}{行|こう}{機|き}が {飛|と}ぶかどうか、まだ わかりません。'
        },
        {
          prompt: { vi: 'Hãy cho biết anh/chị có đến tiệc tất niên được không.' },
          ja: '{忘|ぼう}{年|ねん}{会|かい}に {来|こ}られるかどうか、{教|おし}えて ください。'
        },
        {
          prompt: { vi: 'Tôi đã hỏi thầy xem câu này có ra trong bài kiểm tra không.' },
          ja: 'この {問|もん}{題|だい}が テストに {出|で}るかどうか、{先|せん}{生|せい}に {聞|き}きました。'
        },
        {
          prompt: { vi: 'Hãy đếm xem có bao nhiêu quả táo.' },
          ja: 'りんごが {何|なん}{個|こ} あるか、{数|かぞ}えて ください。'
        }
      ]
    },
    {
      pattern: 'V-て みます',
      items: [
        {
          prompt: { vi: 'Tôi sẽ mặc thử chiếc quần này.' },
          ja: 'この ズボンを {履|は}いて みます。'
        },
        {
          prompt: { vi: 'Tôi sẽ thử đo chiều dài.' },
          ja: '{長|なが}さを {測|はか}って みます。'
        },
        {
          prompt: { vi: 'Tôi sẽ thử cân.' },
          ja: '{重|おも}さを {量|はか}って みます。'
        },
        {
          prompt: { vi: 'Tôi sẽ thử hỏi ý kiến giáo viên.' },
          ja: '{先|せん}{生|せい}に {相|そう}{談|だん}して みます。'
        },
        {
          prompt: { vi: 'Tôi sẽ thử chạy marathon.' },
          ja: 'マラソンを {走|はし}って みます。'
        }
      ]
    },
    {
      pattern: 'i-adj さ / na-adj さ',
      items: [
        {
          prompt: { vi: 'Chiều dài cây gậy này là bao nhiêu?' },
          ja: 'この {棒|ぼう}の {長|なが}さは {何|なん}センチですか。'
        },
        {
          prompt: { vi: 'Gói hàng này nặng 200 gam.' },
          ja: 'この {荷|に}{物|もつ}の {重|おも}さは 200グラムです。'
        },
        {
          prompt: { vi: 'Núi Phú Sĩ cao 3776 mét.' },
          ja: '{富|ふ}{士|じ}{山|さん}の {高|たか}さは 3776メートルです。'
        },
        {
          prompt: { vi: 'Hãy đo kích thước cái hộp này.' },
          ja: 'この {箱|はこ}の {大|おお}きさを {測|はか}って ください。'
        },
        {
          prompt: { vi: 'Tôi vẫn chưa quen với cái nóng mùa hè Nhật Bản.' },
          ja: '{日|に}{本|ほん}の {夏|なつ}の {暑|あつ}さには まだ {慣|な}れません。'
        },
        {
          prompt: { vi: 'Tôi chọn căn hộ này vì sự tiện lợi gần ga.' },
          ja: '{駅|えき}に {近|ちか}い {便|べん}{利|り}さで、この アパートを {選|えら}びました。'
        }
      ]
    },
    {
      pattern: '～かな',
      items: [
        {
          prompt: { vi: 'Không biết tiệc đầu năm có suôn sẻ không.' },
          ja: '{新|しん}{年|ねん}{会|かい}は うまくいくかな。'
        },
        {
          prompt: { vi: 'Không biết có tiệc sau không.' },
          ja: '{二|に}{次|じ}{会|かい}が あるかな。'
        },
        {
          prompt: { vi: 'Không biết buổi biểu diễn mình có làm tốt không nhỉ.' },
          ja: '{発|はっ}{表|ぴょう}{会|かい}、うまく できるかな。'
        },
        {
          prompt: { vi: 'Không biết mai trời có nắng không nhỉ.' },
          ja: 'あしたは {晴|は}れるかな。'
        },
        {
          prompt: { vi: 'Không biết anh Tanaka đã đến chưa nhỉ.' },
          ja: '{田|た}{中|なか}さん、もう {着|つ}いたかな。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Hãy kiểm tra xem chuyến bay JL107 đến lúc mấy giờ.' },
      ja: '{JL|ジェーエル}{107|ひゃくなな}{便|びん}が {何|なん}{時|じ}に {着|つ}くか、{調|しら}べて ください。'
    },
    {
      prompt: { vi: 'Tôi mặc thử cái quần này được không?' },
      ja: 'この ズボン、{試|ため}しに {履|は}いて みて も いいですか。'
    }
  ]
};
