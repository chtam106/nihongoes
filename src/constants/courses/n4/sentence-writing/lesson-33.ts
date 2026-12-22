import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson33SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'Imperative / Prohibitive',
      items: [
        {
          prompt: { en: 'Fire! Get out, quick!', vi: 'Cháy rồi! Chạy mau!' },
          ja: '{火|か}{事|じ}だ！{早|はや}く {逃|に}げろ！'
        },
        {
          prompt: {
            en: 'Do not make noise inside the hospital.',
            vi: 'Không được làm ồn trong bệnh viện.'
          },
          ja: '{病|びょう}{院|いん}の {中|なか}で {騒|さわ}ぐな。'
        },
        {
          prompt: { en: 'Come on! Run faster!', vi: 'Cố lên! Chạy nhanh nữa lên!' },
          ja: 'がんばれ！もっと {速|はや}く {走|はし}れ！'
        },
        {
          prompt: { en: 'Look out! Stop!', vi: 'Nguy hiểm! Dừng lại!' },
          ja: '{危|あぶ}ない！{止|と}まれ！'
        },
        {
          prompt: {
            en: 'The game is not over yet. Do not give up!',
            vi: 'Trận đấu vẫn chưa kết thúc. Đừng bỏ cuộc!'
          },
          ja: '{試|し}{合|あい}は まだ {終|お}わって いない。あきらめるな！'
        }
      ]
    },
    {
      pattern: 'V-ます なさい',
      items: [
        {
          prompt: {
            en: 'Watch out for cars when you cross the road.',
            vi: 'Khi qua đường phải chú ý xe cộ.'
          },
          ja: '{道|みち}を {渡|わた}る ときは、{車|くるま}に {注|ちゅう}{意|い}しなさい。'
        },
        {
          prompt: {
            en: 'Class is starting. Go back to your seat quickly.',
            vi: 'Sắp vào học rồi. Mau về chỗ ngồi đi.'
          },
          ja: '{授|じゅ}{業|ぎょう}が {始|はじ}まりますよ。{早|はや}く {席|せき}に {戻|もど}りなさい。'
        },
        {
          prompt: {
            en: "It is already ten o'clock. Go to bed now.",
            vi: '10 giờ rồi đấy. Mau đi ngủ đi.'
          },
          ja: 'もう 10{時|じ}ですよ。{早|はや}く {寝|ね}なさい。'
        },
        {
          prompt: {
            en: 'Do your homework before you play.',
            vi: 'Làm bài tập trước rồi hãy đi chơi.'
          },
          ja: '{遊|あそ}ぶ {前|まえ}に {宿|しゅく}{題|だい}を しなさい。'
        },
        {
          prompt: {
            en: 'Do not fight. Get along with each other.',
            vi: 'Đừng cãi nhau, hãy chơi hòa thuận với nhau.'
          },
          ja: 'けんかしないで、{仲|なか}よく しなさい。'
        }
      ]
    },
    {
      pattern: 'X は Y と {書|か}いて あります / Y と {読|よ}みます',

      items: [
        {
          prompt: {
            en: 'It says "no entry" at the entrance.',
            vi: 'Ở lối vào có viết "cấm vào".'
          },
          ja: '{入|いり}{口|ぐち}に「{立|たち}{入|いり}{禁|きん}{止|し}」と {書|か}いて あります。'
        },
        {
          prompt: { en: '出口 is read "deguchi".', vi: 'Chữ 出口 đọc là "deguchi".' },
          ja: '「{出|で}{口|ぐち}」は「でぐち」と {読|よ}みます。'
        },
        {
          prompt: {
            en: 'It says "use prohibited" on the machine.',
            vi: 'Trên máy có viết "cấm sử dụng".'
          },
          ja: '{機|き}{械|かい}に「{使|し}{用|よう}{禁|きん}{止|し}」と {書|か}いて あります。'
        },
        {
          prompt: {
            en: 'It says "slow down" on the road.',
            vi: 'Trên đường có viết "đi chậm".'
          },
          ja: '{道|みち}に「{徐|じょ}{行|こう}」と {書|か}いて あります。'
        },
        {
          prompt: { en: '非常口 is read "hijōguchi".', vi: 'Chữ 非常口 đọc là "hijōguchi".' },
          ja: '「{非|ひ}{常|じょう}{口|ぐち}」は「ひじょうぐち」と {読|よ}みます。'
        }
      ]
    },
    {
      pattern: 'X は Y という {意|い}{味|み}です',

      items: [
        {
          prompt: {
            en: '"Free of charge" means you do not pay.',
            vi: '"Mien phi" nghĩa là không trả tiền.'
          },
          ja: '「{無|む}{料|りょう}」は お{金|かね}が いらない という {意|い}{味|み}です。'
        },
        {
          prompt: {
            en: 'What does this mark mean? ...It means "discount".',
            vi: 'Ký hiệu này nghĩa là gì? ...Nghĩa là "giảm giá".'
          },
          ja: 'この マークは どういう {意|い}{味|み}ですか。……「{割|わり}{引|びき}」という {意|い}{味|み}です。'
        },
        {
          prompt: {
            en: '使用中 means someone is using it right now.',
            vi: '"使用中" nghĩa là đang có người sử dụng.'
          },
          ja: '「{使|し}{用|よう}{中|ちゅう}」は {今|いま} だれかが {使|つか}っている という {意|い}{味|み}です。'
        },
        {
          prompt: {
            en: '"Now recruiting" means they want new people.',
            vi: '"Dang tuyen" nghĩa là đang tìm người.'
          },
          ja: '「{募|ぼ}{集|しゅう}{中|ちゅう}」は {人|ひと}が ほしい という {意|い}{味|み}です。'
        },
        {
          prompt: {
            en: '"All you can drink" means you may drink a lot.',
            vi: '"Uong thoai mai" nghĩa là uống nhiều được.'
          },
          ja: '「{飲|の}み{放|ほう}{題|だい}」は いくらでも {飲|の}める という {意|い}{味|み}です。'
        }
      ]
    },
    {
      pattern: 'Plain form + と {言|い}っていました',

      items: [
        {
          prompt: {
            en: 'The police officer said parking is not allowed here.',
            vi: 'Cảnh sát nói ở đây cấm đỗ xe.'
          },
          ja: '{警|けい}{察|さつ}の {人|ひと}が、ここは {駐|ちゅう}{車|しゃ}{禁|きん}{止|し}だと {言|い}っていました。'
        },
        {
          prompt: {
            en: 'The staff member said the ceremony would start in about ten minutes.',
            vi: 'Người phụ trách nói buổi lễ khoảng 10 phút nữa sẽ bắt đầu.'
          },
          ja: '{係|かかり}の {人|ひと}が、{式|しき}は 10{分|ぷん}ほどで {始|はじ}まると {言|い}っていました。'
        },
        {
          prompt: {
            en: 'The teacher said the report is due Friday.',
            vi: 'Thầy giáo nói hạn nộp báo cáo là thứ Sáu.'
          },
          ja: '{先|せん}{生|せい}が、レポートの {締|し}め{切|き}りは {金|きん}{曜|よう}{日|び}だと {言|い}っていました。'
        },
        {
          prompt: {
            en: 'He said it is dangerous, so do not enter.',
            vi: 'Anh ấy nói nguy hiểm nên đừng vào.'
          },
          ja: '{危|き}{険|けん}だから {入|はい}るなと {言|い}っていました。'
        },
        {
          prompt: {
            en: 'The train has stopped because of an accident, but they said it would move in 20 minutes.',
            vi: 'Tàu đang dừng vì tai nạn, nhưng họ nói 20 phút nữa sẽ chạy.'
          },
          ja: '{事|じ}{故|こ}で {電|でん}{車|しゃ}が {止|と}まっていますが、あと 20{分|ぷん}で {動|うご}くと {言|い}っていました。'
        }
      ]
    },
    {
      pattern: 'Plain form + と {伝|つた}えていただけませんか',

      items: [
        {
          prompt: {
            en: 'Could you tell Mr. Tanaka the meeting starts at three?',
            vi: 'Anh nhắn giúp anh Tanaka là cuộc họp bắt đầu từ 3 giờ được không?'
          },
          ja: '{田|た}{中|なか}さんに、{会|かい}{議|ぎ}は 3{時|じ}からだと {伝|つた}えていただけませんか。'
        },
        {
          prompt: {
            en: 'Could you tell the manager I will be a little late today?',
            vi: 'Anh nhắn giúp trưởng phòng là hôm nay tôi đến muộn một chút được không?'
          },
          ja: '{部|ぶ}{長|ちょう}に、{今|きょ}{日|う}は {少|すこ}し {遅|おく}れると {伝|つた}えていただけませんか。'
        },
        {
          prompt: {
            en: 'Could you tell the customers that parking is free?',
            vi: 'Anh báo giúp khách là bãi đỗ xe miễn phí được không?'
          },
          ja: 'お{客|きゃく}{様|さま}に、{駐|ちゅう}{車|しゃ}{場|じょう}は {無|む}{料|りょう}だと {伝|つた}えていただけませんか。'
        },
        {
          prompt: {
            en: 'Could you ask Mr. Yamada to call me back later?',
            vi: 'Anh nhắn giúp anh Yamada lát nữa gọi lại cho tôi được không?'
          },
          ja: '{山|やま}{田|だ}さんに、{後|あと}で {電|でん}{話|わ}を くださいと {伝|つた}えていただけませんか。'
        },
        {
          prompt: {
            en: 'Could you tell the children they must not swim in the river?',
            vi: 'Anh dặn giúp bọn trẻ là không được bơi ở sông nhé.'
          },
          ja: '{子|こ}どもたちに、{川|かわ}で {泳|およ}いでは いけないと {伝|つた}えていただけませんか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'I cannot go on. I cannot run anymore.',
        vi: 'Không được nữa. Tôi không chạy thêm được.'
      },
      ja: 'もう だめです。{走|はし}れません。'
    },
    {
      prompt: { en: 'Hang in there! Do your best!', vi: 'Cố lên!' },
      ja: '{頑|がん}{張|ば}れ。'
    }
  ]
};
