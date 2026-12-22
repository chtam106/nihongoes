import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson18SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V (dictionary form)',
      items: [
        {
          prompt: {
            en: 'I wash my hands every morning. (plain)',
            vi: 'Mỗi sáng tôi rửa tay. (thân mật)'
          },
          ja: '{毎|まい}{朝|あさ} {手|て}を {洗|あら}う。'
        },
        {
          prompt: {
            en: 'Yuki plays the piano every day. (plain)',
            vi: 'Yuki chơi piano mỗi ngày. (thân mật)'
          },
          ja: 'ゆきさんは {毎|まい}{日|にち} ピアノを {弾|ひ}く。'
        },
        {
          prompt: { en: 'Alex sings songs at home. (plain)', vi: 'Alex hát ở nhà. (thân mật)' },
          ja: 'アレックスさんは {家|いえ}で {歌|うた}を {歌|うた}う。'
        },
        {
          prompt: { en: 'Maria collects stamps. (plain)', vi: 'Maria sưu tầm tem. (thân mật)' },
          ja: 'マリアさんは {切|きっ}{手|て}を {集|あつ}める。'
        },
        {
          prompt: {
            en: 'I throw away the trash every night. (plain)',
            vi: 'Mỗi tối tôi vứt rác. (thân mật)'
          },
          ja: '{毎|まい}{晩|ばん} ごみを {捨|す}てる。'
        },
        {
          prompt: {
            en: 'The section chief drives to work every day. (plain)',
            vi: 'Trưởng ban ngày nào cũng đi làm bằng ô tô. (thể thường)'
          },
          ja: '{課|か}{長|ちょう}は {毎|まい}{日|にち} {車|くるま}で {会|かい}{社|しゃ}へ {行|い}く。'
        }
      ]
    },
    {
      pattern: 'N / V-{こと|こと} が できます',

      items: [
        {
          prompt: { en: 'Can you play the piano?', vi: 'Anh/chị chơi piano được không?' },
          ja: 'ピアノが できますか。'
        },
        {
          prompt: {
            en: 'Can you play the piano? ...Yes, a little.',
            vi: 'Anh chơi được piano không? ...Được, một chút.'
          },
          ja: 'ピアノを {弾|ひ}く ことが できますか。……はい、{少|すこ}し できます。'
        },
        {
          prompt: { en: 'Can you drive?', vi: 'Anh/chị lái xe được không?' },
          ja: '{運|うん}{転|てん}が できますか。'
        },
        {
          prompt: { en: 'I can swim 100 meters.', vi: 'Tôi bơi được 100 mét.' },
          ja: '100メートル {泳|およ}ぐ ことが できます。'
        },
        {
          prompt: { en: 'Can I pay in cash?', vi: 'Tôi trả bằng tiền mặt được không?' },
          ja: '{現|げん}{金|きん}で {払|はら}う ことが できますか。'
        },
        {
          prompt: { en: 'Can I exchange this money here?', vi: 'Ở đây đổi tiền này được không?' },
          ja: 'ここで この お{金|かね}を {換|か}える ことが できますか。'
        },
        {
          prompt: { en: 'I can use the Internet at home.', vi: 'Ở nhà tôi dùng Internet được.' },
          ja: '{家|いえ}で インターネットを {使|つか}う ことが できます。'
        }
      ]
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',

      items: [
        {
          prompt: { en: 'What is your hobby?', vi: 'Sở thích của anh/chị là gì?' },
          ja: '{趣|しゅ}{味|み}は {何|なん}ですか。'
        },
        {
          prompt: { en: 'My hobby is music.', vi: 'Sở thích của tôi là âm nhạc.' },
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {音|おん}{楽|がく}です。'
        },
        {
          prompt: { en: 'My hobby is writing a diary.', vi: 'Sở thích của tôi là viết nhật ký.' },
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {日|にっ}{記|き}を {書|か}く ことです。'
        },
        {
          prompt: { en: 'My hobby is collecting stamps.', vi: 'Sở thích của tôi là sưu tầm tem.' },
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {切|きっ}{手|て}を {集|あつ}める ことです。'
        },
        {
          prompt: { en: "My father's hobby is fishing.", vi: 'Sở thích của bố tôi là câu cá.' },
          ja: '{父|ちち}の {趣|しゅ}{味|み}は {釣|つ}りです。'
        },
        {
          prompt: { en: "My mother's hobby is cooking.", vi: 'Sở thích của mẹ tôi là nấu ăn.' },
          ja: '{母|はは}の {趣|しゅ}{味|み}は {料|りょう}{理|り}を {作|つく}る ことです。'
        }
      ]
    },
    {
      pattern: 'V / N の / time まえに',
      items: [
        {
          prompt: { en: 'Before a meal, I wash my hands.', vi: 'Trước bữa ăn, tôi rửa tay.' },
          ja: '{食|しょく}{事|じ}の {前|まえ}に、{手|て}を {洗|あら}います。'
        },
        {
          prompt: {
            en: 'I brush my teeth before going to bed.',
            vi: 'Trước khi ngủ tôi đánh răng.'
          },
          ja: '{寝|ね}る {前|まえ}に、{歯|は}を {磨|みが}きます。'
        },
        {
          prompt: {
            en: 'I book a hotel before going on a trip.',
            vi: 'Trước khi đi du lịch tôi đặt khách sạn.'
          },
          ja: '{旅|りょ}{行|こう}に {行|い}く {前|まえ}に、ホテルを {予|よ}{約|やく}します。'
        },
        {
          prompt: {
            en: 'Before prayer, I wash my hands.',
            vi: 'Trước khi cầu nguyện, tôi rửa tay.'
          },
          ja: 'お{祈|いの}りの {前|まえ}に、{手|て}を {洗|あら}います。'
        },
        {
          prompt: {
            en: 'Tanaka went out one hour ago.',
            vi: 'Anh Tanaka đã ra ngoài cách đây một tiếng.'
          },
          ja: '{田|た}{中|なか}さんは 1{時|じ}{間|かん} {前|まえ}に {出|で}かけました。'
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      items: [
        {
          prompt: {
            en: 'In the city it is hard to see horses.',
            vi: 'Ở thành phố khó mà thấy ngựa.'
          },
          ja: '{町|まち}では なかなか {馬|うま}を {見|み}る ことが できません。'
        },
        {
          prompt: {
            en: 'I am busy, so I can hardly write in my diary.',
            vi: 'Bận nên khó mà viết nhật ký.'
          },
          ja: '{忙|いそが}しくて、なかなか {日|にっ}{記|き}を {書|か}く ことが できません。'
        },
        {
          prompt: {
            en: 'I can hardly reserve a popular hotel.',
            vi: 'Khó mà đặt được khách sạn nổi tiếng.'
          },
          ja: '{人|にん}{気|き}の ホテルは なかなか {予|よ}{約|やく}することが できません。'
        },
        {
          prompt: {
            en: 'I can hardly throw away old letters.',
            vi: 'Khó mà vứt thư cũ.'
          },
          ja: '{古|ふる}い {手|て}{紙|がみ}は なかなか {捨|す}てることが できません。'
        },
        {
          prompt: {
            en: 'I can hardly play the piano well.',
            vi: 'Khó mà chơi piano giỏi.'
          },
          ja: 'なかなか ピアノを {上|じょう}{手|ず}に {弾|ひ}く ことが できません。'
        }
      ]
    },
    {
      pattern: 'ぜひ',
      items: [
        {
          prompt: { en: 'I definitely want to ride a horse.', vi: 'Tôi rất muốn cưỡi ngựa.' },
          ja: 'ぜひ {馬|うま}に {乗|の}りたいです。'
        },
        {
          prompt: {
            en: 'Please come to our company by all means.',
            vi: 'Nhất định hãy đến công ty chúng tôi.'
          },
          ja: 'ぜひ {会|かい}{社|しゃ}へ {来|き}て ください。'
        },
        {
          prompt: {
            en: 'I would really like to go to Kyoto at least once.',
            vi: 'Nhất định tôi muốn đi đến Kyoto một lần.'
          },
          ja: 'ぜひ {一|いち}{度|ど} {京|きょう}{都|と}へ {行|い}きたいです。'
        },
        {
          prompt: {
            en: 'Please play the piano for us by all means.',
            vi: 'Nhất định hãy chơi piano cho chúng tôi.'
          },
          ja: 'ぜひ ピアノを {弾|ひ}いて ください。'
        },
        {
          prompt: {
            en: 'I would really like to climb Mt. Fuji.',
            vi: 'Nhất định tôi muốn leo núi Phú Sĩ.'
          },
          ja: 'ぜひ {富|ふ}{士|じ}{山|さん}に {登|のぼ}りたいです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'especially', vi: 'đặc biệt là' },
      ja: '{特|とく}に'
    },
    {
      prompt: { en: 'Oh, really? (shows surprise)', vi: 'Thế á! (biểu thị sự ngạc nhiên)' },
      ja: 'へえ。'
    },
    {
      prompt: { en: 'That is interesting, is it not?', vi: 'Hay thật nhỉ.' },
      ja: 'それは {面|おも}{白|しろ}いですね。'
    },
    {
      prompt: {
        en: 'not easily, not as expected (with negative)',
        vi: 'khó mà, mãi mà (dùng với thể phủ định)'
      },
      ja: 'なかなか'
    },
    {
      prompt: { en: 'Really?', vi: 'Thật không ạ?' },
      ja: '{本|ほん}{当|とう}ですか。'
    },
    {
      prompt: { en: 'by all means, definitely', vi: 'nhất định' },
      ja: 'ぜひ。'
    }
  ]
};
