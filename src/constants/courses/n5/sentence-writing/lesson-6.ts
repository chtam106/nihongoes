import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson6SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N を V',
      items: [
        {
          prompt: { en: 'I eat bread every morning.', vi: 'Sáng nào tôi cũng ăn bánh mì.' },
          ja: '{毎|まい}{朝|あさ} パンを {食|た}べます。'
        },
        {
          prompt: { en: 'I drink coffee every morning.', vi: 'Sáng nào tôi cũng uống cà phê.' },
          ja: '{毎|まい}{朝|あさ} コーヒーを {飲|の}みます。'
        },
        {
          prompt: { en: 'Yesterday I took photos in Kyoto.', vi: 'Hôm qua tôi chụp ảnh ở Kyoto.' },
          ja: 'きのう {京|きょう}{都|と}で {写|しゃ}{真|しん}を {撮|と}りました。'
        },
        {
          prompt: { en: 'I do not smoke. (use 私は)', vi: 'Tôi không hút thuốc. (dùng 私は)' },
          ja: '{私|わたし}は たばこを {吸|す}いません。'
        },
        {
          prompt: { en: 'I drink beer, and then I eat.', vi: 'Tôi uống bia, rồi sau đó ăn cơm.' },
          ja: 'ビールを {飲|の}みます。それから ごはんを {食|た}べます。'
        },
        {
          prompt: { en: 'I watch videos at home on Sundays.', vi: 'Chủ nhật tôi xem video ở nhà.' },
          ja: '{日|にち}{曜|よう}{日|び} うちで ビデオを {見|み}ます。'
        },
        {
          prompt: { en: 'I meet a friend at 10.', vi: 'Tôi gặp một người bạn lúc 10 giờ.' },
          ja: '10{時|じ}に {友|とも}{達|だち}に {会|あ}います。'
        }
      ]
    },
    {
      pattern: 'N を します',
      items: [
        {
          prompt: {
            en: 'I play soccer on Saturday. (without に)',
            vi: 'Thứ bảy tôi chơi bóng đá. (không dùng に)'
          },
          ja: '{土|ど}{曜|よう}{日|び} サッカーを します。'
        },
        {
          prompt: {
            en: 'I play tennis at school in the morning.',
            vi: 'Buổi sáng tôi chơi quần vợt ở trường.'
          },
          ja: '{朝|あさ} {学|がっ}{校|こう}で テニスを します。'
        },
        {
          prompt: { en: 'I will do my homework this evening.', vi: 'Tối nay tôi làm bài tập.' },
          ja: '{今|こん}{晩|ばん} {宿|しゅく}{題|だい}を します。'
        },
        {
          prompt: { en: 'We go cherry-blossom viewing.', vi: 'Chúng tôi đi ngắm hoa anh đào.' },
          ja: 'お{花|はな}{見|み}を します。'
        },
        {
          prompt: {
            en: 'I went cherry-blossom viewing with friends on Sunday.',
            vi: 'Chủ nhật tôi đã đi ngắm hoa anh đào với bạn bè.'
          },
          ja: '{日|にち}{曜|よう}{日|び} {友|とも}{達|だち}と お{花|はな}{見|み}を しました。'
        }
      ]
    },
    {
      pattern: '{何|なに} を しますか',

      items: [
        {
          prompt: { en: 'What will you do on Monday?', vi: 'Thứ hai bạn làm gì?' },
          ja: '{月|げつ}{曜|よう}{日|び} {何|なに}を しますか。'
        },
        {
          prompt: { en: 'What did you do on Saturday?', vi: 'Thứ bảy bạn đã làm gì?' },
          ja: '{土|ど}{曜|よう}{日|び} {何|なに}を しましたか。'
        },
        {
          prompt: {
            en: 'What did you do yesterday? ...I played tennis.',
            vi: 'Hôm qua anh làm gì? ...Tôi chơi quần vợt.'
          },
          ja: 'きのう {何|なに}を しましたか。……テニスを しました。'
        },
        {
          prompt: {
            en: 'What are you doing on Sunday? ...Nothing.',
            vi: 'Chủ nhật anh làm gì? ...Không làm gì cả.'
          },
          ja: '{日|にち}{曜|よう}{日|び} {何|なに}を しますか。……{何|なに}も しません。'
        },
        {
          prompt: { en: 'What will you do tomorrow?', vi: 'Ngày mai bạn làm gì?' },
          ja: 'あした {何|なに}を しますか。'
        }
      ]
    },
    {
      pattern: 'なん / なに',
      items: [
        {
          prompt: { en: 'What is that?', vi: 'Đó là cái gì?' },
          ja: 'それは {何|なん}ですか。'
        },
        {
          prompt: { en: 'What kind of book is it?', vi: 'Đó là sách gì?' },
          ja: 'それは {何|なん}の {本|ほん}ですか。'
        },
        {
          prompt: { en: 'How do you go to Tokyo?', vi: 'Bạn đi đến Tokyo bằng gì?' },
          ja: '{何|なん}で {東|とう}{京|きょう}へ {行|い}きますか。'
        },
        {
          prompt: { en: 'What will you buy?', vi: 'Bạn mua gì?' },
          ja: '{何|なに}を {買|か}いますか。'
        },
        {
          prompt: { en: 'What will you eat?', vi: 'Bạn ăn gì?' },
          ja: '{何|なに}を {食|た}べますか。'
        }
      ]
    },
    {
      pattern: 'N で V',
      items: [
        {
          prompt: { en: 'I buy a newspaper at the station.', vi: 'Tôi mua báo ở ga.' },
          ja: '{駅|えき}で {新|しん}{聞|ぶん}を {買|か}います。'
        },
        {
          prompt: { en: 'I take photos in the garden.', vi: 'Tôi chụp ảnh ở vườn.' },
          ja: '{庭|にわ}で {写|しゃ}{真|しん}を {撮|と}ります。'
        },
        {
          prompt: { en: 'I eat lunch at school.', vi: 'Tôi ăn cơm trưa ở trường.' },
          ja: '{学|がっ}{校|こう}で {昼|ひる}ごはんを {食|た}べます。'
        },
        {
          prompt: { en: 'I watch videos at home.', vi: 'Tôi xem video ở nhà.' },
          ja: 'うちで ビデオを {見|み}ます。'
        },
        {
          prompt: { en: 'I eat breakfast at the cafe.', vi: 'Tôi ăn sáng ở quán.' },
          ja: '{店|みせ}で {朝|あさ}ごはんを {食|た}べます。'
        },
        {
          prompt: { en: 'I eat dinner at home.', vi: 'Tôi ăn tối ở nhà.' },
          ja: 'うちで {晩|ばん}ごはんを {食|た}べます。'
        }
      ]
    },
    {
      pattern: 'V ませんか',
      items: [
        {
          prompt: {
            en: 'Would you like to go to Kyoto with me?',
            vi: 'Bạn đi đến Kyoto cùng tôi không?'
          },
          ja: 'いっしょに {京|きょう}{都|と}へ {行|い}きませんか。'
        },
        {
          prompt: {
            en: 'Would you like to have lunch together?',
            vi: 'Cùng ăn cơm trưa với tôi không?'
          },
          ja: 'いっしょに {昼|ひる}ごはんを {食|た}べませんか。'
        },
        {
          prompt: {
            en: 'Would you like to go cherry-blossom viewing together?',
            vi: 'Cùng đi ngắm hoa anh đào với tôi không?'
          },
          ja: 'いっしょに お{花|はな}{見|み}を しませんか。'
        },
        {
          prompt: {
            en: 'Would you like to play tennis together?',
            vi: 'Cùng chơi quần vợt với tôi không?'
          },
          ja: 'いっしょに テニスを しませんか。'
        },
        {
          prompt: {
            en: 'Would you like to go for a drink tonight? ...Sorry, tonight is a bit...',
            vi: 'Tối nay đi uống với tôi không? ...Xin lỗi, tối nay thì hơi...'
          },
          ja: '{今|こん}{晩|ばん} いっしょに {飲|の}みませんか。……すみません、{今|こん}{晩|ばん}は ちょっと……'
        }
      ]
    },
    {
      pattern: 'V ましょう',
      items: [
        {
          prompt: { en: 'Let us take a short break.', vi: 'Chúng ta nghỉ một chút nhé.' },
          ja: 'ちょっと {休|やす}みましょう。'
        },
        {
          prompt: { en: 'Let us eat together.', vi: 'Chúng ta cùng ăn cơm nhé.' },
          ja: 'いっしょに ごはんを {食|た}べましょう。'
        },
        {
          prompt: { en: 'Let us meet at the station at 10.', vi: '10 giờ gặp nhau ở ga nhé.' },
          ja: '10{時|じ}に {駅|えき}で {会|あ}いましょう。'
        },
        {
          prompt: {
            en: 'Would you like to watch a video together? ...Yes, let us.',
            vi: 'Cùng xem video với tôi không? ...Vâng, xem nhé.'
          },
          ja: 'いっしょに ビデオを {見|み}ませんか。……ええ、{見|み}ましょう。'
        },
        {
          prompt: {
            en: 'Well then, let us meet again tomorrow. (use ましょう)',
            vi: 'Thế thì ngày mai lại gặp nhau nhé. (dùng ましょう)'
          },
          ja: 'じゃ、また あした {会|あ}いましょう。'
        }
      ]
    },
    {
      pattern: 'N ですか',
      items: [
        {
          prompt: {
            en: 'I went to Kyoto on Sunday. ...Kyoto? How nice.',
            vi: 'Chủ nhật tôi đã đi đến Kyoto. ...Kyoto à? Hay quá nhỉ.'
          },
          ja: '{日|にち}{曜|よう}{日|び} {京|きょう}{都|と}へ {行|い}きました。……{京|きょう}{都|と}ですか。いいですね。'
        },
        {
          prompt: {
            en: 'We are going cherry-blossom viewing tomorrow. ...Cherry-blossom viewing? How nice.',
            vi: 'Ngày mai chúng tôi đi ngắm hoa anh đào. ...Ngắm hoa anh đào à? Hay quá nhỉ.'
          },
          ja: 'あした お{花|はな}{見|み}を します。……お{花|はな}{見|み}ですか。いいですね。'
        },
        {
          prompt: {
            en: 'I am meeting a friend in Osaka on Sunday. ...In Osaka?',
            vi: 'Chủ nhật tôi gặp một người bạn ở Osaka. ...Ở Osaka à?'
          },
          ja: '{日|にち}{曜|よう}{日|び} {大|おお}{阪|さか}で {友|とも}{達|だち}に {会|あ}います。……{大|おお}{阪|さか}ですか。'
        },
        {
          prompt: {
            en: 'I drink beer every night. ...Beer?',
            vi: 'Tối nào tôi cũng uống bia. ...Bia à?'
          },
          ja: '{毎|まい}{晩|ばん} ビールを {飲|の}みます。……ビールですか。'
        },
        {
          prompt: {
            en: 'I am going to the department store on Sunday. ...The department store? What will you buy?',
            vi: 'Chủ nhật tôi đi cửa hàng bách hóa. ...Cửa hàng bách hóa à? Anh mua gì?'
          },
          ja: '{日|にち}{曜|よう}{日|び} デパートへ {行|い}きます。……デパートですか。{何|なに}を {買|か}いますか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'Sounds good. / That would be nice.',
        vi: 'Được đấy nhỉ. / Hay quá.'
      },
      ja: 'いいですね。'
    },
    {
      prompt: { en: 'I understand. / All right.', vi: 'Tôi hiểu rồi. / Vâng ạ.' },
      ja: 'わかりました。'
    },
    {
      prompt: {
        en: 'Yes? / What is it? (answering someone who called you)',
        vi: 'Có gì đấy ạ? / Cái gì vậy? (đáp lại khi được gọi)'
      },
      ja: '{何|なん}ですか。'
    },
    {
      prompt: { en: 'See you tomorrow, then.', vi: 'Thế thì hẹn gặp lại ngày mai.' },
      ja: 'じゃ、また あした。'
    }
  ]
};
