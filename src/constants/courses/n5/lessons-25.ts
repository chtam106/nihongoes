import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 25 (たら, ても, もし, いくら). */
export const n5Lesson25: Lesson = {
  id: 'lesson-25',
  number: 25,
  title: {
    en: 'If and even if',
    vi: 'Nếu và dù'
  },
  focus: {
    en: 'Express conditions with 〜たら, concessions with 〜ても, and emphasize hypotheticals with もし and いくら.',
    vi: 'Diễn tả điều kiện với 〜たら, nhượng bộ với 〜ても, và nhấn mạnh giả định với もし và いくら.'
  },
  vocab: [
    {
      kana: 'かんがえます',
      partOfSpeech: 'verb',
      kanji: '考えます',
      romaji: 'kangaemasu',
      meaning: { en: 'to think, to consider', vi: 'nghĩ, suy nghĩ' },
      ruby: [{ base: '考', reading: 'かんが' }]
    },
    {
      kana: 'つきます',
      partOfSpeech: 'verb',
      kanji: '着きます',
      romaji: 'tsukimasu',
      meaning: {
        en: 'to arrive (駅に～: arrive at a station)',
        vi: 'đến (駅に～: đến ga)'
      },
      ruby: [{ base: '着', reading: 'つ' }]
    },
    {
      kana: 'りゅうがくします',
      partOfSpeech: 'verb',
      kanji: '留学します',
      romaji: 'ryūgaku shimasu',
      meaning: { en: 'to study abroad', vi: 'du học' },
      ruby: [
        { base: '留', reading: 'りゅう' },
        { base: '学', reading: 'がく' }
      ]
    },
    {
      kana: 'としをとります',
      partOfSpeech: 'verb',
      kanji: '年を取ります',
      romaji: 'toshi o torimasu',
      meaning: { en: 'to grow older (年を～: gain years)', vi: 'có thêm tuổi, già đi (年を～)' },
      ruby: [
        { base: '年', reading: 'とし' },
        { base: '取', reading: 'と' }
      ]
    },
    {
      kana: 'たります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '足ります',
      romaji: 'tarimasu',
      meaning: { en: 'to be enough, to be sufficient', vi: 'đủ' },
      ruby: [{ base: '足', reading: 'た' }]
    },
    {
      kana: 'いなか',
      partOfSpeech: 'noun',
      kanji: '田舎',
      romaji: 'inaka',
      meaning: { en: "countryside, one's hometown", vi: 'quê, nông thôn' },
      ruby: [
        { base: '田', reading: 'いな' },
        { base: '舎', reading: 'か' }
      ]
    },
    {
      kana: 'たいしかん',
      partOfSpeech: 'noun',
      kanji: '大使館',
      romaji: 'taishikan',
      meaning: { en: 'embassy', vi: 'đại sứ quán' },
      ruby: [
        { base: '大', reading: 'たい' },
        { base: '使', reading: 'し' },
        { base: '館', reading: 'かん' }
      ]
    },
    {
      kana: 'グループ',
      partOfSpeech: 'noun',
      romaji: 'gurūpu',
      meaning: { en: 'group', vi: 'nhóm' }
    },
    {
      kana: 'チャンス',
      partOfSpeech: 'noun',
      romaji: 'chansu',
      meaning: { en: 'chance, opportunity', vi: 'cơ hội' }
    },
    {
      kana: 'いみ',
      partOfSpeech: 'noun',
      kanji: '意味',
      romaji: 'imi',
      meaning: { en: 'meaning', vi: 'nghĩa, ý nghĩa' },
      ruby: [
        { base: '意', reading: 'い' },
        { base: '味', reading: 'み' }
      ]
    },
    {
      kana: 'おく',
      partOfSpeech: 'noun',
      kanji: '億',
      romaji: 'oku',
      meaning: { en: '100 million', vi: 'một trăm triệu (một ức)' },
      ruby: [{ base: '億', reading: 'おく' }]
    },
    {
      kana: 'もし～たら',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      romaji: 'moshi ~tara',
      meaning: { en: 'if (emphasizing a hypothetical)', vi: 'nếu (nhấn mạnh giả định)' }
    },
    {
      kana: 'いくら～でも',
      partOfSpeech: 'expression',
      romaji: 'ikura ~demo',
      meaning: { en: 'however much, no matter how', vi: 'dù bao nhiêu, dù thế nào' }
    },
    {
      kana: 'てんきん',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '転勤',
      romaji: 'tenkin',
      meaning: { en: 'job transfer (to another office)', vi: 'chuyển công tác' },
      ruby: [
        { base: '転', reading: 'てん' },
        { base: '勤', reading: 'きん' }
      ]
    },
    {
      kana: 'てんきんします',
      partOfSpeech: 'verb',
      kanji: '転勤します',
      romaji: 'tenkin shimasu',
      meaning: { en: 'to be transferred (to another office)', vi: 'bị chuyển công tác' },
      ruby: [
        { base: '転', reading: 'てん' },
        { base: '勤', reading: 'きん' }
      ]
    },
    {
      kana: 'こと',
      partOfSpeech: 'noun',
      kanji: '事',
      romaji: 'koto',
      meaning: {
        en: 'thing, matter (abstract; nominalizer in grammar)',
        vi: 'việc, chuyện (trừu tượng; hóa danh từ trong ngữ pháp)'
      },
      ruby: [{ base: '事', reading: 'こと' }]
    }
  ],
  phrases: [
    {
      kana: 'いっぱい のみましょう。',
      partOfSpeech: 'expression',
      kanji: '一杯 飲みましょう。',
      romaji: 'Ippai nomimashō.',
      meaning: { en: 'Let us have a drink.', vi: 'Uống một ly nhé.' },
      ruby: [
        { base: '一', reading: 'いっ' },
        { base: '杯', reading: 'ぱい' },
        { base: '飲', reading: 'の' }
      ]
    },
    {
      kana: 'いろいろ おせわに なりました。',
      partOfSpeech: 'expression',
      kanji: 'いろいろ お世話になりました。',
      romaji: 'Iroiro osewa ni narimashita.',
      meaning: {
        en: 'Thank you for all your help.',
        vi: 'Cảm ơn đã giúp đỡ nhiều.'
      },
      ruby: [
        { base: '世', reading: 'せ' },
        { base: '話', reading: 'わ' }
      ]
    },
    {
      kana: 'がんばります。',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      kanji: '頑張ります。',
      romaji: 'Ganbarimasu.',
      meaning: { en: 'I will do my best.', vi: 'Tôi sẽ cố gắng.' },
      ruby: [
        { base: '頑', reading: 'がん' },
        { base: '張', reading: 'ば' }
      ]
    },
    {
      kana: 'どうぞ おげんきで。',
      partOfSpeech: 'expression',
      kanji: 'どうぞ お元気で。',
      romaji: 'Dōzo o-genki de.',
      meaning: { en: 'Please take care. (farewell)', vi: 'Chúc anh/chị mạnh khỏe. (tạm biệt)' },
      ruby: [
        { base: '元', reading: 'げん' },
        { base: '気', reading: 'き' }
      ]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson25-transfer',
      title: { en: 'Job transfer', vi: 'Chuyển công tác' },
      speakers: [
        { id: 'miller', name: 'ミラー' },
        { id: 'yamada', name: '山田' }
      ],
      lines: [
        {
          speakerId: 'miller',
          jp: '来月 大阪へ 転勤します。',
          romaji: 'Raigetsu Ōsaka e tenkin shimasu.',
          meaning: {
            en: 'I am being transferred to Osaka next month.',
            vi: 'Tháng sau tôi chuyển công tác sang Osaka.'
          },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '月', reading: 'げつ' },
            { base: '大', reading: 'おお' },
            { base: '阪', reading: 'さか' },
            { base: '転', reading: 'てん' },
            { base: '勤', reading: 'きん' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: 'そうですか。もし 時間が あったら、送別会を しましょう。',
          romaji: 'Sō desu ka. Moshi jikan ga attara, sōbetsukai o shimashō.',
          meaning: {
            en: 'I see. If you have time, let us have a farewell party.',
            vi: 'Thế à. Nếu có thời gian thì mình tổ chức tiệc chia tay nhé.'
          },
          ruby: [
            { base: '時', reading: 'じ' },
            { base: '間', reading: 'かん' },
            { base: '送', reading: 'そう' },
            { base: '別', reading: 'べつ' },
            { base: '会', reading: 'かい' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'ありがとうございます。着いたら 連絡します。',
          romaji: 'Arigatō gozaimasu. Tsuitara renraku shimasu.',
          meaning: {
            en: 'Thank you. I will contact you when I arrive.',
            vi: 'Cảm ơn. Đến nơi tôi sẽ liên lạc.'
          },
          ruby: [
            { base: '着', reading: 'つ' },
            { base: '連', reading: 'れん' },
            { base: '絡', reading: 'らく' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson25-farewell',
      title: { en: 'Saying goodbye', vi: 'Chia tay' },
      speakers: [
        { id: 'sato', name: '佐藤' },
        { id: 'kim', name: 'キム' }
      ],
      lines: [
        {
          speakerId: 'sato',
          jp: 'いろいろ お世話に なりました。どうぞ お元気で。',
          romaji: 'Iroiro osewa ni narimashita. Dōzo o-genki de.',
          meaning: {
            en: 'Thank you for everything. Please take care.',
            vi: 'Cảm ơn đã giúp đỡ nhiều. Chúc bạn mạnh khỏe.'
          },
          ruby: [
            { base: '世', reading: 'せ' },
            { base: '話', reading: 'わ' },
            { base: '元', reading: 'げん' },
            { base: '気', reading: 'き' }
          ]
        },
        {
          speakerId: 'kim',
          jp: 'こちらこそ。大阪へ 行っても、時々 連絡して ください。',
          romaji: 'Kochira koso. Ōsaka e itte mo, tokidoki renraku shite kudasai.',
          meaning: {
            en: 'Same here. Even after you go to Osaka, please keep in touch now and then.',
            vi: 'Tôi cũng vậy. Dù chuyển đến Osaka thì thỉnh thoảng cũng liên lạc nhé.'
          },
          ruby: [
            { base: '大', reading: 'おお' },
            { base: '阪', reading: 'さか' },
            { base: '行', reading: 'い' },
            { base: '時', reading: 'とき' },
            { base: '々', reading: 'どき' },
            { base: '連', reading: 'れん' },
            { base: '絡', reading: 'らく' }
          ]
        },
        {
          speakerId: 'sato',
          jp: 'もちろん。一杯 飲みましょう。',
          romaji: 'Mochiron. Ippai nomimashō.',
          meaning: { en: 'Of course. Let us have a drink.', vi: 'Tất nhiên. Uống một ly nhé.' },
          ruby: [
            { base: '一', reading: 'いっ' },
            { base: '杯', reading: 'ぱい' },
            { base: '飲', reading: 'の' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-たら',
      flashcardSentences: [
        {
          jp: '駅に 着いたら、電話して ください。',
          romaji: 'Eki ni tsuitara, denwa shite kudasai.',
          meaning: {
            en: 'Please call me when you get to the station. (once that happens, then act)',
            vi: 'Đến ga thì gọi điện cho tôi nhé. (sau khi việc đó xảy ra thì làm)'
          },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '着', reading: 'つ' },
            { base: '電', reading: 'でん' },
            { base: '話', reading: 'わ' }
          ]
        },
        {
          jp: '雨が 降ったら、行きません。',
          romaji: 'Ame ga futtara, ikimasen.',
          meaning: {
            en: "If it rains, I won't go. (it may not happen)",
            vi: 'Nếu trời mưa thì tôi không đi. (điều có thể không xảy ra)'
          },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' },
            { base: '行', reading: 'い' }
          ]
        }
      ],
      highlights: ['たら'],
      title: { en: 'If / when (V-たら)', vi: 'Nếu / khi (V-たら)' },
      explanation: {
        en: 'A たら、B: if (or once) A happens, then B. A always comes first, B after: 駅に 着いたら 電話を ください means arrive at the station first, then call. When A may not happen, たら means "if"; when A is sure to happen, it means "after A".\n- Verbs: the た form + ら (着いた → 着いたら).\n- い-adjectives: drop い, add かったら (高い → 高かったら).\n- な-adjectives and nouns: add だったら (暇 → 暇だったら, 雨 → 雨だったら).',
        vi: 'A たら、B: nếu (hoặc khi) A xảy ra thì B. A luôn xảy ra trước, B sau: 駅に 着いたら 電話を ください nghĩa là đến ga trước, rồi mới gọi điện. Khi A có thể không xảy ra thì たら nghĩa là "nếu"; khi A chắc chắn xảy ra thì nghĩa là "sau khi A".\n- Động từ: thể た + ら (着いた → 着いたら).\n- Tính từ い: bỏ い, thêm かったら (高い → 高かったら).\n- Tính từ な và danh từ: thêm だったら (暇 → 暇だったら, 雨 → 雨だったら).'
      },
      explanationRuby: [
        { base: '駅', reading: 'えき' },
        { base: '着', reading: 'つ' },
        { base: '電', reading: 'でん' },
        { base: '話', reading: 'わ' },
        { base: '着', reading: 'つ' },
        { base: '着', reading: 'つ' },
        { base: '高', reading: 'たか' },
        { base: '高', reading: 'たか' },
        { base: '暇', reading: 'ひま' },
        { base: '暇', reading: 'ひま' },
        { base: '雨', reading: 'あめ' },
        { base: '雨', reading: 'あめ' }
      ],
      examples: [
        {
          jp: 'もし チャンスが あったら、留学したいです。',
          romaji: 'Moshi chansu ga attara, ryūgaku shitai desu.',
          meaning: {
            en: 'If I get a chance, I want to study abroad.',
            vi: 'Nếu có cơ hội, tôi muốn du học.'
          },
          ruby: [
            { base: '留', reading: 'りゅう' },
            { base: '学', reading: 'がく' }
          ]
        },
        {
          jp: '田舎に 帰ったら、おじいちゃんに 会います。',
          romaji: 'Inaka ni kaettara, ojīchan ni aimasu.',
          meaning: {
            en: 'When I return to the countryside, I will see Grandpa.',
            vi: 'Về quê tôi sẽ gặp ông.'
          },
          ruby: [
            { base: '田', reading: 'いな' },
            { base: '舎', reading: 'か' },
            { base: '帰', reading: 'かえ' },
            { base: '会', reading: 'あ' }
          ]
        },
        {
          jp: 'よく 考えたら、答えが わかりました。',
          romaji: 'Yoku kangaetara, kotae ga wakarimashita.',
          meaning: {
            en: 'When I thought it over carefully, I understood the answer.',
            vi: 'Suy nghĩ kỹ thì tôi đã hiểu ra câu trả lời.'
          },
          ruby: [
            { base: '考', reading: 'かんが' },
            { base: '答', reading: 'こた' }
          ]
        }
      ]
    },
    {
      pattern: 'V-ても',
      flashcardSentences: [
        {
          jp: '雨が 降っても、行きます。',
          romaji: 'Ame ga futte mo, ikimasu.',
          meaning: { en: "I'll go even if it rains.", vi: 'Dù trời mưa tôi cũng đi.' },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '安くても、買いません。',
          romaji: 'Yasukute mo, kaimasen.',
          meaning: { en: "Even if it's cheap, I won't buy it.", vi: 'Dù rẻ tôi cũng không mua.' },
          ruby: [
            { base: '安', reading: 'やす' },
            { base: '買', reading: 'か' }
          ]
        },
        {
          jp: '日曜日でも、働きます。',
          romaji: 'Nichiyōbi demo, hatarakimasu.',
          meaning: { en: 'I work even on Sundays.', vi: 'Dù là Chủ nhật tôi cũng làm việc.' },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '働', reading: 'はたら' }
          ]
        }
      ],
      highlights: ['ても'],
      title: { en: 'Even if (V-ても)', vi: 'Dù / dù cho (V-ても)' },
      explanation: {
        en: 'A ても、B: even if A, B. B is not what you would expect from A, or A does not change B. For example: いくら 考えても わかりません (no matter how much I think, I do not understand). It is the opposite of たら: たら says B follows from A, ても says B happens anyway.\n- Verbs: the て form + も (考えて → 考えても).\n- い-adjectives: drop い, add くても (高い → 高くても).\n- な-adjectives and nouns: add でも (暇 → 暇でも, 雨 → 雨でも).',
        vi: 'A ても、B: dù A thì vẫn B. B không phải kết quả thường thấy của A, hoặc A không làm B thay đổi. Ví dụ: いくら 考えても わかりません (nghĩ mãi cũng không hiểu). Ngược với たら: たら nói A dẫn đến B, còn ても nói dù có A thì B vẫn xảy ra.\n- Động từ: thể て + も (考えて → 考えても).\n- Tính từ い: bỏ い, thêm くても (高い → 高くても).\n- Tính từ な và danh từ: thêm でも (暇 → 暇でも, 雨 → 雨でも).'
      },
      explanationRuby: [
        { base: '考', reading: 'かんが' },
        { base: '考', reading: 'かんが' },
        { base: '考', reading: 'かんが' },
        { base: '高', reading: 'たか' },
        { base: '高', reading: 'たか' },
        { base: '暇', reading: 'ひま' },
        { base: '暇', reading: 'ひま' },
        { base: '雨', reading: 'あめ' },
        { base: '雨', reading: 'あめ' }
      ],
      examples: [
        {
          jp: 'いくら 練習しても、まだ 上手じゃ ありません。',
          romaji: 'Ikura renshū shite mo, mada jōzu ja arimasen.',
          meaning: {
            en: 'No matter how much I practice, I am still not good at it.',
            vi: 'Dù luyện bao nhiêu, tôi vẫn chưa giỏi.'
          },
          ruby: [
            { base: '練', reading: 'れん' },
            { base: '習', reading: 'しゅう' },
            { base: '上', reading: 'じょう' },
            { base: '手', reading: 'ず' }
          ]
        },
        {
          jp: '雨が 降っても、試合は あります。',
          romaji: 'Ame ga futte mo, shiai wa arimasu.',
          meaning: {
            en: 'Even if it rains, the game will be held.',
            vi: 'Dù mưa, trận đấu vẫn diễn ra.'
          },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' },
            { base: '試', reading: 'し' },
            { base: '合', reading: 'あい' }
          ]
        }
      ]
    },
    {
      pattern: 'もし ～ たら',
      flashcardSentences: [
        {
          jp: 'もし お金が あったら、家を 買いたいです。',
          romaji: 'Moshi okane ga attara, ie o kaitai desu.',
          meaning: {
            en: "If I had money, I'd like to buy a house. (hypothetical)",
            vi: 'Nếu có tiền, tôi muốn mua nhà. (giả định, điều chưa chắc xảy ra)'
          },
          ruby: [
            { base: '金', reading: 'かね' },
            { base: '家', reading: 'いえ' },
            { base: '買', reading: 'か' }
          ]
        }
      ],
      highlights: ['もし', 'たら'],
      title: {
        en: 'Emphasizing a hypothetical (もし〜たら)',
        vi: 'Nhấn mạnh giả định (もし〜たら)'
      },
      explanation: {
        en: 'もし goes at the start of a 〜たら clause and signals early that what follows is only a supposition, like "if, by any chance". The meaning of たら does not change; もし just makes the "if" clear. For example: もし 1億円 あったら、何を しますか (if you had 100 million yen, what would you do?). Do not use もし when A is sure to happen (not もし 10時に なったら).',
        vi: 'もし đứng đầu vế 〜たら để báo trước rằng đây chỉ là giả định, giống "nếu như", "giả sử". Nghĩa của たら không đổi, もし chỉ làm rõ ý "nếu". Ví dụ: もし 1億円 あったら、何を しますか (giả sử có 100 triệu yên thì bạn sẽ làm gì?). Không dùng もし khi A chắc chắn sẽ xảy ra (không nói もし 10時に なったら).'
      },
      explanationRuby: [
        { base: '億', reading: 'おく' },
        { base: '円', reading: 'えん' },
        { base: '何', reading: 'なに' },
        { base: '時', reading: 'じ' }
      ],
      examples: [
        {
          jp: 'もし 時間が あったら、旅行したいです。',
          romaji: 'Moshi jikan ga attara, ryokō shitai desu.',
          meaning: {
            en: 'If I had time, I would like to travel.',
            vi: 'Nếu có thời gian tôi muốn đi du lịch.'
          },
          ruby: [
            { base: '時', reading: 'じ' },
            { base: '間', reading: 'かん' },
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' }
          ]
        }
      ]
    },
    {
      pattern: 'いくら ～ ても',
      flashcardSentences: [
        {
          jp: 'いくら 考えても、わかりません。',
          romaji: 'Ikura kangaete mo, wakarimasen.',
          meaning: {
            en: "No matter how much I think about it, I don't understand.",
            vi: 'Dù nghĩ thế nào tôi cũng không hiểu.'
          },
          ruby: [{ base: '考', reading: 'かんが' }]
        }
      ],
      highlights: ['いくら', 'ても'],
      title: { en: 'No matter how much (いくら〜ても)', vi: 'Dù bao nhiêu (いくら〜ても)' },
      explanation: {
        en: 'いくら 〜ても means "no matter how much" or "however many times". For example: いくら 食べても 足りません.',
        vi: 'いくら 〜ても nghĩa "dù bao nhiêu" hoặc "dù bao nhiêu lần". Ví dụ: いくら 食べても 足りません.'
      },
      explanationRuby: [
        { base: '食', reading: 'た' },
        { base: '足', reading: 'た' }
      ],
      examples: [
        {
          jp: 'いくら 年を 取っても、元気で いたいです。',
          romaji: 'Ikura toshi o totte mo, genki de itai desu.',
          meaning: {
            en: 'No matter how old I get, I want to stay healthy.',
            vi: 'Dù già đi thế nào, tôi vẫn muốn khỏe mạnh.'
          },
          ruby: [
            { base: '年', reading: 'とし' },
            { base: '取', reading: 'と' },
            { base: '元', reading: 'げん' },
            { base: '気', reading: 'き' }
          ]
        }
      ]
    },
    {
      pattern: 'Subordinate clause ＋ が',
      flashcardSentences: [
        {
          jp: '旅行に 行きたいですが、休みが ありません。',
          romaji: 'Ryokō ni ikitai desu ga, yasumi ga arimasen.',
          meaning: {
            en: 'I want to go on a trip, but I have no days off.',
            vi: 'Tôi muốn đi du lịch nhưng không có ngày nghỉ.'
          },
          ruby: [
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' },
            { base: '行', reading: 'い' },
            { base: '休', reading: 'やす' }
          ]
        }
      ],
      highlights: ['が'],
      title: { en: 'が in subordinate clauses', vi: 'が trong mệnh đề phụ' },
      explanation: {
        en: 'Inside a subordinate clause (～たら, ～ても, ～とき, or a clause modifying a noun), the subject of that clause takes が, not は. For example: 友達が 来たら、いっしょに 出かけます, 私が 作った ケーキ.',
        vi: 'Trong mệnh đề phụ (～たら, ～ても, ～とき, hoặc mệnh đề bổ nghĩa cho danh từ), chủ ngữ của mệnh đề đó dùng が chứ không dùng は. Ví dụ: 友達が 来たら、いっしょに 出かけます, 私が 作った ケーキ.'
      },
      explanationRuby: [
        { base: '友', reading: 'とも' },
        { base: '達', reading: 'だち' },
        { base: '来', reading: 'き' },
        { base: '出', reading: 'で' },
        { base: '私', reading: 'わたし' },
        { base: '作', reading: 'つく' }
      ],
      examples: [
        {
          jp: '留学する ことを 考えていますが、お金が 足りません。',
          romaji: 'Ryūgaku suru koto o kangaete imasu ga, okane ga tarimasen.',
          meaning: {
            en: 'I am thinking about studying abroad, but I do not have enough money.',
            vi: 'Tôi đang nghĩ đến du học, nhưng tiền không đủ.'
          },
          ruby: [
            { base: '留', reading: 'りゅう' },
            { base: '学', reading: 'がく' },
            { base: '考', reading: 'かんが' },
            { base: '金', reading: 'かね' },
            { base: '足', reading: 'た' }
          ]
        }
      ]
    },
    {
      pattern: 'Plain form ＋ こと',
      flashcardSentences: [
        {
          jp: '毎日 運動する ことは 大切です。',
          romaji: 'Mainichi undō suru koto wa taisetsu desu.',
          meaning: {
            en: 'Exercising every day is important.',
            vi: 'Tập thể dục mỗi ngày là điều quan trọng.'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '運', reading: 'うん' },
            { base: '動', reading: 'どう' },
            { base: '大', reading: 'たい' },
            { base: '切', reading: 'せつ' }
          ]
        }
      ],
      highlights: ['こと'],
      title: { en: 'Nominalizer (〜こと)', vi: 'Hóa danh từ (〜こと)' },
      explanation: {
        en: 'Plain form + こと turns a verb phrase into a noun, like "-ing" in English, so it can take particles and stand where a noun goes. For example: 日本語を 話す ことは 難しいです (speaking Japanese is hard), 転勤する ことを 家族に 話しました (I told my family about my transfer). You have already met it in 〜ことが できます and 趣味は 〜ことです (Bài 18).',
        vi: 'Thể thường + こと biến một cụm động từ thành danh từ, giống "việc ..." trong tiếng Việt, nên có thể gắn trợ từ và đứng ở chỗ của danh từ. Ví dụ: 日本語を 話す ことは 難しいです (việc nói tiếng Nhật thì khó), 転勤する ことを 家族に 話しました (tôi đã nói với gia đình về việc chuyển công tác). Bạn đã gặp cách này ở 〜ことが できます và 趣味は 〜ことです (bài 18).'
      },
      explanationRuby: [
        { base: '日', reading: 'に' },
        { base: '本', reading: 'ほん' },
        { base: '語', reading: 'ご' },
        { base: '話', reading: 'はな' },
        { base: '難', reading: 'むずか' },
        { base: '転', reading: 'てん' },
        { base: '勤', reading: 'きん' },
        { base: '家', reading: 'か' },
        { base: '族', reading: 'ぞく' },
        { base: '話', reading: 'はな' },
        { base: '趣', reading: 'しゅ' },
        { base: '味', reading: 'み' }
      ],
      examples: [
        {
          jp: 'グループで 働く ことは 大変ですが、チャンスも 多いです。',
          romaji: 'Gurūpu de hataraku koto wa taihen desu ga, chansu mo ōi desu.',
          meaning: {
            en: 'Working in a group is hard, but there are many chances too.',
            vi: 'Làm việc theo nhóm vất vả, nhưng cũng có nhiều cơ hội.'
          },
          ruby: [
            { base: '働', reading: 'はたら' },
            { base: '大', reading: 'たい' },
            { base: '変', reading: 'へん' },
            { base: '多', reading: 'おお' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson25-dream',
      title: { en: 'Thinking about the future', vi: 'Nghĩ về tương lai' },
      titleJp: '将来の こと',
      titleRuby: [
        { base: '将', reading: 'しょう' },
        { base: '来', reading: 'らい' }
      ],
      lines: [
        {
          jp: '私は よく 将来の ことを 考えます。',
          romaji: 'Watashi wa yoku shōrai no koto o kangaemasu.',
          meaning: {
            en: 'I often think about the future.',
            vi: 'Tôi hay nghĩ về tương lai.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '将', reading: 'しょう' },
            { base: '来', reading: 'らい' },
            { base: '考', reading: 'かんが' }
          ]
        },
        {
          jp: 'もし 1億円 あったら、田舎に 大きな 家を 建てたいです。',
          romaji: 'Moshi ichi-oku-en attara, inaka ni ōkina ie o tatetai desu.',
          meaning: {
            en: 'If I had 100 million yen, I would like to build a big house in the countryside.',
            vi: 'Nếu có 1 ức yên, tôi muốn xây nhà lớn ở quê.'
          },
          ruby: [
            { base: '億', reading: 'おく' },
            { base: '円', reading: 'えん' },
            { base: '田', reading: 'いな' },
            { base: '舎', reading: 'か' },
            { base: '大', reading: 'おお' },
            { base: '家', reading: 'いえ' },
            { base: '建', reading: 'た' }
          ]
        },
        {
          jp: 'でも いくら 考えても、今は 留学の お金が 足りません。',
          romaji: 'Demo ikura kangaete mo, ima wa ryūgaku no okane ga tarimasen.',
          meaning: {
            en: 'But no matter how much I think, right now I do not have enough money to study abroad.',
            vi: 'Nhưng dù nghĩ thế nào, bây giờ tiền du học vẫn không đủ.'
          },
          ruby: [
            { base: '考', reading: 'かんが' },
            { base: '今', reading: 'いま' },
            { base: '留', reading: 'りゅう' },
            { base: '学', reading: 'がく' },
            { base: '金', reading: 'かね' },
            { base: '足', reading: 'た' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the speaker often think about?',
            vi: 'Người nói hay nghĩ về gì?'
          },
          jp: 'よく 何を 考えますか。',
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '考', reading: 'かんが' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'The future', vi: 'Tương lai' },
              jp: '将来',
              ruby: [
                { base: '将', reading: 'しょう' },
                { base: '来', reading: 'らい' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Traffic lights', vi: 'Đèn tín hiệu' },
              jp: '信号',
              ruby: [
                { base: '信', reading: 'しん' },
                { base: '号', reading: 'ごう' }
              ]
            },
            { id: 'c', label: { en: 'Coffee', vi: 'Cà phê' }, jp: 'コーヒー' },
            {
              id: 'd',
              label: { en: 'Parking lots', vi: 'Bãi đỗ xe' },
              jp: '駐車場',
              ruby: [
                { base: '駐', reading: 'ちゅう' },
                { base: '車', reading: 'しゃ' },
                { base: '場', reading: 'じょう' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What is the problem now?', vi: 'Vấn đề hiện tại là gì?' },
          jp: '今の 問題は 何ですか。',
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '問', reading: 'もん' },
            { base: '題', reading: 'だい' },
            { base: '何', reading: 'なん' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Not enough money for study abroad', vi: 'Không đủ tiền du học' },
              jp: '留学の お金が 足りません',
              ruby: [
                { base: '留', reading: 'りゅう' },
                { base: '学', reading: 'がく' },
                { base: '金', reading: 'かね' },
                { base: '足', reading: 'た' }
              ]
            },
            {
              id: 'b',
              label: { en: 'The machine is broken', vi: 'Máy hỏng' },
              jp: '機械が 壊れています',
              ruby: [
                { base: '機', reading: 'き' },
                { base: '械', reading: 'かい' },
                { base: '壊', reading: 'こわ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Lost passport', vi: 'Mất hộ chiếu' },
              jp: 'パスポートを なくしました'
            },
            { id: 'd', label: { en: 'No group', vi: 'Không có nhóm' }, jp: 'グループが ありません' }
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
          kana: 'さようなら',
          partOfSpeech: 'interjection',
          romaji: 'sayōnara',
          meaning: { en: 'goodbye', vi: 'tạm biệt' }
        },
        {
          kana: 'また あいましょう',
          partOfSpeech: 'expression',
          kanji: 'また 会いましょう',
          romaji: 'Mata aimashō',
          meaning: { en: 'Let us meet again.', vi: 'Hẹn gặp lại.' },
          ruby: [{ base: '会', reading: 'あ' }]
        },
        {
          kana: 'おだいじに',
          partOfSpeech: 'expression',
          kanji: 'お大事に',
          romaji: 'Odaiji ni',
          meaning: { en: 'Take care (when someone is ill)', vi: 'Giữ gìn sức khỏe (khi ai ốm)' },
          ruby: [
            { base: '大', reading: 'だい' },
            { base: '事', reading: 'じ' }
          ]
        },
        {
          kana: 'おつかれさまでした',
          partOfSpeech: 'expression',
          kanji: 'お疲れ様でした',
          romaji: 'Otsukaresama deshita',
          meaning: { en: 'Thank you for your hard work.', vi: 'Cảm ơn vì đã vất vả.' },
          ruby: [
            { base: '疲', reading: 'つか' },
            { base: '様', reading: 'さま' }
          ]
        },
        {
          kana: 'いってらっしゃい',
          partOfSpeech: 'expression',
          romaji: 'Itterasshai',
          meaning: {
            en: 'Have a good trip. (said to someone leaving)',
            vi: 'Đi cẩn thận nhé. (nói với người đi)'
          }
        },
        {
          kana: 'いってきます',
          partOfSpeech: 'expression',
          romaji: 'Itte kimasu',
          meaning: { en: 'I am off. (said when leaving home)', vi: 'Tôi đi đây. (khi rời nhà)' }
        },
        {
          kana: 'ただいま',
          partOfSpeech: 'expression',
          romaji: 'Tadaima',
          meaning: { en: 'I am home.', vi: 'Tôi về rồi.' }
        },
        {
          kana: 'おかえりなさい',
          partOfSpeech: 'expression',
          romaji: 'Okaerinasai',
          meaning: { en: 'Welcome home.', vi: 'Chào mừng về nhà.' }
        }
      ]
    }
  ]
};
