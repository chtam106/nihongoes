import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson12SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N / na-adj でした / じゃありませんでした',
      items: [
        {
          prompt: {
            vi: 'Hôm qua là ngày nghỉ.',
            en: 'Yesterday was a day off.'
          },
          ja: 'きのうは{休|やす}みでした。'
        },
        {
          prompt: {
            vi: 'Bữa tiệc hôm qua náo nhiệt.',
            en: "Yesterday's party was lively."
          },
          ja: 'きのうのパーティーはにぎやかでした。'
        },
        {
          prompt: {
            vi: 'Bài thi hôm qua đơn giản.',
            en: "Yesterday's exam was easy. (use 簡単)"
          },
          ja: 'きのうの{試|し}{験|けん}は{簡|かん}{単|たん}でした。'
        },
        {
          prompt: {
            vi: 'Khách sạn hôm qua không yên tĩnh lắm.',
            en: "Yesterday's hotel wasn't very quiet."
          },
          ja: 'きのうのホテルはあまり{静|しず}かじゃありませんでした。'
        },
        {
          prompt: {
            vi: 'Tuần trước trời mưa suốt.',
            en: 'It rained the whole time last week.'
          },
          ja: '{先|せん}{週|しゅう}はずっと{雨|あめ}でした。'
        }
      ]
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      items: [
        {
          prompt: {
            vi: 'Lễ hội hôm qua đông người.',
            en: "There were a lot of people at yesterday's festival."
          },
          ja: 'きのうのお{祭|まつ}りは{人|ひと}が{多|おお}かったです。'
        },
        {
          prompt: {
            vi: 'Cà ri hôm qua rất cay.',
            en: "Yesterday's curry was very spicy."
          },
          ja: 'きのうのカレーはとても{辛|から}かったです。'
        },
        {
          prompt: {
            vi: 'Mùa xuân năm ngoái ấm áp.',
            en: 'Spring last year was warm.'
          },
          ja: '{去|きょ}{年|ねん}の{春|はる}は{暖|あたた}かかったです。'
        },
        {
          prompt: {
            vi: 'Món sukiyaki hôm qua không ngọt lắm.',
            en: "Yesterday's sukiyaki wasn't very sweet."
          },
          ja: 'きのうのすき{焼|や}きはあまり{甘|あま}くなかったです。'
        },
        {
          prompt: {
            vi: 'Chuyến du lịch có vui không? ...Vâng, rất vui.',
            en: 'Was the trip fun? ...Yes, it was a lot of fun.'
          },
          ja: '{旅|りょ}{行|こう}は{楽|たの}しかったですか？……はい、とても{楽|たの}しかったです。'
        },
        {
          prompt: {
            vi: 'Hành lý hôm qua nặng.',
            en: "Yesterday's luggage was heavy."
          },
          ja: 'きのうの{荷|に}{物|もつ}は{重|おも}かったです。'
        },
        {
          prompt: {
            vi: 'Bài thi hôm qua không khó lắm.',
            en: "Yesterday's exam wasn't very difficult."
          },
          ja: 'きのうの{試|し}{験|けん}はあまり{難|むずか}しくなかったです。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 より adj',
      items: [
        {
          prompt: {
            vi: 'Mùa hè nóng hơn mùa xuân.',
            en: 'Summer is hotter than spring.'
          },
          ja: '{夏|なつ}は{春|はる}より{暑|あつ}いです。'
        },
        {
          prompt: {
            vi: 'Mùa đông lạnh hơn mùa thu.',
            en: 'Winter is colder than fall.'
          },
          ja: '{冬|ふゆ}は{秋|あき}より{寒|さむ}いです。'
        },
        {
          prompt: {
            vi: 'Thịt bò đắt hơn thịt heo.',
            en: 'Beef is more expensive than pork.'
          },
          ja: '{牛|ぎゅう}{肉|にく}は{豚|ぶた}{肉|にく}より{高|たか}いです。'
        },
        {
          prompt: {
            vi: 'Kyoto đông người hơn Nara.',
            en: 'Kyoto has more people than Nara.'
          },
          ja: '{京|きょう}{都|と}は{奈|な}{良|ら}より{人|ひと}が{多|おお}いです。'
        },
        {
          prompt: {
            vi: 'Phòng này to hơn phòng kia nhiều.',
            en: 'This room is much bigger than that one.'
          },
          ja: 'この{部|へ}{屋|や}はあの{部|へ}{屋|や}よりずっと{大|おお}きいです。'
        }
      ]
    },
    {
      pattern: 'N1 と N2 と どちらが / N の ほうが',
      items: [
        {
          prompt: {
            vi: 'Tàu điện và xe buýt, cái nào nhanh hơn? ...Tàu điện nhanh hơn.',
            en: 'Which is faster, the train or the bus? ...The train is faster.'
          },
          ja: '{電|でん}{車|しゃ}とバスとどちらが{速|はや}いですか？……{電|でん}{車|しゃ}のほうが{速|はや}いです。'
        },
        {
          prompt: {
            vi: 'Sushi và tempura, anh thích món nào hơn? ...Tôi thích sushi hơn.',
            en: 'Which do you like better, sushi or tempura? ...I like sushi better.'
          },
          ja: 'おすしとてんぷらとどちらが{好|す}きですか？……おすしのほうが{好|す}きです。'
        },
        {
          prompt: {
            vi: 'Cà phê và trà đen, anh chọn loại nào?',
            en: 'Which would you like, coffee or black tea? (use いい)'
          },
          ja: 'コーヒーと{紅|こう}{茶|ちゃ}とどちらがいいですか？'
        },
        {
          prompt: {
            vi: 'Tokyo và Osaka, nơi nào lớn hơn? ...Tokyo lớn hơn.',
            en: 'Which is bigger, Tokyo or Osaka? ...Tokyo is bigger.'
          },
          ja: '{東|とう}{京|きょう}と{大|おお}{阪|さか}とどちらが{大|おお}きいですか？……{東|とう}{京|きょう}のほうが{大|おお}きいです。'
        },
        {
          prompt: {
            vi: 'Bia và rượu vang, anh thích loại nào hơn? ...Tôi thích cả hai.',
            en: 'Which do you like better, beer or wine? ...I like both.'
          },
          ja: 'ビールとワインとどちらが{好|す}きですか？……どちらも{好|す}きです。'
        }
      ]
    },
    {
      pattern: 'N [の {中|なか}] で {何|なに} / どこ / だれ / いつ が いちばん',

      items: [
        {
          prompt: {
            vi: 'Trong một năm, bạn thích lúc nào nhất?',
            en: 'What time of the year do you like best? (use の中で)'
          },
          ja: '{１|いち}{年|ねん}の{中|なか}でいつがいちばん{好|す}きですか？'
        },
        {
          prompt: {
            vi: 'Trong gia đình bạn, ai bận nhất? ...Bố tôi bận nhất.',
            en: 'Who is the busiest in your family? ...My father is the busiest. (use の中で)'
          },
          ja: '{家|か}{族|ぞく}の{中|なか}でだれがいちばん{忙|いそが}しいですか？……{父|ちち}がいちばん{忙|いそが}しいです。'
        },
        {
          prompt: {
            vi: 'Trên thế giới, nơi nào đông người nhất?',
            en: 'Where in the world are there the most people? (use の中で)'
          },
          ja: '{世|せ}{界|かい}の{中|なか}でどこがいちばん{人|ひと}が{多|おお}いですか？'
        },
        {
          prompt: {
            vi: 'Trong các môn thể thao, anh thích môn nào nhất? ...Tôi thích bóng đá nhất.',
            en: 'What sport do you like best? ...I like soccer best. (use の中で)'
          },
          ja: 'スポーツの{中|なか}で{何|なに}がいちばん{好|す}きですか？……サッカーがいちばん{好|す}きです。'
        },
        {
          prompt: {
            vi: 'Trong một năm, lúc nào nóng nhất? ...Tháng 8 nóng nhất.',
            en: 'When is the hottest time of the year? ...August is the hottest. (use の中で)'
          },
          ja: '{１|いち}{年|ねん}の{中|なか}でいつがいちばん{暑|あつ}いですか？……{８|はち}{月|がつ}がいちばん{暑|あつ}いです。'
        }
      ]
    },
    {
      pattern: 'i-adj の',
      items: [
        {
          prompt: {
            vi: 'Cặp của tôi là cái nhỏ kia.',
            en: 'My bag is that small one.'
          },
          ja: '{私|わたし}のかばんはあの{小|ちい}さいのです。'
        },
        {
          prompt: {
            vi: 'Cặp của anh Tanaka là cái nào? ...Là cái to kia.',
            en: "Which bag is Mr. Tanaka's? ...That big one."
          },
          ja: '{田|た}{中|なか}さんのかばんはどれですか？……あの{大|おお}きいのです。'
        },
        {
          prompt: {
            vi: 'Cho tôi cái nhẹ.',
            en: 'A light one, please.'
          },
          ja: '{軽|かる}いのをください。'
        },
        {
          prompt: {
            vi: 'Cái màu đỏ này bao nhiêu tiền?',
            en: 'How much is this red one?'
          },
          ja: 'この{赤|あか}いのはいくらですか？'
        },
        {
          prompt: {
            vi: 'Cái màu đen kia là của anh Tanaka.',
            en: "That black one is Mr. Tanaka's."
          },
          ja: 'あの{黒|くろ}いのは{田|た}{中|なか}さんのです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi về rồi đây. (nói khi về nhà)',
        en: "I'm home. (said when you come home)"
      },
      ja: 'ただいま。'
    },
    {
      prompt: {
        vi: 'Anh/Chị về rồi đấy à. (nói với người vừa về nhà)',
        en: 'Welcome back. (said to someone who has just come home)'
      },
      ja: 'お{帰|かえ}りなさい。'
    },
    {
      prompt: {
        vi: 'Ôi, đông người quá nhỉ!',
        en: 'Wow, what a crowd!'
      },
      ja: 'わあ、すごい{人|ひと}ですね。'
    },
    {
      prompt: {
        vi: 'Tôi mệt rồi.',
        en: "I'm tired. (use the past form)"
      },
      ja: '{疲|つか}れました。'
    }
  ]
};
