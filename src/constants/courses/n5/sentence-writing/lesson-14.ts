import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson14SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-て ください',
      items: [
        {
          prompt: {
            vi: 'Trời nóng nên anh/chị mở cửa sổ ra nhé.',
            en: "It's hot, so please open the window."
          },
          ja: '{暑|あつ}いですから、{窓|まど}を{開|あ}けてください。'
        },
        {
          prompt: {
            vi: 'Không có thời gian đâu. Anh/Chị nhanh lên nhé.',
            en: "There's no time. Please hurry."
          },
          ja: '{時|じ}{間|かん}がありません。{急|いそ}いでください。'
        }
      ]
    },
    {
      pattern: 'V-て います',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị đang làm gì vậy? ...Tôi đang xem phim.',
            en: "What are you doing? ...I'm watching a movie."
          },
          ja: '{何|なに}をしていますか？……{映|えい}{画|が}を{見|み}ています。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka không phải đang nghỉ đâu. Anh ấy đang làm việc.',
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
            vi: 'Để tôi bật điều hòa nhé?',
            en: 'Shall I turn on the air conditioner?'
          },
          ja: 'エアコンをつけましょうか？'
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
            vi: 'A, tàu điện đến rồi.',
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
            vi: 'Xin lỗi, anh/chị lấy giúp tôi lọ muối với.',
            en: 'Excuse me, please pass the salt.'
          },
          ja: 'すみませんが、{塩|しお}を{取|と}ってください。'
        },
        {
          prompt: {
            vi: 'Xin lỗi, anh/chị cho tôi biết địa chỉ của khách sạn với.',
            en: 'Excuse me, please tell me the address of the hotel.'
          },
          ja: 'すみませんが、ホテルの{住|じゅう}{所|しょ}を{教|おし}えてください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Nào, mình đi thôi.',
        en: "Come on, let's go."
      },
      ja: 'さあ、{行|い}きましょう。'
    },
    {
      prompt: {
        vi: 'Ơ? Không thấy anh Tanaka đâu nhỉ. (dùng が, います)',
        en: "Huh? Mr. Tanaka isn't here. (use が, ね)"
      },
      ja: 'あれ？{田|た}{中|なか}さんがいませんね。'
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
        vi: 'Tôi trả bằng tiền này ạ. (khi đưa tiền thanh toán)',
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
