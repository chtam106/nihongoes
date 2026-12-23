import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson27SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-られる / V-potential',
      items: [
        {
          prompt: {
            en: 'This road has a lot of cars, so you cannot run on it.',
            vi: 'Con đường này nhiều xe nên không chạy bộ được.'
          },
          ja: 'この {道|みち}は {車|くるま}が {多|おお}くて、{走|はし}れません。'
        },
        {
          prompt: {
            en: 'Can you make furniture yourself?',
            vi: 'Anh có tự làm được đồ nội thất không?'
          },
          ja: '{自|じ}{分|ぶん}で {家|か}{具|ぐ}が {作|つく}れますか。'
        },
        {
          prompt: {
            en: 'Someday I want to fly freely in the sky. But people cannot fly.',
            vi: 'Một ngày nào đó tôi muốn bay tự do trên bầu trời. Nhưng con người không bay được.'
          },
          ja: 'いつか {空|そら}を {自|じ}{由|ゆう}に {飛|と}びたいです。でも、{人|ひと}は {飛|と}べません。'
        },
        {
          prompt: {
            en: 'You can attach a pocket to this bag.',
            vi: 'Có thể gắn thêm túi vào cái cặp này.'
          },
          ja: 'この かばんには ポケットが {付|つ}けられます。'
        },
        {
          prompt: {
            en: 'You can hold a cooking class in this room.',
            vi: 'Có thể mở lớp dạy nấu ăn trong phòng này.'
          },
          ja: 'この {部|へ}{屋|や}で {料|りょう}{理|り}{教|きょう}{室|しつ}が {開|ひら}けます。'
        }
      ]
    },
    {
      pattern: 'N が {見|み}えます / {聞|き}こえます',

      items: [
        {
          prompt: {
            en: 'The waves are clearly visible.',
            vi: 'Nhìn thấy sóng rất rõ.'
          },
          ja: '{波|なみ}が はっきり {見|み}えます。'
        },
        {
          prompt: {
            en: 'I can hear the children voices.',
            vi: 'Nghe thấy giọng bọn trẻ.'
          },
          ja: '{子|こ}どもたちの {声|こえ}が {聞|き}こえます。'
        },
        {
          prompt: {
            en: 'Fireworks can be seen from the apartment.',
            vi: 'Từ chung cư nhìn thấy pháo hoa.'
          },
          ja: 'マンションから {花|はな}{火|び}が {見|み}えます。'
        },
        {
          prompt: {
            en: 'Birdsong can be heard from the house.',
            vi: 'Từ nhà nghe thấy tiếng chim.'
          },
          ja: '{家|いえ}から {鳥|とり}の {声|こえ}が {聞|き}こえます。'
        },
        {
          prompt: {
            en: 'The mysterious shape is visible in the sky.',
            vi: 'Hình dạng kỳ lạ nhìn thấy trên trời.'
          },
          ja: '{空|そら}に {不|ふ}{思|し}{議|ぎ}な {形|かたち}が {見|み}えます。'
        }
      ]
    },
    {
      pattern: 'N が できます',
      items: [
        {
          prompt: {
            en: 'A party room was built in this building.',
            vi: 'Tòa nhà này có phòng tiệc được xây.'
          },
          ja: 'この ビルに パーティールームが できました。'
        },
        {
          prompt: {
            en: 'A new kitchen will be finished in our home next month.',
            vi: 'Tháng sau nhà tôi sẽ làm xong bếp mới.'
          },
          ja: '{来|らい}{月|げつ} うちに {新|あたら}しい キッチンが できます。'
        },
        {
          prompt: {
            en: 'The furniture I ordered will be ready in a week.',
            vi: 'Đồ nội thất tôi đặt sẽ xong sau một tuần.'
          },
          ja: '{注|ちゅう}{文|もん}した {家|か}{具|ぐ}は 1{週|しゅう}{間|かん}{後|ご}に できます。'
        },
        {
          prompt: {
            en: 'The bookshelf my father made is finally finished.',
            vi: 'Cái giá sách bố tôi làm cuối cùng cũng xong.'
          },
          ja: '{父|ちち}が {作|つく}った {本|ほん}{棚|だな}が やっと できました。'
        },
        {
          prompt: {
            en: 'We are building a new house now. It will be finished next spring.',
            vi: 'Bây giờ chúng tôi đang xây nhà mới. Mùa xuân năm sau sẽ xong.'
          },
          ja: '{今|いま} {新|あたら}しい {家|いえ}を {建|た}てています。{来|らい}{年|ねん}の {春|はる}に できます。'
        }
      ]
    },
    {
      pattern: 'N しか V-negative',
      items: [
        {
          prompt: {
            en: 'I want to keep a pet, but in this apartment you can only keep birds.',
            vi: 'Tôi muốn nuôi thú cưng, nhưng chung cư này chỉ được nuôi chim.'
          },
          ja: 'ペットを {飼|か}いたいんですが、この マンションでは {鳥|とり}しか {飼|か}えません。'
        },
        {
          prompt: { en: 'There is only a dry cleaner nearby.', vi: 'Gần đây chỉ có tiệm giặt là.' },
          ja: '{近|ちか}くには クリーニングの {店|みせ}しか ありません。'
        },
        {
          prompt: {
            en: 'I only have this tool right now. Is that all right?',
            vi: 'Bây giờ tôi chỉ có dụng cụ này thôi, có được không?'
          },
          ja: '{今|いま} この {道|どう}{具|ぐ}しか ありませんが、{大|だい}{丈|じょう}{夫|ぶ}ですか。'
        },
        {
          prompt: {
            en: 'Only that person has the key to this room.',
            vi: 'Chỉ có vị kia giữ chìa khóa phòng này.'
          },
          ja: 'この {部|へ}{屋|や}の {鍵|かぎ}は あの {方|かた}しか {持|も}っていません。'
        },
        {
          prompt: {
            en: 'I only watched the end of this movie.',
            vi: 'Bộ phim này tôi chỉ xem đoạn cuối.'
          },
          ja: 'この {映|えい}{画|が}は {最|さい}{後|ご}しか {見|み}ませんでした。'
        }
      ]
    },
    {
      pattern: 'N1 は ～ N2 は ～',
      items: [
        {
          prompt: {
            en: 'I used to worry about the future, but now I do not.',
            vi: 'Trước đây tôi lo về tương lai, nhưng bây giờ thì không.'
          },
          ja: '{昔|むかし}は {将|しょう}{来|らい}が {心|しん}{配|ぱい}でしたが、{今|いま}は {心|しん}{配|ぱい}じゃ ありません。'
        },
        {
          prompt: {
            en: 'I like birds, but I do not like fish.',
            vi: 'Chim thì thích, còn cá thì không.'
          },
          ja: '{鳥|とり}は {好|す}きですが、{魚|さかな}は {好|す}きじゃ ありません。'
        },
        {
          prompt: {
            en: 'The scenery is wonderful, but getting there is inconvenient.',
            vi: 'Phong cảnh thì tuyệt đẹp, nhưng giao thông thì bất tiện.'
          },
          ja: '{景|け}{色|しき}は すばらしいですが、{交|こう}{通|つう}は {不|ふ}{便|べん}です。'
        },
        {
          prompt: {
            en: 'I love the main character, but I do not really like the other characters.',
            vi: 'Nhân vật chính thì tôi rất thích, nhưng các nhân vật khác thì không thích lắm.'
          },
          ja: '{主|しゅ}{人|じん}{公|こう}は {大|だい}{好|す}きですが、ほかの {人|じん}{物|ぶつ}は あまり {好|す}きじゃ ありません。'
        },
        {
          prompt: {
            en: 'For example, you can keep dogs, but you cannot keep cats.',
            vi: 'Ví dụ, chó thì được nuôi, còn mèo thì không.'
          },
          ja: '{例|たと}えば、{犬|いぬ}は {飼|か}えますが、{猫|ねこ}は {飼|か}えません。'
        }
      ]
    },
    {
      pattern: 'N では / N には',
      items: [
        {
          prompt: {
            en: 'In this apartment you cannot keep dogs.',
            vi: 'Ở chung cư này không nuôi chó được.'
          },
          ja: 'この マンションでは {犬|いぬ}が {飼|か}えません。'
        },
        {
          prompt: {
            en: 'On a clear day the sea is visible from here.',
            vi: 'Ngày đẹp trời thì từ đây nhìn thấy biển.'
          },
          ja: '{天|てん}{気|き}の いい {日|ひ}には {海|うみ}が {見|み}えます。'
        },
        {
          prompt: {
            en: 'At this dry cleaner, your clothes are ready two days later.',
            vi: 'Ở tiệm giặt là này, quần áo xong sau hai ngày.'
          },
          ja: 'この クリーニング{屋|や}では {2日|ふつか}{後|ご}に {服|ふく}が できます。'
        },
        {
          prompt: {
            en: 'For children, fireworks are the most fun.',
            vi: 'Với bọn trẻ thì pháo hoa là vui nhất.'
          },
          ja: '{子|こ}どもたちには {花|はな}{火|び}が いちばん {楽|たの}しいです。'
        },
        {
          prompt: {
            en: 'Here you can clearly hear the sound of the waves.',
            vi: 'Ở đây nghe rõ tiếng sóng.'
          },
          ja: 'ここでは {波|なみ}の {音|おと}が はっきり {聞|き}こえます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'You can do anything.', vi: 'Anh/chị cái gì cũng làm được nhỉ.' },
      ja: '{何|なん}でも できますね。'
    },
    {
      prompt: { en: 'What a wonderful dream.', vi: 'Một ước mơ tuyệt vời nhỉ.' },
      ja: 'すばらしい {夢|ゆめ}ですね。'
    }
  ]
};
