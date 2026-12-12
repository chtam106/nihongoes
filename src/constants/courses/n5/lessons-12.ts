import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 12 (past tense, より, どちら, いちばん). */
export const n5Lesson12: Lesson = {
  id: 'lesson-12',
  number: 12,
  title: {
    en: 'Past tense and comparisons',
    vi: 'Quá khứ và so sánh'
  },
  focus: {
    en: 'Talk about the past with でした and 〜かったです, compare two things with より and どちら, and pick the best with いちばん.',
    vi: 'Nói quá khứ với でした và 〜かったです, so sánh hai thứ bằng より và どちら, chọn nhất với いちばん.'
  },
  vocab: [
    {
      kana: 'かんたん [な]',
      partOfSpeech: 'adjective',
      kanji: '簡単 [な]',
      romaji: 'kantan [na]',
      meaning: { en: 'simple, easy', vi: 'đơn giản, dễ' },
      ruby: [
        { base: '簡', reading: 'かん' },
        { base: '単', reading: 'たん' }
      ]
    },
    {
      kana: 'ちかい',
      partOfSpeech: 'adjective',
      kanji: '近い',
      romaji: 'chikai',
      meaning: { en: 'near, close', vi: 'gần' },
      ruby: [{ base: '近', reading: 'ちか' }]
    },
    {
      kana: 'とおい',
      partOfSpeech: 'adjective',
      kanji: '遠い',
      romaji: 'tōi',
      meaning: { en: 'far, distant', vi: 'xa' },
      ruby: [{ base: '遠', reading: 'とお' }]
    },
    {
      kana: 'はやい',
      partOfSpeech: 'adjective',
      kanji: '速い、早い',
      romaji: 'hayai',
      meaning: { en: 'fast; early', vi: 'nhanh; sớm' },
      ruby: [
        { base: '速', reading: 'はや' },
        { base: '早', reading: 'はや' }
      ]
    },
    {
      kana: 'おそい',
      partOfSpeech: 'adjective',
      kanji: '遅い',
      romaji: 'osoi',
      meaning: { en: 'slow; late', vi: 'chậm; muộn' },
      ruby: [{ base: '遅', reading: 'おそ' }]
    },
    {
      kana: 'おおい [ひとが～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'determiner', vi: 'determiner' },
      kanji: '多い [人が～]',
      romaji: 'ōi [hito ga ~]',
      meaning: { en: 'many (people)', vi: 'nhiều (người)' },
      ruby: [
        { base: '多', reading: 'おお' },
        { base: '人', reading: 'ひと' }
      ]
    },
    {
      kana: 'すくない [ひとが～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'determiner', vi: 'determiner' },
      kanji: '少ない [人が～]',
      romaji: 'sukunai [hito ga ~]',
      meaning: { en: 'few (people)', vi: 'ít (người)' },
      ruby: [
        { base: '少', reading: 'すく' },
        { base: '人', reading: 'ひと' }
      ]
    },
    {
      kana: 'あたたかい',
      partOfSpeech: 'adjective',
      kanji: '暖かい、温かい',
      romaji: 'atatakai',
      meaning: { en: 'warm', vi: 'ấm' },
      ruby: [
        { base: '暖', reading: 'あたた' },
        { base: '温', reading: 'あたた' }
      ]
    },
    {
      kana: 'すずしい',
      partOfSpeech: 'adjective',
      kanji: '涼しい',
      romaji: 'suzushii',
      meaning: { en: 'cool (weather)', vi: 'mát (thời tiết)' },
      ruby: [{ base: '涼', reading: 'すず' }]
    },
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
      meaning: { en: 'spicy, hot (food)', vi: 'cay' },
      ruby: [{ base: '辛', reading: 'から' }]
    },
    {
      kana: 'おもい',
      partOfSpeech: 'adjective',
      kanji: '重い',
      romaji: 'omoi',
      meaning: { en: 'heavy', vi: 'nặng' },
      ruby: [{ base: '重', reading: 'おも' }]
    },
    {
      kana: 'かるい',
      partOfSpeech: 'adjective',
      kanji: '軽い',
      romaji: 'karui',
      meaning: { en: 'light (weight)', vi: 'nhẹ' },
      ruby: [{ base: '軽', reading: 'かる' }]
    },
    {
      kana: 'いい [コーヒーが～]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      romaji: 'ii [kōhī ga ~]',
      meaning: {
        en: 'preferred (choose or use, e.g. coffee)',
        vi: 'thích, chọn, dùng (vd. cà phê)'
      }
    },
    {
      kana: 'きせつ',
      partOfSpeech: 'noun',
      kanji: '季節',
      romaji: 'kisetsu',
      meaning: { en: 'season', vi: 'mùa' },
      ruby: [
        { base: '季', reading: 'き' },
        { base: '節', reading: 'せつ' }
      ]
    },
    {
      kana: 'はる',
      partOfSpeech: 'noun',
      kanji: '春',
      romaji: 'haru',
      meaning: { en: 'spring', vi: 'mùa xuân' },
      ruby: [{ base: '春', reading: 'はる' }]
    },
    {
      kana: 'なつ',
      partOfSpeech: 'noun',
      kanji: '夏',
      romaji: 'natsu',
      meaning: { en: 'summer', vi: 'mùa hè' },
      ruby: [{ base: '夏', reading: 'なつ' }]
    },
    {
      kana: 'あき',
      partOfSpeech: 'noun',
      kanji: '秋',
      romaji: 'aki',
      meaning: { en: 'autumn', vi: 'mùa thu' },
      ruby: [{ base: '秋', reading: 'あき' }]
    },
    {
      kana: 'ふゆ',
      partOfSpeech: 'noun',
      kanji: '冬',
      romaji: 'fuyu',
      meaning: { en: 'winter', vi: 'mùa đông' },
      ruby: [{ base: '冬', reading: 'ふゆ' }]
    },
    {
      kana: 'てんき',
      partOfSpeech: 'noun',
      kanji: '天気',
      romaji: 'tenki',
      meaning: { en: 'weather', vi: 'thời tiết' },
      ruby: [
        { base: '天', reading: 'てん' },
        { base: '気', reading: 'き' }
      ]
    },
    {
      kana: 'あめ',
      partOfSpeech: 'noun',
      kanji: '雨',
      romaji: 'ame',
      meaning: { en: 'rain', vi: 'mưa' },
      ruby: [{ base: '雨', reading: 'あめ' }]
    },
    {
      kana: 'ゆき',
      partOfSpeech: 'noun',
      kanji: '雪',
      romaji: 'yuki',
      meaning: { en: 'snow', vi: 'tuyết' },
      ruby: [{ base: '雪', reading: 'ゆき' }]
    },
    {
      kana: 'くもり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'verb' },
      kanji: '曇り',
      romaji: 'kumori',
      meaning: { en: 'cloudy', vi: 'có mây, u ám' },
      ruby: [{ base: '曇', reading: 'くも' }]
    },
    {
      kana: 'ホテル',
      partOfSpeech: 'noun',
      romaji: 'hoteru',
      meaning: { en: 'hotel', vi: 'khách sạn' }
    },
    {
      kana: 'くうこう',
      partOfSpeech: 'noun',
      kanji: '空港',
      romaji: 'kūkō',
      meaning: { en: 'airport', vi: 'sân bay' },
      ruby: [
        { base: '空', reading: 'くう' },
        { base: '港', reading: 'こう' }
      ]
    },
    {
      kana: 'うみ',
      partOfSpeech: 'noun',
      kanji: '海',
      romaji: 'umi',
      meaning: { en: 'sea, ocean', vi: 'biển, đại dương' },
      ruby: [{ base: '海', reading: 'うみ' }]
    },
    {
      kana: 'せかい',
      partOfSpeech: 'noun',
      kanji: '世界',
      romaji: 'sekai',
      meaning: { en: 'world', vi: 'thế giới' },
      ruby: [
        { base: '世', reading: 'せ' },
        { base: '界', reading: 'かい' }
      ]
    },
    {
      kana: 'パーティー',
      partOfSpeech: 'noun',
      romaji: 'pātī',
      meaning: { en: 'party (～を します: hold a party)', vi: 'tiệc (～を します: tổ chức tiệc)' }
    },
    {
      kana: 'おまつり',
      partOfSpeech: 'noun',
      kanji: 'お祭り',
      romaji: 'omatsuri',
      meaning: { en: 'festival', vi: 'lễ hội' },
      ruby: [{ base: '祭', reading: 'まつ' }]
    },
    {
      kana: 'すきやき',
      partOfSpeech: 'noun',
      kanji: 'すき焼き',
      romaji: 'sukiyaki',
      meaning: { en: 'sukiyaki (beef hot pot)', vi: 'lẩu thịt bò sukiyaki' },
      ruby: [{ base: '焼', reading: 'や' }]
    },
    {
      kana: 'さしみ',
      partOfSpeech: 'noun',
      kanji: '刺身',
      romaji: 'sashimi',
      meaning: { en: 'sashimi (raw fish)', vi: 'sashimi, gỏi cá sống' },
      ruby: [
        { base: '刺', reading: 'さし' },
        { base: '身', reading: 'み' }
      ]
    },
    {
      kana: 'おすし',
      partOfSpeech: 'noun',
      romaji: 'osushi',
      meaning: { en: 'sushi', vi: 'sushi' }
    },
    {
      kana: 'てんぷら',
      partOfSpeech: 'noun',
      romaji: 'tenpura',
      meaning: { en: 'tempura', vi: 'tempura, tôm rau chiên' }
    },
    {
      kana: 'ぶたにく',
      partOfSpeech: 'noun',
      kanji: '豚肉',
      romaji: 'butaniku',
      meaning: { en: 'pork', vi: 'thịt heo, thịt lợn' },
      ruby: [
        { base: '豚', reading: 'ぶた' },
        { base: '肉', reading: 'にく' }
      ]
    },
    {
      kana: 'とりにく',
      partOfSpeech: 'noun',
      kanji: 'とり肉',
      romaji: 'toriniku',
      meaning: { en: 'chicken (meat)', vi: 'thịt gà' },
      ruby: [{ base: '肉', reading: 'にく' }]
    },
    {
      kana: 'ぎゅうにく',
      partOfSpeech: 'noun',
      kanji: '牛肉',
      romaji: 'gyūniku',
      meaning: { en: 'beef', vi: 'thịt bò' },
      ruby: [
        { base: '牛', reading: 'ぎゅう' },
        { base: '肉', reading: 'にく' }
      ]
    },
    {
      kana: 'レモン',
      partOfSpeech: 'noun',
      romaji: 'remon',
      meaning: { en: 'lemon', vi: 'chanh' }
    },
    {
      kana: 'いけばな',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '生け花',
      romaji: 'ikebana',
      meaning: {
        en: 'flower arranging (～を します: do ikebana)',
        vi: 'cắm hoa (～を します: cắm hoa)'
      },
      ruby: [
        { base: '生', reading: 'い' },
        { base: '花', reading: 'ばな' }
      ]
    },
    {
      kana: 'もみじ',
      partOfSpeech: 'noun',
      kanji: '紅葉',
      romaji: 'momiji',
      meaning: { en: 'red maple leaves', vi: 'lá đỏ, lá phong' },
      ruby: [
        { base: '紅', reading: 'もみ' },
        { base: '葉', reading: 'じ' }
      ]
    },
    {
      kana: 'どちら',
      partOfSpeech: 'pronoun',
      romaji: 'dochira',
      meaning: { en: 'which (of two)', vi: 'cái nào (trong hai)' }
    },
    {
      kana: 'どちらも',
      partOfSpeech: 'pronoun',
      romaji: 'dochira mo',
      meaning: { en: 'both (of two)', vi: 'cả hai' }
    },
    {
      kana: 'いちばん',
      partOfSpeech: 'adverb',
      kanji: '一番',
      romaji: 'ichiban',
      meaning: { en: 'most, best, number one', vi: 'nhất, đầu tiên' },
      ruby: [
        { base: '一', reading: 'いち' },
        { base: '番', reading: 'ばん' }
      ]
    },
    {
      kana: 'ずっと',
      partOfSpeech: 'adverb',
      romaji: 'zutto',
      meaning: { en: 'much more, by far', vi: 'hơn hẳn, suốt' }
    },
    {
      kana: 'はじめて',
      partOfSpeech: 'adverb',
      kanji: '初めて',
      romaji: 'hajimete',
      meaning: { en: 'for the first time', vi: 'lần đầu tiên' },
      ruby: [{ base: '初', reading: 'はじ' }]
    }
  ],
  phrases: [
    {
      kana: 'ただいま。',
      partOfSpeech: 'interjection',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      romaji: 'Tadaima.',
      meaning: {
        en: 'I am home. (said when arriving home)',
        vi: 'Tôi về rồi. (nói khi về nhà)'
      }
    },
    {
      kana: 'おかえりなさい。',
      partOfSpeech: 'expression',
      kanji: 'お帰りなさい。',
      romaji: 'Okaerinasai.',
      meaning: {
        en: 'Welcome back. (to someone returning home)',
        vi: 'Anh/Chị về rồi đấy à. (nói với người vừa về nhà)'
      },
      ruby: [{ base: '帰', reading: 'かえ' }]
    },
    {
      kana: 'わあ、すごい ひとですね。',
      partOfSpeech: 'expression',
      kanji: 'わあ、すごい 人ですね。',
      romaji: 'Wā, sugoi hito desu ne.',
      meaning: { en: 'Wow, what a crowd!', vi: 'Ôi, đông người quá nhỉ!' },
      ruby: [{ base: '人', reading: 'ひと' }]
    },
    {
      kana: 'つかれました。',
      partOfSpeech: 'expression',
      kanji: '疲れました。',
      romaji: 'Tsukaremashita.',
      meaning: { en: 'I am tired.', vi: 'Tôi mệt rồi.' },
      ruby: [{ base: '疲', reading: 'つか' }]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson12-gion',
      title: { en: 'How was the Gion Festival?', vi: 'Lễ hội Gion thế nào?' },
      speakers: [
        { id: 'miller', name: 'ミラー' },
        { id: 'manager', name: '部長' }
      ],
      lines: [
        {
          speakerId: 'miller',
          jp: 'ただいま。',
          romaji: 'Tadaima.',
          meaning: { en: 'I am home.', vi: 'Cháu về rồi đây.' }
        },
        {
          speakerId: 'manager',
          jp: 'おかえりなさい。',
          romaji: 'Okaerinasai.',
          meaning: { en: 'Welcome back.', vi: 'Anh về rồi đấy à.' }
        },
        {
          speakerId: 'miller',
          jp: 'これ、京都の おみやげです。',
          romaji: 'Kore, Kyōto no omiyage desu.',
          meaning: { en: 'This is a souvenir from Kyoto.', vi: 'Đây là quà Kyoto ạ.' },
          ruby: [
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' }
          ]
        },
        {
          speakerId: 'manager',
          jp: 'どうも ありがとう。祇園祭は どうでしたか。',
          romaji: 'Dōmo arigatō. Gion Matsuri wa dō deshita ka.',
          meaning: {
            en: 'Thank you. How was the Gion Festival?',
            vi: 'Cám ơn cháu. Lễ hội Gion thế nào?'
          },
          ruby: [
            { base: '祇', reading: 'ぎ' },
            { base: '園', reading: 'おん' },
            { base: '祭', reading: 'まつ' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'おもしろかったです。とても にぎやかでした。',
          romaji: 'Omoshirokatta desu. Totemo nigiyaka deshita.',
          meaning: {
            en: 'It was interesting. It was very lively.',
            vi: 'Thú vị ạ. Rất náo nhiệt.'
          }
        },
        {
          speakerId: 'manager',
          jp: '祇園祭は 京都の お祭りの 中で いちばん ゆうめいですからね。',
          romaji: 'Gion Matsuri wa Kyōto no omatsuri no naka de ichiban yūmei desu kara ne.',
          meaning: {
            en: 'The Gion Festival is the most famous festival in Kyoto, you know.',
            vi: 'Lễ hội Gion nổi tiếng nhất trong các lễ hội ở Kyoto mà.'
          },
          ruby: [
            { base: '祇', reading: 'ぎ' },
            { base: '園', reading: 'おん' },
            { base: '祭', reading: 'まつ' },
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '祭', reading: 'まつ' },
            { base: '中', reading: 'なか' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'そうですか。写真を たくさん とりました。こちら、どうぞ。',
          romaji: 'Sō desu ka. Shashin o takusan torimashita. Kochira, dōzo.',
          meaning: {
            en: 'Is that so? I took many photos. Here, please look.',
            vi: 'Thế ạ. Cháu chụp rất nhiều ảnh. Đây này bác.'
          },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' }
          ]
        },
        {
          speakerId: 'manager',
          jp: 'わあ、すごい 人ですね。',
          romaji: 'Wā, sugoi hito desu ne.',
          meaning: { en: 'Wow, what a crowd!', vi: 'Ôi, đông người quá nhỉ!' },
          ruby: [{ base: '人', reading: 'ひと' }]
        },
        {
          speakerId: 'miller',
          jp: 'ええ。少し つかれました。',
          romaji: 'Ee. Sukoshi tsukaremashita.',
          meaning: { en: 'Yes. I am a little tired.', vi: 'Vâng. Cháu hơi mệt ạ.' },
          ruby: [{ base: '少', reading: 'すこ' }]
        }
      ]
    },
    {
      id: 'conv-lesson12-airport',
      title: { en: 'Bus or train to the airport', vi: 'Xe buýt hay tàu đi sân bay' },
      speakers: [
        { id: 'yuki', name: 'ユキ' },
        { id: 'tom', name: 'トム' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          jp: '空港まで バスと 電車と どちらが はやいですか。',
          romaji: 'Kūkō made basu to densha to dochira ga hayai desu ka.',
          meaning: {
            en: 'To the airport, which is faster, the bus or the train?',
            vi: 'Đến sân bay thì xe buýt và tàu điện, cái nào nhanh hơn?'
          },
          ruby: [
            { base: '空', reading: 'くう' },
            { base: '港', reading: 'こう' },
            { base: '電', reading: 'でん' },
            { base: '車', reading: 'しゃ' }
          ]
        },
        {
          speakerId: 'tom',
          jp: '電車の ほうが はやいです。',
          romaji: 'Densha no hō ga hayai desu.',
          meaning: { en: 'The train is faster.', vi: 'Tàu điện nhanh hơn.' },
          ruby: [
            { base: '電', reading: 'でん' },
            { base: '車', reading: 'しゃ' }
          ]
        },
        {
          speakerId: 'yuki',
          jp: 'バスは いくらですか。',
          romaji: 'Basu wa ikura desu ka.',
          meaning: { en: 'How much is the bus?', vi: 'Xe buýt bao nhiêu tiền?' }
        },
        {
          speakerId: 'tom',
          jp: '900円です。電車は 1,200円です。',
          romaji: 'Kyū-hyaku en desu. Densha wa sen ni-hyaku en desu.',
          meaning: {
            en: '900 yen. The train is 1,200 yen.',
            vi: '900 yen. Tàu điện 1.200 yen.'
          },
          ruby: [
            { base: '円', reading: 'えん' },
            { base: '電', reading: 'でん' },
            { base: '車', reading: 'しゃ' },
            { base: '円', reading: 'えん' }
          ]
        },
        {
          speakerId: 'yuki',
          jp: 'じゃ、電車に します。',
          romaji: 'Ja, densha ni shimasu.',
          meaning: { en: 'Then I will take the train.', vi: 'Vậy tôi đi tàu điện.' },
          ruby: [
            { base: '電', reading: 'でん' },
            { base: '車', reading: 'しゃ' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson12-food',
      title: { en: 'Favorite Japanese food', vi: 'Món Nhật thích nhất' },
      speakers: [
        { id: 'lin', name: 'リン' },
        { id: 'ken', name: 'ケン' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: '日本料理の 中で 何が いちばん おいしいですか。',
          romaji: 'Nihon ryōri no naka de nani ga ichiban oishii desu ka.',
          meaning: {
            en: 'Among Japanese dishes, which is the tastiest?',
            vi: 'Trong các món ăn Nhật, món nào ngon nhất?'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '料', reading: 'りょう' },
            { base: '理', reading: 'り' },
            { base: '中', reading: 'なか' },
            { base: '何', reading: 'なに' }
          ]
        },
        {
          speakerId: 'ken',
          jp: 'てんぷらが いちばん おいしいです。',
          romaji: 'Tenpura ga ichiban oishii desu.',
          meaning: { en: 'Tempura is the best.', vi: 'Tempura ngon nhất.' }
        },
        {
          speakerId: 'lin',
          jp: 'すき焼きと 刺身と どちらが すきですか。',
          romaji: 'Sukiyaki to sashimi to dochira ga suki desu ka.',
          meaning: {
            en: 'Which do you like better, sukiyaki or sashimi?',
            vi: 'Sukiyaki và sashimi, anh thích cái nào hơn?'
          },
          ruby: [
            { base: '焼', reading: 'や' },
            { base: '刺', reading: 'さ' },
            { base: '身', reading: 'し' }
          ]
        },
        {
          speakerId: 'ken',
          jp: 'どちらも 好きです。',
          romaji: 'Dochira mo suki desu.',
          meaning: { en: 'I like both.', vi: 'Tôi thích cả hai.' },
          ruby: [{ base: '好', reading: 'す' }]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N / na-adj でした / じゃありませんでした',
      answers: {
        examples: [
          {
            jp: 'はい、とても 静かでした。',
            romaji: 'Hai, totemo shizuka deshita.',
            meaning: { en: 'Yes, it was very quiet.', vi: 'Có, rất yên tĩnh.' },
            ruby: [{ base: '静', reading: 'しず' }]
          },
          {
            jp: 'いいえ、静かじゃ ありませんでした。',
            romaji: 'Iie, shizuka ja arimasen deshita.',
            meaning: { en: "No, it wasn't quiet.", vi: 'Không, không yên tĩnh.' },
            ruby: [{ base: '静', reading: 'しず' }]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: '先週は 暇じゃ ありませんでした。',
          romaji: 'Senshū wa hima ja arimasen deshita.',
          meaning: { en: "I wasn't free last week.", vi: 'Tuần trước tôi không rảnh.' },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '週', reading: 'しゅう' },
            { base: '暇', reading: 'ひま' }
          ]
        },
        {
          jp: 'きのうは 雨でした。',
          romaji: 'Kinō wa ame deshita.',
          meaning: { en: 'It rained yesterday.', vi: 'Hôm qua trời mưa.' },
          ruby: [{ base: '雨', reading: 'あめ' }]
        },
        {
          jp: 'きのうの パーティーは にぎやかでした。',
          romaji: 'Kinō no pātī wa nigiyaka deshita.',
          meaning: { en: "Yesterday's party was lively.", vi: 'Bữa tiệc hôm qua náo nhiệt.' }
        },
        {
          jp: 'おとといは 休みじゃ ありませんでした。',
          romaji: 'Ototoi wa yasumi ja arimasen deshita.',
          meaning: {
            en: "The day before yesterday wasn't a day off.",
            vi: 'Hôm kia không phải ngày nghỉ.'
          },
          ruby: [{ base: '休', reading: 'やす' }]
        }
      ],
      highlights: ['でした', 'じゃ', 'ありませんでした'],
      title: { en: 'Past tense (nouns and na-adj)', vi: 'Quá khứ (danh từ và tính từ な)' },
      explanation: {
        en: 'For nouns and na-adjectives, past affirmative is でした; past negative is じゃありませんでした (formal: ではありませんでした).',
        vi: 'Danh từ và tính từ な: khẳng định quá khứ là でした; phủ định quá khứ là じゃありませんでした (trang trọng: ではありませんでした).'
      },
      examples: [
        {
          jp: 'きのうは 雨でした。',
          romaji: 'Kinō wa ame deshita.',
          meaning: { en: 'It rained yesterday.', vi: 'Hôm qua trời mưa.' },
          ruby: [{ base: '雨', reading: 'あめ' }]
        },
        {
          jp: 'きのうの 試験は 簡単じゃ ありませんでした。',
          romaji: 'Kinō no shiken wa kantan ja arimasen deshita.',
          meaning: {
            en: 'Yesterday\u0027s exam was not easy.',
            vi: 'Bài thi hôm qua không dễ.'
          },
          ruby: [
            { base: '試', reading: 'し' },
            { base: '験', reading: 'けん' },
            { base: '簡', reading: 'かん' },
            { base: '単', reading: 'たん' }
          ]
        },
        {
          jp: '京都は 静かでしたか。',
          romaji: 'Kyōto wa shizuka deshita ka.',
          meaning: { en: 'Was Kyoto quiet?', vi: 'Kyoto có yên tĩnh không?' },
          dialogueGroup: 'kyoto',
          ruby: [
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '静', reading: 'しず' }
          ]
        },
        {
          jp: 'いいえ、静かじゃ ありませんでした。',
          romaji: 'Iie, shizuka ja arimasen deshita.',
          meaning: { en: 'No, it was not quiet.', vi: 'Không, không yên tĩnh.' },
          dialogueGroup: 'kyoto',
          ruby: [{ base: '静', reading: 'しず' }]
        }
      ]
    },
    {
      pattern: 'i-adj かったです / くなかったです',
      answers: {
        examples: [
          {
            jp: 'はい、とても 楽しかったです。',
            romaji: 'Hai, totemo tanoshikatta desu.',
            meaning: { en: 'Yes, it was a lot of fun.', vi: 'Có, rất vui.' },
            ruby: [{ base: '楽', reading: 'たの' }]
          },
          {
            jp: 'いいえ、あまり 楽しくなかったです。',
            romaji: 'Iie, amari tanoshiku nakatta desu.',
            meaning: { en: "No, it wasn't much fun.", vi: 'Không, không vui lắm.' },
            ruby: [{ base: '楽', reading: 'たの' }]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: '旅行は 楽しかったです。',
          romaji: 'Ryokō wa tanoshikatta desu.',
          meaning: { en: 'The trip was fun.', vi: 'Chuyến du lịch rất vui.' },
          ruby: [
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' },
            { base: '楽', reading: 'たの' }
          ]
        },
        {
          jp: 'きのうは あまり 寒くなかったです。',
          romaji: 'Kinō wa amari samukunakatta desu.',
          meaning: { en: "It wasn't very cold yesterday.", vi: 'Hôm qua trời không lạnh lắm.' },
          ruby: [{ base: '寒', reading: 'さむ' }]
        },
        {
          jp: 'きのうは 天気が よかったです。',
          romaji: 'Kinō wa tenki ga yokatta desu.',
          meaning: { en: 'The weather was nice yesterday.', vi: 'Hôm qua trời đẹp.' },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '気', reading: 'き' }
          ]
        }
      ],
      highlights: ['かった', 'です', 'く', 'なかった', 'です'],
      title: { en: 'Past tense (i-adjectives)', vi: 'Quá khứ (tính từ い)' },
      explanation: {
        en: 'Drop the last い, then add かったです for past affirmative (暑い -> 暑かったです) or くなかったです for past negative (暑くなかったです). Do not use でした with an い-adjective (not 暑いでした). いい changes to よ: よかったです, よくなかったです.',
        vi: 'Bỏ い cuối, rồi thêm かったです cho khẳng định quá khứ (暑い -> 暑かったです) hoặc くなかったです cho phủ định quá khứ (暑くなかったです). Không dùng でした với tính từ い (không nói 暑いでした). いい đổi thành よ: よかったです, よくなかったです.'
      },
      explanationRuby: [
        { base: '暑', reading: 'あつ' },
        { base: '暑', reading: 'あつ' },
        { base: '暑', reading: 'あつ' },
        { base: '暑', reading: 'あつ' }
      ],
      examples: [
        {
          jp: 'きのうは 暑かったです。',
          romaji: 'Kinō wa atsukatta desu.',
          meaning: { en: 'It was hot yesterday.', vi: 'Hôm qua trời nóng.' },
          ruby: [{ base: '暑', reading: 'あつ' }]
        },
        {
          jp: 'きのうの パーティーは あまり 楽しくなかったです。',
          romaji: 'Kinō no pātī wa amari tanoshikunakatta desu.',
          meaning: {
            en: 'Yesterday\u0027s party was not very fun.',
            vi: 'Bữa tiệc hôm qua không vui lắm.'
          },
          ruby: [{ base: '楽', reading: 'たの' }]
        },
        {
          jp: '旅行は 楽しかったですか。',
          romaji: 'Ryokō wa tanoshikatta desu ka.',
          meaning: { en: 'Was the trip fun?', vi: 'Chuyến du lịch có vui không?' },
          dialogueGroup: 'trip',
          ruby: [
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' },
            { base: '楽', reading: 'たの' }
          ]
        },
        {
          jp: 'はい、とても 楽しかったです。天気も よかったです。',
          romaji: 'Hai, totemo tanoshikatta desu. Tenki mo yokatta desu.',
          meaning: {
            en: 'Yes, very fun. The weather was good too.',
            vi: 'Vâng, rất vui. Thời tiết cũng đẹp.'
          },
          dialogueGroup: 'trip',
          ruby: [
            { base: '楽', reading: 'たの' },
            { base: '天', reading: 'てん' },
            { base: '気', reading: 'き' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 は N2 より adj',
      answers: {
        examples: [
          {
            jp: 'はい、ずっと 寒いです。',
            romaji: 'Hai, zutto samui desu.',
            meaning: { en: 'Yes, much colder.', vi: 'Có, lạnh hơn nhiều.' },
            ruby: [{ base: '寒', reading: 'さむ' }]
          },
          {
            jp: 'いいえ、大阪の ほうが 寒いです。',
            romaji: 'Iie, Ōsaka no hō ga samui desu.',
            meaning: { en: 'No, Osaka is colder.', vi: 'Không, Osaka lạnh hơn.' },
            ruby: [
              { base: '大', reading: 'おお' },
              { base: '阪', reading: 'さか' },
              { base: '寒', reading: 'さむ' }
            ]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: '東京は 大阪より 大きいです。',
          romaji: 'Tōkyō wa Ōsaka yori ōkii desu.',
          meaning: { en: 'Tokyo is bigger than Osaka.', vi: 'Tokyo lớn hơn Osaka.' },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' },
            { base: '大', reading: 'おお' },
            { base: '阪', reading: 'さか' },
            { base: '大', reading: 'おお' }
          ]
        }
      ],
      highlights: ['は', 'より'],
      title: { en: 'Comparison with より', vi: 'So sánh với より' },
      explanation: {
        en: 'N1 は N2 より Adj: N1 is more Adj than N2. より goes right after the thing you compare against (N2), and the adjective describes N1, the topic. The adjective itself does not change form.',
        vi: 'N1 は N2 より (tính từ): N1 (tính từ) hơn N2. より đứng ngay sau vật bị đem ra so (N2), còn tính từ nói về N1 là chủ đề. Tính từ giữ nguyên dạng, không cần thêm từ "hơn".'
      },
      examples: [
        {
          jp: '北海道は 九州より 大きいです。',
          romaji: 'Hokkaidō wa Kyūshū yori ōkii desu.',
          meaning: { en: 'Hokkaido is larger than Kyushu.', vi: 'Hokkaido lớn hơn Kyushu.' },
          ruby: [
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '九', reading: 'きゅう' },
            { base: '州', reading: 'しゅう' },
            { base: '大', reading: 'おお' }
          ]
        },
        {
          jp: 'この 車は あの 車より 新しいです。',
          romaji: 'Kono kuruma wa ano kuruma yori atarashii desu.',
          meaning: {
            en: 'This car is newer than that one.',
            vi: 'Chiếc xe này mới hơn chiếc xe kia.'
          },
          ruby: [
            { base: '車', reading: 'くるま' },
            { base: '車', reading: 'くるま' },
            { base: '新', reading: 'あたら' }
          ]
        },
        {
          jp: 'ニューヨークは 大阪より 寒いですか。',
          romaji: 'Nyū Yōku wa Ōsaka yori samui desu ka.',
          meaning: {
            en: 'Is New York colder than Osaka?',
            vi: 'New York có lạnh hơn Osaka không?'
          },
          dialogueGroup: 'cold',
          ruby: [
            { base: '大', reading: 'おお' },
            { base: '阪', reading: 'さか' },
            { base: '寒', reading: 'さむ' }
          ]
        },
        {
          jp: 'はい、ずっと 寒いです。',
          romaji: 'Hai, zutto samui desu.',
          meaning: { en: 'Yes, much colder.', vi: 'Vâng, lạnh hơn nhiều.' },
          dialogueGroup: 'cold',
          ruby: [{ base: '寒', reading: 'さむ' }]
        }
      ]
    },
    {
      pattern: 'N1 と N2 と どちらが / N の ほうが',
      flashcardSentences: [
        {
          jp: 'コーヒーと 紅茶と どちらが 好きですか。……紅茶の ほうが 好きです。',
          romaji: 'Kōhī to kōcha to dochira ga suki desu ka. ...Kōcha no hō ga suki desu.',
          meaning: {
            en: 'Which do you like better, coffee or tea? ...I like tea better.',
            vi: 'Bạn thích cà phê hay trà hơn? ...Tôi thích trà hơn.'
          },
          ruby: [
            { base: '紅', reading: 'こう' },
            { base: '茶', reading: 'ちゃ' },
            { base: '好', reading: 'す' },
            { base: '紅', reading: 'こう' },
            { base: '茶', reading: 'ちゃ' },
            { base: '好', reading: 'す' }
          ]
        }
      ],
      highlights: ['と', 'どちら', 'が', '方', 'が'],
      title: { en: 'Which is more? (どちら)', vi: 'Cái nào hơn? (どちら)' },
      explanation: {
        en: 'Ask which of two is more with N1 と N2 と どちらが adjective ですか. Answer with N の ほうが adjective です.',
        vi: 'Hỏi trong hai cái cái nào hơn: N1 と N2 と どちらが tính từ ですか. Trả lời: N の ほうが tính từ です.'
      },
      examples: [
        {
          jp: '海と 山と どちらが 好きですか。',
          romaji: 'Umi to yama to dochira ga suki desu ka.',
          meaning: {
            en: 'Which do you like better, the sea or the mountains?',
            vi: 'Biển và núi, anh/chị thích nơi nào hơn?'
          },
          ruby: [
            { base: '海', reading: 'うみ' },
            { base: '山', reading: 'やま' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          jp: 'どちらも 好きです。',
          romaji: 'Dochira mo suki desu.',
          meaning: { en: 'I like both.', vi: 'Tôi thích cả hai.' },
          ruby: [{ base: '好', reading: 'す' }]
        },
        {
          jp: 'サッカーと 野球と どちらが おもしろいですか。',
          romaji: 'Sakkā to yakyū to dochira ga omoshiroi desu ka.',
          meaning: {
            en: 'Soccer or baseball - which is more interesting?',
            vi: 'Bóng đá và bóng chày, môn nào thú vị hơn?'
          },
          ruby: [
            { base: '野', reading: 'や' },
            { base: '球', reading: 'きゅう' }
          ]
        },
        {
          jp: 'サッカーの ほうが おもしろいです。',
          romaji: 'Sakkā no hō ga omoshiroi desu.',
          meaning: { en: 'Soccer is more interesting.', vi: 'Bóng đá thú vị hơn.' },
          ruby: [{ base: '方', reading: 'ほう' }]
        }
      ]
    },
    {
      pattern: 'N [の 中] で 何 / どこ / だれ / いつ が いちばん',
      flashcardSentences: [
        {
          jp: '家族の 中で だれが いちばん 背が 高いですか。',
          romaji: 'Kazoku no naka de dare ga ichiban se ga takai desu ka.',
          meaning: {
            en: 'Who is the tallest in your family?',
            vi: 'Trong gia đình bạn, ai cao nhất?'
          },
          ruby: [
            { base: '家', reading: 'か' },
            { base: '族', reading: 'ぞく' },
            { base: '中', reading: 'なか' },
            { base: '背', reading: 'せ' },
            { base: '高', reading: 'たか' }
          ]
        },
        {
          jp: '1年で いつが いちばん 寒いですか。',
          romaji: 'Ichi-nen de itsu ga ichiban samui desu ka.',
          meaning: {
            en: 'When is the coldest time of the year?',
            vi: 'Trong một năm, lúc nào lạnh nhất?'
          },
          ruby: [
            { base: '年', reading: 'ねん' },
            { base: '寒', reading: 'さむ' }
          ]
        },
        {
          jp: '父が いちばん 背が 高いです。',
          romaji: 'Chichi ga ichiban se ga takai desu.',
          meaning: {
            en: 'My father is the tallest. (answer to "Who is the tallest in your family?")',
            vi: 'Bố tôi cao nhất. (trả lời câu "Trong gia đình bạn, ai cao nhất?")'
          },
          ruby: [
            { base: '父', reading: 'ちち' },
            { base: '背', reading: 'せ' },
            { base: '高', reading: 'たか' }
          ]
        },
        {
          jp: '2月が いちばん 寒いです。',
          romaji: 'Ni-gatsu ga ichiban samui desu.',
          meaning: {
            en: 'February is the coldest. (answer to "When is the coldest time of the year?")',
            vi: 'Tháng 2 lạnh nhất. (trả lời câu "Trong một năm, lúc nào lạnh nhất?")'
          },
          ruby: [
            { base: '月', reading: 'がつ' },
            { base: '寒', reading: 'さむ' }
          ]
        }
      ],
      patternRuby: [
        { base: '中', reading: 'なか' },
        { base: '何', reading: 'なに' },
        { base: '一', reading: 'いち' },
        { base: '番', reading: 'ばん' }
      ],
      highlights: ['で', 'が', 'いちばん'],
      title: { en: 'Superlative (いちばん)', vi: 'So sánh nhất (いちばん)' },
      explanation: {
        en: 'Mark the range with で (optional の 中で). Ask with 何/どこ/だれ/いつ + が + いちばん + adjective. Answer: N が いちばん adjective です.',
        vi: 'Đánh dấu phạm vi bằng で (có thể thêm の 中で). Hỏi: 何/どこ/だれ/いつ + が + いちばん + tính từ. Trả lời: N が いちばん tính từ です.'
      },
      explanationRuby: [
        { base: '中', reading: 'なか' },
        { base: '何', reading: 'なに' },
        { base: '一', reading: 'いち' },
        { base: '番', reading: 'ばん' }
      ],
      examples: [
        {
          jp: '1年で いつが いちばん 寒いですか。',
          romaji: 'Ichi-nen de itsu ga ichiban samui desu ka.',
          meaning: {
            en: 'In a year, when is the coldest?',
            vi: 'Trong một năm, thời điểm nào lạnh nhất?'
          },
          ruby: [
            { base: '年', reading: 'ねん' },
            { base: '寒', reading: 'さむ' }
          ]
        },
        {
          jp: '2月が いちばん 寒いです。',
          romaji: 'Ni-gatsu ga ichiban samui desu.',
          meaning: { en: 'February is the coldest.', vi: 'Tháng 2 lạnh nhất.' },
          ruby: [
            { base: '月', reading: 'がつ' },
            { base: '寒', reading: 'さむ' }
          ]
        },
        {
          jp: '1年で いつが いちばん 好きですか。',
          romaji: 'Ichi-nen de itsu ga ichiban suki desu ka.',
          meaning: {
            en: 'In a year, which season do you like best?',
            vi: 'Trong một năm, anh/chị thích nhất mùa nào?'
          },
          dialogueGroup: 'season',
          ruby: [
            { base: '年', reading: 'ねん' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          jp: '夏が いちばん 好きです。',
          romaji: 'Natsu ga ichiban suki desu.',
          meaning: { en: 'I like summer best.', vi: 'Tôi thích nhất mùa hè.' },
          dialogueGroup: 'season',
          ruby: [
            { base: '夏', reading: 'なつ' },
            { base: '好', reading: 'す' }
          ]
        }
      ]
    },
    {
      pattern: 'i-adj の',
      flashcardSentences: [
        {
          jp: '私の 傘は あの 黒いのです。',
          romaji: 'Watashi no kasa wa ano kuroi no desu.',
          meaning: {
            en: 'My umbrella is that black one.',
            vi: 'Cái ô của tôi là cái màu đen kia.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '傘', reading: 'かさ' },
            { base: '黒', reading: 'くろ' }
          ]
        }
      ],
      highlights: ['の'],
      title: { en: 'Adjective + の (one)', vi: 'Tính từ い + の (cái nào)' },
      explanation: {
        en: 'After an i-adjective, の stands in for a noun just mentioned: 大きいの means "the big one".',
        vi: 'Sau tính từ い, の thay cho danh từ vừa nói: 大きいの nghĩa "cái lớn".'
      },
      explanationRuby: [{ base: '大', reading: 'おお' }],
      examples: [
        {
          jp: 'カリナさんの かばんは どれですか。',
          romaji: 'Karina-san no kaban wa dore desu ka.',
          meaning: {
            en: 'Which bag is Karina\u0027s?',
            vi: 'Cặp của chị Karina là cái nào?'
          }
        },
        {
          jp: 'あの 赤くて、大きいのです。',
          romaji: 'Ano akakute, ōkii no desu.',
          meaning: { en: 'That big red one.', vi: 'Là cái lớn màu đỏ kia.' },
          ruby: [
            { base: '赤', reading: 'あか' },
            { base: '大', reading: 'おお' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson12-weather',
      title: { en: 'Yesterday\u0027s weather', vi: 'Thời tiết hôm qua' },
      titleJp: 'きのうの 天気',
      titleRuby: [
        { base: '天', reading: 'てん' },
        { base: '気', reading: 'き' }
      ],
      lines: [
        {
          jp: 'きのう 京都に 行きました。',
          romaji: 'Kinō Kyōto ni ikimashita.',
          meaning: { en: 'I went to Kyoto yesterday.', vi: 'Hôm qua tôi đi đến Kyoto.' },
          ruby: [
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '午前は 雨でした。午後は くもりでした。',
          romaji: 'Gozen wa ame deshita. Gogo wa kumori deshita.',
          meaning: {
            en: 'In the morning it rained. In the afternoon it was cloudy.',
            vi: 'Buổi sáng trời mưa. Buổi chiều trời có mây.'
          },
          ruby: [
            { base: '午', reading: 'ご' },
            { base: '前', reading: 'ぜん' },
            { base: '雨', reading: 'あめ' },
            { base: '午', reading: 'ご' },
            { base: '後', reading: 'ご' }
          ]
        },
        {
          jp: '夜は 少し 寒かったです。',
          romaji: 'Yoru wa sukoshi samukatta desu.',
          meaning: { en: 'At night it was a little cold.', vi: 'Buổi tối hơi lạnh.' },
          ruby: [
            { base: '夜', reading: 'よる' },
            { base: '少', reading: 'すこ' },
            { base: '寒', reading: 'さむ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where did the speaker go yesterday?', vi: 'Hôm qua người nói đi đâu?' },
          jp: 'きのう どこへ 行きましたか。',
          ruby: [{ base: '行', reading: 'い' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              jp: '京都',
              ruby: [
                { base: '京', reading: 'きょう' },
                { base: '都', reading: 'と' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Osaka', vi: 'Osaka' },
              jp: '大阪',
              ruby: [
                { base: '大', reading: 'おお' },
                { base: '阪', reading: 'さか' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              jp: '東京',
              ruby: [
                { base: '東', reading: 'とう' },
                { base: '京', reading: 'きょう' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Hong Kong', vi: 'Hồng Kông' },
              jp: '香港',
              ruby: [
                { base: '香', reading: 'ホン' },
                { base: '港', reading: 'コン' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What was the weather in the morning?',
            vi: 'Buổi sáng thời tiết thế nào?'
          },
          jp: '午前は どんな 天気でしたか。',
          ruby: [
            { base: '午', reading: 'ご' },
            { base: '前', reading: 'ぜん' },
            { base: '天', reading: 'てん' },
            { base: '気', reading: 'き' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Rain', vi: 'Mưa' },
              jp: '雨',
              ruby: [{ base: '雨', reading: 'あめ' }]
            },
            {
              id: 'b',
              label: { en: 'Snow', vi: 'Tuyết' },
              jp: '雪',
              ruby: [{ base: '雪', reading: 'ゆき' }]
            },
            {
              id: 'c',
              label: { en: 'Sunny', vi: 'Nắng' },
              jp: '晴れ',
              ruby: [{ base: '晴', reading: 'は' }]
            },
            {
              id: 'd',
              label: { en: 'Windy', vi: 'Gió' },
              jp: '風',
              ruby: [{ base: '風', reading: 'かぜ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'How was the weather at night?', vi: 'Buổi tối thời tiết thế nào?' },
          jp: '夜は どうでしたか。',
          ruby: [{ base: '夜', reading: 'よる' }],
          choices: [
            {
              id: 'a',
              label: { en: 'A little cold', vi: 'Hơi lạnh' },
              jp: '少し 寒かったです',
              ruby: [
                { base: '少', reading: 'すこ' },
                { base: '寒', reading: 'さむ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Very hot', vi: 'Rất nóng' },
              jp: 'とても 暑かったです',
              ruby: [{ base: '暑', reading: 'あつ' }]
            },
            {
              id: 'c',
              label: { en: 'Rainy', vi: 'Mưa' },
              jp: '雨でした',
              ruby: [{ base: '雨', reading: 'あめ' }]
            },
            {
              id: 'd',
              label: { en: 'Warm', vi: 'Ấm' },
              jp: '暖かかったです',
              ruby: [{ base: '暖', reading: 'あたた' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson12-party',
      title: { en: 'The party yesterday', vi: 'Bữa tiệc hôm qua' },
      titleJp: 'きのうの パーティー',
      lines: [
        {
          jp: 'きのう 会社の パーティーに 行きました。',
          romaji: 'Kinō kaisha no pātī ni ikimashita.',
          meaning: {
            en: 'I went to the company party yesterday.',
            vi: 'Hôm qua tôi đi tiệc công ty.'
          },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'とても にぎやかでした。人が たくさん いました。',
          romaji: 'Totemo nigiyaka deshita. Hito ga takusan imashita.',
          meaning: {
            en: 'It was very lively. There were many people.',
            vi: 'Rất náo nhiệt. Có rất nhiều người.'
          },
          ruby: [{ base: '人', reading: 'ひと' }]
        },
        {
          jp: '食べ物も おいしかったです。初めて すき焼きを 食べました。',
          romaji: 'Tabemono mo oishikatta desu. Hajimete sukiyaki o tabemashita.',
          meaning: {
            en: 'The food was delicious too. I ate sukiyaki for the first time.',
            vi: 'Đồ ăn cũng ngon. Lần đầu tôi ăn sukiyaki.'
          },
          ruby: [
            { base: '食', reading: 'た' },
            { base: '物', reading: 'べ' },
            { base: '初', reading: 'はじ' },
            { base: '焼', reading: 'や' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What event did the speaker attend?',
            vi: 'Người nói tham dự sự kiện gì?'
          },
          jp: '何の パーティーに 行きましたか。',
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '行', reading: 'い' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A company party', vi: 'Tiệc công ty' },
              jp: '会社の パーティー',
              ruby: [
                { base: '会', reading: 'かい' },
                { base: '社', reading: 'しゃ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'A festival', vi: 'Lễ hội' },
              jp: '祭り',
              ruby: [{ base: '祭', reading: 'まつ' }]
            },
            {
              id: 'c',
              label: { en: 'A wedding', vi: 'Đám cưới' },
              jp: '結婚式',
              ruby: [
                { base: '結', reading: 'けっ' },
                { base: '婚', reading: 'こん' },
                { base: '式', reading: 'しき' }
              ]
            },
            {
              id: 'd',
              label: { en: 'A class', vi: 'Lớp học' },
              jp: '授業',
              ruby: [
                { base: '授', reading: 'じゅ' },
                { base: '業', reading: 'ぎょう' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How was the party?', vi: 'Bữa tiệc thế nào?' },
          jp: 'パーティーは どうでしたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Very lively', vi: 'Rất náo nhiệt' },
              jp: 'とても にぎやかでした'
            },
            {
              id: 'b',
              label: { en: 'Very quiet', vi: 'Rất yên tĩnh' },
              jp: 'とても 静かでした',
              ruby: [{ base: '静', reading: 'しず' }]
            },
            { id: 'c', label: { en: 'Boring', vi: 'Chán' }, jp: 'つまらなかったです' },
            {
              id: 'd',
              label: { en: 'Empty', vi: 'Vắng' },
              jp: '人が 少なかったです',
              ruby: [
                { base: '人', reading: 'ひと' },
                { base: '少', reading: 'すく' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What did the speaker try for the first time?',
            vi: 'Người nói thử lần đầu món gì?'
          },
          jp: '初めて 何を 食べましたか。',
          ruby: [
            { base: '初', reading: 'はじ' },
            { base: '何', reading: 'なに' },
            { base: '食', reading: 'た' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Sukiyaki', vi: 'Sukiyaki' },
              jp: 'すき焼き',
              ruby: [{ base: '焼', reading: 'や' }]
            },
            { id: 'b', label: { en: 'Tempura', vi: 'Tempura' }, jp: 'てんぷら' },
            { id: 'c', label: { en: 'Sushi', vi: 'Sushi' }, jp: 'すし' },
            { id: 'd', label: { en: 'Curry', vi: 'Cà ri' }, jp: 'カレー' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson12-travel',
      title: { en: 'Comparing cities', vi: 'So sánh các thành phố' },
      titleJp: '町を 比べる',
      titleRuby: [
        { base: '町', reading: 'まち' },
        { base: '比', reading: 'くら' }
      ],
      lines: [
        {
          jp: 'トムさんは 初めて 日本に 来ました。',
          romaji: 'Tomu-san wa hajimete Nihon ni kimashita.',
          meaning: {
            en: 'Tom came to Japan for the first time.',
            vi: 'Tom đến Nhật lần đầu tiên.'
          },
          ruby: [
            { base: '初', reading: 'はじ' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'き' }
          ]
        },
        {
          jp: '大阪と 京都と どちらが 好きですか。',
          romaji: 'Ōsaka to Kyōto to dochira ga suki desu ka.',
          meaning: {
            en: 'Which do you like better, Osaka or Kyoto?',
            vi: 'Osaka và Kyoto, anh thích thành phố nào hơn?'
          },
          ruby: [
            { base: '大', reading: 'おお' },
            { base: '阪', reading: 'さか' },
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          jp: '京都の ほうが 静かですから、好きです。でも 大阪の ほうが 食べ物が おいしいです。',
          romaji:
            'Kyōto no hō ga shizuka desu kara, suki desu. Demo Ōsaka no hō ga tabemono ga oishii desu.',
          meaning: {
            en: 'Kyoto is quieter, so I like it. But the food is better in Osaka.',
            vi: 'Kyoto yên tĩnh hơn nên tôi thích. Nhưng đồ ăn ở Osaka ngon hơn.'
          },
          ruby: [
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '静', reading: 'しず' },
            { base: '好', reading: 'す' },
            { base: '大', reading: 'おお' },
            { base: '阪', reading: 'さか' },
            { base: '食', reading: 'た' },
            { base: '物', reading: 'もの' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Is this Tom\u0027s first visit to Japan?',
            vi: 'Đây có phải lần đầu Tom đến Nhật?'
          },
          jp: 'トムさんは 初めて 日本に 来ましたか。',
          ruby: [
            { base: '初', reading: 'はじ' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'き' }
          ],
          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Đúng' }, jp: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            },
            {
              id: 'd',
              label: { en: 'He lives there', vi: 'Anh ấy sống ở đó' },
              jp: '日本に 住んでいます',
              ruby: [
                { base: '日', reading: 'に' },
                { base: '本', reading: 'ほん' },
                { base: '住', reading: 'す' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Which city is quieter?', vi: 'Thành phố nào yên tĩnh hơn?' },
          jp: 'どちらの ほうが 静かですか。',
          ruby: [{ base: '静', reading: 'しず' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              jp: '京都',
              ruby: [
                { base: '京', reading: 'きょう' },
                { base: '都', reading: 'と' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Osaka', vi: 'Osaka' },
              jp: '大阪',
              ruby: [
                { base: '大', reading: 'おお' },
                { base: '阪', reading: 'さか' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              jp: '東京',
              ruby: [
                { base: '東', reading: 'とう' },
                { base: '京', reading: 'きょう' }
              ]
            },
            { id: 'd', label: { en: 'Both', vi: 'Cả hai' }, jp: 'どちらも' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Which city has better food?', vi: 'Thành phố nào ngon hơn về đồ ăn?' },
          jp: '食べ物は どちらの ほうが おいしいですか。',
          ruby: [
            { base: '食', reading: 'た' },
            { base: '物', reading: 'もの' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Osaka', vi: 'Osaka' },
              jp: '大阪',
              ruby: [
                { base: '大', reading: 'おお' },
                { base: '阪', reading: 'さか' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              jp: '京都',
              ruby: [
                { base: '京', reading: 'きょう' },
                { base: '都', reading: 'と' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Neither', vi: 'Không city nào' },
              jp: 'どちらも おいしくないです'
            },
            {
              id: 'd',
              label: { en: 'Same', vi: 'Như nhau' },
              jp: '同じです',
              ruby: [{ base: '同', reading: 'おな' }]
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
      title: { en: 'Festivals and famous places', vi: 'Lễ hội và địa danh' },
      includeInQuiz: false,
      intro: {
        en: 'Major festivals and landmarks across Japan from the textbook map.',
        vi: 'Các lễ hội và địa danh nổi tiếng trên bản đồ sách giáo khoa.'
      },
      items: [
        {
          kana: 'ぎおんまつり',
          partOfSpeech: 'noun',
          kanji: '祇園祭',
          romaji: 'Gion Matsuri',
          meaning: { en: 'Gion Festival (Kyoto)', vi: 'Lễ hội Gion (Kyoto)' },
          ruby: [
            { base: '祇', reading: 'ぎ' },
            { base: '園', reading: 'おん' },
            { base: '祭', reading: 'まつり' }
          ]
        },
        {
          kana: 'かんだまつり',
          partOfSpeech: 'noun',
          kanji: '神田祭',
          romaji: 'Kanda Matsuri',
          meaning: { en: 'Kanda Festival (Tokyo)', vi: 'Lễ hội Kanda (Tokyo)' },
          ruby: [
            { base: '神', reading: 'かん' },
            { base: '田', reading: 'だ' },
            { base: '祭', reading: 'まつり' }
          ]
        },
        {
          kana: 'てんじんまつり',
          partOfSpeech: 'noun',
          kanji: '天神祭',
          romaji: 'Tenjin Matsuri',
          meaning: { en: 'Tenjin Festival (Osaka)', vi: 'Lễ hội Tenjin (Osaka)' },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '神', reading: 'じん' },
            { base: '祭', reading: 'まつり' }
          ]
        },
        {
          kana: 'ろくおんじ',
          partOfSpeech: 'noun',
          kanji: '鹿苑寺',
          romaji: 'Rokuon-ji',
          meaning: { en: 'Rokuon-ji (Golden Pavilion, Kyoto)', vi: 'Chùa Rokuon (Kinkaku, Kyoto)' },
          ruby: [
            { base: '鹿', reading: 'ろく' },
            { base: '苑', reading: 'おん' },
            { base: '寺', reading: 'じ' }
          ]
        },
        {
          kana: 'ふじさん',
          partOfSpeech: 'noun',
          kanji: '富士山',
          romaji: 'Fuji-san',
          meaning: { en: 'Mount Fuji', vi: 'Núi Phú Sĩ' },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' }
          ]
        },
        {
          kana: 'とうしょうぐう',
          partOfSpeech: 'noun',
          kanji: '東照宮',
          romaji: 'Tōshō-gū',
          meaning: { en: 'Tōshō-gū Shrine (Nikko)', vi: 'Đền Tōshō-gū (Nikko)' },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '照', reading: 'しょう' },
            { base: '宮', reading: 'ぐう' }
          ]
        },
        {
          kana: 'こうきょ',
          partOfSpeech: 'noun',
          kanji: '皇居',
          romaji: 'Kōkyo',
          meaning: { en: 'Imperial Palace (Tokyo)', vi: 'Hoàng cung (Tokyo)' },
          ruby: [
            { base: '皇', reading: 'こう' },
            { base: '居', reading: 'きょ' }
          ]
        },
        {
          kana: 'とうだいじ',
          partOfSpeech: 'noun',
          kanji: '東大寺',
          romaji: 'Tōdai-ji',
          meaning: { en: 'Tōdai-ji Temple (Nara)', vi: 'Chùa Tōdai-ji (Nara)' },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '大', reading: 'だい' },
            { base: '寺', reading: 'じ' }
          ]
        },
        {
          kana: 'げんばくドーム',
          partOfSpeech: 'noun',
          kanji: '原爆ドーム',
          romaji: 'Genbaku Dōmu',
          meaning: { en: 'Atomic Bomb Dome (Hiroshima)', vi: 'Nhà dom Genbaku (Hiroshima)' },
          ruby: [
            { base: '原', reading: 'げん' },
            { base: '爆', reading: 'ばく' }
          ]
        },
        {
          kana: 'ひめじじょう',
          partOfSpeech: 'noun',
          kanji: '姫路城',
          romaji: 'Himeji-jō',
          meaning: { en: 'Himeji Castle', vi: 'Lâu đài Himeji' },
          ruby: [
            { base: '姫', reading: 'ひめ' },
            { base: '路', reading: 'じ' },
            { base: '城', reading: 'じょう' }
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
          kana: 'ホンコン',
          partOfSpeech: 'noun',
          kanji: '香港',
          romaji: 'Honkon',
          meaning: { en: 'Hong Kong', vi: 'Hồng Kông' },
          ruby: [
            { base: '香', reading: 'ホン' },
            { base: '港', reading: 'コン' }
          ]
        },
        {
          kana: 'シンガポール',
          partOfSpeech: 'noun',
          romaji: 'Shingapōru',
          meaning: { en: 'Singapore', vi: 'Singapore' }
        },
        {
          kana: 'エービーシーストア',
          partOfSpeech: 'noun',
          romaji: 'Ēbī Shī Sutoa',
          meaning: { en: 'ABC Store (fictional supermarket)', vi: 'Siêu thị ABC (giả định)' }
        },
        {
          kana: 'ジャパン',
          partOfSpeech: 'noun',
          romaji: 'Japan',
          meaning: { en: 'Japan Store (fictional supermarket)', vi: 'Siêu thị Japan (giả định)' }
        }
      ]
    }
  ]
};
