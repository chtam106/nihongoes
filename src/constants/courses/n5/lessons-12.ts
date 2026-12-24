import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 12 (past tense, より, どちら, いちばん). */
export const n5Lesson12: Lesson = {
  id: 'lesson-12',
  number: 12,
  title: {
    en: 'Which is faster, train or bus?',
    vi: 'Tàu hay xe buýt nhanh hơn?'
  },
  focus: {
    en: 'Talk about the past with でした and 〜かったです, compare two things with より and どちら, and pick the best with いちばん.',
    vi: 'Nói quá khứ với でした và 〜かったです, so sánh hai thứ bằng より và どちら, chọn nhất với いちばん.'
  },
  vocab: [
    {
      word: '{簡|かん}{単|たん} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'simple, easy', vi: 'đơn giản, dễ' }
    },
    {
      word: '{近|ちか}い',
      partOfSpeech: 'adjective',
      meaning: {
        en: 'near, close (in place or time)',
        vi: 'gần (địa điểm hoặc thời gian)'
      }
    },
    {
      word: '{遠|とお}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'far, distant', vi: 'xa' }
    },
    {
      word: '{速|はや}い、{早|はや}い',
      reading: 'はやい',
      partOfSpeech: 'adjective',
      meaning: { en: 'fast (speed); early (time)', vi: 'nhanh (tốc độ); sớm (thời gian)' }
    },
    {
      word: '{遅|おそ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'slow; late', vi: 'chậm; muộn' }
    },
    {
      word: '{多|おお}い [{人|ひと}が～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'determiner', vi: 'determiner' },
      meaning: { en: 'many (people)', vi: 'nhiều, đông (người, xe, đồ vật)' }
    },
    {
      word: '{少|すく}ない [{人|ひと}が～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'determiner', vi: 'determiner' },
      meaning: { en: 'few, little (people, cars, things)', vi: 'ít (người, xe, đồ vật)' }
    },
    {
      word: '{暖|あたた}かい、{温|あたた}かい',
      reading: 'あたたかい',
      partOfSpeech: 'adjective',
      meaning: {
        en: 'warm (weather); warm, hot (food, drink)',
        vi: 'ấm (thời tiết); ấm, nóng (đồ ăn, đồ uống)'
      }
    },
    {
      word: '{涼|すず}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'cool (weather)', vi: 'mát (thời tiết)' }
    },
    {
      word: '{甘|あま}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'sweet', vi: 'ngọt' }
    },
    {
      word: '{辛|から}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'spicy, hot (food)', vi: 'cay' }
    },
    {
      word: '{重|おも}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'heavy', vi: 'nặng' }
    },
    {
      word: '{軽|かる}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'light (weight)', vi: 'nhẹ' }
    },
    {
      word: 'いい [コーヒーが～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'preferred, the one I would choose (a dish, a drink)',
        vi: 'thích hơn, muốn chọn (khi chọn món, đồ uống)'
      }
    },
    {
      word: '{季|き}{節|せつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'season', vi: 'mùa' }
    },
    {
      word: '{春|はる}',
      partOfSpeech: 'noun',
      meaning: { en: 'spring', vi: 'mùa xuân' }
    },
    {
      word: '{夏|なつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'summer', vi: 'mùa hè' }
    },
    {
      word: '{秋|あき}',
      partOfSpeech: 'noun',
      meaning: { en: 'autumn', vi: 'mùa thu' }
    },
    {
      word: '{冬|ふゆ}',
      partOfSpeech: 'noun',
      meaning: { en: 'winter', vi: 'mùa đông' }
    },
    {
      word: '{天|てん}{気|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'weather', vi: 'thời tiết' }
    },
    {
      word: '{雨|あめ}',
      partOfSpeech: 'noun',
      meaning: { en: 'rain', vi: 'mưa' }
    },
    {
      word: '{雪|ゆき}',
      partOfSpeech: 'noun',
      meaning: { en: 'snow', vi: 'tuyết' }
    },
    {
      word: '{曇|くも}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'verb' },
      meaning: { en: 'cloudy', vi: 'trời nhiều mây, trời âm u' }
    },
    {
      word: 'ホテル',
      partOfSpeech: 'noun',
      meaning: { en: 'hotel', vi: 'hotel - khách sạn' }
    },
    {
      word: '{空|くう}{港|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'airport', vi: 'sân bay' }
    },
    {
      word: '{海|うみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'sea, ocean', vi: 'biển, đại dương' }
    },
    {
      word: '{世|せ}{界|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'world', vi: 'thế giới' }
    },
    {
      word: 'パーティー',
      partOfSpeech: 'noun',
      meaning: {
        en: 'party (～を します: hold a party)',
        vi: 'party - tiệc (～を します: tổ chức tiệc)'
      }
    },
    {
      word: 'お{祭|まつ}り',
      partOfSpeech: 'noun',
      meaning: { en: 'festival', vi: 'lễ hội' }
    },
    {
      word: 'すき{焼|や}き',
      partOfSpeech: 'noun',
      meaning: { en: 'sukiyaki (beef hot pot)', vi: 'lẩu thịt bò sukiyaki' }
    },
    {
      word: '{刺|さし}{身|み}',
      partOfSpeech: 'noun',
      meaning: { en: 'sashimi (raw fish)', vi: 'sashimi, gỏi cá sống' }
    },
    {
      word: 'おすし',
      partOfSpeech: 'noun',
      meaning: { en: 'sushi', vi: 'sushi' }
    },
    {
      word: 'てんぷら',
      partOfSpeech: 'noun',
      meaning: { en: 'tempura', vi: 'tempura, tôm rau chiên' }
    },
    {
      word: '{豚|ぶた}{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { en: 'pork', vi: 'thịt heo, thịt lợn' }
    },
    {
      word: 'とり{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { en: 'chicken (meat)', vi: 'thịt gà' }
    },
    {
      word: '{牛|ぎゅう}{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { en: 'beef', vi: 'thịt bò' }
    },
    {
      word: 'レモン',
      partOfSpeech: 'noun',
      meaning: { en: 'lemon', vi: 'lemon - chanh' }
    },
    {
      word: '{生|い}け{花|ばな}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'flower arranging (～を します: do ikebana)',
        vi: 'cắm hoa (～を します: cắm hoa)'
      }
    },
    {
      word: '{紅|もみ}{葉|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'red maple leaves', vi: 'lá đỏ, lá phong' }
    },
    {
      word: 'どちら',
      partOfSpeech: 'pronoun',
      meaning: { en: 'which (of two)', vi: 'cái nào (trong hai)' }
    },
    {
      word: 'どちらも',
      partOfSpeech: 'pronoun',
      meaning: { en: 'both (of two)', vi: 'cả hai' }
    },
    {
      word: '{一|いち}{番|ばん}',
      partOfSpeech: 'adverb',
      meaning: { en: 'most, best, number one', vi: 'nhất, số một' }
    },
    {
      word: 'ずっと',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'much more, by far; the whole time',
        vi: 'hơn hẳn (khi so sánh); suốt (thời gian)'
      }
    },
    {
      word: '{初|はじ}めて',
      partOfSpeech: 'adverb',
      meaning: { en: 'for the first time', vi: 'lần đầu tiên' }
    }
  ],
  phrases: [
    {
      word: 'ただいま。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: {
        en: 'I am home. (said when arriving home)',
        vi: 'Tôi về rồi. (nói khi về nhà)'
      }
    },
    {
      word: 'お{帰|かえ}りなさい。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Welcome back. (to someone returning home)',
        vi: 'Anh/Chị về rồi đấy à. (nói với người vừa về nhà)'
      }
    },
    {
      word: 'わあ、すごい {人|ひと}ですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Wow, what a crowd! (すごい: amazing)',
        vi: 'Ôi, đông người quá nhỉ! (すごい: ghê, quá chừng)'
      }
    },
    {
      word: '{疲|つか}れました。',
      partOfSpeech: 'expression',
      meaning: { en: 'I am tired.', vi: 'Tôi mệt rồi.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson12-hokkaido',
      title: { en: 'How was Hokkaido?', vi: 'Hokkaido thế nào?' },
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'ただいま。',
          meaning: { en: 'I am back.', vi: 'Tôi về rồi đây.' }
        },
        {
          speakerId: 'lin',
          ja: 'お{帰|かえ}りなさい。{北|ほっ}{海|かい}{道|どう}は どうでしたか。',
          meaning: {
            en: 'Welcome back. How was Hokkaido?',
            vi: 'Anh về rồi đấy à. Hokkaido thế nào?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{寒|さむ}かったですが、{雪|ゆき}が とても きれいでした。',
          meaning: {
            en: 'It was cold, but the snow was very beautiful.',
            vi: 'Lạnh nhưng tuyết rất đẹp.'
          }
        },
        {
          speakerId: 'lin',
          ja: '{食|た}べ{物|もの}は {何|なに}が いちばん おいしかったですか。',
          meaning: { en: 'What was the best thing you ate?', vi: 'Đồ ăn thì món nào ngon nhất?' }
        },
        {
          speakerId: 'ken',
          ja: 'おすしが いちばん おいしかったです。これ、お{祭|まつ}りの {写|しゃ}{真|しん}です。',
          meaning: {
            en: 'The sushi was the best. This is a photo of the festival.',
            vi: 'Sushi ngon nhất. Đây là ảnh lễ hội.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'わあ、すごい {人|ひと}ですね。',
          meaning: { en: 'Wow, what a crowd!', vi: 'Ôi, đông người quá nhỉ!' }
        },
        {
          speakerId: 'ken',
          ja: 'ええ、とても にぎやかでした。{少|すこ}し {疲|つか}れました。',
          meaning: {
            en: 'Yes, it was very lively. I am a little tired.',
            vi: 'Vâng, rất náo nhiệt. Tôi hơi mệt.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson12-museum',
      title: { en: 'Bus or underground', vi: 'Xe buýt hay tàu điện ngầm' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: '{美|び}{術|じゅつ}{館|かん}まで バスと {地|ち}{下|か}{鉄|てつ}と どちらが {速|はや}いですか。',
          meaning: {
            en: 'Which is faster to the art museum, the bus or the underground?',
            vi: 'Đến bảo tàng mỹ thuật thì xe buýt hay tàu điện ngầm nhanh hơn?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{地|ち}{下|か}{鉄|てつ}の ほうが {速|はや}いです。10{分|ぷん}ぐらいです。',
          meaning: {
            en: 'The underground is faster. It takes about ten minutes.',
            vi: 'Tàu điện ngầm nhanh hơn. Khoảng 10 phút.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'バスは どのくらい かかりますか。',
          meaning: { en: 'How long does the bus take?', vi: 'Xe buýt mất bao lâu?' }
        },
        {
          speakerId: 'tom',
          ja: '25{分|ふん}ぐらい かかりますが、バスの ほうが {安|やす}いです。',
          meaning: {
            en: 'It takes about 25 minutes, but the bus is cheaper.',
            vi: 'Mất khoảng 25 phút nhưng xe buýt rẻ hơn.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'じゃ、バスで {行|い}きます。',
          meaning: { en: 'Then I will go by bus.', vi: 'Vậy tôi đi bằng xe buýt.' }
        }
      ]
    },
    {
      id: 'conv-lesson12-fruit',
      title: { en: 'Fruit', vi: 'Hoa quả' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{果|くだ}{物|もの}の {中|なか}で {何|なに}が いちばん {好|す}きですか。',
          meaning: {
            en: 'What is your favourite fruit?',
            vi: 'Trong các loại hoa quả, anh thích loại nào nhất?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'りんごが いちばん {好|す}きです。{甘|あま}いですから。リンさんは？',
          meaning: {
            en: 'I like apples best, because they are sweet. How about you, Lin?',
            vi: 'Tôi thích táo nhất. Vì nó ngọt. Còn chị Lin?'
          }
        },
        {
          speakerId: 'lin',
          ja: '{私|わたし}は レモンが {好|す}きです。',
          meaning: { en: 'I like lemons.', vi: 'Tôi thích chanh.' }
        },
        {
          speakerId: 'ken',
          ja: 'そうですか。みかんと レモンと どちらが {好|す}きですか。',
          meaning: {
            en: 'I see. Which do you like better, mandarins or lemons?',
            vi: 'Thế à. Quýt và chanh, chị thích loại nào hơn?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'どちらも {好|す}きです。',
          meaning: { en: 'I like both.', vi: 'Tôi thích cả hai.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N / na-adj でした / じゃありませんでした',
      flashcardSentences: [
        {
          ja: '{先|せん}{週|しゅう}は {暇|ひま}じゃ ありませんでした。',
          meaning: { en: "I wasn't free last week.", vi: 'Tuần trước tôi không rảnh.' }
        },
        {
          ja: 'きのうは {雪|ゆき}でした。',
          meaning: { en: 'It snowed yesterday.', vi: 'Hôm qua trời có tuyết.' }
        },
        {
          ja: 'きのうの パーティーは にぎやかでした。',
          meaning: { en: "Yesterday's party was lively.", vi: 'Bữa tiệc hôm qua náo nhiệt.' }
        },
        {
          ja: 'おとといは {休|やす}みじゃ ありませんでした。',
          meaning: {
            en: "The day before yesterday wasn't a day off.",
            vi: 'Hôm kia không phải ngày nghỉ.'
          }
        }
      ],
      clozes: [
        {
          before: 'きのうは {雨|あめ}',
          answer: 'でした',
          after: '。',
          distractors: ['です', 'じゃ ありませんでした', 'かったです'],
          meaning: { en: 'It rained yesterday.', vi: 'Hôm qua trời mưa.' }
        },
        {
          before: 'きのうの {試|し}{験|けん}は {簡|かん}{単|たん}',
          answer: 'じゃ ありませんでした',
          after: '。',
          distractors: ['でした', 'じゃ ありません', 'くなかったです'],
          meaning: { en: "Yesterday's exam was not easy.", vi: 'Bài thi hôm qua không dễ.' }
        },
        {
          before: '「{京|きょう}{都|と}は {静|しず}かでしたか。」「はい、',
          answer: '{静|しず}かでした',
          after: '。」',
          distractors: [
            '{静|しず}かかったです',
            '{静|しず}かです',
            '{静|しず}かじゃ ありませんでした'
          ],
          meaning: {
            en: 'Was Kyoto quiet? - Yes, it was.',
            vi: 'Kyoto có yên tĩnh không? - Có, yên tĩnh.'
          }
        }
      ],
      highlights: ['でした', 'じゃ', 'ありませんでした'],
      title: { en: 'Past tense (nouns and na-adj)', vi: 'Quá khứ (danh từ và tính từ な)' },
      explanation: {
        en: 'Nouns and な-adjectives drop です: past affirmative is でした; past negative is じゃありませんでした (formal: ではありませんでした).',
        vi: 'Danh từ và tính từ な: đổi です thành でした (khẳng định quá khứ), đổi じゃありません thành じゃありませんでした (phủ định quá khứ). Văn viết, trang trọng: ではありませんでした.'
      },
      examples: [
        {
          ja: 'きのうは {雨|あめ}でした。',
          meaning: { en: 'It rained yesterday.', vi: 'Hôm qua trời mưa.' }
        },
        {
          ja: 'きのうの {試|し}{験|けん}は {簡|かん}{単|たん}じゃ ありませんでした。',
          meaning: { en: "Yesterday's exam was not easy.", vi: 'Bài thi hôm qua không dễ.' }
        },
        {
          ja: 'おとといは ずっと {雨|あめ}でした。',
          meaning: {
            en: 'It rained the whole day the day before yesterday.',
            vi: 'Hôm kia trời mưa suốt.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{京|きょう}{都|と}は {静|しず}かでしたか。',
            meaning: { en: 'Was Kyoto quiet?', vi: 'Kyoto có yên tĩnh không?' },

            dialogueGroup: 'qa-12-1-1'
          },
          {
            ja: 'いいえ、{静|しず}かじゃ ありませんでした。',
            meaning: { en: 'No, it was not quiet.', vi: 'Không, không yên tĩnh.' },

            dialogueGroup: 'qa-12-1-1'
          }
        ]
      }
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      flashcardSentences: [
        {
          ja: '{旅|りょ}{行|こう}は {楽|たの}しかったです。',
          meaning: { en: 'The trip was fun.', vi: 'Chuyến du lịch vui.' }
        },
        {
          ja: 'きのうは あまり {寒|さむ}くなかったです。',
          meaning: { en: "It wasn't very cold yesterday.", vi: 'Hôm qua trời không lạnh lắm.' }
        },
        {
          ja: 'きのうは {天|てん}{気|き}が よかったです。',
          meaning: { en: 'The weather was nice yesterday.', vi: 'Hôm qua trời đẹp.' }
        }
      ],
      clozes: [
        {
          before: 'きのうは ',
          answer: '{暑|あつ}かったです',
          after: '。',
          distractors: ['{暑|あつ}いでした', '{暑|あつ}いです', '{暑|あつ}くなかったです'],
          meaning: { en: 'It was hot yesterday.', vi: 'Hôm qua trời nóng.' }
        },
        {
          before: 'きのうの パーティーは あまり ',
          answer: '{楽|たの}しくなかったです',
          after: '。',
          distractors: [
            '{楽|たの}しかったです',
            '{楽|たの}しいじゃ ありませんでした',
            '{楽|たの}しくないです'
          ],
          meaning: {
            en: "Yesterday's party wasn't much fun.",
            vi: 'Bữa tiệc hôm qua không vui lắm.'
          }
        },
        {
          before: '{旅|りょ}{行|こう}は {楽|たの}しかったです。{天|てん}{気|き}も ',
          answer: 'よかったです',
          after: '。',
          distractors: ['いかったです', 'いいでした', 'よくなかったです'],
          meaning: {
            en: 'The trip was fun. The weather was good too.',
            vi: 'Chuyến du lịch vui. Thời tiết cũng đẹp.'
          }
        }
      ],
      highlights: ['かった', 'です', 'く', 'なかった', 'です'],
      title: { en: 'Past tense (i-adjectives)', vi: 'Quá khứ (tính từ い)' },
      explanation: {
        en: 'Drop the last い, then add かったです for past affirmative ({暑|あつ}い -> {暑|あつ}かったです) or くなかったです for past negative ({暑|あつ}くなかったです). Do not use でした with an い-adjective (not {暑|あつ}いでした). いい changes to よ: よかったです, よくなかったです. {少|すく}ない is a plain い-adjective, not a negative: {少|すく}なかったです (was few), {少|すく}なくなかったです (was not few).\n{多|おお}い and {少|すく}ない do not go alone right before a noun: "there are many people" is {人|ひと}が {多|おお}いです, not {多|おお}い {人|ひと}.',
        vi: 'Bỏ い cuối, rồi thêm かったです cho khẳng định quá khứ ({暑|あつ}い -> {暑|あつ}かったです) hoặc くなかったです cho phủ định quá khứ ({暑|あつ}くなかったです). Không dùng でした với tính từ い (không nói {暑|あつ}いでした). いい đổi thành よ: よかったです, よくなかったです. {少|すく}ない cũng là tính từ い, không phải dạng phủ định: {少|すく}なかったです (lúc đó ít), {少|すく}なくなかったです (lúc đó không ít).\n{多|おお}い và {少|すく}ない không đứng một mình ngay trước danh từ: "có nhiều người" là {人|ひと}が {多|おお}いです, không nói {多|おお}い {人|ひと}.'
      },

      examples: [
        {
          ja: 'きのうは {暑|あつ}かったです。',
          meaning: { en: 'It was hot yesterday.', vi: 'Hôm qua trời nóng.' }
        },
        {
          ja: 'きのうの パーティーは あまり {楽|たの}しくなかったです。',
          meaning: {
            en: "Yesterday's party was not very fun.",
            vi: 'Bữa tiệc hôm qua không vui lắm.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{旅|りょ}{行|こう}は {楽|たの}しかったですか。',
            meaning: { en: 'Was the trip fun?', vi: 'Chuyến du lịch có vui không?' },

            dialogueGroup: 'qa-12-2-1'
          },
          {
            ja: 'はい、とても {楽|たの}しかったです。{天|てん}{気|き}も よかったです。',
            meaning: {
              en: 'Yes, very fun. The weather was good too.',
              vi: 'Vâng, rất vui. Thời tiết cũng đẹp.'
            },

            dialogueGroup: 'qa-12-2-1'
          }
        ]
      }
    },
    {
      pattern: 'N1 は N2 より adj',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は {大|おお}{阪|さか}より {大|おお}きいです。',
          meaning: { en: 'Tokyo is bigger than Osaka.', vi: 'Tokyo lớn hơn Osaka.' }
        }
      ],
      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}は {九|きゅう}{州|しゅう}',
          answer: 'より',
          after: ' {大|おお}きいです。',
          distractors: ['が', 'と', 'ほうが'],
          meaning: { en: 'Hokkaido is bigger than Kyushu.', vi: 'Hokkaido lớn hơn Kyushu.' }
        },
        {
          before: 'この {車|くるま}は あの {車|くるま}',
          answer: 'より',
          after: ' {新|あたら}しいです。',
          distractors: ['が', 'と', 'ほうが'],
          meaning: {
            en: 'This car is newer than that one.',
            vi: 'Chiếc xe này mới hơn chiếc xe kia.'
          }
        },
        {
          before: 'ニューヨークは {大|おお}{阪|さか}より ',
          answer: 'ずっと',
          after: ' {寒|さむ}いです。',
          distractors: ['とても', 'いちばん', 'あまり'],
          meaning: {
            en: 'New York is much colder than Osaka.',
            vi: 'New York lạnh hơn Osaka nhiều.'
          }
        }
      ],
      highlights: ['は', 'より'],
      title: { en: 'Comparison with より', vi: 'So sánh với より' },
      explanation: {
        en: 'N1 は N2 より Adj: N1 is more Adj than N2. より goes right after the thing you compare against (N2), and the adjective describes N1, the topic. The adjective itself does not change form. Put ずっと before it for "much more".',
        vi: 'N1 は N2 より (tính từ): N1 (tính từ) hơn N2. より đứng ngay sau vật bị đem ra so (N2), còn tính từ nói về N1 là chủ đề. Tính từ giữ nguyên dạng, không cần thêm từ "hơn". Muốn nói "hơn nhiều" thì thêm ずっと trước tính từ.'
      },
      examples: [
        {
          ja: '{北|ほっ}{海|かい}{道|どう}は {九|きゅう}{州|しゅう}より {大|おお}きいです。',
          meaning: { en: 'Hokkaido is larger than Kyushu.', vi: 'Hokkaido lớn hơn Kyushu.' }
        },
        {
          ja: 'この {車|くるま}は あの {車|くるま}より {新|あたら}しいです。',
          meaning: {
            en: 'This car is newer than that one.',
            vi: 'Chiếc xe này mới hơn chiếc xe kia.'
          }
        },
        {
          ja: '{東|とう}{京|きょう}は {大|おお}{阪|さか}より {人|ひと}が {多|おお}いです。',
          meaning: { en: 'Tokyo has more people than Osaka.', vi: 'Tokyo đông người hơn Osaka.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'ニューヨークは {大|おお}{阪|さか}より {寒|さむ}いですか。',
            meaning: {
              en: 'Is New York colder than Osaka?',
              vi: 'New York có lạnh hơn Osaka không?'
            },

            dialogueGroup: 'qa-12-3-1'
          },
          {
            ja: 'はい、ずっと {寒|さむ}いです。',
            meaning: { en: 'Yes, much colder.', vi: 'Vâng, lạnh hơn nhiều.' },

            dialogueGroup: 'qa-12-3-1'
          }
        ]
      }
    },
    {
      pattern: 'N1 と N2 と どちらが / N の ほうが',
      flashcardSentences: [
        {
          ja: 'コーヒーと {紅|こう}{茶|ちゃ}と どちらが {好|す}きですか。',
          meaning: {
            en: 'Which do you like better, coffee or tea?',
            vi: 'Bạn thích cà phê hay trà đen hơn?'
          }
        },
        {
          ja: '{紅|こう}{茶|ちゃ}の ほうが {好|す}きです。',
          meaning: {
            en: 'I like tea better. (answer to "Which do you like better, coffee or tea?")',
            vi: 'Tôi thích trà đen hơn. (trả lời câu "Bạn thích cà phê hay trà đen hơn?")'
          }
        }
      ],
      clozes: [
        {
          before: 'サッカーと {野|や}{球|きゅう}と ',
          answer: 'どちら',
          after: 'が おもしろいですか。',
          distractors: ['どれ', 'だれ', '{何|なに}'],
          meaning: {
            en: 'Which is more fun, soccer or baseball?',
            vi: 'Bóng đá và bóng chày, môn nào thú vị hơn?'
          }
        },
        {
          before: 'サッカーの ',
          answer: 'ほう',
          after: 'が おもしろいです。',
          distractors: ['より', 'どちら', 'いちばん'],
          meaning: { en: 'Soccer is more fun.', vi: 'Bóng đá thú vị hơn.' }
        },
        {
          before: '「{海|うみ}と {山|やま}と どちらが {好|す}きですか。」「',
          answer: 'どちらも',
          after: ' {好|す}きです。」',
          distractors: ['どちらが', 'どれも', 'どちら'],
          meaning: {
            en: 'Which do you like, the sea or the mountains? - I like both.',
            vi: 'Bạn thích biển hay núi? - Tôi thích cả hai.'
          }
        }
      ],
      highlights: ['と', 'どちら', 'が', 'ほう', 'が'],
      title: { en: 'Which is more? (どちら)', vi: 'Cái nào hơn? (どちら)' },
      explanation: {
        en: 'Ask which of two is more with N1 と N2 と どちらが adjective ですか. It works for people, things and places. どちら in Lesson 3 asked for a direction; here it means "which of the two". When the two are already clear, どちらが alone is enough.',
        vi: 'Hỏi cái nào hơn trong hai cái: N1 と N2 と どちらが tính từ ですか. Dùng được cho cả người, vật và nơi chốn. どちら ở bài 3 hỏi phương hướng, còn ở đây là "cái nào trong hai". Khi đã rõ đang so hai thứ nào thì chỉ cần hỏi どちらが.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with N の ほうが adjective です. If both are the same, use どちらも. ほう means "side": サッカーの ほう is "soccer, of the two".',
          vi: 'Trả lời bằng N の ほうが tính từ です. Nếu cả hai như nhau thì dùng どちらも. ほう vốn nghĩa là "phía": サッカーの ほう là "phía bóng đá", tức là chọn bóng đá trong hai môn.'
        },
        examples: [
          {
            ja: 'サッカーと {野|や}{球|きゅう}と どちらが おもしろいですか。',
            meaning: {
              en: 'Soccer or baseball - which is more interesting?',
              vi: 'Bóng đá và bóng chày, môn nào thú vị hơn?'
            },

            dialogueGroup: 'qa-12-4-1'
          },
          {
            ja: 'サッカーの ほうが おもしろいです。',
            meaning: { en: 'Soccer is more interesting.', vi: 'Bóng đá thú vị hơn.' },

            dialogueGroup: 'qa-12-4-1'
          },
          {
            ja: '{海|うみ}と {山|やま}と どちらが {好|す}きですか。',
            meaning: {
              en: 'Which do you like better, the sea or the mountains?',
              vi: 'Biển và núi, anh/chị thích nơi nào hơn?'
            },

            dialogueGroup: 'qa-12-4-2'
          },
          {
            ja: 'どちらも {好|す}きです。',
            meaning: { en: 'I like both.', vi: 'Tôi thích cả hai.' },

            dialogueGroup: 'qa-12-4-2'
          }
        ]
      }
    },
    {
      pattern: 'N [の {中|なか}] で {何|なに} / どこ / だれ / いつ が いちばん',
      flashcardSentences: [
        {
          ja: '{家|か}{族|ぞく}の {中|なか}で だれが いちばん {忙|いそが}しいですか。',
          meaning: {
            en: 'Who is the busiest in your family?',
            vi: 'Trong gia đình bạn, ai bận nhất?'
          }
        },
        {
          ja: '{父|ちち}が いちばん {忙|いそが}しいです。',
          meaning: {
            en: 'My father is the busiest. (answer to "Who is the busiest in your family?")',
            vi: 'Bố tôi bận nhất. (trả lời câu "Trong gia đình bạn, ai bận nhất?")'
          }
        }
      ],

      clozes: [
        {
          before: '1{年|ねん}で ',
          answer: 'いつ',
          after: 'が いちばん {寒|さむ}いですか。',
          distractors: ['どこ', 'だれ', '{何|なに}'],
          meaning: {
            en: 'When is the coldest time of the year?',
            vi: 'Trong một năm, lúc nào lạnh nhất?'
          }
        },
        {
          before: '2{月|がつ}が ',
          answer: 'いちばん',
          after: ' {寒|さむ}いです。',
          distractors: ['ずっと', 'より', 'どちら'],
          meaning: { en: 'February is the coldest.', vi: 'Tháng 2 lạnh nhất.' }
        },
        {
          before: '{日|に}{本|ほん}{料|りょう}{理|り}で ',
          answer: '{何|なに}',
          after: 'が いちばん おいしいですか。',
          distractors: ['どちら', 'どこ', 'いつ'],
          meaning: {
            en: 'Which Japanese dish is the most delicious?',
            vi: 'Trong các món Nhật, món nào ngon nhất?'
          }
        }
      ],
      highlights: ['で', 'が', 'いちばん'],
      title: { en: 'Superlative (いちばん)', vi: 'So sánh nhất (いちばん)' },
      explanation: {
        en: 'For three or more things. Mark the range with で (optional の {中|なか}で). Ask with {何|なに}/どこ/だれ/いつ + が + いちばん + adjective. A question word takes が, not は (as in lesson 10). When the things are already listed, ask with どれ: おすしと てんぷらと すき{焼|や}きの {中|なか}で どれが いちばん {好|す}きですか.',
        vi: 'Dùng khi chọn trong ba thứ trở lên. Đánh dấu phạm vi bằng で hoặc の {中|なか}で (trong số, vốn là {中|なか} "bên trong" ở bài 10). Hỏi: {何|なに}/どこ/だれ/いつ + が + いちばん + tính từ. Từ nghi vấn đi với が, không dùng は (như bài 10). Khi đã kể ra từng thứ thì hỏi bằng どれ: おすしと てんぷらと すき{焼|や}きの {中|なか}で どれが いちばん {好|す}きですか.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Answer with N が いちばん adjective です.',
          vi: 'Trả lời bằng N が いちばん tính từ です.'
        },
        examples: [
          {
            ja: '1{年|ねん}で いつが いちばん {寒|さむ}いですか。',
            meaning: {
              en: 'In a year, when is the coldest?',
              vi: 'Trong một năm, thời điểm nào lạnh nhất?'
            },

            dialogueGroup: 'qa-12-5-1'
          },
          {
            ja: '2{月|がつ}が いちばん {寒|さむ}いです。',
            meaning: { en: 'February is the coldest.', vi: 'Tháng 2 lạnh nhất.' },

            dialogueGroup: 'qa-12-5-1'
          },
          {
            ja: '{家|か}{族|ぞく}で だれが いちばん {料|りょう}{理|り}が {上|じょう}{手|ず}ですか。',
            meaning: {
              en: 'Who is the best cook in your family?',
              vi: 'Trong gia đình anh/chị, ai nấu ăn giỏi nhất?'
            },

            dialogueGroup: 'qa-12-5-2'
          },
          {
            ja: '{母|はは}が いちばん {上|じょう}{手|ず}です。',
            meaning: { en: 'My mother is the best.', vi: 'Mẹ tôi giỏi nhất.' },

            dialogueGroup: 'qa-12-5-2'
          }
        ]
      }
    },
    {
      pattern: 'i-adj の',
      flashcardSentences: [
        {
          ja: '{私|わたし}の {傘|かさ}は あの {黒|くろ}いのです。',
          meaning: {
            en: 'My umbrella is that black one.',
            vi: 'Cái ô của tôi là cái màu đen kia.'
          }
        }
      ],
      clozes: [
        {
          before: '「カリナさんの かばんは どれですか。」「あの {赤|あか}い',
          answer: 'の',
          after: 'です。」',
          distractors: ['な', 'が', 'を'],
          meaning: {
            en: "Which is Karina's bag? - That red one.",
            vi: 'Cặp của chị Karina là cái nào? - Là cái màu đỏ kia.'
          }
        },
        {
          before: '「どれが あなたの {傘|かさ}ですか。」「あの {黒|くろ}い',
          answer: 'の',
          after: 'です。」',
          distractors: ['な', 'が', 'を'],
          meaning: {
            en: 'Which is your umbrella? - That black one.',
            vi: 'Ô của bạn là cái nào? - Là cái màu đen kia.'
          }
        },
        {
          before: '「ミラーさんの かばんは どれですか。」「あの ',
          answer: '{大|おお}きいの',
          after: 'です。」',
          distractors: ['{大|おお}きいな', '{大|おお}きな', '{大|おお}きく'],
          meaning: {
            en: "Which is Mr. Miller's bag? - That big one.",
            vi: 'Cặp của anh Miller là cái nào? - Là cái to kia.'
          }
        }
      ],
      highlights: ['の'],
      title: { en: 'Adjective + の (one)', vi: 'Tính từ い + の (cái nào)' },
      explanation: {
        en: 'After an i-adjective, の stands in for a noun just mentioned: {大|おお}きいの means "the big one". It is like the の in {私|わたし}のです (it is mine) in lesson 2. With a な-adjective, keep な: きれいなの (the pretty one).',
        vi: 'Sau tính từ い, の thay cho danh từ vừa nói: {大|おお}きいの nghĩa là "cái to". Giống の trong {私|わたし}のです (cái của tôi) ở bài 2. Với tính từ な thì giữ な: きれいなの (cái đẹp).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'カリナさんの かばんは どれですか。',
            meaning: { en: "Which bag is Karina's?", vi: 'Cặp của chị Karina là cái nào?' },
            dialogueGroup: 'qa-12-6-1'
          },
          {
            ja: 'あの {大|おお}きいのです。',
            meaning: { en: 'That big one.', vi: 'Là cái to kia.' },

            dialogueGroup: 'qa-12-6-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson12-weather',
      title: { en: 'Yesterday\u0027s weather', vi: 'Thời tiết hôm qua' },
      titleJa: 'きのうの {天|てん}{気|き}',

      lines: [
        {
          ja: 'きのう {京|きょう}{都|と}へ {行|い}きました。',
          meaning: { en: 'I went to Kyoto yesterday.', vi: 'Hôm qua tôi đã đi đến Kyoto.' }
        },
        {
          ja: '{午|ご}{前|ぜん}は {雨|あめ}でした。{午|ご}{後|ご}は {曇|くも}りでした。',
          meaning: {
            en: 'In the morning it rained. In the afternoon it was cloudy.',
            vi: 'Buổi sáng trời mưa. Buổi chiều trời nhiều mây.'
          }
        },
        {
          ja: '{夜|よる}は {少|すこ}し {寒|さむ}かったです。',
          meaning: { en: 'At night it was a little cold.', vi: 'Buổi tối hơi lạnh.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where did the speaker go yesterday?', vi: 'Hôm qua người nói đi đâu?' },
          ja: 'きのう どこへ {行|い}きましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            },
            {
              id: 'b',
              label: { en: 'Osaka', vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'c',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            },
            {
              id: 'd',
              label: { en: 'Nara', vi: 'Nara' },
              ja: '{奈|な}{良|ら}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What was the weather in the morning?',
            vi: 'Buổi sáng thời tiết thế nào?'
          },
          ja: '{午|ご}{前|ぜん}は どんな {天|てん}{気|き}でしたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Rain', vi: 'Mưa' },
              ja: '{雨|あめ}'
            },
            {
              id: 'b',
              label: { en: 'Snow', vi: 'Tuyết' },
              ja: '{雪|ゆき}'
            },
            {
              id: 'c',
              label: { en: 'Cloudy', vi: 'Nhiều mây' },
              ja: '{曇|くも}り'
            },
            {
              id: 'd',
              label: { en: 'Hot', vi: 'Nóng' },
              ja: '{暑|あつ}い {天|てん}{気|き}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'How was the weather at night?', vi: 'Buổi tối thời tiết thế nào?' },
          ja: '{夜|よる}は どうでしたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A little cold', vi: 'Hơi lạnh' },
              ja: '{少|すこ}し {寒|さむ}かったです'
            },
            {
              id: 'b',
              label: { en: 'Very hot', vi: 'Rất nóng' },
              ja: 'とても {暑|あつ}かったです'
            },
            {
              id: 'c',
              label: { en: 'Rainy', vi: 'Mưa' },
              ja: '{雨|あめ}でした'
            },
            {
              id: 'd',
              label: { en: 'Warm', vi: 'Ấm' },
              ja: '{暖|あたた}かかったです'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson12-party',
      title: { en: 'The party yesterday', vi: 'Bữa tiệc hôm qua' },
      titleJa: 'きのうの パーティー',
      lines: [
        {
          ja: 'きのう {会|かい}{社|しゃ}の パーティーへ {行|い}きました。',
          meaning: {
            en: 'I went to the company party yesterday.',
            vi: 'Hôm qua tôi đi tiệc công ty.'
          }
        },
        {
          ja: 'とても にぎやかでした。{人|ひと}が たくさん いました。',
          meaning: {
            en: 'It was very lively. There were many people.',
            vi: 'Rất náo nhiệt. Có rất nhiều người.'
          }
        },
        {
          ja: '{食|た}べ{物|もの}も おいしかったです。{初|はじ}めて すき{焼|や}きを {食|た}べました。',
          meaning: {
            en: 'The food was delicious too. I ate sukiyaki for the first time.',
            vi: 'Đồ ăn cũng ngon. Lần đầu tôi ăn sukiyaki.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What party did the speaker go to?',
            vi: 'Người nói đi tiệc gì?'
          },
          ja: '{何|なん}の パーティーへ {行|い}きましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A company party', vi: 'Tiệc công ty' },
              ja: '{会|かい}{社|しゃ}の パーティー'
            },
            {
              id: 'b',
              label: { en: 'A birthday party', vi: 'Tiệc sinh nhật' },
              ja: '{誕|たん}{生|じょう}{日|び}の パーティー'
            },
            {
              id: 'c',
              label: { en: 'A Christmas party', vi: 'Tiệc Giáng sinh' },
              ja: 'クリスマスの パーティー'
            },
            {
              id: 'd',
              label: { en: 'A university party', vi: 'Tiệc của trường đại học' },
              ja: '{大|だい}{学|がく}の パーティー'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How was the party?', vi: 'Bữa tiệc thế nào?' },
          ja: 'パーティーは どうでしたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Very lively', vi: 'Rất náo nhiệt' },
              ja: 'とても にぎやかでした'
            },
            {
              id: 'b',
              label: { en: 'Very quiet', vi: 'Rất yên tĩnh' },
              ja: 'とても {静|しず}かでした'
            },
            { id: 'c', label: { en: 'Not fun', vi: 'Không vui' }, ja: '{楽|たの}しくなかったです' },
            {
              id: 'd',
              label: { en: 'Few people came', vi: 'Ít người' },
              ja: '{人|ひと}が {少|すく}なかったです'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What did the speaker try for the first time?',
            vi: 'Người nói lần đầu ăn món gì?'
          },
          ja: '{初|はじ}めて {何|なに}を {食|た}べましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Sukiyaki', vi: 'Sukiyaki' },
              ja: 'すき{焼|や}き'
            },
            { id: 'b', label: { en: 'Tempura', vi: 'Tempura' }, ja: 'てんぷら' },
            { id: 'c', label: { en: 'Sushi', vi: 'Sushi' }, ja: 'おすし' },
            { id: 'd', label: { en: 'Curry', vi: 'Cà ri' }, ja: 'カレー' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson12-travel',
      title: { en: 'Osaka and Kyoto', vi: 'Osaka và Kyoto' },
      titleJa: '{大|おお}{阪|さか}と {京|きょう}{都|と}',

      lines: [
        {
          ja: 'トムさんは {初|はじ}めて {日|に}{本|ほん}へ {来|き}ました。',
          meaning: {
            en: 'Tom came to Japan for the first time.',
            vi: 'Tom đến Nhật lần đầu tiên.'
          }
        },
        {
          ja: '{先|せん}{週|しゅう} {大|おお}{阪|さか}と {京|きょう}{都|と}へ {行|い}きました。',
          meaning: {
            en: 'Last week he went to Osaka and Kyoto.',
            vi: 'Tuần trước anh ấy đi đến Osaka và Kyoto.'
          }
        },
        {
          ja: '{京|きょう}{都|と}は {大|おお}{阪|さか}より {静|しず}かでしたが、{食|た}べ{物|もの}は {大|おお}{阪|さか}の ほうが おいしかったです。',
          meaning: {
            en: 'Kyoto was quieter than Osaka, but the food was better in Osaka.',
            vi: 'Kyoto yên tĩnh hơn Osaka, nhưng đồ ăn thì ở Osaka ngon hơn.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'When did Tom go to Osaka?',
            vi: 'Tom đi đến Osaka khi nào?'
          },
          ja: 'トムさんは いつ {大|おお}{阪|さか}へ {行|い}きましたか。',

          choices: [
            { id: 'a', label: { en: 'Last week', vi: 'Tuần trước' }, ja: '{先|せん}{週|しゅう}' },
            { id: 'b', label: { en: 'Last month', vi: 'Tháng trước' }, ja: '{先|せん}{月|げつ}' },
            {
              id: 'c',
              label: { en: 'Last year', vi: 'Năm ngoái' },
              ja: '{去|きょ}{年|ねん}'
            },
            {
              id: 'd',
              label: { en: 'Yesterday', vi: 'Hôm qua' },
              ja: 'きのう'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Which city was quieter?', vi: 'Thành phố nào yên tĩnh hơn?' },
          ja: '{大|おお}{阪|さか}と {京|きょう}{都|と}と どちらが {静|しず}かでしたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            },
            {
              id: 'b',
              label: { en: 'Osaka', vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'c',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            },
            { id: 'd', label: { en: 'Both', vi: 'Cả hai' }, ja: 'どちらも' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Which city had better food?', vi: 'Đồ ăn ở thành phố nào ngon hơn?' },
          ja: '{食|た}べ{物|もの}は どちらが おいしかったですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Osaka', vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'b',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            },
            {
              id: 'c',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            },
            {
              id: 'd',
              label: { en: 'Both', vi: 'Cả hai' },
              ja: 'どちらも'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Festivals and famous places', vi: 'Lễ hội và địa danh' },
      includeInQuiz: false,
      intro: {
        en: 'Major festivals and landmarks across Japan.',
        vi: 'Các lễ hội và địa danh nổi tiếng ở Nhật.'
      },
      items: [
        {
          word: '{祇|ぎ}{園|おん}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: { en: 'Gion Festival (Kyoto)', vi: 'Lễ hội Gion (Kyoto)' }
        },
        {
          word: '{神|かん}{田|だ}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: { en: 'Kanda Festival (Tokyo)', vi: 'Lễ hội Kanda (Tokyo)' }
        },
        {
          word: '{天|てん}{神|じん}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: { en: 'Tenjin Festival (Osaka)', vi: 'Lễ hội Tenjin (Osaka)' }
        },
        {
          word: '{鹿|ろく}{苑|おん}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Rokuon-ji (official name of Kinkaku-ji, the Golden Pavilion, Kyoto)',
            vi: 'Chùa Rokuon (tên chính thức của chùa Vàng Kinkakuji, Kyoto)'
          }
        },
        {
          word: '{富|ふ}{士|じ}{山|さん}',
          partOfSpeech: 'noun',
          meaning: { en: 'Mount Fuji', vi: 'Núi Phú Sĩ' }
        },
        {
          word: '{東|とう}{照|しょう}{宮|ぐう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Tōshō-gū Shrine (Nikko)', vi: 'Đền Toshogu (Nikko)' }
        },
        {
          word: '{皇|こう}{居|きょ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Imperial Palace (Tokyo)', vi: 'Hoàng cung (Tokyo)' }
        },
        {
          word: '{東|とう}{大|だい}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Tōdai-ji Temple (Nara)', vi: 'Chùa Todai (Nara)' }
        },
        {
          word: '{原|げん}{爆|ばく}ドーム',
          partOfSpeech: 'noun',
          meaning: { en: 'Atomic Bomb Dome (Hiroshima)', vi: 'Nhà vòm bom nguyên tử (Hiroshima)' }
        },
        {
          word: '{姫|ひめ}{路|じ}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Himeji Castle', vi: 'Lâu đài Himeji' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{北|ほっ}{海|かい}{道|どう}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Hokkaido (island in the north of Japan)',
            vi: 'Hokkaido (đảo ở phía bắc Nhật Bản)'
          }
        },
        {
          word: '{九|きゅう}{州|しゅう}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Kyushu (island in the southwest of Japan)',
            vi: 'Kyushu (đảo ở phía tây nam Nhật Bản)'
          }
        }
      ]
    }
  ]
};
