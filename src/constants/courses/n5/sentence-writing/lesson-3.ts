import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson3SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      items: [
        {
          prompt: {
            vi: 'Chỗ này là phòng học.',
            en: 'This place is a classroom.'
          },
          ja: 'ここは{教|きょう}{室|しつ}です。'
        },
        {
          prompt: {
            vi: 'Chỗ đó là nhà ăn.',
            en: 'That place is the cafeteria. (near the listener)'
          },
          ja: 'そこは{食|しょく}{堂|どう}です。'
        },
        {
          prompt: {
            vi: 'Chỗ kia là văn phòng.',
            en: 'That place over there is the office.'
          },
          ja: 'あそこは{事|じ}{務|む}{所|しょ}です。'
        },
        {
          prompt: {
            vi: 'Thang máy ở phía này ạ.',
            en: 'The elevator is this way. (polite)'
          },
          ja: 'エレベーターはこちらです。'
        },
        {
          prompt: {
            vi: 'Thang cuốn ở phía đó ạ.',
            en: 'The escalator is that way. (toward the listener; polite)'
          },
          ja: 'エスカレーターはそちらです。'
        },
        {
          prompt: {
            vi: 'Sảnh ở phía kia ạ.',
            en: 'The lobby is over that way. (away from both people; polite)'
          },
          ja: 'ロビーはあちらです。'
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      items: [
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đằng kia. (dùng お手洗い)',
            en: 'The restroom is over there. (use お手洗い)'
          },
          ja: 'お{手|て}{洗|あら}いはあそこです。'
        },
        {
          prompt: {
            vi: 'Điện thoại ở tầng 2.',
            en: 'The telephone is on the second floor.'
          },
          ja: '{電|でん}{話|わ}は{２|に}{階|かい}です。'
        },
        {
          prompt: {
            vi: 'Máy bán hàng tự động ở tầng hầm.',
            en: 'The vending machine is in the basement.'
          },
          ja: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は{地|ち}{下|か}です。'
        },
        {
          prompt: {
            vi: 'Đôi giày này 3.000 yên.',
            en: 'These shoes are 3,000 yen.'
          },
          ja: 'この{靴|くつ}は{３,０００|さんぜん}{円|えん}です。'
        },
        {
          prompt: {
            vi: 'Phòng họp ở tầng 3.',
            en: 'The meeting room is on the third floor.'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}は{３階|さんがい}です。'
        },
        {
          prompt: {
            vi: 'Quầy bán hàng ở tầng 1.',
            en: 'The sales counter is on the first floor.'
          },
          ja: '{売|う}り{場|ば}は{１階|いっかい}です。'
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      items: [
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đâu? (dùng トイレ)',
            en: 'Where is the restroom? (use トイレ)'
          },
          ja: 'トイレはどこですか？'
        },
        {
          prompt: {
            vi: 'Quầy lễ tân ở đâu ạ? (lịch sự)',
            en: 'Where is the reception desk? (polite)'
          },
          ja: '{受|うけ}{付|つけ}はどちらですか？'
        },
        {
          prompt: {
            vi: 'Bạn học trường nào? (hỏi bình thường)',
            en: 'What school do you go to? (not the polite way; use 学校は)'
          },
          ja: '{学|がっ}{校|こう}はどこですか？'
        },
        {
          prompt: {
            vi: 'Anh/chị làm ở công ty nào ạ? (lịch sự)',
            en: 'What company do you work for? (polite; use 会社は)'
          },
          ja: '{会|かい}{社|しゃ}はどちらですか？'
        },
        {
          prompt: {
            vi: 'Nhà anh Yamada ở đâu? (hỏi bình thường)',
            en: "Where is Mr. Yamada's house? (not the polite way)"
          },
          ja: '{山|やま}{田|だ}さんの{家|うち}はどこですか？'
        },
        {
          prompt: {
            vi: 'Cầu thang ở đâu?',
            en: 'Where are the stairs?'
          },
          ja: '{階|かい}{段|だん}はどこですか？'
        },
        {
          prompt: {
            vi: 'Phòng họp ở tầng mấy?',
            en: 'What floor is the meeting room on?'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}は{何|なん}{階|がい}ですか？'
        }
      ]
    },
    {
      pattern: 'どこ の N ですか',
      items: [
        {
          prompt: {
            vi: 'Đây là giày của nước nào?',
            en: 'What country are these shoes from? (start with これは)'
          },
          ja: 'これはどこの{靴|くつ}ですか？'
        },
        {
          prompt: {
            vi: 'Đồng hồ đó của nước nào? (dùng どこのですか) ...Hàng Mỹ.',
            en: 'What country is that watch from? (near the listener, use どこのですか) ...It is an American one.'
          },
          ja: 'その{時|と}{計|けい}はどこのですか？……アメリカのです。'
        },
        {
          prompt: {
            vi: 'Đây là cà vạt của nước nào?',
            en: 'What country is this necktie from? (start with これは)'
          },
          ja: 'これはどこのネクタイですか？'
        },
        {
          prompt: {
            vi: 'Đây là rượu vang của nước nào? ...Rượu vang Mỹ.',
            en: 'What country is this wine from? (start with これは) ...It is American wine.'
          },
          ja: 'これはどこのワインですか？……アメリカのワインです。'
        },
        {
          prompt: {
            vi: 'Cái máy ảnh này của nước nào? (dùng どこのですか) ...Hàng Nhật.',
            en: 'What country is this camera from? (use どこのですか) ...It is a Japanese one.'
          },
          ja: 'このカメラはどこのですか？……{日|に}{本|ほん}のです。'
        },
        {
          prompt: {
            vi: 'Rượu vang này của nước nào? (dùng どこのですか)',
            en: 'What country is this wine from? (use どこのですか)'
          },
          ja: 'このワインはどこのですか？'
        }
      ]
    },
    {
      pattern: 'お + N',
      items: [
        {
          prompt: {
            vi: 'Vị kia là người nước nào ạ? (lịch sự, dùng の, お国)',
            en: 'What country is that person from? (polite, use の and お国)'
          },
          ja: 'あの{方|かた}のお{国|くに}はどちらですか？'
        },
        {
          prompt: {
            vi: 'Anh/chị là người nước nào ạ? (lịch sự, dùng お国) ...Brazil.',
            en: 'What country are you from? (polite, use お国) ...Brazil.'
          },
          ja: 'お{国|くに}はどちらですか？……ブラジルです。'
        },
        {
          prompt: {
            vi: 'Nhà vệ sinh ở đâu ạ? (lịch sự, dùng お手洗い)',
            en: 'Where is the restroom? (polite, use お手洗い)'
          },
          ja: 'お{手|て}{洗|あら}いはどちらですか？'
        },
        {
          prompt: {
            vi: 'Nhà vệ sinh ở phía này ạ. (dùng お手洗い)',
            en: 'The restroom is this way. (polite, use お手洗い)'
          },
          ja: 'お{手|て}{洗|あら}いはこちらです。'
        },
        {
          prompt: {
            vi: 'Phòng của anh/chị ở đâu ạ? (lịch sự, dùng お部屋)',
            en: 'Where is your room? (polite, use お部屋)'
          },
          ja: 'お{部|へ}{屋|や}はどちらですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Xin chào quý khách. (trong cửa hàng)',
        en: 'Welcome. (said to customers in a shop)'
      },
      ja: 'いらっしゃいませ。'
    },
    {
      prompt: {
        vi: 'Cho tôi cái này.',
        en: "I'll take this, please."
      },
      ja: 'これをください。'
    },
    {
      prompt: {
        vi: 'Cái này bao nhiêu tiền?',
        en: 'How much is this?'
      },
      ja: 'これはいくらですか？'
    },
    {
      prompt: {
        vi: 'Cho tôi xem một chút.',
        en: 'Let me have a quick look, please.'
      },
      ja: 'ちょっと{見|み}せてください。'
    },
    {
      prompt: {
        vi: 'Nhờ anh/chị ạ. (nói khi nhờ ai làm gì, đưa đồ cho ai xử lý, ...)',
        en: 'Please. (when asking someone to do something, handing something over to be taken care of, ...)'
      },
      ja: 'お{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Xin lỗi. / Anh/chị ơi. (khi xin lỗi, gọi nhân viên, bắt chuyện với người lạ, ...)',
        en: "I'm sorry. / Excuse me. (when apologizing, calling a clerk, speaking to a stranger, ...)"
      },
      ja: 'すみません。'
    },
    {
      prompt: {
        vi: 'Cảm ơn. (nói ngắn gọn)',
        en: 'Thanks. (a short way to say it)'
      },
      ja: 'どうも。'
    },
    {
      prompt: {
        vi: 'Vậy thì cho tôi cái này.',
        en: "Well then, I'll take this, please."
      },
      ja: 'じゃ、これをください。'
    }
  ]
};
