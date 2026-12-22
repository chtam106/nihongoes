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
      word: '{聞|き}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to ask, to inquire (先生に～: ask a teacher)',
        vi: 'hỏi (先生に～: hỏi thầy/cô)'
      }
    },
    {
      word: '{回|まわ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to turn (a knob, dial)', vi: 'vặn, quay (núm, nút)' }
    },
    {
      word: '{引|ひ}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to pull',
        vi: 'kéo (hành động kéo)'
      }
    },
    {
      word: '{変|か}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to change, to alter', vi: 'thay đổi, đổi' }
    },
    {
      word: '{触|さわ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to touch', vi: 'chạm, sờ' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to come out (お釣りが～: change comes out)',
        vi: 'ra (お釣りが～: tiền thối ra)'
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
      meaning: { en: 'to be careful', vi: 'cẩn thận, chú ý' }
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
      meaning: { en: 'shop, store (suffix)', vi: 'cửa hàng (hậu tố)' }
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
      meaning: { en: 'breakdown, malfunction', vi: 'hỏng, sự cố' }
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
      meaning: { en: 'ordinal suffix (1st, 2nd...)', vi: 'hậu tố thứ tự (thứ nhất, thứ hai...)' }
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
      meaning: { en: 'many times', vi: 'nhiều lần' }
    },
    {
      word: '{正|しょう}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'New Year (January)', vi: 'Tết, năm mới (tháng Giêng)' }
    },
    {
      word: '{建|たて}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'building', vi: 'tòa nhà, công trình' }
    },
    {
      word: '{外|がい}{国|こく}{人|じん}{登|とう}{録|ろく}{証|しょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'alien registration card', vi: 'thẻ đăng ký người nước ngoài' }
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
            en: 'Excuse me. This machine does not work. Is it broken?',
            vi: 'Xin lỗi. Cái máy này không chạy. Có bị hỏng không?'
          }
        },
        {
          speakerId: 'clerk',
          ja: 'つまみを {右|みぎ}に {回|まわ}して ください。{音|おと}が {出|で}ると {動|うご}きますよ。',
          meaning: {
            en: 'Please turn the knob to the right. When a sound comes out, it will work.',
            vi: 'Xin vặn núm sang phải. Khi có tiếng thì máy sẽ chạy.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'あ、{動|うご}きました。ありがとう ございます。',
          meaning: { en: 'Oh, it works now. Thank you.', vi: 'À, chạy rồi. Cảm ơn anh.' }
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
          ja: 'すみません。{市|し}{役|やく}{所|しょ}まで {道|みち}を {教|おし}えて ください。',
          meaning: {
            en: 'Excuse me. Please tell me the way to city hall.',
            vi: 'Xin lỗi. Xin chỉ đường đến ủy ban thành phố.'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'この {道|みち}を まっすぐ {歩|ある}いて、2つ{目|め}の {信|しん}{号|ごう}を {右|みぎ}に {曲|ま}がって ください。',
          meaning: {
            en: 'Walk straight on this road, then turn right at the second traffic light.',
            vi: 'Đi thẳng trên đường này, rẽ phải ở đèn tín hiệu thứ hai.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{交|こう}{差|さ}{点|てん}を {渡|わた}る とき {気|き}を つけます。ありがとう ございました。',
          meaning: {
            en: 'I will be careful when crossing the intersection. Thank you very much.',
            vi: 'Tôi sẽ cẩn thận khi qua ngã tư. Cảm ơn nhiều.'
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
            vi: 'Khi về nước, tôi mua quà mang về. (lúc sắp đi, chưa về đến)'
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
            vi: 'Hồi còn là sinh viên, ngày nào tôi cũng đi đến thư viện.'
          }
        }
      ],

      clozes: [
        {
          before: '{機|き}{械|かい}を ',
          answer: '{触|さわ}る',
          after: ' とき {気|き}を つけて ください。',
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
            en: 'I bought a bag before going to Japan. (bought before leaving, at home)',
            vi: 'Trước khi đi Nhật, tôi đã mua cặp. (mua trước khi đi, ở nước mình)'
          }
        }
      ],
      highlights: ['とき'],
      title: { en: 'When something happens (〜とき)', vi: 'Khi nào (〜とき)' },
      explanation: {
        en: 'A とき、B: B happens at the time of A. Before とき, use the same form as when describing a noun:\n- Verbs: plain form ({行|い}く とき, {行|い}かない とき, {行|い}った とき).\n- い-adjectives: unchanged ({若|わか}い とき).\n- な-adjectives: keep な ({暇|ひま}な とき).\n- Nouns: add の ({子|こ}どもの とき).\nThe tense before とき does not follow the end of the sentence. With the dictionary form, B happens before A; with the た-form, B happens after A is done.',
        vi: 'A とき、B: B xảy ra vào lúc A. Trước とき dùng dạng bổ nghĩa danh từ:\n- Động từ: thể thường ({行|い}く とき, {行|い}かない とき, {行|い}った とき).\n- Tính từ い: giữ nguyên ({若|わか}い とき).\n- Tính từ な: giữ な ({暇|ひま}な とき).\n- Danh từ: thêm の ({子|こ}どもの とき).\nThì trước とき không theo thì cuối câu. Động từ thể nguyên dạng thì B xảy ra trước A, động từ thể た thì B xảy ra sau khi A đã xong.'
      },

      examples: [
        {
          ja: '{機|き}{械|かい}を {触|さわ}る とき {気|き}を つけて ください。',
          meaning: {
            en: 'Please be careful when touching the machine.',
            vi: 'Khi chạm máy hãy cẩn thận.'
          }
        },
        {
          ja: '{橋|はし}を {渡|わた}る とき {信|しん}{号|ごう}を {見|み}て ください。',
          meaning: {
            en: 'When crossing the bridge, please watch the signal.',
            vi: 'Khi qua cầu hãy nhìn đèn tín hiệu.'
          }
        },
        {
          ja: '{子|こ}どもの とき、よく {川|かわ}で {遊|あそ}びました。',
          meaning: {
            en: 'When I was a child, I often played by the river.',
            vi: 'Hồi nhỏ tôi hay chơi ở bờ sông.'
          }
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
            en: 'I bought a bag on my way to Japan (before arriving).',
            vi: 'Trên đường sang Nhật, tôi đã mua một cái túi.'
          }
        },
        {
          ja: '{日|に}{本|ほん}へ {行|い}った とき、かばんを {買|か}いました。',
          meaning: {
            en: 'When I went to Japan, I bought a bag there.',
            vi: 'Khi đã sang đến Nhật, tôi mua một cái túi ở đó.'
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
          after: ' {機|き}{械|かい}が {動|うご}きます。',
          distractors: ['が', 'から', 'に'],
          meaning: {
            en: 'If you turn this knob, the machine starts.',
            vi: 'Hễ vặn cái núm này là máy chạy.'
          }
        },
        {
          before: '{春|はる}に なる',
          answer: 'と',
          after: ' {暖|あたた}かく なります。',
          distractors: ['が', 'から', 'に'],
          meaning: { en: 'When spring comes, it gets warm.', vi: 'Cứ đến mùa xuân là trời ấm lên.' }
        },
        {
          before: 'お{金|かね}を ',
          answer: '{入|い}れる',
          after: 'と お{釣|つ}りが {出|で}ます。',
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
        en: 'Dictionary form + と expresses a natural, automatic result. It is not a personal choice but what always happens.',
        vi: 'Thể nguyên dạng + と: hễ A thì B. B là kết quả tất yếu, luôn xảy ra, không phải ý muốn của người nói.'
      },
      examples: [
        {
          ja: 'この つまみを {回|まわ}す と {機|き}{械|かい}が {動|うご}きます。',
          meaning: {
            en: 'When you turn this knob, the machine moves.',
            vi: 'Vặn núm này thì máy chạy.'
          }
        },
        {
          ja: '{春|はる}になる と {暖|あたた}かく なります。',
          meaning: {
            en: 'When spring comes, it gets warm.',
            vi: 'Đến mùa xuân thì ấm lên.'
          }
        },
        {
          ja: 'お{金|かね}を {入|い}れる と お{釣|つ}りが {出|で}ます。',
          meaning: {
            en: 'When you put in money, change comes out.',
            vi: 'Bỏ tiền vào thì tiền thối ra.'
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
          meaning: { en: 'The traffic light turned red.', vi: 'Đèn giao thông đã chuyển sang đỏ.' }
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
      title: { en: 'Subject with が (N が 〜)', vi: 'Chủ ngữ với が (N が 〜)' },
      explanation: {
        en: 'In Lesson 14, が marks the subject when you report just what you see or hear ({雨|あめ}が {降|ふ}って います). Adjective sentences work the same way: when you state plainly what you sense at that moment, the subject takes が ({音|おと}が {小|ちい}さいです).',
        vi: 'Ở bài 14, が dùng khi kể lại đúng điều mình thấy hay nghe được ({雨|あめ}が {降|ふ}って います). Câu tính từ cũng vậy: khi nói khách quan điều mình cảm nhận lúc đó, chủ ngữ dùng が ({音|おと}が {小|ちい}さいです).'
      },

      examples: [
        {
          ja: 'お{湯|ゆ}が {熱|あつ}いですから、{気|き}を つけて ください。',
          meaning: {
            en: 'The water is hot, so please be careful.',
            vi: 'Nước nóng đấy, cẩn thận nhé.'
          }
        },
        {
          ja: '{信|しん}{号|ごう}が {赤|あか}に なりました。',
          meaning: { en: 'The traffic light turned red.', vi: 'Đèn tín hiệu chuyển đỏ.' }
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
          after: ' {渡|わた}って {駐|ちゅう}{車|しゃ}{場|じょう}に {行|い}きました。',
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
        en: 'Movement verbs such as {散|さん}{歩|ぽ}します, {歩|ある}きます, {渡|わた}ります and {曲|ま}がります take を for the place passed through ({公|こう}{園|えん}を {散|さん}{歩|ぽ}します, {交|こう}{差|さ}{点|てん}を {右|みぎ}へ {曲|ま}がります).',
        vi: 'Động từ chuyển động như {散|さん}{歩|ぽ}します, {歩|ある}きます, {渡|わた}ります, {曲|ま}がります dùng を để chỉ nơi đi qua ({公|こう}{園|えん}を {散|さん}{歩|ぽ}します, {交|こう}{差|さ}{点|てん}を {右|みぎ}へ {曲|ま}がります).'
      },

      examples: [
        {
          ja: 'この {道|みち}を {歩|ある}いて {交|こう}{差|さ}{点|てん}まで {行|い}きます。',
          meaning: {
            en: 'Walk along this road to the intersection.',
            vi: 'Đi bộ trên đường này đến ngã tư.'
          }
        },
        {
          ja: '{橋|はし}を {渡|わた}って {駐|ちゅう}{車|しゃ}{場|じょう}に {行|い}きました。',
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
          ja: '{来|らい}{月|げつ} {引|ひ}っ{越|こ}しを します。{新|あたら}しい アパートは {駅|えき}の {近|ちか}くです。',
          meaning: {
            en: 'I will move next month. The new apartment is near the station.',
            vi: 'Tháng sau tôi chuyển nhà. Căn hộ mới gần ga.'
          }
        },
        {
          ja: '{引|ひ}っ{越|こ}しの とき {外|がい}{国|こく}{人|じん}{登|とう}{録|ろく}{証|しょう}の {住|じゅう}{所|しょ}を {変|か}えなければ なりません。',
          meaning: {
            en: 'When moving, I must change the address on my alien registration card.',
            vi: 'Khi chuyển nhà phải đổi địa chỉ trên thẻ đăng ký người nước ngoài.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When will the speaker move?', vi: 'Người nói chuyển nhà khi nào?' },
          ja: 'いつ {引|ひ}っ{越|こ}しを しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Next month', vi: 'Tháng sau' },
              ja: '{来|らい}{月|げつ}'
            },
            {
              id: 'b',
              label: { en: 'This week', vi: 'Tuần này' },
              ja: '{今|こん}{週|しゅう}'
            },
            {
              id: 'c',
              label: { en: 'During New Year', vi: 'Dịp Tết' },
              ja: 'お{正|しょう}{月|がつ}'
            },
            { id: 'd', label: { en: 'Yesterday', vi: 'Hôm qua' }, ja: 'きのう' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What must be changed when moving?',
            vi: 'Phải đổi gì khi chuyển nhà?'
          },
          ja: '{引|ひ}っ{越|こ}しの とき、{何|なに}を {変|か}えなければ なりませんか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Address on registration card', vi: 'Địa chỉ trên thẻ đăng ký' },
              ja: '{登|とう}{録|ろく}{証|しょう}の {住|じゅう}{所|しょ}'
            },
            {
              id: 'b',
              label: { en: 'Shoe size', vi: 'Cỡ giày' },
              ja: '{靴|くつ}の サイズ'
            },
            {
              id: 'c',
              label: { en: 'Traffic light', vi: 'Đèn tín hiệu' },
              ja: '{信|しん}{号|ごう}'
            },
            {
              id: 'd',
              label: { en: 'Machine knob', vi: 'Núm máy' },
              ja: '{機|き}{械|かい}の つまみ'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson23-walk',
      title: { en: 'Walking to the city office', vi: 'Đi bộ đến ủy ban thành phố' },
      titleJa: '{市|し}{役|やく}{所|しょ}まで {歩|ある}く',

      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{日|にち} {道|みち}を {歩|ある}いて {会|かい}{社|しゃ}へ {行|い}きます。',
          meaning: {
            en: 'I walk along the road to the office every day.',
            vi: 'Mỗi ngày tôi đi bộ trên đường đến công ty.'
          }
        },
        {
          ja: '{角|かど}を {曲|ま}がると、{大|おお}きな {建|たて}{物|もの}が あります。そこが {市|し}{役|やく}{所|しょ}です。',
          meaning: {
            en: 'When you turn the corner, there is a big building. That is city hall.',
            vi: 'Rẽ ở góc phố là có một tòa nhà lớn. Đó là tòa thị chính.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How does the speaker go to work?', vi: 'Người nói đi làm thế nào?' },
          ja: 'どう {会|かい}{社|しゃ}へ {行|い}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Walk along the road', vi: 'Đi bộ trên đường' },
              ja: '{道|みち}を {歩|ある}いて'
            },
            {
              id: 'b',
              label: { en: 'By train only', vi: 'Chỉ bằng tàu' },
              ja: '{電|でん}{車|しゃ}だけ'
            },
            {
              id: 'c',
              label: { en: 'By car', vi: 'Bằng ô tô' },
              ja: '{車|くるま}で'
            },
            {
              id: 'd',
              label: { en: 'Not mentioned', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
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
          ja: '{角|かど}を {曲|ま}がると {何|なに}が ありますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A large building (city hall)', vi: 'Tòa nhà lớn (ủy ban thành phố)' },
              ja: '{大|おお}きい {建|たて}{物|もの}。{市|し}{役|やく}{所|しょ}です'
            },
            {
              id: 'b',
              label: { en: 'A bridge', vi: 'Cầu' },
              ja: '{橋|はし}'
            },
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
        },
        {
          word: '{元|げん}{気|き}{茶|ちゃ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Genki tea (a made-up tea)', vi: 'trà Genki (tên một loại trà giả định)' }
        },
        {
          word: '{本|ほん}{田|だ}{駅|えき}',
          partOfSpeech: 'noun',
          meaning: { en: 'Honda Station (a made-up station)', vi: 'ga Honda (tên ga giả định)' }
        },
        {
          word: '{図|と}{書|しょ}{館|かん}{前|まえ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Toshokan-mae (a made-up bus stop)',
            vi: 'Toshokan-mae (tên trạm xe buýt giả định)'
          }
        }
      ]
    }
  ]
};
