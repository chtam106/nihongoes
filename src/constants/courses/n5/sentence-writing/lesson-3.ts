import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson3SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
      items: [
        {
          prompt: { en: 'This place is the classroom.', vi: 'Chỗ này là phòng học.' },
          ja: 'ここは {教|きょう}{室|しつ}です。'
        },
        {
          prompt: { en: 'That place is the cafeteria.', vi: 'Chỗ đó là nhà ăn.' },
          ja: 'そこは {食|しょく}{堂|どう}です。'
        },
        {
          prompt: { en: 'That place over there is the office.', vi: 'Chỗ kia là văn phòng.' },
          ja: 'あそこは {事|じ}{務|む}{所|しょ}です。'
        },
        {
          prompt: { en: 'The elevator is this way.', vi: 'Thang máy ở phía này.' },
          ja: 'エレベーターは こちらです。'
        },
        {
          prompt: { en: 'The escalator is that way.', vi: 'Thang cuốn ở phía đó.' },
          ja: 'エスカレーターは そちらです。'
        },
        {
          prompt: { en: 'The lobby is over that way.', vi: 'Sảnh ở phía kia.' },
          ja: 'ロビーは あちらです。'
        }
      ]
    },
    {
      pattern: 'N は 〜です',
      items: [
        {
          prompt: {
            en: 'The restroom is over there. (use お手洗い)',
            vi: 'Nhà vệ sinh ở đằng kia. (dùng お手洗い)'
          },
          ja: 'お{手|て}{洗|あら}いは あそこです。'
        },
        {
          prompt: { en: 'The telephone is on the second floor.', vi: 'Điện thoại ở tầng hai.' },
          ja: '{電|でん}{話|わ}は 2{階|かい}です。'
        },
        {
          prompt: {
            en: 'The vending machine is in the basement.',
            vi: 'Máy bán hàng tự động ở tầng hầm.'
          },
          ja: '{自|じ}{動|どう}{販|はん}{売|ばい}{機|き}は {地|ち}{下|か}です。'
        },
        {
          prompt: { en: 'These shoes are 3000 yen.', vi: 'Đôi giày này 3000 yên.' },
          ja: 'この {靴|くつ}は 3000{円|えん}です。'
        },
        {
          prompt: { en: 'The meeting room is on the third floor.', vi: 'Phòng họp ở tầng ba.' },
          ja: '{会|かい}{議|ぎ}{室|しつ}は 3{階|がい}です。'
        },
        {
          prompt: { en: 'The sales floor is on the first floor.', vi: 'Quầy hàng ở tầng một.' },
          ja: '{売|う}り{場|ば}は 1{階|かい}です。'
        }
      ]
    },
    {
      pattern: 'N は どこ / どちら ですか',
      items: [
        {
          prompt: {
            en: 'Where is the toilet? (use トイレ)',
            vi: 'Nhà vệ sinh ở đâu? (dùng トイレ)'
          },
          ja: 'トイレは どこですか。'
        },
        {
          prompt: { en: 'Where is the reception? (polite)', vi: 'Quầy tiếp tân ở đâu ạ?' },
          ja: '{受|うけ}{付|つけ}は どちらですか。'
        },
        {
          prompt: { en: 'Which school do you go to?', vi: 'Bạn học trường nào?' },
          ja: '{学|がっ}{校|こう}は どこですか。'
        },
        {
          prompt: {
            en: 'Which company do you work for? (polite)',
            vi: 'Anh/chị làm ở công ty nào ạ? (lịch sự)'
          },
          ja: '{会|かい}{社|しゃ}は どちらですか。'
        },
        {
          prompt: { en: 'Where is your home?', vi: 'Nhà bạn ở đâu?' },
          ja: 'うちは どこですか。'
        },
        {
          prompt: { en: 'Where are the stairs?', vi: 'Cầu thang ở đâu?' },
          ja: '{階|かい}{段|だん}は どこですか。'
        },
        {
          prompt: { en: 'What floor is the meeting room on?', vi: 'Phòng họp ở tầng mấy?' },
          ja: '{会|かい}{議|ぎ}{室|しつ}は {何|なん}{階|がい}ですか。'
        }
      ]
    },
    {
      pattern: 'どこ の N ですか',
      items: [
        {
          prompt: { en: "Which country's shoes are these?", vi: 'Đây là giày của nước nào?' },
          ja: 'これは どこの {靴|くつ}ですか。'
        },
        {
          prompt: {
            en: 'Where is that watch from? (use どこのですか) ...It is from Switzerland.',
            vi: 'Đồng hồ đó của nước nào? (dùng どこのですか) ...Của Thụy Sĩ.'
          },
          ja: 'その {時|と}{計|けい}は どこのですか。……スイスのです。'
        },
        {
          prompt: { en: "Which country's necktie is this?", vi: 'Đây là cà vạt của nước nào?' },
          ja: 'これは どこの ネクタイですか。'
        },
        {
          prompt: {
            en: "Which country's wine is this? ...It is French wine.",
            vi: 'Đây là rượu vang của nước nào? ...Rượu vang Pháp.'
          },
          ja: 'これは どこの ワインですか。……フランスの ワインです。'
        },
        {
          prompt: {
            en: 'Where is this camera from? (use どこのですか) ...It is from Japan.',
            vi: 'Cái máy ảnh này của nước nào? (dùng どこのですか) ...Của Nhật.'
          },
          ja: 'この カメラは どこのですか。……{日|に}{本|ほん}のです。'
        },
        {
          prompt: {
            en: 'Where is this wine from? (use どこのですか)',
            vi: 'Rượu vang này của nước nào? (dùng どこのですか)'
          },
          ja: 'この ワインは どこのですか。'
        }
      ]
    },
    {
      pattern: 'お + N',
      items: [
        {
          prompt: { en: 'What country are you from?', vi: 'Anh/chị là người nước nào?' },
          ja: 'お{国|くに}は どちらですか。'
        },
        {
          prompt: {
            en: 'What country are you from? ...Brazil.',
            vi: 'Anh/chị là người nước nào? ...Brazil.'
          },
          ja: 'お{国|くに}は どちらですか。……ブラジルです。'
        },
        {
          prompt: {
            en: 'Where is the restroom? (polite, use お手洗い)',
            vi: 'Nhà vệ sinh ở đâu ạ? (lịch sự, dùng お手洗い)'
          },
          ja: 'お{手|て}{洗|あら}いは どちらですか。'
        },
        {
          prompt: {
            en: 'The restroom is this way. (use お手洗い)',
            vi: 'Nhà vệ sinh ở phía này. (dùng お手洗い)'
          },
          ja: 'お{手|て}{洗|あら}いは こちらです。'
        },
        {
          prompt: {
            en: 'Where is your room? (polite)',
            vi: 'Phòng của anh/chị ở đâu ạ? (lịch sự)'
          },
          ja: 'お{部|へ}{屋|や}は どちらですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Welcome. (in a shop)', vi: 'Xin chào quý khách. (trong cửa hàng)' },
      ja: 'いらっしゃいませ。'
    },
    {
      prompt: { en: "I'll take this, please.", vi: 'Cho tôi cái này.' },
      ja: 'これを ください。'
    },
    {
      prompt: { en: 'How much is this?', vi: 'Cái này bao nhiêu tiền?' },
      ja: 'これは いくらですか。'
    },
    {
      prompt: { en: 'Could you show me that for a moment?', vi: 'Cho tôi xem một chút.' },
      ja: 'ちょっと みせて ください。'
    },
    {
      prompt: { en: 'Please. (making a request)', vi: 'Làm ơn / nhờ bạn.' },
      ja: 'おねがいします。'
    },
    {
      prompt: { en: 'Excuse me. / I am sorry.', vi: 'Xin lỗi. / Làm phiền.' },
      ja: 'すみません。'
    },
    {
      prompt: {
        en: 'Thanks. (short for どうもありがとうございます)',
        vi: 'Cảm ơn. (rút gọn của どうもありがとうございます)'
      },
      ja: 'どうも。'
    },
    {
      prompt: { en: 'Well then. / In that case.', vi: 'Thế thì. / Vậy thì.' },
      ja: 'じゃ。'
    }
  ]
};
