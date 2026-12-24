import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson12SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N / na-adj でした / じゃありませんでした',
      items: [
        {
          prompt: { vi: 'Hôm qua là ngày nghỉ.' },
          ja: 'きのうは{休|やす}みでした。'
        },
        {
          prompt: { vi: 'Bữa tiệc hôm qua náo nhiệt.' },
          ja: 'きのうのパーティーはにぎやかでした。'
        },
        {
          prompt: { vi: 'Bài thi hôm qua đơn giản.' },
          ja: 'きのうの{試|し}{験|けん}は{簡|かん}{単|たん}でした。'
        },
        {
          prompt: { vi: 'Khách sạn hôm qua không yên tĩnh lắm.' },
          ja: 'きのうのホテルはあまり{静|しず}かじゃありませんでした。'
        },
        {
          prompt: { vi: 'Tuần trước trời mưa suốt.' },
          ja: '{先|せん}{週|しゅう}はずっと{雨|あめ}でした。'
        }
      ]
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      items: [
        {
          prompt: { vi: 'Lễ hội hôm qua đông người.' },
          ja: 'きのうのお{祭|まつ}りは{人|ひと}が{多|おお}かったです。'
        },
        {
          prompt: { vi: 'Cà ri hôm qua rất cay.' },
          ja: 'きのうのカレーはとても{辛|から}かったです。'
        },
        {
          prompt: { vi: 'Mùa xuân năm ngoái ấm áp.' },
          ja: '{去|きょ}{年|ねん}の{春|はる}は{暖|あたた}かかったです。'
        },
        {
          prompt: { vi: 'Món sukiyaki hôm qua không ngọt lắm.' },
          ja: 'きのうのすき{焼|や}きはあまり{甘|あま}くなかったです。'
        },
        {
          prompt: { vi: 'Chuyến du lịch có vui không? ...Vâng, rất vui.' },
          ja: '{旅|りょ}{行|こう}は{楽|たの}しかったですか？……はい、とても{楽|たの}しかったです。'
        },
        {
          prompt: { vi: 'Hành lý hôm qua nặng.' },
          ja: 'きのうの{荷|に}{物|もつ}は{重|おも}かったです。'
        },
        {
          prompt: { vi: 'Bài thi hôm qua không khó lắm.' },
          ja: 'きのうの{試|し}{験|けん}はあまり{難|むずか}しくなかったです。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 より adj',
      items: [
        {
          prompt: { vi: 'Mùa hè nóng hơn mùa xuân.' },
          ja: '{夏|なつ}は{春|はる}より{暑|あつ}いです。'
        },
        {
          prompt: { vi: 'Mùa đông lạnh hơn mùa thu.' },
          ja: '{冬|ふゆ}は{秋|あき}より{寒|さむ}いです。'
        },
        {
          prompt: { vi: 'Thịt bò đắt hơn thịt heo.' },
          ja: '{牛|ぎゅう}{肉|にく}は{豚|ぶた}{肉|にく}より{高|たか}いです。'
        },
        {
          prompt: { vi: 'Kyoto đông người hơn Nara.' },
          ja: '{京|きょう}{都|と}は{奈|な}{良|ら}より{人|ひと}が{多|おお}いです。'
        },
        {
          prompt: { vi: 'Phòng này to hơn phòng kia nhiều.' },
          ja: 'この{部|へ}{屋|や}はあの{部|へ}{屋|や}よりずっと{大|おお}きいです。'
        }
      ]
    },
    {
      pattern: 'N1 と N2 と どちらが / N の ほうが',
      items: [
        {
          prompt: { vi: 'Tàu điện và xe buýt, cái nào nhanh hơn? ...Tàu điện nhanh hơn.' },
          ja: '{電|でん}{車|しゃ}とバスとどちらが{速|はや}いですか？……{電|でん}{車|しゃ}のほうが{速|はや}いです。'
        },
        {
          prompt: { vi: 'Sushi và tempura, anh thích món nào hơn? ...Tôi thích sushi hơn.' },
          ja: 'おすしとてんぷらとどちらが{好|す}きですか？……おすしのほうが{好|す}きです。'
        },
        {
          prompt: { vi: 'Cà phê và trà đen, anh chọn loại nào?' },
          ja: 'コーヒーと{紅|こう}{茶|ちゃ}とどちらがいいですか？'
        },
        {
          prompt: { vi: 'Tokyo và Osaka, nơi nào lớn hơn? ...Tokyo lớn hơn.' },
          ja: '{東|とう}{京|きょう}と{大|おお}{阪|さか}とどちらが{大|おお}きいですか？……{東|とう}{京|きょう}のほうが{大|おお}きいです。'
        },
        {
          prompt: { vi: 'Bia và rượu vang, anh thích loại nào hơn? ...Tôi thích cả hai.' },
          ja: 'ビールとワインとどちらが{好|す}きですか？……どちらも{好|す}きです。'
        }
      ]
    },
    {
      pattern: 'N [の {中|なか}] で {何|なに} / どこ / だれ / いつ が いちばん',

      items: [
        {
          prompt: { vi: 'Trong một năm, bạn thích lúc nào nhất?' },
          ja: '{1|いち}{年|ねん}の{中|なか}でいつがいちばん{好|す}きですか？'
        },
        {
          prompt: { vi: 'Trong gia đình bạn, ai bận nhất? ...Bố tôi bận nhất.' },
          ja: '{家|か}{族|ぞく}の{中|なか}でだれがいちばん{忙|いそが}しいですか？……{父|ちち}がいちばん{忙|いそが}しいです。'
        },
        {
          prompt: { vi: 'Trên thế giới, nơi nào đông người nhất?' },
          ja: '{世|せ}{界|かい}の{中|なか}でどこがいちばん{人|ひと}が{多|おお}いですか？'
        },
        {
          prompt: {
            vi: 'Trong các môn thể thao, anh thích môn nào nhất? ...Tôi thích bóng đá nhất.'
          },
          ja: 'スポーツの{中|なか}で{何|なに}がいちばん{好|す}きですか？……サッカーがいちばん{好|す}きです。'
        },
        {
          prompt: { vi: 'Trong một năm, lúc nào nóng nhất? ...Tháng 8 nóng nhất.' },
          ja: '{1|いち}{年|ねん}の{中|なか}でいつがいちばん{暑|あつ}いですか？……{8|はち}{月|がつ}がいちばん{暑|あつ}いです。'
        }
      ]
    },
    {
      pattern: 'i-adj の',
      items: [
        {
          prompt: { vi: 'Cặp của tôi là cái nhỏ kia.' },
          ja: '{私|わたし}のかばんはあの{小|ちい}さいのです。'
        },
        {
          prompt: { vi: 'Cặp của anh Tanaka là cái nào? ...Là cái to kia.' },
          ja: '{田|た}{中|なか}さんのかばんはどれですか？……あの{大|おお}きいのです。'
        },
        {
          prompt: { vi: 'Cho tôi cái nhẹ.' },
          ja: '{軽|かる}いのをください。'
        },
        {
          prompt: { vi: 'Cái màu đỏ này bao nhiêu tiền?' },
          ja: 'この{赤|あか}いのはいくらですか？'
        },
        {
          prompt: { vi: 'Cái màu đen kia là của anh Tanaka.' },
          ja: 'あの{黒|くろ}いのは{田|た}{中|なか}さんのです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Tôi về rồi đây. (nói khi về nhà)' },
      ja: 'ただいま。'
    },
    {
      prompt: { vi: 'Anh/Chị về rồi đấy à. (nói với người vừa về nhà)' },
      ja: 'お{帰|かえ}りなさい。'
    },
    {
      prompt: { vi: 'Ôi, đông người quá nhỉ!' },
      ja: 'わあ、すごい{人|ひと}ですね。'
    },
    {
      prompt: { vi: 'Tôi mệt rồi.' },
      ja: '{疲|つか}れました。'
    }
  ]
};
