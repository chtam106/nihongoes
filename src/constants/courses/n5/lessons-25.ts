import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 25 (たら, ても, もし, いくら). */
export const n5Lesson25: Lesson = {
  id: 'lesson-25',
  number: 25,
  title: {
    en: 'Even if it rains, I will go',
    vi: 'Dù trời mưa tôi vẫn đi'
  },
  focus: {
    en: 'Express conditions with 〜たら, concessions with 〜ても, and emphasize hypotheticals with もし and いくら.',
    vi: 'Nói "nếu, khi" với 〜たら, "dù" với 〜ても, và nhấn mạnh thêm bằng もし và いくら.'
  },
  vocab: [
    {
      word: '{考|かんが}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to think, to consider', vi: 'suy nghĩ, cân nhắc (về việc gì)' }
    },
    {
      word: '{着|つ}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to arrive (駅に～: arrive at a station)',
        vi: 'đến nơi, tới nơi (駅に～: đến ga)'
      }
    },
    {
      word: '{留|りゅう}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to study abroad', vi: 'du học' }
    },
    {
      word: '{年|とし}を{取|と}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to grow older', vi: 'già đi, có thêm tuổi' }
    },
    {
      word: '{足|た}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to be enough, to be sufficient', vi: 'đủ, đủ dùng' }
    },
    {
      word: '{家|いえ}',
      partOfSpeech: 'noun',
      meaning: { en: 'house (the building)', vi: 'ngôi nhà (nơi để ở)' }
    },
    {
      word: '{田|いな}{舎|か}',
      partOfSpeech: 'noun',
      meaning: { en: "countryside, one's hometown", vi: 'vùng quê, nông thôn' }
    },
    {
      word: '{大|たい}{使|し}{館|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'embassy', vi: 'đại sứ quán' }
    },
    {
      word: 'グループ',
      partOfSpeech: 'noun',
      meaning: { en: 'group', vi: 'group - nhóm' }
    },
    {
      word: 'チャンス',
      partOfSpeech: 'noun',
      meaning: { en: 'chance, opportunity', vi: 'chance - cơ hội' }
    },
    {
      word: '{意|い}{味|み}',
      partOfSpeech: 'noun',
      meaning: { en: 'meaning', vi: 'nghĩa, ý nghĩa' }
    },
    {
      word: '{暇|ひま}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'free time (暇が あります: have free time)',
        vi: 'thời gian rảnh (暇が あります: có thời gian rảnh)'
      }
    },
    {
      word: '{億|おく}',
      partOfSpeech: 'noun',
      meaning: { en: '100 million', vi: 'trăm triệu (1億: một trăm triệu)' }
    },
    {
      word: 'もし～たら',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      meaning: { en: 'if (emphasizing a hypothetical)', vi: 'nếu (nhấn mạnh giả định)' }
    },
    {
      word: 'いくら～ても',
      partOfSpeech: 'expression',
      meaning: { en: 'however much, no matter how', vi: 'dù bao nhiêu, dù thế nào' }
    },
    {
      word: '{転|てん}{勤|きん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'job transfer (to another office)', vi: 'chuyển công tác' }
    },
    {
      word: '{転|てん}{勤|きん}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be transferred (to another office)',
        vi: 'chuyển công tác (theo lệnh công ty)'
      }
    },
    {
      word: '{事|こと}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'thing, matter (abstract; nominalizer in grammar)',
        vi: 'việc, chuyện (trừu tượng, cũng dùng để biến động từ thành danh từ)'
      }
    }
  ],
  phrases: [
    {
      word: 'もしもし',
      partOfSpeech: 'interjection',
      meaning: { en: 'hello (on the phone)', vi: 'A lô (khi nghe, gọi điện thoại)' }
    },
    {
      word: '{一|いっ}{杯|ぱい} {飲|の}みましょう。',
      partOfSpeech: 'expression',
      meaning: { en: 'Let us have a drink.', vi: 'Uống một ly nhé.' }
    },
    {
      word: 'いろいろ お{世|せ}{話|わ}になりました。',
      reading: 'いろいろ おせわに なりました。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Thank you for all your help.',
        vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều. (nói khi chia tay)'
      }
    },
    {
      word: '{頑|がん}{張|ば}ります。',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: { en: 'I will do my best.', vi: 'Tôi sẽ cố gắng.' }
    },
    {
      word: 'どうぞ お{元|げん}{気|き}で。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please take care. (farewell)', vi: 'Chúc anh/chị mạnh khỏe. (tạm biệt)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson25-transfer',
      title: { en: 'Job transfer', vi: 'Chuyển công tác' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'yamada', name: '山田', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{山|やま}{田|だ}さん、{来|らい}{月|げつ} {大|おお}{阪|さか}へ {転|てん}{勤|きん}します。',
          meaning: {
            en: "Mr. Yamada, I'm being transferred to Osaka next month.",
            vi: 'Anh Yamada, tháng sau tôi chuyển công tác đến Osaka.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{寂|さび}しく なりますね。もし {時|じ}{間|かん}が あったら、{今|こん}{晩|ばん} {一|いっ}{杯|ぱい} {飲|の}みましょう。',
          meaning: {
            en: "I see. We'll miss you. If you have time, let's have a drink tonight.",
            vi: 'Thế à. Sẽ buồn lắm đây. Nếu có thời gian thì tối nay mình uống một ly nhé.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{仕|し}{事|ごと}が {終|お}わったら、すぐ {行|い}きます。',
          meaning: {
            en: "Sounds good. I'll come as soon as work is over.",
            vi: 'Hay đấy. Xong việc là tôi đi ngay.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{大|おお}{阪|さか}へ {行|い}っても、{頑|がん}{張|ば}って ください。',
          meaning: {
            en: 'Do your best in Osaka too.',
            vi: 'Dù chuyển đến Osaka, anh vẫn cố gắng nhé.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとう ございます。{頑|がん}{張|ば}ります。',
          meaning: { en: 'Thank you. I will do my best.', vi: 'Cảm ơn anh. Tôi sẽ cố gắng.' }
        }
      ]
    },
    {
      id: 'conv-lesson25-farewell',
      title: { en: 'Saying goodbye', vi: 'Chia tay' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{佐|さ}{藤|とう}さん、いろいろ お{世|せ}{話|わ}に なりました。',
          meaning: {
            en: 'Ms. Sato, thank you for all your help.',
            vi: 'Chị Sato, cảm ơn chị đã giúp đỡ tôi rất nhiều.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'こちらこそ。{大|おお}{阪|さか}に {着|つ}いたら、{電|でん}{話|わ}して ください。',
          meaning: {
            en: 'Thank you too. Please call me when you get to Osaka.',
            vi: 'Chính tôi mới phải cảm ơn anh. Đến Osaka thì gọi điện cho tôi nhé.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{暇|ひま}だったら、{大|おお}{阪|さか}へ {遊|あそ}びに {来|き}て ください。',
          meaning: {
            en: "I will. If you're free, please come and visit me in Osaka.",
            vi: 'Vâng. Nếu rảnh thì chị đến Osaka chơi nhé.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、もちろん。どうぞ お{元|げん}{気|き}で。',
          meaning: {
            en: 'Yes, of course. Please take care.',
            vi: 'Vâng, tất nhiên rồi. Chúc anh mạnh khỏe.'
          }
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
          meaning: {
            en: 'Please call me when you get to the station. (once that happens, then act)',
            vi: 'Đến ga thì gọi điện cho tôi nhé. (sau khi việc đó xảy ra thì làm)'
          }
        },
        {
          ja: '{雨|あめ}が {降|ふ}ったら、{行|い}きません。',
          meaning: {
            en: "If it rains, I won't go. (it may not happen)",
            vi: 'Nếu trời mưa thì tôi không đi. (điều có thể không xảy ra)'
          }
        },
        {
          ja: '{天|てん}{気|き}が よかったら、{山|やま}に {登|のぼ}ります。',
          meaning: {
            en: 'If the weather is good, I will climb a mountain.',
            vi: 'Nếu trời đẹp thì tôi sẽ leo núi.'
          }
        },
        {
          ja: '{休|やす}みだったら、{映|えい}{画|が}を {見|み}に {行|い}きます。',
          meaning: {
            en: "If it's a day off, I'll go to see a film.",
            vi: 'Nếu là ngày nghỉ thì tôi đi xem phim.'
          }
        }
      ],
      clozes: [
        {
          before: '{田|いな}{舎|か}に ',
          answer: '{帰|かえ}ったら',
          after: '、おじいちゃんに {会|あ}います。',
          distractors: ['{帰|かえ}りたら', '{帰|かえ}っても', '{帰|かえ}ったり'],
          meaning: {
            en: "When I go back to the countryside, I'll see my grandpa.",
            vi: 'Khi về quê, tôi sẽ gặp ông.'
          }
        },
        {
          before: '{仕|し}{事|ごと}が ',
          answer: '{終|お}わったら',
          after: '、すぐ {帰|かえ}ります。',
          distractors: ['{終|お}わりたら', '{終|お}わっても', '{終|お}わったり'],
          meaning: { en: "As soon as work is over, I'll go home.", vi: 'Xong việc là tôi về ngay.' }
        },
        {
          before: '',
          answer: '{暇|ひま}だったら',
          after: '、{一|いっ}{緒|しょ}に {買|か}い{物|もの}に {行|い}きましょう。',
          distractors: ['{暇|ひま}かったら', '{暇|ひま}なたら', '{暇|ひま}でも'],
          meaning: {
            en: "If you're free, let's go shopping together.",
            vi: 'Nếu rảnh thì cùng đi mua sắm nhé.'
          }
        }
      ],
      highlights: ['たら'],
      title: { en: 'If / when (V-たら)', vi: 'Nếu / khi (V-たら)' },
      explanation: {
        en: 'A たら、B: if (or once) A happens, then B. A always comes before B. When A may not happen, たら means "if"; when A is sure to happen, it means "when, after A" (10{時|じ}に なったら). Unlike と in Lesson 23, the part after たら can be a plan, a wish, an invitation or a request.\n- Verbs: the た form + ら ({着|つ}いた → {着|つ}いたら).\n- Verbs in the ない form: drop い, add かったら ({来|こ}ない → {来|こ}なかったら).\n- い-adjectives: drop い, add かったら ({高|たか}い → {高|たか}かったら). いい becomes よかったら.\n- な-adjectives and nouns: add だったら ({暇|ひま} → {暇|ひま}だったら, {雨|あめ} → {雨|あめ}だったら).',
        vi: 'A たら、B: nếu (hoặc khi) A xảy ra thì B. A luôn xảy ra trước B. Khi A có thể không xảy ra thì たら nghĩa là "nếu", khi A chắc chắn xảy ra thì nghĩa là "khi, sau khi A" (10{時|じ}に なったら). Khác với と ở bài 23, vế sau たら có thể là ý định, mong muốn, lời rủ hay lời nhờ.\n- Động từ: thể た + ら ({着|つ}いた → {着|つ}いたら).\n- Động từ thể ない: bỏ い, thêm かったら ({来|こ}ない → {来|こ}なかったら).\n- Tính từ い: bỏ い, thêm かったら ({高|たか}い → {高|たか}かったら). Riêng いい đổi thành よかったら (đã gặp ở bài 20).\n- Tính từ な và danh từ: thêm だったら ({暇|ひま} → {暇|ひま}だったら, {雨|あめ} → {雨|あめ}だったら).'
      },

      examples: [
        {
          ja: 'チャンスが あったら、{留|りゅう}{学|がく}したいです。',
          meaning: {
            en: 'If I get a chance, I want to study abroad.',
            vi: 'Nếu có cơ hội, tôi muốn du học.'
          }
        },
        {
          ja: '{田|いな}{舎|か}へ {帰|かえ}ったら、おじいちゃんに {会|あ}います。',
          meaning: {
            en: 'When I return to the countryside, I will see Grandpa.',
            vi: 'Khi về quê, tôi sẽ gặp ông.'
          }
        },
        {
          ja: '{安|やす}かったら、{買|か}います。',
          meaning: {
            en: "If it's cheap, I'll buy it.",
            vi: 'Nếu rẻ thì tôi mua.'
          }
        },
        {
          ja: '{仕|し}{事|ごと}が {終|お}わったら、すぐ {帰|かえ}ります。',
          meaning: {
            en: "When work is over, I'll go straight home.",
            vi: 'Xong việc là tôi về nhà ngay.'
          }
        },
        {
          ja: '{暇|ひま}だったら、{一|いっ}{緒|しょ}に {買|か}い{物|もの}に {行|い}きましょう。',
          meaning: {
            en: "If you're free, let's go shopping together.",
            vi: 'Nếu rảnh thì mình cùng đi mua sắm nhé.'
          }
        }
      ]
    },
    {
      pattern: 'V-ても',
      flashcardSentences: [
        {
          ja: '{雨|あめ}が {降|ふ}っても、{行|い}きます。',
          meaning: { en: "I'll go even if it rains.", vi: 'Dù trời mưa tôi cũng đi.' }
        },
        {
          ja: '{安|やす}くても、{買|か}いません。',
          meaning: { en: "Even if it's cheap, I won't buy it.", vi: 'Dù rẻ tôi cũng không mua.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}でも、{働|はたら}きます。',
          meaning: { en: 'I work even on Sundays.', vi: 'Dù là Chủ nhật tôi cũng làm việc.' }
        },
        {
          ja: '{説|せつ}{明|めい}しなくても、わかります。',
          meaning: {
            en: "Even if you don't explain, I understand.",
            vi: 'Dù anh không giải thích, tôi cũng hiểu.'
          }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}が ',
          answer: '{降|ふ}っても',
          after: '、{試|し}{合|あい}は あります。',
          distractors: ['{降|ふ}ったら', '{降|ふ}りても', '{降|ふ}っては'],
          meaning: {
            en: 'Even if it rains, the match will be held.',
            vi: 'Dù trời mưa, trận đấu vẫn diễn ra.'
          }
        },
        {
          before: '{毎|まい}{日|にち} {練|れん}{習|しゅう}し',
          answer: 'ても',
          after: '、まだ {上|じょう}{手|ず}じゃ ありません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: {
            en: "Even though I practice every day, I'm still not good.",
            vi: 'Dù ngày nào cũng luyện tập, tôi vẫn chưa giỏi.'
          }
        },
        {
          before: 'この {本|ほん}は ',
          answer: '{高|たか}くても',
          after: '、{買|か}いたいです。',
          distractors: ['{高|たか}いても', '{高|たか}かったら', '{高|たか}でも'],
          meaning: {
            en: 'Even if this book is expensive, I want to buy it.',
            vi: 'Cuốn sách này dù đắt tôi vẫn muốn mua.'
          }
        }
      ],
      highlights: ['ても'],
      title: { en: 'Even if (V-ても)', vi: 'Dù / dù cho (V-ても)' },
      explanation: {
        en: 'A ても、B: even if A, B. B is not what you would expect from A, or A does not change B. It is the opposite of たら: たら says B follows from A, ても says B happens anyway.\n- Verbs: the て form + も ({考|かんが}えて → {考|かんが}えても).\n- Verbs in the ない form: drop い, add くても ({行|い}かない → {行|い}かなくても).\n- い-adjectives: drop い, add くても ({高|たか}い → {高|たか}くても). いい becomes よくても.\n- な-adjectives and nouns: add でも ({暇|ひま} → {暇|ひま}でも, {雨|あめ} → {雨|あめ}でも).',
        vi: 'A ても、B: dù A thì vẫn B. B không phải kết quả thường thấy của A, hoặc A không làm B thay đổi. Ngược với たら: たら nói A dẫn đến B, còn ても nói dù có A thì B vẫn xảy ra.\n- Động từ: thể て + も ({考|かんが}えて → {考|かんが}えても).\n- Động từ thể ない: bỏ い, thêm くても ({行|い}かない → {行|い}かなくても).\n- Tính từ い: bỏ い, thêm くても ({高|たか}い → {高|たか}くても). Riêng いい đổi thành よくても.\n- Tính từ な và danh từ: thêm でも ({暇|ひま} → {暇|ひま}でも, {雨|あめ} → {雨|あめ}でも).'
      },

      examples: [
        {
          ja: '{薬|くすり}を {飲|の}んでも、{元|げん}{気|き}に なりません。',
          meaning: {
            en: "Even though I take medicine, I don't get better.",
            vi: 'Dù uống thuốc, tôi vẫn không khỏe lại.'
          }
        },
        {
          ja: 'この カメラは {高|たか}くても、{買|か}いたいです。',
          meaning: {
            en: 'Even if this camera is expensive, I want to buy it.',
            vi: 'Cái máy ảnh này dù đắt tôi vẫn muốn mua.'
          }
        },
        {
          ja: '{暇|ひま}でも、テレビを {見|み}ません。',
          meaning: {
            en: "Even when I'm free, I don't watch TV.",
            vi: 'Dù rảnh tôi cũng không xem ti vi.'
          }
        },
        {
          ja: '{雨|あめ}が {降|ふ}っても、{試|し}{合|あい}は あります。',
          meaning: {
            en: 'Even if it rains, the game will be held.',
            vi: 'Dù trời mưa, trận đấu vẫn diễn ra.'
          }
        }
      ]
    },
    {
      pattern: 'もし ～ たら',
      flashcardSentences: [
        {
          ja: 'もし お{金|かね}が あったら、{家|いえ}を {買|か}いたいです。',
          meaning: {
            en: "If I had money, I'd like to buy a house. (hypothetical)",
            vi: 'Nếu có tiền, tôi muốn mua nhà. (giả định, điều chưa chắc xảy ra)'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'もし',
          after: ' {時|じ}{間|かん}が あったら、{旅|りょ}{行|こう}したいです。',
          distractors: ['いくら', 'たぶん', 'きっと'],
          meaning: {
            en: 'If I had time, I would like to travel.',
            vi: 'Nếu có thời gian, tôi muốn đi du lịch.'
          }
        },
        {
          before: 'もし チャンスが ',
          answer: 'あったら',
          after: '、{留|りゅう}{学|がく}したいです。',
          distractors: ['あっても', 'あると', 'あったり'],
          meaning: {
            en: 'If I get the chance, I want to study abroad.',
            vi: 'Nếu có cơ hội, tôi muốn đi du học.'
          }
        },
        {
          before: 'もし {雨|あめ}が ',
          answer: '{降|ふ}ったら',
          after: '、どこも {行|い}きません。',
          distractors: ['{降|ふ}っても', '{降|ふ}りたら', '{降|ふ}ったり'],
          meaning: {
            en: "If it rains, I won't go anywhere.",
            vi: 'Nếu trời mưa thì tôi không đi đâu cả.'
          }
        }
      ],
      highlights: ['もし', 'たら'],
      title: {
        en: 'Emphasizing a hypothetical (もし〜たら)',
        vi: 'Nhấn mạnh giả định (もし〜たら)'
      },
      explanation: {
        en: 'もし goes at the start of a 〜たら clause and signals early that what follows is only a supposition, like "if, by any chance". The meaning of たら does not change; もし just makes the "if" clear. Do not use もし when A is sure to happen (not もし 10{時|じ}に なったら).',
        vi: 'もし đứng đầu vế 〜たら để báo trước rằng đây chỉ là giả định, giống "nếu như", "giả sử". Nghĩa của たら không đổi, もし chỉ làm rõ ý "nếu". Không dùng もし khi A chắc chắn sẽ xảy ra (không nói もし 10{時|じ}に なったら).'
      },

      examples: [
        {
          ja: 'もし {時|じ}{間|かん}が あったら、{旅|りょ}{行|こう}したいです。',
          meaning: {
            en: 'If I had time, I would like to travel.',
            vi: 'Nếu có thời gian, tôi muốn đi du lịch.'
          }
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      flashcardSentences: [
        {
          ja: 'いくら {考|かんが}えても、わかりません。',
          meaning: {
            en: "No matter how much I think about it, I don't understand.",
            vi: 'Dù nghĩ thế nào tôi cũng không hiểu.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'いくら',
          after: ' {年|とし}を {取|と}っても、{働|はたら}きたいです。',
          distractors: ['もし', 'たぶん', 'なかなか'],
          meaning: {
            en: 'No matter how old I get, I want to work.',
            vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.'
          }
        },
        {
          before: 'いくら {考|かんが}え',
          answer: 'ても',
          after: '、わかりません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: {
            en: "No matter how much I think, I don't understand.",
            vi: 'Dù nghĩ bao nhiêu tôi cũng không hiểu.'
          }
        },
        {
          before: 'いくら {電|でん}{話|わ}を ',
          answer: 'かけても',
          after: '、だれも {出|で}ません。',
          distractors: ['かけたら', 'かけて', 'かけては'],
          meaning: {
            en: 'No matter how many times I call, nobody answers.',
            vi: 'Dù gọi điện bao nhiêu lần cũng không ai nghe máy.'
          }
        }
      ],
      highlights: ['いくら', 'ても'],
      title: { en: 'No matter how much (いくら〜ても)', vi: 'Dù bao nhiêu (いくら〜ても)' },
      explanation: {
        en: 'いくら goes at the start of a 〜ても clause for emphasis: however much you do it, or however far it goes, the result stays the same.\n- With a verb: "no matter how much, however many times" (いくら {考|かんが}えても).\n- With an adjective: "no matter how ..." (いくら {高|たか}くても).\nThis いくら is not the question "how much is it?".',
        vi: 'いくら đứng đầu vế 〜ても để nhấn mạnh: dù làm bao nhiêu, dù đến mức nào thì kết quả vẫn vậy.\n- Với động từ: "dù ... bao nhiêu", "dù ... đến đâu" (いくら {考|かんが}えても).\n- Với tính từ: "dù ... đến đâu" (いくら {高|たか}くても).\nいくら ở đây không phải là câu hỏi "bao nhiêu tiền".'
      },
      examples: [
        {
          ja: 'いくら {練|れん}{習|しゅう}しても、{上|じょう}{手|ず}に なりません。',
          meaning: {
            en: "No matter how much I practice, I don't get better.",
            vi: 'Dù luyện tập bao nhiêu, tôi vẫn không giỏi lên.'
          }
        },
        {
          ja: 'いくら {高|たか}くても、この カメラが ほしいです。',
          meaning: {
            en: 'No matter how expensive it is, I want this camera.',
            vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.'
          }
        },
        {
          ja: 'いくら {年|とし}を {取|と}っても、{働|はたら}きたいです。',
          meaning: {
            en: 'No matter how old I get, I want to work.',
            vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.'
          }
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が {来|き}たら、{一|いっ}{緒|しょ}に {晩|ばん}ごはんを {食|た}べます。',
          meaning: {
            en: 'When my friend comes, we will have dinner together.',
            vi: 'Khi bạn tôi đến, chúng tôi sẽ cùng ăn tối.'
          }
        }
      ],
      clozes: [
        {
          before: 'バス',
          answer: 'が',
          after: ' {来|こ}なかったら、タクシーで {行|い}きます。',
          distractors: ['は', 'を', 'で'],
          meaning: {
            en: "If the bus doesn't come, I'll take a taxi.",
            vi: 'Nếu xe buýt không đến, tôi sẽ đi taxi.'
          }
        },
        {
          before: '{雨|あめ}',
          answer: 'が',
          after: ' {降|ふ}っても、{子|こ}どもは {外|そと}で {遊|あそ}びます。',
          distractors: ['は', 'を', 'に'],
          meaning: {
            en: 'Even if it rains, the children play outside.',
            vi: 'Dù trời mưa, bọn trẻ vẫn chơi ở ngoài.'
          }
        },
        {
          before: '{友|とも}{達|だち}',
          answer: 'が',
          after: ' {来|き}たら、{一|いっ}{緒|しょ}に {食|しょく}{事|じ}します。',
          distractors: ['は', 'を', 'に'],
          meaning: {
            en: 'When my friend comes, we will eat together.',
            vi: 'Khi bạn tôi đến, chúng tôi sẽ cùng ăn cơm.'
          }
        }
      ],
      highlights: ['が'],
      title: { en: 'が in subordinate clauses', vi: 'が trong vế ～たら, ～ても, ～とき' },
      explanation: {
        en: 'When the ～たら, ～ても or ～とき clause has its own subject, different from that of the main clause, that subject takes が, not は. The main clause keeps は as usual.\nWhen one person does both things, that person is the topic of the whole sentence and still takes は: {私|わたし}は {駅|えき}に {着|つ}いたら、{電|でん}{話|わ}します (I arrive at the station, and I make the call too).',
        vi: 'Khi vế ～たら, ～ても, ～とき có chủ ngữ riêng, khác với chủ ngữ của vế chính, thì chủ ngữ riêng đó dùng が, không dùng は. Vế chính vẫn dùng は như bình thường.\nCòn khi một người làm cả hai việc thì người đó là chủ đề của cả câu và vẫn dùng は: {私|わたし}は {駅|えき}に {着|つ}いたら、{電|でん}{話|わ}します (tôi đến ga, và cũng chính tôi gọi điện).'
      },
      examples: [
        {
          ja: 'バスが {来|こ}なかったら、タクシーで {行|い}きます。',
          meaning: {
            en: "If the bus doesn't come, I'll go by taxi.",
            vi: 'Nếu xe buýt không đến thì tôi đi bằng taxi.'
          }
        },
        {
          ja: '{雨|あめ}が {降|ふ}っても、{子|こ}どもは {外|そと}で {遊|あそ}びます。',
          meaning: {
            en: 'Even if it rains, the children play outside.',
            vi: 'Dù trời mưa, bọn trẻ vẫn chơi ở ngoài.'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち} {練|れん}{習|しゅう}する ことは {大|たい}{切|せつ}です。',
          meaning: {
            en: 'Practising every day is important.',
            vi: 'Luyện tập mỗi ngày là điều quan trọng.'
          }
        }
      ],
      clozes: [
        {
          before: 'グループで {働|はたら}く ',
          answer: 'こと',
          after: 'は {大|たい}{変|へん}ですが、チャンスも {多|おお}いです。',
          distractors: ['もの', 'とき', 'が'],
          meaning: {
            en: 'Working in a group is hard, but there are many chances.',
            vi: 'Làm việc theo nhóm thì vất vả nhưng cũng nhiều cơ hội.'
          }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}を {話|はな}す ',
          answer: 'こと',
          after: 'は {難|むずか}しくないです。',
          distractors: ['もの', 'とき', 'が'],
          meaning: {
            en: 'Speaking Japanese is not difficult.',
            vi: 'Nói tiếng Nhật thì không khó.'
          }
        },
        {
          before: '{毎|まい}{朝|あさ} {散|さん}{歩|ぽ}する ',
          answer: 'こと',
          after: 'は {体|からだ}に いいです。',
          distractors: ['もの', 'とき', 'が'],
          meaning: {
            en: 'Taking a walk every morning is good for your health.',
            vi: 'Đi dạo mỗi sáng thì tốt cho sức khỏe.'
          }
        }
      ],
      highlights: ['こと'],
      title: { en: 'Nominalizer (〜こと)', vi: 'Hóa danh từ (〜こと)' },
      explanation: {
        en: 'Plain form + こと turns a verb phrase into a noun, like "-ing" in English, so it can take particles and stand where a noun goes. You have already met it in 〜ことが できます and {趣|しゅ}{味|み}は 〜ことです (Lesson 18).',
        vi: 'Thể thường + こと biến một cụm động từ thành danh từ, giống "việc ..." trong tiếng Việt, nên có thể gắn trợ từ và đứng ở chỗ của danh từ. Bạn đã gặp cách này ở 〜ことが できます và {趣|しゅ}{味|み}は 〜ことです (bài 18).'
      },

      examples: [
        {
          ja: 'グループで {働|はたら}く ことは {大|たい}{変|へん}ですが、チャンスも {多|おお}いです。',
          meaning: {
            en: 'Working in a group is hard, but there are many chances too.',
            vi: 'Làm việc theo nhóm vất vả, nhưng cũng có nhiều cơ hội.'
          }
        },
        {
          ja: '{毎|まい}{朝|あさ} {散|さん}{歩|ぽ}する ことは {体|からだ}に いいです。',
          meaning: {
            en: 'Taking a walk every morning is good for your health.',
            vi: 'Đi dạo mỗi sáng thì tốt cho sức khỏe.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson25-dream',
      title: { en: 'My dream', vi: 'Ước mơ của tôi' },
      titleJa: '{私|わたし}の {夢|ゆめ}',
      lines: [
        {
          ja: '{私|わたし}の {夢|ゆめ}は {日|に}{本|ほん}へ {留|りゅう}{学|がく}する ことです。',
          meaning: {
            en: 'My dream is to study in Japan.',
            vi: 'Ước mơ của tôi là đi du học Nhật Bản.'
          }
        },
        {
          ja: 'でも、{今|いま}は お{金|かね}が {足|た}りません。{毎|まい}{日|にち} {働|はたら}いても、まだ {足|た}りません。',
          meaning: {
            en: "But right now I don't have enough money. Even though I work every day, it is still not enough.",
            vi: 'Nhưng bây giờ tôi không đủ tiền. Dù ngày nào cũng làm việc, tôi vẫn chưa đủ.'
          }
        },
        {
          ja: 'もし 1{億|おく}{円|えん} あったら、すぐ {留|りゅう}{学|がく}したいです。{田|いな}{舎|か}に {大|おお}きい {家|いえ}も {買|か}いたいです。',
          meaning: {
            en: 'If I had 100 million yen, I would go right away. I would also like to buy a big house in the countryside.',
            vi: 'Nếu có 100 triệu yên, tôi muốn đi du học ngay. Tôi cũng muốn mua một ngôi nhà lớn ở vùng quê. (に: nơi ngôi nhà nằm, không phải nơi đi mua)'
          }
        },
        {
          ja: 'いくら {時|じ}{間|かん}が かかっても、{頑|がん}{張|ば}ります。{日|に}{本|ほん}に {着|つ}いたら、{友|とも}{達|だち}を たくさん {作|つく}りたいです。',
          meaning: {
            en: 'No matter how long it takes, I will do my best. When I get to Japan, I want to make a lot of friends.',
            vi: 'Dù mất bao nhiêu thời gian, tôi cũng sẽ cố gắng. Khi đến Nhật, tôi muốn kết bạn với thật nhiều người. (友達を 作ります: kết bạn)'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: "What is this person's dream?", vi: 'Ước mơ của người này là gì?' },
          ja: 'この {人|ひと}の {夢|ゆめ}は {何|なん}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'To study in Japan', vi: 'Đi du học Nhật Bản' },
              ja: '{日|に}{本|ほん}へ {留|りゅう}{学|がく}する こと'
            },
            {
              id: 'b',
              label: { en: 'To work at the embassy', vi: 'Làm việc ở đại sứ quán' },
              ja: '{大|たい}{使|し}{館|かん}で {働|はたら}く こと'
            },
            {
              id: 'c',
              label: { en: 'To be transferred to Osaka', vi: 'Chuyển công tác đến Osaka' },
              ja: '{大|おお}{阪|さか}へ {転|てん}{勤|きん}する こと'
            },
            {
              id: 'd',
              label: { en: 'To work in the countryside', vi: 'Làm việc ở quê' },
              ja: '{田|いな}{舎|か}で {働|はたら}く こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: "Why doesn't this person go now?",
            vi: 'Vì sao bây giờ người này chưa đi du học?'
          },
          ja: 'どうして {今|いま} {留|りゅう}{学|がく}しませんか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Because there is not enough money', vi: 'Vì không đủ tiền' },
              ja: 'お{金|かね}が {足|た}りませんから'
            },
            {
              id: 'b',
              label: { en: 'Because there is no time', vi: 'Vì không có thời gian' },
              ja: '{時|じ}{間|かん}が ありませんから'
            },
            {
              id: 'c',
              label: {
                en: "Because they don't understand Japanese",
                vi: 'Vì không hiểu tiếng Nhật'
              },
              ja: '{日|に}{本|ほん}{語|ご}が わかりませんから'
            },
            {
              id: 'd',
              label: { en: 'Because they have no friends', vi: 'Vì không có bạn bè' },
              ja: '{友|とも}{達|だち}が いませんから'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What does this person want to do after arriving in Japan?',
            vi: 'Khi đến Nhật, người này muốn làm gì?'
          },
          ja: '{日|に}{本|ほん}に {着|つ}いたら、{何|なに}を したいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Make friends', vi: 'Kết bạn' },
              ja: '{友|とも}{達|だち}を {作|つく}りたいです'
            },
            {
              id: 'b',
              label: { en: 'Buy a house', vi: 'Mua nhà' },
              ja: '{家|いえ}を {買|か}いたいです'
            },
            {
              id: 'c',
              label: { en: 'Go home right away', vi: 'Về nước ngay' },
              ja: 'すぐ {帰|かえ}りたいです'
            },
            {
              id: 'd',
              label: { en: 'Travel', vi: 'Đi du lịch' },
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
      title: { en: 'Farewell expressions', vi: 'Cụm từ chia tay' },
      includeInQuiz: false,
      intro: {
        en: 'Common phrases when parting or seeing someone off.',
        vi: 'Cụm từ thường dùng khi chia tay hoặc tiễn ai.'
      },
      items: [
        {
          word: 'さようなら',
          partOfSpeech: 'interjection',
          meaning: { en: 'goodbye', vi: 'tạm biệt' }
        },
        {
          word: 'また {会|あ}いましょう',
          partOfSpeech: 'expression',
          meaning: { en: 'Let us meet again.', vi: 'Hẹn gặp lại.' }
        },
        {
          word: 'お{大|だい}{事|じ}に',
          partOfSpeech: 'expression',
          meaning: { en: 'Take care (when someone is ill)', vi: 'Giữ gìn sức khỏe (khi ai ốm)' }
        },
        {
          word: 'お{疲|つか}れ{様|さま}でした',
          partOfSpeech: 'expression',
          meaning: { en: 'Thank you for your hard work.', vi: 'Cảm ơn vì đã vất vả.' }
        },
        {
          word: 'いってらっしゃい',
          partOfSpeech: 'expression',
          meaning: {
            en: 'Have a good trip. (said to someone leaving)',
            vi: 'Đi cẩn thận nhé. (nói với người đi)'
          }
        },
        {
          word: 'いってきます',
          partOfSpeech: 'expression',
          meaning: { en: 'I am off. (said when leaving home)', vi: 'Tôi đi đây. (khi rời nhà)' }
        },
        {
          word: 'ただいま',
          partOfSpeech: 'expression',
          meaning: { en: 'I am home.', vi: 'Tôi về rồi.' }
        },
        {
          word: 'おかえりなさい',
          partOfSpeech: 'expression',
          meaning: { en: 'Welcome home.', vi: 'Chào mừng về nhà.' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: "A person's life", vi: 'Cuộc đời một con người' },
      includeInQuiz: false,
      items: [
        {
          word: '{赤|あか}ちゃん',
          partOfSpeech: 'noun',
          meaning: { en: 'baby (0 years)', vi: 'em bé (0 tuổi)' }
        },
        {
          word: '{子|こ}ども',
          partOfSpeech: 'noun',
          meaning: { en: 'child (around 6)', vi: 'trẻ con (khoảng 6 tuổi)' }
        },
        {
          word: '{青|せい}{年|ねん}',
          partOfSpeech: 'noun',
          meaning: { en: 'young adult (around 18)', vi: 'thanh niên (khoảng 18 tuổi)' }
        },
        {
          word: '{中|ちゅう}{年|ねん}',
          partOfSpeech: 'noun',
          meaning: { en: 'middle age (around 40)', vi: 'trung niên (khoảng 40 tuổi)' }
        },
        {
          word: '{老|ろう}{人|じん}',
          partOfSpeech: 'noun',
          meaning: { en: 'elderly person (around 70)', vi: 'người già (khoảng 70 tuổi)' }
        },
        {
          word: '{生|う}まれます',
          partOfSpeech: 'verb',
          meaning: { en: 'to be born', vi: 'sinh ra' }
        },
        {
          word: '{保|ほ}{育|いく}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { en: 'nursery, day care', vi: 'nhà trẻ' }
        },
        {
          word: '{幼|よう}{稚|ち}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { en: 'kindergarten', vi: 'trường mẫu giáo' }
        },
        {
          word: '{学|がっ}{校|こう}に {入|はい}ります',
          partOfSpeech: 'verb',
          meaning: { en: 'to start school', vi: 'vào trường, bắt đầu đi học' }
        },
        {
          word: '{小|しょう}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { en: 'elementary school (6 years)', vi: 'trường tiểu học (6 năm)' }
        },
        {
          word: '{中|ちゅう}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { en: 'junior high school (3 years)', vi: 'trường trung học cơ sở (3 năm)' }
        },
        {
          word: '{高|こう}{等|とう}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { en: 'senior high school (3 years)', vi: 'trường trung học phổ thông (3 năm)' }
        },
        {
          word: '{大|だい}{学|がく}',
          partOfSpeech: 'noun',
          meaning: { en: 'university (4 years)', vi: 'trường đại học (4 năm)' }
        },
        {
          word: '{短|たん}{大|だい}',
          partOfSpeech: 'noun',
          meaning: { en: 'junior college (2 years)', vi: 'trường cao đẳng (2 năm)' }
        },
        {
          word: '{専|せん}{門|もん}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: { en: 'vocational school (2 years)', vi: 'trường dạy nghề (2 năm)' }
        },
        {
          word: '{大|だい}{学|がく}{院|いん}',
          partOfSpeech: 'noun',
          meaning: { en: 'graduate school (2-6 years)', vi: 'cao học, sau đại học (2-6 năm)' }
        },
        {
          word: '{学|がっ}{校|こう}を {出|で}ます',
          partOfSpeech: 'verb',
          meaning: { en: 'to graduate', vi: 'tốt nghiệp, ra trường' }
        },
        {
          word: '{就|しゅう}{職|しょく}します',
          partOfSpeech: 'verb',
          meaning: { en: 'to get a job', vi: 'đi làm, có việc làm' }
        },
        {
          word: '{結|けっ}{婚|こん}します',
          partOfSpeech: 'verb',
          meaning: { en: 'to get married', vi: 'kết hôn, lập gia đình' }
        },
        {
          word: '{離|り}{婚|こん}します',
          partOfSpeech: 'verb',
          meaning: { en: 'to get divorced', vi: 'ly hôn' }
        },
        {
          word: '{再|さい}{婚|こん}します',
          partOfSpeech: 'verb',
          meaning: { en: 'to remarry', vi: 'tái hôn' }
        },
        {
          word: '{仕|し}{事|ごと}を やめます',
          partOfSpeech: 'verb',
          meaning: { en: 'to retire, to quit working', vi: 'nghỉ hưu, thôi làm việc' }
        },
        {
          word: '{死|し}にます',
          partOfSpeech: 'verb',
          meaning: { en: 'to die', vi: 'chết' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'ベトナム',
          partOfSpeech: 'noun',
          meaning: { en: 'Vietnam', vi: 'Việt Nam' }
        }
      ]
    }
  ]
};
