import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 23 (とき, と natural result, movement verbs). */
export const n5Lesson23: Lesson<Bilingual> = {
  id: 'lesson-23',
  number: 23,
  title: {
    vi: 'Bấm nút này là cửa mở',
    en: 'Press this button and the door opens'
  },
  focus: {
    vi: 'Nói việc gì xảy ra khi nào với 〜とき, hễ làm gì thì ra kết quả gì với と, nói điều mình thấy, nghe với が, và nói đi qua một nơi với を.',
    en: 'Say when something happens with 〜とき and what always follows from an action with と, describe what you see and hear with が, and say what place you go through with を.'
  },
  vocab: [
    {
      word: '{聞|き}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hỏi (先生に〜: hỏi thầy/cô), cùng từ với 聞きます "nghe"',
        en: 'to ask (先生に〜: ask a teacher), the same word as 聞きます "to listen"'
      }
    },
    {
      word: '{回|まわ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vặn, xoay (núm vặn)',
        en: 'to turn, to twist (a knob)'
      }
    },
    {
      word: '{引|ひ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'kéo (cửa, dây, ngăn kéo, ...)',
        en: 'to pull (a door, a cord, a drawer, ...)'
      }
    },
    {
      word: '{変|か}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổi, thay đổi (địa chỉ, giờ hẹn, ...)',
        en: 'to change (an address, an appointment time, ...)'
      }
    },
    {
      word: '{触|さわ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chạm, sờ (機械に〜: chạm vào máy)',
        en: 'to touch (機械に〜: touch a machine)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ra (お釣りが〜: tiền thừa ra từ máy)',
        en: 'to come out (お釣りが〜: change comes out of a machine)'
      }
    },
    {
      word: '{歩|ある}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi bộ (道を〜: đi trên đường)',
        en: 'to walk (道を〜: walk along a road)'
      }
    },
    {
      word: '{渡|わた}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'băng qua (橋を〜: qua cầu)',
        en: 'to cross (橋を〜: cross a bridge)'
      }
    },
    {
      word: '{曲|ま}がります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'rẽ, quẹo (右へ〜: rẽ phải)',
        en: 'to turn, to make a turn (右へ〜: turn right)'
      }
    },
    {
      word: '{引|ひ}っ{越|こ}しします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chuyển nhà',
        en: 'to move (to a new home)'
      }
    },
    {
      word: '{電|でん}{気|き}{屋|や}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cửa hàng điện máy',
        en: 'electronics store'
      }
    },
    {
      word: 'サイズ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'size - cỡ, kích cỡ',
        en: 'size'
      }
    },
    {
      word: '{音|おと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'âm thanh, tiếng',
        en: 'sound'
      }
    },
    {
      word: '{機|き}{械|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'máy móc',
        en: 'machine'
      }
    },
    {
      word: 'つまみ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'núm vặn, nút quay',
        en: 'knob, dial'
      }
    },
    {
      word: '{故|こ}{障|しょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự hỏng hóc, trục trặc (máy móc)',
        en: 'breakdown, malfunction (of a machine)'
      }
    },
    {
      word: '{故|こ}{障|しょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị hỏng, trục trặc (máy móc)',
        en: 'to break down, to malfunction (of a machine)'
      }
    },
    {
      word: '{道|みち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đường, lối đi',
        en: 'road, way'
      }
    },
    {
      word: '{交|こう}{差|さ}{点|てん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngã tư, giao lộ',
        en: 'intersection'
      }
    },
    {
      word: '{信|しん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đèn tín hiệu, đèn giao thông',
        en: 'traffic light, signal'
      }
    },
    {
      word: '{角|かど}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'góc (đường)',
        en: 'corner (of a street)'
      }
    },
    {
      word: '{橋|はし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cây cầu',
        en: 'bridge'
      }
    },
    {
      word: '{駐|ちゅう}{車|しゃ}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bãi đỗ xe',
        en: 'parking lot'
      }
    },
    {
      word: '〜{目|め}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'thứ ... (chỉ thứ tự, 二つ目: cái thứ hai)',
        en: 'number ~, the ~th (order; 二つ目: the second one)'
      }
    },
    {
      word: '{寂|さび}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'buồn, cô đơn',
        en: 'sad, lonely'
      }
    },
    {
      word: 'お{湯|ゆ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nước nóng',
        en: 'hot water'
      }
    },
    {
      word: '{何|なん}{回|かい}も',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nhiều lần (何回も 行きました: đã đi nhiều lần)',
        en: 'many times (何回も 行きました: went many times)'
      }
    },
    {
      word: '{建|たて}{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tòa nhà, công trình xây dựng (nói chung)',
        en: 'building (in general)'
      }
    },
    {
      word: '{外|がい}{国|こく}{人|じん}{登|とう}{録|ろく}{証|しょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thẻ đăng ký người nước ngoài (loại thẻ cũ, nay là thẻ cư trú)',
        en: 'alien registration card (the old card, now replaced by the residence card)'
      }
    }
  ],
  phrases: [],
  conversation: [
    {
      id: 'conv-lesson23-appliance',
      title: {
        vi: 'Ở cửa hàng điện máy',
        en: 'At the electronics store'
      },
      summary: {
        vi: 'Anh Miller hỏi nhân viên cửa hàng cách dùng một cái máy.',
        en: 'Mr. Miller asks a store clerk how to use a machine.'
      },
      speakers: [
        {
          id: 'clerk',
          name: '店員',
          gender: 'female'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません。この{機|き}{械|かい}が{動|うご}きません。{故|こ}{障|しょう}ですか？',
          meaning: {
            vi: 'Xin lỗi chị, cái máy này không chạy. Nó bị hỏng ạ?',
            en: "Excuse me. This machine isn't working. Is it broken?"
          }
        },
        {
          speakerId: 'clerk',
          ja: 'いいえ、{故|こ}{障|しょう}じゃありません。このボタンを{押|お}すと、{動|うご}きます。',
          meaning: {
            vi: 'Dạ không, máy không hỏng đâu. Bấm nút này là máy chạy.',
            en: "No, it isn't broken. When you press this button, it starts."
          }
        },
        {
          speakerId: 'miller',
          ja: 'あ、{動|うご}きました。でも、{音|おと}が{小|ちい}さいですね。',
          meaning: {
            vi: 'À, chạy rồi. Nhưng tiếng nhỏ nhỉ.',
            en: "Oh, it's working. But the sound is low, isn't it?"
          }
        },
        {
          speakerId: 'clerk',
          ja: 'このつまみを{右|みぎ}へ{回|まわ}すと、{大|おお}きくなりますよ。',
          meaning: {
            vi: 'Vặn núm này sang phải là tiếng to lên đấy ạ.',
            en: 'If you turn this knob to the right, it gets louder.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。ありがとうございます。',
          meaning: {
            vi: 'Tôi hiểu rồi. Cảm ơn chị.',
            en: 'I see. Thank you.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson23-directions',
      title: {
        vi: 'Hỏi đường',
        en: 'Asking for directions'
      },
      summary: {
        vi: 'Anh Miller hỏi một người đàn ông đường đến tòa thị chính.',
        en: 'Mr. Miller asks a man the way to city hall.'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'passerby',
          name: '男の人',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません。{市|し}{役|やく}{所|しょ}はどこですか？{道|みち}を{教|おし}えてください。',
          meaning: {
            vi: 'Xin lỗi, cho hỏi tòa thị chính ở đâu ạ? Anh chỉ đường giúp tôi với.',
            en: 'Excuse me. Where is city hall? Please tell me the way.'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'この{道|みち}をまっすぐ{行|い}って、{二|ふた}つ{目|め}の{信|しん}{号|ごう}を{右|みぎ}へ{曲|ま}がってください。',
          meaning: {
            vi: 'Anh đi thẳng đường này, đến đèn giao thông thứ hai thì rẽ phải.',
            en: 'Go straight along this road and turn right at the second traffic light.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{橋|はし}を{渡|わた}ると、{左|ひだり}に{大|おお}きい{建|たて}{物|もの}があります。それが{市|し}{役|やく}{所|しょ}です。',
          meaning: {
            vi: 'Qua cầu là thấy bên trái có một tòa nhà lớn. Đó là tòa thị chính.',
            en: 'When you cross the bridge, there is a big building on the left. That is city hall.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{二|ふた}つ{目|め}の{信|しん}{号|ごう}を{右|みぎ}ですね。どうもありがとうございました。',
          meaning: {
            vi: 'Rẽ phải ở đèn thứ hai, đúng không ạ? Cảm ơn anh rất nhiều.',
            en: 'Right at the second light, then. Thank you very much.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{車|くるま}が{多|おお}いですから、{道|みち}を{渡|わた}るとき、{気|き}をつけてください。',
          meaning: {
            vi: 'Đường nhiều xe nên lúc sang đường anh cẩn thận nhé.',
            en: 'There are a lot of cars, so please be careful when you cross the road.'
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
          ja: '{道|みち}がわからないとき、{地|ち}{図|ず}を{見|み}ます。',
          meaning: {
            vi: 'Khi không biết đường, tôi xem bản đồ.',
            en: "When I don't know the way, I look at a map."
          }
        },
        {
          ja: '{暇|ひま}なとき、{本|ほん}を{読|よ}みます。',
          meaning: {
            vi: 'Lúc rảnh, tôi đọc sách.',
            en: "When I'm free, I read books."
          }
        },
        {
          ja: '{家|うち}へ{帰|かえ}ったとき、「ただいま」と{言|い}います。',
          meaning: {
            vi: 'Khi về đến nhà, tôi nói "Tadaima".',
            en: 'When I get home, I say "Tadaima" (I\'m home).'
          }
        },
        {
          ja: '{国|くに}へ{帰|かえ}るとき、お{土産|みやげ}を{買|か}います。',
          meaning: {
            vi: 'Khi về nước, tôi mua quà mang về. (mua lúc chưa về đến nơi)',
            en: 'When I go back to my country, I buy souvenirs to take with me. (bought before getting there)'
          }
        },
        {
          ja: '{若|わか}いとき、よく{旅|りょ}{行|こう}しました。',
          meaning: {
            vi: 'Hồi còn trẻ, tôi hay đi du lịch.',
            en: 'When I was young, I often traveled.'
          }
        },
        {
          ja: '{学|がく}{生|せい}のとき、{毎|まい}{日|にち}、{図|と}{書|しょ}{館|かん}へ{行|い}きました。',
          meaning: {
            vi: 'Hồi còn là sinh viên, ngày nào tôi cũng đến thư viện.',
            en: 'When I was a student, I went to the library every day.'
          }
        }
      ],

      clozes: [
        {
          before: '{機|き}{械|かい}に',
          answer: '{触|さわ}る',
          after: 'とき、{気|き}をつけてください。',
          distractors: ['{触|さわ}ります', '{触|さわ}って', '{触|さわ}り'],
          meaning: {
            vi: 'Khi chạm vào máy, hãy cẩn thận.',
            en: 'Please be careful when you touch the machine.'
          }
        },
        {
          before: '{子|こ}ども',
          answer: 'の',
          after: 'とき、よく{川|かわ}で{遊|あそ}びました。',
          distractors: ['な', 'だ', 'が'],
          meaning: {
            vi: 'Hồi nhỏ, tôi hay ra sông chơi.',
            en: 'When I was a child, I often played at the river.'
          }
        },
        {
          before: '{日|に}{本|ほん}へ',
          answer: '{行|い}く',
          after: 'とき、かばんを{買|か}いました。',
          distractors: ['{行|い}った', '{行|い}きます', '{行|い}って'],
          meaning: {
            vi: 'Khi sắp đi Nhật, tôi đã mua một cái túi. (mua lúc chưa đến Nhật)',
            en: 'When I was going to Japan, I bought a bag. (bought before arriving in Japan)'
          }
        }
      ],
      title: {
        vi: 'Khi ~, lúc ~',
        en: 'When ~'
      },
      explanation: {
        vi: 'Dùng để nói một việc xảy ra vào lúc nào, giống "khi ...". A とき、B: khi A thì B.\nTrước とき dùng dạng giống như khi [đứng trước danh từ](n5-22: Plain form ＋ N):\n- Động từ: thể thường ({行|い}く とき, {行|い}かない とき, {行|い}った とき).\n- Tính từ い: giữ nguyên ({若|わか}い とき).\n- Tính từ な: giữ な ({暇|ひま}な とき).\n- Danh từ: thêm の ({子|こ}どもの とき).\nĐộng từ trước とき không đổi theo động từ cuối câu (vế B): B ở dạng quá khứ (〜ました) mà trước とき vẫn có thể là thể nguyên dạng. Chọn thể nào là tùy A đã xong chưa vào lúc B xảy ra:\n- Thể nguyên dạng: A chưa xong.\n- Thể た: A đã xong.\nVí dụ: {日|に}{本|ほん}へ {行|い}く とき、かばんを {買|か}いました (mua lúc chưa đến Nhật). {日|に}{本|ほん}へ {行|い}った とき、かばんを {買|か}いました (mua ở Nhật).\nTính từ và danh từ trước とき cũng không đổi theo vế B: kể chuyện đã qua vẫn dùng {若|わか}い とき, {子|こ}どもの とき.',
        en: 'Use this to say when something happens, like "when ...". A とき、B: when A, B.\nBefore とき, use the same forms as [before a noun](n5-22: Plain form ＋ N):\n- Verbs: plain form ({行|い}く とき, {行|い}かない とき, {行|い}った とき).\n- い-adjectives: no change ({若|わか}い とき).\n- な-adjectives: keep な ({暇|ひま}な とき).\n- Nouns: add の ({子|こ}どもの とき).\nThe verb before とき does not follow the verb at the end of the sentence (part B): B can be in the past (〜ました) while the verb before とき is still in the dictionary form. Which form you choose depends on whether A is finished when B happens:\n- Dictionary form: A is not finished yet.\n- た form: A is already finished.\nFor example: {日|に}{本|ほん}へ {行|い}く とき、かばんを {買|か}いました (bought before getting to Japan). {日|に}{本|ほん}へ {行|い}った とき、かばんを {買|か}いました (bought in Japan).\nAdjectives and nouns before とき do not follow part B either: even when talking about the past, you still say {若|わか}い とき and {子|こ}どもの とき, where English says "when I was young" or "when I was a child".'
      },

      examples: [
        {
          ja: '{機|き}{械|かい}に{触|さわ}るとき、{気|き}をつけてください。',
          meaning: {
            vi: 'Khi chạm vào máy, hãy cẩn thận.',
            en: 'Please be careful when you touch the machine.'
          }
        },
        {
          ja: '{道|みち}を{渡|わた}るとき、{信|しん}{号|ごう}を{見|み}てください。',
          meaning: {
            vi: 'Khi sang đường, hãy nhìn đèn giao thông.',
            en: 'When you cross the road, look at the traffic light.'
          }
        },
        {
          ja: '{子|こ}どものとき、よく{川|かわ}で{遊|あそ}びました。',
          meaning: {
            vi: 'Hồi nhỏ, tôi hay ra sông chơi.',
            en: 'When I was a child, I often played at the river.'
          }
        },
        {
          ja: '{暇|ひま}なとき、{音|おん}{楽|がく}を{聞|き}きます。',
          meaning: {
            vi: 'Lúc rảnh, tôi nghe nhạc.',
            en: "When I'm free, I listen to music."
          }
        },
        {
          ja: '{若|わか}いとき、よく{山|やま}に{登|のぼ}りました。',
          meaning: {
            vi: 'Hồi còn trẻ, tôi hay leo núi.',
            en: 'When I was young, I often climbed mountains.'
          }
        },
        {
          ja: '{日|に}{本|ほん}へ{行|い}くとき、かばんを{買|か}いました。',
          meaning: {
            vi: 'Khi sắp đi Nhật, tôi đã mua một cái túi. (mua lúc chưa đến Nhật)',
            en: 'When I was going to Japan, I bought a bag. (bought before arriving in Japan)'
          }
        },
        {
          ja: '{日|に}{本|ほん}へ{行|い}ったとき、かばんを{買|か}いました。',
          meaning: {
            vi: 'Khi sang đến Nhật, tôi đã mua một cái túi. (mua ở Nhật)',
            en: 'When I went to Japan, I bought a bag. (bought in Japan)'
          }
        },
        {
          ja: '{道|みち}がわからないとき、{私|わたし}に{聞|き}いてください。',
          meaning: {
            vi: 'Khi không biết đường thì cứ hỏi tôi nhé.',
            en: "When you don't know the way, please ask me."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi ai đó làm gì trong một lúc nào đó thì dùng 〜とき、どうしますか. Trả lời bằng việc mình làm.',
          en: 'To ask what someone does at a certain time, use 〜とき、どうしますか. Answer with what you do.'
        },
        examples: [
          {
            ja: '{寂|さび}しいとき、どうしますか？',
            meaning: {
              vi: 'Lúc cô đơn, bạn làm gì?',
              en: 'What do you do when you feel lonely?'
            },
            dialogueGroup: 'qa-23-1-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{家|か}{族|ぞく}に{電|でん}{話|わ}をかけます。',
            meaning: {
              vi: 'Tôi gọi điện cho gia đình.',
              en: 'I call my family.'
            },
            dialogueGroup: 'qa-23-1-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V (dictionary form) ＋ と',
      flashcardSentences: [
        {
          ja: '{右|みぎ}へ{曲|ま}がると、{駅|えき}があります。',
          meaning: {
            vi: 'Rẽ phải là thấy nhà ga.',
            en: "If you turn right, you'll see the station."
          }
        }
      ],
      clozes: [
        {
          before: 'このつまみを{回|まわ}す',
          answer: 'と',
          after: '、{機|き}{械|かい}が{動|うご}きます。',
          distractors: ['が', 'を', 'に'],
          meaning: {
            vi: 'Vặn núm này là máy chạy.',
            en: 'When you turn this knob, the machine starts.'
          }
        },
        {
          before: 'このボタンを',
          answer: '{押|お}さない',
          after: 'と、{機|き}{械|かい}が{動|うご}きません。',
          distractors: ['{押|お}す', '{押|お}しない', '{押|お}さなくて'],
          meaning: {
            vi: 'Không bấm nút này thì máy không chạy.',
            en: "If you don't press this button, the machine doesn't run."
          }
        },
        {
          before: 'このボタンを',
          answer: '{押|お}す',
          after: 'と、お{釣|つ}りが{出|で}ます。',
          distractors: ['{押|お}します', '{押|お}して', '{押|お}した'],
          meaning: {
            vi: 'Bấm nút này thì tiền thừa sẽ ra.',
            en: 'When you press this button, your change comes out.'
          }
        }
      ],
      title: {
        vi: 'Kết quả tất yếu',
        en: 'An inevitable result'
      },
      explanation: {
        vi: 'A と、B: hễ A thì B. B là kết quả lần nào cũng xảy ra khi có A, như chuyện máy móc, đường đi, thời tiết, mùa. Vì vậy B không phải là ý định, lời rủ hay lời nhờ (không dùng 〜たいです, 〜ましょう, 〜て ください).\nA là động từ thể nguyên dạng, hoặc thể ない: この ボタンを {押|お}さないと、{動|うご}きません (không bấm nút này thì máy không chạy).\nKhác với mẫu này, [〜ないと](n5-21: V-ないと) đứng cuối câu, không có vế sau, là "phải ...".',
        en: 'A と、B: whenever A, B. B is a result that happens every time A happens, as with machines, directions, weather and seasons. So B is not a plan, an invitation or a request (no 〜たいです, 〜ましょう or 〜て ください).\nA is a verb in the dictionary form or the ない form: この ボタンを {押|お}さないと、{動|うご}きません (if you don\'t press this button, the machine doesn\'t run).\nUnlike this pattern, [〜ないと](n5-21: V-ないと) comes at the end of the sentence with nothing after it, and means "must ...".'
      },
      examples: [
        {
          ja: 'このつまみを{回|まわ}すと、{機|き}{械|かい}が{動|うご}きます。',
          meaning: {
            vi: 'Vặn núm này là máy chạy.',
            en: 'When you turn this knob, the machine starts.'
          }
        },
        {
          ja: '{春|はる}になると、{暖|あたた}かくなります。',
          meaning: {
            vi: 'Cứ đến mùa xuân là trời ấm lên.',
            en: 'When spring comes, it gets warm.'
          }
        },
        {
          ja: 'このボタンを{押|お}すと、お{釣|つ}りが{出|で}ます。',
          meaning: {
            vi: 'Bấm nút này thì tiền thừa sẽ ra.',
            en: 'When you press this button, your change comes out.'
          }
        },
        {
          ja: '{右|みぎ}へ{曲|ま}がると、{駅|えき}があります。',
          meaning: {
            vi: 'Rẽ phải là thấy nhà ga.',
            en: "If you turn right, you'll see the station."
          }
        }
      ]
    },
    {
      pattern: 'N が Adj／V',
      flashcardSentences: [
        {
          ja: '{音|おと}が{小|ちい}さいとき、このボタンを{押|お}します。',
          meaning: {
            vi: 'Khi tiếng nhỏ thì bấm nút này.',
            en: 'When the sound is low, you press this button.'
          }
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}',
          answer: 'が',
          after: '{熱|あつ}いですから、{気|き}をつけてください。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Nước nóng lắm đấy, cẩn thận nhé.',
            en: 'The water is hot, so please be careful.'
          }
        },
        {
          before: '{信|しん}{号|ごう}',
          answer: 'が',
          after: '{赤|あか}になりました。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Đèn giao thông đã chuyển sang đỏ. (赤: màu đỏ, danh từ của 赤い)',
            en: 'The traffic light turned red. (赤: the color red, the noun for 赤い)'
          }
        },
        {
          before: '{道|みち}',
          answer: 'が',
          after: '{暗|くら}いですから、{気|き}をつけてください。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Đường tối đấy, cẩn thận nhé.',
            en: 'The road is dark, so please be careful.'
          }
        }
      ],
      title: {
        vi: 'Điều mình cảm nhận',
        en: 'What you notice'
      },
      explanation: {
        vi: 'Bạn đã học [が](n5-14: N が V) dùng cho điều mình vừa nhận ra (N が V, và cả {荷|に}{物|もつ}が {重|おも}いですね). Bài này dùng cùng cách đó cho điều mình cảm thấy qua tai, tay, mắt: tiếng to hay nhỏ, nước nóng hay lạnh, màu vừa đổi. Thứ mình cảm thấy đi với が. Ví dụ: テレビの {音|おと}が {小|ちい}さいですね (tiếng tivi nhỏ nhỉ).\nLưu ý: cũng như khi học [N が V](n5-14: N が V), khi nói tiếp về một thứ đang được nhắc đến thì dùng は. テレビの {音|おと}は {小|ちい}さいです là đang nói về tiếng tivi, không phải báo điều vừa nhận thấy.',
        en: "You have learned that [が](n5-14: N が V) is used for something you have just noticed (N が V, and also {荷|に}{物|もつ}が {重|おも}いですね). This lesson uses it in the same way for what you sense with your ears, hands or eyes: whether a sound is loud or soft, whether water is hot or cold, a color that has just changed. The thing you sense takes が. For example: テレビの {音|おと}が {小|ちい}さいですね (the TV is quiet, isn't it?).\nNote: as with [N が V](n5-14: N が V), when you go on talking about something already being discussed, use は. テレビの {音|おと}は {小|ちい}さいです talks about the sound of the TV. It does not report something you have just noticed."
      },

      examples: [
        {
          ja: 'テレビの{音|おと}が{小|ちい}さいですね。',
          meaning: {
            vi: 'Tiếng tivi nhỏ nhỉ.',
            en: "The sound on the TV is low, isn't it?"
          }
        },
        {
          ja: 'お{湯|ゆ}が{熱|あつ}いですから、{気|き}をつけてください。',
          meaning: {
            vi: 'Nước nóng lắm đấy, cẩn thận nhé.',
            en: 'The water is hot, so please be careful.'
          }
        },
        {
          ja: '{信|しん}{号|ごう}が{赤|あか}になりました。',
          meaning: {
            vi: 'Đèn giao thông đã chuyển sang đỏ. (赤: màu đỏ, danh từ của 赤い)',
            en: 'The traffic light turned red. (赤: the color red, the noun for 赤い)'
          }
        }
      ]
    },
    {
      pattern: 'N を V (movement)',
      flashcardSentences: [
        {
          ja: 'この{橋|はし}を{渡|わた}ります。',
          meaning: {
            vi: 'Tôi đi qua cây cầu này.',
            en: 'I cross this bridge.'
          }
        },
        {
          ja: '{二|ふた}つ{目|め}の{交|こう}{差|さ}{点|てん}を{右|みぎ}へ{曲|ま}がります。',
          meaning: {
            vi: 'Tôi rẽ phải ở ngã tư thứ hai.',
            en: 'I turn right at the second intersection.'
          }
        }
      ],
      clozes: [
        {
          before: 'この{道|みち}',
          answer: 'を',
          after: '{歩|ある}いて{交|こう}{差|さ}{点|てん}まで{行|い}きます。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            vi: 'Tôi đi bộ theo con đường này đến ngã tư.',
            en: 'I walk along this road to the intersection.'
          }
        },
        {
          before: '{橋|はし}',
          answer: 'を',
          after: '{渡|わた}って、{駐|ちゅう}{車|しゃ}{場|じょう}へ{行|い}きました。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            vi: 'Tôi đã qua cầu rồi đến bãi đỗ xe.',
            en: 'I crossed the bridge and went to the parking lot.'
          }
        },
        {
          before: '{次|つぎ}の{角|かど}',
          answer: 'を',
          after: '{左|ひだり}へ{曲|ま}がってください。',
          distractors: ['に', 'へ', 'が'],
          meaning: {
            vi: 'Hãy rẽ trái ở góc đường tiếp theo.',
            en: 'Please turn left at the next corner.'
          }
        }
      ],
      title: {
        vi: 'Nơi đi qua',
        en: 'Place you move through'
      },
      explanation: {
        vi: 'Dùng để nói nơi mình đi qua khi đi dạo, đi bộ, băng qua hay rẽ. Nơi đó đi với を. Hay gặp với {散|さん}{歩|ぽ}します, {歩|ある}きます, {渡|わた}ります, {曲|ま}がります. Tiếng Việt không có một chữ cố định ứng với を này.\nLưu ý:\n- を này không phải "cái bị tác động" như trong ごはんを {食|た}べます.\n- Nơi mình làm một việc, không phải đi qua, thì vẫn dùng [で](n5-6: N で V) ({公|こう}{園|えん}で {遊|あそ}びます).',
        en: 'Use this for the place you go through when you take a walk, walk, cross a road or turn a corner. That place takes を. It is common with {散|さん}{歩|ぽ}します, {歩|ある}きます, {渡|わた}ります and {曲|ま}がります. English uses different words here ("along", "through", "across"), not one fixed word.\nNote:\n- This を does not mark the thing you act on, as it does in ごはんを {食|た}べます.\n- For a place where you do something, rather than pass through, still use [で](n5-6: N で V) ({公|こう}{園|えん}で {遊|あそ}びます).'
      },

      examples: [
        {
          ja: 'この{道|みち}を{歩|ある}いて{交|こう}{差|さ}{点|てん}まで{行|い}きます。',
          meaning: {
            vi: 'Tôi đi bộ theo con đường này đến ngã tư.',
            en: 'I walk along this road to the intersection.'
          }
        },
        {
          ja: '{橋|はし}を{渡|わた}って、{駐|ちゅう}{車|しゃ}{場|じょう}へ{行|い}きました。',
          meaning: {
            vi: 'Tôi đã qua cầu rồi đến bãi đỗ xe.',
            en: 'I crossed the bridge and went to the parking lot.'
          }
        },
        {
          ja: '{次|つぎ}の{角|かど}を{左|ひだり}へ{曲|ま}がってください。',
          meaning: {
            vi: 'Hãy rẽ trái ở góc đường tiếp theo.',
            en: 'Please turn left at the next corner.'
          }
        }
      ]
    }
  ]
};
