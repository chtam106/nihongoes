import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson18SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V (dictionary form)',
      items: [
        {
          prompt: { vi: 'Mỗi sáng tôi rửa tay. (thân mật)' },
          ja: '{毎|まい}{朝|あさ}、{手|て}を{洗|あら}う。'
        },
        {
          prompt: { vi: 'Yuki chơi piano mỗi ngày. (thân mật)' },
          ja: 'ユキさんは{毎|まい}{日|にち}ピアノを{弾|ひ}く。'
        },
        {
          prompt: { vi: 'Alex hát bài hát Nhật Bản ở nhà. (thân mật)' },
          ja: 'アレックスさんは{家|うち}で{日|に}{本|ほん}の{歌|うた}を{歌|うた}う。'
        },
        {
          prompt: { vi: 'Maria sưu tầm tem. (thân mật)' },
          ja: 'マリアさんは{切|きっ}{手|て}を{集|あつ}める。'
        },
        {
          prompt: { vi: 'Tôi vứt tạp chí cũ. (thân mật)' },
          ja: '{古|ふる}い{雑|ざっ}{誌|し}を{捨|す}てる。'
        },
        {
          prompt: { vi: 'Tổ trưởng ngày nào cũng đi làm bằng ô tô. (thân mật)' },
          ja: '{課|か}{長|ちょう}は{毎|まい}{日|にち}、{車|くるま}で{会|かい}{社|しゃ}へ{行|い}く。'
        }
      ]
    },
    {
      pattern: 'N が できます / V-ことが できます',

      items: [
        {
          prompt: { vi: 'Anh/chị biết tiếng Anh không?' },
          ja: '{英|えい}{語|ご}ができますか？'
        },
        {
          prompt: { vi: 'Anh/chị có đọc được chữ Hán không?' },
          ja: '{漢|かん}{字|じ}を{読|よ}むことができますか？'
        },
        {
          prompt: { vi: 'Anh Miller biết tiếng Nhật.' },
          ja: 'ミラーさんは{日|に}{本|ほん}{語|ご}ができます。'
        },
        {
          prompt: { vi: 'Tôi bơi được 100 mét.' },
          ja: '{100|ひゃく}メートル{泳|およ}ぐことができます。'
        },
        {
          prompt: { vi: 'Có thể trả bằng tiền mặt không?' },
          ja: '{現|げん}{金|きん}で{払|はら}うことができますか？'
        },
        {
          prompt: { vi: 'Ở đây có thể đổi tiền này không?' },
          ja: 'ここでこのお{金|かね}を{換|か}えることができますか？'
        },
        {
          prompt: { vi: 'Có thể dùng Internet ở thư viện.' },
          ja: '{図|と}{書|しょ}{館|かん}でインターネットを{使|つか}うことができます。'
        }
      ]
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',

      items: [
        {
          prompt: { vi: 'Sở thích của anh/chị là gì?' },
          ja: '{趣|しゅ}{味|み}は{何|なん}ですか？'
        },
        {
          prompt: { vi: 'Sở thích của tôi là âm nhạc.' },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}です。'
        },
        {
          prompt: { vi: 'Sở thích của tôi là viết nhật ký.' },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{日|にっ}{記|き}を{書|か}くことです。'
        },
        {
          prompt: { vi: 'Sở thích của tôi là sưu tầm tem.' },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{切|きっ}{手|て}を{集|あつ}めることです。'
        },
        {
          prompt: { vi: 'Sở thích của bố tôi là bóng đá.' },
          ja: '{父|ちち}の{趣|しゅ}{味|み}はサッカーです。'
        },
        {
          prompt: { vi: 'Sở thích của mẹ tôi là nghe nhạc.' },
          ja: '{母|はは}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}を{聞|き}くことです。'
        }
      ]
    },
    {
      pattern: 'V / N の / time {前|まえ}に',
      items: [
        {
          prompt: { vi: 'Tôi rửa tay trước bữa ăn.' },
          ja: '{食|しょく}{事|じ}の{前|まえ}に、{手|て}を{洗|あら}います。'
        },
        {
          prompt: { vi: 'Tôi viết nhật ký trước khi ngủ.' },
          ja: '{寝|ね}る{前|まえ}に、{日|にっ}{記|き}を{書|か}きます。'
        },
        {
          prompt: { vi: 'Tôi đặt khách sạn trước chuyến du lịch.' },
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、ホテルを{予|よ}{約|やく}します。'
        },
        {
          prompt: { vi: 'Tôi cầu nguyện trước khi ngủ.' },
          ja: '{寝|ね}る{前|まえ}に、お{祈|いの}りをします。'
        },
        {
          prompt: { vi: 'Anh Tanaka ra ngoài cách đây một tiếng.' },
          ja: '{田|た}{中|なか}さんは{1|いち}{時|じ}{間|かん}{前|まえ}に{出|で}かけました。'
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      items: [
        {
          prompt: { vi: 'Ở thành phố khó mà thấy ngựa.' },
          ja: '{町|まち}ではなかなか{馬|うま}を{見|み}ることができません。'
        },
        {
          prompt: { vi: 'Tôi bận nên khó mà viết nhật ký được.' },
          ja: '{忙|いそが}しいですから、なかなか{日|にっ}{記|き}を{書|か}くことができません。'
        },
        {
          prompt: { vi: 'Tem cổ thì khó mà mua được.' },
          ja: '{古|ふる}い{切|きっ}{手|て}はなかなか{買|か}うことができません。'
        },
        {
          prompt: { vi: 'Thư cũ thì khó mà vứt đi được.' },
          ja: '{古|ふる}い{手|て}{紙|がみ}はなかなか{捨|す}てることができません。'
        },
        {
          prompt: { vi: 'Tôi mãi không ngủ được.' },
          ja: 'なかなか{寝|ね}ることができません。'
        }
      ]
    },
    {
      pattern: 'ぜひ',
      items: [
        {
          prompt: { vi: 'Tôi rất muốn cưỡi ngựa.' },
          ja: 'ぜひ{馬|うま}に{乗|の}りたいです。'
        },
        {
          prompt: { vi: 'Nhất định anh/chị phải đến Nhật nhé.' },
          ja: 'ぜひ{日|に}{本|ほん}へ{来|き}てください。'
        },
        {
          prompt: { vi: 'Tôi rất muốn đi Kyoto.' },
          ja: 'ぜひ{京|きょう}{都|と}へ{行|い}きたいです。'
        },
        {
          prompt: { vi: 'Nhất định anh/chị phải hát bài này nhé.' },
          ja: 'ぜひこの{歌|うた}を{歌|うた}ってください。'
        },
        {
          prompt: { vi: 'Tôi rất muốn gặp anh Miller.' },
          ja: 'ぜひミラーさんに{会|あ}いたいです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Thế á! (biểu thị sự ngạc nhiên)' },
      ja: 'へえ。'
    },
    {
      prompt: { vi: 'Chuyện đó thú vị thật nhỉ.' },
      ja: 'それは{面|おも}{白|しろ}いですね。'
    },
    {
      prompt: { vi: 'Thật không ạ?' },
      ja: '{本|ほん}{当|とう}ですか？'
    }
  ]
};
