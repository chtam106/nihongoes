import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson22SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Plain form ＋ N',
      items: [
        {
          prompt: {
            en: 'This is a coat I often wear in winter.',
            vi: 'Đây là áo khoác tôi hay mặc mùa đông.'
          },
          ja: 'これは {冬|ふゆ}に よく {着|き}る コートです。'
        },
        {
          prompt: {
            en: 'This is an apartment with high rent.',
            vi: 'Đây là căn hộ tiền thuê cao.'
          },
          ja: 'これは {家|や}{賃|ちん}が {高|たか}い アパートです。'
        },
        {
          prompt: {
            en: 'This is the kitchen where I cook every day.',
            vi: 'Đây là căn bếp nơi tôi nấu ăn mỗi ngày.'
          },
          ja: 'ここは {私|わたし}が {毎|まい}{日|にち} {料|りょう}{理|り}を {作|つく}る {台|だい}{所|どころ}です。'
        },
        {
          prompt: { en: 'This is a cake my mother made.', vi: 'Đây là cái bánh mẹ tôi làm.' },
          ja: 'これは {母|はは}が {作|つく}った ケーキです。'
        },
        {
          prompt: {
            en: 'I am looking for an apartment near the station.',
            vi: 'Tôi đang tìm căn hộ gần ga.'
          },
          ja: '{駅|えき}に {近|ちか}い アパートを {探|さが}しています。'
        },
        {
          prompt: {
            en: 'The futon I bought yesterday is very light.',
            vi: 'Bộ chăn nệm tôi mua hôm qua rất nhẹ.'
          },
          ja: 'きのう {買|か}った {布|ふ}{団|とん}は とても {軽|かる}いです。'
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      items: [
        {
          prompt: {
            en: 'The person wearing black glasses is Alex.',
            vi: 'Người đang đeo kính đen là Alex.'
          },
          ja: '{黒|くろ}い {眼|め}{鏡|がね}を かけている {人|ひと}は アレックスさんです。'
        },
        {
          prompt: {
            en: 'The person wearing a hat is Yuki.',
            vi: 'Người đội mũ là Yuki.'
          },
          ja: '{帽|ぼう}{子|し}を かぶっている {人|ひと}は ゆきさんです。'
        },
        {
          prompt: {
            en: 'This is the apartment a friend is renting.',
            vi: 'Đây là căn hộ bạn tôi đang thuê.'
          },
          ja: 'こちらは {友|とも}{達|だち}が {借|か}りて いる アパートです。'
        },
        {
          prompt: {
            en: 'The person born in Paris is Maria.',
            vi: 'Người sinh ở Paris là Maria.'
          },
          ja: 'パリで {生|う}まれた {人|ひと}は マリアさんです。'
        },
        {
          prompt: {
            en: 'This is the card that says "Congratulations."',
            vi: 'Đây là tấm thiệp viết "Chúc mừng."'
          },
          ja: 'これは 「おめでとうございます」と {書|か}いた カードです。'
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',

      items: [
        {
          prompt: {
            en: 'I have time to buy a suit this afternoon.',
            vi: 'Chiều nay tôi có thời gian mua com lê.'
          },
          ja: '{午|ご}{後|ご} スーツを {買|か}う {時|じ}{間|かん}が あります。'
        },
        {
          prompt: {
            en: 'I made plans to have dinner with Yuki tonight.',
            vi: 'Tôi đã hẹn ăn tối với Yuki tối nay.'
          },
          ja: '{今|こん}{晩|ばん} ゆきさんと {食|しょく}{事|じ}する {約|やく}{束|そく}を しました。'
        },
        {
          prompt: {
            en: 'I have to go to the bank this afternoon.',
            vi: 'Chiều nay tôi có việc phải đi đến ngân hàng.'
          },
          ja: '{午|ご}{後|ご}は {銀|ぎん}{行|こう}へ {行|い}く {用|よう}{事|じ}が あります。'
        },
        {
          prompt: {
            en: 'This morning I had no time to eat breakfast.',
            vi: 'Sáng nay tôi không có thời gian ăn sáng.'
          },
          ja: 'けさは {朝|あさ}ごはんを {食|た}べる {時|じ}{間|かん}が ありませんでした。'
        },
        {
          prompt: {
            en: 'On Saturday I have plans to see a movie with a friend.',
            vi: 'Thứ Bảy tôi có hẹn đi xem phim với bạn bè.'
          },
          ja: '{土|ど}{曜|よう}{日|び}は {友|とも}{達|だち}と {映|えい}{画|が}を {見|み}る {約|やく}{束|そく}が あります。'
        }
      ]
    },
    {
      pattern: 'N を {着|き}ます／はきます／かぶります／かけます',

      items: [
        {
          prompt: {
            en: 'At a party I wear a suit.',
            vi: 'Ở tiệc tôi mặc com lê.'
          },
          ja: 'パーティーの とき スーツを {着|き}ます。'
        },
        {
          prompt: {
            en: 'I put on my new shoes and went out.',
            vi: 'Tôi đi đôi giày mới rồi ra ngoài.'
          },
          ja: '{新|あたら}しい {靴|くつ}を はいて {出|で}かけました。'
        },
        {
          prompt: { en: 'On Sunday I wear a hat.', vi: 'Chủ nhật tôi đội mũ.' },
          ja: '{日|にち}{曜|よう}{日|び}は {帽|ぼう}{子|し}を かぶります。'
        },
        {
          prompt: { en: 'I wear glasses every day.', vi: 'Tôi đeo kính mỗi ngày.' },
          ja: '{毎|まい}{日|にち} {眼|め}{鏡|がね}を かけます。'
        },
        {
          prompt: { en: 'In winter I wear a sweater.', vi: 'Mùa đông tôi mặc áo len.' },
          ja: '{冬|ふゆ}は セーターを {着|き}ます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Congratulations.', vi: 'Chúc mừng.' },
      ja: 'おめでとうございます。'
    },
    {
      prompt: { en: 'Hmm, what should I do?', vi: 'Ừm, làm sao đây?' },
      ja: 'うーん、どうしよう。'
    }
  ]
};
