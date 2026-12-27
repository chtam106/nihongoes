import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson24SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      items: [
        {
          prompt: {
            vi: 'Em gái đã cho tôi bánh kẹo.',
            en: 'My younger sister gave me sweets.'
          },
          ja: '{妹|いもうと}が{私|わたし}にお{菓|か}{子|し}をくれました。'
        },
        {
          prompt: {
            vi: 'Mẹ đã cho tôi cơm hộp.',
            en: 'My mother gave me a boxed lunch.'
          },
          ja: '{母|はは}が{私|わたし}に{弁|べん}{当|とう}をくれました。'
        },
        {
          prompt: {
            vi: 'Ông đã cho tôi một cuốn sách.',
            en: 'Grandpa gave me a book.'
          },
          ja: 'おじいちゃんが{私|わたし}に{本|ほん}をくれました。'
        },
        {
          prompt: {
            vi: 'Chị Sato đã cho em gái tôi bánh kẹo.',
            en: 'Ms. Sato gave my younger sister sweets.'
          },
          ja: '{佐|さ}{藤|とう}さんが{妹|いもうと}にお{菓|か}{子|し}をくれました。'
        },
        {
          prompt: {
            vi: 'Bạn tôi đã tặng tôi hoa.',
            en: 'My friend gave me flowers.'
          },
          ja: '{友|とも}{達|だち}が{私|わたし}に{花|はな}をくれました。'
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      items: [
        {
          prompt: {
            vi: 'Tôi đã dẫn Yuki đi tham quan trường đại học.',
            en: 'I showed Yuki around the university. (use あげました)'
          },
          ja: '{私|わたし}はゆきさんに{大|だい}{学|がく}を{案|あん}{内|ない}してあげました。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ cho anh Alex mượn từ điển.',
            en: 'I will lend Alex a dictionary. (use あげます)'
          },
          ja: '{私|わたし}はアレックスさんに{辞|じ}{書|しょ}を{貸|か}してあげます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ đưa Yuki ra ga.',
            en: 'I will take Yuki to the station. (use 送ります, あげます)'
          },
          ja: '{私|わたし}はゆきさんを{駅|えき}まで{送|おく}ってあげます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ pha cà phê cho ông.',
            en: 'I will make coffee for Grandpa.'
          },
          ja: '{私|わたし}はおじいちゃんにコーヒーをいれてあげます。'
        },
        {
          prompt: {
            vi: 'Tôi đã cho em trai xem ảnh.',
            en: 'I showed my younger brother some photos. (use あげました)'
          },
          ja: '{私|わたし}は{弟|おとうと}に{写|しゃ}{真|しん}を{見|み}せてあげました。'
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      items: [
        {
          prompt: {
            vi: 'Tôi đã nhờ anh Tanaka giới thiệu chị Maria.',
            en: 'I had Mr. Tanaka introduce Maria to me. (use もらいました)'
          },
          ja: '{私|わたし}は{田|た}{中|なか}さんにマリアさんを{紹|しょう}{介|かい}してもらいました。'
        },
        {
          prompt: {
            vi: 'Tôi đã nhờ thầy giáo giải thích từ này.',
            en: 'I had the teacher explain this word to me. (use もらいました)'
          },
          ja: '{私|わたし}は{先|せん}{生|せい}にこの{言|こと}{葉|ば}を{説|せつ}{明|めい}してもらいました。'
        },
        {
          prompt: {
            vi: 'Tôi đã được bạn bè giúp chuyển nhà.',
            en: 'I had my friends help me move. (use もらいました)'
          },
          ja: '{友|とも}{達|だち}に{引|ひ}っ{越|こ}しを{手|て}{伝|つだ}ってもらいました。'
        },
        {
          prompt: {
            vi: 'Tôi đã được anh Tanaka cho mượn xe wagon.',
            en: 'I got Mr. Tanaka to lend me his station wagon. (use もらいました)'
          },
          ja: '{私|わたし}は{田|た}{中|なか}さんにワゴン{車|しゃ}を{貸|か}してもらいました。'
        },
        {
          prompt: {
            vi: 'Tôi không tự làm được nên đã nhờ bạn bè giúp.',
            en: "I couldn't do it by myself, so I had my friends help me. (use もらいました)"
          },
          ja: '{自|じ}{分|ぶん}でできませんでしたから、{友|とも}{達|だち}に{手|て}{伝|つだ}ってもらいました。'
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      items: [
        {
          prompt: {
            vi: 'Bà sẽ mua bánh kẹo cho chúng tôi.',
            en: 'Grandma will buy sweets for us.'
          },
          ja: 'おばあちゃんがお{菓|か}{子|し}を{買|か}ってくれます。'
        },
        {
          prompt: {
            vi: 'Bố đã dẫn con tôi đi công viên giúp tôi.',
            en: 'My father took my child to the park for me.'
          },
          ja: '{父|ちち}が{子|こ}どもを{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれました。'
        },
        {
          prompt: {
            vi: 'Yuki đã dẫn em gái tôi đi bệnh viện.',
            en: 'Yuki took my younger sister to the hospital for me.'
          },
          ja: 'ゆきさんが{妹|いもうと}を{病|びょう}{院|いん}へ{連|つ}れて{行|い}ってくれました。'
        },
        {
          prompt: {
            vi: 'Ông đã pha cà phê cho chúng tôi.',
            en: 'Grandpa made coffee for us.'
          },
          ja: 'おじいちゃんがコーヒーをいれてくれました。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka đã chỉ đường cho tôi.',
            en: 'Mr. Tanaka told me the way. (use くれました)'
          },
          ja: '{田|た}{中|なか}さんが{道|みち}を{教|おし}えてくれました。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 が V',
      items: [
        {
          prompt: {
            vi: 'Chiếc bánh này là mẹ tôi làm.',
            en: 'My mother made this cake. (make the cake the topic)'
          },
          ja: 'このケーキは{母|はは}が{作|つく}りました。'
        },
        {
          prompt: {
            vi: 'Chiếc đồng hồ này là bố tôi tặng.',
            en: 'My father gave me this watch. (make the watch the topic)'
          },
          ja: 'この{時|と}{計|けい}は{父|ちち}がくれました。'
        },
        {
          prompt: {
            vi: 'Bức ảnh này là anh trai tôi chụp.',
            en: 'My older brother took this photo. (make the photo the topic)'
          },
          ja: 'この{写|しゃ}{真|しん}は{兄|あに}が{撮|と}りました。'
        },
        {
          prompt: {
            vi: 'Từ này chị Sato đã giải thích cho tôi.',
            en: 'Ms. Sato explained this word to me. (make the word the topic; use くれました)'
          },
          ja: 'この{言|こと}{葉|ば}は{佐|さ}{藤|とう}さんが{説|せつ}{明|めい}してくれました。'
        },
        {
          prompt: {
            vi: 'Bức ảnh này là anh Tanaka chụp cho tôi.',
            en: 'Mr. Tanaka took this photo for me. (make the photo the topic)'
          },
          ja: 'この{写|しゃ}{真|しん}は{田|た}{中|なか}さんが{撮|と}ってくれました。'
        },
        {
          prompt: {
            vi: 'Bánh kẹo này là bà tôi làm.',
            en: 'Grandma made these sweets. (make the sweets the topic)'
          },
          ja: 'このお{菓|か}{子|し}はおばあちゃんが{作|つく}りました。'
        }
      ]
    }
  ],
  phrases: []
};
