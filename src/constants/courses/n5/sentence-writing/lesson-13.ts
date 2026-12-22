import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson13SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N が {欲|ほ}しい',

      items: [
        {
          prompt: { en: 'I want a spacious room.', vi: 'Tôi muốn phòng rộng.' },
          ja: '{広|ひろ}い {部|へ}{屋|や}が {欲|ほ}しいです。'
        },
        {
          prompt: { en: 'I do not want a cramped room.', vi: 'Tôi không muốn phòng chật.' },
          ja: '{狭|せま}い {部|へ}{屋|や}は {欲|ほ}しくないです。'
        },
        {
          prompt: { en: 'I want a book on fine arts.', vi: 'Tôi muốn sách mỹ thuật.' },
          ja: '{美|び}{術|じゅつ}の {本|ほん}が {欲|ほ}しいです。'
        },
        {
          prompt: { en: 'What do you want?', vi: 'Bạn muốn gì?' },
          ja: '{何|なに}が {欲|ほ}しいですか。'
        },
        {
          prompt: { en: 'I want a new camera.', vi: 'Tôi muốn máy ảnh mới.' },
          ja: '{新|あたら}しい カメラが {欲|ほ}しいです。'
        }
      ]
    },
    {
      pattern: 'V-stem + たい',
      items: [
        {
          prompt: {
            en: 'I want to hang out with friends this weekend.',
            vi: 'Cuối tuần tôi muốn đi chơi với bạn bè.'
          },
          ja: '{週|しゅう}{末|まつ}は {友|とも}{達|だち}と {遊|あそ}びたいです。'
        },
        {
          prompt: {
            en: 'It is hot. I want to swim in the sea.',
            vi: 'Nóng quá nhỉ. Tôi muốn bơi ở biển.'
          },
          ja: '{暑|あつ}いですね。{海|うみ}で {泳|およ}ぎたいです。'
        },
        {
          prompt: {
            en: 'I want to go to the airport tomorrow to meet a friend.',
            vi: 'Ngày mai tôi muốn ra sân bay đón một người bạn.'
          },
          ja: 'あした {空|くう}{港|こう}へ {友|とも}{達|だち}を {迎|むか}えに {行|い}きたいです。'
        },
        {
          prompt: { en: 'When do you want to get married?', vi: 'Anh muốn kết hôn khi nào?' },
          ja: 'いつ {結|けっ}{婚|こん}したいですか。'
        },
        {
          prompt: {
            en: 'I want to go shopping in Shinjuku.',
            vi: 'Tôi muốn đi mua sắm ở Shinjuku.'
          },
          ja: '{新|しん}{宿|じゅく}で {買|か}い{物|もの}したいです。'
        }
      ]
    },
    {
      pattern: 'Place へ V / N に {行|い}きます',

      items: [
        {
          prompt: { en: 'I go to the pool to swim.', vi: 'Tôi đi đến bể bơi để bơi.' },
          ja: 'プールへ {泳|およ}ぎに {行|い}きます。'
        },
        {
          prompt: { en: 'I go to the river to fish.', vi: 'Tôi đi đến sông để câu.' },
          ja: '{川|かわ}へ {釣|つ}りに {行|い}きます。'
        },
        {
          prompt: { en: 'I go skiing on the weekend.', vi: 'Cuối tuần tôi đi trượt tuyết.' },
          ja: '{週|しゅう}{末|まつ} スキーに {行|い}きます。'
        },
        {
          prompt: { en: 'At New Year I go to a shrine.', vi: 'Tết tôi đi đền.' },
          ja: 'お{正|しょう}{月|がつ}に {神|じん}{社|じゃ}へ {行|い}きます。'
        },
        {
          prompt: {
            en: "I go to the park for a walk around 3 o'clock.",
            vi: 'Khoảng 3 giờ tôi đi đến công viên dạo.'
          },
          ja: '3{時|じ}ごろ {公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きます。'
        }
      ]
    },
    {
      pattern: 'どこか / {何|なに}か',

      items: [
        {
          prompt: { en: 'Shall we go somewhere?', vi: 'Chúng ta đi đâu đó nhé?' },
          ja: 'どこかへ {行|い}きませんか。'
        },
        {
          prompt: { en: 'I want to eat something.', vi: 'Tôi muốn ăn gì đó.' },
          ja: '{何|なに}か {食|た}べたいです。'
        },
        {
          prompt: { en: 'Do you want to drink something?', vi: 'Bạn muốn uống gì đó không?' },
          ja: '{何|なに}か {飲|の}みたいですか。'
        },
        {
          prompt: {
            en: 'I will go somewhere this weekend.',
            vi: 'Cuối tuần này tôi sẽ đi đâu đó.'
          },
          ja: '{今|こん}{週|しゅう}の {週|しゅう}{末|まつ} どこかへ {行|い}きます。'
        },
        {
          prompt: { en: 'I want to buy something.', vi: 'Tôi muốn mua gì đó.' },
          ja: '{何|なに}か {買|か}いたいです。'
        }
      ]
    },
    {
      pattern: 'ご～',
      items: [
        {
          prompt: { en: 'Your order?', vi: 'Anh/Chị dùng món gì ạ?' },
          ja: 'ご{注|ちゅう}{文|もん}は {何|なん}ですか。'
        },
        {
          prompt: { en: 'How is your family?', vi: 'Gia đình anh/chị thế nào?' },
          ja: 'ご{家|か}{族|ぞく}は {元|げん}{気|き}ですか。'
        },
        {
          prompt: { en: 'How is your husband?', vi: 'Chồng chị thế nào?' },
          ja: 'ご{主|しゅ}{人|じん}は お{元|げん}{気|き}ですか。'
        },
        {
          prompt: { en: 'Where are you from?', vi: 'Anh quê ở đâu ạ?' },
          ja: 'ご{出|しゅっ}{身|しん}は どちらですか。'
        },
        {
          prompt: {
            en: 'How many siblings do you have (polite)?',
            vi: 'Anh chị em nhà mình có mấy người?'
          },
          ja: 'ご{兄|きょう}{弟|だい}は {何|なん}{人|にん}ですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'I get thirsty. (state: のどが かわきました)',
        vi: 'Khát. (trạng thái: のどが かわきました)'
      },
      ja: 'のどが {渇|かわ}きます。'
    },
    {
      prompt: {
        en: 'I get hungry. (state: おなかが すきました)',
        vi: 'Đói. (trạng thái: おなかが すきました)'
      },
      ja: 'おなかが すきます。'
    },
    {
      prompt: { en: "Let's do that.", vi: 'Nhất trí. / Hãy làm vậy đi.' },
      ja: 'そう しましょう。'
    },
    {
      prompt: { en: 'Your order?', vi: 'Anh/Chị dùng món gì ạ?' },
      ja: 'ご{注|ちゅう}{文|もん}は？'
    },
    {
      prompt: { en: 'set meal', vi: 'cơm suất' },
      ja: '{定|てい}{食|しょく}'
    },
    {
      prompt: { en: 'beef bowl', vi: 'cơm thịt bò (gyudon)' },
      ja: '{牛|ぎゅう}どん'
    },
    {
      prompt: { en: 'Please wait a moment.', vi: 'Xin vui lòng đợi một chút.' },
      ja: '{少|しょう}{々|しょう} お{待|ま}ちください。'
    },
    {
      prompt: {
        en: 'Polite form of です. (It is a set meal.)',
        vi: 'Cách nói lịch sự của です. (Đây là cơm suất.)'
      },
      ja: '{定|てい}{食|しょく}で ございます。'
    },
    {
      prompt: { en: 'separately', vi: 'riêng, riêng ra' },
      ja: '{別|べつ}{々|べつ}に'
    }
  ]
};
