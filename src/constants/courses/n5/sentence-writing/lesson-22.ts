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
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      items: [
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
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ {時|じ}{間|かん}／{約|やく}{束|そく}／{用|よう}{事|じ}',

      items: [
        {
          prompt: {
            vi: 'Tôi đã hẹn đi Kyoto với chị Yuki.',
            en: 'I made plans to go to Kyoto with Yuki.'
          },
          ja: 'ユキさんと{京|きょう}{都|と}へ{行|い}く{約|やく}{束|そく}をしました。'
        },
        {
          prompt: {
            vi: 'Tôi không có thời gian ăn sáng.',
            en: "I don't have time to eat breakfast."
          },
          ja: '{朝|あさ}ごはんを{食|た}べる{時|じ}{間|かん}がありません。'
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
        vi: 'Ừm... Tiền thuê nhà là 60.000 yên. (nói khi đang nghĩ, dùng えーと)',
        en: 'Um... The rent is 60,000 yen. (said while thinking, use えーと)'
      },
      ja: 'えーと……。{家|や}{賃|ちん}は{６|ろく}{万|まん}{円|えん}です。'
    },
    {
      prompt: {
        vi: 'Anh/Chị đang tìm căn hộ phải không ạ? (nhân viên hỏi khách rất lịch sự)',
        en: 'Are you looking for an apartment? (staff to a customer, very polite)'
      },
      ja: 'アパートをお{探|さが}しですか？'
    }
  ]
};
