import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 24 (giving/receiving: あげる, もらう, くれる). */
export const n5Lesson24: Lesson = {
  id: 'lesson-24',
  number: 24,
  title: { vi: 'Một người bạn đã xách túi giúp tôi' },
  focus: {
    vi: 'Nói ai làm giúp ai với 〜てあげます, 〜てもらいます, 〜てくれます, và dùng N1 は N2 が V để nói một vật là do ai làm, ai tặng.'
  },
  vocab: [
    {
      word: 'くれます',
      partOfSpeech: 'verb',
      meaning: { vi: 'cho, tặng (người khác cho tôi hoặc người nhà tôi)' }
    },
    {
      word: '{連|つ}れて{行|い}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'dẫn đi, đưa (người) đi cùng' }
    },
    {
      word: '{連|つ}れて{来|き}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'dẫn đến, đưa (người) đến' }
    },
    {
      word: '{送|おく}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'đưa, tiễn (人を～: đưa ai ra ga, về nhà)' }
    },
    {
      word: '{紹|しょう}{介|かい}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'giới thiệu' }
    },
    {
      word: '{案|あん}{内|ない}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'dẫn đi tham quan, dẫn đường' }
    },
    {
      word: '{説|せつ}{明|めい}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'giải thích' }
    },
    {
      word: '{直|なお}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'sửa (đồ hỏng, lỗi sai)' }
    },
    {
      word: 'コーヒーをいれます',
      partOfSpeech: 'verb',
      meaning: { vi: 'pha cà phê' }
    },
    {
      word: 'おじいさん',
      partOfSpeech: 'noun',
      meaning: { vi: 'ông (của người khác), cụ ông' }
    },
    {
      word: 'おじいちゃん',
      partOfSpeech: 'noun',
      meaning: { vi: 'ông (cách gọi thân mật)' }
    },
    {
      word: 'おばあさん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bà (của người khác), cụ bà' }
    },
    {
      word: 'おばあちゃん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bà (cách gọi thân mật)' }
    },
    {
      word: '{準|じゅん}{備|び}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sự chuẩn bị' }
    },
    {
      word: '{準|じゅん}{備|び}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'chuẩn bị' }
    },
    {
      word: '{引|ひ}っ{越|こ}し',
      partOfSpeech: 'noun',
      meaning: { vi: 'việc chuyển nhà' }
    },
    {
      word: 'お{菓|か}{子|し}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bánh kẹo, đồ ngọt' }
    },
    {
      word: 'ホームステイ',
      partOfSpeech: 'noun',
      meaning: { vi: 'homestay - ở cùng nhà với người bản xứ' }
    },
    {
      word: '{全|ぜん}{部|ぶ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'pronoun' },
      meaning: { vi: 'tất cả, toàn bộ (đồ vật, sự việc)' }
    },
    {
      word: '{自|じ}{分|ぶん}で',
      partOfSpeech: 'adverb',
      meaning: { vi: 'tự mình (làm, không nhờ ai)' }
    },
    {
      word: 'ほかに',
      partOfSpeech: 'adverb',
      meaning: { vi: 'ngoài ra còn (ai, gì) khác' }
    },
    {
      word: 'ワゴン{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'xe wagon (ô tô gia đình chở được nhiều đồ)' }
    },
    {
      word: '{母|はは}の{日|ひ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'Ngày của Mẹ' }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson24-grandparents',
      title: { vi: 'Thăm ông bà' },
      speakers: [
        { id: 'mother', name: '母', gender: 'female' },
        { id: 'child', name: '子ども', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'mother',
          ja: '{日|にち}{曜|よう}{日|び}、おじいちゃんとおばあちゃんの{家|うち}へ{行|い}きましょう。',
          meaning: { vi: 'Chủ nhật mẹ con mình đến nhà ông bà nhé.' }
        },
        {
          speakerId: 'child',
          ja: 'おばあちゃんはお{菓|か}{子|し}をくれますか？',
          meaning: { vi: 'Bà có cho con bánh kẹo không ạ?' }
        },
        {
          speakerId: 'mother',
          ja: 'ええ。おばあちゃんはいつもおいしいお{菓|か}{子|し}を{作|つく}ってくれますね。',
          meaning: { vi: 'Có chứ. Lần nào bà cũng làm bánh kẹo ngon cho mẹ con mình mà.' }
        },
        {
          speakerId: 'child',
          ja: 'おじいちゃんは？',
          meaning: { vi: 'Còn ông ạ?' }
        },
        {
          speakerId: 'mother',
          ja: 'おじいちゃんは{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれますよ。',
          meaning: { vi: 'Ông sẽ dẫn con ra công viên.' }
        },
        {
          speakerId: 'child',
          ja: 'じゃ、{私|わたし}はおじいちゃんにコーヒーをいれてあげます。',
          meaning: { vi: 'Vậy con sẽ pha cà phê cho ông.' }
        },
        {
          speakerId: 'mother',
          ja: 'いいですね。おじいちゃんはコーヒーが{好|す}きですから。',
          meaning: { vi: 'Hay đấy. Ông thích cà phê mà.' }
        }
      ]
    },
    {
      id: 'conv-lesson24-help',
      title: { vi: 'Chuẩn bị chuyển nhà' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{佐|さ}{藤|とう}さん、{引|ひ}っ{越|こ}しの{準|じゅん}{備|び}はもう{終|お}わりましたか？',
          meaning: { vi: 'Chị Sato, chị chuẩn bị chuyển nhà xong chưa?' }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ、まだです。{全|ぜん}{部|ぶ}は{自|じ}{分|ぶん}でできませんから、キムさんに{手|て}{伝|つだ}ってもらいます。',
          meaning: { vi: 'Chưa ạ. Tôi không tự làm hết được nên sẽ nhờ chị Kim giúp.' }
        },
        {
          speakerId: 'miller',
          ja: '{私|わたし}も{手|て}{伝|つだ}いましょうか？ワゴン{車|しゃ}を{借|か}りることができますよ。',
          meaning: { vi: 'Tôi cũng giúp một tay nhé? Tôi thuê được xe wagon đấy.' }
        },
        {
          speakerId: 'sato',
          ja: '{本|ほん}{当|とう}ですか？ありがとうございます。じゃ、お{願|ねが}いします。あ、お{菓|か}{子|し}をどうぞ。これは{母|はは}が{作|つく}りました。',
          meaning: {
            vi: 'Thật ạ? Cảm ơn anh. Vậy nhờ anh nhé. À, mời anh ăn bánh. Bánh này là mẹ tôi làm đấy.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。いただきます。',
          meaning: { vi: 'Cảm ơn chị. Vậy tôi ăn nhé.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が{私|わたし}に{本|ほん}をくれました。',
          meaning: { vi: 'Bạn tôi đã cho tôi một cuốn sách.' }
        }
      ],
      clozes: [
        {
          before: '{佐|さ}{藤|とう}さんが{妹|いもうと}にお{菓|か}{子|し}を',
          answer: 'くれました',
          after: '。',
          distractors: ['あげました', 'もらいました', 'くれます'],
          meaning: { vi: 'Chị Sato đã cho em gái tôi bánh kẹo.' }
        },
        {
          before: '{佐|さ}{藤|とう}さんが{私|わたし}',
          answer: 'に',
          after: 'お{菓|か}{子|し}をくれました。',
          distractors: ['を', 'が', 'で'],
          meaning: { vi: 'Chị Sato đã cho tôi bánh kẹo.' }
        },
        {
          before: '{母|はは}',
          answer: 'が',
          after: '{私|わたし}に{時|と}{計|けい}をくれました。',
          distractors: ['に', 'を', 'で'],
          meaning: { vi: 'Mẹ đã tặng tôi chiếc đồng hồ.' }
        }
      ],
      title: { vi: 'Ai đó cho tôi (N に N を くれます)' },
      explanation: {
        vi: 'X が {私|わたし}に N を くれます: X cho tôi N. Tiếng Việt chỉ có một chữ "cho", tiếng Nhật chia theo người nhận:\n- くれます: người nhận là tôi hoặc người nhà tôi.\n- あげます: tôi cho người khác, hay người khác cho nhau.\nNgười cho đi với が, người nhận đi với に. Khi người cho là chủ đề đang nói tới thì dùng は (おばあちゃんは お{菓|か}{子|し}を くれます). {私|わたし}に thường được lược đi.\nCùng một việc có thể nói từ phía người nhận bằng もらいます. Ví dụ: {私|わたし}は {母|はは}に {時|と}{計|けい}を もらいました (mẹ tặng tôi chiếc đồng hồ).'
      },

      examples: [
        {
          ja: '{母|はは}が{私|わたし}に{時|と}{計|けい}をくれました。',
          meaning: { vi: 'Mẹ đã tặng tôi chiếc đồng hồ.' }
        },
        {
          ja: '{友|とも}{達|だち}が{弁|べん}{当|とう}をくれました。',
          meaning: { vi: 'Bạn tôi đã cho tôi cơm hộp.' }
        },
        {
          ja: '{佐|さ}{藤|とう}さんが{妹|いもうと}にお{菓|か}{子|し}をくれました。',
          meaning: { vi: 'Chị Sato đã cho em gái tôi bánh kẹo.' }
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{妹|いもうと}に{本|ほん}を{読|よ}んであげました。',
          meaning: { vi: 'Tôi đã đọc sách cho em gái nghe.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{友|とも}{達|だち}に{町|まち}を{案|あん}{内|ない}して',
          answer: 'あげました',
          after: '。',
          distractors: ['くれました', 'もらいました', 'あげます'],
          meaning: { vi: 'Tôi đã dẫn bạn tôi đi tham quan thành phố.' }
        },
        {
          before: '{母|はは}の{誕|たん}{生|じょう}{日|び}にケーキを',
          answer: '{作|つく}って',
          after: 'あげました。',
          distractors: ['{作|つく}りて', '{作|つく}った', '{作|つく}る'],
          meaning: { vi: 'Vào sinh nhật mẹ, tôi đã làm bánh cho mẹ.' }
        },
        {
          before: '{私|わたし}は{友|とも}{達|だち}',
          answer: 'を',
          after: '{駅|えき}まで{送|おく}ってあげました。',
          distractors: ['に', 'が', 'で'],
          meaning: { vi: 'Tôi đã đưa bạn tôi ra ga.' }
        }
      ],
      title: { vi: 'Làm giúp ai (V-て あげます)' },
      explanation: {
        vi: 'A は B に (hoặc を, の) V-て あげます: A làm V giúp B. Người làm là chủ đề. Trợ từ của người được giúp giữ như câu không có あげます:\n- {妹|いもうと}に {本|ほん}を {読|よ}みます → {妹|いもうと}に {本|ほん}を {読|よ}んで あげます.\n- {友|とも}{達|だち}を {駅|えき}まで {送|おく}ります → {友|とも}{達|だち}を {駅|えき}まで {送|おく}って あげます.\n- {友|とも}{達|だち}の {自|じ}{転|てん}{車|しゃ}を {直|なお}します → {友|とも}{達|だち}の {自|じ}{転|てん}{車|しゃ}を {直|なお}して あげます.\nDùng mẫu này khi nói với người trên thì dễ bị hiểu là kể công. Khi đó nên dùng 〜ましょうか.'
      },
      examples: [
        {
          ja: '{私|わたし}は{友|とも}{達|だち}に{町|まち}を{案|あん}{内|ない}してあげました。',
          meaning: { vi: 'Tôi đã dẫn bạn tôi đi tham quan thành phố.' }
        },
        {
          ja: '{母|はは}の{誕|たん}{生|じょう}{日|び}にケーキを{作|つく}ってあげました。',
          meaning: { vi: 'Vào sinh nhật mẹ, tôi đã làm bánh cho mẹ.' }
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{友|とも}{達|だち}に{引|ひ}っ{越|こ}しを{手|て}{伝|つだ}ってもらいました。',
          meaning: {
            vi: 'Tôi đã được bạn bè giúp chuyển nhà.'
          }
        }
      ],
      clozes: [
        {
          before:
            '{私|わたし}は{佐|さ}{藤|とう}さんに{新|あたら}しい{人|ひと}を{紹|しょう}{介|かい}して',
          answer: 'もらいました',
          after: '。',
          distractors: ['くれました', 'あげました', 'もらいます'],
          meaning: { vi: 'Tôi đã nhờ chị Sato giới thiệu người mới.' }
        },
        {
          before: '{佐|さ}{藤|とう}さん',
          answer: 'に',
          after: '{道|みち}を{教|おし}えてもらいました。',
          distractors: ['が', 'を', 'で'],
          meaning: { vi: 'Tôi đã được chị Sato chỉ đường.' }
        },
        {
          before: '{全|ぜん}{部|ぶ}は{自|じ}{分|ぶん}でできませんでしたから、{友|とも}{達|だち}に',
          answer: '{手|て}{伝|つだ}って',
          after: 'もらいました。',
          distractors: ['{手|て}{伝|つだ}いて', '{手|て}{伝|つだ}った', '{手|て}{伝|つだ}う'],
          meaning: { vi: 'Tôi không tự làm hết được nên đã nhờ bạn bè giúp.' }
        }
      ],
      title: { vi: 'Được ai làm giúp (V-て もらいます)' },
      explanation: {
        vi: 'A は B に V-て もらいます: A được B làm V giúp, hoặc A nhờ B làm V. Người thật sự làm V là B, đi với に. A là người được giúp, làm chủ đề. Khi A là tôi thì {私|わたし}は thường được lược đi.'
      },
      examples: [
        {
          ja: '{私|わたし}は{佐|さ}{藤|とう}さんに{新|あたら}しい{人|ひと}を{紹|しょう}{介|かい}してもらいました。',
          meaning: { vi: 'Tôi đã nhờ chị Sato giới thiệu người mới.' }
        },
        {
          ja: '{全|ぜん}{部|ぶ}は{自|じ}{分|ぶん}でできませんでしたから、{友|とも}{達|だち}に{手|て}{伝|つだ}ってもらいました。',
          meaning: { vi: 'Tôi không tự làm hết được nên đã nhờ bạn bè giúp.' }
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      flashcardSentences: [
        {
          ja: '{母|はは}が{駅|えき}まで{送|おく}ってくれました。',
          meaning: { vi: 'Mẹ đã đưa tôi ra ga.' }
        },
        {
          ja: '{兄|あに}が{私|わたし}をプールへ{連|つ}れて{行|い}ってくれました。',
          meaning: { vi: 'Anh trai đã dẫn tôi đi bể bơi.' }
        },
        {
          ja: '{父|ちち}が{私|わたし}の{自|じ}{転|てん}{車|しゃ}を{直|なお}してくれました。',
          meaning: { vi: 'Bố đã sửa xe đạp cho tôi.' }
        }
      ],
      clozes: [
        {
          before: '{兄|あに}が{駅|えき}まで',
          answer: '{送|おく}って',
          after: 'くれました。',
          distractors: ['{送|おく}りて', '{送|おく}った', '{送|おく}る'],
          meaning: { vi: 'Anh trai đã đưa tôi ra ga.' }
        },
        {
          before: 'ミラーさん',
          answer: 'が',
          after: '{子|こ}どもを{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれました。',
          distractors: ['に', 'を', 'で'],
          meaning: { vi: 'Anh Miller đã dẫn con tôi đi công viên giúp tôi.' }
        },
        {
          before: '「すてきな{傘|かさ}ですね。」「ええ、{田|た}{中|なか}さんが{貸|か}して',
          answer: 'くれました',
          after: '。」',
          distractors: ['あげました', 'もらいました', 'くれます'],
          meaning: { vi: 'Cái ô đẹp quá nhỉ. - Vâng, anh Tanaka cho tôi mượn đấy.' }
        }
      ],
      title: { vi: 'Ai đó giúp tôi (V-て くれます)' },
      explanation: {
        vi: 'B が {私|わたし}に V-て くれます: B làm V cho tôi. Cùng một việc với V-て もらいます nhưng kể từ phía người giúp. Ví dụ: {兄|あに}が {私|わたし}に {本|ほん}を {貸|か}して くれました = {私|わたし}は {兄|あに}に {本|ほん}を {貸|か}して もらいました (anh trai cho tôi mượn sách). Người giúp đi với が (hoặc は khi đang nói về người đó), người nhận luôn là tôi hoặc người phía tôi, nên {私|わたし}に thường được lược đi.\nTrợ từ chỉ người được giúp giữ như câu không có くれます:\n- {私|わたし}に {写|しゃ}{真|しん}を {見|み}せて くれます (cho tôi xem ảnh).\n- {私|わたし}を {駅|えき}へ {連|つ}れて {行|い}って くれます (dẫn tôi ra ga).\n- {私|わたし}の {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って くれます (giúp tôi chuyển nhà).'
      },

      examples: [
        {
          ja: 'おばあちゃんがお{菓|か}{子|し}を{作|つく}ってくれます。',
          meaning: { vi: 'Bà thường làm bánh kẹo cho tôi.' }
        },
        {
          ja: 'ミラーさんが{子|こ}どもを{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれました。',
          meaning: { vi: 'Anh Miller đã dẫn con tôi đi công viên giúp tôi.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi ai đã giúp thì dùng だれが. Trả lời bằng tên người đó với が.'
        },
        examples: [
          {
            ja: 'だれが{引|ひ}っ{越|こ}しを{手|て}{伝|つだ}ってくれましたか？',
            meaning: { vi: 'Ai đã giúp chị chuyển nhà?' },
            dialogueGroup: 'd-24-4-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'キムさんが{手|て}{伝|つだ}ってくれました。',
            meaning: { vi: 'Chị Kim đã giúp tôi.' },
            dialogueGroup: 'd-24-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N1 は N2 が V',
      flashcardSentences: [
        {
          ja: 'このケーキは{母|はは}が{作|つく}りました。',
          meaning: { vi: 'Chiếc bánh này là mẹ tôi làm.' }
        },
        {
          ja: 'この{時|と}{計|けい}は{父|ちち}がくれました。',
          meaning: { vi: 'Chiếc đồng hồ này là bố tôi tặng.' }
        }
      ],
      clozes: [
        {
          before: 'この{写|しゃ}{真|しん}は{兄|あに}',
          answer: 'が',
          after: '{撮|と}りました。',
          distractors: ['は', 'を', 'に'],
          meaning: { vi: 'Bức ảnh này là anh trai tôi chụp.' }
        },
        {
          before: 'このケーキ',
          answer: 'は',
          after: '{母|はは}が{作|つく}りました。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Chiếc bánh này là mẹ tôi làm.' }
        },
        {
          before: 'このセーターは',
          answer: 'だれが',
          after: '{作|つく}りましたか？',
          distractors: ['だれは', 'だれを', 'だれに'],
          meaning: { vi: 'Cái áo len này là ai đan vậy?' }
        }
      ],
      title: { vi: 'Đưa vật lên làm chủ đề' },
      explanation: {
        vi: 'Như ở bài 17, tân ngữ của câu có thể đưa lên làm chủ đề với は. Khi đó người làm hành động đi với が. Ví dụ: この {時|と}{計|けい}は {父|ちち}が くれました (từ câu {父|ちち}が この {時|と}{計|けい}を くれました). Khi cả hai người đã biết đang nói về cái gì thì phần N1 は thường được lược đi.'
      },

      examples: [
        {
          ja: 'この{写|しゃ}{真|しん}は{兄|あに}が{撮|と}りました。',
          meaning: { vi: 'Bức ảnh này là anh trai tôi chụp.' }
        },
        {
          ja: 'すてきなセーターですね。',
          meaning: { vi: 'Áo len đẹp quá nhỉ.' },
          dialogueGroup: 'd-24-5-1',
          speaker: { name: '佐藤', gender: 'female' }
        },
        {
          ja: 'ええ、{母|はは}が{作|つく}ってくれました。',
          meaning: { vi: 'Vâng, mẹ tôi đan cho tôi đấy.' },

          dialogueGroup: 'd-24-5-1',
          speaker: { name: 'トム', gender: 'male' }
        }
      ]
    }
  ]
};
