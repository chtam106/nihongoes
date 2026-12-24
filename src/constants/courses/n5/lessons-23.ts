import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 23 (とき, と natural result, movement verbs). */
export const n5Lesson23: Lesson = {
  id: 'lesson-23',
  number: 23,
  title: { vi: 'Bấm nút này là cửa mở' },
  focus: {
    vi: 'Nói việc gì xảy ra khi nào với 〜とき, hễ làm gì thì ra kết quả gì với と, và nói đi qua một nơi với を.'
  },
  vocab: [
    {
      word: '{聞|き}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'hỏi (先生に～: hỏi thầy/cô), cùng từ với 聞きます "nghe"' }
    },
    {
      word: '{回|まわ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'vặn, xoay (núm vặn)' }
    },
    {
      word: '{引|ひ}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'kéo (cửa, dây, ngăn kéo)' }
    },
    {
      word: '{変|か}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổi, thay đổi (địa chỉ, giờ hẹn)' }
    },
    {
      word: '{触|さわ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'chạm, sờ (機械に～: chạm vào máy)' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ra (お釣りが～: tiền thừa ra từ máy)' }
    },
    {
      word: '{動|うご}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'chuyển động, chạy (máy)' }
    },
    {
      word: '{歩|ある}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đi bộ (道を～: đi trên đường)' }
    },
    {
      word: '{渡|わた}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'băng qua (橋を～: qua cầu)' }
    },
    {
      word: '{曲|ま}がります',
      partOfSpeech: 'verb',
      meaning: { vi: 'rẽ, quẹo (右へ～: rẽ phải)' }
    },
    {
      word: '{気|き}をつけます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'cẩn thận, chú ý (車に～: coi chừng xe)' }
    },
    {
      word: '{引|ひ}っ{越|こ}しします',
      partOfSpeech: 'verb',
      meaning: { vi: 'chuyển nhà' }
    },
    {
      word: '{電|でん}{気|き}{屋|や}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cửa hàng điện máy' }
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'cửa hàng bán ... (đứng sau tên món hàng, 本屋: hiệu sách)' }
    },
    {
      word: 'サイズ',
      partOfSpeech: 'noun',
      meaning: { vi: 'size - cỡ, kích cỡ' }
    },
    {
      word: '{音|おと}',
      partOfSpeech: 'noun',
      meaning: { vi: 'âm thanh, tiếng' }
    },
    {
      word: '{機|き}{械|かい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'máy móc' }
    },
    {
      word: 'つまみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'núm vặn, nút quay' }
    },
    {
      word: '{故|こ}{障|しょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'sự hỏng hóc, trục trặc (máy móc)' }
    },
    {
      word: '{故|こ}{障|しょう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'bị hỏng, trục trặc' }
    },
    {
      word: '{道|みち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đường, lối đi' }
    },
    {
      word: '{交|こう}{差|さ}{点|てん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngã tư, giao lộ' }
    },
    {
      word: '{信|しん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đèn tín hiệu, đèn giao thông' }
    },
    {
      word: '{角|かど}',
      partOfSpeech: 'noun',
      meaning: { vi: 'góc (đường)' }
    },
    {
      word: '{橋|はし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cây cầu' }
    },
    {
      word: '{駐|ちゅう}{車|しゃ}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bãi đỗ xe' }
    },
    {
      word: '～{目|め}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'thứ ... (chỉ thứ tự, 二つ目: cái thứ hai)' }
    },
    {
      word: '{寂|さび}しい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'buồn, cô đơn' }
    },
    {
      word: 'お{湯|ゆ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nước nóng' }
    },
    {
      word: '{何|なん}{回|かい}も',
      partOfSpeech: 'adverb',
      meaning: { vi: 'nhiều lần (何回も 行きました: đã đi nhiều lần)' }
    },
    {
      word: '{正|しょう}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'Tết, năm mới (tháng Giêng), hay nói là お正月' }
    },
    {
      word: '{建|たて}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tòa nhà, công trình' }
    },
    {
      word: '{外|がい}{国|こく}{人|じん}{登|とう}{録|ろく}{証|しょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'thẻ đăng ký người nước ngoài (loại thẻ cũ, nay là thẻ cư trú)' }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson23-appliance',
      title: { vi: 'Ở cửa hàng điện máy' },
      speakers: [
        { id: 'clerk', name: '店員', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません。この {機|き}{械|かい}が {動|うご}きません。{故|こ}{障|しょう}ですか。',
          meaning: { vi: 'Xin lỗi chị, cái máy này không chạy. Nó bị hỏng ạ?' }
        },
        {
          speakerId: 'clerk',
          ja: 'いいえ、{故|こ}{障|しょう}じゃ ありません。この ボタンを {押|お}すと、{動|うご}きます。',
          meaning: { vi: 'Dạ không, máy không hỏng đâu. Bấm nút này là máy chạy.' }
        },
        {
          speakerId: 'miller',
          ja: 'あ、{動|うご}きました。でも、{音|おと}が {小|ちい}さいですね。',
          meaning: { vi: 'À, chạy rồi. Nhưng tiếng nhỏ nhỉ.' }
        },
        {
          speakerId: 'clerk',
          ja: 'この つまみを {右|みぎ}へ {回|まわ}すと、{大|おお}きく なりますよ。',
          meaning: { vi: 'Vặn núm này sang phải là tiếng to lên đấy ạ.' }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。ありがとう ございます。',
          meaning: { vi: 'Tôi hiểu rồi. Cảm ơn chị.' }
        }
      ]
    },
    {
      id: 'conv-lesson23-directions',
      title: { vi: 'Hỏi đường' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'passerby', name: '通行人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません。{市|し}{役|やく}{所|しょ}は どこですか。{道|みち}を {教|おし}えて ください。',
          meaning: { vi: 'Xin lỗi, tòa thị chính ở đâu ạ? Anh chỉ đường giúp tôi với.' }
        },
        {
          speakerId: 'passerby',
          ja: 'この {道|みち}を まっすぐ {行|い}って、{二|ふた}つ{目|め}の {信|しん}{号|ごう}を {右|みぎ}へ {曲|ま}がって ください。',
          meaning: { vi: 'Anh đi thẳng đường này, đến đèn giao thông thứ hai thì rẽ phải.' }
        },
        {
          speakerId: 'passerby',
          ja: '{橋|はし}を {渡|わた}ると、{左|ひだり}に {大|おお}きい {建|たて}{物|もの}が あります。それが {市|し}{役|やく}{所|しょ}です。',
          meaning: { vi: 'Qua cầu là thấy bên trái có một tòa nhà lớn. Đó là tòa thị chính.' }
        },
        {
          speakerId: 'miller',
          ja: '{二|ふた}つ{目|め}の {信|しん}{号|ごう}を {右|みぎ}ですね。どうも ありがとう ございました。',
          meaning: { vi: 'Rẽ phải ở đèn thứ hai đúng không ạ. Cảm ơn anh nhiều.' }
        },
        {
          speakerId: 'passerby',
          ja: '{車|くるま}が {多|おお}いですから、{道|みち}を {渡|わた}る とき、{気|き}を つけて ください。',
          meaning: { vi: 'Đường nhiều xe nên lúc sang đường anh cẩn thận nhé.' }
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
          meaning: { vi: 'Khi không biết đường, tôi xem bản đồ.' }
        },
        {
          ja: '{暇|ひま}な とき、{本|ほん}を {読|よ}みます。',
          meaning: { vi: 'Lúc rảnh, tôi đọc sách.' }
        },
        {
          ja: '{家|うち}へ {帰|かえ}った とき、「ただいま」と {言|い}います。',
          meaning: { vi: 'Khi về đến nhà, tôi nói "Tadaima".' }
        },
        {
          ja: '{国|くに}へ {帰|かえ}る とき、お{土|みや}{産|げ}を {買|か}います。',
          meaning: { vi: 'Khi về nước, tôi mua quà mang về. (mua lúc chưa về đến nơi)' }
        },
        {
          ja: '{若|わか}い とき、よく {旅|りょ}{行|こう}しました。',
          meaning: { vi: 'Hồi còn trẻ, tôi hay đi du lịch.' }
        },
        {
          ja: '{学|がく}{生|せい}の とき、{毎|まい}{日|にち} {図|と}{書|しょ}{館|かん}へ {行|い}きました。',
          meaning: { vi: 'Hồi còn là sinh viên, ngày nào tôi cũng đến thư viện.' }
        }
      ],

      clozes: [
        {
          before: '{機|き}{械|かい}に ',
          answer: '{触|さわ}る',
          after: ' とき、{気|き}を つけて ください。',
          distractors: ['{触|さわ}ります', '{触|さわ}って', '{触|さわ}り'],
          meaning: { vi: 'Khi chạm vào máy, hãy cẩn thận.' }
        },
        {
          before: '{子|こ}ども',
          answer: 'の',
          after: ' とき、よく {川|かわ}で {遊|あそ}びました。',
          distractors: ['な', 'だ', 'が'],
          meaning: { vi: 'Hồi nhỏ, tôi hay chơi ở sông.' }
        },
        {
          before: '{日|に}{本|ほん}へ ',
          answer: '{行|い}く',
          after: ' とき、かばんを {買|か}いました。',
          distractors: ['{行|い}った', '{行|い}きます', '{行|い}って'],
          meaning: { vi: 'Khi sắp đi Nhật, tôi đã mua một cái túi. (mua lúc chưa đến Nhật)' }
        }
      ],
      highlights: ['とき'],
      title: { vi: 'Khi nào (〜とき)' },
      explanation: {
        vi: 'A とき、B: khi A thì B. Trước とき dùng dạng giống như trước danh từ (bài 22):\n- Động từ: thể thường ({行|い}く とき, {行|い}かない とき, {行|い}った とき).\n- Tính từ い: giữ nguyên ({若|わか}い とき).\n- Tính từ な: giữ な ({暇|ひま}な とき).\n- Danh từ: thêm の ({子|こ}どもの とき).\nĐộng từ trước とき không theo thì của cuối câu, mà cho biết việc nào xong trước:\n- Thể nguyên dạng: lúc B xảy ra thì A chưa xong ({行|い}く とき: chưa đến nơi).\n- Thể た: lúc B xảy ra thì A đã xong ({行|い}った とき: đã đến nơi).'
      },

      examples: [
        {
          ja: '{機|き}{械|かい}に {触|さわ}る とき、{気|き}を つけて ください。',
          meaning: { vi: 'Khi chạm vào máy, hãy cẩn thận.' }
        },
        {
          ja: '{道|みち}を {渡|わた}る とき、{信|しん}{号|ごう}を {見|み}て ください。',
          meaning: { vi: 'Khi sang đường, hãy nhìn đèn giao thông.' }
        },
        {
          ja: '{子|こ}どもの とき、よく {川|かわ}で {遊|あそ}びました。',
          meaning: { vi: 'Hồi nhỏ, tôi hay chơi ở sông.' }
        },
        {
          ja: '{暇|ひま}な とき、{音|おん}{楽|がく}を {聞|き}きます。',
          meaning: { vi: 'Lúc rảnh, tôi nghe nhạc.' }
        },
        {
          ja: '{若|わか}い とき、よく {山|やま}に {登|のぼ}りました。',
          meaning: { vi: 'Hồi còn trẻ, tôi hay leo núi.' }
        },
        {
          ja: '{日|に}{本|ほん}へ {行|い}く とき、かばんを {買|か}いました。',
          meaning: { vi: 'Khi sắp đi Nhật, tôi đã mua một cái túi. (mua lúc chưa đến Nhật)' }
        },
        {
          ja: '{日|に}{本|ほん}へ {行|い}った とき、かばんを {買|か}いました。',
          meaning: { vi: 'Khi sang đến Nhật, tôi đã mua một cái túi. (mua ở Nhật)' }
        }
      ]
    },
    {
      pattern: 'V (dictionary form) ＋ と',
      flashcardSentences: [
        {
          ja: '{右|みぎ}へ {曲|ま}がると、{駅|えき}が あります。',
          meaning: { vi: 'Rẽ phải là thấy nhà ga. (kết quả tất yếu, lần nào cũng vậy)' }
        }
      ],
      clozes: [
        {
          before: 'この つまみを {回|まわ}す',
          answer: 'と',
          after: '、{機|き}{械|かい}が {動|うご}きます。',
          distractors: ['が', 'を', 'に'],
          meaning: { vi: 'Hễ vặn cái núm này là máy chạy.' }
        },
        {
          before: '{春|はる}に なる',
          answer: 'と',
          after: '、{暖|あたた}かく なります。',
          distractors: ['が', 'を', 'に'],
          meaning: { vi: 'Cứ đến mùa xuân là trời ấm lên.' }
        },
        {
          before: 'お{金|かね}を ',
          answer: '{入|い}れる',
          after: 'と、お{釣|つ}りが {出|で}ます。',
          distractors: ['{入|い}れます', '{入|い}れて', '{入|い}れた'],
          meaning: { vi: 'Hễ bỏ tiền vào là tiền thừa sẽ ra.' }
        }
      ],
      highlights: ['と'],
      title: { vi: 'Kết quả tất yếu (〜と)' },
      explanation: {
        vi: 'A と、B: hễ A thì B. A là động từ thể nguyên dạng, hoặc thể ない (この ボタンを {押|お}さないと、{動|うご}きません: không bấm nút này thì máy không chạy). Còn ～ないと đứng cuối câu, không có vế sau, thì là "phải ..." (bài 21). B là điều lần nào cũng xảy ra: máy móc, đường đi, thời tiết, mùa. Vì vậy B không phải là ý định, lời rủ hay lời nhờ (không dùng ～たいです, ～ましょう, ～て ください).'
      },
      examples: [
        {
          ja: 'この つまみを {回|まわ}すと、{機|き}{械|かい}が {動|うご}きます。',
          meaning: { vi: 'Vặn núm này là máy chạy.' }
        },
        {
          ja: '{春|はる}に なると、{暖|あたた}かく なります。',
          meaning: { vi: 'Cứ đến mùa xuân là trời ấm lên.' }
        },
        {
          ja: 'お{金|かね}を {入|い}れると、お{釣|つ}りが {出|で}ます。',
          meaning: { vi: 'Bỏ tiền vào là máy trả tiền thừa.' }
        }
      ]
    },
    {
      pattern: 'N が Adj／V',
      flashcardSentences: [
        {
          ja: '{音|おと}が {小|ちい}さい とき、この ボタンを {押|お}します。',
          meaning: { vi: 'Khi âm thanh nhỏ thì bấm nút này.' }
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}',
          answer: 'が',
          after: ' {熱|あつ}いですから、{気|き}を つけて ください。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Nước nóng lắm nên hãy cẩn thận.' }
        },
        {
          before: '{信|しん}{号|ごう}',
          answer: 'が',
          after: ' {赤|あか}に なりました。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Đèn giao thông đã chuyển sang đỏ. (赤: màu đỏ, danh từ của 赤い)' }
        },
        {
          before: '{道|みち}',
          answer: 'が',
          after: ' {暗|くら}いですから、{気|き}を つけて ください。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Đường tối nên hãy cẩn thận.' }
        }
      ],
      highlights: ['が'],
      title: { vi: 'Nói điều mình cảm nhận (N が 〜)' },
      explanation: {
        vi: 'Ở bài 14, が dùng khi kể lại đúng điều mình thấy hay nghe được ({雨|あめ}が {降|ふ}って います). Câu tính từ cũng vậy: khi chỉ nói lại điều mình đang thấy, đang nghe, đang chạm vào, chủ ngữ dùng が ({音|おと}が {小|ちい}さいです: tiếng nhỏ).'
      },

      examples: [
        {
          ja: 'お{湯|ゆ}が {熱|あつ}いですから、{気|き}を つけて ください。',
          meaning: { vi: 'Nước nóng lắm đấy, cẩn thận nhé.' }
        },
        {
          ja: '{信|しん}{号|ごう}が {赤|あか}に なりました。',
          meaning: { vi: 'Đèn giao thông đã chuyển sang đỏ. (赤: màu đỏ, danh từ của 赤い)' }
        }
      ]
    },
    {
      pattern: 'N を V (movement)',
      flashcardSentences: [
        { ja: 'この {橋|はし}を {渡|わた}ります。', meaning: { vi: 'Tôi đi qua cây cầu này.' } },
        {
          ja: '{二|ふた}つ{目|め}の {交|こう}{差|さ}{点|てん}を {右|みぎ}へ {曲|ま}がります。',
          meaning: { vi: 'Tôi rẽ phải ở ngã tư thứ hai.' }
        }
      ],
      clozes: [
        {
          before: 'この {道|みち}',
          answer: 'を',
          after: ' {歩|ある}いて {交|こう}{差|さ}{点|てん}まで {行|い}きます。',
          distractors: ['に', 'で', 'へ'],
          meaning: { vi: 'Tôi đi bộ theo con đường này đến ngã tư.' }
        },
        {
          before: '{橋|はし}',
          answer: 'を',
          after: ' {渡|わた}って {駐|ちゅう}{車|しゃ}{場|じょう}へ {行|い}きました。',
          distractors: ['に', 'で', 'へ'],
          meaning: { vi: 'Tôi đã qua cầu rồi đi đến bãi đỗ xe.' }
        },
        {
          before: '{次|つぎ}の {角|かど}',
          answer: 'を',
          after: ' {左|ひだり}へ {曲|ま}がって ください。',
          distractors: ['に', 'で', 'が'],
          meaning: { vi: 'Hãy rẽ trái ở góc đường tiếp theo.' }
        }
      ],
      highlights: ['を'],
      title: { vi: 'Di chuyển qua nơi chốn (N を V)' },
      explanation: {
        vi: '{散|さん}{歩|ぽ}します, {歩|ある}きます, {渡|わた}ります, {曲|ま}がります dùng を cho nơi mình đi qua ({公|こう}{園|えん}を {散|さん}{歩|ぽ}します, {交|こう}{差|さ}{点|てん}を {右|みぎ}へ {曲|ま}がります). を ở đây không phải là "cái bị tác động" như trong ご{飯|はん}を {食|た}べます. Nơi mình ở yên một chỗ để làm gì thì vẫn dùng で ({公|こう}{園|えん}で {遊|あそ}びます).'
      },

      examples: [
        {
          ja: 'この {道|みち}を {歩|ある}いて {交|こう}{差|さ}{点|てん}まで {行|い}きます。',
          meaning: { vi: 'Tôi đi bộ theo con đường này đến ngã tư.' }
        },
        {
          ja: '{橋|はし}を {渡|わた}って {駐|ちゅう}{車|しゃ}{場|じょう}へ {行|い}きました。',
          meaning: { vi: 'Chúng tôi qua cầu rồi đến bãi đỗ xe.' }
        },
        {
          ja: '{次|つぎ}の {角|かど}を {左|ひだり}へ {曲|ま}がって ください。',
          meaning: { vi: 'Hãy rẽ trái ở góc đường tiếp theo.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson23-moving',
      title: { vi: 'Chuyển nhà' },
      titleJa: '{引|ひ}っ{越|こ}し',
      lines: [
        {
          ja: '{来|らい}{月|げつ} {引|ひ}っ{越|こ}しします。{新|あたら}しい アパートは {駅|えき}の {近|ちか}くです。',
          meaning: { vi: 'Tháng sau tôi chuyển nhà. Căn hộ mới ở gần ga.' }
        },
        {
          ja: 'アパートの {前|まえ}の {道|みち}を {渡|わた}ると、{大|おお}きい {公|こう}{園|えん}が あります。',
          meaning: { vi: 'Sang bên kia con đường trước căn hộ là có một công viên lớn.' }
        },
        {
          ja: '{引|ひ}っ{越|こ}しする とき、{市|し}{役|やく}{所|しょ}で {住|じゅう}{所|しょ}を {変|か}えなければ なりません。',
          meaning: { vi: 'Khi chuyển nhà, tôi phải đổi địa chỉ ở tòa thị chính.' }
        },
        {
          ja: '{新|あたら}しい {町|まち}に {友|とも}{達|だち}が いませんから、{少|すこ}し {寂|さび}しいです。でも、{暇|ひま}な とき、{公|こう}{園|えん}を {散|さん}{歩|ぽ}したいです。',
          meaning: {
            vi: 'Ở thành phố mới tôi không có bạn bè nên hơi buồn. Nhưng lúc rảnh, tôi muốn đi dạo trong công viên.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người viết chuyển nhà khi nào?' },
          ja: 'いつ {引|ひ}っ{越|こ}ししますか。',
          choices: [
            { id: 'a', label: { vi: 'Tháng sau' }, ja: '{来|らい}{月|げつ}' },
            { id: 'b', label: { vi: 'Tuần này' }, ja: '{今|こん}{週|しゅう}' },
            { id: 'c', label: { vi: 'Dịp Tết' }, ja: 'お{正|しょう}{月|がつ}' },
            { id: 'd', label: { vi: 'Năm sau' }, ja: '{来|らい}{年|ねん}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Người viết đổi gì ở tòa thị chính?' },
          ja: '{市|し}{役|やく}{所|しょ}で {何|なに}を {変|か}えますか。',
          choices: [
            { id: 'a', label: { vi: 'Địa chỉ' }, ja: '{住|じゅう}{所|しょ}' },
            { id: 'b', label: { vi: 'Cỡ giày' }, ja: '{靴|くつ}の サイズ' },
            { id: 'c', label: { vi: 'Tiền' }, ja: 'お{金|かね}' },
            { id: 'd', label: { vi: 'Điện thoại' }, ja: '{電|でん}{話|わ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Sang bên kia con đường trước căn hộ thì có gì?' },
          ja: 'アパートの {前|まえ}の {道|みち}を {渡|わた}ると、{何|なに}が ありますか。',
          choices: [
            { id: 'a', label: { vi: 'Công viên' }, ja: '{公|こう}{園|えん}' },
            {
              id: 'b',
              label: { vi: 'Tòa thị chính' },
              ja: '{市|し}{役|やく}{所|しょ}'
            },
            { id: 'c', label: { vi: 'Cây cầu' }, ja: '{橋|はし}' },
            {
              id: 'd',
              label: { vi: 'Cửa hàng điện máy' },
              ja: '{電|でん}{気|き}{屋|や}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson23-walk',
      title: { vi: 'Đường đến công ty' },
      titleJa: '{会|かい}{社|しゃ}へ {行|い}く {道|みち}',
      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{朝|あさ} {歩|ある}いて {会|かい}{社|しゃ}へ {行|い}きます。',
          meaning: { vi: 'Sáng nào tôi cũng đi bộ đến công ty.' }
        },
        {
          ja: 'うちから まっすぐ {歩|ある}くと、{橋|はし}が あります。',
          meaning: { vi: 'Từ nhà tôi cứ đi bộ thẳng là đến một cây cầu.' }
        },
        {
          ja: '{橋|はし}を {渡|わた}って、{二|ふた}つ{目|め}の {角|かど}を {左|ひだり}へ {曲|ま}がると、{大|おお}きい {建|たて}{物|もの}が あります。そこが {市|し}{役|やく}{所|しょ}です。',
          meaning: {
            vi: 'Qua cầu rồi rẽ trái ở góc đường thứ hai là có một tòa nhà lớn. Đó là tòa thị chính.'
          }
        },
        {
          ja: '{会|かい}{社|しゃ}は {市|し}{役|やく}{所|しょ}の {隣|となり}です。',
          meaning: { vi: 'Công ty tôi ở cạnh tòa thị chính.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người viết đi làm bằng cách nào?' },
          ja: '{会|かい}{社|しゃ}まで どうやって {行|い}きますか。',
          choices: [
            { id: 'a', label: { vi: 'Đi bộ' }, ja: '{歩|ある}いて {行|い}きます' },
            {
              id: 'b',
              label: { vi: 'Đi tàu điện' },
              ja: '{電|でん}{車|しゃ}で {行|い}きます'
            },
            { id: 'c', label: { vi: 'Đi ô tô' }, ja: '{車|くるま}で {行|い}きます' },
            { id: 'd', label: { vi: 'Đi xe buýt' }, ja: 'バスで {行|い}きます' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Bên cạnh tòa thị chính có gì?' },
          ja: '{市|し}{役|やく}{所|しょ}の {隣|となり}に {何|なに}が ありますか。',
          choices: [
            { id: 'a', label: { vi: 'Công ty' }, ja: '{会|かい}{社|しゃ}' },
            { id: 'b', label: { vi: 'Cây cầu' }, ja: '{橋|はし}' },
            {
              id: 'c',
              label: { vi: 'Bãi đỗ xe' },
              ja: '{駐|ちゅう}{車|しゃ}{場|じょう}'
            },
            {
              id: 'd',
              label: { vi: 'Cửa hàng điện máy' },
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
      title: { vi: 'Giao thông và biển báo' },
      includeInQuiz: false,
      intro: { vi: 'Từ hữu ích khi đi đường và đọc biển báo.' },
      items: [
        {
          word: '{通|とお}り',
          partOfSpeech: 'noun',
          meaning: { vi: 'đại lộ, phố' }
        },
        {
          word: '{交|こう}{差|さ}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'giao nhau' }
        },
        {
          word: '{位|い}{置|ち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'vị trí' }
        },
        {
          word: '{止|と}まれ',
          partOfSpeech: 'verb',
          meaning: { vi: 'Dừng lại (biển báo)' }
        },
        {
          word: '{進|しん}{入|にゅう}{禁|きん}{止|し}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'Cấm vào' }
        },
        {
          word: '{一|いっ}{方|ぽう}{通|つう}{行|こう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Đường một chiều' }
        },
        {
          word: '{駐|ちゅう}{車|しゃ}{禁|きん}{止|し}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'Cấm đỗ xe' }
        },
        {
          word: 'スピード',
          partOfSpeech: 'noun',
          meaning: { vi: 'speed - tốc độ' }
        },
        {
          word: '{歩|ほ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'vỉa hè, đường cho người đi bộ' }
        },
        {
          word: '{車|しゃ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'lòng đường, đường cho xe ô tô' }
        },
        {
          word: '{高|こう}{速|そく}{道|どう}{路|ろ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'đường cao tốc' }
        },
        {
          word: '{横|おう}{断|だん}{歩|ほ}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'vạch sang đường cho người đi bộ' }
        },
        {
          word: '{歩|ほ}{道|どう}{橋|きょう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cầu vượt cho người đi bộ' }
        },
        {
          word: '{坂|さか}',
          partOfSpeech: 'noun',
          meaning: { vi: 'con dốc' }
        },
        {
          word: '{踏|ふみ}{切|きり}',
          partOfSpeech: 'noun',
          meaning: { vi: 'chắn tàu, chỗ đường ray cắt ngang đường' }
        },
        {
          word: 'ガソリンスタンド',
          partOfSpeech: 'noun',
          meaning: { vi: 'gasoline stand - trạm xăng, cây xăng' }
        },
        {
          word: '{右|う}{折|せつ}{禁|きん}{止|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Cấm rẽ phải (biển báo)' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{聖|しょう}{徳|とく}{太|たい}{子|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Thái tử Shotoku (574-622)' }
        },
        {
          word: '{法|ほう}{隆|りゅう}{寺|じ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'chùa Horyuji ở Nara, do Thái tử Shotoku xây đầu thế kỷ 7' }
        }
      ]
    }
  ]
};
