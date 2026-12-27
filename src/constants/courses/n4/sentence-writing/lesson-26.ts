import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson26SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      items: [
        {
          prompt: {
            vi: 'Tôi thấy khó chịu trong người từ sáng nay. (giải thích)',
            en: "I've felt unwell since this morning. (explaining)"
          },
          ja: 'けさから{気|き}{分|ぶん}が{悪|わる}いんです。'
        },
        {
          prompt: {
            vi: 'Hôm nay tôi thấy dễ chịu trong người. (giải thích)',
            en: 'I feel good today. (explaining; use 気分)'
          },
          ja: '{今日|きょう}は{気|き}{分|ぶん}がいいんです。'
        },
        {
          prompt: {
            vi: 'Anh đang tìm gì vậy? ...Tôi không thấy ví đâu.',
            en: "What are you looking for? ...I can't find my wallet. (use んです and ない)"
          },
          ja: '{何|なに}を{探|さが}しているんですか？……{財|さい}{布|ふ}がないんです。'
        },
        {
          prompt: {
            vi: 'Anh đi xe buýt à? ...Vâng, tàu điện đang bị trễ.',
            en: 'Are you going by bus? ...Yes, the trains are running late. (use んです)'
          },
          ja: 'バスで{行|い}くんですか？……はい、{電|でん}{車|しゃ}が{遅|おく}れているんです。'
        },
        {
          prompt: {
            vi: 'Anh đi nhặt rác à? ...Vâng, tôi là tình nguyện viên mà.',
            en: "Are you going to pick up trash? ...Yes, I'm a volunteer. (use んです)"
          },
          ja: 'ごみを{拾|ひろ}いに{行|い}くんですか？……はい、ボランティアなんです。'
        },
        {
          prompt: {
            vi: 'Cách nói chuyện của anh khác khá nhiều nhỉ. ...Giọng Osaka đấy.',
            en: "The way you talk is quite different. ...It's Osaka dialect. (use んです in the answer)"
          },
          ja: '{話|はな}し{方|かた}がずいぶん{違|ちが}いますね。……{大|おお}{阪|さか}{弁|べん}なんです。'
        },
        {
          prompt: {
            vi: 'Sao anh không đi xem múa Bon? ...Tôi không có thời gian.',
            en: "Why aren't you going to see the Bon dance? ...I don't have time. (use んです)"
          },
          ja: 'どうして{盆|ぼん}{踊|おど}りを{見|み}に{行|い}かないんですか？……{時|じ}{間|かん}がないんです。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ んですが',
      items: [
        {
          prompt: {
            vi: 'Tôi muốn tham quan Tòa nhà Quốc hội vào ngày thường, có phải đặt trước không?',
            en: "I'd like to tour the National Diet Building on a weekday. Do I have to make a reservation?"
          },
          ja: '{平|へい}{日|じつ}に{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、{予|よ}{約|やく}しなければなりませんか？'
        },
        {
          prompt: {
            vi: 'Nước nóng không chảy ra, anh liên lạc với công ty khí ga giúp tôi được không?',
            en: "The hot water isn't coming out. Could you please contact the gas company for me?"
          },
          ja: 'お{湯|ゆ}が{出|で}ないんですが、ガス{会|がい}{社|しゃ}に{連|れん}{絡|らく}していただけませんか？'
        },
        {
          prompt: {
            vi: 'Tôi muốn đổ rác, nên đổ vào thứ mấy ạ?',
            en: "I'd like to take out the trash. What day of the week should I take it out?"
          },
          ja: 'ごみを{出|だ}したいんですが、{何|なん}{曜|よう}{日|び}に{出|だ}したらいいですか？'
        },
        {
          prompt: {
            vi: 'Sắp tới tôi đi chợ đồ cũ, anh có muốn đi cùng không?',
            en: "I'm going to a flea market soon. Would you like to come with me? (use 今度)"
          },
          ja: '{今|こん}{度|ど}、フリーマーケットへ{行|い}くんですが、いっしょに{行|い}きませんか？'
        },
        {
          prompt: {
            vi: 'Đồ đạc mãi chưa dọn xong, anh giúp tôi được không?',
            en: "My things just aren't getting put away. Could you please help me? (use なかなか)"
          },
          ja: '{荷|に}{物|もつ}がなかなか{片|かた}づかないんですが、{手|て}{伝|つだ}っていただけませんか？'
        }
      ]
    },
    {
      pattern: 'V-て いただけませんか',
      items: [
        {
          prompt: {
            vi: 'Anh có thể liên lạc với ngài Tanaka giúp tôi được không?',
            en: 'Could you please contact Mr. Tanaka for me? (use 様)'
          },
          ja: '{田|た}{中|なか}{様|さま}に{連|れん}{絡|らく}していただけませんか？'
        },
        {
          prompt: {
            vi: 'Anh chỉ giúp tôi địa điểm trên bản đồ này được không? (dùng 地図で)',
            en: 'Could you please show me the place on this map? (use 地図で)'
          },
          ja: 'この{地|ち}{図|ず}で{場|ば}{所|しょ}を{教|おし}えていただけませんか？'
        },
        {
          prompt: {
            vi: 'Anh nhặt giúp tôi cái chai đó được không?',
            en: 'Could you please pick up that bottle for me? (the bottle is near the listener)'
          },
          ja: 'その{瓶|びん}を{拾|ひろ}っていただけませんか？'
        },
        {
          prompt: {
            vi: 'Chai và lon thì anh mang đến chỗ để rác giúp tôi được không?',
            en: 'Could you please take the bottles and cans to the trash area for me? (make the bottles and cans the topic)'
          },
          ja: '{瓶|びん}と{缶|かん}はごみ{置|お}き{場|ば}へ{持|も}って{行|い}っていただけませんか？'
        },
        {
          prompt: {
            vi: 'Anh có thể nói cho tôi nghe về trạm vũ trụ được không?',
            en: 'Could you please talk to me about the space station?'
          },
          ja: '{宇|う}{宙|ちゅう}ステーションについて{話|はな}していただけませんか？'
        }
      ]
    },
    {
      pattern: 'Question word ＋ V-たら いいですか',

      items: [
        {
          prompt: {
            vi: 'Chai thì tôi nên đem ra đâu?',
            en: 'Where should I put out the bottles? (make the bottles the topic)'
          },
          ja: '{瓶|びん}はどこに{出|だ}したらいいですか？'
        },
        {
          prompt: {
            vi: 'Tôi nên liên lạc lúc nào? ...Lúc nào cũng được.',
            en: 'When should I contact you? ...Anytime is fine.'
          },
          ja: 'いつ{連|れん}{絡|らく}したらいいですか？……いつでもいいですよ。'
        },
        {
          prompt: {
            vi: 'Bản báo cáo này tôi phải làm thế nào? ...Anh mang trực tiếp đến văn phòng nhé.',
            en: 'What should I do with this report? ...Please take it directly to the office.'
          },
          ja: 'このレポートはどうしたらいいですか？……{事|じ}{務|む}{所|しょ}へ{直|ちょく}{接|せつ}{持|も}って{行|い}ってください。'
        },
        {
          prompt: {
            vi: 'Ở chỗ như thế này thì nên làm gì? ...Anh cứ làm bất cứ việc gì mình thích.',
            en: 'What should I do in a place like this? ...Please do anything you like.'
          },
          ja: 'こんな{所|ところ}で{何|なに}をしたらいいですか？……{何|なん}でも{好|す}きなことをしてください。'
        },
        {
          prompt: {
            vi: 'Múa Bon thì nên xem ở đâu? ...Ở đâu cũng được.',
            en: 'Where should I watch the Bon dance? ...Anywhere is fine. (make the Bon dance the topic)'
          },
          ja: '{盆|ぼん}{踊|おど}りはどこで{見|み}たらいいですか？……どこでもいいですよ。'
        }
      ]
    },
    {
      pattern: 'N は',
      items: [
        {
          prompt: {
            vi: 'Tôi không thích công việc như thế.',
            en: "I don't like that kind of work. (use そんな)"
          },
          ja: 'そんな{仕|し}{事|ごと}は{好|す}きじゃありません。'
        },
        {
          prompt: {
            vi: 'Anh có hiểu giọng Osaka không? ...Không, giọng Osaka thì tôi không hiểu.',
            en: "Do you understand Osaka dialect? ...No, I don't understand Osaka dialect. (make it the topic in the answer)"
          },
          ja: '{大|おお}{阪|さか}{弁|べん}がわかりますか？……いいえ、{大|おお}{阪|さか}{弁|べん}はわかりません。'
        },
        {
          prompt: {
            vi: 'Hội thao thì tôi ghét, nhưng múa Bon thì tôi thích.',
            en: 'I dislike sports days, but I like the Bon dance. (comparing two things)'
          },
          ja: '{運|うん}{動|どう}{会|かい}は{嫌|きら}いですが、{盆|ぼん}{踊|おど}りは{好|す}きです。'
        },
        {
          prompt: {
            vi: 'Anh Suzuki hát thì kém, nhưng nói giọng Osaka thì giỏi.',
            en: 'Mr. Suzuki is bad at singing, but good at Osaka dialect. (comparing two things)'
          },
          ja: '{鈴|すず}{木|き}さんは{歌|うた}は{下|へ}{手|た}ですが、{大|おお}{阪|さか}{弁|べん}は{上|じょう}{手|ず}です。'
        },
        {
          prompt: {
            vi: 'Bên trong ví có thẻ không? ...Không, thẻ thì không có.',
            en: 'Is there a card inside the wallet? ...No, there is no card. (make it the topic in the answer)'
          },
          ja: '{財|さい}{布|ふ}の{中|なか}にカードがありますか？……いいえ、カードはありません。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh sao vậy? (thấy có vẻ khác thường, muốn nghe giải thích)',
        en: "What's the matter? (the person seems different from usual and you want an explanation)"
      },
      ja: 'どうしたんですか？'
    },
    {
      prompt: {
        vi: 'Tôi phải làm thế nào?',
        en: 'What should I do? (asking for advice)'
      },
      ja: 'どうしたらいいですか？'
    }
  ]
};
