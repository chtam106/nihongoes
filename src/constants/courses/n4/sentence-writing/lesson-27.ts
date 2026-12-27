import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson27SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-potential',
      items: [
        {
          prompt: {
            vi: 'Hôm nay tôi không chạy được.',
            en: "I can't run today."
          },
          ja: '{今日|きょう}は{走|はし}れません。'
        },
        {
          prompt: {
            vi: 'Anh có tự làm được đồ nội thất không?',
            en: 'Can you make furniture yourself?'
          },
          ja: '{自|じ}{分|ぶん}で{家|か}{具|ぐ}が{作|つく}れますか？'
        },
        {
          prompt: {
            vi: 'Một ngày nào đó tôi muốn bay tự do trên bầu trời. Nhưng con người không bay được.',
            en: "Someday I want to fly freely in the sky. But people can't fly."
          },
          ja: 'いつか{空|そら}を{自|じ}{由|ゆう}に{飛|と}びたいです。でも、{人|ひと}は{飛|と}べません。'
        },
        {
          prompt: {
            vi: 'Có thể gắn túi vào cái cặp này.',
            en: 'You can attach a pocket to this bag.'
          },
          ja: 'このかばんにポケットが{付|つ}けられます。'
        },
        {
          prompt: {
            vi: 'Có thể mở lớp dạy nấu ăn trong phòng này.',
            en: 'You can hold a cooking class in this room.'
          },
          ja: 'この{部|へ}{屋|や}で{料|りょう}{理|り}{教|きょう}{室|しつ}が{開|ひら}けます。'
        }
      ]
    },
    {
      pattern: 'N が {見|み}えます / {聞|き}こえます',

      items: [
        {
          prompt: {
            vi: 'Nhìn thấy sóng rất rõ.',
            en: 'You can see the waves clearly.'
          },
          ja: '{波|なみ}がはっきり{見|み}えます。'
        },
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
        },
        {
          prompt: {
            vi: 'Từ nhà nghe thấy tiếng chim.',
            en: 'You can hear birds from the house.'
          },
          ja: '{家|うち}から{鳥|とり}の{声|こえ}が{聞|き}こえます。'
        },
        {
          prompt: {
            vi: 'Tôi nhìn thấy một vật hình thù kỳ lạ trên bầu trời.',
            en: 'I can see something with a strange shape in the sky.'
          },
          ja: '{空|そら}に{不|ふ}{思|し}{議|ぎ}な{形|かたち}の{物|もの}が{見|み}えます。'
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
            vi: 'Tháng sau, căn bếp mới sẽ xong.',
            en: 'The new kitchen will be finished next month.'
          },
          ja: '{来|らい}{月|げつ}、{新|あたら}しいキッチンができます。'
        },
        {
          prompt: {
            vi: 'Đồ giặt một tuần sau sẽ xong.',
            en: 'The dry cleaning will be ready one week from now.'
          },
          ja: 'クリーニングは{１週|いっしゅう}{間|かん}{後|ご}にできます。'
        },
        {
          prompt: {
            vi: 'Cái giá sách bố tôi đang đóng tuần sau sẽ xong.',
            en: 'The bookshelf my father is making will be finished next week.'
          },
          ja: '{父|ちち}が{作|つく}っている{本|ほん}{棚|だな}は{来|らい}{週|しゅう}できます。'
        },
        {
          prompt: {
            vi: 'Bây giờ chúng tôi đang xây nhà mới. Mùa xuân năm sau sẽ xong.',
            en: 'We are building a new house now. It will be finished next spring.'
          },
          ja: '{今|いま}、{新|あたら}しい{家|いえ}を{建|た}てています。{来|らい}{年|ねん}の{春|はる}にできます。'
        }
      ]
    },
    {
      pattern: 'N しか V-negative',
      items: [
        {
          prompt: {
            vi: 'Tôi muốn nuôi thú cưng, nhưng chung cư này chỉ được nuôi chim.',
            en: 'I want to have a pet, but in this apartment building you can only keep birds.'
          },
          ja: 'ペットを{飼|か}いたいですが、このマンションでは{鳥|とり}しか{飼|か}えません。'
        },
        {
          prompt: {
            vi: 'Gần nhà tôi chỉ có tiệm giặt là.',
            en: 'There is only a dry cleaner near my house.'
          },
          ja: '{家|うち}の{近|ちか}くにクリーニング{屋|や}しかありません。'
        },
        {
          prompt: {
            vi: 'Bây giờ tôi chỉ có dụng cụ này thôi.',
            en: 'Right now I only have this tool.'
          },
          ja: '{今|いま}この{道|どう}{具|ぐ}しかありません。'
        },
        {
          prompt: {
            vi: 'Chìa khóa phòng này chỉ có vị kia giữ.',
            en: 'Only that person over there has the key to this room. (polite word for "person")'
          },
          ja: 'この{部|へ}{屋|や}の{鍵|かぎ}はあの{方|かた}しか{持|も}っていません。'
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
      pattern: 'N1 は ～ N2 は ～',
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
            vi: 'Chim thì tôi thích, còn cá thì không.',
            en: "I like birds, but I don't like fish."
          },
          ja: '{鳥|とり}は{好|す}きですが、{魚|さかな}は{好|す}きじゃありません。'
        },
        {
          prompt: {
            vi: 'Biển thì gần, nhưng nhà ga thì xa.',
            en: 'The sea is close, but the station is far.'
          },
          ja: '{海|うみ}は{近|ちか}いですが、{駅|えき}は{遠|とお}いです。'
        },
        {
          prompt: {
            vi: 'Nhân vật chính thì tôi rất thích, còn những người khác thì không thích lắm.',
            en: "I love the main character, but I don't like the other people very much."
          },
          ja: '{主|しゅ}{人|じん}{公|こう}は{大|だい}{好|す}きですが、ほかの{人|ひと}はあまり{好|す}きじゃありません。'
        },
        {
          prompt: {
            vi: 'Ở chung cư này chó thì được nuôi, còn mèo thì không.',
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
            vi: 'Ở chung cư này thì được nuôi thú cưng.',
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
        },
        {
          prompt: {
            vi: 'Ở tiệm giặt là này, hai ngày sau là xong.',
            en: 'At this dry cleaner, your clothes will be ready two days from now.'
          },
          ja: 'このクリーニング{屋|や}では{２日|ふつか}{後|ご}にできます。'
        },
        {
          prompt: {
            vi: 'Từ thị trấn này thì không nhìn thấy núi.',
            en: "From this town, you can't see the mountains."
          },
          ja: 'この{町|まち}からは{山|やま}が{見|み}えません。'
        },
        {
          prompt: {
            vi: 'Ở đây nghe rõ tiếng sóng.',
            en: 'Here, you can hear the sound of the waves clearly.'
          },
          ja: 'ここでは{波|なみ}の{音|おと}がはっきり{聞|き}こえます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/chị cái gì cũng làm được nhỉ.',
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
