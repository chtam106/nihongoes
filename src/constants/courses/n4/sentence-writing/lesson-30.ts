import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson30SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 に N2 が V-て あります',
      items: [
        {
          prompt: {
            en: 'A big poster is put up on the classroom wall.',
            vi: 'Trên tường lớp học có dán một tấm áp phích lớn.'
          },
          ja: '{教|きょう}{室|しつ}の {壁|かべ}に {大|おお}きな ポスターが はって あります。'
        },
        {
          prompt: {
            en: "This month's calendar is hung in the hallway.",
            vi: 'Ở hành lang có treo tờ lịch tháng này.'
          },
          ja: '{廊|ろう}{下|か}に {今|こん}{月|げつ}の カレンダーが {掛|か}けて あります。'
        },
        {
          prompt: {
            en: 'A pretty doll is displayed at the entrance.',
            vi: 'Ở lối vào có trưng một con búp bê đẹp.'
          },
          ja: '{玄|げん}{関|かん}に きれいな {人|にん}{形|ぎょう}が {飾|かざ}って あります。'
        },
        {
          prompt: {
            en: 'A vase has been placed in the middle of the table.',
            vi: 'Giữa bàn có đặt một bình hoa.'
          },
          ja: 'テーブルの {真|ま}ん{中|なか}に {花|か}{瓶|びん}が {置|お}いて あります。'
        },
        {
          prompt: {
            en: 'Cherry trees have been planted around the pond.',
            vi: 'Xung quanh hồ có trồng cây anh đào.'
          },
          ja: '{池|いけ}の {周|まわ}りに {桜|さくら}の {木|き}が {植|う}えて あります。'
        },
        {
          prompt: {
            en: 'The notices have been left in the corner of the reception desk.',
            vi: 'Tờ thông báo được để ở góc quầy lễ tân.'
          },
          ja: 'お{知|し}らせは {受|うけ}{付|つけ}の {隅|すみ}に {置|お}いて あります。'
        }
      ]
    },
    {
      pattern: 'V-て おきます',
      items: [
        {
          prompt: {
            en: 'Please put things back where they were after using them.',
            vi: 'Dùng xong đồ thì hãy để lại chỗ cũ.'
          },
          ja: '{使|つか}った {物|もの}は {元|もと}の {所|ところ}に {戻|もど}して おいて ください。'
        },
        {
          prompt: {
            en: 'I will put water and a flashlight in the emergency kit ahead of time.',
            vi: 'Tôi sẽ cho sẵn nước và đèn pin vào túi khẩn cấp.'
          },
          ja: '{非|ひ}{常|じょう}{袋|ぶくろ}に {水|みず}と {懐|かい}{中|ちゅう}{電|でん}{灯|とう}を {入|い}れて おきます。'
        },
        {
          prompt: {
            en: 'I have already put the winter clothes away.',
            vi: 'Quần áo mùa đông tôi đã cất đi rồi.'
          },
          ja: '{冬|ふゆ}の {服|ふく}は もう しまって おきました。'
        },
        {
          prompt: {
            en: 'I will decide on a hotel before the trip.',
            vi: 'Trước chuyến đi tôi sẽ chọn sẵn khách sạn.'
          },
          ja: '{旅|りょ}{行|こう}の {前|まえ}に、ホテルを {決|き}めて おきます。'
        },
        {
          prompt: {
            en: "I will prepare for tomorrow's class in advance.",
            vi: 'Tôi sẽ chuẩn bị bài trước cho giờ học ngày mai.'
          },
          ja: 'あしたの {授|じゅ}{業|ぎょう}の {予|よ}{習|しゅう}を して おきます。'
        },
        {
          prompt: {
            en: 'I will put the chairs away later, so please leave them as they are.',
            vi: 'Ghế để lát nữa tôi dọn, cứ để nguyên đó nhé.'
          },
          ja: 'いすは {後|あと}で {片|かた}づけますから、そのままに して おいて ください。'
        }
      ]
    },
    {
      pattern: 'まだ + affirmative',
      items: [
        {
          prompt: {
            en: 'The meeting is still going on.',
            vi: 'Cuộc họp vẫn còn diễn ra.'
          },
          ja: 'ミーティングは まだ {続|つづ}いています。'
        },
        {
          prompt: {
            en: 'I am still using the guidebook.',
            vi: 'Tôi vẫn còn dùng sách hướng dẫn.'
          },
          ja: 'まだ ガイドブックを {使|つか}っています。'
        },
        {
          prompt: {
            en: 'The schedule chart is still on the wall.',
            vi: 'Lịch làm việc vẫn còn trên tường.'
          },
          ja: '{予|よ}{定|てい}{表|ひょう}は まだ {壁|かべ}に あります。'
        },
        {
          prompt: {
            en: 'It is already eleven, but the kids are still up.',
            vi: 'Đã 11 giờ rồi mà bọn trẻ vẫn còn thức.'
          },
          ja: 'もう 11{時|じ}ですが、{子|こ}どもは まだ {起|お}きています。'
        },
        {
          prompt: { en: 'It is still raining.', vi: 'Trời vẫn còn mưa.' },
          ja: '{雨|あめ}は まだ {降|ふ}っています。'
        }
      ]
    },
    {
      pattern: 'N とか、N とか',
      items: [
        {
          prompt: {
            en: 'I keep things like a flashlight and water in the emergency kit.',
            vi: 'Trong túi khẩn cấp tôi để sẵn những thứ như đèn pin, nước.'
          },
          ja: '{非|ひ}{常|じょう}{袋|ぶくろ}には {懐|かい}{中|ちゅう}{電|でん}{灯|とう}とか {水|みず}とかを {入|い}れて おきます。'
        },
        {
          prompt: {
            en: 'I decorated the room with things like dolls and flowers.',
            vi: 'Tôi trang trí phòng bằng những thứ như búp bê, hoa.'
          },
          ja: '{部|へ}{屋|や}に {人|にん}{形|ぎょう}とか {花|はな}とかを {飾|かざ}りました。'
        },
        {
          prompt: {
            en: 'On my days off I do things like cleaning and laundry.',
            vi: 'Ngày nghỉ tôi làm những việc như dọn dẹp, giặt giũ.'
          },
          ja: '{休|やす}みの {日|ひ}は {掃|そう}{除|じ}とか {洗|せん}{濯|たく}とかを します。'
        },
        {
          prompt: {
            en: 'As for sports, I like things like soccer and tennis.',
            vi: 'Về thể thao thì tôi thích mấy môn như bóng đá, quần vợt.'
          },
          ja: 'スポーツは サッカーとか テニスとかが {好|す}きです。'
        },
        {
          prompt: {
            en: 'I dislike things like long meetings and lectures.',
            vi: 'Tôi ghét mấy thứ như họp hành, giờ giảng kéo dài.'
          },
          ja: '{長|なが}い {会|かい}{議|ぎ}とか {講|こう}{義|ぎ}とかは {嫌|いや}です。'
        }
      ]
    },
    {
      pattern: 'Trợ từ + も',
      items: [
        {
          prompt: {
            en: 'There is a trash can at the entrance too.',
            vi: 'Lối vào cũng có thùng rác.'
          },
          ja: '{玄|げん}{関|かん}にも ごみ{箱|ばこ}が あります。'
        },
        {
          prompt: {
            en: 'You can also put a schedule on the calendar.',
            vi: 'Trên lịch cũng ghi được kế hoạch.'
          },
          ja: 'カレンダーにも {予|よ}{定|てい}が {書|か}けます。'
        },
        {
          prompt: {
            en: 'There are also trees around the pond.',
            vi: 'Quanh ao cũng có cây.'
          },
          ja: '{池|いけ}の {周|まわ}りにも {木|き}が あります。'
        },
        {
          prompt: {
            en: 'I also tried going to the station, but my wallet was not there.',
            vi: 'Tôi cũng đã thử ra ga, nhưng không thấy ví.'
          },
          ja: '{駅|えき}へも {行|い}って みましたが、{財|さい}{布|ふ}は ありませんでした。'
        },
        {
          prompt: {
            en: 'I run on this road even on rainy days.',
            vi: 'Ngay cả ngày mưa tôi cũng chạy trên con đường này.'
          },
          ja: '{雨|あめ}の {日|ひ}にも この {道|みち}を {走|はし}ります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'In that case I have to prepare one too.',
        vi: 'Thế thì tôi cũng phải chuẩn bị sẵn thôi.'
      },
      ja: 'それで {私|わたし}も {揃|そろ}えなきゃ。'
    }
  ]
};
