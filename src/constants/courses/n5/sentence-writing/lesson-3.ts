import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson3SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      items: [
        {
          prompt: 'Chỗ này là phòng học.',
          ja: 'ここは{教|きょう}{室|しつ}です。'
        },
        {
          prompt: 'Chỗ đó là nhà ăn.',
          ja: 'そこは{食|しょく}{堂|どう}です。'
        },
        {
          prompt: 'Chỗ kia là văn phòng.',
          ja: 'あそこは{事|じ}{務|む}{所|しょ}です。'
        },
        {
          prompt: 'Thang máy ở phía này ạ.',
          ja: 'エレベーターはこちらです。'
        },
        {
          prompt: 'Thang cuốn ở phía đó ạ.',
          ja: 'エスカレーターはそちらです。'
        },
        {
          prompt: 'Sảnh ở phía kia ạ.',
          ja: 'ロビーはあちらです。'
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      items: [
        {
          prompt: 'Nhà vệ sinh ở đằng kia. (dùng お手洗い)',
          ja: 'お{手|て}{洗|あら}いはあそこです。'
        },
        {
          prompt: 'Điện thoại ở tầng 2.',
          ja: '{電|でん}{話|わ}は{２|に}{階|かい}です。'
        },
        {
          prompt: 'Máy bán hàng tự động ở tầng hầm.',
          ja: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は{地|ち}{下|か}です。'
        },
        {
          prompt: 'Đôi giày này 3.000 yên.',
          ja: 'この{靴|くつ}は{３,０００|さんぜん}{円|えん}です。'
        },
        {
          prompt: 'Phòng họp ở tầng 3.',
          ja: '{会|かい}{議|ぎ}{室|しつ}は{３階|さんがい}です。'
        },
        {
          prompt: 'Quầy bán hàng ở tầng 1.',
          ja: '{売|う}り{場|ば}は{１階|いっかい}です。'
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      items: [
        {
          prompt: 'Nhà vệ sinh ở đâu? (dùng トイレ)',
          ja: 'トイレはどこですか？'
        },
        {
          prompt: 'Quầy lễ tân ở đâu ạ? (lịch sự)',
          ja: '{受|うけ}{付|つけ}はどちらですか？'
        },
        {
          prompt: 'Bạn học trường nào? (hỏi bình thường)',
          ja: '{学|がっ}{校|こう}はどこですか？'
        },
        {
          prompt: 'Anh/chị làm ở công ty nào ạ? (lịch sự)',
          ja: '{会|かい}{社|しゃ}はどちらですか？'
        },
        {
          prompt: 'Nhà anh Yamada ở đâu? (hỏi bình thường)',
          ja: '{山|やま}{田|だ}さんの{家|うち}はどこですか？'
        },
        {
          prompt: 'Cầu thang ở đâu?',
          ja: '{階|かい}{段|だん}はどこですか？'
        },
        {
          prompt: 'Phòng họp ở tầng mấy?',
          ja: '{会|かい}{議|ぎ}{室|しつ}は{何|なん}{階|がい}ですか？'
        }
      ]
    },
    {
      pattern: 'どこ の N ですか',
      items: [
        {
          prompt: 'Đây là giày của nước nào?',
          ja: 'これはどこの{靴|くつ}ですか？'
        },
        {
          prompt: 'Đồng hồ đó của nước nào? (dùng どこのですか) ...Hàng Mỹ.',
          ja: 'その{時|と}{計|けい}はどこのですか？……アメリカのです。'
        },
        {
          prompt: 'Đây là cà vạt của nước nào?',
          ja: 'これはどこのネクタイですか？'
        },
        {
          prompt: 'Đây là rượu vang của nước nào? ...Rượu vang Mỹ.',
          ja: 'これはどこのワインですか？……アメリカのワインです。'
        },
        {
          prompt: 'Cái máy ảnh này của nước nào? (dùng どこのですか) ...Hàng Nhật.',
          ja: 'このカメラはどこのですか？……{日|に}{本|ほん}のです。'
        },
        {
          prompt: 'Rượu vang này của nước nào? (dùng どこのですか)',
          ja: 'このワインはどこのですか？'
        }
      ]
    },
    {
      pattern: 'お + N',
      items: [
        {
          prompt: 'Vị kia là người nước nào ạ? (lịch sự, dùng の, お国)',
          ja: 'あの{方|かた}のお{国|くに}はどちらですか？'
        },
        {
          prompt: 'Anh/chị là người nước nào ạ? (lịch sự, dùng お国) ...Brazil.',
          ja: 'お{国|くに}はどちらですか？……ブラジルです。'
        },
        {
          prompt: 'Nhà vệ sinh ở đâu ạ? (lịch sự, dùng お手洗い)',
          ja: 'お{手|て}{洗|あら}いはどちらですか？'
        },
        {
          prompt: 'Nhà vệ sinh ở phía này ạ. (dùng お手洗い)',
          ja: 'お{手|て}{洗|あら}いはこちらです。'
        },
        {
          prompt: 'Phòng của anh/chị ở đâu ạ? (lịch sự, dùng お部屋)',
          ja: 'お{部|へ}{屋|や}はどちらですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Xin chào quý khách. (trong cửa hàng)',
      ja: 'いらっしゃいませ。'
    },
    {
      prompt: 'Cho tôi cái này.',
      ja: 'これをください。'
    },
    {
      prompt: 'Cái này bao nhiêu tiền?',
      ja: 'これはいくらですか？'
    },
    {
      prompt: 'Cho tôi xem một chút.',
      ja: 'ちょっと{見|み}せてください。'
    },
    {
      prompt: 'Nhờ anh/chị ạ. (nói khi nhờ ai làm gì, đưa đồ cho ai xử lý, ...)',
      ja: 'お{願|ねが}いします。'
    },
    {
      prompt: 'Xin lỗi. / Anh/chị ơi. (khi xin lỗi, gọi nhân viên, bắt chuyện với người lạ, ...)',
      ja: 'すみません。'
    },
    {
      prompt: 'Cảm ơn. (nói ngắn gọn)',
      ja: 'どうも。'
    },
    {
      prompt: 'Vậy thì cho tôi cái này.',
      ja: 'じゃ、これをください。'
    }
  ]
};
