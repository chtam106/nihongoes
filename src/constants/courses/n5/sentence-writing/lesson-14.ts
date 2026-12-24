import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson14SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-て ください',
      items: [
        {
          prompt: { vi: 'Tối quá nhỉ. Hãy bật đèn lên.' },
          ja: '{暗|くら}いですね。{電|でん}{気|き}を {付|つ}けて ください。'
        },
        {
          prompt: { vi: 'Nóng quá, hãy mở cửa sổ ra.' },
          ja: '{暑|あつ}いですから、{窓|まど}を {開|あ}けて ください。'
        },
        {
          prompt: { vi: 'Hãy vội một chút.' },
          ja: 'ちょっと {急|いそ}いで ください。'
        },
        {
          prompt: { vi: 'Hãy đợi ở đây.' },
          ja: 'ここで {待|ま}って ください。'
        },
        {
          prompt: { vi: 'Hãy mang túi này giúp tôi.' },
          ja: 'この かばんを {持|も}って ください。'
        },
        {
          prompt: { vi: 'Hãy giúp tôi.' },
          ja: '{手|て}{伝|つだ}って ください。'
        },
        {
          prompt: { vi: 'Hãy nói chậm.' },
          ja: 'ゆっくり {話|はな}して ください。'
        },
        {
          prompt: { vi: 'Hãy đỗ xe ở đây.' },
          ja: 'ここに {車|くるま}を {止|と}めて ください。'
        },
        {
          prompt: { vi: 'Hãy đưa hộ chiếu cho tôi xem.' },
          ja: 'パスポートを {見|み}せて ください。'
        },
        {
          prompt: { vi: 'Hãy viết tên.' },
          ja: '{名|な}{前|まえ}を {書|か}いて ください。'
        },
        {
          prompt: { vi: 'Hãy chỉ tôi cách dùng máy tính này.' },
          ja: 'この パソコンの {使|つか}い{方|かた}を {教|おし}えて ください。'
        }
      ]
    },
    {
      pattern: 'V-て います',
      items: [
        {
          prompt: { vi: 'Bây giờ trời đang mưa.' },
          ja: '{今|いま} {雨|あめ}が {降|ふ}っています。'
        },
        {
          prompt: { vi: 'Yuki đang dùng máy tính.' },
          ja: 'ゆきさんは パソコンを {使|つか}っています。'
        },
        {
          prompt: { vi: 'Alex đang đợi ở nhà ga.' },
          ja: 'アレックスさんは {駅|えき}で {待|ま}っています。'
        },
        {
          prompt: { vi: 'Maria đang nói chuyện với bạn bè.' },
          ja: 'マリアさんは {友|とも}{達|だち}と {話|はな}しています。'
        },
        {
          prompt: { vi: 'Tôi đang phô-tô tài liệu.' },
          ja: '{今|いま} {資|し}{料|りょう}を コピーしています。'
        },
        {
          prompt: { vi: 'Anh Tanaka không ngồi. Anh ấy đang đứng.' },
          ja: '{田|た}{中|なか}さんは {座|すわ}っていません。{立|た}っています。'
        }
      ]
    },
    {
      pattern: 'V-ましょうか',
      items: [
        {
          prompt: { vi: 'Tôi mang túi giúp anh/chị nhé?' },
          ja: 'かばんを {持|も}ちましょうか。'
        },
        {
          prompt: { vi: 'Tôi bật điều hòa nhé?' },
          ja: 'エアコンを {付|つ}けましょうか。'
        },
        {
          prompt: { vi: 'Tôi giúp anh/chị nhé?' },
          ja: '{手|て}{伝|つだ}いましょうか。'
        },
        {
          prompt: { vi: 'Tôi phô-tô bản đồ này nhé?' },
          ja: 'この {地|ち}{図|ず}を コピーしましょうか。'
        },
        {
          prompt: { vi: 'Sau tôi nói câu trả lời nhé?' },
          ja: 'あとで {答|こた}えを {教|おし}えましょうか。'
        }
      ]
    },
    {
      pattern: 'N が V',
      items: [
        {
          prompt: { vi: 'Trời đang tuyết.' },
          ja: '{雪|ゆき}が {降|ふ}っています。'
        },
        {
          prompt: { vi: 'Xin lỗi, có chút vấn đề.' },
          ja: 'すみません、ちょっと {問|もん}{題|だい}が あります。'
        },
        {
          prompt: { vi: 'Ơ? Không thấy Yuki đâu nhỉ.' },
          ja: 'あれ？ゆきさんが いませんね。'
        },
        {
          prompt: { vi: 'Ơ? Không thấy cái ví đâu.' },
          ja: 'あれ？{財|さい}{布|ふ}が ありません。'
        },
        {
          prompt: { vi: 'Tàu đến rồi kìa. Nhanh lên!' },
          ja: '{電|でん}{車|しゃ}が {来|き}ましたよ。{急|いそ}いで ください。'
        }
      ]
    },
    {
      pattern: 'すみませんが',
      items: [
        {
          prompt: { vi: 'Xin lỗi, hãy chuyển muối giúp tôi.' },
          ja: 'すみませんが、{塩|しお}を {取|と}って ください。'
        },
        {
          prompt: { vi: 'Xin lỗi, hãy đưa hộ chiếu cho xem.' },
          ja: 'すみませんが、パスポートを {見|み}せて ください。'
        },
        {
          prompt: { vi: 'Xin lỗi, hãy cho tôi biết tên.' },
          ja: 'すみませんが、{名|な}{前|まえ}を {教|おし}えて ください。'
        },
        {
          prompt: { vi: 'Xin lỗi, hãy đợi thêm một chút.' },
          ja: 'すみませんが、もう {少|すこ}し {待|ま}って ください。'
        },
        {
          prompt: { vi: 'Xin lỗi, hãy chỉ tôi cách viết chữ Hán này.' },
          ja: 'すみませんが、この {漢|かん}{字|じ}の {書|か}き{方|かた}を {教|おし}えて ください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Thôi, nào (thúc giục, khuyến khích)' },
      ja: 'さあ。'
    },
    {
      prompt: { vi: 'Ô? (ngạc nhiên khi thấy điều lạ)' },
      ja: 'あれ？'
    },
    {
      prompt: { vi: 'Anh/Chị hãy rẽ phải ở đèn tín hiệu.' },
      ja: '{信|しん}{号|ごう}を {右|みぎ}へ {曲|ま}がってください。'
    },
    {
      prompt: { vi: 'Tôi trả bằng tiền này nhé. (khi đưa tiền thanh toán)' },
      ja: 'これで お{願|ねが}いします。'
    },
    {
      prompt: { vi: 'tiền thừa, tiền thối lại' },
      ja: 'お{釣|つ}り'
    }
  ]
};
