import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson14SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-て ください',
      items: [
        {
          prompt: {
            vi: 'Anh tắt đèn giúp tôi.',
            en: 'Please turn off the light.'
          },
          ja: '{電|でん}{気|き}を{消|け}してください。'
        },
        {
          prompt: {
            vi: 'Trời nóng nên anh mở cửa sổ ra nhé.',
            en: "It's hot, so please open the window."
          },
          ja: '{暑|あつ}いですから、{窓|まど}を{開|あ}けてください。'
        },
        {
          prompt: {
            vi: 'Không có thời gian đâu. Anh nhanh lên nhé.',
            en: "There's no time. Please hurry."
          },
          ja: '{時|じ}{間|かん}がありません。{急|いそ}いでください。'
        },
        {
          prompt: {
            vi: 'Anh đợi ở đây nhé.',
            en: 'Please wait here.'
          },
          ja: 'ここで{待|ま}ってください。'
        },
        {
          prompt: {
            vi: 'Anh cầm giúp tôi cái túi này.',
            en: 'Please hold this bag. (use 持ちます)'
          },
          ja: 'このかばんを{持|も}ってください。'
        },
        {
          prompt: {
            vi: 'Anh giúp tôi với.',
            en: 'Please help me.'
          },
          ja: '{手|て}{伝|つだ}ってください。'
        },
        {
          prompt: {
            vi: 'Anh nói chậm thôi nhé.',
            en: 'Please speak slowly.'
          },
          ja: 'ゆっくり{話|はな}してください。'
        },
        {
          prompt: {
            vi: 'Anh dừng trước nhà ga nhé.',
            en: 'Please stop in front of the station.'
          },
          ja: '{駅|えき}の{前|まえ}で{止|と}めてください。'
        },
        {
          prompt: {
            vi: 'Anh cho tôi xem hộ chiếu.',
            en: 'Please show me your passport.'
          },
          ja: 'パスポートを{見|み}せてください。'
        },
        {
          prompt: {
            vi: 'Mời anh ngồi.',
            en: 'Please have a seat. (use どうぞ)'
          },
          ja: 'どうぞ、{座|すわ}ってください。'
        },
        {
          prompt: {
            vi: 'Anh chỉ giúp tôi cách dùng máy ảnh này với.',
            en: 'Please tell me how to use this camera. (use 使い方)'
          },
          ja: 'このカメラの{使|つか}い{方|かた}を{教|おし}えてください。'
        }
      ]
    },
    {
      pattern: 'V-て います',
      items: [
        {
          prompt: {
            vi: 'Anh đang làm gì vậy? ...Tôi đang xem phim.',
            en: "What are you doing? ...I'm watching a movie."
          },
          ja: '{何|なに}をしていますか？……{映|えい}{画|が}を{見|み}ています。'
        },
        {
          prompt: {
            vi: 'Yuki đang nghe nhạc.',
            en: 'Yuki is listening to music.'
          },
          ja: 'ゆきさんは{音|おん}{楽|がく}を{聞|き}いています。'
        },
        {
          prompt: {
            vi: 'Alex đang đợi ở nhà ga.',
            en: 'Alex is waiting at the station.'
          },
          ja: 'アレックスさんは{駅|えき}で{待|ま}っています。'
        },
        {
          prompt: {
            vi: 'Maria đang nói chuyện với bạn bè.',
            en: 'Maria is talking with a friend.'
          },
          ja: 'マリアさんは{友|とも}{達|だち}と{話|はな}しています。'
        },
        {
          prompt: {
            vi: 'Tôi đang photocopy báo cáo.',
            en: "I'm photocopying the report."
          },
          ja: 'レポートをコピーしています。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka không nghỉ. Anh ấy đang làm việc.',
            en: "Mr. Tanaka isn't taking a break. He's working."
          },
          ja: '{田|た}{中|なか}さんは{休|やす}んでいません。{働|はたら}いています。'
        }
      ]
    },
    {
      pattern: 'V-ましょうか',
      items: [
        {
          prompt: {
            vi: 'Tôi mang túi giúp anh/chị nhé?',
            en: 'Shall I carry your bag?'
          },
          ja: 'かばんを{持|も}ちましょうか？'
        },
        {
          prompt: {
            vi: 'Tôi bật điều hòa nhé?',
            en: 'Shall I turn on the air conditioner?'
          },
          ja: 'エアコンをつけましょうか？'
        },
        {
          prompt: {
            vi: 'Tôi giúp anh/chị nhé?',
            en: 'Shall I help you?'
          },
          ja: '{手|て}{伝|つだ}いましょうか？'
        },
        {
          prompt: {
            vi: 'Tôi photocopy bản đồ này nhé?',
            en: 'Shall I photocopy this map?'
          },
          ja: 'この{地|ち}{図|ず}をコピーしましょうか？'
        },
        {
          prompt: {
            vi: 'Lát nữa tôi cho anh biết câu trả lời nhé?',
            en: 'Shall I tell you the answer later?'
          },
          ja: 'あとで{答|こた}えを{教|おし}えましょうか？'
        }
      ]
    },
    {
      pattern: 'N が V',
      items: [
        {
          prompt: {
            vi: 'Tuyết đang rơi.',
            en: "It's snowing."
          },
          ja: '{雪|ゆき}が{降|ふ}っています。'
        },
        {
          prompt: {
            vi: 'À, có con mèo đang ngủ.',
            en: 'Oh, a cat is sleeping.'
          },
          ja: 'あ、{猫|ねこ}が{寝|ね}ています。'
        },
        {
          prompt: {
            vi: 'Ơ? Không thấy Yuki đâu nhỉ.',
            en: "Huh? Yuki isn't here."
          },
          ja: 'あれ？ゆきさんがいませんね。'
        },
        {
          prompt: {
            vi: 'Ơ? Không thấy chìa khóa đâu.',
            en: "Huh? The key isn't here."
          },
          ja: 'あれ？{鍵|かぎ}がありません。'
        },
        {
          prompt: {
            vi: 'À, tàu điện đến rồi.',
            en: 'Oh, the train is here. (use 来ました)'
          },
          ja: 'あ、{電|でん}{車|しゃ}が{来|き}ました。'
        }
      ]
    },
    {
      pattern: 'すみませんが',
      items: [
        {
          prompt: {
            vi: 'Xin lỗi, anh lấy giúp tôi lọ muối với.',
            en: 'Excuse me, please pass the salt.'
          },
          ja: 'すみませんが、{塩|しお}を{取|と}ってください。'
        },
        {
          prompt: {
            vi: 'Xin lỗi, anh cho tôi xem bản đồ với.',
            en: 'Excuse me, please show me the map.'
          },
          ja: 'すみませんが、{地|ち}{図|ず}を{見|み}せてください。'
        },
        {
          prompt: {
            vi: 'Xin lỗi, anh cho tôi biết địa chỉ của khách sạn với.',
            en: 'Excuse me, please tell me the address of the hotel.'
          },
          ja: 'すみませんが、ホテルの{住|じゅう}{所|しょ}を{教|おし}えてください。'
        },
        {
          prompt: {
            vi: 'Xin lỗi, anh đợi thêm một chút nữa nhé.',
            en: 'Excuse me, please wait a little longer.'
          },
          ja: 'すみませんが、もう{少|すこ}し{待|ま}ってください。'
        },
        {
          prompt: {
            vi: 'Xin lỗi, anh chỉ giúp tôi cách viết chữ Hán này với.',
            en: 'Excuse me, please tell me how to write this kanji.'
          },
          ja: 'すみませんが、この{漢|かん}{字|じ}の{書|か}き{方|かた}を{教|おし}えてください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Nào (thúc giục, khuyến khích)',
        en: 'Come on, now then (urging or encouraging someone)'
      },
      ja: 'さあ。'
    },
    {
      prompt: {
        vi: 'Ơ? (ngạc nhiên khi thấy điều lạ)',
        en: 'Huh? (surprise at something odd)'
      },
      ja: 'あれ？'
    },
    {
      prompt: {
        vi: 'Anh/Chị rẽ phải ở đèn giao thông nhé.',
        en: 'Please turn right at the traffic light.'
      },
      ja: '{信|しん}{号|ごう}を{右|みぎ}へ{曲|ま}がってください。'
    },
    {
      prompt: {
        vi: 'Tôi gửi tiền ạ. (khi đưa tiền thanh toán)',
        en: 'Here you are. (said when you hand over money to pay)'
      },
      ja: 'これでお{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Tiền thừa là 700 yên ạ.',
        en: 'Your change is 700 yen.'
      },
      ja: 'お{釣|つ}りは{７００|ななひゃく}{円|えん}です。'
    }
  ]
};
