import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson18SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V (dictionary form)',
      items: [
        {
          prompt: {
            vi: 'Mỗi sáng tôi rửa tay. (thân mật)',
            en: 'I wash my hands every morning. (casual)'
          },
          ja: '{毎|まい}{朝|あさ}、{手|て}を{洗|あら}う。'
        },
        {
          prompt: {
            vi: 'Yuki chơi piano mỗi ngày. (thân mật)',
            en: 'Yuki plays the piano every day. (casual)'
          },
          ja: 'ユキさんは{毎|まい}{日|にち}ピアノを{弾|ひ}く。'
        },
        {
          prompt: {
            vi: 'Alex hát bài hát Nhật Bản ở nhà. (thân mật)',
            en: 'Alex sings Japanese songs at home. (casual)'
          },
          ja: 'アレックスさんは{家|うち}で{日|に}{本|ほん}の{歌|うた}を{歌|うた}う。'
        },
        {
          prompt: {
            vi: 'Maria sưu tầm tem. (thân mật)',
            en: 'Maria collects stamps. (casual)'
          },
          ja: 'マリアさんは{切|きっ}{手|て}を{集|あつ}める。'
        },
        {
          prompt: {
            vi: 'Tôi vứt tạp chí cũ. (thân mật)',
            en: 'I throw away old magazines. (casual)'
          },
          ja: '{古|ふる}い{雑|ざっ}{誌|し}を{捨|す}てる。'
        },
        {
          prompt: {
            vi: 'Tổ trưởng ngày nào cũng đi làm bằng ô tô. (thân mật)',
            en: 'The section chief goes to work by car every day. (casual, use 会社)'
          },
          ja: '{課|か}{長|ちょう}は{毎|まい}{日|にち}、{車|くるま}で{会|かい}{社|しゃ}へ{行|い}く。'
        }
      ]
    },
    {
      pattern: 'N が できます / V-ことが できます',

      items: [
        {
          prompt: {
            vi: 'Anh/chị biết tiếng Anh không?',
            en: 'Can you speak English? (use できます)'
          },
          ja: '{英|えい}{語|ご}ができますか？'
        },
        {
          prompt: {
            vi: 'Anh/chị có đọc được chữ Hán không?',
            en: 'Can you read kanji?'
          },
          ja: '{漢|かん}{字|じ}を{読|よ}むことができますか？'
        },
        {
          prompt: {
            vi: 'Anh Miller biết tiếng Nhật.',
            en: 'Mr. Miller can speak Japanese. (use できます)'
          },
          ja: 'ミラーさんは{日|に}{本|ほん}{語|ご}ができます。'
        },
        {
          prompt: {
            vi: 'Tôi bơi được 100 mét.',
            en: 'I can swim 100 meters.'
          },
          ja: '{１００|ひゃく}メートル{泳|およ}ぐことができます。'
        },
        {
          prompt: {
            vi: 'Có thể trả bằng tiền mặt không?',
            en: 'Can I pay in cash?'
          },
          ja: '{現|げん}{金|きん}で{払|はら}うことができますか？'
        },
        {
          prompt: {
            vi: 'Ở đây có thể đổi tiền này không?',
            en: 'Can I exchange this money here?'
          },
          ja: 'ここでこのお{金|かね}を{換|か}えることができますか？'
        },
        {
          prompt: {
            vi: 'Có thể dùng Internet ở thư viện.',
            en: 'You can use the Internet at the library.'
          },
          ja: '{図|と}{書|しょ}{館|かん}でインターネットを{使|つか}うことができます。'
        }
      ]
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',

      items: [
        {
          prompt: {
            vi: 'Sở thích của anh/chị là gì?',
            en: 'What is your hobby?'
          },
          ja: '{趣|しゅ}{味|み}は{何|なん}ですか？'
        },
        {
          prompt: {
            vi: 'Sở thích của tôi là âm nhạc.',
            en: 'My hobby is music.'
          },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}です。'
        },
        {
          prompt: {
            vi: 'Sở thích của tôi là viết nhật ký.',
            en: 'My hobby is writing in my diary.'
          },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{日|にっ}{記|き}を{書|か}くことです。'
        },
        {
          prompt: {
            vi: 'Sở thích của tôi là sưu tầm tem.',
            en: 'My hobby is collecting stamps.'
          },
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{切|きっ}{手|て}を{集|あつ}めることです。'
        },
        {
          prompt: {
            vi: 'Sở thích của bố tôi là bóng đá.',
            en: "My father's hobby is soccer."
          },
          ja: '{父|ちち}の{趣|しゅ}{味|み}はサッカーです。'
        },
        {
          prompt: {
            vi: 'Sở thích của mẹ tôi là nghe nhạc.',
            en: "My mother's hobby is listening to music."
          },
          ja: '{母|はは}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}を{聞|き}くことです。'
        }
      ]
    },
    {
      pattern: 'V / N の / time {前|まえ}に',
      items: [
        {
          prompt: {
            vi: 'Tôi rửa tay trước bữa ăn.',
            en: 'I wash my hands before a meal.'
          },
          ja: '{食|しょく}{事|じ}の{前|まえ}に、{手|て}を{洗|あら}います。'
        },
        {
          prompt: {
            vi: 'Tôi viết nhật ký trước khi ngủ.',
            en: 'I write in my diary before going to bed.'
          },
          ja: '{寝|ね}る{前|まえ}に、{日|にっ}{記|き}を{書|か}きます。'
        },
        {
          prompt: {
            vi: 'Tôi đặt khách sạn trước chuyến du lịch.',
            en: 'I book a hotel before a trip.'
          },
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、ホテルを{予|よ}{約|やく}します。'
        },
        {
          prompt: {
            vi: 'Tôi cầu nguyện trước khi ngủ.',
            en: 'I pray before going to bed.'
          },
          ja: '{寝|ね}る{前|まえ}に、お{祈|いの}りをします。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka ra ngoài cách đây một tiếng.',
            en: 'Mr. Tanaka went out an hour ago.'
          },
          ja: '{田|た}{中|なか}さんは{１|いち}{時|じ}{間|かん}{前|まえ}に{出|で}かけました。'
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      items: [
        {
          prompt: {
            vi: 'Ở thành phố khó mà thấy ngựa.',
            en: "It's hard to get to see horses in the city. (use なかなか)"
          },
          ja: '{町|まち}ではなかなか{馬|うま}を{見|み}ることができません。'
        },
        {
          prompt: {
            vi: 'Tôi bận nên khó mà viết nhật ký được.',
            en: "I'm busy, so it's hard to find time to write in my diary. (use なかなか)"
          },
          ja: '{忙|いそが}しいですから、なかなか{日|にっ}{記|き}を{書|か}くことができません。'
        },
        {
          prompt: {
            vi: 'Tem cổ thì khó mà mua được.',
            en: 'Old stamps are hard to buy. (use なかなか)'
          },
          ja: '{古|ふる}い{切|きっ}{手|て}はなかなか{買|か}うことができません。'
        },
        {
          prompt: {
            vi: 'Thư cũ thì khó mà vứt đi được.',
            en: 'Old letters are hard to throw away. (use なかなか)'
          },
          ja: '{古|ふる}い{手|て}{紙|がみ}はなかなか{捨|す}てることができません。'
        },
        {
          prompt: {
            vi: 'Tôi mãi không ngủ được.',
            en: "I just can't get to sleep. (use なかなか)"
          },
          ja: 'なかなか{寝|ね}ることができません。'
        }
      ]
    },
    {
      pattern: 'ぜひ',
      items: [
        {
          prompt: {
            vi: 'Tôi rất muốn cưỡi ngựa.',
            en: "I'd really love to ride a horse. (use ぜひ)"
          },
          ja: 'ぜひ{馬|うま}に{乗|の}りたいです。'
        },
        {
          prompt: {
            vi: 'Nhất định anh/chị phải đến Nhật nhé.',
            en: 'Please do come to Japan. (use ぜひ)'
          },
          ja: 'ぜひ{日|に}{本|ほん}へ{来|き}てください。'
        },
        {
          prompt: {
            vi: 'Tôi rất muốn đi Kyoto.',
            en: "I'd really love to go to Kyoto. (use ぜひ)"
          },
          ja: 'ぜひ{京|きょう}{都|と}へ{行|い}きたいです。'
        },
        {
          prompt: {
            vi: 'Nhất định anh/chị phải hát bài này nhé.',
            en: 'Please do sing this song. (use ぜひ)'
          },
          ja: 'ぜひこの{歌|うた}を{歌|うた}ってください。'
        },
        {
          prompt: {
            vi: 'Tôi rất muốn gặp anh Miller.',
            en: "I'd really love to meet Mr. Miller. (use ぜひ)"
          },
          ja: 'ぜひミラーさんに{会|あ}いたいです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Thế á! (biểu thị sự ngạc nhiên)',
        en: 'Oh, wow! (shows surprise)'
      },
      ja: 'へえ。'
    },
    {
      prompt: {
        vi: 'Chuyện đó thú vị thật nhỉ.',
        en: "That's interesting, isn't it?"
      },
      ja: 'それは{面|おも}{白|しろ}いですね。'
    },
    {
      prompt: {
        vi: 'Thật không ạ?',
        en: 'Really? (polite)'
      },
      ja: '{本|ほん}{当|とう}ですか？'
    }
  ]
};
