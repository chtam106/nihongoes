import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson37SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N1 に N2 が V-passive',
      items: [
        {
          prompt: {
            vi: 'Tôi được giáo viên khen.',
            en: 'I was praised by my teacher.'
          },
          ja: '{先|せん}{生|せい}に {褒|ほ}められました。'
        },
        {
          prompt: {
            vi: 'Tôi đạp xe trên vỉa hè và bị cảnh sát nhắc nhở.',
            en: 'I rode my bicycle on the sidewalk and was warned by a police officer.'
          },
          ja: '{自|じ}{転|てん}{車|しゃ}で {歩|ほ}{道|どう}を {走|はし}って、{警|けい}{官|かん}に {注|ちゅう}{意|い}されました。'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V-passive',
      items: [
        {
          prompt: {
            vi: 'Kẻ trộm lấy cắp túi của tôi.',
            en: 'A thief stole my bag. (passive)'
          },
          ja: '{泥|どろ}{棒|ぼう}に かばんを {取|と}られました。'
        },
        {
          prompt: {
            vi: 'Ai đó dẫm vào chân tôi.',
            en: 'Someone stepped on my foot. (passive)'
          },
          ja: 'だれかに {足|あし}を {踏|ふ}まれました。'
        }
      ]
    },
    {
      pattern: 'N が V-passive (event)',
      items: [
        {
          prompt: {
            vi: 'Năm sau một hội nghị quốc tế sẽ được tổ chức ở Tokyo.',
            en: 'Next year, an international conference will be held in Tokyo.'
          },
          ja: '{来|らい}{年|ねん} {東|とう}{京|きょう}で {国|こく}{際|さい}{会|かい}{議|ぎ}が {行|おこな}われます。'
        },
        {
          prompt: {
            vi: 'Cuốn sách này được dịch sang tiếng gì?',
            en: 'What language was this book translated into?'
          },
          ja: 'この {本|ほん}は {何|なに}{語|ご}に {翻|ほん}{訳|やく}されましたか。'
        }
      ]
    },
    {
      pattern: 'N から / N で {作|つく}ります',

      items: [
        {
          prompt: {
            vi: 'Bia được làm từ lúa mạch.',
            en: 'Beer is made from barley. (use 作ります)'
          },
          ja: 'ビールは {麦|むぎ}から {作|つく}ります。'
        },
        {
          prompt: {
            vi: 'Chiếc nhẫn này làm bằng vàng thật.',
            en: 'This ring was made of real gold. (use 作ります)'
          },
          ja: 'この {指|ゆび}{輪|わ}は {本|ほん}{物|もの}の {金|きん}で {作|つく}りました。'
        }
      ]
    },
    {
      pattern:
        'N の {中|なか} / {外|そと} / {上|うえ} / {下|した} / {前|まえ} / {後|うし}ろ / {右|みぎ} / {左|ひだり}',

      items: [
        {
          prompt: {
            vi: 'Có một hồ đẹp trước chùa.',
            en: 'There is a beautiful pond in front of the temple.'
          },
          ja: 'お{寺|てら}の {前|まえ}に {美|うつく}しい {池|いけ}が あります。'
        },
        {
          prompt: {
            vi: 'Hãy đợi bên ngoài hội trường.',
            en: 'Please wait outside the hall.'
          },
          ja: '{会|かい}{場|じょう}の {外|そと}で {待|ま}って ください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Đẹp quá nhỉ. (khen cảnh, hoa, tòa nhà, không dùng すてきですね)',
        en: "It's beautiful, isn't it? (praising a view, flowers, a building; do not use すてきですね)"
      },
      ja: 'きれいですね。'
    },
    {
      prompt: {
        vi: 'Có vào được bên trong không?',
        en: 'Can we go inside?'
      },
      ja: '{中|なか}に {入|はい}れますか。'
    }
  ]
};
