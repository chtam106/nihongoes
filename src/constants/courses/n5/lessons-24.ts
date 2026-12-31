import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 24 (giving/receiving: あげる, もらう, くれる). */
export const n5Lesson24: Lesson<Bilingual> = {
  id: 'lesson-24',
  number: 24,
  title: {
    vi: 'Một người bạn đã xách túi giúp tôi',
    en: 'A friend carried my bag for me'
  },
  focus: {
    vi: 'Nói ai làm giúp ai với 〜てあげます, 〜てもらいます, 〜てくれます, và dùng N1 は N2 が V để nói một vật là do ai làm, ai tặng.',
    en: 'Say who does something for whom with 〜てあげます, 〜てもらいます and 〜てくれます, and use N1 は N2 が V to say who made or gave something.'
  },
  vocab: [
    {
      word: 'くれます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho, tặng (người khác cho tôi hoặc người nhà tôi)',
        en: 'to give (someone else gives to me or my family)'
      }
    },
    {
      word: '{連|つ}れて{行|い}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dẫn đi, đưa (người) đi cùng',
        en: 'to take (a person) somewhere'
      }
    },
    {
      word: '{連|つ}れて{来|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dẫn đến, đưa (người) đến',
        en: 'to bring (a person) here'
      }
    },
    {
      word: '{送|おく}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đưa, tiễn (人を〜: đưa ai ra ga, về nhà, ...)',
        en: 'to see off, to take home (人を〜: take someone to the station, home, ...)'
      }
    },
    {
      word: '{紹|しょう}{介|かい}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giới thiệu',
        en: 'to introduce'
      }
    },
    {
      word: '{案|あん}{内|ない}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dẫn đi tham quan, dẫn đường',
        en: 'to show around, to guide'
      }
    },
    {
      word: '{説|せつ}{明|めい}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giải thích',
        en: 'to explain'
      }
    },
    {
      word: '{直|なお}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sửa (đồ hỏng, lỗi sai, ...)',
        en: 'to fix, to correct (something broken, a mistake, ...)'
      }
    },
    {
      word: 'コーヒーをいれます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'pha cà phê',
        en: 'to make coffee'
      }
    },
    {
      word: 'おじいさん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ông (của người khác), cụ ông',
        en: "grandfather (someone else's); elderly man"
      }
    },
    {
      word: 'おじいちゃん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ông (cách gọi thân mật)',
        en: 'grandpa (affectionate)'
      }
    },
    {
      word: 'おばあさん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bà (của người khác), cụ bà',
        en: "grandmother (someone else's); elderly woman"
      }
    },
    {
      word: 'おばあちゃん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bà (cách gọi thân mật)',
        en: 'grandma (affectionate)'
      }
    },
    {
      word: '{準|じゅん}{備|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự chuẩn bị',
        en: 'preparation'
      }
    },
    {
      word: '{準|じゅん}{備|び}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chuẩn bị',
        en: 'to prepare, to get ready'
      }
    },
    {
      word: '{引|ひ}っ{越|こ}し',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc chuyển nhà',
        en: 'moving (to a new home)'
      }
    },
    {
      word: 'お{菓|か}{子|し}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bánh kẹo, đồ ngọt',
        en: 'sweets, snacks'
      }
    },
    {
      word: 'ホームステイ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'homestay - ở cùng nhà với người bản xứ',
        en: 'homestay (living with a local family)'
      }
    },
    {
      word: '{全|ぜん}{部|ぶ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'pronoun',
      meaning: {
        vi: 'tất cả, toàn bộ (đồ vật, sự việc)',
        en: 'all, everything (things, matters)'
      }
    },
    {
      word: '{自|じ}{分|ぶん}で',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tự mình (làm, không nhờ ai)',
        en: "by oneself, on one's own (without asking anyone)"
      }
    },
    {
      word: 'ほかに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'ngoài ra còn (ai, gì) khác',
        en: 'else, besides (another person or thing)'
      }
    },
    {
      word: 'ワゴン{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xe wagon (ô tô gia đình chở được nhiều đồ)',
        en: 'station wagon (a family car with room for a lot of things)'
      }
    },
    {
      word: '{母|はは}の{日|ひ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Ngày của Mẹ',
        en: "Mother's Day"
      }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson24-grandparents',
      title: {
        vi: 'Thăm ông bà',
        en: 'Visiting Grandpa and Grandma'
      },
      summary: {
        vi: 'Hai mẹ con nói chuyện về việc chủ nhật đến nhà ông bà.',
        en: "A mother and her child talk about going to the grandparents' house on Sunday."
      },
      speakers: [
        {
          id: 'mother',
          name: '母',
          gender: 'female'
        },
        {
          id: 'child',
          name: '子ども',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'mother',
          ja: '{日|にち}{曜|よう}{日|び}、おじいちゃんとおばあちゃんの{家|うち}へ{行|い}きましょう。',
          meaning: {
            vi: 'Chủ nhật mẹ con mình đến nhà ông bà nhé.',
            en: "Let's go to Grandpa and Grandma's house on Sunday."
          }
        },
        {
          speakerId: 'child',
          ja: 'おばあちゃんはお{菓|か}{子|し}をくれますか？',
          meaning: {
            vi: 'Bà có cho con bánh kẹo không ạ?',
            en: 'Will Grandma give me sweets?'
          }
        },
        {
          speakerId: 'mother',
          ja: 'ええ。おばあちゃんはいつもおいしいお{菓|か}{子|し}を{作|つく}ってくれますね。',
          meaning: {
            vi: 'Có chứ. Lần nào bà cũng làm bánh kẹo ngon cho mẹ con mình mà.',
            en: "Yes. Grandma always makes us delicious sweets, doesn't she?"
          }
        },
        {
          speakerId: 'child',
          ja: 'おじいちゃんは？',
          meaning: {
            vi: 'Còn ông ạ?',
            en: 'What about Grandpa?'
          }
        },
        {
          speakerId: 'mother',
          ja: 'おじいちゃんは{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれますよ。',
          meaning: {
            vi: 'Ông sẽ dẫn con ra công viên.',
            en: 'Grandpa will take you to the park.'
          }
        },
        {
          speakerId: 'child',
          ja: 'じゃ、{私|わたし}はおじいちゃんにコーヒーをいれてあげます。',
          meaning: {
            vi: 'Vậy con sẽ pha cà phê cho ông.',
            en: "Then I'll make coffee for Grandpa."
          }
        },
        {
          speakerId: 'mother',
          ja: 'いいですね。おじいちゃんはコーヒーが{好|す}きですから。',
          meaning: {
            vi: 'Hay đấy. Ông thích cà phê mà.',
            en: "That's a nice idea. Grandpa likes coffee."
          }
        }
      ]
    },
    {
      id: 'conv-lesson24-help',
      title: {
        vi: 'Chuẩn bị chuyển nhà',
        en: 'Getting ready to move'
      },
      summary: {
        vi: 'Anh Miller hỏi thăm chị Sato về việc chuyển nhà và ngỏ ý giúp.',
        en: 'Mr. Miller asks Ms. Sato about her move and offers to help.'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{佐|さ}{藤|とう}さん、{引|ひ}っ{越|こ}しの{準|じゅん}{備|び}はもう{終|お}わりましたか？',
          meaning: {
            vi: 'Chị Sato, chị chuẩn bị chuyển nhà xong chưa?',
            en: 'Ms. Sato, have you finished getting ready to move?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ、まだです。{全|ぜん}{部|ぶ}は{自|じ}{分|ぶん}でできませんから、キムさんに{手|て}{伝|つだ}ってもらいます。',
          meaning: {
            vi: 'Chưa ạ. Tôi không tự làm hết được nên sẽ nhờ chị Kim giúp.',
            en: "No, not yet. I can't do it all by myself, so I'm going to have Ms. Kim help me."
          }
        },
        {
          speakerId: 'miller',
          ja: '{私|わたし}も{手|て}{伝|つだ}いましょうか？ワゴン{車|しゃ}を{借|か}りることができますよ。',
          meaning: {
            vi: 'Tôi cũng giúp một tay nhé? Tôi thuê được xe wagon đấy.',
            en: 'Shall I help too? I can rent a station wagon.'
          }
        },
        {
          speakerId: 'sato',
          ja: '{本|ほん}{当|とう}ですか？ありがとうございます。じゃ、お{願|ねが}いします。あ、お{菓|か}{子|し}をどうぞ。これは{母|はは}が{作|つく}りました。',
          meaning: {
            vi: 'Thật ạ? Cảm ơn anh. Vậy nhờ anh nhé. À, mời anh ăn bánh. Bánh này là mẹ tôi làm đấy.',
            en: 'Really? Thank you. Then yes, please. Oh, please have some sweets. My mother made these.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。いただきます。',
          meaning: {
            vi: 'Cảm ơn chị. Vậy tôi ăn nhé.',
            en: "Thank you. I'll have some."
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
          ja: '{友|とも}{達|だち}が{私|わたし}に{本|ほん}をくれました。',
          meaning: {
            vi: 'Bạn tôi đã cho tôi một quyển sách.',
            en: 'My friend gave me a book.'
          }
        }
      ],
      clozes: [
        {
          before: '{佐|さ}{藤|とう}さんが{妹|いもうと}にお{菓|か}{子|し}を',
          answer: 'くれました',
          after: '。',
          distractors: ['あげました', 'もらいました', 'くれます'],
          meaning: {
            vi: 'Chị Sato đã cho em gái tôi bánh kẹo.',
            en: 'Ms. Sato gave my younger sister some sweets.'
          }
        },
        {
          before: '{佐|さ}{藤|とう}さんが{私|わたし}',
          answer: 'に',
          after: 'お{菓|か}{子|し}をくれました。',
          distractors: ['を', 'が', 'で'],
          meaning: {
            vi: 'Chị Sato đã cho tôi bánh kẹo.',
            en: 'Ms. Sato gave me some sweets.'
          }
        },
        {
          before: '{母|はは}',
          answer: 'が',
          after: '{私|わたし}に{時計|とけい}をくれました。',
          distractors: ['に', 'を', 'で'],
          meaning: {
            vi: 'Mẹ đã tặng tôi chiếc đồng hồ.',
            en: 'My mother gave me a watch.'
          }
        }
      ],
      title: {
        vi: 'Người khác cho tôi',
        en: 'Someone gives me something'
      },
      explanation: {
        vi: 'X が {私|わたし}に N を くれます: X cho tôi N. Tiếng Việt chỉ có một chữ "cho", tiếng Nhật chia theo ai cho và ai nhận:\n- くれます: người khác cho tôi hoặc cho người nhà tôi.\n- [あげます](n5-7: N1 に N2 を あげます): tôi cho người khác, kể cả người nhà tôi ({私|わたし}は {妹|いもうと}に お{菓|か}{子|し}を あげました), hay người khác cho nhau.\nNgười cho đi với が, người nhận đi với に. Khi người cho là chủ đề đang nói tới thì dùng は (おばあちゃんは お{菓|か}{子|し}を くれます). {私|わたし}に thường được lược đi.\nCùng một việc có thể nói từ phía người nhận bằng [もらいます](n5-7: N1 に / から N2 を もらいます). Ví dụ: {私|わたし}は {母|はは}に {時計|とけい}を もらいました (mẹ tặng tôi chiếc đồng hồ).',
        en: 'X が {私|わたし}に N を くれます: X gives me N. English has just one verb, "give", but Japanese chooses by who gives and who receives:\n- くれます: someone else gives to me or to someone in my family.\n- [あげます](n5-7: N1 に N2 を あげます): I give to someone else, including someone in my own family ({私|わたし}は {妹|いもうと}に お{菓|か}{子|し}を あげました), or other people give to each other.\nThe giver takes が and the receiver takes に. When the giver is the topic you are already talking about, use は (おばあちゃんは お{菓|か}{子|し}を くれます). {私|わたし}に is usually left out.\nThe same event can be told from the receiver\'s side with [もらいます](n5-7: N1 に / から N2 を もらいます). For example: {私|わたし}は {母|はは}に {時計|とけい}を もらいました (I got a watch from my mother).'
      },

      examples: [
        {
          ja: '{母|はは}が{私|わたし}に{時計|とけい}をくれました。',
          meaning: {
            vi: 'Mẹ đã tặng tôi chiếc đồng hồ.',
            en: 'My mother gave me a watch.'
          }
        },
        {
          ja: '{友|とも}{達|だち}がお{弁|べん}{当|とう}をくれました。',
          meaning: {
            vi: 'Bạn tôi đã cho tôi cơm hộp.',
            en: 'My friend gave me a boxed lunch.'
          }
        },
        {
          ja: '{佐|さ}{藤|とう}さんが{妹|いもうと}にお{菓|か}{子|し}をくれました。',
          meaning: {
            vi: 'Chị Sato đã cho em gái tôi bánh kẹo.',
            en: 'Ms. Sato gave my younger sister some sweets.'
          }
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{妹|いもうと}に{本|ほん}を{読|よ}んであげました。',
          meaning: {
            vi: 'Tôi đã đọc sách cho em gái nghe.',
            en: 'I read a book to my younger sister.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{友|とも}{達|だち}に{町|まち}を{案|あん}{内|ない}して',
          answer: 'あげました',
          after: '。',
          distractors: ['くれました', 'もらいました', 'あげます'],
          meaning: {
            vi: 'Tôi đã dẫn bạn tôi đi tham quan thành phố.',
            en: 'I showed my friend around town.'
          }
        },
        {
          before: '{母|はは}の{誕|たん}{生|じょう}{日|び}にケーキを',
          answer: '{作|つく}って',
          after: 'あげました。',
          distractors: ['{作|つく}りて', '{作|つく}った', '{作|つく}る'],
          meaning: {
            vi: 'Vào sinh nhật mẹ, tôi đã làm bánh cho mẹ.',
            en: 'I made a cake for my mother on her birthday.'
          }
        },
        {
          before: '{私|わたし}は{友|とも}{達|だち}',
          answer: 'を',
          after: '{駅|えき}まで{送|おく}ってあげました。',
          distractors: ['に', 'が', 'で'],
          meaning: {
            vi: 'Tôi đã đưa bạn tôi ra ga.',
            en: 'I took my friend to the station.'
          }
        }
      ],
      title: {
        vi: 'Làm giúp ai',
        en: 'Doing something for someone'
      },
      explanation: {
        vi: 'Dùng khi mình, hoặc ai đó, làm một việc giúp người khác, giống "làm ... cho ...". A は B に (hoặc を, の) V-て あげます: A làm V giúp B.\nNgười được giúp đi với に, を hay の là tùy động từ: giữ nguyên trợ từ của câu thường, chỉ đổi động từ sang V-て あげます.\n- Người nhận: に ({妹|いもうと}に {本|ほん}を {読|よ}んで あげます).\n- Người được đưa, được tiễn: を ({友|とも}{達|だち}を {駅|えき}まで {送|おく}って あげます).\n- Đồ của người đó: の ({友|とも}{達|だち}の {自|じ}{転|てん}{車|しゃ}を {直|なお}して あげます).\nLưu ý:\n- Người được giúp là tôi thì không dùng mẫu này mà dùng [V-て くれます](n5-24: V-て くれます).\n- Nói mẫu này với người trên thì dễ bị hiểu là kể công. Khi đó nên dùng [〜ましょうか](n5-14: V-ましょうか).',
        en: 'Use this when you, or someone else, do something to help another person, like "do ... for ...". A は B に (or を, の) V-て あげます: A does V for B.\nWhether the person who is helped takes に, を or の depends on the verb: keep the particle of the ordinary sentence and only change the verb to V-て あげます.\n- The receiver: に ({妹|いもうと}に {本|ほん}を {読|よ}んで あげます).\n- The person you take or see off: を ({友|とも}{達|だち}を {駅|えき}まで {送|おく}って あげます).\n- Something that belongs to that person: の ({友|とも}{達|だち}の {自|じ}{転|てん}{車|しゃ}を {直|なお}して あげます).\nNote:\n- When the person who is helped is you, do not use this pattern. Use [V-て くれます](n5-24: V-て くれます).\n- Said to someone above you, this pattern can sound as if you want credit for the favor. In that case, use [〜ましょうか](n5-14: V-ましょうか) instead.'
      },
      examples: [
        {
          ja: '{私|わたし}は{友|とも}{達|だち}に{町|まち}を{案|あん}{内|ない}してあげました。',
          meaning: {
            vi: 'Tôi đã dẫn bạn tôi đi tham quan thành phố.',
            en: 'I showed my friend around town.'
          }
        },
        {
          ja: '{母|はは}の{誕|たん}{生|じょう}{日|び}にケーキを{作|つく}ってあげました。',
          meaning: {
            vi: 'Vào sinh nhật mẹ, tôi đã làm bánh cho mẹ.',
            en: 'I made a cake for my mother on her birthday.'
          }
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{友|とも}{達|だち}に{引|ひ}っ{越|こ}しを{手|て}{伝|つだ}ってもらいました。',
          meaning: {
            vi: 'Tôi đã được bạn bè giúp chuyển nhà.',
            en: 'I had my friends help me move.'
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
          meaning: {
            vi: 'Tôi đã nhờ chị Sato giới thiệu người mới.',
            en: 'I had Ms. Sato introduce a new person to me.'
          }
        },
        {
          before: '{佐|さ}{藤|とう}さん',
          answer: 'に',
          after: '{道|みち}を{教|おし}えてもらいました。',
          distractors: ['が', 'を', 'で'],
          meaning: {
            vi: 'Tôi đã được chị Sato chỉ đường.',
            en: 'I got Ms. Sato to tell me the way.'
          }
        },
        {
          before: '{全|ぜん}{部|ぶ}は{自|じ}{分|ぶん}でできませんでしたから、{友|とも}{達|だち}に',
          answer: '{手|て}{伝|つだ}って',
          after: 'もらいました。',
          distractors: ['{手|て}{伝|つだ}いて', '{手|て}{伝|つだ}った', '{手|て}{伝|つだ}う'],
          meaning: {
            vi: 'Tôi không tự làm hết được nên đã nhờ bạn bè giúp.',
            en: "I couldn't do it all by myself, so I had my friends help me."
          }
        }
      ],
      title: {
        vi: 'Được ai làm giúp',
        en: 'Having someone do something for you'
      },
      explanation: {
        vi: 'Dùng khi kể rằng có người làm một việc giúp mình. Câu kể từ phía người được giúp, và cho thấy người đó coi việc ấy là được giúp, thấy biết ơn.\nA は B に V-て もらいます: A được B làm V giúp.\n- A là người được giúp, làm chủ đề. A là tôi thì {私|わたし}は thường được lược đi.\n- B là người làm V, đi với に.\nLưu ý:\n- Đây là câu kể lại việc cho người khác nghe, không phải lời cảm ơn nói với B.\n- Câu không cho biết mình có mở lời nhờ hay B tự làm, nên tiếng Việt tùy tình huống mà dịch "được B làm giúp" hay "nhờ B làm".',
        en: 'Use this to tell that someone did something to help you. The sentence is told from the side of the person who is helped, and it shows that this person sees it as a favor and is grateful.\nA は B に V-て もらいます: B does V for A.\n- A is the person who is helped, and is the topic. When A is the speaker, {私|わたし}は is usually left out.\n- B is the person who does V, and takes に.\nNote:\n- This sentence tells someone else what happened. It is not a thank-you said to B.\n- The sentence does not show whether you asked B or B offered, so depending on the situation, English says "B did ... for me" or "I had B do ...".'
      },
      examples: [
        {
          ja: '{私|わたし}は{佐|さ}{藤|とう}さんに{新|あたら}しい{人|ひと}を{紹|しょう}{介|かい}してもらいました。',
          meaning: {
            vi: 'Tôi đã nhờ chị Sato giới thiệu người mới.',
            en: 'I had Ms. Sato introduce a new person to me.'
          }
        },
        {
          ja: '{全|ぜん}{部|ぶ}は{自|じ}{分|ぶん}でできませんでしたから、{友|とも}{達|だち}に{手|て}{伝|つだ}ってもらいました。',
          meaning: {
            vi: 'Tôi không tự làm hết được nên đã nhờ bạn bè giúp.',
            en: "I couldn't do it all by myself, so I had my friends help me."
          }
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      flashcardSentences: [
        {
          ja: '{母|はは}が{駅|えき}まで{送|おく}ってくれました。',
          meaning: {
            vi: 'Mẹ đã đưa tôi ra ga.',
            en: 'My mother took me to the station.'
          }
        },
        {
          ja: '{兄|あに}が{私|わたし}をプールへ{連|つ}れて{行|い}ってくれました。',
          meaning: {
            vi: 'Anh trai đã dẫn tôi đi bể bơi.',
            en: 'My older brother took me to the pool.'
          }
        },
        {
          ja: '{父|ちち}が{私|わたし}の{自|じ}{転|てん}{車|しゃ}を{直|なお}してくれました。',
          meaning: {
            vi: 'Bố đã sửa xe đạp cho tôi.',
            en: 'My father fixed my bicycle for me.'
          }
        }
      ],
      clozes: [
        {
          before: '{兄|あに}が{駅|えき}まで',
          answer: '{送|おく}って',
          after: 'くれました。',
          distractors: ['{送|おく}りて', '{送|おく}った', '{送|おく}る'],
          meaning: {
            vi: 'Anh trai đã đưa tôi ra ga.',
            en: 'My older brother took me to the station.'
          }
        },
        {
          before: 'ミラーさん',
          answer: 'が',
          after: '{子|こ}どもを{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれました。',
          distractors: ['に', 'を', 'で'],
          meaning: {
            vi: 'Anh Miller đã dẫn con tôi đi công viên giúp tôi.',
            en: 'Mr. Miller took my child to the park for me.'
          }
        },
        {
          before: '「すてきな{傘|かさ}ですね。」「ええ、{田|た}{中|なか}さんが{貸|か}して',
          answer: 'くれました',
          after: '。」',
          distractors: ['あげました', 'もらいました', 'くれません'],
          meaning: {
            vi: 'Cái ô đẹp quá nhỉ. - Vâng, anh Tanaka cho tôi mượn đấy.',
            en: "That's a lovely umbrella. - Yes, Mr. Tanaka lent it to me."
          }
        }
      ],
      title: {
        vi: 'Ai đó làm giúp tôi',
        en: 'Someone does something for me'
      },
      explanation: {
        vi: 'Dùng khi kể người khác làm một việc giúp mình. B が {私|わたし}に V-て くれます: B làm V cho tôi. Cùng một việc với [V-て もらいます](n5-24: V-て もらいます) nhưng người giúp làm chủ ngữ.\nVí dụ: {兄|あに}が {私|わたし}に {本|ほん}を {貸|か}して くれました = {私|わたし}は {兄|あに}に {本|ほん}を {貸|か}して もらいました (anh trai cho tôi mượn sách).\nNgười giúp đi với が (hoặc は khi đang nói về người đó). Người được giúp là tôi hoặc người phía tôi (người nhà tôi, ...), nên {私|わたし}に thường được lược đi.\nTrợ từ chỉ người được giúp giữ như câu không có くれます: {私|わたし}に {見|み}せて くれます, {私|わたし}を {駅|えき}へ {連|つ}れて {行|い}って くれます, {私|わたし}の {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って くれます.',
        en: 'Use this to tell that someone else did something to help you. B が {私|わたし}に V-て くれます: B does V for me. It is the same event as [V-て もらいます](n5-24: V-て もらいます), but the person who helps is the subject.\nFor example: {兄|あに}が {私|わたし}に {本|ほん}を {貸|か}して くれました = {私|わたし}は {兄|あに}に {本|ほん}を {貸|か}して もらいました (my older brother lent me a book).\nThe person who helps takes が (or は when you are talking about that person). The person who is helped is me or someone on my side (my family, ...), so {私|わたし}に is usually left out.\nThe particle for the person who is helped stays the same as in the sentence without くれます: {私|わたし}に {見|み}せて くれます, {私|わたし}を {駅|えき}へ {連|つ}れて {行|い}って くれます, {私|わたし}の {引|ひ}っ{越|こ}しを {手|て}{伝|つだ}って くれます.'
      },

      examples: [
        {
          ja: 'おばあちゃんがお{菓|か}{子|し}を{作|つく}ってくれます。',
          meaning: {
            vi: 'Bà thường làm bánh kẹo cho tôi.',
            en: 'Grandma makes sweets for me.'
          }
        },
        {
          ja: 'ミラーさんが{子|こ}どもを{公|こう}{園|えん}へ{連|つ}れて{行|い}ってくれました。',
          meaning: {
            vi: 'Anh Miller đã dẫn con tôi đi công viên giúp tôi.',
            en: 'Mr. Miller took my child to the park for me.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi ai đã giúp người nghe: だれが + V-て くれましたか. Người được giúp ở đây là người mình đang hỏi (hoặc người nhà của họ), không phải mình.\nTrả lời: tên người giúp + が + V-て くれました. Lúc này người được giúp là người trả lời.',
          en: "To ask who helped the listener: だれが + V-て くれましたか. Here the person who was helped is the one you are asking (or their family), not you.\nAnswer: the helper's name + が + V-て くれました. Now the person who was helped is the one answering."
        },
        examples: [
          {
            ja: 'だれが{引|ひ}っ{越|こ}しを{手|て}{伝|つだ}ってくれましたか？',
            meaning: {
              vi: 'Ai đã giúp chị chuyển nhà?',
              en: 'Who helped you move?'
            },
            dialogueGroup: 'd-24-4-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'キムさんとミラーさんが{手|て}{伝|つだ}ってくれました。',
            meaning: {
              vi: 'Chị Kim và anh Miller đã giúp tôi.',
              en: 'Ms. Kim and Mr. Miller helped me.'
            },
            dialogueGroup: 'd-24-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N1 は N2 が V',
      flashcardSentences: [
        {
          ja: 'このケーキは{母|はは}が{作|つく}りました。',
          meaning: {
            vi: 'Chiếc bánh này là mẹ tôi làm.',
            en: 'My mother made this cake.'
          }
        },
        {
          ja: 'この{時計|とけい}は{父|ちち}がくれました。',
          meaning: {
            vi: 'Chiếc đồng hồ này là bố tôi tặng.',
            en: 'My father gave me this watch.'
          }
        }
      ],
      clozes: [
        {
          before: 'この{写|しゃ}{真|しん}は{兄|あに}',
          answer: 'が',
          after: '{撮|と}りました。',
          distractors: ['は', 'を', 'に'],
          meaning: {
            vi: 'Bức ảnh này là anh trai tôi chụp.',
            en: 'My older brother took this photo.'
          }
        },
        {
          before: 'このケーキ',
          answer: 'は',
          after: '{母|はは}が{作|つく}りました。',
          distractors: ['が', 'に', 'で'],
          meaning: {
            vi: 'Chiếc bánh này là mẹ tôi làm.',
            en: 'My mother made this cake.'
          }
        },
        {
          before: 'このセーターは',
          answer: 'だれが',
          after: '{作|つく}りましたか？',
          distractors: ['だれは', 'だれを', 'だれに'],
          meaning: {
            vi: 'Cái áo len này là ai đan vậy?',
            en: 'Who made this sweater?'
          }
        }
      ],
      title: {
        vi: 'Đưa vật lên làm chủ đề',
        en: 'Making the thing the topic'
      },
      explanation: {
        vi: 'Dùng khi đang nói về một món đồ và muốn cho biết ai đã cho, đã làm ra hay đã chụp nó. Món đồ lên đầu câu với は, người làm đi với が.\nVí dụ: {父|ちち}が この {時計|とけい}を くれました → この {時計|とけい}は {父|ちち}が くれました (cái đồng hồ này là bố tôi cho).\nBạn đã học cách [đổi を thành は](n5-17: Topic は (を→は)). Điểm mới ở đây: món đồ với は đứng lên đầu câu, trước người làm (〜が), vì nó là điều đang nói tới.\nLưu ý: khi cả hai người đã biết đang nói về cái gì thì món đồ đi với は thường được lược đi: {母|はは}が {作|つく}って くれました, không cần nói この セーターは.',
        en: 'Use this when you are talking about an object and want to say who gave it, made it or took it. The object comes first with は, and the person who did it takes が.\nFor example: {父|ちち}が この {時計|とけい}を くれました → この {時計|とけい}は {父|ちち}が くれました (my father gave me this watch).\nYou have learned how to [change を to は](n5-17: Topic は (を→は)). What is new here: the object with は comes at the start of the sentence, before the person who did it (〜が), because it is what you are talking about.\nNote: when both people already know what is being talked about, the object with は is usually left out: {母|はは}が {作|つく}って くれました, with no need to say この セーターは.'
      },

      examples: [
        {
          ja: 'この{写|しゃ}{真|しん}は{兄|あに}が{撮|と}りました。',
          meaning: {
            vi: 'Bức ảnh này là anh trai tôi chụp.',
            en: 'My older brother took this photo.'
          }
        },
        {
          ja: 'すてきなセーターですね。',
          meaning: {
            vi: 'Áo len đẹp quá nhỉ.',
            en: "That's a lovely sweater."
          },
          dialogueGroup: 'd-24-5-1',
          speaker: {
            name: '佐藤',
            gender: 'female'
          }
        },
        {
          ja: 'ええ、{母|はは}が{作|つく}ってくれました。',
          meaning: {
            vi: 'Vâng, mẹ tôi đan cho tôi đấy.',
            en: 'Yes, my mother made it for me.'
          },

          dialogueGroup: 'd-24-5-1',
          speaker: {
            name: 'トム',
            gender: 'male'
          }
        }
      ]
    }
  ]
};
