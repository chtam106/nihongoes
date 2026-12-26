import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson22SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain form ＋ N',
      items: [
        {
          prompt: { vi: 'Đây là cái áo khoác anh Miller hay mặc.' },
          ja: 'これはミラーさんがよく{着|き}るコートです。'
        },
        {
          prompt: { vi: 'Tôi thích người tốt bụng.' },
          ja: '{親|しん}{切|せつ}な{人|ひと}が{好|す}きです。'
        },
        {
          prompt: { vi: 'Cuốn sách anh Miller đang đọc rất khó.' },
          ja: 'ミラーさんが{読|よ}んでいる{本|ほん}はとても{難|むずか}しいです。'
        },
        {
          prompt: { vi: 'Đây là cái bánh mẹ tôi làm.' },
          ja: 'これは{母|はは}が{作|つく}ったケーキです。'
        },
        {
          prompt: { vi: 'Tôi đang tìm căn hộ rộng.' },
          ja: '{広|ひろ}いアパートを{探|さが}しています。'
        },
        {
          prompt: { vi: 'Bộ chăn nệm mua hôm qua rất nhẹ.' },
          ja: 'きのう{買|か}った{布|ふ}{団|とん}はとても{軽|かる}いです。'
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      items: [
        {
          prompt: { vi: 'Người đeo kính đen là anh Alex.' },
          ja: '{黒|くろ}い{眼|め}{鏡|がね}をかけている{人|ひと}はアレックスさんです。'
        },
        {
          prompt: { vi: 'Người đội mũ là Yuki.' },
          ja: '{帽|ぼう}{子|し}をかぶっている{人|ひと}はゆきさんです。'
        },
        {
          prompt: { vi: 'Căn hộ anh trai tôi đang ở thì rộng.' },
          ja: '{兄|あに}が{住|す}んでいるアパートは{広|ひろ}いです。'
        },
        {
          prompt: { vi: 'Người sinh ở Paris là chị Karina.' },
          ja: 'パリで{生|う}まれた{人|ひと}はカリナさんです。'
        },
        {
          prompt: { vi: 'Đây là tấm thiệp anh trai tôi viết.' },
          ja: 'これは{兄|あに}が{書|か}いたカードです。'
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',

      items: [
        {
          prompt: { vi: 'Tôi có thời gian đi mua com lê.' },
          ja: 'スーツを{買|か}いに{行|い}く{時|じ}{間|かん}があります。'
        },
        {
          prompt: { vi: 'Tôi đã hẹn với Yuki đi Kyoto.' },
          ja: 'ゆきさんと{京|きょう}{都|と}へ{行|い}く{約|やく}{束|そく}をしました。'
        },
        {
          prompt: { vi: 'Hôm nay tôi có việc phải ra ngân hàng.' },
          ja: '{今日|きょう}は{銀|ぎん}{行|こう}へ{行|い}く{用|よう}{事|じ}があります。'
        },
        {
          prompt: { vi: 'Tôi không có thời gian ăn sáng.' },
          ja: '{朝|あさ}ごはんを{食|た}べる{時|じ}{間|かん}がありません。'
        },
        {
          prompt: { vi: 'Hôm nay tôi có hẹn xem phim với bạn bè.' },
          ja: '{今日|きょう}は{友|とも}{達|だち}と{映|えい}{画|が}を{見|み}る{約|やく}{束|そく}があります。'
        }
      ]
    },
    {
      pattern: 'N を {着|き}ます／はきます／かぶります／かけます',

      items: [
        {
          prompt: { vi: 'Tôi mặc com lê rồi đi dự tiệc.' },
          ja: 'スーツを{着|き}て、パーティーへ{行|い}きます。'
        },
        {
          prompt: { vi: 'Tôi đi đôi giày mới rồi ra ngoài.' },
          ja: '{新|あたら}しい{靴|くつ}をはいて{出|で}かけます。'
        },
        {
          prompt: { vi: 'Tôi đội mũ rồi đi dạo.' },
          ja: '{帽|ぼう}{子|し}をかぶって{散|さん}{歩|ぽ}します。'
        },
        {
          prompt: { vi: 'Tôi đeo kính mỗi ngày.' },
          ja: '{毎|まい}{日|にち}、{眼|め}{鏡|がね}をかけます。'
        },
        {
          prompt: { vi: 'Anh Miller đang mặc áo len đỏ.' },
          ja: 'ミラーさんは{赤|あか}いセーターを{着|き}ています。'
        },
        {
          prompt: { vi: 'Anh Miller đang đeo cà vạt đen.' },
          ja: 'ミラーさんは{黒|くろ}いネクタイをしています。'
        }
      ]
    },
    {
      pattern: 'V-ましょうか (together)',
      items: [
        {
          prompt: { vi: 'Mình về thôi nhỉ? (dùng そろそろ, ましょうか)' },
          ja: 'そろそろ{帰|かえ}りましょうか？'
        },
        {
          prompt: { vi: 'Mình ngồi ở đây nhé? (dùng ましょうか)' },
          ja: 'ここに{座|すわ}りましょうか？'
        },
        {
          prompt: { vi: 'Mình đi bộ về nhé? (dùng ましょうか)' },
          ja: '{歩|ある}いて{帰|かえ}りましょうか？'
        },
        {
          prompt: { vi: 'Mình ăn trưa nhé? (dùng ましょうか)' },
          ja: '{昼|ひる}ごはんを{食|た}べましょうか？'
        },
        {
          prompt: { vi: 'Mình đi xem phim nhé? (dùng ましょうか)' },
          ja: '{映|えい}{画|が}を{見|み}に{行|い}きましょうか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Chúc mừng.' },
      ja: 'おめでとうございます。'
    },
    {
      prompt: { vi: 'Ừm, làm sao đây?' },
      ja: 'うーん、どうしよう。'
    },
    {
      prompt: { vi: 'Anh đang tìm căn hộ phải không ạ? (nhân viên hỏi khách rất lịch sự)' },
      ja: 'アパートをお{探|さが}しですか？'
    }
  ]
};
