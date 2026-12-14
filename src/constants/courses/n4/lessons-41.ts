import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 41 (あげる/くれる/もらう, ～てあげる/もらう/くれる). */
export const n4Lesson41: Lesson = {
  id: 'lesson-41',
  number: 41,
  title: {
    en: 'Giving and receiving',
    vi: 'Cho và nhận'
  },
  focus: {
    en: 'Express giving and receiving with あげる/くれる/もらう and ～てあげる/もらう/くれる, including honorific ください and humble いただき.',
    vi: 'Diễn tả cho/nhận với あげる/くれる/もらう và ～てあげる/もらう/くれる, gồm kính ngữ ください và khiêm nhường いただき.'
  },
  vocab: [
    {
      kana: 'いただきます',
      partOfSpeech: 'verb',
      romaji: 'itadakimasu',
      meaning: {
        en: 'to receive (humble of もらいます)',
        vi: 'nhận (khiêm nhường của もらいます)'
      }
    },
    {
      kana: 'くださいます',
      partOfSpeech: 'verb',
      romaji: 'kudasaimasu',
      meaning: {
        en: 'to give (honorific of くれます)',
        vi: 'cho (kính ngữ của くれます)'
      }
    },
    {
      kana: 'やります',
      partOfSpeech: 'verb',
      romaji: 'yarimasu',
      meaning: {
        en: 'to give (to younger, animals, plants)',
        vi: 'cho (người dưới, động vật, thực vật)'
      }
    },
    {
      kana: 'あげます',
      partOfSpeech: 'verb',
      kanji: '上げます',
      romaji: 'agemasu',
      meaning: { en: 'to raise, to give (outward)', vi: 'tăng; cho (chiều ra)' },
      ruby: [{ base: '上', reading: 'あ' }]
    },
    {
      kana: 'さげます',
      partOfSpeech: 'verb',
      kanji: '下げます',
      romaji: 'sagemasu',
      meaning: { en: 'to lower, to reduce (price, temperature)', vi: 'hạ, giảm (giá, nhiệt độ)' },
      ruby: [{ base: '下', reading: 'さ' }]
    },
    {
      kana: 'しんせつにします',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '親切にします',
      romaji: 'shinsetsu ni shimasu',
      meaning: { en: 'to be kind (to someone)', vi: 'đối xử tử tế' },
      ruby: [
        { base: '親', reading: 'しん' },
        { base: '切', reading: 'せつ' }
      ]
    },
    {
      kana: 'かわいい',
      partOfSpeech: 'adjective',
      romaji: 'kawaii',
      meaning: { en: 'cute', vi: 'dễ thương' }
    },
    {
      kana: 'めずらしい',
      partOfSpeech: 'adjective',
      kanji: '珍しい',
      romaji: 'mezurashii',
      meaning: { en: 'rare, unusual', vi: 'hiếm' },
      ruby: [{ base: '珍', reading: 'めずら' }]
    },
    {
      kana: 'おいわい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: 'お祝い',
      romaji: 'o-iwai',
      meaning: { en: 'celebration, congratulatory gift', vi: 'chúc mừng, quà mừng' },
      ruby: [{ base: '祝', reading: 'いわ' }]
    },
    {
      kana: 'おとしだま',
      partOfSpeech: 'noun',
      kanji: 'お年玉',
      romaji: 'o-toshidama',
      meaning: { en: 'New Year gift money', vi: 'tiền mừng tuổi' },
      ruby: [
        { base: '年', reading: 'とし' },
        { base: '玉', reading: 'だま' }
      ]
    },
    {
      kana: 'おみまい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: 'お見舞い',
      romaji: 'o-mimai',
      meaning: { en: 'get-well visit/gift', vi: 'thăm hỏi, quà thăm hỏi' },
      ruby: [
        { base: '見', reading: 'み' },
        { base: '舞', reading: 'ま' }
      ]
    },
    {
      kana: 'きょうみ',
      partOfSpeech: 'noun',
      kanji: '興味',
      romaji: 'kyōmi',
      meaning: {
        en: 'interest (～があります: to be interested in)',
        vi: 'hứng thú (～があります: có quan tâm đến)'
      },
      ruby: [
        { base: '興', reading: 'きょう' },
        { base: '味', reading: 'み' }
      ]
    },
    {
      kana: 'じょうほう',
      partOfSpeech: 'noun',
      kanji: '情報',
      romaji: 'jōhō',
      meaning: { en: 'information', vi: 'thông tin' },
      ruby: [
        { base: '情', reading: 'じょう' },
        { base: '報', reading: 'ほう' }
      ]
    },
    {
      kana: 'ぶんぽう',
      partOfSpeech: 'noun',
      kanji: '文法',
      romaji: 'bunpō',
      meaning: { en: 'grammar', vi: 'ngữ pháp' },
      ruby: [
        { base: '文', reading: 'ぶん' },
        { base: '法', reading: 'ぽう' }
      ]
    },
    {
      kana: 'はつおん',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '発音',
      romaji: 'hatsuon',
      meaning: { en: 'pronunciation', vi: 'phát âm' },
      ruby: [
        { base: '発', reading: 'はつ' },
        { base: '音', reading: 'おん' }
      ]
    },
    {
      kana: 'さる',
      partOfSpeech: 'noun',
      kanji: '猿',
      romaji: 'saru',
      meaning: { en: 'monkey', vi: 'con khỉ' },
      ruby: [{ base: '猿', reading: 'さる' }]
    },
    {
      kana: 'えさ',
      partOfSpeech: 'noun',
      romaji: 'esa',
      meaning: { en: 'feed, pet food', vi: 'thức ăn (cho vật)' }
    },
    {
      kana: 'おもちゃ',
      partOfSpeech: 'noun',
      romaji: 'omocha',
      meaning: { en: 'toy', vi: 'đồ chơi' }
    },
    {
      kana: 'えほん',
      partOfSpeech: 'noun',
      kanji: '絵本',
      romaji: 'ehon',
      meaning: { en: 'picture book', vi: 'sách tranh' },
      ruby: [
        { base: '絵', reading: 'え' },
        { base: '本', reading: 'ほん' }
      ]
    },
    {
      kana: 'えはがき',
      partOfSpeech: 'noun',
      kanji: '絵はがき',
      romaji: 'e-hagaki',
      meaning: { en: 'picture postcard', vi: 'bưu thiếp tranh, bưu thiếp ảnh' },
      ruby: [{ base: '絵', reading: 'え' }]
    },
    {
      kana: 'ドライバー',
      partOfSpeech: 'noun',
      romaji: 'doraibā',
      meaning: { en: 'screwdriver', vi: 'tuốc-nơ-vít' }
    },
    {
      kana: 'ハンカチ',
      partOfSpeech: 'noun',
      romaji: 'hankachi',
      meaning: { en: 'handkerchief', vi: 'khăn tay' }
    },
    {
      kana: 'くつした',
      partOfSpeech: 'noun',
      kanji: '靴下',
      romaji: 'kutsushita',
      meaning: { en: 'socks', vi: 'tất, vớ' },
      ruby: [
        { base: '靴', reading: 'くつ' },
        { base: '下', reading: 'した' }
      ]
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
      kana: 'ようちえん',
      partOfSpeech: 'noun',
      kanji: '幼稚園',
      romaji: 'yōchien',
      meaning: { en: 'kindergarten', vi: 'trường mầm non' },
      ruby: [
        { base: '幼', reading: 'よう' },
        { base: '稚', reading: 'ち' },
        { base: '園', reading: 'えん' }
      ]
    },
    {
      kana: 'だんぼう',
      partOfSpeech: 'noun',
      kanji: '暖房',
      romaji: 'danbō',
      meaning: { en: 'heating', vi: 'máy sưởi, điều hòa chiều nóng' },
      ruby: [
        { base: '暖', reading: 'だん' },
        { base: '房', reading: 'ぼう' }
      ]
    },
    {
      kana: 'れいぼう',
      partOfSpeech: 'noun',
      kanji: '冷房',
      romaji: 'reibō',
      meaning: { en: 'air conditioning (cooling)', vi: 'máy lạnh, điều hòa chiều lạnh' },
      ruby: [
        { base: '冷', reading: 'れい' },
        { base: '房', reading: 'ぼう' }
      ]
    },
    {
      kana: 'おんど',
      partOfSpeech: 'noun',
      kanji: '温度',
      romaji: 'ondo',
      meaning: { en: 'temperature', vi: 'nhiệt độ' },
      ruby: [
        { base: '温', reading: 'おん' },
        { base: '度', reading: 'ど' }
      ]
    },
    {
      kana: 'ひとこと',
      partOfSpeech: 'noun',
      kanji: '一言',
      romaji: 'hitokoto',
      meaning: { en: 'a few words, a word', vi: 'đôi lời' },
      ruby: [
        { base: '一', reading: 'ひと' },
        { base: '言', reading: 'こと' }
      ]
    },
    {
      kana: '～ずつ',
      partOfSpeech: 'suffix',
      romaji: '~zutsu',
      meaning: { en: 'each ~, ~ at a time', vi: 'từng ~' }
    },
    {
      kana: 'ふたり',
      partOfSpeech: 'noun',
      kanji: '二人',
      romaji: 'futari',
      meaning: { en: 'two people, a couple', vi: 'cặp đôi, hai người' },
      ruby: [
        { base: '二', reading: 'ふた' },
        { base: '人', reading: 'り' }
      ]
    },
    {
      kana: 'おたく',
      partOfSpeech: 'noun',
      kanji: 'お宅',
      romaji: 'o-taku',
      meaning: { en: 'your home (honorific)', vi: 'nhà (kính ngữ của うち/いえ)' },
      ruby: [{ base: '宅', reading: 'たく' }]
    },
    {
      kana: 'むかしばなし',
      partOfSpeech: 'noun',
      kanji: '昔話',
      romaji: 'mukashibanashi',
      meaning: { en: 'folk tale', vi: 'truyện cổ tích' },
      ruby: [
        { base: '昔', reading: 'むかし' },
        { base: '話', reading: 'ばなし' }
      ]
    },
    {
      kana: 'たすけます',
      partOfSpeech: 'verb',
      kanji: '助けます',
      romaji: 'tasukemasu',
      meaning: { en: 'to help, to save', vi: 'giúp, giúp đỡ' },
      ruby: [{ base: '助', reading: 'たす' }]
    },
    {
      kana: 'いじめます',
      partOfSpeech: 'verb',
      romaji: 'ijimemasu',
      meaning: { en: 'to bully', vi: 'bắt nạt' }
    },
    {
      kana: 'かめ',
      partOfSpeech: 'noun',
      kanji: '亀',
      romaji: 'kame',
      meaning: { en: 'turtle', vi: 'con rùa' },
      ruby: [{ base: '亀', reading: 'かめ' }]
    },
    {
      kana: 'おひめさま',
      partOfSpeech: 'noun',
      kanji: 'お姫様',
      romaji: 'o-hime-sama',
      meaning: { en: 'princess', vi: 'nàng công chúa' },
      ruby: [
        { base: '姫', reading: 'ひめ' },
        { base: '様', reading: 'さま' }
      ]
    },
    {
      kana: 'くらします',
      partOfSpeech: 'verb',
      kanji: '暮らします',
      romaji: 'kurashimasu',
      meaning: { en: 'to live, to spend life', vi: 'sinh sống' },
      ruby: [{ base: '暮', reading: 'く' }]
    },
    {
      kana: 'りく',
      partOfSpeech: 'noun',
      kanji: '陸',
      romaji: 'riku',
      meaning: { en: 'land, shore', vi: 'đất liền' },
      ruby: [{ base: '陸', reading: 'りく' }]
    },
    {
      kana: 'けむり',
      partOfSpeech: 'noun',
      kanji: '煙',
      romaji: 'kemuri',
      meaning: { en: 'smoke', vi: 'khói' },
      ruby: [{ base: '煙', reading: 'けむり' }]
    },
    {
      kana: 'まっしろ [な]',
      partOfSpeech: 'adjective',
      kanji: '真っ白 [な]',
      romaji: 'masshiro [na]',
      meaning: { en: 'pure white', vi: 'trắng toát' },
      ruby: [
        { base: '真', reading: 'ま' },
        { base: '白', reading: 'しろ' }
      ]
    },
    {
      kana: 'なかみ',
      partOfSpeech: 'noun',
      kanji: '中身',
      romaji: 'nakami',
      meaning: { en: 'contents, inside', vi: 'nội dung bên trong' },
      ruby: [
        { base: '中', reading: 'なか' },
        { base: '身', reading: 'み' }
      ]
    }
  ],
  phrases: [
    {
      kana: 'けっこん おめでとう ございます。',
      partOfSpeech: 'expression',
      kanji: '結婚 おめでとう ございます。',
      romaji: 'Kekkon omedetō gozaimasu.',
      meaning: { en: 'Congratulations on your marriage.', vi: 'Chúc mừng đám cưới.' },
      ruby: [
        { base: '結', reading: 'けっ' },
        { base: '婚', reading: 'こん' }
      ]
    },
    {
      kana: 'どうぞ おしあわせに。',
      partOfSpeech: 'expression',
      kanji: 'どうぞ お幸せに。',
      romaji: 'Dōzo o-shiawase ni.',
      meaning: { en: 'Please be happy together.', vi: 'Chúc hai người hạnh phúc.' },
      ruby: [{ base: '幸', reading: 'しあわ' }]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson41-wedding',
      title: { en: 'Wedding toast', vi: 'Chúc mừng đám cưới' },
      speakers: [
        { id: 'host', name: '司会' },
        { id: 'guests', name: '皆' },
        { id: 'watt', name: 'ワット' },
        { id: 'izumi', name: 'イズミ' }
      ],
      lines: [
        {
          speakerId: 'host',
          jp: 'ワットさん、イズミさん、結婚 おめでとう ございます。では 乾杯！',
          romaji: 'Watto-san, Izumi-san, kekkon omedetō gozaimasu. De wa kanpai!',
          meaning: {
            en: 'Mr. Watt, Ms. Izumi, congratulations on your marriage. A toast!',
            vi: 'Anh Watt, chị Izumi, chúc mừng đám cưới. Nào nâng ly!'
          },
          ruby: [
            { base: '結', reading: 'けっ' },
            { base: '婚', reading: 'こん' },
            { base: '乾', reading: 'かん' },
            { base: '杯', reading: 'ぱい' }
          ]
        },
        {
          speakerId: 'guests',
          jp: '乾杯！',
          romaji: 'Kanpai!',
          meaning: { en: 'Cheers!', vi: 'Nào nâng ly!' },
          ruby: [
            { base: '乾', reading: 'かん' },
            { base: '杯', reading: 'ぱい' }
          ]
        },
        {
          speakerId: 'host',
          jp: '続いて、ゲストの 方から 一言 お願い します。',
          romaji: 'Tsuzuite, gesuto no kata kara hitokoto onegai shimasu.',
          meaning: {
            en: 'Next, we would like a few words from our guests.',
            vi: 'Tiếp theo xin mời các vị khách phát biểu đôi lời chúc mừng.'
          },
          ruby: [
            { base: '続', reading: 'つづ' },
            { base: '方', reading: 'かた' },
            { base: '一', reading: 'ひと' },
            { base: '言', reading: 'こと' },
            { base: '願', reading: 'ねが' }
          ]
        },
        {
          speakerId: 'watt',
          jp: '去年の 夏、ワット先生に 英語を 教えて いただきました。授業は とても 楽しく、実は イズミさんも 同じ クラス だったんです。',
          romaji:
            'Kyonen no natsu, Watto-sensei ni eigo o oshiete itadakimashita. Jugyō wa totemo tanoshiku, jitsu wa Izumi-san mo onaji kurasu datta n desu.',
          meaning: {
            en: 'Last summer Professor Watt taught me English. Class was very fun, and actually Ms. Izumi was in the same class.',
            vi: 'Hè năm ngoái tôi được thầy Watt dạy tiếng Anh. Giờ học rất vui; thực ra chị Izumi cũng cùng lớp.'
          },
          ruby: [
            { base: '去', reading: 'きょ' },
            { base: '年', reading: 'ねん' },
            { base: '夏', reading: 'なつ' },
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '英', reading: 'えい' },
            { base: '語', reading: 'ご' },
            { base: '教', reading: 'おし' },
            { base: '授', reading: 'じゅ' },
            { base: '業', reading: 'ぎょう' },
            { base: '楽', reading: 'たの' },
            { base: '実', reading: 'じつ' },
            { base: '同', reading: 'おな' }
          ]
        },
        {
          speakerId: 'watt',
          jp: '先生は 整理の 本も くださいました。研究室は いつも きれいですから、きっと お宅も 素敵 だと 思います。',
          romaji:
            'Sensei wa seiri no hon mo kudasaimashita. Kenkyūshitsu wa itsumo kirei desu kara, kitto o-taku mo suteki da to omoimasu.',
          meaning: {
            en: 'The professor also gave me a book on organizing. His office is always clean, so I am sure your home is wonderful too.',
            vi: 'Thầy còn tặng tôi cuốn sách về sắp xếp. Phòng nghiên cứu lúc nào cũng sạch sẽ, chắc nhà hai người cũng tuyệt lắm.'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '整', reading: 'せい' },
            { base: '理', reading: 'り' },
            { base: '本', reading: 'ほん' },
            { base: '研', reading: 'けん' },
            { base: '究', reading: 'きゅう' },
            { base: '室', reading: 'しつ' },
            { base: '宅', reading: 'たく' },
            { base: '素', reading: 'す' },
            { base: '敵', reading: 'てき' },
            { base: '思', reading: 'おも' }
          ]
        },
        {
          speakerId: 'watt',
          jp: 'どうぞ お幸せに。',
          romaji: 'Dōzo o-shiawase ni.',
          meaning: { en: 'Please be happy.', vi: 'Xin chúc hai người hạnh phúc.' },
          ruby: [{ base: '幸', reading: 'しあわ' }]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N を あげます / N を くれます / N を もらいます',
      flashcardSentences: [
        {
          jp: '先生に 辞書を いただきました。',
          romaji: 'Sensei ni jisho o itadakimashita.',
          meaning: {
            en: 'I received a dictionary from my teacher. (humble)',
            vi: 'Tôi đã được thầy tặng một cuốn từ điển. (khiêm nhường)'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '辞', reading: 'じ' },
            { base: '書', reading: 'しょ' }
          ]
        },
        {
          jp: '先生が 私に 本を くださいました。',
          romaji: 'Sensei ga watashi ni hon o kudasaimashita.',
          meaning: {
            en: 'My teacher gave me a book. (honorific)',
            vi: 'Thầy giáo đã cho tôi một cuốn sách. (kính ngữ)'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '私', reading: 'わたし' },
            { base: '本', reading: 'ほん' }
          ]
        },
        {
          jp: '毎朝 犬に えさを やります。',
          romaji: 'Maiasa inu ni esa o yarimasu.',
          meaning: { en: 'I feed the dog every morning.', vi: 'Sáng nào tôi cũng cho chó ăn.' },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '朝', reading: 'あさ' },
            { base: '犬', reading: 'いぬ' }
          ]
        }
      ],
      highlights: ['を', 'あげ', 'くれ', 'もら'],
      title: { en: 'Giving and receiving things', vi: 'Cho và nhận đồ vật' },
      explanation: {
        en: 'あげる: I/you give to someone else. くれる: someone gives to me/us. もらう: I receive from someone. Honorific: くださいます (they give to me). Humble: いただきます (I receive).',
        vi: 'あげる: tôi/bạn cho người khác. くれる: ai đó cho tôi/chúng ta. もらう: tôi nhận từ ai. Kính ngữ: くださいます. Khiêm nhường: いただきます.'
      },
      examples: [
        {
          jp: '田中さんが 私に 皿を くれました。',
          romaji: 'Tanaka-san ga watashi ni sara o kuremashita.',
          meaning: { en: 'Mr. Tanaka gave me a plate.', vi: 'Anh Tanaka tặng tôi cái đĩa.' },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '私', reading: 'わたし' },
            { base: '皿', reading: 'さら' }
          ]
        },
        {
          jp: '社長が 私に お土産を くださいました。',
          romaji: 'Shachō ga watashi ni o-miyage o kudasaimashita.',
          meaning: {
            en: 'The company president gave me a souvenir.',
            vi: 'Giám đốc tặng tôi quà.'
          },
          ruby: [
            { base: '社', reading: 'しゃ' },
            { base: '長', reading: 'ちょう' },
            { base: '私', reading: 'わたし' },
            { base: '土', reading: 'み' },
            { base: '産', reading: 'やげ' }
          ]
        },
        {
          jp: 'お母さん、サルに お菓子を あげても いい？',
          romaji: 'Okāsan, saru ni o-kashi o agete mo ii?',
          meaning: {
            en: 'Mom, can I give the monkey some candy?',
            vi: 'Mẹ ơi, con cho khỉ ăn kẹo được không?'
          },
          ruby: [
            { base: '母', reading: 'かあ' },
            { base: '菓', reading: 'か' },
            { base: '子', reading: 'し' }
          ]
        }
      ],
      answers: {
        explanation: {
          en: 'Use やります for giving to children, animals, or plants - more neutral than あげます.',
          vi: 'Dùng やります khi cho trẻ em, động vật, thực vật - trung tính hơn あげます.'
        },
        examples: [
          {
            jp: '……だめよ。「サルに 食べ物を やらないで ください」と 書いて あるでしょう。',
            romaji: '……Dame yo. "Saru ni tabemono o yaranaide kudasai" to kaite aru deshō.',
            meaning: {
              en: '...No. It says "Please do not feed the monkeys," see?',
              vi: '...Không được. Có ghi "Xin đừng cho khỉ ăn" kia kìa.'
            },
            ruby: [
              { base: '食', reading: 'た' },
              { base: '物', reading: 'もの' },
              { base: '書', reading: 'か' }
            ]
          }
        ]
      }
    },
    {
      pattern: '～て あげます / ～て もらいます / ～て くれます',
      flashcardSentences: [
        {
          jp: '友達が 傘を 貸して くれました。',
          romaji: 'Tomodachi ga kasa o kashite kuremashita.',
          meaning: {
            en: 'My friend lent me an umbrella. (the friend is the subject and does it for me)',
            vi: 'Bạn tôi đã cho tôi mượn ô. (bạn là chủ ngữ, làm giúp tôi)'
          },
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '傘', reading: 'かさ' },
            { base: '貸', reading: 'か' }
          ]
        },
        {
          jp: '先生に 作文を 直して いただきました。',
          romaji: 'Sensei ni sakubun o naoshite itadakimashita.',
          meaning: {
            en: 'My teacher corrected my composition for me. (humble)',
            vi: 'Tôi đã được thầy sửa bài văn cho. (khiêm nhường)'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '作', reading: 'さく' },
            { base: '文', reading: 'ぶん' },
            { base: '直', reading: 'なお' }
          ]
        },
        {
          jp: '部長が 駅まで 送って くださいました。',
          romaji: 'Buchō ga eki made okutte kudasaimashita.',
          meaning: {
            en: 'The manager drove me to the station. (honorific)',
            vi: 'Trưởng phòng đã đưa tôi ra ga. (kính ngữ)'
          },
          ruby: [
            { base: '部', reading: 'ぶ' },
            { base: '長', reading: 'ちょう' },
            { base: '駅', reading: 'えき' },
            { base: '送', reading: 'おく' }
          ]
        }
      ],
      highlights: ['て', 'あげ', 'もら', 'くれ'],
      title: { en: 'Giving and receiving actions', vi: 'Cho và nhận hành vi' },
      explanation: {
        en: 'Te-form + あげる / もらう / くれる turns an action into a favor, with the same direction as giving things: あげる = I do it for someone else; もらう = I have someone do it for me (the doer takes に); くれる = someone does it for me (the doer takes が). For example: 部長が 報告書を 直して くれました = 部長に 報告書を 直して もらいました (the manager corrected my report).',
        vi: 'Thể て + あげる / もらう / くれる biến một hành động thành việc giúp, cùng hướng với động từ cho nhận đồ vật: あげる = tôi làm giúp người khác; もらう = tôi được người khác làm cho (người làm đi với に); くれる = người khác làm cho tôi (người làm đi với が). Ví dụ: 部長が 報告書を 直して くれました = 部長に 報告書を 直して もらいました (trưởng phòng đã sửa báo cáo giúp tôi).'
      },
      explanationRuby: [
        { base: '部', reading: 'ぶ' },
        { base: '長', reading: 'ちょう' },
        { base: '報', reading: 'ほう' },
        { base: '告', reading: 'こく' },
        { base: '書', reading: 'しょ' },
        { base: '直', reading: 'なお' },
        { base: '部', reading: 'ぶ' },
        { base: '長', reading: 'ちょう' },
        { base: '報', reading: 'ほう' },
        { base: '告', reading: 'こく' },
        { base: '書', reading: 'しょ' },
        { base: '直', reading: 'なお' }
      ],
      examples: [
        {
          jp: '課長が 車を 直して くれました。',
          romaji: 'Kachō ga kuruma o naoshite kuremashita.',
          meaning: {
            en: 'The section chief fixed my car for me.',
            vi: 'Trưởng phòng sửa xe cho tôi.'
          },
          ruby: [
            { base: '課', reading: 'か' },
            { base: '長', reading: 'ちょう' },
            { base: '車', reading: 'くるま' },
            { base: '直', reading: 'なお' }
          ]
        },
        {
          jp: '妻が 茶道を 教えて くれました。',
          romaji: 'Tsuma ga sadō o oshiete kuremashita.',
          meaning: { en: 'My wife taught me tea ceremony.', vi: 'Vợ tôi dạy trà đạo cho tôi.' },
          ruby: [
            { base: '妻', reading: 'つま' },
            { base: '茶', reading: 'さ' },
            { base: '道', reading: 'どう' },
            { base: '教', reading: 'おし' }
          ]
        },
        {
          jp: '息子に 紙の 飛行機を 作って あげました。',
          romaji: 'Musuko ni kami no hikōki o tsukutte agemashita.',
          meaning: {
            en: 'I made a paper airplane for my son.',
            vi: 'Tôi làm máy bay giấy cho con trai.'
          },
          ruby: [
            { base: '息', reading: 'むす' },
            { base: '子', reading: 'こ' },
            { base: '紙', reading: 'かみ' },
            { base: '飛', reading: 'ひ' },
            { base: '行', reading: 'い' },
            { base: '機', reading: 'き' },
            { base: '作', reading: 'つく' }
          ]
        }
      ]
    },
    {
      pattern: '～て ください / ～ていただけませんか',
      flashcardSentences: [
        {
          jp: 'すみません、写真を 撮って いただけませんか。',
          romaji: 'Sumimasen, shashin o totte itadakemasen ka.',
          meaning: {
            en: 'Excuse me, could you take a photo for me? (very polite request)',
            vi: 'Xin lỗi, anh có thể chụp giúp tôi một tấm ảnh được không? (nhờ rất lịch sự)'
          },
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '撮', reading: 'と' }
          ]
        }
      ],
      highlights: ['て', 'ください'],
      title: { en: 'Honorific favors (てください)', vi: 'Nhờ vả kính ngữ (てください)' },
      explanation: {
        en: '～て ください is an ordinary request or instruction. When asking someone above you, the more polite ～て いただけませんか is better. For example: 新しい コピー機の 使い方を 教えて いただけませんか.',
        vi: '～て ください là lời nhờ hoặc chỉ dẫn thông thường. Khi nhờ người trên, nên dùng ～て いただけませんか cho lịch sự hơn. Ví dụ: 新しい コピー機の 使い方を 教えて いただけませんか.'
      },
      explanationRuby: [
        { base: '新', reading: 'あたら' },
        { base: '機', reading: 'き' },
        { base: '使', reading: 'つか' },
        { base: '方', reading: 'かた' },
        { base: '教', reading: 'おし' }
      ],
      examples: [
        {
          jp: '新しい コピー機の 使い方を 教えて ください。',
          romaji: 'Atarashii kopī-ki no tsukaikata o oshiete kudasai.',
          meaning: {
            en: 'Please teach me how to use the new copier.',
            vi: 'Anh/chị chỉ cho tôi cách dùng máy photocopy mới được không?'
          },
          ruby: [
            { base: '新', reading: 'あたら' },
            { base: '機', reading: 'き' },
            { base: '使', reading: 'つか' },
            { base: '方', reading: 'かた' },
            { base: '教', reading: 'おし' }
          ]
        }
      ]
    },
    {
      pattern: 'N に V-て あげます (commemorative)',
      flashcardSentences: [
        {
          jp: '誕生日の お祝いに 時計を もらいました。',
          romaji: 'Tanjōbi no oiwai ni tokei o moraimashita.',
          meaning: {
            en: 'I got a watch as a birthday present.',
            vi: 'Tôi được tặng đồng hồ nhân dịp sinh nhật.'
          },
          ruby: [
            { base: '誕', reading: 'たん' },
            { base: '生', reading: 'じょう' },
            { base: '日', reading: 'び' },
            { base: '祝', reading: 'いわ' },
            { base: '時', reading: 'と' },
            { base: '計', reading: 'けい' }
          ]
        }
      ],
      highlights: ['に', 'て', 'あげ'],
      title: {
        en: 'Doing something as a gift (に...てあげる)',
        vi: 'Làm quà kỷ niệm (に...てあげる)'
      },
      explanation: {
        en: 'に before てあげる can mark doing something as a gift or memorial. For example: 結婚の お祝いに 皿を あげます, 北海道旅行の お土産に 人形を 買いました.',
        vi: 'に trước てあげる có thể chỉ làm gì như quà/kỷ niệm. Ví dụ: 結婚の お祝いに 皿を あげます, 北海道旅行の お土産に 人形を 買いました.'
      },
      explanationRuby: [
        { base: '結', reading: 'けっ' },
        { base: '婚', reading: 'こん' },
        { base: '祝', reading: 'いわ' },
        { base: '皿', reading: 'さら' },
        { base: '北', reading: 'ほっ' },
        { base: '海', reading: 'うみ' },
        { base: '道', reading: 'どう' },
        { base: '旅', reading: 'りょ' },
        { base: '行', reading: 'い' },
        { base: '土', reading: 'み' },
        { base: '産', reading: 'やげ' },
        { base: '人', reading: 'にん' },
        { base: '形', reading: 'ぎょう' },
        { base: '買', reading: 'か' },
        { base: '結', reading: 'けっ' },
        { base: '婚', reading: 'こん' },
        { base: '祝', reading: 'いわ' },
        { base: '皿', reading: 'さら' },
        { base: '北', reading: 'ほっ' },
        { base: '海', reading: 'うみ' },
        { base: '道', reading: 'どう' },
        { base: '旅', reading: 'りょ' },
        { base: '行', reading: 'い' },
        { base: '土', reading: 'み' },
        { base: '産', reading: 'やげ' },
        { base: '人', reading: 'にん' },
        { base: '形', reading: 'ぎょう' },
        { base: '買', reading: 'か' }
      ],
      examples: [
        {
          jp: '田中さんが 結婚の お祝いに この 皿を くださいました。',
          romaji: 'Tanaka-san ga kekkon no o-iwai ni kono sara o kudasaimashita.',
          meaning: {
            en: 'Mr. Tanaka gave us this plate as a wedding gift.',
            vi: 'Anh Tanaka tặng tôi cái đĩa này làm quà cưới.'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '結', reading: 'けっ' },
            { base: '婚', reading: 'こん' },
            { base: '祝', reading: 'いわ' },
            { base: '皿', reading: 'さら' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson41-urashima',
      title: { en: 'The turtle and the fisherman', vi: 'Chàng trai và con rùa' },
      titleJp: '亀と 男の子',
      titleRuby: [
        { base: '亀', reading: 'かめ' },
        { base: '男', reading: 'おとこ' },
        { base: '子', reading: 'こ' }
      ],
      lines: [
        {
          jp: 'むかし、優しい 男の子が いました。子どもたちに いじめられた 亀を 助けて あげました。',
          romaji:
            'Mukashi, yasashii otoko no ko ga imashita. Kodomotachi ni ijimerareta kame o tasukete agemashita.',
          meaning: {
            en: 'Long ago there was a kind boy. He helped a turtle that children were bullying.',
            vi: 'Ngày xưa có chàng trai hiền lành. Anh giúp con rùa bị bọn trẻ bắt nạt.'
          },
          ruby: [
            { base: '優', reading: 'やさ' },
            { base: '男', reading: 'おとこ' },
            { base: '子', reading: 'こ' },
            { base: '子', reading: 'こ' },
            { base: '亀', reading: 'かめ' },
            { base: '助', reading: 'たす' }
          ]
        },
        {
          jp: '亀は お礼に 男の子を 海の 宮殿へ 連れて 行き、お姫様に 会わせて くれました。',
          romaji:
            'Kame wa o-rei ni otoko no ko o umi no kyūden e tsurete iki, o-hime-sama ni awasete kuremashita.',
          meaning: {
            en: 'The turtle took the boy to a palace under the sea as thanks and let him meet the princess.',
            vi: 'Con rùa đưa chàng tới cung điện dưới biển để cảm ơn và giới thiệu với nàng công chúa.'
          },
          ruby: [
            { base: '亀', reading: 'かめ' },
            { base: '礼', reading: 'れい' },
            { base: '男', reading: 'おとこ' },
            { base: '子', reading: 'こ' },
            { base: '海', reading: 'うみ' },
            { base: '宮', reading: 'きゅう' },
            { base: '殿', reading: 'でん' },
            { base: '連', reading: 'つ' },
            { base: '行', reading: 'い' },
            { base: '姫', reading: 'ひめ' },
            { base: '様', reading: 'さま' },
            { base: '会', reading: 'あ' }
          ]
        },
        {
          jp: '男の子は 楽しく 暮らしましたが、やがて 陸の ことを 思い出し、箱の 中身を 開けて しまいました。',
          romaji:
            'Otoko no ko wa tanoshiku kurashimashita ga, yagate riku no koto o omoidashi, hako no nakami o akete shimaimashita.',
          meaning: {
            en: 'The boy lived happily, but eventually remembered the land, opened the box, and...',
            vi: 'Chàng sống vui vẻ, nhưng rồi nhớ đất liền, mở hộp ra và...'
          },
          ruby: [
            { base: '男', reading: 'おとこ' },
            { base: '子', reading: 'こ' },
            { base: '楽', reading: 'たの' },
            { base: '暮', reading: 'く' },
            { base: '陸', reading: 'りく' },
            { base: '思', reading: 'おも' },
            { base: '出', reading: 'だ' },
            { base: '箱', reading: 'はこ' },
            { base: '中', reading: 'なか' },
            { base: '身', reading: 'み' },
            { base: '開', reading: 'あ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What did the boy do for the turtle?',
            vi: 'Chàng trai giúp con rùa thế nào?'
          },
          jp: '男の子は 亀を どう しましたか。',
          ruby: [
            { base: '男', reading: 'おとこ' },
            { base: '子', reading: 'こ' },
            { base: '亀', reading: 'かめ' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Saved it from bullying', vi: 'Cứu khỏi bị bắt nạt' },
              jp: 'いじめから 助けました',
              ruby: [{ base: '助', reading: 'たす' }]
            },
            {
              id: 'b',
              label: { en: 'Sold it at a shop', vi: 'Bán ở cửa hàng' },
              jp: '店で 売りました',
              ruby: [
                { base: '店', reading: 'みせ' },
                { base: '売', reading: 'う' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Measured its weight', vi: 'Cân trọng lượng' },
              jp: '重さを 測りました',
              ruby: [
                { base: '重', reading: 'おも' },
                { base: '測', reading: 'はか' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Taught it grammar', vi: 'Dạy ngữ pháp' },
              jp: '文法を 教えました',
              ruby: [
                { base: '文', reading: 'ぶん' },
                { base: '法', reading: 'ぽう' },
                { base: '教', reading: 'おし' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What did the turtle do in return?', vi: 'Con rùa đáp lại thế nào?' },
          jp: '亀は お礼に 何を しましたか。',
          ruby: [
            { base: '亀', reading: 'かめ' },
            { base: '礼', reading: 'れい' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Took him to a sea palace', vi: 'Đưa tới cung điện dưới biển' },
              jp: '海の 宮殿へ 連れて 行きました',
              ruby: [
                { base: '海', reading: 'うみ' },
                { base: '宮', reading: 'きゅう' },
                { base: '殿', reading: 'でん' },
                { base: '連', reading: 'つ' },
                { base: '行', reading: 'い' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Gave him a screwdriver', vi: 'Tặng tuốc-nơ-vít' },
              jp: 'ドライバーを くれました'
            },
            {
              id: 'c',
              label: { en: 'Fixed his car', vi: 'Sửa xe cho anh' },
              jp: '車を 直しました',
              ruby: [
                { base: '車', reading: 'くるま' },
                { base: '直', reading: 'なお' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Sent a weather forecast', vi: 'Gửi dự báo thời tiết' },
              jp: '天気予報を 送りました',
              ruby: [
                { base: '天', reading: 'てん' },
                { base: '気', reading: 'き' },
                { base: '予', reading: 'よ' },
                { base: '報', reading: 'ほう' },
                { base: '送', reading: 'おく' }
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
      kind: 'list',
      title: { en: 'Useful services', vi: 'Thông tin bổ ích' },
      introTerm: {
        jp: '便利情報',
        ruby: [
          { base: '便', reading: 'べん' },
          { base: '利', reading: 'り' },
          { base: '情', reading: 'じょう' },
          { base: '報', reading: 'ほう' }
        ]
      },
      layout: 'stacked',
      rows: [
        {
          jp: '貸衣装',
          ruby: [
            { base: '貸', reading: 'か' },
            { base: '衣', reading: 'い' },
            { base: '装', reading: 'しょう' }
          ],
          meaning: { en: 'Formal wear rental', vi: 'Trang phục cho thuê' }
        },
        {
          jp: '民宿',
          ruby: [
            { base: '民', reading: 'みん' },
            { base: '宿', reading: 'しゅく' }
          ],
          meaning: { en: 'Family-run inn', vi: 'Nhà nghỉ gia đình' }
        },
        {
          jp: 'レンタルサービス',
          meaning: { en: 'Rental service', vi: 'Dịch vụ cho thuê' }
        },
        {
          jp: '便利屋',
          ruby: [
            { base: '便', reading: 'べん' },
            { base: '利', reading: 'り' },
            { base: '屋', reading: 'や' }
          ],
          meaning: { en: 'Handyman / errand service', vi: 'Dịch vụ giúp việc' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          kana: 'うらしまたろう',
          partOfSpeech: 'noun',
          kanji: '浦島太郎',
          romaji: 'Urashima Tarō',
          meaning: {
            en: 'Urashima Taro (folk tale hero)',
            vi: 'Urashima Taro (nhân vật truyện cổ tích)'
          },
          ruby: [
            { base: '浦', reading: 'うら' },
            { base: '島', reading: 'しま' },
            { base: '太', reading: 'た' },
            { base: '郎', reading: 'ろう' }
          ]
        }
      ]
    }
  ]
};
