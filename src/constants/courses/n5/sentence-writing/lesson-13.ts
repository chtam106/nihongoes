import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson13SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N が {欲|ほ}しい',

      items: [
        {
          prompt: { vi: 'Tôi muốn phòng rộng.' },
          ja: '{広|ひろ}い {部|へ}{屋|や}が {欲|ほ}しいです。'
        },
        {
          prompt: { vi: 'Tôi không muốn phòng chật.' },
          ja: '{狭|せま}い {部|へ}{屋|や}は {欲|ほ}しくないです。'
        },
        {
          prompt: { vi: 'Tôi muốn sách mỹ thuật.' },
          ja: '{美|び}{術|じゅつ}の {本|ほん}が {欲|ほ}しいです。'
        },
        {
          prompt: { vi: 'Bạn muốn gì?' },
          ja: '{何|なに}が {欲|ほ}しいですか。'
        },
        {
          prompt: { vi: 'Tôi muốn máy ảnh mới.' },
          ja: '{新|あたら}しい カメラが {欲|ほ}しいです。'
        }
      ]
    },
    {
      pattern: 'V-stem + たい',
      items: [
        {
          prompt: { vi: 'Cuối tuần tôi muốn đi chơi với bạn bè.' },
          ja: '{週|しゅう}{末|まつ}は {友|とも}{達|だち}と {遊|あそ}びたいです。'
        },
        {
          prompt: { vi: 'Nóng quá nhỉ. Tôi muốn bơi ở biển.' },
          ja: '{暑|あつ}いですね。{海|うみ}で {泳|およ}ぎたいです。'
        },
        {
          prompt: { vi: 'Ngày mai tôi muốn ra sân bay đón một người bạn.' },
          ja: 'あした {空|くう}{港|こう}へ {友|とも}{達|だち}を {迎|むか}えに {行|い}きたいです。'
        },
        {
          prompt: { vi: 'Anh muốn kết hôn khi nào?' },
          ja: 'いつ {結|けっ}{婚|こん}したいですか。'
        },
        {
          prompt: { vi: 'Tôi muốn đi mua sắm ở Shinjuku.' },
          ja: '{新|しん}{宿|じゅく}で {買|か}い{物|もの}したいです。'
        }
      ]
    },
    {
      pattern: 'Place へ V / N に {行|い}きます',

      items: [
        {
          prompt: { vi: 'Tôi đi đến bể bơi để bơi.' },
          ja: 'プールへ {泳|およ}ぎに {行|い}きます。'
        },
        {
          prompt: { vi: 'Tôi đi đến sông để câu.' },
          ja: '{川|かわ}へ {釣|つ}りに {行|い}きます。'
        },
        {
          prompt: { vi: 'Cuối tuần tôi đi trượt tuyết.' },
          ja: '{週|しゅう}{末|まつ} スキーに {行|い}きます。'
        },
        {
          prompt: { vi: 'Tết tôi đi đền. (dùng 神社)' },
          ja: 'お{正|しょう}{月|がつ}に {神|じん}{社|じゃ}へ {行|い}きます。'
        },
        {
          prompt: { vi: 'Khoảng 3 giờ tôi đi đến công viên dạo.' },
          ja: '3{時|じ}ごろ {公|こう}{園|えん}へ {散|さん}{歩|ぽ}に {行|い}きます。'
        }
      ]
    },
    {
      pattern: 'どこか / {何|なに}か',

      items: [
        {
          prompt: { vi: 'Chúng ta đi đâu đó nhé?' },
          ja: 'どこかへ {行|い}きませんか。'
        },
        {
          prompt: { vi: 'Tôi muốn ăn gì đó.' },
          ja: '{何|なに}か {食|た}べたいです。'
        },
        {
          prompt: { vi: 'Bạn muốn uống gì đó không?' },
          ja: '{何|なに}か {飲|の}みたいですか。'
        },
        {
          prompt: { vi: 'Cuối tuần này tôi sẽ đi đâu đó.' },
          ja: '{今|こん}{週|しゅう}の {週|しゅう}{末|まつ} どこかへ {行|い}きます。'
        },
        {
          prompt: { vi: 'Tôi muốn mua gì đó.' },
          ja: '{何|なに}か {買|か}いたいです。'
        }
      ]
    },
    {
      pattern: 'ご～',
      items: [
        {
          prompt: { vi: 'Anh/Chị dùng món gì ạ?' },
          ja: 'ご{注|ちゅう}{文|もん}は {何|なん}ですか。'
        },
        {
          prompt: { vi: 'Gia đình anh/chị thế nào?' },
          ja: 'ご{家|か}{族|ぞく}は {元|げん}{気|き}ですか。'
        },
        {
          prompt: { vi: 'Chồng chị thế nào?' },
          ja: 'ご{主|しゅ}{人|じん}は お{元|げん}{気|き}ですか。'
        },
        {
          prompt: { vi: 'Anh quê ở đâu ạ?' },
          ja: 'ご{出|しゅっ}{身|しん}は どちらですか。'
        },
        {
          prompt: { vi: 'Anh chị em nhà mình có mấy người?' },
          ja: 'ご{兄|きょう}{弟|だい}は {何|なん}{人|にん}ですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Khát. (trạng thái: のどが かわきました)' },
      ja: 'のどが {渇|かわ}きます。'
    },
    {
      prompt: { vi: 'Đói. (trạng thái: おなかが すきました)' },
      ja: 'おなかが すきます。'
    },
    {
      prompt: { vi: 'Nhất trí. / Hãy làm vậy đi.' },
      ja: 'そう しましょう。'
    },
    {
      prompt: { vi: 'Anh/Chị dùng món gì ạ?' },
      ja: 'ご{注|ちゅう}{文|もん}は？'
    },
    {
      prompt: { vi: 'cơm suất' },
      ja: '{定|てい}{食|しょく}'
    },
    {
      prompt: { vi: 'cơm thịt bò (gyudon)' },
      ja: '{牛|ぎゅう}どん'
    },
    {
      prompt: { vi: 'Xin vui lòng đợi một chút.' },
      ja: '{少|しょう}{々|しょう} お{待|ま}ちください。'
    },
    {
      prompt: { vi: 'Cách nói lịch sự của です. (Đây là cơm suất.)' },
      ja: '{定|てい}{食|しょく}で ございます。'
    },
    {
      prompt: { vi: 'riêng, riêng ra' },
      ja: '{別|べつ}{々|べつ}に'
    }
  ]
};
