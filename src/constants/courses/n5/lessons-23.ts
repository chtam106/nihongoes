import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 23 (とき, と natural result, movement verbs). */
export const n5Lesson23: Lesson = {
  id: 'lesson-23',
  number: 23,
  title: {
    en: 'Press this button and the door opens',
    vi: 'Bấm nút này là cửa mở'
  },
  focus: {
    en: 'Describe when something happens with 〜とき, express natural results with と, and use movement verbs with を and が.',
    vi: 'Nói thời điểm với 〜とき, kết quả tất yếu với と, và dùng động từ chuyển động với を và が.'
  },
  vocab: [
    {
      kana: 'ききます',
      partOfSpeech: 'verb',
      kanji: '聞きます',
      romaji: 'kikimasu',
      meaning: {
        en: 'to ask, to inquire (先生に～: ask a teacher)',
        vi: 'hỏi (先生に～: hỏi thầy/cô)'
      },
      ruby: [{ base: '聞', reading: 'き' }]
    },
    {
      kana: 'まわします',
      partOfSpeech: 'verb',
      kanji: '回します',
      romaji: 'mawashimasu',
      meaning: { en: 'to turn (a knob, dial)', vi: 'vặn, quay (núm, nút)' },
      ruby: [{ base: '回', reading: 'まわ' }]
    },
    {
      kana: 'ひきます',
      partOfSpeech: 'verb',
      kanji: '引きます',
      romaji: 'hikimasu',
      meaning: {
        en: 'to pull',
        vi: 'kéo (hành động kéo)'
      },
      ruby: [{ base: '引', reading: 'ひ' }]
    },
    {
      kana: 'かえます',
      partOfSpeech: 'verb',
      kanji: '変えます',
      romaji: 'kaemasu',
      meaning: { en: 'to change, to alter', vi: 'thay đổi, đổi' },
      ruby: [{ base: '変', reading: 'か' }]
    },
    {
      kana: 'さわります',
      partOfSpeech: 'verb',
      kanji: '触ります',
      romaji: 'sawarimasu',
      meaning: { en: 'to touch', vi: 'chạm, sờ' },
      ruby: [{ base: '触', reading: 'さわ' }]
    },
    {
      kana: 'でます',
      partOfSpeech: 'verb',
      kanji: '出ます',
      romaji: 'demasu',
      meaning: {
        en: 'to come out (お釣りが～: change comes out)',
        vi: 'ra (お釣りが～: tiền thối ra)'
      },
      ruby: [{ base: '出', reading: 'で' }]
    },
    {
      kana: 'うごきます',
      partOfSpeech: 'verb',
      kanji: '動きます',
      romaji: 'ugokimasu',
      meaning: { en: 'to move, to work (machine)', vi: 'chuyển động, chạy (máy)' },
      ruby: [{ base: '動', reading: 'うご' }]
    },
    {
      kana: 'あるきます',
      partOfSpeech: 'verb',
      kanji: '歩きます',
      romaji: 'arukimasu',
      meaning: {
        en: 'to walk (道を～: walk along a road)',
        vi: 'đi bộ (道を～: đi trên đường)'
      },
      ruby: [{ base: '歩', reading: 'ある' }]
    },
    {
      kana: 'わたります',
      partOfSpeech: 'verb',
      kanji: '渡ります',
      romaji: 'watarimasu',
      meaning: {
        en: 'to cross (橋を～: cross a bridge)',
        vi: 'băng qua (橋を～: qua cầu)'
      },
      ruby: [{ base: '渡', reading: 'わた' }]
    },
    {
      kana: 'まがります',
      partOfSpeech: 'verb',
      kanji: '曲がります',
      romaji: 'magarimasu',
      meaning: { en: 'to turn (右へ～: turn right)', vi: 'rẽ, quẹo (右へ～: rẽ phải)' },
      ruby: [{ base: '曲', reading: 'ま' }]
    },
    {
      kana: 'きをつけます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '気をつけます',
      romaji: 'ki o tsukemasu',
      meaning: { en: 'to be careful', vi: 'cẩn thận, chú ý' },
      ruby: [{ base: '気', reading: 'き' }]
    },
    {
      kana: 'ひっこしします',
      partOfSpeech: 'verb',
      kanji: '引っ越しします',
      romaji: 'hikkoshi shimasu',
      meaning: { en: 'to move (house)', vi: 'chuyển nhà' },
      ruby: [
        { base: '引', reading: 'ひ' },
        { base: '越', reading: 'こ' }
      ]
    },
    {
      kana: 'でんきや',
      partOfSpeech: 'noun',
      kanji: '電気屋',
      romaji: 'denkiya',
      meaning: { en: 'electrical appliance store', vi: 'cửa hàng điện máy' },
      ruby: [
        { base: '電', reading: 'でん' },
        { base: '気', reading: 'き' },
        { base: '屋', reading: 'や' }
      ]
    },
    {
      kana: '～や',
      partOfSpeech: 'suffix',
      kanji: '～屋',
      romaji: '~ya',
      meaning: { en: 'shop, store (suffix)', vi: 'cửa hàng (hậu tố)' },
      ruby: [{ base: '屋', reading: 'や' }]
    },
    {
      kana: 'サイズ',
      partOfSpeech: 'noun',
      romaji: 'saizu',
      meaning: { en: 'size', vi: 'size - cỡ, kích cỡ' }
    },
    {
      kana: 'おと',
      partOfSpeech: 'noun',
      kanji: '音',
      romaji: 'oto',
      meaning: { en: 'sound', vi: 'âm thanh, tiếng' },
      ruby: [{ base: '音', reading: 'おと' }]
    },
    {
      kana: 'きかい',
      partOfSpeech: 'noun',
      kanji: '機械',
      romaji: 'kikai',
      meaning: { en: 'machine', vi: 'máy móc' },
      ruby: [
        { base: '機', reading: 'き' },
        { base: '械', reading: 'かい' }
      ]
    },
    {
      kana: 'つまみ',
      partOfSpeech: 'noun',
      romaji: 'tsumami',
      meaning: { en: 'knob, dial', vi: 'núm vặn, nút quay' }
    },
    {
      kana: 'こしょう',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '故障',
      romaji: 'koshō',
      meaning: { en: 'breakdown, malfunction', vi: 'hỏng, sự cố' },
      ruby: [
        { base: '故', reading: 'こ' },
        { base: '障', reading: 'しょう' }
      ]
    },
    {
      kana: 'こしょうします',
      partOfSpeech: 'verb',
      kanji: '故障します',
      romaji: 'koshō shimasu',
      meaning: { en: 'to break down, to malfunction', vi: 'bị hỏng, trục trặc' },
      ruby: [
        { base: '故', reading: 'こ' },
        { base: '障', reading: 'しょう' }
      ]
    },
    {
      kana: 'みち',
      partOfSpeech: 'noun',
      kanji: '道',
      romaji: 'michi',
      meaning: { en: 'road, way', vi: 'đường, lối đi' },
      ruby: [{ base: '道', reading: 'みち' }]
    },
    {
      kana: 'こうさてん',
      partOfSpeech: 'noun',
      kanji: '交差点',
      romaji: 'kōsaten',
      meaning: { en: 'intersection, crossroads', vi: 'ngã tư, giao lộ' },
      ruby: [
        { base: '交', reading: 'こう' },
        { base: '差', reading: 'さ' },
        { base: '点', reading: 'てん' }
      ]
    },
    {
      kana: 'しんごう',
      partOfSpeech: 'noun',
      kanji: '信号',
      romaji: 'shingō',
      meaning: { en: 'traffic light, signal', vi: 'đèn tín hiệu, đèn giao thông' },
      ruby: [
        { base: '信', reading: 'しん' },
        { base: '号', reading: 'ごう' }
      ]
    },
    {
      kana: 'かど',
      partOfSpeech: 'noun',
      kanji: '角',
      romaji: 'kado',
      meaning: { en: 'corner', vi: 'góc (đường)' },
      ruby: [{ base: '角', reading: 'かど' }]
    },
    {
      kana: 'はし',
      partOfSpeech: 'noun',
      kanji: '橋',
      romaji: 'hashi',
      meaning: { en: 'bridge', vi: 'cây cầu' },
      ruby: [{ base: '橋', reading: 'はし' }]
    },
    {
      kana: 'ちゅうしゃじょう',
      partOfSpeech: 'noun',
      kanji: '駐車場',
      romaji: 'chūshajō',
      meaning: { en: 'parking lot', vi: 'bãi đỗ xe' },
      ruby: [
        { base: '駐', reading: 'ちゅう' },
        { base: '車', reading: 'しゃ' },
        { base: '場', reading: 'じょう' }
      ]
    },
    {
      kana: '～め',
      partOfSpeech: 'suffix',
      kanji: '～目',
      romaji: '~me',
      meaning: { en: 'ordinal suffix (1st, 2nd...)', vi: 'hậu tố thứ tự (thứ nhất, thứ hai...)' },
      ruby: [{ base: '目', reading: 'め' }]
    },
    {
      kana: 'さびしい',
      partOfSpeech: 'adjective',
      kanji: '寂しい',
      romaji: 'sabishii',
      meaning: { en: 'lonely', vi: 'buồn, cô đơn' },
      ruby: [{ base: '寂', reading: 'さび' }]
    },
    {
      kana: 'おゆ',
      partOfSpeech: 'noun',
      kanji: 'お湯',
      romaji: 'oyu',
      meaning: { en: 'hot water', vi: 'nước nóng' },
      ruby: [{ base: '湯', reading: 'ゆ' }]
    },
    {
      kana: 'なんかいも',
      partOfSpeech: 'adverb',
      kanji: '何回も',
      romaji: 'nankai mo',
      meaning: { en: 'many times', vi: 'nhiều lần' },
      ruby: [
        { base: '何', reading: 'なん' },
        { base: '回', reading: 'かい' }
      ]
    },
    {
      kana: 'しょうがつ',
      partOfSpeech: 'noun',
      kanji: '正月',
      romaji: 'shōgatsu',
      meaning: { en: 'New Year (January)', vi: 'Tết, năm mới (tháng Giêng)' },
      ruby: [
        { base: '正', reading: 'しょう' },
        { base: '月', reading: 'がつ' }
      ]
    },
    {
      kana: 'たてもの',
      partOfSpeech: 'noun',
      kanji: '建物',
      romaji: 'tatemono',
      meaning: { en: 'building', vi: 'tòa nhà, công trình' },
      ruby: [
        { base: '建', reading: 'たて' },
        { base: '物', reading: 'もの' }
      ]
    },
    {
      kana: 'がいこくじんとうろくしょう',
      partOfSpeech: 'noun',
      kanji: '外国人登録証',
      romaji: 'gaikokujin tōroku shō',
      meaning: { en: 'alien registration card', vi: 'thẻ đăng ký người nước ngoài' },
      ruby: [
        { base: '外', reading: 'がい' },
        { base: '国', reading: 'こく' },
        { base: '人', reading: 'じん' },
        { base: '登', reading: 'とう' },
        { base: '録', reading: 'ろく' },
        { base: '証', reading: 'しょう' }
      ]
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson23-appliance',
      title: { en: 'At the electronics store', vi: 'Ở cửa hàng điện máy' },
      speakers: [
        { id: 'clerk', name: '店員', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          jp: 'すみません。この 機械が 動きません。故障ですか。',
          romaji: 'Sumimasen. Kono kikai ga ugokimasen. Koshō desu ka.',
          meaning: {
            en: 'Excuse me. This machine does not work. Is it broken?',
            vi: 'Xin lỗi. Cái máy này không chạy. Có bị hỏng không?'
          },
          ruby: [
            { base: '機', reading: 'き' },
            { base: '械', reading: 'かい' },
            { base: '動', reading: 'うご' },
            { base: '故', reading: 'こ' },
            { base: '障', reading: 'しょう' }
          ]
        },
        {
          speakerId: 'clerk',
          jp: 'つまみを 右に 回して ください。音が 出ると 動きますよ。',
          romaji: 'Tsumami o migi ni mawashite kudasai. Oto ga deru to ugokimasu yo.',
          meaning: {
            en: 'Please turn the knob to the right. When a sound comes out, it will work.',
            vi: 'Xin vặn núm sang phải. Khi có tiếng thì máy sẽ chạy.'
          },
          ruby: [
            { base: '右', reading: 'みぎ' },
            { base: '回', reading: 'まわ' },
            { base: '音', reading: 'おと' },
            { base: '出', reading: 'で' },
            { base: '動', reading: 'うご' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'あ、動きました。ありがとう ございます。',
          romaji: 'A, ugokimashita. Arigatō gozaimasu.',
          meaning: { en: 'Oh, it works now. Thank you.', vi: 'À, chạy rồi. Cảm ơn anh.' },
          ruby: [{ base: '動', reading: 'うご' }]
        }
      ]
    },
    {
      id: 'conv-lesson23-directions',
      title: { en: 'Asking for directions', vi: 'Hỏi đường' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'passerby', name: '通行人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          jp: 'すみません。市役所まで 道を 教えて ください。',
          romaji: 'Sumimasen. Shiyakusho made michi o oshiete kudasai.',
          meaning: {
            en: 'Excuse me. Please tell me the way to city hall.',
            vi: 'Xin lỗi. Xin chỉ đường đến ủy ban thành phố.'
          },
          ruby: [
            { base: '市', reading: 'し' },
            { base: '役', reading: 'やく' },
            { base: '所', reading: 'しょ' },
            { base: '道', reading: 'みち' },
            { base: '教', reading: 'おし' }
          ]
        },
        {
          speakerId: 'passerby',
          jp: 'この 道を まっすぐ 歩いて、2つ目の 信号を 右に 曲がって ください。',
          romaji: 'Kono michi o massugu aruite, futatsume no shingō o migi ni magatte kudasai.',
          meaning: {
            en: 'Walk straight on this road, then turn right at the second traffic light.',
            vi: 'Đi thẳng trên đường này, rẽ phải ở đèn tín hiệu thứ hai.'
          },
          ruby: [
            { base: '道', reading: 'みち' },
            { base: '歩', reading: 'ある' },
            { base: '目', reading: 'め' },
            { base: '信', reading: 'しん' },
            { base: '号', reading: 'ごう' },
            { base: '右', reading: 'みぎ' },
            { base: '曲', reading: 'ま' }
          ]
        },
        {
          speakerId: 'miller',
          jp: '交差点を 渡る とき 気を つけます。ありがとう ございました。',
          romaji: 'Kōsaten o wataru toki ki o tsukemasu. Arigatō gozaimashita.',
          meaning: {
            en: 'I will be careful when crossing the intersection. Thank you very much.',
            vi: 'Tôi sẽ cẩn thận khi qua ngã tư. Cảm ơn nhiều.'
          },
          ruby: [
            { base: '交', reading: 'こう' },
            { base: '差', reading: 'さ' },
            { base: '点', reading: 'てん' },
            { base: '渡', reading: 'わた' },
            { base: '気', reading: 'き' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ とき',
      flashcardSentences: [
        {
          jp: '道が わからない とき、地図を 見ます。',
          romaji: 'Michi ga wakaranai toki, chizu o mimasu.',
          meaning: {
            en: "When I don't know the way, I look at a map.",
            vi: 'Khi không biết đường, tôi xem bản đồ.'
          },
          ruby: [
            { base: '道', reading: 'みち' },
            { base: '地', reading: 'ち' },
            { base: '図', reading: 'ず' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: '暇な とき、本を 読みます。',
          romaji: 'Hima na toki, hon o yomimasu.',
          meaning: { en: "When I'm free, I read books.", vi: 'Lúc rảnh, tôi đọc sách.' },
          ruby: [
            { base: '暇', reading: 'ひま' },
            { base: '本', reading: 'ほん' },
            { base: '読', reading: 'よ' }
          ]
        },
        {
          jp: '家へ 帰った とき、「ただいま」と 言います。',
          romaji: 'Uchi e kaetta toki, "tadaima" to iimasu.',
          meaning: {
            en: 'When I get home, I say "Tadaima".',
            vi: 'Khi về đến nhà, tôi nói "Tadaima".'
          },
          ruby: [
            { base: '家', reading: 'うち' },
            { base: '帰', reading: 'かえ' },
            { base: '言', reading: 'い' }
          ]
        },
        {
          jp: '国へ 帰る とき、お土産を 買います。',
          romaji: 'Kuni e kaeru toki, omiyage o kaimasu.',
          meaning: {
            en: 'When I go back to my country, I buy souvenirs. (before leaving)',
            vi: 'Khi về nước, tôi mua quà mang về. (lúc sắp đi, chưa về đến)'
          },
          ruby: [
            { base: '国', reading: 'くに' },
            { base: '帰', reading: 'かえ' },
            { base: '土', reading: 'みや' },
            { base: '産', reading: 'げ' },
            { base: '買', reading: 'か' }
          ]
        },
        {
          jp: '若い とき、よく 旅行しました。',
          romaji: 'Wakai toki, yoku ryokō shimashita.',
          meaning: {
            en: 'When I was young, I often travelled.',
            vi: 'Hồi còn trẻ, tôi hay đi du lịch.'
          },
          ruby: [
            { base: '若', reading: 'わか' },
            { base: '旅', reading: 'りょ' },
            { base: '行', reading: 'こう' }
          ]
        },
        {
          jp: '学生の とき、毎日 図書館へ 行きました。',
          romaji: 'Gakusei no toki, mainichi toshokan e ikimashita.',
          meaning: {
            en: 'When I was a student, I went to the library every day.',
            vi: 'Hồi còn là sinh viên, ngày nào tôi cũng đi đến thư viện.'
          },
          ruby: [
            { base: '学', reading: 'がく' },
            { base: '生', reading: 'せい' },
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '図', reading: 'と' },
            { base: '書', reading: 'しょ' },
            { base: '館', reading: 'かん' },
            { base: '行', reading: 'い' }
          ]
        }
      ],
      patternRuby: [{ base: '時', reading: 'とき' }],
      highlights: ['とき'],
      title: { en: 'When something happens (〜とき)', vi: 'Khi nào (〜とき)' },
      explanation: {
        en: 'A とき、B: B happens at the time of A. Before とき, use the same form as when describing a noun:\n- Verbs: plain form (行く とき, 行かない とき, 行った とき).\n- い-adjectives: unchanged (若い とき).\n- な-adjectives: keep な (暇な とき).\n- Nouns: add の (子どもの とき).\nThe tense before とき does not follow the end of the sentence. With the dictionary form, B happens before A; with the た-form, B happens after A is done.',
        vi: 'A とき、B: B xảy ra vào lúc A. Trước とき dùng dạng bổ nghĩa danh từ:\n- Động từ: thể thường (行く とき, 行かない とき, 行った とき).\n- Tính từ い: giữ nguyên (若い とき).\n- Tính từ な: giữ な (暇な とき).\n- Danh từ: thêm の (子どもの とき).\nThì trước とき không theo thì cuối câu. Động từ thể nguyên dạng thì B xảy ra trước A, động từ thể た thì B xảy ra sau khi A đã xong.'
      },
      explanationRuby: [
        { base: '行', reading: 'い' },
        { base: '行', reading: 'い' },
        { base: '行', reading: 'い' },
        { base: '若', reading: 'わか' },
        { base: '暇', reading: 'ひま' },
        { base: '子', reading: 'こ' }
      ],
      examples: [
        {
          jp: '機械を 触る とき 気を つけて ください。',
          romaji: 'Kikai o sawaru toki ki o tsukete kudasai.',
          meaning: {
            en: 'Please be careful when touching the machine.',
            vi: 'Khi chạm máy hãy cẩn thận.'
          },
          ruby: [
            { base: '機', reading: 'き' },
            { base: '械', reading: 'かい' },
            { base: '触', reading: 'さわ' },
            { base: '気', reading: 'き' }
          ]
        },
        {
          jp: '橋を 渡る とき 信号を 見て ください。',
          romaji: 'Hashi o wataru toki shingō o mite kudasai.',
          meaning: {
            en: 'When crossing the bridge, please watch the signal.',
            vi: 'Khi qua cầu hãy nhìn đèn tín hiệu.'
          },
          ruby: [
            { base: '橋', reading: 'はし' },
            { base: '渡', reading: 'わた' },
            { base: '信', reading: 'しん' },
            { base: '号', reading: 'ごう' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: '子どもの とき、よく 川で 遊びました。',
          romaji: 'Kodomo no toki, yoku kawa de asobimashita.',
          meaning: {
            en: 'When I was a child, I often played by the river.',
            vi: 'Hồi nhỏ tôi hay chơi ở bờ sông.'
          },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '川', reading: 'かわ' },
            { base: '遊', reading: 'あそ' }
          ]
        },
        {
          jp: '若い とき、よく 山に 登りました。',
          romaji: 'Wakai toki, yoku yama ni noborimashita.',
          meaning: {
            en: 'When I was young, I often climbed mountains.',
            vi: 'Hồi còn trẻ, tôi hay leo núi.'
          },
          ruby: [
            { base: '若', reading: 'わか' },
            { base: '山', reading: 'やま' },
            { base: '登', reading: 'のぼ' }
          ]
        },
        {
          jp: '日本へ 行く とき、かばんを 買いました。',
          romaji: 'Nihon e iku toki, kaban o kaimashita.',
          meaning: {
            en: 'I bought a bag on my way to Japan (before arriving).',
            vi: 'Trên đường sang Nhật, tôi đã mua một cái túi.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '行', reading: 'い' },
            { base: '買', reading: 'か' }
          ]
        },
        {
          jp: '日本へ 行った とき、かばんを 買いました。',
          romaji: 'Nihon e itta toki, kaban o kaimashita.',
          meaning: {
            en: 'When I went to Japan, I bought a bag there.',
            vi: 'Khi đã sang đến Nhật, tôi mua một cái túi ở đó.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '行', reading: 'い' },
            { base: '買', reading: 'か' }
          ]
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ と',
      flashcardSentences: [
        {
          jp: '右へ 曲がると、駅が あります。',
          romaji: 'Migi e magaru to, eki ga arimasu.',
          meaning: {
            en: "If you turn right, you'll see the station. (a result that always follows)",
            vi: 'Rẽ phải là thấy nhà ga. (kết quả tất yếu, lần nào cũng vậy)'
          },
          ruby: [
            { base: '右', reading: 'みぎ' },
            { base: '曲', reading: 'ま' },
            { base: '駅', reading: 'えき' }
          ]
        }
      ],
      highlights: ['と'],
      title: { en: 'Natural result (〜と)', vi: 'Kết quả tất yếu (〜と)' },
      explanation: {
        en: 'Dictionary form + と expresses a natural, automatic result. It is not a personal choice but what always happens.',
        vi: 'Thể nguyên dạng + と: hễ A thì B. B là kết quả tất yếu, luôn xảy ra, không phải ý muốn của người nói.'
      },
      examples: [
        {
          jp: 'この つまみを 回す と 機械が 動きます。',
          romaji: 'Kono tsumami o mawasu to kikai ga ugokimasu.',
          meaning: {
            en: 'When you turn this knob, the machine moves.',
            vi: 'Vặn núm này thì máy chạy.'
          },
          ruby: [
            { base: '回', reading: 'まわ' },
            { base: '機', reading: 'き' },
            { base: '械', reading: 'かい' },
            { base: '動', reading: 'うご' }
          ]
        },
        {
          jp: '春になる と 暖かく なります。',
          romaji: 'Haru ni naru to atatakaku narimasu.',
          meaning: {
            en: 'When spring comes, it gets warm.',
            vi: 'Đến mùa xuân thì ấm lên.'
          },
          ruby: [
            { base: '春', reading: 'はる' },
            { base: '暖', reading: 'あたた' }
          ]
        },
        {
          jp: 'お金を 入れる と お釣りが 出ます。',
          romaji: 'Okane o ireru to otsuri ga demasu.',
          meaning: {
            en: 'When you put in money, change comes out.',
            vi: 'Bỏ tiền vào thì tiền thối ra.'
          },
          ruby: [
            { base: '金', reading: 'かね' },
            { base: '入', reading: 'い' },
            { base: '釣', reading: 'つ' },
            { base: '出', reading: 'で' }
          ]
        }
      ]
    },
    {
      pattern: 'N が Adj／V',
      flashcardSentences: [
        {
          jp: '音が 小さい とき、この ボタンを 押します。',
          romaji: 'Oto ga chiisai toki, kono botan o oshimasu.',
          meaning: {
            en: 'When the sound is low, press this button.',
            vi: 'Khi âm thanh nhỏ thì bấm nút này.'
          },
          ruby: [
            { base: '音', reading: 'おと' },
            { base: '小', reading: 'ちい' },
            { base: '押', reading: 'お' }
          ]
        }
      ],
      highlights: ['が'],
      title: { en: 'Subject with が (N が 〜)', vi: 'Chủ ngữ với が (N が 〜)' },
      explanation: {
        en: 'In Lesson 14, が marks the subject when you report just what you see or hear (雨が 降って います). Adjective sentences work the same way: when you state plainly what you sense at that moment, the subject takes が (音が 小さいです).',
        vi: 'Ở bài 14, が dùng khi kể lại đúng điều mình thấy hay nghe được (雨が 降って います). Câu tính từ cũng vậy: khi nói khách quan điều mình cảm nhận lúc đó, chủ ngữ dùng が (音が 小さいです).'
      },
      explanationRuby: [
        { base: '雨', reading: 'あめ' },
        { base: '降', reading: 'ふ' },
        { base: '音', reading: 'おと' },
        { base: '小', reading: 'ちい' }
      ],
      examples: [
        {
          jp: 'お湯が 熱いですから、気を つけて ください。',
          romaji: 'Oyu ga atsui desu kara, ki o tsukete kudasai.',
          meaning: {
            en: 'The water is hot, so please be careful.',
            vi: 'Nước nóng đấy, cẩn thận nhé.'
          },
          ruby: [
            { base: '湯', reading: 'ゆ' },
            { base: '熱', reading: 'あつ' },
            { base: '気', reading: 'き' }
          ]
        },
        {
          jp: '信号が 赤に なりました。',
          romaji: 'Shingō ga aka ni narimashita.',
          meaning: { en: 'The traffic light turned red.', vi: 'Đèn tín hiệu chuyển đỏ.' },
          ruby: [
            { base: '信', reading: 'しん' },
            { base: '号', reading: 'ごう' },
            { base: '赤', reading: 'あか' }
          ]
        }
      ]
    },
    {
      pattern: 'N を V (movement)',
      flashcardSentences: [
        {
          jp: 'この 橋を 渡ります。',
          romaji: 'Kono hashi o watarimasu.',
          meaning: { en: 'I cross this bridge.', vi: 'Tôi đi qua cây cầu này.' },
          ruby: [
            { base: '橋', reading: 'はし' },
            { base: '渡', reading: 'わた' }
          ]
        },
        {
          jp: '二つ目の 交差点を 右へ 曲がります。',
          romaji: 'Futatsume no kōsaten o migi e magarimasu.',
          meaning: {
            en: 'I turn right at the second intersection.',
            vi: 'Tôi rẽ phải ở ngã tư thứ hai.'
          },
          ruby: [
            { base: '二', reading: 'ふた' },
            { base: '目', reading: 'め' },
            { base: '交', reading: 'こう' },
            { base: '差', reading: 'さ' },
            { base: '点', reading: 'てん' },
            { base: '右', reading: 'みぎ' },
            { base: '曲', reading: 'ま' }
          ]
        }
      ],
      highlights: ['を'],
      title: { en: 'Movement through a place (N を V)', vi: 'Di chuyển qua nơi chốn (N を V)' },
      explanation: {
        en: 'Movement verbs such as 散歩します, 歩きます, 渡ります and 曲がります take を for the place passed through (公園を 散歩します, 交差点を 右へ 曲がります).',
        vi: 'Động từ chuyển động như 散歩します, 歩きます, 渡ります, 曲がります dùng を để chỉ nơi đi qua (公園を 散歩します, 交差点を 右へ 曲がります).'
      },
      explanationRuby: [
        { base: '散', reading: 'さん' },
        { base: '歩', reading: 'ぽ' },
        { base: '歩', reading: 'ある' },
        { base: '渡', reading: 'わた' },
        { base: '曲', reading: 'ま' },
        { base: '公', reading: 'こう' },
        { base: '園', reading: 'えん' },
        { base: '散', reading: 'さん' },
        { base: '歩', reading: 'ぽ' },
        { base: '交', reading: 'こう' },
        { base: '差', reading: 'さ' },
        { base: '点', reading: 'てん' },
        { base: '右', reading: 'みぎ' },
        { base: '曲', reading: 'ま' }
      ],
      examples: [
        {
          jp: 'この 道を 歩いて 交差点まで 行きます。',
          romaji: 'Kono michi o aruite kōsaten made ikimasu.',
          meaning: {
            en: 'Walk along this road to the intersection.',
            vi: 'Đi bộ trên đường này đến ngã tư.'
          },
          ruby: [
            { base: '道', reading: 'みち' },
            { base: '歩', reading: 'ある' },
            { base: '交', reading: 'こう' },
            { base: '差', reading: 'さ' },
            { base: '点', reading: 'てん' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '橋を 渡って 駐車場に 行きました。',
          romaji: 'Hashi o watatte chūshajō ni ikimashita.',
          meaning: {
            en: 'We crossed the bridge and went to the parking lot.',
            vi: 'Chúng tôi qua cầu rồi đến bãi đỗ xe.'
          },
          ruby: [
            { base: '橋', reading: 'はし' },
            { base: '渡', reading: 'わた' },
            { base: '駐', reading: 'ちゅう' },
            { base: '車', reading: 'しゃ' },
            { base: '場', reading: 'じょう' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '次の 角を 左へ 曲がって ください。',
          romaji: 'Tsugi no kado o hidari e magatte kudasai.',
          meaning: {
            en: 'Please turn left at the next corner.',
            vi: 'Hãy rẽ trái ở góc đường tiếp theo.'
          },
          ruby: [
            { base: '次', reading: 'つぎ' },
            { base: '角', reading: 'かど' },
            { base: '左', reading: 'ひだり' },
            { base: '曲', reading: 'ま' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson23-moving',
      title: { en: 'Moving house', vi: 'Chuyển nhà' },
      titleJp: '引っ越し',
      titleRuby: [
        { base: '引', reading: 'ひ' },
        { base: '越', reading: 'こ' }
      ],
      lines: [
        {
          jp: '来月 引っ越しを します。新しい アパートは 駅の 近くです。',
          romaji: 'Raigetsu hikkoshi o shimasu. Atarashii apāto wa eki no chikaku desu.',
          meaning: {
            en: 'I will move next month. The new apartment is near the station.',
            vi: 'Tháng sau tôi chuyển nhà. Căn hộ mới gần ga.'
          },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '月', reading: 'げつ' },
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' },
            { base: '新', reading: 'あたら' },
            { base: '駅', reading: 'えき' },
            { base: '近', reading: 'ちか' }
          ]
        },
        {
          jp: '引っ越しの とき 外国人登録証の 住所を 変えなければ なりません。',
          romaji: 'Hikkoshi no toki gaikokujin tōroku shō no jūsho o kaenakereba narimasen.',
          meaning: {
            en: 'When moving, I must change the address on my alien registration card.',
            vi: 'Khi chuyển nhà phải đổi địa chỉ trên thẻ đăng ký người nước ngoài.'
          },
          ruby: [
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' },
            { base: '外', reading: 'がい' },
            { base: '国', reading: 'こく' },
            { base: '人', reading: 'じん' },
            { base: '登', reading: 'とう' },
            { base: '録', reading: 'ろく' },
            { base: '証', reading: 'しょう' },
            { base: '住', reading: 'じゅう' },
            { base: '所', reading: 'しょ' },
            { base: '変', reading: 'か' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When will the speaker move?', vi: 'Người nói chuyển nhà khi nào?' },
          jp: 'いつ 引っ越しを しますか。',
          ruby: [
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' }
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
              label: { en: 'During New Year', vi: 'Dịp Tết' },
              jp: 'お正月',
              ruby: [
                { base: '正', reading: 'しょう' },
                { base: '月', reading: 'がつ' }
              ]
            },
            { id: 'd', label: { en: 'Yesterday', vi: 'Hôm qua' }, jp: 'きのう' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What must be changed when moving?',
            vi: 'Phải đổi gì khi chuyển nhà?'
          },
          jp: '引っ越しの とき、何を 変えなければ なりませんか。',
          ruby: [
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' },
            { base: '何', reading: 'なに' },
            { base: '変', reading: 'か' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Address on registration card', vi: 'Địa chỉ trên thẻ đăng ký' },
              jp: '登録証の 住所',
              ruby: [
                { base: '登', reading: 'とう' },
                { base: '録', reading: 'ろく' },
                { base: '証', reading: 'しょう' },
                { base: '住', reading: 'じゅう' },
                { base: '所', reading: 'しょ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Shoe size', vi: 'Cỡ giày' },
              jp: '靴の サイズ',
              ruby: [{ base: '靴', reading: 'くつ' }]
            },
            {
              id: 'c',
              label: { en: 'Traffic light', vi: 'Đèn tín hiệu' },
              jp: '信号',
              ruby: [
                { base: '信', reading: 'しん' },
                { base: '号', reading: 'ごう' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Machine knob', vi: 'Núm máy' },
              jp: '機械の つまみ',
              ruby: [
                { base: '機', reading: 'き' },
                { base: '械', reading: 'かい' }
              ]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson23-walk',
      title: { en: 'Walking to the city office', vi: 'Đi bộ đến ủy ban thành phố' },
      titleJp: '市役所まで 歩く',
      titleRuby: [
        { base: '市', reading: 'し' },
        { base: '役', reading: 'やく' },
        { base: '所', reading: 'しょ' },
        { base: '歩', reading: 'ある' }
      ],
      lines: [
        {
          jp: '私は 毎日 道を 歩いて 会社へ 行きます。',
          romaji: 'Watashi wa mainichi michi o aruite kaisha e ikimasu.',
          meaning: {
            en: 'I walk along the road to the office every day.',
            vi: 'Mỗi ngày tôi đi bộ trên đường đến công ty.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '道', reading: 'みち' },
            { base: '歩', reading: 'ある' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '角を 曲がると、大きな 建物が あります。そこが 市役所です。',
          romaji: 'Kado o magaru to, ōkina tatemono ga arimasu. Soko ga shiyakusho desu.',
          meaning: {
            en: 'When you turn the corner, there is a big building. That is city hall.',
            vi: 'Rẽ ở góc phố là có một tòa nhà lớn. Đó là tòa thị chính.'
          },
          ruby: [
            { base: '角', reading: 'かど' },
            { base: '曲', reading: 'ま' },
            { base: '大', reading: 'おお' },
            { base: '建', reading: 'たて' },
            { base: '物', reading: 'もの' },
            { base: '市', reading: 'し' },
            { base: '役', reading: 'やく' },
            { base: '所', reading: 'しょ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How does the speaker go to work?', vi: 'Người nói đi làm thế nào?' },
          jp: 'どう 会社へ 行きますか。',
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Walk along the road', vi: 'Đi bộ trên đường' },
              jp: '道を 歩いて',
              ruby: [
                { base: '道', reading: 'みち' },
                { base: '歩', reading: 'ある' }
              ]
            },
            {
              id: 'b',
              label: { en: 'By train only', vi: 'Chỉ bằng tàu' },
              jp: '電車だけ',
              ruby: [
                { base: '電', reading: 'でん' },
                { base: '車', reading: 'しゃ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'By car', vi: 'Bằng ô tô' },
              jp: '車で',
              ruby: [{ base: '車', reading: 'くるま' }]
            },
            {
              id: 'd',
              label: { en: 'Not mentioned', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What is there after turning the corner?',
            vi: 'Rẽ ở góc phố thì có gì?'
          },
          jp: '角を 曲がると 何が ありますか。',
          ruby: [
            { base: '角', reading: 'かど' },
            { base: '曲', reading: 'ま' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A large building (city hall)', vi: 'Tòa nhà lớn (ủy ban thành phố)' },
              jp: '大きい 建物。市役所です',
              ruby: [
                { base: '大', reading: 'おお' },
                { base: '建', reading: 'たて' },
                { base: '物', reading: 'もの' },
                { base: '市', reading: 'し' },
                { base: '役', reading: 'やく' },
                { base: '所', reading: 'しょ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'A bridge', vi: 'Cầu' },
              jp: '橋',
              ruby: [{ base: '橋', reading: 'はし' }]
            },
            {
              id: 'c',
              label: { en: 'A parking lot', vi: 'Bãi đỗ xe' },
              jp: '駐車場',
              ruby: [
                { base: '駐', reading: 'ちゅう' },
                { base: '車', reading: 'しゃ' },
                { base: '場', reading: 'じょう' }
              ]
            },
            {
              id: 'd',
              label: { en: 'An electronics store', vi: 'Cửa hàng điện máy' },
              jp: '電気屋',
              ruby: [
                { base: '電', reading: 'でん' },
                { base: '気', reading: 'き' },
                { base: '屋', reading: 'や' }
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
      title: { en: 'Traffic and signs', vi: 'Giao thông và biển báo' },
      includeInQuiz: false,
      intro: {
        en: 'Useful words for navigating streets and reading signs.',
        vi: 'Từ hữu ích khi đi đường và đọc biển báo.'
      },
      items: [
        {
          kana: 'とおり',
          partOfSpeech: 'noun',
          kanji: '通り',
          romaji: 'tōri',
          meaning: { en: 'street, avenue', vi: 'đại lộ, phố' },
          ruby: [{ base: '通', reading: 'とお' }]
        },
        {
          kana: 'こうさ',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          kanji: '交差',
          romaji: 'kōsa',
          meaning: { en: 'crossing, intersection', vi: 'giao nhau' },
          ruby: [
            { base: '交', reading: 'こう' },
            { base: '差', reading: 'さ' }
          ]
        },
        {
          kana: 'いち',
          partOfSpeech: 'noun',
          kanji: '位置',
          romaji: 'ichi',
          meaning: { en: 'location, position', vi: 'vị trí' },
          ruby: [
            { base: '位', reading: 'い' },
            { base: '置', reading: 'ち' }
          ]
        },
        {
          kana: 'とまれ',
          partOfSpeech: 'verb',
          kanji: '止まれ',
          romaji: 'tomare',
          meaning: { en: 'Stop (traffic sign)', vi: 'Dừng lại (biển báo)' },
          ruby: [{ base: '止', reading: 'と' }]
        },
        {
          kana: 'しんにゅうきんし',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          kanji: '進入禁止',
          romaji: 'shinnyū kinshi',
          meaning: { en: 'No entry', vi: 'Cấm vào' },
          ruby: [
            { base: '進', reading: 'しん' },
            { base: '入', reading: 'にゅう' },
            { base: '禁', reading: 'きん' },
            { base: '止', reading: 'し' }
          ]
        },
        {
          kana: 'いっぽうつうこう',
          partOfSpeech: 'noun',
          kanji: '一方通行',
          romaji: 'ippō tsūkō',
          meaning: { en: 'One-way traffic', vi: 'Đường một chiều' },
          ruby: [
            { base: '一', reading: 'いっ' },
            { base: '方', reading: 'ぽう' },
            { base: '通', reading: 'つう' },
            { base: '行', reading: 'こう' }
          ]
        },
        {
          kana: 'ちゅうしゃきんし',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          kanji: '駐車禁止',
          romaji: 'chūsha kinshi',
          meaning: { en: 'No parking', vi: 'Cấm đỗ xe' },
          ruby: [
            { base: '駐', reading: 'ちゅう' },
            { base: '車', reading: 'しゃ' },
            { base: '禁', reading: 'きん' },
            { base: '止', reading: 'し' }
          ]
        },
        {
          kana: 'スピード',
          partOfSpeech: 'noun',
          romaji: 'supīdo',
          meaning: { en: 'speed', vi: 'speed - tốc độ' }
        },
        {
          kana: 'ほどう',
          partOfSpeech: 'noun',
          kanji: '歩道',
          romaji: 'hodō',
          meaning: { en: 'sidewalk', vi: 'vỉa hè, đường cho người đi bộ' },
          ruby: [
            { base: '歩', reading: 'ほ' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'しゃどう',
          partOfSpeech: 'noun',
          kanji: '車道',
          romaji: 'shadō',
          meaning: { en: 'roadway (for cars)', vi: 'lòng đường, đường cho xe ô tô' },
          ruby: [
            { base: '車', reading: 'しゃ' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'こうそくどうろ',
          partOfSpeech: 'noun',
          kanji: '高速道路',
          romaji: 'kōsoku dōro',
          meaning: { en: 'expressway', vi: 'đường cao tốc' },
          ruby: [
            { base: '高', reading: 'こう' },
            { base: '速', reading: 'そく' },
            { base: '道', reading: 'どう' },
            { base: '路', reading: 'ろ' }
          ]
        },
        {
          kana: 'おうだんほどう',
          partOfSpeech: 'noun',
          kanji: '横断歩道',
          romaji: 'ōdan hodō',
          meaning: { en: 'pedestrian crossing', vi: 'vạch sang đường cho người đi bộ' },
          ruby: [
            { base: '横', reading: 'おう' },
            { base: '断', reading: 'だん' },
            { base: '歩', reading: 'ほ' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'ほどうきょう',
          partOfSpeech: 'noun',
          kanji: '歩道橋',
          romaji: 'hodōkyō',
          meaning: { en: 'pedestrian bridge', vi: 'cầu vượt cho người đi bộ' },
          ruby: [
            { base: '歩', reading: 'ほ' },
            { base: '道', reading: 'どう' },
            { base: '橋', reading: 'きょう' }
          ]
        },
        {
          kana: 'さか',
          partOfSpeech: 'noun',
          kanji: '坂',
          romaji: 'saka',
          meaning: { en: 'slope, hill', vi: 'con dốc' },
          ruby: [{ base: '坂', reading: 'さか' }]
        },
        {
          kana: 'ふみきり',
          partOfSpeech: 'noun',
          kanji: '踏切',
          romaji: 'fumikiri',
          meaning: { en: 'railroad crossing', vi: 'chắn tàu, chỗ đường ray cắt ngang đường' },
          ruby: [
            { base: '踏', reading: 'ふみ' },
            { base: '切', reading: 'きり' }
          ]
        },
        {
          kana: 'ガソリンスタンド',
          partOfSpeech: 'noun',
          romaji: 'gasorin sutando',
          meaning: { en: 'gas station', vi: 'gasoline stand - trạm xăng, cây xăng' }
        },
        {
          kana: 'うせつきんし',
          partOfSpeech: 'noun',
          kanji: '右折禁止',
          romaji: 'usetsu kinshi',
          meaning: { en: 'No right turn (sign)', vi: 'Cấm rẽ phải (biển báo)' },
          ruby: [
            { base: '右', reading: 'う' },
            { base: '折', reading: 'せつ' },
            { base: '禁', reading: 'きん' },
            { base: '止', reading: 'し' }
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
          kana: 'しょうとくたいし',
          partOfSpeech: 'noun',
          kanji: '聖徳太子',
          romaji: 'Shōtoku Taishi',
          meaning: { en: 'Prince Shotoku (574-622)', vi: 'Thái tử Shotoku (574-622)' },
          ruby: [
            { base: '聖', reading: 'しょう' },
            { base: '徳', reading: 'とく' },
            { base: '太', reading: 'たい' },
            { base: '子', reading: 'し' }
          ]
        },
        {
          kana: 'ほうりゅうじ',
          partOfSpeech: 'noun',
          kanji: '法隆寺',
          romaji: 'Hōryūji',
          meaning: {
            en: 'Horyuji, a temple in Nara built by Prince Shotoku in the early 7th century',
            vi: 'chùa Horyuji ở Nara, do Thái tử Shotoku xây đầu thế kỷ 7'
          },
          ruby: [
            { base: '法', reading: 'ほう' },
            { base: '隆', reading: 'りゅう' },
            { base: '寺', reading: 'じ' }
          ]
        },
        {
          kana: 'げんきちゃ',
          partOfSpeech: 'noun',
          kanji: '元気茶',
          romaji: 'Genkicha',
          meaning: { en: 'Genki tea (a made-up tea)', vi: 'trà Genki (tên một loại trà giả định)' },
          ruby: [
            { base: '元', reading: 'げん' },
            { base: '気', reading: 'き' },
            { base: '茶', reading: 'ちゃ' }
          ]
        },
        {
          kana: 'ほんだえき',
          partOfSpeech: 'noun',
          kanji: '本田駅',
          romaji: 'Honda-eki',
          meaning: { en: 'Honda Station (a made-up station)', vi: 'ga Honda (tên ga giả định)' },
          ruby: [
            { base: '本', reading: 'ほん' },
            { base: '田', reading: 'だ' },
            { base: '駅', reading: 'えき' }
          ]
        },
        {
          kana: 'としょかんまえ',
          partOfSpeech: 'noun',
          kanji: '図書館前',
          romaji: 'Toshokan-mae',
          meaning: {
            en: 'Toshokan-mae (a made-up bus stop)',
            vi: 'Toshokan-mae (tên trạm xe buýt giả định)'
          },
          ruby: [
            { base: '図', reading: 'と' },
            { base: '書', reading: 'しょ' },
            { base: '館', reading: 'かん' },
            { base: '前', reading: 'まえ' }
          ]
        }
      ]
    }
  ]
};
