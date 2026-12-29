import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 25 (たら, ても, もし, いくら). */
export const n5Lesson25: Lesson<Bilingual> = {
  id: 'lesson-25',
  number: 25,
  title: {
    vi: 'Dù trời mưa tôi vẫn đi',
    en: "I'll go even if it rains"
  },
  focus: {
    vi: 'Nói "nếu, khi" với 〜たら, "dù" với 〜ても, và nhấn mạnh thêm bằng もし và いくら.',
    en: 'Say "if" and "when" with 〜たら and "even if" with 〜ても, and add emphasis with もし and いくら.'
  },
  vocab: [
    {
      word: '{考|かんが}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'suy nghĩ, cân nhắc (về việc gì)',
        en: 'to think about, to consider'
      }
    },
    {
      word: '{着|つ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đến nơi, tới nơi (駅に～: đến ga)',
        en: 'to arrive (駅に～: arrive at the station)'
      }
    },
    {
      word: '{年|とし}を{取|と}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'già đi, thêm tuổi',
        en: 'to grow old, to get older'
      }
    },
    {
      word: '{家|いえ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngôi nhà (căn nhà để ở, như trong: xây nhà, mua nhà, ...)',
        en: 'house (the building you live in, as in: build a house, buy a house, ...)'
      }
    },
    {
      word: '{田舎|いなか}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vùng quê, nông thôn; quê nhà (田舎へ帰ります: về quê)',
        en: "the countryside, a rural area; one's hometown (田舎へ帰ります: go back to one's hometown)"
      }
    },
    {
      word: '{大|たい}{使|し}{館|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đại sứ quán',
        en: 'embassy'
      }
    },
    {
      word: 'グループ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'group - nhóm',
        en: 'group'
      }
    },
    {
      word: 'チャンス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chance - cơ hội',
        en: 'chance, opportunity'
      }
    },
    {
      word: '{意|い}{味|み}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nghĩa, ý nghĩa',
        en: 'meaning'
      }
    },
    {
      word: '{暇|ひま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thời gian rảnh (暇が あります: có thời gian rảnh)',
        en: 'free time (暇が あります: have free time)'
      }
    },
    {
      word: '{億|おく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trăm triệu (１億: một trăm triệu)',
        en: 'hundred million (１億: one hundred million)'
      }
    },
    {
      word: 'もし～たら',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: 'nếu (nhấn mạnh giả định)',
        en: 'if (stresses that it is only a supposition)'
      }
    },
    {
      word: 'いくら～ても',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'dù bao nhiêu, dù thế nào',
        en: 'no matter how much, no matter how'
      }
    },
    {
      word: '{転|てん}{勤|きん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'chuyển công tác',
        en: 'job transfer'
      }
    },
    {
      word: '{転|てん}{勤|きん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chuyển công tác (theo lệnh công ty)',
        en: 'to be transferred (to another office, by the company)'
      }
    },
    {
      word: 'こと',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc, chuyện (家族の こと: chuyện về gia đình; cũng đứng sau động từ để biến nó thành danh từ)',
        en: "thing, matter (家族の こと: things about one's family; also comes after a verb to turn it into a noun)"
      }
    },
    {
      word: '{頑|がん}{張|ば}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cố gắng, nỗ lực',
        en: "to do one's best, to try hard"
      }
    }
  ],
  phrases: [
    {
      word: 'もしもし',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'A lô (khi nghe, gọi điện thoại)',
        en: 'Hello (answering or making a phone call)'
      }
    },
    {
      word: '{一|いっ}{杯|ぱい}{飲|の}みましょう。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Uống một ly nhé.',
        en: "Let's have a drink."
      }
    },
    {
      word: 'いろいろお{世|せ}{話|わ}になりました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều. (nói khi chia tay)',
        en: 'Thank you for all your help. (said when parting)'
      }
    },
    {
      word: 'どうぞお{元|げん}{気|き}で。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chúc anh/chị mạnh khỏe. (nói khi chia tay, có lẽ lâu mới gặp lại)',
        en: 'Take care of yourself. (said when parting, when you may not meet again for a long time)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson25-transfer',
      title: {
        vi: 'Chuyển công tác',
        en: 'Job transfer'
      },
      summary: {
        vi: 'Anh Miller báo với anh Yamada là mình sắp chuyển đến Osaka làm việc.',
        en: 'Mr. Miller tells Mr. Yamada that he is being transferred to Osaka.'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{山|やま}{田|だ}さん、{来|らい}{月|げつ}、{大|おお}{阪|さか}へ{転|てん}{勤|きん}します。',
          meaning: {
            vi: 'Anh Yamada, tháng sau tôi chuyển công tác đến Osaka.',
            en: "Mr. Yamada, I'm being transferred to Osaka next month."
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{寂|さび}しくなりますね。',
          meaning: {
            vi: 'Vậy à. Sẽ buồn lắm đây.',
            en: "I see. I'll miss you."
          }
        },
        {
          speakerId: 'miller',
          ja: '{新|あたら}しい{町|まち}で{働|はたら}くことは{大|たい}{変|へん}ですが、いいチャンスだと{思|おも}います。',
          meaning: {
            vi: 'Làm việc ở một thành phố mới thì vất vả, nhưng tôi nghĩ đây là cơ hội tốt.',
            en: "Working in a new city is hard, but I think it's a good opportunity."
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですね。{大|おお}{阪|さか}へ{行|い}っても、{頑|がん}{張|ば}ってください。',
          meaning: {
            vi: 'Đúng vậy nhỉ. Đến Osaka rồi anh cũng cố gắng nhé.',
            en: "That's true. Keep doing your best in Osaka too."
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。{頑|がん}{張|ば}ります。',
          meaning: {
            vi: 'Cảm ơn anh. Tôi sẽ cố gắng.',
            en: "Thank you. I'll do my best."
          }
        },
        {
          speakerId: 'yamada',
          ja: 'もし{時|じ}{間|かん}があったら、{今|こん}{晩|ばん}、{駅|えき}の{前|まえ}の{店|みせ}で{一|いっ}{杯|ぱい}{飲|の}みましょう。',
          meaning: {
            vi: 'Nếu có thời gian thì tối nay mình uống một ly ở quán trước ga nhé.',
            en: "If you have time, let's have a drink tonight at a place in front of the station."
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{仕|し}{事|ごと}が{終|お}わったら、すぐ{行|い}きます。',
          meaning: {
            vi: 'Hay đấy. Xong việc là tôi đi ngay.',
            en: "Sounds good. I'll come as soon as I finish work."
          }
        }
      ]
    },
    {
      id: 'conv-lesson25-farewell',
      title: {
        vi: 'Chia tay',
        en: 'Saying goodbye'
      },
      summary: {
        vi: 'Anh Miller chào tạm biệt chị Kimura trước khi đi Osaka.',
        en: 'Mr. Miller says goodbye to Ms. Kimura before leaving for Osaka.'
      },
      speakers: [
        {
          id: 'kimura',
          name: '木村',
          gender: 'female'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{木|き}{村|むら}さん、いろいろお{世|せ}{話|わ}になりました。',
          meaning: {
            vi: 'Chị Kimura, cảm ơn chị đã giúp đỡ tôi rất nhiều.',
            en: 'Ms. Kimura, thank you for all your help.'
          }
        },
        {
          speakerId: 'kimura',
          ja: 'こちらこそ。{大|おお}{阪|さか}に{着|つ}いたら、{電|でん}{話|わ}してください。',
          meaning: {
            vi: 'Chính tôi mới phải cảm ơn anh. Đến Osaka thì gọi điện cho tôi nhé.',
            en: 'I should be the one thanking you. Please call me when you get to Osaka.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{暇|ひま}だったら、{大|おお}{阪|さか}へ{遊|あそ}びに{来|き}てください。',
          meaning: {
            vi: 'Vâng. Nếu rảnh thì chị đến Osaka chơi nhé.',
            en: "I will. If you're free, please come and visit me in Osaka."
          }
        },
        {
          speakerId: 'kimura',
          ja: 'ええ、もちろん。いくら{忙|いそが}しくても、{遊|あそ}びに{行|い}きます。どうぞお{元|げん}{気|き}で。',
          meaning: {
            vi: 'Vâng, tất nhiên rồi. Dù bận đến đâu tôi cũng sẽ đến chơi. Chúc anh mạnh khỏe.',
            en: "Yes, of course. No matter how busy I am, I'll come and visit. Take care of yourself."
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
          ja: '{駅|えき}に{着|つ}いたら、{電|でん}{話|わ}してください。',
          meaning: {
            vi: 'Đến ga thì gọi điện cho tôi nhé. (sau khi việc đó xảy ra thì làm)',
            en: 'Please call me when you get to the station. (do it once that has happened)'
          }
        },
        {
          ja: '{雨|あめ}が{降|ふ}ったら、{行|い}きません。',
          meaning: {
            vi: 'Nếu trời mưa thì tôi không đi. (điều có thể không xảy ra)',
            en: "If it rains, I won't go. (it may not happen)"
          }
        },
        {
          ja: '{天|てん}{気|き}がよかったら、{山|やま}に{登|のぼ}ります。',
          meaning: {
            vi: 'Nếu trời đẹp thì tôi sẽ leo núi.',
            en: "If the weather is good, I'll climb a mountain."
          }
        },
        {
          ja: '{休|やす}みだったら、{映|えい}{画|が}を{見|み}に{行|い}きます。',
          meaning: {
            vi: 'Nếu được nghỉ thì tôi đi xem phim.',
            en: "If I have the day off, I'll go and see a movie."
          }
        }
      ],
      clozes: [
        {
          before: '{田舎|いなか}へ',
          answer: '{帰|かえ}ったら',
          after: '、おじいちゃんに{会|あ}います。',
          distractors: ['{帰|かえ}りたら', '{帰|かえ}っても', '{帰|かえ}ったり'],
          meaning: {
            vi: 'Khi về quê, tôi sẽ gặp ông.',
            en: "When I go back to the countryside, I'll see Grandpa."
          }
        },
        {
          before: '{天|てん}{気|き}が',
          answer: 'よかったら',
          after: '、{山|やま}に{登|のぼ}ります。',
          distractors: ['いかったら', 'いいだったら', 'よくても'],
          meaning: {
            vi: 'Nếu trời đẹp thì tôi sẽ leo núi.',
            en: "If the weather is good, I'll climb a mountain."
          }
        },
        {
          before: '',
          answer: '{暇|ひま}だったら',
          after: '、{一|いっ}{緒|しょ}に{買|か}い{物|もの}に{行|い}きましょう。',
          distractors: ['{暇|ひま}かったら', '{暇|ひま}なたら', '{暇|ひま}でも'],
          meaning: {
            vi: 'Nếu rảnh thì mình cùng đi mua sắm nhé.',
            en: "If you're free, let's go shopping together."
          }
        }
      ],
      title: {
        vi: 'Nếu / khi (V-たら)',
        en: 'If / when (V-たら)'
      },
      explanation: {
        vi: 'A たら、B: nếu (hoặc khi) A xảy ra thì B. A luôn xảy ra trước B. Khi A có thể không xảy ra thì たら nghĩa là "nếu", khi A chắc chắn xảy ra thì nghĩa là "khi, sau khi A" ({１０|じゅう}{時|じ}に なったら). Khác với と ở bài 23, vế sau たら có thể là ý định, mong muốn, lời rủ hay lời nhờ.\n- Động từ: thể た + ら ({着|つ}いた → {着|つ}いたら).\n- Tính từ い: bỏ い, thêm かったら ({高|たか}い → {高|たか}かったら). Riêng いい đổi thành よかったら (đã gặp ở bài 20).\n- Tính từ な và danh từ: thêm だったら ({暇|ひま} → {暇|ひま}だったら, {雨|あめ} → {雨|あめ}だったら).\n- Phủ định (động từ, tính từ, danh từ): đổi ない ở cuối thành なかったら ({来|こ}ない → {来|こ}なかったら, {高|たか}くない → {高|たか}くなかったら, {暇|ひま}じゃない → {暇|ひま}じゃなかったら).',
        en: 'A たら、B: if (or when) A happens, B. A always happens before B. When A might not happen, たら means "if". When A is sure to happen, it means "when, after A" ({１０|じゅう}{時|じ}に なったら). Unlike と in Lesson 23, the part after たら can be a plan, a wish, an invitation or a request.\n- Verbs: た form + ら ({着|つ}いた → {着|つ}いたら).\n- い-adjectives: drop い, add かったら ({高|たか}い → {高|たか}かったら). But いい becomes よかったら (you saw it in Lesson 20).\n- な-adjectives and nouns: add だったら ({暇|ひま} → {暇|ひま}だったら, {雨|あめ} → {雨|あめ}だったら).\n- Negative (verbs, adjectives, nouns): change the final ない to なかったら ({来|こ}ない → {来|こ}なかったら, {高|たか}くない → {高|たか}くなかったら, {暇|ひま}じゃない → {暇|ひま}じゃなかったら).'
      },

      examples: [
        {
          ja: 'チャンスがあったら、{留|りゅう}{学|がく}したいです。',
          meaning: {
            vi: 'Nếu có cơ hội, tôi muốn đi du học.',
            en: 'If I get the chance, I want to study abroad.'
          }
        },
        {
          ja: '{田舎|いなか}へ{帰|かえ}ったら、おじいちゃんに{会|あ}います。',
          meaning: {
            vi: 'Khi về quê, tôi sẽ gặp ông.',
            en: "When I go back to the countryside, I'll see Grandpa."
          }
        },
        {
          ja: '{安|やす}かったら、{買|か}います。',
          meaning: {
            vi: 'Nếu rẻ thì tôi mua.',
            en: "If it's cheap, I'll buy it."
          }
        },
        {
          ja: '{仕|し}{事|ごと}が{終|お}わったら、すぐ{帰|かえ}ります。',
          meaning: {
            vi: 'Xong việc là tôi về nhà ngay.',
            en: "As soon as I finish work, I'll go home."
          }
        },
        {
          ja: '{暇|ひま}だったら、{一|いっ}{緒|しょ}に{買|か}い{物|もの}に{行|い}きましょう。',
          meaning: {
            vi: 'Nếu rảnh thì mình cùng đi mua sắm nhé.',
            en: "If you're free, let's go shopping together."
          }
        },
        {
          ja: '{時|じ}{間|かん}がなかったら、{買|か}い{物|もの}に{行|い}きません。',
          meaning: {
            vi: 'Nếu không có thời gian thì tôi không đi mua sắm.',
            en: "If I don't have time, I won't go shopping."
          }
        },
        {
          ja: '{休|やす}みだったら、{映|えい}{画|が}を{見|み}に{行|い}きます。',
          meaning: {
            vi: 'Nếu được nghỉ thì tôi đi xem phim.',
            en: "If I have the day off, I'll go and see a movie."
          }
        }
      ]
    },
    {
      pattern: 'V-ても',
      flashcardSentences: [
        {
          ja: '{雨|あめ}が{降|ふ}っても、{行|い}きます。',
          meaning: {
            vi: 'Dù trời mưa tôi vẫn đi.',
            en: "I'll go even if it rains."
          }
        },
        {
          ja: '{安|やす}くても、{買|か}いません。',
          meaning: {
            vi: 'Dù rẻ tôi cũng không mua.',
            en: "Even if it's cheap, I won't buy it."
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}でも、{働|はたら}きます。',
          meaning: {
            vi: 'Dù là chủ nhật tôi vẫn làm việc.',
            en: "I work even if it's Sunday."
          }
        },
        {
          ja: '{説|せつ}{明|めい}しなくても、わかります。',
          meaning: {
            vi: 'Dù anh/chị không giải thích, tôi cũng hiểu.',
            en: "Even if you don't explain, I understand."
          }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}が',
          answer: '{降|ふ}っても',
          after: '、{試|し}{合|あい}はあります。',
          distractors: ['{降|ふ}ったら', '{降|ふ}りても', '{降|ふ}っては'],
          meaning: {
            vi: 'Dù trời mưa, trận đấu vẫn diễn ra.',
            en: 'Even if it rains, the game will be held.'
          }
        },
        {
          before: '{毎|まい}{日|にち}、{練|れん}{習|しゅう}し',
          answer: 'ても',
          after: '、まだ{上手|じょうず}じゃありません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: {
            vi: 'Dù ngày nào cũng luyện tập, tôi vẫn chưa giỏi.',
            en: "Even though I practice every day, I'm still not good at it."
          }
        },
        {
          before: 'この{本|ほん}は',
          answer: '{高|たか}くても',
          after: '、{買|か}いたいです。',
          distractors: ['{高|たか}いても', '{高|たか}かったら', '{高|たか}でも'],
          meaning: {
            vi: 'Quyển sách này dù đắt tôi vẫn muốn mua.',
            en: 'Even if this book is expensive, I want to buy it.'
          }
        }
      ],
      title: {
        vi: 'Dù / dù cho (V-ても)',
        en: 'Even if (V-ても)'
      },
      explanation: {
        vi: 'A ても、B: dù A thì vẫn B. B không phải kết quả thường thấy của A, hoặc A không làm B thay đổi. Ngược với たら: たら nói A dẫn đến B, còn ても nói dù có A thì B vẫn xảy ra.\n- Động từ: thể て + も ({考|かんが}えて → {考|かんが}えても).\n- Tính từ い: bỏ い, thêm くても ({高|たか}い → {高|たか}くても). Riêng いい đổi thành よくても.\n- Tính từ な và danh từ: thêm でも ({暇|ひま} → {暇|ひま}でも, {雨|あめ} → {雨|あめ}でも).\n- Phủ định (động từ, tính từ, danh từ): đổi ない ở cuối thành なくても ({行|い}かない → {行|い}かなくても, {高|たか}くない → {高|たか}くなくても, {日|にち}{曜|よう}{日|び}じゃない → {日|にち}{曜|よう}{日|び}じゃなくても).',
        en: 'A ても、B: even if A, B. B is not what you would expect from A, or A does not change B. It is the opposite of たら: たら says that A leads to B, while ても says that B happens anyway.\n- Verbs: て form + も ({考|かんが}えて → {考|かんが}えても).\n- い-adjectives: drop い, add くても ({高|たか}い → {高|たか}くても). But いい becomes よくても.\n- な-adjectives and nouns: add でも ({暇|ひま} → {暇|ひま}でも, {雨|あめ} → {雨|あめ}でも).\n- Negative (verbs, adjectives, nouns): change the final ない to なくても ({行|い}かない → {行|い}かなくても, {高|たか}くない → {高|たか}くなくても, {日|にち}{曜|よう}{日|び}じゃない → {日|にち}{曜|よう}{日|び}じゃなくても).'
      },

      examples: [
        {
          ja: '{薬|くすり}を{飲|の}んでも、{元|げん}{気|き}になりません。',
          meaning: {
            vi: 'Dù đã uống thuốc, tôi vẫn không khỏe lại.',
            en: "Even though I take medicine, I don't get better."
          }
        },
        {
          ja: 'このカメラは{高|たか}くても、{買|か}いたいです。',
          meaning: {
            vi: 'Cái máy ảnh này dù đắt tôi vẫn muốn mua.',
            en: 'Even if this camera is expensive, I want to buy it.'
          }
        },
        {
          ja: '{暇|ひま}でも、テレビを{見|み}ません。',
          meaning: {
            vi: 'Dù rảnh tôi cũng không xem tivi.',
            en: "Even when I'm free, I don't watch TV."
          }
        },
        {
          ja: '{雨|あめ}が{降|ふ}っても、{試|し}{合|あい}はあります。',
          meaning: {
            vi: 'Dù trời mưa, trận đấu vẫn diễn ra.',
            en: 'Even if it rains, the game will be held.'
          }
        },
        {
          ja: '{説|せつ}{明|めい}しなくても、わかります。',
          meaning: {
            vi: 'Dù anh/chị không giải thích, tôi cũng hiểu.',
            en: "Even if you don't explain, I understand."
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}でも、{働|はたら}きます。',
          meaning: {
            vi: 'Dù là chủ nhật tôi vẫn làm việc.',
            en: "I work even if it's Sunday."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời đồng ý thì lặp lại ～ても, trả lời không thì đổi sang ～たら.',
          en: 'If your answer is yes, repeat ～ても. If it is no, change to ～たら.'
        },
        examples: [
          {
            ja: '{高|たか}くても、{買|か}いますか？',
            meaning: {
              vi: 'Dù đắt anh vẫn mua à?',
              en: "Will you buy it even if it's expensive?"
            },
            dialogueGroup: 'd-25-2-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はい、{高|たか}くても、{買|か}います。',
            meaning: {
              vi: 'Vâng, dù đắt tôi vẫn mua.',
              en: "Yes, I'll buy it even if it's expensive."
            },
            dialogueGroup: 'd-25-2-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{高|たか}くても、{買|か}いますか？',
            meaning: {
              vi: 'Dù đắt anh vẫn mua à?',
              en: "Will you buy it even if it's expensive?"
            },
            dialogueGroup: 'd-25-2-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{高|たか}かったら、{買|か}いません。',
            meaning: {
              vi: 'Không, nếu đắt thì tôi không mua.',
              en: "No, if it's expensive, I won't buy it."
            },
            dialogueGroup: 'd-25-2-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'もし ～ たら',
      flashcardSentences: [
        {
          ja: 'もしお{金|かね}があったら、{家|いえ}を{買|か}いたいです。',
          meaning: {
            vi: 'Nếu có tiền, tôi muốn mua nhà. (giả định, điều chưa chắc xảy ra)',
            en: "If I had money, I'd like to buy a house. (a supposition, not sure to happen)"
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'もし',
          after: '{時|じ}{間|かん}があったら、{旅|りょ}{行|こう}したいです。',
          distractors: ['いくら', 'たぶん', 'きっと'],
          meaning: {
            vi: 'Nếu có thời gian, tôi muốn đi du lịch.',
            en: 'If I have time, I want to travel.'
          }
        },
        {
          before: 'もしチャンスが',
          answer: 'あったら',
          after: '、{留|りゅう}{学|がく}したいです。',
          distractors: ['あっても', 'あると', 'あったり'],
          meaning: {
            vi: 'Nếu có cơ hội, tôi muốn đi du học.',
            en: 'If I get the chance, I want to study abroad.'
          }
        },
        {
          before: 'もしお{金|かね}が',
          answer: '{足|た}りなかったら',
          after: '、{買|か}いません。',
          distractors: ['{足|た}りないたら', '{足|た}りなくても', '{足|た}りなかったり'],
          meaning: {
            vi: 'Nếu không đủ tiền, tôi sẽ không mua.',
            en: "If I don't have enough money, I won't buy it."
          }
        }
      ],
      title: {
        vi: 'Nhấn mạnh giả định (もし〜たら)',
        en: 'Stressing a supposition (もし〜たら)'
      },
      explanation: {
        vi: 'もし đứng đầu vế 〜たら để báo trước rằng đây chỉ là giả định, giống "nếu như", "giả sử". Nghĩa của たら không đổi, もし chỉ làm rõ ý "nếu". Không dùng もし khi A chắc chắn sẽ xảy ra (không nói もし {１０|じゅう}{時|じ}に なったら).',
        en: 'もし comes at the start of the 〜たら part to signal in advance that this is only a supposition, like "if" or "supposing". It does not change the meaning of たら. It only makes the sense of "if" clear. Do not use もし when A is sure to happen (do not say もし {１０|じゅう}{時|じ}に なったら).'
      },

      examples: [
        {
          ja: 'もし{時|じ}{間|かん}があったら、{旅|りょ}{行|こう}したいです。',
          meaning: {
            vi: 'Nếu có thời gian, tôi muốn đi du lịch.',
            en: 'If I have time, I want to travel.'
          }
        },
        {
          ja: 'もし{１|いち}{億|おく}{円|えん}あったら、{家|いえ}を{買|か}いたいです。',
          meaning: {
            vi: 'Nếu có 100 triệu yên, tôi muốn mua nhà.',
            en: "If I had 100 million yen, I'd like to buy a house."
          }
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      flashcardSentences: [
        {
          ja: 'いくら{考|かんが}えても、わかりません。',
          meaning: {
            vi: 'Dù nghĩ thế nào tôi cũng không hiểu.',
            en: "No matter how much I think about it, I don't understand."
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'いくら',
          after: '{年|とし}を{取|と}っても、{働|はたら}きたいです。',
          distractors: ['もし', 'たぶん', 'なかなか'],
          meaning: {
            vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.',
            en: 'No matter how old I get, I want to work.'
          }
        },
        {
          before: 'いくら{考|かんが}え',
          answer: 'ても',
          after: '、わかりません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: {
            vi: 'Dù nghĩ thế nào tôi cũng không hiểu.',
            en: "No matter how much I think about it, I don't understand."
          }
        },
        {
          before: 'いくら',
          answer: '{高|たか}くても',
          after: '、このカメラが{欲|ほ}しいです。',
          distractors: ['{高|たか}かったら', '{高|たか}いても', '{高|たか}でも'],
          meaning: {
            vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.',
            en: 'No matter how expensive it is, I want this camera.'
          }
        }
      ],
      title: {
        vi: 'Dù bao nhiêu (いくら〜ても)',
        en: 'No matter how much (いくら〜ても)'
      },
      explanation: {
        vi: 'いくら đứng đầu vế 〜ても để nhấn mạnh: dù làm bao nhiêu, dù đến mức nào thì kết quả vẫn vậy.\n- Với động từ: "dù ... bao nhiêu", "dù ... đến đâu" (いくら {考|かんが}えても).\n- Với tính từ: "dù ... đến đâu" (いくら {高|たか}くても).\nいくら ở đây không phải là câu hỏi "bao nhiêu tiền".',
        en: 'いくら comes at the start of the 〜ても part for emphasis: however much you do something, or however far it goes, the result stays the same.\n- With verbs: "no matter how much ..." (いくら {考|かんが}えても).\n- With adjectives: "no matter how ..." (いくら {高|たか}くても).\nThis いくら is not the question "how much is it?".'
      },
      examples: [
        {
          ja: 'いくら{練|れん}{習|しゅう}しても、{上手|じょうず}になりません。',
          meaning: {
            vi: 'Dù luyện tập bao nhiêu, tôi vẫn không giỏi lên.',
            en: "No matter how much I practice, I don't get better."
          }
        },
        {
          ja: 'いくら{高|たか}くても、このカメラが{欲|ほ}しいです。',
          meaning: {
            vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.',
            en: 'No matter how expensive it is, I want this camera.'
          }
        },
        {
          ja: 'いくら{年|とし}を{取|と}っても、{働|はたら}きたいです。',
          meaning: {
            vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.',
            en: 'No matter how old I get, I want to work.'
          }
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が{来|き}たら、{一|いっ}{緒|しょ}に{晩|ばん}ごはんを{食|た}べます。',
          meaning: {
            vi: 'Khi bạn tôi đến, chúng tôi sẽ cùng ăn tối.',
            en: "When my friend comes, we'll have dinner together."
          }
        }
      ],
      clozes: [
        {
          before: 'バス',
          answer: 'が',
          after: '{来|こ}なかったら、タクシーで{行|い}きます。',
          distractors: ['は', 'を', 'で'],
          meaning: {
            vi: 'Nếu xe buýt không đến thì tôi đi taxi.',
            en: "If the bus doesn't come, I'll go by taxi."
          }
        },
        {
          before: '{私|わたし}',
          answer: 'は',
          after: '{駅|えき}に{着|つ}いたら、{電|でん}{話|わ}します。',
          distractors: ['が', 'を', 'に'],
          meaning: {
            vi: 'Tôi đến ga rồi sẽ gọi điện.',
            en: "I'll call when I get to the station."
          }
        },
        {
          before: '{母|はは}',
          answer: 'が',
          after: '{忙|いそが}しいとき、{私|わたし}は{料|りょう}{理|り}を{作|つく}ります。',
          distractors: ['は', 'を', 'に'],
          meaning: {
            vi: 'Khi mẹ bận, tôi nấu ăn.',
            en: 'When my mother is busy, I cook.'
          }
        }
      ],
      title: {
        vi: 'が trong vế ～たら, ～ても, ～とき',
        en: 'が in the ～たら, ～ても and ～とき parts'
      },
      explanation: {
        vi: 'Khi vế ～たら, ～ても, ～とき có chủ ngữ riêng, khác với chủ ngữ của vế chính, thì chủ ngữ riêng đó dùng が, không dùng は. Vế ～てから (bài 16), ～{前|まえ}に (bài 18) và ～と (bài 23) cũng vậy. Vế chính vẫn dùng は như bình thường.\nCòn khi một người làm cả hai việc thì người đó là chủ đề của cả câu và vẫn dùng は. Ví dụ: {私|わたし}は {駅|えき}に {着|つ}いたら、{電|でん}{話|わ}します (tôi đến ga, và cũng chính tôi gọi điện).',
        en: 'When the ～たら, ～ても or ～とき part has its own subject, different from the subject of the main part, that subject takes が, not は. The same is true of ～てから (Lesson 16), ～{前|まえ}に (Lesson 18) and ～と (Lesson 23). The main part uses は as usual.\nWhen one person does both actions, that person is the topic of the whole sentence and still takes は. For example: {私|わたし}は {駅|えき}に {着|つ}いたら、{電|でん}{話|わ}します (I get to the station, and I am also the one who calls).'
      },
      examples: [
        {
          ja: 'バスが{来|こ}なかったら、タクシーで{行|い}きます。',
          meaning: {
            vi: 'Nếu xe buýt không đến thì tôi đi taxi.',
            en: "If the bus doesn't come, I'll go by taxi."
          }
        },
        {
          ja: '{雨|あめ}が{降|ふ}っても、{子|こ}どもは{外|そと}で{遊|あそ}びます。',
          meaning: {
            vi: 'Dù trời mưa, bọn trẻ vẫn chơi ở ngoài.',
            en: 'Even if it rains, the children play outside.'
          }
        },
        {
          ja: '{母|はは}が{忙|いそが}しいとき、{私|わたし}は{料|りょう}{理|り}を{作|つく}ります。',
          meaning: {
            vi: 'Khi mẹ bận, tôi nấu ăn.',
            en: 'When my mother is busy, I cook.'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち}、{練|れん}{習|しゅう}することは{大|たい}{切|せつ}です。',
          meaning: {
            vi: 'Luyện tập mỗi ngày là điều quan trọng.',
            en: 'Practicing every day is important.'
          }
        }
      ],
      clozes: [
        {
          before: 'グループで{働|はたら}く',
          answer: 'こと',
          after: 'は{大|たい}{変|へん}ですが、チャンスも{多|おお}いです。',
          distractors: ['もの', 'とき', 'から'],
          meaning: {
            vi: 'Làm việc theo nhóm vất vả, nhưng cũng có nhiều cơ hội.',
            en: 'Working in a group is hard, but there are many opportunities too.'
          }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}を',
          answer: '{話|はな}すこと',
          after: 'は{難|むずか}しくないです。',
          distractors: ['{話|はな}しますこと', '{話|はな}してこと', '{話|はな}すもの'],
          meaning: {
            vi: 'Nói tiếng Nhật không khó.',
            en: 'Speaking Japanese is not difficult.'
          }
        },
        {
          before: '{毎|まい}{朝|あさ}、{散|さん}{歩|ぽ}すること',
          answer: 'は',
          after: '{体|からだ}にいいです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Đi dạo mỗi sáng tốt cho sức khỏe.',
            en: 'Taking a walk every morning is good for your health.'
          }
        }
      ],
      title: {
        vi: 'Danh từ hóa động từ (〜こと)',
        en: 'Turning a verb into a noun (〜こと)'
      },
      explanation: {
        vi: 'Thể thường + こと biến một cụm động từ thành danh từ, giống "việc ..." trong tiếng Việt, nên có thể gắn trợ từ và đứng ở chỗ của danh từ. Bạn đã gặp cách này ở 〜ことが できます và {趣|しゅ}{味|み}は 〜ことです (bài 18).',
        en: 'Plain form + こと turns a verb phrase into a noun, like "-ing" in English ("practicing every day"), so it can take particles and go where a noun goes. You have already seen this in 〜ことが できます and {趣|しゅ}{味|み}は 〜ことです (Lesson 18).'
      },

      examples: [
        {
          ja: 'グループで{働|はたら}くことは{大|たい}{変|へん}ですが、チャンスも{多|おお}いです。',
          meaning: {
            vi: 'Làm việc theo nhóm vất vả, nhưng cũng có nhiều cơ hội.',
            en: 'Working in a group is hard, but there are many opportunities too.'
          }
        },
        {
          ja: '{毎|まい}{朝|あさ}、{散|さん}{歩|ぽ}することは{体|からだ}にいいです。',
          meaning: {
            vi: 'Đi dạo mỗi sáng tốt cho sức khỏe.',
            en: 'Taking a walk every morning is good for your health.'
          }
        }
      ]
    }
  ]
};
