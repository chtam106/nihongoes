import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 47 (hearsay そうです, 〜ようです, 〜がします). */
export const n4Lesson47: Lesson = {
  id: 'lesson-47',
  number: 47,
  title: {
    en: 'Hearsay and conjecture',
    vi: 'Nghe nói và suy đoán'
  },
  focus: {
    en: 'Report what you heard with plain form + そうです, infer from evidence with 〜ようです, and describe senses with 〜がします.',
    vi: 'Truyền đạt tin nghe được với thể thường + そうです, suy đoán từ dấu hiệu với 〜ようです, và mô tả giác quan với 〜がします.'
  },
  vocab: [
    {
      kana: 'ふきます',
      partOfSpeech: 'verb',
      kanji: '吹きます',
      romaji: 'fukimasu',
      meaning: { en: 'to blow [風が～: wind]', vi: 'thổi [gió ~]' },
      ruby: [{ base: '吹', reading: 'ふ' }]
    },
    {
      kana: 'もえます',
      partOfSpeech: 'verb',
      kanji: '燃えます',
      romaji: 'moemasu',
      meaning: { en: 'to burn [ごみが～: garbage]', vi: 'cháy [rác ~]' },
      ruby: [{ base: '燃', reading: 'も' }]
    },
    {
      kana: 'なくなります',
      partOfSpeech: 'verb',
      kanji: '亡くなります',
      romaji: 'nakunarimasu',
      meaning: {
        en: 'to pass away (euphemism for 死にます)',
        vi: 'qua đời (cách nói tránh của 死にます)'
      },
      ruby: [{ base: '亡', reading: 'な' }]
    },
    {
      kana: 'あつまります',
      partOfSpeech: 'verb',
      kanji: '集まります',
      romaji: 'atsumarimasu',
      meaning: { en: 'to gather [人が～: people]', vi: 'tập trung [người ~]' },
      ruby: [{ base: '集', reading: 'あつ' }]
    },
    {
      kana: 'わかれます',
      partOfSpeech: 'verb',
      kanji: '別れます',
      romaji: 'wakaremasu',
      meaning: { en: 'to part, to separate [人が～: people]', vi: 'chia tay [người ~]' },
      ruby: [{ base: '別', reading: 'わか' }]
    },
    {
      kana: 'します',
      partOfSpeech: 'verb',
      romaji: 'shimasu',
      meaning: {
        en: 'to be sensed [音/声/味/においが～: sound/voice/taste/smell]',
        vi: 'có [tiếng/âm thanh/vị/mùi ~]'
      }
    },
    {
      kana: 'きびしい',
      partOfSpeech: 'adjective',
      kanji: '厳しい',
      romaji: 'kibishii',
      meaning: { en: 'strict, severe', vi: 'nghiêm khắc' },
      ruby: [{ base: '厳', reading: 'きび' }]
    },
    {
      kana: 'ひどい',
      partOfSpeech: 'adjective',
      romaji: 'hidoi',
      meaning: { en: 'terrible, awful', vi: 'khủng khiếp, tệ' }
    },
    {
      kana: 'こわい',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '怖い',
      romaji: 'kowai',
      meaning: { en: 'scary, frightening', vi: 'sợ, đáng sợ' },
      ruby: [{ base: '怖', reading: 'こわ' }]
    },
    {
      kana: 'じっけん',
      partOfSpeech: 'noun',
      kanji: '実験',
      romaji: 'jikken',
      meaning: { en: 'experiment', vi: 'thực nghiệm' },
      ruby: [
        { base: '実', reading: 'じっ' },
        { base: '験', reading: 'けん' }
      ]
    },
    {
      kana: 'データ',
      partOfSpeech: 'noun',
      romaji: 'dēta',
      meaning: { en: 'data', vi: 'dữ liệu' }
    },
    {
      kana: 'じんこう',
      partOfSpeech: 'noun',
      kanji: '人口',
      romaji: 'jinkō',
      meaning: { en: 'population', vi: 'dân số' },
      ruby: [
        { base: '人', reading: 'じん' },
        { base: '口', reading: 'こう' }
      ]
    },
    {
      kana: 'におい',
      partOfSpeech: 'noun',
      romaji: 'nioi',
      meaning: { en: 'smell, odor', vi: 'mùi' }
    },
    {
      kana: 'かがく',
      partOfSpeech: 'noun',
      kanji: '科学',
      romaji: 'kagaku',
      meaning: { en: 'science', vi: 'khoa học' },
      ruby: [
        { base: '科', reading: 'か' },
        { base: '学', reading: 'がく' }
      ]
    },
    {
      kana: 'いがく',
      partOfSpeech: 'noun',
      kanji: '医学',
      romaji: 'igaku',
      meaning: { en: 'medical science', vi: 'y học' },
      ruby: [
        { base: '医', reading: 'い' },
        { base: '学', reading: 'がく' }
      ]
    },
    {
      kana: 'ぶんがく',
      partOfSpeech: 'noun',
      kanji: '文学',
      romaji: 'bungaku',
      meaning: { en: 'literature', vi: 'văn học' },
      ruby: [
        { base: '文', reading: 'ぶん' },
        { base: '学', reading: 'がく' }
      ]
    },
    {
      kana: 'パトカー',
      partOfSpeech: 'noun',
      romaji: 'patokā',
      meaning: { en: 'patrol car', vi: 'xe tuần tra cảnh sát' }
    },
    {
      kana: 'きゅうきゅうしゃ',
      partOfSpeech: 'noun',
      kanji: '救急車',
      romaji: 'kyūkyūsha',
      meaning: { en: 'ambulance', vi: 'xe cấp cứu' },
      ruby: [
        { base: '救', reading: 'きゅう' },
        { base: '急', reading: 'きゅう' },
        { base: '車', reading: 'しゃ' }
      ]
    },
    {
      kana: 'さんせい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '賛成',
      romaji: 'sansei',
      meaning: { en: 'agreement, approval', vi: 'tán thành' },
      ruby: [
        { base: '賛', reading: 'さん' },
        { base: '成', reading: 'せい' }
      ]
    },
    {
      kana: 'はんたい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '反対',
      romaji: 'hantai',
      meaning: { en: 'opposition, objection', vi: 'phản đối' },
      ruby: [
        { base: '反', reading: 'はん' },
        { base: '対', reading: 'たい' }
      ]
    },
    {
      kana: 'だいとうりょう',
      partOfSpeech: 'noun',
      kanji: '大統領',
      romaji: 'daitōryō',
      meaning: { en: 'president (of a country)', vi: 'tổng thống' },
      ruby: [
        { base: '大', reading: 'だい' },
        { base: '統', reading: 'とう' },
        { base: '領', reading: 'りょう' }
      ]
    },
    {
      kana: '～に よると',
      partOfSpeech: 'expression',
      romaji: '~ ni yoru to',
      meaning: {
        en: 'according to ~ (information source)',
        vi: 'theo ~ (nguồn thông tin)'
      }
    },
    {
      kana: 'こんやくします',
      partOfSpeech: 'verb',
      kanji: '婚約します',
      romaji: "kon'yaku shimasu",
      meaning: { en: 'to get engaged', vi: 'đính hôn, ăn hỏi' },
      ruby: [
        { base: '婚', reading: 'こん' },
        { base: '約', reading: 'やく' }
      ]
    },
    {
      kana: 'どうも',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'expression' },
      romaji: 'dōmo',
      meaning: {
        en: 'apparently, it seems (conjecture)',
        vi: 'có vẻ như (khi suy đoán)'
      }
    },
    {
      kana: 'こいびと',
      partOfSpeech: 'noun',
      kanji: '恋人',
      romaji: 'koibito',
      meaning: { en: 'lover, sweetheart', vi: 'người yêu' },
      ruby: [
        { base: '恋', reading: 'こい' },
        { base: '人', reading: 'びと' }
      ]
    },
    {
      kana: 'あいて',
      partOfSpeech: 'noun',
      kanji: '相手',
      romaji: 'aite',
      meaning: { en: 'partner, the other person', vi: 'đối phương, hôn phu/hôn thê' },
      ruby: [
        { base: '相', reading: 'あい' },
        { base: '手', reading: 'て' }
      ]
    },
    {
      kana: 'しりあいます',
      partOfSpeech: 'verb',
      kanji: '知り合います',
      romaji: 'shiriaimasu',
      meaning: { en: 'to get acquainted', vi: 'quen biết' },
      ruby: [
        { base: '知', reading: 'し' },
        { base: '合', reading: 'あ' }
      ]
    },
    {
      kana: 'けしょう',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '化粧',
      romaji: 'keshō',
      meaning: {
        en: 'makeup (～を します: to put on makeup)',
        vi: 'trang điểm (～を します: trang điểm)'
      },
      ruby: [
        { base: '化', reading: 'け' },
        { base: '粧', reading: 'しょう' }
      ]
    },
    {
      kana: 'せわを します',
      partOfSpeech: 'verb',
      kanji: '世話を します',
      romaji: 'sewa o shimasu',
      meaning: { en: 'to take care of', vi: 'chăm sóc' },
      ruby: [
        { base: '世', reading: 'せ' },
        { base: '話', reading: 'わ' }
      ]
    },
    {
      kana: 'じょせい',
      partOfSpeech: 'noun',
      kanji: '女性',
      romaji: 'josei',
      meaning: { en: 'woman, female', vi: 'phụ nữ, nữ' },
      ruby: [
        { base: '女', reading: 'じょ' },
        { base: '性', reading: 'せい' }
      ]
    },
    {
      kana: 'だんせい',
      partOfSpeech: 'noun',
      kanji: '男性',
      romaji: 'dansei',
      meaning: { en: 'man, male', vi: 'nam giới, nam' },
      ruby: [
        { base: '男', reading: 'だん' },
        { base: '性', reading: 'せい' }
      ]
    },
    {
      kana: 'ながいき',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '長生き',
      romaji: 'nagaiki',
      meaning: { en: 'long life (～します: to live long)', vi: 'sống thọ (～します: sống lâu)' },
      ruby: [
        { base: '長', reading: 'なが' },
        { base: '生', reading: 'い' }
      ]
    },
    {
      kana: 'りゆう',
      partOfSpeech: 'noun',
      kanji: '理由',
      romaji: 'riyuu',
      meaning: { en: 'reason', vi: 'lý do' },
      ruby: [
        { base: '理', reading: 'り' },
        { base: '由', reading: 'ゆう' }
      ]
    },
    {
      kana: 'かんけい',
      partOfSpeech: 'noun',
      kanji: '関係',
      romaji: 'kankei',
      meaning: { en: 'relation, connection', vi: 'quan hệ' },
      ruby: [
        { base: '関', reading: 'かん' },
        { base: '係', reading: 'けい' }
      ]
    }
  ],
  phrases: [
    {
      kana: '～によると',
      partOfSpeech: 'expression',
      romaji: '~ ni yoru to',
      meaning: { en: 'According to ~', vi: 'Theo ~' }
    },
    {
      kana: 'どうも こいびとが できた ようです。',
      partOfSpeech: 'expression',
      kanji: 'どうも 恋人が できた ようです。',
      romaji: 'Dōmo koibito ga dekita yō desu.',
      meaning: {
        en: 'It seems she has gotten a boyfriend.',
        vi: 'Có vẻ như chị ấy mới có người yêu.'
      },
      ruby: [
        { base: '恋', reading: 'こい' },
        { base: '人', reading: 'びと' }
      ]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson47-engagement',
      title: { en: 'I hear she got engaged', vi: 'Nghe nói chị ấy đính hôn' },
      speakers: [
        { id: 'watanabe', name: '渡辺' },
        { id: 'takahashi', name: '高橋' },
        { id: 'hayashi', name: '林' }
      ],
      lines: [
        {
          speakerId: 'watanabe',
          jp: '失礼します。先に 帰ります。',
          romaji: 'Shitsurei shimasu. Saki ni kaerimasu.',
          meaning: { en: 'Excuse me. I am leaving first.', vi: 'Xin phép, tôi về trước.' },
          ruby: [
            { base: '失', reading: 'しつ' },
            { base: '礼', reading: 'れい' },
            { base: '先', reading: 'さき' },
            { base: '帰', reading: 'かえ' }
          ]
        },
        {
          speakerId: 'takahashi',
          jp: 'あ、渡辺さん、ちょっと 待って。私も 帰ります。',
          romaji: 'A, Watanabe-san, chotto matte. Watashi mo kaerimasu.',
          meaning: {
            en: 'Oh, Ms. Watanabe, wait a moment. I am leaving too.',
            vi: 'A, chị Watanabe, đợi một chút. Tôi cũng về luôn.'
          },
          ruby: [
            { base: '渡', reading: 'わた' },
            { base: '辺', reading: 'なべ' },
            { base: '待', reading: 'ま' },
            { base: '私', reading: 'わたし' },
            { base: '帰', reading: 'かえ' }
          ]
        },
        {
          speakerId: 'watanabe',
          jp: 'すみません。急いで いるんです。',
          romaji: 'Sumimasen. Isoide iru n desu.',
          meaning: { en: 'Sorry. I am in a hurry.', vi: 'Xin lỗi, tôi rất vội.' },
          ruby: [{ base: '急', reading: 'いそ' }]
        },
        {
          speakerId: 'takahashi',
          jp: '渡辺さん、最近 早く 帰りますね。どうも 恋人が できた ようです。',
          romaji: 'Watanabe-san, saikin hayaku kaerimasu ne. Dōmo koibito ga dekita yō desu.',
          meaning: {
            en: 'Ms. Watanabe, you have been leaving early lately. It seems you got a boyfriend.',
            vi: 'Chị Watanabe dạo này về sớm nhỉ. Có vẻ như chị ấy mới có người yêu.'
          },
          ruby: [
            { base: '渡', reading: 'わた' },
            { base: '辺', reading: 'なべ' },
            { base: '最', reading: 'さい' },
            { base: '近', reading: 'さい' },
            { base: '早', reading: 'はや' },
            { base: '帰', reading: 'かえ' },
            { base: '恋', reading: 'こい' },
            { base: '人', reading: 'ひと' }
          ]
        },
        {
          speakerId: 'hayashi',
          jp: 'えっ、知らないんですか。最近 婚約した そうですよ。',
          romaji: "E, shiranai n desu ka. Saikin kon'yaku shita sō desu yo.",
          meaning: {
            en: 'What, you did not know? I hear she got engaged recently.',
            vi: 'Ô, anh không biết à. Gần đây nghe nói chị ấy mới đính hôn đấy.'
          },
          ruby: [
            { base: '知', reading: 'し' },
            { base: '最', reading: 'さい' },
            { base: '近', reading: 'さい' },
            { base: '婚', reading: 'こん' },
            { base: '約', reading: 'やく' }
          ]
        },
        {
          speakerId: 'takahashi',
          jp: '本当ですか。相手は だれですか。',
          romaji: 'Hontō desu ka. Aite wa dare desu ka.',
          meaning: { en: 'Really? Who is her partner?', vi: 'Thế à? Ai là đối phương?' },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '当', reading: 'とう' },
            { base: '相', reading: 'あい' },
            { base: '手', reading: 'て' }
          ]
        },
        {
          speakerId: 'hayashi',
          jp: 'IMCの 鈴木さんです。ワットさんの 結婚式で 知り合った そうです。',
          romaji: 'IMC no Suzuki-san desu. Watto-san no kekkonshiki de shiriatta sō desu.',
          meaning: {
            en: "Mr. Suzuki from IMC. I hear they met at Mr. Watt's wedding.",
            vi: 'Là anh Suzuki ở công ty IMC. Nghe nói họ quen nhau trong đám cưới anh Watt.'
          },
          ruby: [
            { base: '鈴', reading: 'すず' },
            { base: '木', reading: 'き' },
            { base: '結', reading: 'けっ' },
            { base: '婚', reading: 'こん' },
            { base: '式', reading: 'しき' },
            { base: '知', reading: 'し' },
            { base: '合', reading: 'あ' }
          ]
        },
        {
          speakerId: 'takahashi',
          jp: 'そうですか。',
          romaji: 'Sō desu ka.',
          meaning: { en: 'I see.', vi: 'Thế à.' }
        },
        {
          speakerId: 'hayashi',
          jp: '高橋さん、あなたは どうですか。',
          romaji: 'Takahashi-san, anata wa dō desu ka.',
          meaning: {
            en: 'Mr. Takahashi, what about you?',
            vi: 'Anh Takahashi, thế còn anh thì thế nào?'
          },
          ruby: [
            { base: '高', reading: 'たか' },
            { base: '橋', reading: 'はし' }
          ]
        },
        {
          speakerId: 'takahashi',
          jp: '私ですか。私に とって 仕事が 恋人です。',
          romaji: 'Watashi desu ka. Watashi ni totte shigoto ga koibito desu.',
          meaning: {
            en: 'Me? For me, work is my lover.',
            vi: 'Tôi ấy à? Đối với tôi thì công việc là người yêu.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '私', reading: 'わたし' },
            { base: '仕', reading: 'し' },
            { base: '事', reading: 'ごと' },
            { base: '恋', reading: 'こい' },
            { base: '人', reading: 'ひと' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N / Adj / V 普通形 そうです',
      flashcardSentences: [
        {
          jp: 'ニュースに よると、あした 台風が 来る そうです。',
          romaji: 'Nyūsu ni yoru to, ashita taifū ga kuru sō desu.',
          meaning: {
            en: 'According to the news, a typhoon is coming tomorrow.',
            vi: 'Theo tin tức thì ngày mai có bão.'
          },
          ruby: [
            { base: '台', reading: 'たい' },
            { base: '風', reading: 'ふう' },
            { base: '来', reading: 'く' }
          ]
        }
      ],
      patternRuby: [
        { base: '普', reading: 'ふ' },
        { base: '通', reading: 'つう' },
        { base: '形', reading: 'けい' }
      ],
      highlights: ['そう'],
      title: { en: 'I hear that ~ (hearsay そうです)', vi: 'Nghe nói ~ (そうです truyền tin)' },
      explanation: {
        en: 'Plain form + そうです reports information you heard or read - NOT appearance (that is 〜そうです after masu-stem from Lesson 43). ない → なさそう is different; hearsay keeps ない. For example: 雨が 降らない そうです.',
        vi: 'Thể thường + そうです truyền tin nghe/đọc được - KHÔNG phải vẻ ngoài (đó là 〜そうです sau thể ます ở Bài 43). Khi truyền tin, ない vẫn giữ nguyên. Ví dụ: 雨が 降らない そうです.'
      },
      explanationRuby: [
        { base: '雨', reading: 'あめ' },
        { base: '降', reading: 'ふ' }
      ],
      examples: [
        {
          jp: '天気予報によると、あした 寒くなる そうです。',
          romaji: 'Tenki yohō ni yoru to, ashita samuku naru sō desu.',
          meaning: {
            en: 'According to the weather forecast, it will get cold tomorrow.',
            vi: 'Theo dự báo thời tiết thì ngày mai trời trở lạnh.'
          },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '気', reading: 'き' },
            { base: '予', reading: 'よ' },
            { base: '報', reading: 'ほう' },
            { base: '寒', reading: 'さむ' }
          ]
        },
        {
          jp: '新聞で 読みましたが、1月に スピーチ大会が ある そうです。',
          romaji: 'Shinbun de yomimashita ga, ichigatsu ni supīchi taikai ga aru sō desu.',
          meaning: {
            en: 'I read in the newspaper that there will be a speech contest in January.',
            vi: 'Tôi đọc báo thấy nói tháng 1 sẽ có cuộc thi hùng biện.'
          },
          ruby: [
            { base: '新', reading: 'しん' },
            { base: '聞', reading: 'ぶん' },
            { base: '読', reading: 'よ' },
            { base: '月', reading: 'がつ' },
            { base: '大', reading: 'たい' },
            { base: '会', reading: 'かい' }
          ]
        },
        {
          jp: '渡辺さんは 最近 婚約した そうです。',
          romaji: "Watanabe-san wa saikin kon'yaku shita sō desu.",
          meaning: {
            en: 'I hear Ms. Watanabe got engaged recently.',
            vi: 'Nghe nói gần đây chị Watanabe đính hôn.'
          },
          ruby: [
            { base: '渡', reading: 'わた' },
            { base: '辺', reading: 'なべ' },
            { base: '最', reading: 'さい' },
            { base: '近', reading: 'さい' },
            { base: '婚', reading: 'こん' },
            { base: '約', reading: 'やく' }
          ]
        }
      ]
    },
    {
      pattern: 'N / Adj / V 普通形 ようです',
      flashcardSentences: [
        {
          jp: '外は 雨が 降って いる ようです。',
          romaji: 'Soto wa ame ga futte iru yō desu.',
          meaning: {
            en: 'It seems to be raining outside. (a guess from what you see or hear)',
            vi: 'Hình như bên ngoài đang mưa. (phán đoán dựa trên những gì thấy, nghe)'
          },
          ruby: [
            { base: '外', reading: 'そと' },
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ]
        }
      ],
      patternRuby: [
        { base: '普', reading: 'ふ' },
        { base: '通', reading: 'つう' },
        { base: '形', reading: 'けい' }
      ],
      highlights: ['よう'],
      title: { en: 'It seems ~ (〜ようです)', vi: 'Hình như ~ (〜ようです)' },
      explanation: {
        en: 'Plain form + ようです expresses conjecture based on what you see or sense. For example: 隣の 部屋に 人が いる ようです. It is stronger evidence than hearsay そうです.',
        vi: 'Thể thường + ようです suy đoán dựa trên quan sát/cảm nhận. Ví dụ: 隣の 部屋に 人が いる ようです. Bằng chứng mạnh hơn そうです truyền tin.'
      },
      explanationRuby: [
        { base: '隣', reading: 'とな' },
        { base: '部', reading: 'へ' },
        { base: '屋', reading: 'や' },
        { base: '人', reading: 'ひと' },
        { base: '隣', reading: 'とな' },
        { base: '部', reading: 'へ' },
        { base: '屋', reading: 'や' },
        { base: '人', reading: 'ひと' }
      ],
      examples: [
        {
          jp: '隣の 部屋に 人が いる ようです。',
          romaji: 'Tonari no heya ni hito ga iru yō desu.',
          meaning: {
            en: 'It seems there is someone in the next room.',
            vi: 'Hình như ở phòng bên cạnh có ai đó.'
          },
          ruby: [
            { base: '隣', reading: 'とな' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '人', reading: 'ひと' }
          ]
        },
        {
          jp: 'どうも 恋人が できた ようです。',
          romaji: 'Dōmo koibito ga dekita yō desu.',
          meaning: {
            en: 'It seems she has gotten a boyfriend.',
            vi: 'Có vẻ như chị ấy mới có người yêu.'
          },
          ruby: [
            { base: '恋', reading: 'こい' },
            { base: '人', reading: 'ひと' }
          ]
        },
        {
          jp: '人が たくさん 集まっている から、事故が あった ようです。',
          romaji: 'Hito ga takusan atsumatte iru kara, jiko ga atta yō desu.',
          meaning: {
            en: 'Many people are gathered, so it seems there was an accident.',
            vi: 'Đông người tập trung nên hình như có tai nạn.'
          },
          ruby: [
            { base: '人', reading: 'ひと' },
            { base: '集', reading: 'あつ' },
            { base: '事', reading: 'ごと' },
            { base: '故', reading: 'じ' }
          ]
        }
      ]
    },
    {
      pattern: 'N が します',
      flashcardSentences: [
        {
          jp: '台所から いい においが します。',
          romaji: 'Daidokoro kara ii nioi ga shimasu.',
          meaning: {
            en: "There's a nice smell coming from the kitchen.",
            vi: 'Từ bếp tỏa ra mùi thơm.'
          },
          ruby: [
            { base: '台', reading: 'だい' },
            { base: '所', reading: 'どころ' }
          ]
        }
      ],
      highlights: ['が', 'し'],
      title: { en: 'It smells/sounds/tastes ~ (〜がします)', vi: 'Có mùi/tiếng/vị ~ (〜がします)' },
      explanation: {
        en: 'N が します describes a sensory impression: 音/声/味/におい/感じ が します. The noun names what you perceive.',
        vi: 'N が します mô tả cảm giác giác quan: 音/声/味/におい/感じ が します. Danh từ là thứ bạn cảm nhận.'
      },
      explanationRuby: [
        { base: '音', reading: 'おと' },
        { base: '声', reading: 'こえ' },
        { base: '味', reading: 'あじ' },
        { base: '感', reading: 'かん' }
      ],
      examples: [
        {
          jp: '隣の 部屋から ピアノの 音が しますね。',
          romaji: 'Tonari no heya kara piano no oto ga shimasu ne.',
          meaning: {
            en: 'I can hear a piano from the next room.',
            vi: 'Có tiếng đàn piano từ phòng bên cạnh nhỉ.'
          },
          ruby: [
            { base: '隣', reading: 'となり' },
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '音', reading: 'おと' }
          ]
        },
        {
          jp: 'いい 花の においが します。',
          romaji: 'Ii hana no nioi ga shimasu.',
          meaning: { en: 'I smell nice flowers.', vi: 'Có mùi hoa thơm.' },
          ruby: [{ base: '花', reading: 'はな' }]
        },
        {
          jp: 'この スープは 少し 辛い 味が します。',
          romaji: 'Kono sūpu wa sukoshi karai aji ga shimasu.',
          meaning: { en: 'This soup tastes a little spicy.', vi: 'Súp này có vị hơi cay.' },
          ruby: [
            { base: '少', reading: 'すこ' },
            { base: '辛', reading: 'から' },
            { base: '味', reading: 'あじ' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson47-longlife',
      title: { en: 'Living a long life', vi: 'Sống lâu' },
      titleJp: '長生き',
      titleRuby: [
        { base: '長', reading: 'なが' },
        { base: '生', reading: 'い' }
      ],
      lines: [
        {
          jp: 'ニュースに よると、日本は 世界で いちばん 長生きの 国の 一つだ そうです。',
          romaji:
            'Nyūsu ni yoru to, Nihon wa sekai de ichiban nagaiki no kuni no hitotsu da sō desu.',
          meaning: {
            en: 'According to the news, Japan is one of the countries where people live longest.',
            vi: 'Theo tin tức, Nhật Bản là một trong những nước có tuổi thọ cao nhất thế giới.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '世', reading: 'せ' },
            { base: '界', reading: 'かい' },
            { base: '長', reading: 'なが' },
            { base: '生', reading: 'い' },
            { base: '国', reading: 'くに' },
            { base: '一', reading: 'ひと' }
          ]
        },
        {
          jp: '特に 女性は 男性より 長く 生きる そうです。',
          romaji: 'Toku ni josei wa dansei yori nagaku ikiru sō desu.',
          meaning: {
            en: 'Women in particular are said to live longer than men.',
            vi: 'Nghe nói đặc biệt phụ nữ sống lâu hơn nam giới.'
          },
          ruby: [
            { base: '特', reading: 'とく' },
            { base: '女', reading: 'じょ' },
            { base: '性', reading: 'せい' },
            { base: '男', reading: 'だん' },
            { base: '性', reading: 'せい' },
            { base: '長', reading: 'なが' },
            { base: '生', reading: 'い' }
          ]
        },
        {
          jp: '理由は 食事や 生活の 習慣に ある ようです。',
          romaji: 'Riyū wa shokuji ya seikatsu no shūkan ni aru yō desu.',
          meaning: {
            en: 'The reasons seem to lie in diet and daily habits.',
            vi: 'Lý do có vẻ nằm ở thói quen ăn uống và sinh hoạt.'
          },
          ruby: [
            { base: '理', reading: 'り' },
            { base: '由', reading: 'ゆう' },
            { base: '食', reading: 'しょく' },
            { base: '事', reading: 'じ' },
            { base: '生', reading: 'せい' },
            { base: '活', reading: 'かつ' },
            { base: '習', reading: 'しゅう' },
            { base: '慣', reading: 'かん' }
          ]
        },
        {
          jp: '例えば、魚や 野菜を よく 食べる ことが 体に いい そうです。',
          romaji: 'Tatoeba, sakana ya yasai o yoku taberu koto ga karada ni ii sō desu.',
          meaning: {
            en: 'For example, eating plenty of fish and vegetables is said to be good for you.',
            vi: 'Ví dụ, nghe nói ăn nhiều cá và rau rất tốt cho sức khỏe.'
          },
          ruby: [
            { base: '例', reading: 'たと' },
            { base: '魚', reading: 'さかな' },
            { base: '野', reading: 'や' },
            { base: '菜', reading: 'さい' },
            { base: '食', reading: 'た' },
            { base: '体', reading: 'からだ' }
          ]
        },
        {
          jp: '隣の おばあさんは 90歳ですが、毎朝 散歩していて、とても 元気そうです。',
          romaji:
            'Tonari no obāsan wa kyūjussai desu ga, maiasa sanpo shite ite, totemo genki sō desu.',
          meaning: {
            en: 'The old woman next door is 90, but she takes a walk every morning and looks very healthy.',
            vi: 'Bà cụ hàng xóm đã 90 tuổi nhưng sáng nào cũng đi dạo, trông rất khỏe.'
          },
          ruby: [
            { base: '隣', reading: 'となり' },
            { base: '歳', reading: 'さい' },
            { base: '毎', reading: 'まい' },
            { base: '朝', reading: 'あさ' },
            { base: '散', reading: 'さん' },
            { base: '歩', reading: 'ぽ' },
            { base: '元', reading: 'げん' },
            { base: '気', reading: 'き' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Who is said to live longer, women or men?',
            vi: 'Nghe nói phụ nữ hay nam giới sống lâu hơn?'
          },
          jp: '女性と 男性と どちらが 長く 生きる そうですか。',
          ruby: [
            { base: '女', reading: 'じょ' },
            { base: '性', reading: 'せい' },
            { base: '男', reading: 'だん' },
            { base: '性', reading: 'せい' },
            { base: '長', reading: 'なが' },
            { base: '生', reading: 'い' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Women', vi: 'Phụ nữ' },
              jp: '女性',
              ruby: [
                { base: '女', reading: 'じょ' },
                { base: '性', reading: 'せい' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Men', vi: 'Nam giới' },
              jp: '男性',
              ruby: [
                { base: '男', reading: 'だん' },
                { base: '性', reading: 'せい' }
              ]
            },
            {
              id: 'c',
              label: { en: 'The same', vi: 'Như nhau' },
              jp: '同じ',
              ruby: [{ base: '同', reading: 'おな' }]
            },
            {
              id: 'd',
              label: { en: 'Unknown', vi: 'Không biết' },
              jp: 'わからない'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What is said to be good for your health?',
            vi: 'Nghe nói điều gì tốt cho sức khỏe?'
          },
          jp: '体に いい ことは 何だ そうですか。',
          ruby: [
            { base: '体', reading: 'からだ' },
            { base: '何', reading: 'なん' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Eating plenty of fish and vegetables', vi: 'Ăn nhiều cá và rau' },
              jp: '魚や 野菜を よく 食べる こと',
              ruby: [
                { base: '魚', reading: 'さかな' },
                { base: '野', reading: 'や' },
                { base: '菜', reading: 'さい' },
                { base: '食', reading: 'た' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Going to bed late every night', vi: 'Tối nào cũng ngủ muộn' },
              jp: '毎晩 遅く 寝る こと',
              ruby: [
                { base: '毎', reading: 'まい' },
                { base: '晩', reading: 'ばん' },
                { base: '遅', reading: 'おそ' },
                { base: '寝', reading: 'ね' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Eating only meat', vi: 'Chỉ ăn thịt' },
              jp: '肉だけ 食べる こと',
              ruby: [
                { base: '肉', reading: 'にく' },
                { base: '食', reading: 'た' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Not walking much', vi: 'Ít đi bộ' },
              jp: 'あまり 歩かない こと',
              ruby: [{ base: '歩', reading: 'ある' }]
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
      title: { en: 'Giongo and gitaigo', vi: 'Từ tượng thanh và tượng hình' },
      introTerm: {
        jp: '擬音語・擬態語',
        ruby: [
          { base: '擬', reading: 'ぎ' },
          { base: '音', reading: 'おん' },
          { base: '語', reading: 'ご' },
          { base: '擬', reading: 'ぎ' },
          { base: '態', reading: 'たい' },
          { base: '語', reading: 'ご' }
        ]
      },
      layout: 'stacked',
      rows: [
        {
          jp: 'ザーザー 降る',
          ruby: [{ base: '降', reading: 'ふ' }],
          meaning: { en: 'rain pouring hard', vi: '(mưa) lộp bộp, ào ào' }
        },
        {
          jp: 'ピューピュー 吹く',
          ruby: [{ base: '吹', reading: 'ふ' }],
          meaning: { en: 'wind whistling', vi: '(gió) vù vù' }
        },
        {
          jp: 'ワンワン ほえる',
          meaning: { en: 'dog barking', vi: '(chó) gâu gâu' }
        },
        {
          jp: 'げらげら 笑う',
          ruby: [{ base: '笑', reading: 'わら' }],
          meaning: { en: 'laughing loudly', vi: '(cười) ha hả' }
        },
        {
          jp: 'しくしく 泣く',
          ruby: [{ base: '泣', reading: 'な' }],
          meaning: { en: 'sobbing quietly', vi: '(khóc) thút thít' }
        },
        {
          jp: 'きょろきょろ 見る',
          ruby: [{ base: '見', reading: 'み' }],
          meaning: { en: 'looking around restlessly', vi: '(nhìn) đảo mắt lia lịa' }
        },
        {
          jp: 'ぱくぱく 食べる',
          ruby: [{ base: '食', reading: 'た' }],
          meaning: { en: 'eating eagerly', vi: '(ăn) ngon lành' }
        },
        {
          jp: 'ぐうぐう 寝る',
          ruby: [{ base: '寝', reading: 'ね' }],
          meaning: { en: 'sleeping soundly', vi: '(ngủ) khò khò' }
        },
        {
          jp: 'すらすら 読む',
          ruby: [{ base: '読', reading: 'よ' }],
          meaning: { en: 'reading smoothly', vi: '(đọc) trôi chảy' }
        },
        {
          jp: 'ざらざら している',
          meaning: { en: 'feeling rough', vi: '(cảm giác) ráp, nhám' }
        },
        {
          jp: 'べたべた している',
          meaning: { en: 'feeling sticky', vi: '(cảm giác) dính, bết' }
        },
        {
          jp: 'つるつる している',
          meaning: { en: 'feeling smooth/slippery', vi: '(cảm giác) trơn, nhẵn' }
        }
      ]
    }
  ]
};
