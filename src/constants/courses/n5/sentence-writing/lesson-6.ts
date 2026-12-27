import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson6SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N を V',
      items: [
        {
          prompt: {
            vi: 'Sáng nào tôi cũng ăn bánh mì.',
            en: 'I eat bread every morning.'
          },
          ja: '{毎|まい}{朝|あさ}パンを{食|た}べます。'
        },
        {
          prompt: {
            vi: 'Sáng nào tôi cũng uống cà phê.',
            en: 'I drink coffee every morning.'
          },
          ja: '{毎|まい}{朝|あさ}コーヒーを{飲|の}みます。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi chụp ảnh ở Kyoto.',
            en: 'Yesterday I took photos in Kyoto.'
          },
          ja: 'きのう、{京|きょう}{都|と}で{写|しゃ}{真|しん}を{撮|と}りました。'
        },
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
        },
        {
          prompt: {
            vi: 'Chủ nhật tôi xem video ở nhà. (không dùng に)',
            en: 'I will watch a video at home on Sunday. (without に)'
          },
          ja: '{日|にち}{曜|よう}{日|び}、{家|うち}でビデオを{見|み}ます。'
        },
        {
          prompt: {
            vi: 'Tôi gặp một người bạn lúc 10 giờ.',
            en: 'I am meeting a friend at 10.'
          },
          ja: '{１０|じゅう}{時|じ}に{友|とも}{達|だち}に{会|あ}います。'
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
            vi: 'Buổi sáng tôi chơi quần vợt ở trường. (không dùng に)',
            en: 'I play tennis at school in the morning. (without に)'
          },
          ja: '{朝|あさ}、{学|がっ}{校|こう}でテニスをします。'
        },
        {
          prompt: {
            vi: 'Tối nay tôi làm bài tập.',
            en: 'I will do my homework tonight.'
          },
          ja: '{今|こん}{晩|ばん}、{宿|しゅく}{題|だい}をします。'
        },
        {
          prompt: {
            vi: 'Tôi đi ngắm hoa anh đào.',
            en: 'I go cherry blossom viewing. (use します)'
          },
          ja: 'お{花|はな}{見|み}をします。'
        },
        {
          prompt: {
            vi: 'Chủ nhật tôi đã đi ngắm hoa anh đào với bạn bè. (không dùng に)',
            en: 'I went cherry blossom viewing with a friend on Sunday. (use します, without に)'
          },
          ja: '{日|にち}{曜|よう}{日|び}、{友|とも}{達|だち}とお{花|はな}{見|み}をしました。'
        }
      ]
    },
    {
      pattern: '{何|なに} を しますか',

      items: [
        {
          prompt: {
            vi: 'Thứ hai bạn làm gì? (không dùng に)',
            en: 'What will you do on Monday? (without に)'
          },
          ja: '{月|げつ}{曜|よう}{日|び}、{何|なに}をしますか？'
        },
        {
          prompt: {
            vi: 'Thứ bảy bạn đã làm gì? (không dùng に)',
            en: 'What did you do on Saturday? (without に)'
          },
          ja: '{土|ど}{曜|よう}{日|び}、{何|なに}をしましたか？'
        },
        {
          prompt: {
            vi: 'Hôm qua anh làm gì? ...Tôi chơi quần vợt.',
            en: 'What did you do yesterday? ...I played tennis.'
          },
          ja: 'きのう{何|なに}をしましたか？……テニスをしました。'
        },
        {
          prompt: {
            vi: 'Chủ nhật anh làm gì? ...Không làm gì cả. (không dùng に)',
            en: 'What will you do on Sunday? ...I will not do anything. (without に)'
          },
          ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしますか？……{何|なに}もしません。'
        },
        {
          prompt: {
            vi: 'Ngày mai bạn làm gì?',
            en: 'What will you do tomorrow?'
          },
          ja: 'あした{何|なに}をしますか？'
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
            vi: 'Đó là sách gì?',
            en: 'What kind of book is that? (near the listener)'
          },
          ja: 'それは{何|なん}の{本|ほん}ですか？'
        },
        {
          prompt: {
            vi: 'Bạn đi Tokyo bằng gì?',
            en: 'How are you getting to Tokyo? (ask about the transport)'
          },
          ja: '{何|なん}で{東|とう}{京|きょう}へ{行|い}きますか？'
        },
        {
          prompt: {
            vi: 'Bạn mua gì?',
            en: 'What will you buy?'
          },
          ja: '{何|なに}を{買|か}いますか？'
        },
        {
          prompt: {
            vi: 'Bạn ăn gì?',
            en: 'What will you eat?'
          },
          ja: '{何|なに}を{食|た}べますか？'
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
        },
        {
          prompt: {
            vi: 'Tôi ăn cơm trưa ở trường.',
            en: 'I eat lunch at school.'
          },
          ja: '{学|がっ}{校|こう}で{昼|ひる}ごはんを{食|た}べます。'
        },
        {
          prompt: {
            vi: 'Tôi xem video ở nhà.',
            en: 'I watch videos at home.'
          },
          ja: '{家|うち}でビデオを{見|み}ます。'
        },
        {
          prompt: {
            vi: 'Tôi ăn sáng ở quán.',
            en: 'I eat breakfast at a small restaurant. (use 店)'
          },
          ja: '{店|みせ}で{朝|あさ}ごはんを{食|た}べます。'
        },
        {
          prompt: {
            vi: 'Tôi ăn tối ở nhà.',
            en: 'I eat dinner at home.'
          },
          ja: '{家|うち}で{晩|ばん}ごはんを{食|た}べます。'
        }
      ]
    },
    {
      pattern: 'V ませんか',
      items: [
        {
          prompt: {
            vi: 'Bạn đi Kyoto cùng tôi không?',
            en: 'Would you like to go to Kyoto together?'
          },
          ja: 'いっしょに{京|きょう}{都|と}へ{行|い}きませんか？'
        },
        {
          prompt: {
            vi: 'Bạn có muốn cùng ăn trưa không?',
            en: 'Would you like to have lunch together?'
          },
          ja: 'いっしょに{昼|ひる}ごはんを{食|た}べませんか？'
        },
        {
          prompt: {
            vi: 'Bạn có muốn cùng đi ngắm hoa anh đào không?',
            en: 'Would you like to go cherry blossom viewing together? (use します)'
          },
          ja: 'いっしょにお{花|はな}{見|み}をしませんか？'
        },
        {
          prompt: {
            vi: 'Bạn có muốn cùng chơi quần vợt không?',
            en: 'Would you like to play tennis together?'
          },
          ja: 'いっしょにテニスをしませんか？'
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
            vi: 'Chúng ta nghỉ một chút nhé.',
            en: "Let's rest a little."
          },
          ja: 'ちょっと{休|やす}みましょう。'
        },
        {
          prompt: {
            vi: 'Chúng ta cùng ăn cơm nhé.',
            en: "Let's have a meal together. (use ごはん)"
          },
          ja: 'いっしょにごはんを{食|た}べましょう。'
        },
        {
          prompt: {
            vi: '10 giờ gặp nhau ở ga nhé.',
            en: "Let's meet at the station at 10."
          },
          ja: '{１０|じゅう}{時|じ}に{駅|えき}で{会|あ}いましょう。'
        },
        {
          prompt: {
            vi: 'Bạn có muốn cùng xem video không? ...Vâng, mình xem nhé.',
            en: "Would you like to watch a video together? ...Yes, let's watch one."
          },
          ja: 'いっしょにビデオを{見|み}ませんか？……ええ、{見|み}ましょう。'
        },
        {
          prompt: {
            vi: 'Thế thì mai lại gặp nhau nhé. (dùng またあした, ましょう)',
            en: "Well then, let's meet again tomorrow. (use またあした, ましょう)"
          },
          ja: 'じゃ、またあした{会|あ}いましょう。'
        }
      ]
    },
    {
      pattern: 'N ですか',
      items: [
        {
          prompt: {
            vi: 'Chủ nhật tôi đã đi Kyoto. ...Kyoto à? Hay quá nhỉ. (không dùng に)',
            en: 'I went to Kyoto on Sunday. ...Kyoto? How nice. (without に)'
          },
          ja: '{日|にち}{曜|よう}{日|び}、{京|きょう}{都|と}へ{行|い}きました。……{京|きょう}{都|と}ですか。いいですね。'
        },
        {
          prompt: {
            vi: 'Ngày mai tôi đi ngắm hoa anh đào. ...Ngắm hoa à? Hay quá nhỉ.',
            en: 'I am going cherry blossom viewing tomorrow. (use します) ...Cherry blossom viewing? How nice.'
          },
          ja: 'あしたお{花|はな}{見|み}をします。……お{花|はな}{見|み}ですか。いいですね。'
        },
        {
          prompt: {
            vi: 'Chủ nhật tôi gặp một người bạn ở Osaka. ...Osaka à? (không dùng に sau "chủ nhật")',
            en: 'I am meeting a friend in Osaka on Sunday. ...Osaka? (without に after "Sunday")'
          },
          ja: '{日|にち}{曜|よう}{日|び}、{大|おお}{阪|さか}で{友|とも}{達|だち}に{会|あ}います。……{大|おお}{阪|さか}ですか。'
        },
        {
          prompt: {
            vi: 'Tối nào tôi cũng uống bia. ...Bia à?',
            en: 'I drink beer every night. ...Beer?'
          },
          ja: '{毎|まい}{晩|ばん}ビールを{飲|の}みます。……ビールですか。'
        },
        {
          prompt: {
            vi: 'Chủ nhật tôi đi cửa hàng bách hóa. ...Cửa hàng bách hóa à? Anh mua gì? (không dùng に)',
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
