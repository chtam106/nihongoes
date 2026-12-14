import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 20 (plain/casual forms, けど). */
export const n5Lesson20: Lesson = {
  id: 'lesson-20',
  number: 20,
  title: {
    en: 'Casual speech',
    vi: 'Nói thân mật'
  },
  focus: {
    en: 'Use plain (casual) verb and adjective forms with close friends and family, drop particles when clear, and link with けど.',
    vi: 'Dùng thể thân mật với bạn thân và gia đình, lược trợ từ khi rõ nghĩa, và nối câu với けど.'
  },
  vocab: [
    {
      kana: 'いります',
      partOfSpeech: 'verb',
      kanji: '要ります',
      romaji: 'irimasu',
      meaning: {
        en: 'to need, to require (ビザが～: need a visa)',
        vi: 'cần (ビザが～: cần visa)'
      },
      ruby: [{ base: '要', reading: 'い' }]
    },
    {
      kana: 'しらべます',
      partOfSpeech: 'verb',
      kanji: '調べます',
      romaji: 'shirabemasu',
      meaning: { en: 'to look into, to check, to investigate', vi: 'tìm hiểu, kiểm tra, điều tra' },
      ruby: [{ base: '調', reading: 'しら' }]
    },
    {
      kana: 'なおします',
      partOfSpeech: 'verb',
      kanji: '直します',
      romaji: 'naoshimasu',
      meaning: { en: 'to repair, to fix', vi: 'sửa chữa, tu sửa' },
      ruby: [{ base: '直', reading: 'なお' }]
    },
    {
      kana: 'しゅうりします',
      partOfSpeech: 'verb',
      kanji: '修理します',
      romaji: 'shūri shimasu',
      meaning: { en: 'to repair', vi: 'sửa chữa' },
      ruby: [
        { base: '修', reading: 'しゅう' },
        { base: '理', reading: 'り' }
      ]
    },
    {
      kana: 'でんわします',
      partOfSpeech: 'verb',
      kanji: '電話します',
      romaji: 'denwa shimasu',
      meaning: { en: 'to telephone, to call', vi: 'gọi điện' },
      ruby: [
        { base: '電', reading: 'でん' },
        { base: '話', reading: 'わ' }
      ]
    },
    {
      kana: 'ぼく',
      partOfSpeech: 'pronoun',
      kanji: '僕',
      romaji: 'boku',
      meaning: { en: 'I (informal, used by men)', vi: 'tôi (thân mật, nam giới)' },
      ruby: [{ base: '僕', reading: 'ぼく' }]
    },
    {
      kana: 'きみ',
      partOfSpeech: 'pronoun',
      kanji: '君',
      romaji: 'kimi',
      meaning: { en: 'you (informal, often used by men)', vi: 'cậu/bạn (thân mật)' },
      ruby: [{ base: '君', reading: 'きみ' }]
    },
    {
      kana: '～くん',
      partOfSpeech: 'suffix',
      kanji: '～君',
      romaji: '~kun',
      meaning: { en: 'Mr. (informal suffix for boys/men)', vi: 'anh (hậu tố thân mật cho nam)' },
      ruby: [{ base: '君', reading: 'くん' }]
    },
    {
      kana: 'うん',
      partOfSpeech: 'interjection',
      romaji: 'un',
      meaning: { en: 'yes (informal)', vi: 'ừ, vâng (thân mật)' }
    },
    {
      kana: 'ううん',
      partOfSpeech: 'interjection',
      romaji: 'ūn',
      meaning: { en: 'no (informal)', vi: 'không (thân mật)' }
    },
    {
      kana: 'サラリーマン',
      partOfSpeech: 'noun',
      romaji: 'sararīman',
      meaning: {
        en: 'salaried worker, company employee',
        vi: 'người làm công ăn lương (thường ở công ty)'
      }
    },
    {
      kana: 'ことば',
      partOfSpeech: 'noun',
      kanji: '言葉',
      romaji: 'kotoba',
      meaning: { en: 'word, language', vi: 'từ, tiếng' },
      ruby: [
        { base: '言', reading: 'こと' },
        { base: '葉', reading: 'ば' }
      ]
    },
    {
      kana: 'ぶっか',
      partOfSpeech: 'noun',
      kanji: '物価',
      romaji: 'bukka',
      meaning: { en: 'prices, cost of living', vi: 'giá cả, mức giá' },
      ruby: [
        { base: '物', reading: 'ぶっ' },
        { base: '価', reading: 'か' }
      ]
    },
    {
      kana: 'きもの',
      partOfSpeech: 'noun',
      kanji: '着物',
      romaji: 'kimono',
      meaning: { en: 'kimono', vi: 'kimono' },
      ruby: [
        { base: '着', reading: 'き' },
        { base: '物', reading: 'もの' }
      ]
    },
    {
      kana: 'ビザ',
      partOfSpeech: 'noun',
      romaji: 'biza',
      meaning: { en: 'visa', vi: 'visa' }
    },
    {
      kana: 'はじめ',
      partOfSpeech: 'noun',
      kanji: '初め',
      romaji: 'hajime',
      meaning: { en: 'the beginning', vi: 'phần đầu, lúc đầu' },
      ruby: [{ base: '初', reading: 'はじ' }]
    },
    {
      kana: 'おわり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '終わり',
      romaji: 'owari',
      meaning: { en: 'the end', vi: 'kết thúc, phần cuối' },
      ruby: [{ base: '終', reading: 'お' }]
    },
    {
      kana: 'こっち',
      partOfSpeech: 'pronoun',
      romaji: 'kocchi',
      meaning: { en: 'this way, here (informal)', vi: 'phía này, đằng này (thân mật)' }
    },
    {
      kana: 'そっち',
      partOfSpeech: 'pronoun',
      romaji: 'socchi',
      meaning: { en: 'that way, there (informal)', vi: 'phía đó, đằng đó (thân mật)' }
    },
    {
      kana: 'あっち',
      partOfSpeech: 'pronoun',
      romaji: 'acchi',
      meaning: { en: 'that way over there (informal)', vi: 'phía kia, đằng kia (thân mật)' }
    },
    {
      kana: 'どっち',
      partOfSpeech: 'pronoun',
      romaji: 'docchi',
      meaning: { en: 'which way, which one (informal)', vi: 'phía nào, cái nào (thân mật)' }
    },
    {
      kana: 'このあいだ',
      partOfSpeech: 'noun',
      kanji: 'この間',
      romaji: 'kono aida',
      meaning: { en: 'the other day', vi: 'hôm nọ, hôm trước' },
      ruby: [{ base: '間', reading: 'あいだ' }]
    },
    {
      kana: 'みんなで',
      partOfSpeech: 'adverb',
      romaji: 'minna de',
      meaning: { en: 'all together', vi: 'cùng nhau, tất cả cùng' }
    },
    {
      kana: '～けど',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      romaji: '~kedo',
      meaning: { en: 'but (informal, = が)', vi: 'nhưng (thân mật, = が)' }
    }
  ],
  phrases: [
    {
      kana: 'くにへ かえるの？',
      partOfSpeech: 'expression',
      kanji: '国へ 帰るの？',
      romaji: 'Kuni e kaeru no?',
      meaning: { en: 'Are you going back to your country?', vi: 'Về nước à?' },
      ruby: [
        { base: '国', reading: 'くに' },
        { base: '帰', reading: 'かえ' }
      ]
    },
    {
      kana: 'どうするの？',
      partOfSpeech: 'expression',
      romaji: 'Dō suru no?',
      meaning: { en: 'What will you do?', vi: 'Làm sao đây? / Sao?' }
    },
    {
      kana: 'どうしようかな。',
      partOfSpeech: 'expression',
      romaji: 'Dō shiyō kana.',
      meaning: { en: 'What shall I do?', vi: 'Làm gì bây giờ nhỉ?' }
    },
    {
      kana: 'よかったら',
      partOfSpeech: 'expression',
      romaji: 'yokattara',
      meaning: { en: 'if you like', vi: 'nếu anh/chị thích thì' }
    },
    {
      kana: 'いろいろ',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      romaji: 'iroiro',
      meaning: { en: 'various, various things', vi: 'nhiều thứ, đủ thứ' }
    },
    {
      kana: 'おなかが いっぱい です。',
      partOfSpeech: 'expression',
      kanji: 'お腹が いっぱい です。',
      romaji: 'Onaka ga ippai desu.',
      meaning: { en: 'I am full.', vi: 'No bụng rồi.' },
      ruby: [{ base: '腹', reading: 'なか' }]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson20-visa',
      title: { en: 'Do you need a visa?', vi: 'Có cần visa không?' },
      speakers: [
        { id: 'tanaka', name: '田中' },
        { id: 'miller', name: 'ミラー' }
      ],
      lines: [
        {
          speakerId: 'tanaka',
          jp: 'ミラーくん、国 帰るの？',
          romaji: 'Mirā-kun, kuni kaeru no?',
          meaning: { en: 'Miller, are you going back home?', vi: 'Miller, về nước à?' },
          ruby: [
            { base: '国', reading: 'くに' },
            { base: '帰', reading: 'かえ' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'うん。来月 帰る。',
          romaji: 'Un. Raigetsu kaeru.',
          meaning: { en: 'Yeah. I am going back next month.', vi: 'Ừ. Tháng sau về.' },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '月', reading: 'げつ' },
            { base: '帰', reading: 'かえ' }
          ]
        },
        {
          speakerId: 'tanaka',
          jp: 'ビザ 要る？',
          romaji: 'Biza iru?',
          meaning: { en: 'Do you need a visa?', vi: 'Cần visa không?' },
          ruby: [{ base: '要', reading: 'い' }]
        },
        {
          speakerId: 'miller',
          jp: 'ううん、要らない。パスポート あれば いい。',
          romaji: 'Ūn, iranai. Pasupōto areba ii.',
          meaning: {
            en: 'No, I do not need one. A passport is enough.',
            vi: 'Không, không cần. Có hộ chiếu là được.'
          },
          ruby: [{ base: '要', reading: 'い' }]
        }
      ]
    },
    {
      id: 'conv-lesson20-lunch',
      title: { en: 'A bit spicy but good', vi: 'Hơi cay nhưng ngon' },
      speakers: [
        { id: 'kim', name: 'キム' },
        { id: 'sato', name: '佐藤' }
      ],
      lines: [
        {
          speakerId: 'kim',
          jp: 'この ラーメン、ちょっと 辛いけど、おいしいね。',
          romaji: 'Kono rāmen, chotto karai kedo, oishii ne.',
          meaning: {
            en: 'This ramen is a bit spicy, but it is delicious.',
            vi: 'Mì ramen này hơi cay nhưng ngon nhỉ.'
          },
          ruby: [{ base: '辛', reading: 'から' }]
        },
        {
          speakerId: 'sato',
          jp: 'うん。物価 高いけど、食べ物は おいしいよ。',
          romaji: 'Un. Bukka takai kedo, tabemono wa oishii yo.',
          meaning: {
            en: 'Yeah. Prices are high, but the food is good.',
            vi: 'Ừ. Giá cả cao nhưng đồ ăn ngon.'
          },
          ruby: [
            { base: '物', reading: 'ぶつ' },
            { base: '価', reading: 'か' },
            { base: '高', reading: 'たか' },
            { base: '食', reading: 'た' },
            { base: '物', reading: 'べ' }
          ]
        },
        {
          speakerId: 'kim',
          jp: 'もう お腹 いっぱい。どうしようかな。',
          romaji: 'Mō onaka ippai. Dō shiyō kana.',
          meaning: {
            en: 'I am already full. What shall I do?',
            vi: 'No bụng rồi. Làm sao bây giờ nhỉ.'
          },
          ruby: [{ base: '腹', reading: 'なか' }]
        },
        {
          speakerId: 'sato',
          jp: 'よかったら、デザート 食べない？',
          romaji: 'Yokattara, dezāto tabenai?',
          meaning: { en: 'If you like, want some dessert?', vi: 'Nếu muốn, ăn tráng miệng không?' },
          ruby: [{ base: '食', reading: 'た' }]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      answers: {
        explanation: {
          en: 'Casual answers use うん (yes) and ううん (no) with the plain form.',
          vi: 'Trả lời thân mật dùng うん (ừ) và ううん (không) kèm thể thường.'
        },
        examples: [
          {
            jp: 'うん、食べる。',
            romaji: 'Un, taberu.',
            meaning: { en: "Yeah, I'll eat.", vi: 'Ừ, ăn.' },
            ruby: [{ base: '食', reading: 'た' }]
          },
          {
            jp: 'ううん、食べない。',
            romaji: 'Uun, tabenai.',
            meaning: { en: "No, I won't.", vi: 'Không, không ăn.' },
            ruby: [{ base: '食', reading: 'た' }]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: 'あした 暇？',
          romaji: 'Ashita hima?',
          meaning: {
            en: 'Are you free tomorrow? (casual)',
            vi: 'Mai rảnh không? (nói thân mật)'
          },
          ruby: [{ base: '暇', reading: 'ひま' }]
        },
        {
          jp: 'あした 来る？',
          romaji: 'Ashita kuru?',
          meaning: {
            en: 'Are you coming tomorrow? (casual)',
            vi: 'Mai cậu có đến không? (nói thân mật)'
          },
          ruby: [{ base: '来', reading: 'く' }]
        },
        {
          jp: 'その 本、おもしろい？',
          romaji: 'Sono hon, omoshiroi?',
          meaning: {
            en: 'Is that book interesting? (casual)',
            vi: 'Cuốn sách đó hay không? (nói thân mật)'
          },
          ruby: [{ base: '本', reading: 'ほん' }]
        },
        {
          jp: 'うん、暇だよ。',
          romaji: 'Un, hima da yo.',
          meaning: {
            en: 'Yeah, I\'m free. (answer to "Are you free tomorrow?", casual)',
            vi: 'Ừ, rảnh. (trả lời câu "Mai rảnh không?", nói thân mật)'
          },
          ruby: [{ base: '暇', reading: 'ひま' }]
        },
        {
          jp: 'うん、行く。',
          romaji: 'Un, iku.',
          meaning: {
            en: 'Yeah, I\'ll go. (answer to "Are you coming tomorrow?", casual)',
            vi: 'Ừ, tớ sẽ đi. (trả lời câu "Mai cậu có đến không?", nói thân mật)'
          },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          jp: 'ううん、あまり おもしろくない。',
          romaji: 'Uun, amari omoshirokunai.',
          meaning: {
            en: 'No, not very. (answer to "Is that book interesting?", casual)',
            vi: 'Không, không hay lắm. (trả lời câu "Cuốn sách đó hay không?", nói thân mật)'
          }
        }
      ],
      highlights: ['plain'],
      title: { en: 'Plain (casual) forms', vi: 'Thể thân mật' },
      explanation: {
        en: 'With family and close friends, use plain forms instead of ます/です.\n- Verbs: the dictionary form (書きます → 書く), the ない form for the negative (書きません → 書かない), the た form for the past (書きました → 書いた).\n- い-adjectives: drop です (高いです → 高い).\n- な-adjectives and nouns: change です to だ (暇です → 暇だ, 学生です → 学生だ).',
        vi: 'Với gia đình và bạn thân, dùng thể thân mật thay cho ます/です.\n- Động từ: dùng thể nguyên dạng (書きます → 書く), thể ない khi phủ định (書きません → 書かない), thể た khi nói quá khứ (書きました → 書いた).\n- Tính từ い: bỏ です (高いです → 高い).\n- Tính từ な và danh từ: đổi です thành だ (暇です → 暇だ, 学生です → 学生だ).'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '高', reading: 'たか' },
        { base: '高', reading: 'たか' },
        { base: '暇', reading: 'ひま' },
        { base: '暇', reading: 'ひま' },
        { base: '学', reading: 'がく' },
        { base: '生', reading: 'せい' },
        { base: '学', reading: 'がく' },
        { base: '生', reading: 'せい' }
      ],
      examples: [
        {
          jp: 'ご飯 食べる？',
          romaji: 'Gohan taberu?',
          meaning: { en: 'Want to eat?', vi: 'Ăn cơm không?' },
          ruby: [
            { base: '飯', reading: 'はん' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          jp: 'この りんご おいしいね。',
          romaji: 'Kono ringo oishii ne.',
          meaning: { en: 'This apple is delicious.', vi: 'Táo này ngon nhỉ.' }
        },
        {
          jp: '僕は サラリーマンだ。',
          romaji: 'Boku wa sararīman da.',
          meaning: { en: "I'm a salaried worker.", vi: 'Tôi là người làm công ăn lương.' },
          ruby: [{ base: '僕', reading: 'ぼく' }]
        }
      ]
    },
    {
      pattern: 'Particle omission',
      flashcardSentences: [
        {
          jp: 'お茶 飲む？',
          romaji: 'Ocha nomu?',
          meaning: { en: 'Want some tea? (casual)', vi: 'Uống trà không? (nói thân mật)' },
          ruby: [
            { base: '茶', reading: 'ちゃ' },
            { base: '飲', reading: 'の' }
          ]
        }
      ],
      highlights: ['omit'],
      title: { en: 'Dropping particles', vi: 'Lược trợ từ' },
      explanation: {
        en: 'In casual speech, particles like を、に、は may be dropped when the meaning is clear. For example: ご飯 食べる？, 国 帰るの？',
        vi: 'Khi nói thân mật, có thể bỏ を、に、は nếu nghĩa vẫn rõ. Ví dụ: ご飯 食べる？, 国 帰るの？'
      },
      explanationRuby: [
        { base: '飯', reading: 'はん' },
        { base: '食', reading: 'た' },
        { base: '国', reading: 'くに' },
        { base: '帰', reading: 'かえ' }
      ],
      examples: [
        {
          jp: 'どっち 行く？',
          romaji: 'Docchi iku?',
          meaning: { en: 'Which way are we going?', vi: 'Đi phía nào?' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          jp: 'この 間、田中さんに 電話した？',
          romaji: 'Kono aida, Tanaka-san ni denwa shita?',
          meaning: {
            en: 'Did you call Mr. Tanaka the other day? (casual)',
            vi: 'Hôm trước cậu gọi cho anh Tanaka chưa? (thân mật)'
          },
          ruby: [
            { base: '間', reading: 'あいだ' },
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '電', reading: 'でん' },
            { base: '話', reading: 'わ' }
          ]
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      flashcardSentences: [
        {
          jp: 'この 部屋は 狭いけど、明るい。',
          romaji: 'Kono heya wa semai kedo, akarui.',
          meaning: {
            en: 'This room is small, but bright. (casual)',
            vi: 'Phòng này chật nhưng sáng sủa. (nói thân mật)'
          },
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '狭', reading: 'せま' },
            { base: '明', reading: 'あか' }
          ]
        }
      ],
      highlights: ['けど'],
      title: { en: 'But in casual speech (けど)', vi: 'Nhưng thân mật (けど)' },
      explanation: {
        en: 'けど links two clauses with contrast, like が in polite speech. Attach to plain form: 辛いけど、おいしい.',
        vi: 'けど nối hai vế với nghĩa tương phản, giống が khi nói lịch sự. Gắn với thể thân mật. Ví dụ: 辛いけど、おいしい.'
      },
      explanationRuby: [{ base: '辛', reading: 'から' }],
      examples: [
        {
          jp: 'ちょっと 辛いけど、おいしい。',
          romaji: 'Chotto karai kedo, oishii.',
          meaning: {
            en: 'It is a bit spicy, but it is good.',
            vi: 'Hơi cay nhưng ngon.'
          },
          ruby: [{ base: '辛', reading: 'から' }]
        },
        {
          jp: '忙しいけど、楽しい。',
          romaji: 'Isogashii kedo, tanoshii.',
          meaning: { en: 'I am busy, but it is fun.', vi: 'Bận nhưng vui.' },
          ruby: [
            { base: '忙', reading: 'いそ' },
            { base: '楽', reading: 'たの' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson20-casual',
      title: { en: 'Talking with a friend', vi: 'Nói chuyện với bạn' },
      titleJp: '友達と 話す',
      titleRuby: [
        { base: '友', reading: 'とも' },
        { base: '達', reading: 'だち' },
        { base: '話', reading: 'はな' }
      ],
      lines: [
        {
          jp: '田中くんは ミラーくんに 「国 帰るの？」 と 聞きました。',
          romaji: 'Tanaka-kun wa Mirā-kun ni "Kuni kaeru no?" to kikimashita.',
          meaning: {
            en: 'Tanaka asked Miller, "Are you going home?"',
            vi: 'Tanaka hỏi Miller: "Về nước à?"'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '国', reading: 'くに' },
            { base: '帰', reading: 'かえ' },
            { base: '聞', reading: 'き' }
          ]
        },
        {
          jp: 'ミラーさんは 「うん、来月 帰る。ビザ 要らないよ」 と 答えました。',
          romaji: 'Mirā-san wa "Un, raigetsu kaeru. Biza iranai yo" to kotaemashita.',
          meaning: {
            en: 'Miller answered, "Yeah, I go back next month. I do not need a visa."',
            vi: 'Miller trả lời: "Ừ, tháng sau về. Không cần visa đâu."'
          },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '月', reading: 'げつ' },
            { base: '帰', reading: 'かえ' },
            { base: '要', reading: 'い' },
            { base: '答', reading: 'こた' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When will Miller go home?', vi: 'Miller về khi nào?' },
          jp: 'ミラーさんは いつ 国へ 帰りますか。',
          ruby: [
            { base: '国', reading: 'くに' },
            { base: '帰', reading: 'かえ' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Next month', vi: 'Tháng sau' },
              jp: '来月',
              ruby: [
                { base: '来', reading: 'らい' },
                { base: '月', reading: 'げつ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'This week', vi: 'Tuần này' },
              jp: '今週',
              ruby: [
                { base: '今', reading: 'こん' },
                { base: '週', reading: 'しゅう' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Next year', vi: 'Năm sau' },
              jp: '来年',
              ruby: [
                { base: '来', reading: 'らい' },
                { base: '年', reading: 'ねん' }
              ]
            },
            {
              id: 'd',
              label: { en: 'He is not going', vi: 'Không về' },
              jp: '帰りません',
              ruby: [{ base: '帰', reading: 'かえ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Does he need a visa?', vi: 'Anh ấy cần visa không?' },
          jp: 'ビザは 要りますか。',
          ruby: [{ base: '要', reading: 'い' }],
          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            { id: 'b', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            },
            { id: 'd', label: { en: 'Maybe', vi: 'Có thể' }, jp: 'たぶん' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Informal pronouns and directions', vi: 'Đại từ và hướng thân mật' },
      includeInQuiz: false,
      items: [
        {
          kana: 'ぼく',
          partOfSpeech: 'pronoun',
          kanji: '僕',
          romaji: 'boku',
          meaning: { en: 'I (informal, men)', vi: 'tôi (nam, thân mật)' },
          ruby: [{ base: '僕', reading: 'ぼく' }]
        },
        {
          kana: 'きみ',
          partOfSpeech: 'pronoun',
          kanji: '君',
          romaji: 'kimi',
          meaning: { en: 'you (informal)', vi: 'cậu/bạn (thân mật)' },
          ruby: [{ base: '君', reading: 'きみ' }]
        },
        {
          kana: 'こっち',
          partOfSpeech: 'pronoun',
          romaji: 'kocchi',
          meaning: { en: 'this way (informal)', vi: 'đằng này' }
        },
        {
          kana: 'そっち',
          partOfSpeech: 'pronoun',
          romaji: 'socchi',
          meaning: { en: 'that way (informal)', vi: 'đằng đó' }
        },
        {
          kana: 'あっち',
          partOfSpeech: 'pronoun',
          romaji: 'acchi',
          meaning: { en: 'that way over there (informal)', vi: 'đằng kia' }
        },
        {
          kana: 'どっち',
          partOfSpeech: 'pronoun',
          romaji: 'docchi',
          meaning: { en: 'which way (informal)', vi: 'đằng nào' }
        }
      ]
    }
  ]
};
