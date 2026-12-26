import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson6SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N を V',
      items: [
        {
          prompt: 'Sáng nào tôi cũng ăn bánh mì.',
          ja: '{毎|まい}{朝|あさ}パンを{食|た}べます。'
        },
        {
          prompt: 'Sáng nào tôi cũng uống cà phê.',
          ja: '{毎|まい}{朝|あさ}コーヒーを{飲|の}みます。'
        },
        {
          prompt: 'Hôm qua tôi chụp ảnh ở Kyoto.',
          ja: 'きのう、{京|きょう}{都|と}で{写|しゃ}{真|しん}を{撮|と}りました。'
        },
        {
          prompt: 'Tôi không hút thuốc.',
          ja: '{私|わたし}はたばこを{吸|す}いません。'
        },
        {
          prompt: 'Tôi uống bia. Sau đó tôi ăn cơm.',
          ja: 'ビールを{飲|の}みます。それからごはんを{食|た}べます。'
        },
        {
          prompt: 'Chủ nhật tôi xem video ở nhà. (không dùng に)',
          ja: '{日|にち}{曜|よう}{日|び}、{家|うち}でビデオを{見|み}ます。'
        },
        {
          prompt: 'Tôi gặp một người bạn lúc 10 giờ.',
          ja: '{10|じゅう}{時|じ}に{友|とも}{達|だち}に{会|あ}います。'
        }
      ]
    },
    {
      pattern: 'N を します',
      items: [
        {
          prompt: 'Thứ bảy tôi chơi bóng đá. (không dùng に)',
          ja: '{土|ど}{曜|よう}{日|び}サッカーをします。'
        },
        {
          prompt: 'Buổi sáng tôi chơi quần vợt ở trường. (không dùng に)',
          ja: '{朝|あさ}、{学|がっ}{校|こう}でテニスをします。'
        },
        {
          prompt: 'Tối nay tôi làm bài tập.',
          ja: '{今|こん}{晩|ばん}、{宿|しゅく}{題|だい}をします。'
        },
        {
          prompt: 'Tôi đi ngắm hoa anh đào.',
          ja: 'お{花|はな}{見|み}をします。'
        },
        {
          prompt: 'Chủ nhật tôi đã đi ngắm hoa anh đào với bạn bè. (không dùng に)',
          ja: '{日|にち}{曜|よう}{日|び}、{友|とも}{達|だち}とお{花|はな}{見|み}をしました。'
        }
      ]
    },
    {
      pattern: '{何|なに} を しますか',

      items: [
        {
          prompt: 'Thứ hai bạn làm gì? (không dùng に)',
          ja: '{月|げつ}{曜|よう}{日|び}、{何|なに}をしますか？'
        },
        {
          prompt: 'Thứ bảy bạn đã làm gì? (không dùng に)',
          ja: '{土|ど}{曜|よう}{日|び}、{何|なに}をしましたか？'
        },
        {
          prompt: 'Hôm qua anh làm gì? ...Tôi chơi quần vợt.',
          ja: 'きのう{何|なに}をしましたか？……テニスをしました。'
        },
        {
          prompt: 'Chủ nhật anh làm gì? ...Không làm gì cả. (không dùng に)',
          ja: '{日|にち}{曜|よう}{日|び}、{何|なに}をしますか？……{何|なに}もしません。'
        },
        {
          prompt: 'Ngày mai bạn làm gì?',
          ja: 'あした{何|なに}をしますか？'
        }
      ]
    },
    {
      pattern: 'なん / なに',
      items: [
        {
          prompt: 'Đó là cái gì?',
          ja: 'それは{何|なん}ですか？'
        },
        {
          prompt: 'Đó là sách gì?',
          ja: 'それは{何|なん}の{本|ほん}ですか？'
        },
        {
          prompt: 'Bạn đi Tokyo bằng gì?',
          ja: '{何|なん}で{東|とう}{京|きょう}へ{行|い}きますか？'
        },
        {
          prompt: 'Bạn mua gì?',
          ja: '{何|なに}を{買|か}いますか？'
        },
        {
          prompt: 'Bạn ăn gì?',
          ja: '{何|なに}を{食|た}べますか？'
        }
      ]
    },
    {
      pattern: 'N で V',
      items: [
        {
          prompt: 'Tôi mua báo ở ga.',
          ja: '{駅|えき}で{新|しん}{聞|ぶん}を{買|か}います。'
        },
        {
          prompt: 'Tôi chụp ảnh ở ngoài vườn.',
          ja: '{庭|にわ}で{写|しゃ}{真|しん}を{撮|と}ります。'
        },
        {
          prompt: 'Tôi ăn cơm trưa ở trường.',
          ja: '{学|がっ}{校|こう}で{昼|ひる}ごはんを{食|た}べます。'
        },
        {
          prompt: 'Tôi xem video ở nhà.',
          ja: '{家|うち}でビデオを{見|み}ます。'
        },
        {
          prompt: 'Tôi ăn sáng ở quán.',
          ja: '{店|みせ}で{朝|あさ}ごはんを{食|た}べます。'
        },
        {
          prompt: 'Tôi ăn tối ở nhà.',
          ja: '{家|うち}で{晩|ばん}ごはんを{食|た}べます。'
        }
      ]
    },
    {
      pattern: 'V ませんか',
      items: [
        {
          prompt: 'Bạn đi Kyoto cùng tôi không?',
          ja: 'いっしょに{京|きょう}{都|と}へ{行|い}きませんか？'
        },
        {
          prompt: 'Bạn có muốn cùng ăn trưa không?',
          ja: 'いっしょに{昼|ひる}ごはんを{食|た}べませんか？'
        },
        {
          prompt: 'Bạn có muốn cùng đi ngắm hoa anh đào không?',
          ja: 'いっしょにお{花|はな}{見|み}をしませんか？'
        },
        {
          prompt: 'Bạn có muốn cùng chơi quần vợt không?',
          ja: 'いっしょにテニスをしませんか？'
        },
        {
          prompt: 'Tối nay đi uống với tôi không? ...Xin lỗi, tối nay thì hơi khó...',
          ja: '{今|こん}{晩|ばん}、いっしょに{飲|の}みませんか？……すみません、{今|こん}{晩|ばん}はちょっと……。'
        }
      ]
    },
    {
      pattern: 'V ましょう',
      items: [
        {
          prompt: 'Chúng ta nghỉ một chút nhé.',
          ja: 'ちょっと{休|やす}みましょう。'
        },
        {
          prompt: 'Chúng ta cùng ăn cơm nhé.',
          ja: 'いっしょにごはんを{食|た}べましょう。'
        },
        {
          prompt: '10 giờ gặp nhau ở ga nhé.',
          ja: '{10|じゅう}{時|じ}に{駅|えき}で{会|あ}いましょう。'
        },
        {
          prompt: 'Bạn có muốn cùng xem video không? ...Vâng, mình xem nhé.',
          ja: 'いっしょにビデオを{見|み}ませんか？……ええ、{見|み}ましょう。'
        },
        {
          prompt: 'Thế thì mai lại gặp nhau nhé. (dùng またあした, ましょう)',
          ja: 'じゃ、またあした{会|あ}いましょう。'
        }
      ]
    },
    {
      pattern: 'N ですか',
      items: [
        {
          prompt: 'Chủ nhật tôi đã đi Kyoto. ...Kyoto à? Hay quá nhỉ. (không dùng に)',
          ja: '{日|にち}{曜|よう}{日|び}、{京|きょう}{都|と}へ{行|い}きました。……{京|きょう}{都|と}ですか。いいですね。'
        },
        {
          prompt: 'Ngày mai tôi đi ngắm hoa anh đào. ...Ngắm hoa à? Hay quá nhỉ.',
          ja: 'あしたお{花|はな}{見|み}をします。……お{花|はな}{見|み}ですか。いいですね。'
        },
        {
          prompt:
            'Chủ nhật tôi gặp một người bạn ở Osaka. ...Osaka à? (không dùng に sau "chủ nhật")',
          ja: '{日|にち}{曜|よう}{日|び}、{大|おお}{阪|さか}で{友|とも}{達|だち}に{会|あ}います。……{大|おお}{阪|さか}ですか。'
        },
        {
          prompt: 'Tối nào tôi cũng uống bia. ...Bia à?',
          ja: '{毎|まい}{晩|ばん}ビールを{飲|の}みます。……ビールですか。'
        },
        {
          prompt:
            'Chủ nhật tôi đi cửa hàng bách hóa. ...Cửa hàng bách hóa à? Anh mua gì? (không dùng に)',
          ja: '{日|にち}{曜|よう}{日|び}デパートへ{行|い}きます。……デパートですか。{何|なに}を{買|か}いますか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Hay đấy. / Hay quá nhỉ. (tán thành lời rủ, hoặc khen điều vừa nghe)',
      ja: 'いいですね。'
    },
    {
      prompt: 'Tôi hiểu rồi. / Vâng ạ.',
      ja: 'わかりました。'
    },
    {
      prompt: 'Có chuyện gì thế ạ? (đáp lại khi được gọi)',
      ja: '{何|なん}ですか？'
    },
    {
      prompt: 'Thế thì hẹn mai gặp lại nhé.',
      ja: 'じゃ、またあした。'
    }
  ]
};
