import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson6SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N を V',
      items: [
        {
          prompt: {
            vi: 'Tôi không hút thuốc.',
            en: 'I do not smoke cigarettes.'
          },
          ja: '{私|わたし}はたばこを{吸|す}いません。'
        },
        {
          prompt: {
            vi: 'Tôi uống bia. Sau đó tôi ăn cơm.',
            en: 'I drink beer. After that, I eat a meal. (use ごはん)'
          },
          ja: 'ビールを{飲|の}みます。それからごはんを{食|た}べます。'
        }
      ]
    },
    {
      pattern: 'N を します',
      items: [
        {
          prompt: {
            vi: 'Thứ bảy tôi chơi bóng đá. (không dùng に)',
            en: 'I play soccer on Saturday. (without に)'
          },
          ja: '{土|ど}{曜|よう}{日|び}サッカーをします。'
        },
        {
          prompt: {
            vi: 'Tối nay tôi làm bài tập.',
            en: 'I will do my homework tonight.'
          },
          ja: '{今|こん}{晩|ばん}、{宿|しゅく}{題|だい}をします。'
        }
      ]
    },
    {
      pattern: '{何|なに} を しますか',

      items: [
        {
          prompt: {
            vi: 'Hôm qua anh/chị làm gì? ...Tôi chơi quần vợt.',
            en: 'What did you do yesterday? ...I played tennis.'
          },
          ja: 'きのう{何|なに}をしましたか？……テニスをしました。'
        },
        {
          prompt: {
            vi: 'Chủ nhật anh/chị làm gì? ...Không làm gì cả. (không dùng に)',
            en: 'What will you do on Sunday? ...I will not do anything. (without に)'
          },
          ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしますか？……{何|なに}もしません。'
        }
      ]
    },
    {
      pattern: 'なん / なに',
      items: [
        {
          prompt: {
            vi: 'Cái đó là gì?',
            en: 'What is that? (near the listener)'
          },
          ja: 'それは{何|なん}ですか？'
        },
        {
          prompt: {
            vi: 'Anh/Chị mua gì?',
            en: 'What will you buy?'
          },
          ja: '{何|なに}を{買|か}いますか？'
        }
      ]
    },
    {
      pattern: 'N で V',
      items: [
        {
          prompt: {
            vi: 'Tôi mua báo ở ga.',
            en: 'I buy a newspaper at the station.'
          },
          ja: '{駅|えき}で{新|しん}{聞|ぶん}を{買|か}います。'
        },
        {
          prompt: {
            vi: 'Tôi chụp ảnh ở ngoài vườn.',
            en: 'I take photos in the garden.'
          },
          ja: '{庭|にわ}で{写|しゃ}{真|しん}を{撮|と}ります。'
        }
      ]
    },
    {
      pattern: 'V ませんか',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị đi Kyoto cùng tôi không?',
            en: 'Would you like to go to Kyoto together?'
          },
          ja: 'いっしょに{京|きょう}{都|と}へ{行|い}きませんか？'
        },
        {
          prompt: {
            vi: 'Tối nay đi uống với tôi không? ...Xin lỗi, tối nay thì hơi khó...',
            en: 'Would you like to have a drink together tonight? ...Sorry, tonight is a little...'
          },
          ja: '{今|こん}{晩|ばん}、いっしょに{飲|の}みませんか？……すみません、{今|こん}{晩|ばん}はちょっと……。'
        }
      ]
    },
    {
      pattern: 'V ましょう',
      items: [
        {
          prompt: {
            vi: '10 giờ gặp nhau ở ga nhé.',
            en: "Let's meet at the station at 10."
          },
          ja: '{１０|じゅう}{時|じ}に{駅|えき}で{会|あ}いましょう。'
        },
        {
          prompt: {
            vi: 'Anh/Chị có muốn cùng xem video không? ...Vâng, mình xem nhé.',
            en: "Would you like to watch a video together? ...Yes, let's watch one."
          },
          ja: 'いっしょにビデオを{見|み}ませんか？……ええ、{見|み}ましょう。'
        }
      ]
    },
    {
      pattern: 'N ですか',
      items: [
        {
          prompt: {
            vi: 'Ngày mai tôi đi ngắm hoa anh đào. (dùng します) ...Ngắm hoa à? Hay quá nhỉ.',
            en: 'I am going cherry blossom viewing tomorrow. (use します) ...Cherry blossom viewing? How nice.'
          },
          ja: 'あしたお{花|はな}{見|み}をします。……お{花|はな}{見|み}ですか。いいですね。'
        },
        {
          prompt: {
            vi: 'Chủ nhật tôi đi cửa hàng bách hóa. ...Cửa hàng bách hóa à? Anh/Chị mua gì? (không dùng に)',
            en: 'I am going to the department store on Sunday. ...The department store? What will you buy? (without に)'
          },
          ja: '{日|にち}{曜|よう}{日|び}デパートへ{行|い}きます。……デパートですか。{何|なに}を{買|か}いますか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Hay đấy. / Hay quá nhỉ. (tán thành lời rủ, hoặc khen điều vừa nghe)',
        en: 'Sounds good. / How nice. (when you like an invitation or something you have just heard)'
      },
      ja: 'いいですね。'
    },
    {
      prompt: {
        vi: 'Tôi hiểu rồi. / Vâng ạ.',
        en: 'I understand. / All right.'
      },
      ja: 'わかりました。'
    },
    {
      prompt: {
        vi: 'Có chuyện gì thế ạ? (đáp lại khi được gọi)',
        en: 'Yes? What is it? (when someone calls you)'
      },
      ja: '{何|なん}ですか？'
    },
    {
      prompt: {
        vi: 'Thế thì hẹn mai gặp lại nhé.',
        en: 'See you tomorrow, then.'
      },
      ja: 'じゃ、またあした。'
    }
  ]
};
