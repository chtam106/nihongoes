import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 25 (たら, ても, もし, いくら). */
export const n5Lesson25: Lesson = {
  id: 'lesson-25',
  number: 25,
  title: { vi: 'Dù trời mưa tôi vẫn đi' },
  focus: {
    vi: 'Nói "nếu, khi" với 〜たら, "dù" với 〜ても, và nhấn mạnh thêm bằng もし và いくら.'
  },
  vocab: [
    {
      word: '{考|かんが}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'suy nghĩ, cân nhắc (về việc gì)' }
    },
    {
      word: '{着|つ}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đến nơi, tới nơi (駅に～: đến ga)' }
    },
    {
      word: '{留|りゅう}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'du học' }
    },
    {
      word: '{年|とし}を{取|と}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'già đi, có thêm tuổi' }
    },
    {
      word: '{足|た}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'đủ, đủ dùng' }
    },
    {
      word: '{家|いえ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngôi nhà (nơi để ở)' }
    },
    {
      word: '{田|いな}{舎|か}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vùng quê, nông thôn' }
    },
    {
      word: '{大|たい}{使|し}{館|かん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đại sứ quán' }
    },
    {
      word: 'グループ',
      partOfSpeech: 'noun',
      meaning: { vi: 'group - nhóm' }
    },
    {
      word: 'チャンス',
      partOfSpeech: 'noun',
      meaning: { vi: 'chance - cơ hội' }
    },
    {
      word: '{意|い}{味|み}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nghĩa, ý nghĩa' }
    },
    {
      word: '{暇|ひま}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thời gian rảnh (暇が あります: có thời gian rảnh)' }
    },
    {
      word: '{億|おく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trăm triệu (1億: một trăm triệu)' }
    },
    {
      word: 'もし～たら',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'conjunction' },
      meaning: { vi: 'nếu (nhấn mạnh giả định)' }
    },
    {
      word: 'いくら～ても',
      partOfSpeech: 'expression',
      meaning: { vi: 'dù bao nhiêu, dù thế nào' }
    },
    {
      word: '{転|てん}{勤|きん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'chuyển công tác' }
    },
    {
      word: '{転|てん}{勤|きん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'chuyển công tác (theo lệnh công ty)' }
    },
    {
      word: '{事|こと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'việc, chuyện (trừu tượng, cũng dùng để biến động từ thành danh từ)' }
    }
  ],
  phrases: [
    {
      word: 'もしもし',
      partOfSpeech: 'interjection',
      meaning: { vi: 'A lô (khi nghe, gọi điện thoại)' }
    },
    {
      word: '{一|いっ}{杯|ぱい} {飲|の}みましょう。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Uống một ly nhé.' }
    },
    {
      word: 'いろいろ お{世|せ}{話|わ}になりました。',
      reading: 'いろいろ おせわに なりました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều. (nói khi chia tay)' }
    },
    {
      word: '{頑|がん}{張|ば}ります。',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: { vi: 'Tôi sẽ cố gắng.' }
    },
    {
      word: 'どうぞ お{元|げん}{気|き}で。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chúc anh/chị mạnh khỏe. (tạm biệt)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson25-transfer',
      title: { vi: 'Chuyển công tác' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'yamada', name: '山田', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{山|やま}{田|だ}さん、{来|らい}{月|げつ} {大|おお}{阪|さか}へ {転|てん}{勤|きん}します。',
          meaning: { vi: 'Anh Yamada, tháng sau tôi chuyển công tác đến Osaka.' }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{寂|さび}しく なりますね。もし {時|じ}{間|かん}が あったら、{今|こん}{晩|ばん} {一|いっ}{杯|ぱい} {飲|の}みましょう。',
          meaning: {
            vi: 'Thế à. Sẽ buồn lắm đây. Nếu có thời gian thì tối nay mình uống một ly nhé.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{仕|し}{事|ごと}が {終|お}わったら、すぐ {行|い}きます。',
          meaning: { vi: 'Hay đấy. Xong việc là tôi đi ngay.' }
        },
        {
          speakerId: 'yamada',
          ja: '{大|おお}{阪|さか}へ {行|い}っても、{頑|がん}{張|ば}って ください。',
          meaning: { vi: 'Dù chuyển đến Osaka, anh vẫn cố gắng nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとう ございます。{頑|がん}{張|ば}ります。',
          meaning: { vi: 'Cảm ơn anh. Tôi sẽ cố gắng.' }
        }
      ]
    },
    {
      id: 'conv-lesson25-farewell',
      title: { vi: 'Chia tay' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{佐|さ}{藤|とう}さん、いろいろ お{世|せ}{話|わ}に なりました。',
          meaning: { vi: 'Chị Sato, cảm ơn chị đã giúp đỡ tôi rất nhiều.' }
        },
        {
          speakerId: 'sato',
          ja: 'こちらこそ。{大|おお}{阪|さか}に {着|つ}いたら、{電|でん}{話|わ}して ください。',
          meaning: { vi: 'Chính tôi mới phải cảm ơn anh. Đến Osaka thì gọi điện cho tôi nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{暇|ひま}だったら、{大|おお}{阪|さか}へ {遊|あそ}びに {来|き}て ください。',
          meaning: { vi: 'Vâng. Nếu rảnh thì chị đến Osaka chơi nhé.' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、もちろん。どうぞ お{元|げん}{気|き}で。',
          meaning: { vi: 'Vâng, tất nhiên rồi. Chúc anh mạnh khỏe.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-たら',
      flashcardSentences: [
        {
          ja: '{駅|えき}に {着|つ}いたら、{電|でん}{話|わ}して ください。',
          meaning: { vi: 'Đến ga thì gọi điện cho tôi nhé. (sau khi việc đó xảy ra thì làm)' }
        },
        {
          ja: '{雨|あめ}が {降|ふ}ったら、{行|い}きません。',
          meaning: { vi: 'Nếu trời mưa thì tôi không đi. (điều có thể không xảy ra)' }
        },
        {
          ja: '{天|てん}{気|き}が よかったら、{山|やま}に {登|のぼ}ります。',
          meaning: { vi: 'Nếu trời đẹp thì tôi sẽ leo núi.' }
        },
        {
          ja: '{休|やす}みだったら、{映|えい}{画|が}を {見|み}に {行|い}きます。',
          meaning: { vi: 'Nếu là ngày nghỉ thì tôi đi xem phim.' }
        }
      ],
      clozes: [
        {
          before: '{田|いな}{舎|か}に ',
          answer: '{帰|かえ}ったら',
          after: '、おじいちゃんに {会|あ}います。',
          distractors: ['{帰|かえ}りたら', '{帰|かえ}っても', '{帰|かえ}ったり'],
          meaning: { vi: 'Khi về quê, tôi sẽ gặp ông.' }
        },
        {
          before: '{仕|し}{事|ごと}が ',
          answer: '{終|お}わったら',
          after: '、すぐ {帰|かえ}ります。',
          distractors: ['{終|お}わりたら', '{終|お}わっても', '{終|お}わったり'],
          meaning: { vi: 'Xong việc là tôi về ngay.' }
        },
        {
          before: '',
          answer: '{暇|ひま}だったら',
          after: '、{一|いっ}{緒|しょ}に {買|か}い{物|もの}に {行|い}きましょう。',
          distractors: ['{暇|ひま}かったら', '{暇|ひま}なたら', '{暇|ひま}でも'],
          meaning: { vi: 'Nếu rảnh thì cùng đi mua sắm nhé.' }
        }
      ],
      highlights: ['たら'],
      title: { vi: 'Nếu / khi (V-たら)' },
      explanation: {
        vi: 'A たら、B: nếu (hoặc khi) A xảy ra thì B. A luôn xảy ra trước B. Khi A có thể không xảy ra thì たら nghĩa là "nếu", khi A chắc chắn xảy ra thì nghĩa là "khi, sau khi A" (10{時|じ}に なったら). Khác với と ở bài 23, vế sau たら có thể là ý định, mong muốn, lời rủ hay lời nhờ.\n- Động từ: thể た + ら ({着|つ}いた → {着|つ}いたら).\n- Động từ thể ない: bỏ い, thêm かったら ({来|こ}ない → {来|こ}なかったら).\n- Tính từ い: bỏ い, thêm かったら ({高|たか}い → {高|たか}かったら). Riêng いい đổi thành よかったら (đã gặp ở bài 20).\n- Tính từ な và danh từ: thêm だったら ({暇|ひま} → {暇|ひま}だったら, {雨|あめ} → {雨|あめ}だったら).'
      },

      examples: [
        {
          ja: 'チャンスが あったら、{留|りゅう}{学|がく}したいです。',
          meaning: { vi: 'Nếu có cơ hội, tôi muốn du học.' }
        },
        {
          ja: '{田|いな}{舎|か}へ {帰|かえ}ったら、おじいちゃんに {会|あ}います。',
          meaning: { vi: 'Khi về quê, tôi sẽ gặp ông.' }
        },
        { ja: '{安|やす}かったら、{買|か}います。', meaning: { vi: 'Nếu rẻ thì tôi mua.' } },
        {
          ja: '{仕|し}{事|ごと}が {終|お}わったら、すぐ {帰|かえ}ります。',
          meaning: { vi: 'Xong việc là tôi về nhà ngay.' }
        },
        {
          ja: '{暇|ひま}だったら、{一|いっ}{緒|しょ}に {買|か}い{物|もの}に {行|い}きましょう。',
          meaning: { vi: 'Nếu rảnh thì mình cùng đi mua sắm nhé.' }
        }
      ]
    },
    {
      pattern: 'V-ても',
      flashcardSentences: [
        {
          ja: '{雨|あめ}が {降|ふ}っても、{行|い}きます。',
          meaning: { vi: 'Dù trời mưa tôi cũng đi.' }
        },
        { ja: '{安|やす}くても、{買|か}いません。', meaning: { vi: 'Dù rẻ tôi cũng không mua.' } },
        {
          ja: '{日|にち}{曜|よう}{日|び}でも、{働|はたら}きます。',
          meaning: { vi: 'Dù là Chủ nhật tôi cũng làm việc.' }
        },
        {
          ja: '{説|せつ}{明|めい}しなくても、わかります。',
          meaning: { vi: 'Dù anh không giải thích, tôi cũng hiểu.' }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}が ',
          answer: '{降|ふ}っても',
          after: '、{試|し}{合|あい}は あります。',
          distractors: ['{降|ふ}ったら', '{降|ふ}りても', '{降|ふ}っては'],
          meaning: { vi: 'Dù trời mưa, trận đấu vẫn diễn ra.' }
        },
        {
          before: '{毎|まい}{日|にち} {練|れん}{習|しゅう}し',
          answer: 'ても',
          after: '、まだ {上|じょう}{手|ず}じゃ ありません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: { vi: 'Dù ngày nào cũng luyện tập, tôi vẫn chưa giỏi.' }
        },
        {
          before: 'この {本|ほん}は ',
          answer: '{高|たか}くても',
          after: '、{買|か}いたいです。',
          distractors: ['{高|たか}いても', '{高|たか}かったら', '{高|たか}でも'],
          meaning: { vi: 'Cuốn sách này dù đắt tôi vẫn muốn mua.' }
        }
      ],
      highlights: ['ても'],
      title: { vi: 'Dù / dù cho (V-ても)' },
      explanation: {
        vi: 'A ても、B: dù A thì vẫn B. B không phải kết quả thường thấy của A, hoặc A không làm B thay đổi. Ngược với たら: たら nói A dẫn đến B, còn ても nói dù có A thì B vẫn xảy ra.\n- Động từ: thể て + も ({考|かんが}えて → {考|かんが}えても).\n- Động từ thể ない: bỏ い, thêm くても ({行|い}かない → {行|い}かなくても).\n- Tính từ い: bỏ い, thêm くても ({高|たか}い → {高|たか}くても). Riêng いい đổi thành よくても.\n- Tính từ な và danh từ: thêm でも ({暇|ひま} → {暇|ひま}でも, {雨|あめ} → {雨|あめ}でも).'
      },

      examples: [
        {
          ja: '{薬|くすり}を {飲|の}んでも、{元|げん}{気|き}に なりません。',
          meaning: { vi: 'Dù uống thuốc, tôi vẫn không khỏe lại.' }
        },
        {
          ja: 'この カメラは {高|たか}くても、{買|か}いたいです。',
          meaning: { vi: 'Cái máy ảnh này dù đắt tôi vẫn muốn mua.' }
        },
        {
          ja: '{暇|ひま}でも、テレビを {見|み}ません。',
          meaning: { vi: 'Dù rảnh tôi cũng không xem ti vi.' }
        },
        {
          ja: '{雨|あめ}が {降|ふ}っても、{試|し}{合|あい}は あります。',
          meaning: { vi: 'Dù trời mưa, trận đấu vẫn diễn ra.' }
        }
      ]
    },
    {
      pattern: 'もし ～ たら',
      flashcardSentences: [
        {
          ja: 'もし お{金|かね}が あったら、{家|いえ}を {買|か}いたいです。',
          meaning: { vi: 'Nếu có tiền, tôi muốn mua nhà. (giả định, điều chưa chắc xảy ra)' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'もし',
          after: ' {時|じ}{間|かん}が あったら、{旅|りょ}{行|こう}したいです。',
          distractors: ['いくら', 'たぶん', 'きっと'],
          meaning: { vi: 'Nếu có thời gian, tôi muốn đi du lịch.' }
        },
        {
          before: 'もし チャンスが ',
          answer: 'あったら',
          after: '、{留|りゅう}{学|がく}したいです。',
          distractors: ['あっても', 'あると', 'あったり'],
          meaning: { vi: 'Nếu có cơ hội, tôi muốn đi du học.' }
        },
        {
          before: 'もし {雨|あめ}が ',
          answer: '{降|ふ}ったら',
          after: '、どこも {行|い}きません。',
          distractors: ['{降|ふ}っても', '{降|ふ}りたら', '{降|ふ}ったり'],
          meaning: { vi: 'Nếu trời mưa thì tôi không đi đâu cả.' }
        }
      ],
      highlights: ['もし', 'たら'],
      title: { vi: 'Nhấn mạnh giả định (もし〜たら)' },
      explanation: {
        vi: 'もし đứng đầu vế 〜たら để báo trước rằng đây chỉ là giả định, giống "nếu như", "giả sử". Nghĩa của たら không đổi, もし chỉ làm rõ ý "nếu". Không dùng もし khi A chắc chắn sẽ xảy ra (không nói もし 10{時|じ}に なったら).'
      },

      examples: [
        {
          ja: 'もし {時|じ}{間|かん}が あったら、{旅|りょ}{行|こう}したいです。',
          meaning: { vi: 'Nếu có thời gian, tôi muốn đi du lịch.' }
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      flashcardSentences: [
        {
          ja: 'いくら {考|かんが}えても、わかりません。',
          meaning: { vi: 'Dù nghĩ thế nào tôi cũng không hiểu.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'いくら',
          after: ' {年|とし}を {取|と}っても、{働|はたら}きたいです。',
          distractors: ['もし', 'たぶん', 'なかなか'],
          meaning: { vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.' }
        },
        {
          before: 'いくら {考|かんが}え',
          answer: 'ても',
          after: '、わかりません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: { vi: 'Dù nghĩ bao nhiêu tôi cũng không hiểu.' }
        },
        {
          before: 'いくら {電|でん}{話|わ}を ',
          answer: 'かけても',
          after: '、だれも {出|で}ません。',
          distractors: ['かけたら', 'かけて', 'かけては'],
          meaning: { vi: 'Dù gọi điện bao nhiêu lần cũng không ai nghe máy.' }
        }
      ],
      highlights: ['いくら', 'ても'],
      title: { vi: 'Dù bao nhiêu (いくら〜ても)' },
      explanation: {
        vi: 'いくら đứng đầu vế 〜ても để nhấn mạnh: dù làm bao nhiêu, dù đến mức nào thì kết quả vẫn vậy.\n- Với động từ: "dù ... bao nhiêu", "dù ... đến đâu" (いくら {考|かんが}えても).\n- Với tính từ: "dù ... đến đâu" (いくら {高|たか}くても).\nいくら ở đây không phải là câu hỏi "bao nhiêu tiền".'
      },
      examples: [
        {
          ja: 'いくら {練|れん}{習|しゅう}しても、{上|じょう}{手|ず}に なりません。',
          meaning: { vi: 'Dù luyện tập bao nhiêu, tôi vẫn không giỏi lên.' }
        },
        {
          ja: 'いくら {高|たか}くても、この カメラが ほしいです。',
          meaning: { vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.' }
        },
        {
          ja: 'いくら {年|とし}を {取|と}っても、{働|はたら}きたいです。',
          meaning: { vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.' }
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が {来|き}たら、{一|いっ}{緒|しょ}に {晩|ばん}ごはんを {食|た}べます。',
          meaning: { vi: 'Khi bạn tôi đến, chúng tôi sẽ cùng ăn tối.' }
        }
      ],
      clozes: [
        {
          before: 'バス',
          answer: 'が',
          after: ' {来|こ}なかったら、タクシーで {行|い}きます。',
          distractors: ['は', 'を', 'で'],
          meaning: { vi: 'Nếu xe buýt không đến, tôi sẽ đi taxi.' }
        },
        {
          before: '{雨|あめ}',
          answer: 'が',
          after: ' {降|ふ}っても、{子|こ}どもは {外|そと}で {遊|あそ}びます。',
          distractors: ['は', 'を', 'に'],
          meaning: { vi: 'Dù trời mưa, bọn trẻ vẫn chơi ở ngoài.' }
        },
        {
          before: '{友|とも}{達|だち}',
          answer: 'が',
          after: ' {来|き}たら、{一|いっ}{緒|しょ}に {食|しょく}{事|じ}します。',
          distractors: ['は', 'を', 'に'],
          meaning: { vi: 'Khi bạn tôi đến, chúng tôi sẽ cùng ăn cơm.' }
        }
      ],
      highlights: ['が'],
      title: { vi: 'が trong vế ～たら, ～ても, ～とき' },
      explanation: {
        vi: 'Khi vế ～たら, ～ても, ～とき có chủ ngữ riêng, khác với chủ ngữ của vế chính, thì chủ ngữ riêng đó dùng が, không dùng は. Vế chính vẫn dùng は như bình thường.\nCòn khi một người làm cả hai việc thì người đó là chủ đề của cả câu và vẫn dùng は: {私|わたし}は {駅|えき}に {着|つ}いたら、{電|でん}{話|わ}します (tôi đến ga, và cũng chính tôi gọi điện).'
      },
      examples: [
        {
          ja: 'バスが {来|こ}なかったら、タクシーで {行|い}きます。',
          meaning: { vi: 'Nếu xe buýt không đến thì tôi đi bằng taxi.' }
        },
        {
          ja: '{雨|あめ}が {降|ふ}っても、{子|こ}どもは {外|そと}で {遊|あそ}びます。',
          meaning: { vi: 'Dù trời mưa, bọn trẻ vẫn chơi ở ngoài.' }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち} {練|れん}{習|しゅう}する ことは {大|たい}{切|せつ}です。',
          meaning: { vi: 'Luyện tập mỗi ngày là điều quan trọng.' }
        }
      ],
      clozes: [
        {
          before: 'グループで {働|はたら}く ',
          answer: 'こと',
          after: 'は {大|たい}{変|へん}ですが、チャンスも {多|おお}いです。',
          distractors: ['もの', 'とき', 'が'],
          meaning: { vi: 'Làm việc theo nhóm thì vất vả nhưng cũng nhiều cơ hội.' }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}を {話|はな}す ',
          answer: 'こと',
          after: 'は {難|むずか}しくないです。',
          distractors: ['もの', 'とき', 'が'],
          meaning: { vi: 'Nói tiếng Nhật thì không khó.' }
        },
        {
          before: '{毎|まい}{朝|あさ} {散|さん}{歩|ぽ}する ',
          answer: 'こと',
          after: 'は {体|からだ}に いいです。',
          distractors: ['もの', 'とき', 'が'],
          meaning: { vi: 'Đi dạo mỗi sáng thì tốt cho sức khỏe.' }
        }
      ],
      highlights: ['こと'],
      title: { vi: 'Hóa danh từ (〜こと)' },
      explanation: {
        vi: 'Thể thường + こと biến một cụm động từ thành danh từ, giống "việc ..." trong tiếng Việt, nên có thể gắn trợ từ và đứng ở chỗ của danh từ. Bạn đã gặp cách này ở 〜ことが できます và {趣|しゅ}{味|み}は 〜ことです (bài 18).'
      },

      examples: [
        {
          ja: 'グループで {働|はたら}く ことは {大|たい}{変|へん}ですが、チャンスも {多|おお}いです。',
          meaning: { vi: 'Làm việc theo nhóm vất vả, nhưng cũng có nhiều cơ hội.' }
        },
        {
          ja: '{毎|まい}{朝|あさ} {散|さん}{歩|ぽ}する ことは {体|からだ}に いいです。',
          meaning: { vi: 'Đi dạo mỗi sáng thì tốt cho sức khỏe.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson25-dream',
      title: { vi: 'Ước mơ của tôi' },
      titleJa: '{私|わたし}の {夢|ゆめ}',
      lines: [
        {
          ja: '{私|わたし}の {夢|ゆめ}は {日|に}{本|ほん}へ {留|りゅう}{学|がく}する ことです。',
          meaning: { vi: 'Ước mơ của tôi là đi du học Nhật Bản.' }
        },
        {
          ja: 'でも、{今|いま}は お{金|かね}が {足|た}りません。{毎|まい}{日|にち} {働|はたら}いても、まだ {足|た}りません。',
          meaning: {
            vi: 'Nhưng bây giờ tôi không đủ tiền. Dù ngày nào cũng làm việc, tôi vẫn chưa đủ.'
          }
        },
        {
          ja: 'もし 1{億|おく}{円|えん} あったら、すぐ {留|りゅう}{学|がく}したいです。{田|いな}{舎|か}に {大|おお}きい {家|いえ}も {買|か}いたいです。',
          meaning: {
            vi: 'Nếu có 100 triệu yên, tôi muốn đi du học ngay. Tôi cũng muốn mua một ngôi nhà lớn ở vùng quê. (に: nơi ngôi nhà nằm, không phải nơi đi mua)'
          }
        },
        {
          ja: 'いくら {時|じ}{間|かん}が かかっても、{頑|がん}{張|ば}ります。{日|に}{本|ほん}に {着|つ}いたら、{友|とも}{達|だち}を たくさん {作|つく}りたいです。',
          meaning: {
            vi: 'Dù mất bao nhiêu thời gian, tôi cũng sẽ cố gắng. Khi đến Nhật, tôi muốn kết bạn với thật nhiều người. (友達を 作ります: kết bạn)'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Ước mơ của người này là gì?' },
          ja: 'この {人|ひと}の {夢|ゆめ}は {何|なん}ですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Đi du học Nhật Bản' },
              ja: '{日|に}{本|ほん}へ {留|りゅう}{学|がく}する こと'
            },
            {
              id: 'b',
              label: { vi: 'Làm việc ở đại sứ quán' },
              ja: '{大|たい}{使|し}{館|かん}で {働|はたら}く こと'
            },
            {
              id: 'c',
              label: { vi: 'Chuyển công tác đến Osaka' },
              ja: '{大|おお}{阪|さか}へ {転|てん}{勤|きん}する こと'
            },
            {
              id: 'd',
              label: { vi: 'Làm việc ở quê' },
              ja: '{田|いな}{舎|か}で {働|はたら}く こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Vì sao bây giờ người này chưa đi du học?' },
          ja: 'どうして {今|いま} {留|りゅう}{学|がく}しませんか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Vì không đủ tiền' },
              ja: 'お{金|かね}が {足|た}りませんから'
            },
            {
              id: 'b',
              label: { vi: 'Vì không có thời gian' },
              ja: '{時|じ}{間|かん}が ありませんから'
            },
            {
              id: 'c',
              label: { vi: 'Vì không hiểu tiếng Nhật' },
              ja: '{日|に}{本|ほん}{語|ご}が わかりませんから'
            },
            {
              id: 'd',
              label: { vi: 'Vì không có bạn bè' },
              ja: '{友|とも}{達|だち}が いませんから'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Khi đến Nhật, người này muốn làm gì?' },
          ja: '{日|に}{本|ほん}に {着|つ}いたら、{何|なに}を したいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Kết bạn' },
              ja: '{友|とも}{達|だち}を {作|つく}りたいです'
            },
            {
              id: 'b',
              label: { vi: 'Mua nhà' },
              ja: '{家|いえ}を {買|か}いたいです'
            },
            {
              id: 'c',
              label: { vi: 'Về nước ngay' },
              ja: 'すぐ {帰|かえ}りたいです'
            },
            {
              id: 'd',
              label: { vi: 'Đi du lịch' },
              ja: '{旅|りょ}{行|こう}したいです'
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
      title: { vi: 'Cụm từ chia tay' },
      includeInQuiz: false,
      intro: { vi: 'Cụm từ thường dùng khi chia tay hoặc tiễn ai.' },
      items: [
        {
          word: 'さようなら',
          partOfSpeech: 'interjection',
          meaning: { vi: 'tạm biệt' }
        },
        {
          word: 'また {会|あ}いましょう',
          partOfSpeech: 'expression',
          meaning: { vi: 'Hẹn gặp lại.' }
        },
        {
          word: 'お{大|だい}{事|じ}に',
          partOfSpeech: 'expression',
          meaning: { vi: 'Giữ gìn sức khỏe (khi ai ốm)' }
        },
        {
          word: 'お{疲|つか}れ{様|さま}でした',
          partOfSpeech: 'expression',
          meaning: { vi: 'Cảm ơn vì đã vất vả.' }
        },
        {
          word: 'いってらっしゃい',
          partOfSpeech: 'expression',
          meaning: { vi: 'Đi cẩn thận nhé. (nói với người đi)' }
        },
        {
          word: 'いってきます',
          partOfSpeech: 'expression',
          meaning: { vi: 'Tôi đi đây. (khi rời nhà)' }
        },
        {
          word: 'ただいま',
          partOfSpeech: 'expression',
          meaning: { vi: 'Tôi về rồi.' }
        },
        {
          word: 'おかえりなさい',
          partOfSpeech: 'expression',
          meaning: { vi: 'Chào mừng về nhà.' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Cuộc đời một con người' },
      includeInQuiz: false,
      items: [
        {
          word: '{赤|あか}ちゃん',
          partOfSpeech: 'noun',
          meaning: { vi: 'em bé (0 tuổi)' }
        },
        {
          word: '{子|こ}ども',
          partOfSpeech: 'noun',
          meaning: { vi: 'trẻ con (khoảng 6 tuổi)' }
        },
        {
          word: '{青|せい}{年|ねん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thanh niên (khoảng 18 tuổi)' }
        },
        {
          word: '{中|ちゅう}{年|ねん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trung niên (khoảng 40 tuổi)' }
        },
        {
          word: '{老|ろう}{人|じん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'người già (khoảng 70 tuổi)' }
        },
        {
          word: '{生|う}まれます',
          partOfSpeech: 'verb',
          meaning: { vi: 'sinh ra' }
        },
        {
          word: '{保|ほ}{育|いく}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhà trẻ' }
        },
        {
          word: '{幼|よう}{稚|ち}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường mẫu giáo' }
        },
        {
          word: '{学|がっ}{校|こう}に {入|はい}ります',
          partOfSpeech: 'verb',
          meaning: { vi: 'vào trường, bắt đầu đi học' }
        },
        {
          word: '{小|しょう}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường tiểu học (6 năm)' }
        },
        {
          word: '{中|ちゅう}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường trung học cơ sở (3 năm)' }
        },
        {
          word: '{高|こう}{等|とう}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường trung học phổ thông (3 năm)' }
        },
        {
          word: '{大|だい}{学|がく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường đại học (4 năm)' }
        },
        {
          word: '{短|たん}{大|だい}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường cao đẳng (2 năm)' }
        },
        {
          word: '{専|せん}{門|もん}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trường dạy nghề (2 năm)' }
        },
        {
          word: '{大|だい}{学|がく}{院|いん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cao học, sau đại học (2-6 năm)' }
        },
        {
          word: '{学|がっ}{校|こう}を {出|で}ます',
          partOfSpeech: 'verb',
          meaning: { vi: 'tốt nghiệp, ra trường' }
        },
        {
          word: '{就|しゅう}{職|しょく}します',
          partOfSpeech: 'verb',
          meaning: { vi: 'đi làm, có việc làm' }
        },
        {
          word: '{結|けっ}{婚|こん}します',
          partOfSpeech: 'verb',
          meaning: { vi: 'kết hôn, lập gia đình' }
        },
        {
          word: '{離|り}{婚|こん}します',
          partOfSpeech: 'verb',
          meaning: { vi: 'ly hôn' }
        },
        {
          word: '{再|さい}{婚|こん}します',
          partOfSpeech: 'verb',
          meaning: { vi: 'tái hôn' }
        },
        {
          word: '{仕|し}{事|ごと}を やめます',
          partOfSpeech: 'verb',
          meaning: { vi: 'nghỉ hưu, thôi làm việc' }
        },
        {
          word: '{死|し}にます',
          partOfSpeech: 'verb',
          meaning: { vi: 'chết' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'ベトナム',
          partOfSpeech: 'noun',
          meaning: { vi: 'Việt Nam' }
        }
      ]
    }
  ]
};
