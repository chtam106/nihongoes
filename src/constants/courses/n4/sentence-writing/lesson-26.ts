import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson26SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      items: [
        {
          prompt: { vi: 'Tôi thấy khó chịu trong người từ sáng nay. (giải thích)' },
          ja: 'けさから{気|き}{分|ぶん}が{悪|わる}いんです。'
        },
        {
          prompt: { vi: 'Hôm nay tôi thấy dễ chịu trong người. (giải thích)' },
          ja: '{今日|きょう}は{気|き}{分|ぶん}がいいんです。'
        },
        {
          prompt: { vi: 'Anh đang tìm gì vậy? ...Tôi không thấy ví đâu.' },
          ja: '{何|なに}を{探|さが}しているんですか？……{財|さい}{布|ふ}がないんです。'
        },
        {
          prompt: { vi: 'Anh đi xe buýt à? ...Vâng, tàu điện đang bị trễ.' },
          ja: 'バスで{行|い}くんですか？……はい、{電|でん}{車|しゃ}が{遅|おく}れているんです。'
        },
        {
          prompt: { vi: 'Anh đi nhặt rác à? ...Vâng, tôi là tình nguyện viên mà.' },
          ja: 'ごみを{拾|ひろ}いに{行|い}くんですか？……はい、ボランティアなんです。'
        },
        {
          prompt: { vi: 'Cách nói chuyện của anh khác khá nhiều nhỉ. ...Giọng Osaka đấy.' },
          ja: '{話|はな}し{方|かた}がずいぶん{違|ちが}いますね。……{大|おお}{阪|さか}{弁|べん}なんです。'
        },
        {
          prompt: { vi: 'Sao anh không đi xem múa Bon? ...Tôi không có thời gian.' },
          ja: 'どうして{盆|ぼん}{踊|おど}りを{見|み}に{行|い}かないんですか？……{時|じ}{間|かん}がないんです。'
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
          ja: '{平|へい}{日|じつ}に{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、{予|よ}{約|やく}しなければなりませんか？'
        },
        {
          prompt: {
            vi: 'Nước nóng không chảy ra, anh liên lạc với công ty khí ga giúp tôi được không?'
          },
          ja: 'お{湯|ゆ}が{出|で}ないんですが、ガス{会|がい}{社|しゃ}に{連|れん}{絡|らく}していただけませんか？'
        },
        {
          prompt: { vi: 'Tôi muốn đổ rác, nên đổ vào thứ mấy ạ?' },
          ja: 'ごみを{出|だ}したいんですが、{何|なん}{曜|よう}{日|び}に{出|だ}したらいいですか？'
        },
        {
          prompt: { vi: 'Sắp tới tôi đi chợ đồ cũ, anh có muốn đi cùng không?' },
          ja: '{今|こん}{度|ど}、フリーマーケットへ{行|い}くんですが、いっしょに{行|い}きませんか？'
        },
        {
          prompt: { vi: 'Đồ đạc mãi chưa dọn xong, anh giúp tôi được không?' },
          ja: '{荷|に}{物|もつ}がなかなか{片|かた}づかないんですが、{手|て}{伝|つだ}っていただけませんか？'
        }
      ]
    },
    {
      pattern: 'V-て いただけませんか',
      items: [
        {
          prompt: { vi: 'Anh có thể liên lạc với ngài Tanaka giúp tôi được không?' },
          ja: '{田|た}{中|なか}{様|さま}に{連|れん}{絡|らく}していただけませんか？'
        },
        {
          prompt: { vi: 'Anh chỉ giúp tôi địa điểm trên bản đồ này được không? (dùng 地図で)' },
          ja: 'この{地|ち}{図|ず}で{場|ば}{所|しょ}を{教|おし}えていただけませんか？'
        },
        {
          prompt: { vi: 'Anh nhặt giúp tôi cái chai đó được không?' },
          ja: 'その{瓶|びん}を{拾|ひろ}っていただけませんか？'
        },
        {
          prompt: { vi: 'Chai và lon thì anh mang đến chỗ để rác giúp tôi được không?' },
          ja: '{瓶|びん}と{缶|かん}はごみ{置|お}き{場|ば}へ{持|も}って{行|い}っていただけませんか？'
        },
        {
          prompt: { vi: 'Anh có thể nói cho tôi nghe về trạm vũ trụ được không?' },
          ja: '{宇|う}{宙|ちゅう}ステーションについて{話|はな}していただけませんか？'
        }
      ]
    },
    {
      pattern: 'Question word ＋ V-たら いいですか',

      items: [
        {
          prompt: { vi: 'Chai thì tôi nên đem ra đâu?' },
          ja: '{瓶|びん}はどこに{出|だ}したらいいですか？'
        },
        {
          prompt: { vi: 'Tôi nên liên lạc lúc nào? ...Lúc nào cũng được.' },
          ja: 'いつ{連|れん}{絡|らく}したらいいですか？……いつでもいいですよ。'
        },
        {
          prompt: {
            vi: 'Bản báo cáo này tôi phải làm thế nào? ...Anh mang trực tiếp đến văn phòng nhé.'
          },
          ja: 'このレポートはどうしたらいいですか？……{事|じ}{務|む}{所|しょ}へ{直|ちょく}{接|せつ}{持|も}って{行|い}ってください。'
        },
        {
          prompt: {
            vi: 'Ở chỗ như thế này thì nên làm gì? ...Anh cứ làm bất cứ việc gì mình thích.'
          },
          ja: 'こんな{所|ところ}で{何|なに}をしたらいいですか？……{何|なん}でも{好|す}きなことをしてください。'
        },
        {
          prompt: { vi: 'Múa Bon thì nên xem ở đâu? ...Ở đâu cũng được.' },
          ja: '{盆|ぼん}{踊|おど}りはどこで{見|み}たらいいですか？……どこでもいいですよ。'
        }
      ]
    },
    {
      pattern: 'N は',
      items: [
        {
          prompt: { vi: 'Tôi không thích công việc như thế.' },
          ja: 'そんな{仕|し}{事|ごと}は{好|す}きじゃありません。'
        },
        {
          prompt: {
            vi: 'Anh có hiểu giọng Osaka không? ...Không, giọng Osaka thì tôi không hiểu.'
          },
          ja: '{大|おお}{阪|さか}{弁|べん}がわかりますか？……いいえ、{大|おお}{阪|さか}{弁|べん}はわかりません。'
        },
        {
          prompt: { vi: 'Hội thao thì tôi ghét, nhưng múa Bon thì tôi thích.' },
          ja: '{運|うん}{動|どう}{会|かい}は{嫌|きら}いですが、{盆|ぼん}{踊|おど}りは{好|す}きです。'
        },
        {
          prompt: { vi: 'Anh Suzuki hát thì kém, nhưng nói giọng Osaka thì giỏi.' },
          ja: '{鈴|すず}{木|き}さんは{歌|うた}は{下|へ}{手|た}ですが、{大|おお}{阪|さか}{弁|べん}は{上|じょう}{手|ず}です。'
        },
        {
          prompt: { vi: 'Bên trong ví có thẻ không? ...Không, thẻ thì không có.' },
          ja: '{財|さい}{布|ふ}の{中|なか}にカードがありますか？……いいえ、カードはありません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Anh sao vậy? (thấy có vẻ khác thường, muốn nghe giải thích)' },
      ja: 'どうしたんですか？'
    },
    {
      prompt: { vi: 'Tôi phải làm thế nào?' },
      ja: 'どうしたらいいですか？'
    }
  ]
};
