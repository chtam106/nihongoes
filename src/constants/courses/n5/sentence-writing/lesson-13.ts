import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson13SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N が {欲|ほ}しい',

      items: [
        {
          prompt: { vi: 'Tôi muốn có một căn phòng rộng.' },
          ja: '{広|ひろ}い{部|へ}{屋|や}が{欲|ほ}しいです。'
        },
        {
          prompt: { vi: 'Anh có muốn một chiếc xe mới không? ...Không, tôi không muốn.' },
          ja: '{新|あたら}しい{車|くるま}が{欲|ほ}しいですか？……いいえ、{欲|ほ}しくないです。'
        },
        {
          prompt: { vi: 'Tôi muốn có một quyển sách mỹ thuật.' },
          ja: '{美|び}{術|じゅつ}の{本|ほん}が{欲|ほ}しいです。'
        },
        {
          prompt: { vi: 'Anh muốn có gì?' },
          ja: '{何|なに}が{欲|ほ}しいですか？'
        },
        {
          prompt: { vi: 'Tôi muốn có một chiếc máy ảnh mới.' },
          ja: '{新|あたら}しいカメラが{欲|ほ}しいです。'
        }
      ]
    },
    {
      pattern: 'V-stem + たい',
      items: [
        {
          prompt: { vi: 'Tôi muốn chơi với con.' },
          ja: '{子|こ}どもと{遊|あそ}びたいです。'
        },
        {
          prompt: { vi: 'Nóng quá nhỉ. Tôi muốn bơi ở biển.' },
          ja: '{暑|あつ}いですね。{海|うみ}で{泳|およ}ぎたいです。'
        },
        {
          prompt: { vi: 'Tôi muốn gặp gia đình.' },
          ja: '{家|か}{族|ぞく}に{会|あ}いたいです。'
        },
        {
          prompt: { vi: 'Anh muốn kết hôn khi nào?' },
          ja: 'いつ{結|けっ}{婚|こん}したいですか？'
        },
        {
          prompt: { vi: 'Tôi mệt rồi. Tôi không muốn làm gì cả.' },
          ja: '{疲|つか}れました。{何|なに}もしたくないです。'
        }
      ]
    },
    {
      pattern: 'Place へ V / N に {行|い}きます',

      items: [
        {
          prompt: { vi: 'Tôi ra bể bơi để bơi.' },
          ja: 'プールへ{泳|およ}ぎに{行|い}きます。'
        },
        {
          prompt: { vi: 'Tôi ra sông câu cá.' },
          ja: '{川|かわ}へ{釣|つ}りに{行|い}きます。'
        },
        {
          prompt: { vi: 'Tôi đi Hokkaido trượt tuyết.' },
          ja: '{北|ほっ}{海|かい}{道|どう}へスキーに{行|い}きます。'
        },
        {
          prompt: { vi: 'Tôi ra sân bay đón bạn tôi.' },
          ja: '{空|くう}{港|こう}へ{友|とも}{達|だち}を{迎|むか}えに{行|い}きます。'
        },
        {
          prompt: { vi: 'Khoảng 3 giờ tôi ra công viên đi dạo.' },
          ja: '{3|さん}{時|じ}ごろ、{公|こう}{園|えん}へ{散|さん}{歩|ぽ}に{行|い}きます。'
        }
      ]
    },
    {
      pattern: 'どこか / {何|なに}か',

      items: [
        {
          prompt: { vi: 'Cùng đi đâu đó với tôi không?' },
          ja: 'いっしょにどこか{行|い}きませんか？'
        },
        {
          prompt: { vi: 'Tôi muốn ăn gì đó.' },
          ja: '{何|なに}か{食|た}べたいです。'
        },
        {
          prompt: { vi: 'Sáng nay anh có ăn gì không?' },
          ja: 'けさ{何|なに}か{食|た}べましたか？'
        },
        {
          prompt: { vi: 'Tôi muốn đi đâu đó.' },
          ja: 'どこか{行|い}きたいです。'
        },
        {
          prompt: { vi: 'Tôi muốn mua gì đó.' },
          ja: '{何|なに}か{買|か}いたいです。'
        }
      ]
    },
    {
      pattern: 'ご～',
      items: [
        {
          prompt: { vi: 'Gia đình anh/chị có mấy người ạ?' },
          ja: 'ご{家|か}{族|ぞく}は{何|なん}{人|にん}ですか？'
        },
        {
          prompt: { vi: 'Gia đình anh/chị có khỏe không ạ?' },
          ja: 'ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？'
        },
        {
          prompt: { vi: 'Chồng chị có khỏe không ạ?' },
          ja: 'ご{主|しゅ}{人|じん}はお{元|げん}{気|き}ですか？'
        },
        {
          prompt: { vi: 'Anh chị em của anh cũng là sinh viên ạ?' },
          ja: 'ご{兄|きょう}{弟|だい}も{学|がく}{生|せい}ですか？'
        },
        {
          prompt: { vi: 'Chồng chị là nhân viên công ty ạ?' },
          ja: 'ご{主|しゅ}{人|じん}は{会|かい}{社|しゃ}{員|いん}ですか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Tôi khát nước rồi.' },
      ja: 'のどが{渇|かわ}きました。'
    },
    {
      prompt: { vi: 'Tôi đói bụng rồi.' },
      ja: 'おなかがすきました。'
    },
    {
      prompt: { vi: 'Vậy đi. (đồng ý với lời đề nghị)' },
      ja: 'そうしましょう。'
    },
    {
      prompt: { vi: 'Anh/Chị dùng món gì ạ?' },
      ja: 'ご{注|ちゅう}{文|もん}は？'
    },
    {
      prompt: { vi: 'suất ăn (cơm, món chính, canh)' },
      ja: '{定|てい}{食|しょく}'
    },
    {
      prompt: { vi: 'bát cơm phủ thịt bò' },
      ja: '{牛|ぎゅう}どん'
    },
    {
      prompt: { vi: 'Xin vui lòng đợi một chút.' },
      ja: '{少|しょう}{々|しょう}お{待|ま}ちください。'
    },
    {
      prompt: { vi: 'Hết 1.680 yên ạ. (nhân viên nói với khách)' },
      ja: '{1,680|せんろっぴゃくはちじゅう}{円|えん}でございます。'
    },
    {
      prompt: { vi: 'riêng ra, tính riêng từng người' },
      ja: '{別|べつ}{々|べつ}に'
    }
  ]
};
