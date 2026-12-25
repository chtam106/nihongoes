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
      meaning: { vi: 'ngôi nhà (căn nhà để ở, như trong: xây nhà, mua nhà)' }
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
      word: 'こと',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc, chuyện (家族の こと: chuyện về gia đình; cũng đứng sau động từ để biến nó thành danh từ)'
      }
    },
    {
      word: '{頑|がん}{張|ば}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'cố gắng, nỗ lực' }
    }
  ],
  phrases: [
    {
      word: 'もしもし',
      partOfSpeech: 'interjection',
      meaning: { vi: 'A lô (khi nghe, gọi điện thoại)' }
    },
    {
      word: '{一|いっ}{杯|ぱい}{飲|の}みましょう。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Uống một ly nhé.' }
    },
    {
      word: 'いろいろお{世|せ}{話|わ}になりました。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều. (nói khi chia tay)' }
    },
    {
      word: 'どうぞお{元|げん}{気|き}で。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Chúc anh/chị mạnh khỏe. (nói khi chia tay, có lẽ lâu mới gặp lại)' }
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
          ja: '{山|やま}{田|だ}さん、{来|らい}{月|げつ}、{大|おお}{阪|さか}へ{転|てん}{勤|きん}します。',
          meaning: { vi: 'Anh Yamada, tháng sau tôi chuyển công tác đến Osaka.' }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{寂|さび}しくなりますね。',
          meaning: { vi: 'Thế à. Sẽ buồn lắm đây.' }
        },
        {
          speakerId: 'miller',
          ja: '{新|あたら}しい{町|まち}で{働|はたら}くことは{大|たい}{変|へん}ですが、いいチャンスだと{思|おも}います。',
          meaning: {
            vi: 'Làm việc ở một thành phố mới thì vất vả, nhưng tôi nghĩ đây là cơ hội tốt.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですね。もし{時|じ}{間|かん}があったら、{今|こん}{晩|ばん}、{一|いっ}{杯|ぱい}{飲|の}みましょう。',
          meaning: { vi: 'Đúng vậy nhỉ. Nếu có thời gian thì tối nay mình uống một ly nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{仕|し}{事|ごと}が{終|お}わったら、すぐ{行|い}きます。',
          meaning: { vi: 'Hay đấy. Xong việc là tôi đi ngay.' }
        },
        {
          speakerId: 'yamada',
          ja: '{大|おお}{阪|さか}へ{行|い}っても、{頑|がん}{張|ば}ってください。',
          meaning: { vi: 'Dù chuyển đến Osaka, anh vẫn cố gắng nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。{頑|がん}{張|ば}ります。',
          meaning: { vi: 'Cảm ơn anh. Tôi sẽ cố gắng.' }
        }
      ]
    },
    {
      id: 'conv-lesson25-farewell',
      title: { vi: 'Chia tay' },
      speakers: [
        { id: 'kimura', name: '木村', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{木|き}{村|むら}さん、いろいろお{世|せ}{話|わ}になりました。',
          meaning: { vi: 'Chị Kimura, cảm ơn chị đã giúp đỡ tôi rất nhiều.' }
        },
        {
          speakerId: 'kimura',
          ja: 'こちらこそ。{大|おお}{阪|さか}に{着|つ}いたら、{電|でん}{話|わ}してください。',
          meaning: { vi: 'Chính tôi mới phải cảm ơn anh. Đến Osaka thì gọi điện cho tôi nhé.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{暇|ひま}だったら、{大|おお}{阪|さか}へ{遊|あそ}びに{来|き}てください。',
          meaning: { vi: 'Vâng. Nếu rảnh thì chị đến Osaka chơi nhé.' }
        },
        {
          speakerId: 'kimura',
          ja: 'ええ、もちろん。いくら{忙|いそが}しくても、{遊|あそ}びに{行|い}きます。どうぞお{元|げん}{気|き}で。',
          meaning: {
            vi: 'Vâng, tất nhiên rồi. Dù bận đến đâu tôi cũng sẽ đến chơi. Chúc anh mạnh khỏe.'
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
          meaning: { vi: 'Đến ga thì gọi điện cho tôi nhé. (sau khi việc đó xảy ra thì làm)' }
        },
        {
          ja: '{雨|あめ}が{降|ふ}ったら、{行|い}きません。',
          meaning: { vi: 'Nếu trời mưa thì tôi không đi. (điều có thể không xảy ra)' }
        },
        {
          ja: '{天|てん}{気|き}がよかったら、{山|やま}に{登|のぼ}ります。',
          meaning: { vi: 'Nếu trời đẹp thì tôi sẽ leo núi.' }
        },
        {
          ja: '{休|やす}みだったら、{映|えい}{画|が}を{見|み}に{行|い}きます。',
          meaning: { vi: 'Nếu là ngày nghỉ thì tôi đi xem phim.' }
        }
      ],
      clozes: [
        {
          before: '{田|いな}{舎|か}へ',
          answer: '{帰|かえ}ったら',
          after: '、おじいちゃんに{会|あ}います。',
          distractors: ['{帰|かえ}りたら', '{帰|かえ}っても', '{帰|かえ}ったり'],
          meaning: { vi: 'Khi về quê, tôi sẽ gặp ông.' }
        },
        {
          before: '{天|てん}{気|き}が',
          answer: 'よかったら',
          after: '、{山|やま}に{登|のぼ}ります。',
          distractors: ['いかったら', 'いいだったら', 'よくても'],
          meaning: { vi: 'Nếu trời đẹp thì tôi sẽ leo núi.' }
        },
        {
          before: '',
          answer: '{暇|ひま}だったら',
          after: '、{一|いっ}{緒|しょ}に{買|か}い{物|もの}に{行|い}きましょう。',
          distractors: ['{暇|ひま}かったら', '{暇|ひま}なたら', '{暇|ひま}でも'],
          meaning: { vi: 'Nếu rảnh thì mình cùng đi mua sắm nhé.' }
        }
      ],
      title: { vi: 'Nếu / khi (V-たら)' },
      explanation: {
        vi: 'A たら、B: nếu (hoặc khi) A xảy ra thì B. A luôn xảy ra trước B. Khi A có thể không xảy ra thì たら nghĩa là "nếu", khi A chắc chắn xảy ra thì nghĩa là "khi, sau khi A" ({10|じゅう}{時|じ}に なったら). Khác với と ở bài 23, vế sau たら có thể là ý định, mong muốn, lời rủ hay lời nhờ.\n- Động từ: thể た + ら ({着|つ}いた → {着|つ}いたら).\n- Động từ thể ない: bỏ い, thêm かったら ({来|こ}ない → {来|こ}なかったら).\n- Tính từ い: bỏ い, thêm かったら ({高|たか}い → {高|たか}かったら). Riêng いい đổi thành よかったら (đã gặp ở bài 20).\n- Tính từ な và danh từ: thêm だったら ({暇|ひま} → {暇|ひま}だったら, {雨|あめ} → {雨|あめ}だったら).'
      },

      examples: [
        {
          ja: 'チャンスがあったら、{留|りゅう}{学|がく}したいです。',
          meaning: { vi: 'Nếu có cơ hội, tôi muốn du học.' }
        },
        {
          ja: '{田|いな}{舎|か}へ{帰|かえ}ったら、おじいちゃんに{会|あ}います。',
          meaning: { vi: 'Khi về quê, tôi sẽ gặp ông.' }
        },
        { ja: '{安|やす}かったら、{買|か}います。', meaning: { vi: 'Nếu rẻ thì tôi mua.' } },
        {
          ja: '{仕|し}{事|ごと}が{終|お}わったら、すぐ{帰|かえ}ります。',
          meaning: { vi: 'Xong việc là tôi về nhà ngay.' }
        },
        {
          ja: '{暇|ひま}だったら、{一|いっ}{緒|しょ}に{買|か}い{物|もの}に{行|い}きましょう。',
          meaning: { vi: 'Nếu rảnh thì mình cùng đi mua sắm nhé.' }
        },
        {
          ja: '{時|じ}{間|かん}がなかったら、{買|か}い{物|もの}に{行|い}きません。',
          meaning: { vi: 'Nếu không có thời gian thì tôi không đi mua sắm.' }
        },
        {
          ja: '{休|やす}みだったら、{映|えい}{画|が}を{見|み}に{行|い}きます。',
          meaning: { vi: 'Nếu là ngày nghỉ thì tôi đi xem phim.' }
        }
      ]
    },
    {
      pattern: 'V-ても',
      flashcardSentences: [
        {
          ja: '{雨|あめ}が{降|ふ}っても、{行|い}きます。',
          meaning: { vi: 'Dù trời mưa tôi cũng đi.' }
        },
        { ja: '{安|やす}くても、{買|か}いません。', meaning: { vi: 'Dù rẻ tôi cũng không mua.' } },
        {
          ja: '{日|にち}{曜|よう}{日|び}でも、{働|はたら}きます。',
          meaning: { vi: 'Dù là chủ nhật tôi cũng làm việc.' }
        },
        {
          ja: '{説|せつ}{明|めい}しなくても、わかります。',
          meaning: { vi: 'Dù anh không giải thích, tôi cũng hiểu.' }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}が',
          answer: '{降|ふ}っても',
          after: '、{試|し}{合|あい}はあります。',
          distractors: ['{降|ふ}ったら', '{降|ふ}りても', '{降|ふ}っては'],
          meaning: { vi: 'Dù trời mưa, trận đấu vẫn diễn ra.' }
        },
        {
          before: '{毎|まい}{日|にち}、{練|れん}{習|しゅう}し',
          answer: 'ても',
          after: '、まだ{上|じょう}{手|ず}じゃありません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: { vi: 'Dù ngày nào cũng luyện tập, tôi vẫn chưa giỏi.' }
        },
        {
          before: 'この{本|ほん}は',
          answer: '{高|たか}くても',
          after: '、{買|か}いたいです。',
          distractors: ['{高|たか}いても', '{高|たか}かったら', '{高|たか}でも'],
          meaning: { vi: 'Cuốn sách này dù đắt tôi vẫn muốn mua.' }
        }
      ],
      title: { vi: 'Dù / dù cho (V-ても)' },
      explanation: {
        vi: 'A ても、B: dù A thì vẫn B. B không phải kết quả thường thấy của A, hoặc A không làm B thay đổi. Ngược với たら: たら nói A dẫn đến B, còn ても nói dù có A thì B vẫn xảy ra.\n- Động từ: thể て + も ({考|かんが}えて → {考|かんが}えても).\n- Động từ thể ない: bỏ い, thêm くても ({行|い}かない → {行|い}かなくても).\n- Tính từ い: bỏ い, thêm くても ({高|たか}い → {高|たか}くても). Riêng いい đổi thành よくても.\n- Tính từ な và danh từ: thêm でも ({暇|ひま} → {暇|ひま}でも, {雨|あめ} → {雨|あめ}でも).'
      },

      examples: [
        {
          ja: '{薬|くすり}を{飲|の}んでも、{元|げん}{気|き}になりません。',
          meaning: { vi: 'Dù uống thuốc, tôi vẫn không khỏe lại.' }
        },
        {
          ja: 'このカメラは{高|たか}くても、{買|か}いたいです。',
          meaning: { vi: 'Cái máy ảnh này dù đắt tôi vẫn muốn mua.' }
        },
        {
          ja: '{暇|ひま}でも、テレビを{見|み}ません。',
          meaning: { vi: 'Dù rảnh tôi cũng không xem ti vi.' }
        },
        {
          ja: '{雨|あめ}が{降|ふ}っても、{試|し}{合|あい}はあります。',
          meaning: { vi: 'Dù trời mưa, trận đấu vẫn diễn ra.' }
        },
        {
          ja: '{説|せつ}{明|めい}しなくても、わかります。',
          meaning: { vi: 'Dù anh không giải thích, tôi cũng hiểu.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}でも、{働|はたら}きます。',
          meaning: { vi: 'Dù là chủ nhật tôi cũng làm việc.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời đồng ý thì lặp lại ～ても, trả lời không thì đổi sang ～たら.'
        },
        examples: [
          {
            ja: '{高|たか}くても、{買|か}いますか？',
            meaning: { vi: 'Dù đắt anh vẫn mua à?' },
            dialogueGroup: 'd-25-2-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい、{高|たか}くても、{買|か}います。',
            meaning: { vi: 'Vâng, dù đắt tôi vẫn mua.' },
            dialogueGroup: 'd-25-2-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{高|たか}くても、{買|か}いますか？',
            meaning: { vi: 'Dù đắt anh vẫn mua à?' },
            dialogueGroup: 'd-25-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{高|たか}かったら、{買|か}いません。',
            meaning: { vi: 'Không, nếu đắt thì tôi không mua.' },
            dialogueGroup: 'd-25-2-2',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'もし ～ たら',
      flashcardSentences: [
        {
          ja: 'もしお{金|かね}があったら、{家|いえ}を{買|か}いたいです。',
          meaning: { vi: 'Nếu có tiền, tôi muốn mua nhà. (giả định, điều chưa chắc xảy ra)' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'もし',
          after: '{時|じ}{間|かん}があったら、{旅|りょ}{行|こう}したいです。',
          distractors: ['いくら', 'たぶん', 'きっと'],
          meaning: { vi: 'Nếu có thời gian, tôi muốn đi du lịch.' }
        },
        {
          before: 'もしチャンスが',
          answer: 'あったら',
          after: '、{留|りゅう}{学|がく}したいです。',
          distractors: ['あっても', 'あると', 'あったり'],
          meaning: { vi: 'Nếu có cơ hội, tôi muốn đi du học.' }
        },
        {
          before: 'もしお{金|かね}が',
          answer: '{足|た}りなかったら',
          after: '、{買|か}いません。',
          distractors: ['{足|た}りないたら', '{足|た}りなくても', '{足|た}りなかったり'],
          meaning: { vi: 'Nếu không đủ tiền, tôi sẽ không mua.' }
        }
      ],
      title: { vi: 'Nhấn mạnh giả định (もし〜たら)' },
      explanation: {
        vi: 'もし đứng đầu vế 〜たら để báo trước rằng đây chỉ là giả định, giống "nếu như", "giả sử". Nghĩa của たら không đổi, もし chỉ làm rõ ý "nếu". Không dùng もし khi A chắc chắn sẽ xảy ra (không nói もし {10|じゅう}{時|じ}に なったら).'
      },

      examples: [
        {
          ja: 'もし{時|じ}{間|かん}があったら、{旅|りょ}{行|こう}したいです。',
          meaning: { vi: 'Nếu có thời gian, tôi muốn đi du lịch.' }
        },
        {
          ja: 'もし{1|いち}{億|おく}{円|えん}あったら、{家|いえ}を{買|か}いたいです。',
          meaning: { vi: 'Nếu có 100 triệu yên, tôi muốn mua nhà.' }
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      flashcardSentences: [
        {
          ja: 'いくら{考|かんが}えても、わかりません。',
          meaning: { vi: 'Dù nghĩ thế nào tôi cũng không hiểu.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'いくら',
          after: '{年|とし}を{取|と}っても、{働|はたら}きたいです。',
          distractors: ['もし', 'たぶん', 'なかなか'],
          meaning: { vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.' }
        },
        {
          before: 'いくら{考|かんが}え',
          answer: 'ても',
          after: '、わかりません。',
          distractors: ['たら', 'て', 'ては'],
          meaning: { vi: 'Dù nghĩ thế nào tôi cũng không hiểu.' }
        },
        {
          before: 'いくら',
          answer: '{高|たか}くても',
          after: '、このカメラが{欲|ほ}しいです。',
          distractors: ['{高|たか}かったら', '{高|たか}いても', '{高|たか}でも'],
          meaning: { vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.' }
        }
      ],
      title: { vi: 'Dù bao nhiêu (いくら〜ても)' },
      explanation: {
        vi: 'いくら đứng đầu vế 〜ても để nhấn mạnh: dù làm bao nhiêu, dù đến mức nào thì kết quả vẫn vậy.\n- Với động từ: "dù ... bao nhiêu", "dù ... đến đâu" (いくら {考|かんが}えても).\n- Với tính từ: "dù ... đến đâu" (いくら {高|たか}くても).\nいくら ở đây không phải là câu hỏi "bao nhiêu tiền".'
      },
      examples: [
        {
          ja: 'いくら{練|れん}{習|しゅう}しても、{上|じょう}{手|ず}になりません。',
          meaning: { vi: 'Dù luyện tập bao nhiêu, tôi vẫn không giỏi lên.' }
        },
        {
          ja: 'いくら{高|たか}くても、このカメラが{欲|ほ}しいです。',
          meaning: { vi: 'Dù đắt đến đâu, tôi vẫn muốn cái máy ảnh này.' }
        },
        {
          ja: 'いくら{年|とし}を{取|と}っても、{働|はたら}きたいです。',
          meaning: { vi: 'Dù già đến đâu, tôi vẫn muốn làm việc.' }
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が{来|き}たら、{一|いっ}{緒|しょ}に{晩|ばん}ごはんを{食|た}べます。',
          meaning: { vi: 'Khi bạn tôi đến, chúng tôi sẽ cùng ăn tối.' }
        }
      ],
      clozes: [
        {
          before: 'バス',
          answer: 'が',
          after: '{来|こ}なかったら、タクシーで{行|い}きます。',
          distractors: ['は', 'を', 'で'],
          meaning: { vi: 'Nếu xe buýt không đến thì tôi đi taxi.' }
        },
        {
          before: '{私|わたし}',
          answer: 'は',
          after: '{駅|えき}に{着|つ}いたら、{電|でん}{話|わ}します。',
          distractors: ['が', 'を', 'に'],
          meaning: { vi: 'Tôi đến ga rồi sẽ gọi điện.' }
        },
        {
          before: '{母|はは}',
          answer: 'が',
          after: '{忙|いそが}しいとき、{私|わたし}は{料|りょう}{理|り}を{作|つく}ります。',
          distractors: ['は', 'を', 'に'],
          meaning: { vi: 'Khi mẹ bận, tôi nấu ăn.' }
        }
      ],
      title: { vi: 'が trong vế ～たら, ～ても, ～とき' },
      explanation: {
        vi: 'Khi vế ～たら, ～ても, ～とき có chủ ngữ riêng, khác với chủ ngữ của vế chính, thì chủ ngữ riêng đó dùng が, không dùng は. Vế ～てから (bài 16), ～{前|まえ}に (bài 18) và ～と (bài 23) cũng vậy. Vế chính vẫn dùng は như bình thường.\nCòn khi một người làm cả hai việc thì người đó là chủ đề của cả câu và vẫn dùng は. Ví dụ: {私|わたし}は {駅|えき}に {着|つ}いたら、{電|でん}{話|わ}します (tôi đến ga, và cũng chính tôi gọi điện).'
      },
      examples: [
        {
          ja: 'バスが{来|こ}なかったら、タクシーで{行|い}きます。',
          meaning: { vi: 'Nếu xe buýt không đến thì tôi đi taxi.' }
        },
        {
          ja: '{雨|あめ}が{降|ふ}っても、{子|こ}どもは{外|そと}で{遊|あそ}びます。',
          meaning: { vi: 'Dù trời mưa, bọn trẻ vẫn chơi ở ngoài.' }
        },
        {
          ja: '{母|はは}が{忙|いそが}しいとき、{私|わたし}は{料|りょう}{理|り}を{作|つく}ります。',
          meaning: { vi: 'Khi mẹ bận, tôi nấu ăn.' }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち}、{練|れん}{習|しゅう}することは{大|たい}{切|せつ}です。',
          meaning: { vi: 'Luyện tập mỗi ngày là điều quan trọng.' }
        }
      ],
      clozes: [
        {
          before: 'グループで{働|はたら}く',
          answer: 'こと',
          after: 'は{大|たい}{変|へん}ですが、チャンスも{多|おお}いです。',
          distractors: ['もの', 'とき', 'から'],
          meaning: { vi: 'Làm việc theo nhóm vất vả, nhưng cũng có nhiều cơ hội.' }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}を',
          answer: '{話|はな}すこと',
          after: 'は{難|むずか}しくないです。',
          distractors: ['{話|はな}しますこと', '{話|はな}してこと', '{話|はな}すもの'],
          meaning: { vi: 'Nói tiếng Nhật thì không khó.' }
        },
        {
          before: '{毎|まい}{朝|あさ}、{散|さん}{歩|ぽ}すること',
          answer: 'は',
          after: '{体|からだ}にいいです。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Đi dạo mỗi sáng thì tốt cho sức khỏe.' }
        }
      ],
      title: { vi: 'Hóa danh từ (〜こと)' },
      explanation: {
        vi: 'Thể thường + こと biến một cụm động từ thành danh từ, giống "việc ..." trong tiếng Việt, nên có thể gắn trợ từ và đứng ở chỗ của danh từ. Bạn đã gặp cách này ở 〜ことが できます và {趣|しゅ}{味|み}は 〜ことです (bài 18).'
      },

      examples: [
        {
          ja: 'グループで{働|はたら}くことは{大|たい}{変|へん}ですが、チャンスも{多|おお}いです。',
          meaning: { vi: 'Làm việc theo nhóm vất vả, nhưng cũng có nhiều cơ hội.' }
        },
        {
          ja: '{毎|まい}{朝|あさ}、{散|さん}{歩|ぽ}することは{体|からだ}にいいです。',
          meaning: { vi: 'Đi dạo mỗi sáng thì tốt cho sức khỏe.' }
        }
      ]
    }
  ]
};
