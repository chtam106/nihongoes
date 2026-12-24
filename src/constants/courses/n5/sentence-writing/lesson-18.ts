import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson18SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V (dictionary form)',
      items: [
        {
          prompt: { vi: 'Mỗi sáng tôi rửa tay. (thân mật)' },
          ja: '{毎|まい}{朝|あさ} {手|て}を {洗|あら}う。'
        },
        {
          prompt: { vi: 'Yuki chơi piano mỗi ngày. (thân mật)' },
          ja: 'ゆきさんは {毎|まい}{日|にち} ピアノを {弾|ひ}く。'
        },
        {
          prompt: { vi: 'Alex hát ở nhà. (thân mật)' },
          ja: 'アレックスさんは {家|いえ}で {歌|うた}を {歌|うた}う。'
        },
        {
          prompt: { vi: 'Maria sưu tầm tem. (thân mật)' },
          ja: 'マリアさんは {切|きっ}{手|て}を {集|あつ}める。'
        },
        {
          prompt: { vi: 'Tôi vứt tạp chí cũ. (thân mật)' },
          ja: '{古|ふる}い {雑|ざっ}{誌|し}を {捨|す}てる。'
        },
        {
          prompt: { vi: 'Tổ trưởng ngày nào cũng đi làm bằng ô tô. (thân mật)' },
          ja: '{課|か}{長|ちょう}は {毎|まい}{日|にち} {車|くるま}で {会|かい}{社|しゃ}へ {行|い}く。'
        }
      ]
    },
    {
      pattern: 'N が できます / V-ことが できます',

      items: [
        {
          prompt: { vi: 'Anh/chị chơi piano được không?' },
          ja: 'ピアノが できますか。'
        },
        {
          prompt: { vi: 'Anh chơi được piano không? ...Được, một chút.' },
          ja: 'ピアノを {弾|ひ}く ことが できますか。……はい、{少|すこ}し できます。'
        },
        {
          prompt: { vi: 'Anh/chị lái xe được không?' },
          ja: '{運|うん}{転|てん}が できますか。'
        },
        {
          prompt: { vi: 'Tôi bơi được 100 mét.' },
          ja: '100メートル {泳|およ}ぐ ことが できます。'
        },
        {
          prompt: { vi: 'Tôi trả bằng tiền mặt được không?' },
          ja: '{現|げん}{金|きん}で {払|はら}う ことが できますか。'
        },
        {
          prompt: { vi: 'Ở đây đổi tiền này được không?' },
          ja: 'ここで この お{金|かね}を {換|か}える ことが できますか。'
        },
        {
          prompt: { vi: 'Ở nhà tôi dùng Internet được.' },
          ja: '{家|いえ}で インターネットを {使|つか}う ことが できます。'
        }
      ]
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',

      items: [
        {
          prompt: { vi: 'Sở thích của anh/chị là gì?' },
          ja: '{趣|しゅ}{味|み}は {何|なん}ですか。'
        },
        {
          prompt: { vi: 'Sở thích của tôi là âm nhạc.' },
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {音|おん}{楽|がく}です。'
        },
        {
          prompt: { vi: 'Sở thích của tôi là viết nhật ký.' },
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {日|にっ}{記|き}を {書|か}く ことです。'
        },
        {
          prompt: { vi: 'Sở thích của tôi là sưu tầm tem.' },
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {切|きっ}{手|て}を {集|あつ}める ことです。'
        },
        {
          prompt: { vi: 'Sở thích của bố tôi là câu cá.' },
          ja: '{父|ちち}の {趣|しゅ}{味|み}は {釣|つ}りです。'
        },
        {
          prompt: { vi: 'Sở thích của mẹ tôi là nấu ăn.' },
          ja: '{母|はは}の {趣|しゅ}{味|み}は {料|りょう}{理|り}を {作|つく}る ことです。'
        }
      ]
    },
    {
      pattern: 'V / N の / time まえに',
      items: [
        {
          prompt: { vi: 'Trước bữa ăn, tôi rửa tay.' },
          ja: '{食|しょく}{事|じ}の {前|まえ}に、{手|て}を {洗|あら}います。'
        },
        {
          prompt: { vi: 'Trước khi ngủ tôi viết nhật ký.' },
          ja: '{寝|ね}る {前|まえ}に、{日|にっ}{記|き}を {書|か}きます。'
        },
        {
          prompt: { vi: 'Trước khi đi du lịch tôi đặt khách sạn.' },
          ja: '{旅|りょ}{行|こう}に {行|い}く {前|まえ}に、ホテルを {予|よ}{約|やく}します。'
        },
        {
          prompt: { vi: 'Trước khi cầu nguyện, tôi rửa tay.' },
          ja: 'お{祈|いの}りの {前|まえ}に、{手|て}を {洗|あら}います。'
        },
        {
          prompt: { vi: 'Anh Tanaka đã ra ngoài cách đây một tiếng.' },
          ja: '{田|た}{中|なか}さんは 1{時|じ}{間|かん} {前|まえ}に {出|で}かけました。'
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      items: [
        {
          prompt: { vi: 'Ở thành phố khó mà thấy ngựa.' },
          ja: '{町|まち}では なかなか {馬|うま}を {見|み}る ことが できません。'
        },
        {
          prompt: { vi: 'Bận nên khó mà viết nhật ký.' },
          ja: '{忙|いそが}しくて、なかなか {日|にっ}{記|き}を {書|か}く ことが できません。'
        },
        {
          prompt: { vi: 'Khó mà đặt được khách sạn nổi tiếng.' },
          ja: '{有|ゆう}{名|めい}な ホテルは なかなか {予|よ}{約|やく}する ことが できません。'
        },
        {
          prompt: { vi: 'Khó mà vứt thư cũ.' },
          ja: '{古|ふる}い {手|て}{紙|がみ}は なかなか {捨|す}てる ことが できません。'
        },
        {
          prompt: { vi: 'Khó mà chơi piano giỏi.' },
          ja: 'なかなか ピアノを {上|じょう}{手|ず}に {弾|ひ}く ことが できません。'
        }
      ]
    },
    {
      pattern: 'ぜひ',
      items: [
        {
          prompt: { vi: 'Tôi rất muốn cưỡi ngựa.' },
          ja: 'ぜひ {馬|うま}に {乗|の}りたいです。'
        },
        {
          prompt: { vi: 'Nhất định hãy đến công ty chúng tôi.' },
          ja: 'ぜひ {会|かい}{社|しゃ}へ {来|き}て ください。'
        },
        {
          prompt: { vi: 'Tôi rất muốn đi Kyoto.' },
          ja: 'ぜひ {京|きょう}{都|と}へ {行|い}きたいです。'
        },
        {
          prompt: { vi: 'Nhất định hãy chơi piano cho chúng tôi.' },
          ja: 'ぜひ ピアノを {弾|ひ}いて ください。'
        },
        {
          prompt: { vi: 'Tôi rất muốn ngắm núi Phú Sĩ.' },
          ja: 'ぜひ {富|ふ}{士|じ}{山|さん}を {見|み}たいです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'đặc biệt là' },
      ja: '{特|とく}に'
    },
    {
      prompt: { vi: 'Thế á! (biểu thị sự ngạc nhiên)' },
      ja: 'へえ。'
    },
    {
      prompt: { vi: 'Hay thật nhỉ.' },
      ja: 'それは {面|おも}{白|しろ}いですね。'
    },
    {
      prompt: { vi: 'khó mà, mãi mà (dùng với thể phủ định)' },
      ja: 'なかなか'
    },
    {
      prompt: { vi: 'Thật không ạ?' },
      ja: '{本|ほん}{当|とう}ですか。'
    },
    {
      prompt: { vi: 'nhất định' },
      ja: 'ぜひ。'
    }
  ]
};
