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
    en: 'Say when something happens with 〜とき, what always follows with と, and which place you pass through with を.',
    vi: 'Nói việc gì xảy ra khi nào với 〜とき, hễ làm gì thì ra kết quả gì với と, và nói đi qua một nơi với を.'
  },
  vocab: [
    {
      word: '{聞|き}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to ask, to inquire (先生に～: ask a teacher)',
        vi: 'hỏi (先生に～: hỏi thầy/cô), cùng từ với 聞きます "nghe"'
      }
    },
    {
      word: '{回|まわ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to turn (a knob, dial)', vi: 'vặn, xoay (núm vặn)' }
    },
    {
      word: '{引|ひ}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to pull',
        vi: 'kéo (cửa, dây, ngăn kéo)'
      }
    },
    {
      word: '{変|か}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to change, to alter', vi: 'đổi, thay đổi (địa chỉ, giờ hẹn)' }
    },
    {
      word: '{触|さわ}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to touch (機械に～: touch a machine)',
        vi: 'chạm, sờ (機械に～: chạm vào máy)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to come out (お釣りが～: change comes out)',
        vi: 'ra (お釣りが～: tiền thừa ra từ máy)'
      }
    },
    {
      word: '{動|うご}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to move, to work (machine)', vi: 'chuyển động, chạy (máy)' }
    },
    {
      word: '{歩|ある}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to walk (道を～: walk along a road)',
        vi: 'đi bộ (道を～: đi trên đường)'
      }
    },
    {
      word: '{渡|わた}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to cross (橋を～: cross a bridge)',
        vi: 'băng qua (橋を～: qua cầu)'
      }
    },
    {
      word: '{曲|ま}がります',
      partOfSpeech: 'verb',
      meaning: { en: 'to turn (右へ～: turn right)', vi: 'rẽ, quẹo (右へ～: rẽ phải)' }
    },
    {
      word: '{気|き}をつけます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to be careful', vi: 'cẩn thận, chú ý (車に～: coi chừng xe)' }
    },
    {
      word: '{引|ひ}っ{越|こ}しします',
      partOfSpeech: 'verb',
      meaning: { en: 'to move (house)', vi: 'chuyển nhà' }
    },
    {
      word: '{電|でん}{気|き}{屋|や}',
      partOfSpeech: 'noun',
      meaning: { en: 'electrical appliance store', vi: 'cửa hàng điện máy' }
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: {
        en: 'shop, store (suffix)',
        vi: 'cửa hàng bán ... (đứng sau tên món hàng, 本屋: hiệu sách)'
      }
    },
    {
      word: 'サイズ',
      partOfSpeech: 'noun',
      meaning: { en: 'size', vi: 'size - cỡ, kích cỡ' }
    },
    {
      word: '{音|おと}',
      partOfSpeech: 'noun',
      meaning: { en: 'sound', vi: 'âm thanh, tiếng' }
    },
    {
      word: '{機|き}{械|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'machine', vi: 'máy móc' }
    },
    {
      word: 'つまみ',
      partOfSpeech: 'noun',
      meaning: { en: 'knob, dial', vi: 'núm vặn, nút quay' }
    },
    {
      word: '{故|こ}{障|しょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'breakdown, malfunction', vi: 'sự hỏng hóc, trục trặc (máy móc)' }
    },
    {
      word: '{故|こ}{障|しょう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to break down, to malfunction', vi: 'bị hỏng, trục trặc' }
    },
    {
      word: '{道|みち}',
      partOfSpeech: 'noun',
      meaning: { en: 'road, way', vi: 'đường, lối đi' }
    },
    {
      word: '{交|こう}{差|さ}{点|てん}',
      partOfSpeech: 'noun',
      meaning: { en: 'intersection, crossroads', vi: 'ngã tư, giao lộ' }
    },
    {
      word: '{信|しん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: { en: 'traffic light, signal', vi: 'đèn tín hiệu, đèn giao thông' }
    },
    {
      word: '{角|かど}',
      partOfSpeech: 'noun',
      meaning: { en: 'corner', vi: 'góc (đường)' }
    },
    {
      word: '{橋|はし}',
      partOfSpeech: 'noun',
      meaning: { en: 'bridge', vi: 'cây cầu' }
    },
    {
      word: '{駐|ちゅう}{車|しゃ}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'parking lot', vi: 'bãi đỗ xe' }
    },
    {
      word: '～{目|め}',
      partOfSpeech: 'suffix',
      meaning: {
        en: 'ordinal suffix (1st, 2nd...)',
        vi: 'thứ ... (chỉ thứ tự, 二つ目: cái thứ hai)'
      }
    },
    {
      word: '{熱|あつ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'hot (to the touch)', vi: 'nóng (khi chạm vào, như nước, máy móc)' }
    },
    {
      word: '{寂|さび}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'lonely', vi: 'buồn, cô đơn' }
    },
    {
      word: 'お{湯|ゆ}',
      partOfSpeech: 'noun',
      meaning: { en: 'hot water', vi: 'nước nóng' }
    },
    {
      word: '{何|なん}{回|かい}も',
      partOfSpeech: 'adverb',
      meaning: { en: 'many times', vi: 'nhiều lần (何回も 行きました: đã đi nhiều lần)' }
    },
    {
      word: '{正|しょう}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'New Year (January)', vi: 'Tết, năm mới (tháng Giêng), hay nói là お正月' }
    },
    {
      word: '{建|たて}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'building', vi: 'tòa nhà, công trình' }
    },
    {
      word: '{外|がい}{国|こく}{人|じん}{登|とう}{録|ろく}{証|しょう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'alien registration card (the old card, now the residence card)',
        vi: 'thẻ đăng ký người nước ngoài (loại thẻ cũ, nay là thẻ cư trú)'
      }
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
          ja: 'すみません。この {機|き}{械|かい}が {動|うご}きません。{故|こ}{障|しょう}ですか。',
          meaning: {
            en: "Excuse me. This machine isn't working. Is it broken?",
            vi: 'Xin lỗi chị, cái máy này không chạy. Nó bị hỏng ạ?'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'いいえ、{故|こ}{障|しょう}じゃ ありません。この ボタンを {押|お}すと、{動|うご}きます。',
          meaning: {
            en: "No, it isn't broken. It starts when you press this button.",
            vi: 'Dạ không, máy không hỏng đâu. Bấm nút này là máy chạy.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'あ、{動|うご}きました。でも、{音|おと}が {小|ちい}さいですね。',
          meaning: {
            en: "Oh, it's working. But the sound is low, isn't it?",
            vi: 'À, chạy rồi. Nhưng tiếng nhỏ nhỉ.'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'この つまみを {右|みぎ}へ {回|まわ}すと、{大|おお}きく なりますよ。',
          meaning: {
            en: 'If you turn this knob to the right, it gets louder.',
            vi: 'Vặn núm này sang phải là tiếng to lên đấy ạ.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。ありがとう ございます。',
          meaning: { en: 'I see. Thank you.', vi: 'Tôi hiểu rồi. Cảm ơn chị.' }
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
          ja: 'すみません。{市|し}{役|やく}{所|しょ}は どこですか。{道|みち}を {教|おし}えて ください。',
          meaning: {
            en: 'Excuse me. Where is city hall? Please tell me the way.',
            vi: 'Xin lỗi, tòa thị chính ở đâu ạ? Anh chỉ đường giúp tôi với.'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'この {道|みち}を まっすぐ {行|い}って、{二|ふた}つ{目|め}の {信|しん}{号|ごう}を {右|みぎ}へ {曲|ま}がって ください。',
          meaning: {
            en: 'Go straight along this road and turn right at the second traffic light.',
            vi: 'Anh đi thẳng đường này, đến đèn giao thông thứ hai thì rẽ phải.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{橋|はし}を {渡|わた}ると、{左|ひだり}に {大|おお}きい {建|たて}{物|もの}が あります。それが {市|し}{役|やく}{所|しょ}です。',
          meaning: {
            en: 'When you cross the bridge, there is a big building on the left. That is city hall.',
            vi: 'Qua cầu là thấy bên trái có một tòa nhà lớn. Đó là tòa thị chính.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{二|ふた}つ{目|め}の {信|しん}{号|ごう}を {右|みぎ}ですね。どうも ありがとう ございました。',
          meaning: {
            en: 'Right at the second light, then. Thank you very much.',
            vi: 'Rẽ phải ở đèn thứ hai đúng không ạ. Cảm ơn anh nhiều.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{車|くるま}が {多|おお}いですから、{道|みち}を {渡|わた}る とき、{気|き}を つけて ください。',
          meaning: {
            en: 'There are a lot of cars, so be careful when you cross the road.',
            vi: 'Đường nhiều xe nên lúc sang đường anh cẩn thận nhé.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ とき',
      flashcardSentences: [
        {
          ja: '{道|みち}が わからない とき、{地|ち}{図|ず}を {見|み}ます。',
          meaning: {
            en: "When I don't know the way, I look at a map.",
            vi: 'Khi không biết đường, tôi xem bản đồ.'
          }
        },
        {
          ja: '{暇|ひま}な とき、{本|ほん}を {読|よ}みます。',
          meaning: { en: "When I'm free, I read books.", vi: 'Lúc rảnh, tôi đọc sách.' }
        },
        {
          ja: '{家|うち}へ {帰|かえ}った とき、「ただいま」と {言|い}います。',
          meaning: {
            en: 'When I get home, I say "Tadaima".',
            vi: 'Khi về đến nhà, tôi nói "Tadaima".'
          }
        },
        {
          ja: '{国|くに}へ {帰|かえ}る とき、お{土|みや}{産|げ}を {買|か}います。',
          meaning: {
            en: 'When I go back to my country, I buy souvenirs. (before leaving)',
            vi: 'Khi về nước, tôi mua quà mang về. (mua lúc chưa về đến nơi)'
          }
        },
        {
          ja: '{若|わか}い とき、よく {旅|りょ}{行|こう}しました。',
          meaning: {
            en: 'When I was young, I often travelled.',
            vi: 'Hồi còn trẻ, tôi hay đi du lịch.'
          }
        },
        {
          ja: '{学|がく}{生|せい}の とき、{毎|まい}{日|にち} {図|と}{書|しょ}{館|かん}へ {行|い}きました。',
          meaning: {
            en: 'When I was a student, I went to the library every day.',
            vi: 'Hồi còn là sinh viên, ngày nào tôi cũng đến thư viện.'
          }
        }
      ],

      clozes: [
        {
          before: '{機|き}{械|かい}に ',
          answer: '{触|さわ}る',
          after: ' とき、{気|き}を つけて ください。',
          distractors: ['{触|さわ}ります', '{触|さわ}って', '{触|さわ}り'],
          meaning: {
            en: 'Be careful when you touch the machine.',
            vi: 'Khi chạm vào máy, hãy cẩn thận.'
          }
        },
        {
          before: '{子|こ}ども',
          answer: 'の',
          after: ' とき、よく {川|かわ}で {遊|あそ}びました。',
          distractors: ['な', 'だ', 'が'],
          meaning: {
            en: 'When I was a child, I often played in the river.',
            vi: 'Hồi nhỏ, tôi hay chơi ở sông.'
          }
        },
        {
          before: '{日|に}{本|ほん}へ ',
          answer: '{行|い}く',
          after: ' とき、かばんを {買|か}いました。',
          distractors: ['{行|い}った', '{行|い}きます', '{行|い}って'],
          meaning: {
            en: 'When I went to Japan, I bought a bag. (bought before arriving in Japan)',
            vi: 'Khi sắp đi Nhật, tôi đã mua một cái túi. (mua lúc chưa đến Nhật)'
          }
        }
      ],
      highlights: ['とき'],
      title: { en: 'When something happens (〜とき)', vi: 'Khi nào (〜とき)' },
      explanation: {
        en: 'A とき、B: when A, B. Before とき, use the same form as before a noun (Lesson 22):\n- Verbs: plain form ({行|い}く とき, {行|い}かない とき, {行|い}った とき).\n- い-adjectives: unchanged ({若|わか}い とき).\n- な-adjectives: keep な ({暇|ひま}な とき).\n- Nouns: add の ({子|こ}どもの とき).\nThe verb before とき does not follow the tense at the end of the sentence. It tells you which action is finished first:\n- Dictionary form: A is not finished when B happens ({行|い}く とき: not there yet).\n- た form: A is already finished when B happens ({行|い}った とき: already there).',
        vi: 'A とき、B: khi A thì B. Trước とき dùng dạng giống như trước danh từ (bài 22):\n- Động từ: thể thường ({行|い}く とき, {行|い}かない とき, {行|い}った とき).\n- Tính từ い: giữ nguyên ({若|わか}い とき).\n- Tính từ な: giữ な ({暇|ひま}な とき).\n- Danh từ: thêm の ({子|こ}どもの とき).\nĐộng từ trước とき không theo thì của cuối câu, mà cho biết việc nào xong trước:\n- Thể nguyên dạng: lúc B xảy ra thì A chưa xong ({行|い}く とき: chưa đến nơi).\n- Thể た: lúc B xảy ra thì A đã xong ({行|い}った とき: đã đến nơi).'
      },

      examples: [
        {
          ja: '{機|き}{械|かい}に {触|さわ}る とき、{気|き}を つけて ください。',
          meaning: {
            en: 'Please be careful when touching the machine.',
            vi: 'Khi chạm vào máy, hãy cẩn thận.'
          }
        },
        {
          ja: '{道|みち}を {渡|わた}る とき、{信|しん}{号|ごう}を {見|み}て ください。',
          meaning: {
            en: 'When you cross the road, look at the traffic light.',
            vi: 'Khi sang đường, hãy nhìn đèn giao thông.'
          }
        },
        {
          ja: '{子|こ}どもの とき、よく {川|かわ}で {遊|あそ}びました。',
          meaning: {
            en: 'When I was a child, I often played in the river.',
            vi: 'Hồi nhỏ, tôi hay chơi ở sông.'
          }
        },
        {
          ja: '{暇|ひま}な とき、{音|おん}{楽|がく}を {聞|き}きます。',
          meaning: { en: "When I'm free, I listen to music.", vi: 'Lúc rảnh, tôi nghe nhạc.' }
        },
        {
          ja: '{若|わか}い とき、よく {山|やま}に {登|のぼ}りました。',
          meaning: {
            en: 'When I was young, I often climbed mountains.',
            vi: 'Hồi còn trẻ, tôi hay leo núi.'
          }
        },
        {
          ja: '{日|に}{本|ほん}へ {行|い}く とき、かばんを {買|か}いました。',
          meaning: {
            en: 'When I went to Japan, I bought a bag. (bought before arriving in Japan)',
            vi: 'Khi sắp đi Nhật, tôi đã mua một cái túi. (mua lúc chưa đến Nhật)'
          }
        },
        {
          ja: '{日|に}{本|ほん}へ {行|い}った とき、かばんを {買|か}いました。',
          meaning: {
            en: 'When I went to Japan, I bought a bag. (bought in Japan)',
            vi: 'Khi sang đến Nhật, tôi đã mua một cái túi. (mua ở Nhật)'
          }
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ と',
      flashcardSentences: [
        {
          ja: '{右|みぎ}へ {曲|ま}がると、{駅|えき}が あります。',
          meaning: {
            en: "If you turn right, you'll see the station. (a result that always follows)",
            vi: 'Rẽ phải là thấy nhà ga. (kết quả tất yếu, lần nào cũng vậy)'
          }
        }
      ],
      clozes: [
        {
          before: 'この つまみを {回|まわ}す',
          answer: 'と',
          after: '、{機|き}{械|かい}が {動|うご}きます。',
          distractors: ['が', 'を', 'に'],
          meaning: {
            en: 'If you turn this knob, the machine starts.',
            vi: 'Hễ vặn cái núm này là máy chạy.'
          }
        },
        {
          before: '{春|はる}に なる',
          answer: 'と',
          after: '、{暖|あたた}かく なります。',
          distractors: ['が', 'を', 'に'],
          meaning: { en: 'When spring comes, it gets warm.', vi: 'Cứ đến mùa xuân là trời ấm lên.' }
        },
        {
          before: 'お{金|かね}を ',
          answer: '{入|い}れる',
          after: 'と、お{釣|つ}りが {出|で}ます。',
          distractors: ['{入|い}れます', '{入|い}れて', '{入|い}れた'],
          meaning: {
            en: 'When you put money in, the change comes out.',
            vi: 'Hễ bỏ tiền vào là tiền thừa sẽ ra.'
          }
        }
      ],
      highlights: ['と'],
      title: { en: 'Natural result (〜と)', vi: 'Kết quả tất yếu (〜と)' },
      explanation: {
        en: 'A と、B: whenever A, B. A is a verb in dictionary form, or in the ない form (この ボタンを {押|お}さないと、{動|うご}きません: if you do not press this button, it does not work). ～ないと at the end of a sentence, with nothing after it, means "must ..." (Lesson 21). B is what happens every time: machines, directions, weather, seasons. So B cannot be a plan, an invitation or a request (no ～たいです, ～ましょう or ～て ください).',
        vi: 'A と、B: hễ A thì B. A là động từ thể nguyên dạng, hoặc thể ない (この ボタンを {押|お}さないと、{動|うご}きません: không bấm nút này thì máy không chạy). Còn ～ないと đứng cuối câu, không có vế sau, thì là "phải ..." (bài 21). B là điều lần nào cũng xảy ra: máy móc, đường đi, thời tiết, mùa. Vì vậy B không phải là ý định, lời rủ hay lời nhờ (không dùng ～たいです, ～ましょう, ～て ください).'
      },
      examples: [
        {
          ja: 'この つまみを {回|まわ}すと、{機|き}{械|かい}が {動|うご}きます。',
          meaning: {
            en: 'When you turn this knob, the machine moves.',
            vi: 'Vặn núm này là máy chạy.'
          }
        },
        {
          ja: '{春|はる}に なると、{暖|あたた}かく なります。',
          meaning: {
            en: 'When spring comes, it gets warm.',
            vi: 'Cứ đến mùa xuân là trời ấm lên.'
          }
        },
        {
          ja: 'お{金|かね}を {入|い}れると、お{釣|つ}りが {出|で}ます。',
          meaning: {
            en: 'When you put in money, change comes out.',
            vi: 'Bỏ tiền vào là máy trả tiền thừa.'
          }
        }
      ]
    },
    {
      pattern: 'N が Adj／V',
      flashcardSentences: [
        {
          ja: '{音|おと}が {小|ちい}さい とき、この ボタンを {押|お}します。',
          meaning: {
            en: 'When the sound is low, press this button.',
            vi: 'Khi âm thanh nhỏ thì bấm nút này.'
          }
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}',
          answer: 'が',
          after: ' {熱|あつ}いですから、{気|き}を つけて ください。',
          distractors: ['を', 'で', 'に'],
          meaning: { en: 'The water is hot, so be careful.', vi: 'Nước nóng lắm nên hãy cẩn thận.' }
        },
        {
          before: '{信|しん}{号|ごう}',
          answer: 'が',
          after: ' {赤|あか}に なりました。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            en: 'The traffic light turned red.',
            vi: 'Đèn giao thông đã chuyển sang đỏ. (赤: màu đỏ, danh từ của 赤い)'
          }
        },
        {
          before: '{道|みち}',
          answer: 'が',
          after: ' {暗|くら}いですから、{気|き}を つけて ください。',
          distractors: ['を', 'で', 'に'],
          meaning: { en: 'The road is dark, so be careful.', vi: 'Đường tối nên hãy cẩn thận.' }
        }
      ],
      highlights: ['が'],
      title: { en: 'Subject with が (N が 〜)', vi: 'Nói điều mình cảm nhận (N が 〜)' },
      explanation: {
        en: 'In Lesson 14, が marks the subject when you report just what you see or hear ({雨|あめ}が {降|ふ}って います). Adjective sentences work the same way: when you state plainly what you sense at that moment, the subject takes が ({音|おと}が {小|ちい}さいです).',
        vi: 'Ở bài 14, が dùng khi kể lại đúng điều mình thấy hay nghe được ({雨|あめ}が {降|ふ}って います). Câu tính từ cũng vậy: khi chỉ nói lại điều mình đang thấy, đang nghe, đang chạm vào, chủ ngữ dùng が ({音|おと}が {小|ちい}さいです: tiếng nhỏ).'
      },

      examples: [
        {
          ja: 'お{湯|ゆ}が {熱|あつ}いですから、{気|き}を つけて ください。',
          meaning: {
            en: 'The water is hot, so please be careful.',
            vi: 'Nước nóng lắm đấy, cẩn thận nhé.'
          }
        },
        {
          ja: '{信|しん}{号|ごう}が {赤|あか}に なりました。',
          meaning: {
            en: 'The traffic light turned red.',
            vi: 'Đèn giao thông đã chuyển sang đỏ. (赤: màu đỏ, danh từ của 赤い)'
          }
        }
      ]
    },
    {
      pattern: 'N を V (movement)',
      flashcardSentences: [
        {
          ja: 'この {橋|はし}を {渡|わた}ります。',
          meaning: { en: 'I cross this bridge.', vi: 'Tôi đi qua cây cầu này.' }
        },
        {
          ja: '{二|ふた}つ{目|め}の {交|こう}{差|さ}{点|てん}を {右|みぎ}へ {曲|ま}がります。',
          meaning: {
            en: 'I turn right at the second intersection.',
            vi: 'Tôi rẽ phải ở ngã tư thứ hai.'
          }
        }
      ],
      clozes: [
        {
          before: 'この {道|みち}',
          answer: 'を',
          after: ' {歩|ある}いて {交|こう}{差|さ}{点|てん}まで {行|い}きます。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            en: 'I walk along this road to the intersection.',
            vi: 'Tôi đi bộ theo con đường này đến ngã tư.'
          }
        },
        {
          before: '{橋|はし}',
          answer: 'を',
          after: ' {渡|わた}って {駐|ちゅう}{車|しゃ}{場|じょう}へ {行|い}きました。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            en: 'I crossed the bridge and went to the parking lot.',
            vi: 'Tôi đã qua cầu rồi đi đến bãi đỗ xe.'
          }
        },
        {
          before: '{次|つぎ}の {角|かど}',
          answer: 'を',
          after: ' {左|ひだり}へ {曲|ま}がって ください。',
          distractors: ['に', 'で', 'が'],
          meaning: {
            en: 'Please turn left at the next corner.',
            vi: 'Hãy rẽ trái ở góc đường tiếp theo.'
          }
        }
      ],
      highlights: ['を'],
      title: { en: 'Movement through a place (N を V)', vi: 'Di chuyển qua nơi chốn (N を V)' },
      explanation: {
        en: '{散|さん}{歩|ぽ}します, {歩|ある}きます, {渡|わた}ります and {曲|ま}がります take を for the place you pass through ({公|こう}{園|えん}を {散|さん}{歩|ぽ}します, {交|こう}{差|さ}{点|てん}を {右|みぎ}へ {曲|ま}がります). This を is not the "thing acted on" as in ご{飯|はん}を {食|た}べます. A place where you stay and do something still takes で ({公|こう}{園|えん}で {遊|あそ}びます).',
        vi: '{散|さん}{歩|ぽ}します, {歩|ある}きます, {渡|わた}ります, {曲|ま}がります dùng を cho nơi mình đi qua ({公|こう}{園|えん}を {散|さん}{歩|ぽ}します, {交|こう}{差|さ}{点|てん}を {右|みぎ}へ {曲|ま}がります). を ở đây không phải là "cái bị tác động" như trong ご{飯|はん}を {食|た}べます. Nơi mình ở yên một chỗ để làm gì thì vẫn dùng で ({公|こう}{園|えん}で {遊|あそ}びます).'
      },

      examples: [
        {
          ja: 'この {道|みち}を {歩|ある}いて {交|こう}{差|さ}{点|てん}まで {行|い}きます。',
          meaning: {
            en: 'I walk along this road to the intersection.',
            vi: 'Tôi đi bộ theo con đường này đến ngã tư.'
          }
        },
        {
          ja: '{橋|はし}を {渡|わた}って {駐|ちゅう}{車|しゃ}{場|じょう}へ {行|い}きました。',
          meaning: {
            en: 'We crossed the bridge and went to the parking lot.',
            vi: 'Chúng tôi qua cầu rồi đến bãi đỗ xe.'
          }
        },
        {
          ja: '{次|つぎ}の {角|かど}を {左|ひだり}へ {曲|ま}がって ください。',
          meaning: {
            en: 'Please turn left at the next corner.',
            vi: 'Hãy rẽ trái ở góc đường tiếp theo.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson23-moving',
      title: { en: 'Moving house', vi: 'Chuyển nhà' },
      titleJa: '{引|ひ}っ{越|こ}し',
      lines: [
        {
          ja: '{来|らい}{月|げつ} {引|ひ}っ{越|こ}しします。{新|あたら}しい アパートは {駅|えき}の {近|ちか}くです。',
          meaning: {
            en: 'I am moving next month. The new apartment is near the station.',
            vi: 'Tháng sau tôi chuyển nhà. Căn hộ mới ở gần ga.'
          }
        },
        {
          ja: 'アパートの {前|まえ}の {道|みち}を {渡|わた}ると、{大|おお}きい {公|こう}{園|えん}が あります。',
          meaning: {
            en: 'When you cross the road in front of the apartment, there is a big park.',
            vi: 'Sang bên kia con đường trước căn hộ là có một công viên lớn.'
          }
        },
        {
          ja: '{引|ひ}っ{越|こ}しする とき、{市|し}{役|やく}{所|しょ}で {住|じゅう}{所|しょ}を {変|か}えなければ なりません。',
          meaning: {
            en: 'When I move, I have to change my address at city hall.',
            vi: 'Khi chuyển nhà, tôi phải đổi địa chỉ ở tòa thị chính.'
          }
        },
        {
          ja: '{新|あたら}しい {町|まち}に {友|とも}{達|だち}が いませんから、{少|すこ}し {寂|さび}しいです。でも、{暇|ひま}な とき、{公|こう}{園|えん}を {散|さん}{歩|ぽ}したいです。',
          meaning: {
            en: "I have no friends in the new town, so I feel a little lonely. But when I'm free, I want to take walks in the park.",
            vi: 'Ở thành phố mới tôi không có bạn bè nên hơi buồn. Nhưng lúc rảnh, tôi muốn đi dạo trong công viên.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When will the writer move?', vi: 'Người viết chuyển nhà khi nào?' },
          ja: 'いつ {引|ひ}っ{越|こ}ししますか。',
          choices: [
            { id: 'a', label: { en: 'Next month', vi: 'Tháng sau' }, ja: '{来|らい}{月|げつ}' },
            { id: 'b', label: { en: 'This week', vi: 'Tuần này' }, ja: '{今|こん}{週|しゅう}' },
            { id: 'c', label: { en: 'At New Year', vi: 'Dịp Tết' }, ja: 'お{正|しょう}{月|がつ}' },
            { id: 'd', label: { en: 'Next year', vi: 'Năm sau' }, ja: '{来|らい}{年|ねん}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What will the writer change at city hall?',
            vi: 'Người viết đổi gì ở tòa thị chính?'
          },
          ja: '{市|し}{役|やく}{所|しょ}で {何|なに}を {変|か}えますか。',
          choices: [
            { id: 'a', label: { en: 'The address', vi: 'Địa chỉ' }, ja: '{住|じゅう}{所|しょ}' },
            { id: 'b', label: { en: 'A shoe size', vi: 'Cỡ giày' }, ja: '{靴|くつ}の サイズ' },
            { id: 'c', label: { en: 'Money', vi: 'Tiền' }, ja: 'お{金|かね}' },
            { id: 'd', label: { en: 'A telephone', vi: 'Điện thoại' }, ja: '{電|でん}{話|わ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What is there across the road from the apartment?',
            vi: 'Sang bên kia con đường trước căn hộ thì có gì?'
          },
          ja: 'アパートの {前|まえ}の {道|みち}を {渡|わた}ると、{何|なに}が ありますか。',
          choices: [
            { id: 'a', label: { en: 'A park', vi: 'Công viên' }, ja: '{公|こう}{園|えん}' },
            {
              id: 'b',
              label: { en: 'City hall', vi: 'Tòa thị chính' },
              ja: '{市|し}{役|やく}{所|しょ}'
            },
            { id: 'c', label: { en: 'A bridge', vi: 'Cây cầu' }, ja: '{橋|はし}' },
            {
              id: 'd',
              label: { en: 'An electronics store', vi: 'Cửa hàng điện máy' },
              ja: '{電|でん}{気|き}{屋|や}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson23-walk',
      title: { en: 'The way to the office', vi: 'Đường đến công ty' },
      titleJa: '{会|かい}{社|しゃ}へ {行|い}く {道|みち}',
      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{朝|あさ} {歩|ある}いて {会|かい}{社|しゃ}へ {行|い}きます。',
          meaning: {
            en: 'Every morning I walk to the office.',
            vi: 'Sáng nào tôi cũng đi bộ đến công ty.'
          }
        },
        {
          ja: 'うちから まっすぐ {歩|ある}くと、{橋|はし}が あります。',
          meaning: {
            en: 'Walk straight from my house and there is a bridge.',
            vi: 'Từ nhà tôi cứ đi bộ thẳng là đến một cây cầu.'
          }
        },
        {
          ja: '{橋|はし}を {渡|わた}って、{二|ふた}つ{目|め}の {角|かど}を {左|ひだり}へ {曲|ま}がると、{大|おお}きい {建|たて}{物|もの}が あります。そこが {市|し}{役|やく}{所|しょ}です。',
          meaning: {
            en: 'Cross the bridge, turn left at the second corner, and there is a big building. That is city hall.',
            vi: 'Qua cầu rồi rẽ trái ở góc đường thứ hai là có một tòa nhà lớn. Đó là tòa thị chính.'
          }
        },
        {
          ja: '{会|かい}{社|しゃ}は {市|し}{役|やく}{所|しょ}の {隣|となり}です。',
          meaning: {
            en: 'My office is next to city hall.',
            vi: 'Công ty tôi ở cạnh tòa thị chính.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'How does the writer get to the office?',
            vi: 'Người viết đi làm bằng cách nào?'
          },
          ja: '{会|かい}{社|しゃ}まで どうやって {行|い}きますか。',
          choices: [
            { id: 'a', label: { en: 'On foot', vi: 'Đi bộ' }, ja: '{歩|ある}いて {行|い}きます' },
            {
              id: 'b',
              label: { en: 'By train', vi: 'Đi tàu điện' },
              ja: '{電|でん}{車|しゃ}で {行|い}きます'
            },
            { id: 'c', label: { en: 'By car', vi: 'Đi ô tô' }, ja: '{車|くるま}で {行|い}きます' },
            { id: 'd', label: { en: 'By bus', vi: 'Đi xe buýt' }, ja: 'バスで {行|い}きます' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What is next to city hall?', vi: 'Bên cạnh tòa thị chính có gì?' },
          ja: '{市|し}{役|やく}{所|しょ}の {隣|となり}に {何|なに}が ありますか。',
          choices: [
            { id: 'a', label: { en: 'The office', vi: 'Công ty' }, ja: '{会|かい}{社|しゃ}' },
            { id: 'b', label: { en: 'A bridge', vi: 'Cây cầu' }, ja: '{橋|はし}' },
            {
              id: 'c',
              label: { en: 'A parking lot', vi: 'Bãi đỗ xe' },
              ja: '{駐|ちゅう}{車|しゃ}{場|じょう}'
            },
            {
              id: 'd',
              label: { en: 'An electronics store', vi: 'Cửa hàng điện máy' },
              ja: '{電|でん}{気|き}{屋|や}'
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
          word: '{通|とお}り',
          partOfSpeech: 'noun',
          meaning: { en: 'street, avenue', vi: 'đại lộ, phố' }
        },
        {
          word: '{交|こう}{差|さ}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'crossing, intersection', vi: 'giao nhau' }
        },
        {
          word: '{位|い}{置|ち}',
          partOfSpeech: 'noun',
          meaning: { en: 'location, position', vi: 'vị trí' }
        },
        {
          word: '{止|と}まれ',
          partOfSpeech: 'verb',
          meaning: { en: 'Stop (traffic sign)', vi: 'Dừng lại (biển báo)' }
        },
        {
          word: '{進|しん}{入|にゅう}{禁|きん}{止|し}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'No entry', vi: 'Cấm vào' }
        },
        {
          word: '{一|いっ}{方|ぽう}{通|つう}{行|こう}',
          partOfSpeech: 'noun',
          meaning: { en: 'One-way traffic', vi: 'Đường một chiều' }
        },
        {
          word: '{駐|ちゅう}{車|しゃ}{禁|きん}{止|し}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'No parking', vi: 'Cấm đỗ xe' }
        },
        {
          word: 'スピード',
          partOfSpeech: 'noun',
          meaning: { en: 'speed', vi: 'speed - tốc độ' }
        },
        {
          word: '{歩|ほ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'sidewalk', vi: 'vỉa hè, đường cho người đi bộ' }
        },
        {
          word: '{車|しゃ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'roadway (for cars)', vi: 'lòng đường, đường cho xe ô tô' }
        },
        {
          word: '{高|こう}{速|そく}{道|どう}{路|ろ}',
          partOfSpeech: 'noun',
          meaning: { en: 'expressway', vi: 'đường cao tốc' }
        },
        {
          word: '{横|おう}{断|だん}{歩|ほ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'pedestrian crossing', vi: 'vạch sang đường cho người đi bộ' }
        },
        {
          word: '{歩|ほ}{道|どう}{橋|きょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'pedestrian bridge', vi: 'cầu vượt cho người đi bộ' }
        },
        {
          word: '{坂|さか}',
          partOfSpeech: 'noun',
          meaning: { en: 'slope, hill', vi: 'con dốc' }
        },
        {
          word: '{踏|ふみ}{切|きり}',
          partOfSpeech: 'noun',
          meaning: { en: 'railroad crossing', vi: 'chắn tàu, chỗ đường ray cắt ngang đường' }
        },
        {
          word: 'ガソリンスタンド',
          partOfSpeech: 'noun',
          meaning: { en: 'gas station', vi: 'gasoline stand - trạm xăng, cây xăng' }
        },
        {
          word: '{右|う}{折|せつ}{禁|きん}{止|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'No right turn (sign)', vi: 'Cấm rẽ phải (biển báo)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{聖|しょう}{徳|とく}{太|たい}{子|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'Prince Shotoku (574-622)', vi: 'Thái tử Shotoku (574-622)' }
        },
        {
          word: '{法|ほう}{隆|りゅう}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Horyuji, a temple in Nara built by Prince Shotoku in the early 7th century',
            vi: 'chùa Horyuji ở Nara, do Thái tử Shotoku xây đầu thế kỷ 7'
          }
        }
      ]
    }
  ]
};
