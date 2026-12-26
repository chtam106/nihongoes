import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson3SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      items: [
        {
          prompt: { vi: 'Chỗ này là phòng học.' },
          ja: 'ここは{教|きょう}{室|しつ}です。'
        },
        {
          prompt: { vi: 'Chỗ đó là nhà ăn.' },
          ja: 'そこは{食|しょく}{堂|どう}です。'
        },
        {
          prompt: { vi: 'Chỗ kia là văn phòng.' },
          ja: 'あそこは{事|じ}{務|む}{所|しょ}です。'
        },
        {
          prompt: { vi: 'Thang máy ở phía này.' },
          ja: 'エレベーターはこちらです。'
        },
        {
          prompt: { vi: 'Thang cuốn ở phía đó.' },
          ja: 'エスカレーターはそちらです。'
        },
        {
          prompt: { vi: 'Sảnh ở phía kia.' },
          ja: 'ロビーはあちらです。'
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      items: [
        {
          prompt: { vi: 'Nhà vệ sinh ở đằng kia. (dùng お手洗い)' },
          ja: 'お{手|て}{洗|あら}いはあそこです。'
        },
        {
          prompt: { vi: 'Điện thoại ở tầng 2.' },
          ja: '{電|でん}{話|わ}は{2|に}{階|かい}です。'
        },
        {
          prompt: { vi: 'Máy bán hàng tự động ở tầng hầm.' },
          ja: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は{地|ち}{下|か}です。'
        },
        {
          prompt: { vi: 'Đôi giày này 3.000 yên.' },
          ja: 'この{靴|くつ}は{3,000|さんぜん}{円|えん}です。'
        },
        {
          prompt: { vi: 'Phòng họp ở tầng 3.' },
          ja: '{会|かい}{議|ぎ}{室|しつ}は{3階|さんがい}です。'
        },
        {
          prompt: { vi: 'Quầy bán hàng ở tầng 1.' },
          ja: '{売|う}り{場|ば}は{1階|いっかい}です。'
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      items: [
        {
          prompt: { vi: 'Nhà vệ sinh ở đâu? (dùng トイレ)' },
          ja: 'トイレはどこですか？'
        },
        {
          prompt: { vi: 'Quầy lễ tân ở đâu ạ? (lịch sự)' },
          ja: '{受|うけ}{付|つけ}はどちらですか？'
        },
        {
          prompt: { vi: 'Bạn học trường nào?' },
          ja: '{学|がっ}{校|こう}はどこですか？'
        },
        {
          prompt: { vi: 'Anh/chị làm ở công ty nào ạ? (lịch sự)' },
          ja: '{会|かい}{社|しゃ}はどちらですか？'
        },
        {
          prompt: { vi: 'Nhà bạn ở đâu?' },
          ja: '{家|うち}はどこですか？'
        },
        {
          prompt: { vi: 'Cầu thang ở đâu?' },
          ja: '{階|かい}{段|だん}はどこですか？'
        },
        {
          prompt: { vi: 'Phòng họp ở tầng mấy?' },
          ja: '{会|かい}{議|ぎ}{室|しつ}は{何|なん}{階|がい}ですか？'
        }
      ]
    },
    {
      pattern: 'どこ の N ですか',
      items: [
        {
          prompt: { vi: 'Đây là giày của nước nào?' },
          ja: 'これはどこの{靴|くつ}ですか？'
        },
        {
          prompt: { vi: 'Đồng hồ đó của nước nào? (dùng どこのですか) ...Của Mỹ.' },
          ja: 'その{時|と}{計|けい}はどこのですか？……アメリカのです。'
        },
        {
          prompt: { vi: 'Đây là cà vạt của nước nào?' },
          ja: 'これはどこのネクタイですか？'
        },
        {
          prompt: { vi: 'Đây là rượu vang của nước nào? ...Rượu vang Mỹ.' },
          ja: 'これはどこのワインですか？……アメリカのワインです。'
        },
        {
          prompt: { vi: 'Cái máy ảnh này của nước nào? (dùng どこのですか) ...Của Nhật.' },
          ja: 'このカメラはどこのですか？……{日|に}{本|ほん}のです。'
        },
        {
          prompt: { vi: 'Rượu vang này của nước nào? (dùng どこのですか)' },
          ja: 'このワインはどこのですか？'
        }
      ]
    },
    {
      pattern: 'お + N',
      items: [
        {
          prompt: { vi: 'Anh Miller là người nước nào ạ? (lịch sự, dùng お国)' },
          ja: 'ミラーさんのお{国|くに}はどちらですか？'
        },
        {
          prompt: { vi: 'Anh/chị là người nước nào ạ? (lịch sự, dùng お国) ...Brazil.' },
          ja: 'お{国|くに}はどちらですか？……ブラジルです。'
        },
        {
          prompt: { vi: 'Nhà vệ sinh ở đâu ạ? (lịch sự, dùng お手洗い)' },
          ja: 'お{手|て}{洗|あら}いはどちらですか？'
        },
        {
          prompt: { vi: 'Nhà vệ sinh ở phía này. (dùng お手洗い)' },
          ja: 'お{手|て}{洗|あら}いはこちらです。'
        },
        {
          prompt: { vi: 'Phòng của anh/chị ở đâu ạ? (lịch sự)' },
          ja: 'お{部|へ}{屋|や}はどちらですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Xin chào quý khách. (trong cửa hàng)' },
      ja: 'いらっしゃいませ。'
    },
    {
      prompt: { vi: 'Cho tôi cái này.' },
      ja: 'これをください。'
    },
    {
      prompt: { vi: 'Cái này bao nhiêu tiền?' },
      ja: 'これはいくらですか？'
    },
    {
      prompt: { vi: 'Cho tôi xem một chút.' },
      ja: 'ちょっと{見|み}せてください。'
    },
    {
      prompt: { vi: 'Nhờ anh/chị ạ. / Làm ơn.' },
      ja: 'お{願|ねが}いします。'
    },
    {
      prompt: { vi: 'Xin lỗi. / Làm phiền anh/chị.' },
      ja: 'すみません。'
    },
    {
      prompt: { vi: 'Cảm ơn. (rút gọn của どうもありがとうございます)' },
      ja: 'どうも。'
    },
    {
      prompt: { vi: 'Vậy thì cho tôi cái này.' },
      ja: 'じゃ、これをください。'
    }
  ]
};
