import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson24SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      items: [
        {
          prompt: { en: 'My sister gave me sweets.', vi: 'Em gái cho tôi bánh kẹo.' },
          ja: '{妹|いもうと}が {私|わたし}に お{菓|か}{子|し}を くれました。'
        },
        {
          prompt: { en: 'Mother gave me a boxed lunch.', vi: 'Mẹ cho tôi cơm hộp.' },
          ja: '{母|はは}が {私|わたし}に {弁|べん}{当|とう}を くれました。'
        },
        {
          prompt: { en: 'Grandfather gave me a book.', vi: 'Ông cho tôi một cuốn sách.' },
          ja: 'おじいさんが {私|わたし}に {本|ほん}を くれました。'
        },
        {
          prompt: { en: 'Grandmother gave me tea.', vi: 'Bà cho tôi trà.' },
          ja: 'おばあさんが {私|わたし}に お{茶|ちゃ}を くれました。'
        },
        {
          prompt: {
            en: 'A friend gave me flowers for my birthday.',
            vi: 'Bạn tôi tặng hoa nhân dịp sinh nhật.'
          },
          ja: '{友|とも}{達|だち}が {誕|たん}{生|じょう}{日|び}に {花|はな}を くれました。'
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      items: [
        {
          prompt: {
            en: 'I showed Yuki around the university.',
            vi: 'Tôi hướng dẫn Yuki tham quan đại học.'
          },
          ja: '{私|わたし}は ゆきさんに {大|だい}{学|がく}を {案|あん}{内|ない}して あげました。'
        },
        {
          prompt: {
            en: 'I will introduce Maria to Alex.',
            vi: 'Tôi sẽ giới thiệu Maria với Alex.'
          },
          ja: '{私|わたし}は アレックスさんに マリアさんを {紹|しょう}{介|かい}して あげます。'
        },
        {
          prompt: {
            en: 'I will see Yuki off to the station.',
            vi: 'Tôi sẽ tiễn Yuki đến ga.'
          },
          ja: '{私|わたし}は ゆきさんを {駅|えき}まで {送|おく}って あげます。'
        },
        {
          prompt: {
            en: 'I will make coffee for Grandpa.',
            vi: 'Tôi sẽ pha cà phê cho ông.'
          },
          ja: '{私|わたし}は おじいちゃんに コーヒーを {入|い}れて あげます。'
        },
        {
          prompt: {
            en: 'I helped my younger brother with his homework.',
            vi: 'Tôi đã giảng bài tập cho em trai.'
          },
          ja: '{私|わたし}は {弟|おとうと}に {宿|しゅく}{題|だい}を {教|おし}えて あげました。'
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      items: [
        {
          prompt: {
            en: 'Tanaka introduced Maria to me.',
            vi: 'Tanaka giới thiệu Maria cho tôi.'
          },
          ja: '{私|わたし}は {田|た}{中|なか}さんに マリアさんを {紹|しょう}{介|かい}して もらいました。'
        },
        {
          prompt: {
            en: 'I had the meaning explained to me.',
            vi: 'Tôi được giải thích nghĩa.'
          },
          ja: '{私|わたし}は {先|せん}{生|せい}に {意|い}{味|み}を {説|せつ}{明|めい}して もらいました。'
        },
        {
          prompt: { en: 'My friends helped me move.', vi: 'Tôi được bạn bè giúp chuyển nhà.' },
          ja: '{友|とも}{達|だち}に {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って もらいました。'
        },
        {
          prompt: {
            en: 'I borrowed a station wagon.',
            vi: 'Tôi mượn xe wagon.'
          },
          ja: '{私|わたし}は {田|た}{中|なか}さんに ワゴン{車|しゃ}を {貸|か}して もらいました。'
        },
        {
          prompt: {
            en: 'I could not do it by myself, so I got help.',
            vi: 'Tôi không làm được một mình nên được giúp.'
          },
          ja: '{自|じ}{分|ぶん}で できませんから、{手|て}{伝|つだ}って もらいました。'
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      items: [
        {
          prompt: { en: 'Grandma buys sweets for us.', vi: 'Bà mua bánh kẹo cho chúng ta.' },
          ja: 'おばあちゃんが お{菓|か}{子|し}を {買|か}って くれます。'
        },
        {
          prompt: {
            en: 'Father took the children along for us.',
            vi: 'Bố dẫn bọn trẻ đi giúp chúng tôi.'
          },
          ja: '{父|ちち}が {子|こ}{供|ども}を {連|つ}れて {行|い}って くれました。'
        },
        {
          prompt: {
            en: 'Yuki brought a friend along for us.',
            vi: 'Yuki dẫn bạn của mình đến giúp chúng tôi.'
          },
          ja: 'ゆきさんが {友|とも}{達|だち}を {連|つ}れて {来|き}て くれました。'
        },
        {
          prompt: {
            en: 'Grandpa made coffee for us.',
            vi: 'Ông pha cà phê cho chúng tôi.'
          },
          ja: 'おじいちゃんが コーヒーを {入|い}れて くれました。'
        },
        {
          prompt: {
            en: 'Ms. Sato drove me to the station.',
            vi: 'Chị Sato đã chở tôi ra ga bằng ô tô.'
          },
          ja: '{佐|さ}{藤|とう}さんが {駅|えき}まで {車|くるま}で {送|おく}って くれました。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 が V',
      items: [
        {
          prompt: { en: 'My mother made this cake.', vi: 'Chiếc bánh này là mẹ tôi làm.' },
          ja: 'この ケーキは {母|はは}が {作|つく}りました。'
        },
        {
          prompt: { en: 'My father gave me this watch.', vi: 'Chiếc đồng hồ này là bố tôi tặng.' },
          ja: 'この {時|と}{計|けい}は {父|ちち}が くれました。'
        },
        {
          prompt: {
            en: 'My older brother took this photo.',
            vi: 'Bức ảnh này là anh trai tôi chụp.'
          },
          ja: 'この {写|しゃ}{真|しん}は {兄|あに}が {撮|と}りました。'
        },
        {
          prompt: {
            en: 'Mr. Sato explained this word to me.',
            vi: 'Từ này là anh Sato giải thích cho tôi.'
          },
          ja: 'この {言|こと}{葉|ば}は {佐|さ}{藤|とう}さんが {説|せつ}{明|めい}して くれました。'
        },
        {
          prompt: {
            en: 'Mr. Tanaka fixed this bicycle for me.',
            vi: 'Chiếc xe đạp này là anh Tanaka sửa cho tôi.'
          },
          ja: 'この {自|じ}{転|てん}{車|しゃ}は {田|た}{中|なか}さんが {直|なお}して くれました。'
        },
        {
          prompt: { en: 'My grandmother made these sweets.', vi: 'Bánh kẹo này là bà tôi làm.' },
          ja: 'この お{菓|か}{子|し}は おばあちゃんが {作|つく}りました。'
        }
      ]
    }
  ],
  phrases: []
};
