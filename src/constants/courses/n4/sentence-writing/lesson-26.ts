import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson26SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      items: [
        {
          prompt: { vi: 'Tôi thấy khó chịu trong người từ sáng nay. (giải thích)' },
          ja: 'けさから {気|き}{分|ぶん}が {悪|わる}いんです。'
        },
        {
          prompt: { vi: 'Hôm nay tôi thấy khỏe. (giải thích)' },
          ja: 'きょうは {気|き}{分|ぶん}が いいんです。'
        },
        {
          prompt: { vi: 'Anh đang tìm gì vậy? ...Tôi không thấy ví đâu.' },
          ja: '{何|なに}を {探|さが}して いるんですか。……{財|さい}{布|ふ}が ないんです。'
        },
        {
          prompt: { vi: 'Anh có kịp họp không? ...Tàu đang bị trễ.' },
          ja: '{会|かい}{議|ぎ}に {間|ま}に{合|あ}いますか。……{電|でん}{車|しゃ}が {遅|おく}れているんです。'
        },
        {
          prompt: { vi: 'Anh đi nhặt rác à? ...Vâng, tôi làm tình nguyện.' },
          ja: 'ごみを {拾|ひろ}いに {行|い}くんですか。……ええ、ボランティアなんです。'
        },
        {
          prompt: { vi: 'Cách nói của anh khá khác nhỉ. ...Đây là giọng Osaka đấy.' },
          ja: '{言|こと}{葉|ば}が ずいぶん {違|ちが}いますね。……{大|おお}{阪|さか}{弁|べん}なんです。'
        },
        {
          prompt: { vi: 'Múa Bon vui lắm đấy. Cùng làm nhé.' },
          ja: '{盆|ぼん}{踊|おど}りは {楽|たの}しいんですよ。いっしょに やりましょう。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ んですが',
      items: [
        {
          prompt: {
            vi: 'Tôi muốn tham quan Tòa nhà Quốc hội vào ngày thường, có phải đặt trước không?'
          },
          ja: '{平|へい}{日|じつ}に {国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を {見|けん}{学|がく}したいんですが、{予|よ}{約|やく}しなければ なりませんか。'
        },
        {
          prompt: { vi: 'Không có nước nóng, anh có thể liên lạc với công ty ga giúp tôi không?' },
          ja: 'お{湯|ゆ}が {出|で}ないんですが、ガス{会|がい}{社|しゃ}に {連|れん}{絡|らく}して いただけませんか。'
        },
        {
          prompt: { vi: 'Tôi muốn đổ rác, nên đổ vào thứ mấy ạ?' },
          ja: 'ごみを {出|だ}したいんですが、{何|なん}{曜|よう}{日|び}に {出|だ}したら いいですか。'
        },
        {
          prompt: { vi: 'Sắp tới tôi đi chợ đồ cũ, anh có muốn đi cùng không?' },
          ja: '{今|こん}{度|ど} フリーマーケットに {行|い}くんですが、いっしょに {行|い}きませんか。'
        },
        {
          prompt: { vi: 'Đồ đạc mãi chưa dọn xong, anh giúp tôi được không?' },
          ja: '{荷|に}{物|もつ}が {片|かた}づかないんですが、{手|て}{伝|つだ}って いただけませんか。'
        }
      ]
    },
    {
      pattern: 'V-て いただけませんか',
      items: [
        {
          prompt: { vi: 'Anh có thể liên lạc với ông Tanaka giúp tôi được không?' },
          ja: '{田|た}{中|なか}{様|さま}に {連|れん}{絡|らく}して いただけませんか。'
        },
        {
          prompt: { vi: 'Anh có thể chỉ cho tôi chỗ đó trên bản đồ này được không?' },
          ja: 'この {地|ち}{図|ず}で {場|ば}{所|しょ}を {教|おし}えて いただけませんか。'
        },
        {
          prompt: { vi: 'Anh nhặt giúp tôi cái chai đó được không?' },
          ja: 'その {瓶|びん}を {拾|ひろ}って いただけませんか。'
        },
        {
          prompt: { vi: 'Anh có thể để chai và lon cạnh chỗ để rác được không?' },
          ja: '{瓶|びん}と {缶|かん}は ごみ{置|お}き{場|ば}の {横|よこ}に {出|だ}して いただけませんか。'
        },
        {
          prompt: { vi: 'Anh kể cho chúng tôi nghe về trạm vũ trụ được không?' },
          ja: '{宇|う}{宙|ちゅう}ステーションに ついて {話|はな}して いただけませんか。'
        }
      ]
    },
    {
      pattern: 'Question word ＋ V-たら いいですか',

      items: [
        {
          prompt: { vi: 'Tôi nên đổ rác ở đâu?' },
          ja: 'ごみは どこに {出|だ}したら いいですか。'
        },
        {
          prompt: { vi: 'Tôi nên liên lạc lúc nào? ...Lúc nào cũng được.' },
          ja: 'いつ {連|れん}{絡|らく}したら いいですか。……いつでも いいですよ。'
        },
        {
          prompt: {
            vi: 'Bản báo cáo này tôi phải làm thế nào? ...Anh hãy mang thẳng đến văn phòng.'
          },
          ja: 'レポートは どう したら いいですか。……{事|じ}{務|む}{所|しょ}に {直|ちょく}{接|せつ} {持|も}って {行|い}って ください。'
        },
        {
          prompt: {
            vi: 'Ở chỗ như thế này thì nên làm gì? ...Anh cứ làm bất cứ việc gì mình thích.'
          },
          ja: 'こんな {所|ところ}で {何|なに}を したら いいですか。……{何|なん}でも {好|す}きな ことを して ください。'
        },
        {
          prompt: { vi: 'Nên xem múa Bon ở đâu? ...Ở đâu cũng được.' },
          ja: '{盆|ぼん}{踊|おど}りは どこで {見|み}たら いいですか。……どこでも いいですよ。'
        }
      ]
    },
    {
      pattern: 'N は',
      items: [
        {
          prompt: { vi: 'Tôi không thích công việc như thế.' },
          ja: 'そんな {仕|し}{事|ごと}は {好|す}きじゃ ないんです。'
        },
        {
          prompt: { vi: 'Vũ trụ thú vị nhưng hơi đáng sợ.' },
          ja: '{宇|う}{宙|ちゅう}は おもしろいですが、ちょっと {怖|こわ}いです。'
        },
        {
          prompt: { vi: 'Hội thao thì tôi ghét, nhưng múa Bon thì tôi thích.' },
          ja: '{運|うん}{動|どう}{会|かい}は {嫌|きら}いですが、{盆|ぼん}{踊|おど}りは {好|す}きです。'
        },
        {
          prompt: { vi: 'Anh Miller hát thì kém, nhưng nói giọng Osaka thì giỏi.' },
          ja: 'ミラーさんは {歌|うた}は {下|へ}{手|た}ですが、{大|おお}{阪|さか}{弁|べん}は {上|じょう}{手|ず}です。'
        },
        {
          prompt: { vi: 'Trong ví có thẻ không? ...Không, thẻ thì không có.' },
          ja: '{財|さい}{布|ふ}に カードが ありましたか。……いいえ、カードは ありませんでした。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Có chuyện gì vậy?' },
      ja: 'どう したんですか。'
    },
    {
      prompt: { vi: 'Tôi phải làm thế nào?' },
      ja: 'どう したら いいですか。'
    }
  ]
};
