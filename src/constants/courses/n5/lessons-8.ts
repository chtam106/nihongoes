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
      kana: 'ハンサム [な]',
      partOfSpeech: 'adjective',
      romaji: 'hansamu [na]',
      meaning: { en: 'handsome', vi: 'đẹp trai' }
    },
    {
      kana: 'きれい [な]',
      partOfSpeech: 'adjective',
      romaji: 'kirei [na]',
      meaning: { en: 'beautiful, clean', vi: 'đẹp, sạch' }
    },
    {
      kana: 'しずか [な]',
      partOfSpeech: 'adjective',
      kanji: '静か [な]',
      romaji: 'shizuka [na]',
      meaning: { en: 'quiet', vi: 'yên tĩnh' },
      ruby: [{ base: '静', reading: 'しず' }]
    },
    {
      kana: 'にぎやか [な]',
      partOfSpeech: 'adjective',
      romaji: 'nigiyaka [na]',
      meaning: { en: 'lively, bustling', vi: 'náo nhiệt' }
    },
    {
      kana: 'ゆうめい [な]',
      partOfSpeech: 'adjective',
      kanji: '有名 [な]',
      romaji: 'yūmei [na]',
      meaning: { en: 'famous', vi: 'nổi tiếng' },
      ruby: [
        { base: '有', reading: 'ゆう' },
        { base: '名', reading: 'めい' }
      ]
    },
    {
      kana: 'しんせつ [な]',
      partOfSpeech: 'adjective',
      kanji: '親切 [な]',
      romaji: 'shinsetsu [na]',
      meaning: {
        en: 'kind, helpful (not used for your own family)',
        vi: 'tốt bụng, chu đáo (không dùng cho người trong gia đình mình)'
      },
      ruby: [
        { base: '親', reading: 'しん' },
        { base: '切', reading: 'せつ' }
      ]
    },
    {
      kana: 'げんき [な]',
      partOfSpeech: 'adjective',
      kanji: '元気 [な]',
      romaji: 'genki [na]',
      meaning: { en: 'healthy, energetic', vi: 'khỏe, khỏe khoắn' },
      ruby: [
        { base: '元', reading: 'げん' },
        { base: '気', reading: 'き' }
      ]
    },
    {
      kana: 'ひま [な]',
      partOfSpeech: 'adjective',
      kanji: '暇 [な]',
      romaji: 'hima [na]',
      meaning: { en: 'free, not busy', vi: 'rảnh rỗi' },
      ruby: [{ base: '暇', reading: 'ひま' }]
    },
    {
      kana: 'べんり [な]',
      partOfSpeech: 'adjective',
      kanji: '便利 [な]',
      romaji: 'benri [na]',
      meaning: { en: 'convenient', vi: 'tiện lợi' },
      ruby: [
        { base: '便', reading: 'べん' },
        { base: '利', reading: 'り' }
      ]
    },
    {
      kana: 'すてき [な]',
      partOfSpeech: 'adjective',
      romaji: 'suteki [na]',
      meaning: { en: 'lovely, nice', vi: 'đẹp, hay' }
    },
    {
      kana: 'おおきい',
      partOfSpeech: 'adjective',
      kanji: '大きい',
      romaji: 'ōkii',
      meaning: { en: 'big, large', vi: 'to, lớn' },
      ruby: [{ base: '大', reading: 'おお' }]
    },
    {
      kana: 'ちいさい',
      partOfSpeech: 'adjective',
      kanji: '小さい',
      romaji: 'chiisai',
      meaning: { en: 'small', vi: 'nhỏ, bé' },
      ruby: [{ base: '小', reading: 'ちい' }]
    },
    {
      kana: 'あたらしい',
      partOfSpeech: 'adjective',
      kanji: '新しい',
      romaji: 'atarashii',
      meaning: { en: 'new', vi: 'mới' },
      ruby: [{ base: '新', reading: 'あたら' }]
    },
    {
      kana: 'ふるい',
      partOfSpeech: 'adjective',
      kanji: '古い',
      romaji: 'furui',
      meaning: {
        en: 'old (not used for a person\u0027s age)',
        vi: 'cũ (đồ vật, nhà cửa)'
      },
      ruby: [{ base: '古', reading: 'ふる' }]
    },
    {
      kana: 'いい',
      partOfSpeech: 'adjective',
      kanji: '良い',
      romaji: 'ii',
      meaning: { en: 'good (also read よい)', vi: 'tốt (cũng đọc よい)' },
      ruby: [{ base: '良', reading: 'い' }]
    },
    {
      kana: 'わるい',
      partOfSpeech: 'adjective',
      kanji: '悪い',
      romaji: 'warui',
      meaning: { en: 'bad', vi: 'xấu, tệ' },
      ruby: [{ base: '悪', reading: 'わる' }]
    },
    {
      kana: 'あつい',
      partOfSpeech: 'adjective',
      kanji: '暑い',
      romaji: 'atsui',
      meaning: { en: 'hot (weather or temperature)', vi: 'nóng (thời tiết hoặc nhiệt độ)' },
      ruby: [{ base: '暑', reading: 'あつ' }]
    },
    {
      kana: 'さむい',
      partOfSpeech: 'adjective',
      kanji: '寒い',
      romaji: 'samui',
      meaning: { en: 'cold (weather)', vi: 'lạnh, rét (dùng cho thời tiết)' },
      ruby: [{ base: '寒', reading: 'さむ' }]
    },
    {
      kana: 'つめたい',
      partOfSpeech: 'adjective',
      kanji: '冷たい',
      romaji: 'tsumetai',
      meaning: { en: 'cold (to the touch)', vi: 'lạnh, buốt (dùng cho cảm giác)' },
      ruby: [{ base: '冷', reading: 'つめ' }]
    },
    {
      kana: 'むずかしい',
      partOfSpeech: 'adjective',
      kanji: '難しい',
      romaji: 'muzukashii',
      meaning: { en: 'difficult', vi: 'khó' },
      ruby: [{ base: '難', reading: 'むずか' }]
    },
    {
      kana: 'やさしい',
      partOfSpeech: 'adjective',
      kanji: '易しい',
      romaji: 'yasashii',
      meaning: { en: 'easy', vi: 'dễ' },
      ruby: [{ base: '易', reading: 'やさ' }]
    },
    {
      kana: 'たかい',
      partOfSpeech: 'adjective',
      kanji: '高い',
      romaji: 'takai',
      meaning: { en: 'high, expensive', vi: 'cao, đắt' },
      ruby: [{ base: '高', reading: 'たか' }]
    },
    {
      kana: 'やすい',
      partOfSpeech: 'adjective',
      kanji: '安い',
      romaji: 'yasui',
      meaning: { en: 'cheap, inexpensive', vi: 'rẻ' },
      ruby: [{ base: '安', reading: 'やす' }]
    },
    {
      kana: 'ひくい',
      partOfSpeech: 'adjective',
      kanji: '低い',
      romaji: 'hikui',
      meaning: { en: 'low', vi: 'thấp' },
      ruby: [{ base: '低', reading: 'ひく' }]
    },
    {
      kana: 'おもしろい',
      partOfSpeech: 'adjective',
      romaji: 'omoshiroi',
      meaning: { en: 'interesting', vi: 'thú vị, hay' }
    },
    {
      kana: 'おいしい',
      partOfSpeech: 'adjective',
      romaji: 'oishii',
      meaning: { en: 'delicious', vi: 'ngon' }
    },
    {
      kana: 'いそがしい',
      partOfSpeech: 'adjective',
      kanji: '忙しい',
      romaji: 'isogashii',
      meaning: { en: 'busy, having a lot to do', vi: 'bận rộn, có nhiều việc phải làm' },
      ruby: [{ base: '忙', reading: 'いそが' }]
    },
    {
      kana: 'たのしい',
      partOfSpeech: 'adjective',
      kanji: '楽しい',
      romaji: 'tanoshii',
      meaning: { en: 'fun, enjoyable', vi: 'vui' },
      ruby: [{ base: '楽', reading: 'たの' }]
    },
    {
      kana: 'しろい',
      partOfSpeech: 'adjective',
      kanji: '白い',
      romaji: 'shiroi',
      meaning: { en: 'white', vi: 'trắng' },
      ruby: [{ base: '白', reading: 'しろ' }]
    },
    {
      kana: 'くろい',
      partOfSpeech: 'adjective',
      kanji: '黒い',
      romaji: 'kuroi',
      meaning: { en: 'black', vi: 'đen' },
      ruby: [{ base: '黒', reading: 'くろ' }]
    },
    {
      kana: 'あかい',
      partOfSpeech: 'adjective',
      kanji: '赤い',
      romaji: 'akai',
      meaning: { en: 'red', vi: 'đỏ' },
      ruby: [{ base: '赤', reading: 'あか' }]
    },
    {
      kana: 'あおい',
      partOfSpeech: 'adjective',
      kanji: '青い',
      romaji: 'aoi',
      meaning: { en: 'blue', vi: 'xanh da trời' },
      ruby: [{ base: '青', reading: 'あお' }]
    },
    {
      kana: 'さくら',
      partOfSpeech: 'noun',
      kanji: '桜',
      romaji: 'sakura',
      meaning: { en: 'cherry blossom, cherry tree', vi: 'anh đào (hoa, cây)' },
      ruby: [{ base: '桜', reading: 'さくら' }]
    },
    {
      kana: 'やま',
      partOfSpeech: 'noun',
      kanji: '山',
      romaji: 'yama',
      meaning: { en: 'mountain', vi: 'núi' },
      ruby: [{ base: '山', reading: 'やま' }]
    },
    {
      kana: 'まち',
      partOfSpeech: 'noun',
      kanji: '町',
      romaji: 'machi',
      meaning: { en: 'town, city', vi: 'thị trấn, thị xã, thành phố' },
      ruby: [{ base: '町', reading: 'まち' }]
    },
    {
      kana: 'たべもの',
      partOfSpeech: 'noun',
      kanji: '食べ物',
      romaji: 'tabemono',
      meaning: { en: 'food', vi: 'đồ ăn' },
      ruby: [
        { base: '食', reading: 'た' },
        { base: '物', reading: 'もの' }
      ]
    },
    {
      kana: 'ところ',
      partOfSpeech: 'noun',
      kanji: '所',
      romaji: 'tokoro',
      meaning: { en: 'place', vi: 'nơi, chỗ' },
      ruby: [{ base: '所', reading: 'ところ' }]
    },
    {
      kana: 'りょう',
      partOfSpeech: 'noun',
      kanji: '寮',
      romaji: 'ryō',
      meaning: { en: 'dormitory', vi: 'kí túc xá' },
      ruby: [{ base: '寮', reading: 'りょう' }]
    },
    {
      kana: 'レストラン',
      partOfSpeech: 'noun',
      romaji: 'resutoran',
      meaning: { en: 'restaurant', vi: 'restaurant - nhà hàng' }
    },
    {
      kana: 'せいかつ',
      partOfSpeech: 'noun',
      kanji: '生活',
      romaji: 'seikatsu',
      meaning: { en: 'life, daily living', vi: 'cuộc sống, sinh hoạt' },
      ruby: [
        { base: '生', reading: 'せい' },
        { base: '活', reading: 'かつ' }
      ]
    },
    {
      kana: 'おしごと',
      partOfSpeech: 'noun',
      kanji: 'お仕事',
      romaji: 'oshigoto',
      meaning: {
        en: 'work, job (～を します: to work)',
        vi: 'việc, công việc (～を します: làm việc)'
      },
      ruby: [
        { base: '仕', reading: 'し' },
        { base: '事', reading: 'ごと' }
      ]
    },
    {
      kana: 'どう',
      partOfSpeech: 'adverb',
      romaji: 'dō',
      meaning: { en: 'how', vi: 'thế nào' }
    },
    {
      kana: 'どんな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { vi: 'adverb' },
      romaji: 'donna',
      meaning: { en: 'what kind of', vi: '~ như thế nào' }
    },
    {
      kana: 'とても',
      partOfSpeech: 'adverb',
      romaji: 'totemo',
      meaning: { en: 'very', vi: 'rất, lắm' }
    },
    {
      kana: 'あまり',
      partOfSpeech: 'adverb',
      romaji: 'amari',
      meaning: { en: 'not very (with a negative)', vi: 'không ~ lắm (dùng với thể phủ định)' }
    },
    {
      kana: 'そして',
      partOfSpeech: 'conjunction',
      romaji: 'soshite',
      meaning: { en: 'and, and also (linking two sentences)', vi: 'và, thêm nữa (nối hai câu)' }
    }
  ],
  phrases: [
    {
      kana: 'おげんきですか。',
      partOfSpeech: 'expression',
      kanji: 'お元気ですか。',
      romaji: 'o-genki desu ka.',
      meaning: { en: 'How are you?', vi: 'Anh/Chị có khỏe không?' },
      ruby: [
        { base: '元', reading: 'げん' },
        { base: '気', reading: 'き' }
      ]
    },
    {
      kana: 'そうですね。',
      partOfSpeech: 'expression',
      romaji: 'sō desu ne.',
      meaning: {
        en: 'Let me see... / Well... (while thinking of an answer)',
        vi: 'Thế à. / Để tôi xem. (khi suy nghĩ câu trả lời)'
      }
    },
    {
      kana: 'もう いっぱい いかがですか。',
      partOfSpeech: 'expression',
      kanji: 'もう 一杯 いかがですか。',
      romaji: 'mō ippai ikaga desu ka.',
      meaning: {
        en: 'Would you like another cup/glass?',
        vi: 'Anh/Chị dùng thêm một chén/ly nữa nhé?'
      },
      ruby: [
        { base: '一', reading: 'いっ' },
        { base: '杯', reading: 'ぱい' }
      ]
    },
    {
      kana: 'けっこうです。',
      partOfSpeech: 'expression',
      romaji: 'kekkō desu.',
      meaning: { en: 'No thank you, I am fine.', vi: 'Không, đủ rồi ạ.' }
    },
    {
      kana: 'もう ～ですね。',
      partOfSpeech: 'expression',
      romaji: 'mō ~ desu ne.',
      meaning: {
        en: 'It is already ~, is it not?',
        vi: 'Đã ~ rồi nhỉ. / Đã ~ rồi, đúng không?'
      }
    },
    {
      kana: 'そろそろ しつれいします。',
      partOfSpeech: 'expression',
      kanji: 'そろそろ 失礼します。',
      romaji: 'sorosoro shitsurei shimasu.',
      meaning: {
        en: 'I must be going now.',
        vi: 'Sắp đến lúc tôi phải xin phép rồi. / Đã đến lúc tôi phải về.'
      },
      ruby: [
        { base: '失', reading: 'しつ' },
        { base: '礼', reading: 'れい' }
      ]
    },
    {
      kana: 'いいえ。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      romaji: 'iie.',
      meaning: {
        en: 'Not at all. / You are welcome. (reply to thanks)',
        vi: 'Không có gì. / Không sao cả.'
      }
    },
    {
      kana: 'また いらっしゃって ください。',
      partOfSpeech: 'expression',
      romaji: 'mata irasshatte kudasai.',
      meaning: { en: 'Please come again.', vi: 'Lần sau anh/chị lại đến chơi nhé.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson8-life-in-japan',
      title: { en: 'Life in Japan', vi: 'Cuộc sống ở Nhật' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          jp: 'トムさん、日本の 生活は どうですか。',
          romaji: 'Tomu-san, Nihon no seikatsu wa dō desu ka.',
          meaning: {
            en: 'Tom, how is life in Japan?',
            vi: 'Tom, cuộc sống ở Nhật thế nào?'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '生', reading: 'せい' },
            { base: '活', reading: 'かつ' }
          ]
        },
        {
          speakerId: 'tom',
          jp: 'とても 楽しいです。',
          romaji: 'Totemo tanoshii desu.',
          meaning: { en: 'It is very fun.', vi: 'Rất vui.' },
          ruby: [{ base: '楽', reading: 'たの' }]
        },
        {
          speakerId: 'yuki',
          jp: 'お仕事は どうですか。',
          romaji: 'O-shigoto wa dō desu ka.',
          meaning: { en: 'How is work?', vi: 'Công việc thế nào?' },
          ruby: [
            { base: '仕', reading: 'し' },
            { base: '事', reading: 'ごと' }
          ]
        },
        {
          speakerId: 'tom',
          jp: 'そうですね。忙しいですが、おもしろいです。',
          romaji: 'Sō desu ne. Isogashii desu ga, omoshiroi desu.',
          meaning: {
            en: 'Well... It is busy, but interesting.',
            vi: 'À, vâng. Bận rộn nhưng thú vị.'
          },
          ruby: [{ base: '忙', reading: 'いそが' }]
        }
      ]
    },
    {
      id: 'conv-lesson8-coffee',
      title: { en: 'Offering coffee', vi: 'Mời cà phê' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          jp: 'コーヒー、もう 一杯 いかがですか。',
          romaji: 'Kōhī, mō ippai ikaga desu ka.',
          meaning: {
            en: 'Would you like another cup of coffee?',
            vi: 'Bạn dùng thêm một ly cà phê nữa nhé?'
          },
          ruby: [
            { base: '一', reading: 'いっ' },
            { base: '杯', reading: 'ぱい' }
          ]
        },
        {
          speakerId: 'alex',
          jp: 'いいえ、けっこうです。',
          romaji: 'Iie, kekkō desu.',
          meaning: { en: 'No thank you, I am fine.', vi: 'Không, đủ rồi ạ.' }
        },
        {
          speakerId: 'mai',
          jp: 'そうですか。',
          romaji: 'Sō desu ka.',
          meaning: { en: 'I see.', vi: 'Thế à.' }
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
          jp: 'もう 6時ですね。',
          romaji: 'Mō roku-ji desu ne.',
          meaning: { en: 'It is already 6 o\u0027clock, is it not?', vi: 'Đã 6 giờ rồi nhỉ.' },
          ruby: [{ base: '時', reading: 'じ' }]
        },
        {
          speakerId: 'ken',
          jp: 'そろそろ 失礼します。',
          romaji: 'Sorosoro shitsurei shimasu.',
          meaning: { en: 'I must be going now.', vi: 'Sắp đến lúc tôi phải về.' },
          ruby: [
            { base: '失', reading: 'しつ' },
            { base: '礼', reading: 'れい' }
          ]
        },
        {
          speakerId: 'yuki',
          jp: 'そうですか。',
          romaji: 'Sō desu ka.',
          meaning: { en: 'I see.', vi: 'Thế à.' }
        },
        {
          speakerId: 'lin',
          jp: '今日は ありがとう ございました。',
          romaji: 'Kyō wa arigatō gozaimashita.',
          meaning: { en: 'Thank you for today.', vi: 'Hôm nay cảm ơn anh/chị.' },
          ruby: [
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' }
          ]
        },
        {
          speakerId: 'yuki',
          jp: 'いいえ。また いらっしゃって ください。',
          romaji: 'Iie. Mata irasshatte kudasai.',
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
          jp: 'この 町は 静かです。',
          romaji: 'Kono machi wa shizuka desu.',
          meaning: { en: 'This town is quiet.', vi: 'Thị trấn này yên tĩnh.' },
          ruby: [
            { base: '町', reading: 'まち' },
            { base: '静', reading: 'しず' }
          ]
        },
        {
          jp: '富士山は 高いです。',
          romaji: 'Fujisan wa takai desu.',
          meaning: { en: 'Mount Fuji is high.', vi: 'Núi Phú Sĩ cao.' },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' },
            { base: '高', reading: 'たか' }
          ]
        },
        {
          jp: 'きょうは 寒くないです。',
          romaji: 'Kyō wa samukunai desu.',
          meaning: { en: "It isn't cold today.", vi: 'Hôm nay trời không lạnh.' },
          ruby: [{ base: '寒', reading: 'さむ' }]
        },
        {
          jp: 'あの 店は 有名じゃ ありません。',
          romaji: 'Ano mise wa yūmei ja arimasen.',
          meaning: { en: "That shop isn't famous.", vi: 'Cửa hàng kia không nổi tiếng.' },
          ruby: [
            { base: '店', reading: 'みせ' },
            { base: '有', reading: 'ゆう' },
            { base: '名', reading: 'めい' }
          ]
        },
        {
          jp: 'その 映画は おもしろいですか。',
          romaji: 'Sono eiga wa omoshiroi desu ka.',
          meaning: { en: 'Is that film interesting?', vi: 'Bộ phim đó có hay không?' },
          ruby: [
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' }
          ]
        },
        {
          jp: 'いいえ、あまり おもしろくないです。',
          romaji: 'Iie, amari omoshirokunai desu.',
          meaning: {
            en: 'No, not very. (answer to "Is that film interesting?")',
            vi: 'Không, không hay lắm. (trả lời câu "Bộ phim đó có hay không?")'
          }
        }
      ],
      highlights: ['は', 'です', 'か', 'じゃ', 'ありません', 'くない'],
      title: { en: 'Adjectives as predicates', vi: 'Tính từ làm vị ngữ' },
      explanation: {
        en: 'い-adjectives keep い before です; na-adjectives drop な before です. Negative: na-adj + じゃ(では) ありません; i-adj changes い to くないです (いい → よくないです).',
        vi: 'Tính từ い giữ い trước です, tính từ な bỏ な trước です. Phủ định: な + じゃ(では) ありません, い đổi い thành くないです (いい → よくないです).'
      },
      examples: [
        {
          jp: '富士山は 高いです。',
          romaji: 'Fujisan wa takai desu.',
          meaning: { en: 'Mt. Fuji is high.', vi: 'Núi Phú Sĩ cao.' },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' },
            { base: '高', reading: 'たか' }
          ]
        },
        {
          jp: 'ワット先生は 親切です。',
          romaji: 'Watto-sensei wa shinsetsu desu.',
          meaning: { en: 'Mr. Watt is kind.', vi: 'Thầy Watt tốt bụng.' },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '親', reading: 'しん' },
            { base: '切', reading: 'せつ' }
          ]
        },
        {
          jp: 'あそこは 静かじゃ ありません。',
          romaji: 'Asoko wa shizuka ja arimasen.',
          meaning: { en: 'Over there is not quiet.', vi: 'Chỗ kia không yên tĩnh.' },
          ruby: [{ base: '静', reading: 'しず' }]
        },
        {
          jp: 'この 本は おもしろくないです。',
          romaji: 'Kono hon wa omoshirokunai desu.',
          meaning: { en: 'This book is not interesting.', vi: 'Quyển sách này không hay.' },
          ruby: [{ base: '本', reading: 'ほん' }]
        }
      ],
      answers: {
        explanation: {
          en: 'Add か to ask. Answer with the adjective itself: はい、～です or いいえ、～じゃ ありません / ～くないです, not そうです.',
          vi: 'Thêm か để hỏi. Trả lời bằng chính tính từ: はい、～です hoặc いいえ、～じゃ ありません / ～くないです, không dùng そうです.'
        },
        examples: [
          {
            jp: '大阪は にぎやかですか。',
            romaji: 'Ōsaka wa nigiyaka desu ka.',
            meaning: { en: 'Is Osaka lively?', vi: 'Osaka có náo nhiệt không?' },
            ruby: [
              { base: '大', reading: 'おお' },
              { base: '阪', reading: 'さか' }
            ],
            dialogueGroup: 'qa-8-1-1'
          },
          {
            jp: 'はい、にぎやかです。',
            romaji: 'Hai, nigiyaka desu.',
            meaning: { en: 'Yes, it is lively.', vi: 'Có, náo nhiệt lắm.' },
            dialogueGroup: 'qa-8-1-1'
          },
          {
            jp: '奈良公園は 静かですか。',
            romaji: 'Nara-kōen wa shizuka desu ka.',
            meaning: { en: 'Is Nara Park quiet?', vi: 'Công viên Nara có yên tĩnh không?' },
            ruby: [
              { base: '奈', reading: 'な' },
              { base: '良', reading: 'ら' },
              { base: '公', reading: 'こう' },
              { base: '園', reading: 'えん' },
              { base: '静', reading: 'しず' }
            ],
            dialogueGroup: 'qa-8-1-2'
          },
          {
            jp: 'いいえ、静かじゃ ありません。',
            romaji: 'Iie, shizuka ja arimasen.',
            meaning: { en: 'No, it is not quiet.', vi: 'Không, không yên tĩnh.' },
            ruby: [{ base: '静', reading: 'しず' }],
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
          jp: '京都は 古い 町です。',
          romaji: 'Kyōto wa furui machi desu.',
          meaning: { en: 'Kyoto is an old city.', vi: 'Kyoto là một thành phố cổ.' },
          ruby: [
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '古', reading: 'ふる' },
            { base: '町', reading: 'まち' }
          ]
        },
        {
          jp: '富士山は 有名な 山です。',
          romaji: 'Fujisan wa yūmei na yama desu.',
          meaning: {
            en: 'Mount Fuji is a famous mountain.',
            vi: 'Núi Phú Sĩ là ngọn núi nổi tiếng.'
          },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' },
            { base: '有', reading: 'ゆう' },
            { base: '名', reading: 'めい' },
            { base: '山', reading: 'やま' }
          ]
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
          jp: '桜は きれいな 花です。',
          romaji: 'Sakura wa kirei na hana desu.',
          meaning: {
            en: 'Cherry blossoms are beautiful flowers.',
            vi: 'Hoa anh đào là loài hoa đẹp.'
          },
          ruby: [
            { base: '桜', reading: 'さくら' },
            { base: '花', reading: 'はな' }
          ]
        },
        {
          jp: '富士山は 高い 山です。',
          romaji: 'Fujisan wa takai yama desu.',
          meaning: { en: 'Mt. Fuji is a high mountain.', vi: 'Núi Phú Sĩ là núi cao.' },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' },
            { base: '高', reading: 'たか' },
            { base: '山', reading: 'やま' }
          ]
        },
        {
          jp: 'ワット先生は 親切な 先生です。',
          romaji: 'Watto-sensei wa shinsetsu na sensei desu.',
          meaning: { en: 'Mr. Watt is a kind teacher.', vi: 'Thầy Watt là thầy giáo tốt bụng.' },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '親', reading: 'しん' },
            { base: '切', reading: 'せつ' },
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' }
          ]
        }
      ]
    },
    {
      pattern: 'A が、 B',
      flashcardSentences: [
        {
          jp: 'この 部屋は 広いですが、暗いです。',
          romaji: 'Kono heya wa hiroi desu ga, kurai desu.',
          meaning: { en: 'This room is spacious, but dark.', vi: 'Phòng này rộng nhưng tối.' },
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '広', reading: 'ひろ' },
            { base: '暗', reading: 'くら' }
          ]
        }
      ],
      highlights: ['が'],
      title: { en: 'Contrast with が', vi: 'Tương phản với が' },
      explanation: {
        en: 'が links two clauses with opposite meanings. With the same subject, a positive first clause often pairs with a negative second, or the reverse.',
        vi: 'が nối hai mệnh đề có nghĩa đối lập. Hai vế thường cùng chủ ngữ, một vế khẳng định và một vế phủ định.'
      },
      examples: [
        {
          jp: '日本の 食べ物は おいしいですが、高いです。',
          romaji: 'Nihon no tabemono wa oishii desu ga, takai desu.',
          meaning: {
            en: 'Japanese food is delicious, but expensive.',
            vi: 'Món ăn Nhật ngon nhưng đắt.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '食', reading: 'た' },
            { base: '物', reading: 'もの' },
            { base: '高', reading: 'たか' }
          ]
        },
        {
          jp: '寮は 古いですが、便利です。',
          romaji: 'Ryō wa furui desu ga, benri desu.',
          meaning: {
            en: 'The dorm is old, but convenient.',
            vi: 'Kí túc xá cũ nhưng tiện lợi.'
          },
          ruby: [
            { base: '寮', reading: 'りょう' },
            { base: '古', reading: 'ふる' },
            { base: '便', reading: 'べん' },
            { base: '利', reading: 'り' }
          ]
        }
      ]
    },
    {
      pattern: 'とても / あまり',
      flashcardSentences: [
        {
          jp: 'この 本は あまり おもしろくないです。',
          romaji: 'Kono hon wa amari omoshirokunai desu.',
          meaning: {
            en: 'This book is not very interesting.',
            vi: 'Cuốn sách này không thú vị lắm.'
          },
          ruby: [{ base: '本', reading: 'ほん' }]
        },
        {
          jp: 'この 本は とても おもしろいです。',
          romaji: 'Kono hon wa totemo omoshiroi desu.',
          meaning: { en: 'This book is very interesting.', vi: 'Cuốn sách này rất thú vị.' },
          ruby: [{ base: '本', reading: 'ほん' }]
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
          jp: '北京は とても 寒いです。',
          romaji: 'Pekin wa totemo samui desu.',
          meaning: { en: 'Beijing is very cold.', vi: 'Bắc Kinh rất lạnh.' },
          ruby: [
            { base: '北', reading: 'ぺ' },
            { base: '京', reading: 'きん' },
            { base: '寒', reading: 'さむ' }
          ]
        },
        {
          jp: 'これは とても 有名な 映画です。',
          romaji: 'Kore wa totemo yūmei na eiga desu.',
          meaning: {
            en: 'This is a very famous film.',
            vi: 'Đây là bộ phim rất nổi tiếng.'
          },
          ruby: [
            { base: '有', reading: 'ゆう' },
            { base: '名', reading: 'めい' },
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' }
          ]
        },
        {
          jp: '上海は あまり 寒くないです。',
          romaji: 'Shanhai wa amari samukunai desu.',
          meaning: { en: 'Shanghai is not very cold.', vi: 'Thượng Hải không lạnh lắm.' },
          ruby: [
            { base: '上', reading: 'シャン' },
            { base: '海', reading: 'ハイ' },
            { base: '寒', reading: 'さむ' }
          ]
        },
        {
          jp: 'さくら大学は あまり 有名な 大学じゃ ありません。',
          romaji: 'Sakura daigaku wa amari yūmei na daigaku ja arimasen.',
          meaning: {
            en: 'Sakura University is not a very famous university.',
            vi: 'Trường Đại học Sakura không phải trường nổi tiếng lắm.'
          },
          ruby: [
            { base: '大', reading: 'だい' },
            { base: '学', reading: 'がく' },
            { base: '有', reading: 'ゆう' },
            { base: '名', reading: 'めい' },
            { base: '大', reading: 'だい' },
            { base: '学', reading: 'がく' }
          ]
        }
      ]
    },
    {
      pattern: 'N は どう ですか',
      flashcardSentences: [
        {
          jp: '新しい 仕事は どうですか。',
          romaji: 'Atarashii shigoto wa dō desu ka.',
          meaning: {
            en: 'How is your new job? (friendly, not very formal)',
            vi: 'Công việc mới thế nào? (hỏi thân thiện, không quá trang trọng)'
          },
          ruby: [
            { base: '新', reading: 'あたら' },
            { base: '仕', reading: 'し' },
            { base: '事', reading: 'ごと' }
          ]
        },
        {
          jp: 'とても 楽しいです。',
          romaji: 'Totemo tanoshii desu.',
          meaning: {
            en: 'It\'s a lot of fun. (answer to "How is your new job?")',
            vi: 'Rất vui. (trả lời câu "Công việc mới thế nào?")'
          },
          ruby: [{ base: '楽', reading: 'たの' }]
        }
      ],
      highlights: ['どう', 'です', 'か'],
      title: { en: 'Asking how something is (どう)', vi: 'Hỏi thế nào (どう)' },
      explanation: {
        en: 'どう asks for an impression or opinion about something you experienced, a place you visited, or a person you met.',
        vi: 'どう hỏi cảm nhận hoặc ý kiến về điều đã trải nghiệm, nơi đã đến, hoặc người đã gặp.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with an adjective or a short sentence. そうですね can buy thinking time before you answer.',
          vi: 'Trả lời bằng tính từ hoặc câu ngắn. そうですね có thể dùng để suy nghĩ trước khi trả lời.'
        },
        examples: [
          {
            jp: 'お仕事は どうですか。',
            romaji: 'O-shigoto wa dō desu ka.',
            meaning: { en: 'How is work?', vi: 'Công việc thế nào?' },
            ruby: [
              { base: '仕', reading: 'し' },
              { base: '事', reading: 'ごと' }
            ],
            dialogueGroup: 'qa-8-5-1'
          },
          {
            jp: 'そうですね。忙しいですが、おもしろいです。',
            romaji: 'Sō desu ne. Isogashii desu ga, omoshiroi desu.',
            meaning: { en: 'Well... Busy, but interesting.', vi: 'À, vâng. Bận rộn nhưng thú vị.' },
            ruby: [{ base: '忙', reading: 'いそが' }],
            dialogueGroup: 'qa-8-5-1'
          },
          {
            jp: '日本の 生活は どうですか。',
            romaji: 'Nihon no seikatsu wa dō desu ka.',
            meaning: { en: 'How is life in Japan?', vi: 'Cuộc sống ở Nhật thế nào?' },
            ruby: [
              { base: '日', reading: 'に' },
              { base: '本', reading: 'ほん' },
              { base: '生', reading: 'せい' },
              { base: '活', reading: 'かつ' }
            ],
            dialogueGroup: 'qa-8-5-2'
          },
          {
            jp: '……楽しいです。',
            romaji: '......Tanoshii desu.',
            meaning: { en: '...It is fun.', vi: '...Vui ạ.' },
            ruby: [{ base: '楽', reading: 'たの' }],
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
          jp: '東京は どんな 町ですか。',
          romaji: 'Tōkyō wa donna machi desu ka.',
          meaning: { en: 'What kind of city is Tokyo?', vi: 'Tokyo là thành phố như thế nào?' },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' },
            { base: '町', reading: 'まち' }
          ]
        },
        {
          jp: 'にぎやかな 町です。',
          romaji: 'Nigiyaka na machi desu.',
          meaning: {
            en: 'It\'s a lively city. (answer to "What kind of city is Tokyo?")',
            vi: 'Là một thành phố náo nhiệt. (trả lời câu "Tokyo là thành phố như thế nào?")'
          },
          ruby: [{ base: '町', reading: 'まち' }]
        }
      ],
      highlights: ['どんな', 'は', 'です', 'か'],
      title: { en: 'What kind of (どんな)', vi: 'Như thế nào (どんな)' },
      explanation: {
        en: 'どんな asks what kind of person, place, or thing something is. It modifies the noun that follows.',
        vi: 'どんな hỏi người, nơi chốn hoặc vật thể thuộc loại nào. Nó bổ nghĩa cho danh từ đứng sau.'
      },
      examples: [],
      answers: {
        examples: [
          {
            jp: '奈良は どんな 町ですか。',
            romaji: 'Nara wa donna machi desu ka.',
            meaning: { en: 'What kind of town is Nara?', vi: 'Nara là thành phố như thế nào?' },
            ruby: [
              { base: '奈', reading: 'な' },
              { base: '良', reading: 'ら' },
              { base: '町', reading: 'まち' }
            ],
            dialogueGroup: 'qa-8-6-1'
          },
          {
            jp: '……古い 町です。',
            romaji: '......Furui machi desu.',
            meaning: { en: '...An old town.', vi: '...Là thành phố cổ.' },
            ruby: [
              { base: '古', reading: 'ふる' },
              { base: '町', reading: 'まち' }
            ],
            dialogueGroup: 'qa-8-6-1'
          },
          {
            jp: 'さくら大学は どんな 大学ですか。',
            romaji: 'Sakura daigaku wa donna daigaku desu ka.',
            meaning: {
              en: 'What kind of university is Sakura University?',
              vi: 'Trường Đại học Sakura là trường như thế nào?'
            },
            ruby: [
              { base: '大', reading: 'だい' },
              { base: '学', reading: 'がく' },
              { base: '大', reading: 'だい' },
              { base: '学', reading: 'がく' }
            ],
            dialogueGroup: 'qa-8-6-2'
          },
          {
            jp: '……きれいな 大学です。',
            romaji: '...Kirei na daigaku desu.',
            meaning: {
              en: '...It is a beautiful university.',
              vi: '...Là một trường đại học đẹp.'
            },
            ruby: [
              { base: '大', reading: 'だい' },
              { base: '学', reading: 'がく' }
            ],
            dialogueGroup: 'qa-8-6-2'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson8-sakura',
      title: { en: 'Cherry blossoms', vi: 'Hoa anh đào' },
      titleJp: '桜',
      titleRuby: [{ base: '桜', reading: 'さくら' }],
      lines: [
        {
          jp: '桜は きれいな 花です。',
          romaji: 'Sakura wa kirei na hana desu.',
          meaning: {
            en: 'Cherry blossoms are beautiful flowers.',
            vi: 'Hoa anh đào là loài hoa đẹp.'
          },
          ruby: [
            { base: '桜', reading: 'さくら' },
            { base: '花', reading: 'はな' }
          ]
        },
        {
          jp: '富士山は 高い 山です。',
          romaji: 'Fujisan wa takai yama desu.',
          meaning: { en: 'Mt. Fuji is a high mountain.', vi: 'Núi Phú Sĩ là núi cao.' },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' },
            { base: '高', reading: 'たか' },
            { base: '山', reading: 'やま' }
          ]
        },
        {
          jp: '奈良公園は 静かです。',
          romaji: 'Nara-kōen wa shizuka desu.',
          meaning: { en: 'Nara Park is quiet.', vi: 'Công viên Nara yên tĩnh.' },
          ruby: [
            { base: '奈', reading: 'な' },
            { base: '良', reading: 'ら' },
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '静', reading: 'しず' }
          ]
        },
        {
          jp: '金閣寺は とても 有名です。',
          romaji: 'Kinkaku-ji wa totemo yūmei desu.',
          meaning: { en: 'Kinkaku-ji is very famous.', vi: 'Chùa Kinkaku rất nổi tiếng.' },
          ruby: [
            { base: '金', reading: 'きん' },
            { base: '閣', reading: 'かく' },
            { base: '寺', reading: 'じ' },
            { base: '有', reading: 'ゆう' },
            { base: '名', reading: 'めい' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What are cherry blossoms like?', vi: 'Hoa anh đào như thế nào?' },
          jp: '桜は どんな 花ですか。',
          ruby: [
            { base: '桜', reading: 'さくら' },
            { base: '花', reading: 'はな' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Beautiful flowers', vi: 'Loài hoa đẹp' },
              jp: 'きれいな 花',
              ruby: [{ base: '花', reading: 'はな' }]
            },
            {
              id: 'b',
              label: { en: 'High mountains', vi: 'Núi cao' },
              jp: '高い 山',
              ruby: [
                { base: '高', reading: 'たか' },
                { base: '山', reading: 'やま' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Quiet parks', vi: 'Công viên yên tĩnh' },
              jp: '静かな 公園',
              ruby: [
                { base: '静', reading: 'しず' },
                { base: '公', reading: 'こう' },
                { base: '園', reading: 'えん' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Famous temples only', vi: 'Chỉ có chùa nổi tiếng' },
              jp: '有名な 寺だけ',
              ruby: [
                { base: '有', reading: 'ゆう' },
                { base: '名', reading: 'めい' },
                { base: '寺', reading: 'てら' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Which place is very famous?', vi: 'Nơi nào rất nổi tiếng?' },
          jp: 'とても 有名な ところは どこですか。',
          ruby: [
            { base: '有', reading: 'ゆう' },
            { base: '名', reading: 'めい' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Nara Park', vi: 'Công viên Nara' },
              jp: '奈良公園',
              ruby: [
                { base: '奈', reading: 'な' },
                { base: '良', reading: 'ら' },
                { base: '公', reading: 'こう' },
                { base: '園', reading: 'えん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Kinkaku-ji', vi: 'Chùa Kinkaku' },
              jp: '金閣寺',
              ruby: [
                { base: '金', reading: 'きん' },
                { base: '閣', reading: 'かく' },
                { base: '寺', reading: 'じ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'The dormitory', vi: 'Kí túc xá' },
              jp: '寮',
              ruby: [{ base: '寮', reading: 'りょう' }]
            },
            {
              id: 'd',
              label: { en: 'Shanghai', vi: 'Thượng Hải' },
              jp: '上海',
              ruby: [
                { base: '上', reading: 'シャン' },
                { base: '海', reading: 'ハイ' }
              ]
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: { en: 'Is Nara Park lively?', vi: 'Công viên Nara có náo nhiệt không?' },
          jp: '奈良公園は にぎやかですか。',
          ruby: [
            { base: '奈', reading: 'な' },
            { base: '良', reading: 'ら' },
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Yes, very lively', vi: 'Có, rất náo nhiệt' },
              jp: 'はい、とても にぎやかです'
            },
            {
              id: 'b',
              label: { en: 'No, it is quiet', vi: 'Không, yên tĩnh' },
              jp: 'いいえ、静かです',
              ruby: [{ base: '静', reading: 'しず' }]
            },
            {
              id: 'c',
              label: { en: 'It is expensive', vi: 'Đắt' },
              jp: '高いです',
              ruby: [{ base: '高', reading: 'たか' }]
            },
            {
              id: 'd',
              label: { en: 'It is new', vi: 'Mới' },
              jp: '新しいです',
              ruby: [{ base: '新', reading: 'あたら' }]
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-lesson8-dorm',
      title: { en: 'The dormitory', vi: 'Kí túc xá' },
      titleJp: '寮',
      titleRuby: [{ base: '寮', reading: 'りょう' }],
      lines: [
        {
          jp: '大学の 寮は 古いです。',
          romaji: 'Daigaku no ryō wa furui desu.',
          meaning: { en: 'The university dorm is old.', vi: 'Kí túc xá trường đại học cũ.' },
          ruby: [
            { base: '大', reading: 'だい' },
            { base: '学', reading: 'がく' },
            { base: '寮', reading: 'りょう' },
            { base: '古', reading: 'ふる' }
          ]
        },
        {
          jp: 'でも 便利です。',
          romaji: 'Demo benri desu.',
          meaning: { en: 'But it is convenient.', vi: 'Nhưng tiện lợi.' },
          ruby: [
            { base: '便', reading: 'べん' },
            { base: '利', reading: 'り' }
          ]
        },
        {
          jp: '部屋は 小さいですが、静かです。',
          romaji: 'Heya wa chiisai desu ga, shizuka desu.',
          meaning: {
            en: 'The room is small, but quiet.',
            vi: 'Phòng nhỏ nhưng yên tĩnh.'
          },
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '小', reading: 'ちい' },
            { base: '静', reading: 'しず' }
          ]
        },
        {
          jp: 'レストランは あまり 高くないです。',
          romaji: 'Resutoran wa amari takakunai desu.',
          meaning: {
            en: 'Restaurants are not very expensive.',
            vi: 'Nhà hàng không đắt lắm.'
          },
          ruby: [{ base: '高', reading: 'たか' }]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How is the dorm?', vi: 'Kí túc xá thế nào?' },
          jp: '寮は どうですか。',
          ruby: [{ base: '寮', reading: 'りょう' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Old but convenient', vi: 'Cũ nhưng tiện lợi' },
              jp: '古いですが、便利です',
              ruby: [
                { base: '古', reading: 'ふる' },
                { base: '便', reading: 'べん' },
                { base: '利', reading: 'り' }
              ]
            },
            {
              id: 'b',
              label: { en: 'New and expensive', vi: 'Mới và đắt' },
              jp: '新しくて、高いです',
              ruby: [
                { base: '新', reading: 'あたら' },
                { base: '高', reading: 'たか' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Big and lively', vi: 'Rộng và náo nhiệt' },
              jp: '大きくて、にぎやかです',
              ruby: [{ base: '大', reading: 'おお' }]
            },
            {
              id: 'd',
              label: { en: 'Quiet but far', vi: 'Yên tĩnh nhưng xa' },
              jp: '静かですが、遠いです',
              ruby: [
                { base: '静', reading: 'しず' },
                { base: '遠', reading: 'とお' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How is the room?', vi: 'Phòng thế nào?' },
          jp: '部屋は どうですか。',
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Big and noisy', vi: 'Rộng và ồn' },
              jp: '大きくて、うるさいです',
              ruby: [{ base: '大', reading: 'おお' }]
            },
            {
              id: 'b',
              label: { en: 'Small but quiet', vi: 'Nhỏ nhưng yên tĩnh' },
              jp: '小さいですが、静かです',
              ruby: [
                { base: '小', reading: 'ちい' },
                { base: '静', reading: 'しず' }
              ]
            },
            {
              id: 'c',
              label: { en: 'New and clean', vi: 'Mới và sạch' },
              jp: '新しくて、きれいです',
              ruby: [{ base: '新', reading: 'あたら' }]
            },
            {
              id: 'd',
              label: { en: 'Old and inconvenient', vi: 'Cũ và bất tiện' },
              jp: '古くて、不便です',
              ruby: [
                { base: '古', reading: 'ふる' },
                { base: '不', reading: 'ふ' },
                { base: '便', reading: 'べん' }
              ]
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-lesson8-food',
      title: { en: 'Japanese food', vi: 'Món ăn Nhật' },
      titleJp: '日本の 食べ物',
      titleRuby: [
        { base: '日', reading: 'に' },
        { base: '本', reading: 'ほん' },
        { base: '食', reading: 'た' },
        { base: '物', reading: 'もの' }
      ],
      lines: [
        {
          jp: '日本の 食べ物は おいしいです。',
          romaji: 'Nihon no tabemono wa oishii desu.',
          meaning: { en: 'Japanese food is delicious.', vi: 'Món ăn Nhật ngon.' },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '食', reading: 'た' },
            { base: '物', reading: 'もの' }
          ]
        },
        {
          jp: 'でも 高いです。',
          romaji: 'Demo takai desu.',
          meaning: { en: 'But it is expensive.', vi: 'Nhưng đắt.' },
          ruby: [{ base: '高', reading: 'たか' }]
        },
        {
          jp: '魚は 新しいです。',
          romaji: 'Sakana wa atarashii desu.',
          meaning: { en: 'The fish is fresh.', vi: 'Cá tươi.' },
          ruby: [
            { base: '魚', reading: 'さかな' },
            { base: '新', reading: 'あたら' }
          ]
        },
        {
          jp: '野菜も おいしいです。',
          romaji: 'Yasai mo oishii desu.',
          meaning: { en: 'The vegetables are good too.', vi: 'Rau cũng ngon.' },
          ruby: [
            { base: '野', reading: 'や' },
            { base: '菜', reading: 'さい' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the speaker say about Japanese food?',
            vi: 'Người nói nói gì về món ăn Nhật?'
          },
          jp: '日本の 食べ物は どうですか。',
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '食', reading: 'た' },
            { base: '物', reading: 'もの' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Delicious but expensive', vi: 'Ngon nhưng đắt' },
              jp: 'おいしいですが、高いです',
              ruby: [{ base: '高', reading: 'たか' }]
            },
            {
              id: 'b',
              label: { en: 'Cheap but not tasty', vi: 'Rẻ nhưng không ngon' },
              jp: '安いですが、おいしくないです',
              ruby: [{ base: '安', reading: 'やす' }]
            },
            {
              id: 'c',
              label: { en: 'Always cold', vi: 'Luôn lạnh' },
              jp: 'いつも 冷たいです',
              ruby: [{ base: '冷', reading: 'つめ' }]
            },
            {
              id: 'd',
              label: { en: 'Not famous', vi: 'Không nổi tiếng' },
              jp: '有名じゃ ありません',
              ruby: [
                { base: '有', reading: 'ゆう' },
                { base: '名', reading: 'めい' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How is the fish?', vi: 'Cá thế nào?' },
          jp: '魚は どうですか。',
          ruby: [{ base: '魚', reading: 'さかな' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Fresh (new)', vi: 'Tươi (mới)' },
              jp: '新しいです',
              ruby: [{ base: '新', reading: 'あたら' }]
            },
            {
              id: 'b',
              label: { en: 'Old', vi: 'Cũ' },
              jp: '古いです',
              ruby: [{ base: '古', reading: 'ふる' }]
            },
            {
              id: 'c',
              label: { en: 'Expensive only', vi: 'Chỉ đắt' },
              jp: '高いだけです',
              ruby: [{ base: '高', reading: 'たか' }]
            },
            {
              id: 'd',
              label: { en: 'Cold to the touch', vi: 'Lạnh buốt' },
              jp: '冷たいです',
              ruby: [{ base: '冷', reading: 'つめ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Are the vegetables good too?', vi: 'Rau cũng ngon không?' },
          jp: '野菜も おいしいですか。',
          ruby: [
            { base: '野', reading: 'や' },
            { base: '菜', reading: 'さい' }
          ],
          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Not mentioned', vi: 'Không nhắc' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            },
            {
              id: 'd',
              label: { en: 'They are expensive', vi: 'Rau đắt' },
              jp: '野菜は 高いです',
              ruby: [
                { base: '野', reading: 'や' },
                { base: '菜', reading: 'さい' },
                { base: '高', reading: 'たか' }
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
      title: { en: 'More colors', vi: 'Thêm màu sắc' },
      intro: {
        en: 'Extra color words from the textbook reference table. Some have noun and adjective forms.',
        vi: 'Thêm từ màu từ bảng tham khảo sách. Một số có cả dạng danh từ và tính từ.'
      },
      items: [
        {
          kana: 'きいろ',
          partOfSpeech: 'noun',
          kanji: '黄色',
          romaji: 'kiiro',
          meaning: { en: 'yellow (noun)', vi: 'vàng (danh từ)' },
          ruby: [
            { base: '黄', reading: 'き' },
            { base: '色', reading: 'いろ' }
          ]
        },
        {
          kana: 'きいろい',
          partOfSpeech: 'adjective',
          kanji: '黄色い',
          romaji: 'kiiroi',
          meaning: { en: 'yellow (adj)', vi: 'vàng (tính từ)' },
          ruby: [
            { base: '黄', reading: 'き' },
            { base: '色', reading: 'いろ' }
          ]
        },
        {
          kana: 'ちゃいろ',
          partOfSpeech: 'noun',
          kanji: '茶色',
          romaji: 'chairo',
          meaning: { en: 'brown (noun)', vi: 'nâu (danh từ)' },
          ruby: [
            { base: '茶', reading: 'ちゃ' },
            { base: '色', reading: 'いろ' }
          ]
        },
        {
          kana: 'ちゃいろい',
          partOfSpeech: 'adjective',
          kanji: '茶色い',
          romaji: 'chairoi',
          meaning: { en: 'brown (adj)', vi: 'nâu (tính từ)' },
          ruby: [
            { base: '茶', reading: 'ちゃ' },
            { base: '色', reading: 'いろ' }
          ]
        },
        {
          kana: 'ピンク',
          partOfSpeech: 'noun',
          romaji: 'pinku',
          meaning: { en: 'pink (color)', vi: 'pink - màu hồng' }
        },
        {
          kana: 'オレンジ',
          partOfSpeech: 'noun',
          romaji: 'orenji',
          meaning: { en: 'orange (color)', vi: 'orange - màu da cam' }
        },
        {
          kana: 'みどり',
          partOfSpeech: 'noun',
          kanji: '緑',
          romaji: 'midori',
          meaning: { en: 'green', vi: 'xanh lá cây' },
          ruby: [{ base: '緑', reading: 'みどり' }]
        },
        {
          kana: 'グレー',
          partOfSpeech: 'noun',
          romaji: 'gurē',
          meaning: { en: 'gray', vi: 'gray - màu xám' }
        },
        {
          kana: 'むらさき',
          partOfSpeech: 'noun',
          kanji: '紫',
          romaji: 'murasaki',
          meaning: { en: 'purple', vi: 'màu tím' },
          ruby: [{ base: '紫', reading: 'むらさき' }]
        },
        {
          kana: 'ベージュ',
          partOfSpeech: 'noun',
          romaji: 'bēju',
          meaning: { en: 'beige', vi: 'màu be' }
        },
        {
          kana: 'しろ',
          partOfSpeech: 'noun',
          kanji: '白',
          romaji: 'shiro',
          meaning: { en: 'white (noun)', vi: 'trắng (danh từ)' },
          ruby: [{ base: '白', reading: 'しろ' }]
        },
        {
          kana: 'くろ',
          partOfSpeech: 'noun',
          kanji: '黒',
          romaji: 'kuro',
          meaning: { en: 'black (noun)', vi: 'đen (danh từ)' },
          ruby: [{ base: '黒', reading: 'くろ' }]
        },
        {
          kana: 'あか',
          partOfSpeech: 'noun',
          kanji: '赤',
          romaji: 'aka',
          meaning: { en: 'red (noun)', vi: 'đỏ (danh từ)' },
          ruby: [{ base: '赤', reading: 'あか' }]
        },
        {
          kana: 'あお',
          partOfSpeech: 'noun',
          kanji: '青',
          romaji: 'ao',
          meaning: { en: 'blue (noun)', vi: 'xanh da trời (danh từ)' },
          ruby: [{ base: '青', reading: 'あお' }]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Tastes', vi: 'Vị' },
      items: [
        {
          kana: 'あまい',
          partOfSpeech: 'adjective',
          kanji: '甘い',
          romaji: 'amai',
          meaning: { en: 'sweet', vi: 'ngọt' },
          ruby: [{ base: '甘', reading: 'あま' }]
        },
        {
          kana: 'からい',
          partOfSpeech: 'adjective',
          kanji: '辛い',
          romaji: 'karai',
          meaning: { en: 'spicy, hot', vi: 'cay' },
          ruby: [{ base: '辛', reading: 'から' }]
        },
        {
          kana: 'にがい',
          partOfSpeech: 'adjective',
          kanji: '苦い',
          romaji: 'nigai',
          meaning: { en: 'bitter', vi: 'đắng' },
          ruby: [{ base: '苦', reading: 'にが' }]
        },
        {
          kana: 'しおからい',
          partOfSpeech: 'adjective',
          kanji: '塩辛い',
          romaji: 'shiokarai',
          meaning: { en: 'salty', vi: 'mặn' },
          ruby: [
            { base: '塩', reading: 'しお' },
            { base: '辛', reading: 'から' }
          ]
        },
        {
          kana: 'すっぱい',
          partOfSpeech: 'adjective',
          romaji: 'suppai',
          meaning: { en: 'sour', vi: 'chua' }
        },
        {
          kana: 'こい',
          partOfSpeech: 'adjective',
          kanji: '濃い',
          romaji: 'koi',
          meaning: { en: 'strong, thick (flavor)', vi: 'đậm (vị)' },
          ruby: [{ base: '濃', reading: 'こ' }]
        },
        {
          kana: 'うすい',
          partOfSpeech: 'adjective',
          kanji: '薄い',
          romaji: 'usui',
          meaning: { en: 'weak, thin (flavor)', vi: 'nhạt (vị)' },
          ruby: [{ base: '薄', reading: 'うす' }]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Four seasons in Japan', vi: 'Bốn mùa ở Nhật' },
      intro: {
        en: 'Japan has four distinct seasons (四季).',
        vi: 'Nhật Bản có bốn mùa rõ rệt (四季).'
      },
      items: [
        {
          kana: 'はる',
          partOfSpeech: 'noun',
          kanji: '春',
          romaji: 'haru',
          meaning: { en: 'spring (Mar-May)', vi: 'xuân (tháng 3-5)' },
          ruby: [{ base: '春', reading: 'はる' }]
        },
        {
          kana: 'なつ',
          partOfSpeech: 'noun',
          kanji: '夏',
          romaji: 'natsu',
          meaning: { en: 'summer (Jun-Aug)', vi: 'hạ (tháng 6-8)' },
          ruby: [{ base: '夏', reading: 'なつ' }]
        },
        {
          kana: 'あき',
          partOfSpeech: 'noun',
          kanji: '秋',
          romaji: 'aki',
          meaning: { en: 'autumn (Sep-Nov)', vi: 'thu (tháng 9-11)' },
          ruby: [{ base: '秋', reading: 'あき' }]
        },
        {
          kana: 'ふゆ',
          partOfSpeech: 'noun',
          kanji: '冬',
          romaji: 'fuyu',
          meaning: { en: 'winter (Dec-Feb)', vi: 'đông (tháng 12-2)' },
          ruby: [{ base: '冬', reading: 'ふゆ' }]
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
          kana: 'シャンハイ',
          partOfSpeech: 'noun',
          romaji: 'Shanhai',
          meaning: { en: 'Shanghai', vi: 'Shanghai - Thượng Hải' }
        },
        {
          kana: 'きんかくじ',
          partOfSpeech: 'noun',
          kanji: '金閣寺',
          romaji: 'Kinkaku-ji',
          meaning: { en: 'Kinkaku-ji (Golden Pavilion)', vi: 'Chùa Kinkaku (Chùa Vàng)' },
          ruby: [
            { base: '金', reading: 'きん' },
            { base: '閣', reading: 'かく' },
            { base: '寺', reading: 'じ' }
          ]
        },
        {
          kana: 'ならこうえん',
          partOfSpeech: 'noun',
          kanji: '奈良公園',
          romaji: 'Nara-kōen',
          meaning: { en: 'Nara Park', vi: 'Công viên Nara' },
          ruby: [
            { base: '奈', reading: 'な' },
            { base: '良', reading: 'ら' },
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' }
          ]
        },
        {
          kana: 'ふじさん',
          partOfSpeech: 'noun',
          kanji: '富士山',
          romaji: 'Fujisan',
          meaning: { en: 'Mt. Fuji', vi: 'Núi Phú Sĩ' },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' }
          ]
        },
        {
          kana: 'しちにんのさむらい',
          partOfSpeech: 'noun',
          kanji: '七人の侍',
          romaji: 'Shichinin no Samurai',
          meaning: { en: 'Seven Samurai (film title)', vi: '7 chàng võ sĩ Samurai (tên phim)' },
          ruby: [
            { base: '七', reading: 'しち' },
            { base: '人', reading: 'にん' },
            { base: '侍', reading: 'さむらい' }
          ]
        }
      ]
    }
  ]
};
