import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 35 (条件形 ば, N なら, 疑問詞 + ばいいですか, ～ば～ほど). */
export const n4Lesson35: Lesson = {
  id: 'lesson-35',
  number: 35,
  title: {
    en: 'When and if',
    vi: 'Khi và nếu'
  },
  focus: {
    en: 'Make conditions with the ば form, pick up a topic with N なら, ask what to do with question word + V-ば いいですか, and say "the more..., the more..." with ～ば ～ほど.',
    vi: 'Diễn tả điều kiện với thể ば, tiếp lời về một chủ đề với N なら, hỏi nên làm gì với từ nghi vấn + V-ば いいですか, và nói "càng... càng..." với ～ば ～ほど.'
  },
  vocab: [
    {
      kana: 'さきます',
      partOfSpeech: 'verb',
      kanji: '咲きます',
      romaji: 'sakimasu',
      meaning: { en: 'to bloom [花が～: flowers]', vi: 'nở [花が～: hoa]' },
      ruby: [{ base: '咲', reading: 'さ' }]
    },
    {
      kana: 'かわります',
      partOfSpeech: 'verb',
      kanji: '変わります',
      romaji: 'kawarimasu',
      meaning: { en: 'to change [色が～: color]', vi: 'đổi, thay đổi [色が～: màu]' },
      ruby: [{ base: '変', reading: 'か' }]
    },
    {
      kana: 'こまります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '困ります',
      romaji: 'komarimasu',
      meaning: { en: 'to be troubled, to be at a loss', vi: 'khó khăn, lúng túng' },
      ruby: [{ base: '困', reading: 'こま' }]
    },
    {
      kana: 'つけます',
      partOfSpeech: 'verb',
      kanji: '付けます',
      romaji: 'tsukemasu',
      meaning: { en: 'to mark, to put on [丸を～: a circle]', vi: 'đánh [dấu tròn], gắn' },
      ruby: [{ base: '付', reading: 'つ' }]
    },
    {
      kana: 'なおります',
      partOfSpeech: 'verb',
      kanji: '治ります、直ります',
      romaji: 'naorimasu',
      meaning: {
        en: 'to be cured, to be fixed [病気が～ / 故障が～]',
        vi: 'khỏi [bệnh] / được sửa xong [hỏng hóc ~]'
      },
      ruby: [
        { base: '治', reading: 'なお' },
        { base: '直', reading: 'なお' }
      ]
    },
    {
      kana: 'クリックします',
      partOfSpeech: 'verb',
      romaji: 'kurikku shimasu',
      meaning: { en: 'to click (a mouse)', vi: 'click chuột' }
    },
    {
      kana: 'にゅうりょくします',
      partOfSpeech: 'verb',
      kanji: '入力します',
      romaji: 'nyūryoku shimasu',
      meaning: { en: 'to enter, to input', vi: 'nhập vào' },
      ruby: [
        { base: '入', reading: 'にゅう' },
        { base: '力', reading: 'りょく' }
      ]
    },
    {
      kana: 'ただしい',
      partOfSpeech: 'adjective',
      kanji: '正しい',
      romaji: 'tadashii',
      meaning: { en: 'correct, right', vi: 'đúng' },
      ruby: [{ base: '正', reading: 'ただ' }]
    },
    {
      kana: 'むこう',
      partOfSpeech: 'noun',
      kanji: '向こう',
      romaji: 'mukō',
      meaning: { en: 'over there, the other side', vi: 'đằng ấy, phía đối diện' },
      ruby: [{ base: '向', reading: 'む' }]
    },
    {
      kana: 'しま',
      partOfSpeech: 'noun',
      kanji: '島',
      romaji: 'shima',
      meaning: { en: 'island', vi: 'hòn đảo' },
      ruby: [{ base: '島', reading: 'しま' }]
    },
    {
      kana: 'みなと',
      partOfSpeech: 'noun',
      kanji: '港',
      romaji: 'minato',
      meaning: { en: 'port, harbor', vi: 'cảng' },
      ruby: [{ base: '港', reading: 'みなと' }]
    },
    {
      kana: 'きんじょ',
      partOfSpeech: 'noun',
      kanji: '近所',
      romaji: 'kinjo',
      meaning: { en: 'neighborhood', vi: 'hàng xóm, khu phố' },
      ruby: [
        { base: '近', reading: 'きん' },
        { base: '所', reading: 'じょ' }
      ]
    },
    {
      kana: 'おくじょう',
      partOfSpeech: 'noun',
      kanji: '屋上',
      romaji: 'okujō',
      meaning: { en: 'rooftop', vi: 'tầng thượng' },
      ruby: [
        { base: '屋', reading: 'おく' },
        { base: '上', reading: 'じょう' }
      ]
    },
    {
      kana: 'かいがい',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      kanji: '海外',
      romaji: 'kaigai',
      meaning: { en: 'overseas, abroad', vi: 'nước ngoài' },
      ruby: [
        { base: '海', reading: 'かい' },
        { base: '外', reading: 'がい' }
      ]
    },
    {
      kana: 'やまのぼり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '山登り',
      romaji: 'yamanobori',
      meaning: { en: 'mountain climbing', vi: 'leo núi' },
      ruby: [
        { base: '山', reading: 'やま' },
        { base: '登', reading: 'のぼ' }
      ]
    },
    {
      kana: 'れきし',
      partOfSpeech: 'noun',
      kanji: '歴史',
      romaji: 'rekishi',
      meaning: { en: 'history', vi: 'lịch sử' },
      ruby: [
        { base: '歴', reading: 'れき' },
        { base: '史', reading: 'し' }
      ]
    },
    {
      kana: 'きかい',
      partOfSpeech: 'noun',
      kanji: '機会',
      romaji: 'kikai',
      meaning: { en: 'chance, opportunity', vi: 'cơ hội' },
      ruby: [
        { base: '機', reading: 'き' },
        { base: '会', reading: 'かい' }
      ]
    },
    {
      kana: 'きょか',
      partOfSpeech: 'noun',
      kanji: '許可',
      romaji: 'kyoka',
      meaning: { en: 'permission', vi: 'sự cho phép' },
      ruby: [
        { base: '許', reading: 'きょ' },
        { base: '可', reading: 'か' }
      ]
    },
    {
      kana: 'まる',
      partOfSpeech: 'noun',
      kanji: '丸',
      romaji: 'maru',
      meaning: { en: 'circle (mark)', vi: 'dấu tròn' },
      ruby: [{ base: '丸', reading: 'まる' }]
    },
    {
      kana: 'ふりがな',
      partOfSpeech: 'noun',
      romaji: 'furigana',
      meaning: {
        en: 'furigana (kana showing kanji readings)',
        vi: 'furigana (chữ kana biểu thị cách đọc kanji)'
      }
    },
    {
      kana: 'せつび',
      partOfSpeech: 'noun',
      kanji: '設備',
      romaji: 'setsubi',
      meaning: { en: 'equipment, facilities', vi: 'thiết bị' },
      ruby: [
        { base: '設', reading: 'せつ' },
        { base: '備', reading: 'び' }
      ]
    },
    {
      kana: 'レバー',
      partOfSpeech: 'noun',
      romaji: 'rebā',
      meaning: { en: 'lever', vi: 'cần, cần gạt' }
    },
    {
      kana: 'キー',
      partOfSpeech: 'noun',
      romaji: 'kī',
      meaning: { en: 'key (keyboard)', vi: 'phím (bàn phím)' }
    },
    {
      kana: 'カーテン',
      partOfSpeech: 'noun',
      romaji: 'kāten',
      meaning: { en: 'curtain', vi: 'rèm cửa' }
    },
    {
      kana: 'ひも',
      partOfSpeech: 'noun',
      romaji: 'himo',
      meaning: { en: 'string, cord', vi: 'sợi dây' }
    },
    {
      kana: 'すいはんき',
      partOfSpeech: 'noun',
      kanji: '炊飯器',
      romaji: 'suihanki',
      meaning: { en: 'rice cooker', vi: 'nồi cơm điện' },
      ruby: [
        { base: '炊', reading: 'すい' },
        { base: '飯', reading: 'はん' },
        { base: '器', reading: 'き' }
      ]
    },
    {
      kana: 'は',
      partOfSpeech: 'noun',
      kanji: '葉',
      romaji: 'ha',
      meaning: { en: 'leaf', vi: 'lá cây' },
      ruby: [{ base: '葉', reading: 'は' }]
    },
    {
      kana: 'むかし',
      partOfSpeech: 'noun',
      kanji: '昔',
      romaji: 'mukashi',
      meaning: { en: 'old days, long ago', vi: 'ngày xưa' },
      ruby: [{ base: '昔', reading: 'むかし' }]
    },
    {
      kana: 'もっと',
      partOfSpeech: 'adverb',
      romaji: 'motto',
      meaning: { en: 'more', vi: 'hơn nữa' }
    },
    {
      kana: 'それなら',
      partOfSpeech: 'conjunction',
      romaji: 'sorenara',
      meaning: { en: 'in that case, then', vi: 'nếu thế thì, nếu vậy thì' }
    },
    {
      kana: 'やこうバス',
      partOfSpeech: 'noun',
      kanji: '夜行バス',
      romaji: 'yakō basu',
      meaning: { en: 'overnight bus', vi: 'xe buýt đêm' },
      ruby: [
        { base: '夜', reading: 'や' },
        { base: '行', reading: 'こう' }
      ]
    },
    {
      kana: 'さあ',
      partOfSpeech: 'interjection',
      romaji: 'sā',
      meaning: {
        en: 'well, now (when unsure how to answer)',
        vi: 'ờ, à (dùng khi không nắm rõ việc gì)'
      }
    },
    {
      kana: 'りょこうしゃ',
      partOfSpeech: 'noun',
      kanji: '旅行社',
      romaji: 'ryokōsha',
      meaning: { en: 'travel agency', vi: 'công ty du lịch' },
      ruby: [
        { base: '旅', reading: 'りょ' },
        { base: '行', reading: 'こう' },
        { base: '社', reading: 'しゃ' }
      ]
    },
    {
      kana: 'くわしい',
      partOfSpeech: 'adjective',
      kanji: '詳しい',
      romaji: 'kuwashii',
      meaning: { en: 'detailed, well-informed', vi: 'cụ thể, chi tiết' },
      ruby: [{ base: '詳', reading: 'くわ' }]
    },
    {
      kana: 'スキーじょう',
      partOfSpeech: 'noun',
      kanji: 'スキー場',
      romaji: 'sukī-jō',
      meaning: { en: 'ski resort', vi: 'khu trượt tuyết' },
      ruby: [{ base: '場', reading: 'じょう' }]
    },
    {
      kana: 'まじわります',
      partOfSpeech: 'verb',
      kanji: '交わります',
      romaji: 'majiwarimasu',
      meaning: { en: 'to associate with, to mingle with', vi: 'chơi với, quen với' },
      ruby: [{ base: '交', reading: 'まじ' }]
    },
    {
      kana: 'ことわざ',
      partOfSpeech: 'noun',
      kanji: '諺',
      romaji: 'kotowaza',
      meaning: { en: 'proverb', vi: 'tục ngữ, thành ngữ' },
      ruby: [{ base: '諺', reading: 'ことわざ' }]
    },
    {
      kana: 'かんけい',
      partOfSpeech: 'noun',
      kanji: '関係',
      romaji: 'kankei',
      meaning: { en: 'relation, relationship', vi: 'quan hệ' },
      ruby: [
        { base: '関', reading: 'かん' },
        { base: '係', reading: 'けい' }
      ]
    },
    {
      kana: 'なかよくします',
      partOfSpeech: 'verb',
      kanji: '仲よくします',
      romaji: 'nakayoku shimasu',
      meaning: { en: 'to get along (well)', vi: 'chơi thân với, hòa thuận' },
      ruby: [{ base: '仲', reading: 'なか' }]
    },
    {
      kana: 'ひつよう [な]',
      partOfSpeech: 'adjective',
      kanji: '必要 [な]',
      romaji: 'hitsuyō [na]',
      meaning: { en: 'necessary', vi: 'cần thiết' },
      ruby: [
        { base: '必', reading: 'ひつ' },
        { base: '要', reading: 'よう' }
      ]
    }
  ],
  phrases: [
    {
      kana: 'いい ところ、しっていますか。',
      partOfSpeech: 'expression',
      kanji: 'いい 所、知っていますか。',
      romaji: 'Ii tokoro, shitte imasu ka.',
      meaning: { en: 'Do you know a good place?', vi: 'Anh/chị biết chỗ nào hay không?' },
      ruby: [
        { base: '所', reading: 'ところ' },
        { base: '知', reading: 'し' }
      ]
    },
    {
      kana: 'それなら、くさつか しがこうげんが いいですよ。',
      partOfSpeech: 'expression',
      kanji: 'それなら、草津か 志賀高原が いいですよ。',
      romaji: 'Sorenara, Kusatsu ka Shiga-Kōgen ga ii desu yo.',
      meaning: {
        en: 'In that case, Kusatsu or Shiga-Kogen would be good.',
        vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy.'
      },
      ruby: [
        { base: '草', reading: 'くさ' },
        { base: '津', reading: 'つ' },
        { base: '志', reading: 'し' },
        { base: '賀', reading: 'が' },
        { base: '高', reading: 'こう' },
        { base: '原', reading: 'げん' }
      ]
    },
    {
      kana: 'これで おわりましょう。',
      partOfSpeech: 'expression',
      romaji: 'Kore de owarimashō.',
      meaning: { en: 'Let us stop here.', vi: 'Chúng ta dừng ở đây nhé.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson35-ski',
      title: { en: 'Planning a ski trip', vi: 'Lên kế hoạch đi trượt tuyết' },
      speakers: [
        { id: 'thawaphon', name: 'タワポン' },
        { id: 'suzuki', name: '鈴木' }
      ],
      lines: [
        {
          speakerId: 'thawaphon',
          jp: '鈴木さん、冬休みに スキーに 行きたいんですが、いい 所、知っていますか。',
          romaji: 'Suzuki-san, fuyuyasumi ni sukī ni ikitai n desu ga, ii tokoro, shitte imasu ka.',
          meaning: {
            en: 'Mr. Suzuki, I want to go skiing during winter break. Do you know a good place?',
            vi: 'Anh Suzuki, tôi muốn đi trượt tuyết trong kỳ nghỉ đông. Anh biết chỗ nào hay không?'
          },
          ruby: [
            { base: '鈴', reading: 'すず' },
            { base: '木', reading: 'き' },
            { base: '冬', reading: 'ふゆ' },
            { base: '休', reading: 'やす' },
            { base: '行', reading: 'い' },
            { base: '所', reading: 'じょ' },
            { base: '知', reading: 'ち' }
          ]
        },
        {
          speakerId: 'suzuki',
          jp: '何日くらい 行く つもりですか。',
          romaji: 'Nan-nichi kurai iku tsumori desu ka.',
          meaning: { en: 'About how many days do you plan to go?', vi: 'Anh định đi mấy ngày?' },
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '日', reading: 'にっ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'thawaphon',
          jp: '3日くらいです。',
          romaji: 'Mikka kurai desu.',
          meaning: { en: 'About three days.', vi: 'Khoảng 3 ngày.' },
          ruby: [{ base: '日', reading: 'にっ' }]
        },
        {
          speakerId: 'suzuki',
          jp: 'それなら、草津か 志賀高原が いいですよ。温泉も ありますし。',
          romaji: 'Sorenara, Kusatsu ka Shiga-Kōgen ga ii desu yo. Onsen mo arimasu shi.',
          meaning: {
            en: 'In that case, Kusatsu or Shiga-Kogen would be good. There are hot springs too.',
            vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy. Ở đó còn có suối nước nóng nữa.'
          },
          ruby: [
            { base: '草', reading: 'くさ' },
            { base: '津', reading: 'つ' },
            { base: '志', reading: 'し' },
            { base: '賀', reading: 'が' },
            { base: '高', reading: 'こう' },
            { base: '原', reading: 'げん' },
            { base: '温', reading: 'おん' },
            { base: '泉', reading: 'せん' }
          ]
        },
        {
          speakerId: 'thawaphon',
          jp: 'どうやって 行けば いいですか。',
          romaji: 'Dō yatte ikeba ii desu ka.',
          meaning: { en: 'How should I get there?', vi: 'Tôi phải đi như thế nào?' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          speakerId: 'suzuki',
          jp: 'JRの 電車で 行くか、夜行バスで 行くと 安いですよ。',
          romaji: 'JR no densha de iku ka, yakō basu de iku to yasui desu yo.',
          meaning: {
            en: 'You can go by JR train, or an overnight bus is cheaper.',
            vi: 'Anh có thể đi bằng tàu điện JR, hoặc đi bằng xe buýt đêm thì rẻ hơn.'
          },
          ruby: [
            { base: '電', reading: 'でん' },
            { base: '車', reading: 'しゃ' },
            { base: '行', reading: 'い' },
            { base: '夜', reading: 'や' },
            { base: '行', reading: 'こう' },
            { base: '行', reading: 'い' },
            { base: '安', reading: 'やす' }
          ]
        },
        {
          speakerId: 'thawaphon',
          jp: 'どちらが 安いですか。',
          romaji: 'Dochira ga yasui desu ka.',
          meaning: { en: 'Which is cheaper?', vi: 'Đi thế nào rẻ hơn?' },
          ruby: [{ base: '安', reading: 'やす' }]
        },
        {
          speakerId: 'suzuki',
          jp: 'さあ、旅行社に 行けば 詳しい ことが わかりますよ。',
          romaji: 'Sā, ryokōsha ni ikeba kuwashii koto ga wakarimasu yo.',
          meaning: {
            en: 'Well, if you go to a travel agency you can find out the details.',
            vi: 'Ờ, anh đến công ty du lịch thì sẽ biết cụ thể hơn đấy.'
          },
          ruby: [
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' },
            { base: '詳', reading: 'くわ' }
          ]
        },
        {
          speakerId: 'thawaphon',
          jp: 'そうですか。ありがとう ございます。',
          romaji: 'Sō desu ka. Arigatō gozaimasu.',
          meaning: { en: 'I see. Thank you very much.', vi: 'Thế à. Cảm ơn anh nhiều.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ば',
      flashcardSentences: [
        {
          jp: '安ければ、買います。',
          romaji: 'Yasukereba, kaimasu.',
          meaning: {
            en: "If it's cheap, I'll buy it. (state a condition)",
            vi: 'Nếu rẻ thì tôi sẽ mua. (nêu điều kiện)'
          },
          ruby: [
            { base: '安', reading: 'やす' },
            { base: '買', reading: 'か' }
          ]
        },
        {
          jp: 'ボタンを 押せば、窓が 開きます。',
          romaji: 'Botan o oseba, mado ga akimasu.',
          meaning: {
            en: 'If you press the button, the window opens. (stating a condition)',
            vi: 'Bấm nút thì cửa sổ sẽ mở. (nêu điều kiện)'
          },
          ruby: [
            { base: '押', reading: 'お' },
            { base: '窓', reading: 'まど' },
            { base: '開', reading: 'あ' }
          ]
        },
        {
          jp: '急がなければ、間に合いません。',
          romaji: 'Isoganakereba, ma ni aimasen.',
          meaning: {
            en: "If you don't hurry, you won't make it. (stating a condition)",
            vi: 'Không nhanh lên thì sẽ không kịp. (nêu điều kiện)'
          },
          ruby: [
            { base: '急', reading: 'いそ' },
            { base: '間', reading: 'ま' },
            { base: '合', reading: 'あ' }
          ]
        }
      ],
      highlights: ['ば'],
      title: { en: 'Conditional form (V-ば)', vi: 'Thể điều kiện (V-ば)' },
      explanation: {
        en: 'The ば form states a condition for what follows. For example: 天気が よければ、島が 見えます. From the ます form: Group I: change the sound before ます from the い row to the え row and add ば: 行きます→行けば, 押します→押せば. Group II: drop ます and add れば: 食べます→食べれば. Group III: します→すれば, 来ます→来れば (read くれば). Negative: ない→なければ. い-adjectives: い→ければ (いい→よければ); な-adjectives and nouns use なら.',
        vi: 'Thể ば (thể điều kiện) nêu điều kiện để vế sau xảy ra. Ví dụ: 天気が よければ、島が 見えます. Cách đổi từ thể ます: Nhóm I: đổi âm trước ます từ hàng い sang hàng え rồi thêm ば: 行きます→行けば, 押します→押せば. Nhóm II: bỏ ます, thêm れば: 食べます→食べれば. Nhóm III: します→すれば, 来ます→来れば (đọc là くれば). Phủ định: ない→なければ. Tính từ い: い→ければ (いい→よければ); tính từ な và danh từ dùng なら.'
      },
      explanationRuby: [
        { base: '天', reading: 'てん' },
        { base: '気', reading: 'き' },
        { base: '島', reading: 'しま' },
        { base: '見', reading: 'み' },
        { base: '行', reading: 'い' },
        { base: '行', reading: 'い' },
        { base: '押', reading: 'お' },
        { base: '押', reading: 'お' },
        { base: '食', reading: 'た' },
        { base: '食', reading: 'た' },
        { base: '来', reading: 'き' },
        { base: '来', reading: 'く' }
      ],
      examples: [
        {
          jp: '天気が よければ、向こうに 島が 見えます。',
          romaji: 'Tenki ga yokereba, mukō ni shima ga miemasu.',
          meaning: {
            en: 'If the weather is good, you can see an island over there.',
            vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.'
          },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '気', reading: 'き' },
            { base: '向', reading: 'む' },
            { base: '島', reading: 'しま' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: 'ボタンを 押せば、窓が 開きます。',
          romaji: 'Botan o oseba, mado ga akimasu.',
          meaning: {
            en: 'If you press the button, the window opens.',
            vi: 'Nếu bấm nút thì cửa sổ sẽ mở.'
          },
          ruby: [
            { base: '押', reading: 'お' },
            { base: '窓', reading: 'まど' },
            { base: '開', reading: 'あ' }
          ]
        },
        {
          jp: '急がなければ、間に 合いませんよ。',
          romaji: 'Isoganakereba, ma ni aimasen yo.',
          meaning: {
            en: 'If you do not hurry, you will not make it.',
            vi: 'Nếu không nhanh lên thì sẽ không kịp đâu.'
          },
          ruby: [
            { base: '急', reading: 'いそ' },
            { base: '間', reading: 'ま' },
            { base: '合', reading: 'あ' }
          ]
        }
      ]
    },
    {
      pattern: 'N なら',
      flashcardSentences: [
        {
          jp: '温泉なら、箱根が いいですよ。',
          romaji: 'Onsen nara, Hakone ga ii desu yo.',
          meaning: {
            en: 'If you want hot springs, Hakone is good.',
            vi: 'Nếu muốn đi suối nước nóng thì Hakone hay lắm đấy.'
          },
          ruby: [
            { base: '温', reading: 'おん' },
            { base: '泉', reading: 'せん' },
            { base: '箱', reading: 'はこ' },
            { base: '根', reading: 'ね' }
          ]
        }
      ],
      highlights: ['なら'],
      title: { en: 'If it is N (N なら)', vi: 'Nếu là N thì (N なら)' },
      explanation: {
        en: 'Use N なら to pick up a topic the other person just raised and give advice or information about it. For example: 温泉なら、白馬が いいですよ.',
        vi: 'N なら dùng khi tiếp lời về điều đối phương vừa nhắc đến, rồi đưa ra lời khuyên hay thông tin về điều đó. Ví dụ: 温泉なら、白馬が いいですよ.'
      },
      explanationRuby: [
        { base: '温', reading: 'おん' },
        { base: '泉', reading: 'せん' },
        { base: '白', reading: 'はく' },
        { base: '馬', reading: 'ば' }
      ],
      examples: [
        {
          jp: '温泉に 行きたいんですが、いい 所、知りませんか。',
          romaji: 'Onsen ni ikitai n desu ga, ii tokoro, shirimasen ka.',
          meaning: {
            en: 'I want to go to a hot spring. Do you know a good place?',
            vi: 'Tôi muốn đi suối nước nóng. Anh/chị có biết chỗ nào hay không?'
          },
          dialogueGroup: 'onsen',
          ruby: [
            { base: '温', reading: 'おん' },
            { base: '泉', reading: 'せん' },
            { base: '行', reading: 'い' },
            { base: '所', reading: 'ところ' },
            { base: '知', reading: 'し' }
          ]
        },
        {
          jp: '……温泉なら、白馬が いいですよ。',
          romaji: '……Onsen nara, Hakuba ga ii desu yo.',
          meaning: {
            en: '...For hot springs, Hakuba is good.',
            vi: '...Suối nước nóng thì Hakuba được đấy.'
          },
          dialogueGroup: 'onsen',
          ruby: [
            { base: '温', reading: 'おん' },
            { base: '泉', reading: 'せん' },
            { base: '白', reading: 'はく' },
            { base: '馬', reading: 'ば' }
          ]
        },
        {
          jp: '北海道旅行なら、6月が いいですよ。',
          romaji: 'Hokkaidō ryokō nara, roku-gatsu ga ii desu yo.',
          meaning: {
            en: 'For a trip to Hokkaido, June is a good time.',
            vi: 'Nếu đi du lịch Hokkaido thì nên đi vào tháng 6.'
          },
          ruby: [
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' },
            { base: '月', reading: 'がつ' }
          ]
        }
      ]
    },
    {
      pattern: '疑問詞 + V-ば いいですか',
      answers: {
        explanation: {
          en: 'Answer with the same V-ば いいです form.',
          vi: 'Trả lời bằng chính dạng V-ば いいです.'
        },
        examples: [
          {
            jp: 'この ボタンを 押せば いいですよ。',
            romaji: 'Kono botan o oseba ii desu yo.',
            meaning: { en: 'Just press this button.', vi: 'Bạn bấm nút này là được.' },
            ruby: [{ base: '押', reading: 'お' }]
          },
          {
            jp: '受付に 出せば いいです。',
            romaji: 'Uketsuke ni daseba ii desu.',
            meaning: { en: 'Hand it in at reception.', vi: 'Bạn nộp ở quầy lễ tân là được.' },
            ruby: [
              { base: '受', reading: 'うけ' },
              { base: '付', reading: 'つけ' },
              { base: '出', reading: 'だ' }
            ]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: '何時に 来れば いいですか。',
          romaji: 'Nanji ni kureba ii desu ka.',
          meaning: {
            en: 'What time should I come? (asking for instructions, a little more formal)',
            vi: 'Tôi nên đến lúc mấy giờ? (xin chỉ dẫn, hơi trang trọng hơn)'
          },
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '時', reading: 'じ' },
            { base: '来', reading: 'く' }
          ]
        },
        {
          jp: '10時に 来れば いいですよ。',
          romaji: 'Jū-ji ni kureba ii desu yo.',
          meaning: {
            en: 'Come at ten and you\'ll be fine. (answer to "What time should I come?")',
            vi: 'Bạn đến lúc 10 giờ là được. (trả lời câu "Tôi nên đến lúc mấy giờ?")'
          },
          ruby: [
            { base: '時', reading: 'じ' },
            { base: '来', reading: 'く' }
          ]
        }
      ],
      patternRuby: [
        { base: '疑', reading: 'ぎ' },
        { base: '問', reading: 'もん' },
        { base: '詞', reading: 'し' }
      ],
      highlights: ['ば', 'いい', 'です', 'か'],
      title: {
        en: 'What should I do? (question word + V-ば いいですか)',
        vi: 'Nên làm thế nào? (từ nghi vấn + V-ば いいですか)'
      },
      explanation: {
        en: 'Ask what you should do with question word + ば form + いいですか. For example: 本を 借りたいんですが、どうすれば いいですか. It means the same as ～たら いいですか from Lesson 26.',
        vi: 'Hỏi nên làm thế nào bằng từ nghi vấn + thể ば + いいですか. Ví dụ: 本を 借りたいんですが、どうすれば いいですか. Nghĩa giống ～たら いいですか ở bài 26.'
      },
      explanationRuby: [
        { base: '本', reading: 'ほん' },
        { base: '借', reading: 'か' }
      ],
      examples: [
        {
          jp: 'パソコンが 動かないんですが、どうすれば いいですか。',
          romaji: 'Pasokon ga ugokanai n desu ga, dō sureba ii desu ka.',
          meaning: {
            en: 'My computer will not work. What should I do?',
            vi: 'Máy tính không chạy, tôi nên làm thế nào?'
          },
          ruby: [{ base: '動', reading: 'うご' }]
        },
        {
          jp: 'この 書類は だれに 出せば いいですか。',
          romaji: 'Kono shorui wa dare ni daseba ii desu ka.',
          meaning: {
            en: 'Who should I submit this document to?',
            vi: 'Giấy tờ này tôi nên nộp cho ai?'
          },
          ruby: [
            { base: '書', reading: 'しょ' },
            { base: '類', reading: 'るい' },
            { base: '出', reading: 'だ' }
          ]
        }
      ]
    },
    {
      pattern: '～ば ～ほど',
      flashcardSentences: [
        {
          jp: '練習すれば するほど 上手に なります。',
          romaji: 'Renshū sureba suru hodo jōzu ni narimasu.',
          meaning: {
            en: 'The more you practice, the better you get.',
            vi: 'Càng luyện tập càng giỏi.'
          },
          ruby: [
            { base: '練', reading: 'れん' },
            { base: '習', reading: 'しゅう' },
            { base: '上', reading: 'じょう' },
            { base: '手', reading: 'ず' }
          ]
        }
      ],
      highlights: ['ば', 'ほど'],
      title: { en: 'The more..., the more... (～ば ～ほど)', vi: 'Càng... càng... (～ば ～ほど)' },
      explanation: {
        en: 'Repeat the same word, first in the ば form, then in the dictionary form + ほど, to say "the more..., the more...". For example: 練習すれば するほど 上手に なります. An example with an い-adjective: 安ければ 安いほど いいです.',
        vi: 'Lặp lại cùng một từ, lần đầu ở thể ば, lần sau ở thể từ điển + ほど, để nói "càng... càng...". Ví dụ: 練習すれば するほど 上手に なります. Ví dụ với tính từ い: 安ければ 安いほど いいです.'
      },
      explanationRuby: [
        { base: '練', reading: 'れん' },
        { base: '習', reading: 'しゅう' },
        { base: '上', reading: 'じょう' },
        { base: '手', reading: 'ず' },
        { base: '安', reading: 'やす' },
        { base: '安', reading: 'やす' }
      ],
      examples: [
        {
          jp: '日本語は 勉強すれば するほど おもしろく なります。',
          romaji: 'Nihongo wa benkyō sureba suru hodo omoshiroku narimasu.',
          meaning: {
            en: 'The more you study Japanese, the more interesting it gets.',
            vi: 'Tiếng Nhật càng học càng thấy thú vị.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' }
          ]
        },
        {
          jp: 'パソコンは 軽ければ 軽いほど 便利です。',
          romaji: 'Pasokon wa karukereba karui hodo benri desu.',
          meaning: {
            en: 'The lighter a computer is, the more convenient it is.',
            vi: 'Máy tính càng nhẹ càng tiện.'
          },
          ruby: [
            { base: '軽', reading: 'かる' },
            { base: '軽', reading: 'かる' },
            { base: '便', reading: 'べん' },
            { base: '利', reading: 'り' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson35-proverbs',
      title: { en: 'Words that travel with you', vi: 'Những câu đi cùng cuộc sống' },
      titleJp: 'ことわざ',
      lines: [
        {
          jp: '日本には ことわざが たくさん あります。',
          romaji: 'Nihon ni wa kotowaza ga takusan arimasu.',
          meaning: { en: 'Japan has many proverbs.', vi: 'Ở Nhật có rất nhiều tục ngữ.' },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' }
          ]
        },
        {
          jp: '「住めば 都」は、どこに 住んでも 慣れれば その 所が 一番 よく なる、という 意味です。',
          romaji:
            '「Sumeba miyako」 wa, doko ni sunde mo narereba sono tokoro ga ichiban yoku naru, to iu imi desu.',
          meaning: {
            en: '"If you live somewhere, it becomes your capital" means that wherever you live, once you get used to it, that place becomes the best.',
            vi: '"Ở đâu lâu cũng thành kinh đô" nghĩa là bất cứ đâu, cứ sống lâu và quen thì nơi đó trở thành nơi tốt nhất.'
          },
          ruby: [
            { base: '住', reading: 'す' },
            { base: '都', reading: 'みやこ' },
            { base: '住', reading: 'す' },
            { base: '慣', reading: 'な' },
            { base: '所', reading: 'じょ' },
            { base: '一', reading: 'いち' },
            { base: '番', reading: 'ばん' },
            { base: '意', reading: 'い' },
            { base: '味', reading: 'み' }
          ]
        },
        {
          jp: '近所の 人と 仲よく すると、生活が 楽に なります。',
          romaji: 'Kinjo no hito to nakayoku suru to, seikatsu ga raku ni narimasu.',
          meaning: {
            en: 'If you get along with neighbors, daily life becomes easier.',
            vi: 'Chơi thân với hàng xóm thì cuộc sống dễ chịu hơn.'
          },
          ruby: [
            { base: '近', reading: 'きん' },
            { base: '所', reading: 'じょ' },
            { base: '人', reading: 'にん' },
            { base: '仲', reading: 'なか' },
            { base: '生', reading: 'せい' },
            { base: '活', reading: 'かつ' },
            { base: '楽', reading: 'らく' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the proverb in the passage mean?',
            vi: 'Tục ngữ trong bài nghĩa là gì?'
          },
          jp: '「住めば 都」は どんな 意味ですか。',
          ruby: [
            { base: '住', reading: 'す' },
            { base: '都', reading: 'みやこ' },
            { base: '意', reading: 'い' },
            { base: '味', reading: 'み' }
          ],
          choices: [
            {
              id: 'a',
              label: {
                en: 'Once you get used to a place, it feels like the best',
                vi: 'Quen nơi nào thì nơi đó trở nên tốt nhất'
              },
              jp: '慣れれば、その 所が 一番 よく なる',
              ruby: [
                { base: '慣', reading: 'な' },
                { base: '所', reading: 'ところ' },
                { base: '一', reading: 'いち' },
                { base: '番', reading: 'ばん' }
              ]
            },
            {
              id: 'b',
              label: {
                en: 'You should always move to a new city',
                vi: 'Nên luôn chuyển thành phố mới'
              },
              jp: 'いつも 新しい 町へ 引っ越す',
              ruby: [
                { base: '新', reading: 'あたら' },
                { base: '町', reading: 'まち' },
                { base: '引', reading: 'ひ' },
                { base: '越', reading: 'こ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Capital cities are always better', vi: 'Thủ đô luôn tốt hơn' },
              jp: '都の ほうが いつも いい',
              ruby: [{ base: '都', reading: 'みやこ' }]
            },
            {
              id: 'd',
              label: { en: 'Neighbors are not important', vi: 'Hàng xóm không quan trọng' },
              jp: '近所の 人は 大切じゃ ない',
              ruby: [
                { base: '近', reading: 'きん' },
                { base: '所', reading: 'じょ' },
                { base: '人', reading: 'ひと' },
                { base: '大', reading: 'たい' },
                { base: '切', reading: 'せつ' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'According to the passage, what helps daily life?',
            vi: 'Theo bài, điều gì giúp cuộc sống dễ hơn?'
          },
          jp: '生活が 楽に なるのは どんな ときですか。',
          ruby: [
            { base: '生', reading: 'せい' },
            { base: '活', reading: 'かつ' },
            { base: '楽', reading: 'らく' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Getting along with neighbors', vi: 'Chơi thân với hàng xóm' },
              jp: '近所の 人と 仲よく する',
              ruby: [
                { base: '近', reading: 'きん' },
                { base: '所', reading: 'じょ' },
                { base: '人', reading: 'ひと' },
                { base: '仲', reading: 'なか' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Buying new equipment', vi: 'Mua thiết bị mới' },
              jp: '新しい 道具を 買う',
              ruby: [
                { base: '新', reading: 'あたら' },
                { base: '道', reading: 'どう' },
                { base: '具', reading: 'ぐ' },
                { base: '買', reading: 'か' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Clicking buttons quickly', vi: 'Bấm nút nhanh' },
              jp: 'ボタンを 速く 押す',
              ruby: [
                { base: '速', reading: 'はや' },
                { base: '押', reading: 'お' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Climbing mountains alone', vi: 'Leo núi một mình' },
              jp: '一人で 山に 登る',
              ruby: [
                { base: '一', reading: 'ひと' },
                { base: '人', reading: 'り' },
                { base: '山', reading: 'やま' },
                { base: '登', reading: 'のぼ' }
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
      title: { en: 'Japanese proverbs', vi: 'Tục ngữ Nhật' },
      introTerm: {
        jp: 'ことわざ',
        ruby: [{ base: '諺', reading: 'ことわざ' }]
      },
      layout: 'stacked',
      rows: [
        {
          jp: '住めば 都',
          ruby: [
            { base: '住', reading: 'す' },
            { base: '都', reading: 'みやこ' }
          ],
          meaning: {
            en: 'Wherever you live long enough, it feels like the best place',
            vi: 'Bất cứ chỗ nào cũng thế, cứ sống lâu và quen thì bạn cảm thấy nơi đó là nơi tốt nhất'
          }
        },
        {
          jp: '三人 寄れば 文殊の 知恵',
          ruby: [
            { base: '三', reading: 'さん' },
            { base: '人', reading: 'にん' },
            { base: '寄', reading: 'よ' },
            { base: '文', reading: 'もん' },
            { base: '殊', reading: 'じゅ' },
            { base: '知', reading: 'ち' },
            { base: '恵', reading: 'え' }
          ],
          meaning: {
            en: 'Three heads are better than one',
            vi: 'Tập trung trí tuệ của nhiều người bao giờ cũng tốt hơn'
          }
        },
        {
          jp: 'ちりも 積もれば 山と なる',
          ruby: [
            { base: '積', reading: 'つ' },
            { base: '山', reading: 'やま' }
          ],
          meaning: {
            en: 'Many small things add up to something big',
            vi: 'Những cái tuy nhỏ nhưng tập hợp lại thì sẽ thành cái lớn'
          }
        },
        {
          jp: '苦あれば 楽あり',
          ruby: [
            { base: '苦', reading: 'く' },
            { base: '楽', reading: 'らく' }
          ],
          meaning: {
            en: 'Life has both hard times and good times',
            vi: 'Cuộc đời có lúc này lúc khác, có lúc vui lúc buồn'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          kana: 'はこね',
          partOfSpeech: 'noun',
          kanji: '箱根',
          romaji: 'Hakone',
          meaning: {
            en: 'Hakone (Kanagawa resort area)',
            vi: 'Hakone (khu nghỉ dưỡng, tỉnh Kanagawa)'
          },
          ruby: [
            { base: '箱', reading: 'はこ' },
            { base: '根', reading: 'ね' }
          ]
        },
        {
          kana: 'にっこう',
          partOfSpeech: 'noun',
          kanji: '日光',
          romaji: 'Nikkō',
          meaning: {
            en: 'Nikkō (Tochigi sightseeing area)',
            vi: 'Nikkō (địa điểm tham quan, tỉnh Tochigi)'
          },
          ruby: [
            { base: '日', reading: 'にっ' },
            { base: '光', reading: 'こう' }
          ]
        },
        {
          kana: 'くさつ',
          partOfSpeech: 'noun',
          kanji: '草津',
          romaji: 'Kusatsu',
          meaning: {
            en: 'Kusatsu (Gunma hot-spring resort)',
            vi: 'Kusatsu (khu nghỉ dưỡng, tỉnh Gunma)'
          },
          ruby: [
            { base: '草', reading: 'くさ' },
            { base: '津', reading: 'つ' }
          ]
        },
        {
          kana: 'しがこうげん',
          partOfSpeech: 'noun',
          kanji: '志賀高原',
          romaji: 'Shiga-Kōgen',
          meaning: {
            en: 'Shiga-Kogen (Nagano highland ski area)',
            vi: 'Shiga-Kogen (cao nguyên trong công viên quốc gia, tỉnh Nagano)'
          },
          ruby: [
            { base: '志', reading: 'し' },
            { base: '賀', reading: 'が' },
            { base: '高', reading: 'こう' },
            { base: '原', reading: 'げん' }
          ]
        }
      ]
    }
  ]
};
