import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson22SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain form ＋ N',
      items: [
        {
          prompt: { vi: 'Đây là cái áo khoác tôi hay mặc vào mùa đông.' },
          ja: 'これは {冬|ふゆ}に よく {着|き}る コートです。'
        },
        {
          prompt: { vi: 'Đây là căn hộ có tiền thuê cao.' },
          ja: 'これは {家|や}{賃|ちん}が {高|たか}い アパートです。'
        },
        {
          prompt: { vi: 'Đây là căn phòng tôi đọc sách mỗi ngày.' },
          ja: 'ここは {私|わたし}が {毎|まい}{日|にち} {本|ほん}を {読|よ}む {部|へ}{屋|や}です。'
        },
        {
          prompt: { vi: 'Đây là cái bánh mẹ tôi làm.' },
          ja: 'これは {母|はは}が {作|つく}った ケーキです。'
        },
        {
          prompt: { vi: 'Tôi đang tìm căn hộ gần ga.' },
          ja: '{駅|えき}に {近|ちか}い アパートを {探|さが}しています。'
        },
        {
          prompt: { vi: 'Bộ chăn nệm tôi mua hôm qua rất nhẹ.' },
          ja: 'きのう {買|か}った {布|ふ}{団|とん}は とても {軽|かる}いです。'
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      items: [
        {
          prompt: { vi: 'Người đeo kính đen là Alex.' },
          ja: '{黒|くろ}い {眼|め}{鏡|がね}を かけている {人|ひと}は アレックスさんです。'
        },
        {
          prompt: { vi: 'Người đội mũ là Yuki.' },
          ja: '{帽|ぼう}{子|し}を かぶっている {人|ひと}は ゆきさんです。'
        },
        {
          prompt: { vi: 'Đây là căn hộ bạn tôi đang thuê.' },
          ja: 'こちらは {友|とも}{達|だち}が {借|か}りて いる アパートです。'
        },
        {
          prompt: { vi: 'Người sinh ở Paris là Maria.' },
          ja: 'パリで {生|う}まれた {人|ひと}は マリアさんです。'
        },
        {
          prompt: { vi: 'Đây là tấm thiệp anh trai tôi viết.' },
          ja: 'これは {兄|あに}が {書|か}いた カードです。'
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',

      items: [
        {
          prompt: { vi: 'Chiều nay tôi có thời gian đi mua com lê.' },
          ja: '{午|ご}{後|ご} スーツを {買|か}いに {行|い}く {時|じ}{間|かん}が あります。'
        },
        {
          prompt: { vi: 'Tôi đã hẹn tối nay đi ăn với Yuki.' },
          ja: '{今|こん}{晩|ばん} ゆきさんと {食|しょく}{事|じ}する {約|やく}{束|そく}を しました。'
        },
        {
          prompt: { vi: 'Chiều nay tôi có việc phải ra ngân hàng.' },
          ja: '{午|ご}{後|ご}は {銀|ぎん}{行|こう}へ {行|い}く {用|よう}{事|じ}が あります。'
        },
        {
          prompt: { vi: 'Sáng nay tôi không có thời gian ăn sáng.' },
          ja: 'けさは {朝|あさ}ごはんを {食|た}べる {時|じ}{間|かん}が ありませんでした。'
        },
        {
          prompt: { vi: 'Thứ Bảy tôi có hẹn đi xem phim với bạn bè.' },
          ja: '{土|ど}{曜|よう}{日|び}は {友|とも}{達|だち}と {映|えい}{画|が}を {見|み}る {約|やく}{束|そく}が あります。'
        }
      ]
    },
    {
      pattern: 'N を {着|き}ます／はきます／かぶります／かけます',

      items: [
        {
          prompt: { vi: 'Ở bữa tiệc tôi mặc com lê.' },
          ja: 'パーティーでは スーツを {着|き}ます。'
        },
        {
          prompt: { vi: 'Tôi đi đôi giày mới rồi ra ngoài.' },
          ja: '{新|あたら}しい {靴|くつ}を はいて {出|で}かけました。'
        },
        {
          prompt: { vi: 'Chủ nhật tôi đội mũ.' },
          ja: '{日|にち}{曜|よう}{日|び}は {帽|ぼう}{子|し}を かぶります。'
        },
        {
          prompt: { vi: 'Tôi đeo kính mỗi ngày.' },
          ja: '{毎|まい}{日|にち} {眼|め}{鏡|がね}を かけます。'
        },
        {
          prompt: { vi: 'Mùa đông tôi mặc áo len.' },
          ja: '{冬|ふゆ}は セーターを {着|き}ます。'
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
    }
  ]
};
