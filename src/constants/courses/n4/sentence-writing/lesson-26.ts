import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson26SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      items: [
        {
          prompt: {
            vi: 'Tôi thấy khó chịu trong người từ sáng nay. (giải thích)',
            en: "I've felt unwell since this morning. (explaining)"
          },
          ja: 'けさから{気|き}{分|ぶん}が{悪|わる}いんです。'
        },
        {
          prompt: {
            vi: 'Anh/Chị đi nhặt rác à? ...Vâng, tôi là tình nguyện viên mà. (dùng んです)',
            en: "Are you going to pick up trash? ...Yes, I'm a volunteer. (use んです)"
          },
          ja: 'ごみを{拾|ひろ}いに{行|い}くんですか？……はい、ボランティアなんです。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ んですが',
      items: [
        {
          prompt: {
            vi: 'Nước nóng không chảy ra, anh/chị liên lạc với công ty khí ga giúp tôi được không?',
            en: "The hot water isn't coming out. Could you please contact the gas company for me?"
          },
          ja: 'お{湯|ゆ}が{出|で}ないんですが、ガス{会|がい}{社|しゃ}に{連|れん}{絡|らく}していただけませんか？'
        },
        {
          prompt: {
            vi: 'Tôi muốn đổ rác, nên đổ vào thứ mấy ạ?',
            en: "I'd like to take out the trash. What day of the week should I take it out?"
          },
          ja: 'ごみを{出|だ}したいんですが、{何|なん}{曜|よう}{日|び}に{出|だ}したらいいですか？'
        }
      ]
    },
    {
      pattern: 'V-て いただけませんか',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị chỉ giúp tôi địa điểm trên bản đồ này được không? (dùng 地図で)',
            en: 'Could you please show me the place on this map? (use 地図で)'
          },
          ja: 'この{地|ち}{図|ず}で{場|ば}{所|しょ}を{教|おし}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Chai và lon thì anh/chị mang đến chỗ để rác giúp tôi được không?',
            en: 'Could you please take the bottles and cans to the trash area for me? (make the bottles and cans the topic)'
          },
          ja: '{瓶|びん}と{缶|かん}はごみ{置|お}き{場|ば}へ{持|も}って{行|い}っていただけませんか？'
        }
      ]
    },
    {
      pattern: 'Question word ＋ V-たら いいですか',

      items: [
        {
          prompt: {
            vi: 'Chai thì tôi nên đem ra đâu? (dùng 出します)',
            en: 'Where should I put out the bottles? (make the bottles the topic)'
          },
          ja: '{瓶|びん}はどこに{出|だ}したらいいですか？'
        },
        {
          prompt: {
            vi: 'Bản báo cáo này tôi phải làm thế nào? ...Anh/Chị mang trực tiếp đến văn phòng nhé.',
            en: 'What should I do with this report? ...Please take it directly to the office.'
          },
          ja: 'このレポートはどうしたらいいですか？……{事|じ}{務|む}{所|しょ}へ{直|ちょく}{接|せつ}{持|も}って{行|い}ってください。'
        }
      ]
    },
    {
      pattern: 'N は',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị có hiểu giọng Osaka không? ...Không, giọng Osaka thì tôi không hiểu.',
            en: "Do you understand Osaka dialect? ...No, I don't understand Osaka dialect. (make it the topic in the answer)"
          },
          ja: '{大|おお}{阪|さか}{弁|べん}がわかりますか？……いいえ、{大|おお}{阪|さか}{弁|べん}はわかりません。'
        },
        {
          prompt: {
            vi: 'Anh Suzuki hát thì kém, nhưng nói giọng Osaka thì giỏi.',
            en: 'Mr. Suzuki is bad at singing, but good at Osaka dialect. (comparing two things)'
          },
          ja: '{鈴|すず}{木|き}さんは{歌|うた}は{下|へ}{手|た}ですが、{大|おお}{阪|さか}{弁|べん}は{上|じょう}{手|ず}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/Chị sao vậy? (thấy có vẻ khác thường, muốn nghe giải thích)',
        en: "What's the matter? (the person seems different from usual and you want an explanation)"
      },
      ja: 'どうしたんですか？'
    },
    {
      prompt: {
        vi: 'Tôi phải làm thế nào? (xin lời khuyên, dùng ～たら)',
        en: 'What should I do? (asking for advice)'
      },
      ja: 'どうしたらいいですか？'
    }
  ]
};
