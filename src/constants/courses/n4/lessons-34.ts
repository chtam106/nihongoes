import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 34 (とおりに, あとで, V-て, V-ないで). */
export const n4Lesson34: Lesson = {
  id: 'lesson-34',
  number: 34,
  title: { vi: 'Làm theo đúng như tôi đã chỉ' },
  focus: {
    vi: 'Làm theo 〜とおりに, trình tự với 〜あとで, kết hợp hành động với V-て, và chọn phương án với V-ないで.'
  },
  vocab: [
    {
      word: '{磨|みが}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đánh [răng], đánh bóng' }
    },
    {
      word: '{組|く}み{立|た}てます',
      partOfSpeech: 'verb',
      meaning: { vi: 'lắp ráp' }
    },
    {
      word: '{折|お}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'gập, bẻ' }
    },
    {
      word: '{気|き}がつきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'để ý, chú ý [忘れ物に～: đồ để quên]' }
    },
    {
      word: 'つけます',
      partOfSpeech: 'verb',
      meaning: { vi: 'chấm, cho vào [しょうゆを～: xì dầu]' }
    },
    {
      word: '{見|み}つかります',
      partOfSpeech: 'verb',
      meaning: { vi: 'tìm thấy [かぎが～: chìa khóa]' }
    },
    {
      word: '{質|しつ}{問|もん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'hỏi, đặt câu hỏi' }
    },
    {
      word: '{差|さ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'che, dựng [かさを～: ô]' }
    },
    {
      word: '{細|ほそ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'mảnh, nhỏ (đường kính)' }
    },
    {
      word: '{太|ふと}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'to, dầy (đường kính)' }
    },
    {
      word: 'スポーツクラブ',
      partOfSpeech: 'noun',
      meaning: { vi: 'sports club - câu lạc bộ thể thao' }
    },
    {
      word: '{家|か}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đồ nội thất' }
    },
    {
      word: 'キー',
      partOfSpeech: 'noun',
      meaning: { vi: 'key - chìa khóa' }
    },
    {
      word: 'シートベルト',
      partOfSpeech: 'noun',
      meaning: { vi: 'seat belt - dây an toàn' }
    },
    {
      word: 'お{城|しろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thành, lâu đài' }
    },
    {
      word: '{説|せつ}{明|めい}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sách hướng dẫn' }
    },
    {
      word: '{図|ず}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hình vẽ minh họa' }
    },
    {
      word: '{線|せん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đường kẻ' }
    },
    {
      word: '{矢|や}{印|じるし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mũi tên (ký hiệu)' }
    },
    {
      word: '{黒|くろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu đen (danh từ)' }
    },
    {
      word: '{白|しろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu trắng (danh từ)' }
    },
    {
      word: '{赤|あか}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu đỏ (danh từ)' }
    },
    {
      word: '{青|あお}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu xanh (danh từ)' }
    },
    {
      word: '{紺|こん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu xanh sẫm (danh từ)' }
    },
    {
      word: '{黄|き}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu vàng (danh từ)' }
    },
    {
      word: '{茶|ちゃ}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu nâu (danh từ)' }
    },
    {
      word: 'しょうゆ',
      partOfSpeech: 'noun',
      meaning: { vi: 'xì dầu' }
    },
    {
      word: 'ソース',
      partOfSpeech: 'noun',
      meaning: { vi: 'sauce - nước sốt' }
    },
    {
      word: 'お{客|きゃく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vị khách [～さん: kính ngữ]' }
    },
    {
      word: '～か ～',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { vi: 'conjunction' },
      meaning: { vi: '~ hay ~' }
    },
    {
      word: 'ゆうべ',
      partOfSpeech: 'noun',
      meaning: { vi: 'tối qua' }
    },
    {
      word: 'さっき',
      partOfSpeech: 'adverb',
      meaning: { vi: 'lúc nãy' }
    },
    {
      word: '{茶|さ}{道|どう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trà đạo' }
    },
    {
      word: 'お{茶|ちゃ}をたてます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đánh trà (trong trà đạo)' }
    },
    {
      word: '{先|さき}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'trước, trước tiên' }
    },
    {
      word: '{載|の}せます',
      partOfSpeech: 'verb',
      meaning: { vi: 'để lên, đặt lên' }
    },
    {
      word: '{苦|にが}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'đắng' }
    },
    {
      word: '{親|おや}{子|こ}どんぶり',
      partOfSpeech: 'noun',
      meaning: { vi: 'cơm gà trứng (oyakodon)' }
    },
    {
      word: '{材|ざい}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nguyên liệu' }
    },
    {
      word: '～{分|ぶん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'phần ~ (lượng)' }
    },
    {
      word: '～グラム',
      partOfSpeech: 'suffix',
      meaning: { vi: 'gam (đơn vị khối lượng)' }
    },
    {
      word: '～{個|こ}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'cái (đếm vật nhỏ)' }
    },
    {
      word: '{玉|たま}ねぎ',
      partOfSpeech: 'noun',
      meaning: { vi: 'hành tây' }
    },
    {
      word: '4{分|ぶん}の1',
      reading: 'よんぶんのいち',
      partOfSpeech: 'noun',
      meaning: { vi: 'một phần tư' }
    },
    {
      word: '{調|ちょう}{味|み}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'gia vị' }
    },
    {
      word: '{適|てき}{当|とう}',
      partOfSpeech: 'adjective',
      meaning: { vi: 'thích hợp, vừa phải' }
    },
    {
      word: 'なべ',
      partOfSpeech: 'noun',
      meaning: { vi: 'nồi, chảo' }
    },
    {
      word: '{火|ひ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lửa' }
    },
    {
      word: '{火|ひ}にかけます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bắc lên bếp' }
    },
    {
      word: '{煮|に}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nấu, luộc, om' }
    },
    {
      word: '{煮|に}えます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'chín (thức ăn)' }
    },
    {
      word: 'どんぶり',
      partOfSpeech: 'noun',
      meaning: { vi: 'bát tô lớn' }
    },
    {
      word: '{経|た}ちます',
      partOfSpeech: 'verb',
      meaning: { vi: 'trôi qua [時間が～: thời gian]' }
    }
  ],
  phrases: [
    {
      word: 'これで いいですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Như thế này có được không?' }
    },
    {
      word: 'いかが ですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Như thế nào ạ?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson34-tea',
      title: { vi: 'Hãy làm theo đúng như tôi làm' },
      speakers: [
        { id: 'klara', name: 'クララ', gender: 'female' },
        { id: 'watanabe', name: '渡辺', gender: 'female' },
        { id: 'teacher', name: '茶道の先生', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'klara',
          ja: '{茶|ちゃ}{道|どう}を {一|いち}{度|ど} {見|み}て みたいんですが……。',
          meaning: { vi: 'Tôi muốn xem thử trà đạo một lần...' }
        },
        {
          speakerId: 'watanabe',
          ja: 'それなら {来|らい}{週|しゅう}の {土|ど}{曜|よう}{日|び}、{一|いっ}{緒|しょ}に {行|い}きませんか。',
          meaning: { vi: 'Thế thì thứ bảy tuần sau chị đi cùng với tôi không?' }
        },
        {
          speakerId: 'teacher',
          ja: '{渡|わた}{辺|なべ}さん、お{茶|ちゃ}を {点|た}てて ください。クララさん、どうぞ お{菓|か}{子|し}を。',
          meaning: { vi: 'Chị Watanabe, chị hãy đánh trà đi. Chị Klara, mời chị dùng bánh.' }
        },
        {
          speakerId: 'klara',
          ja: 'あ、お{菓|か}{子|し}を {先|さき}に いただくんですか。',
          meaning: { vi: 'Ôi, bánh ăn trước ạ?' }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。{甘|あま}い お{菓|か}{子|し}を {食|た}べた あとで お{茶|ちゃ}を {飲|の}むと、おいしいんですよ。',
          meaning: { vi: 'Vâng. Sau khi ăn bánh ngọt, uống trà thì mới ngon.' }
        },
        {
          speakerId: 'klara',
          ja: 'そうですか。',
          meaning: { vi: 'Thế ạ?' }
        },
        {
          speakerId: 'teacher',
          ja: 'では お{茶|ちゃ}を どうぞ。まず {右|みぎ}{手|て}で {茶|ちゃ}{碗|わん}を {持|も}って、{左|ひだり}{手|て}に {載|の}せます。それから {茶|ちゃ}{碗|わん}を 2{回|かい} {回|まわ}して {飲|の}みます。',
          meaning: {
            vi: 'Bây giờ mời uống trà. Trước hết cầm chén bằng tay phải, rồi đặt lên tay trái. Sau đó xoay chén 2 lần và uống.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'はい。',
          meaning: { vi: 'Vâng.' }
        },
        {
          speakerId: 'teacher',
          ja: 'では、{私|わたし}が やる とおりに、やって ください。',
          meaning: { vi: 'Nào, hãy làm theo đúng như tôi làm.' }
        },
        {
          speakerId: 'klara',
          ja: 'こう いう ふうで いいですか。',
          meaning: { vi: 'Thế này có được không ạ?' }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。いかがですか。',
          meaning: { vi: 'Vâng. Chị thấy thế nào?' }
        },
        {
          speakerId: 'klara',
          ja: '{少|すこ}し {苦|にが}いですが、おいしいです。',
          meaning: { vi: 'Tôi thấy hơi đắng, nhưng ngon.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N の／V-た とおりに、V',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}が {言|い}った とおりに、{書|か}いて ください。',
          meaning: { vi: 'Hãy viết đúng như thầy đã nói.' }
        },
        {
          ja: '{説|せつ}{明|めい}{書|しょ}の とおりに、{組|く}み{立|た}てて ください。',
          meaning: { vi: 'Hãy lắp ráp đúng theo sách hướng dẫn.' }
        }
      ],
      clozes: [
        {
          before: '{線|せん}',
          answer: 'の',
          after: ' とおりに、{紙|かみ}を {切|き}って ください。',
          distractors: ['な', 'に', 'を'],
          meaning: { vi: 'Hãy cắt giấy theo đúng đường kẻ.' }
        },
        {
          before: '{私|わたし}が ',
          answer: 'やった',
          after: ' とおりに、やって ください。',
          distractors: ['やる', 'やって', 'やりた'],
          meaning: { vi: 'Hãy làm đúng như tôi đã làm.' }
        },
        {
          before: '{説|せつ}{明|めい}{書|しょ}の ',
          answer: 'とおりに',
          after: '、{家|か}{具|ぐ}を {組|く}み{立|た}てました。',
          distractors: ['ために', 'あとで', 'まえに'],
          meaning: { vi: 'Tôi đã lắp đồ nội thất theo đúng sách hướng dẫn.' }
        }
      ],
      highlights: ['とおり', 'に'],
      title: { vi: 'Làm theo đúng (〜とおりに)' },
      explanation: {
        vi: 'V-た / N の + とおりに: làm đúng như điều đã thấy, đã nghe, hoặc đúng như N chỉ dẫn. とおり là danh từ, có thể kết hợp với この/その/あの.'
      },
      examples: [
        {
          ja: '{線|せん}の とおりに、{紙|かみ}を {切|き}って ください。',
          meaning: { vi: 'Hãy cắt giấy theo đường kẻ.' }
        },
        {
          ja: '{私|わたし}が やった とおりに、やって ください。',
          meaning: { vi: 'Hãy làm theo đúng như tôi đã làm.' }
        },
        {
          ja: '{説|せつ}{明|めい}{書|しょ}の とおりに、{家|か}{具|ぐ}を {組|く}み{立|た}てました。',
          meaning: { vi: 'Tôi lắp đồ nội thất theo sách hướng dẫn.' }
        },
        {
          ja: 'この とおりに、{書|か}いて ください。',
          meaning: { vi: 'Hãy viết đúng như thế này.' }
        }
      ]
    },
    {
      pattern: 'N の／V-た あとで、V',
      flashcardSentences: [
        {
          ja: '{授|じゅ}{業|ぎょう}の あとで、{図|と}{書|しょ}{館|かん}へ {行|い}きます。',
          meaning: { vi: 'Sau giờ học tôi sẽ đến thư viện.' }
        },
        {
          ja: '{仕|し}{事|ごと}が {終|お}わった あとで、{飲|の}みに {行|い}きます。',
          meaning: { vi: 'Sau khi xong việc, tôi đi uống rượu.' }
        }
      ],
      clozes: [
        {
          before: '{仕|し}{事|ごと}',
          answer: 'の',
          after: ' あとで、{飲|の}みに {行|い}きませんか。',
          distractors: ['な', 'に', 'を'],
          meaning: { vi: 'Sau giờ làm, đi uống một chút không?' }
        },
        {
          before: '{新|あたら}しい のを ',
          answer: '{買|か}った',
          after: ' あとで、なくした {時|と}{計|けい}が {見|み}つかりました。',
          distractors: ['{買|か}う', '{買|か}って', '{買|か}わない'],
          meaning: { vi: 'Sau khi mua cái mới thì tôi lại tìm thấy cái đồng hồ bị mất.' }
        },
        {
          before: 'しょうゆは {砂|さ}{糖|とう}を {入|い}れた ',
          answer: 'あとで',
          after: '、{入|い}れるんですよ。',
          distractors: ['まえに', 'とおりに', 'ながら'],
          meaning: { vi: 'Xì dầu thì cho vào sau khi đã cho đường nhé.' }
        }
      ],
      highlights: ['あと', 'で'],
      title: { vi: 'Sau khi (〜あとで)' },
      explanation: {
        vi: 'A あとで、B: A xảy ra trước, B sau. Ngược với まえに. Động từ ở vế A luôn ở thể た ({食|た}べた あとで), danh từ thì thêm の ({仕|し}{事|ごと}の あとで), bất kể thì ở cuối câu. 〜てから nói phải xong A rồi mới bắt đầu B. Còn あとで chỉ nói thứ tự trước sau, và B có thể xảy ra lâu sau A.'
      },

      examples: [
        {
          ja: '{仕|し}{事|ごと}の あとで、{飲|の}みに {行|い}きませんか。',
          meaning: { vi: 'Sau khi xong việc anh/chị có đi uống với tôi không?' }
        },
        {
          ja: '{食|しょく}{事|じ}の あとで、{歯|は}を {磨|みが}きます。',
          meaning: { vi: 'Sau khi ăn cơm tôi đánh răng.' }
        },
        {
          ja: '{新|あたら}しい のを {買|か}った あとで、なくした {時|と}{計|けい}が {見|み}つかりました。',
          meaning: { vi: 'Sau khi mua cái mới thì tôi tìm thấy đồng hồ đã mất.' }
        },
        {
          ja: 'しょうゆは {砂|さ}{糖|とう}を {入|い}れた あとで、{入|い}れるんですよ。',
          meaning: { vi: 'Xì dầu thì cho vào sau khi đã cho đường.' }
        }
      ]
    },
    {
      pattern: 'V-て ＋ V',
      flashcardSentences: [
        {
          ja: '{傘|かさ}を {持|も}って {出|で}かけます。',
          meaning: { vi: 'Tôi mang ô theo khi ra ngoài.' }
        }
      ],
      clozes: [
        {
          before: 'しょうゆを ',
          answer: 'つけて',
          after: ' {食|た}べます。',
          distractors: ['つけないで', 'つけた', 'つける'],
          meaning: { vi: 'Tôi chấm xì dầu rồi ăn.' }
        },
        {
          before: '{砂|さ}{糖|とう}を ',
          answer: '{入|い}れて',
          after: ' {飲|の}みます。',
          distractors: ['{入|い}って', '{入|い}れった', '{入|い}れないで'],
          meaning: { vi: 'Tôi cho đường vào rồi uống.' }
        },
        {
          before: 'シートベルトを ',
          answer: 'して',
          after: ' {運|うん}{転|てん}します。',
          distractors: ['しって', 'すて', 'しないで'],
          meaning: { vi: 'Tôi thắt dây an toàn rồi lái xe.' }
        }
      ],
      highlights: ['て'],
      title: { vi: 'Hành động kèm theo (V-て + V)' },
      explanation: {
        vi: 'V1-て V2 cho biết V2 được thực hiện kèm hành động hoặc trạng thái V1. Chủ thể của cả hai động từ giống nhau.'
      },
      examples: [
        { ja: 'しょうゆを つけて {食|た}べます。', meaning: { vi: 'Tôi chấm xì dầu rồi ăn.' } },
        {
          ja: '{砂|さ}{糖|とう}を {入|い}れて {飲|の}みます。',
          meaning: { vi: 'Tôi cho đường vào rồi uống.' }
        },
        {
          ja: 'シートベルトを して {運|うん}{転|てん}します。',
          meaning: { vi: 'Tôi thắt dây an toàn rồi lái xe.' }
        }
      ]
    },
    {
      pattern: 'V-ないで ＋ V',
      flashcardSentences: [
        {
          ja: '{砂|さ}{糖|とう}を {入|い}れないで コーヒーを {飲|の}みます。',
          meaning: { vi: 'Tôi uống cà phê không cho đường.' }
        }
      ],
      clozes: [
        {
          before: 'しょうゆを ',
          answer: 'つけないで',
          after: ' {食|た}べます。',
          distractors: ['つけなくて', 'つけて', 'つけなかった'],
          meaning: { vi: 'Tôi ăn mà không chấm xì dầu.' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}は どこも ',
          answer: '{行|い}かないで',
          after: '、うちで ゆっくり {休|やす}みます。',
          distractors: ['{行|い}きないで', '{行|い}かなくて', '{行|い}って'],
          meaning: { vi: 'Chủ nhật tôi không đi đâu mà ở nhà nghỉ ngơi thong thả.' }
        },
        {
          before: '{最|さい}{近|きん} エレベーターに ',
          answer: '{乗|の}らないで',
          after: '、{階|かい}{段|だん}を {使|つか}って います。',
          distractors: ['{乗|の}りないで', '{乗|の}らなくて', '{乗|の}って'],
          meaning: { vi: 'Dạo này tôi không đi thang máy mà đi cầu thang bộ.' }
        }
      ],
      highlights: ['ない', 'で'],
      title: { vi: 'Không làm mà (V-ないで + V)' },
      explanation: {
        vi: 'V-ないで V2 nghĩa là làm V2 mà không làm V1, hoặc chọn V2 thay V1 khi không thể làm đồng thời.'
      },
      examples: [
        {
          ja: 'しょうゆを つけないで {食|た}べます。',
          meaning: { vi: 'Tôi ăn mà không chấm xì dầu.' }
        },
        {
          ja: '{砂|さ}{糖|とう}を {入|い}れないで {飲|の}みます。',
          meaning: { vi: 'Tôi uống mà không cho đường.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は どこも {行|い}かないで、うちで ゆっくり {休|やす}みます。',
          meaning: { vi: 'Chủ nhật tôi không đi đâu mà ở nhà nghỉ ngơi.' }
        },
        {
          ja: '{最|さい}{近|きん} エレベーターに {乗|の}らないで、{階|かい}{段|だん}を {使|つか}って います。',
          meaning: { vi: 'Gần đây tôi không đi thang máy mà đi cầu thang bộ.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson34-oyakodon',
      title: { vi: 'Nấu oyakodon' },
      titleJa: '{親|おや}{子|こ}どんぶりの {作|つく}り{方|かた}',

      lines: [
        {
          ja: '{今日|きょう}は {親|おや}{子|こ}どんぶりを {作|つく}ります。{材|ざい}{料|りょう}は {鶏|とり}{肉|にく} 200グラム、{玉|たま}ねぎ 1{個|こ}、{卵|たまご} 3{個|こ}です。',
          meaning: {
            vi: 'Hôm nay tôi nấu oyakodon. Nguyên liệu gồm 200 gam thịt gà, 1 củ hành tây và 3 quả trứng.'
          }
        },
        {
          ja: '{鶏|とり}{肉|にく}と {玉|たま}ねぎを {適|てき}{当|とう}な {大|おお}きさに {切|き}って、なべに {入|い}れます。',
          meaning: { vi: 'Thái gà và hành tây vừa miệng, cho vào nồi.' }
        },
        {
          ja: '{調|ちょう}{味|み}{料|りょう}を {入|い}れて {火|ひ}に かけ、{煮|に}えたら {卵|たまご}を {入|い}れて ください。',
          meaning: { vi: 'Cho gia vị, bắc lên bếp, khi chín thì cho trứng vào.' }
        },
        {
          ja: 'ご{飯|はん}の {上|うえ}に {載|の}せて、どんぶりで {食|た}べます。',
          meaning: { vi: 'Để lên cơm và ăn bằng bát tô lớn.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Công thức dùng bao nhiêu gam thịt gà?' },
          ja: '{鶏|とり}{肉|にく}は {何|なん}グラムですか。',

          choices: [
            { id: 'a', label: { vi: '200 gam' }, ja: '200グラム' },
            { id: 'b', label: { vi: '100 gam' }, ja: '100グラム' },
            { id: 'c', label: { vi: '300 gam' }, ja: '300グラム' },
            { id: 'd', label: { vi: '400 gam' }, ja: '400グラム' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Khi nào cho trứng vào?' },
          ja: '{卵|たまご}は いつ {入|い}れますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Sau khi chín' },
              ja: '{煮|に}えたら'
            },
            {
              id: 'b',
              label: { vi: 'Trước khi nấu' },
              ja: '{火|ひ}に かける {前|まえ}'
            },
            {
              id: 'c',
              label: { vi: 'Trước khi cho gia vị' },
              ja: '{調|ちょう}{味|み}{料|りょう}の {前|まえ}'
            },
            {
              id: 'd',
              label: { vi: 'Sau khi để lên cơm' },
              ja: 'ご{飯|はん}に {載|の}せた あと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Ăn bằng loại bát nào?' },
          ja: '{何|なに}で {食|た}べますか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Bát tô lớn (donburi)' },
              ja: 'どんぶり'
            },
            {
              id: 'b',
              label: { vi: 'Chén trà' },
              ja: '{茶|ちゃ}{碗|わん}'
            },
            { id: 'c', label: { vi: 'Cốc nhỏ' }, ja: 'コップ' },
            { id: 'd', label: { vi: 'Chảo rán' }, ja: 'フライパン' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Động từ nấu ăn' },
      includeInQuiz: false,
      items: [
        {
          word: '{煮|に}る',
          partOfSpeech: 'verb',
          meaning: { vi: 'nấu, om' }
        },
        {
          word: '{焼|や}く',
          partOfSpeech: 'verb',
          meaning: { vi: 'nướng, rán' }
        },
        {
          word: '{揚|あ}げる',
          partOfSpeech: 'verb',
          meaning: { vi: 'chiên ngập dầu, rán' }
        },
        {
          word: '{炒|いた}める',
          partOfSpeech: 'verb',
          meaning: { vi: 'xào' }
        },
        {
          word: 'ゆでる',
          partOfSpeech: 'verb',
          meaning: { vi: 'luộc' }
        },
        {
          word: '{蒸|む}す',
          partOfSpeech: 'verb',
          meaning: { vi: 'hấp (đồ ăn)' }
        },
        {
          word: '{炊|た}く',
          partOfSpeech: 'verb',
          meaning: { vi: 'nấu cơm' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Gia vị' },
      includeInQuiz: false,
      items: [
        {
          word: '{砂|さ}{糖|とう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'đường (gia vị)' }
        },
        {
          word: '{塩|しお}',
          partOfSpeech: 'noun',
          meaning: { vi: 'muối' }
        },
        {
          word: '{酢|す}',
          partOfSpeech: 'noun',
          meaning: { vi: 'giấm' }
        },
        {
          word: 'みそ',
          partOfSpeech: 'noun',
          meaning: { vi: 'miso (tương Nhật)' }
        },
        {
          word: '{油|あぶら}',
          partOfSpeech: 'noun',
          meaning: { vi: 'dầu ăn' }
        }
      ]
    }
  ]
};
