import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson14SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-て ください',
      items: [
        {
          prompt: { vi: 'Anh tắt đèn giúp tôi.' },
          ja: '{電|でん}{気|き}を{消|け}してください。'
        },
        {
          prompt: { vi: 'Trời nóng nên anh mở cửa sổ ra nhé.' },
          ja: '{暑|あつ}いですから、{窓|まど}を{開|あ}けてください。'
        },
        {
          prompt: { vi: 'Không có thời gian đâu. Anh nhanh lên nhé.' },
          ja: '{時|じ}{間|かん}がありません。{急|いそ}いでください。'
        },
        {
          prompt: { vi: 'Anh đợi ở đây nhé.' },
          ja: 'ここで{待|ま}ってください。'
        },
        {
          prompt: { vi: 'Anh cầm giúp tôi cái túi này.' },
          ja: 'このかばんを{持|も}ってください。'
        },
        {
          prompt: { vi: 'Anh giúp tôi với.' },
          ja: '{手|て}{伝|つだ}ってください。'
        },
        {
          prompt: { vi: 'Anh nói chậm thôi nhé.' },
          ja: 'ゆっくり{話|はな}してください。'
        },
        {
          prompt: { vi: 'Anh dừng trước nhà ga nhé.' },
          ja: '{駅|えき}の{前|まえ}で{止|と}めてください。'
        },
        {
          prompt: { vi: 'Anh cho tôi xem hộ chiếu.' },
          ja: 'パスポートを{見|み}せてください。'
        },
        {
          prompt: { vi: 'Mời anh ngồi.' },
          ja: 'どうぞ、{座|すわ}ってください。'
        },
        {
          prompt: { vi: 'Anh chỉ giúp tôi cách dùng máy ảnh này với.' },
          ja: 'このカメラの{使|つか}い{方|かた}を{教|おし}えてください。'
        }
      ]
    },
    {
      pattern: 'V-て います',
      items: [
        {
          prompt: { vi: 'Anh đang làm gì vậy? ...Tôi đang xem phim.' },
          ja: '{何|なに}をしていますか？……{映|えい}{画|が}を{見|み}ています。'
        },
        {
          prompt: { vi: 'Yuki đang nghe nhạc.' },
          ja: 'ゆきさんは{音|おん}{楽|がく}を{聞|き}いています。'
        },
        {
          prompt: { vi: 'Alex đang đợi ở nhà ga.' },
          ja: 'アレックスさんは{駅|えき}で{待|ま}っています。'
        },
        {
          prompt: { vi: 'Maria đang nói chuyện với bạn bè.' },
          ja: 'マリアさんは{友|とも}{達|だち}と{話|はな}しています。'
        },
        {
          prompt: { vi: 'Tôi đang photocopy báo cáo.' },
          ja: 'レポートをコピーしています。'
        },
        {
          prompt: { vi: 'Anh Tanaka không nghỉ. Anh ấy đang làm việc.' },
          ja: '{田|た}{中|なか}さんは{休|やす}んでいません。{働|はたら}いています。'
        }
      ]
    },
    {
      pattern: 'V-ましょうか',
      items: [
        {
          prompt: { vi: 'Tôi mang túi giúp anh/chị nhé?' },
          ja: 'かばんを{持|も}ちましょうか？'
        },
        {
          prompt: { vi: 'Tôi bật điều hòa nhé?' },
          ja: 'エアコンをつけましょうか？'
        },
        {
          prompt: { vi: 'Tôi giúp anh/chị nhé?' },
          ja: '{手|て}{伝|つだ}いましょうか？'
        },
        {
          prompt: { vi: 'Tôi photocopy bản đồ này nhé?' },
          ja: 'この{地|ち}{図|ず}をコピーしましょうか？'
        },
        {
          prompt: { vi: 'Lát nữa tôi cho anh biết câu trả lời nhé?' },
          ja: 'あとで{答|こた}えを{教|おし}えましょうか？'
        }
      ]
    },
    {
      pattern: 'N が V',
      items: [
        {
          prompt: { vi: 'Tuyết đang rơi.' },
          ja: '{雪|ゆき}が{降|ふ}っています。'
        },
        {
          prompt: { vi: 'À, có con mèo đang ngủ.' },
          ja: 'あ、{猫|ねこ}が{寝|ね}ています。'
        },
        {
          prompt: { vi: 'Ơ? Không thấy Yuki đâu nhỉ.' },
          ja: 'あれ？ゆきさんがいませんね。'
        },
        {
          prompt: { vi: 'Ơ? Không thấy chìa khóa đâu.' },
          ja: 'あれ？{鍵|かぎ}がありません。'
        },
        {
          prompt: { vi: 'À, tàu điện đến rồi.' },
          ja: 'あ、{電|でん}{車|しゃ}が{来|き}ました。'
        }
      ]
    },
    {
      pattern: 'すみませんが',
      items: [
        {
          prompt: { vi: 'Xin lỗi, anh lấy giúp tôi lọ muối với.' },
          ja: 'すみませんが、{塩|しお}を{取|と}ってください。'
        },
        {
          prompt: { vi: 'Xin lỗi, anh cho tôi xem bản đồ với.' },
          ja: 'すみませんが、{地|ち}{図|ず}を{見|み}せてください。'
        },
        {
          prompt: { vi: 'Xin lỗi, anh cho tôi biết địa chỉ của khách sạn với.' },
          ja: 'すみませんが、ホテルの{住|じゅう}{所|しょ}を{教|おし}えてください。'
        },
        {
          prompt: { vi: 'Xin lỗi, anh đợi thêm một chút nữa nhé.' },
          ja: 'すみませんが、もう{少|すこ}し{待|ま}ってください。'
        },
        {
          prompt: { vi: 'Xin lỗi, anh chỉ giúp tôi cách viết chữ Hán này với.' },
          ja: 'すみませんが、この{漢|かん}{字|じ}の{書|か}き{方|かた}を{教|おし}えてください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Nào (thúc giục, khuyến khích)' },
      ja: 'さあ。'
    },
    {
      prompt: { vi: 'Ơ? (ngạc nhiên khi thấy điều lạ)' },
      ja: 'あれ？'
    },
    {
      prompt: { vi: 'Anh/Chị rẽ phải ở đèn giao thông nhé.' },
      ja: '{信|しん}{号|ごう}を{右|みぎ}へ{曲|ま}がってください。'
    },
    {
      prompt: { vi: 'Tôi gửi tiền ạ. (khi đưa tiền thanh toán)' },
      ja: 'これでお{願|ねが}いします。'
    },
    {
      prompt: { vi: 'Tiền thừa là 700 yên ạ.' },
      ja: 'お{釣|つ}りは{700|ななひゃく}{円|えん}です。'
    }
  ]
};
