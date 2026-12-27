import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson29SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ています (resulting state)',
      items: [
        {
          prompt: {
            vi: 'Cửa đang mở đấy. Tôi đóng lại nhé?',
            en: 'The door is open. Shall I close it?'
          },
          ja: 'ドアが{開|あ}いていますよ。{閉|し}めましょうか？'
        },
        {
          prompt: {
            vi: 'Siêu thị đang đóng cửa nên mình mua ở cửa hàng tiện lợi nhé.',
            en: "The supermarket is closed, so let's buy it at a convenience store."
          },
          ja: 'スーパーは{閉|し}まっていますから、コンビニで{買|か}いましょう。'
        },
        {
          prompt: {
            vi: 'Đèn phòng họp đang sáng nên anh tắt đi nhé.',
            en: 'The light in the meeting room is on, so please turn it off.'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}の{電|でん}{気|き}がついていますから、{消|け}してください。'
        },
        {
          prompt: {
            vi: 'Đèn phòng bên cạnh đang tắt.',
            en: 'The light in the next room is off.'
          },
          ja: '{隣|となり}の{部|へ}{屋|や}の{電|でん}{気|き}が{消|き}えています。'
        },
        {
          prompt: {
            vi: 'Cái ghế này bị hỏng nên anh đừng ngồi nhé.',
            en: "This chair is broken, so please don't sit on it."
          },
          ja: 'このいすは{壊|こわ}れていますから、{座|すわ}らないでください。'
        },
        {
          prompt: {
            vi: 'Cái túi này bị rách nên cho tôi cái mới nhé.',
            en: 'This bag is torn, so please give me a new one.'
          },
          ja: 'この{袋|ふくろ}は{破|やぶ}れていますから、{新|あたら}しいのをください。'
        },
        {
          prompt: {
            vi: 'Áo sơ mi của anh bị bung cúc kìa.',
            en: 'A button on your shirt has come off.'
          },
          ja: 'シャツのボタンが{外|はず}れていますよ。'
        }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      items: [
        {
          prompt: {
            vi: 'Cái đĩa quý vỡ mất rồi.',
            en: 'Oh no, my precious plate broke. (with regret)'
          },
          ja: '{大|たい}{切|せつ}なお{皿|さら}が{割|わ}れてしまいました。'
        },
        {
          prompt: {
            vi: 'Trong bài phát biểu tôi lỡ nói nhầm tên giám đốc.',
            en: "I got the company president's name wrong in my speech. (with regret)"
          },
          ja: 'スピーチで{社|しゃ}{長|ちょう}の{名|な}{前|まえ}をまちがえてしまいました。'
        },
        {
          prompt: {
            vi: 'Giấy tờ bị bẩn mất rồi.',
            en: 'Oh no, the documents got dirty. (with regret)'
          },
          ja: '{書|しょ}{類|るい}が{汚|よご}れてしまいました。'
        },
        {
          prompt: {
            vi: 'Kính cửa sổ thì tôi đã lau xong rồi.',
            en: "I've already finished wiping the window glass."
          },
          ja: '{窓|まど}のガラスはもうふいてしまいました。'
        },
        {
          prompt: {
            vi: 'Chậm nhất là thứ bảy tôi sẽ dọn xong phòng.',
            en: "I'll finish tidying my room by Saturday."
          },
          ja: '{土|ど}{曜|よう}{日|び}までに{部|へ}{屋|や}を{片|かた}づけてしまいます。'
        },
        {
          prompt: {
            vi: 'Giá sách bị đổ mất rồi.',
            en: 'Oh no, the bookshelf fell over. (with regret)'
          },
          ja: '{本|ほん}{棚|だな}が{倒|たお}れてしまいました。'
        },
        {
          prompt: {
            vi: 'Cuốn sách này tôi đọc xong rồi.',
            en: "I've already finished reading this book."
          },
          ja: 'この{本|ほん}はもう{読|よ}んでしまいました。'
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',
      items: [
        {
          prompt: {
            vi: 'Nếu mất ví thì hãy đến đồn cảnh sát ngay.',
            en: 'If you lose your wallet, please go to the police box right away.'
          },
          ja: '{財|さい}{布|ふ}を{無|な}くしたら、すぐ{交|こう}{番|ばん}に{行|い}ってください。'
        },
        {
          prompt: {
            vi: 'Tuần sau bạn tôi đến Nhật.',
            en: 'A friend of mine is coming to Japan next week.'
          },
          ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}が{日|に}{本|ほん}に{来|き}ます。'
        },
        {
          prompt: {
            vi: 'Họp xong là tôi về nhà ngay.',
            en: "When the meeting is over, I'll go home right away."
          },
          ja: '{会|かい}{議|ぎ}が{終|お}わったら、すぐ{家|うち}に{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Tháng sau tôi về nước.',
            en: "I'm going back to my home country next month."
          },
          ja: '{来|らい}{月|げつ}、{国|くに}に{帰|かえ}ります。'
        },
        {
          prompt: {
            vi: 'Hôm qua tôi đi bệnh viện.',
            en: 'I went to the hospital yesterday.'
          },
          ja: 'きのう{病|びょう}{院|いん}に{行|い}きました。'
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      items: [
        {
          prompt: {
            vi: 'Thế thì gay quá nhỉ. (đáp lại câu "Tôi đánh rơi ví rồi.")',
            en: 'Oh no, that\'s terrible. (in reply to "I\'ve lost my wallet.")'
          },
          ja: 'それは{大|たい}{変|へん}ですね。'
        },
        {
          prompt: {
            vi: 'Quyển sách đó có khó không? (hỏi tiếp khi nghe câu "Hôm qua tôi mua một quyển sách.")',
            en: 'Is that book difficult? (asked after hearing "I bought a book yesterday.")'
          },
          ja: 'その{本|ほん}は{難|むずか}しいですか？'
        },
        {
          prompt: {
            vi: 'Thế thì may quá nhỉ. (đáp lại câu "Tôi tìm thấy ví rồi.")',
            en: 'That\'s good to hear. (in reply to "I found my wallet."; use それ)'
          },
          ja: 'それはよかったですね。'
        },
        {
          prompt: {
            vi: 'Anh tìm kỹ lại một lần nữa đi. ...Vâng, tôi sẽ làm vậy.',
            en: "Please look carefully one more time. ...Yes, I'll do that."
          },
          ja: 'もう{一|いち}{度|ど}よく{探|さが}してください。……はい、そうします。'
        },
        {
          prompt: {
            vi: 'Tôi cũng biết người đó. (đáp lại câu "Hôm qua tôi gặp thầy Watt.")',
            en: 'I know that person too. (in reply to "I met Mr. Watt yesterday.")'
          },
          ja: '{私|わたし}もその{人|ひと}を{知|し}っています。'
        }
      ]
    },
    {
      pattern: 'ありました',
      items: [
        {
          prompt: {
            vi: 'Tìm thấy rồi đấy.',
            en: 'I found it. (telling someone the news)'
          },
          ja: 'ありましたよ。'
        },
        {
          prompt: {
            vi: 'Tìm thấy ở trong cặp rồi.',
            en: 'I found it in my bag.'
          },
          ja: 'かばんの{中|なか}にありました。'
        },
        {
          prompt: {
            vi: 'Ôi, may quá. Tìm thấy ở đồn cảnh sát rồi.',
            en: 'Oh, thank goodness. I found it at the police box.'
          },
          ja: 'ああ、よかった。{交|こう}{番|ばん}にありました。'
        },
        {
          prompt: {
            vi: 'Anh tìm thấy kính ở đâu thế?',
            en: 'Where did you find your glasses?'
          },
          ja: '{眼|め}{鏡|がね}はどこにありましたか？'
        },
        {
          prompt: {
            vi: 'Không, không tìm thấy ví.',
            en: "No, I didn't find my wallet."
          },
          ja: 'いいえ、{財|さい}{布|ふ}はありませんでした。'
        }
      ]
    },
    {
      pattern: 'どこかで / どこかに',
      items: [
        {
          prompt: {
            vi: 'Tôi đánh rơi ví ở đâu đó mất rồi.',
            en: "I've dropped my wallet somewhere. (with regret)"
          },
          ja: 'どこかで{財|さい}{布|ふ}を{落|お}としてしまいました。'
        },
        {
          prompt: {
            vi: 'Có chỗ nào có đồn cảnh sát không? (dùng どこか)',
            en: 'Is there a police box somewhere? (use どこか)'
          },
          ja: 'どこかに{交|こう}{番|ばん}がありますか？'
        },
        {
          prompt: {
            vi: 'Tôi để quên cặp ở đâu đó mất rồi.',
            en: "I've left my bag somewhere. (with regret)"
          },
          ja: 'どこかにかばんを{忘|わす}れてしまいました。'
        },
        {
          prompt: {
            vi: 'Bài hát này tôi đã nghe ở đâu đó rồi.',
            en: "I've heard this song somewhere before."
          },
          ja: 'この{歌|うた}はどこかで{聞|き}いたことがあります。'
        },
        {
          prompt: {
            vi: 'Chúng ta nghỉ ở đâu đó đi.',
            en: "Let's take a rest somewhere."
          },
          ja: 'どこかで{休|やす}みましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Mời anh/chị cứ về trước. (cũng dùng khi mời đi trước, làm trước)',
        en: 'Please, go ahead and leave first. (also used to let someone go first or do something first)'
      },
      ja: 'お{先|さき}にどうぞ。'
    },
    {
      prompt: {
        vi: 'Tôi không nhớ.',
        en: "I don't remember."
      },
      ja: '{覚|おぼ}えていません。'
    },
    {
      prompt: {
        vi: 'Ôi, may quá.',
        en: 'Oh, thank goodness.'
      },
      ja: 'ああ、よかった。'
    }
  ]
};
