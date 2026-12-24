import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 24 (giving/receiving: あげる, もらう, くれる). */
export const n5Lesson24: Lesson = {
  id: 'lesson-24',
  number: 24,
  title: {
    en: 'A friend carried my bag for me',
    vi: 'Một người bạn đã xách túi giúp tôi'
  },
  focus: {
    en: 'Express giving and receiving with 〜てあげます, 〜てもらいます, and 〜てくれます, and say who did something to a thing with N1 は N2 が V.',
    vi: 'Nói ai làm giúp ai với 〜てあげます, 〜てもらいます, 〜てくれます, và dùng N1 は N2 が V để nói một vật là do ai làm, ai tặng.'
  },
  vocab: [
    {
      word: 'くれます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to give (someone gives to me or my family)',
        vi: 'cho, tặng (người khác cho tôi hoặc người nhà tôi)'
      }
    },
    {
      word: '{連|つ}れて{行|い}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to take (a person) along, to bring someone',
        vi: 'dẫn đi, đưa (người) đi cùng'
      }
    },
    {
      word: '{連|つ}れて{来|き}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to bring (a person) along', vi: 'dẫn đến, đưa (người) đến' }
    },
    {
      word: '{送|おく}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to see off, to escort (人を～: see someone off)',
        vi: 'đưa, tiễn (人を～: đưa ai ra ga, về nhà)'
      }
    },
    {
      word: '{紹|しょう}{介|かい}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to introduce', vi: 'giới thiệu' }
    },
    {
      word: '{案|あん}{内|ない}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to show around, to guide', vi: 'dẫn đi tham quan, dẫn đường' }
    },
    {
      word: '{説|せつ}{明|めい}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to explain', vi: 'giải thích' }
    },
    {
      word: '{直|なお}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to repair, to fix', vi: 'sửa, chữa (đồ bị hỏng)' }
    },
    {
      word: 'コーヒーをいれます',
      partOfSpeech: 'verb',
      meaning: { en: 'to make coffee', vi: 'pha cà phê' }
    },
    {
      word: 'おじいさん',
      partOfSpeech: 'noun',
      meaning: { en: 'grandfather; old man (polite)', vi: 'ông (của người khác), cụ ông' }
    },
    {
      word: 'おじいちゃん',
      partOfSpeech: 'noun',
      meaning: { en: 'grandpa (informal)', vi: 'ông (cách gọi thân mật)' }
    },
    {
      word: 'おばあさん',
      partOfSpeech: 'noun',
      meaning: { en: 'grandmother; old woman (polite)', vi: 'bà (của người khác), cụ bà' }
    },
    {
      word: 'おばあちゃん',
      partOfSpeech: 'noun',
      meaning: { en: 'grandma (informal)', vi: 'bà (cách gọi thân mật)' }
    },
    {
      word: '{準|じゅん}{備|び}',
      partOfSpeech: 'noun',
      meaning: { en: 'preparation', vi: 'sự chuẩn bị' }
    },
    {
      word: '{準|じゅん}{備|び}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to prepare', vi: 'chuẩn bị' }
    },
    {
      word: '{引|ひ}っ{越|こ}し',
      partOfSpeech: 'noun',
      meaning: { en: 'moving house', vi: 'việc chuyển nhà' }
    },
    {
      word: '{意|い}{味|み}',
      partOfSpeech: 'noun',
      meaning: { en: 'meaning', vi: 'ý nghĩa (của từ)' }
    },
    {
      word: 'お{菓|か}{子|し}',
      partOfSpeech: 'noun',
      meaning: { en: 'sweets, snacks', vi: 'bánh kẹo, đồ ngọt' }
    },
    {
      word: 'ホームステイ',
      partOfSpeech: 'noun',
      meaning: { en: 'homestay', vi: 'homestay - ở cùng nhà với người bản xứ' }
    },
    {
      word: '{全|ぜん}{部|ぶ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'pronoun', vi: 'pronoun' },
      meaning: { en: 'all, everything', vi: 'tất cả, toàn bộ' }
    },
    {
      word: '{自|じ}{分|ぶん}で',
      partOfSpeech: 'adverb',
      meaning: { en: "by oneself, on one's own", vi: 'tự mình (làm, không nhờ ai)' }
    },
    {
      word: 'ほかに',
      partOfSpeech: 'adverb',
      meaning: { en: 'besides, in addition', vi: 'ngoài ra, thêm nữa' }
    },
    {
      word: 'ワゴン{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'station wagon, estate car', vi: 'xe wagon (ô tô gia đình chở được nhiều đồ)' }
    },
    {
      word: '{弁|べん}{当|とう}',
      partOfSpeech: 'noun',
      meaning: { en: 'boxed lunch', vi: 'cơm hộp' }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson24-grandparents',
      title: { en: 'Visiting grandparents', vi: 'Thăm ông bà' },
      speakers: [
        { id: 'mother', name: '母', gender: 'female' },
        { id: 'child', name: '子供', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'mother',
          ja: '{日|にち}{曜|よう}{日|び} おじいちゃんと おばあちゃんの うちへ {行|い}きましょう。',
          meaning: {
            en: "Let's go to Grandpa and Grandma's house on Sunday.",
            vi: 'Chủ nhật mẹ con mình đến nhà ông bà nhé.'
          }
        },
        {
          speakerId: 'child',
          ja: 'おばあちゃんは お{菓|か}{子|し}を くれますか。',
          meaning: { en: 'Will Grandma give me sweets?', vi: 'Bà có cho con bánh kẹo không ạ?' }
        },
        {
          speakerId: 'mother',
          ja: 'ええ。おばあちゃんは いつも おいしい お{菓|か}{子|し}を {作|つく}って くれますね。',
          meaning: {
            en: "Yes. Grandma always makes us delicious sweets, doesn't she?",
            vi: 'Có chứ. Lần nào bà cũng làm bánh kẹo ngon cho mẹ con mình mà.'
          }
        },
        {
          speakerId: 'child',
          ja: 'おじいちゃんは？',
          meaning: { en: 'And Grandpa?', vi: 'Còn ông ạ?' }
        },
        {
          speakerId: 'mother',
          ja: 'おじいちゃんは {公|こう}{園|えん}へ {連|つ}れて {行|い}って くれますよ。',
          meaning: { en: 'Grandpa will take you to the park.', vi: 'Ông sẽ dẫn con ra công viên.' }
        }
      ]
    },
    {
      id: 'conv-lesson24-help',
      title: { en: 'Getting ready to move', vi: 'Chuẩn bị chuyển nhà' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{佐|さ}{藤|とう}さん、{引|ひ}っ{越|こ}しの {準|じゅん}{備|び}は もう {終|お}わりましたか。',
          meaning: {
            en: 'Ms. Sato, have you finished getting ready to move?',
            vi: 'Chị Sato, chị chuẩn bị chuyển nhà xong chưa?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ、まだです。{全|ぜん}{部|ぶ}は {自|じ}{分|ぶん}で できませんから、キムさんに {手|て}{伝|つだ}って もらいます。',
          meaning: {
            en: "No, not yet. I can't do it all by myself, so Kim is going to help me.",
            vi: 'Chưa ạ. Tôi không tự làm hết được nên sẽ nhờ chị Kim giúp.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{私|わたし}も {手|て}{伝|つだ}いましょうか。ワゴン{車|しゃ}が ありますよ。',
          meaning: {
            en: 'Shall I help too? I have a station wagon.',
            vi: 'Tôi cũng giúp một tay nhé? Tôi có xe wagon đấy.'
          }
        },
        {
          speakerId: 'sato',
          ja: '{本|ほん}{当|とう}ですか。ありがとう ございます。じゃ、お{願|ねが}いします。',
          meaning: {
            en: 'Really? Thank you. Then yes, please.',
            vi: 'Thật ạ? Cảm ơn anh. Vậy nhờ anh nhé.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}が {私|わたし}に {本|ほん}を くれました。',
          meaning: {
            en: 'My friend gave me a book. (the friend is the subject, I am the receiver)',
            vi: 'Bạn tôi đã cho tôi một cuốn sách. (bạn là chủ ngữ, tôi là người nhận)'
          }
        }
      ],
      clozes: [
        {
          before: '{友|とも}{達|だち}が {弁|べん}{当|とう}を ',
          answer: 'くれました',
          after: '。',
          distractors: ['あげました', 'もらいました', 'くれます'],
          meaning: { en: 'My friend gave me a boxed lunch.', vi: 'Bạn tôi đã cho tôi cơm hộp.' }
        },
        {
          before: '{佐|さ}{藤|とう}さんが {私|わたし}',
          answer: 'に',
          after: ' お{菓|か}{子|し}を くれました。',
          distractors: ['を', 'が', 'で'],
          meaning: { en: 'Ms. Sato gave me some sweets.', vi: 'Chị Sato đã cho tôi bánh kẹo.' }
        },
        {
          before: '「すてきな セーターですね。」「ええ、{母|はは}が ',
          answer: 'くれました',
          after: '。」',
          distractors: ['あげました', 'もらいました', 'くれます'],
          meaning: {
            en: 'What a nice sweater. - Yes, my mother gave it to me.',
            vi: 'Cái áo len đẹp nhỉ. - Vâng, mẹ tôi tặng đấy.'
          }
        }
      ],
      highlights: ['に', 'を', 'くれます'],
      title: {
        en: 'Someone gives me (N に N を くれます)',
        vi: 'Ai đó cho tôi (N に N を くれます)'
      },
      explanation: {
        en: 'X が {私|わたし}に N を くれます: X gives N to me. English has one verb "give"; Japanese chooses by the receiver:\n- くれます: the receiver is me or my family.\n- あげます: I give to someone else, or others give to each other.\nThe giver takes が, the receiver takes に. When the giver is the topic you are already talking about, use は (おばあちゃんは お{菓|か}{子|し}を くれます). {私|わたし}に is often left out.\nThe same event can be told from the receiver with もらいます: {私|わたし}は {母|はは}に {時|と}{計|けい}を もらいました.',
        vi: 'X が {私|わたし}に N を くれます: X cho tôi N. Tiếng Việt chỉ có một chữ "cho", tiếng Nhật chia theo người nhận:\n- くれます: người nhận là tôi hoặc người nhà tôi.\n- あげます: tôi cho người khác, hay người khác cho nhau.\nNgười cho đi với が, người nhận đi với に. Khi người cho là chủ đề đang nói tới thì dùng は (おばあちゃんは お{菓|か}{子|し}を くれます). {私|わたし}に thường được lược đi.\nCùng một việc có thể nói từ phía người nhận bằng もらいます: {私|わたし}は {母|はは}に {時|と}{計|けい}を もらいました.'
      },

      examples: [
        {
          ja: '{母|はは}が {私|わたし}に {時|と}{計|けい}を くれました。',
          meaning: {
            en: 'My mother gave me a watch.',
            vi: 'Mẹ đã tặng tôi chiếc đồng hồ.'
          }
        },
        {
          ja: '{友|とも}{達|だち}が {弁|べん}{当|とう}を くれました。',
          meaning: { en: 'A friend gave me a boxed lunch.', vi: 'Bạn tôi đã cho tôi cơm hộp.' }
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {妹|いもうと}に {本|ほん}を {読|よ}んで あげました。',
          meaning: {
            en: 'I read a book to my little sister. (doing a favor for someone)',
            vi: 'Tôi đã đọc sách cho em gái nghe. (làm việc tốt cho người khác)'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {友|とも}{達|だち}に {町|まち}を {案|あん}{内|ない}して ',
          answer: 'あげました',
          after: '。',
          distractors: ['くれました', 'もらいました', 'あげます'],
          meaning: {
            en: 'I showed my friend around the town.',
            vi: 'Tôi đã dẫn bạn tôi đi tham quan thành phố.'
          }
        },
        {
          before: '{母|はは}の {誕|たん}{生|じょう}{日|び}に ケーキを ',
          answer: '{作|つく}って',
          after: ' あげました。',
          distractors: ['{作|つく}りて', '{作|つく}った', '{作|つく}る'],
          meaning: {
            en: "I made a cake for my mother's birthday.",
            vi: 'Vào sinh nhật mẹ, tôi đã làm bánh cho mẹ.'
          }
        },
        {
          before: '{私|わたし}は {友|とも}{達|だち}',
          answer: 'に',
          after: ' {傘|かさ}を {貸|か}して あげました。',
          distractors: ['を', 'が', 'で'],
          meaning: { en: 'I lent my friend an umbrella.', vi: 'Tôi đã cho bạn tôi mượn ô.' }
        }
      ],
      highlights: ['て', 'あげます'],
      title: {
        en: 'Doing a favor for someone (V-て あげます)',
        vi: 'Làm giúp ai (V-て あげます)'
      },
      explanation: {
        en: 'A は B に (or を) V-て あげます: A does V for B, as a favor. The doer is the topic. The particle for the person helped stays the same as without あげます:\n- {妹|いもうと}に {本|ほん}を {読|よ}みます → {妹|いもうと}に {本|ほん}を {読|よ}んで あげます.\n- {友|とも}{達|だち}を {駅|えき}まで {送|おく}ります → {友|とも}{達|だち}を {駅|えき}まで {送|おく}って あげます.\nSaid straight to a superior it can sound like boasting, so offer with 〜ましょうか instead.',
        vi: 'A は B に (hoặc を) V-て あげます: A làm V giúp B. Người làm là chủ đề. Trợ từ của người được giúp giữ như câu không có あげます:\n- {妹|いもうと}に {本|ほん}を {読|よ}みます → {妹|いもうと}に {本|ほん}を {読|よ}んで あげます.\n- {友|とも}{達|だち}を {駅|えき}まで {送|おく}ります → {友|とも}{達|だち}を {駅|えき}まで {送|おく}って あげます.\nNói thẳng với người trên dễ nghe như kể công. Khi đó hãy dùng 〜ましょうか.'
      },
      examples: [
        {
          ja: '{私|わたし}は {友|とも}{達|だち}に {町|まち}を {案|あん}{内|ない}して あげました。',
          meaning: {
            en: 'I showed my friend around town.',
            vi: 'Tôi đã dẫn bạn tôi đi tham quan thành phố.'
          }
        },
        {
          ja: '{母|はは}の {誕|たん}{生|じょう}{日|び}に ケーキを {作|つく}って あげました。',
          meaning: {
            en: 'I made a cake for my mother on her birthday.',
            vi: 'Vào sinh nhật mẹ, tôi đã làm bánh cho mẹ.'
          }
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {友|とも}{達|だち}に {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って もらいました。',
          meaning: {
            en: 'My friend helped me move house. (I am the subject and receive the help)',
            vi: 'Tôi đã được bạn tôi giúp chuyển nhà. (tôi là chủ ngữ, tôi nhận được sự giúp đỡ)'
          }
        }
      ],
      clozes: [
        {
          before:
            '{私|わたし}は {佐|さ}{藤|とう}さんに {新|あたら}しい {人|ひと}を {紹|しょう}{介|かい}して ',
          answer: 'もらいました',
          after: '。',
          distractors: ['くれました', 'あげました', 'もらいます'],
          meaning: {
            en: 'Ms. Sato introduced a new person to me.',
            vi: 'Tôi được chị Sato giới thiệu người mới.'
          }
        },
        {
          before: '{佐|さ}{藤|とう}さん',
          answer: 'に',
          after: ' {道|みち}を {教|おし}えて もらいました。',
          distractors: ['が', 'を', 'で'],
          meaning: { en: 'Ms. Sato told me the way.', vi: 'Tôi được chị Sato chỉ đường.' }
        },
        {
          before:
            '{全|ぜん}{部|ぶ}は {自|じ}{分|ぶん}で できませんでしたから、{友|とも}{達|だち}に ',
          answer: '{手|て}{伝|つだ}って',
          after: ' もらいました。',
          distractors: ['{手|て}{伝|つだ}いて', '{手|て}{伝|つだ}った', '{手|て}{伝|つだ}う'],
          meaning: {
            en: "I couldn't do it all by myself, so I had a friend help me.",
            vi: 'Vì không tự làm hết được nên tôi đã nhờ bạn bè giúp.'
          }
        }
      ],
      highlights: ['て', 'もらいます'],
      title: {
        en: 'Receiving a favor (V-て もらいます)',
        vi: 'Được ai làm giúp (V-て もらいます)'
      },
      explanation: {
        en: 'A は B に V-て もらいます: B does V for A, or A has B do V. The one who really does V is B, marked with に. A, who gets the help, is the topic.',
        vi: 'A は B に V-て もらいます: A được B làm V giúp, hoặc A nhờ B làm V. Người thật sự làm V là B, đi với に. A là người được giúp, làm chủ đề.'
      },
      examples: [
        {
          ja: '{私|わたし}は {佐|さ}{藤|とう}さんに {新|あたら}しい {人|ひと}を {紹|しょう}{介|かい}して もらいました。',
          meaning: {
            en: 'Ms. Sato introduced a new person to me.',
            vi: 'Tôi được chị Sato giới thiệu người mới.'
          }
        },
        {
          ja: '{全|ぜん}{部|ぶ}は {自|じ}{分|ぶん}で できませんでしたから、{友|とも}{達|だち}に {手|て}{伝|つだ}って もらいました。',
          meaning: {
            en: 'I could not do it all by myself, so I had friends help me.',
            vi: 'Tôi không tự làm hết được nên đã nhờ bạn bè giúp.'
          }
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      flashcardSentences: [
        {
          ja: '{母|はは}が {駅|えき}まで {送|おく}って くれました。',
          meaning: {
            en: 'My mother took me to the station. (said with gratitude, mother did it for me)',
            vi: 'Mẹ đã đưa tôi ra ga. (nói với lòng biết ơn, mẹ làm giúp tôi)'
          }
        },
        {
          ja: '{兄|あに}が {私|わたし}を プールへ {連|つ}れて {行|い}って くれました。',
          meaning: {
            en: 'My older brother took me to the pool.',
            vi: 'Anh trai đã dẫn tôi đi bể bơi.'
          }
        },
        {
          ja: '{父|ちち}が {私|わたし}の {自|じ}{転|てん}{車|しゃ}を {直|なお}して くれました。',
          meaning: { en: 'My father fixed my bicycle for me.', vi: 'Bố đã sửa xe đạp cho tôi.' }
        }
      ],
      clozes: [
        {
          before: 'おばあちゃんが お{菓|か}{子|し}を {作|つく}って ',
          answer: 'くれます',
          after: '。',
          distractors: ['あげます', 'もらいます', 'くれました'],
          meaning: { en: 'My grandma makes sweets for me.', vi: 'Bà thường làm bánh kẹo cho tôi.' }
        },
        {
          before: 'ミラーさん',
          answer: 'が',
          after: ' {子|こ}どもを {連|つ}れて {行|い}って くれました。',
          distractors: ['に', 'を', 'で'],
          meaning: {
            en: 'Mr. Miller kindly took my child there.',
            vi: 'Anh Miller đã giúp tôi dẫn con tôi đi.'
          }
        },
        {
          before:
            '「だれが {傘|かさ}を {貸|か}して くれましたか。」「{田|た}{中|なか}さんが {貸|か}して ',
          answer: 'くれました',
          after: '。」',
          distractors: ['あげました', 'もらいました', 'くれます'],
          meaning: {
            en: 'Who lent you the umbrella? - Mr. Tanaka did.',
            vi: 'Ai đã cho bạn mượn ô? - Anh Tanaka đã cho tôi mượn.'
          }
        }
      ],
      highlights: ['て', 'くれます'],
      title: {
        en: 'Someone does a favor for me (V-て くれます)',
        vi: 'Ai đó giúp tôi (V-て くれます)'
      },
      explanation: {
        en: "B が {私|わたし}に V-て くれます: B does V for me. It is the same event as V-て もらいます, told from the helper's side. For example: {兄|あに}が {私|わたし}に {本|ほん}を {貸|か}して くれました = {私|わたし}は {兄|あに}に {本|ほん}を {貸|か}して もらいました (my brother lent me a book). The helper takes が (or は when we are already talking about them), and the receiver is always me or someone on my side, so {私|わたし}に is often left out. The particle for the receiver stays the same as without くれます: {私|わたし}に {見|み}せて くれます, {私|わたし}を {連|つ}れて {行|い}って くれます, {私|わたし}の {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って くれます.",
        vi: 'B が {私|わたし}に V-て くれます: B làm V cho tôi. Cùng một việc với V-て もらいます nhưng kể từ phía người giúp. Ví dụ: {兄|あに}が {私|わたし}に {本|ほん}を {貸|か}して くれました = {私|わたし}は {兄|あに}に {本|ほん}を {貸|か}して もらいました (anh trai cho tôi mượn sách). Người giúp đi với が (hoặc は khi đang nói về người đó), người nhận luôn là tôi hoặc người phía tôi, nên {私|わたし}に thường được lược đi. Trợ từ chỉ người được giúp giữ như câu không có くれます: {私|わたし}に {見|み}せて くれます, {私|わたし}を {連|つ}れて {行|い}って くれます, {私|わたし}の {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って くれます.'
      },

      examples: [
        {
          ja: 'おばあちゃんが お{菓|か}{子|し}を {作|つく}って くれます。',
          meaning: { en: 'Grandma makes sweets for us.', vi: 'Bà làm bánh kẹo cho chúng tôi.' }
        },
        {
          ja: 'ミラーさんが {子|こ}{供|ども}を {連|つ}れて {行|い}って くれました。',
          meaning: {
            en: 'Mr. Miller took the children along for us.',
            vi: 'Anh Miller đã giúp chúng tôi dẫn bọn trẻ đi.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は N2 が V',
      flashcardSentences: [
        {
          ja: 'この ケーキは {母|はは}が {作|つく}りました。',
          meaning: { en: 'My mother made this cake.', vi: 'Chiếc bánh này là mẹ tôi làm.' }
        },
        {
          ja: 'この {時|と}{計|けい}は {父|ちち}が くれました。',
          meaning: { en: 'My father gave me this watch.', vi: 'Chiếc đồng hồ này là bố tôi tặng.' }
        }
      ],
      clozes: [
        {
          before: 'この {写|しゃ}{真|しん}は {兄|あに}',
          answer: 'が',
          after: ' {撮|と}りました。',
          distractors: ['は', 'を', 'に'],
          meaning: { en: 'My brother took this photo.', vi: 'Bức ảnh này là do anh trai tôi chụp.' }
        },
        {
          before: 'この ケーキは {母|はは}',
          answer: 'が',
          after: ' {作|つく}りました。',
          distractors: ['は', 'を', 'に'],
          meaning: { en: 'My mother made this cake.', vi: 'Cái bánh này là do mẹ tôi làm.' }
        },
        {
          before: 'この セーターは だれ',
          answer: 'が',
          after: ' {作|つく}りましたか。',
          distractors: ['は', 'を', 'に'],
          meaning: { en: 'Who made this sweater?', vi: 'Cái áo len này ai đã làm vậy?' }
        }
      ],
      highlights: ['は', 'が'],
      title: { en: 'The thing as the topic', vi: 'Đưa vật lên làm chủ đề' },
      explanation: {
        en: 'As in Lesson 17, the object of a sentence can become the topic with は. The person who does the action then takes が: この {時|と}{計|けい}は {父|ちち}が くれました (from {父|ちち}が この {時|と}{計|けい}を くれました). When both speakers already know what is being talked about, N1 は is often left out.',
        vi: 'Như ở bài 17, tân ngữ của câu có thể đưa lên làm chủ đề với は. Khi đó người làm hành động đi với が: この {時|と}{計|けい}は {父|ちち}が くれました (từ câu {父|ちち}が この {時|と}{計|けい}を くれました). Khi cả hai người đã biết đang nói về cái gì thì phần N1 は thường được lược đi.'
      },

      examples: [
        {
          ja: 'この {写|しゃ}{真|しん}は {兄|あに}が {撮|と}りました。',
          meaning: {
            en: 'My older brother took this photo.',
            vi: 'Bức ảnh này là anh trai tôi chụp.'
          }
        },
        {
          ja: 'すてきな セーターですね。',
          meaning: { en: "That's a lovely sweater.", vi: 'Áo len đẹp quá nhỉ.' },
          dialogueGroup: 'd-24-5-1'
        },
        {
          ja: '……ええ、{母|はは}が {作|つく}って くれました。',
          meaning: {
            en: '...Yes, my mother made it for me.',
            vi: '...Vâng, mẹ tôi làm cho tôi đấy.'
          },

          dialogueGroup: 'd-24-5-1'
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson24-picnic',
      title: { en: 'Sunday in the park', vi: 'Chủ nhật ở công viên' },
      titleJa: '{公|こう}{園|えん}の {日|にち}{曜|よう}{日|び}',
      lines: [
        {
          ja: '{日|にち}{曜|よう}{日|び} {友|とも}{達|だち}と {公|こう}{園|えん}へ {行|い}きました。キムさんが {公|こう}{園|えん}を {案|あん}{内|ない}して くれました。',
          meaning: {
            en: 'On Sunday I went to the park with friends. Kim showed us around the park.',
            vi: 'Chủ nhật tôi đi công viên với bạn bè. Chị Kim đã dẫn chúng tôi đi tham quan công viên.'
          }
        },
        {
          ja: '{佐|さ}{藤|とう}さんは {弁|べん}{当|とう}を {作|つく}って くれました。ほかに お{菓|か}{子|し}も ありました。',
          meaning: {
            en: 'Ms. Sato made boxed lunches for us. There were sweets too.',
            vi: 'Chị Sato làm cơm hộp cho chúng tôi. Ngoài ra còn có bánh kẹo.'
          }
        },
        {
          ja: '{私|わたし}は みんなに コーヒーを いれて あげました。',
          meaning: { en: 'I made coffee for everyone.', vi: 'Tôi pha cà phê cho mọi người.' }
        },
        {
          ja: '{弁|べん}{当|とう}が {多|おお}かったですから、{私|わたし}は {全|ぜん}{部|ぶ} {食|た}べる ことが できませんでした。{友|とも}{達|だち}に {手|て}{伝|つだ}って もらいました。',
          meaning: {
            en: "There was so much food that I couldn't eat it all. My friends helped me.",
            vi: 'Cơm nhiều quá nên tôi không ăn hết được. Tôi đã nhờ bạn bè ăn giúp.'
          }
        },
        {
          ja: '{夜|よる} ミラーさんが {車|くるま}で {駅|えき}まで {送|おく}って くれました。',
          meaning: {
            en: 'In the evening Mr. Miller drove me to the station.',
            vi: 'Buổi tối anh Miller chở tôi ra ga bằng ô tô.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Where did the writer go with friends on Sunday?',
            vi: 'Chủ nhật người viết đã đi đâu với bạn bè?'
          },
          ja: '{日|にち}{曜|よう}{日|び} {友|とも}{達|だち}と どこへ {行|い}きましたか。',
          choices: [
            { id: 'a', label: { en: 'The park', vi: 'Công viên' }, ja: '{公|こう}{園|えん}' },
            { id: 'b', label: { en: 'The station', vi: 'Nhà ga' }, ja: '{駅|えき}' },
            {
              id: 'c',
              label: { en: 'City hall', vi: 'Tòa thị chính' },
              ja: '{市|し}{役|やく}{所|しょ}'
            },
            { id: 'd', label: { en: "Kim's house", vi: 'Nhà chị Kim' }, ja: 'キムさんの うち' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What did Ms. Sato do for them?', vi: 'Chị Sato đã làm gì cho họ?' },
          ja: '{佐|さ}{藤|とう}さんは {何|なに}を して くれましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'She made boxed lunches', vi: 'Làm cơm hộp' },
              ja: '{弁|べん}{当|とう}を {作|つく}って くれました'
            },
            {
              id: 'b',
              label: { en: 'She showed them around the park', vi: 'Dẫn đi tham quan công viên' },
              ja: '{公|こう}{園|えん}を {案|あん}{内|ない}して くれました'
            },
            {
              id: 'c',
              label: { en: 'She made coffee', vi: 'Pha cà phê' },
              ja: 'コーヒーを いれて くれました'
            },
            {
              id: 'd',
              label: { en: 'She took them to the station', vi: 'Đưa ra ga' },
              ja: '{駅|えき}まで {送|おく}って くれました'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'Who took the writer to the station?',
            vi: 'Người viết được ai đưa ra ga?'
          },
          ja: 'だれに {駅|えき}まで {送|おく}って もらいましたか。',
          choices: [
            { id: 'a', label: { en: 'Mr. Miller', vi: 'Anh Miller' }, ja: 'ミラーさん' },
            { id: 'b', label: { en: 'Ms. Sato', vi: 'Chị Sato' }, ja: '{佐|さ}{藤|とう}さん' },
            { id: 'c', label: { en: 'Kim', vi: 'Chị Kim' }, ja: 'キムさん' },
            { id: 'd', label: { en: 'Grandma', vi: 'Bà' }, ja: 'おばあちゃん' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Family terms', vi: 'Từ gọi thành viên gia đình' },
      includeInQuiz: false,
      intro: {
        en: 'Common words for family members in Japanese.',
        vi: 'Từ thường gọi thành viên trong gia đình.'
      },
      items: [
        {
          word: '{父|ちち}',
          partOfSpeech: 'noun',
          meaning: { en: 'my father (humble)', vi: 'bố tôi (khiêm nhường)' }
        },
        {
          word: '{母|はは}',
          partOfSpeech: 'noun',
          meaning: { en: 'my mother (humble)', vi: 'mẹ tôi (khiêm nhường)' }
        },
        {
          word: 'お{父|とう}さん',
          partOfSpeech: 'noun',
          meaning: { en: 'father (polite)', vi: 'bố (lịch sự)' }
        },
        {
          word: 'お{母|かあ}さん',
          partOfSpeech: 'noun',
          meaning: { en: 'mother (polite)', vi: 'mẹ (lịch sự)' }
        },
        {
          word: '{兄|あに}',
          partOfSpeech: 'noun',
          meaning: { en: 'older brother (humble)', vi: 'anh trai (khiêm nhường)' }
        },
        {
          word: '{姉|あね}',
          partOfSpeech: 'noun',
          meaning: { en: 'older sister (humble)', vi: 'chị gái (khiêm nhường)' }
        },
        {
          word: '{弟|おとうと}',
          partOfSpeech: 'noun',
          meaning: { en: 'younger brother', vi: 'em trai' }
        },
        {
          word: '{妹|いもうと}',
          partOfSpeech: 'noun',
          meaning: { en: 'younger sister', vi: 'em gái' }
        },
        {
          word: '{子|こ}{供|ども}',
          partOfSpeech: 'noun',
          meaning: { en: 'child, children', vi: 'con, trẻ em' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Gift customs', vi: 'Tập quán tặng quà' },
      includeInQuiz: false,
      items: [
        {
          word: 'お{年|とし}{玉|だま}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'New Year money (adults give it to children)',
            vi: 'tiền mừng tuổi (người lớn cho trẻ em dịp Tết)'
          }
        },
        {
          word: '{入|にゅう}{学|がく}{祝|いわ}い',
          partOfSpeech: 'noun',
          meaning: {
            en: 'gift for starting school',
            vi: 'quà mừng vào trường mới (thường là tiền, sách, đồ dùng học tập)'
          }
        },
        {
          word: '{卒|そつ}{業|ぎょう}{祝|いわ}い',
          partOfSpeech: 'noun',
          meaning: { en: 'graduation gift', vi: 'quà mừng tốt nghiệp' }
        },
        {
          word: '{結|けっ}{婚|こん}{祝|いわ}い',
          partOfSpeech: 'noun',
          meaning: {
            en: 'wedding gift',
            vi: 'quà mừng cưới (thường là tiền hoặc đồ dùng trong nhà)'
          }
        },
        {
          word: '{出|しゅっ}{産|さん}{祝|いわ}い',
          partOfSpeech: 'noun',
          meaning: {
            en: 'gift for a new baby',
            vi: 'quà mừng sinh em bé (thường là quần áo, đồ chơi trẻ em)'
          }
        },
        {
          word: 'お{中|ちゅう}{元|げん}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'summer gift (July or August) to people who help you',
            vi: 'quà mùa hè (tháng 7 hoặc 8) gửi người hay giúp đỡ mình, thường là đồ ăn'
          }
        },
        {
          word: 'お{歳|せい}{暮|ぼ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'year-end gift (December) to people who help you',
            vi: 'quà cuối năm (tháng 12) gửi người hay giúp đỡ mình, thường là đồ ăn'
          }
        },
        {
          word: 'お{香|こう}{典|でん}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'condolence money for a funeral',
            vi: 'tiền phúng viếng (gửi gia đình có người mất)'
          }
        },
        {
          word: 'お{見|み}{舞|ま}い',
          partOfSpeech: 'noun',
          meaning: { en: 'get-well gift', vi: 'quà thăm người ốm (thường là hoa hoặc trái cây)' }
        },
        {
          word: '{熨|の}{斗|し}{袋|ぶくろ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'special envelope for gifts of money',
            vi: 'phong bì đặc biệt để đựng tiền mừng hoặc tiền phúng'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{母|はは}の{日|ひ}',
          partOfSpeech: 'noun',
          meaning: { en: "Mother's Day", vi: 'Ngày của Mẹ' }
        }
      ]
    }
  ]
};
