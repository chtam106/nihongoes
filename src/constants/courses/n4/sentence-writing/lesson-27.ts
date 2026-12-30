import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson27SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-potential',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị có tự làm được đồ nội thất không?',
            en: 'Can you make furniture yourself?'
          },
          ja: '{自|じ}{分|ぶん}で{家|か}{具|ぐ}が{作|つく}れますか？'
        },
        {
          prompt: {
            vi: 'Có thể gắn túi vào cái cặp này.',
            en: 'You can attach a pocket to this bag.'
          },
          ja: 'このかばんにポケットが{付|つ}けられます。'
        }
      ]
    },
    {
      pattern: 'N が {見|み}えます / {聞|き}こえます',

      items: [
        {
          prompt: {
            vi: 'Tôi nghe thấy tiếng bọn trẻ.',
            en: "I can hear the children's voices."
          },
          ja: '{子|こ}どもたちの{声|こえ}が{聞|き}こえます。'
        },
        {
          prompt: {
            vi: 'Từ chung cư nhìn thấy pháo hoa.',
            en: 'You can see the fireworks from the apartment building.'
          },
          ja: 'マンションから{花|はな}{火|び}が{見|み}えます。'
        }
      ]
    },
    {
      pattern: 'N が できます',
      items: [
        {
          prompt: {
            vi: 'Tòa nhà này vừa có thêm phòng tiệc.',
            en: 'A party room has opened in this building.'
          },
          ja: 'このビルにパーティールームができました。'
        },
        {
          prompt: {
            vi: 'Một tuần nữa đồ giặt sẽ xong.',
            en: 'The dry cleaning will be ready one week from now.'
          },
          ja: 'クリーニングは{１週|いっしゅう}{間|かん}{後|ご}にできます。'
        }
      ]
    },
    {
      pattern: 'N しか V-negative',
      items: [
        {
          prompt: {
            vi: 'Tôi muốn nuôi thú cưng, nhưng chung cư này chỉ nuôi được chim.',
            en: 'I want to have a pet, but in this apartment building you can only keep birds.'
          },
          ja: 'ペットを{飼|か}いたいですが、このマンションでは{鳥|とり}しか{飼|か}えません。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi chỉ ngủ có 3 tiếng.',
            en: 'I only slept three hours yesterday.'
          },
          ja: 'きのうは{３|さん}{時|じ}{間|かん}しか{寝|ね}ませんでした。'
        }
      ]
    },
    {
      pattern: 'N1 は 〜 N2 は 〜',
      items: [
        {
          prompt: {
            vi: 'Ngày xưa tôi lo về tương lai, nhưng bây giờ thì không lo.',
            en: "In the old days I was worried about the future, but now I'm not worried."
          },
          ja: '{昔|むかし}は{将|しょう}{来|らい}が{心|しん}{配|ぱい}でしたが、{今|いま}は{心|しん}{配|ぱい}じゃありません。'
        },
        {
          prompt: {
            vi: 'Ở chung cư này chó thì nuôi được, còn mèo thì không.',
            en: "In this apartment building, you can keep dogs, but you can't keep cats."
          },
          ja: 'このマンションでは{犬|いぬ}は{飼|か}えますが、{猫|ねこ}は{飼|か}えません。'
        }
      ]
    },
    {
      pattern: 'N では / N には',
      items: [
        {
          prompt: {
            vi: 'Ở chung cư này thì nuôi được thú cưng.',
            en: 'In this apartment building, you can keep pets.'
          },
          ja: 'このマンションではペットが{飼|か}えます。'
        },
        {
          prompt: {
            vi: 'Những ngày đẹp trời thì từ đây nhìn thấy biển.',
            en: 'On days with nice weather, you can see the sea from here.'
          },
          ja: '{天|てん}{気|き}のいい{日|ひ}には、ここから{海|うみ}が{見|み}えます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/Chị cái gì cũng làm được nhỉ.',
        en: "You can do anything, can't you?"
      },
      ja: '{何|なん}でもできますね。'
    },
    {
      prompt: {
        vi: 'Ước mơ tuyệt vời quá.',
        en: 'What a wonderful dream.'
      },
      ja: 'すばらしい{夢|ゆめ}ですね。'
    }
  ]
};
