import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 14 (て形, 〜てください, 〜ています, 〜ましょうか). */
export const n5Lesson14: Lesson = {
  id: 'lesson-14',
  number: 14,
  title: {
    en: 'Please turn right here',
    vi: 'Hãy rẽ phải ở đây'
  },
  focus: {
    en: 'Make polite requests with 〜てください, describe ongoing actions with 〜ています, and offer help with 〜ましょうか.',
    vi: 'Yêu cầu lịch sự với 〜てください, nói hành động đang diễn ra với 〜ています, và đề nghị giúp với 〜ましょうか.'
  },
  vocab: [
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to turn on (light, air conditioner)', vi: 'bật (đèn, điều hòa)' }
    },
    {
      word: '{消|け}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to turn off (light, air conditioner)', vi: 'tắt (đèn, điều hòa)' }
    },
    {
      word: '{開|あ}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to open (door, window)', vi: 'mở (cửa, cửa sổ)' }
    },
    {
      word: '{閉|し}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to close (door, window)', vi: 'đóng (cửa, cửa sổ)' }
    },
    {
      word: '{急|いそ}ぎます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to hurry', vi: 'vội, gấp' }
    },
    {
      word: '{待|ま}ちます',
      partOfSpeech: 'verb',
      meaning: { en: 'to wait', vi: 'đợi, chờ' }
    },
    {
      word: '{持|も}ちます',
      partOfSpeech: 'verb',
      meaning: { en: 'to hold, to carry', vi: 'mang, cầm' }
    },
    {
      word: '{取|と}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to pass, to hand (salt, an object)', vi: 'lấy, chuyển (muối, đồ vật)' }
    },
    {
      word: '{手|て}{伝|つだ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to help (with a task)', vi: 'giúp (làm việc gì)' }
    },
    {
      word: '{呼|よ}びます',
      partOfSpeech: 'verb',
      meaning: { en: 'to call (a taxi, someone)', vi: 'gọi (taxi, ai đó)' }
    },
    {
      word: '{話|はな}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to speak, to talk', vi: 'nói, nói chuyện' }
    },
    {
      word: '{使|つか}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to use', vi: 'dùng, sử dụng' }
    },
    {
      word: '{止|と}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to stop, to park (a car)', vi: 'dừng, đỗ (xe)' }
    },
    {
      word: '{見|み}せます',
      partOfSpeech: 'verb',
      meaning: { en: 'to show', vi: 'cho xem, trình' }
    },
    {
      word: '{教|おし}えます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to tell, to teach (住所を～: tell an address)',
        vi: 'nói, cho biết (住所を～: nói địa chỉ)'
      }
    },
    {
      word: '{座|すわ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to sit down', vi: 'ngồi' }
    },
    {
      word: '{立|た}ちます',
      partOfSpeech: 'verb',
      meaning: { en: 'to stand up', vi: 'đứng' }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to enter (喫茶店に～: enter a cafe)',
        vi: 'vào (喫茶店に～: vào quán giải khát)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to leave, to exit (喫茶店を～: leave a cafe)',
        vi: 'ra, ra khỏi (喫茶店を～: ra khỏi quán giải khát)'
      }
    },
    {
      word: '{降|ふ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to fall (rain, snow) (雨が～: rain)', vi: 'rơi (mưa, tuyết) (雨が～: mưa)' }
    },
    {
      word: 'コピーします',
      partOfSpeech: 'verb',
      meaning: { en: 'to copy, to photocopy', vi: 'copy, phô-tô' }
    },
    {
      word: '{電|でん}{気|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'electricity, electric light', vi: 'điện, đèn điện' }
    },
    {
      word: 'エアコン',
      partOfSpeech: 'noun',
      meaning: { en: 'air conditioner', vi: 'air conditioner - máy điều hòa (nhiệt độ)' }
    },
    {
      word: 'パスポート',
      partOfSpeech: 'noun',
      meaning: { en: 'passport', vi: 'passport - hộ chiếu' }
    },
    {
      word: '{名|な}{前|まえ}',
      partOfSpeech: 'noun',
      meaning: { en: 'name', vi: 'tên' }
    },
    {
      word: '{住|じゅう}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'address', vi: 'địa chỉ' }
    },
    {
      word: '{地|ち}{図|ず}',
      partOfSpeech: 'noun',
      meaning: { en: 'map', vi: 'bản đồ' }
    },
    {
      word: '{塩|しお}',
      partOfSpeech: 'noun',
      meaning: { en: 'salt', vi: 'muối' }
    },
    {
      word: '{砂|さ}{糖|とう}',
      partOfSpeech: 'noun',
      meaning: { en: 'sugar', vi: 'đường (gia vị)' }
    },
    {
      word: '{問|もん}{題|だい}',
      partOfSpeech: 'noun',
      meaning: { en: 'question, problem', vi: 'câu hỏi, vấn đề' }
    },
    {
      word: '{答|こた}え',
      partOfSpeech: 'noun',
      meaning: { en: 'answer', vi: 'câu trả lời' }
    },
    {
      word: '{読|よ}み{方|かた}',
      partOfSpeech: 'noun',
      meaning: { en: 'way of reading, how to read', vi: 'cách đọc' }
    },
    {
      word: '～{方|かた}',
      partOfSpeech: 'suffix',
      meaning: { en: 'way of ~, how to ~', vi: 'cách ~' }
    },
    {
      word: 'まっすぐ',
      partOfSpeech: 'adverb',
      meaning: { en: 'straight', vi: 'thẳng' }
    },
    {
      word: 'ゆっくり',
      partOfSpeech: 'adverb',
      meaning: { en: 'slowly, leisurely', vi: 'chậm, thong thả' }
    },
    {
      word: 'すぐ',
      partOfSpeech: 'adverb',
      meaning: { en: 'immediately, soon', vi: 'ngay, lập tức' }
    },
    {
      word: 'また',
      partOfSpeech: 'adverb',
      meaning: { en: 'again', vi: 'lại, lần nữa' }
    },
    {
      word: 'あとで',
      partOfSpeech: 'adverb',
      meaning: { en: 'later', vi: 'sau, lát nữa' }
    },
    {
      word: 'もう {少|すこ}し',
      partOfSpeech: 'adverb',
      meaning: { en: 'a little more', vi: 'thêm một chút nữa' }
    },
    {
      word: 'もう ～',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'another ~, ~ more (e.g. one more, once more)',
        vi: 'thêm ~ nữa (ví dụ: thêm một cái nữa, thêm một lần nữa)'
      }
    }
  ],
  phrases: [
    {
      word: 'さあ',
      partOfSpeech: 'interjection',
      meaning: { en: 'Come on, well then (encouraging)', vi: 'Thôi, nào (thúc giục, khuyến khích)' }
    },
    {
      word: 'あれ？',
      partOfSpeech: 'interjection',
      meaning: {
        en: 'Huh? (surprise at something unexpected)',
        vi: 'Ô? (ngạc nhiên khi thấy điều lạ)'
      }
    },
    {
      word: '{信|しん}{号|ごう}を {右|みぎ}へ {曲|ま}がってください。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Please turn right at the traffic light.',
        vi: 'Anh/Chị hãy rẽ phải ở đèn tín hiệu.'
      }
    },
    {
      word: 'これで お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        en: "I'll pay with this, please. (handing over money)",
        vi: 'Tôi trả bằng tiền này nhé. (khi đưa tiền thanh toán)'
      }
    },
    {
      word: 'お{釣|つ}り',
      partOfSpeech: 'noun',
      meaning: { en: 'change (money returned)', vi: 'tiền thừa, tiền thối lại' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson14-taxi',
      title: { en: 'Taxi to Midoricho', vi: 'Taxi đến Midoricho' },
      speakers: [
        { id: 'karina', name: 'カリナ', gender: 'female' },
        { id: 'driver', name: '運転手', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'karina',
          ja: 'すみません。みどり{町|ちょう}まで {連|つ}れて {行|い}って ください。',
          meaning: {
            en: 'Excuse me. Please take me to Midoricho.',
            vi: 'Xin lỗi. Làm ơn đưa tôi đến Midoricho.'
          }
        },
        {
          speakerId: 'driver',
          ja: 'はい、わかりました。',
          meaning: { en: 'Yes, understood.', vi: 'Vâng, tôi hiểu rồi.' }
        },
        {
          speakerId: 'karina',
          ja: 'すみませんが、あの {信|しん}{号|ごう}を {右|みぎ}へ {曲|ま}がって ください。',
          meaning: {
            en: 'Excuse me, please turn right at that traffic light.',
            vi: 'Xin lỗi, anh hãy rẽ phải ở đèn tín hiệu kia.'
          }
        },
        {
          speakerId: 'driver',
          ja: '{右|みぎ}ですね。',
          meaning: { en: 'Right, correct?', vi: 'Rẽ phải nhỉ?' }
        },
        {
          speakerId: 'driver',
          ja: 'まっすぐ {行|い}きますね。',
          meaning: { en: 'I will go straight, correct?', vi: 'Đi thẳng nhỉ?' }
        },
        {
          speakerId: 'karina',
          ja: 'はい、まっすぐ {行|い}って ください。',
          meaning: { en: 'Yes, please keep going straight.', vi: 'Vâng, anh cứ đi thẳng.' }
        },
        {
          speakerId: 'karina',
          ja: 'あの {花|はな}{屋|や}の {前|まえ}で {止|と}めて ください。',
          meaning: {
            en: 'Please stop in front of that flower shop.',
            vi: 'Anh dừng trước tiệm hoa kia.'
          }
        },
        {
          speakerId: 'driver',
          ja: 'はい。1,800{円|えん}です。',
          meaning: { en: 'Certainly. That is 1,800 yen.', vi: 'Vâng. Hết 1.800 yen.' }
        },
        {
          speakerId: 'karina',
          ja: 'はい、これで お{願|ねが}いします。',
          meaning: {
            en: "Here you are. I'll pay with this.",
            vi: 'Vâng, tôi trả bằng tiền này nhé.'
          }
        },
        {
          speakerId: 'driver',
          ja: 'お{釣|つ}りは 3,200{円|えん}です。ありがとう ございました。',
          meaning: {
            en: 'Your change is 3,200 yen. Thank you very much.',
            vi: 'Tiền thối 3.200 yen. Cảm ơn anh/chị.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson14-office',
      title: { en: 'On the phone', vi: 'Đang gọi điện' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'colleague', name: '同僚', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'colleague',
          ja: '{佐|さ}{藤|とう}さんは {今|いま} どこですか。',
          meaning: { en: 'Where is Ms. Sato now?', vi: 'Chị Sato bây giờ ở đâu?' }
        },
        {
          speakerId: 'sato',
          ja: '{今|いま} {会|かい}{議|ぎ}{室|しつ}で {松|まつ}{本|もと}さんと {話|はな}して います。',
          meaning: {
            en: 'She is talking with Mr. Matsumoto in the meeting room now.',
            vi: 'Chị ấy đang nói chuyện với anh Matsumoto ở phòng họp.'
          }
        },
        {
          speakerId: 'colleague',
          ja: 'そうですか。じゃ、あとで また {来|き}ます。',
          meaning: {
            en: 'I see. Then I will come again later.',
            vi: 'Vậy à. Thế tôi quay lại sau.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson14-help',
      title: { en: 'At the station', vi: 'Ở nhà ga' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{荷|に}{物|もつ}が {重|おも}いです。{持|も}ちましょうか。',
          meaning: {
            en: 'The luggage is heavy. Shall I carry it for you?',
            vi: 'Hành lý nặng quá. Tôi mang giúp anh nhé?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'すみません。お{願|ねが}いします。',
          meaning: { en: 'Thank you. Please do.', vi: 'Cảm ơn. Nhờ anh.' }
        },
        {
          speakerId: 'lin',
          ja: 'タクシーで {帰|かえ}りますか。',
          meaning: { en: 'Will you go home by taxi?', vi: 'Anh về bằng taxi à?' }
        },
        {
          speakerId: 'ken',
          ja: 'はい。{駅|えき}まで {迎|むか}えに {来|き}て もらいます。',
          meaning: {
            en: 'Yes. Someone will come to pick me up at the station.',
            vi: 'Vâng. Có người đến đón tôi ở ga.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-て ください',
      flashcardSentences: [
        {
          ja: 'ここに {名|な}{前|まえ}を {書|か}いて ください。',
          meaning: { en: 'Please write your name here.', vi: 'Vui lòng viết tên vào đây.' }
        }
      ],
      clozes: [
        {
          before: 'ちょっと ',
          answer: '{待|ま}って',
          after: ' ください。',
          distractors: ['{待|ま}ちて', '{待|ま}いて', '{待|ま}んで'],
          meaning: { en: 'Please wait a moment.', vi: 'Xin đợi một chút.' }
        },
        {
          before: 'ボールペンで {名|な}{前|まえ}を ',
          answer: '{書|か}いて',
          after: ' ください。',
          distractors: ['{書|か}きて', '{書|か}って', '{書|か}んで'],
          meaning: {
            en: 'Please write your name with a ballpoint pen.',
            vi: 'Hãy viết tên bằng bút bi.'
          }
        },
        {
          before: 'すみませんが、この {漢|かん}{字|じ}の {読|よ}み{方|かた}を ',
          answer: '{教|おし}えて',
          after: ' ください。',
          distractors: ['{教|おし}えって', '{教|おし}えいて', '{教|おし}えんで'],
          meaning: {
            en: 'Excuse me, please tell me how to read this kanji.',
            vi: 'Xin lỗi, hãy cho tôi biết cách đọc chữ Hán này.'
          }
        }
      ],
      highlights: ['て', 'ください'],
      title: { en: 'Please do (〜てください)', vi: 'Hãy ~ (〜てください)' },
      explanation: {
        en: 'Put the verb in the て form, then add ください to make a polite request or instruction.',
        vi: 'Chia động từ sang thể て rồi thêm ください để nhờ hoặc chỉ dẫn lịch sự.'
      },
      link: {
        href: `${routes.practice.verbs.te}#guide`,
        label: {
          en: 'How to change the ます form to the て form',
          vi: 'Xem cách đổi từ thể ます sang thể て'
        }
      },
      examples: [
        {
          ja: 'ちょっと {待|ま}って ください。',
          meaning: { en: 'Please wait a moment.', vi: 'Anh/Chị vui lòng đợi một chút.' }
        },
        {
          ja: 'ボールペンで {名|な}{前|まえ}を {書|か}いて ください。',
          meaning: {
            en: 'Please write your name with a ballpoint pen.',
            vi: 'Anh/Chị hãy viết tên bằng bút bi.'
          }
        },
        {
          ja: 'すみませんが、この {漢|かん}{字|じ}の {読|よ}み{方|かた}を {教|おし}えて ください。',
          meaning: {
            en: 'Excuse me, please tell me how to read this kanji.',
            vi: 'Xin lỗi, hãy chỉ cho tôi cách đọc chữ Hán này.'
          }
        }
      ]
    },
    {
      pattern: 'V-て います',
      flashcardSentences: [
        {
          ja: '{子|こ}{供|ども}たちは {公|こう}{園|えん}で {遊|あそ}んで います。',
          meaning: {
            en: 'The children are playing in the park.',
            vi: 'Bọn trẻ đang chơi ở công viên.'
          }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは {今|いま} {電|でん}{話|わ}を かけて ',
          answer: 'います',
          after: '。',
          distractors: ['ください', 'あります', 'いません'],
          meaning: { en: 'Mr. Miller is on the phone now.', vi: 'Anh Miller đang gọi điện thoại.' }
        },
        {
          before: '{今|いま} {雨|あめ}が ',
          answer: '{降|ふ}って',
          after: ' いますか。',
          distractors: ['{降|ふ}りて', '{降|ふ}いて', '{降|ふ}んで'],
          meaning: { en: 'Is it raining now?', vi: 'Bây giờ trời có đang mưa không?' }
        },
        {
          before: '「{今|いま} {何|なに}を して いますか。」「{本|ほん}を ',
          answer: '{読|よ}んで',
          after: ' います。」',
          distractors: ['{読|よ}みて', '{読|よ}って', '{読|よ}いて'],
          meaning: {
            en: 'What are you doing now? - I am reading a book.',
            vi: 'Bạn đang làm gì vậy? - Tôi đang đọc sách.'
          }
        }
      ],
      highlights: ['て', 'います', 'いません'],
      title: { en: 'Action in progress (〜ています)', vi: 'Đang ~ (〜ています)' },
      explanation: {
        en: 'V-て います shows an action happening now. Negative: 〜ていません. Also used for ongoing natural states ({雨|あめ}が{降|ふ}っています).',
        vi: 'V-て います diễn tả hành động đang xảy ra. Phủ định: 〜ていません. Cũng dùng cho trạng thái tự nhiên đang kéo dài ({雨|あめ}が{降|ふ}っています).'
      },

      examples: [
        {
          ja: 'ミラーさんは {今|いま} {電|でん}{話|わ}を かけて います。',
          meaning: { en: 'Mr. Miller is on the phone now.', vi: 'Anh Miller đang gọi điện thoại.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{今|いま} {雨|あめ}が {降|ふ}っていますか。',
            meaning: { en: 'Is it raining now?', vi: 'Bây giờ trời có mưa không?' },

            dialogueGroup: 'qa-14-2-1'
          },
          {
            ja: 'はい、{降|ふ}っています。',
            meaning: { en: 'Yes, it is raining.', vi: 'Có, trời đang mưa.' },

            dialogueGroup: 'qa-14-2-1'
          }
        ]
      }
    },
    {
      pattern: 'V-ましょうか',
      flashcardSentences: [
        {
          ja: '{窓|まど}を {開|あ}けましょうか。',
          meaning: { en: 'Shall I open the window?', vi: 'Tôi mở cửa sổ nhé?' }
        },
        {
          ja: 'ええ、お{願|ねが}いします。',
          meaning: {
            en: 'Yes, please. (answer to "Shall I open the window?")',
            vi: 'Vâng, nhờ bạn. (trả lời câu "Tôi mở cửa sổ nhé?")'
          }
        },
        {
          ja: 'いいえ、けっこうです。',
          meaning: {
            en: 'No, thank you. (answer to "Shall I open the window?")',
            vi: 'Không, không cần đâu ạ. (trả lời câu "Tôi mở cửa sổ nhé?")'
          }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで {迎|むか}えに {行|い}き',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ましょう', 'ませんか', 'ます'],
          meaning: {
            en: 'Shall I come to the station to pick you up? (an offer)',
            vi: 'Để tôi ra ga đón bạn nhé? (đề nghị giúp)'
          }
        },
        {
          before: '{荷|に}{物|もつ}を {持|も}ち',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ましょう', 'ませんか', 'ました'],
          meaning: {
            en: 'Shall I carry your luggage? (an offer)',
            vi: 'Để tôi mang hành lý giúp bạn nhé? (đề nghị giúp)'
          }
        },
        {
          before: 'エアコンを {付|つ}け',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ましょう', 'ませんか', 'ます'],
          meaning: {
            en: 'Shall I turn on the air conditioner? (an offer)',
            vi: 'Để tôi bật điều hòa nhé? (đề nghị giúp)'
          }
        }
      ],
      highlights: ['ましょうか'],
      title: { en: 'Shall I...? (〜ましょうか)', vi: 'Tôi ~ nhé? (〜ましょうか)' },
      explanation: {
        en: 'Use the ます-stem + ましょうか to offer to do something for the listener.',
        vi: 'Dùng gốc ます + ましょうか để đề nghị làm gì đó giúp người nghe.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'To accept, say お{願|ねが}いします. To decline politely, say いいえ、けっこうです.',
          vi: 'Nhận lời thì nói お{願|ねが}いします, từ chối lịch sự thì nói いいえ、けっこうです.'
        },

        examples: [
          {
            ja: '{駅|えき}まで {迎|むか}えに {行|い}きましょうか。',
            meaning: {
              en: 'Shall I go to pick you up at the station?',
              vi: 'Tôi đến ga đón anh/chị nhé?'
            },

            dialogueGroup: 'qa-14-3-1'
          },
          {
            ja: 'ありがとうございます。お{願|ねが}いします。',
            meaning: { en: 'Thank you. Yes, please.', vi: 'Cảm ơn anh/chị. Nhờ anh/chị vậy.' },

            dialogueGroup: 'qa-14-3-1'
          },
          {
            ja: '{荷|に}{物|もつ}を {持|も}ちましょうか。',
            meaning: {
              en: 'Shall I carry your luggage?',
              vi: 'Tôi mang hành lý giúp anh/chị nhé?'
            },

            dialogueGroup: 'qa-14-3-2'
          },
          {
            ja: 'いいえ、{結|けっ}{構|こう}です。タクシーで {帰|かえ}ります。',
            meaning: {
              en: 'No thank you. I will go home by taxi.',
              vi: 'Không, tôi tự mang được. Tôi về bằng taxi.'
            },

            dialogueGroup: 'qa-14-3-2'
          }
        ]
      }
    },
    {
      pattern: 'N が V',
      flashcardSentences: [
        {
          ja: 'あ、バスが {来|き}ました。',
          meaning: { en: 'Oh, the bus is here.', vi: 'À, xe buýt đến rồi.' }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}',
          answer: 'が',
          after: ' {降|ふ}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'It is raining.', vi: 'Trời đang mưa.' }
        },
        {
          before: '{雪|ゆき}',
          answer: 'が',
          after: ' {降|ふ}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'It is snowing.', vi: 'Tuyết đang rơi.' }
        },
        {
          before: 'あれ？ ミラーさん',
          answer: 'が',
          after: ' いませんね。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: "Huh? Mr. Miller isn't here.", vi: 'Ơ? Anh Miller không có ở đây nhỉ.' }
        }
      ],
      highlights: ['が'],
      title: { en: 'Natural phenomena (N が V)', vi: 'Hiện tượng tự nhiên (N が V)' },
      explanation: {
        en: 'Use が (not は) with natural phenomena or objective facts. Also for noticing someone is absent.',
        vi: 'Dùng が (không phải は) với hiện tượng tự nhiên hoặc sự việc khách quan. Cũng dùng khi nhận ra ai đó vắng mặt.'
      },
      examples: [
        {
          ja: '{雨|あめ}が {降|ふ}っています。',
          meaning: { en: 'It is raining.', vi: 'Trời đang mưa.' }
        },
        {
          ja: 'ミラーさんが いませんね。',
          meaning: { en: 'Mr. Miller is not here, is he?', vi: 'Anh Miller không có ở đây nhỉ!' }
        }
      ]
    },
    {
      pattern: 'すみませんが',
      flashcardSentences: [
        {
          ja: 'すみませんが、ペンを {貸|か}して ください。',
          meaning: {
            en: 'Excuse me, could you lend me a pen?',
            vi: 'Xin lỗi, làm ơn cho tôi mượn cây bút.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'すみませんが',
          after: '、{塩|しお}を {取|と}って ください。',
          distractors: ['すみませんでした', '{失|しつ}{礼|れい}します', 'ありがとうございます'],
          meaning: {
            en: 'Excuse me, could you pass the salt?',
            vi: 'Xin lỗi, lấy giúp tôi lọ muối.'
          }
        },
        {
          before: '',
          answer: '{失|しつ}{礼|れい}ですが',
          after: '、お{名|な}{前|まえ}は？',
          distractors: [
            '{失|しつ}{礼|れい}します',
            '{失|しつ}{礼|れい}しました',
            'すみませんでした'
          ],
          meaning: {
            en: 'Excuse me, may I ask your name? (asking politely about something personal)',
            vi: 'Xin lỗi, anh/chị tên là gì ạ? (hỏi thông tin riêng một cách lịch sự)'
          }
        },
        {
          before: 'すみません',
          answer: 'が',
          after: '、もう {少|すこ}し ゆっくり {話|はな}して ください。',
          distractors: ['から', 'と', 'ね'],
          meaning: {
            en: 'Excuse me, could you speak a little more slowly?',
            vi: 'Xin lỗi, anh/chị nói chậm hơn một chút được không?'
          }
        }
      ],
      highlights: ['すみませんが'],
      title: { en: 'Polite opener (すみませんが)', vi: 'Mở đầu lịch sự (すみませんが)' },
      explanation: {
        en: 'Start a request with すみませんが or {失|しつ}{礼|れい}ですが to soften the approach. It does not mean "but" here - it simply opens the sentence politely.',
        vi: 'Bắt đầu yêu cầu bằng すみませんが hoặc {失|しつ}{礼|れい}ですが để mở lời nhẹ nhàng. Ở đây không mang nghĩa "nhưng" - chỉ mở đầu câu lịch sự.'
      },

      examples: [
        {
          ja: 'すみませんが、{塩|しお}を {取|と}って ください。',
          meaning: {
            en: 'Excuse me, please pass the salt.',
            vi: 'Xin lỗi, anh/chị lấy giúp tôi muối.'
          }
        },
        {
          ja: '{失|しつ}{礼|れい}ですが、お{名|な}{前|まえ}は？',
          meaning: { en: 'Excuse me, may I ask your name?', vi: 'Xin lỗi, anh/chị tên gì ạ?' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson14-rain',
      title: { en: 'Before the meeting', vi: 'Trước cuộc họp' },
      titleJa: '{会|かい}{議|ぎ}の {前|まえ}',

      lines: [
        {
          ja: '{今|け}{朝|さ} {雨|あめ}が {降|ふ}っていました。',
          meaning: { en: 'It was raining this morning.', vi: 'Sáng nay trời đang mưa.' }
        },
        {
          ja: '{今|いま}は もう {降|ふ}っていません。',
          meaning: { en: 'It is not raining anymore now.', vi: 'Bây giờ thì không mưa nữa.' }
        },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}で {資|し}{料|りょう}を コピーして います。',
          meaning: {
            en: 'They are photocopying materials in the meeting room.',
            vi: 'Mọi người đang phô-tô tài liệu ở phòng họp.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Was it raining this morning?', vi: 'Sáng nay có mưa không?' },
          ja: '{今|け}{朝|さ} {雨|あめ}が {降|ふ}っていましたか。',

          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Có' }, ja: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, ja: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            },
            {
              id: 'd',
              label: { en: 'It will rain', vi: 'Sẽ mưa' },
              ja: 'これから {降|ふ}ります'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Is it raining now?', vi: 'Bây giờ có mưa không?' },
          ja: '{今|いま} {雨|あめ}が {降|ふ}っていますか。',

          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, ja: 'いいえ' },
            { id: 'b', label: { en: 'Yes', vi: 'Có' }, ja: 'はい' },
            {
              id: 'c',
              label: { en: 'A little', vi: 'Một chút' },
              ja: '{少|すこ}しです'
            },
            {
              id: 'd',
              label: { en: 'Snowing', vi: 'Có tuyết' },
              ja: '{雪|ゆき}です'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What are they doing in the meeting room?',
            vi: 'Ở phòng họp họ đang làm gì?'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}で {何|なに}を していますか。',

          choices: [
            { id: 'a', label: { en: 'Photocopying', vi: 'Phô-tô' }, ja: 'コピーしています' },
            {
              id: 'b',
              label: { en: 'Eating lunch', vi: 'Ăn trưa' },
              ja: '{昼|ひる}ごはんを {食|た}べています'
            },
            {
              id: 'c',
              label: { en: 'Swimming', vi: 'Bơi' },
              ja: '{泳|およ}いで います'
            },
            {
              id: 'd',
              label: { en: 'Sleeping', vi: 'Ngủ' },
              ja: '{寝|ね}ています'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson14-map',
      title: { en: 'Finding an address', vi: 'Tìm địa chỉ' },
      titleJa: '{住|じゅう}{所|しょ}を {探|さが}す',

      lines: [
        {
          ja: 'すみませんが、{地|ち}{図|ず}を {見|み}せて ください。',
          meaning: { en: 'Excuse me, please show me the map.', vi: 'Xin lỗi, cho tôi xem bản đồ.' }
        },
        {
          ja: 'この {住|じゅう}{所|しょ}は どこですか。',
          meaning: { en: 'Where is this address?', vi: 'Địa chỉ này ở đâu?' }
        },
        {
          ja: 'まっすぐ {行|い}って、2{番|ばん}{目|め}の {信|しん}{号|ごう}を {左|ひだり}へ {曲|ま}がって ください。',
          meaning: {
            en: 'Go straight, then turn left at the second traffic light.',
            vi: 'Đi thẳng, rồi rẽ trái ở đèn tín hiệu thứ hai.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does the person ask to see?', vi: 'Người đó nhờ xem gì?' },
          ja: '{何|なに}を {見|み}せて ほしいですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A map', vi: 'Bản đồ' },
              ja: '{地|ち}{図|ず}'
            },
            { id: 'b', label: { en: 'A passport', vi: 'Hộ chiếu' }, ja: 'パスポート' },
            { id: 'c', label: { en: 'A menu', vi: 'Thực đơn' }, ja: 'メニュー' },
            {
              id: 'd',
              label: { en: 'A ticket', vi: 'Vé' },
              ja: '{切|きっ}{符|ぷ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Which way to turn at the traffic light?',
            vi: 'Rẽ hướng nào ở đèn tín hiệu?'
          },
          ja: '{信|しん}{号|ごう}を どちらへ {曲|ま}がりますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Left', vi: 'Trái' },
              ja: '{左|ひだり}'
            },
            {
              id: 'b',
              label: { en: 'Right', vi: 'Phải' },
              ja: '{右|みぎ}'
            },
            {
              id: 'c',
              label: { en: 'Back', vi: 'Quay lại' },
              ja: '{戻|もど}ります'
            },
            {
              id: 'd',
              label: { en: 'Stop', vi: 'Dừng' },
              ja: '{止|と}まります'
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
      title: { en: 'At the station', vi: 'Ở nhà ga' },
      includeInQuiz: false,
      intro: {
        en: 'Signs and services you see around a train station.',
        vi: 'Biển báo và dịch vụ quanh nhà ga.'
      },
      items: [
        {
          word: '{切|きっ}{符|ぷ}{売|う}り{場|ば}',
          partOfSpeech: 'noun',
          meaning: { en: 'ticket counter', vi: 'chỗ bán vé' }
        },
        {
          word: '{自|じ}{動|どう}{券|けん}{売|ばい}{機|き}',
          partOfSpeech: 'noun',
          meaning: { en: 'ticket vending machine', vi: 'máy bán vé tự động' }
        },
        {
          word: '{精|せい}{算|さん}{機|き}',
          partOfSpeech: 'noun',
          meaning: { en: 'fare adjustment machine', vi: 'máy thanh toán tiền vé còn thiếu' }
        },
        {
          word: '{改|かい}{札|さつ}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'ticket gate', vi: 'cửa soát vé' }
        },
        {
          word: '{出|で}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'exit', vi: 'cửa ra' }
        },
        {
          word: '{入|いり}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'entrance', vi: 'cửa vào' }
        },
        {
          word: '{東|ひがし}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'east exit', vi: 'cửa Đông' }
        },
        {
          word: '{西|にし}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'west exit', vi: 'cửa Tây' }
        },
        {
          word: '{南|みなみ}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'south exit', vi: 'cửa Nam' }
        },
        {
          word: '{北|きた}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'north exit', vi: 'cửa Bắc' }
        },
        {
          word: '{中|ちゅう}{央|おう}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { en: 'central exit', vi: 'cửa Trung tâm' }
        },
        {
          word: 'ホーム',
          partOfSpeech: 'noun',
          meaning: { en: 'platform', vi: 'platform - sân ga' }
        },
        {
          word: '{売|ばい}{店|てん}',
          partOfSpeech: 'noun',
          meaning: { en: 'kiosk, shop', vi: 'quầy bán hàng, ki-ốt' }
        },
        {
          word: 'コインロッカー',
          partOfSpeech: 'noun',
          meaning: { en: 'coin locker', vi: 'coin locker - hòm để đồ cho thuê bằng tiền xu' }
        },
        {
          word: 'タクシー{乗|の}り{場|ば}',
          partOfSpeech: 'noun',
          meaning: { en: 'taxi stand', vi: 'điểm lên xe tắc-xi' }
        },
        {
          word: 'バスターミナル',
          partOfSpeech: 'noun',
          meaning: { en: 'bus terminal', vi: 'bus terminal - bến xe buýt' }
        },
        {
          word: 'バス{停|てい}',
          partOfSpeech: 'noun',
          meaning: { en: 'bus stop', vi: 'điểm lên xuống xe buýt' }
        },
        {
          word: '{特|とっ}{急|きゅう}',
          partOfSpeech: 'noun',
          meaning: { en: 'limited express', vi: 'tàu tốc hành đặc biệt' }
        },
        {
          word: '{急|きゅう}{行|こう}',
          partOfSpeech: 'noun',
          meaning: { en: 'express train', vi: 'tàu tốc hành' }
        },
        {
          word: '{快|かい}{速|そく}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
          meaning: { en: 'rapid (train)', vi: 'tàu nhanh' }
        },
        {
          word: '{準|じゅん}{急|きゅう}',
          partOfSpeech: 'noun',
          meaning: { en: 'semi-express', vi: 'tàu bán tốc hành' }
        },
        {
          word: '{普|ふ}{通|つう}',
          partOfSpeech: 'noun',
          meaning: { en: 'local (train)', vi: 'tàu thường, địa phương' }
        },
        {
          word: '{時|じ}{刻|こく}{表|ひょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'timetable', vi: 'bảng giờ chạy tàu' }
        },
        {
          word: '～{発|はつ}',
          partOfSpeech: 'suffix',
          meaning: { en: 'departing from ~', vi: 'xuất phát từ ~' }
        },
        {
          word: '～{着|ちゃく}',
          partOfSpeech: 'suffix',
          meaning: { en: 'arriving at ~', vi: 'đến ~' }
        },
        {
          word: '～{行|い}き',
          partOfSpeech: 'suffix',
          meaning: { en: 'bound for ~', vi: 'đi ~' }
        },
        {
          word: '{定|てい}{期|き}{券|けん}',
          partOfSpeech: 'noun',
          meaning: { en: 'commuter pass', vi: 'vé tháng' }
        },
        {
          word: '{回|かい}{数|すう}{券|けん}',
          partOfSpeech: 'noun',
          meaning: { en: 'coupon tickets', vi: 'vé giảm giá khi đi nhiều' }
        },
        {
          word: '{片|かた}{道|みち}',
          partOfSpeech: 'noun',
          meaning: { en: 'one way (ticket, trip)', vi: 'một chiều (vé, đường đi)' }
        },
        {
          word: '{往|おう}{復|ふく}',
          partOfSpeech: 'noun',
          meaning: { en: 'round trip', vi: 'hai chiều, đi và về' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'みどり{町|ちょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Midoricho (fictional town)', vi: 'Midoricho (thành phố giả định)' }
        }
      ]
    }
  ]
};
