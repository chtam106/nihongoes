import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 8 (i-adjectives, na-adjectives, どう / どんな). */
export const n5Lesson8: Lesson = {
  id: 'lesson-8',
  number: 8,
  title: {
    en: 'Kyoto is quiet and beautiful',
    vi: 'Kyoto yên tĩnh và đẹp'
  },
  focus: {
    en: 'Describe people and things with い-adjectives and な-adjectives, and ask impressions with どう and どんな.',
    vi: 'Miêu tả người và vật bằng tính từ い và な, hỏi cảm nhận với どう và どんな.'
  },
  vocab: [
    {
      word: 'ハンサム [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'handsome', vi: 'đẹp trai' }
    },
    {
      word: 'きれい [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'beautiful, clean', vi: 'đẹp, sạch' }
    },
    {
      word: '{静|しず}か [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'quiet', vi: 'yên tĩnh' }
    },
    {
      word: 'にぎやか [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'lively, bustling', vi: 'náo nhiệt' }
    },
    {
      word: '{有|ゆう}{名|めい} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'famous', vi: 'nổi tiếng' }
    },
    {
      word: '{親|しん}{切|せつ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        en: 'kind, helpful (not used for your own family)',
        vi: 'tốt bụng, chu đáo (không dùng cho người trong gia đình mình)'
      }
    },
    {
      word: '{元|げん}{気|き} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'healthy, energetic', vi: 'khỏe, khỏe khoắn' }
    },
    {
      word: '{暇|ひま} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'free, not busy', vi: 'rảnh rỗi' }
    },
    {
      word: '{便|べん}{利|り} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'convenient', vi: 'tiện lợi' }
    },
    {
      word: 'すてき [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'lovely, nice', vi: 'đẹp, tuyệt vời (lời khen)' }
    },
    {
      word: '{大|おお}きい',
      partOfSpeech: 'adjective',
      meaning: { en: 'big, large', vi: 'to, lớn' }
    },
    {
      word: '{小|ちい}さい',
      partOfSpeech: 'adjective',
      meaning: { en: 'small', vi: 'nhỏ, bé' }
    },
    {
      word: '{新|あたら}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'new; fresh (food)', vi: 'mới; tươi (thức ăn)' }
    },
    {
      word: '{古|ふる}い',
      partOfSpeech: 'adjective',
      meaning: {
        en: 'old (not used for a person\u0027s age)',
        vi: 'cũ (đồ vật, nhà cửa); cổ (thành phố, chùa); không dùng cho tuổi người'
      }
    },
    {
      word: '{良|い}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'good (also read よい)', vi: 'tốt (cũng đọc よい)' }
    },
    {
      word: '{悪|わる}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'bad', vi: 'xấu, tệ' }
    },
    {
      word: '{暑|あつ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'hot (weather)', vi: 'nóng (thời tiết)' }
    },
    {
      word: '{熱|あつ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'hot (to the touch)', vi: 'nóng (đồ vật, đồ ăn uống)' }
    },
    {
      word: '{寒|さむ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'cold (weather)', vi: 'lạnh, rét (thời tiết)' }
    },
    {
      word: '{冷|つめ}たい',
      partOfSpeech: 'adjective',
      meaning: { en: 'cold (to the touch)', vi: 'lạnh (khi chạm vào hoặc ăn uống)' }
    },
    {
      word: '{難|むずか}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'difficult', vi: 'khó' }
    },
    {
      word: '{易|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'easy', vi: 'dễ' }
    },
    {
      word: '{高|たか}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'high, tall (mountains, buildings); expensive', vi: 'cao (núi, tòa nhà); đắt' }
    },
    {
      word: '{安|やす}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'cheap, inexpensive', vi: 'rẻ' }
    },
    {
      word: '{低|ひく}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'low', vi: 'thấp' }
    },
    {
      word: 'おもしろい',
      partOfSpeech: 'adjective',
      meaning: { en: 'interesting', vi: 'thú vị, hay' }
    },
    {
      word: 'おいしい',
      partOfSpeech: 'adjective',
      meaning: { en: 'delicious', vi: 'ngon' }
    },
    {
      word: '{忙|いそが}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'busy, having a lot to do', vi: 'bận rộn, có nhiều việc phải làm' }
    },
    {
      word: '{楽|たの}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'fun, enjoyable', vi: 'vui' }
    },
    {
      word: '{白|しろ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'white', vi: 'trắng' }
    },
    {
      word: '{黒|くろ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'black', vi: 'đen' }
    },
    {
      word: '{赤|あか}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'red', vi: 'đỏ' }
    },
    {
      word: '{青|あお}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'blue', vi: 'xanh da trời' }
    },
    {
      word: '{桜|さくら}',
      partOfSpeech: 'noun',
      meaning: { en: 'cherry blossom, cherry tree', vi: 'anh đào (hoa, cây)' }
    },
    {
      word: '{山|やま}',
      partOfSpeech: 'noun',
      meaning: { en: 'mountain', vi: 'núi' }
    },
    {
      word: '{町|まち}',
      partOfSpeech: 'noun',
      meaning: { en: 'town, city', vi: 'thị trấn, thị xã, thành phố' }
    },
    {
      word: '{食|た}べ{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'food', vi: 'đồ ăn' }
    },
    {
      word: '{所|ところ}',
      partOfSpeech: 'noun',
      meaning: { en: 'place', vi: 'nơi, chỗ' }
    },
    {
      word: '{寮|りょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'dormitory', vi: 'kí túc xá' }
    },
    {
      word: 'レストラン',
      partOfSpeech: 'noun',
      meaning: { en: 'restaurant', vi: 'restaurant - nhà hàng' }
    },
    {
      word: '{生|せい}{活|かつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'life, daily living', vi: 'cuộc sống, sinh hoạt' }
    },
    {
      word: 'お{仕|し}{事|ごと}',
      partOfSpeech: 'noun',
      meaning: {
        en: "(someone else's) work, job (for your own, say しごと)",
        vi: 'công việc (của người khác; của mình thì nói しごと)'
      }
    },
    {
      word: 'どう',
      partOfSpeech: 'adverb',
      meaning: { en: 'how', vi: 'thế nào' }
    },
    {
      word: 'どんな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { en: 'what kind of (+ noun)', vi: '~ như thế nào (+ danh từ)' }
    },
    {
      word: 'とても',
      partOfSpeech: 'adverb',
      meaning: { en: 'very', vi: 'rất, lắm' }
    },
    {
      word: 'あまり',
      partOfSpeech: 'adverb',
      meaning: { en: 'not very (with a negative)', vi: 'không ~ lắm (dùng với thể phủ định)' }
    },
    {
      word: 'そして',
      partOfSpeech: 'conjunction',
      meaning: { en: 'and, and also (linking two sentences)', vi: 'và, hơn nữa (nối hai câu)' }
    }
  ],
  phrases: [
    {
      word: '〜が、〜',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      meaning: { en: '~, but ~ (links two sentences)', vi: '~, nhưng ~ (nối hai câu)' }
    },
    {
      word: 'お{元|げん}{気|き}ですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'How are you?', vi: 'Anh/Chị có khỏe không?' }
    },
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Let me see... / Well... (while thinking of an answer)',
        vi: 'Ừm... / Để tôi xem nào... (khi suy nghĩ câu trả lời)'
      }
    },
    {
      word: 'もう {一|いっ}{杯|ぱい} いかがですか。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Would you like another cup/glass?',
        vi: 'Anh/Chị dùng thêm một chén/ly nữa nhé?'
      }
    },
    {
      word: 'けっこうです。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'That is enough, thank you. (declining more)',
        vi: 'Đủ rồi ạ. (từ chối khi được mời thêm)'
      }
    },
    {
      word: 'もう ～ですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'It is already ~, is it not?',
        vi: 'Đã ~ rồi nhỉ. / Đã ~ rồi, đúng không?'
      }
    },
    {
      word: 'そろそろ {失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I must be going now.',
        vi: 'Cũng đến lúc tôi phải xin phép về rồi ạ.'
      }
    },
    {
      word: 'いいえ。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: {
        en: 'Not at all. / You are welcome. (reply to thanks)',
        vi: 'Không có gì. / Không sao cả.'
      }
    },
    {
      word: 'また いらっしゃって ください。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please come again.', vi: 'Lần sau anh/chị lại đến chơi nhé.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson8-life-in-osaka',
      title: { en: 'Life in Osaka', vi: 'Cuộc sống ở Osaka' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'ケンさん、{大|おお}{阪|さか}の {生|せい}{活|かつ}は どうですか。',
          meaning: { en: 'Ken, how is life in Osaka?', vi: 'Ken, cuộc sống ở Osaka thế nào?' }
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。{仕|し}{事|ごと}は {難|むずか}しいですが、{毎|まい}{日|にち} {楽|たの}しいです。',
          meaning: {
            en: 'Well... Work is difficult, but every day is fun.',
            vi: 'Ừm... Công việc khó nhưng ngày nào cũng vui.'
          }
        },
        {
          speakerId: 'yuki',
          ja: '{大|おお}{阪|さか}は どんな {町|まち}ですか。',
          meaning: { en: 'What kind of city is Osaka?', vi: 'Osaka là thành phố như thế nào?' }
        },
        {
          speakerId: 'ken',
          ja: 'とても にぎやかな {町|まち}です。そして、{食|た}べ{物|もの}も おいしいです。',
          meaning: {
            en: 'It is a very lively city. And the food is good too.',
            vi: 'Là thành phố rất náo nhiệt. Và đồ ăn cũng ngon.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson8-tea',
      title: { en: 'Offering tea', vi: 'Mời trà' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'お{茶|ちゃ}、もう {一|いっ}{杯|ぱい} いかがですか。',
          meaning: {
            en: 'Would you like another cup of tea?',
            vi: 'Bạn dùng thêm một chén trà nữa nhé?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'ありがとう ございます。いただきます。',
          meaning: { en: 'Thank you. Yes, please.', vi: 'Cảm ơn bạn. Tôi xin phép dùng ạ.' }
        },
        {
          speakerId: 'mai',
          ja: 'パンは いかがですか。',
          meaning: { en: 'Would you like some bread?', vi: 'Bạn dùng bánh mì nhé?' }
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、けっこうです。',
          meaning: { en: 'No thank you, I am fine.', vi: 'Không, đủ rồi ạ.' }
        }
      ]
    },
    {
      id: 'conv-lesson8-leaving',
      title: { en: 'Time to leave', vi: 'Đã đến lúc về' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'yuki', name: 'ユキ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'あ、もう 9{時|じ}ですね。',
          meaning: { en: "Oh, it is already 9 o'clock.", vi: 'Ồ, đã 9 giờ rồi nhỉ.' }
        },
        {
          speakerId: 'ken',
          ja: 'そうですね。そろそろ {失|しつ}{礼|れい}します。',
          meaning: {
            en: 'So it is. We must be going now.',
            vi: 'Ừ nhỉ. Cũng đến lúc tôi phải xin phép về rồi ạ.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'ごちそうさまでした。ありがとう ございました。',
          meaning: {
            en: 'Thank you for the meal. Thank you very much.',
            vi: 'Cảm ơn chị vì bữa ăn ngon. Cảm ơn chị rất nhiều.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'いいえ。また いらっしゃって ください。',
          meaning: {
            en: 'Not at all. Please come again.',
            vi: 'Không có gì. Lần sau lại đến chơi nhé.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N は い-adj / な-adj です',
      flashcardSentences: [
        {
          ja: 'この {町|まち}は {静|しず}かです。',
          meaning: { en: 'This town is quiet.', vi: 'Thị trấn này yên tĩnh.' }
        },
        {
          ja: 'この かばんは {高|たか}いです。',
          meaning: { en: 'This bag is expensive.', vi: 'Cái túi này đắt.' }
        },
        {
          ja: '{今日|きょう}は {寒|さむ}くないです。',
          meaning: { en: "It isn't cold today.", vi: 'Hôm nay trời không lạnh.' }
        },
        {
          ja: 'あの {店|みせ}は {有|ゆう}{名|めい}じゃ ありません。',
          meaning: { en: "That shop isn't famous.", vi: 'Cửa hàng kia không nổi tiếng.' }
        },
        {
          ja: 'その {映|えい}{画|が}は おもしろいですか。',
          meaning: { en: 'Is that film interesting?', vi: 'Bộ phim đó có hay không?' }
        },
        {
          ja: 'いいえ、あまり おもしろくないです。',
          meaning: {
            en: 'No, not very. (answer to "Is that film interesting?")',
            vi: 'Không, không hay lắm. (trả lời câu "Bộ phim đó có hay không?")'
          }
        }
      ],
      clozes: [
        {
          before: 'この {本|ほん}は ',
          answer: 'おもしろくないです',
          after: '。',
          distractors: ['おもしろいです', 'おもしろじゃ ありません', 'おもしろいじゃ ありません'],
          meaning: { en: 'This book is not interesting.', vi: 'Cuốn sách này không thú vị.' }
        },
        {
          before: 'あそこは ',
          answer: '{静|しず}かじゃ ありません',
          after: '。',
          distractors: [
            '{静|しず}かです',
            '{静|しず}かくないです',
            '{静|しず}かな じゃ ありません'
          ],
          meaning: { en: 'It is not quiet over there.', vi: 'Chỗ kia không yên tĩnh.' }
        },
        {
          before: '「{大|おお}{阪|さか}は にぎやかですか。」「はい、',
          answer: 'にぎやかです',
          after: '。」',
          distractors: ['にぎやかいです', 'にぎやかな です', 'にぎやかじゃ ありません'],
          meaning: {
            en: 'Is Osaka lively? - Yes, it is.',
            vi: 'Osaka có náo nhiệt không? - Có, náo nhiệt.'
          }
        }
      ],
      highlights: ['は', 'です', 'か', 'じゃ', 'ありません', 'くない'],
      title: { en: 'Adjectives as predicates', vi: 'Tính từ làm vị ngữ' },
      explanation: {
        en: 'い-adjectives keep い before です; na-adjectives drop な before です. Negative: na-adjectives drop な and add じゃ ありません (では ありません in formal writing); i-adjectives drop the final い and add くないです (いい → よくないです). きれい and {有|ゆう}{名|めい} end in an い sound but are na-adjectives: きれいじゃ ありません, きれいな {花|はな}.',
        vi: 'Tính từ い giữ い trước です, tính từ な bỏ な trước です. Phủ định: tính từ な bỏ な rồi thêm じゃ ありません (văn viết, trang trọng: では ありません), tính từ い bỏ い cuối rồi thêm くないです (いい → よくないです). きれい và {有|ゆう}{名|めい} có âm い ở cuối nhưng là tính từ な: きれいじゃ ありません, きれいな {花|はな}.'
      },
      examples: [
        {
          ja: '{富|ふ}{士|じ}{山|さん}は {高|たか}いです。',
          meaning: { en: 'Mt. Fuji is high.', vi: 'Núi Phú Sĩ cao.' }
        },
        {
          ja: 'ワット{先|せん}{生|せい}は {親|しん}{切|せつ}です。',
          meaning: { en: 'Mr. Watt is kind.', vi: 'Thầy Watt tốt bụng.' }
        },
        {
          ja: 'あそこは {静|しず}かじゃ ありません。',
          meaning: { en: 'Over there is not quiet.', vi: 'Chỗ kia không yên tĩnh.' }
        },
        {
          ja: 'この {本|ほん}は おもしろくないです。',
          meaning: { en: 'This book is not interesting.', vi: 'Quyển sách này không hay.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Add か to ask. Answer with the adjective itself: はい、～です or いいえ、～じゃ ありません / ～くないです, not そうです or ちがいます.',
          vi: 'Thêm か để hỏi. Trả lời bằng chính tính từ: はい、～です hoặc いいえ、～じゃ ありません / ～くないです, không dùng そうです hay ちがいます.'
        },
        examples: [
          {
            ja: '{大|おお}{阪|さか}は にぎやかですか。',
            meaning: { en: 'Is Osaka lively?', vi: 'Osaka có náo nhiệt không?' },

            dialogueGroup: 'qa-8-1-1'
          },
          {
            ja: 'はい、にぎやかです。',
            meaning: { en: 'Yes, it is lively.', vi: 'Có, náo nhiệt.' },
            dialogueGroup: 'qa-8-1-1'
          },
          {
            ja: '{東|とう}{京|きょう}は {静|しず}かですか。',
            meaning: { en: 'Is Tokyo quiet?', vi: 'Tokyo có yên tĩnh không?' },

            dialogueGroup: 'qa-8-1-2'
          },
          {
            ja: 'いいえ、{静|しず}かじゃ ありません。',
            meaning: { en: 'No, it is not quiet.', vi: 'Không, không yên tĩnh.' },

            dialogueGroup: 'qa-8-1-2'
          }
        ],
        highlights: ['です', 'か']
      }
    },
    {
      pattern: 'い-adj N / な-adj[な] N',
      flashcardSentences: [
        {
          ja: '{京|きょう}{都|と}は {古|ふる}い {町|まち}です。',
          meaning: { en: 'Kyoto is an old city.', vi: 'Kyoto là một thành phố cổ.' }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}は {有|ゆう}{名|めい}な {山|やま}です。',
          meaning: {
            en: 'Mount Fuji is a famous mountain.',
            vi: 'Núi Phú Sĩ là ngọn núi nổi tiếng.'
          }
        }
      ],
      clozes: [
        {
          before: '{桜|さくら}は きれい',
          answer: 'な',
          after: ' {花|はな}です。',
          distractors: ['の', 'い', 'で'],
          meaning: {
            en: 'Cherry blossoms are beautiful flowers.',
            vi: 'Hoa anh đào là loài hoa đẹp.'
          }
        },
        {
          before: '{富|ふ}{士|じ}{山|さん}は ',
          answer: '{高|たか}い',
          after: ' {山|やま}です。',
          distractors: ['{高|たか}いな', '{高|たか}な', '{高|たか}くない'],
          meaning: { en: 'Mt. Fuji is a high mountain.', vi: 'Núi Phú Sĩ là ngọn núi cao.' }
        },
        {
          before: 'ワット{先|せん}{生|せい}は ',
          answer: '{親|しん}{切|せつ}な',
          after: ' {先|せん}{生|せい}です。',
          distractors: ['{親|しん}{切|せつ}', '{親|しん}{切|せつ}の', '{親|しん}{切|せつ}い'],
          meaning: { en: 'Mr. Watt is a kind teacher.', vi: 'Thầy Watt là một giáo viên tốt bụng.' }
        }
      ],
      highlights: ['な'],
      title: { en: 'Adjectives before nouns', vi: 'Tính từ đứng trước danh từ' },
      explanation: {
        en: 'Place the adjective directly before the noun. Na-adjectives keep な; i-adjectives keep い with no extra particle.',
        vi: 'Đặt tính từ ngay trước danh từ. Tính từ な giữ な, tính từ い giữ い, không thêm trợ từ.'
      },
      examples: [
        {
          ja: '{桜|さくら}は きれいな {花|はな}です。',
          meaning: {
            en: 'Cherry blossoms are beautiful flowers.',
            vi: 'Hoa anh đào là loài hoa đẹp.'
          }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}は {高|たか}い {山|やま}です。',
          meaning: { en: 'Mt. Fuji is a high mountain.', vi: 'Núi Phú Sĩ là núi cao.' }
        },
        {
          ja: 'きのう おもしろい {映|えい}{画|が}を {見|み}ました。',
          meaning: {
            en: 'I watched an interesting film yesterday.',
            vi: 'Hôm qua tôi đã xem một bộ phim hay.'
          }
        },
        {
          ja: 'ワット{先|せん}{生|せい}は {親|しん}{切|せつ}な {先|せん}{生|せい}です。',
          meaning: { en: 'Mr. Watt is a kind teacher.', vi: 'Thầy Watt là thầy giáo tốt bụng.' }
        }
      ]
    },
    {
      pattern: 'A が、 B',
      flashcardSentences: [
        {
          ja: 'この {部|へ}{屋|や}は {小|ちい}さいですが、きれいです。',
          meaning: { en: 'This room is small, but clean.', vi: 'Phòng này nhỏ nhưng sạch.' }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}の {食|た}べ{物|もの}は おいしいです',
          answer: 'が',
          after: '、{高|たか}いです。',
          distractors: ['から', 'と', 'も'],
          meaning: { en: 'Japanese food is tasty but expensive.', vi: 'Đồ ăn Nhật ngon nhưng đắt.' }
        },
        {
          before: '{寮|りょう}は {古|ふる}いです',
          answer: 'が',
          after: '、{便|べん}{利|り}です。',
          distractors: ['から', 'と', 'も'],
          meaning: {
            en: 'The dormitory is old but convenient.',
            vi: 'Kí túc xá thì cũ nhưng tiện lợi.'
          }
        },
        {
          before: '{仕|し}{事|ごと}は {忙|いそが}しいです',
          answer: 'が',
          after: '、おもしろいです。',
          distractors: ['から', 'と', 'も'],
          meaning: { en: 'Work is busy but interesting.', vi: 'Công việc bận nhưng thú vị.' }
        }
      ],
      highlights: ['が'],
      title: { en: 'Contrast with が', vi: 'Tương phản với が' },
      explanation: {
        en: 'が links two sentences with opposite meanings, like "but": one side is a good point and the other is not. This が comes after a whole sentence (after です or ます). The が in lesson 9 comes right after a noun and is a different particle.',
        vi: 'が nối hai câu có ý trái nhau, nghĩa là "nhưng": một vế nêu điểm tốt, vế kia nêu điểm không tốt. が này đứng sau cả một câu (sau です, ます). Còn が ở bài 9 đứng ngay sau danh từ, là một trợ từ khác.'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}の {食|た}べ{物|もの}は おいしいですが、{高|たか}いです。',
          meaning: {
            en: 'Japanese food is delicious, but expensive.',
            vi: 'Món ăn Nhật ngon nhưng đắt.'
          }
        },
        {
          ja: '{寮|りょう}は {古|ふる}いですが、{便|べん}{利|り}です。',
          meaning: {
            en: 'The dorm is old, but convenient.',
            vi: 'Kí túc xá cũ nhưng tiện lợi.'
          }
        }
      ]
    },
    {
      pattern: 'とても / あまり',
      flashcardSentences: [
        {
          ja: 'この {本|ほん}は あまり おもしろくないです。',
          meaning: {
            en: 'This book is not very interesting.',
            vi: 'Cuốn sách này không thú vị lắm.'
          }
        },
        {
          ja: 'この {本|ほん}は とても おもしろいです。',
          meaning: { en: 'This book is very interesting.', vi: 'Cuốn sách này rất thú vị.' }
        }
      ],
      clozes: [
        {
          before: '{北|ペ}{京|キン}は ',
          answer: 'とても',
          after: ' {寒|さむ}いです。',
          distractors: ['あまり', 'ちょっと', 'いつも'],
          meaning: { en: 'Beijing is very cold.', vi: 'Bắc Kinh rất lạnh.' }
        },
        {
          before: '{上|シャン}{海|ハイ}は ',
          answer: 'あまり',
          after: ' {寒|さむ}くないです。',
          distractors: ['とても', 'ちょっと', 'いつも'],
          meaning: { en: 'Shanghai is not very cold.', vi: 'Thượng Hải không lạnh lắm.' }
        },
        {
          before: 'この {町|まち}は あまり ',
          answer: 'にぎやかじゃ ありません',
          after: '。',
          distractors: ['にぎやかです', 'にぎやかくないです', 'にぎやかな じゃ ありません'],
          meaning: { en: 'This town is not very lively.', vi: 'Thị trấn này không náo nhiệt lắm.' }
        }
      ],
      highlights: ['とても', 'あまり'],
      title: { en: 'Degree: とても and あまり', vi: 'Mức độ: とても và あまり' },
      explanation: {
        en: 'Both come before an adjective. とても means "very" in affirmative sentences. あまり means "not very" and requires a negative predicate.',
        vi: 'Cả hai đứng trước tính từ. とても nghĩa "rất" trong câu khẳng định. あまり nghĩa "không ~ lắm" và phải đi với vị ngữ phủ định.'
      },
      examples: [
        {
          ja: '{北|ペ}{京|キン}は とても {寒|さむ}いです。',
          meaning: { en: 'Beijing is very cold.', vi: 'Bắc Kinh rất lạnh.' }
        },
        {
          ja: 'これは とても {有|ゆう}{名|めい}な {映|えい}{画|が}です。',
          meaning: {
            en: 'This is a very famous film.',
            vi: 'Đây là bộ phim rất nổi tiếng.'
          }
        },
        {
          ja: '{上|シャン}{海|ハイ}は あまり {寒|さむ}くないです。',
          meaning: { en: 'Shanghai is not very cold.', vi: 'Thượng Hải không lạnh lắm.' }
        },
        {
          ja: 'さくら{大|だい}{学|がく}は あまり {有|ゆう}{名|めい}な {大|だい}{学|がく}じゃ ありません。',
          meaning: {
            en: 'Sakura University is not a very famous university.',
            vi: 'Trường Đại học Sakura không phải trường nổi tiếng lắm.'
          }
        }
      ]
    },
    {
      pattern: 'N は どう ですか',
      flashcardSentences: [
        {
          ja: '{新|あたら}しい かばんは どうですか。',
          meaning: {
            en: 'How is your new bag? (friendly, not very formal)',
            vi: 'Cái túi mới thế nào? (hỏi thân thiện, không quá trang trọng)'
          }
        },
        {
          ja: 'とても {便|べん}{利|り}です。',
          meaning: {
            en: 'It\'s very handy. (answer to "How is your new bag?")',
            vi: 'Rất tiện lợi. (trả lời câu "Cái túi mới thế nào?")'
          }
        }
      ],
      clozes: [
        {
          before: 'お{仕|し}{事|ごと}は ',
          answer: 'どう',
          after: 'ですか。',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: { en: 'How is your work?', vi: 'Công việc của anh/chị thế nào?' }
        },
        {
          before: '{日|に}{本|ほん}の {生|せい}{活|かつ}は ',
          answer: 'どう',
          after: 'ですか。',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: { en: 'How is life in Japan?', vi: 'Cuộc sống ở Nhật thế nào?' }
        },
        {
          before: '{寮|りょう}は ',
          answer: 'どう',
          after: 'ですか。',
          distractors: ['どんな', 'どれ', 'どこ'],
          meaning: { en: 'How is the dormitory?', vi: 'Kí túc xá thế nào?' }
        }
      ],
      highlights: ['どう', 'です', 'か'],
      title: { en: 'Asking how something is (どう)', vi: 'Hỏi thế nào (どう)' },
      explanation: {
        en: 'どう asks for an impression or opinion about something you experienced, a place you visited, or a person you met. いかがですか is the polite form of どうですか ("how is it?"). When you hold out food or suggest something, the same words become an offer, "how about ...?": もう {一|いっ}{杯|ぱい} いかがですか. To turn down food or drink, answer いいえ、けっこうです (that is enough). To turn down an invitation, use ちょっと... (Lesson 6).',
        vi: 'どう hỏi cảm nhận hoặc ý kiến về điều đã trải nghiệm, nơi đã đến, hoặc người đã gặp. いかがですか là cách nói lịch sự của どうですか ("thế nào?"). Khi đưa đồ ăn thức uống hoặc rủ ai, chính câu này trở thành lời mời ("... nhé?"): もう {一|いっ}{杯|ぱい} いかがですか. Muốn từ chối đồ ăn thức uống thì đáp いいえ、けっこうです (đủ rồi). Từ chối lời rủ thì nói ちょっと... (bài 6).'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with an adjective or a short sentence. そうですね can buy thinking time before you answer ("well..."). This differs from lesson 5, where it means you agree.',
          vi: 'Trả lời bằng tính từ hoặc câu ngắn. そうですね có thể dùng để suy nghĩ trước khi trả lời ("ừm..."), khác với bài 5, nơi そうですね là đồng ý.'
        },
        examples: [
          {
            ja: 'お{仕|し}{事|ごと}は どうですか。',
            meaning: { en: 'How is work?', vi: 'Công việc thế nào?' },

            dialogueGroup: 'qa-8-5-1'
          },
          {
            ja: 'そうですね。{忙|いそが}しいですが、おもしろいです。',
            meaning: { en: 'Well... Busy, but interesting.', vi: 'Ừm... Bận rộn nhưng thú vị.' },

            dialogueGroup: 'qa-8-5-1'
          },
          {
            ja: '{日|に}{本|ほん}の {生|せい}{活|かつ}は どうですか。',
            meaning: { en: 'How is life in Japan?', vi: 'Cuộc sống ở Nhật thế nào?' },

            dialogueGroup: 'qa-8-5-2'
          },
          {
            ja: '……{楽|たの}しいです。',
            meaning: { en: '...It is fun.', vi: '...Vui ạ.' },

            dialogueGroup: 'qa-8-5-2'
          }
        ],
        highlights: ['そう', 'です', 'ね']
      }
    },
    {
      pattern: 'N1 は どんな N2 ですか',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は どんな {町|まち}ですか。',
          meaning: { en: 'What kind of city is Tokyo?', vi: 'Tokyo là thành phố như thế nào?' }
        },
        {
          ja: 'にぎやかな {町|まち}です。',
          meaning: {
            en: 'It\'s a lively city. (answer to "What kind of city is Tokyo?")',
            vi: 'Là một thành phố náo nhiệt. (trả lời câu "Tokyo là thành phố như thế nào?")'
          }
        }
      ],
      clozes: [
        {
          before: '{奈|な}{良|ら}は ',
          answer: 'どんな',
          after: ' {町|まち}ですか。',
          distractors: ['どう', 'どれ', 'どの'],
          meaning: { en: 'What kind of town is Nara?', vi: 'Nara là thành phố như thế nào?' }
        },
        {
          before: 'ワット{先|せん}{生|せい}は ',
          answer: 'どんな',
          after: ' {先|せん}{生|せい}ですか。',
          distractors: ['どう', 'どれ', 'どの'],
          meaning: {
            en: 'What kind of teacher is Mr. Watt?',
            vi: 'Thầy Watt là giáo viên như thế nào?'
          }
        },
        {
          before: '「{奈|な}{良|ら}は どんな {町|まち}ですか。」「',
          answer: '{古|ふる}い',
          after: ' {町|まち}です。」',
          distractors: ['{古|ふる}いな', '{古|ふる}な', '{古|ふる}くない'],
          meaning: {
            en: 'What kind of town is Nara? - An old town.',
            vi: 'Nara là thành phố như thế nào? - Là một thành phố cổ.'
          }
        }
      ],
      highlights: ['どんな', 'は', 'です', 'か'],
      title: { en: 'What kind of (どんな)', vi: 'Như thế nào (どんな)' },
      explanation: {
        en: 'どんな asks what a person, place or thing is like (its nature or state). It comes right before the noun.',
        vi: 'どんな hỏi người, nơi chốn hoặc đồ vật như thế nào (tính chất, trạng thái). Nó đứng ngay trước danh từ.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: '{奈|な}{良|ら}は どんな {町|まち}ですか。',
            meaning: { en: 'What kind of town is Nara?', vi: 'Nara là thành phố như thế nào?' },

            dialogueGroup: 'qa-8-6-1'
          },
          {
            ja: '……{古|ふる}い {町|まち}です。',
            meaning: { en: '...An old town.', vi: '...Là thành phố cổ.' },

            dialogueGroup: 'qa-8-6-1'
          },
          {
            ja: 'さくら{大|だい}{学|がく}は どんな {大|だい}{学|がく}ですか。',
            meaning: {
              en: 'What kind of university is Sakura University?',
              vi: 'Trường Đại học Sakura là trường như thế nào?'
            },

            dialogueGroup: 'qa-8-6-2'
          },
          {
            ja: '……きれいな {大|だい}{学|がく}です。',
            meaning: {
              en: '...It is a beautiful university.',
              vi: '...Là một trường đại học đẹp.'
            },

            dialogueGroup: 'qa-8-6-2'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson8-kyoto',
      title: { en: 'Kyoto', vi: 'Kyoto' },
      titleJa: '{京|きょう}{都|と}',
      lines: [
        {
          ja: '{先|せん}{週|しゅう} {友|とも}{達|だち}と {京|きょう}{都|と}へ {行|い}きました。',
          meaning: {
            en: 'Last week I went to Kyoto with a friend.',
            vi: 'Tuần trước tôi đã đi Kyoto với bạn bè.'
          }
        },
        {
          ja: '{京|きょう}{都|と}は とても きれいな {町|まち}です。',
          meaning: { en: 'Kyoto is a very beautiful city.', vi: 'Kyoto là thành phố rất đẹp.' }
        },
        {
          ja: '{金|きん}{閣|かく}{寺|じ}で {写|しゃ}{真|しん}を {撮|と}りました。とても {有|ゆう}{名|めい}な {所|ところ}です。',
          meaning: {
            en: 'I took photos at Kinkaku-ji. It is a very famous place.',
            vi: 'Tôi đã chụp ảnh ở chùa Kinkaku. Đó là nơi rất nổi tiếng.'
          }
        },
        {
          ja: 'きれいな {桜|さくら}も {見|み}ました。',
          meaning: {
            en: 'I also saw beautiful cherry blossoms.',
            vi: 'Tôi cũng đã ngắm hoa anh đào đẹp.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What kind of city is Kyoto?', vi: 'Kyoto là thành phố như thế nào?' },
          ja: '{京|きょう}{都|と}は どんな {町|まち}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'A new city', vi: 'Thành phố mới' },
              ja: '{新|あたら}しい {町|まち}'
            },
            {
              id: 'b',
              label: { en: 'A very beautiful city', vi: 'Thành phố rất đẹp' },
              ja: 'とても きれいな {町|まち}'
            },
            {
              id: 'c',
              label: { en: 'A small town', vi: 'Thị trấn nhỏ' },
              ja: '{小|ちい}さい {町|まち}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: {
            en: 'Where did the speaker take photos?',
            vi: 'Người nói đã chụp ảnh ở đâu?'
          },
          ja: 'どこで {写|しゃ}{真|しん}を {撮|と}りましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Kinkaku-ji', vi: 'Chùa Kinkaku' },
              ja: '{金|きん}{閣|かく}{寺|じ}'
            },
            {
              id: 'b',
              label: { en: 'Nara Park', vi: 'Công viên Nara' },
              ja: '{奈|な}{良|ら}{公|こう}{園|えん}'
            },
            { id: 'c', label: { en: 'Mt. Fuji', vi: 'Núi Phú Sĩ' }, ja: '{富|ふ}{士|じ}{山|さん}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Is Kinkaku-ji famous?', vi: 'Chùa Kinkaku có nổi tiếng không?' },
          ja: '{金|きん}{閣|かく}{寺|じ}は {有|ゆう}{名|めい}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'No, it is not famous', vi: 'Không, không nổi tiếng' },
              ja: 'いいえ、{有|ゆう}{名|めい}じゃ ありません'
            },
            {
              id: 'b',
              label: { en: 'No, it is not very famous', vi: 'Không, không nổi tiếng lắm' },
              ja: 'いいえ、あまり {有|ゆう}{名|めい}じゃ ありません'
            },
            {
              id: 'c',
              label: { en: 'Yes, it is very famous', vi: 'Có, rất nổi tiếng' },
              ja: 'はい、とても {有|ゆう}{名|めい}です'
            }
          ],
          correctId: 'c'
        }
      ]
    },
    {
      id: 'reading-lesson8-dorm',
      title: { en: 'The dormitory', vi: 'Kí túc xá' },
      titleJa: '{寮|りょう}',

      lines: [
        {
          ja: '{会|かい}{社|しゃ}の {寮|りょう}は {新|あたら}しいですが、{大|おお}きくないです。',
          meaning: {
            en: 'The company dorm is new, but not big.',
            vi: 'Kí túc xá công ty mới nhưng không to.'
          }
        },
        {
          ja: '{部|へ}{屋|や}は {小|ちい}さいですが、{静|しず}かです。',
          meaning: {
            en: 'The room is small, but quiet.',
            vi: 'Phòng nhỏ nhưng yên tĩnh.'
          }
        },
        {
          ja: '{食|しょく}{堂|どう}は あまり {高|たか}くないです。',
          meaning: { en: 'The cafeteria is not very expensive.', vi: 'Nhà ăn không đắt lắm.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How is the dorm?', vi: 'Kí túc xá thế nào?' },
          ja: '{寮|りょう}は どうですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'New, but not big', vi: 'Mới nhưng không to' },
              ja: '{新|あたら}しいですが、{大|おお}きくないです'
            },
            {
              id: 'b',
              label: { en: 'Old, but convenient', vi: 'Cũ nhưng tiện lợi' },
              ja: '{古|ふる}いですが、{便|べん}{利|り}です'
            },
            {
              id: 'c',
              label: { en: 'Big but not clean', vi: 'To nhưng không sạch' },
              ja: '{大|おお}きいですが、きれいじゃ ありません'
            },
            {
              id: 'd',
              label: { en: 'Quiet but not convenient', vi: 'Yên tĩnh nhưng không tiện' },
              ja: '{静|しず}かですが、{便|べん}{利|り}じゃ ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How is the room?', vi: 'Phòng thế nào?' },
          ja: '{部|へ}{屋|や}は どうですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Big but not quiet', vi: 'To nhưng không yên tĩnh' },
              ja: '{大|おお}きいですが、{静|しず}かじゃ ありません'
            },
            {
              id: 'b',
              label: { en: 'Small but quiet', vi: 'Nhỏ nhưng yên tĩnh' },
              ja: '{小|ちい}さいですが、{静|しず}かです'
            },
            {
              id: 'c',
              label: { en: 'New but expensive', vi: 'Mới nhưng đắt' },
              ja: '{新|あたら}しいですが、{高|たか}いです'
            },
            {
              id: 'd',
              label: { en: 'Old but clean', vi: 'Cũ nhưng sạch' },
              ja: '{古|ふる}いですが、きれいです'
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-lesson8-food',
      title: { en: 'Japanese food', vi: 'Món ăn Nhật' },
      titleJa: '{日|に}{本|ほん}の {食|た}べ{物|もの}',

      lines: [
        {
          ja: '{日|に}{本|ほん}の {食|た}べ{物|もの}は {高|たか}いですが、とても おいしいです。',
          meaning: {
            en: 'Japanese food is expensive, but very delicious.',
            vi: 'Món ăn Nhật đắt nhưng rất ngon.'
          }
        },
        {
          ja: '{魚|さかな}は {新|あたら}しいです。そして、おいしいです。',
          meaning: { en: 'The fish is fresh. And it is delicious.', vi: 'Cá tươi, lại còn ngon.' }
        },
        {
          ja: '{野|や}{菜|さい}も おいしいです。',
          meaning: { en: 'The vegetables are good too.', vi: 'Rau cũng ngon.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the speaker say about Japanese food?',
            vi: 'Người nói nói gì về món ăn Nhật?'
          },
          ja: '{日|に}{本|ほん}の {食|た}べ{物|もの}は どうですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Expensive, but delicious', vi: 'Đắt nhưng ngon' },
              ja: '{高|たか}いですが、おいしいです'
            },
            {
              id: 'b',
              label: { en: 'Cheap but not tasty', vi: 'Rẻ nhưng không ngon' },
              ja: '{安|やす}いですが、おいしくないです'
            },
            {
              id: 'c',
              label: { en: 'Always cold', vi: 'Luôn lạnh' },
              ja: 'いつも {冷|つめ}たいです'
            },
            {
              id: 'd',
              label: { en: 'Not famous', vi: 'Không nổi tiếng' },
              ja: '{有|ゆう}{名|めい}じゃ ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How is the fish?', vi: 'Cá thế nào?' },
          ja: '{魚|さかな}は どうですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Fresh', vi: 'Tươi' },
              ja: '{新|あたら}しいです'
            },
            {
              id: 'b',
              label: { en: 'Old', vi: 'Cũ, để lâu' },
              ja: '{古|ふる}いです'
            },
            {
              id: 'c',
              label: { en: 'Not tasty', vi: 'Không ngon' },
              ja: 'おいしくないです'
            },
            {
              id: 'd',
              label: { en: 'Cold to the touch', vi: 'Lạnh' },
              ja: '{冷|つめ}たいです'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Are the vegetables good too?', vi: 'Rau cũng ngon chứ?' },
          ja: '{野|や}{菜|さい}も おいしいですか。',

          choices: [
            { id: 'a', label: { en: 'Yes, delicious', vi: 'Có, ngon' }, ja: 'はい、おいしいです' },
            {
              id: 'b',
              label: { en: 'No, not tasty', vi: 'Không, không ngon' },
              ja: 'いいえ、おいしくないです'
            },
            {
              id: 'c',
              label: { en: 'No, not much', vi: 'Không, không ngon lắm' },
              ja: 'いいえ、あまり おいしくないです'
            },
            {
              id: 'd',
              label: { en: 'They are expensive', vi: 'Rau đắt' },
              ja: '{野|や}{菜|さい}は {高|たか}いです'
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
      title: { en: 'More colors', vi: 'Thêm màu sắc' },
      intro: {
        en: 'Extra color words. A color that ends in い is an adjective and goes straight before a noun: しろい はな. The others are nouns and take の: みどりの シャツ.',
        vi: 'Thêm các từ chỉ màu sắc. Màu kết thúc bằng い là tính từ, đứng ngay trước danh từ: しろい はな. Các màu còn lại là danh từ, nối bằng の: みどりの シャツ.'
      },
      items: [
        {
          word: '{黄|き}{色|いろ}',
          partOfSpeech: 'noun',
          meaning: { en: 'yellow (noun)', vi: 'vàng (danh từ)' }
        },
        {
          word: '{黄|き}{色|いろ}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'yellow (adj)', vi: 'vàng (tính từ)' }
        },
        {
          word: '{茶|ちゃ}{色|いろ}',
          partOfSpeech: 'noun',
          meaning: { en: 'brown (noun)', vi: 'nâu (danh từ)' }
        },
        {
          word: '{茶|ちゃ}{色|いろ}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'brown (adj)', vi: 'nâu (tính từ)' }
        },
        {
          word: 'ピンク',
          partOfSpeech: 'noun',
          meaning: { en: 'pink (color)', vi: 'pink - màu hồng' }
        },
        {
          word: 'オレンジ',
          partOfSpeech: 'noun',
          meaning: { en: 'orange (color)', vi: 'orange - màu da cam' }
        },
        {
          word: '{緑|みどり}',
          partOfSpeech: 'noun',
          meaning: { en: 'green', vi: 'xanh lá cây' }
        },
        {
          word: 'グレー',
          partOfSpeech: 'noun',
          meaning: { en: 'gray', vi: 'gray - màu xám' }
        },
        {
          word: '{紫|むらさき}',
          partOfSpeech: 'noun',
          meaning: { en: 'purple', vi: 'màu tím' }
        },
        {
          word: 'ベージュ',
          partOfSpeech: 'noun',
          meaning: { en: 'beige', vi: 'màu be' }
        },
        {
          word: '{白|しろ}',
          partOfSpeech: 'noun',
          meaning: { en: 'white (noun)', vi: 'trắng (danh từ)' }
        },
        {
          word: '{黒|くろ}',
          partOfSpeech: 'noun',
          meaning: { en: 'black (noun)', vi: 'đen (danh từ)' }
        },
        {
          word: '{赤|あか}',
          partOfSpeech: 'noun',
          meaning: { en: 'red (noun)', vi: 'đỏ (danh từ)' }
        },
        {
          word: '{青|あお}',
          partOfSpeech: 'noun',
          meaning: { en: 'blue (noun)', vi: 'xanh da trời (danh từ)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Tastes', vi: 'Vị' },
      intro: { en: 'All of these are い-adjectives.', vi: 'Các từ này đều là tính từ い.' },
      items: [
        {
          word: '{甘|あま}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'sweet', vi: 'ngọt' }
        },
        {
          word: '{辛|から}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'spicy, hot', vi: 'cay' }
        },
        {
          word: '{苦|にが}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'bitter', vi: 'đắng' }
        },
        {
          word: '{塩|しお}{辛|から}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'salty', vi: 'mặn' }
        },
        {
          word: 'すっぱい',
          partOfSpeech: 'adjective',
          meaning: { en: 'sour', vi: 'chua' }
        },
        {
          word: '{濃|こ}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'strong, thick (flavor)', vi: 'đậm (vị)' }
        },
        {
          word: '{薄|うす}い',
          partOfSpeech: 'adjective',
          meaning: { en: 'weak, thin (flavor)', vi: 'nhạt (vị)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Four seasons in Japan', vi: 'Bốn mùa ở Nhật' },
      intro: {
        en: 'Japan has four distinct seasons (しき).',
        vi: 'Nhật Bản có bốn mùa rõ rệt (しき).'
      },
      items: [
        {
          word: '{春|はる}',
          partOfSpeech: 'noun',
          meaning: { en: 'spring (Mar-May)', vi: 'mùa xuân (tháng 3-5)' }
        },
        {
          word: '{夏|なつ}',
          partOfSpeech: 'noun',
          meaning: { en: 'summer (Jun-Aug)', vi: 'mùa hè (tháng 6-8)' }
        },
        {
          word: '{秋|あき}',
          partOfSpeech: 'noun',
          meaning: { en: 'autumn (Sep-Nov)', vi: 'mùa thu (tháng 9-11)' }
        },
        {
          word: '{冬|ふゆ}',
          partOfSpeech: 'noun',
          meaning: { en: 'winter (Dec-Feb)', vi: 'mùa đông (tháng 12-2)' }
        }
      ],
      notes: [
        {
          en: 'August is usually the hottest month; January and February the coldest, though averages vary by region.',
          vi: 'Tháng 8 thường nóng nhất, tháng 1 và 2 lạnh nhất, nhưng nhiệt độ trung bình khác nhau theo vùng.'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'シャンハイ',
          partOfSpeech: 'noun',
          meaning: { en: 'Shanghai', vi: 'Shanghai - Thượng Hải' }
        },
        {
          word: '{金|きん}{閣|かく}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Kinkaku-ji (Golden Pavilion)', vi: 'Chùa Kinkaku (Chùa Vàng)' }
        },
        {
          word: '{奈|な}{良|ら}{公|こう}{園|えん}',
          partOfSpeech: 'noun',
          meaning: { en: 'Nara Park', vi: 'Công viên Nara' }
        },
        {
          word: '{富|ふ}{士|じ}{山|さん}',
          partOfSpeech: 'noun',
          meaning: { en: 'Mt. Fuji', vi: 'Núi Phú Sĩ' }
        }
      ]
    }
  ]
};
