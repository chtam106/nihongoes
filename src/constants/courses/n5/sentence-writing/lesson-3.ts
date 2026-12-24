import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson3SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      items: [
        {
          prompt: { vi: 'Chỗ này là phòng học.' },
          ja: 'ここは {教|きょう}{室|しつ}です。'
        },
        {
          prompt: { vi: 'Chỗ đó là nhà ăn.' },
          ja: 'そこは {食|しょく}{堂|どう}です。'
        },
        {
          prompt: { vi: 'Chỗ kia là văn phòng.' },
          ja: 'あそこは {事|じ}{務|む}{所|しょ}です。'
        },
        {
          prompt: { vi: 'Thang máy ở phía này.' },
          ja: 'エレベーターは こちらです。'
        },
        {
          prompt: { vi: 'Thang cuốn ở phía đó.' },
          ja: 'エスカレーターは そちらです。'
        },
        {
          prompt: { vi: 'Sảnh ở phía kia.' },
          ja: 'ロビーは あちらです。'
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      items: [
        {
          prompt: { vi: 'Nhà vệ sinh ở đằng kia. (dùng お手洗い)' },
          ja: 'お{手|て}{洗|あら}いは あそこです。'
        },
        {
          prompt: { vi: 'Điện thoại ở tầng hai.' },
          ja: '{電|でん}{話|わ}は 2{階|かい}です。'
        },
        {
          prompt: { vi: 'Máy bán hàng tự động ở tầng hầm.' },
          ja: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は {地|ち}{下|か}です。'
        },
        {
          prompt: { vi: 'Đôi giày này 3000 yên.' },
          ja: 'この {靴|くつ}は 3000{円|えん}です。'
        },
        {
          prompt: { vi: 'Phòng họp ở tầng ba.' },
          ja: '{会|かい}{議|ぎ}{室|しつ}は 3{階|がい}です。'
        },
        {
          prompt: { vi: 'Quầy hàng ở tầng một.' },
          ja: '{売|う}り{場|ば}は 1{階|かい}です。'
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      items: [
        {
          prompt: { vi: 'Nhà vệ sinh ở đâu? (dùng トイレ)' },
          ja: 'トイレは どこですか。'
        },
        {
          prompt: { vi: 'Quầy tiếp tân ở đâu ạ?' },
          ja: '{受|うけ}{付|つけ}は どちらですか。'
        },
        {
          prompt: { vi: 'Bạn học trường nào?' },
          ja: '{学|がっ}{校|こう}は どこですか。'
        },
        {
          prompt: { vi: 'Anh/chị làm ở công ty nào ạ? (lịch sự)' },
          ja: '{会|かい}{社|しゃ}は どちらですか。'
        },
        {
          prompt: { vi: 'Nhà bạn ở đâu?' },
          ja: 'うちは どこですか。'
        },
        {
          prompt: { vi: 'Cầu thang ở đâu?' },
          ja: '{階|かい}{段|だん}は どこですか。'
        },
        {
          prompt: { vi: 'Phòng họp ở tầng mấy?' },
          ja: '{会|かい}{議|ぎ}{室|しつ}は {何|なん}{階|がい}ですか。'
        }
      ]
    },
    {
      pattern: 'どこ の N ですか',
      items: [
        {
          prompt: { vi: 'Đây là giày của nước nào?' },
          ja: 'これは どこの {靴|くつ}ですか。'
        },
        {
          prompt: { vi: 'Đồng hồ đó của nước nào? (dùng どこのですか) ...Của Thụy Sĩ.' },
          ja: 'その {時|と}{計|けい}は どこのですか。……スイスのです。'
        },
        {
          prompt: { vi: 'Đây là cà vạt của nước nào?' },
          ja: 'これは どこの ネクタイですか。'
        },
        {
          prompt: { vi: 'Đây là rượu vang của nước nào? ...Rượu vang Pháp.' },
          ja: 'これは どこの ワインですか。……フランスの ワインです。'
        },
        {
          prompt: { vi: 'Cái máy ảnh này của nước nào? (dùng どこのですか) ...Của Nhật.' },
          ja: 'この カメラは どこのですか。……{日|に}{本|ほん}のです。'
        },
        {
          prompt: { vi: 'Rượu vang này của nước nào? (dùng どこのですか)' },
          ja: 'この ワインは どこのですか。'
        }
      ]
    },
    {
      pattern: 'お + N',
      items: [
        {
          prompt: { vi: 'Anh/chị là người nước nào?' },
          ja: 'お{国|くに}は どちらですか。'
        },
        {
          prompt: { vi: 'Anh/chị là người nước nào? ...Brazil.' },
          ja: 'お{国|くに}は どちらですか。……ブラジルです。'
        },
        {
          prompt: { vi: 'Nhà vệ sinh ở đâu ạ? (lịch sự, dùng お手洗い)' },
          ja: 'お{手|て}{洗|あら}いは どちらですか。'
        },
        {
          prompt: { vi: 'Nhà vệ sinh ở phía này. (dùng お手洗い)' },
          ja: 'お{手|て}{洗|あら}いは こちらです。'
        },
        {
          prompt: { vi: 'Phòng của anh/chị ở đâu ạ? (lịch sự)' },
          ja: 'お{部|へ}{屋|や}は どちらですか。'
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
      ja: 'これを ください。'
    },
    {
      prompt: { vi: 'Cái này bao nhiêu tiền?' },
      ja: 'これは いくらですか。'
    },
    {
      prompt: { vi: 'Cho tôi xem một chút.' },
      ja: 'ちょっと みせて ください。'
    },
    {
      prompt: { vi: 'Làm ơn / nhờ bạn.' },
      ja: 'おねがいします。'
    },
    {
      prompt: { vi: 'Xin lỗi. / Làm phiền.' },
      ja: 'すみません。'
    },
    {
      prompt: { vi: 'Cảm ơn. (rút gọn của どうもありがとうございます)' },
      ja: 'どうも。'
    },
    {
      prompt: { vi: 'Thế thì. / Vậy thì.' },
      ja: 'じゃ。'
    }
  ]
};
