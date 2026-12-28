import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson31SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-volitional',
      items: [
        {
          prompt: {
            vi: 'Mệt rồi nhỉ. Nghỉ giải lao thôi. (nói thân mật)',
            en: "I'm tired, aren't you? Let's take a break. (casual)"
          },
          ja: '{疲|つか}れたね。{休|きゅう}{憩|けい}しよう。'
        },
        {
          prompt: {
            vi: 'Muộn rồi, mình về thôi. (nói thân mật)',
            en: "It's late, so let's go home. (casual)"
          },
          ja: 'もう{遅|おそ}いから、{帰|かえ}ろう。'
        }
      ]
    },
    {
      pattern: 'V-volitional と {思|おも}っています',
      items: [
        {
          prompt: {
            vi: 'Tôi định dự kỳ thi đầu vào cao học. (đang dự tính)',
            en: "I'm thinking of taking the graduate school entrance exam."
          },
          ja: '{大|だい}{学|がく}{院|いん}の{入|にゅう}{学|がく}{試|し}{験|けん}を{受|う}けようと{思|おも}っています。'
        },
        {
          prompt: {
            vi: 'Kỳ nghỉ dài này tôi định đi suối nước nóng với gia đình. (đang dự tính)',
            en: "I'm thinking of going to a hot spring with my family over the long holiday."
          },
          ja: '{連|れん}{休|きゅう}は{家|か}{族|ぞく}と{温|おん}{泉|せん}へ{行|い}こうと{思|おも}っています。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / V-ない ＋ つもりです',
      items: [
        {
          prompt: {
            vi: 'Nghỉ hè tôi định về nước. (đã quyết chắc)',
            en: 'I intend to go back to my home country for summer vacation.'
          },
          ja: '{夏|なつ}{休|やす}みは{国|くに}へ{帰|かえ}るつもりです。'
        },
        {
          prompt: {
            vi: 'Hôm nay tôi định không làm thêm giờ. (đã quyết chắc)',
            en: "I don't intend to work overtime today."
          },
          ja: '{今日|きょう}は{残|ざん}{業|ぎょう}しないつもりです。'
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の ＋ {予|よ}{定|てい}です',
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
            vi: 'Tháng sau tôi có lịch đi công tác ở chi nhánh Osaka.',
            en: "I'm scheduled to go on a business trip to the Osaka branch next month."
          },
          ja: '{来|らい}{月|げつ}、{大|おお}{阪|さか}の{支|し}{店|てん}へ{出|しゅっ}{張|ちょう}する{予|よ}{定|てい}です。'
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
            vi: 'Tôi vẫn chưa đăng ký.',
            en: "I haven't signed up yet."
          },
          ja: 'まだ{申|もう}し{込|こ}んでいません。'
        }
      ]
    },
    {
      pattern: 'V-stem as noun',
      items: [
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
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Nghỉ một chút không? (nói thân mật)',
        en: 'Shall we rest a bit? (casual)'
      },
      ja: 'ちょっと{休|やす}まない？'
    }
  ]
};
