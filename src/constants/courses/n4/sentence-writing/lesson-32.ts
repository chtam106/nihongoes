import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson32SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-た / V-ない + ほうが いいです',
      items: [
        {
          prompt: {
            en: 'You should get a little exercise every day.',
            vi: 'Mỗi ngày nên vận động một chút.'
          },
          ja: '{毎|まい}{日|にち} {少|すこ}し {運|うん}{動|どう}した ほうが いいですよ。'
        },
        {
          prompt: {
            en: 'You have a fever, so you had better not push yourself today.',
            vi: 'Anh đang sốt, hôm nay đừng cố quá thì hơn.'
          },
          ja: '{熱|ねつ}が ありますから、{今|きょ}{日|う}は {無|む}{理|り}を しない ほうが いいですよ。'
        },
        {
          prompt: {
            en: 'When you have a fever, you should cool your head.',
            vi: 'Khi bị sốt thì nên chườm lạnh đầu.'
          },
          ja: '{熱|ねつ}が ある ときは、{頭|あたま}を {冷|ひ}やした ほうが いいです。'
        },
        {
          prompt: {
            en: 'It is cold outside, so you should wear a coat.',
            vi: 'Bên ngoài lạnh, nên mặc áo khoác vào.'
          },
          ja: '{外|そと}は {寒|さむ}いですから、コートを {着|き}た ほうが いいですよ。'
        },
        {
          prompt: {
            en: 'Your cough is bad, so you should go to the hospital.',
            vi: 'Ho nặng thế thì nên đi đến bệnh viện.'
          },
          ja: 'せきが ひどいですから、{病|びょう}{院|いん}へ {行|い}った ほうが いいですよ。'
        }
      ]
    },
    {
      pattern: 'Plain form + でしょう',
      items: [
        {
          prompt: {
            en: 'The rain will stop tonight, and it will probably be sunny tomorrow.',
            vi: 'Tối nay tạnh mưa, ngày mai có lẽ trời nắng.'
          },
          ja: '{今|こん}{夜|や} {雨|あめ}が やんで、あしたは {晴|は}れるでしょう。'
        },
        {
          prompt: {
            en: 'It will probably turn cloudy in the afternoon.',
            vi: 'Từ chiều trời có lẽ sẽ nhiều mây.'
          },
          ja: '{午|ご}{後|ご}から {曇|くも}るでしょう。'
        },
        {
          prompt: {
            en: 'That team is strong, so it will surely win.',
            vi: 'Đội đó mạnh nên chắc chắn sẽ thắng.'
          },
          ja: 'あの チームは {強|つよ}いですから、きっと {勝|か}つでしょう。'
        },
        {
          prompt: {
            en: 'The roads are this crowded, so we will probably be late for the meeting.',
            vi: 'Đường đông thế này chắc sẽ trễ họp mất.'
          },
          ja: '{道|みち}が こんなに {込|こ}んでいますから、{会|かい}{議|ぎ}に {遅|おく}れるでしょう。'
        },
        {
          prompt: {
            en: 'You studied hard, so you will surely pass.',
            vi: 'Anh đã học chăm như vậy thì chắc chắn sẽ đỗ.'
          },
          ja: 'よく {勉|べん}{強|きょう}しましたから、きっと {合|ごう}{格|かく}するでしょう。'
        },
        {
          prompt: {
            en: 'You took the medicine, so your fever will probably go down by tomorrow.',
            vi: 'Đã uống thuốc rồi nên đến mai chắc sẽ hạ sốt.'
          },
          ja: '{薬|くすり}を {飲|の}みましたから、{熱|ねつ}は あしたには {下|さ}がるでしょう。'
        }
      ]
    },
    {
      pattern: 'Plain form + かもしれません',
      items: [
        {
          prompt: {
            en: 'It is a long weekend, so the roads might be crowded.',
            vi: 'Đang kỳ nghỉ dài nên đường có thể đông.'
          },
          ja: '{連|れん}{休|きゅう}ですから、{道|みち}が {込|こ}むかもしれません。'
        },
        {
          prompt: { en: 'The roads might be empty at night.', vi: 'Buổi tối đường có lẽ vắng.' },
          ja: '{夜|よる}は {道|みち}が すいているかもしれません。'
        },
        {
          prompt: {
            en: 'The engine sounds strange. It might be broken.',
            vi: 'Tiếng động cơ lạ quá. Có thể bị hỏng rồi.'
          },
          ja: 'エンジンの {音|おと}が {変|へん}です。{故|こ}{障|しょう}かもしれません。'
        },
        {
          prompt: {
            en: 'You might burn yourself, so please be careful.',
            vi: 'Có thể bị bỏng đấy, cẩn thận nhé.'
          },
          ja: 'やけどを するかもしれませんから、{気|き}を つけて ください。'
        },
        {
          prompt: {
            en: 'Your fever is high. It might be the flu.',
            vi: 'Sốt cao quá nhỉ. Có thể là cúm.'
          },
          ja: '{熱|ねつ}が {高|たか}いですね。インフルエンザかもしれません。'
        },
        {
          prompt: {
            en: 'I bought a lottery ticket. I might win.',
            vi: 'Tôi đã mua vé số. Biết đâu lại trúng.'
          },
          ja: '{宝|たから}くじを {買|か}いました。{当|あ}たるかもしれません。'
        },
        {
          prompt: {
            en: 'If you are under a lot of stress, you might get sick.',
            vi: 'Nếu căng thẳng nhiều thì có thể sinh bệnh.'
          },
          ja: 'ストレスが {多|おお}いと、{病|びょう}{気|き}に なるかもしれません。'
        }
      ]
    },
    {
      pattern: 'V-ます + ましょう',
      items: [
        {
          prompt: {
            en: 'Let us all enter the international match.',
            vi: 'Cả đội cùng tham gia trận đấu quốc tế nhé.'
          },
          ja: 'みんなで {国|こく}{際|さい}{試|し}{合|あい}に {出|で}ましょう。'
        },
        {
          prompt: {
            en: 'On hot days, let us drink plenty of water.',
            vi: 'Ngày nóng hãy uống đủ nước nhé.'
          },
          ja: '{暑|あつ}い {日|ひ}は {水|みず}を {十|じゅう}{分|ぶん}に {飲|の}みましょう。'
        },
        {
          prompt: {
            en: 'The stars are beautiful tonight. Let us look at them outside.',
            vi: 'Tối nay sao đẹp quá. Mình ra ngoài ngắm nhé.'
          },
          ja: '{今|こん}{夜|や}は {星|ほし}が きれいですね。{外|そと}で {見|み}ましょう。'
        },
        {
          prompt: { en: 'Let us go home before it gets late.', vi: 'Về trước khi trời muộn nhé.' },
          ja: '{遅|おそ}く なる {前|まえ}に {帰|かえ}りましょう。'
        },
        {
          prompt: {
            en: 'Let us not overdo it and rest well.',
            vi: 'Đừng cố quá, hãy nghỉ ngơi thong thả.'
          },
          ja: '{無|む}{理|り}を しないで、ゆっくり {休|やす}みましょう。'
        }
      ]
    },
    {
      pattern: 'Quantifier + で',
      items: [
        {
          prompt: {
            en: 'Can I get to the station in 20 minutes?',
            vi: 'Đi đến ga trong 20 phút có kịp không?'
          },
          ja: '{駅|えき}まで 20{分|ぷん}で {行|い}けますか。'
        },
        {
          prompt: {
            en: 'At this shop you can have lunch for 500 yen.',
            vi: 'Ở quán này có thể ăn trưa với 500 yên.'
          },
          ja: 'この {店|みせ}では 500{円|えん}で {昼|ひる}ご{飯|はん}が {食|た}べられます。'
        },
        {
          prompt: {
            en: 'Can we reach the airport in an hour?',
            vi: 'Đến sân bay trong một tiếng có kịp không?'
          },
          ja: '{空|くう}{港|こう}まで 1{時|じ}{間|かん}で {着|つ}きますか。'
        },
        {
          prompt: {
            en: 'This job will be finished in three days.',
            vi: 'Công việc này ba ngày là xong.'
          },
          ja: 'この {仕|し}{事|ごと}は 3{日|みっか}で {終|お}わります。'
        },
        {
          prompt: {
            en: 'The meeting was over in 30 minutes.',
            vi: 'Cuộc họp kết thúc trong 30 phút.'
          },
          ja: '{会|かい}{議|ぎ}は 30{分|ぷん}で {終|お}わりました。'
        }
      ]
    },
    {
      pattern: 'なにか + Adj + こと',
      items: [
        {
          prompt: {
            en: 'Has anything interesting happened lately?',
            vi: 'Gần đây có chuyện gì thú vị không?'
          },
          ja: '{最|さい}{近|きん}、{何|なに}か おもしろい ことが ありましたか。'
        },
        {
          prompt: {
            en: 'If anything worries you, please tell me.',
            vi: 'Nếu có điều gì lo lắng thì cứ nói nhé.'
          },
          ja: '{何|なに}か {心|しん}{配|ぱい}な ことが あったら、{言|い}って ください。'
        },
        {
          prompt: {
            en: 'I want to do something fun this weekend.',
            vi: 'Cuối tuần tôi muốn làm điều gì đó vui vui.'
          },
          ja: '{週|しゅう}{末|まつ}は {何|なに}か {楽|たの}しい ことを したいです。'
        },
        {
          prompt: {
            en: 'It is cold. I want something warm to drink.',
            vi: 'Lạnh quá. Tôi muốn uống gì đó nóng.'
          },
          ja: '{寒|さむ}いですね。{何|なに}か {温|あたた}かい ものが {飲|の}みたいです。'
        },
        {
          prompt: {
            en: 'Let us start with something easy first.',
            vi: 'Trước tiên hãy bắt đầu từ việc gì đó đơn giản.'
          },
          ja: 'まず {何|なに}か {簡|かん}{単|たん}な ことから {始|はじ}めましょう。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'That is not good.',
        vi: 'Thế thì thật không tốt.'
      },
      ja: 'それは いけませんね。'
    }
  ]
};
