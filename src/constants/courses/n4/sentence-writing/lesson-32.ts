import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson32SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-た / V-ない ＋ ほうが いいです',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị nên vận động một chút mỗi ngày.',
            en: 'You should exercise a little every day.'
          },
          ja: '{毎|まい}{日|にち}{少|すこ}し{運|うん}{動|どう}したほうがいいですよ。'
        },
        {
          prompt: {
            vi: 'Anh/Chị đang sốt nên hôm nay đừng cố quá sức thì hơn.',
            en: "You have a fever, so you shouldn't push yourself too hard today."
          },
          ja: '{熱|ねつ}がありますから、{今日|きょう}は{無|む}{理|り}をしないほうがいいですよ。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ でしょう',
      items: [
        {
          prompt: {
            vi: 'Ngày mai chắc trời sẽ nắng.',
            en: 'It will probably be sunny tomorrow.'
          },
          ja: 'あしたは{晴|は}れるでしょう。'
        },
        {
          prompt: {
            vi: 'Đội của anh Miller mạnh, nên chắc chắn sẽ thắng.',
            en: "Mr. Miller's team is strong, so they will surely win."
          },
          ja: 'ミラーさんのチームは{強|つよ}いですから、きっと{勝|か}つでしょう。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ かもしれません',
      items: [
        {
          prompt: {
            vi: 'Đang kỳ nghỉ dài nên có thể đường sẽ đông.',
            en: "It's a long holiday weekend, so the roads might be crowded."
          },
          ja: '{連|れん}{休|きゅう}ですから、{道|みち}が{込|こ}むかもしれません。'
        },
        {
          prompt: {
            vi: 'Tiếng động cơ nghe lạ lạ. Có thể bị hỏng rồi.',
            en: 'The engine sounds strange. It might be broken.'
          },
          ja: 'エンジンの{音|おと}がおかしいです。{故|こ}{障|しょう}かもしれません。'
        }
      ]
    },
    {
      pattern: 'V-ます ＋ ましょう',
      items: [
        {
          prompt: {
            vi: 'Tối nhỉ. Để tôi bật đèn cho.',
            en: "It's dark, isn't it? I'll turn on the light for you."
          },
          ja: '{暗|くら}いですね。{私|わたし}が{電|でん}{気|き}をつけましょう。'
        },
        {
          prompt: {
            vi: 'Tài liệu này để tôi photocopy cho.',
            en: "I'll copy these materials for you."
          },
          ja: 'この{資|し}{料|りょう}は{私|わたし}がコピーしましょう。'
        }
      ]
    },
    {
      pattern: 'Quantifier ＋ で',
      items: [
        {
          prompt: {
            vi: '20 phút có đi đến ga được không?',
            en: 'Can we get to the station in 20 minutes?'
          },
          ja: '{駅|えき}まで{２０分|にじゅっぷん}で{行|い}けますか？'
        },
        {
          prompt: {
            vi: 'Ở quán này, 500 yên là ăn được bữa trưa.',
            en: 'At this restaurant, you can have lunch for 500 yen.'
          },
          ja: 'この{店|みせ}では{５００|ごひゃく}{円|えん}で{昼|ひる}ごはんが{食|た}べられます。'
        }
      ]
    },
    {
      pattern: 'なにか ＋ Adj ＋ こと',
      items: [
        {
          prompt: {
            vi: 'Hôm qua có chuyện gì thú vị không?',
            en: 'Did anything interesting happen yesterday?'
          },
          ja: 'きのう、{何|なに}かおもしろいことがありましたか？'
        },
        {
          prompt: {
            vi: 'Nếu có điều gì lo lắng thì cứ nói nhé.',
            en: 'If anything is worrying you, please tell me.'
          },
          ja: '{何|なに}か{心|しん}{配|ぱい}なことがあったら、{言|い}ってください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Vậy thì không ổn rồi. (thông cảm khi nghe người khác bị ốm)',
        en: "That's too bad. (showing sympathy when you hear someone is sick)"
      },
      ja: 'それはいけませんね。'
    }
  ]
};
