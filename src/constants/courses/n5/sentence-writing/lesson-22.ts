import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson22SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Plain form ＋ N',
      items: [
        {
          prompt: {
            vi: 'Đây là cái áo khoác anh Miller hay mặc.',
            en: 'This is a coat Mr. Miller often wears.'
          },
          ja: 'これはミラーさんがよく{着|き}るコートです。'
        },
        {
          prompt: {
            vi: 'Tôi thích người tốt bụng.',
            en: 'I like kind people.'
          },
          ja: '{親|しん}{切|せつ}な{人|ひと}が{好|す}きです。'
        },
        {
          prompt: {
            vi: 'Cuốn sách anh Miller đang đọc rất khó.',
            en: 'The book Mr. Miller is reading is very difficult.'
          },
          ja: 'ミラーさんが{読|よ}んでいる{本|ほん}はとても{難|むずか}しいです。'
        },
        {
          prompt: {
            vi: 'Đây là cái bánh mẹ tôi làm.',
            en: 'This is a cake my mother made.'
          },
          ja: 'これは{母|はは}が{作|つく}ったケーキです。'
        },
        {
          prompt: {
            vi: 'Tôi đang tìm căn hộ rộng.',
            en: "I'm looking for a big apartment. (use 広い)"
          },
          ja: '{広|ひろ}いアパートを{探|さが}しています。'
        },
        {
          prompt: {
            vi: 'Bộ chăn nệm mua hôm qua rất nhẹ.',
            en: 'The futon I bought yesterday is very light.'
          },
          ja: 'きのう{買|か}った{布|ふ}{団|とん}はとても{軽|かる}いです。'
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      items: [
        {
          prompt: {
            vi: 'Người đeo kính đen là anh Alex.',
            en: 'The person wearing black glasses is Alex.'
          },
          ja: '{黒|くろ}い{眼|め}{鏡|がね}をかけている{人|ひと}はアレックスさんです。'
        },
        {
          prompt: {
            vi: 'Người đội mũ là Yuki.',
            en: 'The person wearing a hat is Yuki.'
          },
          ja: '{帽|ぼう}{子|し}をかぶっている{人|ひと}はゆきさんです。'
        },
        {
          prompt: {
            vi: 'Căn hộ anh trai tôi đang ở thì rộng.',
            en: 'The apartment where my older brother lives is big. (use 広い)'
          },
          ja: '{兄|あに}が{住|す}んでいるアパートは{広|ひろ}いです。'
        },
        {
          prompt: {
            vi: 'Người sinh ở Paris là chị Karina.',
            en: 'The person who was born in Paris is Karina.'
          },
          ja: 'パリで{生|う}まれた{人|ひと}はカリナさんです。'
        },
        {
          prompt: {
            vi: 'Đây là tấm thiệp anh trai tôi viết.',
            en: 'This is a card my older brother wrote.'
          },
          ja: 'これは{兄|あに}が{書|か}いたカードです。'
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',

      items: [
        {
          prompt: {
            vi: 'Tôi có thời gian đi mua com lê.',
            en: 'I have time to go and buy a suit.'
          },
          ja: 'スーツを{買|か}いに{行|い}く{時|じ}{間|かん}があります。'
        },
        {
          prompt: {
            vi: 'Tôi đã hẹn với Yuki đi Kyoto.',
            en: 'I made plans to go to Kyoto with Yuki.'
          },
          ja: 'ゆきさんと{京|きょう}{都|と}へ{行|い}く{約|やく}{束|そく}をしました。'
        },
        {
          prompt: {
            vi: 'Hôm nay tôi có việc phải ra ngân hàng.',
            en: 'I have to go to the bank today. (use 用事)'
          },
          ja: '{今日|きょう}は{銀|ぎん}{行|こう}へ{行|い}く{用|よう}{事|じ}があります。'
        },
        {
          prompt: {
            vi: 'Tôi không có thời gian ăn sáng.',
            en: "I don't have time to eat breakfast."
          },
          ja: '{朝|あさ}ごはんを{食|た}べる{時|じ}{間|かん}がありません。'
        },
        {
          prompt: {
            vi: 'Hôm nay tôi có hẹn xem phim với bạn bè.',
            en: 'I have plans to see a movie with a friend today.'
          },
          ja: '{今日|きょう}は{友|とも}{達|だち}と{映|えい}{画|が}を{見|み}る{約|やく}{束|そく}があります。'
        }
      ]
    },
    {
      pattern: 'N を {着|き}ます／はきます／かぶります／かけます',

      items: [
        {
          prompt: {
            vi: 'Tôi mặc com lê rồi đi dự tiệc.',
            en: "I'll put on a suit and go to a party."
          },
          ja: 'スーツを{着|き}て、パーティーへ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Tôi đi đôi giày mới rồi ra ngoài.',
            en: "I'll put on my new shoes and go out."
          },
          ja: '{新|あたら}しい{靴|くつ}をはいて{出|で}かけます。'
        },
        {
          prompt: {
            vi: 'Tôi đội mũ rồi đi dạo.',
            en: 'I put on a hat and take a walk.'
          },
          ja: '{帽|ぼう}{子|し}をかぶって{散|さん}{歩|ぽ}します。'
        },
        {
          prompt: {
            vi: 'Tôi đeo kính mỗi ngày.',
            en: 'I wear glasses every day.'
          },
          ja: '{毎|まい}{日|にち}、{眼|め}{鏡|がね}をかけます。'
        },
        {
          prompt: {
            vi: 'Anh Miller đang mặc áo len đỏ.',
            en: 'Mr. Miller is wearing a red sweater.'
          },
          ja: 'ミラーさんは{赤|あか}いセーターを{着|き}ています。'
        },
        {
          prompt: {
            vi: 'Anh Miller đang đeo cà vạt đen.',
            en: 'Mr. Miller is wearing a black tie.'
          },
          ja: 'ミラーさんは{黒|くろ}いネクタイをしています。'
        }
      ]
    },
    {
      pattern: 'V-ましょうか (together)',
      items: [
        {
          prompt: {
            vi: 'Mình về thôi nhỉ? (dùng そろそろ, ましょうか)',
            en: 'Shall we head home? (use そろそろ, ましょうか)'
          },
          ja: 'そろそろ{帰|かえ}りましょうか？'
        },
        {
          prompt: {
            vi: 'Mình ngồi ở đây nhé? (dùng ましょうか)',
            en: 'Shall we sit here? (use ましょうか)'
          },
          ja: 'ここに{座|すわ}りましょうか？'
        },
        {
          prompt: {
            vi: 'Mình đi bộ về nhé? (dùng ましょうか)',
            en: 'Shall we walk home? (use ましょうか)'
          },
          ja: '{歩|ある}いて{帰|かえ}りましょうか？'
        },
        {
          prompt: {
            vi: 'Mình ăn trưa nhé? (dùng ましょうか)',
            en: 'Shall we have lunch? (use ましょうか)'
          },
          ja: '{昼|ひる}ごはんを{食|た}べましょうか？'
        },
        {
          prompt: {
            vi: 'Mình đi xem phim nhé? (dùng ましょうか)',
            en: 'Shall we go and see a movie? (use ましょうか)'
          },
          ja: '{映|えい}{画|が}を{見|み}に{行|い}きましょうか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Chúc mừng.',
        en: 'Congratulations.'
      },
      ja: 'おめでとうございます。'
    },
    {
      prompt: {
        vi: 'Ừm, làm sao đây?',
        en: 'Hmm, what should I do?'
      },
      ja: 'うーん、どうしよう。'
    },
    {
      prompt: {
        vi: 'Anh đang tìm căn hộ phải không ạ? (nhân viên hỏi khách rất lịch sự)',
        en: 'Are you looking for an apartment? (staff to a customer, very polite)'
      },
      ja: 'アパートをお{探|さが}しですか？'
    }
  ]
};
