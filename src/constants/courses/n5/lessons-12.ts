import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 12 (past tense, より, どちら, いちばん). */
export const n5Lesson12: Lesson<Bilingual> = {
  id: 'lesson-12',
  number: 12,
  title: {
    vi: 'Tàu hay xe buýt nhanh hơn?',
    en: 'Which is faster, the train or the bus?'
  },
  focus: {
    vi: 'Nói quá khứ với でした và 〜かったです, so sánh hai thứ bằng より và どちら, so sánh nhất bằng いちばん.',
    en: 'Talk about the past with でした and 〜かったです, compare two things with より and どちら, and pick the top one with いちばん.'
  },
  vocab: [
    {
      word: '{簡|かん}{単|たん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đơn giản, dễ',
        en: 'simple, easy'
      }
    },
    {
      word: '{近|ちか}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'gần (địa điểm hoặc thời gian)',
        en: 'near, close (in place or time)'
      }
    },
    {
      word: '{遠|とお}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'xa',
        en: 'far, distant'
      }
    },
    {
      word: '{速|はや}い／{早|はや}い',
      reading: 'はやい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nhanh (tốc độ); sớm (thời gian)',
        en: 'fast (speed); early (time)'
      }
    },
    {
      word: '{遅|おそ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'chậm; muộn',
        en: 'slow; late'
      }
    },
    {
      word: '{多|おお}い [{人|ひと}が〜]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'determiner',
      meaning: {
        vi: 'nhiều, đông (tả số lượng: người đông, xe nhiều, ...)',
        en: 'many, a lot of (amount: many people, many cars, ...)'
      }
    },
    {
      word: '{少|すく}ない [{人|ひと}が〜]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'determiner',
      meaning: {
        vi: 'ít, không nhiều (tả số lượng: người ít, xe ít, ...)',
        en: 'few, not many (amount: few people, few cars, ...)'
      }
    },
    {
      word: '{暖|あたた}かい／{温|あたた}かい',
      reading: 'あたたかい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ấm (thời tiết); ấm, nóng (đồ ăn, đồ uống)',
        en: 'warm (weather); warm, hot (food, drink)'
      }
    },
    {
      word: '{涼|すず}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mát (thời tiết)',
        en: 'cool (weather)'
      }
    },
    {
      word: '{甘|あま}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ngọt',
        en: 'sweet'
      }
    },
    {
      word: '{辛|から}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'cay',
        en: 'spicy, hot (food)'
      }
    },
    {
      word: '{重|おも}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nặng',
        en: 'heavy'
      }
    },
    {
      word: '{軽|かる}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nhẹ',
        en: 'light (weight)'
      }
    },
    {
      word: 'いい [コーヒーが〜]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'thích hơn, muốn chọn (khi chọn món, đồ uống, cỡ, ...)',
        en: "the one I'd like, preferred (when choosing a dish, a drink, a size, ...)"
      }
    },
    {
      word: '{季|き}{節|せつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mùa',
        en: 'season'
      }
    },
    {
      word: '{春|はる}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mùa xuân',
        en: 'spring'
      }
    },
    {
      word: '{夏|なつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mùa hè',
        en: 'summer'
      }
    },
    {
      word: '{秋|あき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mùa thu',
        en: 'fall, autumn'
      }
    },
    {
      word: '{冬|ふゆ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mùa đông',
        en: 'winter'
      }
    },
    {
      word: '{天|てん}{気|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thời tiết',
        en: 'weather'
      }
    },
    {
      word: '{雨|あめ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mưa',
        en: 'rain'
      }
    },
    {
      word: '{雪|ゆき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tuyết',
        en: 'snow'
      }
    },
    {
      word: '{曇|くも}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'trời nhiều mây, trời âm u',
        en: 'cloudy weather, overcast sky'
      }
    },
    {
      word: 'ホテル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hotel - khách sạn',
        en: 'hotel'
      }
    },
    {
      word: '{空|くう}{港|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sân bay',
        en: 'airport'
      }
    },
    {
      word: '{海|うみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'biển, đại dương',
        en: 'sea, ocean'
      }
    },
    {
      word: '{世|せ}{界|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thế giới',
        en: 'world'
      }
    },
    {
      word: 'パーティー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'party - tiệc (〜を します: tổ chức tiệc)',
        en: 'party (〜を します: hold a party)'
      }
    },
    {
      word: 'お{祭|まつ}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lễ hội',
        en: 'festival'
      }
    },
    {
      word: 'すき{焼|や}き',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lẩu thịt bò sukiyaki',
        en: 'sukiyaki (beef hot pot)'
      }
    },
    {
      word: '{刺|さし}{身|み}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sashimi, gỏi cá sống',
        en: 'sashimi (raw fish)'
      }
    },
    {
      word: 'おすし',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sushi',
        en: 'sushi'
      }
    },
    {
      word: 'てんぷら',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tempura (hải sản, rau củ tẩm bột chiên)',
        en: 'tempura (seafood and vegetables deep-fried in batter)'
      }
    },
    {
      word: '{豚|ぶた}{肉|にく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thịt heo, thịt lợn',
        en: 'pork'
      }
    },
    {
      word: 'とり{肉|にく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thịt gà',
        en: 'chicken (meat)'
      }
    },
    {
      word: '{牛|ぎゅう}{肉|にく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thịt bò',
        en: 'beef'
      }
    },
    {
      word: 'レモン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lemon - quả chanh',
        en: 'lemon'
      }
    },
    {
      word: '{生|い}け{花|ばな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nghệ thuật cắm hoa (〜を します: cắm hoa)',
        en: 'flower arranging, ikebana (〜を します: do flower arranging)'
      }
    },
    {
      word: '{紅葉|もみじ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lá đỏ, lá phong',
        en: 'red leaves, maple leaves'
      }
    },
    {
      word: 'どちら',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cái nào (trong hai)',
        en: 'which (of two)'
      }
    },
    {
      word: 'どちらも',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cả hai',
        en: 'both'
      }
    },
    {
      word: '{一|いち}{番|ばん}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nhất, số một',
        en: 'most, best, number one'
      }
    },
    {
      word: 'ずっと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hơn nhiều, hơn hẳn (khi so sánh); suốt (thời gian)',
        en: 'much more, by far (when comparing); the whole time'
      }
    },
    {
      word: '{初|はじ}めて',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'lần đầu tiên',
        en: 'for the first time'
      }
    }
  ],
  phrases: [
    {
      word: 'ただいま。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi về rồi đây. (nói khi vừa đi đâu về: về nhà, về công ty, ...)',
        en: "I'm back. (said when you come back to your home, your office, ...)"
      }
    },
    {
      word: 'お{帰|かえ}りなさい。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị về rồi đấy à. (nói với người vừa đi đâu về: về nhà, về công ty, ...)',
        en: 'Welcome back. (said to someone who has just come back to their home, their office, ...)'
      }
    },
    {
      word: 'わあ、すごい{人|ひと}ですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Ôi, đông người quá nhỉ! (すごい: ghê, quá chừng)',
        en: 'Wow, what a crowd! (すごい: amazing, incredible)'
      }
    },
    {
      word: '{疲|つか}れました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi mệt rồi.',
        en: "I'm tired."
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson12-hokkaido',
      title: {
        vi: 'Hokkaido thế nào?',
        en: 'How was Hokkaido?'
      },
      summary: {
        vi: 'Ken vừa đi Hokkaido về và kể cho Lin nghe về chuyến đi.',
        en: 'Ken is just back from Hokkaido and tells Lin about his trip.'
      },
      speakers: [
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        },
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'ただいま。',
          meaning: {
            vi: 'Tôi về rồi đây.',
            en: "I'm back."
          }
        },
        {
          speakerId: 'lin',
          ja: 'お{帰|かえ}りなさい。{北|ほっ}{海|かい}{道|どう}はどうでしたか？',
          meaning: {
            vi: 'Bạn về rồi đấy à. Hokkaido thế nào?',
            en: 'Welcome back. How was Hokkaido?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{寒|さむ}かったですが、{雪|ゆき}がとてもきれいでした。',
          meaning: {
            vi: 'Lạnh nhưng tuyết rất đẹp.',
            en: 'It was cold, but the snow was very beautiful.'
          }
        },
        {
          speakerId: 'lin',
          ja: '{食|た}べ{物|もの}は{何|なに}がいちばんおいしかったですか？',
          meaning: {
            vi: 'Đồ ăn thì món nào ngon nhất?',
            en: 'What was the best thing you ate?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'おすしがいちばんおいしかったです。これ、お{祭|まつ}りの{写|しゃ}{真|しん}です。',
          meaning: {
            vi: 'Sushi ngon nhất. Đây là ảnh lễ hội.',
            en: 'The sushi was the best. This is a photo of the festival.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'わあ、すごい{人|ひと}ですね。',
          meaning: {
            vi: 'Ôi, đông người quá nhỉ!',
            en: 'Wow, what a crowd!'
          }
        },
        {
          speakerId: 'ken',
          ja: 'ええ、とてもにぎやかでした。{少|すこ}し{疲|つか}れましたが、{楽|たの}しかったです。',
          meaning: {
            vi: 'Ừ, rất náo nhiệt. Tôi hơi mệt nhưng vui.',
            en: 'Yes, it was very lively. I got a little tired, but it was fun.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson12-museum',
      title: {
        vi: 'Xe buýt hay tàu điện ngầm',
        en: 'Bus or subway'
      },
      summary: {
        vi: 'Yuki hỏi Tom nên đi gì đến bảo tàng mỹ thuật.',
        en: 'Yuki asks Tom about the best way to get to the art museum.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: '{美|び}{術|じゅつ}{館|かん}までバスと{地|ち}{下|か}{鉄|てつ}とどちらが{速|はや}いですか？',
          meaning: {
            vi: 'Đến bảo tàng mỹ thuật thì xe buýt hay tàu điện ngầm nhanh hơn?',
            en: 'Which gets to the art museum faster, the bus or the subway?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{地|ち}{下|か}{鉄|てつ}のほうが{速|はや}いです。{１０分|じゅっぷん}ぐらいです。',
          meaning: {
            vi: 'Tàu điện ngầm nhanh hơn. Khoảng 10 phút.',
            en: 'The subway is faster. It takes about 10 minutes.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'バスはどのくらいかかりますか？',
          meaning: {
            vi: 'Xe buýt mất bao lâu?',
            en: 'How long does the bus take?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{２５|にじゅうご}{分|ふん}ぐらいかかりますが、{地|ち}{下|か}{鉄|てつ}よりずっと{安|やす}いです。',
          meaning: {
            vi: 'Mất khoảng 25 phút nhưng rẻ hơn tàu điện ngầm nhiều.',
            en: "It takes about 25 minutes, but it's much cheaper than the subway."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'じゃ、バスで{行|い}きます。',
          meaning: {
            vi: 'Vậy tôi đi bằng xe buýt.',
            en: "Then I'll go by bus."
          }
        }
      ]
    },
    {
      id: 'conv-lesson12-fruit',
      title: {
        vi: 'Hoa quả',
        en: 'Fruit'
      },
      summary: {
        vi: 'Lin và Ken nói về loại quả mình thích để chọn mua.',
        en: 'Lin and Ken talk about the fruit they like and choose what to buy.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{果物|くだもの}の{中|なか}で{何|なに}がいちばん{好|す}きですか？',
          meaning: {
            vi: 'Trong các loại hoa quả, bạn thích loại nào nhất?',
            en: 'What fruit do you like best?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'みかんがいちばん{好|す}きです。{甘|あま}いですから。リンさんは？',
          meaning: {
            vi: 'Tôi thích quýt nhất vì nó ngọt. Còn Lin?',
            en: "I like mandarin oranges best, because they're sweet. How about you, Lin?"
          }
        },
        {
          speakerId: 'lin',
          ja: '{私|わたし}はみかんとレモンが{好|す}きです。',
          meaning: {
            vi: 'Tôi thích quýt và chanh.',
            en: 'I like mandarin oranges and lemons.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'そうですか。みかんとレモンとどちらが{好|す}きですか？',
          meaning: {
            vi: 'Vậy à. Quýt và chanh, bạn thích loại nào hơn?',
            en: 'I see. Which do you like better, mandarin oranges or lemons?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'どちらも{好|す}きです。',
          meaning: {
            vi: 'Tôi thích cả hai.',
            en: 'I like both.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、みかんを{買|か}いましょう。{大|おお}きいのと{小|ちい}さいのとどちらがいいですか？',
          meaning: {
            vi: 'Vậy mình mua quýt nhé. Bạn thích quả to hay quả nhỏ?',
            en: "Then let's buy some mandarin oranges. Would you like big ones or small ones?"
          }
        },
        {
          speakerId: 'lin',
          ja: '{小|ちい}さいのがいいです。',
          meaning: {
            vi: 'Tôi thích quả nhỏ.',
            en: "I'd like small ones."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N / na-adj でした / じゃありませんでした',
      flashcardSentences: [
        {
          ja: '{先|せん}{週|しゅう}は{暇|ひま}じゃありませんでした。',
          meaning: {
            vi: 'Tuần trước tôi không rảnh.',
            en: "I wasn't free last week."
          }
        },
        {
          ja: 'きのうは{雪|ゆき}でした。',
          meaning: {
            vi: 'Hôm qua trời có tuyết.',
            en: 'It snowed yesterday.'
          }
        },
        {
          ja: 'きのうのパーティーはにぎやかでした。',
          meaning: {
            vi: 'Bữa tiệc hôm qua náo nhiệt.',
            en: "Yesterday's party was lively."
          }
        },
        {
          ja: 'おとといは{休|やす}みじゃありませんでした。',
          meaning: {
            vi: 'Hôm kia không phải ngày nghỉ.',
            en: "The day before yesterday wasn't a day off."
          }
        }
      ],
      clozes: [
        {
          before: 'きのうは{雨|あめ}',
          answer: 'でした',
          after: '。',
          distractors: ['です', 'じゃありませんでした', 'かったです'],
          meaning: {
            vi: 'Hôm qua trời mưa.',
            en: 'It rained yesterday.'
          }
        },
        {
          before: 'きのうの{試|し}{験|けん}は{簡|かん}{単|たん}',
          answer: 'じゃありませんでした',
          after: '。',
          distractors: ['でした', 'じゃありません', 'くなかったです'],
          meaning: {
            vi: 'Bài thi hôm qua không dễ.',
            en: "Yesterday's exam wasn't easy."
          }
        },
        {
          before: '「{京|きょう}{都|と}は{静|しず}かでしたか？」「はい、',
          answer: '{静|しず}かでした',
          after: '。」',
          distractors: [
            '{静|しず}かかったです',
            '{静|しず}かです',
            '{静|しず}かじゃありませんでした'
          ],
          meaning: {
            vi: 'Kyoto có yên tĩnh không? - Có, yên tĩnh.',
            en: 'Was Kyoto quiet? - Yes, it was.'
          }
        }
      ],
      title: {
        vi: 'Quá khứ (danh từ và tính từ な)',
        en: 'Past tense (nouns and な-adjectives)'
      },
      explanation: {
        vi: 'Dùng khi nói về chuyện đã qua mà cuối câu là danh từ hoặc tính từ な. Dù câu đã có từ chỉ thời gian như きのう, đuôi câu vẫn phải đổi.\n- Khẳng định: です → でした.\n- Phủ định: じゃありません → じゃありませんでした.\nLưu ý:\n- Văn viết, trang trọng: ではありませんでした.\n- きれい, {有|ゆう}{名|めい} tận cùng là い nhưng là tính từ な: きれいでした, không nói きれいかったです.\n- Hỏi cảm nhận về việc đã qua: [どうですか](n5-8: N は どう ですか) → どうでしたか.',
        en: 'Use this to talk about the past when the sentence ends in a noun or a な-adjective.\n- Affirmative: です → でした.\n- Negative: じゃありません → じゃありませんでした.\nNotes:\n- In writing and formal speech: ではありませんでした.\n- きれい and {有|ゆう}{名|めい} end in い but are な-adjectives: きれいでした, not きれいかったです.\n- To ask how something was: [どうですか](n5-8: N は どう ですか) → どうでしたか.'
      },
      examples: [
        {
          ja: 'きのうは{雨|あめ}でした。',
          meaning: {
            vi: 'Hôm qua trời mưa.',
            en: 'It rained yesterday.'
          }
        },
        {
          ja: 'きのうの{試|し}{験|けん}は{簡|かん}{単|たん}じゃありませんでした。',
          meaning: {
            vi: 'Bài thi hôm qua không dễ.',
            en: "Yesterday's exam wasn't easy."
          }
        },
        {
          ja: 'おとといはずっと{雨|あめ}でした。',
          meaning: {
            vi: 'Hôm kia trời mưa suốt.',
            en: 'It rained all day the day before yesterday.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời bằng chính danh từ hoặc tính từ đó: はい、{静|しず}かでした (có) hoặc いいえ、{静|しず}かじゃありませんでした (không).',
          en: 'Answer with the same noun or adjective: はい、{静|しず}かでした (yes) or いいえ、{静|しず}かじゃありませんでした (no).'
        },
        examples: [
          {
            ja: '{京|きょう}{都|と}は{静|しず}かでしたか？',
            meaning: {
              vi: 'Kyoto có yên tĩnh không?',
              en: 'Was Kyoto quiet?'
            },

            dialogueGroup: 'qa-12-1-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{静|しず}かじゃありませんでした。',
            meaning: {
              vi: 'Không, không yên tĩnh.',
              en: "No, it wasn't quiet."
            },

            dialogueGroup: 'qa-12-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      flashcardSentences: [
        {
          ja: '{先|せん}{週|しゅう}の{旅|りょ}{行|こう}はとても{楽|たの}しかったです。',
          meaning: {
            vi: 'Chuyến du lịch tuần trước rất vui.',
            en: "Last week's trip was a lot of fun."
          }
        },
        {
          ja: 'きのうはあまり{寒|さむ}くなかったです。',
          meaning: {
            vi: 'Hôm qua trời không lạnh lắm.',
            en: "It wasn't very cold yesterday."
          }
        },
        {
          ja: 'きのうは{天|てん}{気|き}がよかったです。',
          meaning: {
            vi: 'Hôm qua trời đẹp.',
            en: 'The weather was nice yesterday.'
          }
        }
      ],
      clozes: [
        {
          before: 'きのうは',
          answer: '{暑|あつ}かったです',
          after: '。',
          distractors: ['{暑|あつ}いでした', '{暑|あつ}いです', '{暑|あつ}くなかったです'],
          meaning: {
            vi: 'Hôm qua trời nóng.',
            en: 'It was hot yesterday.'
          }
        },
        {
          before: 'きのうのパーティーはあまり',
          answer: '{楽|たの}しくなかったです',
          after: '。',
          distractors: [
            '{楽|たの}しかったです',
            '{楽|たの}しいじゃありませんでした',
            '{楽|たの}しくないです'
          ],
          meaning: {
            vi: 'Bữa tiệc hôm qua không vui lắm.',
            en: "Yesterday's party wasn't very fun."
          }
        },
        {
          before: '{旅|りょ}{行|こう}は{楽|たの}しかったです。{天|てん}{気|き}も',
          answer: 'よかったです',
          after: '。',
          distractors: ['いかったです', 'いいでした', 'よくなかったです'],
          meaning: {
            vi: 'Chuyến du lịch vui. Thời tiết cũng đẹp.',
            en: 'The trip was fun. The weather was nice too.'
          }
        }
      ],
      title: {
        vi: 'Quá khứ (tính từ い)',
        en: 'Past tense (い-adjectives)'
      },
      explanation: {
        vi: 'Dùng khi nói về chuyện đã qua mà cuối câu là tính từ い. Bỏ い cuối rồi thêm:\n- Khẳng định: かったです.\n- Phủ định: くなかったです.\nLưu ý:\n- Không dùng でした với tính từ い: không nói {暑|あつ}いでした.\n- Riêng いい thì chữ い đầu đổi thành よ: よかったです, よくなかったです.\n- {少|すく}ない (ít) tận cùng là ない nhưng là tính từ い, không phải dạng phủ định. Nó chia như trên: {少|すく}なかったです, {少|すく}なくなかったです.\n- {多|おお}い (nhiều) và {少|すく}ない thường không đứng một mình ngay trước danh từ: không nói {多|おお}い {人|ひと}, mà nói {人|ひと}が {多|おお}いです.',
        en: 'Use this to talk about the past when the sentence ends in an い-adjective. Drop the final い, then add:\n- Affirmative: かったです.\n- Negative: くなかったです.\nNotes:\n- Do not use でした with an い-adjective: not {暑|あつ}いでした.\n- With いい, the first い changes to よ: よかったです, よくなかったです.\n- {少|すく}ない (few) ends in ない but is an い-adjective, not a negative form. It changes as above: {少|すく}なかったです, {少|すく}なくなかったです.\n- {多|おお}い (many) and {少|すく}ない are not usually used on their own right before a noun: not {多|おお}い {人|ひと}, but {人|ひと}が {多|おお}いです.'
      },

      examples: [
        {
          ja: 'きのうは{暑|あつ}かったです。',
          meaning: {
            vi: 'Hôm qua trời nóng.',
            en: 'It was hot yesterday.'
          }
        },
        {
          ja: 'きのうのパーティーはあまり{楽|たの}しくなかったです。',
          meaning: {
            vi: 'Bữa tiệc hôm qua không vui lắm.',
            en: "Yesterday's party wasn't very fun."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời bằng chính tính từ đó: はい、{楽|たの}しかったです (có) hoặc いいえ、{楽|たの}しくなかったです (không). Nói nhẹ hơn: いいえ、あまり {楽|たの}しくなかったです (không vui lắm).',
          en: "Answer with the same adjective: はい、{楽|たの}しかったです (yes) or いいえ、{楽|たの}しくなかったです (no). A softer no: いいえ、あまり {楽|たの}しくなかったです (it wasn't very fun)."
        },
        examples: [
          {
            ja: '{旅|りょ}{行|こう}は{楽|たの}しかったですか？',
            meaning: {
              vi: 'Chuyến du lịch có vui không?',
              en: 'Was the trip fun?'
            },

            dialogueGroup: 'qa-12-2-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'はい、とても{楽|たの}しかったです。{天|てん}{気|き}もよかったです。',
            meaning: {
              vi: 'Vâng, rất vui. Thời tiết cũng đẹp.',
              en: 'Yes, it was a lot of fun. The weather was nice too.'
            },

            dialogueGroup: 'qa-12-2-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 は N2 より adj',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は{大|おお}{阪|さか}より{大|おお}きいです。',
          meaning: {
            vi: 'Tokyo lớn hơn Osaka.',
            en: 'Tokyo is bigger than Osaka.'
          }
        }
      ],
      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}は{九|きゅう}{州|しゅう}',
          answer: 'より',
          after: '{大|おお}きいです。',
          distractors: ['が', 'と', 'ほうが'],
          meaning: {
            vi: 'Hokkaido lớn hơn Kyushu.',
            en: 'Hokkaido is bigger than Kyushu.'
          }
        },
        {
          before: 'この{車|くるま}は',
          answer: 'あの{車|くるま}より',
          after: '{新|あたら}しいです。',
          distractors: ['よりあの{車|くるま}', 'あの{車|くるま}が', 'あの{車|くるま}のほうが'],
          meaning: {
            vi: 'Chiếc xe hơi này mới hơn chiếc kia.',
            en: 'This car is newer than that one.'
          }
        },
        {
          before: 'ニューヨークは{大|おお}{阪|さか}より',
          answer: 'ずっと',
          after: '{寒|さむ}いです。',
          distractors: ['とても', 'いちばん', 'あまり'],
          meaning: {
            vi: 'New York lạnh hơn Osaka nhiều.',
            en: 'New York is much colder than Osaka.'
          }
        }
      ],
      title: {
        vi: 'So sánh hơn',
        en: 'Comparing two things'
      },
      explanation: {
        vi: 'N1 は N2 より (tính từ): N1 (tính từ) hơn N2. より đứng ngay sau vật bị đem ra so (N2). Tính từ thì nói về N1, chủ đề của câu. より đã mang nghĩa "hơn", tính từ giữ nguyên dạng. Muốn nói "hơn nhiều" thì thêm ずっと trước tính từ.',
        en: 'N1 は N2 より adjective: N1 is more (adjective) than N2. より goes right after the thing you compare against (N2), and the adjective describes N1, the topic. The adjective itself does not change: there is no ending like "-er" and no word like "more". For "much more", put ずっと before the adjective.'
      },
      examples: [
        {
          ja: '{北|ほっ}{海|かい}{道|どう}は{九|きゅう}{州|しゅう}より{大|おお}きいです。',
          meaning: {
            vi: 'Hokkaido lớn hơn Kyushu.',
            en: 'Hokkaido is bigger than Kyushu.'
          }
        },
        {
          ja: 'この{車|くるま}はあの{車|くるま}より{新|あたら}しいです。',
          meaning: {
            vi: 'Chiếc xe hơi này mới hơn chiếc kia.',
            en: 'This car is newer than that one.'
          }
        },
        {
          ja: '{東|とう}{京|きょう}は{大|おお}{阪|さか}より{人|ひと}が{多|おお}いです。',
          meaning: {
            vi: 'Tokyo đông người hơn Osaka.',
            en: 'Tokyo has more people than Osaka.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Đúng thì đáp はい, rồi nhắc lại tính từ. Không đúng thì nói bên kia hơn: いいえ、{大|おお}{阪|さか}の ほうが {寒|さむ}いです (Không, Osaka lạnh hơn), xem [N の ほうが](n5-12: N1 と N2 と どちらが / N の ほうが).',
          en: 'If it is true, say はい and repeat the adjective. If not, say that it is the other one: いいえ、{大|おお}{阪|さか}の ほうが {寒|さむ}いです (No, Osaka is colder). See [N の ほうが](n5-12: N1 と N2 と どちらが / N の ほうが).'
        },
        examples: [
          {
            ja: 'ニューヨークは{大|おお}{阪|さか}より{寒|さむ}いですか？',
            meaning: {
              vi: 'New York có lạnh hơn Osaka không?',
              en: 'Is New York colder than Osaka?'
            },

            dialogueGroup: 'qa-12-3-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'はい、ずっと{寒|さむ}いです。',
            meaning: {
              vi: 'Vâng, lạnh hơn nhiều.',
              en: 'Yes, much colder.'
            },

            dialogueGroup: 'qa-12-3-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 と N2 と どちらが / N の ほうが',
      flashcardSentences: [
        {
          ja: 'コーヒーと{紅|こう}{茶|ちゃ}とどちらが{好|す}きですか？',
          meaning: {
            vi: 'Anh/Chị thích cà phê hay trà đen hơn?',
            en: 'Which do you like better, coffee or black tea?'
          }
        },
        {
          ja: '{紅|こう}{茶|ちゃ}のほうが{好|す}きです。',
          meaning: {
            vi: 'Tôi thích trà đen hơn. (trả lời câu "Anh/Chị thích cà phê hay trà đen hơn?")',
            en: 'I like black tea better. (answer to "Which do you like better, coffee or black tea?")'
          }
        }
      ],
      clozes: [
        {
          before: 'サッカーと{野|や}{球|きゅう}と',
          answer: 'どちら',
          after: 'がおもしろいですか？',
          distractors: ['どれ', 'だれ', '{何|なに}'],
          meaning: {
            vi: 'Bóng đá và bóng chày, môn nào thú vị hơn?',
            en: 'Which is more interesting, soccer or baseball?'
          }
        },
        {
          before: 'サッカーの',
          answer: 'ほう',
          after: 'がおもしろいです。',
          distractors: ['より', 'どちら', 'いちばん'],
          meaning: {
            vi: 'Bóng đá thú vị hơn.',
            en: 'Soccer is more interesting.'
          }
        },
        {
          before: '「{海|うみ}と{山|やま}とどちらが{好|す}きですか？」「',
          answer: 'どちらも',
          after: '{好|す}きです。」',
          distractors: ['どちらが', 'どれも', 'どちら'],
          meaning: {
            vi: 'Anh/Chị thích biển hay núi hơn? - Tôi thích cả hai.',
            en: 'Which do you like better, the sea or the mountains? - I like both.'
          }
        }
      ],
      title: {
        vi: 'Chọn một trong hai',
        en: 'Which of the two'
      },
      explanation: {
        vi: 'Hỏi cái nào hơn trong hai cái: N1 と N2 と どちらが tính từ ですか. So sánh gì cũng dùng どちら: người, vật, nơi chốn hay thời gian ({春|はる}と {秋|あき}と どちらが {好|す}きですか). [どちら](n5-3: N は どこ / どちら ですか) khi hỏi nơi chốn là cách hỏi lịch sự "ở đâu, phía nào", còn ở đây là "cái nào trong hai". Khi đã rõ đang so hai thứ nào thì chỉ cần hỏi どちらが.',
        en: 'To ask which of two is more ...: N1 と N2 と どちらが adjective ですか. どちら works for any comparison: people, things, places or times ({春|はる}と {秋|あき}と どちらが {好|す}きですか). When you ask about places, [どちら](n5-3: N は どこ / どちら ですか) is a polite way to say "where, which way", but here it means "which of the two". When it is clear which two things you are comparing, just ask どちらが.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng N の ほうが tính từ です. Nếu cả hai như nhau thì dùng どちらも. ほう vốn nghĩa là "phía": サッカーの ほう là "phía bóng đá", tức là chọn bóng đá trong hai môn.',
          en: 'Answer with N の ほうが adjective です. If both are the same, use どちらも. ほう originally means "side": サッカーの ほう is "the soccer side", so you are choosing soccer out of the two.'
        },
        examples: [
          {
            ja: 'サッカーと{野|や}{球|きゅう}とどちらがおもしろいですか？',
            meaning: {
              vi: 'Bóng đá và bóng chày, môn nào thú vị hơn?',
              en: 'Which is more interesting, soccer or baseball?'
            },

            dialogueGroup: 'qa-12-4-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          },
          {
            ja: 'サッカーのほうがおもしろいです。',
            meaning: {
              vi: 'Bóng đá thú vị hơn.',
              en: 'Soccer is more interesting.'
            },

            dialogueGroup: 'qa-12-4-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: '{海|うみ}と{山|やま}とどちらが{好|す}きですか？',
            meaning: {
              vi: 'Bạn thích biển hay núi hơn?',
              en: 'Which do you like better, the sea or the mountains?'
            },

            dialogueGroup: 'qa-12-4-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'どちらも{好|す}きです。',
            meaning: {
              vi: 'Tôi thích cả hai.',
              en: 'I like both.'
            },

            dialogueGroup: 'qa-12-4-2',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N [の {中|なか}] で {何|なに} / どこ / だれ / いつ が いちばん',
      flashcardSentences: [
        {
          ja: '{家|か}{族|ぞく}の{中|なか}でだれがいちばん{忙|いそが}しいですか？',
          meaning: {
            vi: 'Trong gia đình anh/chị, ai bận nhất?',
            en: 'Who is the busiest in your family?'
          }
        },
        {
          ja: '{父|ちち}がいちばん{忙|いそが}しいです。',
          meaning: {
            vi: 'Bố tôi bận nhất. (trả lời câu "Trong gia đình anh/chị, ai bận nhất?")',
            en: 'My father is the busiest. (answer to "Who is the busiest in your family?")'
          }
        }
      ],

      clozes: [
        {
          before: '{１|いち}{年|ねん}で',
          answer: 'いつ',
          after: 'がいちばん{寒|さむ}いですか？',
          distractors: ['どこ', 'だれ', '{何|なに}'],
          meaning: {
            vi: 'Trong một năm, lúc nào lạnh nhất?',
            en: 'When is the coldest time of the year?'
          }
        },
        {
          before: '{２|に}{月|がつ}が',
          answer: 'いちばん',
          after: '{寒|さむ}いです。',
          distractors: ['ずっと', 'より', 'どちら'],
          meaning: {
            vi: 'Tháng 2 lạnh nhất.',
            en: 'February is the coldest.'
          }
        },
        {
          before: '{日|に}{本|ほん}{料|りょう}{理|り}で',
          answer: '{何|なに}',
          after: 'がいちばんおいしいですか？',
          distractors: ['どちら', 'どこ', 'いつ'],
          meaning: {
            vi: 'Trong các món Nhật, món nào ngon nhất?',
            en: 'Which Japanese dish is the most delicious?'
          }
        }
      ],
      title: {
        vi: 'So sánh nhất',
        en: 'The most, the best'
      },
      explanation: {
        vi: 'Dùng khi chọn ra một thứ đứng đầu trong ba thứ trở lên. いちばん nghĩa là "nhất", đứng ngay trước tính từ.\nNhóm để chọn được nêu trước, rồi thêm で hoặc の {中|なか}で (trong số, {中|なか} là "bên trong").\nHỏi: {何|なに}/どこ/だれ/いつ + が + いちばん + tính từ. Sau từ để hỏi dùng が, không dùng は, như [{何|なに}が ありますか](n5-10: Place に N が あります / います).\nKhi đã kể ra từng thứ thì hỏi bằng どれ: おすしと てんぷらと すき{焼|や}きの {中|なか}で どれが いちばん {好|す}きですか (trong sushi, tempura và sukiyaki, bạn thích món nào nhất?).',
        en: 'Use this to pick out the top one among three or more. いちばん means "most" and goes right before the adjective.\nName the group first, then add で or の {中|なか}で (among, {中|なか} means "inside").\nTo ask: {何|なに}/どこ/だれ/いつ + が + いちばん + adjective. The question word takes が, not は, as in [{何|なに}が ありますか](n5-10: Place に N が あります / います).\nWhen you have listed each choice, ask with どれ: おすしと てんぷらと すき{焼|や}きの {中|なか}で どれが いちばん {好|す}きですか (of sushi, tempura and sukiyaki, which do you like best?).'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng N が いちばん tính từ です.',
          en: 'Answer with N が いちばん adjective です.'
        },
        examples: [
          {
            ja: '{１|いち}{年|ねん}でいつがいちばん{寒|さむ}いですか？',
            meaning: {
              vi: 'Trong một năm, lúc nào lạnh nhất?',
              en: 'When is the coldest time of the year?'
            },

            dialogueGroup: 'qa-12-5-1',
            speaker: {
              name: 'ワット',
              gender: 'male'
            }
          },
          {
            ja: '{２|に}{月|がつ}がいちばん{寒|さむ}いです。',
            meaning: {
              vi: 'Tháng 2 lạnh nhất.',
              en: 'February is the coldest.'
            },

            dialogueGroup: 'qa-12-5-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{家|か}{族|ぞく}でだれがいちばん{料|りょう}{理|り}が{上手|じょうず}ですか？',
            meaning: {
              vi: 'Trong gia đình anh, ai nấu ăn giỏi nhất?',
              en: 'Who is the best cook in your family?'
            },

            dialogueGroup: 'qa-12-5-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{妻|つま}がいちばん{上手|じょうず}です。',
            meaning: {
              vi: 'Vợ tôi giỏi nhất.',
              en: 'My wife is the best cook.'
            },

            dialogueGroup: 'qa-12-5-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'i-adj の',
      flashcardSentences: [
        {
          ja: '{私|わたし}の{傘|かさ}はあの{黒|くろ}いのです。',
          meaning: {
            vi: 'Cái ô của tôi là cái màu đen kia.',
            en: 'My umbrella is that black one.'
          }
        }
      ],
      clozes: [
        {
          before: '「カリナさんのかばんはどれですか？」「あの{赤|あか}い',
          answer: 'の',
          after: 'です。」',
          distractors: ['な', 'が', 'を'],
          meaning: {
            vi: 'Cặp của chị Karina là cái nào? - Là cái màu đỏ kia.',
            en: "Which bag is Karina's? - That red one."
          }
        },
        {
          before: '「どんな{部屋|へや}がいいですか？」「',
          answer: '{静|しず}かなの',
          after: 'がいいです。」',
          distractors: ['{静|しず}かの', '{静|しず}かな', '{静|しず}かくの'],
          meaning: {
            vi: 'Anh/Chị thích phòng như thế nào? - Tôi thích phòng yên tĩnh.',
            en: "What kind of room would you like? - I'd like a quiet one."
          }
        },
        {
          before: '「ミラーさんのかばんはどれですか？」「あの',
          answer: '{大|おお}きいの',
          after: 'です。」',
          distractors: ['{大|おお}きいな', '{大|おお}きな', '{大|おお}きく'],
          meaning: {
            vi: 'Cặp của anh Miller là cái nào? - Là cái to kia.',
            en: "Which bag is Mr. Miller's? - That big one."
          }
        }
      ],
      title: {
        vi: 'の thay cho danh từ',
        en: 'の in place of a noun'
      },
      explanation: {
        vi: 'Sau tính từ い, の thay cho danh từ vừa nói: {大|おお}きいの nghĩa là "cái to". Giống [の](n5-2: N1 の N2) trong {私|わたし}のです (cái của tôi). Với tính từ な thì giữ な: きれいなの (cái đẹp).',
        en: 'After an い-adjective, の stands in for a noun that was just mentioned: {大|おお}きいの means "the big one". It is like the [の](n5-2: N1 の N2) in {私|わたし}のです (it\'s mine). With a な-adjective, keep な: きれいなの (the pretty one).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'カリナさんのかばんはどれですか？',
            meaning: {
              vi: 'Cặp của chị Karina là cái nào?',
              en: "Which bag is Karina's?"
            },
            dialogueGroup: 'qa-12-6-1',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: 'あの{大|おお}きいのです。',
            meaning: {
              vi: 'Là cái to kia.',
              en: 'That big one.'
            },

            dialogueGroup: 'qa-12-6-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: {
        vi: 'Lễ hội và địa danh',
        en: 'Festivals and famous places'
      },
      includeInQuiz: false,
      intro: {
        vi: 'Các lễ hội và địa danh nổi tiếng ở Nhật.',
        en: 'Famous festivals and places in Japan.'
      },
      items: [
        {
          word: '{祇|ぎ}{園|おん}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Lễ hội Gion (Kyoto)',
            en: 'Gion Festival (Kyoto)'
          }
        },
        {
          word: '{神|かん}{田|だ}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Lễ hội Kanda (Tokyo)',
            en: 'Kanda Festival (Tokyo)'
          }
        },
        {
          word: '{天|てん}{神|じん}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Lễ hội Tenjin (Osaka)',
            en: 'Tenjin Festival (Osaka)'
          }
        },
        {
          word: '{鹿|ろく}{苑|おん}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Chùa Rokuon (tên chính thức của chùa Vàng Kinkakuji, Kyoto)',
            en: 'Rokuon-ji Temple (the official name of Kinkaku-ji, the Golden Pavilion, Kyoto)'
          }
        },
        {
          word: '{富|ふ}{士|じ}{山|さん}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Núi Phú Sĩ',
            en: 'Mount Fuji'
          }
        },
        {
          word: '{東|とう}{照|しょう}{宮|ぐう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Đền Toshogu (Nikko)',
            en: 'Toshogu Shrine (Nikko)'
          }
        },
        {
          word: '{皇|こう}{居|きょ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Hoàng cung (Tokyo)',
            en: 'Imperial Palace (Tokyo)'
          }
        },
        {
          word: '{東|とう}{大|だい}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Chùa Todai (Nara)',
            en: 'Todai-ji Temple (Nara)'
          }
        },
        {
          word: '{原|げん}{爆|ばく}ドーム',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Nhà vòm bom nguyên tử (Hiroshima)',
            en: 'Atomic Bomb Dome (Hiroshima)'
          }
        },
        {
          word: '{姫|ひめ}{路|じ}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Lâu đài Himeji',
            en: 'Himeji Castle'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Tên riêng trong bài',
        en: 'Names in this lesson'
      },
      includeInQuiz: false,
      items: [
        {
          word: '{北|ほっ}{海|かい}{道|どう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Hokkaido (đảo ở phía bắc Nhật Bản)',
            en: 'Hokkaido (an island in the north of Japan)'
          }
        },
        {
          word: '{九|きゅう}{州|しゅう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Kyushu (đảo ở phía tây nam Nhật Bản)',
            en: 'Kyushu (an island in the southwest of Japan)'
          }
        }
      ]
    }
  ]
};
