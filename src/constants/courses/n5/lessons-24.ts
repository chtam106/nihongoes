import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 24 (giving/receiving: あげる, もらう, くれる). */
export const n5Lesson24: Lesson = {
  id: 'lesson-24',
  number: 24,
  title: {
    en: 'Giving and receiving favors',
    vi: 'Cho, nhận và giúp đỡ'
  },
  focus: {
    en: 'Express giving and receiving with 〜てあげます, 〜てもらいます, and 〜てくれます, and use が for a new subject in a sentence.',
    vi: 'Diễn tả cho/nhận với 〜てあげます, 〜てもらいます, 〜てくれます, và dùng が cho chủ ngữ mới trong câu.'
  },
  vocab: [
    {
      kana: 'くれます',
      partOfSpeech: 'verb',
      romaji: 'kuremasu',
      meaning: {
        en: 'to give (to me/us; someone of equal or lower status gives)',
        vi: 'cho (tôi/chúng tôi; người ngang hoặc dưới cho)'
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
        { id: 'mother', name: '母' },
        { id: 'child', name: '子供' }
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
        { id: 'miller', name: 'ミラー' },
        { id: 'sato', name: '佐藤' }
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
        en: 'X が 私に N を くれます: X gives N to me. For example: 母が 私に お菓子を くれました (my mother gave me sweets). Use くれます only when the receiver is me or someone on my side (family, close friends); when I or anyone else gives to another person, use あげます. The giver takes が, the receiver takes に, and 私に is often left out.',
        vi: 'X が 私に N を くれます: X cho tôi N. Ví dụ: 母が 私に お菓子を くれました (mẹ cho tôi bánh kẹo). Chỉ dùng くれます khi người nhận là tôi hoặc người phía tôi (gia đình, bạn thân); khi tôi hay ai khác cho người khác thì dùng あげます. Người cho đi với が, người nhận đi với に, và 私に thường được lược đi.'
      },
      explanationRuby: [
        { base: '私', reading: 'わたし' },
        { base: '母', reading: 'はは' },
        { base: '私', reading: 'わたし' },
        { base: '菓', reading: 'か' },
        { base: '子', reading: 'し' },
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
          meaning: { en: 'A friend gave me a boxed lunch.', vi: 'Bạn cho tôi cơm hộp.' },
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
        en: 'A は B に V-て あげます: A does V for B, as a favor. For example: 私は 妹に 本を 読んで あげました (I read a book to my little sister). The doer is the topic, the person helped takes に. Said straight to a superior it can sound like boasting, so offer with 〜ましょうか instead.',
        vi: 'A は B に V-て あげます: A làm V giúp B. Ví dụ: 私は 妹に 本を 読んで あげました (tôi đọc sách cho em gái nghe). Người làm là chủ đề, người được giúp đi với に. Nói thẳng với người trên dễ nghe như kể công, nên khi đó hãy dùng 〜ましょうか.'
      },
      explanationRuby: [
        { base: '私', reading: 'わたし' },
        { base: '妹', reading: 'いもうと' },
        { base: '本', reading: 'ほん' },
        { base: '読', reading: 'よ' }
      ],
      examples: [
        {
          jp: '私は 友達に 町を 案内して あげました。',
          romaji: 'Watashi wa tomodachi ni machi o annaishite agemashita.',
          meaning: {
            en: 'I showed my friend around town.',
            vi: 'Tôi hướng dẫn bạn tham quan thị trấn.'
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
            vi: 'Tôi đã được bạn giúp chuyển nhà. (tôi là chủ ngữ, tôi nhận được sự giúp đỡ)'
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
        en: 'A は B に V-て もらいます: A has V done for them by B. B is the one who actually does V. For example: 私は 先生に 日本語を 教えて もらいました (the teacher taught me Japanese; I am the one who was taught). The receiver of the favor is the topic, the person who does the action takes に.',
        vi: 'A は B に V-て もらいます: A được B làm V cho. Người thật sự làm V là B. Ví dụ: 私は 先生に 日本語を 教えて もらいました (thầy dạy tôi tiếng Nhật; tôi là người được dạy). Người nhận ơn là chủ đề, người làm hành động đi với に.'
      },
      explanationRuby: [
        { base: '私', reading: 'わたし' },
        { base: '先', reading: 'せん' },
        { base: '生', reading: 'せい' },
        { base: '日', reading: 'に' },
        { base: '本', reading: 'ほん' },
        { base: '語', reading: 'ご' },
        { base: '教', reading: 'おし' }
      ],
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
        }
      ],
      highlights: ['て', 'くれます'],
      title: {
        en: 'Someone does a favor for me (V-て くれます)',
        vi: 'Ai đó giúp tôi (V-て くれます)'
      },
      explanation: {
        en: "B が 私に V-て くれます: B does V for me. It is the same event as V-て もらいます, told from the helper's side. For example: 兄が 私に 本を 貸して くれました = 私は 兄に 本を 貸して もらいました (my brother lent me a book). The helper takes が, and the receiver is always me or someone on my side, so 私に is often left out.",
        vi: 'B が 私に V-て くれます: B làm V cho tôi. Cùng một việc với V-て もらいます nhưng kể từ phía người giúp. Ví dụ: 兄が 私に 本を 貸して くれました = 私は 兄に 本を 貸して もらいました (anh trai cho tôi mượn sách). Người giúp đi với が, người nhận luôn là tôi hoặc người phía tôi, nên 私に thường được lược đi.'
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
        { base: '私', reading: 'わたし' }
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
      pattern: 'N が ... (new subject)',
      flashcardSentences: [
        {
          jp: '私が 料理を 作りますから、田中さんは 飲み物を 買って ください。',
          romaji: 'Watashi ga ryōri o tsukurimasu kara, Tanaka-san wa nomimono o katte kudasai.',
          meaning: {
            en: "I'll do the cooking, so please buy the drinks, Mr. Tanaka.",
            vi: 'Tôi sẽ nấu ăn, còn anh Tanaka mua đồ uống nhé.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '料', reading: 'りょう' },
            { base: '理', reading: 'り' },
            { base: '作', reading: 'つく' },
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '飲', reading: 'の' },
            { base: '物', reading: 'もの' },
            { base: '買', reading: 'か' }
          ]
        }
      ],
      highlights: ['が'],
      title: { en: 'New subject with が', vi: 'Chủ ngữ mới với が' },
      explanation: {
        en: 'When a new person becomes the subject in a sentence, mark them with が. For example: 母は 出かけましたが、父が 家に います.',
        vi: 'Khi có chủ ngữ mới trong câu, đánh dấu bằng が. Ví dụ: 母は 出かけましたが、父が 家に います.'
      },
      explanationRuby: [
        { base: '母', reading: 'はは' },
        { base: '出', reading: 'で' },
        { base: '父', reading: 'ちち' },
        { base: '家', reading: 'いえ' }
      ],
      examples: [
        {
          jp: '私は 会社へ 行きますが、妻が 子供を 連れて 来ます。',
          romaji: 'Watashi wa kaisha e ikimasu ga, tsuma ga kodomo o tsurete kimasu.',
          meaning: {
            en: 'I go to the office, but my wife brings the children.',
            vi: 'Tôi đi làm, còn vợ dẫn con đến.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' },
            { base: '妻', reading: 'つま' },
            { base: '子', reading: 'こ' },
            { base: '供', reading: 'ども' },
            { base: '連', reading: 'つ' },
            { base: '来', reading: 'き' }
          ]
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
            vi: 'Chủ nhật tôi đi đến công viên với bạn.'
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
    }
  ]
};
