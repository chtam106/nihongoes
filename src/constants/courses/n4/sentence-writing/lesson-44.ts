import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson44SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-ます すぎます / Adj すぎます',
      items: [
        {
          prompt: { vi: 'Tối qua uống quá chén nên giờ đau đầu.' },
          ja: 'ゆうべ {飲|の}みすぎて、{頭|あたま}が {痛|いた}いです。'
        },
        {
          prompt: { vi: 'Cười nhiều quá đến đau cả bụng.' },
          ja: '{笑|わら}いすぎて、おなかが {痛|いた}く なりました。'
        },
        {
          prompt: { vi: 'Cuối tuần ngủ nhiều quá nên lại thấy mệt hơn.' },
          ja: '{週|しゅう}{末|まつ}に {寝|ね}すぎて、かえって {疲|つか}れました。'
        },
        {
          prompt: { vi: 'Cà phê này đặc quá, không uống được.' },
          ja: 'この コーヒーは {濃|こ}すぎて {飲|の}めません。'
        },
        {
          prompt: { vi: 'Món canh này hơi nhạt quá nhỉ.' },
          ja: 'この スープは {少|すこ}し {薄|うす}すぎますね。'
        },
        {
          prompt: { vi: 'Quyển sách này dày quá, không vừa cặp.' },
          ja: 'この {本|ほん}は {厚|あつ}すぎて、かばんに {入|はい}りません。'
        },
        {
          prompt: { vi: 'Phòng này chật quá, không kê được giường.' },
          ja: 'この {部|へ}{屋|や}は {狭|せま}すぎて、ベッドが {置|お}けません。'
        }
      ]
    },
    {
      pattern: 'V-ます やすい / V-ます にくい',
      items: [
        {
          prompt: { vi: 'Áo sơ mi này mỏng nên mau khô.' },
          ja: 'この シャツは {薄|うす}くて {乾|かわ}きやすいです。'
        },
        {
          prompt: { vi: 'Ngày mưa sàn dễ trơn, hãy cẩn thận.' },
          ja: '{雨|あめ}の {日|ひ}は {床|ゆか}が {滑|すべ}りやすいですから、{気|き}を つけて ください。'
        },
        {
          prompt: { vi: 'Ngã tư này dễ xảy ra tai nạn.' },
          ja: 'この {交|こう}{差|さ}{点|てん}は {事|じ}{故|こ}が {起|お}きやすいです。'
        },
        {
          prompt: { vi: 'Cây bút này nhẹ nên dễ viết.' },
          ja: 'この ペンは {軽|かる}くて {書|か}きやすいです。'
        },
        {
          prompt: { vi: 'Tấm bản đồ này chữ to nên dễ xem.' },
          ja: 'この {地|ち}{図|ず}は {字|じ}が {大|おお}きくて {見|み}やすいです。'
        }
      ]
    },
    {
      pattern: 'V-ます にくい',
      items: [
        {
          prompt: { vi: 'Chiếc áo khoác này khó bị ướt khi mưa.' },
          ja: 'この コートは {雨|あめ}に ぬれにくいです。'
        },
        {
          prompt: { vi: 'Cái kéo này khó dùng.' },
          ja: 'この はさみは {使|つか}いにくいです。'
        },
        {
          prompt: { vi: 'Tên người Nhật khó nhớ.' },
          ja: '{日|に}{本|ほん}{人|じん}の {名|な}{前|まえ}は {覚|おぼ}えにくいです。'
        },
        {
          prompt: { vi: 'Cốc này khó vỡ nên an toàn.' },
          ja: 'この コップは {割|わ}れにくくて、{安|あん}{全|ぜん}です。'
        },
        {
          prompt: { vi: 'Đường này khó đi nên nguy hiểm.' },
          ja: 'この {道|みち}は {歩|ある}きにくくて、{危|き}{険|けん}です。'
        }
      ]
    },
    {
      pattern: 'N を Adj く/に します',
      items: [
        {
          prompt: { vi: 'Tôi bật điều hòa cho phòng dễ chịu.' },
          ja: 'エアコンで {部|へ}{屋|や}を {快|かい}{適|てき}に しました。'
        },
        {
          prompt: { vi: 'Tôi sẽ tăng lượng thức ăn lên gấp đôi.' },
          ja: 'おかずの {量|りょう}を 2{倍|ばい}に します。'
        },
        {
          prompt: { vi: 'Pha cà phê loãng hơn một chút giúp tôi.' },
          ja: 'コーヒーを もう {少|すこ}し {薄|うす}く して ください。'
        },
        {
          prompt: { vi: 'Hãy vặn nhỏ tiếng ti vi.' },
          ja: 'テレビの {音|おと}を {小|ちい}さく して ください。'
        },
        {
          prompt: { vi: 'Sắp có em bé nên chúng tôi đã làm cho căn phòng an toàn.' },
          ja: '{子|こ}どもが {生|う}まれるので、{部|へ}{屋|や}を {安|あん}{全|ぜん}に しました。'
        }
      ]
    },
    {
      pattern: 'N に します',
      items: [
        {
          prompt: { vi: 'Tôi chọn phòng đơn.' },
          ja: '{部|へ}{屋|や}は シングルに します。'
        },
        {
          prompt: { vi: 'Tôi chọn phòng đôi.' },
          ja: '{部|へ}{屋|や}は ツインに します。'
        },
        {
          prompt: { vi: 'Đồ uống thì tôi chọn cà phê.' },
          ja: '{飲|の}み{物|もの}は コーヒーに します。'
        },
        {
          prompt: { vi: 'Đám cưới sẽ tổ chức vào ngày tốt.' },
          ja: '{結|けっ}{婚|こん}{式|しき}は {縁|えん}{起|ぎ}の いい {日|ひ}に します。'
        },
        {
          prompt: { vi: 'Vậy thì họp vào thứ sáu nhé.' },
          ja: 'じゃ、{会|かい}{議|ぎ}は {金|きん}{曜|よう}{日|び}に しましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Chị muốn làm gì?' },
      ja: 'どう なさいますか。'
    },
    {
      prompt: { vi: 'Cắt tóc.' },
      ja: 'カットをお{願|ねが}いします。'
    },
    {
      prompt: { vi: 'Xin gội đầu giúp.' },
      ja: 'シャンプーを お{願|ねが}いします。'
    },
    {
      prompt: { vi: 'Chị muốn cắt như thế nào?' },
      ja: 'どういう ふうに なさいますか。'
    },
    {
      prompt: { vi: 'Xin cắt ngắn.' },
      ja: 'ショートに してください。'
    },
    {
      prompt: { vi: 'Xin cắt như tấm ảnh này.' },
      ja: 'この {写|しゃ}{真|しん}みたいに して ください。'
    },
    {
      prompt: { vi: 'Như thế này được chưa ạ?' },
      ja: 'これで よろしいでしょうか。'
    },
    {
      prompt: { vi: 'Xong rồi ạ, cảm ơn chị.' },
      ja: '［どうも］ お{疲|つか}れさまでした。'
    }
  ]
};
