import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson29SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-ています (resulting state)',
      items: [
        {
          prompt: { vi: 'Cửa đang mở đấy. Tôi đóng lại nhé?' },
          ja: 'ドアが {開|あ}いていますよ。{閉|し}めましょうか。'
        },
        {
          prompt: { vi: 'Ngân hàng trước ga đã đóng cửa rồi.' },
          ja: '{駅|えき}{前|まえ}の {銀|ぎん}{行|こう}は もう {閉|し}まっていました。'
        },
        {
          prompt: { vi: 'Đèn phòng họp vẫn sáng nhỉ. Chắc vẫn còn ai đó ở trong?' },
          ja: '{会|かい}{議|ぎ}{室|しつ}の {電|でん}{気|き}が ついていますね。まだ だれか いるんでしょうか。'
        },
        {
          prompt: { vi: 'Phòng bên cạnh đã tắt đèn. Chắc đã ngủ rồi.' },
          ja: '{隣|となり}の {部|へ}{屋|や}は {電|でん}{気|き}が {消|き}えています。もう {寝|ね}たんでしょう。'
        },
        {
          prompt: { vi: 'Cái ghế này bị hỏng rồi, đừng ngồi nhé.' },
          ja: 'この いすは {壊|こわ}れていますから、{座|すわ}らないで ください。'
        },
        {
          prompt: { vi: 'Cái túi này bị rách rồi, cho tôi cái mới nhé.' },
          ja: 'この {袋|ふくろ}は {破|やぶ}れていますから、{新|あたら}しいのを ください。'
        },
        {
          prompt: { vi: 'Áo sơ mi của anh bị bung cúc kìa.' },
          ja: 'シャツの ボタンが {外|はず}れていますよ。'
        }
      ]
    },
    {
      pattern: 'V-て しまいました / しまいます',
      items: [
        {
          prompt: { vi: 'Tôi làm rơi bát cơm, vỡ mất rồi.' },
          ja: 'お{茶|ちゃ}{碗|わん}を {落|お}として、{割|わ}って しまいました。'
        },
        {
          prompt: { vi: 'Trong bài phát biểu tôi lỡ nói nhầm tên giám đốc.' },
          ja: 'スピーチで {社|しゃ}{長|ちょう}の {名|な}{前|まえ}を まちがえて しまいました。'
        },
        {
          prompt: { vi: 'Giấy tờ bị dính cà phê bẩn mất rồi. Anh đổi cho tôi bản mới được không?' },
          ja: 'コーヒーで {書|しょ}{類|るい}が {汚|よご}れて しまいました。{新|あたら}しいのと {取|と}り{替|か}えて いただけませんか。'
        },
        {
          prompt: { vi: 'Kính cửa sổ thì tôi đã lau xong rồi.' },
          ja: '{窓|まど}の ガラスは もう ふいて しまいました。'
        },
        {
          prompt: { vi: 'Tôi sẽ dọn xong phòng trước khi khách đến.' },
          ja: 'お{客|きゃく}さんが {来|く}る {前|まえ}に、{部|へ}{屋|や}を {片|かた}づけて しまいます。'
        },
        {
          prompt: { vi: 'Trận động đất tối qua làm đổ cả giá sách.' },
          ja: 'ゆうべの {地|じ}{震|しん}で {本|ほん}{棚|だな}が {倒|たお}れて しまいました。'
        },
        {
          prompt: { vi: 'Ngôi nhà bên cạnh bị cháy rụi trong vụ hỏa hoạn.' },
          ja: '{火|か}{事|じ}で {隣|となり}の {家|いえ}が {燃|も}えて しまいました。'
        }
      ]
    },
    {
      pattern: 'N (place) に {行|い}きます / {来|き}ます / {帰|かえ}ります',

      items: [
        {
          prompt: { vi: 'Nếu mất ví thì hãy đến đồn cảnh sát ngay.' },
          ja: '{財|さい}{布|ふ}を なくしたら、すぐ {交|こう}{番|ばん}に {行|い}って ください。'
        },
        {
          prompt: { vi: 'Nhân viên nhà ga đã đến sân ga ngay giúp tôi.' },
          ja: '{駅|えき}{員|いん}が すぐ ホームに {来|き}て くれました。'
        },
        {
          prompt: { vi: 'Họp xong là tôi về công ty ngay.' },
          ja: '{会|かい}{議|ぎ}が {終|お}わったら、すぐ {会|かい}{社|しゃ}に {帰|かえ}ります。'
        },
        {
          prompt: { vi: 'Phóng viên đã đi về phía tây, nơi xảy ra hỏa hoạn.' },
          ja: 'レポーターは {火|か}{事|じ}の あった {西|にし}の {方|ほう}に {行|い}きました。'
        },
        {
          prompt: { vi: 'Khi nào đến gần ga thì gọi điện cho tôi nhé.' },
          ja: '{駅|えき}の {近|ちか}くに {来|き}たら、{電|でん}{話|わ}して ください。'
        }
      ]
    },
    {
      pattern: 'それ / その / そう',
      items: [
        {
          prompt: { vi: 'Tôi để quên đồ trên tàu mất rồi. ...Thế thì gay quá nhỉ.' },
          ja: '{電|でん}{車|しゃ}に {忘|わす}れ{物|もの}を して しまいました。……それは {大|たい}{変|へん}ですね。'
        },
        {
          prompt: {
            vi: 'Tôi để quên cặp trên chuyến tàu vừa rồi. ...Cái cặp đó trông như thế nào?'
          },
          ja: '{今|いま}の {電|でん}{車|しゃ}に かばんを {忘|わす}れました。……その かばんは どんな かばんですか。'
        },
        {
          prompt: { vi: 'Anh/chị nên trả lời. Vâng, tôi sẽ làm vậy.' },
          ja: '{返|へん}{事|じ}を した ほうが いいですよ。ええ、そう します。'
        },
        {
          prompt: { vi: 'Anh thử tìm kỹ lại một lần nữa xem. ...Vâng, tôi sẽ làm vậy.' },
          ja: 'もう {一|いち}{度|ど} よく {探|さが}して みて ください。……はい、そう します。'
        },
        {
          prompt: { vi: 'Cặp như thế nào? ...Hình như là cái cặp đen cỡ chừng này.' },
          ja: 'どんな かばんですか。……たしか このくらいの {黒|くろ}い かばんです。'
        }
      ]
    },
    {
      pattern: 'ありました',
      items: [
        {
          prompt: { vi: 'Tìm thấy cặp rồi đấy.' },
          ja: 'かばん、ありましたよ。'
        },
        {
          prompt: { vi: 'Đồ quên nằm trên giá hành lý.' },
          ja: '{忘|わす}れ{物|もの}が {網|あみ}{棚|だな}に ありました。'
        },
        {
          prompt: { vi: 'May quá. Nó ở phía bên phải giá để hành lý.' },
          ja: 'よかった。{網|あみ}{棚|だな}の {右|みぎ}{側|がわ}に ありました。'
        },
        {
          prompt: { vi: 'Giấy tờ bị mất tìm thấy rồi, nằm trong ngăn kéo bàn.' },
          ja: 'なくした {書|しょ}{類|るい}、{机|つくえ}の {引|ひ}き{出|だ}しに ありました。'
        },
        {
          prompt: { vi: 'Tìm thấy cốc chưa? ...Rồi, nó ở trên kệ bếp.' },
          ja: 'コップ、ありましたか。……ええ、{台|だい}{所|どころ}の {棚|たな}に ありました。'
        }
      ]
    },
    {
      pattern: 'どこかで / どこかに',
      items: [
        {
          prompt: { vi: 'Tôi đánh rơi ví ở đâu đó.' },
          ja: 'どこかで {財|さい}{布|ふ}を {落|お}としました。'
        },
        {
          prompt: { vi: 'Ở đâu đó có đồn cảnh sát không?' },
          ja: 'どこかに {交|こう}{番|ばん}が ありますか。'
        },
        {
          prompt: { vi: 'Tôi để quên túi ở đâu đó.' },
          ja: 'どこかに かばんを {忘|わす}れました。'
        },
        {
          prompt: { vi: 'Bài hát này tôi đã nghe ở đâu đó rồi.' },
          ja: 'この {歌|うた}は どこかで {聞|き}いた ことが あります。'
        },
        {
          prompt: { vi: 'Có chỗ nào ngồi được không?' },
          ja: 'どこかに {座|すわ}る {所|ところ}は ありませんか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Mời anh/chị đi trước.' },
      ja: 'お{先|さき}に どうぞ。'
    },
    {
      prompt: { vi: 'Ôi, may quá.' },
      ja: 'ああ、よかった。'
    }
  ]
};
