import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson29SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-ています (resulting state)',
      items: [
        {
          prompt: { vi: 'Cửa đang mở đấy. Tôi đóng lại nhé?' },
          ja: 'ドアが{開|あ}いていますよ。{閉|し}めましょうか？'
        },
        {
          prompt: { vi: 'Siêu thị đang đóng cửa nên mình mua ở cửa hàng tiện lợi nhé.' },
          ja: 'スーパーは{閉|し}まっていますから、コンビニで{買|か}いましょう。'
        },
        {
          prompt: { vi: 'Đèn phòng họp đang sáng nên anh tắt đi nhé.' },
          ja: '{会|かい}{議|ぎ}{室|しつ}の{電|でん}{気|き}がついていますから、{消|け}してください。'
        },
        {
          prompt: { vi: 'Đèn phòng bên cạnh đang tắt.' },
          ja: '{隣|となり}の{部|へ}{屋|や}の{電|でん}{気|き}が{消|き}えています。'
        },
        {
          prompt: { vi: 'Cái ghế này bị hỏng nên anh đừng ngồi nhé.' },
          ja: 'このいすは{壊|こわ}れていますから、{座|すわ}らないでください。'
        },
        {
          prompt: { vi: 'Cái túi này bị rách nên cho tôi cái mới nhé.' },
          ja: 'この{袋|ふくろ}は{破|やぶ}れていますから、{新|あたら}しいのをください。'
        },
        {
          prompt: { vi: 'Áo sơ mi của anh bị bung cúc kìa.' },
          ja: 'シャツのボタンが{外|はず}れていますよ。'
        }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      items: [
        {
          prompt: { vi: 'Cái đĩa quý vỡ mất rồi.' },
          ja: '{大|たい}{切|せつ}なお{皿|さら}が{割|わ}れてしまいました。'
        },
        {
          prompt: { vi: 'Trong bài phát biểu tôi lỡ nói nhầm tên giám đốc.' },
          ja: 'スピーチで{社|しゃ}{長|ちょう}の{名|な}{前|まえ}をまちがえてしまいました。'
        },
        {
          prompt: { vi: 'Giấy tờ bị bẩn mất rồi.' },
          ja: '{書|しょ}{類|るい}が{汚|よご}れてしまいました。'
        },
        {
          prompt: { vi: 'Kính cửa sổ thì tôi đã lau xong rồi.' },
          ja: '{窓|まど}のガラスはもうふいてしまいました。'
        },
        {
          prompt: { vi: 'Chậm nhất là thứ bảy tôi sẽ dọn xong phòng.' },
          ja: '{土|ど}{曜|よう}{日|び}までに{部|へ}{屋|や}を{片|かた}づけてしまいます。'
        },
        {
          prompt: { vi: 'Giá sách bị đổ mất rồi.' },
          ja: '{本|ほん}{棚|だな}が{倒|たお}れてしまいました。'
        },
        {
          prompt: { vi: 'Cuốn sách này tôi đọc xong rồi.' },
          ja: 'この{本|ほん}はもう{読|よ}んでしまいました。'
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',
      items: [
        {
          prompt: { vi: 'Nếu mất ví thì hãy đến đồn cảnh sát ngay.' },
          ja: '{財|さい}{布|ふ}を{無|な}くしたら、すぐ{交|こう}{番|ばん}に{行|い}ってください。'
        },
        {
          prompt: { vi: 'Tuần sau bạn tôi đến Nhật.' },
          ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}が{日|に}{本|ほん}に{来|き}ます。'
        },
        {
          prompt: { vi: 'Họp xong là tôi về nhà ngay.' },
          ja: '{会|かい}{議|ぎ}が{終|お}わったら、すぐ{家|うち}に{帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Tháng sau tôi về nước.' },
          ja: '{来|らい}{月|げつ}、{国|くに}に{帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Hôm qua tôi đi bệnh viện.' },
          ja: 'きのう{病|びょう}{院|いん}に{行|い}きました。'
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      items: [
        {
          prompt: { vi: 'Thế thì gay quá nhỉ. (đáp lại câu "Tôi đánh rơi ví rồi.")' },
          ja: 'それは{大|たい}{変|へん}ですね。'
        },
        {
          prompt: {
            vi: 'Quyển sách đó có khó không? (hỏi tiếp khi nghe câu "Hôm qua tôi mua một quyển sách.")'
          },
          ja: 'その{本|ほん}は{難|むずか}しいですか？'
        },
        {
          prompt: { vi: 'Thế thì may quá nhỉ. (đáp lại câu "Tôi tìm thấy ví rồi.")' },
          ja: 'それはよかったですね。'
        },
        {
          prompt: { vi: 'Anh tìm kỹ lại một lần nữa đi. ...Vâng, tôi sẽ làm vậy.' },
          ja: 'もう{一|いち}{度|ど}よく{探|さが}してください。……はい、そうします。'
        },
        {
          prompt: { vi: 'Tôi cũng biết người đó. (đáp lại câu "Hôm qua tôi gặp thầy Watt.")' },
          ja: '{私|わたし}もその{人|ひと}を{知|し}っています。'
        }
      ]
    },
    {
      pattern: 'ありました',
      items: [
        { prompt: { vi: 'Tìm thấy rồi đấy.' }, ja: 'ありましたよ。' },
        {
          prompt: { vi: 'Tìm thấy ở trong cặp rồi.' },
          ja: 'かばんの{中|なか}にありました。'
        },
        {
          prompt: { vi: 'Ôi, may quá. Tìm thấy ở đồn cảnh sát rồi.' },
          ja: 'ああ、よかった。{交|こう}{番|ばん}にありました。'
        },
        {
          prompt: { vi: 'Anh tìm thấy kính ở đâu thế?' },
          ja: '{眼|め}{鏡|がね}はどこにありましたか？'
        },
        {
          prompt: { vi: 'Không, không tìm thấy ví.' },
          ja: 'いいえ、{財|さい}{布|ふ}はありませんでした。'
        }
      ]
    },
    {
      pattern: 'どこかで / どこかに',
      items: [
        {
          prompt: { vi: 'Tôi đánh rơi ví ở đâu đó mất rồi.' },
          ja: 'どこかで{財|さい}{布|ふ}を{落|お}としてしまいました。'
        },
        {
          prompt: { vi: 'Có chỗ nào có đồn cảnh sát không? (dùng どこか)' },
          ja: 'どこかに{交|こう}{番|ばん}がありますか？'
        },
        {
          prompt: { vi: 'Tôi để quên cặp ở đâu đó mất rồi.' },
          ja: 'どこかにかばんを{忘|わす}れてしまいました。'
        },
        {
          prompt: { vi: 'Bài hát này tôi đã nghe ở đâu đó rồi.' },
          ja: 'この{歌|うた}はどこかで{聞|き}いたことがあります。'
        },
        { prompt: { vi: 'Chúng ta nghỉ ở đâu đó đi.' }, ja: 'どこかで{休|やす}みましょう。' }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Mời anh/chị cứ về trước. (cũng dùng khi mời đi trước, làm trước)' },
      ja: 'お{先|さき}にどうぞ。'
    },
    { prompt: { vi: 'Tôi không nhớ.' }, ja: '{覚|おぼ}えていません。' },
    { prompt: { vi: 'Ôi, may quá.' }, ja: 'ああ、よかった。' }
  ]
};
