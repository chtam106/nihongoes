import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 34 (とおりに, あとで, V-て, V-ないで). */
export const n4Lesson34: Lesson<Bilingual> = {
  id: 'lesson-34',
  number: 34,
  title: {
    vi: 'Làm theo đúng như tôi đã chỉ',
    en: 'Do it just as I showed you'
  },
  focus: {
    vi: 'Làm theo 〜とおりに, trình tự với 〜あとで, kết hợp hành động với V-て, và chọn phương án với V-ないで.',
    en: 'Follow instructions with 〜とおりに, put actions in order with 〜あとで, combine actions with V-て, and choose one thing over another with V-ないで.'
  },
  vocab: [
    {
      word: '{磨|みが}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đánh [răng], đánh bóng',
        en: 'to brush [teeth], to polish'
      }
    },
    {
      word: '{組|く}み{立|た}てます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lắp ráp',
        en: 'to assemble, to put together'
      }
    },
    {
      word: '{折|お}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gập, bẻ',
        en: 'to fold, to snap'
      }
    },
    {
      word: '{気|き}がつきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'để ý, chú ý [忘れ物に～: đồ để quên]',
        en: 'to notice [忘れ物に～: something left behind]'
      }
    },
    {
      word: 'つけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chấm, cho vào [しょうゆを～: xì dầu]',
        en: 'to dip in, to add [しょうゆを～: soy sauce]'
      }
    },
    {
      word: '{見|み}つかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tìm thấy [かぎが～: chìa khóa]',
        en: 'to be found [かぎが～: a key]'
      }
    },
    {
      word: '{質|しつ}{問|もん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hỏi, đặt câu hỏi',
        en: 'to ask a question'
      }
    },
    {
      word: '{差|さ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'che, dựng [かさを～: ô]',
        en: 'to put up, to hold up [かさを～: an umbrella]'
      }
    },
    {
      word: '{細|ほそ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mảnh, nhỏ (đường kính)',
        en: 'thin (in diameter)'
      }
    },
    {
      word: '{太|ふと}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'to, dầy (đường kính)',
        en: 'thick (in diameter)'
      }
    },
    {
      word: 'スポーツクラブ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sports club - câu lạc bộ thể thao',
        en: 'sports club'
      }
    },
    {
      word: '{家|か}{具|ぐ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ nội thất',
        en: 'furniture'
      }
    },
    {
      word: 'キー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'key - chìa khóa',
        en: 'key'
      }
    },
    {
      word: 'シートベルト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'seat belt - dây an toàn',
        en: 'seat belt'
      }
    },
    {
      word: 'お{城|しろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thành, lâu đài',
        en: 'castle'
      }
    },
    {
      word: '{説|せつ}{明|めい}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sách hướng dẫn',
        en: 'instruction manual'
      }
    },
    {
      word: '{図|ず}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hình vẽ minh họa',
        en: 'diagram, figure'
      }
    },
    {
      word: '{線|せん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đường kẻ',
        en: 'line (drawn)'
      }
    },
    {
      word: '{矢|や}{印|じるし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mũi tên (ký hiệu)',
        en: 'arrow (symbol)'
      }
    },
    {
      word: '{黒|くろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu đen (danh từ)',
        en: 'black (noun)'
      }
    },
    {
      word: '{白|しろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu trắng (danh từ)',
        en: 'white (noun)'
      }
    },
    {
      word: '{赤|あか}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu đỏ (danh từ)',
        en: 'red (noun)'
      }
    },
    {
      word: '{青|あお}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu xanh (danh từ)',
        en: 'blue (noun)'
      }
    },
    {
      word: '{紺|こん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu xanh sẫm (danh từ)',
        en: 'navy blue, dark blue (noun)'
      }
    },
    {
      word: '{黄|き}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu vàng (danh từ)',
        en: 'yellow (noun)'
      }
    },
    {
      word: '{茶|ちゃ}{色|いろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu nâu (danh từ)',
        en: 'brown (noun)'
      }
    },
    {
      word: 'しょうゆ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xì dầu',
        en: 'soy sauce'
      }
    },
    {
      word: 'ソース',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sauce - nước sốt',
        en: 'sauce'
      }
    },
    {
      word: 'お{客|きゃく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vị khách [～さん: kính ngữ]',
        en: 'guest, customer [～さん: respectful]'
      }
    },
    {
      word: '～か ～',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: '~ hay ~',
        en: '~ or ~'
      }
    },
    {
      word: 'ゆうべ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tối qua',
        en: 'last night'
      }
    },
    {
      word: 'さっき',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'lúc nãy',
        en: 'a little while ago'
      }
    },
    {
      word: '{茶|さ}{道|どう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trà đạo',
        en: 'tea ceremony'
      }
    },
    {
      word: 'お{茶|ちゃ}をたてます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đánh trà (trong trà đạo)',
        en: 'to make tea by whisking it (in a tea ceremony)'
      }
    },
    {
      word: '{先|さき}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trước, trước tiên',
        en: 'first, ahead of something else'
      }
    },
    {
      word: '{載|の}せます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'để lên, đặt lên',
        en: 'to place on, to put on top'
      }
    },
    {
      word: '{苦|にが}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đắng',
        en: 'bitter'
      }
    },
    {
      word: '{親|おや}{子|こ}どんぶり',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cơm gà trứng (oyakodon)',
        en: 'chicken and egg rice bowl (oyakodon)'
      }
    },
    {
      word: '{材|ざい}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nguyên liệu',
        en: 'ingredients, materials'
      }
    },
    {
      word: '～{分|ぶん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'phần ~ (lượng)',
        en: 'portion for ~ (amount)'
      }
    },
    {
      word: '～グラム',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'gam (đơn vị khối lượng)',
        en: '~ grams (unit of weight)'
      }
    },
    {
      word: '～{個|こ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'cái (đếm vật nhỏ)',
        en: 'counter for small objects'
      }
    },
    {
      word: '{玉|たま}ねぎ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hành tây',
        en: 'onion'
      }
    },
    {
      word: '４{分|ぶん}の１',
      reading: 'よんぶんのいち',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'một phần tư',
        en: 'one quarter'
      }
    },
    {
      word: '{調|ちょう}{味|み}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gia vị',
        en: 'seasoning'
      }
    },
    {
      word: '{適|てき}{当|とう}',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'thích hợp, vừa phải',
        en: 'suitable, appropriate'
      }
    },
    {
      word: 'なべ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nồi, chảo',
        en: 'pot, pan'
      }
    },
    {
      word: '{火|ひ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lửa',
        en: 'fire, flame'
      }
    },
    {
      word: '{火|ひ}にかけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bắc lên bếp',
        en: 'to put on the stove, to put over heat'
      }
    },
    {
      word: '{煮|に}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nấu, luộc, om',
        en: 'to boil, to simmer, to stew'
      }
    },
    {
      word: '{煮|に}えます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'chín (thức ăn)',
        en: 'to be cooked, to be done (boiled or simmered food)'
      }
    },
    {
      word: '{炒|いた}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xào',
        en: 'to stir-fry'
      }
    },
    {
      word: '{揚|あ}げます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chiên (ngập dầu), rán',
        en: 'to deep-fry'
      }
    },
    {
      word: '{油|あぶら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dầu ăn',
        en: 'cooking oil'
      }
    },
    {
      word: 'どんぶり',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bát tô lớn',
        en: 'large bowl'
      }
    },
    {
      word: '{経|た}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trôi qua [時間が～: thời gian]',
        en: 'to pass [時間が～: time]'
      }
    }
  ],
  phrases: [
    {
      word: 'これで いいですか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Như thế này có được không?',
        en: 'Is this all right?'
      }
    },
    {
      word: 'いかが ですか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Như thế nào ạ?',
        en: 'How is it? (polite)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson34-tea',
      title: {
        vi: 'Hãy làm theo đúng như tôi làm',
        en: 'Please do exactly as I do'
      },
      speakers: [
        {
          id: 'klara',
          name: 'クララ',
          gender: 'female'
        },
        {
          id: 'watanabe',
          name: '渡辺',
          gender: 'female'
        },
        {
          id: 'teacher',
          name: '茶道の先生',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'klara',
          ja: '{茶|ちゃ}{道|どう}を {一|いち}{度|ど} {見|み}て みたいんですが……。',
          meaning: {
            vi: 'Tôi muốn xem thử trà đạo một lần...',
            en: "I'd like to see a tea ceremony once..."
          }
        },
        {
          speakerId: 'watanabe',
          ja: 'それなら {来|らい}{週|しゅう}の {土|ど}{曜|よう}{日|び}、{一|いっ}{緒|しょ}に {行|い}きませんか。',
          meaning: {
            vi: 'Thế thì thứ bảy tuần sau chị đi cùng với tôi không?',
            en: 'In that case, would you like to go with me on Saturday of next week?'
          }
        },
        {
          speakerId: 'teacher',
          ja: '{渡|わた}{辺|なべ}さん、お{茶|ちゃ}を {点|た}てて ください。クララさん、どうぞ お{菓|か}{子|し}を。',
          meaning: {
            vi: 'Chị Watanabe, chị hãy đánh trà đi. Chị Klara, mời chị dùng bánh.',
            en: 'Ms. Watanabe, please make the tea. Klara, please have some sweets.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'あ、お{菓|か}{子|し}を {先|さき}に いただくんですか。',
          meaning: {
            vi: 'Ôi, bánh ăn trước ạ?',
            en: 'Oh, do we eat the sweets first?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。{甘|あま}い お{菓|か}{子|し}を {食|た}べた あとで お{茶|ちゃ}を {飲|の}むと、おいしいんですよ。',
          meaning: {
            vi: 'Vâng. Sau khi ăn bánh ngọt, uống trà thì mới ngon.',
            en: 'Yes. The tea tastes good when you drink it after eating something sweet.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'そうですか。',
          meaning: {
            vi: 'Thế ạ?',
            en: 'I see.'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'では お{茶|ちゃ}を どうぞ。まず {右|みぎ}{手|て}で {茶|ちゃ}{碗|わん}を {持|も}って、{左|ひだり}{手|て}に {載|の}せます。それから {茶|ちゃ}{碗|わん}を ２{回|かい} {回|まわ}して {飲|の}みます。',
          meaning: {
            vi: 'Bây giờ mời uống trà. Trước hết cầm chén bằng tay phải, rồi đặt lên tay trái. Sau đó xoay chén 2 lần và uống.',
            en: 'Now, please have some tea. First, pick up the bowl with your right hand and place it on your left hand. Then turn the bowl twice and drink.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'はい。',
          meaning: {
            vi: 'Vâng.',
            en: 'All right.'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'では、{私|わたし}が やる とおりに、やって ください。',
          meaning: {
            vi: 'Nào, hãy làm theo đúng như tôi làm.',
            en: 'Now, please do exactly as I do.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'こう いう ふうで いいですか。',
          meaning: {
            vi: 'Thế này có được không ạ?',
            en: 'Is it all right like this?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。いかがですか。',
          meaning: {
            vi: 'Vâng. Chị thấy thế nào?',
            en: 'Yes. How is it?'
          }
        },
        {
          speakerId: 'klara',
          ja: '{少|すこ}し {苦|にが}いですが、おいしいです。',
          meaning: {
            vi: 'Tôi thấy hơi đắng, nhưng ngon.',
            en: "It's a little bitter, but it's delicious."
          }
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
          meaning: {
            vi: 'Hãy viết đúng như thầy đã nói.',
            en: 'Please write it just as the teacher said.'
          }
        },
        {
          ja: '{説|せつ}{明|めい}{書|しょ}の とおりに、{組|く}み{立|た}てて ください。',
          meaning: {
            vi: 'Hãy lắp ráp đúng theo sách hướng dẫn.',
            en: 'Please assemble it exactly as the instruction manual says.'
          }
        }
      ],
      clozes: [
        {
          before: '{線|せん}',
          answer: 'の',
          after: ' とおりに、{紙|かみ}を {切|き}って ください。',
          distractors: ['な', 'に', 'を'],
          meaning: {
            vi: 'Hãy cắt giấy theo đúng đường kẻ.',
            en: 'Please cut the paper exactly along the line.'
          }
        },
        {
          before: '{私|わたし}が ',
          answer: 'やった',
          after: ' とおりに、やって ください。',
          distractors: ['やる', 'やって', 'やりた'],
          meaning: {
            vi: 'Hãy làm đúng như tôi đã làm.',
            en: 'Please do it just as I did.'
          }
        },
        {
          before: '{説|せつ}{明|めい}{書|しょ}の ',
          answer: 'とおりに',
          after: '、{家|か}{具|ぐ}を {組|く}み{立|た}てました。',
          distractors: ['ために', 'あとで', 'まえに'],
          meaning: {
            vi: 'Tôi đã lắp đồ nội thất theo đúng sách hướng dẫn.',
            en: 'I assembled the furniture exactly as the instruction manual said.'
          }
        }
      ],
      title: {
        vi: 'Làm theo đúng (〜とおりに)',
        en: 'Doing exactly as shown or told (〜とおりに)'
      },
      explanation: {
        vi: 'V-た / N の + とおりに: làm đúng như điều đã thấy, đã nghe, hoặc đúng như N chỉ dẫn. とおり là danh từ, có thể kết hợp với この/その/あの.',
        en: 'V-た / N の + とおりに: do something exactly as you saw or heard it, or exactly as N shows. とおり is a noun, so it can also follow この/その/あの.'
      },
      examples: [
        {
          ja: '{線|せん}の とおりに、{紙|かみ}を {切|き}って ください。',
          meaning: {
            vi: 'Hãy cắt giấy theo đường kẻ.',
            en: 'Please cut the paper along the line.'
          }
        },
        {
          ja: '{私|わたし}が やった とおりに、やって ください。',
          meaning: {
            vi: 'Hãy làm theo đúng như tôi đã làm.',
            en: 'Please do exactly as I did.'
          }
        },
        {
          ja: '{説|せつ}{明|めい}{書|しょ}の とおりに、{家|か}{具|ぐ}を {組|く}み{立|た}てました。',
          meaning: {
            vi: 'Tôi lắp đồ nội thất theo sách hướng dẫn.',
            en: 'I assembled the furniture according to the instruction manual.'
          }
        },
        {
          ja: 'この とおりに、{書|か}いて ください。',
          meaning: {
            vi: 'Hãy viết đúng như thế này.',
            en: 'Please write it exactly like this.'
          }
        }
      ]
    },
    {
      pattern: 'N の／V-た あとで、V',
      flashcardSentences: [
        {
          ja: '{授|じゅ}{業|ぎょう}の あとで、{図|と}{書|しょ}{館|かん}へ {行|い}きます。',
          meaning: {
            vi: 'Sau giờ học tôi sẽ đến thư viện.',
            en: "I'll go to the library after class."
          }
        },
        {
          ja: '{仕|し}{事|ごと}が {終|お}わった あとで、{飲|の}みに {行|い}きます。',
          meaning: {
            vi: 'Sau khi xong việc, tôi đi uống rượu.',
            en: "I'll go for a drink after I finish work."
          }
        }
      ],
      clozes: [
        {
          before: '{仕|し}{事|ごと}',
          answer: 'の',
          after: ' あとで、{飲|の}みに {行|い}きませんか。',
          distractors: ['な', 'に', 'を'],
          meaning: {
            vi: 'Sau giờ làm, đi uống một chút không?',
            en: 'Would you like to go for a drink after work?'
          }
        },
        {
          before: '{新|あたら}しい のを ',
          answer: '{買|か}った',
          after: ' あとで、なくした {時|と}{計|けい}が {見|み}つかりました。',
          distractors: ['{買|か}う', '{買|か}って', '{買|か}わない'],
          meaning: {
            vi: 'Sau khi mua cái mới thì tôi lại tìm thấy cái đồng hồ bị mất.',
            en: 'After I bought a new one, I found the watch I had lost.'
          }
        },
        {
          before: 'しょうゆは {砂|さ}{糖|とう}を {入|い}れた ',
          answer: 'あとで',
          after: '、{入|い}れるんですよ。',
          distractors: ['まえに', 'とおりに', 'ながら'],
          meaning: {
            vi: 'Xì dầu thì cho vào sau khi đã cho đường nhé.',
            en: "You add the soy sauce after you've put in the sugar."
          }
        }
      ],
      title: {
        vi: 'Sau khi (〜あとで)',
        en: 'After (〜あとで)'
      },
      explanation: {
        vi: 'A あとで、B: A xảy ra trước, B sau. Ngược với まえに. Động từ ở vế A luôn ở thể た ({食|た}べた あとで), danh từ thì thêm の ({仕|し}{事|ごと}の あとで), bất kể thì ở cuối câu. 〜てから nói phải xong A rồi mới bắt đầu B. Còn あとで chỉ nói thứ tự trước sau, và B có thể xảy ra lâu sau A.',
        en: 'A あとで、B: A happens first, then B. It is the opposite of まえに. A verb in A is always in the た form ({食|た}べた あとで), and a noun takes の ({仕|し}{事|ごと}の あとで), whatever the tense at the end of the sentence. 〜てから says that B starts only once A is finished. あとで only gives the order, and B may happen long after A.'
      },

      examples: [
        {
          ja: '{仕|し}{事|ごと}の あとで、{飲|の}みに {行|い}きませんか。',
          meaning: {
            vi: 'Sau khi xong việc anh/chị có đi uống với tôi không?',
            en: 'Would you like to go for a drink with me after work?'
          }
        },
        {
          ja: '{食|しょく}{事|じ}の あとで、{歯|は}を {磨|みが}きます。',
          meaning: {
            vi: 'Sau khi ăn cơm tôi đánh răng.',
            en: 'I brush my teeth after meals.'
          }
        },
        {
          ja: '{新|あたら}しい のを {買|か}った あとで、なくした {時|と}{計|けい}が {見|み}つかりました。',
          meaning: {
            vi: 'Sau khi mua cái mới thì tôi tìm thấy đồng hồ đã mất.',
            en: 'After buying a new one, I found the watch I had lost.'
          }
        },
        {
          ja: 'しょうゆは {砂|さ}{糖|とう}を {入|い}れた あとで、{入|い}れるんですよ。',
          meaning: {
            vi: 'Xì dầu thì cho vào sau khi đã cho đường.',
            en: 'You add the soy sauce after putting in the sugar.'
          }
        }
      ]
    },
    {
      pattern: 'V-て ＋ V',
      flashcardSentences: [
        {
          ja: '{傘|かさ}を {持|も}って {出|で}かけます。',
          meaning: {
            vi: 'Tôi mang ô theo khi ra ngoài.',
            en: 'I take an umbrella with me when I go out.'
          }
        }
      ],
      clozes: [
        {
          before: 'しょうゆを ',
          answer: 'つけて',
          after: ' {食|た}べます。',
          distractors: ['つけないで', 'つけた', 'つける'],
          meaning: {
            vi: 'Tôi chấm xì dầu rồi ăn.',
            en: 'I eat it dipped in soy sauce.'
          }
        },
        {
          before: '{砂|さ}{糖|とう}を ',
          answer: '{入|い}れて',
          after: ' {飲|の}みます。',
          distractors: ['{入|い}って', '{入|い}れった', '{入|い}れないで'],
          meaning: {
            vi: 'Tôi cho đường vào rồi uống.',
            en: 'I drink it with sugar in it.'
          }
        },
        {
          before: 'シートベルトを ',
          answer: 'して',
          after: ' {運|うん}{転|てん}します。',
          distractors: ['しって', 'すて', 'しないで'],
          meaning: {
            vi: 'Tôi thắt dây an toàn rồi lái xe.',
            en: 'I drive with my seat belt on.'
          }
        }
      ],
      title: {
        vi: 'Hành động kèm theo (V-て + V)',
        en: 'Accompanying action (V-て + V)'
      },
      explanation: {
        vi: 'V1-て V2 cho biết V2 được thực hiện kèm hành động hoặc trạng thái V1. Chủ thể của cả hai động từ giống nhau.',
        en: 'V1-て V2 says that V2 is done together with the action or state of V1. Both verbs have the same subject.'
      },
      examples: [
        {
          ja: 'しょうゆを つけて {食|た}べます。',
          meaning: {
            vi: 'Tôi chấm xì dầu rồi ăn.',
            en: 'I eat it dipped in soy sauce.'
          }
        },
        {
          ja: '{砂|さ}{糖|とう}を {入|い}れて {飲|の}みます。',
          meaning: {
            vi: 'Tôi cho đường vào rồi uống.',
            en: 'I drink it with sugar in it.'
          }
        },
        {
          ja: 'シートベルトを して {運|うん}{転|てん}します。',
          meaning: {
            vi: 'Tôi thắt dây an toàn rồi lái xe.',
            en: 'I drive with my seat belt on.'
          }
        }
      ]
    },
    {
      pattern: 'V-ないで ＋ V',
      flashcardSentences: [
        {
          ja: '{砂|さ}{糖|とう}を {入|い}れないで コーヒーを {飲|の}みます。',
          meaning: {
            vi: 'Tôi uống cà phê không cho đường.',
            en: 'I drink coffee without sugar.'
          }
        }
      ],
      clozes: [
        {
          before: 'しょうゆを ',
          answer: 'つけないで',
          after: ' {食|た}べます。',
          distractors: ['つけなくて', 'つけて', 'つけなかった'],
          meaning: {
            vi: 'Tôi ăn mà không chấm xì dầu.',
            en: 'I eat it without dipping it in soy sauce.'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}は どこも ',
          answer: '{行|い}かないで',
          after: '、{家|うち}で ゆっくり {休|やす}みます。',
          distractors: ['{行|い}きないで', '{行|い}かなくて', '{行|い}って'],
          meaning: {
            vi: 'Chủ nhật tôi không đi đâu mà ở nhà nghỉ ngơi thong thả.',
            en: "On Sundays I don't go anywhere. I stay home and take it easy."
          }
        },
        {
          before: '{最|さい}{近|きん} エレベーターに ',
          answer: '{乗|の}らないで',
          after: '、{階|かい}{段|だん}を {使|つか}って います。',
          distractors: ['{乗|の}りないで', '{乗|の}らなくて', '{乗|の}って'],
          meaning: {
            vi: 'Dạo này tôi không đi thang máy mà đi cầu thang bộ.',
            en: "Lately I've been using the stairs instead of taking the elevator."
          }
        }
      ],
      title: {
        vi: 'Không làm mà (V-ないで + V)',
        en: 'Without doing, instead of doing (V-ないで + V)'
      },
      explanation: {
        vi: 'V-ないで V2 nghĩa là làm V2 mà không làm V1, hoặc chọn V2 thay V1 khi không thể làm đồng thời.',
        en: 'V1-ないで V2 means doing V2 without doing V1, or choosing V2 instead of V1 when you cannot do both.'
      },
      examples: [
        {
          ja: 'しょうゆを つけないで {食|た}べます。',
          meaning: {
            vi: 'Tôi ăn mà không chấm xì dầu.',
            en: 'I eat it without dipping it in soy sauce.'
          }
        },
        {
          ja: '{砂|さ}{糖|とう}を {入|い}れないで {飲|の}みます。',
          meaning: {
            vi: 'Tôi uống mà không cho đường.',
            en: 'I drink it without sugar.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は どこも {行|い}かないで、{家|うち}で ゆっくり {休|やす}みます。',
          meaning: {
            vi: 'Chủ nhật tôi không đi đâu mà ở nhà nghỉ ngơi.',
            en: "On Sundays I don't go anywhere. I stay home and rest."
          }
        },
        {
          ja: '{最|さい}{近|きん} エレベーターに {乗|の}らないで、{階|かい}{段|だん}を {使|つか}って います。',
          meaning: {
            vi: 'Gần đây tôi không đi thang máy mà đi cầu thang bộ.',
            en: "Recently I've been using the stairs instead of taking the elevator."
          }
        }
      ]
    }
  ]
};
