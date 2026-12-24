import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson24SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      items: [
        {
          prompt: { vi: 'Em gái đã cho tôi bánh kẹo.' },
          ja: '{妹|いもうと}が {私|わたし}に お{菓|か}{子|し}を くれました。'
        },
        {
          prompt: { vi: 'Mẹ đã cho tôi cơm hộp.' },
          ja: '{母|はは}が {私|わたし}に {弁|べん}{当|とう}を くれました。'
        },
        {
          prompt: { vi: 'Ông đã cho tôi một cuốn sách.' },
          ja: 'おじいちゃんが {私|わたし}に {本|ほん}を くれました。'
        },
        {
          prompt: { vi: 'Bà đã cho tôi trà.' },
          ja: 'おばあちゃんが {私|わたし}に お{茶|ちゃ}を くれました。'
        },
        {
          prompt: { vi: 'Bạn tôi đã tặng tôi hoa vào ngày sinh nhật.' },
          ja: '{友|とも}{達|だち}が {誕|たん}{生|じょう}{日|び}に {花|はな}を くれました。'
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      items: [
        {
          prompt: { vi: 'Tôi đã dẫn Yuki đi tham quan trường đại học.' },
          ja: '{私|わたし}は ゆきさんに {大|だい}{学|がく}を {案|あん}{内|ない}して あげました。'
        },
        {
          prompt: { vi: 'Tôi sẽ giới thiệu Maria với Alex.' },
          ja: '{私|わたし}は アレックスさんに マリアさんを {紹|しょう}{介|かい}して あげます。'
        },
        {
          prompt: { vi: 'Tôi sẽ đưa Yuki ra ga.' },
          ja: '{私|わたし}は ゆきさんを {駅|えき}まで {送|おく}って あげます。'
        },
        {
          prompt: { vi: 'Tôi sẽ pha cà phê cho ông.' },
          ja: '{私|わたし}は おじいちゃんに コーヒーを いれて あげます。'
        },
        {
          prompt: { vi: 'Tôi đã giảng bài tập cho em trai.' },
          ja: '{私|わたし}は {弟|おとうと}に {宿|しゅく}{題|だい}を {教|おし}えて あげました。'
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      items: [
        {
          prompt: { vi: 'Tôi được anh Tanaka giới thiệu Maria.' },
          ja: '{私|わたし}は {田|た}{中|なか}さんに マリアさんを {紹|しょう}{介|かい}して もらいました。'
        },
        {
          prompt: { vi: 'Tôi được thầy giáo giải thích ý nghĩa.' },
          ja: '{私|わたし}は {先|せん}{生|せい}に {意|い}{味|み}を {説|せつ}{明|めい}して もらいました。'
        },
        {
          prompt: { vi: 'Tôi được bạn bè giúp chuyển nhà.' },
          ja: '{友|とも}{達|だち}に {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って もらいました。'
        },
        {
          prompt: { vi: 'Tôi được anh Tanaka cho mượn xe wagon.' },
          ja: '{私|わたし}は {田|た}{中|なか}さんに ワゴン{車|しゃ}を {貸|か}して もらいました。'
        },
        {
          prompt: { vi: 'Tôi không tự làm được nên đã nhờ bạn bè giúp.' },
          ja: '{自|じ}{分|ぶん}で できませんでしたから、{友|とも}{達|だち}に {手|て}{伝|つだ}って もらいました。'
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      items: [
        {
          prompt: { vi: 'Bà mua bánh kẹo cho chúng tôi.' },
          ja: 'おばあちゃんが お{菓|か}{子|し}を {買|か}って くれます。'
        },
        {
          prompt: { vi: 'Bố đã giúp chúng tôi dẫn bọn trẻ đi.' },
          ja: '{父|ちち}が {子|こ}{供|ども}を {連|つ}れて {行|い}って くれました。'
        },
        {
          prompt: { vi: 'Yuki đã dẫn một người bạn đến cho chúng tôi.' },
          ja: 'ゆきさんが {友|とも}{達|だち}を {連|つ}れて {来|き}て くれました。'
        },
        {
          prompt: { vi: 'Ông đã pha cà phê cho chúng tôi.' },
          ja: 'おじいちゃんが コーヒーを いれて くれました。'
        },
        {
          prompt: { vi: 'Chị Sato đã chở tôi ra ga bằng ô tô.' },
          ja: '{佐|さ}{藤|とう}さんが {駅|えき}まで {車|くるま}で {送|おく}って くれました。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 が V',
      items: [
        {
          prompt: { vi: 'Chiếc bánh này là mẹ tôi làm.' },
          ja: 'この ケーキは {母|はは}が {作|つく}りました。'
        },
        {
          prompt: { vi: 'Chiếc đồng hồ này là bố tôi tặng.' },
          ja: 'この {時|と}{計|けい}は {父|ちち}が くれました。'
        },
        {
          prompt: { vi: 'Bức ảnh này là anh trai tôi chụp.' },
          ja: 'この {写|しゃ}{真|しん}は {兄|あに}が {撮|と}りました。'
        },
        {
          prompt: { vi: 'Từ này là chị Sato giải thích cho tôi.' },
          ja: 'この {言|こと}{葉|ば}は {佐|さ}{藤|とう}さんが {説|せつ}{明|めい}して くれました。'
        },
        {
          prompt: { vi: 'Chiếc xe đạp này là anh Tanaka sửa cho tôi.' },
          ja: 'この {自|じ}{転|てん}{車|しゃ}は {田|た}{中|なか}さんが {直|なお}して くれました。'
        },
        {
          prompt: { vi: 'Bánh kẹo này là bà tôi làm.' },
          ja: 'この お{菓|か}{子|し}は おばあちゃんが {作|つく}りました。'
        }
      ]
    }
  ],
  phrases: []
};
