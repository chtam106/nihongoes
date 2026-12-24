import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson32SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-た / V-ない + ほうが いいです',
      items: [
        {
          prompt: { vi: 'Mỗi ngày nên vận động một chút.' },
          ja: '{毎|まい}{日|にち} {少|すこ}し {運|うん}{動|どう}した ほうが いいですよ。'
        },
        {
          prompt: { vi: 'Anh đang sốt, hôm nay đừng cố quá thì hơn.' },
          ja: '{熱|ねつ}が ありますから、{今日|きょう}は {無|む}{理|り}を しない ほうが いいですよ。'
        },
        {
          prompt: { vi: 'Khi bị sốt thì nên chườm lạnh đầu.' },
          ja: '{熱|ねつ}が ある ときは、{頭|あたま}を {冷|ひ}やした ほうが いいです。'
        },
        {
          prompt: { vi: 'Bên ngoài lạnh, nên mặc áo khoác vào.' },
          ja: '{外|そと}は {寒|さむ}いですから、コートを {着|き}た ほうが いいですよ。'
        },
        {
          prompt: { vi: 'Ho nặng thế thì nên đi đến bệnh viện.' },
          ja: 'せきが ひどいですから、{病|びょう}{院|いん}へ {行|い}った ほうが いいですよ。'
        }
      ]
    },
    {
      pattern: 'Plain form + でしょう',
      items: [
        {
          prompt: { vi: 'Tối nay tạnh mưa, ngày mai có lẽ trời nắng.' },
          ja: '{今|こん}{夜|や} {雨|あめ}が やんで、あしたは {晴|は}れるでしょう。'
        },
        {
          prompt: { vi: 'Từ chiều trời có lẽ sẽ nhiều mây.' },
          ja: '{午|ご}{後|ご}から {曇|くも}るでしょう。'
        },
        {
          prompt: { vi: 'Đội đó mạnh nên chắc chắn sẽ thắng.' },
          ja: 'あの チームは {強|つよ}いですから、きっと {勝|か}つでしょう。'
        },
        {
          prompt: { vi: 'Đường đông thế này chắc sẽ trễ họp mất.' },
          ja: '{道|みち}が こんなに {込|こ}んでいますから、{会|かい}{議|ぎ}に {遅|おく}れるでしょう。'
        },
        {
          prompt: { vi: 'Anh đã học chăm như vậy thì chắc chắn sẽ đỗ.' },
          ja: 'よく {勉|べん}{強|きょう}しましたから、きっと {合|ごう}{格|かく}するでしょう。'
        },
        {
          prompt: { vi: 'Đã uống thuốc rồi nên đến mai chắc sẽ hạ sốt.' },
          ja: '{薬|くすり}を {飲|の}みましたから、{熱|ねつ}は あしたには {下|さ}がるでしょう。'
        }
      ]
    },
    {
      pattern: 'Plain form + かもしれません',
      items: [
        {
          prompt: { vi: 'Đang kỳ nghỉ dài nên đường có thể đông.' },
          ja: '{連|れん}{休|きゅう}ですから、{道|みち}が {込|こ}むかもしれません。'
        },
        {
          prompt: { vi: 'Buổi tối đường có lẽ vắng.' },
          ja: '{夜|よる}は {道|みち}が すいているかもしれません。'
        },
        {
          prompt: { vi: 'Tiếng động cơ lạ quá. Có thể bị hỏng rồi.' },
          ja: 'エンジンの {音|おと}が {変|へん}です。{故|こ}{障|しょう}かもしれません。'
        },
        {
          prompt: { vi: 'Có thể bị bỏng đấy, cẩn thận nhé.' },
          ja: 'やけどを するかもしれませんから、{気|き}を つけて ください。'
        },
        {
          prompt: { vi: 'Sốt cao quá nhỉ. Có thể là cúm.' },
          ja: '{熱|ねつ}が {高|たか}いですね。インフルエンザかもしれません。'
        },
        {
          prompt: { vi: 'Tôi đã mua vé số. Biết đâu lại trúng.' },
          ja: '{宝|たから}くじを {買|か}いました。{当|あ}たるかもしれません。'
        },
        {
          prompt: { vi: 'Nếu căng thẳng nhiều thì có thể sinh bệnh.' },
          ja: 'ストレスが {多|おお}いと、{病|びょう}{気|き}に なるかもしれません。'
        }
      ]
    },
    {
      pattern: 'V-ます + ましょう',
      items: [
        {
          prompt: { vi: 'Cả đội cùng tham gia trận đấu quốc tế nhé.' },
          ja: 'みんなで {国|こく}{際|さい}{試|し}{合|あい}に {出|で}ましょう。'
        },
        {
          prompt: { vi: 'Ngày nóng hãy uống đủ nước nhé.' },
          ja: '{暑|あつ}い {日|ひ}は {水|みず}を {十|じゅう}{分|ぶん}に {飲|の}みましょう。'
        },
        {
          prompt: { vi: 'Tối nay sao đẹp quá. Mình ra ngoài ngắm nhé.' },
          ja: '{今|こん}{夜|や}は {星|ほし}が きれいですね。{外|そと}で {見|み}ましょう。'
        },
        {
          prompt: { vi: 'Về trước khi trời muộn nhé.' },
          ja: '{遅|おそ}く なる {前|まえ}に {帰|かえ}りましょう。'
        },
        {
          prompt: { vi: 'Đừng cố quá, hãy nghỉ ngơi thong thả.' },
          ja: '{無|む}{理|り}を しないで、ゆっくり {休|やす}みましょう。'
        }
      ]
    },
    {
      pattern: 'Quantifier + で',
      items: [
        {
          prompt: { vi: 'Đi đến ga trong 20 phút có kịp không?' },
          ja: '{駅|えき}まで 20{分|ぷん}で {行|い}けますか。'
        },
        {
          prompt: { vi: 'Ở quán này có thể ăn trưa với 500 yên.' },
          ja: 'この {店|みせ}では 500{円|えん}で {昼|ひる}ご{飯|はん}が {食|た}べられます。'
        },
        {
          prompt: { vi: 'Đến sân bay trong một tiếng có kịp không?' },
          ja: '{空|くう}{港|こう}まで 1{時|じ}{間|かん}で {着|つ}きますか。'
        },
        {
          prompt: { vi: 'Công việc này ba ngày là xong.' },
          ja: 'この {仕|し}{事|ごと}は {3日|みっか}で {終|お}わります。'
        },
        {
          prompt: { vi: 'Cuộc họp kết thúc trong 30 phút.' },
          ja: '{会|かい}{議|ぎ}は 30{分|ぷん}で {終|お}わりました。'
        }
      ]
    },
    {
      pattern: 'なにか + Adj + こと',
      items: [
        {
          prompt: { vi: 'Gần đây có chuyện gì thú vị không?' },
          ja: '{最|さい}{近|きん}、{何|なに}か おもしろい ことが ありましたか。'
        },
        {
          prompt: { vi: 'Nếu có điều gì lo lắng thì cứ nói nhé.' },
          ja: '{何|なに}か {心|しん}{配|ぱい}な ことが あったら、{言|い}って ください。'
        },
        {
          prompt: { vi: 'Cuối tuần tôi muốn làm điều gì đó vui vui.' },
          ja: '{週|しゅう}{末|まつ}は {何|なに}か {楽|たの}しい ことを したいです。'
        },
        {
          prompt: { vi: 'Lạnh quá. Tôi muốn uống gì đó nóng.' },
          ja: '{寒|さむ}いですね。{何|なに}か {温|あたた}かい ものが {飲|の}みたいです。'
        },
        {
          prompt: { vi: 'Trước tiên hãy bắt đầu từ việc gì đó đơn giản.' },
          ja: 'まず {何|なに}か {簡|かん}{単|たん}な ことから {始|はじ}めましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Thế thì thật không tốt.' },
      ja: 'それは いけませんね。'
    }
  ]
};
