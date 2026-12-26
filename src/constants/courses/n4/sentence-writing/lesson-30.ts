import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson30SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 に N2 が V-て あります',
      items: [
        {
          prompt: { vi: 'Trên tường lớp học có dán một tấm áp phích lớn.' },
          ja: '{教|きょう}{室|しつ}の{壁|かべ}に{大|おお}きいポスターがはってあります。'
        },
        {
          prompt: { vi: 'Ở hành lang có treo tờ lịch tháng này.' },
          ja: '{廊|ろう}{下|か}に{今|こん}{月|げつ}のカレンダーが{掛|か}けてあります。'
        },
        {
          prompt: { vi: 'Ở lối vào nhà có trưng một con búp bê đẹp.' },
          ja: '{玄|げん}{関|かん}にきれいな{人|にん}{形|ぎょう}が{飾|かざ}ってあります。'
        },
        {
          prompt: { vi: 'Chính giữa bàn ăn có đặt một bình hoa.' },
          ja: 'テーブルの{真|ま}ん{中|なか}に{花|か}{瓶|びん}が{置|お}いてあります。'
        },
        {
          prompt: { vi: 'Xung quanh hồ có trồng hoa.' },
          ja: '{池|いけ}の{周|まわ}りに{花|はな}が{植|う}えてあります。'
        },
        {
          prompt: { vi: 'Tờ thông báo được để ở góc quầy lễ tân.' },
          ja: 'お{知|し}らせは{受|うけ}{付|つけ}の{隅|すみ}に{置|お}いてあります。'
        }
      ]
    },
    {
      pattern: 'V-て おきます',
      items: [
        {
          prompt: { vi: 'Dùng xong thì hãy để lại chỗ cũ.' },
          ja: '{使|つか}ったら、{元|もと}の{所|ところ}に{戻|もど}しておいてください。'
        },
        {
          prompt: { vi: 'Tôi sẽ mua sẵn đèn pin.' },
          ja: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}を{買|か}っておきます。'
        },
        {
          prompt: { vi: 'Tôi sẽ chuẩn bị sẵn tài liệu cuộc họp.' },
          ja: '{会|かい}{議|ぎ}の{資|し}{料|りょう}を{準|じゅん}{備|び}しておきます。'
        },
        {
          prompt: { vi: 'Trước chuyến du lịch, tôi sẽ đặt sẵn khách sạn.' },
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、ホテルを{予|よ}{約|やく}しておきます。'
        },
        {
          prompt: { vi: 'Tôi sẽ nấu sẵn bữa tối.' },
          ja: '{晩|ばん}ごはんを{作|つく}っておきます。'
        },
        {
          prompt: { vi: 'Ghế cứ để nguyên như thế nhé.' },
          ja: 'いすはそのままにしておいてください。'
        }
      ]
    },
    {
      pattern: 'まだ + affirmative',
      items: [
        {
          prompt: { vi: 'Cửa hàng kia vẫn còn mở cửa.' },
          ja: 'あの{店|みせ}はまだ{開|あ}いています。'
        },
        {
          prompt: { vi: 'Tôi vẫn đang dùng cuốn sách hướng dẫn du lịch này.' },
          ja: 'まだこのガイドブックを{使|つか}っています。'
        },
        {
          prompt: { vi: 'Bảng kế hoạch vẫn còn dán trên tường.' },
          ja: '{予|よ}{定|てい}{表|ひょう}はまだ{壁|かべ}にはってあります。'
        },
        {
          prompt: { vi: 'Đã 11 giờ rồi mà con tôi vẫn còn thức.' },
          ja: 'もう{11|じゅういち}{時|じ}ですが、{子|こ}どもはまだ{起|お}きています。'
        },
        {
          prompt: { vi: 'Trời vẫn còn mưa.' },
          ja: 'まだ{雨|あめ}が{降|ふ}っています。'
        }
      ]
    },
    {
      pattern: 'N とか、N とか',
      items: [
        {
          prompt: { vi: 'Ở siêu thị, tôi đã mua mấy thứ như trái cây, bánh mì.' },
          ja: 'スーパーで{果|くだ}{物|もの}とかパンとかを{買|か}いました。'
        },
        {
          prompt: { vi: 'Trong phòng, tôi đã trưng mấy thứ như búp bê, hoa.' },
          ja: '{部|へ}{屋|や}に{人|にん}{形|ぎょう}とか{花|はな}とかを{飾|かざ}りました。'
        },
        {
          prompt: { vi: 'Ngày nghỉ tôi dọn dẹp, giặt giũ các thứ.' },
          ja: '{休|やす}みの{日|ひ}は{掃|そう}{除|じ}とか{洗|せん}{濯|たく}とかをします。'
        },
        {
          prompt: { vi: 'Về thể thao thì tôi thích mấy môn như bóng đá, quần vợt.' },
          ja: 'スポーツはサッカーとかテニスとかが{好|す}きです。'
        },
        {
          prompt: { vi: 'Tôi đọc báo, tạp chí các thứ.' },
          ja: '{新|しん}{聞|ぶん}とか{雑|ざっ}{誌|し}とかを{読|よ}みます。'
        }
      ]
    },
    {
      pattern: 'Trợ từ + も',
      items: [
        {
          prompt: { vi: 'Ở lối vào nhà cũng có thùng rác.' },
          ja: '{玄|げん}{関|かん}にもごみ{箱|ばこ}があります。'
        },
        {
          prompt: { vi: 'Sách hướng dẫn du lịch thì ở cửa hàng tiện lợi cũng có bán.' },
          ja: 'ガイドブックはコンビニでも{売|う}っています。'
        },
        {
          prompt: { vi: 'Quanh ao cũng có cây.' },
          ja: '{池|いけ}の{周|まわ}りにも{木|き}があります。'
        },
        {
          prompt: { vi: 'Tôi đã ra cả nhà ga nữa, nhưng ví không có ở đó.' },
          ja: '{駅|えき}へも{行|い}きましたが、{財|さい}{布|ふ}はありませんでした。'
        },
        {
          prompt: { vi: 'Tôi đã nói chuyện với cả chị Sato nữa.' },
          ja: '{佐|さ}{藤|とう}さんとも{話|はな}しました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Tôi cũng phải chuẩn bị sẵn mới được. (cách nói tắt)' },
      ja: '{私|わたし}も{準|じゅん}{備|び}しておかないと。'
    }
  ]
};
