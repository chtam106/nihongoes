import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson12SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N / na-adj でした / じゃありませんでした',
      items: [
        {
          prompt: { vi: 'Hôm qua là ngày nghỉ.' },
          ja: 'きのうは {休|やす}みでした。'
        },
        {
          prompt: { vi: 'Bữa tiệc hôm qua náo nhiệt.' },
          ja: 'きのうの パーティーは にぎやかでした。'
        },
        {
          prompt: { vi: 'Bài thi hôm qua dễ.' },
          ja: 'きのうの {試|し}{験|けん}は {簡|かん}{単|たん}でした。'
        },
        {
          prompt: { vi: 'Khách sạn không yên tĩnh lắm. (câu quá khứ)' },
          ja: 'ホテルは あまり {静|しず}かじゃ ありませんでした。'
        },
        {
          prompt: { vi: 'Hôm đi du lịch trời mưa suốt.' },
          ja: '{旅|りょ}{行|こう}の {日|ひ}は ずっと {雨|あめ}でした。'
        }
      ]
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      items: [
        {
          prompt: { vi: 'Từ khách sạn ra ga gần. (câu quá khứ)' },
          ja: 'ホテルから {駅|えき}まで {近|ちか}かったです。'
        },
        {
          prompt: { vi: 'Tàu Shinkansen rất nhanh. (câu quá khứ)' },
          ja: '{新|しん}{幹|かん}{線|せん}は とても {速|はや}かったです。'
        },
        {
          prompt: { vi: 'Mùa xuân năm nay ấm áp. (câu quá khứ)' },
          ja: '{今|こ}{年|とし}の {春|はる}は {暖|あたた}かかったです。'
        },
        {
          prompt: { vi: 'Món sukiyaki hơi ngọt. (câu quá khứ, dùng ちょっと)' },
          ja: 'すき{焼|や}きは ちょっと {甘|あま}かったです。'
        },
        {
          prompt: { vi: 'Chuyến du lịch có vui không? ...Có, rất vui.' },
          ja: '{旅|りょ}{行|こう}は {楽|たの}しかったですか。……はい、とても {楽|たの}しかったです。'
        },
        {
          prompt: { vi: 'Hành lý hôm qua nặng.' },
          ja: 'きのうの {荷|に}{物|もつ}は {重|おも}かったです。'
        },
        {
          prompt: { vi: 'Bài thi hôm qua không khó lắm.' },
          ja: 'きのうの {試|し}{験|けん}は あまり {難|むずか}しくなかったです。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 より adj',
      items: [
        {
          prompt: { vi: 'Mùa hè nóng hơn mùa xuân.' },
          ja: '{夏|なつ}は {春|はる}より {暑|あつ}いです。'
        },
        {
          prompt: { vi: 'Mùa đông lạnh hơn mùa thu.' },
          ja: '{冬|ふゆ}は {秋|あき}より {寒|さむ}いです。'
        },
        {
          prompt: { vi: 'Thịt bò đắt hơn thịt heo.' },
          ja: '{牛|ぎゅう}{肉|にく}は {豚|ぶた}{肉|にく}より {高|たか}いです。'
        },
        {
          prompt: { vi: 'Kyoto đông người hơn Nara.' },
          ja: '{京|きょう}{都|と}は {奈|な}{良|ら}より {人|ひと}が {多|おお}いです。'
        },
        {
          prompt: { vi: 'Phòng này to hơn phòng kia nhiều.' },
          ja: 'この {部|へ}{屋|や}は あの {部|へ}{屋|や}より ずっと {大|おお}きいです。'
        }
      ]
    },
    {
      pattern: 'N1 と N2 と どちらが / N の ほうが',
      items: [
        {
          prompt: { vi: 'Tàu điện và xe buýt cái nào nhanh hơn? ...Tàu điện nhanh hơn.' },
          ja: '{電|でん}{車|しゃ}と バスと どちらが {速|はや}いですか。……{電|でん}{車|しゃ}の ほうが {速|はや}いです。'
        },
        {
          prompt: { vi: 'Sushi và tempura anh thích món nào hơn? ...Tôi thích sushi hơn.' },
          ja: 'おすしと てんぷらと どちらが {好|す}きですか。……おすしの ほうが {好|す}きです。'
        },
        {
          prompt: { vi: 'Cà phê và trà, anh muốn loại nào? (dùng お茶, いい)' },
          ja: 'コーヒーと お{茶|ちゃ}と どちらが いいですか。'
        },
        {
          prompt: { vi: 'Tokyo và Osaka nơi nào lớn hơn? ...Tokyo lớn hơn.' },
          ja: '{東|とう}{京|きょう}と {大|おお}{阪|さか}と どちらが {大|おお}きいですか。……{東|とう}{京|きょう}の ほうが {大|おお}きいです。'
        },
        {
          prompt: { vi: 'Bia và rượu vang, anh muốn loại nào? ...Loại nào cũng được. (dùng いい)' },
          ja: 'ビールと ワインと どちらが いいですか。……どちらも いいです。'
        }
      ]
    },
    {
      pattern: 'N [の {中|なか}] で {何|なに} / どこ / だれ / いつ が いちばん',

      items: [
        {
          prompt: { vi: 'Trong một năm, bạn thích lúc nào nhất? (dùng の中で)' },
          ja: '1{年|ねん}の {中|なか}で いつが いちばん {好|す}きですか。'
        },
        {
          prompt: { vi: 'Trong gia đình bạn, ai bận nhất? ...Bố tôi bận nhất. (dùng の中で)' },
          ja: '{家|か}{族|ぞく}の {中|なか}で だれが いちばん {忙|いそが}しいですか。……{父|ちち}が いちばん {忙|いそが}しいです。'
        },
        {
          prompt: { vi: 'Trên thế giới, đâu đông người nhất? (dùng の中で)' },
          ja: '{世|せ}{界|かい}の {中|なか}で どこが いちばん {人|ひと}が {多|おお}いですか。'
        },
        {
          prompt: {
            vi: 'Trong các món Nhật anh thích món nào nhất? ...Tôi thích tempura nhất. (dùng の中で)'
          },
          ja: '{日|に}{本|ほん}{料|りょう}{理|り}の {中|なか}で {何|なに}が いちばん {好|す}きですか。……てんぷらが いちばん {好|す}きです。'
        },
        {
          prompt: { vi: 'Trong năm lúc nào nóng nhất? ...Tháng 8 nóng nhất. (dùng で)' },
          ja: '1{年|ねん}で いつが いちばん {暑|あつ}いですか。……8{月|がつ}が いちばん {暑|あつ}いです。'
        }
      ]
    },
    {
      pattern: 'i-adj の',
      items: [
        {
          prompt: { vi: 'Cặp của tôi là cái nhỏ kia.' },
          ja: '{私|わたし}の かばんは あの {小|ちい}さいのです。'
        },
        {
          prompt: { vi: 'Cặp của anh Tanaka là cái nào? ...Cái to kia.' },
          ja: '{田|た}{中|なか}さんの かばんは どれですか。……あの {大|おお}きいのです。'
        },
        {
          prompt: { vi: 'Cho tôi cái nhẹ.' },
          ja: '{軽|かる}いのを ください。'
        },
        {
          prompt: { vi: 'Cái màu đỏ này bao nhiêu tiền?' },
          ja: 'この {赤|あか}いのは いくらですか。'
        },
        {
          prompt: { vi: 'Có cái nào rẻ không?' },
          ja: '{安|やす}いのは ありますか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Tôi về rồi. (nói khi về nhà)' },
      ja: 'ただいま。'
    },
    {
      prompt: { vi: 'Anh/Chị về rồi đấy à. (nói với người vừa về nhà)' },
      ja: 'お{帰|かえ}りなさい。'
    },
    {
      prompt: { vi: 'Ôi, đông người quá nhỉ!' },
      ja: 'わあ、すごい {人|ひと}ですね。'
    },
    {
      prompt: { vi: 'Tôi mệt rồi.' },
      ja: '{疲|つか}れました。'
    }
  ]
};
