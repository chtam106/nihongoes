import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson32SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-た / V-ない + ほうが いいです',
      items: [
        {
          prompt: 'Anh nên vận động một chút mỗi ngày.',
          ja: '{毎|まい}{日|にち}{少|すこ}し{運|うん}{動|どう}したほうがいいですよ。'
        },
        {
          prompt: 'Anh đang sốt nên hôm nay đừng cố quá sức thì hơn.',
          ja: '{熱|ねつ}がありますから、{今日|きょう}は{無|む}{理|り}をしないほうがいいですよ。'
        },
        {
          prompt: 'Khi bị bỏng thì nên làm mát bằng nước.',
          ja: 'やけどをしたときは、{水|みず}で{冷|ひ}やしたほうがいいです。'
        },
        {
          prompt: 'Bên ngoài lạnh nên anh mặc áo khoác vào thì hơn.',
          ja: '{外|そと}は{寒|さむ}いですから、コートを{着|き}たほうがいいですよ。'
        },
        {
          prompt: 'Anh bị ho kéo dài nên đi bệnh viện thì hơn.',
          ja: 'せきが{続|つづ}いていますから、{病|びょう}{院|いん}へ{行|い}ったほうがいいですよ。'
        }
      ]
    },
    {
      pattern: 'Plain form + でしょう',
      items: [
        {
          prompt: 'Ngày mai chắc trời sẽ nắng.',
          ja: 'あしたは{晴|は}れるでしょう。'
        },
        {
          prompt: 'Từ chiều chắc trời sẽ nhiều mây.',
          ja: '{午|ご}{後|ご}から{曇|くも}るでしょう。'
        },
        {
          prompt: 'Đội của anh Miller mạnh, nên chắc chắn sẽ thắng.',
          ja: 'ミラーさんのチームは{強|つよ}いですから、きっと{勝|か}つでしょう。'
        },
        {
          prompt: 'Đường đông thế này thì chắc sẽ đến họp muộn.',
          ja: '{道|みち}がこんなに{込|こ}んでいますから、{会|かい}{議|ぎ}に{遅|おく}れるでしょう。'
        },
        {
          prompt: 'Anh ấy đã học rất chăm nên chắc chắn sẽ đỗ.',
          ja: '{彼|かれ}はよく{勉|べん}{強|きょう}しましたから、きっと{合|ごう}{格|かく}するでしょう。'
        },
        {
          prompt: 'Nghe thấy tiếng ti vi từ trong phòng nên chắc anh Miller đang ở nhà.',
          ja: '{部|へ}{屋|や}からテレビの{音|おと}が{聞|き}こえますから、ミラーさんは{家|うち}にいるでしょう。'
        }
      ]
    },
    {
      pattern: 'Plain form + かもしれません',
      items: [
        {
          prompt: 'Đang kỳ nghỉ dài nên có thể đường sẽ đông.',
          ja: '{連|れん}{休|きゅう}ですから、{道|みち}が{込|こ}むかもしれません。'
        },
        {
          prompt: 'Chủ nhật có thể đường vắng.',
          ja: '{日|にち}{曜|よう}{日|び}は{道|みち}がすいているかもしれません。'
        },
        {
          prompt: 'Tiếng động cơ nghe lạ lạ. Có thể bị hỏng rồi.',
          ja: 'エンジンの{音|おと}がおかしいです。{故|こ}{障|しょう}かもしれません。'
        },
        {
          prompt: 'Có thể bị bỏng nên anh cẩn thận nhé.',
          ja: 'やけどをするかもしれませんから、{気|き}をつけてください。'
        },
        {
          prompt: 'Sốt cao quá nhỉ. Có thể là cúm.',
          ja: '{熱|ねつ}が{高|たか}いですね。インフルエンザかもしれません。'
        },
        {
          prompt: 'Tôi đã mua vé số. Biết đâu lại trúng.',
          ja: '{宝|たから}くじを{買|か}いました。{当|あ}たるかもしれません。'
        },
        {
          prompt: 'Căng thẳng nhiều thì có thể sinh bệnh.',
          ja: 'ストレスが{多|おお}いと、{病|びょう}{気|き}になるかもしれません。'
        }
      ]
    },
    {
      pattern: 'V-ます + ましょう',
      items: [
        {
          prompt: 'Tối nhỉ. Để tôi bật đèn cho.',
          ja: '{暗|くら}いですね。{私|わたし}が{電|でん}{気|き}をつけましょう。'
        },
        {
          prompt: 'Nóng nhỉ. Để tôi mở cửa sổ cho.',
          ja: '{暑|あつ}いですね。{私|わたし}が{窓|まど}を{開|あ}けましょう。'
        },
        {
          prompt: 'Hành lý nặng nhỉ. Để tôi xách cho.',
          ja: '{荷|に}{物|もつ}が{重|おも}いですね。{私|わたし}が{持|も}ちましょう。'
        },
        {
          prompt: 'Tài liệu này để tôi photocopy cho.',
          ja: 'この{資|し}{料|りょう}は{私|わたし}がコピーしましょう。'
        },
        {
          prompt: 'Vậy để tôi liên lạc với anh Tanaka cho.',
          ja: 'じゃ、{私|わたし}が{田|た}{中|なか}さんに{連|れん}{絡|らく}しましょう。'
        }
      ]
    },
    {
      pattern: 'Quantifier + で',
      items: [
        {
          prompt: '20 phút có đi đến ga được không?',
          ja: '{駅|えき}まで{20分|にじゅっぷん}で{行|い}けますか？'
        },
        {
          prompt: 'Ở quán này, 500 yên là ăn được bữa trưa.',
          ja: 'この{店|みせ}では{500|ごひゃく}{円|えん}で{昼|ひる}ごはんが{食|た}べられます。'
        },
        {
          prompt: 'Tôi đã đọc quyển sách này trong ba ngày.',
          ja: 'この{本|ほん}を{3日|みっか}で{読|よ}みました。'
        },
        {
          prompt: 'Công việc này một tuần là xong.',
          ja: 'この{仕|し}{事|ごと}は{1週|いっしゅう}{間|かん}で{終|お}わります。'
        },
        {
          prompt: 'Cuộc họp hôm qua 30 phút là xong.',
          ja: 'きのうの{会|かい}{議|ぎ}は{30分|さんじゅっぷん}で{終|お}わりました。'
        }
      ]
    },
    {
      pattern: 'なにか + Adj + こと',
      items: [
        {
          prompt: 'Hôm qua có chuyện gì thú vị không?',
          ja: 'きのう、{何|なに}かおもしろいことがありましたか？'
        },
        {
          prompt: 'Nếu có điều gì lo lắng thì cứ nói nhé.',
          ja: '{何|なに}か{心|しん}{配|ぱい}なことがあったら、{言|い}ってください。'
        },
        {
          prompt: 'Cuối tuần tôi muốn làm gì đó vui vui.',
          ja: '{週|しゅう}{末|まつ}は{何|なに}か{楽|たの}しいことをしたいです。'
        },
        {
          prompt: 'Lạnh nhỉ. Tôi muốn uống gì đó ấm.',
          ja: '{寒|さむ}いですね。{何|なに}か{温|あたた}かいものが{飲|の}みたいです。'
        },
        {
          prompt: 'Trước tiên mình bắt đầu từ việc gì đó đơn giản nhé.',
          ja: 'まず{何|なに}か{簡|かん}{単|たん}なことから{始|はじ}めましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Vậy thì không ổn rồi. (thông cảm khi nghe người khác bị ốm)',
      ja: 'それはいけませんね。'
    }
  ]
};
