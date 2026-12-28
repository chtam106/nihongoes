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
            vi: 'Khách sạn hôm qua không yên tĩnh lắm.',
            en: "The hotel yesterday wasn't very quiet."
          },
          ja: 'きのうのホテルはあまり{静|しず}かじゃありませんでした。'
        }
      ]
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      items: [
        {
          prompt: {
            vi: 'Món sukiyaki hôm qua không ngọt lắm.',
            en: "The sukiyaki yesterday wasn't very sweet."
          },
          ja: 'きのうのすき{焼|や}きはあまり{甘|あま}くなかったです。'
        },
        {
          prompt: {
            vi: 'Chuyến du lịch có vui không? ...Vâng, rất vui.',
            en: 'Was the trip fun? ...Yes, it was a lot of fun.'
          },
          ja: '{旅|りょ}{行|こう}は{楽|たの}しかったですか？……はい、とても{楽|たの}しかったです。'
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
            vi: 'Bia và rượu vang, anh/chị thích loại nào hơn? ...Tôi thích cả hai.',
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
            vi: 'Trong gia đình anh/chị, ai bận nhất? (dùng の中で) ...Bố tôi bận nhất.',
            en: 'Who is the busiest in your family? ...My father is the busiest. (use の中で)'
          },
          ja: '{家|か}{族|ぞく}の{中|なか}でだれがいちばん{忙|いそが}しいですか？……{父|ちち}がいちばん{忙|いそが}しいです。'
        },
        {
          prompt: {
            vi: 'Trong các môn thể thao, anh/chị thích môn nào nhất? (dùng の中で) ...Tôi thích bóng đá nhất.',
            en: 'What sport do you like best? ...I like soccer best. (use の中で)'
          },
          ja: 'スポーツの{中|なか}で{何|なに}がいちばん{好|す}きですか？……サッカーがいちばん{好|す}きです。'
        }
      ]
    },
    {
      pattern: 'i-adj の',
      items: [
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
            en: 'A light one, please. (not heavy)'
          },
          ja: '{軽|かる}いのをください。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Tôi về rồi đây. (nói khi vừa đi đâu về: về nhà, về công ty, ...)',
        en: "I'm back. (said when you come back to your home, your office, ...)"
      },
      ja: 'ただいま。'
    },
    {
      prompt: {
        vi: 'Anh/Chị về rồi đấy à. (nói với người vừa đi đâu về: về nhà, về công ty, ...)',
        en: 'Welcome back. (said to someone who has just come back to their home, their office, ...)'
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
