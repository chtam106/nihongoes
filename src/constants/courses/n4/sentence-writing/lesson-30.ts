import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson30SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N1 に N2 が V-て あります',
      items: [
        {
          prompt: {
            vi: 'Trên tường lớp học có dán một tấm áp phích lớn.',
            en: 'A big poster has been put up on the classroom wall.'
          },
          ja: '{教|きょう}{室|しつ}の{壁|かべ}に{大|おお}きいポスターがはってあります。'
        },
        {
          prompt: {
            vi: 'Ở hành lang có treo tờ lịch tháng này.',
            en: "This month's calendar has been hung in the hallway."
          },
          ja: '{廊|ろう}{下|か}に{今|こん}{月|げつ}のカレンダーが{掛|か}けてあります。'
        },
        {
          prompt: {
            vi: 'Ở lối vào nhà có trưng một con búp bê đẹp.',
            en: 'A pretty doll has been put on display in the entrance of the house.'
          },
          ja: '{玄|げん}{関|かん}にきれいな{人|にん}{形|ぎょう}が{飾|かざ}ってあります。'
        },
        {
          prompt: {
            vi: 'Chính giữa bàn ăn có đặt một bình hoa.',
            en: 'A vase has been placed in the very middle of the table.'
          },
          ja: 'テーブルの{真|ま}ん{中|なか}に{花|か}{瓶|びん}が{置|お}いてあります。'
        },
        {
          prompt: {
            vi: 'Xung quanh hồ có trồng hoa.',
            en: 'Flowers have been planted around the pond.'
          },
          ja: '{池|いけ}の{周|まわ}りに{花|はな}が{植|う}えてあります。'
        },
        {
          prompt: {
            vi: 'Tờ thông báo được để ở góc quầy lễ tân.',
            en: 'The notice has been placed on the corner of the reception desk.'
          },
          ja: 'お{知|し}らせは{受|うけ}{付|つけ}の{隅|すみ}に{置|お}いてあります。'
        }
      ]
    },
    {
      pattern: 'V-て おきます',
      items: [
        {
          prompt: {
            vi: 'Dùng xong thì hãy để lại chỗ cũ.',
            en: "When you've finished using it, please put it back where it was."
          },
          ja: '{使|つか}ったら、{元|もと}の{所|ところ}に{戻|もど}しておいてください。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ mua sẵn đèn pin.',
            en: "I'll buy a flashlight ahead of time."
          },
          ja: '{懐|かい}{中|ちゅう}{電|でん}{灯|とう}を{買|か}っておきます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ chuẩn bị sẵn tài liệu cuộc họp.',
            en: "I'll prepare the meeting materials ahead of time."
          },
          ja: '{会|かい}{議|ぎ}の{資|し}{料|りょう}を{準|じゅん}{備|び}しておきます。'
        },
        {
          prompt: {
            vi: 'Trước chuyến du lịch, tôi sẽ đặt sẵn khách sạn.',
            en: "Before the trip, I'll reserve a hotel ahead of time."
          },
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、ホテルを{予|よ}{約|やく}しておきます。'
        },
        {
          prompt: {
            vi: 'Tôi sẽ nấu sẵn bữa tối.',
            en: "I'll make dinner ahead of time."
          },
          ja: '{晩|ばん}ごはんを{作|つく}っておきます。'
        },
        {
          prompt: {
            vi: 'Ghế cứ để nguyên như thế nhé.',
            en: 'Please leave the chairs as they are.'
          },
          ja: 'いすはそのままにしておいてください。'
        }
      ]
    },
    {
      pattern: 'まだ + affirmative',
      items: [
        {
          prompt: {
            vi: 'Cửa hàng kia vẫn còn mở cửa.',
            en: 'That store over there is still open.'
          },
          ja: 'あの{店|みせ}はまだ{開|あ}いています。'
        },
        {
          prompt: {
            vi: 'Tôi vẫn đang dùng cuốn sách hướng dẫn du lịch này.',
            en: "I'm still using this guidebook."
          },
          ja: 'まだこのガイドブックを{使|つか}っています。'
        },
        {
          prompt: {
            vi: 'Bảng kế hoạch vẫn còn dán trên tường.',
            en: 'The schedule is still up on the wall. (someone put it up)'
          },
          ja: '{予|よ}{定|てい}{表|ひょう}はまだ{壁|かべ}にはってあります。'
        },
        {
          prompt: {
            vi: 'Đã 11 giờ rồi mà con tôi vẫn còn thức.',
            en: "It's already 11 o'clock, but my child is still awake."
          },
          ja: 'もう{１１|じゅういち}{時|じ}ですが、{子|こ}どもはまだ{起|お}きています。'
        },
        {
          prompt: {
            vi: 'Trời vẫn còn mưa.',
            en: "It's still raining."
          },
          ja: 'まだ{雨|あめ}が{降|ふ}っています。'
        }
      ]
    },
    {
      pattern: 'N とか、N とか',
      items: [
        {
          prompt: {
            vi: 'Ở siêu thị, tôi đã mua mấy thứ như trái cây, bánh mì.',
            en: 'I bought things like fruit and bread at the supermarket.'
          },
          ja: 'スーパーで{果|くだ}{物|もの}とかパンとかを{買|か}いました。'
        },
        {
          prompt: {
            vi: 'Trong phòng, tôi đã trưng mấy thứ như búp bê, hoa.',
            en: 'I displayed things like dolls and flowers in my room.'
          },
          ja: '{部|へ}{屋|や}に{人|にん}{形|ぎょう}とか{花|はな}とかを{飾|かざ}りました。'
        },
        {
          prompt: {
            vi: 'Ngày nghỉ tôi dọn dẹp, giặt giũ các thứ.',
            en: 'On my days off, I do things like cleaning and laundry.'
          },
          ja: '{休|やす}みの{日|ひ}は{掃|そう}{除|じ}とか{洗|せん}{濯|たく}とかをします。'
        },
        {
          prompt: {
            vi: 'Về thể thao thì tôi thích mấy môn như bóng đá, quần vợt.',
            en: 'As for sports, I like things like soccer and tennis.'
          },
          ja: 'スポーツはサッカーとかテニスとかが{好|す}きです。'
        },
        {
          prompt: {
            vi: 'Tôi đọc báo, tạp chí các thứ.',
            en: 'I read things like newspapers and magazines.'
          },
          ja: '{新|しん}{聞|ぶん}とか{雑|ざっ}{誌|し}とかを{読|よ}みます。'
        }
      ]
    },
    {
      pattern: 'Particle + も',
      items: [
        {
          prompt: {
            vi: 'Ở lối vào nhà cũng có thùng rác.',
            en: 'There is a trash can in the entrance of the house too.'
          },
          ja: '{玄|げん}{関|かん}にもごみ{箱|ばこ}があります。'
        },
        {
          prompt: {
            vi: 'Sách hướng dẫn du lịch thì ở cửa hàng tiện lợi cũng có bán.',
            en: 'They sell guidebooks at convenience stores too.'
          },
          ja: 'ガイドブックはコンビニでも{売|う}っています。'
        },
        {
          prompt: {
            vi: 'Quanh ao cũng có cây.',
            en: 'There are trees around the pond too.'
          },
          ja: '{池|いけ}の{周|まわ}りにも{木|き}があります。'
        },
        {
          prompt: {
            vi: 'Tôi đã ra cả nhà ga nữa, nhưng ví không có ở đó.',
            en: "I went to the station too, but my wallet wasn't there."
          },
          ja: '{駅|えき}へも{行|い}きましたが、{財|さい}{布|ふ}はありませんでした。'
        },
        {
          prompt: {
            vi: 'Tôi đã nói chuyện với cả chị Sato nữa.',
            en: 'I talked with Ms. Sato too.'
          },
          ja: '{佐|さ}{藤|とう}さんとも{話|はな}しました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi cũng phải chuẩn bị sẵn mới được. (cách nói tắt)',
        en: 'I have to get things ready too. (shortened expression)'
      },
      ja: '{私|わたし}も{準|じゅん}{備|び}しておかないと。'
    }
  ]
};
