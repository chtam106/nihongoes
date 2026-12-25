import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson27SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-potential',
      items: [
        {
          prompt: { vi: 'Con đường này nhiều xe nên không chạy bộ được.' },
          ja: 'この {道|みち}は {車|くるま}が {多|おお}くて、{走|はし}れません。'
        },
        {
          prompt: { vi: 'Anh có tự làm được đồ nội thất không?' },
          ja: '{自|じ}{分|ぶん}で {家|か}{具|ぐ}が {作|つく}れますか。'
        },
        {
          prompt: {
            vi: 'Một ngày nào đó tôi muốn bay tự do trên bầu trời. Nhưng con người không bay được.'
          },
          ja: 'いつか {空|そら}を {自|じ}{由|ゆう}に {飛|と}びたいです。でも、{人|ひと}は {飛|と}べません。'
        },
        {
          prompt: { vi: 'Có thể gắn thêm túi vào cái cặp này.' },
          ja: 'この かばんには ポケットが {付|つ}けられます。'
        },
        {
          prompt: { vi: 'Có thể mở lớp dạy nấu ăn trong phòng này.' },
          ja: 'この {部|へ}{屋|や}で {料|りょう}{理|り}{教|きょう}{室|しつ}が {開|ひら}けます。'
        }
      ]
    },
    {
      pattern: 'N が {見|み}えます / {聞|き}こえます',

      items: [
        {
          prompt: { vi: 'Nhìn thấy sóng rất rõ.' },
          ja: '{波|なみ}が はっきり {見|み}えます。'
        },
        {
          prompt: { vi: 'Tôi nghe thấy tiếng bọn trẻ.' },
          ja: '{子|こ}どもたちの {声|こえ}が {聞|き}こえます。'
        },
        {
          prompt: { vi: 'Từ chung cư nhìn thấy pháo hoa.' },
          ja: 'マンションから {花|はな}{火|び}が {見|み}えます。'
        },
        {
          prompt: { vi: 'Từ nhà nghe thấy tiếng chim.' },
          ja: '{家|うち}から {鳥|とり}の {声|こえ}が {聞|き}こえます。'
        },
        {
          prompt: { vi: 'Tôi nhìn thấy một vật hình thù kỳ lạ trên bầu trời.' },
          ja: '{空|そら}に {不|ふ}{思|し}{議|ぎ}な {形|かたち}の {物|もの}が {見|み}えます。'
        }
      ]
    },
    {
      pattern: 'N が できます',
      items: [
        {
          prompt: { vi: 'Tòa nhà này mới có phòng tiệc.' },
          ja: 'この ビルに パーティールームが できました。'
        },
        {
          prompt: { vi: 'Tháng sau nhà tôi sẽ làm xong bếp mới.' },
          ja: '{来|らい}{月|げつ} {家|うち}に {新|あたら}しい キッチンが できます。'
        },
        {
          prompt: { vi: 'Đồ giặt một tuần sau sẽ xong.' },
          ja: 'クリーニングは 1{週|しゅう}{間|かん}{後|ご}に できます。'
        },
        {
          prompt: { vi: 'Cái giá sách bố tôi đang đóng tuần sau sẽ xong.' },
          ja: '{父|ちち}が {作|つく}って いる {本|ほん}{棚|だな}は {来|らい}{週|しゅう} できます。'
        },
        {
          prompt: { vi: 'Bây giờ chúng tôi đang xây nhà mới. Mùa xuân năm sau sẽ xong.' },
          ja: '{今|いま} {新|あたら}しい {家|いえ}を {建|た}てています。{来|らい}{年|ねん}の {春|はる}に できます。'
        }
      ]
    },
    {
      pattern: 'N しか V-negative',
      items: [
        {
          prompt: { vi: 'Tôi muốn nuôi thú cưng, nhưng chung cư này chỉ được nuôi chim.' },
          ja: 'ペットを {飼|か}いたいんですが、この マンションでは {鳥|とり}しか {飼|か}えません。'
        },
        {
          prompt: { vi: 'Gần đây chỉ có tiệm giặt là.' },
          ja: '{近|ちか}くには クリーニング{屋|や}しか ありません。'
        },
        {
          prompt: { vi: 'Bây giờ tôi chỉ có dụng cụ này thôi, có được không?' },
          ja: '{今|いま} この {道|どう}{具|ぐ}しか ありませんが、{大|だい}{丈|じょう}{夫|ぶ}ですか。'
        },
        {
          prompt: { vi: 'Chỉ có vị kia giữ chìa khóa phòng này.' },
          ja: 'この {部|へ}{屋|や}の {鍵|かぎ}は あの {方|かた}しか {持|も}っていません。'
        },
        {
          prompt: { vi: 'Hôm qua tôi chỉ ngủ có 3 tiếng.' },
          ja: 'きのうは 3{時|じ}{間|かん}しか {寝|ね}ませんでした。'
        }
      ]
    },
    {
      pattern: 'N1 は ～ N2 は ～',
      items: [
        {
          prompt: { vi: 'Trước đây tôi lo về tương lai, nhưng bây giờ thì không.' },
          ja: '{昔|むかし}は {将|しょう}{来|らい}が {心|しん}{配|ぱい}でしたが、{今|いま}は {心|しん}{配|ぱい}じゃ ありません。'
        },
        {
          prompt: { vi: 'Chim thì thích, còn cá thì không.' },
          ja: '{鳥|とり}は {好|す}きですが、{魚|さかな}は {好|す}きじゃ ありません。'
        },
        {
          prompt: { vi: 'Biển thì gần, nhưng nhà ga thì xa.' },
          ja: '{海|うみ}は {近|ちか}いですが、{駅|えき}は {遠|とお}いです。'
        },
        {
          prompt: {
            vi: 'Nhân vật chính thì tôi rất thích, còn những người khác thì không thích lắm.'
          },
          ja: '{主|しゅ}{人|じん}{公|こう}は {大|だい}{好|す}きですが、ほかの {人|ひと}は あまり {好|す}きじゃ ありません。'
        },
        {
          prompt: { vi: 'Ở chung cư này chó thì được nuôi, còn mèo thì không.' },
          ja: 'この マンションでは {犬|いぬ}は {飼|か}えますが、{猫|ねこ}は {飼|か}えません。'
        }
      ]
    },
    {
      pattern: 'N では / N には',
      items: [
        {
          prompt: { vi: 'Ở chung cư này không nuôi chó được.' },
          ja: 'この マンションでは {犬|いぬ}が {飼|か}えません。'
        },
        {
          prompt: { vi: 'Những ngày đẹp trời thì từ đây nhìn thấy biển.' },
          ja: '{天|てん}{気|き}の いい {日|ひ}には ここから {海|うみ}が {見|み}えます。'
        },
        {
          prompt: { vi: 'Ở tiệm giặt là này, hai ngày sau là xong.' },
          ja: 'この クリーニング{屋|や}では {2日|ふつか}{後|ご}に できます。'
        },
        {
          prompt: { vi: 'Từ thị trấn này thì không nhìn thấy núi.' },
          ja: 'この {町|まち}からは {山|やま}が {見|み}えません。'
        },
        {
          prompt: { vi: 'Ở đây nghe rõ tiếng sóng.' },
          ja: 'ここでは {波|なみ}の {音|おと}が はっきり {聞|き}こえます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Anh/chị cái gì cũng làm được nhỉ.' },
      ja: '{何|なん}でも できますね。'
    },
    {
      prompt: { vi: 'Một ước mơ tuyệt vời nhỉ.' },
      ja: 'すばらしい {夢|ゆめ}ですね。'
    }
  ]
};
