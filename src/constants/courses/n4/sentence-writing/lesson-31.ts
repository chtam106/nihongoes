import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson31SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-volitional',
      items: [
        {
          prompt: {
            vi: 'Mệt rồi nhỉ. Nghỉ giải lao thôi.',
            en: "I'm tired, aren't you? Let's take a break. (casual)"
          },
          ja: '{疲|つか}れたね。{休|きゅう}{憩|けい}しよう。'
        },
        {
          prompt: {
            vi: 'Chủ nhật mình cùng đi triển lãm nhé.',
            en: "Let's go to the exhibition together on Sunday. (casual)"
          },
          ja: '{日|にち}{曜|よう}{日|び}、いっしょに{展|てん}{覧|らん}{会|かい}へ{行|い}こう。'
        },
        {
          prompt: {
            vi: 'Muộn rồi, mình về thôi.',
            en: "It's late, so let's go home. (casual)"
          },
          ja: 'もう{遅|おそ}いから、{帰|かえ}ろう。'
        },
        {
          prompt: {
            vi: 'Đói bụng rồi nhỉ. Ăn gì đó đi.',
            en: "I'm hungry, aren't you? Let's eat something. (casual)"
          },
          ja: 'おなかがすいたね。{何|なに}か{食|た}べよう。'
        },
        {
          prompt: {
            vi: 'Trời đẹp nên mình đi dạo công viên nhé.',
            en: "The weather is nice, so let's take a walk in the park. (casual)"
          },
          ja: '{天|てん}{気|き}がいいから、{公|こう}{園|えん}を{散|さん}{歩|ぽ}しよう。'
        }
      ]
    },
    {
      pattern: 'V-volitional と {思|おも}っています',
      items: [
        {
          prompt: {
            vi: 'Tôi định dự kỳ thi đầu vào cao học.',
            en: "I'm thinking of taking the graduate school entrance exam."
          },
          ja: '{大|だい}{学|がく}{院|いん}の{入|にゅう}{学|がく}{試|し}{験|けん}を{受|う}けようと{思|おも}っています。'
        },
        {
          prompt: {
            vi: 'Kỳ nghỉ dài này tôi định đi suối nước nóng với gia đình.',
            en: "I'm thinking of going to a hot spring with my family over the long holiday."
          },
          ja: '{連|れん}{休|きゅう}は{家|か}{族|ぞく}と{温|おん}{泉|せん}へ{行|い}こうと{思|おも}っています。'
        },
        {
          prompt: {
            vi: 'Tôi định ở lại chi nhánh Osaka.',
            en: "I'm thinking of staying at the Osaka branch. (not leaving it)"
          },
          ja: '{大|おお}{阪|さか}の{支|し}{店|てん}に{残|のこ}ろうと{思|おも}っています。'
        },
        {
          prompt: {
            vi: 'Tôi định công bố sản phẩm mới trong cuộc họp tháng sau.',
            en: "I'm thinking of announcing a new product at next month's meeting."
          },
          ja: '{来|らい}{月|げつ}の{会|かい}{議|ぎ}で{新|あたら}しい{製|せい}{品|ひん}を{発|はっ}{表|ぴょう}しようと{思|おも}っています。'
        },
        {
          prompt: {
            vi: 'Cuối tuần tôi định đi sở thú với con.',
            en: "I'm thinking of going to the zoo with my child this weekend."
          },
          ja: '{週|しゅう}{末|まつ}は{子|こ}どもと{動|どう}{物|ぶつ}{園|えん}へ{行|い}こうと{思|おも}っています。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / V-ない + つもりです',
      items: [
        {
          prompt: {
            vi: 'Nghỉ hè tôi định về nước.',
            en: 'I intend to go back to my home country for summer vacation.'
          },
          ja: '{夏|なつ}{休|やす}みは{国|くに}へ{帰|かえ}るつもりです。'
        },
        {
          prompt: {
            vi: 'Hôm nay tôi định không làm thêm giờ.',
            en: "I don't intend to work overtime today."
          },
          ja: '{今日|きょう}は{残|ざん}{業|ぎょう}しないつもりです。'
        },
        {
          prompt: {
            vi: 'Từ năm nay tôi định không hút thuốc nữa.',
            en: 'Starting this year, I intend not to smoke anymore.'
          },
          ja: '{今|こ}{年|とし}からたばこを{吸|す}わないつもりです。'
        },
        {
          prompt: {
            vi: 'Tốt nghiệp đại học xong, tôi vẫn định ở lại Nhật.',
            en: 'Even after I graduate from college, I intend to stay in Japan.'
          },
          ja: '{大|だい}{学|がく}を{卒|そつ}{業|ぎょう}しても、{日|に}{本|ほん}に{残|のこ}るつもりです。'
        },
        {
          prompt: {
            vi: 'Tôi định tiếp tục học tiếng Nhật.',
            en: 'I intend to continue studying Japanese.'
          },
          ja: '{日|に}{本|ほん}{語|ご}の{勉|べん}{強|きょう}を{続|つづ}けるつもりです。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の + {予|よ}{定|てい}です',
      items: [
        {
          prompt: {
            vi: 'Lễ cưới dự kiến vào tháng 6.',
            en: 'The wedding is scheduled for June.'
          },
          ja: '{結|けっ}{婚|こん}{式|しき}は{６|ろく}{月|がつ}の{予|よ}{定|てい}です。'
        },
        {
          prompt: {
            vi: 'Buổi thuyết trình dự kiến vào thứ sáu tuần sau.',
            en: 'The presentation is scheduled for Friday of next week.'
          },
          ja: '{発|はっ}{表|ぴょう}は{来|らい}{週|しゅう}の{金|きん}{曜|よう}{日|び}の{予|よ}{定|てい}です。'
        },
        {
          prompt: {
            vi: 'Tháng sau tôi có lịch đi công tác ở chi nhánh Osaka.',
            en: "I'm scheduled to go on a business trip to the Osaka branch next month."
          },
          ja: '{来|らい}{月|げつ}、{大|おお}{阪|さか}の{支|し}{店|てん}へ{出|しゅっ}{張|ちょう}する{予|よ}{定|てい}です。'
        },
        {
          prompt: {
            vi: 'Lượt về tôi dự kiến đi chuyến Nozomi số 12.',
            en: "On the way back, I'm scheduled to take Nozomi No. 12."
          },
          ja: '{帰|かえ}りはのぞみ{１２|じゅうに}{号|ごう}に{乗|の}る{予|よ}{定|てい}です。'
        },
        {
          prompt: {
            vi: 'Cuộc họp dự kiến kết thúc lúc 5 giờ.',
            en: "The meeting is scheduled to end at 5 o'clock."
          },
          ja: '{会|かい}{議|ぎ}は{５|ご}{時|じ}に{終|お}わる{予|よ}{定|てい}です。'
        }
      ]
    },
    {
      pattern: 'まだ V-て いません',
      items: [
        {
          prompt: {
            vi: 'Bài tập làm văn thì tôi vẫn chưa viết.',
            en: "I haven't written my essay yet."
          },
          ja: '{作|さく}{文|ぶん}はまだ{書|か}いていません。'
        },
        {
          prompt: {
            vi: 'Khách sạn thì tôi vẫn chưa đặt.',
            en: "I haven't reserved a hotel yet."
          },
          ja: 'ホテルはまだ{予|よ}{約|やく}していません。'
        },
        {
          prompt: {
            vi: 'Tôi vẫn chưa đăng ký.',
            en: "I haven't signed up yet."
          },
          ja: 'まだ{申|もう}し{込|こ}んでいません。'
        },
        {
          prompt: {
            vi: 'Tôi vẫn chưa xin nghỉ.',
            en: "I haven't taken time off yet."
          },
          ja: 'まだ{休|やす}みを{取|と}っていません。'
        },
        {
          prompt: {
            vi: 'Tôi vẫn chưa ăn trưa.',
            en: "I haven't had lunch yet."
          },
          ja: 'まだ{昼|ひる}ごはんを{食|た}べていません。'
        }
      ]
    },
    {
      pattern: 'V-stem as noun',
      items: [
        {
          prompt: {
            vi: 'Trên chuyến tàu về, tôi đã ngủ một chút.',
            en: 'I slept a little on the train on the way back.'
          },
          ja: '{帰|かえ}りの{電|でん}{車|しゃ}で{少|すこ}し{寝|ね}ました。'
        },
        {
          prompt: {
            vi: 'Cuối tháng này tôi về nước.',
            en: "I'm going back to my home country at the end of this month."
          },
          ja: '{今|こん}{月|げつ}の{終|お}わりに{国|くに}へ{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Lượt đi bằng xe buýt, lượt về bằng tàu điện.',
            en: 'The way there is by bus, and the way back is by train.'
          },
          ja: '{行|い}きはバスで、{帰|かえ}りは{電|でん}{車|しゃ}です。'
        },
        {
          prompt: {
            vi: 'Ngày nghỉ anh/chị làm gì?',
            en: 'What do you do on your days off?'
          },
          ja: '{休|やす}みの{日|ひ}は{何|なに}をしますか？'
        },
        {
          prompt: {
            vi: 'Chuyến Shinkansen lượt về lúc mấy giờ?',
            en: 'What time is the return Shinkansen?'
          },
          ja: '{帰|かえ}りの{新|しん}{幹|かん}{線|せん}は{何|なん}{時|じ}ですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Nghỉ một chút nhé?',
        en: 'Shall we rest a bit? (casual)'
      },
      ja: 'ちょっと{休|やす}まない？'
    }
  ]
};
