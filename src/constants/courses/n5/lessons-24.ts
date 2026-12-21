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
    vi: 'Diễn tả cho/nhận với 〜てあげます, 〜てもらいます, 〜てくれます, và dùng N1 は N2 が V để nói ai đã làm gì với một vật.'
  },
  vocab: [
    {
      kana: 'くれます',
      partOfSpeech: 'verb',
      romaji: 'kuremasu',
      meaning: {
        en: 'to give (to me/us; someone of equal or lower status gives)',
        vi: 'cho tôi, cho chúng tôi (người ngang hàng hoặc người dưới cho)'
      }
    },
    {
      kana: 'つれていきます',
      partOfSpeech: 'verb',
      kanji: '連れて行きます',
      romaji: 'tsurete ikimasu',
      meaning: {
        en: 'to take (a person) along, to bring someone',
        vi: 'dẫn đi, đưa (người) đi cùng'
      },
      ruby: [
        { base: '連', reading: 'つ' },
        { base: '行', reading: 'い' }
      ]
    },
    {
      kana: 'つれてきます',
      partOfSpeech: 'verb',
      kanji: '連れて来ます',
      romaji: 'tsurete kimasu',
      meaning: { en: 'to bring (a person) along', vi: 'dẫn đến, đưa (người) đến' },
      ruby: [
        { base: '連', reading: 'つ' },
        { base: '来', reading: 'き' }
      ]
    },
    {
      kana: 'おくります',
      partOfSpeech: 'verb',
      kanji: '送ります',
      romaji: 'okurimasu',
      meaning: {
        en: 'to see off, to escort (人を～: see someone off)',
        vi: 'tiễn, đưa (人を～: tiễn ai)'
      },
      ruby: [{ base: '送', reading: 'おく' }]
    },
    {
      kana: 'しょうかいします',
      partOfSpeech: 'verb',
      kanji: '紹介します',
      romaji: 'shōkai shimasu',
      meaning: { en: 'to introduce', vi: 'giới thiệu' },
      ruby: [
        { base: '紹', reading: 'しょう' },
        { base: '介', reading: 'かい' }
      ]
    },
    {
      kana: 'あんないします',
      partOfSpeech: 'verb',
      kanji: '案内します',
      romaji: 'annai shimasu',
      meaning: { en: 'to show around, to guide', vi: 'hướng dẫn, dẫn đi tham quan' },
      ruby: [
        { base: '案', reading: 'あん' },
        { base: '内', reading: 'ない' }
      ]
    },
    {
      kana: 'せつめいします',
      partOfSpeech: 'verb',
      kanji: '説明します',
      romaji: 'setsumei shimasu',
      meaning: { en: 'to explain', vi: 'giải thích' },
      ruby: [
        { base: '説', reading: 'せつ' },
        { base: '明', reading: 'めい' }
      ]
    },
    {
      kana: 'なおします',
      partOfSpeech: 'verb',
      kanji: '直します',
      romaji: 'naoshimasu',
      meaning: { en: 'to repair, to fix', vi: 'sửa, chữa (đồ bị hỏng)' },
      ruby: [{ base: '直', reading: 'なお' }]
    },
    {
      kana: 'コーヒーをいれます',
      partOfSpeech: 'verb',
      romaji: 'Kōhī o iremasu',
      meaning: { en: 'to make coffee', vi: 'pha cà phê' }
    },
    {
      kana: 'おじいさん',
      partOfSpeech: 'noun',
      romaji: 'ojīsan',
      meaning: { en: 'grandfather; old man (polite)', vi: 'ông (lịch sự)' }
    },
    {
      kana: 'おじいちゃん',
      partOfSpeech: 'noun',
      romaji: 'ojīchan',
      meaning: { en: 'grandpa (informal)', vi: 'ông (thân mật)' }
    },
    {
      kana: 'おばあさん',
      partOfSpeech: 'noun',
      romaji: 'obāsan',
      meaning: { en: 'grandmother; old woman (polite)', vi: 'bà (lịch sự)' }
    },
    {
      kana: 'おばあちゃん',
      partOfSpeech: 'noun',
      romaji: 'obāchan',
      meaning: { en: 'grandma (informal)', vi: 'bà (thân mật)' }
    },
    {
      kana: 'じゅんび',
      partOfSpeech: 'noun',
      kanji: '準備',
      romaji: 'junbi',
      meaning: { en: 'preparation', vi: 'sự chuẩn bị' },
      ruby: [
        { base: '準', reading: 'じゅん' },
        { base: '備', reading: 'び' }
      ]
    },
    {
      kana: 'じゅんびします',
      partOfSpeech: 'verb',
      kanji: '準備します',
      romaji: 'junbi shimasu',
      meaning: { en: 'to prepare', vi: 'chuẩn bị' },
      ruby: [
        { base: '準', reading: 'じゅん' },
        { base: '備', reading: 'び' }
      ]
    },
    {
      kana: 'ひっこし',
      partOfSpeech: 'noun',
      kanji: '引っ越し',
      romaji: 'hikkoshi',
      meaning: { en: 'moving house', vi: 'việc chuyển nhà' },
      ruby: [
        { base: '引', reading: 'ひ' },
        { base: '越', reading: 'こ' }
      ]
    },
    {
      kana: 'いみ',
      partOfSpeech: 'noun',
      kanji: '意味',
      romaji: 'imi',
      meaning: { en: 'meaning', vi: 'ý nghĩa (của từ)' },
      ruby: [
        { base: '意', reading: 'い' },
        { base: '味', reading: 'み' }
      ]
    },
    {
      kana: 'おかし',
      partOfSpeech: 'noun',
      kanji: 'お菓子',
      romaji: 'okashi',
      meaning: { en: 'sweets, snacks', vi: 'bánh kẹo, đồ ngọt' },
      ruby: [
        { base: '菓', reading: 'か' },
        { base: '子', reading: 'し' }
      ]
    },
    {
      kana: 'ホームステイ',
      partOfSpeech: 'noun',
      romaji: 'hōmusutei',
      meaning: { en: 'homestay', vi: 'homestay, ở nhà dân bản xứ' }
    },
    {
      kana: 'ぜんぶ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'pronoun', vi: 'pronoun' },
      kanji: '全部',
      romaji: 'zenbu',
      meaning: { en: 'all, everything', vi: 'tất cả, toàn bộ' },
      ruby: [
        { base: '全', reading: 'ぜん' },
        { base: '部', reading: 'ぶ' }
      ]
    },
    {
      kana: 'じぶんで',
      partOfSpeech: 'adverb',
      kanji: '自分で',
      romaji: 'jibun de',
      meaning: { en: "by oneself, on one's own", vi: 'tự mình, tự làm' },
      ruby: [
        { base: '自', reading: 'じ' },
        { base: '分', reading: 'ぶん' }
      ]
    },
    {
      kana: 'ほかに',
      partOfSpeech: 'adverb',
      romaji: 'hoka ni',
      meaning: { en: 'besides, in addition', vi: 'ngoài ra, thêm nữa' }
    },
    {
      kana: 'ワゴンしゃ',
      partOfSpeech: 'noun',
      kanji: 'ワゴン車',
      romaji: 'wagon sha',
      meaning: { en: 'station wagon, estate car', vi: 'xe wagon' },
      ruby: [{ base: '車', reading: 'しゃ' }]
    },
    {
      kana: 'べんとう',
      partOfSpeech: 'noun',
      kanji: '弁当',
      romaji: 'bentō',
      meaning: { en: 'boxed lunch', vi: 'cơm hộp' },
      ruby: [
        { base: '弁', reading: 'べん' },
        { base: '当', reading: 'とう' }
      ]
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
          jp: '日曜日 おじいちゃんと おばあちゃんの うちへ 行きましょう。',
          romaji: 'Nichiyōbi ojīchan to obāchan no uchi e ikimashō.',
          meaning: {
            en: "Let us go to grandpa and grandma's house on Sunday.",
            vi: 'Chủ nhật chúng ta đi nhà ông bà nhé.'
          },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'child',
          jp: 'おばあちゃんが お菓子を くれますか。',
          romaji: 'Obāchan ga okashi o kuremasu ka.',
          meaning: { en: 'Will grandma give us sweets?', vi: 'Bà có cho bánh kẹo không?' },
          ruby: [
            { base: '菓', reading: 'か' },
            { base: '子', reading: 'し' }
          ]
        },
        {
          speakerId: 'mother',
          jp: 'ええ。おじいちゃんが コーヒーを 入れて くれますよ。',
          romaji: 'Ee. Ojīchan ga kōhī o irete kuremasu yo.',
          meaning: {
            en: 'Yes. Grandpa will make coffee for us.',
            vi: 'Ừ. Ông sẽ pha cà phê cho chúng ta.'
          },
          ruby: [{ base: '入', reading: 'い' }]
        }
      ]
    },
    {
      id: 'conv-lesson24-help',
      title: { en: 'Helping a friend', vi: 'Giúp bạn' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          jp: '引っ越しの 準備、手伝いましょうか。',
          romaji: 'Hikkoshi no junbi, tetsudaimashō ka.',
          meaning: {
            en: 'Shall I help you prepare for the move?',
            vi: 'Tôi giúp chuẩn bị chuyển nhà nhé?'
          },
          ruby: [
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' },
            { base: '準', reading: 'じゅん' },
            { base: '備', reading: 'び' },
            { base: '手', reading: 'て' },
            { base: '伝', reading: 'つだ' }
          ]
        },
        {
          speakerId: 'sato',
          jp: 'ありがとう。ワゴン車を 貸して もらえませんか。',
          romaji: 'Arigatō. Wagon sha o kashite moraemasen ka.',
          meaning: {
            en: 'Thank you. Could I borrow your station wagon?',
            vi: 'Cảm ơn. Tôi mượn xe wagon được không?'
          },
          ruby: [
            { base: '車', reading: 'しゃ' },
            { base: '貸', reading: 'か' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'いいですよ。私が 駅まで 送ります。',
          romaji: 'Ii desu yo. Watashi ga eki made okurimasu.',
          meaning: {
            en: 'Sure. I will see you off to the station.',
            vi: 'Được. Tôi tiễn bạn đến ga.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '駅', reading: 'えき' },
            { base: '送', reading: 'おく' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      flashcardSentences: [
        {
          jp: '友達が 私に 本を くれました。',
          romaji: 'Tomodachi ga watashi ni hon o kuremashita.',
          meaning: {
            en: 'My friend gave me a book. (the friend is the subject, I am the receiver)',
            vi: 'Bạn tôi đã cho tôi một cuốn sách. (bạn là chủ ngữ, tôi là người nhận)'
          },
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '私', reading: 'わたし' },
            { base: '本', reading: 'ほん' }
          ]
        }
      ],
      highlights: ['に', 'を', 'くれます'],
      title: {
        en: 'Someone gives me (N に N を くれます)',
        vi: 'Ai đó cho tôi (N に N を くれます)'
      },
      explanation: {
        en: 'X が 私に N を くれます: X gives N to me. Use くれます only when the receiver is me or someone on my side (family, close friends); when I or anyone else gives to another person, use あげます. The giver takes が, the receiver takes に, and 私に is often left out.',
        vi: 'X が 私に N を くれます: X cho tôi N. Chỉ dùng くれます khi người nhận là tôi hoặc người phía tôi (gia đình, bạn thân); khi tôi hay ai khác cho người khác thì dùng あげます. Người cho đi với が, người nhận đi với に, và 私に thường được lược đi.'
      },
      explanationRuby: [
        { base: '私', reading: 'わたし' },
        { base: '私', reading: 'わたし' }
      ],
      examples: [
        {
          jp: 'おじいちゃんが 私に 意味を 説明して くれました。',
          romaji: 'Ojīchan ga watashi ni imi o setsumei shite kuremashita.',
          meaning: {
            en: 'Grandpa explained the meaning to me.',
            vi: 'Ông giải thích nghĩa cho tôi.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '意', reading: 'い' },
            { base: '味', reading: 'み' },
            { base: '説', reading: 'せつ' },
            { base: '明', reading: 'めい' }
          ]
        },
        {
          jp: '友達が 弁当を くれました。',
          romaji: 'Tomodachi ga bentō o kuremashita.',
          meaning: { en: 'A friend gave me a boxed lunch.', vi: 'Bạn tôi cho tôi cơm hộp.' },
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '弁', reading: 'べん' },
            { base: '当', reading: 'とう' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      flashcardSentences: [
        {
          jp: '私は 妹に 本を 読んで あげました。',
          romaji: 'Watashi wa imōto ni hon o yonde agemashita.',
          meaning: {
            en: 'I read a book to my little sister. (doing a favor for someone)',
            vi: 'Tôi đã đọc sách cho em gái nghe. (làm việc tốt cho người khác)'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '妹', reading: 'いもうと' },
            { base: '本', reading: 'ほん' },
            { base: '読', reading: 'よ' }
          ]
        }
      ],
      highlights: ['て', 'あげます'],
      title: {
        en: 'Doing a favor for someone (V-て あげます)',
        vi: 'Làm ơn cho ai (V-て あげます)'
      },
      explanation: {
        en: 'A は B に V-て あげます: A does V for B, as a favor. The doer is the topic, the person helped takes に. Said straight to a superior it can sound like boasting, so offer with 〜ましょうか instead.',
        vi: 'A は B に V-て あげます: A làm V giúp B. Người làm là chủ đề, người được giúp đi với に. Nói thẳng với người trên dễ nghe như kể công, nên khi đó hãy dùng 〜ましょうか.'
      },
      examples: [
        {
          jp: '私は 友達に 町を 案内して あげました。',
          romaji: 'Watashi wa tomodachi ni machi o annaishite agemashita.',
          meaning: {
            en: 'I showed my friend around town.',
            vi: 'Tôi hướng dẫn bạn tôi tham quan thị trấn.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '町', reading: 'まち' },
            { base: '案', reading: 'あん' },
            { base: '内', reading: 'ない' }
          ]
        },
        {
          jp: '母の 誕生日に ケーキを 作って あげました。',
          romaji: 'Haha no tanjōbi ni kēki o tsukutte agemashita.',
          meaning: {
            en: 'I made a cake for my mother on her birthday.',
            vi: 'Tôi làm bánh tặng mẹ vào ngày sinh nhật.'
          },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '誕', reading: 'たん' },
            { base: '生', reading: 'じょう' },
            { base: '日', reading: 'び' },
            { base: '作', reading: 'つく' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      flashcardSentences: [
        {
          jp: '私は 友達に 引っ越しを 手伝って もらいました。',
          romaji: 'Watashi wa tomodachi ni hikkoshi o tetsudatte moraimashita.',
          meaning: {
            en: 'My friend helped me move house. (I am the subject and receive the help)',
            vi: 'Tôi đã được bạn tôi giúp chuyển nhà. (tôi là chủ ngữ, tôi nhận được sự giúp đỡ)'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' },
            { base: '手', reading: 'て' },
            { base: '伝', reading: 'つだ' }
          ]
        }
      ],
      highlights: ['て', 'もらいます'],
      title: { en: 'Receiving a favor (V-て もらいます)', vi: 'Nhận ơn (V-て もらいます)' },
      explanation: {
        en: 'A は B に V-て もらいます: A has V done for them by B. B is the one who actually does V. The receiver of the favor is the topic, the person who does the action takes に.',
        vi: 'A は B に V-て もらいます: A được B làm V cho. Người thật sự làm V là B. Người nhận ơn là chủ đề, người làm hành động đi với に.'
      },
      examples: [
        {
          jp: '私は 佐藤さんに 新しい 人を 紹介して もらいました。',
          romaji: 'Watashi wa Satō-san ni atarashii hito o shōkai shite moraimashita.',
          meaning: {
            en: 'Mr. Sato introduced a new person to me.',
            vi: 'Anh Sato giới thiệu người mới cho tôi.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '新', reading: 'あたら' },
            { base: '人', reading: 'ひと' },
            { base: '紹', reading: 'しょう' },
            { base: '介', reading: 'かい' }
          ]
        },
        {
          jp: '全部 自分で できません。手伝って もらいました。',
          romaji: 'Zenbu jibun de dekimasen. Tetsudatte moraimashita.',
          meaning: {
            en: 'I could not do everything alone. I got help.',
            vi: 'Tôi không làm hết một mình. Tôi được giúp.'
          },
          ruby: [
            { base: '全', reading: 'ぜん' },
            { base: '部', reading: 'ぶ' },
            { base: '自', reading: 'じ' },
            { base: '分', reading: 'ぶん' },
            { base: '手', reading: 'て' },
            { base: '伝', reading: 'つだ' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      flashcardSentences: [
        {
          jp: '母が 駅まで 送って くれました。',
          romaji: 'Haha ga eki made okutte kuremashita.',
          meaning: {
            en: 'My mother took me to the station. (said with gratitude, mother did it for me)',
            vi: 'Mẹ đã đưa tôi ra ga. (nói với lòng biết ơn, mẹ làm giúp tôi)'
          },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '駅', reading: 'えき' },
            { base: '送', reading: 'おく' }
          ]
        },
        {
          jp: '兄が 私を 動物園へ 連れて 行って くれました。',
          romaji: 'Ani ga watashi o dōbutsuen e tsurete itte kuremashita.',
          meaning: {
            en: 'My older brother took me to the zoo.',
            vi: 'Anh trai đã dẫn tôi đi sở thú.'
          },
          ruby: [
            { base: '兄', reading: 'あに' },
            { base: '私', reading: 'わたし' },
            { base: '動', reading: 'どう' },
            { base: '物', reading: 'ぶつ' },
            { base: '園', reading: 'えん' },
            { base: '連', reading: 'つ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '父が 私の 自転車を 直して くれました。',
          romaji: 'Chichi ga watashi no jitensha o naoshite kuremashita.',
          meaning: { en: 'My father fixed my bicycle for me.', vi: 'Bố đã sửa xe đạp cho tôi.' },
          ruby: [
            { base: '父', reading: 'ちち' },
            { base: '私', reading: 'わたし' },
            { base: '自', reading: 'じ' },
            { base: '転', reading: 'てん' },
            { base: '車', reading: 'しゃ' },
            { base: '直', reading: 'なお' }
          ]
        }
      ],
      highlights: ['て', 'くれます'],
      title: {
        en: 'Someone does a favor for me (V-て くれます)',
        vi: 'Ai đó giúp tôi (V-て くれます)'
      },
      explanation: {
        en: "B が 私に V-て くれます: B does V for me. It is the same event as V-て もらいます, told from the helper's side. For example: 兄が 私に 本を 貸して くれました = 私は 兄に 本を 貸して もらいました (my brother lent me a book). The helper takes が, and the receiver is always me or someone on my side, so 私に is often left out. The particle for the receiver stays the same as without くれます: 私に 見せて くれます, 私を 連れて 行って くれます, 私の 引っ越しを 手伝って くれます.",
        vi: 'B が 私に V-て くれます: B làm V cho tôi. Cùng một việc với V-て もらいます nhưng kể từ phía người giúp. Ví dụ: 兄が 私に 本を 貸して くれました = 私は 兄に 本を 貸して もらいました (anh trai cho tôi mượn sách). Người giúp đi với が, người nhận luôn là tôi hoặc người phía tôi, nên 私に thường được lược đi. Trợ từ chỉ người được giúp giữ như câu không có くれます: 私に 見せて くれます, 私を 連れて 行って くれます, 私の 引っ越しを 手伝って くれます.'
      },
      explanationRuby: [
        { base: '私', reading: 'わたし' },
        { base: '兄', reading: 'あに' },
        { base: '私', reading: 'わたし' },
        { base: '本', reading: 'ほん' },
        { base: '貸', reading: 'か' },
        { base: '私', reading: 'わたし' },
        { base: '兄', reading: 'あに' },
        { base: '本', reading: 'ほん' },
        { base: '貸', reading: 'か' },
        { base: '私', reading: 'わたし' },
        { base: '私', reading: 'わたし' },
        { base: '見', reading: 'み' },
        { base: '私', reading: 'わたし' },
        { base: '連', reading: 'つ' },
        { base: '行', reading: 'い' },
        { base: '私', reading: 'わたし' },
        { base: '引', reading: 'ひ' },
        { base: '越', reading: 'こ' },
        { base: '手', reading: 'て' },
        { base: '伝', reading: 'つだ' }
      ],
      examples: [
        {
          jp: 'おばあちゃんが お菓子を 作って くれます。',
          romaji: 'Obāchan ga okashi o tsukutte kuremasu.',
          meaning: { en: 'Grandma makes sweets for us.', vi: 'Bà làm bánh kẹo cho chúng ta.' },
          ruby: [
            { base: '菓', reading: 'か' },
            { base: '子', reading: 'し' },
            { base: '作', reading: 'つく' }
          ]
        },
        {
          jp: 'ミラーさんが 子供を 連れて 行って くれました。',
          romaji: 'Mirā-san ga kodomo o tsurete itte kuremashita.',
          meaning: {
            en: 'Mr. Miller took the children along for us.',
            vi: 'Anh Miller dẫn bọn trẻ đi giúp chúng tôi.'
          },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '供', reading: 'ども' },
            { base: '連', reading: 'つ' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 は N2 が V',
      flashcardSentences: [
        {
          jp: 'この ケーキは 母が 作りました。',
          romaji: 'Kono kēki wa haha ga tsukurimashita.',
          meaning: { en: 'My mother made this cake.', vi: 'Chiếc bánh này là mẹ tôi làm.' },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '作', reading: 'つく' }
          ]
        },
        {
          jp: 'この 時計は 父が くれました。',
          romaji: 'Kono tokei wa chichi ga kuremashita.',
          meaning: { en: 'My father gave me this watch.', vi: 'Chiếc đồng hồ này là bố tôi tặng.' },
          ruby: [
            { base: '時', reading: 'と' },
            { base: '計', reading: 'けい' },
            { base: '父', reading: 'ちち' }
          ]
        }
      ],
      highlights: ['は', 'が'],
      title: { en: 'The thing as the topic', vi: 'Đưa vật lên làm chủ đề' },
      explanation: {
        en: 'As in Lesson 17, the object of a sentence can become the topic with は. The person who does the action then takes が: この 時計は 父が くれました (from 父が この 時計を くれました). When both speakers already know what is being talked about, N1 は is often left out.',
        vi: 'Như ở bài 17, tân ngữ của câu có thể đưa lên làm chủ đề với は. Khi đó người làm hành động đi với が: この 時計は 父が くれました (từ câu 父が この 時計を くれました). Khi cả hai người đã biết đang nói về cái gì thì phần N1 は thường được lược đi.'
      },
      explanationRuby: [
        { base: '時', reading: 'と' },
        { base: '計', reading: 'けい' },
        { base: '父', reading: 'ちち' },
        { base: '父', reading: 'ちち' },
        { base: '時', reading: 'と' },
        { base: '計', reading: 'けい' }
      ],
      examples: [
        {
          jp: 'この 写真は 兄が 撮りました。',
          romaji: 'Kono shashin wa ani ga torimashita.',
          meaning: {
            en: 'My older brother took this photo.',
            vi: 'Bức ảnh này là anh trai tôi chụp.'
          },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '兄', reading: 'あに' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          jp: 'すてきな セーターですね。',
          romaji: 'Suteki na sētā desu ne.',
          meaning: { en: "That's a lovely sweater.", vi: 'Áo len đẹp quá nhỉ.' },
          dialogueGroup: 'd-24-5-1'
        },
        {
          jp: '……ええ、おばあちゃんが 作って くれました。',
          romaji: '...Ee, obāchan ga tsukutte kuremashita.',
          meaning: {
            en: '...Yes, my grandmother made it for me.',
            vi: '...Vâng, bà tôi đan cho đấy.'
          },
          ruby: [{ base: '作', reading: 'つく' }],
          dialogueGroup: 'd-24-5-1'
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson24-picnic',
      title: { en: 'A picnic with friends', vi: 'Dã ngoại với bạn' },
      titleJp: '友達と ピクニック',
      titleRuby: [
        { base: '友', reading: 'とも' },
        { base: '達', reading: 'だち' }
      ],
      lines: [
        {
          jp: '日曜日 友達と 公園へ 行きました。',
          romaji: 'Nichiyōbi tomodachi to kōen e ikimashita.',
          meaning: {
            en: 'On Sunday I went to the park with friends.',
            vi: 'Chủ nhật tôi đi đến công viên với bạn bè.'
          },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '佐藤さんが 弁当を 作って くれました。ほかに お菓子も ありました。',
          romaji: 'Satō-san ga bentō o tsukutte kuremashita. Hoka ni okashi mo arimashita.',
          meaning: {
            en: 'Mr. Sato made boxed lunches for us. There were sweets too.',
            vi: 'Anh Sato làm cơm hộp cho chúng tôi. Còn có thêm bánh kẹo.'
          },
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '弁', reading: 'べん' },
            { base: '当', reading: 'とう' },
            { base: '作', reading: 'つく' },
            { base: '菓', reading: 'か' },
            { base: '子', reading: 'し' }
          ]
        },
        {
          jp: '私は 全部 食べる ことが できませんでしたが、みんなが 手伝って くれました。',
          romaji:
            'Watashi wa zenbu taberu koto ga dekimasen deshita ga, minna ga tetsudatte kuremashita.',
          meaning: {
            en: 'I could not eat it all, but everyone helped me.',
            vi: 'Tôi không ăn hết được, nhưng mọi người đã ăn giúp.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '全', reading: 'ぜん' },
            { base: '部', reading: 'ぶ' },
            { base: '食', reading: 'た' },
            { base: '手', reading: 'て' },
            { base: '伝', reading: 'つだ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where did they go?', vi: 'Họ đi đâu?' },
          jp: 'どこへ 行きましたか。',
          ruby: [{ base: '行', reading: 'い' }],
          choices: [
            {
              id: 'a',
              label: { en: 'The park', vi: 'Công viên' },
              jp: '公園',
              ruby: [
                { base: '公', reading: 'こう' },
                { base: '園', reading: 'えん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'The station', vi: 'Ga' },
              jp: '駅',
              ruby: [{ base: '駅', reading: 'えき' }]
            },
            {
              id: 'c',
              label: { en: 'City hall', vi: 'Ủy ban thành phố' },
              jp: '市役所',
              ruby: [
                { base: '市', reading: 'し' },
                { base: '役', reading: 'やく' },
                { base: '所', reading: 'しょ' }
              ]
            },
            {
              id: 'd',
              label: { en: "Grandma's house", vi: 'Nhà bà' },
              jp: 'おばあさんの 家',
              ruby: [{ base: '家', reading: 'いえ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What did Mr. Sato do?', vi: 'Anh Sato làm gì?' },
          jp: '佐藤さんは 何を して くれましたか。',
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Made boxed lunches', vi: 'Làm cơm hộp' },
              jp: '弁当を 作って くれました',
              ruby: [
                { base: '弁', reading: 'べん' },
                { base: '当', reading: 'とう' },
                { base: '作', reading: 'つく' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Fixed a machine', vi: 'Sửa máy' },
              jp: '機械を 直しました',
              ruby: [
                { base: '機', reading: 'き' },
                { base: '械', reading: 'かい' },
                { base: '直', reading: 'なお' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Moved house', vi: 'Chuyển nhà' },
              jp: '引っ越しを しました',
              ruby: [
                { base: '引', reading: 'ひ' },
                { base: '越', reading: 'こ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Explained grammar', vi: 'Giải thích ngữ pháp' },
              jp: '文法を 説明しました',
              ruby: [
                { base: '文', reading: 'ぶん' },
                { base: '法', reading: 'ぽう' },
                { base: '説', reading: 'せつ' },
                { base: '明', reading: 'めい' }
              ]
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
      title: { en: 'Family terms', vi: 'Từ gọi thành viên gia đình' },
      includeInQuiz: false,
      intro: {
        en: 'Common words for family members in Japanese.',
        vi: 'Từ thường gọi thành viên trong gia đình.'
      },
      items: [
        {
          kana: 'ちち',
          partOfSpeech: 'noun',
          kanji: '父',
          romaji: 'chichi',
          meaning: { en: 'my father (humble)', vi: 'bố tôi (khiêm nhường)' },
          ruby: [{ base: '父', reading: 'ちち' }]
        },
        {
          kana: 'はは',
          partOfSpeech: 'noun',
          kanji: '母',
          romaji: 'haha',
          meaning: { en: 'my mother (humble)', vi: 'mẹ tôi (khiêm nhường)' },
          ruby: [{ base: '母', reading: 'はは' }]
        },
        {
          kana: 'おとうさん',
          partOfSpeech: 'noun',
          kanji: 'お父さん',
          romaji: 'otōsan',
          meaning: { en: 'father (polite)', vi: 'bố (lịch sự)' },
          ruby: [{ base: '父', reading: 'とう' }]
        },
        {
          kana: 'おかあさん',
          partOfSpeech: 'noun',
          kanji: 'お母さん',
          romaji: 'okāsan',
          meaning: { en: 'mother (polite)', vi: 'mẹ (lịch sự)' },
          ruby: [{ base: '母', reading: 'かあ' }]
        },
        {
          kana: 'あに',
          partOfSpeech: 'noun',
          kanji: '兄',
          romaji: 'ani',
          meaning: { en: 'older brother (humble)', vi: 'anh trai (khiêm nhường)' },
          ruby: [{ base: '兄', reading: 'あに' }]
        },
        {
          kana: 'あね',
          partOfSpeech: 'noun',
          kanji: '姉',
          romaji: 'ane',
          meaning: { en: 'older sister (humble)', vi: 'chị gái (khiêm nhường)' },
          ruby: [{ base: '姉', reading: 'あね' }]
        },
        {
          kana: 'おとうと',
          partOfSpeech: 'noun',
          kanji: '弟',
          romaji: 'otōto',
          meaning: { en: 'younger brother', vi: 'em trai' },
          ruby: [{ base: '弟', reading: 'おとうと' }]
        },
        {
          kana: 'いもうと',
          partOfSpeech: 'noun',
          kanji: '妹',
          romaji: 'imōto',
          meaning: { en: 'younger sister', vi: 'em gái' },
          ruby: [{ base: '妹', reading: 'いもうと' }]
        },
        {
          kana: 'こども',
          partOfSpeech: 'noun',
          kanji: '子供',
          romaji: 'kodomo',
          meaning: { en: 'child, children', vi: 'con, trẻ em' },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '供', reading: 'ども' }
          ]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Gift customs', vi: 'Tập quán tặng quà' },
      includeInQuiz: false,
      items: [
        {
          kana: 'おとしだま',
          partOfSpeech: 'noun',
          kanji: 'お年玉',
          romaji: 'otoshidama',
          meaning: {
            en: 'New Year money (adults give it to children)',
            vi: 'tiền mừng tuổi (người lớn cho trẻ em dịp Tết)'
          },
          ruby: [
            { base: '年', reading: 'とし' },
            { base: '玉', reading: 'だま' }
          ]
        },
        {
          kana: 'にゅうがくいわい',
          partOfSpeech: 'noun',
          kanji: '入学祝い',
          romaji: 'nyūgaku iwai',
          meaning: {
            en: 'gift for starting school',
            vi: 'quà mừng vào trường mới (thường là tiền, sách, đồ dùng học tập)'
          },
          ruby: [
            { base: '入', reading: 'にゅう' },
            { base: '学', reading: 'がく' },
            { base: '祝', reading: 'いわ' }
          ]
        },
        {
          kana: 'そつぎょういわい',
          partOfSpeech: 'noun',
          kanji: '卒業祝い',
          romaji: 'sotsugyō iwai',
          meaning: { en: 'graduation gift', vi: 'quà mừng tốt nghiệp' },
          ruby: [
            { base: '卒', reading: 'そつ' },
            { base: '業', reading: 'ぎょう' },
            { base: '祝', reading: 'いわ' }
          ]
        },
        {
          kana: 'けっこんいわい',
          partOfSpeech: 'noun',
          kanji: '結婚祝い',
          romaji: 'kekkon iwai',
          meaning: {
            en: 'wedding gift',
            vi: 'quà mừng cưới (thường là tiền hoặc đồ dùng trong nhà)'
          },
          ruby: [
            { base: '結', reading: 'けっ' },
            { base: '婚', reading: 'こん' },
            { base: '祝', reading: 'いわ' }
          ]
        },
        {
          kana: 'しゅっさんいわい',
          partOfSpeech: 'noun',
          kanji: '出産祝い',
          romaji: 'shussan iwai',
          meaning: {
            en: 'gift for a new baby',
            vi: 'quà mừng sinh em bé (thường là quần áo, đồ chơi trẻ em)'
          },
          ruby: [
            { base: '出', reading: 'しゅっ' },
            { base: '産', reading: 'さん' },
            { base: '祝', reading: 'いわ' }
          ]
        },
        {
          kana: 'おちゅうげん',
          partOfSpeech: 'noun',
          kanji: 'お中元',
          romaji: 'ochūgen',
          meaning: {
            en: 'summer gift (July or August) to people who help you',
            vi: 'quà mùa hè (tháng 7 hoặc 8) gửi người hay giúp đỡ mình, thường là đồ ăn'
          },
          ruby: [
            { base: '中', reading: 'ちゅう' },
            { base: '元', reading: 'げん' }
          ]
        },
        {
          kana: 'おせいぼ',
          partOfSpeech: 'noun',
          kanji: 'お歳暮',
          romaji: 'oseibo',
          meaning: {
            en: 'year-end gift (December) to people who help you',
            vi: 'quà cuối năm (tháng 12) gửi người hay giúp đỡ mình, thường là đồ ăn'
          },
          ruby: [
            { base: '歳', reading: 'せい' },
            { base: '暮', reading: 'ぼ' }
          ]
        },
        {
          kana: 'おこうでん',
          partOfSpeech: 'noun',
          kanji: 'お香典',
          romaji: 'okōden',
          meaning: {
            en: 'condolence money for a funeral',
            vi: 'tiền phúng viếng (gửi gia đình có người mất)'
          },
          ruby: [
            { base: '香', reading: 'こう' },
            { base: '典', reading: 'でん' }
          ]
        },
        {
          kana: 'おみまい',
          partOfSpeech: 'noun',
          kanji: 'お見舞い',
          romaji: 'omimai',
          meaning: { en: 'get-well gift', vi: 'quà thăm người ốm (thường là hoa hoặc trái cây)' },
          ruby: [
            { base: '見', reading: 'み' },
            { base: '舞', reading: 'ま' }
          ]
        },
        {
          kana: 'のしぶくろ',
          partOfSpeech: 'noun',
          kanji: '熨斗袋',
          romaji: 'noshibukuro',
          meaning: {
            en: 'special envelope for gifts of money',
            vi: 'phong bì đặc biệt để đựng tiền mừng hoặc tiền phúng'
          },
          ruby: [
            { base: '熨', reading: 'の' },
            { base: '斗', reading: 'し' },
            { base: '袋', reading: 'ぶくろ' }
          ]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'ははのひ',
          partOfSpeech: 'noun',
          kanji: '母の日',
          romaji: 'Haha no Hi',
          meaning: { en: "Mother's Day", vi: 'Ngày của Mẹ' },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '日', reading: 'ひ' }
          ]
        }
      ]
    }
  ]
};
