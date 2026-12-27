import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson32SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-た / V-ない + ほうが いいです',
      items: [
        {
          prompt: {
            vi: 'Anh nên vận động một chút mỗi ngày.',
            en: 'You should exercise a little every day.'
          },
          ja: '{毎|まい}{日|にち}{少|すこ}し{運|うん}{動|どう}したほうがいいですよ。'
        },
        {
          prompt: {
            vi: 'Anh đang sốt nên hôm nay đừng cố quá sức thì hơn.',
            en: "You have a fever, so you shouldn't push yourself too hard today."
          },
          ja: '{熱|ねつ}がありますから、{今日|きょう}は{無|む}{理|り}をしないほうがいいですよ。'
        },
        {
          prompt: {
            vi: 'Khi bị bỏng thì nên làm mát bằng nước.',
            en: 'When you get burned, you should cool the burn with water.'
          },
          ja: 'やけどをしたときは、{水|みず}で{冷|ひ}やしたほうがいいです。'
        },
        {
          prompt: {
            vi: 'Bên ngoài lạnh nên anh mặc áo khoác vào thì hơn.',
            en: "It's cold outside, so you should wear a coat."
          },
          ja: '{外|そと}は{寒|さむ}いですから、コートを{着|き}たほうがいいですよ。'
        },
        {
          prompt: {
            vi: 'Anh bị ho kéo dài nên đi bệnh viện thì hơn.',
            en: "Your cough isn't going away, so you should go to the hospital. (use 続く)"
          },
          ja: 'せきが{続|つづ}いていますから、{病|びょう}{院|いん}へ{行|い}ったほうがいいですよ。'
        }
      ]
    },
    {
      pattern: 'Plain form + でしょう',
      items: [
        {
          prompt: {
            vi: 'Ngày mai chắc trời sẽ nắng.',
            en: 'It will probably be sunny tomorrow.'
          },
          ja: 'あしたは{晴|は}れるでしょう。'
        },
        {
          prompt: {
            vi: 'Từ chiều chắc trời sẽ nhiều mây.',
            en: 'It will probably be cloudy from the afternoon on.'
          },
          ja: '{午|ご}{後|ご}から{曇|くも}るでしょう。'
        },
        {
          prompt: {
            vi: 'Đội của anh Miller mạnh, nên chắc chắn sẽ thắng.',
            en: "Mr. Miller's team is strong, so they will surely win."
          },
          ja: 'ミラーさんのチームは{強|つよ}いですから、きっと{勝|か}つでしょう。'
        },
        {
          prompt: {
            vi: 'Đường đông thế này thì chắc sẽ đến họp muộn.',
            en: "With the roads this crowded, we'll probably be late for the meeting."
          },
          ja: '{道|みち}がこんなに{込|こ}んでいますから、{会|かい}{議|ぎ}に{遅|おく}れるでしょう。'
        },
        {
          prompt: {
            vi: 'Anh ấy đã học rất chăm nên chắc chắn sẽ đỗ.',
            en: 'He studied hard, so he will surely pass.'
          },
          ja: '{彼|かれ}はよく{勉|べん}{強|きょう}しましたから、きっと{合|ごう}{格|かく}するでしょう。'
        },
        {
          prompt: {
            vi: 'Nghe thấy tiếng ti vi từ trong phòng nên chắc anh Miller đang ở nhà.',
            en: 'I can hear the TV from the room, so Mr. Miller is probably at home.'
          },
          ja: '{部|へ}{屋|や}からテレビの{音|おと}が{聞|き}こえますから、ミラーさんは{家|うち}にいるでしょう。'
        }
      ]
    },
    {
      pattern: 'Plain form + かもしれません',
      items: [
        {
          prompt: {
            vi: 'Đang kỳ nghỉ dài nên có thể đường sẽ đông.',
            en: "It's a long holiday weekend, so the roads might be crowded."
          },
          ja: '{連|れん}{休|きゅう}ですから、{道|みち}が{込|こ}むかもしれません。'
        },
        {
          prompt: {
            vi: 'Chủ nhật có thể đường vắng.',
            en: 'The roads might be empty on Sunday.'
          },
          ja: '{日|にち}{曜|よう}{日|び}は{道|みち}がすいているかもしれません。'
        },
        {
          prompt: {
            vi: 'Tiếng động cơ nghe lạ lạ. Có thể bị hỏng rồi.',
            en: 'The engine sounds strange. It might be broken.'
          },
          ja: 'エンジンの{音|おと}がおかしいです。{故|こ}{障|しょう}かもしれません。'
        },
        {
          prompt: {
            vi: 'Có thể bị bỏng nên anh cẩn thận nhé.',
            en: 'You might burn yourself, so please be careful.'
          },
          ja: 'やけどをするかもしれませんから、{気|き}をつけてください。'
        },
        {
          prompt: {
            vi: 'Sốt cao quá nhỉ. Có thể là cúm.',
            en: "Your fever is high, isn't it? It might be the flu."
          },
          ja: '{熱|ねつ}が{高|たか}いですね。インフルエンザかもしれません。'
        },
        {
          prompt: {
            vi: 'Tôi đã mua vé số. Biết đâu lại trúng.',
            en: 'I bought a lottery ticket. I might win.'
          },
          ja: '{宝|たから}くじを{買|か}いました。{当|あ}たるかもしれません。'
        },
        {
          prompt: {
            vi: 'Căng thẳng nhiều thì có thể sinh bệnh.',
            en: 'If you have a lot of stress, you might get sick.'
          },
          ja: 'ストレスが{多|おお}いと、{病|びょう}{気|き}になるかもしれません。'
        }
      ]
    },
    {
      pattern: 'V-ます + ましょう',
      items: [
        {
          prompt: {
            vi: 'Tối nhỉ. Để tôi bật đèn cho.',
            en: "It's dark, isn't it? I'll turn on the light for you."
          },
          ja: '{暗|くら}いですね。{私|わたし}が{電|でん}{気|き}をつけましょう。'
        },
        {
          prompt: {
            vi: 'Nóng nhỉ. Để tôi mở cửa sổ cho.',
            en: "It's hot, isn't it? I'll open the window for you."
          },
          ja: '{暑|あつ}いですね。{私|わたし}が{窓|まど}を{開|あ}けましょう。'
        },
        {
          prompt: {
            vi: 'Hành lý nặng nhỉ. Để tôi xách cho.',
            en: "Your luggage is heavy, isn't it? I'll carry it for you."
          },
          ja: '{荷|に}{物|もつ}が{重|おも}いですね。{私|わたし}が{持|も}ちましょう。'
        },
        {
          prompt: {
            vi: 'Tài liệu này để tôi photocopy cho.',
            en: "I'll copy these materials for you."
          },
          ja: 'この{資|し}{料|りょう}は{私|わたし}がコピーしましょう。'
        },
        {
          prompt: {
            vi: 'Vậy để tôi liên lạc với anh Tanaka cho.',
            en: "Then I'll contact Mr. Tanaka for you."
          },
          ja: 'じゃ、{私|わたし}が{田|た}{中|なか}さんに{連|れん}{絡|らく}しましょう。'
        }
      ]
    },
    {
      pattern: 'Quantifier + で',
      items: [
        {
          prompt: {
            vi: '20 phút có đi đến ga được không?',
            en: 'Can we get to the station in 20 minutes?'
          },
          ja: '{駅|えき}まで{２０分|にじゅっぷん}で{行|い}けますか？'
        },
        {
          prompt: {
            vi: 'Ở quán này, 500 yên là ăn được bữa trưa.',
            en: 'At this restaurant, you can have lunch for 500 yen.'
          },
          ja: 'この{店|みせ}では{５００|ごひゃく}{円|えん}で{昼|ひる}ごはんが{食|た}べられます。'
        },
        {
          prompt: {
            vi: 'Tôi đã đọc quyển sách này trong ba ngày.',
            en: 'I read this book in three days.'
          },
          ja: 'この{本|ほん}を{３日|みっか}で{読|よ}みました。'
        },
        {
          prompt: {
            vi: 'Công việc này một tuần là xong.',
            en: 'This work will be done in a week.'
          },
          ja: 'この{仕|し}{事|ごと}は{１週|いっしゅう}{間|かん}で{終|お}わります。'
        },
        {
          prompt: {
            vi: 'Cuộc họp hôm qua 30 phút là xong.',
            en: "Yesterday's meeting was over in 30 minutes."
          },
          ja: 'きのうの{会|かい}{議|ぎ}は{３０分|さんじゅっぷん}で{終|お}わりました。'
        }
      ]
    },
    {
      pattern: 'なにか + Adj + こと',
      items: [
        {
          prompt: {
            vi: 'Hôm qua có chuyện gì thú vị không?',
            en: 'Did anything interesting happen yesterday?'
          },
          ja: 'きのう、{何|なに}かおもしろいことがありましたか？'
        },
        {
          prompt: {
            vi: 'Nếu có điều gì lo lắng thì cứ nói nhé.',
            en: 'If anything is worrying you, please tell me.'
          },
          ja: '{何|なに}か{心|しん}{配|ぱい}なことがあったら、{言|い}ってください。'
        },
        {
          prompt: {
            vi: 'Cuối tuần tôi muốn làm gì đó vui vui.',
            en: 'I want to do something fun on the weekend.'
          },
          ja: '{週|しゅう}{末|まつ}は{何|なに}か{楽|たの}しいことをしたいです。'
        },
        {
          prompt: {
            vi: 'Lạnh nhỉ. Tôi muốn uống gì đó ấm.',
            en: "It's cold, isn't it? I want to drink something warm."
          },
          ja: '{寒|さむ}いですね。{何|なに}か{温|あたた}かいものが{飲|の}みたいです。'
        },
        {
          prompt: {
            vi: 'Trước tiên mình bắt đầu từ việc gì đó đơn giản nhé.',
            en: "Let's start with something easy first."
          },
          ja: 'まず{何|なに}か{簡|かん}{単|たん}なことから{始|はじ}めましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Vậy thì không ổn rồi. (thông cảm khi nghe người khác bị ốm)',
        en: "That's too bad. (showing sympathy when you hear someone is sick)"
      },
      ja: 'それはいけませんね。'
    }
  ]
};
