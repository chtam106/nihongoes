import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 22 (plain form + N, relative clauses). */
export const n5Lesson22: Lesson = {
  id: 'lesson-22',
  number: 22,
  title: {
    en: 'Describing people and things',
    vi: 'Mô tả người và vật'
  },
  focus: {
    en: 'Modify nouns with plain-form verbs and adjectives, use relative clauses, and talk about time, promises, and errands with dictionary-form verbs.',
    vi: 'Bổ nghĩa danh từ bằng động từ và tính từ thể thường, dùng mệnh đề quan hệ, và nói về thời gian, lời hẹn, việc cần làm với thể từ điển.'
  },
  vocab: [
    {
      kana: 'きます',
      partOfSpeech: 'verb',
      kanji: '着ます',
      romaji: 'kimasu',
      meaning: {
        en: 'to put on, to wear (upper body: シャツを～)',
        vi: 'mặc (phần trên: シャツを～)'
      },
      ruby: [{ base: '着', reading: 'き' }]
    },
    {
      kana: 'はきます',
      partOfSpeech: 'verb',
      romaji: 'hakimasu',
      meaning: {
        en: 'to put on, to wear (lower body: 靴を～)',
        vi: 'mặc, đi (phần dưới: 靴を～)'
      }
    },
    {
      kana: 'かぶります',
      partOfSpeech: 'verb',
      romaji: 'kaburimasu',
      meaning: {
        en: 'to put on, to wear (on the head: 帽子を～)',
        vi: 'đội, đeo (trên đầu: 帽子を～)'
      }
    },
    {
      kana: 'かけます',
      partOfSpeech: 'verb',
      romaji: 'kakemasu',
      meaning: {
        en: 'to put on, to wear (on the face: 眼鏡を～)',
        vi: 'đeo (trên mặt: 眼鏡を～)'
      }
    },
    {
      kana: 'します',
      partOfSpeech: 'verb',
      romaji: 'shimasu',
      meaning: { en: 'to wear (a tie: ネクタイを～)', vi: 'đeo (cà vạt: ネクタイを～)' }
    },
    {
      kana: 'うまれます',
      partOfSpeech: 'verb',
      kanji: '生まれます',
      romaji: 'umaremasu',
      meaning: { en: 'to be born', vi: 'sinh ra, được sinh ra' },
      ruby: [{ base: '生', reading: 'う' }]
    },
    {
      kana: 'コート',
      partOfSpeech: 'noun',
      romaji: 'kōto',
      meaning: { en: 'coat', vi: 'coat - áo khoác' }
    },
    {
      kana: 'スーツ',
      partOfSpeech: 'noun',
      romaji: 'sūtsu',
      meaning: { en: 'suit', vi: 'suit - com lê, bộ vest' }
    },
    {
      kana: 'セーター',
      partOfSpeech: 'noun',
      romaji: 'sētā',
      meaning: { en: 'sweater', vi: 'sweater - áo len' }
    },
    {
      kana: 'ぼうし',
      partOfSpeech: 'noun',
      kanji: '帽子',
      romaji: 'bōshi',
      meaning: { en: 'hat, cap', vi: 'mũ, nón' },
      ruby: [
        { base: '帽', reading: 'ぼう' },
        { base: '子', reading: 'し' }
      ]
    },
    {
      kana: 'めがね',
      partOfSpeech: 'noun',
      kanji: '眼鏡',
      romaji: 'megane',
      meaning: { en: 'glasses, spectacles', vi: 'kính, mắt kính' },
      ruby: [
        { base: '眼', reading: 'め' },
        { base: '鏡', reading: 'がね' }
      ]
    },
    {
      kana: 'よく',
      partOfSpeech: 'adverb',
      romaji: 'yoku',
      meaning: { en: 'often', vi: 'thường xuyên, hay (làm gì đó)' }
    },
    {
      kana: 'おめでとうございます',
      partOfSpeech: 'expression',
      romaji: 'Omedetō gozaimasu.',
      meaning: { en: 'Congratulations.', vi: 'Chúc mừng.' }
    },
    {
      kana: 'こちら',
      partOfSpeech: 'pronoun',
      romaji: 'kochira',
      meaning: {
        en: 'this way; this person (polite, for introductions)',
        vi: 'phía này, người này (lịch sự, giới thiệu)'
      }
    },
    {
      kana: 'やちん',
      partOfSpeech: 'noun',
      kanji: '家賃',
      romaji: 'yachin',
      meaning: { en: 'rent (for housing)', vi: 'tiền thuê nhà' },
      ruby: [
        { base: '家', reading: 'や' },
        { base: '賃', reading: 'ちん' }
      ]
    },
    {
      kana: 'うーん',
      partOfSpeech: 'interjection',
      romaji: 'ūn',
      meaning: { en: 'hmm, let me see (thinking aloud)', vi: 'ừm, để xem (suy nghĩ)' }
    },
    {
      kana: 'ダイニングキッチン',
      partOfSpeech: 'noun',
      romaji: 'dainingu kitchin',
      meaning: {
        en: 'dining kitchen (combined living and kitchen)',
        vi: 'dining kitchen - bếp kết hợp phòng ăn'
      }
    },
    {
      kana: 'わしつ',
      partOfSpeech: 'noun',
      kanji: '和室',
      romaji: 'washitsu',
      meaning: { en: 'Japanese-style room', vi: 'phòng kiểu Nhật' },
      ruby: [
        { base: '和', reading: 'わ' },
        { base: '室', reading: 'しつ' }
      ]
    },
    {
      kana: 'おしいれ',
      partOfSpeech: 'noun',
      kanji: '押入れ',
      romaji: 'oshiire',
      meaning: { en: 'closet (in a Japanese room)', vi: 'tủ đựng đồ (trong phòng Nhật)' },
      ruby: [
        { base: '押', reading: 'おし' },
        { base: '入', reading: 'い' }
      ]
    },
    {
      kana: 'ふとん',
      partOfSpeech: 'noun',
      kanji: '布団',
      romaji: 'futon',
      meaning: { en: 'futon, Japanese bedding', vi: 'futon, nệm gấp kiểu Nhật' },
      ruby: [
        { base: '布', reading: 'ふ' },
        { base: '団', reading: 'とん' }
      ]
    },
    {
      kana: 'アパート',
      partOfSpeech: 'noun',
      romaji: 'apāto',
      meaning: {
        en: 'apartment (wooden or prefab building)',
        vi: 'apartment - căn hộ (nhà gỗ, nhà lắp ghép)'
      }
    },
    {
      kana: 'ケーキ',
      partOfSpeech: 'noun',
      romaji: 'kēki',
      meaning: { en: 'cake', vi: 'cake - bánh ngọt, bánh kem' }
    },
    {
      kana: 'ロボット',
      partOfSpeech: 'noun',
      romaji: 'robotto',
      meaning: { en: 'robot', vi: 'robot - rô bốt, người máy' }
    },
    {
      kana: 'つごう',
      partOfSpeech: 'noun',
      kanji: '都合',
      romaji: 'tsugō',
      meaning: {
        en: 'convenience (of time or plans)',
        vi: 'sự thuận tiện (về thời gian, lịch hẹn)'
      },
      ruby: [
        { base: '都', reading: 'つ' },
        { base: '合', reading: 'ごう' }
      ]
    },
    {
      kana: 'パリ',
      partOfSpeech: 'noun',
      romaji: 'Pari',
      meaning: { en: 'Paris', vi: 'Paris' }
    }
  ],
  phrases: [
    {
      kana: 'おめでとうございます。',
      partOfSpeech: 'expression',
      romaji: 'Omedetō gozaimasu.',
      meaning: { en: 'Congratulations.', vi: 'Chúc mừng.' }
    },
    {
      kana: 'うーん、どうしよう。',
      partOfSpeech: 'expression',
      romaji: 'Ūn, dō shiyō.',
      meaning: { en: 'Hmm, what should I do?', vi: 'Ừm, làm sao đây?' }
    },
    {
      kana: 'えーと',
      partOfSpeech: 'interjection',
      romaji: 'ēto',
      meaning: { en: 'um, let me see', vi: 'ừ, à (khi đang nghĩ)' }
    },
    {
      kana: 'おさがしですか。',
      partOfSpeech: 'expression',
      kanji: 'お探しですか。',
      romaji: 'Osagashi desu ka.',
      meaning: { en: 'Are you looking for something?', vi: 'Anh/chị đang tìm gì ạ?' },
      ruby: [{ base: '探', reading: 'さが' }]
    },
    {
      kana: 'では',
      partOfSpeech: 'conjunction',
      romaji: 'dewa',
      meaning: { en: 'well then', vi: 'vậy thì, thế thì' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson22-apartment',
      title: { en: 'Looking at an apartment', vi: 'Xem căn hộ' },
      speakers: [
        { id: 'agent', name: '不動産屋', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'agent',
          jp: 'こちらが アパートです。家賃は 6万円です。',
          romaji: 'Kochira ga apāto desu. Yachin wa rokuman-en desu.',
          meaning: {
            en: 'This is the apartment. The rent is 60,000 yen.',
            vi: 'Đây là căn hộ. Tiền thuê là 6 vạn yên.'
          },
          ruby: [
            { base: '家', reading: 'や' },
            { base: '賃', reading: 'ちん' },
            { base: '万', reading: 'まん' },
            { base: '円', reading: 'えん' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'うーん、いいですね。和室は ありますか。',
          romaji: 'Ūn, ii desu ne. Washitsu wa arimasu ka.',
          meaning: {
            en: 'Hmm, nice. Is there a Japanese-style room?',
            vi: 'Ừm, đẹp đấy. Có phòng kiểu Nhật không?'
          },
          ruby: [
            { base: '和', reading: 'わ' },
            { base: '室', reading: 'しつ' }
          ]
        },
        {
          speakerId: 'agent',
          jp: 'はい、6畳の 和室が あります。押入れも 広いです。',
          romaji: 'Hai, rokujō no washitsu ga arimasu. Oshiire mo hiroi desu.',
          meaning: {
            en: 'Yes, there is a six-mat Japanese room. The closet is spacious too.',
            vi: 'Có, có phòng kiểu Nhật 6 tấm. Tủ đựng cũng rộng.'
          },
          ruby: [
            { base: '畳', reading: 'じょう' },
            { base: '和', reading: 'わ' },
            { base: '室', reading: 'しつ' },
            { base: '押', reading: 'お' },
            { base: '入', reading: 'い' },
            { base: '広', reading: 'ひろ' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'ダイニングキッチンは 明るい 部屋ですね。',
          romaji: 'Dainingu kitchin wa akarui heya desu ne.',
          meaning: {
            en: 'The dining kitchen is a bright room, is it not?',
            vi: 'Bếp kết hợp phòng ăn là phòng sáng nhỉ.'
          },
          ruby: [
            { base: '明', reading: 'あか' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson22-birthday',
      title: { en: 'Congratulations', vi: 'Chúc mừng' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'kim', name: 'キム', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'sato',
          jp: 'キムさん、お誕生日 おめでとうございます。',
          romaji: 'Kimu-san, otanjōbi omedetō gozaimasu.',
          meaning: {
            en: 'Kim, happy birthday. Congratulations.',
            vi: 'Kim, chúc mừng sinh nhật.'
          },
          ruby: [
            { base: '誕', reading: 'たん' },
            { base: '生', reading: 'じょう' },
            { base: '日', reading: 'び' }
          ]
        },
        {
          speakerId: 'kim',
          jp: 'ありがとうございます。私は パリで 生まれました。',
          romaji: 'Arigatō gozaimasu. Watashi wa Pari de umaremashita.',
          meaning: {
            en: 'Thank you. I was born in Paris.',
            vi: 'Cảm ơn. Tôi sinh ra ở Paris.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '生', reading: 'う' }
          ]
        },
        {
          speakerId: 'sato',
          jp: 'そうですか。パリは きれいな 町ですね。',
          romaji: 'Sō desu ka. Pari wa kirei na machi desu ne.',
          meaning: {
            en: 'Is that so? Paris is a beautiful city.',
            vi: 'Thế à. Paris là một thành phố đẹp nhỉ.'
          },
          ruby: [{ base: '町', reading: 'まち' }]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ N',
      flashcardSentences: [
        {
          jp: 'これは 母が 作った ケーキです。',
          romaji: 'Kore wa haha ga tsukutta kēki desu.',
          meaning: { en: 'This is a cake my mother made.', vi: 'Đây là chiếc bánh mẹ tôi làm.' },
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '作', reading: 'つく' }
          ]
        },
        {
          jp: 'パーティーに 来なかった 人に 電話しました。',
          romaji: 'Pātī ni konakatta hito ni denwa shimashita.',
          meaning: {
            en: "I phoned the people who didn't come to the party.",
            vi: 'Tôi đã gọi điện cho những người không đến bữa tiệc.'
          },
          ruby: [
            { base: '来', reading: 'こ' },
            { base: '人', reading: 'ひと' },
            { base: '電', reading: 'でん' },
            { base: '話', reading: 'わ' }
          ]
        },
        {
          jp: '10歳の 娘が います。',
          romaji: 'Jussai no musume ga imasu.',
          meaning: { en: 'I have a 10-year-old daughter.', vi: 'Tôi có một con gái 10 tuổi.' },
          ruby: [
            { base: '歳', reading: 'さい' },
            { base: '娘', reading: 'むすめ' }
          ]
        }
      ],
      highlights: [],
      title: { en: 'Modifying nouns (普通形＋N)', vi: 'Bổ nghĩa danh từ (普通形＋N)' },
      explanation: {
        en: 'A word or clause that describes a noun always comes right before it. Inside the clause:\n- Verbs: plain form (行く 人, 行かない 人, 行った 人).\n- い-adjectives: unchanged (高い 人).\n- な-adjectives: keep な (親切な 人).\n- Nouns: add の (10歳の 人).',
        vi: 'Từ hay mệnh đề bổ nghĩa luôn đứng ngay trước danh từ. Trong mệnh đề:\n- Động từ: thể thường (行く 人, 行かない 人, 行った 人).\n- Tính từ い: giữ nguyên (高い 人).\n- Tính từ な: giữ な (親切な 人).\n- Danh từ: thêm の (10歳の 人).'
      },
      explanationRuby: [
        { base: '行', reading: 'い' },
        { base: '人', reading: 'ひと' },
        { base: '行', reading: 'い' },
        { base: '人', reading: 'ひと' },
        { base: '行', reading: 'い' },
        { base: '人', reading: 'ひと' },
        { base: '高', reading: 'たか' },
        { base: '人', reading: 'ひと' },
        { base: '親', reading: 'しん' },
        { base: '切', reading: 'せつ' },
        { base: '人', reading: 'ひと' },
        { base: '歳', reading: 'さい' },
        { base: '人', reading: 'ひと' }
      ],
      examples: [
        {
          jp: '私が よく 着る コートです。',
          romaji: 'Watashi ga yoku kiru kōto desu.',
          meaning: { en: 'This is the coat I often wear.', vi: 'Đây là áo khoác tôi hay mặc.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '着', reading: 'き' }
          ]
        },
        {
          jp: '眼鏡を かけている 人は ミラーさんです。',
          romaji: 'Megane o kakete iru hito wa Mirā-san desu.',
          meaning: {
            en: 'The person wearing glasses is Mr. Miller.',
            vi: 'Người đang đeo kính là anh Miller.'
          },
          ruby: [
            { base: '眼', reading: 'め' },
            { base: '鏡', reading: 'がね' },
            { base: '人', reading: 'ひと' }
          ]
        },
        {
          jp: '家賃が 高い アパートは 借りません。',
          romaji: 'Yachin ga takai apāto wa karimasen.',
          meaning: {
            en: 'I will not rent an apartment with high rent.',
            vi: 'Tôi không thuê căn hộ tiền thuê cao.'
          },
          ruby: [
            { base: '家', reading: 'や' },
            { base: '賃', reading: 'ちん' },
            { base: '高', reading: 'たか' },
            { base: '借', reading: 'か' }
          ]
        },
        {
          jp: '親切な 人が 好きです。',
          romaji: 'Shinsetsu na hito ga suki desu.',
          meaning: { en: 'I like kind people.', vi: 'Tôi thích người tốt bụng.' },
          ruby: [
            { base: '親', reading: 'しん' },
            { base: '切', reading: 'せつ' },
            { base: '人', reading: 'ひと' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          jp: '10歳の 子どもが います。',
          romaji: 'Jussai no kodomo ga imasu.',
          meaning: { en: 'I have a 10-year-old child.', vi: 'Tôi có một đứa con 10 tuổi.' },
          ruby: [
            { base: '歳', reading: 'さい' },
            { base: '子', reading: 'こ' }
          ]
        }
      ]
    },
    {
      pattern: 'Relative clause (plain form ＋ N)',
      flashcardSentences: [
        {
          jp: '駅の 前に ある 店で 買いました。',
          romaji: 'Eki no mae ni aru mise de kaimashita.',
          meaning: {
            en: 'I bought it at the shop in front of the station.',
            vi: 'Tôi đã mua nó ở cửa hàng trước nhà ga.'
          },
          ruby: [
            { base: '駅', reading: 'えき' },
            { base: '前', reading: 'まえ' },
            { base: '店', reading: 'みせ' },
            { base: '買', reading: 'か' }
          ]
        },
        {
          jp: '兄が 書いた 本を 読みました。',
          romaji: 'Ani ga kaita hon o yomimashita.',
          meaning: {
            en: 'I read the book my older brother wrote.',
            vi: 'Tôi đã đọc cuốn sách anh trai tôi viết.'
          },
          ruby: [
            { base: '兄', reading: 'あに' },
            { base: '書', reading: 'か' },
            { base: '本', reading: 'ほん' },
            { base: '読', reading: 'よ' }
          ]
        }
      ],
      highlights: [],
      title: { en: 'Relative clauses', vi: 'Mệnh đề quan hệ' },
      explanation: {
        en: 'A clause in plain form before a noun works like "who/which/that" in English. A noun with a clause in front works like any other noun: as the subject, as the object, or before に and へ. The subject inside the clause takes が, not は (私が 生まれた 町).',
        vi: 'Mệnh đề ở thể thường đứng trước danh từ để bổ nghĩa, giống "người/cái mà..." trong tiếng Việt. Danh từ có mệnh đề bổ nghĩa đứng trước dùng như mọi danh từ khác: làm chủ ngữ, tân ngữ, hay đứng trước に, へ. Chủ ngữ trong mệnh đề đánh dấu bằng が, không dùng は (私が 生まれた 町).'
      },
      explanationRuby: [
        { base: '私', reading: 'わたし' },
        { base: '生', reading: 'う' },
        { base: '町', reading: 'まち' }
      ],
      examples: [
        {
          jp: 'こちらは 私が 住んで いる アパートです。',
          romaji: 'Kochira wa watashi ga sunde iru apāto desu.',
          meaning: {
            en: 'This is the apartment where I live.',
            vi: 'Đây là căn hộ tôi đang ở.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '住', reading: 'す' }
          ]
        },
        {
          jp: '和室の ある 部屋を 見せて ください。',
          romaji: 'Washitsu no aru heya o misete kudasai.',
          meaning: {
            en: 'Please show me a place that has a Japanese-style room.',
            vi: 'Cho tôi xem căn có phòng kiểu Nhật.'
          },
          ruby: [
            { base: '和', reading: 'わ' },
            { base: '室', reading: 'しつ' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: '私が 生まれた 町は 小さいです。',
          romaji: 'Watashi ga umareta machi wa chiisai desu.',
          meaning: {
            en: 'The town where I was born is small.',
            vi: 'Thị trấn nơi tôi sinh ra thì nhỏ.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '生', reading: 'う' },
            { base: '町', reading: 'まち' },
            { base: '小', reading: 'ちい' }
          ]
        },
        {
          jp: 'ミラーさんが 撮った 写真を 見ました。',
          romaji: 'Mirā-san ga totta shashin o mimashita.',
          meaning: {
            en: 'I looked at the photos Mr. Miller took.',
            vi: 'Tôi đã xem những bức ảnh anh Miller chụp.'
          },
          ruby: [
            { base: '撮', reading: 'と' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '見', reading: 'み' }
          ]
        }
      ],
      answers: {
        examples: [
          {
            jp: '帽子を かぶっている 人は だれですか。',
            romaji: 'Bōshi o kabutte iru hito wa dare desu ka.',
            meaning: { en: 'Who is the person wearing a hat?', vi: 'Người đội mũ là ai?' },
            ruby: [
              { base: '帽', reading: 'ぼう' },
              { base: '子', reading: 'し' },
              { base: '人', reading: 'ひと' }
            ],
            dialogueGroup: 'qa-22-2-1'
          },
          {
            jp: '……カリナさんです。',
            romaji: '...Karina-san desu.',
            meaning: { en: "...That's Karina.", vi: '...Là chị Karina.' },
            dialogueGroup: 'qa-22-2-1'
          }
        ]
      }
    },
    {
      pattern: 'V (dictionary form) ＋ 時間／約束／用事',
      flashcardSentences: [
        {
          jp: '朝ごはんを 食べる 時間が ありません。',
          romaji: 'Asagohan o taberu jikan ga arimasen.',
          meaning: {
            en: "I don't have time to eat breakfast.",
            vi: 'Tôi không có thời gian ăn sáng.'
          },
          ruby: [
            { base: '朝', reading: 'あさ' },
            { base: '食', reading: 'た' },
            { base: '時', reading: 'じ' },
            { base: '間', reading: 'かん' }
          ]
        }
      ],
      patternRuby: [
        { base: '時', reading: 'じ' },
        { base: '間', reading: 'かん' },
        { base: '約', reading: 'やく' },
        { base: '束', reading: 'そく' },
        { base: '用', reading: 'よう' },
        { base: '事', reading: 'じ' }
      ],
      highlights: ['時間', '約束', '用事'],
      title: {
        en: 'Time, promises, and errands (V＋時間/約束/用事)',
        vi: 'Thời gian, lời hẹn, việc cần làm (V＋時間/約束/用事)'
      },
      explanation: {
        en: 'With 時間, 約束, or 用事, use the dictionary form of the verb to say what you will do.',
        vi: 'Với 時間, 約束, hoặc 用事, dùng thể từ điển của động từ để nói việc sẽ làm.'
      },
      explanationRuby: [
        { base: '時', reading: 'じ' },
        { base: '間', reading: 'かん' },
        { base: '約', reading: 'やく' },
        { base: '束', reading: 'そく' },
        { base: '用', reading: 'よう' },
        { base: '事', reading: 'じ' }
      ],
      examples: [
        {
          jp: '明日 スーツを 試着する 時間が あります。',
          romaji: 'Ashita sūtsu o shichaku suru jikan ga arimasu.',
          meaning: {
            en: 'I have time to try on a suit tomorrow.',
            vi: 'Ngày mai tôi có thời gian thử com lê.'
          },
          ruby: [
            { base: '明', reading: 'あ' },
            { base: '日', reading: 'した' },
            { base: '試', reading: 'し' },
            { base: '着', reading: 'ちゃく' },
            { base: '時', reading: 'じ' },
            { base: '間', reading: 'かん' }
          ]
        },
        {
          jp: '友達と 映画を 見る 約束を しました。',
          romaji: 'Tomodachi to eiga o miru yakusoku o shimashita.',
          meaning: {
            en: 'I made a promise to watch a movie with a friend.',
            vi: 'Tôi hẹn với bạn bè xem phim.'
          },
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' },
            { base: '見', reading: 'み' },
            { base: '約', reading: 'やく' },
            { base: '束', reading: 'そく' }
          ]
        },
        {
          jp: '来週 引っ越しの 用事が あります。',
          romaji: 'Raishū hikkoshi no yōji ga arimasu.',
          meaning: {
            en: 'I have moving errands next week.',
            vi: 'Tuần sau tôi có việc chuyển nhà.'
          },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '週', reading: 'しゅう' },
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' },
            { base: '用', reading: 'よう' },
            { base: '事', reading: 'じ' }
          ]
        }
      ]
    },
    {
      pattern: 'N を 着ます／はきます／かぶります／かけます',
      flashcardSentences: [
        {
          jp: '寒い 日は コートを 着ます。',
          romaji: 'Samui hi wa kōto o kimasu.',
          meaning: { en: 'On cold days I wear a coat.', vi: 'Những ngày lạnh tôi mặc áo khoác.' },
          ruby: [
            { base: '寒', reading: 'さむ' },
            { base: '日', reading: 'ひ' },
            { base: '着', reading: 'き' }
          ]
        },
        {
          jp: 'この 靴を はきます。',
          romaji: 'Kono kutsu o hakimasu.',
          meaning: { en: "I'll wear these shoes.", vi: 'Tôi đi đôi giày này.' },
          ruby: [{ base: '靴', reading: 'くつ' }]
        },
        {
          jp: '暑い 日は 帽子を かぶります。',
          romaji: 'Atsui hi wa bōshi o kaburimasu.',
          meaning: { en: 'On hot days I wear a hat.', vi: 'Những ngày nóng tôi đội mũ.' },
          ruby: [
            { base: '暑', reading: 'あつ' },
            { base: '日', reading: 'ひ' },
            { base: '帽', reading: 'ぼう' },
            { base: '子', reading: 'し' }
          ]
        },
        {
          jp: '車を 運転する 前に、眼鏡を かけます。',
          romaji: 'Kuruma o unten suru mae ni, megane o kakemasu.',
          meaning: {
            en: 'Before driving, I put on my glasses.',
            vi: 'Trước khi lái xe, tôi đeo kính.'
          },
          ruby: [
            { base: '車', reading: 'くるま' },
            { base: '運', reading: 'うん' },
            { base: '転', reading: 'てん' },
            { base: '前', reading: 'まえ' },
            { base: '眼', reading: 'め' },
            { base: '鏡', reading: 'がね' }
          ]
        }
      ],
      patternRuby: [{ base: '着', reading: 'き' }],
      highlights: ['を', '着ます', 'はきます', 'かぶります', 'かけます'],
      title: {
        en: 'Wearing clothes (N を 着/はく/かぶる/かける)',
        vi: 'Mặc đồ (N を 着/はく/かぶる/かける)'
      },
      explanation: {
        en: 'Use different verbs for wearing items: 着ます (upper body), はきます (lower body/shoes), かぶります (head), かけます (glasses).',
        vi: 'Dùng động từ khác nhau khi mặc đồ: 着ます (phần trên), はきます (phần dưới/giày), かぶります (đầu), かけます (kính).'
      },
      explanationRuby: [{ base: '着', reading: 'き' }],
      examples: [
        {
          jp: '会社へ 行く とき スーツを 着ます。靴も はきます。',
          romaji: 'Kaisha e iku toki sūtsu o kimasu. Kutsu mo hakimasu.',
          meaning: {
            en: 'When I go to the office I wear a suit. I wear shoes too.',
            vi: 'Khi đi làm tôi mặc com lê. Cũng đi giày.'
          },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' },
            { base: '着', reading: 'き' },
            { base: '靴', reading: 'くつ' }
          ]
        },
        {
          jp: '日曜日は 帽子を かぶって、眼鏡を かけて 散歩します。',
          romaji: 'Nichiyōbi wa bōshi o kabutte, megane o kakete sanpo shimasu.',
          meaning: {
            en: 'On Sundays I take a walk wearing a hat and glasses.',
            vi: 'Chủ nhật tôi đội mũ, đeo kính rồi đi dạo.'
          },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '帽', reading: 'ぼう' },
            { base: '子', reading: 'し' },
            { base: '眼', reading: 'め' },
            { base: '鏡', reading: 'がね' },
            { base: '散', reading: 'さん' },
            { base: '歩', reading: 'ぽ' }
          ]
        }
      ]
    },
    {
      pattern: 'V-ましょうか (together)',
      flashcardSentences: [
        {
          jp: 'そろそろ 帰りましょうか。',
          romaji: 'Sorosoro kaerimashō ka.',
          meaning: {
            en: 'Shall we head home? (suggesting doing it together)',
            vi: 'Chúng ta về thôi nhỉ? (rủ cùng làm)'
          },
          ruby: [{ base: '帰', reading: 'かえ' }]
        },
        {
          jp: 'ええ、そうしましょう。',
          romaji: 'Ee, sō shimashō.',
          meaning: {
            en: 'Yes, let\'s. (answer to "Shall we head home?")',
            vi: 'Vâng, làm vậy đi. (trả lời câu "Chúng ta về thôi nhỉ?")'
          }
        }
      ],
      highlights: ['ましょうか'],
      title: { en: 'Shall we...?', vi: 'Chúng ta ... nhé?' },
      explanation: {
        en: 'In Lesson 14, V-ましょうか offers to do something for the listener. It can also suggest doing something together, like "Shall we ...?".',
        vi: 'Ở bài 14, V-ましょうか là lời đề nghị làm giúp người nghe. Mẫu này cũng dùng để rủ người nghe cùng làm việc gì đó, giống "mình ... nhé?".'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'To agree, say ええ、そうしましょう or repeat the verb with ましょう.',
          vi: 'Đồng ý thì nói ええ、そうしましょう hoặc nhắc lại động từ với ましょう.'
        },
        examples: [
          {
            jp: 'そろそろ 帰りましょうか。',
            romaji: 'Sorosoro kaerimashō ka.',
            meaning: { en: 'Shall we head home?', vi: 'Chúng ta về thôi nhỉ?' },
            ruby: [{ base: '帰', reading: 'かえ' }],
            dialogueGroup: 'qa-22-5-1'
          },
          {
            jp: 'ええ、そうしましょう。',
            romaji: 'Ee, sō shimashō.',
            meaning: { en: "Yes, let's.", vi: 'Vâng, về thôi.' },
            dialogueGroup: 'qa-22-5-1'
          },
          {
            jp: '駅まで タクシーで 行きましょうか。',
            romaji: 'Eki made takushī de ikimashō ka.',
            meaning: { en: 'Shall we take a taxi to the station?', vi: 'Mình đi taxi đến ga nhé?' },
            ruby: [
              { base: '駅', reading: 'えき' },
              { base: '行', reading: 'い' }
            ],
            dialogueGroup: 'qa-22-5-2'
          },
          {
            jp: '……近いですから、歩いて 行きましょう。',
            romaji: '...Chikai desu kara, aruite ikimashō.',
            meaning: { en: "...It's close, so let's walk.", vi: '...Gần mà, mình đi bộ đi.' },
            ruby: [
              { base: '近', reading: 'ちか' },
              { base: '歩', reading: 'ある' },
              { base: '行', reading: 'い' }
            ],
            dialogueGroup: 'qa-22-5-2'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson22-clothes',
      title: { en: 'Getting dressed for work', vi: 'Mặc đồ đi làm' },
      titleJp: '仕事の 服',
      titleRuby: [
        { base: '仕', reading: 'し' },
        { base: '事', reading: 'ごと' },
        { base: '服', reading: 'ふく' }
      ],
      lines: [
        {
          jp: 'ミラーさんは 毎朝 6時に 起きます。',
          romaji: 'Mirā-san wa maiasa rokuji ni okimasu.',
          meaning: {
            en: 'Mr. Miller gets up at 6 every morning.',
            vi: 'Anh Miller dậy lúc 6 giờ sáng mỗi ngày.'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '朝', reading: 'あさ' },
            { base: '時', reading: 'じ' },
            { base: '起', reading: 'お' }
          ]
        },
        {
          jp: '冬は よく セーターを 着て、コートを 着ます。',
          romaji: 'Fuyu wa yoku sētā o kite, kōto o kimasu.',
          meaning: {
            en: 'In winter he often wears a sweater and a coat.',
            vi: 'Mùa đông anh ấy hay mặc áo len và áo khoác.'
          },
          ruby: [
            { base: '冬', reading: 'ふゆ' },
            { base: '着', reading: 'き' },
            { base: '着', reading: 'き' }
          ]
        },
        {
          jp: '眼鏡を かけない 日も ありますが、仕事の ときは 必ず かけます。',
          romaji: 'Megane o kakenai hi mo arimasu ga, shigoto no toki wa kanarazu kakemasu.',
          meaning: {
            en: 'Some days he does not wear glasses, but at work he always does.',
            vi: 'Có ngày anh ấy không đeo kính, nhưng lúc làm việc thì luôn đeo.'
          },
          ruby: [
            { base: '眼', reading: 'め' },
            { base: '鏡', reading: 'がね' },
            { base: '日', reading: 'ひ' },
            { base: '仕', reading: 'し' },
            { base: '事', reading: 'ごと' },
            { base: '必', reading: 'かなら' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What time does Mr. Miller get up?', vi: 'Anh Miller dậy lúc mấy giờ?' },
          jp: 'ミラーさんは 何時に 起きますか。',
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '時', reading: 'じ' },
            { base: '起', reading: 'お' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: '6:00', vi: '6 giờ' },
              jp: '6時',
              ruby: [{ base: '時', reading: 'じ' }]
            },
            {
              id: 'b',
              label: { en: '7:00', vi: '7 giờ' },
              jp: '7時',
              ruby: [{ base: '時', reading: 'じ' }]
            },
            {
              id: 'c',
              label: { en: '8:00', vi: '8 giờ' },
              jp: '8時',
              ruby: [{ base: '時', reading: 'じ' }]
            },
            {
              id: 'd',
              label: { en: '9:00', vi: '9 giờ' },
              jp: '9時',
              ruby: [{ base: '時', reading: 'じ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What does he often wear in winter?', vi: 'Mùa đông anh ấy hay mặc gì?' },
          jp: '冬は よく 何を 着ますか。',
          ruby: [
            { base: '冬', reading: 'ふゆ' },
            { base: '何', reading: 'なに' },
            { base: '着', reading: 'き' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Sweater and coat', vi: 'Áo len và áo khoác' },
              jp: 'セーターと コート'
            },
            {
              id: 'b',
              label: { en: 'Hat only', vi: 'Chỉ mũ' },
              jp: '帽子だけ',
              ruby: [
                { base: '帽', reading: 'ぼう' },
                { base: '子', reading: 'し' }
              ]
            },
            { id: 'c', label: { en: 'Suit only', vi: 'Chỉ com lê' }, jp: 'スーツだけ' },
            {
              id: 'd',
              label: { en: 'Kimono', vi: 'Kimono' },
              jp: '着物',
              ruby: [
                { base: '着', reading: 'き' },
                { base: '物', reading: 'もの' }
              ]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson22-housing',
      title: { en: 'Choosing a place to live', vi: 'Chọn chỗ ở' },
      titleJp: '住む ところ',
      titleRuby: [{ base: '住', reading: 'す' }],
      lines: [
        {
          jp: '私は 家賃が 安い アパートを 探しています。',
          romaji: 'Watashi wa yachin ga yasui apāto o sagashite imasu.',
          meaning: {
            en: 'I am looking for an apartment with cheap rent.',
            vi: 'Tôi đang tìm căn hộ tiền thuê rẻ.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '家', reading: 'や' },
            { base: '賃', reading: 'ちん' },
            { base: '安', reading: 'やす' },
            { base: '探', reading: 'さが' }
          ]
        },
        {
          jp: '和室が あって 押入れが 大きい 部屋が いいです。',
          romaji: 'Washitsu ga atte oshiire ga ōkii heya ga ii desu.',
          meaning: {
            en: 'I want a room with a Japanese-style room and a large closet.',
            vi: 'Tôi muốn phòng có phòng kiểu Nhật và tủ rộng.'
          },
          ruby: [
            { base: '和', reading: 'わ' },
            { base: '室', reading: 'しつ' },
            { base: '押', reading: 'お' },
            { base: '入', reading: 'い' },
            { base: '大', reading: 'おお' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' }
          ]
        },
        {
          jp: '明るい 部屋が いいです。',
          romaji: 'Akarui heya ga ii desu.',
          meaning: { en: 'A bright room would be good.', vi: 'Phòng sáng sủa thì tốt.' },
          ruby: [
            { base: '明', reading: 'あか' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What kind of apartment is the speaker looking for?',
            vi: 'Người nói tìm căn hộ thế nào?'
          },
          jp: 'どんな アパートを 探していますか。',
          ruby: [{ base: '探', reading: 'さが' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Cheap rent', vi: 'Tiền thuê rẻ' },
              jp: '家賃が 安い',
              ruby: [
                { base: '家', reading: 'や' },
                { base: '賃', reading: 'ちん' },
                { base: '安', reading: 'やす' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Near the station only', vi: 'Chỉ gần ga' },
              jp: '駅の 近くだけ',
              ruby: [
                { base: '駅', reading: 'えき' },
                { base: '近', reading: 'ちか' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Very large', vi: 'Rất rộng' },
              jp: 'とても 広い',
              ruby: [{ base: '広', reading: 'ひろ' }]
            },
            { id: 'd', label: { en: 'In Paris', vi: 'Ở Paris' }, jp: 'パリ' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What feature does the speaker want?', vi: 'Người nói muốn điểm gì?' },
          jp: 'どんな 部屋が いいですか。',
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Japanese room and big closet', vi: 'Phòng Nhật và tủ lớn' },
              jp: '和室と 大きい 押入れ',
              ruby: [
                { base: '和', reading: 'わ' },
                { base: '室', reading: 'しつ' },
                { base: '大', reading: 'おお' },
                { base: '押', reading: 'お' },
                { base: '入', reading: 'しい' }
              ]
            },
            { id: 'b', label: { en: 'Swimming pool', vi: 'Hồ bơi' }, jp: 'プール' },
            {
              id: 'c',
              label: { en: 'Garden only', vi: 'Chỉ vườn' },
              jp: '庭だけ',
              ruby: [{ base: '庭', reading: 'にわ' }]
            },
            { id: 'd', label: { en: 'No futon', vi: 'Không futon' }, jp: 'ふとんが ない' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Housing terms', vi: 'Từ vựng về nhà ở' },
      includeInQuiz: false,
      intro: {
        en: 'Common words for rooms and fixtures in Japanese homes.',
        vi: 'Từ thường gặp về phòng và đồ dùng trong nhà Nhật.'
      },
      items: [
        {
          kana: 'リビング',
          partOfSpeech: 'noun',
          romaji: 'ribingu',
          meaning: { en: 'living room', vi: 'living - phòng khách' }
        },
        {
          kana: 'しんしつ',
          partOfSpeech: 'noun',
          kanji: '寝室',
          romaji: 'shinshitsu',
          meaning: { en: 'bedroom', vi: 'phòng ngủ' },
          ruby: [
            { base: '寝', reading: 'しん' },
            { base: '室', reading: 'しつ' }
          ]
        },
        {
          kana: 'だいどころ',
          partOfSpeech: 'noun',
          kanji: '台所',
          romaji: 'daidokoro',
          meaning: { en: 'kitchen', vi: 'bếp, nhà bếp' },
          ruby: [
            { base: '台', reading: 'だい' },
            { base: '所', reading: 'どころ' }
          ]
        },
        {
          kana: 'ふろ',
          partOfSpeech: 'noun',
          kanji: '風呂',
          romaji: 'furo',
          meaning: { en: 'bath, bathtub', vi: 'bồn tắm, phòng tắm' },
          ruby: [
            { base: '風', reading: 'ふ' },
            { base: '呂', reading: 'ろ' }
          ]
        },
        {
          kana: 'トイレ',
          partOfSpeech: 'noun',
          romaji: 'toire',
          meaning: { en: 'toilet, restroom', vi: 'toilet - nhà vệ sinh' }
        },
        {
          kana: 'げんかん',
          partOfSpeech: 'noun',
          kanji: '玄関',
          romaji: 'genkan',
          meaning: { en: 'entryway, genkan', vi: 'lối vào, sảnh cửa' },
          ruby: [
            { base: '玄', reading: 'げん' },
            { base: '関', reading: 'かん' }
          ]
        },
        {
          kana: 'ベランダ',
          partOfSpeech: 'noun',
          romaji: 'beranda',
          meaning: { en: 'balcony, veranda', vi: 'veranda - ban công' }
        },
        {
          kana: 'エアコン',
          partOfSpeech: 'noun',
          romaji: 'eakon',
          meaning: { en: 'air conditioner', vi: 'air conditioner - máy lạnh, điều hòa' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Clothes', vi: 'Quần áo' },
      includeInQuiz: false,
      items: [
        {
          kana: 'スーツ',
          partOfSpeech: 'noun',
          romaji: 'sūtsu',
          meaning: { en: 'suit', vi: 'suit - com lê, bộ vest' }
        },
        {
          kana: 'ワンピース',
          partOfSpeech: 'noun',
          romaji: 'wanpīsu',
          meaning: { en: 'dress', vi: 'one-piece - váy liền thân' }
        },
        {
          kana: 'うわぎ',
          partOfSpeech: 'noun',
          kanji: '上着',
          romaji: 'uwagi',
          meaning: { en: 'jacket', vi: 'áo khoác (mặc ngoài)' },
          ruby: [
            { base: '上', reading: 'うわ' },
            { base: '着', reading: 'ぎ' }
          ]
        },
        {
          kana: 'ズボン',
          partOfSpeech: 'noun',
          romaji: 'zubon',
          meaning: { en: 'trousers', vi: 'quần dài' }
        },
        {
          kana: 'パンツ',
          partOfSpeech: 'noun',
          romaji: 'pantsu',
          meaning: { en: 'trousers, pants', vi: 'pants - quần dài' }
        },
        {
          kana: 'ジーンズ',
          partOfSpeech: 'noun',
          romaji: 'jīnzu',
          meaning: { en: 'jeans', vi: 'jeans - quần bò, quần jean' }
        },
        {
          kana: 'スカート',
          partOfSpeech: 'noun',
          romaji: 'sukāto',
          meaning: { en: 'skirt', vi: 'skirt - váy, chân váy' }
        },
        {
          kana: 'ブラウス',
          partOfSpeech: 'noun',
          romaji: 'burausu',
          meaning: { en: 'blouse', vi: 'blouse - áo sơ mi nữ' }
        },
        {
          kana: 'ワイシャツ',
          partOfSpeech: 'noun',
          romaji: 'waishatsu',
          meaning: { en: 'dress shirt', vi: 'white shirt - áo sơ mi (thường màu trắng)' }
        },
        {
          kana: 'セーター',
          partOfSpeech: 'noun',
          romaji: 'sētā',
          meaning: { en: 'sweater', vi: 'sweater - áo len' }
        },
        {
          kana: 'マフラー',
          partOfSpeech: 'noun',
          romaji: 'mafurā',
          meaning: { en: 'scarf', vi: 'muffler - khăn quàng cổ' }
        },
        {
          kana: 'てぶくろ',
          partOfSpeech: 'noun',
          kanji: '手袋',
          romaji: 'tebukuro',
          meaning: { en: 'gloves', vi: 'găng tay' },
          ruby: [
            { base: '手', reading: 'て' },
            { base: '袋', reading: 'ぶくろ' }
          ]
        },
        {
          kana: 'したぎ',
          partOfSpeech: 'noun',
          kanji: '下着',
          romaji: 'shitagi',
          meaning: { en: 'underwear', vi: 'đồ lót' },
          ruby: [
            { base: '下', reading: 'した' },
            { base: '着', reading: 'ぎ' }
          ]
        },
        {
          kana: 'くつした',
          partOfSpeech: 'noun',
          romaji: 'kutsushita',
          meaning: { en: 'socks', vi: 'tất, vớ' }
        },
        {
          kana: 'パンティーストッキング',
          partOfSpeech: 'noun',
          romaji: 'pantī sutokkingu',
          meaning: { en: 'tights, pantyhose', vi: 'panty stocking - quần tất' }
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
          kana: 'おび',
          partOfSpeech: 'noun',
          kanji: '帯',
          romaji: 'obi',
          meaning: { en: 'obi (kimono sash)', vi: 'đai (thắt quanh kimono)' },
          ruby: [{ base: '帯', reading: 'おび' }]
        },
        {
          kana: 'オーバーコート',
          partOfSpeech: 'noun',
          romaji: 'ōbākōto',
          meaning: { en: 'overcoat', vi: 'overcoat - áo choàng, áo khoác dài' }
        },
        {
          kana: 'レインコート',
          partOfSpeech: 'noun',
          romaji: 'reinkōto',
          meaning: { en: 'raincoat', vi: 'raincoat - áo mưa' }
        },
        {
          kana: 'ネクタイ',
          partOfSpeech: 'noun',
          romaji: 'nekutai',
          meaning: { en: 'tie', vi: 'necktie - cà vạt' }
        },
        {
          kana: 'ベルト',
          partOfSpeech: 'noun',
          romaji: 'beruto',
          meaning: { en: 'belt', vi: 'belt - thắt lưng' }
        },
        {
          kana: 'ハイヒール',
          partOfSpeech: 'noun',
          romaji: 'haihīru',
          meaning: { en: 'high heels', vi: 'high heels - giày cao gót' }
        },
        {
          kana: 'ブーツ',
          partOfSpeech: 'noun',
          romaji: 'būtsu',
          meaning: { en: 'boots', vi: 'boots - ủng, giày cao cổ' }
        },
        {
          kana: 'うんどうぐつ',
          partOfSpeech: 'noun',
          kanji: '運動靴',
          romaji: 'undōgutsu',
          meaning: { en: 'sneakers', vi: 'giày thể thao' },
          ruby: [
            { base: '運', reading: 'うん' },
            { base: '動', reading: 'どう' },
            { base: '靴', reading: 'ぐつ' }
          ]
        },
        {
          kana: 'ぞうり',
          partOfSpeech: 'noun',
          romaji: 'zōri',
          meaning: { en: 'zori (sandals worn with a kimono)', vi: 'dép zori (đi với kimono)' }
        },
        {
          kana: 'たび',
          partOfSpeech: 'noun',
          romaji: 'tabi',
          meaning: { en: 'tabi (socks worn with a kimono)', vi: 'tất tabi (đi với kimono)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'ばんりのちょうじょう',
          partOfSpeech: 'noun',
          kanji: '万里の長城',
          romaji: 'Banri no Chōjō',
          meaning: { en: 'the Great Wall of China', vi: 'Vạn Lý Trường Thành' },
          ruby: [
            { base: '万', reading: 'ばん' },
            { base: '里', reading: 'り' },
            { base: '長', reading: 'ちょう' },
            { base: '城', reading: 'じょう' }
          ]
        },
        {
          kana: 'みんなの アンケート',
          partOfSpeech: 'noun',
          romaji: 'Minna no ankēto',
          meaning: {
            en: '"Everyone\'s Survey" (a made-up survey)',
            vi: '"Khảo sát của mọi người" (tên một bảng khảo sát giả định)'
          }
        }
      ]
    }
  ]
};
