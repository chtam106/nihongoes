import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson6SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N を V',
      items: [
        {
          prompt: { vi: 'Sáng nào tôi cũng ăn bánh mì.' },
          ja: '{毎|まい}{朝|あさ} パンを {食|た}べます。'
        },
        {
          prompt: { vi: 'Sáng nào tôi cũng uống cà phê.' },
          ja: '{毎|まい}{朝|あさ} コーヒーを {飲|の}みます。'
        },
        {
          prompt: { vi: 'Hôm qua tôi chụp ảnh ở Kyoto.' },
          ja: 'きのう {京|きょう}{都|と}で {写|しゃ}{真|しん}を {撮|と}りました。'
        },
        {
          prompt: { vi: 'Tôi không hút thuốc. (dùng 私は)' },
          ja: '{私|わたし}は たばこを {吸|す}いません。'
        },
        {
          prompt: { vi: 'Tôi uống bia, rồi sau đó ăn cơm.' },
          ja: 'ビールを {飲|の}みます。それから ごはんを {食|た}べます。'
        },
        {
          prompt: { vi: 'Chủ nhật tôi xem video ở nhà.' },
          ja: '{日|にち}{曜|よう}{日|び} うちで ビデオを {見|み}ます。'
        },
        {
          prompt: { vi: 'Tôi gặp một người bạn lúc 10 giờ.' },
          ja: '10{時|じ}に {友|とも}{達|だち}に {会|あ}います。'
        }
      ]
    },
    {
      pattern: 'N を します',
      items: [
        {
          prompt: { vi: 'Thứ bảy tôi chơi bóng đá. (không dùng に)' },
          ja: '{土|ど}{曜|よう}{日|び} サッカーを します。'
        },
        {
          prompt: { vi: 'Buổi sáng tôi chơi quần vợt ở trường.' },
          ja: '{朝|あさ} {学|がっ}{校|こう}で テニスを します。'
        },
        {
          prompt: { vi: 'Tối nay tôi làm bài tập.' },
          ja: '{今|こん}{晩|ばん} {宿|しゅく}{題|だい}を します。'
        },
        {
          prompt: { vi: 'Chúng tôi đi ngắm hoa anh đào.' },
          ja: 'お{花|はな}{見|み}を します。'
        },
        {
          prompt: { vi: 'Chủ nhật tôi đã đi ngắm hoa anh đào với bạn bè.' },
          ja: '{日|にち}{曜|よう}{日|び} {友|とも}{達|だち}と お{花|はな}{見|み}を しました。'
        }
      ]
    },
    {
      pattern: '{何|なに} を しますか',

      items: [
        {
          prompt: { vi: 'Thứ hai bạn làm gì?' },
          ja: '{月|げつ}{曜|よう}{日|び} {何|なに}を しますか。'
        },
        {
          prompt: { vi: 'Thứ bảy bạn đã làm gì?' },
          ja: '{土|ど}{曜|よう}{日|び} {何|なに}を しましたか。'
        },
        {
          prompt: { vi: 'Hôm qua anh làm gì? ...Tôi chơi quần vợt.' },
          ja: 'きのう {何|なに}を しましたか。……テニスを しました。'
        },
        {
          prompt: { vi: 'Chủ nhật anh làm gì? ...Không làm gì cả.' },
          ja: '{日|にち}{曜|よう}{日|び} {何|なに}を しますか。……{何|なに}も しません。'
        },
        {
          prompt: { vi: 'Ngày mai bạn làm gì?' },
          ja: 'あした {何|なに}を しますか。'
        }
      ]
    },
    {
      pattern: 'なん / なに',
      items: [
        {
          prompt: { vi: 'Đó là cái gì?' },
          ja: 'それは {何|なん}ですか。'
        },
        {
          prompt: { vi: 'Đó là sách gì?' },
          ja: 'それは {何|なん}の {本|ほん}ですか。'
        },
        {
          prompt: { vi: 'Bạn đi đến Tokyo bằng gì?' },
          ja: '{何|なん}で {東|とう}{京|きょう}へ {行|い}きますか。'
        },
        {
          prompt: { vi: 'Bạn mua gì?' },
          ja: '{何|なに}を {買|か}いますか。'
        },
        {
          prompt: { vi: 'Bạn ăn gì?' },
          ja: '{何|なに}を {食|た}べますか。'
        }
      ]
    },
    {
      pattern: 'N で V',
      items: [
        {
          prompt: { vi: 'Tôi mua báo ở ga.' },
          ja: '{駅|えき}で {新|しん}{聞|ぶん}を {買|か}います。'
        },
        {
          prompt: { vi: 'Tôi chụp ảnh ở vườn.' },
          ja: '{庭|にわ}で {写|しゃ}{真|しん}を {撮|と}ります。'
        },
        {
          prompt: { vi: 'Tôi ăn cơm trưa ở trường.' },
          ja: '{学|がっ}{校|こう}で {昼|ひる}ごはんを {食|た}べます。'
        },
        {
          prompt: { vi: 'Tôi xem video ở nhà.' },
          ja: 'うちで ビデオを {見|み}ます。'
        },
        {
          prompt: { vi: 'Tôi ăn sáng ở quán.' },
          ja: '{店|みせ}で {朝|あさ}ごはんを {食|た}べます。'
        },
        {
          prompt: { vi: 'Tôi ăn tối ở nhà.' },
          ja: 'うちで {晩|ばん}ごはんを {食|た}べます。'
        }
      ]
    },
    {
      pattern: 'V ませんか',
      items: [
        {
          prompt: { vi: 'Bạn đi đến Kyoto cùng tôi không?' },
          ja: 'いっしょに {京|きょう}{都|と}へ {行|い}きませんか。'
        },
        {
          prompt: { vi: 'Cùng ăn cơm trưa với tôi không?' },
          ja: 'いっしょに {昼|ひる}ごはんを {食|た}べませんか。'
        },
        {
          prompt: { vi: 'Cùng đi ngắm hoa anh đào với tôi không?' },
          ja: 'いっしょに お{花|はな}{見|み}を しませんか。'
        },
        {
          prompt: { vi: 'Cùng chơi quần vợt với tôi không?' },
          ja: 'いっしょに テニスを しませんか。'
        },
        {
          prompt: { vi: 'Tối nay đi uống với tôi không? ...Xin lỗi, tối nay thì hơi...' },
          ja: '{今|こん}{晩|ばん} いっしょに {飲|の}みませんか。……すみません、{今|こん}{晩|ばん}は ちょっと……'
        }
      ]
    },
    {
      pattern: 'V ましょう',
      items: [
        {
          prompt: { vi: 'Chúng ta nghỉ một chút nhé.' },
          ja: 'ちょっと {休|やす}みましょう。'
        },
        {
          prompt: { vi: 'Chúng ta cùng ăn cơm nhé.' },
          ja: 'いっしょに ごはんを {食|た}べましょう。'
        },
        {
          prompt: { vi: '10 giờ gặp nhau ở ga nhé.' },
          ja: '10{時|じ}に {駅|えき}で {会|あ}いましょう。'
        },
        {
          prompt: { vi: 'Cùng xem video với tôi không? ...Vâng, xem nhé.' },
          ja: 'いっしょに ビデオを {見|み}ませんか。……ええ、{見|み}ましょう。'
        },
        {
          prompt: { vi: 'Thế thì ngày mai lại gặp nhau nhé. (dùng ましょう)' },
          ja: 'じゃ、また あした {会|あ}いましょう。'
        }
      ]
    },
    {
      pattern: 'N ですか',
      items: [
        {
          prompt: { vi: 'Chủ nhật tôi đã đi đến Kyoto. ...Kyoto à? Hay quá nhỉ.' },
          ja: '{日|にち}{曜|よう}{日|び} {京|きょう}{都|と}へ {行|い}きました。……{京|きょう}{都|と}ですか。いいですね。'
        },
        {
          prompt: {
            vi: 'Ngày mai chúng tôi đi ngắm hoa anh đào. ...Ngắm hoa anh đào à? Hay quá nhỉ.'
          },
          ja: 'あした お{花|はな}{見|み}を します。……お{花|はな}{見|み}ですか。いいですね。'
        },
        {
          prompt: { vi: 'Chủ nhật tôi gặp một người bạn ở Osaka. ...Ở Osaka à?' },
          ja: '{日|にち}{曜|よう}{日|び} {大|おお}{阪|さか}で {友|とも}{達|だち}に {会|あ}います。……{大|おお}{阪|さか}ですか。'
        },
        {
          prompt: { vi: 'Tối nào tôi cũng uống bia. ...Bia à?' },
          ja: '{毎|まい}{晩|ばん} ビールを {飲|の}みます。……ビールですか。'
        },
        {
          prompt: { vi: 'Chủ nhật tôi đi cửa hàng bách hóa. ...Cửa hàng bách hóa à? Anh mua gì?' },
          ja: '{日|にち}{曜|よう}{日|び} デパートへ {行|い}きます。……デパートですか。{何|なに}を {買|か}いますか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Được đấy nhỉ. / Hay quá.' },
      ja: 'いいですね。'
    },
    {
      prompt: { vi: 'Tôi hiểu rồi. / Vâng ạ.' },
      ja: 'わかりました。'
    },
    {
      prompt: { vi: 'Có gì đấy ạ? / Cái gì vậy? (đáp lại khi được gọi)' },
      ja: '{何|なん}ですか。'
    },
    {
      prompt: { vi: 'Thế thì hẹn gặp lại ngày mai.' },
      ja: 'じゃ、また あした。'
    }
  ]
};
