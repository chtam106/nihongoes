import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 39 (から/ので, 途中で, feelings). */
export const n4Lesson39: Lesson = {
  id: 'lesson-39',
  number: 39,
  title: {
    en: 'Reasons and feelings',
    vi: 'Lý do và cảm xúc'
  },
  focus: {
    en: 'Give reasons with から and ので, explain delays with 途中で, and describe emotions with ～て form adjectives.',
    vi: 'Nêu lý do với から và ので, giải thích trễ với 途中で, và mô tả cảm xúc bằng tính từ dạng ～て.'
  },
  vocab: [
    {
      kana: 'こたえます',
      partOfSpeech: 'verb',
      kanji: '答えます',
      romaji: 'kotaemasu',
      meaning: { en: 'to answer [質問に～: a question]', vi: 'trả lời [câu hỏi]' },
      ruby: [{ base: '答', reading: 'こた' }]
    },
    {
      kana: 'たおれます',
      partOfSpeech: 'verb',
      kanji: '倒れます',
      romaji: 'taoremasu',
      meaning: { en: 'to fall down [ビルが～: a building]', vi: 'đổ [tòa nhà ~]' },
      ruby: [{ base: '倒', reading: 'たお' }]
    },
    {
      kana: 'とおります',
      partOfSpeech: 'verb',
      kanji: '通ります',
      romaji: 'tōrimasu',
      meaning: { en: 'to pass through [道を～: a road]', vi: 'đi (xuyên) qua [đường]' },
      ruby: [{ base: '通', reading: 'とお' }]
    },
    {
      kana: 'しにます',
      partOfSpeech: 'verb',
      kanji: '死にます',
      romaji: 'shinimasu',
      meaning: { en: 'to die', vi: 'chết' },
      ruby: [{ base: '死', reading: 'し' }]
    },
    {
      kana: 'びっくりします',
      partOfSpeech: 'verb',
      romaji: 'bikkuri shimasu',
      meaning: { en: 'to be surprised, startled', vi: 'giật mình' }
    },
    {
      kana: 'がっかりします',
      partOfSpeech: 'verb',
      romaji: 'gakkari shimasu',
      meaning: { en: 'to be disappointed', vi: 'thất vọng' }
    },
    {
      kana: 'あんしんします',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '安心します',
      romaji: 'anshin shimasu',
      meaning: { en: 'to feel relieved', vi: 'yên tâm' },
      ruby: [
        { base: '安', reading: 'あん' },
        { base: '心', reading: 'しん' }
      ]
    },
    {
      kana: 'けんかします',
      partOfSpeech: 'verb',
      romaji: 'kenka shimasu',
      meaning: { en: 'to quarrel', vi: 'cãi nhau' }
    },
    {
      kana: 'りこんします',
      partOfSpeech: 'verb',
      kanji: '離婚します',
      romaji: 'rikon shimasu',
      meaning: { en: 'to divorce', vi: 'ly hôn' },
      ruby: [
        { base: '離', reading: 'り' },
        { base: '婚', reading: 'こん' }
      ]
    },
    {
      kana: 'ふとります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '太ります',
      romaji: 'futorimasu',
      meaning: { en: 'to gain weight', vi: 'béo ra' },
      ruby: [{ base: '太', reading: 'ふと' }]
    },
    {
      kana: 'やせます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      romaji: 'yasemasu',
      meaning: { en: 'to lose weight', vi: 'gầy đi' }
    },
    {
      kana: 'ふくざつ [な]',
      partOfSpeech: 'adjective',
      kanji: '複雑 [な]',
      romaji: 'fukuzatsu [na]',
      meaning: { en: 'complicated', vi: 'phức tạp' },
      ruby: [
        { base: '複', reading: 'ふく' },
        { base: '雑', reading: 'ざつ' }
      ]
    },
    {
      kana: 'じゃま [な]',
      partOfSpeech: 'adjective',
      kanji: '邪魔 [な]',
      romaji: 'jama [na]',
      meaning: { en: 'in the way', vi: 'vướng, vướng víu' },
      ruby: [
        { base: '邪', reading: 'じゃ' },
        { base: '魔', reading: 'ま' }
      ]
    },
    {
      kana: 'かたい',
      partOfSpeech: 'adjective',
      kanji: '硬い',
      romaji: 'katai',
      meaning: { en: 'hard, stiff', vi: 'cứng' },
      ruby: [{ base: '硬', reading: 'かた' }]
    },
    {
      kana: 'やわらかい',
      partOfSpeech: 'adjective',
      kanji: '軟らかい',
      romaji: 'yawarakai',
      meaning: { en: 'soft', vi: 'mềm' },
      ruby: [{ base: '軟', reading: 'やわ' }]
    },
    {
      kana: 'きたない',
      partOfSpeech: 'adjective',
      kanji: '汚い',
      romaji: 'kitanai',
      meaning: { en: 'dirty', vi: 'bẩn' },
      ruby: [{ base: '汚', reading: 'きたな' }]
    },
    {
      kana: 'うれしい',
      partOfSpeech: 'adjective',
      romaji: 'ureshii',
      meaning: { en: 'happy, glad', vi: 'vui, mừng' }
    },
    {
      kana: 'かなしい',
      partOfSpeech: 'adjective',
      kanji: '悲しい',
      romaji: 'kanashii',
      meaning: { en: 'sad', vi: 'buồn' },
      ruby: [{ base: '悲', reading: 'かな' }]
    },
    {
      kana: 'はずかしい',
      partOfSpeech: 'adjective',
      kanji: '恥ずかしい',
      romaji: 'hazukashii',
      meaning: { en: 'embarrassed, shy', vi: 'xấu hổ, ngượng' },
      ruby: [{ base: '恥', reading: 'は' }]
    },
    {
      kana: 'しゅしょう',
      partOfSpeech: 'noun',
      kanji: '首相',
      romaji: 'shushō',
      meaning: { en: 'prime minister', vi: 'thủ tướng' },
      ruby: [
        { base: '首', reading: 'しゅ' },
        { base: '相', reading: 'しょう' }
      ]
    },
    {
      kana: 'じしん',
      partOfSpeech: 'noun',
      kanji: '地震',
      romaji: 'jishin',
      meaning: { en: 'earthquake', vi: 'động đất' },
      ruby: [
        { base: '地', reading: 'じ' },
        { base: '震', reading: 'しん' }
      ]
    },
    {
      kana: 'つなみ',
      partOfSpeech: 'noun',
      kanji: '津波',
      romaji: 'tsunami',
      meaning: { en: 'tsunami', vi: 'sóng thần' },
      ruby: [
        { base: '津', reading: 'つ' },
        { base: '波', reading: 'なみ' }
      ]
    },
    {
      kana: 'たいふう',
      partOfSpeech: 'noun',
      kanji: '台風',
      romaji: 'taifū',
      meaning: { en: 'typhoon', vi: 'bão' },
      ruby: [
        { base: '台', reading: 'たい' },
        { base: '風', reading: 'ふう' }
      ]
    },
    {
      kana: 'かみなり',
      partOfSpeech: 'noun',
      kanji: '雷',
      romaji: 'kaminari',
      meaning: { en: 'thunder, lightning', vi: 'sấm' },
      ruby: [{ base: '雷', reading: 'かみなり' }]
    },
    {
      kana: 'かじ',
      partOfSpeech: 'noun',
      kanji: '火事',
      romaji: 'kaji',
      meaning: { en: 'fire (disaster)', vi: 'hỏa hoạn' },
      ruby: [
        { base: '火', reading: 'か' },
        { base: '事', reading: 'じ' }
      ]
    },
    {
      kana: 'じこ',
      partOfSpeech: 'noun',
      kanji: '事故',
      romaji: 'jiko',
      meaning: { en: 'accident', vi: 'tai nạn, sự cố' },
      ruby: [
        { base: '事', reading: 'じ' },
        { base: '故', reading: 'こ' }
      ]
    },
    {
      kana: 'ハイキング',
      partOfSpeech: 'noun',
      romaji: 'haikingu',
      meaning: { en: 'hiking', vi: 'dã ngoại' }
    },
    {
      kana: 'おみあい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: 'お見合い',
      romaji: 'o-miai',
      meaning: { en: 'formal marriage meeting', vi: 'xem mặt (để kết hôn)' },
      ruby: [
        { base: '見', reading: 'み' },
        { base: '合', reading: 'あ' }
      ]
    },
    {
      kana: 'そうさ',
      partOfSpeech: 'noun',
      kanji: '操作',
      romaji: 'sōsa',
      meaning: { en: 'operation, handling', vi: 'thao tác' },
      ruby: [
        { base: '操', reading: 'そう' },
        { base: '作', reading: 'さ' }
      ]
    },
    {
      kana: 'かいじょう',
      partOfSpeech: 'noun',
      kanji: '会場',
      romaji: 'kaijō',
      meaning: { en: 'venue, hall', vi: 'hội trường' },
      ruby: [
        { base: '会', reading: 'かい' },
        { base: '場', reading: 'じょう' }
      ]
    },
    {
      kana: '～だい',
      partOfSpeech: 'suffix',
      kanji: '～代',
      romaji: '~dai',
      meaning: { en: 'fee, charge', vi: 'phí ~, tiền ~' },
      ruby: [{ base: '代', reading: 'だい' }]
    },
    {
      kana: '～や',
      partOfSpeech: 'suffix',
      kanji: '～屋',
      romaji: '~ya',
      meaning: { en: '~ shop, ~ seller', vi: 'người bán ~, cửa hàng ~' },
      ruby: [{ base: '屋', reading: 'や' }]
    },
    {
      kana: 'フロント',
      partOfSpeech: 'noun',
      romaji: 'furonto',
      meaning: { en: 'front desk, reception', vi: 'lễ tân' }
    },
    {
      kana: 'とちゅうで',
      partOfSpeech: 'adverb',
      kanji: '途中で',
      romaji: 'tochū de',
      meaning: { en: 'on the way, midway', vi: 'trên đường, giữa chừng' },
      ruby: [
        { base: '途', reading: 'と' },
        { base: '中', reading: 'ちゅう' }
      ]
    },
    {
      kana: 'ぶつかります',
      partOfSpeech: 'verb',
      romaji: 'butsukarimasu',
      meaning: { en: 'to collide, to crash into', vi: 'đâm nhau, va chạm' }
    },
    {
      kana: 'おつかれさまでした',
      partOfSpeech: 'expression',
      kanji: 'お疲れさまでした',
      romaji: 'Otsukaresama deshita',
      meaning: {
        en: 'Thank you for your hard work (to colleagues)',
        vi: 'Anh/chị đã vất vả quá'
      },
      ruby: [{ base: '疲', reading: 'つか' }]
    },
    {
      kana: 'うかがいます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'expression' },
      kanji: '伺います',
      romaji: 'ukagaimasu',
      meaning: { en: 'to visit (humble)', vi: 'Tôi sẽ đến chỗ anh/chị ạ' },
      ruby: [{ base: '伺', reading: 'うかが' }]
    }
  ],
  phrases: [
    {
      kana: 'ちこく して すみません。',
      partOfSpeech: 'expression',
      kanji: '遅刻 して すみません。',
      romaji: 'Chikoku shite sumimasen.',
      meaning: { en: 'Sorry I am late.', vi: 'Xin lỗi tôi đến muộn.' },
      ruby: [
        { base: '遅', reading: 'ち' },
        { base: '刻', reading: 'こく' }
      ]
    },
    {
      kana: 'おつかれさまでした。',
      partOfSpeech: 'expression',
      kanji: 'お疲れさまでした。',
      romaji: 'Otsukaresama deshita.',
      meaning: { en: 'Thank you for your hard work.', vi: 'Anh/chị đã vất vả quá.' },
      ruby: [{ base: '疲', reading: 'つか' }]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson39-late',
      title: { en: 'Sorry for being late', vi: 'Xin lỗi vì đến muộn' },
      speakers: [
        { id: 'miller', name: 'ミラー' },
        { id: 'nakamura', name: '中村部長' }
      ],
      lines: [
        {
          speakerId: 'miller',
          jp: '部長、遅刻して すみません。',
          romaji: 'Buchō, chikoku shite sumimasen.',
          meaning: {
            en: 'Department head, I am sorry I am late.',
            vi: 'Trưởng phòng, xin lỗi tôi đến muộn.'
          },
          ruby: [
            { base: '部', reading: 'ぶ' },
            { base: '長', reading: 'ちょう' },
            { base: '遅', reading: 'おく' },
            { base: '刻', reading: 'こく' }
          ]
        },
        {
          speakerId: 'nakamura',
          jp: 'ミラーさん、どう しましたか。',
          romaji: 'Mirā-san, dō shimashita ka.',
          meaning: { en: 'Mr. Miller, what happened?', vi: 'Anh Miller, có chuyện gì thế?' }
        },
        {
          speakerId: 'miller',
          jp: '途中で 事故が あって、バスが 遅れたんです。',
          romaji: 'Tochū de jiko ga atte, basu ga okureta n desu.',
          meaning: {
            en: 'There was an accident on the way, so the bus was delayed.',
            vi: 'Trên đường có tai nạn nên xe buýt bị trễ.'
          },
          ruby: [
            { base: '途', reading: 'と' },
            { base: '中', reading: 'ちゅう' },
            { base: '事', reading: 'じ' },
            { base: '故', reading: 'こ' },
            { base: '遅', reading: 'おく' }
          ]
        },
        {
          speakerId: 'nakamura',
          jp: 'バスの 事故ですか。',
          romaji: 'Basu no jiko desu ka.',
          meaning: { en: 'A bus accident?', vi: 'Tai nạn xe buýt à?' },
          ruby: [
            { base: '事', reading: 'じ' },
            { base: '故', reading: 'こ' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'いいえ。トラックと 車が ぶつかって、道が 通れなく なったんです。',
          romaji: 'Iie. Torakku to kuruma ga butsukatte, michi ga tōrenaku natta n desu.',
          meaning: {
            en: 'No. A truck and a car collided, and the road became blocked.',
            vi: 'Không. Xe tải và xe ô tô đâm nhau nên đường không đi được.'
          },
          ruby: [
            { base: '車', reading: 'くるま' },
            { base: '道', reading: 'みち' },
            { base: '通', reading: 'とお' }
          ]
        },
        {
          speakerId: 'nakamura',
          jp: 'それは 大変 でしたね。連絡が 取れなく て、心配しましたよ。',
          romaji: 'Sore wa taihen deshita ne. Renraku ga torenakute, shinpai shimashita yo.',
          meaning: {
            en: 'That must have been tough. We could not reach you and were worried.',
            vi: 'Vậy thì vất vả nhỉ. Không liên lạc được nên mọi người lo lắng.'
          },
          ruby: [
            { base: '大', reading: 'たい' },
            { base: '変', reading: 'へん' },
            { base: '連', reading: 'れん' },
            { base: '絡', reading: 'らく' },
            { base: '取', reading: 'と' },
            { base: '心', reading: 'しん' },
            { base: '配', reading: 'ぱい' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'すみません。携帯電話を 家に 忘れて しまって……。',
          romaji: 'Sumimasen. Keitai denwa o ie ni wasurete shimatte…….',
          meaning: {
            en: 'Sorry. I left my phone at home...',
            vi: 'Xin lỗi. Tôi để quên điện thoại ở nhà...'
          },
          ruby: [
            { base: '携', reading: 'けい' },
            { base: '帯', reading: 'たい' },
            { base: '電', reading: 'でん' },
            { base: '話', reading: 'わ' },
            { base: '家', reading: 'いえ' },
            { base: '忘', reading: 'わす' }
          ]
        },
        {
          speakerId: 'nakamura',
          jp: 'わかりました。では 会議を 始めましょう。',
          romaji: 'Wakarimashita. De wa kaigi o hajimemashō.',
          meaning: {
            en: 'I understand. Well, let us start the meeting.',
            vi: 'Được rồi. Thôi, chúng ta bắt đầu cuộc họp thôi.'
          },
          ruby: [
            { base: '会', reading: 'あ' },
            { base: '議', reading: 'ぎ' },
            { base: '始', reading: 'はじ' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Sentence から、Sentence',
      flashcardSentences: [
        {
          jp: '雨が 降って いる から、タクシーで 行きます。',
          romaji: 'Ame ga futte iru kara, takushī de ikimasu.',
          meaning: {
            en: "It's raining, so I'll take a taxi. (direct, personal reason)",
            vi: 'Trời đang mưa nên tôi sẽ đi taxi. (nêu lý do trực tiếp, chủ quan)'
          },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' },
            { base: '行', reading: 'い' }
          ]
        }
      ],
      highlights: ['から'],
      title: { en: 'Reason with から (plain form)', vi: 'Lý do với から (thể thường)' },
      explanation: {
        en: 'Attach から to the reason clause; the result follows: 道が 込んで いる から、バスが 遅れます. Before から, い-adjectives stay as they are (高いから), and な-adjectives and nouns take だ (静かだから, 雨だから).',
        vi: 'Gắn から vào mệnh đề lý do, kết quả đứng sau: 道が 込んで いる から、バスが 遅れます. Trước から, tính từ い giữ nguyên (高いから), tính từ な và danh từ thêm だ (静かだから, 雨だから).'
      },
      explanationRuby: [
        { base: '道', reading: 'みち' },
        { base: '込', reading: 'こ' },
        { base: '遅', reading: 'おく' },
        { base: '高', reading: 'たか' },
        { base: '静', reading: 'しず' },
        { base: '雨', reading: 'あめ' }
      ],
      examples: [
        {
          jp: 'お知らせを 聞いて、びっくり しました。',
          romaji: 'Oshirase o kiite, bikkuri shimashita.',
          meaning: {
            en: 'I was surprised when I heard the news.',
            vi: 'Tôi ngạc nhiên khi nghe tin.'
          },
          ruby: [
            { base: '知', reading: 'し' },
            { base: '聞', reading: 'き' }
          ]
        },
        {
          jp: '体調が よくない から、病院へ 行きます。',
          romaji: 'Taichō ga yokunai kara, byōin e ikimasu.',
          meaning: {
            en: 'Because I do not feel well, I am going to the hospital.',
            vi: 'Vì trong người không khỏe nên tôi đi đến bệnh viện.'
          },
          ruby: [
            { base: '体', reading: 'たい' },
            { base: '調', reading: 'ちょう' },
            { base: '病', reading: 'びょう' },
            { base: '院', reading: 'いん' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '地震で ビルが 倒れました。',
          romaji: 'Jishin de biru ga taoremashita.',
          meaning: { en: 'A building collapsed in the earthquake.', vi: 'Tòa nhà đổ do động đất.' },
          ruby: [
            { base: '地', reading: 'じ' },
            { base: '震', reading: 'しん' },
            { base: '倒', reading: 'たお' }
          ]
        }
      ]
    },
    {
      pattern: 'Sentence ので、Sentence',
      answers: {
        examples: [
          {
            jp: 'ええ、いいですよ。',
            romaji: 'Ee, ii desu yo.',
            meaning: { en: 'Sure.', vi: 'Vâng, được chứ.' }
          },
          {
            jp: 'すみません、英語は ちょっと……。',
            romaji: 'Sumimasen, eigo wa chotto...',
            meaning: {
              en: 'Sorry, English is a bit...',
              vi: 'Xin lỗi, tiếng Anh thì tôi hơi kém...'
            },
            ruby: [
              { base: '英', reading: 'えい' },
              { base: '語', reading: 'ご' }
            ]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: '熱が ある ので、学校を 休みます。',
          romaji: 'Netsu ga aru node, gakkō o yasumimasu.',
          meaning: {
            en: "I have a fever, so I'll stay home from school. (soft, polite reason)",
            vi: 'Tôi bị sốt nên sẽ nghỉ học. (nêu lý do nhẹ nhàng, lịch sự)'
          },
          ruby: [
            { base: '熱', reading: 'ねつ' },
            { base: '学', reading: 'がっ' },
            { base: '校', reading: 'こう' },
            { base: '休', reading: 'やす' }
          ]
        }
      ],
      highlights: ['ので'],
      title: { en: 'Reason with ので (softer)', vi: 'Lý do với ので (nhẹ nhàng hơn)' },
      explanation: {
        en: 'ので gives a reason more softly than から, so it suits requests and polite explanations: 用事が ある ので、先に 帰ります. な-adjectives and nouns take な before ので: 雨なので.',
        vi: 'ので nêu lý do nhẹ nhàng hơn から, hợp khi xin phép hay giải thích lịch sự: 用事が ある ので、先に 帰ります. Tính từ な và danh từ thêm な trước ので: 雨なので.'
      },
      explanationRuby: [
        { base: '用', reading: 'よう' },
        { base: '事', reading: 'じ' },
        { base: '先', reading: 'さき' },
        { base: '帰', reading: 'かえ' },
        { base: '雨', reading: 'あめ' }
      ],
      examples: [
        {
          jp: '日本語が わからない ので、英語で 話して もらえますか。',
          romaji: 'Nihongo ga wakarimasen no de, eigo de hanashite moraemasu ka.',
          meaning: {
            en: 'I do not understand Japanese, so could you speak English?',
            vi: 'Vì tôi không hiểu tiếng Nhật, anh/chị nói tiếng Anh được không?'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '英', reading: 'えい' },
            { base: '語', reading: 'ご' },
            { base: '話', reading: 'はな' }
          ]
        },
        {
          jp: '用事が ある ので、先に 失礼します。',
          romaji: 'Yōji ga aru no de, saki ni shitsurei shimasu.',
          meaning: {
            en: 'I have something to do, so excuse me for leaving first.',
            vi: 'Vì có việc bận nên tôi xin phép về trước.'
          },
          ruby: [
            { base: '用', reading: 'よう' },
            { base: '事', reading: 'じ' },
            { base: '先', reading: 'さき' },
            { base: '失', reading: 'しつ' },
            { base: '礼', reading: 'れい' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て / i-adj くて / na-adj で / N で',
      flashcardSentences: [
        {
          jp: 'ニュースを 聞いて、びっくりしました。',
          romaji: 'Nyūsu o kiite, bikkuri shimashita.',
          meaning: {
            en: 'I was surprised to hear the news.',
            vi: 'Nghe tin đó tôi đã rất ngạc nhiên.'
          },
          ruby: [{ base: '聞', reading: 'き' }]
        },
        {
          jp: '暑くて、眠れませんでした。',
          romaji: 'Atsukute, nemuremasen deshita.',
          meaning: {
            en: "It was so hot I couldn't sleep.",
            vi: 'Nóng quá nên tôi không ngủ được.'
          },
          ruby: [
            { base: '暑', reading: 'あつ' },
            { base: '眠', reading: 'ねむ' }
          ]
        },
        {
          jp: '地震で ビルが 倒れました。',
          romaji: 'Jishin de biru ga taoremashita.',
          meaning: {
            en: 'The building collapsed in the earthquake.',
            vi: 'Tòa nhà bị đổ vì động đất.'
          },
          ruby: [
            { base: '地', reading: 'じ' },
            { base: '震', reading: 'しん' },
            { base: '倒', reading: 'たお' }
          ]
        }
      ],
      highlights: ['て', 'で'],
      title: { en: 'Emotion and state clauses', vi: 'Mệnh đề cảm xúc và trạng thái' },
      explanation: {
        en: 'Emotion verbs and adjectives link with て/で to show resulting state: うれしくて 泣きました, 複雑で よく わかりません. Not for volition in the second clause.',
        vi: 'Động từ/tính từ cảm xúc nối bằng て/で để chỉ trạng thái kết quả: うれしくて 泣きました, 複雑で よく わかりません. Mệnh đề sau không mang ý chí.'
      },
      explanationRuby: [
        { base: '泣', reading: 'な' },
        { base: '複', reading: 'ふく' },
        { base: '雑', reading: 'ざつ' },
        { base: '泣', reading: 'な' },
        { base: '複', reading: 'ふく' },
        { base: '雑', reading: 'ざつ' }
      ],
      examples: [
        {
          jp: '紹介された 人は 写真では 魅力的 だった のに、会ったら がっかり しました。',
          romaji:
            'Shōkai sareta hito wa shashin de wa miryokuteki datta noni, attara gakkari shimashita.',
          meaning: {
            en: 'The person I was introduced to looked attractive in photos, but I was disappointed when we met.',
            vi: 'Người được giới thiệu trong ảnh hấp dẫn, nhưng gặp thì thất vọng.'
          },
          ruby: [
            { base: '紹', reading: 'しょう' },
            { base: '介', reading: 'かい' },
            { base: '人', reading: 'ひと' },
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '魅', reading: 'み' },
            { base: '力', reading: 'りょく' },
            { base: '的', reading: 'てき' },
            { base: '会', reading: 'あ' }
          ]
        }
      ]
    },
    {
      pattern: '途中で',
      flashcardSentences: [
        {
          jp: '会社へ 行く 途中で、事故を 見ました。',
          romaji: 'Kaisha e iku tochū de, jiko o mimashita.',
          meaning: {
            en: 'On my way to work, I saw an accident.',
            vi: 'Trên đường đi làm, tôi đã thấy một vụ tai nạn.'
          },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' },
            { base: '途', reading: 'と' },
            { base: '中', reading: 'ちゅう' },
            { base: '事', reading: 'じ' },
            { base: '故', reading: 'こ' },
            { base: '見', reading: 'み' }
          ]
        }
      ],
      patternRuby: [
        { base: '途', reading: 'と' },
        { base: '中', reading: 'ちゅう' }
      ],
      highlights: ['途中', 'で'],
      title: { en: 'On the way (途中で)', vi: 'Trên đường (途中で)' },
      explanation: {
        en: '途中で marks something happening while going somewhere: 来る 途中で 事故が ありました. Similar to 道で but emphasizes mid-route.',
        vi: '途中で đánh dấu việc xảy ra khi đang đi: 来る 途中で 事故が ありました. Gần nghĩa 道で nhưng nhấn giữa lộ trình.'
      },
      explanationRuby: [
        { base: '途', reading: 'と' },
        { base: '中', reading: 'ちゅう' },
        { base: '来', reading: 'く' },
        { base: '途', reading: 'と' },
        { base: '中', reading: 'ちゅう' },
        { base: '事', reading: 'じ' },
        { base: '故', reading: 'こ' },
        { base: '道', reading: 'みち' },
        { base: '途', reading: 'と' },
        { base: '中', reading: 'ちゅう' },
        { base: '来', reading: 'く' },
        { base: '途', reading: 'と' },
        { base: '中', reading: 'ちゅう' },
        { base: '事', reading: 'じ' },
        { base: '故', reading: 'こ' },
        { base: '道', reading: 'みち' }
      ],
      examples: [
        {
          jp: 'マラソンの 途中で 足が 痛く なりました。',
          romaji: 'Marason no tochū de ashi ga itaku narimashita.',
          meaning: {
            en: 'My legs started hurting midway through the marathon.',
            vi: 'Tôi thấy khó chịu khi đang chạy ma-ra-tông giữa chừng.'
          },
          ruby: [
            { base: '途', reading: 'と' },
            { base: '中', reading: 'ちゅう' },
            { base: '足', reading: 'あし' },
            { base: '痛', reading: 'いた' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson39-feelings',
      title: { en: 'The day of the typhoon', vi: 'Ngày có bão' },
      titleJp: '台風の 日',
      titleRuby: [
        { base: '台', reading: 'たい' },
        { base: '風', reading: 'ふう' },
        { base: '日', reading: 'ひ' }
      ],
      lines: [
        {
          jp: 'きのうは 台風が 来たので、学校が 休みに なりました。',
          romaji: 'Kinō wa taifū ga kita node, gakkō ga yasumi ni narimashita.',
          meaning: {
            en: 'Yesterday a typhoon came, so school was closed.',
            vi: 'Hôm qua có bão nên trường được nghỉ.'
          },
          ruby: [
            { base: '台', reading: 'たい' },
            { base: '風', reading: 'ふう' },
            { base: '来', reading: 'き' },
            { base: '学', reading: 'がっ' },
            { base: '校', reading: 'こう' },
            { base: '休', reading: 'やす' }
          ]
        },
        {
          jp: '父は 会社へ 行く 途中で、強い 雨に 降られました。',
          romaji: 'Chichi wa kaisha e iku tochū de, tsuyoi ame ni furaremashita.',
          meaning: {
            en: 'My father got caught in heavy rain on his way to work.',
            vi: 'Bố tôi bị mắc mưa to trên đường đi làm.'
          },
          ruby: [
            { base: '父', reading: 'ちち' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' },
            { base: '途', reading: 'と' },
            { base: '中', reading: 'ちゅう' },
            { base: '強', reading: 'つよ' },
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ]
        },
        {
          jp: '電車が 止まって、会社に 行けませんでした。',
          romaji: 'Densha ga tomatte, kaisha ni ikemasen deshita.',
          meaning: {
            en: 'The trains stopped, and he could not get to work.',
            vi: 'Tàu điện ngừng chạy nên bố không đến công ty được.'
          },
          ruby: [
            { base: '電', reading: 'でん' },
            { base: '車', reading: 'しゃ' },
            { base: '止', reading: 'と' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'ニュースを 見て、海岸の 町が 心配に なりました。',
          romaji: 'Nyūsu o mite, kaigan no machi ga shinpai ni narimashita.',
          meaning: {
            en: 'Watching the news, I got worried about the towns on the coast.',
            vi: 'Xem tin tức, tôi lo cho các thị trấn ven biển.'
          },
          ruby: [
            { base: '見', reading: 'み' },
            { base: '海', reading: 'かい' },
            { base: '岸', reading: 'がん' },
            { base: '町', reading: 'まち' },
            { base: '心', reading: 'しん' },
            { base: '配', reading: 'ぱい' }
          ]
        },
        {
          jp: 'でも、大きな 被害は なかったので、安心しました。',
          romaji: 'Demo, ōkina higai wa nakatta node, anshin shimashita.',
          meaning: {
            en: 'But there was no major damage, so I was relieved.',
            vi: 'Nhưng không có thiệt hại lớn nên tôi yên tâm.'
          },
          ruby: [
            { base: '大', reading: 'おお' },
            { base: '被', reading: 'ひ' },
            { base: '害', reading: 'がい' },
            { base: '安', reading: 'あん' },
            { base: '心', reading: 'しん' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Why could the father not get to work?',
            vi: 'Tại sao bố không đến công ty được?'
          },
          jp: 'どうして 父は 会社に 行けませんでしたか。',
          ruby: [
            { base: '父', reading: 'ちち' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Because the trains stopped', vi: 'Vì tàu điện ngừng chạy' },
              jp: '電車が 止まったから',
              ruby: [
                { base: '電', reading: 'でん' },
                { base: '車', reading: 'しゃ' },
                { base: '止', reading: 'と' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Because he had a fever', vi: 'Vì bị sốt' },
              jp: '熱が あったから',
              ruby: [{ base: '熱', reading: 'ねつ' }]
            },
            {
              id: 'c',
              label: { en: 'Because he overslept', vi: 'Vì ngủ quên' },
              jp: '寝坊したから',
              ruby: [
                { base: '寝', reading: 'ね' },
                { base: '坊', reading: 'ぼう' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Because he got lost', vi: 'Vì bị lạc đường' },
              jp: '道に 迷ったから',
              ruby: [
                { base: '道', reading: 'みち' },
                { base: '迷', reading: 'まよ' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'How did the writer feel in the end?',
            vi: 'Cuối cùng người viết cảm thấy thế nào?'
          },
          jp: '最後に どんな 気持ちに なりましたか。',
          ruby: [
            { base: '最', reading: 'さい' },
            { base: '後', reading: 'ご' },
            { base: '気', reading: 'き' },
            { base: '持', reading: 'も' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Relieved', vi: 'Yên tâm' },
              jp: '安心した',
              ruby: [
                { base: '安', reading: 'あん' },
                { base: '心', reading: 'しん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Sad', vi: 'Buồn' },
              jp: '悲しく なった',
              ruby: [{ base: '悲', reading: 'かな' }]
            },
            {
              id: 'c',
              label: { en: 'Angry', vi: 'Tức giận' },
              jp: '怒った',
              ruby: [{ base: '怒', reading: 'おこ' }]
            },
            {
              id: 'd',
              label: { en: 'Disappointed', vi: 'Thất vọng' },
              jp: 'がっかりした'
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
      title: { en: 'Feelings (気持ち)', vi: 'Tâm trạng' },
      introTerm: {
        jp: '気持ち',
        ruby: [
          { base: '気', reading: 'き' },
          { base: '持', reading: 'も' }
        ]
      },
      layout: 'stacked',
      rows: [
        {
          jp: 'うれしい',
          meaning: { en: 'happy, glad', vi: 'vui, mừng' }
        },
        {
          jp: '楽しい',
          ruby: [{ base: '楽', reading: 'たの' }],
          meaning: { en: 'fun, enjoyable', vi: 'vui vẻ' }
        },
        {
          jp: '悲しい',
          ruby: [{ base: '悲', reading: 'かな' }],
          meaning: { en: 'sad', vi: 'buồn, đau thương' }
        },
        {
          jp: 'びっくりする',
          meaning: { en: 'to be surprised', vi: 'ngạc nhiên, giật mình' }
        },
        {
          jp: 'がっかりする',
          meaning: { en: 'to be disappointed', vi: 'thất vọng' }
        },
        {
          jp: 'はらはらする',
          meaning: { en: 'to feel anxious watching', vi: 'sợ, run (khi theo dõi)' }
        }
      ]
    }
  ]
};
