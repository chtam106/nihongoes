import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 38 (の nominalization, 知っていますか, 時, ～のに). */
export const n4Lesson38: Lesson = {
  id: 'lesson-38',
  number: 38,
  title: {
    en: 'Turning actions into nouns with の',
    vi: 'Dùng の làm danh từ'
  },
  focus: {
    en: 'Turn actions into topics with の, ask whether someone knows with 知っていますか, state when with 時, and express contrast with ～のに.',
    vi: 'Biến hành động thành chủ đề với の, hỏi biết hay không với 知っていますか, nói thời điểm với 時, và đối lập với ～のに.'
  },
  vocab: [
    {
      kana: 'さんかします',
      partOfSpeech: 'verb',
      kanji: '参加します',
      romaji: 'sanka shimasu',
      meaning: { en: 'to participate [旅行に～: in a trip]', vi: 'tham gia [~ đi du lịch]' },
      ruby: [
        { base: '参', reading: 'さん' },
        { base: '加', reading: 'か' }
      ]
    },
    {
      kana: 'そだてます',
      partOfSpeech: 'verb',
      kanji: '育てます',
      romaji: 'sodatemasu',
      meaning: { en: 'to raise, to bring up', vi: 'chăm sóc, nuôi dưỡng' },
      ruby: [{ base: '育', reading: 'そだ' }]
    },
    {
      kana: 'はこびます',
      partOfSpeech: 'verb',
      kanji: '運びます',
      romaji: 'hakobimasu',
      meaning: { en: 'to carry, to transport', vi: 'vận chuyển' },
      ruby: [{ base: '運', reading: 'はこ' }]
    },
    {
      kana: 'にゅういんします',
      partOfSpeech: 'verb',
      kanji: '入院します',
      romaji: 'nyūin shimasu',
      meaning: { en: 'to be hospitalized', vi: 'nhập viện' },
      ruby: [
        { base: '入', reading: 'にゅう' },
        { base: '院', reading: 'いん' }
      ]
    },
    {
      kana: 'たいいんします',
      partOfSpeech: 'verb',
      kanji: '退院します',
      romaji: 'taiin shimasu',
      meaning: { en: 'to leave the hospital', vi: 'ra viện' },
      ruby: [
        { base: '退', reading: 'たい' },
        { base: '院', reading: 'いん' }
      ]
    },
    {
      kana: 'いれます',
      partOfSpeech: 'verb',
      kanji: '入れます',
      romaji: 'iremasu',
      meaning: { en: 'to turn on [電源を～: power]', vi: 'bật [điện nguồn]' },
      ruby: [{ base: '入', reading: 'い' }]
    },
    {
      kana: 'きります',
      partOfSpeech: 'verb',
      kanji: '切ります',
      romaji: 'kirimasu',
      meaning: { en: 'to turn off [電源を～: power]', vi: 'tắt [điện nguồn]' },
      ruby: [{ base: '切', reading: 'き' }]
    },
    {
      kana: 'かけます',
      partOfSpeech: 'verb',
      kanji: '掛けます',
      romaji: 'kakemasu',
      meaning: { en: 'to lock [かぎを～: a key]', vi: 'khóa [ổ khóa]' },
      ruby: [{ base: '掛', reading: 'か' }]
    },
    {
      kana: 'つきます',
      partOfSpeech: 'verb',
      romaji: 'tsukimasu',
      meaning: { en: 'to lie [うそを～: a lie]', vi: 'nói [うそを～: dối]' }
    },
    {
      kana: 'きもちがいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'noun' },
      kanji: '気持ちがいい',
      romaji: 'kimochi ga ii',
      meaning: { en: 'to feel good, pleasant', vi: 'tâm trạng sảng khoái, tốt' },
      ruby: [
        { base: '気', reading: 'き' },
        { base: '持', reading: 'も' }
      ]
    },
    {
      kana: 'きもちがわるい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'noun' },
      kanji: '気持ちが悪い',
      romaji: 'kimochi ga warui',
      meaning: { en: 'to feel bad, unpleasant', vi: 'tâm trạng không tốt' },
      ruby: [
        { base: '気', reading: 'き' },
        { base: '持', reading: 'も' },
        { base: '悪', reading: 'わる' }
      ]
    },
    {
      kana: 'おおきな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      kanji: '大きな',
      romaji: 'ōkina',
      meaning: { en: 'big, large (attributive)', vi: '~ lớn, ~ to' },
      ruby: [{ base: '大', reading: 'おお' }]
    },
    {
      kana: 'ちいさな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      kanji: '小さな',
      romaji: 'chiisana',
      meaning: { en: 'small, little (attributive)', vi: '~ bé, ~ nhỏ' },
      ruby: [{ base: '小', reading: 'ちい' }]
    },
    {
      kana: 'あかちゃん',
      partOfSpeech: 'noun',
      kanji: '赤ちゃん',
      romaji: 'akachan',
      meaning: { en: 'baby', vi: 'em bé' },
      ruby: [{ base: '赤', reading: 'あか' }]
    },
    {
      kana: 'しょうがっこう',
      partOfSpeech: 'noun',
      kanji: '小学校',
      romaji: 'shōgakkō',
      meaning: { en: 'elementary school', vi: 'trường tiểu học' },
      ruby: [
        { base: '小', reading: 'しょう' },
        { base: '学', reading: 'がっ' },
        { base: '校', reading: 'こう' }
      ]
    },
    {
      kana: 'ちゅうがっこう',
      partOfSpeech: 'noun',
      kanji: '中学校',
      romaji: 'chūgakkō',
      meaning: { en: 'junior high school', vi: 'trường trung học cơ sở' },
      ruby: [
        { base: '中', reading: 'ちゅう' },
        { base: '学', reading: 'がっ' },
        { base: '校', reading: 'こう' }
      ]
    },
    {
      kana: 'えきまえ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      kanji: '駅前',
      romaji: 'ekimae',
      meaning: { en: 'in front of the station', vi: 'trước ga' },
      ruby: [
        { base: '駅', reading: 'えき' },
        { base: '前', reading: 'まえ' }
      ]
    },
    {
      kana: 'かいがん',
      partOfSpeech: 'noun',
      kanji: '海岸',
      romaji: 'kaigan',
      meaning: { en: 'coast, seashore', vi: 'bờ biển' },
      ruby: [
        { base: '海', reading: 'かい' },
        { base: '岸', reading: 'がん' }
      ]
    },
    {
      kana: 'こうじょう',
      partOfSpeech: 'noun',
      kanji: '工場',
      romaji: 'kōjō',
      meaning: { en: 'factory', vi: 'nhà máy' },
      ruby: [
        { base: '工', reading: 'こう' },
        { base: '場', reading: 'じょう' }
      ]
    },
    {
      kana: 'むら',
      partOfSpeech: 'noun',
      kanji: '村',
      romaji: 'mura',
      meaning: { en: 'village', vi: 'làng' },
      ruby: [{ base: '村', reading: 'むら' }]
    },
    {
      kana: 'かな',
      partOfSpeech: 'noun',
      romaji: 'kana',
      meaning: { en: 'kana script', vi: 'chữ kana' }
    },
    {
      kana: 'ゆびわ',
      partOfSpeech: 'noun',
      kanji: '指輪',
      romaji: 'yubiwa',
      meaning: { en: 'ring (jewelry)', vi: 'chiếc nhẫn' },
      ruby: [
        { base: '指', reading: 'ゆび' },
        { base: '輪', reading: 'わ' }
      ]
    },
    {
      kana: 'でんげん',
      partOfSpeech: 'noun',
      kanji: '電源',
      romaji: 'dengen',
      meaning: { en: 'power source, power switch', vi: 'điện nguồn' },
      ruby: [
        { base: '電', reading: 'でん' },
        { base: '源', reading: 'げん' }
      ]
    },
    {
      kana: 'しゅうかん',
      partOfSpeech: 'noun',
      kanji: '習慣',
      romaji: 'shūkan',
      meaning: { en: 'habit, custom', vi: 'thói quen, tập quán' },
      ruby: [
        { base: '習', reading: 'しゅう' },
        { base: '慣', reading: 'かん' }
      ]
    },
    {
      kana: 'けんこう',
      partOfSpeech: 'noun',
      kanji: '健康',
      romaji: 'kenkō',
      meaning: { en: 'health', vi: 'sức khỏe' },
      ruby: [
        { base: '健', reading: 'けん' },
        { base: '康', reading: 'こう' }
      ]
    },
    {
      kana: '～せい',
      partOfSpeech: 'suffix',
      kanji: '～製',
      romaji: '~sei',
      meaning: { en: 'made in ~', vi: 'hàng ~' },
      ruby: [{ base: '製', reading: 'せい' }]
    },
    {
      kana: 'おととし',
      partOfSpeech: 'noun',
      romaji: 'ototoshi',
      meaning: { en: 'the year before last', vi: 'năm kia' }
    },
    {
      kana: 'いけない',
      partOfSpeech: 'interjection',
      romaji: 'ikenai',
      meaning: {
        en: 'Oh no (when making a mistake)',
        vi: '[A,] không được rồi (khi làm nhầm)'
      }
    },
    {
      kana: 'おさきに',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'expression' },
      kanji: 'お先に',
      romaji: 'osaki ni',
      meaning: { en: 'before you (I am leaving first)', vi: 'Tôi (xin phép) về trước' },
      ruby: [{ base: '先', reading: 'さき' }]
    },
    {
      kana: 'かいらん',
      partOfSpeech: 'noun',
      kanji: '回覧',
      romaji: 'kairan',
      meaning: { en: 'office circular, notice sheet', vi: 'tài liệu thông báo' },
      ruby: [
        { base: '回', reading: 'かい' },
        { base: '覧', reading: 'らん' }
      ]
    },
    {
      kana: 'けんきゅうしつ',
      partOfSpeech: 'noun',
      kanji: '研究室',
      romaji: 'kenkyūshitsu',
      meaning: { en: "research office, professor's office", vi: 'phòng nghiên cứu' },
      ruby: [
        { base: '研', reading: 'けん' },
        { base: '究', reading: 'きゅう' },
        { base: '室', reading: 'しつ' }
      ]
    },
    {
      kana: 'きちんと',
      partOfSpeech: 'adverb',
      romaji: 'kichinto',
      meaning: { en: 'neatly, properly', vi: 'ngay ngắn' }
    },
    {
      kana: 'せいりします',
      partOfSpeech: 'verb',
      kanji: '整理します',
      romaji: 'seiri shimasu',
      meaning: { en: 'to organize, to tidy up', vi: 'sắp xếp' },
      ruby: [
        { base: '整', reading: 'せい' },
        { base: '理', reading: 'り' }
      ]
    },
    {
      kana: 'ほうほう',
      partOfSpeech: 'noun',
      kanji: '方法',
      romaji: 'hōhō',
      meaning: { en: 'method, way', vi: 'phương pháp' },
      ruby: [
        { base: '方', reading: 'ほう' },
        { base: '法', reading: 'ほう' }
      ]
    },
    {
      kana: '～という',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      romaji: '~to iu',
      meaning: { en: 'called ~, named ~', vi: 'có tên gọi là ~' }
    },
    {
      kana: 'はんこ',
      partOfSpeech: 'noun',
      kanji: '判子',
      romaji: 'hanko',
      meaning: { en: 'personal seal, stamp', vi: 'con dấu' },
      ruby: [
        { base: '判', reading: 'はん' },
        { base: '子', reading: 'こ' }
      ]
    },
    {
      kana: 'おします',
      partOfSpeech: 'verb',
      kanji: '押します',
      romaji: 'oshimasu',
      meaning: { en: 'to press, to stamp [判子を～]', vi: 'đóng [dấu]' },
      ruby: [{ base: '押', reading: 'お' }]
    },
    {
      kana: 'ふたご',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '双子',
      romaji: 'futago',
      meaning: { en: 'twins', vi: 'sinh đôi' },
      ruby: [
        { base: '双', reading: 'ふた' },
        { base: '子', reading: 'ご' }
      ]
    },
    {
      kana: 'しまい',
      partOfSpeech: 'noun',
      kanji: '姉妹',
      romaji: 'shimai',
      meaning: { en: 'sisters', vi: 'chị em' },
      ruby: [
        { base: '姉', reading: 'しま' },
        { base: '妹', reading: 'い' }
      ]
    },
    {
      kana: 'にています',
      partOfSpeech: 'verb',
      kanji: '似ています',
      romaji: 'nite imasu',
      meaning: { en: 'to resemble, to look like', vi: 'giống' },
      ruby: [{ base: '似', reading: 'に' }]
    },
    {
      kana: 'せいかく',
      partOfSpeech: 'noun',
      kanji: '性格',
      romaji: 'seikaku',
      meaning: { en: 'personality, character', vi: 'tính cách' },
      ruby: [
        { base: '性', reading: 'せい' },
        { base: '格', reading: 'かく' }
      ]
    },
    {
      kana: 'おとなしい',
      partOfSpeech: 'adjective',
      romaji: 'otonashii',
      meaning: { en: 'quiet, gentle', vi: 'ngoan ngoãn' }
    },
    {
      kana: 'やさしい',
      partOfSpeech: 'adjective',
      kanji: '優しい',
      romaji: 'yasashii',
      meaning: { en: 'kind, gentle', vi: 'hiền lành' },
      ruby: [{ base: '優', reading: 'やさ' }]
    },
    {
      kana: 'じかんがたちます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      kanji: '時間がたちます',
      romaji: 'jikan ga tachimasu',
      meaning: { en: 'time passes', vi: 'thời gian trôi' },
      ruby: [
        { base: '時', reading: 'じ' },
        { base: '間', reading: 'かん' }
      ]
    },
    {
      kana: 'きがつよい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'adjective', vi: 'noun' },
      kanji: '気が強い',
      romaji: 'ki ga tsuyoi',
      meaning: { en: 'strong-willed', vi: 'tính cách mạnh mẽ' },
      ruby: [
        { base: '気', reading: 'き' },
        { base: '強', reading: 'つよ' }
      ]
    },
    {
      kana: 'けんかします',
      partOfSpeech: 'verb',
      romaji: 'kenka shimasu',
      meaning: { en: 'to quarrel', vi: 'cãi nhau' }
    },
    {
      kana: 'ふしぎ [な]',
      partOfSpeech: 'adjective',
      kanji: '不思議 [な]',
      romaji: 'fushigi [na]',
      meaning: { en: 'strange, mysterious', vi: 'kỳ lạ' },
      ruby: [
        { base: '不', reading: 'ふ' },
        { base: '思', reading: 'し' },
        { base: '議', reading: 'ぎ' }
      ]
    },
    {
      kana: 'ねんれい',
      partOfSpeech: 'noun',
      kanji: '年齢',
      romaji: 'nenrei',
      meaning: { en: 'age', vi: 'tuổi tác' },
      ruby: [
        { base: '年', reading: 'ねん' },
        { base: '齢', reading: 'れい' }
      ]
    },
    {
      kana: 'しかた',
      partOfSpeech: 'noun',
      kanji: '仕方',
      romaji: 'shikata',
      meaning: { en: 'way of doing, method', vi: 'cách làm' },
      ruby: [
        { base: '仕', reading: 'し' },
        { base: '方', reading: 'かた' }
      ]
    }
  ],
  phrases: [
    {
      kana: 'せいり する のが すき なんです。',
      partOfSpeech: 'expression',
      kanji: '整理 する のが 好き なんです。',
      romaji: 'Seiri suru no ga suki nan desu.',
      meaning: { en: 'I like tidying up.', vi: 'Tôi thích dọn dẹp.' },
      ruby: [
        { base: '整', reading: 'せい' },
        { base: '理', reading: 'り' },
        { base: '好', reading: 'す' }
      ]
    },
    {
      kana: 'おさきに しつれいします。',
      partOfSpeech: 'expression',
      kanji: 'お先に 失礼します。',
      romaji: 'Osaki ni shitsurei shimasu.',
      meaning: { en: 'Excuse me for leaving before you.', vi: 'Tôi xin phép về trước.' },
      ruby: [
        { base: '先', reading: 'さき' },
        { base: '失', reading: 'しつ' },
        { base: '礼', reading: 'れい' }
      ]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson38-watt',
      title: { en: 'A tidy professor', vi: 'Giáo sư gọn gàng' },
      speakers: [
        { id: 'staff', name: '大学職員' },
        { id: 'watt', name: 'ワット' }
      ],
      lines: [
        {
          speakerId: 'staff',
          jp: 'ワット先生、こちら 回覧です。',
          romaji: 'Watto-sensei, kochira kairan desu.',
          meaning: {
            en: 'Professor Watt, here is the office circular.',
            vi: 'Thầy Watt, đây là tập thông báo.'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'う' },
            { base: '回', reading: 'かい' },
            { base: '覧', reading: 'らん' }
          ]
        },
        {
          speakerId: 'watt',
          jp: 'あ、どうも。判子を 押す のを 手伝って ください。',
          romaji: 'A, dōmo. Hanko o osu no o tetsudatte kudasai.',
          meaning: {
            en: 'Oh, thank you. Please help me stamp my seal.',
            vi: 'Ờ, cảm ơn chị. Chi giúp tôi đóng dấu nhé.'
          },
          ruby: [
            { base: '判', reading: 'はん' },
            { base: '子', reading: 'こ' },
            { base: '押', reading: 'お' },
            { base: '手', reading: 'て' },
            { base: '伝', reading: 'つだ' }
          ]
        },
        {
          speakerId: 'staff',
          jp: '研究室は いつも きれいですね。整理する のが お上手ですね。',
          romaji: 'Kenkyūshitsu wa itsumo kirei desu ne. Seiri suru no ga o-jōzu desu ne.',
          meaning: {
            en: 'Your office is always neat. You are good at organizing.',
            vi: 'Phòng nghiên cứu lúc nào cũng ngăn nắp. Thầy khéo sắp xếp nhỉ.'
          },
          ruby: [
            { base: '研', reading: 'けん' },
            { base: '究', reading: 'きゅう' },
            { base: '室', reading: 'しつ' },
            { base: '整', reading: 'せい' },
            { base: '理', reading: 'り' },
            { base: '上', reading: 'うえ' },
            { base: '手', reading: 'て' }
          ]
        },
        {
          speakerId: 'watt',
          jp: '整理する のが 好き なんです。本も きちんと 並べて います。',
          romaji: 'Seiri suru no ga suki nan desu. Hon mo kichinto narabete imasu.',
          meaning: {
            en: 'I like tidying up. I line up the books neatly too.',
            vi: 'Tôi thích dọn dẹp. Sách cũng được xếp ngay ngắn.'
          },
          ruby: [
            { base: '整', reading: 'せい' },
            { base: '理', reading: 'り' },
            { base: '好', reading: 'す' },
            { base: '本', reading: 'ほん' },
            { base: '並', reading: 'なら' }
          ]
        },
        {
          speakerId: 'staff',
          jp: '「上手な 整理の 方法」という 本を 書いた そうですね。',
          romaji: '「Jōzu na seiri no hōhō」 to iu hon o kaita sō desu ne.',
          meaning: {
            en: 'I heard you wrote a book called "Skillful Organizing Methods."',
            vi: 'Nghe nói thầy đã viết cuốn "Phương pháp sắp xếp khéo léo".'
          },
          ruby: [
            { base: '上', reading: 'うえ' },
            { base: '手', reading: 'て' },
            { base: '整', reading: 'せい' },
            { base: '理', reading: 'り' },
            { base: '方', reading: 'ほう' },
            { base: '法', reading: 'ほう' },
            { base: '本', reading: 'ほん' },
            { base: '書', reading: 'か' }
          ]
        },
        {
          speakerId: 'watt',
          jp: 'ええ。よかったら 一冊 差し上げますよ。',
          romaji: 'Ee. Yokokattara issatsu sashiagemasu yo.',
          meaning: {
            en: 'Yes. If you like, I will give you a copy.',
            vi: 'Vâng. Nếu chị thích tôi tặng chị một quyển nhé.'
          },
          ruby: [
            { base: '一', reading: 'いっ' },
            { base: '冊', reading: 'さつ' },
            { base: '差', reading: 'さ' },
            { base: '上', reading: 'あ' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-plain の は / が ～',
      flashcardSentences: [
        {
          jp: '朝 早く 起きる のは 大変です。',
          romaji: 'Asa hayaku okiru no wa taihen desu.',
          meaning: {
            en: 'Getting up early is hard. (the common conversational way)',
            vi: 'Dậy sớm thật là vất vả. (cách nói thông dụng khi trò chuyện)'
          },
          ruby: [
            { base: '朝', reading: 'あさ' },
            { base: '早', reading: 'はや' },
            { base: '起', reading: 'お' },
            { base: '大', reading: 'たい' },
            { base: '変', reading: 'へん' }
          ]
        },
        {
          jp: '隣の 部屋で だれかが 歌って いる のが 聞こえます。',
          romaji: 'Tonari no heya de dareka ga utatte iru no ga kikoemasu.',
          meaning: {
            en: 'I can hear someone singing in the next room.',
            vi: 'Tôi nghe thấy có ai đó đang hát ở phòng bên cạnh.'
          },
          ruby: [
            { base: '隣', reading: 'となり' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '歌', reading: 'うた' },
            { base: '聞', reading: 'き' }
          ]
        }
      ],
      highlights: ['の'],
      title: { en: 'Nominalizing verbs with の', vi: 'Danh từ hóa động từ với の' },
      explanation: {
        en: 'Plain form + の turns an action into a noun phrase. For example: 絵を 描く のは 楽しい. More specific than a bare verb as topic: 絵を 描くの vs 絵を 描く.',
        vi: 'Nguyên dạng + の biến hành động thành cụm danh từ. Ví dụ: 絵を 描く のは 楽しい. Cụ thể hơn khi làm chủ đề so với chỉ dùng động từ.'
      },
      explanationRuby: [
        { base: '絵', reading: 'え' },
        { base: '描', reading: 'か' },
        { base: '楽', reading: 'がく' },
        { base: '絵', reading: 'え' },
        { base: '描', reading: 'か' },
        { base: '絵', reading: 'え' },
        { base: '描', reading: 'か' },
        { base: '絵', reading: 'え' },
        { base: '描', reading: 'か' },
        { base: '楽', reading: 'がく' }
      ],
      examples: [
        {
          jp: '星を 見る のが 好きです。',
          romaji: 'Hoshi o miru no ga suki desu.',
          meaning: { en: 'I like looking at stars.', vi: 'Tôi thích ngắm sao.' },
          ruby: [
            { base: '星', reading: 'ほし' },
            { base: '見', reading: 'み' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          jp: '財布を 持つ のを 忘れました。',
          romaji: 'Saifu o motsu no o wasuremashita.',
          meaning: { en: 'I forgot to bring my wallet.', vi: 'Tôi quên mang ví.' },
          ruby: [
            { base: '財', reading: 'さい' },
            { base: '布', reading: 'ふ' },
            { base: '持', reading: 'も' },
            { base: '忘', reading: 'わす' }
          ]
        }
      ]
    },
    {
      pattern: 'V-plain の が 好き / 上手 / 下手',
      flashcardSentences: [
        {
          jp: '妹は 絵を 描く のが 上手です。',
          romaji: 'Imōto wa e o kaku no ga jōzu desu.',
          meaning: { en: 'My little sister is good at drawing.', vi: 'Em gái tôi vẽ giỏi.' },
          ruby: [
            { base: '妹', reading: 'いもうと' },
            { base: '絵', reading: 'え' },
            { base: '描', reading: 'か' },
            { base: '上', reading: 'じょう' },
            { base: '手', reading: 'ず' }
          ]
        },
        {
          jp: '私は 本を 読む のが 好きです。',
          romaji: 'Watashi wa hon o yomu no ga suki desu.',
          meaning: { en: 'I like reading books.', vi: 'Tôi thích đọc sách.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '本', reading: 'ほん' },
            { base: '読', reading: 'よ' },
            { base: '好', reading: 'す' }
          ]
        }
      ],
      patternRuby: [
        { base: '好', reading: 'す' },
        { base: '上', reading: 'うえ' },
        { base: '手', reading: 'て' },
        { base: '下', reading: 'へ' },
        { base: '手', reading: 'て' }
      ],
      highlights: ['の', 'が'],
      title: { en: 'の with skill/like adjectives', vi: 'の với tính từ thích/giỏi/dở' },
      explanation: {
        en: 'Use の when the adjective describes an activity. For example: 花を 育てる のが 上手, 歌を 歌う のが 下手. Adjectives include 好き, 嫌い, 上手, 下手, 得意, 苦手.',
        vi: 'Dùng の khi tính từ mô tả hoạt động. Ví dụ: 花を 育てる のが 上手, 歌を 歌う のが 下手. Gồm 好き, 嫌い, 上手, 下手, 得意, 苦手.'
      },
      explanationRuby: [
        { base: '花', reading: 'はな' },
        { base: '育', reading: 'そだ' },
        { base: '上', reading: 'じょう' },
        { base: '手', reading: 'ず' },
        { base: '歌', reading: 'うた' },
        { base: '歌', reading: 'うた' },
        { base: '下', reading: 'へ' },
        { base: '手', reading: 'た' },
        { base: '好', reading: 'す' },
        { base: '嫌', reading: 'きら' },
        { base: '上', reading: 'じょう' },
        { base: '手', reading: 'ず' },
        { base: '下', reading: 'へ' },
        { base: '手', reading: 'た' },
        { base: '得', reading: 'とく' },
        { base: '意', reading: 'い' },
        { base: '苦', reading: 'にが' },
        { base: '手', reading: 'て' }
      ],
      examples: [
        {
          jp: '東京の 人は 歩く のが 速いです。',
          romaji: 'Tōkyō no hito wa aruku no ga hayai desu.',
          meaning: { en: 'People in Tokyo walk fast.', vi: 'Người Tokyo đi bộ nhanh.' },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' },
            { base: '人', reading: 'ひと' },
            { base: '歩', reading: 'ある' },
            { base: '速', reading: 'はや' }
          ]
        },
        {
          jp: '私たちは 花を 育てる のが 得意です。',
          romaji: 'Watashitachi wa hana o sodateru no ga tokui desu.',
          meaning: { en: 'We are good at growing flowers.', vi: 'Chúng tôi rất giỏi trồng hoa.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '花', reading: 'はな' },
            { base: '育', reading: 'そだ' },
            { base: '得', reading: 'とく' },
            { base: '意', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'V-plain の に なれます / 忘れます',
      flashcardSentences: [
        {
          jp: '宿題を 持って 来る のを 忘れました。',
          romaji: 'Shukudai o motte kuru no o wasuremashita.',
          meaning: { en: 'I forgot to bring my homework.', vi: 'Tôi quên mang bài tập đến.' },
          ruby: [
            { base: '宿', reading: 'しゅく' },
            { base: '題', reading: 'だい' },
            { base: '持', reading: 'も' },
            { base: '来', reading: 'く' },
            { base: '忘', reading: 'わす' }
          ]
        },
        {
          jp: 'はしで 食べる のに 慣れました。',
          romaji: 'Hashi de taberu no ni naremashita.',
          meaning: {
            en: "I've got used to eating with chopsticks.",
            vi: 'Tôi đã quen với việc ăn bằng đũa.'
          },
          ruby: [
            { base: '食', reading: 'た' },
            { base: '慣', reading: 'な' }
          ]
        }
      ],
      patternRuby: [{ base: '忘', reading: 'わす' }],
      highlights: ['の', 'に'],
      title: {
        en: 'Habit with の (なれます, 忘れます)',
        vi: 'Thói quen với の (なれます, 忘れます)'
      },
      explanation: {
        en: 'の turns a verb into a noun before 慣れます (get used to, with に) and 忘れます (forget, with を). For example: 朝 早く 起きる のに 慣れました, 車の 窓を 閉める のを 忘れました.',
        vi: 'の biến động từ thành danh từ trước 慣れます (quen với, dùng に) và 忘れます (quên, dùng を). Ví dụ: 朝 早く 起きる のに 慣れました, 車の 窓を 閉める のを 忘れました.'
      },
      explanationRuby: [
        { base: '慣', reading: 'な' },
        { base: '忘', reading: 'わす' },
        { base: '朝', reading: 'あさ' },
        { base: '早', reading: 'はや' },
        { base: '起', reading: 'お' },
        { base: '慣', reading: 'な' },
        { base: '車', reading: 'くるま' },
        { base: '窓', reading: 'まど' },
        { base: '閉', reading: 'し' },
        { base: '忘', reading: 'わす' }
      ],
      examples: [
        {
          jp: '車の 窓を 閉める のを 忘れました。',
          romaji: 'Kuruma no mado o shimeru no o wasuremashita.',
          meaning: { en: 'I forgot to close the car window.', vi: 'Tôi quên đóng cửa sổ ô tô.' },
          ruby: [
            { base: '車', reading: 'くるま' },
            { base: '窓', reading: 'まど' },
            { base: '閉', reading: 'し' },
            { base: '忘', reading: 'わす' }
          ]
        }
      ]
    },
    {
      pattern: '～知っていますか',
      flashcardSentences: [
        {
          jp: '田中さんが 会社を やめた のを 知って いますか。',
          romaji: 'Tanaka-san ga kaisha o yameta no o shitte imasu ka.',
          meaning: {
            en: 'Did you know that Mr. Tanaka quit his job?',
            vi: 'Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '知', reading: 'し' }
          ]
        },
        {
          jp: 'はい、知って います。',
          romaji: 'Hai, shitte imasu.',
          meaning: {
            en: 'Yes, I know. (answer to "Do you know that Mr. Tanaka quit the company?")',
            vi: 'Có, tôi biết. (trả lời câu "Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?")'
          },
          ruby: [{ base: '知', reading: 'し' }]
        },
        {
          jp: 'いいえ、知りません。',
          romaji: 'Iie, shirimasen.',
          meaning: {
            en: 'No, I don\'t. (answer to "Do you know that Mr. Tanaka quit the company?")',
            vi: 'Không, tôi không biết. (trả lời câu "Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?")'
          },
          ruby: [{ base: '知', reading: 'し' }]
        }
      ],
      patternRuby: [{ base: '知', reading: 'し' }],
      highlights: ['知', 'て', 'い', 'ます', 'か'],
      title: { en: 'Do you know...? (知っていますか)', vi: 'Anh/chị có biết...? (知っていますか)' },
      explanation: {
        en: 'Plain form + の を 知っていますか asks whether the listener knows a fact. For example: 田中さんが 結婚した のを 知っていますか. Answer with はい、知っています or いいえ、知りませんでした.',
        vi: 'Thể thường + の を 知っていますか hỏi người nghe có biết một sự việc không. Ví dụ: 田中さんが 結婚した のを 知っていますか. Trả lời: はい、知っています hoặc いいえ、知りませんでした.'
      },
      explanationRuby: [
        { base: '知', reading: 'し' },
        { base: '田', reading: 'た' },
        { base: '中', reading: 'なか' },
        { base: '結', reading: 'けっ' },
        { base: '婚', reading: 'こん' },
        { base: '知', reading: 'し' },
        { base: '知', reading: 'し' },
        { base: '知', reading: 'し' }
      ],
      examples: [
        {
          jp: '宮崎さんが 赤ちゃんを 生んだ ことを 知っていますか。',
          romaji: 'Miyazaki-san ga akachan o unda koto o shitte imasu ka.',
          meaning: {
            en: 'Do you know that Ms. Miyazaki had a baby?',
            vi: 'Anh/chị có biết chị Miyazaki đã sinh em bé không?'
          },
          ruby: [
            { base: '宮', reading: 'みや' },
            { base: '崎', reading: 'ざき' },
            { base: '赤', reading: 'あか' },
            { base: '生', reading: 'う' },
            { base: '知', reading: 'し' }
          ],
          dialogueGroup: 'baby'
        },
        {
          jp: '……いいえ、知りません。いつですか。',
          romaji: '……Iie, shirimasen. Itsu desu ka.',
          meaning: {
            en: '...No, I did not know. When was it?',
            vi: '...Không, tôi không biết. Bao giờ cơ?'
          },
          ruby: [{ base: '知', reading: 'し' }],
          dialogueGroup: 'baby'
        }
      ]
    },
    {
      pattern: 'N / V-plain 時',
      flashcardSentences: [
        {
          jp: '子供の 時、よく 川で 泳ぎました。',
          romaji: 'Kodomo no toki, yoku kawa de oyogimashita.',
          meaning: {
            en: 'When I was a child, I often swam in the river.',
            vi: 'Hồi nhỏ tôi hay bơi ở sông.'
          },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '供', reading: 'ども' },
            { base: '時', reading: 'とき' },
            { base: '川', reading: 'かわ' },
            { base: '泳', reading: 'およ' }
          ]
        },
        {
          jp: '日本へ 来た 時、日本語が 全然 わかりませんでした。',
          romaji: 'Nihon e kita toki, Nihongo ga zenzen wakarimasen deshita.',
          meaning: {
            en: "When I came to Japan, I didn't understand Japanese at all.",
            vi: 'Khi mới đến Nhật, tôi hoàn toàn không hiểu tiếng Nhật.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'き' },
            { base: '時', reading: 'とき' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '全', reading: 'ぜん' },
            { base: '然', reading: 'ぜん' }
          ]
        }
      ],
      patternRuby: [{ base: '時', reading: 'じ' }],
      highlights: ['時'],
      title: { en: 'When (時)', vi: 'Khi (時)' },
      explanation: {
        en: '時 ("when") follows the plain form or N の. The tense before 時 tells whether that action is already done. For example: 日本に 来る 時 (on the way, before arriving), 日本に 来た 時 (after arriving in Japan). A noun takes の: 小学校の 時 (when I was in elementary school).',
        vi: '時 ("khi") đứng sau thể thường hoặc N の. Thì của động từ trước 時 cho biết việc đó đã xong chưa. Ví dụ: 日本に 来る 時 (lúc đang trên đường sang, chưa đến), 日本に 来た 時 (lúc đã đến Nhật). Danh từ thì thêm の. Ví dụ: 小学校の 時 (hồi học tiểu học).'
      },
      explanationRuby: [
        { base: '時', reading: 'とき' },
        { base: '時', reading: 'とき' },
        { base: '日', reading: 'に' },
        { base: '本', reading: 'ほん' },
        { base: '来', reading: 'く' },
        { base: '時', reading: 'とき' },
        { base: '日', reading: 'に' },
        { base: '本', reading: 'ほん' },
        { base: '来', reading: 'き' },
        { base: '時', reading: 'とき' },
        { base: '小', reading: 'しょう' },
        { base: '学', reading: 'がっ' },
        { base: '校', reading: 'こう' },
        { base: '時', reading: 'とき' }
      ],
      examples: [
        {
          jp: '初めて 日本に 来た 時は、何も わかりませんでした。',
          romaji: 'Hajimete Nihon ni kita toki wa, nani mo wakarimasen deshita.',
          meaning: {
            en: 'When I first came to Japan, I did not understand anything.',
            vi: 'Lần đầu sang Nhật tôi chẳng hiểu gì cả.'
          },
          ruby: [
            { base: '初', reading: 'はじ' },
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '来', reading: 'き' },
            { base: '時', reading: 'とき' },
            { base: '何', reading: 'なに' }
          ]
        }
      ]
    },
    {
      pattern: '～のに',
      flashcardSentences: [
        {
          jp: 'たくさん 勉強した のに、試験に 落ちました。',
          romaji: 'Takusan benkyō shita noni, shiken ni ochimashita.',
          meaning: {
            en: 'I studied a lot, but I failed the exam.',
            vi: 'Tôi đã học rất nhiều vậy mà vẫn trượt kỳ thi.'
          },
          ruby: [
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' },
            { base: '試', reading: 'し' },
            { base: '験', reading: 'けん' },
            { base: '落', reading: 'お' }
          ]
        }
      ],
      highlights: ['の', 'に'],
      title: { en: 'Contrast with のに', vi: 'Đối lập với のに' },
      explanation: {
        en: 'のに joins two clauses when the outcome goes against expectations, often with regret or frustration. For example: 約束した のに、来ませんでした.',
        vi: 'のに nối hai vế khi kết quả trái với mong đợi, thường kèm cảm giác tiếc nuối hay bất mãn. Ví dụ: 約束した のに、来ませんでした.'
      },
      explanationRuby: [
        { base: '約', reading: 'やく' },
        { base: '束', reading: 'そく' },
        { base: '来', reading: 'き' }
      ],
      examples: [
        {
          jp: '日記を 書き始めた のに、3日で やめました。',
          romaji: 'Nikki o kakihajimeta noni, mikka de yamemashita.',
          meaning: {
            en: 'I started a diary, but I quit after only three days.',
            vi: 'Tôi bắt đầu viết nhật ký, nhưng chỉ ba ngày là bỏ.'
          },
          ruby: [
            { base: '日', reading: 'か' },
            { base: '記', reading: 'き' },
            { base: '書', reading: 'か' },
            { base: '始', reading: 'はじ' },
            { base: '日', reading: 'か' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson38-twins',
      title: { en: 'My twin sister', vi: 'Chị gái sinh đôi của tôi' },
      titleJp: '双子の 姉',
      titleRuby: [
        { base: '双', reading: 'ふた' },
        { base: '子', reading: 'ご' },
        { base: '姉', reading: 'あね' }
      ],
      lines: [
        {
          jp: '私には 双子の 姉が います。',
          romaji: 'Watashi ni wa futago no ane ga imasu.',
          meaning: { en: 'I have a twin older sister.', vi: 'Tôi có một người chị sinh đôi.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '双', reading: 'ふた' },
            { base: '子', reading: 'ご' },
            { base: '姉', reading: 'あね' }
          ]
        },
        {
          jp: '顔は よく 似ている のに、性格は ぜんぜん 違います。',
          romaji: 'Kao wa yoku nite iru noni, seikaku wa zenzen chigaimasu.',
          meaning: {
            en: 'Our faces look very alike, yet our personalities are completely different.',
            vi: 'Mặt mũi rất giống nhau vậy mà tính cách lại khác hẳn.'
          },
          ruby: [
            { base: '顔', reading: 'かお' },
            { base: '似', reading: 'に' },
            { base: '性', reading: 'せい' },
            { base: '格', reading: 'かく' },
            { base: '違', reading: 'ちが' }
          ]
        },
        {
          jp: '姉は 本を 読む のが 好きで、私は 外で 遊ぶ のが 好きです。',
          romaji: 'Ane wa hon o yomu no ga suki de, watashi wa soto de asobu no ga suki desu.',
          meaning: {
            en: 'My sister likes reading, and I like playing outside.',
            vi: 'Chị tôi thích đọc sách, còn tôi thích chơi ngoài trời.'
          },
          ruby: [
            { base: '姉', reading: 'あね' },
            { base: '本', reading: 'ほん' },
            { base: '読', reading: 'よ' },
            { base: '好', reading: 'す' },
            { base: '私', reading: 'わたし' },
            { base: '外', reading: 'そと' },
            { base: '遊', reading: 'あそ' },
            { base: '好', reading: 'す' }
          ]
        },
        {
          jp: '子どもの 時は よく けんかしました。',
          romaji: 'Kodomo no toki wa yoku kenka shimashita.',
          meaning: {
            en: 'When we were children, we often fought.',
            vi: 'Hồi nhỏ chúng tôi hay cãi nhau.'
          },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '時', reading: 'とき' }
          ]
        },
        {
          jp: 'でも 大人に なってから、困った 時は いつも 助け合っています。',
          romaji: 'Demo otona ni natte kara, komatta toki wa itsumo tasukeatte imasu.',
          meaning: {
            en: 'But since growing up, we always help each other when we are in trouble.',
            vi: 'Nhưng từ khi lớn lên, lúc khó khăn chúng tôi luôn giúp đỡ nhau.'
          },
          ruby: [
            { base: '大人', reading: 'おとな' },
            { base: '困', reading: 'こま' },
            { base: '時', reading: 'とき' },
            { base: '助', reading: 'たす' },
            { base: '合', reading: 'あ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does the older sister like to do?', vi: 'Người chị thích làm gì?' },
          jp: '姉は 何を する のが 好きですか。',
          ruby: [
            { base: '姉', reading: 'あね' },
            { base: '何', reading: 'なに' },
            { base: '好', reading: 'す' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Reading books', vi: 'Đọc sách' },
              jp: '本を 読む こと',
              ruby: [
                { base: '本', reading: 'ほん' },
                { base: '読', reading: 'よ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Playing outside', vi: 'Chơi ngoài trời' },
              jp: '外で 遊ぶ こと',
              ruby: [
                { base: '外', reading: 'そと' },
                { base: '遊', reading: 'あそ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Cooking', vi: 'Nấu ăn' },
              jp: '料理を 作る こと',
              ruby: [
                { base: '料', reading: 'りょう' },
                { base: '理', reading: 'り' },
                { base: '作', reading: 'つく' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Singing', vi: 'Hát' },
              jp: '歌を 歌う こと',
              ruby: [
                { base: '歌', reading: 'うた' },
                { base: '歌', reading: 'うた' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What is different between the two of them?',
            vi: 'Hai người khác nhau ở điểm nào?'
          },
          jp: '二人は 何が 違いますか。',
          ruby: [
            { base: '二', reading: 'ふた' },
            { base: '人', reading: 'り' },
            { base: '何', reading: 'なに' },
            { base: '違', reading: 'ちが' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Their personalities', vi: 'Tính cách' },
              jp: '性格',
              ruby: [
                { base: '性', reading: 'せい' },
                { base: '格', reading: 'かく' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Their faces', vi: 'Khuôn mặt' },
              jp: '顔',
              ruby: [{ base: '顔', reading: 'かお' }]
            },
            {
              id: 'c',
              label: { en: 'Their ages', vi: 'Tuổi' },
              jp: '年齢',
              ruby: [
                { base: '年', reading: 'ねん' },
                { base: '齢', reading: 'れい' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Their families', vi: 'Gia đình' },
              jp: '家族',
              ruby: [
                { base: '家', reading: 'か' },
                { base: '族', reading: 'ぞく' }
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
      title: { en: 'Position words', vi: 'Vị trí' },
      introTerm: {
        jp: '位置',
        ruby: [
          { base: '位', reading: 'い' },
          { base: '置', reading: 'ち' }
        ]
      },
      layout: 'stacked',
      rows: [
        {
          jp: '上から2段目',
          ruby: [
            { base: '上', reading: 'うえ' },
            { base: '段', reading: 'だん' },
            { base: '目', reading: 'め' }
          ],
          meaning: { en: '2nd shelf from the top', vi: 'Ngăn thứ 2 từ trên xuống' }
        },
        {
          jp: '奥',
          ruby: [{ base: '奥', reading: 'おく' }],
          meaning: { en: 'back, inner part', vi: 'Phía trong, trong cùng' }
        },
        {
          jp: '手前',
          ruby: [
            { base: '手', reading: 'て' },
            { base: '前', reading: 'まえ' }
          ],
          meaning: { en: 'this side, near side', vi: 'Phía trước' }
        },
        {
          jp: '真ん中',
          ruby: [
            { base: '真', reading: 'ま' },
            { base: '中', reading: 'なか' }
          ],
          meaning: { en: 'center, middle', vi: 'Giữa' }
        },
        {
          jp: '周り',
          ruby: [{ base: '周', reading: 'まわ' }],
          meaning: { en: 'around', vi: 'Xung quanh' }
        }
      ]
    }
  ]
};
