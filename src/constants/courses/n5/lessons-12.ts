import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 12 (past tense, より, どちら, いちばん). */
export const n5Lesson12: Lesson = {
  id: 'lesson-12',
  number: 12,
  title: { vi: 'Tàu hay xe buýt nhanh hơn?' },
  focus: {
    vi: 'Nói quá khứ với でした và 〜かったです, so sánh hai thứ bằng より và どちら, chọn nhất với いちばん.'
  },
  vocab: [
    {
      word: '{簡|かん}{単|たん} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'đơn giản, dễ' }
    },
    {
      word: '{近|ちか}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'gần (địa điểm hoặc thời gian)' }
    },
    {
      word: '{遠|とお}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'xa' }
    },
    {
      word: '{速|はや}い、{早|はや}い',
      reading: 'はやい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nhanh (tốc độ); sớm (thời gian)' }
    },
    {
      word: '{遅|おそ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'chậm; muộn' }
    },
    {
      word: '{多|おお}い [{人|ひと}が～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'determiner' },
      meaning: { vi: 'nhiều, đông (người, xe, đồ vật)' }
    },
    {
      word: '{少|すく}ない [{人|ひと}が～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'determiner' },
      meaning: { vi: 'ít (người, xe, đồ vật)' }
    },
    {
      word: '{暖|あたた}かい、{温|あたた}かい',
      reading: 'あたたかい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'ấm (thời tiết); ấm, nóng (đồ ăn, đồ uống)' }
    },
    {
      word: '{涼|すず}しい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'mát (thời tiết)' }
    },
    {
      word: '{甘|あま}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'ngọt' }
    },
    {
      word: '{辛|から}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'cay' }
    },
    {
      word: '{重|おも}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nặng' }
    },
    {
      word: '{軽|かる}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'nhẹ' }
    },
    {
      word: 'いい [コーヒーが～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'thích hơn, muốn chọn (khi chọn món, đồ uống)' }
    },
    {
      word: '{季|き}{節|せつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mùa' }
    },
    {
      word: '{春|はる}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mùa xuân' }
    },
    {
      word: '{夏|なつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mùa hè' }
    },
    {
      word: '{秋|あき}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mùa thu' }
    },
    {
      word: '{冬|ふゆ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mùa đông' }
    },
    {
      word: '{天|てん}{気|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thời tiết' }
    },
    {
      word: '{雨|あめ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mưa' }
    },
    {
      word: '{雪|ゆき}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tuyết' }
    },
    {
      word: '{曇|くも}り',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'trời nhiều mây, trời âm u' }
    },
    {
      word: 'ホテル',
      partOfSpeech: 'noun',
      meaning: { vi: 'hotel - khách sạn' }
    },
    {
      word: '{空|くう}{港|こう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sân bay' }
    },
    {
      word: '{海|うみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'biển, đại dương' }
    },
    {
      word: '{世|せ}{界|かい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thế giới' }
    },
    {
      word: 'パーティー',
      partOfSpeech: 'noun',
      meaning: { vi: 'party - tiệc (～を します: tổ chức tiệc)' }
    },
    {
      word: 'お{祭|まつ}り',
      partOfSpeech: 'noun',
      meaning: { vi: 'lễ hội' }
    },
    {
      word: 'すき{焼|や}き',
      partOfSpeech: 'noun',
      meaning: { vi: 'lẩu thịt bò sukiyaki' }
    },
    {
      word: '{刺|さし}{身|み}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sashimi, gỏi cá sống' }
    },
    {
      word: 'おすし',
      partOfSpeech: 'noun',
      meaning: { vi: 'sushi' }
    },
    {
      word: 'てんぷら',
      partOfSpeech: 'noun',
      meaning: { vi: 'tempura, tôm rau chiên' }
    },
    {
      word: '{豚|ぶた}{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thịt heo, thịt lợn' }
    },
    {
      word: 'とり{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thịt gà' }
    },
    {
      word: '{牛|ぎゅう}{肉|にく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thịt bò' }
    },
    {
      word: 'レモン',
      partOfSpeech: 'noun',
      meaning: { vi: 'lemon - chanh' }
    },
    {
      word: '{生|い}け{花|ばな}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'cắm hoa (～を します: cắm hoa)' }
    },
    {
      word: '{紅|もみ}{葉|じ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lá đỏ, lá phong' }
    },
    {
      word: 'どちら',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái nào (trong hai)' }
    },
    {
      word: 'どちらも',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cả hai' }
    },
    {
      word: '{一|いち}{番|ばん}',
      partOfSpeech: 'adverb',
      meaning: { vi: 'nhất, số một' }
    },
    {
      word: 'ずっと',
      partOfSpeech: 'adverb',
      meaning: { vi: 'hơn hẳn (khi so sánh); suốt (thời gian)' }
    },
    {
      word: '{初|はじ}めて',
      partOfSpeech: 'adverb',
      meaning: { vi: 'lần đầu tiên' }
    }
  ],
  phrases: [
    {
      word: 'ただいま。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: { vi: 'Tôi về rồi. (nói khi về nhà)' }
    },
    {
      word: 'お{帰|かえ}りなさい。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị về rồi đấy à. (nói với người vừa về nhà)' }
    },
    {
      word: 'わあ、すごい {人|ひと}ですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Ôi, đông người quá nhỉ! (すごい: ghê, quá chừng)' }
    },
    {
      word: '{疲|つか}れました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi mệt rồi.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson12-hokkaido',
      title: { vi: 'Hokkaido thế nào?' },
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'ただいま。',
          meaning: { vi: 'Tôi về rồi đây.' }
        },
        {
          speakerId: 'lin',
          ja: 'お{帰|かえ}りなさい。{北|ほっ}{海|かい}{道|どう}は どうでしたか。',
          meaning: { vi: 'Anh về rồi đấy à. Hokkaido thế nào?' }
        },
        {
          speakerId: 'ken',
          ja: '{寒|さむ}かったですが、{雪|ゆき}が とても きれいでした。',
          meaning: { vi: 'Lạnh nhưng tuyết rất đẹp.' }
        },
        {
          speakerId: 'lin',
          ja: '{食|た}べ{物|もの}は {何|なに}が いちばん おいしかったですか。',
          meaning: { vi: 'Đồ ăn thì món nào ngon nhất?' }
        },
        {
          speakerId: 'ken',
          ja: 'おすしが いちばん おいしかったです。これ、お{祭|まつ}りの {写|しゃ}{真|しん}です。',
          meaning: { vi: 'Sushi ngon nhất. Đây là ảnh lễ hội.' }
        },
        {
          speakerId: 'lin',
          ja: 'わあ、すごい {人|ひと}ですね。',
          meaning: { vi: 'Ôi, đông người quá nhỉ!' }
        },
        {
          speakerId: 'ken',
          ja: 'ええ、とても にぎやかでした。{少|すこ}し {疲|つか}れました。',
          meaning: { vi: 'Vâng, rất náo nhiệt. Tôi hơi mệt.' }
        }
      ]
    },
    {
      id: 'conv-lesson12-museum',
      title: { vi: 'Xe buýt hay tàu điện ngầm' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: '{美|び}{術|じゅつ}{館|かん}まで バスと {地|ち}{下|か}{鉄|てつ}と どちらが {速|はや}いですか。',
          meaning: { vi: 'Đến bảo tàng mỹ thuật thì xe buýt hay tàu điện ngầm nhanh hơn?' }
        },
        {
          speakerId: 'tom',
          ja: '{地|ち}{下|か}{鉄|てつ}の ほうが {速|はや}いです。10{分|ぷん}ぐらいです。',
          meaning: { vi: 'Tàu điện ngầm nhanh hơn. Khoảng 10 phút.' }
        },
        {
          speakerId: 'yuki',
          ja: 'バスは どのくらい かかりますか。',
          meaning: { vi: 'Xe buýt mất bao lâu?' }
        },
        {
          speakerId: 'tom',
          ja: '25{分|ふん}ぐらい かかりますが、バスの ほうが {安|やす}いです。',
          meaning: { vi: 'Mất khoảng 25 phút nhưng xe buýt rẻ hơn.' }
        },
        {
          speakerId: 'yuki',
          ja: 'じゃ、バスで {行|い}きます。',
          meaning: { vi: 'Vậy tôi đi bằng xe buýt.' }
        }
      ]
    },
    {
      id: 'conv-lesson12-fruit',
      title: { vi: 'Hoa quả' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{果|くだ}{物|もの}の {中|なか}で {何|なに}が いちばん {好|す}きですか。',
          meaning: { vi: 'Trong các loại hoa quả, anh thích loại nào nhất?' }
        },
        {
          speakerId: 'ken',
          ja: 'りんごが いちばん {好|す}きです。{甘|あま}いですから。リンさんは？',
          meaning: { vi: 'Tôi thích táo nhất. Vì nó ngọt. Còn chị Lin?' }
        },
        {
          speakerId: 'lin',
          ja: '{私|わたし}は レモンが {好|す}きです。',
          meaning: { vi: 'Tôi thích chanh.' }
        },
        {
          speakerId: 'ken',
          ja: 'そうですか。みかんと レモンと どちらが {好|す}きですか。',
          meaning: { vi: 'Thế à. Quýt và chanh, chị thích loại nào hơn?' }
        },
        {
          speakerId: 'lin',
          ja: 'どちらも {好|す}きです。',
          meaning: { vi: 'Tôi thích cả hai.' }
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
          meaning: { vi: 'Tuần trước tôi không rảnh.' }
        },
        { ja: 'きのうは {雪|ゆき}でした。', meaning: { vi: 'Hôm qua trời có tuyết.' } },
        {
          ja: 'きのうの パーティーは にぎやかでした。',
          meaning: { vi: 'Bữa tiệc hôm qua náo nhiệt.' }
        },
        {
          ja: 'おとといは {休|やす}みじゃ ありませんでした。',
          meaning: { vi: 'Hôm kia không phải ngày nghỉ.' }
        }
      ],
      clozes: [
        {
          before: 'きのうは {雨|あめ}',
          answer: 'でした',
          after: '。',
          distractors: ['です', 'じゃ ありませんでした', 'かったです'],
          meaning: { vi: 'Hôm qua trời mưa.' }
        },
        {
          before: 'きのうの {試|し}{験|けん}は {簡|かん}{単|たん}',
          answer: 'じゃ ありませんでした',
          after: '。',
          distractors: ['でした', 'じゃ ありません', 'くなかったです'],
          meaning: { vi: 'Bài thi hôm qua không dễ.' }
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
          meaning: { vi: 'Kyoto có yên tĩnh không? - Có, yên tĩnh.' }
        }
      ],
      highlights: ['でした', 'じゃ', 'ありませんでした'],
      title: { vi: 'Quá khứ (danh từ và tính từ な)' },
      explanation: {
        vi: 'Danh từ và tính từ な: đổi です thành でした (khẳng định quá khứ), đổi じゃありません thành じゃありませんでした (phủ định quá khứ). Văn viết, trang trọng: ではありませんでした.'
      },
      examples: [
        { ja: 'きのうは {雨|あめ}でした。', meaning: { vi: 'Hôm qua trời mưa.' } },
        {
          ja: 'きのうの {試|し}{験|けん}は {簡|かん}{単|たん}じゃ ありませんでした。',
          meaning: { vi: 'Bài thi hôm qua không dễ.' }
        },
        { ja: 'おとといは ずっと {雨|あめ}でした。', meaning: { vi: 'Hôm kia trời mưa suốt.' } }
      ],
      answers: {
        examples: [
          {
            ja: '{京|きょう}{都|と}は {静|しず}かでしたか。',
            meaning: { vi: 'Kyoto có yên tĩnh không?' },

            dialogueGroup: 'qa-12-1-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{静|しず}かじゃ ありませんでした。',
            meaning: { vi: 'Không, không yên tĩnh.' },

            dialogueGroup: 'qa-12-1-1',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      flashcardSentences: [
        {
          ja: '{旅|りょ}{行|こう}は {楽|たの}しかったです。',
          meaning: { vi: 'Chuyến du lịch vui.' }
        },
        {
          ja: 'きのうは あまり {寒|さむ}くなかったです。',
          meaning: { vi: 'Hôm qua trời không lạnh lắm.' }
        },
        { ja: 'きのうは {天|てん}{気|き}が よかったです。', meaning: { vi: 'Hôm qua trời đẹp.' } }
      ],
      clozes: [
        {
          before: 'きのうは ',
          answer: '{暑|あつ}かったです',
          after: '。',
          distractors: ['{暑|あつ}いでした', '{暑|あつ}いです', '{暑|あつ}くなかったです'],
          meaning: { vi: 'Hôm qua trời nóng.' }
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
          meaning: { vi: 'Bữa tiệc hôm qua không vui lắm.' }
        },
        {
          before: '{旅|りょ}{行|こう}は {楽|たの}しかったです。{天|てん}{気|き}も ',
          answer: 'よかったです',
          after: '。',
          distractors: ['いかったです', 'いいでした', 'よくなかったです'],
          meaning: { vi: 'Chuyến du lịch vui. Thời tiết cũng đẹp.' }
        }
      ],
      highlights: ['かった', 'です', 'く', 'なかった', 'です'],
      title: { vi: 'Quá khứ (tính từ い)' },
      explanation: {
        vi: 'Bỏ い cuối, rồi thêm かったです cho khẳng định quá khứ ({暑|あつ}い -> {暑|あつ}かったです) hoặc くなかったです cho phủ định quá khứ ({暑|あつ}くなかったです). Không dùng でした với tính từ い (không nói {暑|あつ}いでした). いい đổi thành よ: よかったです, よくなかったです. {少|すく}ない cũng là tính từ い, không phải dạng phủ định: {少|すく}なかったです (lúc đó ít), {少|すく}なくなかったです (lúc đó không ít).\n{多|おお}い và {少|すく}ない không đứng một mình ngay trước danh từ: "có nhiều người" là {人|ひと}が {多|おお}いです, không nói {多|おお}い {人|ひと}.'
      },

      examples: [
        { ja: 'きのうは {暑|あつ}かったです。', meaning: { vi: 'Hôm qua trời nóng.' } },
        {
          ja: 'きのうの パーティーは あまり {楽|たの}しくなかったです。',
          meaning: { vi: 'Bữa tiệc hôm qua không vui lắm.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{旅|りょ}{行|こう}は {楽|たの}しかったですか。',
            meaning: { vi: 'Chuyến du lịch có vui không?' },

            dialogueGroup: 'qa-12-2-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'はい、とても {楽|たの}しかったです。{天|てん}{気|き}も よかったです。',
            meaning: { vi: 'Vâng, rất vui. Thời tiết cũng đẹp.' },

            dialogueGroup: 'qa-12-2-1',
            speaker: { name: 'リン', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N1 は N2 より adj',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は {大|おお}{阪|さか}より {大|おお}きいです。',
          meaning: { vi: 'Tokyo lớn hơn Osaka.' }
        }
      ],
      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}は {九|きゅう}{州|しゅう}',
          answer: 'より',
          after: ' {大|おお}きいです。',
          distractors: ['が', 'と', 'ほうが'],
          meaning: { vi: 'Hokkaido lớn hơn Kyushu.' }
        },
        {
          before: 'この {車|くるま}は あの {車|くるま}',
          answer: 'より',
          after: ' {新|あたら}しいです。',
          distractors: ['が', 'と', 'ほうが'],
          meaning: { vi: 'Chiếc xe này mới hơn chiếc xe kia.' }
        },
        {
          before: 'ニューヨークは {大|おお}{阪|さか}より ',
          answer: 'ずっと',
          after: ' {寒|さむ}いです。',
          distractors: ['とても', 'いちばん', 'あまり'],
          meaning: { vi: 'New York lạnh hơn Osaka nhiều.' }
        }
      ],
      highlights: ['は', 'より'],
      title: { vi: 'So sánh với より' },
      explanation: {
        vi: 'N1 は N2 より (tính từ): N1 (tính từ) hơn N2. より đứng ngay sau vật bị đem ra so (N2), còn tính từ nói về N1 là chủ đề. Tính từ giữ nguyên dạng, không cần thêm từ "hơn". Muốn nói "hơn nhiều" thì thêm ずっと trước tính từ.'
      },
      examples: [
        {
          ja: '{北|ほっ}{海|かい}{道|どう}は {九|きゅう}{州|しゅう}より {大|おお}きいです。',
          meaning: { vi: 'Hokkaido lớn hơn Kyushu.' }
        },
        {
          ja: 'この {車|くるま}は あの {車|くるま}より {新|あたら}しいです。',
          meaning: { vi: 'Chiếc xe này mới hơn chiếc xe kia.' }
        },
        {
          ja: '{東|とう}{京|きょう}は {大|おお}{阪|さか}より {人|ひと}が {多|おお}いです。',
          meaning: { vi: 'Tokyo đông người hơn Osaka.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'ニューヨークは {大|おお}{阪|さか}より {寒|さむ}いですか。',
            meaning: { vi: 'New York có lạnh hơn Osaka không?' },

            dialogueGroup: 'qa-12-3-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'はい、ずっと {寒|さむ}いです。',
            meaning: { vi: 'Vâng, lạnh hơn nhiều.' },

            dialogueGroup: 'qa-12-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'N1 と N2 と どちらが / N の ほうが',
      flashcardSentences: [
        {
          ja: 'コーヒーと {紅|こう}{茶|ちゃ}と どちらが {好|す}きですか。',
          meaning: { vi: 'Bạn thích cà phê hay trà đen hơn?' }
        },
        {
          ja: '{紅|こう}{茶|ちゃ}の ほうが {好|す}きです。',
          meaning: {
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
          meaning: { vi: 'Bóng đá và bóng chày, môn nào thú vị hơn?' }
        },
        {
          before: 'サッカーの ',
          answer: 'ほう',
          after: 'が おもしろいです。',
          distractors: ['より', 'どちら', 'いちばん'],
          meaning: { vi: 'Bóng đá thú vị hơn.' }
        },
        {
          before: '「{海|うみ}と {山|やま}と どちらが {好|す}きですか。」「',
          answer: 'どちらも',
          after: ' {好|す}きです。」',
          distractors: ['どちらが', 'どれも', 'どちら'],
          meaning: { vi: 'Bạn thích biển hay núi? - Tôi thích cả hai.' }
        }
      ],
      highlights: ['と', 'どちら', 'が', 'ほう', 'が'],
      title: { vi: 'Cái nào hơn? (どちら)' },
      explanation: {
        vi: 'Hỏi cái nào hơn trong hai cái: N1 と N2 と どちらが tính từ ですか. Dùng được cho cả người, vật và nơi chốn. どちら ở bài 3 hỏi phương hướng, còn ở đây là "cái nào trong hai". Khi đã rõ đang so hai thứ nào thì chỉ cần hỏi どちらが.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng N の ほうが tính từ です. Nếu cả hai như nhau thì dùng どちらも. ほう vốn nghĩa là "phía": サッカーの ほう là "phía bóng đá", tức là chọn bóng đá trong hai môn.'
        },
        examples: [
          {
            ja: 'サッカーと {野|や}{球|きゅう}と どちらが おもしろいですか。',
            meaning: { vi: 'Bóng đá và bóng chày, môn nào thú vị hơn?' },

            dialogueGroup: 'qa-12-4-1',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'サッカーの ほうが おもしろいです。',
            meaning: { vi: 'Bóng đá thú vị hơn.' },

            dialogueGroup: 'qa-12-4-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: '{海|うみ}と {山|やま}と どちらが {好|す}きですか。',
            meaning: { vi: 'Biển và núi, anh/chị thích nơi nào hơn?' },

            dialogueGroup: 'qa-12-4-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'どちらも {好|す}きです。',
            meaning: { vi: 'Tôi thích cả hai.' },

            dialogueGroup: 'qa-12-4-2',
            speaker: { name: 'ユキ', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N [の {中|なか}] で {何|なに} / どこ / だれ / いつ が いちばん',
      flashcardSentences: [
        {
          ja: '{家|か}{族|ぞく}の {中|なか}で だれが いちばん {忙|いそが}しいですか。',
          meaning: { vi: 'Trong gia đình bạn, ai bận nhất?' }
        },
        {
          ja: '{父|ちち}が いちばん {忙|いそが}しいです。',
          meaning: { vi: 'Bố tôi bận nhất. (trả lời câu "Trong gia đình bạn, ai bận nhất?")' }
        }
      ],

      clozes: [
        {
          before: '1{年|ねん}で ',
          answer: 'いつ',
          after: 'が いちばん {寒|さむ}いですか。',
          distractors: ['どこ', 'だれ', '{何|なに}'],
          meaning: { vi: 'Trong một năm, lúc nào lạnh nhất?' }
        },
        {
          before: '2{月|がつ}が ',
          answer: 'いちばん',
          after: ' {寒|さむ}いです。',
          distractors: ['ずっと', 'より', 'どちら'],
          meaning: { vi: 'Tháng 2 lạnh nhất.' }
        },
        {
          before: '{日|に}{本|ほん}{料|りょう}{理|り}で ',
          answer: '{何|なに}',
          after: 'が いちばん おいしいですか。',
          distractors: ['どちら', 'どこ', 'いつ'],
          meaning: { vi: 'Trong các món Nhật, món nào ngon nhất?' }
        }
      ],
      highlights: ['で', 'が', 'いちばん'],
      title: { vi: 'So sánh nhất (いちばん)' },
      explanation: {
        vi: 'Dùng khi chọn trong ba thứ trở lên. Đánh dấu phạm vi bằng で hoặc の {中|なか}で (trong số, vốn là {中|なか} "bên trong" ở bài 10). Hỏi: {何|なに}/どこ/だれ/いつ + が + いちばん + tính từ. Từ nghi vấn đi với が, không dùng は (như bài 10). Khi đã kể ra từng thứ thì hỏi bằng どれ: おすしと てんぷらと すき{焼|や}きの {中|なか}で どれが いちばん {好|す}きですか.'
      },

      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng N が いちばん tính từ です.' },
        examples: [
          {
            ja: '1{年|ねん}で いつが いちばん {寒|さむ}いですか。',
            meaning: { vi: 'Trong một năm, thời điểm nào lạnh nhất?' },

            dialogueGroup: 'qa-12-5-1',
            speaker: { name: 'ワット', gender: 'male' }
          },
          {
            ja: '2{月|がつ}が いちばん {寒|さむ}いです。',
            meaning: { vi: 'Tháng 2 lạnh nhất.' },

            dialogueGroup: 'qa-12-5-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{家|か}{族|ぞく}で だれが いちばん {料|りょう}{理|り}が {上|じょう}{手|ず}ですか。',
            meaning: { vi: 'Trong gia đình anh/chị, ai nấu ăn giỏi nhất?' },

            dialogueGroup: 'qa-12-5-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{母|はは}が いちばん {上|じょう}{手|ず}です。',
            meaning: { vi: 'Mẹ tôi giỏi nhất.' },

            dialogueGroup: 'qa-12-5-2',
            speaker: { name: '山田', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'i-adj の',
      flashcardSentences: [
        {
          ja: '{私|わたし}の {傘|かさ}は あの {黒|くろ}いのです。',
          meaning: { vi: 'Cái ô của tôi là cái màu đen kia.' }
        }
      ],
      clozes: [
        {
          before: '「カリナさんの かばんは どれですか。」「あの {赤|あか}い',
          answer: 'の',
          after: 'です。」',
          distractors: ['な', 'が', 'を'],
          meaning: { vi: 'Cặp của chị Karina là cái nào? - Là cái màu đỏ kia.' }
        },
        {
          before: '「どれが あなたの {傘|かさ}ですか。」「あの {黒|くろ}い',
          answer: 'の',
          after: 'です。」',
          distractors: ['な', 'が', 'を'],
          meaning: { vi: 'Ô của bạn là cái nào? - Là cái màu đen kia.' }
        },
        {
          before: '「ミラーさんの かばんは どれですか。」「あの ',
          answer: '{大|おお}きいの',
          after: 'です。」',
          distractors: ['{大|おお}きいな', '{大|おお}きな', '{大|おお}きく'],
          meaning: { vi: 'Cặp của anh Miller là cái nào? - Là cái to kia.' }
        }
      ],
      highlights: ['の'],
      title: { vi: 'Tính từ い + の (cái nào)' },
      explanation: {
        vi: 'Sau tính từ い, の thay cho danh từ vừa nói: {大|おお}きいの nghĩa là "cái to". Giống の trong {私|わたし}のです (cái của tôi) ở bài 2. Với tính từ な thì giữ な: きれいなの (cái đẹp).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'カリナさんの かばんは どれですか。',
            meaning: { vi: 'Cặp của chị Karina là cái nào?' },
            dialogueGroup: 'qa-12-6-1',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: 'あの {大|おお}きいのです。',
            meaning: { vi: 'Là cái to kia.' },

            dialogueGroup: 'qa-12-6-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson12-weather',
      title: { vi: 'Thời tiết hôm qua' },
      titleJa: 'きのうの {天|てん}{気|き}',

      lines: [
        {
          ja: 'きのう {京|きょう}{都|と}へ {行|い}きました。',
          meaning: { vi: 'Hôm qua tôi đã đi đến Kyoto.' }
        },
        {
          ja: '{午|ご}{前|ぜん}は {雨|あめ}でした。{午|ご}{後|ご}は {曇|くも}りでした。',
          meaning: { vi: 'Buổi sáng trời mưa. Buổi chiều trời nhiều mây.' }
        },
        {
          ja: '{夜|よる}は {少|すこ}し {寒|さむ}かったです。',
          meaning: { vi: 'Buổi tối hơi lạnh.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Hôm qua người nói đi đâu?' },
          ja: 'きのう どこへ {行|い}きましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            },
            {
              id: 'b',
              label: { vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'c',
              label: { vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            },
            {
              id: 'd',
              label: { vi: 'Nara' },
              ja: '{奈|な}{良|ら}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Buổi sáng thời tiết thế nào?' },
          ja: '{午|ご}{前|ぜん}は どんな {天|てん}{気|き}でしたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Mưa' },
              ja: '{雨|あめ}'
            },
            {
              id: 'b',
              label: { vi: 'Tuyết' },
              ja: '{雪|ゆき}'
            },
            {
              id: 'c',
              label: { vi: 'Nhiều mây' },
              ja: '{曇|くも}り'
            },
            {
              id: 'd',
              label: { vi: 'Nóng' },
              ja: '{暑|あつ}い {天|てん}{気|き}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Buổi tối thời tiết thế nào?' },
          ja: '{夜|よる}は どうでしたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Hơi lạnh' },
              ja: '{少|すこ}し {寒|さむ}かったです'
            },
            {
              id: 'b',
              label: { vi: 'Rất nóng' },
              ja: 'とても {暑|あつ}かったです'
            },
            {
              id: 'c',
              label: { vi: 'Mưa' },
              ja: '{雨|あめ}でした'
            },
            {
              id: 'd',
              label: { vi: 'Ấm' },
              ja: '{暖|あたた}かかったです'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson12-party',
      title: { vi: 'Bữa tiệc hôm qua' },
      titleJa: 'きのうの パーティー',
      lines: [
        {
          ja: 'きのう {会|かい}{社|しゃ}の パーティーへ {行|い}きました。',
          meaning: { vi: 'Hôm qua tôi đi tiệc công ty.' }
        },
        {
          ja: 'とても にぎやかでした。{人|ひと}が たくさん いました。',
          meaning: { vi: 'Rất náo nhiệt. Có rất nhiều người.' }
        },
        {
          ja: '{食|た}べ{物|もの}も おいしかったです。{初|はじ}めて すき{焼|や}きを {食|た}べました。',
          meaning: { vi: 'Đồ ăn cũng ngon. Lần đầu tôi ăn sukiyaki.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người nói đi tiệc gì?' },
          ja: '{何|なん}の パーティーへ {行|い}きましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Tiệc công ty' },
              ja: '{会|かい}{社|しゃ}の パーティー'
            },
            {
              id: 'b',
              label: { vi: 'Tiệc sinh nhật' },
              ja: '{誕|たん}{生|じょう}{日|び}の パーティー'
            },
            {
              id: 'c',
              label: { vi: 'Tiệc Giáng sinh' },
              ja: 'クリスマスの パーティー'
            },
            {
              id: 'd',
              label: { vi: 'Tiệc của trường đại học' },
              ja: '{大|だい}{学|がく}の パーティー'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Bữa tiệc thế nào?' },
          ja: 'パーティーは どうでしたか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Rất náo nhiệt' },
              ja: 'とても にぎやかでした'
            },
            {
              id: 'b',
              label: { vi: 'Rất yên tĩnh' },
              ja: 'とても {静|しず}かでした'
            },
            { id: 'c', label: { vi: 'Không vui' }, ja: '{楽|たの}しくなかったです' },
            {
              id: 'd',
              label: { vi: 'Ít người' },
              ja: '{人|ひと}が {少|すく}なかったです'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Người nói lần đầu ăn món gì?' },
          ja: '{初|はじ}めて {何|なに}を {食|た}べましたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Sukiyaki' },
              ja: 'すき{焼|や}き'
            },
            { id: 'b', label: { vi: 'Tempura' }, ja: 'てんぷら' },
            { id: 'c', label: { vi: 'Sushi' }, ja: 'おすし' },
            { id: 'd', label: { vi: 'Cà ri' }, ja: 'カレー' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson12-travel',
      title: { vi: 'Osaka và Kyoto' },
      titleJa: '{大|おお}{阪|さか}と {京|きょう}{都|と}',

      lines: [
        {
          ja: 'トムさんは {初|はじ}めて {日|に}{本|ほん}へ {来|き}ました。',
          meaning: { vi: 'Tom đến Nhật lần đầu tiên.' }
        },
        {
          ja: '{先|せん}{週|しゅう} {大|おお}{阪|さか}と {京|きょう}{都|と}へ {行|い}きました。',
          meaning: { vi: 'Tuần trước anh ấy đi đến Osaka và Kyoto.' }
        },
        {
          ja: '{京|きょう}{都|と}は {大|おお}{阪|さか}より {静|しず}かでしたが、{食|た}べ{物|もの}は {大|おお}{阪|さか}の ほうが おいしかったです。',
          meaning: { vi: 'Kyoto yên tĩnh hơn Osaka, nhưng đồ ăn thì ở Osaka ngon hơn.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Tom đi đến Osaka khi nào?' },
          ja: 'トムさんは いつ {大|おお}{阪|さか}へ {行|い}きましたか。',

          choices: [
            { id: 'a', label: { vi: 'Tuần trước' }, ja: '{先|せん}{週|しゅう}' },
            { id: 'b', label: { vi: 'Tháng trước' }, ja: '{先|せん}{月|げつ}' },
            {
              id: 'c',
              label: { vi: 'Năm ngoái' },
              ja: '{去|きょ}{年|ねん}'
            },
            {
              id: 'd',
              label: { vi: 'Hôm qua' },
              ja: 'きのう'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Thành phố nào yên tĩnh hơn?' },
          ja: '{大|おお}{阪|さか}と {京|きょう}{都|と}と どちらが {静|しず}かでしたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            },
            {
              id: 'b',
              label: { vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'c',
              label: { vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            },
            { id: 'd', label: { vi: 'Cả hai' }, ja: 'どちらも' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Đồ ăn ở thành phố nào ngon hơn?' },
          ja: '{食|た}べ{物|もの}は どちらが おいしかったですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'b',
              label: { vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            },
            {
              id: 'c',
              label: { vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            },
            {
              id: 'd',
              label: { vi: 'Cả hai' },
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
      title: { vi: 'Lễ hội và địa danh' },
      includeInQuiz: false,
      intro: { vi: 'Các lễ hội và địa danh nổi tiếng ở Nhật.' },
      items: [
        {
          word: '{祇|ぎ}{園|おん}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Lễ hội Gion (Kyoto)' }
        },
        {
          word: '{神|かん}{田|だ}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Lễ hội Kanda (Tokyo)' }
        },
        {
          word: '{天|てん}{神|じん}{祭|まつり}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Lễ hội Tenjin (Osaka)' }
        },
        {
          word: '{鹿|ろく}{苑|おん}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Chùa Rokuon (tên chính thức của chùa Vàng Kinkakuji, Kyoto)' }
        },
        {
          word: '{富|ふ}{士|じ}{山|さん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Núi Phú Sĩ' }
        },
        {
          word: '{東|とう}{照|しょう}{宮|ぐう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Đền Toshogu (Nikko)' }
        },
        {
          word: '{皇|こう}{居|きょ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Hoàng cung (Tokyo)' }
        },
        {
          word: '{東|とう}{大|だい}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Chùa Todai (Nara)' }
        },
        {
          word: '{原|げん}{爆|ばく}ドーム',
          partOfSpeech: 'noun',
          meaning: { vi: 'Nhà vòm bom nguyên tử (Hiroshima)' }
        },
        {
          word: '{姫|ひめ}{路|じ}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Lâu đài Himeji' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{北|ほっ}{海|かい}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Hokkaido (đảo ở phía bắc Nhật Bản)' }
        },
        {
          word: '{九|きゅう}{州|しゅう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Kyushu (đảo ở phía tây nam Nhật Bản)' }
        }
      ]
    }
  ]
};
