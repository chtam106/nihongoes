import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 14 (て形, 〜てください, 〜ています, 〜ましょうか). */
export const n5Lesson14: Lesson = {
  id: 'lesson-14',
  number: 14,
  title: { vi: 'Hãy rẽ phải ở đây' },
  focus: {
    vi: 'Yêu cầu lịch sự với 〜てください, nói hành động đang diễn ra với 〜ています, và đề nghị giúp với 〜ましょうか.'
  },
  vocab: [
    {
      word: '{付|つ}けます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bật (đèn, điều hòa)' }
    },
    {
      word: '{消|け}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tắt (đèn, điều hòa)' }
    },
    {
      word: '{開|あ}けます',
      partOfSpeech: 'verb',
      meaning: { vi: 'mở (cửa, cửa sổ)' }
    },
    {
      word: '{閉|し}めます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đóng (cửa, cửa sổ)' }
    },
    {
      word: '{急|いそ}ぎます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'vội, gấp' }
    },
    {
      word: '{待|ま}ちます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đợi, chờ' }
    },
    {
      word: '{持|も}ちます',
      partOfSpeech: 'verb',
      meaning: { vi: 'mang, cầm' }
    },
    {
      word: '{取|と}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'lấy, chuyển (muối, đồ vật). Khác 撮ります (chụp ảnh), chỉ giống cách đọc' }
    },
    {
      word: '{手|て}{伝|つだ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'giúp (仕事を～: giúp làm việc)' }
    },
    {
      word: '{呼|よ}びます',
      partOfSpeech: 'verb',
      meaning: { vi: 'gọi (taxi, ai đó)' }
    },
    {
      word: '{話|はな}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'nói, nói chuyện (友達と～: nói chuyện với bạn bè)' }
    },
    {
      word: '{使|つか}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'dùng, sử dụng' }
    },
    {
      word: '{止|と}めます',
      partOfSpeech: 'verb',
      meaning: { vi: 'dừng, đỗ (xe)' }
    },
    {
      word: '{見|み}せます',
      partOfSpeech: 'verb',
      meaning: { vi: 'cho xem, đưa ra cho xem (友達に 写真を～: cho bạn bè xem ảnh)' }
    },
    {
      word: '{教|おし}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nói, cho biết (住所を～: nói địa chỉ. Cùng là từ 教えます "dạy")' }
    },
    {
      word: '{座|すわ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'ngồi (椅子に～: ngồi ghế)' }
    },
    {
      word: '{立|た}ちます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đứng, đứng dậy' }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'vào (喫茶店に～: vào quán giải khát)' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ra, ra khỏi (喫茶店を～: ra khỏi quán giải khát)' }
    },
    {
      word: '{降|ふ}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'rơi (mưa, tuyết) (雨が～: mưa)' }
    },
    {
      word: 'コピーします',
      partOfSpeech: 'verb',
      meaning: { vi: 'copy, phô-tô' }
    },
    {
      word: '{電|でん}{気|き}',
      partOfSpeech: 'noun',
      meaning: { vi: 'điện, đèn điện' }
    },
    {
      word: 'エアコン',
      partOfSpeech: 'noun',
      meaning: { vi: 'air conditioner - máy điều hòa (nhiệt độ)' }
    },
    {
      word: 'パスポート',
      partOfSpeech: 'noun',
      meaning: { vi: 'passport - hộ chiếu' }
    },
    {
      word: '{名|な}{前|まえ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tên' }
    },
    {
      word: '{住|じゅう}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'địa chỉ' }
    },
    {
      word: '{地|ち}{図|ず}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bản đồ' }
    },
    {
      word: '{塩|しお}',
      partOfSpeech: 'noun',
      meaning: { vi: 'muối' }
    },
    {
      word: '{砂|さ}{糖|とう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đường (gia vị)' }
    },
    {
      word: '{問|もん}{題|だい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'câu hỏi, vấn đề' }
    },
    {
      word: '{答|こた}え',
      partOfSpeech: 'noun',
      meaning: { vi: 'câu trả lời' }
    },
    {
      word: '{読|よ}み{方|かた}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cách đọc' }
    },
    {
      word: '～{方|かた}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'cách ~ (bỏ ます, thêm 方: 使います → 使い方)' }
    },
    {
      word: 'まっすぐ',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thẳng' }
    },
    {
      word: 'ゆっくり',
      partOfSpeech: 'adverb',
      meaning: { vi: 'chậm, thong thả' }
    },
    {
      word: 'すぐ',
      partOfSpeech: 'adverb',
      meaning: { vi: 'ngay, lập tức (すぐ 行きます: tôi đi ngay)' }
    },
    {
      word: 'また',
      partOfSpeech: 'adverb',
      meaning: { vi: 'lại, lần nữa' }
    },
    {
      word: 'あとで',
      partOfSpeech: 'adverb',
      meaning: { vi: 'sau, lát nữa' }
    },
    {
      word: 'もう {少|すこ}し',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thêm một chút nữa' }
    },
    {
      word: 'もう ～',
      partOfSpeech: 'adverb',
      meaning: { vi: 'thêm ~ nữa (もう一つ: thêm một cái nữa. Khác もう nghĩa là "đã, rồi")' }
    },
    {
      word: 'お{釣|つ}り',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiền thừa, tiền thối lại' }
    }
  ],
  phrases: [
    {
      word: 'さあ',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Thôi, nào (thúc giục, khuyến khích)' }
    },
    {
      word: 'あれ？',
      partOfSpeech: 'interjection',
      meaning: { vi: 'Ô? (ngạc nhiên khi thấy điều lạ, khác あれ nghĩa là "cái kia")' }
    },
    {
      word: '{信|しん}{号|ごう}を {右|みぎ}へ {曲|ま}がってください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị hãy rẽ phải ở đèn tín hiệu. (信号: đèn tín hiệu, 曲がります: rẽ, を chỉ chỗ mình rẽ)'
      }
    },
    {
      word: 'これで お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi trả bằng tiền này nhé. (khi đưa tiền thanh toán)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson14-taxi',
      title: { vi: 'Taxi đến Midoricho' },
      speakers: [
        { id: 'karina', name: 'カリナ', gender: 'female' },
        { id: 'driver', name: '運転手', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'karina',
          ja: 'すみません。みどり{町|ちょう}まで お{願|ねが}いします。',
          meaning: { vi: 'Xin lỗi. Cho tôi đến Midoricho.' }
        },
        {
          speakerId: 'driver',
          ja: 'はい、わかりました。',
          meaning: { vi: 'Vâng, tôi hiểu rồi.' }
        },
        {
          speakerId: 'karina',
          ja: 'すみませんが、あの {信|しん}{号|ごう}を {右|みぎ}へ {曲|ま}がって ください。',
          meaning: { vi: 'Xin lỗi, anh hãy rẽ phải ở đèn tín hiệu kia.' }
        },
        {
          speakerId: 'driver',
          ja: '{右|みぎ}ですね。',
          meaning: { vi: 'Rẽ phải đúng không ạ?' }
        },
        {
          speakerId: 'karina',
          ja: 'はい。',
          meaning: { vi: 'Vâng.' }
        },
        {
          speakerId: 'driver',
          ja: 'まっすぐですか。',
          meaning: { vi: 'Đi thẳng ạ?' }
        },
        {
          speakerId: 'karina',
          ja: 'はい、まっすぐ {行|い}って ください。',
          meaning: { vi: 'Vâng, anh cứ đi thẳng.' }
        },
        {
          speakerId: 'karina',
          ja: 'あの {銀|ぎん}{行|こう}の {前|まえ}で {止|と}めて ください。',
          meaning: { vi: 'Anh dừng trước ngân hàng kia.' }
        },
        {
          speakerId: 'driver',
          ja: 'はい。1,800{円|えん}です。',
          meaning: { vi: 'Vâng. Hết 1.800 yen.' }
        },
        {
          speakerId: 'karina',
          ja: 'はい、これで お{願|ねが}いします。',
          meaning: { vi: 'Vâng, tôi trả bằng tiền này nhé.' }
        },
        {
          speakerId: 'driver',
          ja: 'お{釣|つ}りは 3,200{円|えん}です。ありがとう ございました。',
          meaning: { vi: 'Tiền thừa của chị là 3.200 yen. Cảm ơn chị.' }
        }
      ]
    },
    {
      id: 'conv-lesson14-office',
      title: { vi: 'Chị Sato đang ở đâu?' },
      speakers: [
        { id: 'kimura', name: '木村', gender: 'female' },
        { id: 'colleague', name: '同僚', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'colleague',
          ja: '{佐|さ}{藤|とう}さんは {今|いま} どこですか。',
          meaning: { vi: 'Chị Sato bây giờ ở đâu?' }
        },
        {
          speakerId: 'kimura',
          ja: '{今|いま} {会|かい}{議|ぎ}{室|しつ}で {松|まつ}{本|もと}さんと {話|はな}して います。',
          meaning: { vi: 'Chị ấy đang nói chuyện với chị Matsumoto ở phòng họp.' }
        },
        {
          speakerId: 'colleague',
          ja: 'そうですか。じゃ、あとで また {来|き}ます。',
          meaning: { vi: 'Vậy à. Thế tôi quay lại sau.' }
        }
      ]
    },
    {
      id: 'conv-lesson14-help',
      title: { vi: 'Ở nhà ga' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{荷|に}{物|もつ}が {重|おも}いですね。{持|も}ちましょうか。',
          meaning: { vi: 'Hành lý nặng nhỉ. Tôi mang giúp anh nhé?' }
        },
        {
          speakerId: 'ken',
          ja: 'すみません。お{願|ねが}いします。',
          meaning: { vi: 'Cảm ơn chị. Nhờ chị ạ.' }
        },
        {
          speakerId: 'lin',
          ja: 'タクシーを {呼|よ}びましょうか。',
          meaning: { vi: 'Tôi gọi taxi nhé?' }
        },
        {
          speakerId: 'ken',
          ja: 'いいえ、けっこうです。バスで {帰|かえ}ります。',
          meaning: { vi: 'Không cần đâu ạ. Tôi về bằng xe buýt.' }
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
          meaning: { vi: 'Vui lòng viết tên vào đây.' }
        }
      ],
      clozes: [
        {
          before: 'ちょっと ',
          answer: '{待|ま}って',
          after: ' ください。',
          distractors: ['{待|ま}ちて', '{待|ま}いて', '{待|ま}んで'],
          meaning: { vi: 'Xin đợi một chút.' }
        },
        {
          before: 'ボールペンで {名|な}{前|まえ}を ',
          answer: '{書|か}いて',
          after: ' ください。',
          distractors: ['{書|か}きて', '{書|か}って', '{書|か}んで'],
          meaning: { vi: 'Hãy viết tên bằng bút bi.' }
        },
        {
          before: 'すみませんが、この {漢|かん}{字|じ}の {読|よ}み{方|かた}を ',
          answer: '{教|おし}えて',
          after: ' ください。',
          distractors: ['{教|おし}えって', '{教|おし}えいて', '{教|おし}えんで'],
          meaning: { vi: 'Xin lỗi, hãy cho tôi biết cách đọc chữ Hán này.' }
        }
      ],
      highlights: ['て', 'ください'],
      title: { vi: 'Hãy ~ (〜てください)' },
      explanation: {
        vi: 'Chia động từ sang thể て rồi thêm ください để nhờ hoặc chỉ dẫn lịch sự. Dù có ください, câu này vẫn có thể nghe như ra lệnh, nên khi nhờ ai hãy mở đầu bằng すみませんが. Mẫu này còn dùng để mời: どうぞ、{座|すわ}って ください (Mời anh/chị ngồi).'
      },
      link: {
        href: `${routes.practice.verbs.te}#guide`,
        label: { vi: 'Xem cách đổi từ thể ます sang thể て' }
      },
      examples: [
        {
          ja: 'ちょっと {待|ま}って ください。',
          meaning: { vi: 'Anh/Chị vui lòng đợi một chút.' }
        },
        {
          ja: 'ボールペンで {名|な}{前|まえ}を {書|か}いて ください。',
          meaning: { vi: 'Anh/Chị hãy viết tên bằng bút bi.' }
        },
        {
          ja: 'もう{少|すこ}し ゆっくり {話|はな}して ください。',
          meaning: { vi: 'Anh/Chị hãy nói chậm thêm một chút.' }
        },
        {
          ja: 'すみませんが、この {漢|かん}{字|じ}の {読|よ}み{方|かた}を {教|おし}えて ください。',
          meaning: { vi: 'Xin lỗi, hãy chỉ cho tôi cách đọc chữ Hán này.' }
        }
      ]
    },
    {
      pattern: 'V-て います',
      flashcardSentences: [
        {
          ja: '{子|こ}{供|ども}たちは {公|こう}{園|えん}で {遊|あそ}んで います。',
          meaning: { vi: 'Bọn trẻ đang chơi ở công viên.' }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは {今|いま} {電|でん}{話|わ}を かけて ',
          answer: 'います',
          after: '。',
          distractors: ['ください', 'あります', 'いません'],
          meaning: { vi: 'Anh Miller đang gọi điện thoại.' }
        },
        {
          before: '{今|いま} {雨|あめ}が ',
          answer: '{降|ふ}って',
          after: ' いますか。',
          distractors: ['{降|ふ}りて', '{降|ふ}いて', '{降|ふ}んで'],
          meaning: { vi: 'Bây giờ trời có đang mưa không?' }
        },
        {
          before: '「{今|いま} {何|なに}を して いますか。」「{本|ほん}を ',
          answer: '{読|よ}んで',
          after: ' います。」',
          distractors: ['{読|よ}みて', '{読|よ}って', '{読|よ}いて'],
          meaning: { vi: 'Bạn đang làm gì vậy? - Tôi đang đọc sách.' }
        }
      ],
      highlights: ['て', 'います', 'いません'],
      title: { vi: 'Đang ~ (〜ています)' },
      explanation: {
        vi: 'V-て います diễn tả hành động đang xảy ra. {食|た}べます là "thường ăn" hoặc "sẽ ăn", còn ngay lúc này thì phải nói {食|た}べて います (đang ăn).\n- Phủ định: 〜て いません (hiện không ~).\n- Quá khứ: 〜て いました (lúc đó đang ~).\n- {今|いま}は: còn bây giờ thì ~ (so với lúc trước).\nCũng dùng cho mưa, tuyết đang rơi: {雨|あめ}が {降|ふ}って います.'
      },

      examples: [
        {
          ja: 'ミラーさんは {今|いま} {電|でん}{話|わ}を かけて います。',
          meaning: { vi: 'Anh Miller đang gọi điện thoại.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{今|いま} {雨|あめ}が {降|ふ}っていますか。',
            meaning: { vi: 'Bây giờ trời có mưa không?' },

            dialogueGroup: 'qa-14-2-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'はい、{降|ふ}っています。',
            meaning: { vi: 'Có, trời đang mưa.' },

            dialogueGroup: 'qa-14-2-1',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'ミラーさんは {今|いま} {電|でん}{話|わ}を かけて いますか。',
            meaning: { vi: 'Anh Miller bây giờ đang gọi điện thoại à?' },

            dialogueGroup: 'qa-14-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、かけて いません。',
            meaning: { vi: 'Không, bây giờ anh ấy không gọi.' },

            dialogueGroup: 'qa-14-2-2',
            speaker: { name: '鈴木', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V-ましょうか',
      flashcardSentences: [
        { ja: '{窓|まど}を {開|あ}けましょうか。', meaning: { vi: 'Tôi mở cửa sổ nhé?' } },
        {
          ja: 'ええ、お{願|ねが}いします。',
          meaning: { vi: 'Vâng, nhờ bạn. (trả lời câu "Tôi mở cửa sổ nhé?")' }
        },
        {
          ja: 'いいえ、けっこうです。',
          meaning: { vi: 'Không, không cần đâu ạ. (trả lời câu "Tôi mở cửa sổ nhé?")' }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで {迎|むか}えに {行|い}き',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ましょう', 'ませんか', 'ます'],
          meaning: { vi: 'Để tôi ra ga đón bạn nhé? (đề nghị giúp)' }
        },
        {
          before: '{荷|に}{物|もつ}を {持|も}ち',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ましょう', 'ませんか', 'ました'],
          meaning: { vi: 'Để tôi mang hành lý giúp bạn nhé? (đề nghị giúp)' }
        },
        {
          before: 'エアコンを {付|つ}け',
          answer: 'ましょうか',
          after: '。',
          distractors: ['ましょう', 'ませんか', 'ます'],
          meaning: { vi: 'Để tôi bật điều hòa nhé? (đề nghị giúp)' }
        }
      ],
      highlights: ['ましょうか'],
      title: { vi: 'Tôi ~ nhé? (〜ましょうか)' },
      explanation: {
        vi: 'Bỏ ます rồi thêm ましょうか ({持|も}ちます → {持|も}ちましょうか) để đề nghị làm gì đó giúp người nghe.\n- V-ましょうか ở đây: tôi làm giúp bạn.\n- V-ましょう: chúng ta cùng làm.\n- V-ませんか: mời bạn cùng làm với tôi.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Nhận lời thì nói お{願|ねが}いします, từ chối lịch sự thì nói いいえ、けっこうです.'
        },

        examples: [
          {
            ja: '{駅|えき}まで {迎|むか}えに {行|い}きましょうか。',
            meaning: { vi: 'Tôi đến ga đón anh/chị nhé?' },

            dialogueGroup: 'qa-14-3-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'ありがとうございます。お{願|ねが}いします。',
            meaning: { vi: 'Cảm ơn anh/chị. Nhờ anh/chị vậy.' },

            dialogueGroup: 'qa-14-3-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{荷|に}{物|もつ}を {持|も}ちましょうか。',
            meaning: { vi: 'Tôi mang hành lý giúp anh/chị nhé?' },

            dialogueGroup: 'qa-14-3-2',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'いいえ、{結|けっ}{構|こう}です。タクシーで {帰|かえ}ります。',
            meaning: { vi: 'Không cần đâu ạ. Tôi về bằng taxi.' },

            dialogueGroup: 'qa-14-3-2',
            speaker: { name: 'キム', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N が V',
      flashcardSentences: [
        { ja: 'あ、バスが {来|き}ました。', meaning: { vi: 'À, xe buýt đến rồi.' } }
      ],
      clozes: [
        {
          before: '{雨|あめ}',
          answer: 'が',
          after: ' {降|ふ}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Trời đang mưa.' }
        },
        {
          before: '{雪|ゆき}',
          answer: 'が',
          after: ' {降|ふ}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Tuyết đang rơi.' }
        },
        {
          before: 'あれ？ ミラーさん',
          answer: 'が',
          after: ' いませんね。',
          distractors: ['を', 'に', 'で'],
          meaning: { vi: 'Ơ? Anh Miller không có ở đây nhỉ.' }
        }
      ],
      highlights: ['が'],
      title: { vi: 'Hiện tượng tự nhiên (N が V)' },
      explanation: {
        vi: 'Dùng が để nói điều mình đang thấy hoặc vừa nhận ra, hay gặp nhất là thời tiết: {雨|あめ}が {降|ふ}って います. Thấy hành lý nặng ({荷|に}{物|もつ}が {重|おも}いですね) hay thấy ai đó vắng mặt (ミラーさんが いませんね) cũng vậy. Còn khi nói tiếp về người hay vật đang được nhắc đến thì vẫn dùng は: ミラーさんは {今|いま} {電|でん}{話|わ}を かけて います, hoặc khi trả lời câu hỏi: いいえ、ミラーさんは いません.'
      },
      examples: [
        { ja: '{雨|あめ}が {降|ふ}っています。', meaning: { vi: 'Trời đang mưa.' } },
        { ja: 'ミラーさんが いませんね。', meaning: { vi: 'Anh Miller không có ở đây nhỉ!' } }
      ]
    },
    {
      pattern: 'すみませんが',
      flashcardSentences: [
        {
          ja: 'すみませんが、ペンを {貸|か}して ください。',
          meaning: { vi: 'Xin lỗi, làm ơn cho tôi mượn cây bút.' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'すみませんが',
          after: '、{塩|しお}を {取|と}って ください。',
          distractors: ['すみませんでした', '{失|しつ}{礼|れい}します', 'ありがとうございます'],
          meaning: { vi: 'Xin lỗi, lấy giúp tôi lọ muối.' }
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
          meaning: { vi: 'Xin lỗi, anh/chị tên là gì ạ? (hỏi thông tin riêng một cách lịch sự)' }
        },
        {
          before: 'すみません',
          answer: 'が',
          after: '、もう {少|すこ}し ゆっくり {話|はな}して ください。',
          distractors: ['から', 'と', 'ね'],
          meaning: { vi: 'Xin lỗi, anh/chị nói chậm hơn một chút được không?' }
        }
      ],
      highlights: ['すみませんが'],
      title: { vi: 'Mở đầu lịch sự (すみませんが)' },
      explanation: {
        vi: 'すみませんが và {失|しつ}{礼|れい}ですが đều dùng để mở lời lịch sự, が ở đây không mang nghĩa "nhưng".\n- すみませんが: trước khi nhờ ai làm gì.\n- {失|しつ}{礼|れい}ですが: trước khi hỏi chuyện riêng như tên, tuổi.'
      },

      examples: [
        {
          ja: 'すみませんが、{塩|しお}を {取|と}って ください。',
          meaning: { vi: 'Xin lỗi, anh/chị lấy giúp tôi muối.' }
        },
        {
          ja: '{失|しつ}{礼|れい}ですが、お{名|な}{前|まえ}は？',
          meaning: { vi: 'Xin lỗi, anh/chị tên gì ạ?' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson14-rain',
      title: { vi: 'Trước cuộc họp' },
      titleJa: '{会|かい}{議|ぎ}の {前|まえ}',

      lines: [
        {
          ja: '{今|け}{朝|さ} {雨|あめ}が {降|ふ}っていました。',
          meaning: { vi: 'Sáng nay trời mưa.' }
        },
        { ja: '{今|いま}は {降|ふ}っていません。', meaning: { vi: 'Bây giờ thì trời không mưa.' } },
        {
          ja: '{佐|さ}{藤|とう}さんは {会|かい}{議|ぎ}{室|しつ}で {地|ち}{図|ず}を コピーして います。',
          meaning: { vi: 'Chị Sato đang phô-tô bản đồ ở phòng họp.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Sáng nay có mưa không?' },
          ja: '{今|け}{朝|さ} {雨|あめ}が {降|ふ}っていましたか。',

          choices: [
            { id: 'a', label: { vi: 'Có' }, ja: 'はい' },
            { id: 'b', label: { vi: 'Không' }, ja: 'いいえ' },
            {
              id: 'c',
              label: { vi: 'Không biết' },
              ja: 'わかりません'
            },
            {
              id: 'd',
              label: { vi: 'Sẽ mưa' },
              ja: 'これから {降|ふ}ります'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Bây giờ có mưa không?' },
          ja: '{今|いま} {雨|あめ}が {降|ふ}っていますか。',

          choices: [
            { id: 'a', label: { vi: 'Không' }, ja: 'いいえ' },
            { id: 'b', label: { vi: 'Có' }, ja: 'はい' },
            {
              id: 'c',
              label: { vi: 'Một chút' },
              ja: '{少|すこ}しです'
            },
            {
              id: 'd',
              label: { vi: 'Có tuyết' },
              ja: '{雪|ゆき}です'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Chị Sato đang làm gì ở phòng họp?' },
          ja: '{佐|さ}{藤|とう}さんは {会|かい}{議|ぎ}{室|しつ}で {何|なに}を していますか。',

          choices: [
            { id: 'a', label: { vi: 'Phô-tô' }, ja: 'コピーしています' },
            {
              id: 'b',
              label: { vi: 'Ăn trưa' },
              ja: '{昼|ひる}ごはんを {食|た}べています'
            },
            {
              id: 'c',
              label: { vi: 'Bơi' },
              ja: '{泳|およ}いで います'
            },
            {
              id: 'd',
              label: { vi: 'Ngủ' },
              ja: '{寝|ね}ています'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson14-map',
      title: { vi: 'Nhà tôi' },
      titleJa: '{私|わたし}の うち',
      lines: [
        {
          ja: 'あした うちへ {来|き}て ください。',
          meaning: { vi: 'Ngày mai mời bạn đến nhà tôi.' }
        },
        {
          ja: '{駅|えき}から まっすぐ {行|い}って ください。そして、{信|しん}{号|ごう}を {左|ひだり}へ {曲|ま}がって ください。',
          meaning: { vi: 'Từ ga bạn đi thẳng, rồi rẽ trái ở đèn tín hiệu.' }
        },
        {
          ja: 'うちは {銀|ぎん}{行|こう}の {隣|となり}です。',
          meaning: { vi: 'Nhà tôi ở bên cạnh ngân hàng.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Từ ga đi thẳng. Đến đèn tín hiệu thì rẽ hướng nào?' },
          ja: '{駅|えき}から まっすぐ {行|い}きます。{信|しん}{号|ごう}を どちらへ {曲|ま}がりますか。',
          choices: [
            { id: 'a', label: { vi: 'Bên trái' }, ja: '{左|ひだり}' },
            { id: 'b', label: { vi: 'Bên phải' }, ja: '{右|みぎ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Nhà ở đâu?' },
          ja: 'うちは どこですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Bên cạnh ngân hàng' },
              ja: '{銀|ぎん}{行|こう}の {隣|となり}'
            },
            {
              id: 'b',
              label: { vi: 'Bên cạnh bưu điện' },
              ja: '{郵|ゆう}{便|びん}{局|きょく}の {隣|となり}'
            },
            {
              id: 'c',
              label: { vi: 'Trước nhà ga' },
              ja: '{駅|えき}の {前|まえ}'
            },
            {
              id: 'd',
              label: { vi: 'Gần công viên' },
              ja: '{公|こう}{園|えん}の {近|ちか}く'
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
      title: { vi: 'Ở nhà ga' },
      includeInQuiz: false,
      intro: { vi: 'Biển báo và dịch vụ quanh nhà ga.' },
      items: [
        {
          word: '{切|きっ}{符|ぷ}{売|う}り{場|ば}',
          partOfSpeech: 'noun',
          meaning: { vi: 'chỗ bán vé' }
        },
        {
          word: '{自|じ}{動|どう}{券|けん}{売|ばい}{機|き}',
          partOfSpeech: 'noun',
          meaning: { vi: 'máy bán vé tự động' }
        },
        {
          word: '{精|せい}{算|さん}{機|き}',
          partOfSpeech: 'noun',
          meaning: { vi: 'máy thanh toán tiền vé còn thiếu' }
        },
        {
          word: '{改|かい}{札|さつ}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa soát vé' }
        },
        {
          word: '{出|で}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa ra' }
        },
        {
          word: '{入|いり}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa vào' }
        },
        {
          word: '{東|ひがし}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa Đông' }
        },
        {
          word: '{西|にし}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa Tây' }
        },
        {
          word: '{南|みなみ}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa Nam' }
        },
        {
          word: '{北|きた}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa Bắc' }
        },
        {
          word: '{中|ちゅう}{央|おう}{口|ぐち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cửa Trung tâm' }
        },
        {
          word: 'ホーム',
          partOfSpeech: 'noun',
          meaning: { vi: 'platform - sân ga' }
        },
        {
          word: '{売|ばい}{店|てん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'quầy bán hàng, ki-ốt' }
        },
        {
          word: 'コインロッカー',
          partOfSpeech: 'noun',
          meaning: { vi: 'coin locker - tủ gửi đồ (trả bằng tiền xu)' }
        },
        {
          word: 'タクシー{乗|の}り{場|ば}',
          partOfSpeech: 'noun',
          meaning: { vi: 'điểm lên xe tắc-xi' }
        },
        {
          word: 'バスターミナル',
          partOfSpeech: 'noun',
          meaning: { vi: 'bus terminal - bến xe buýt' }
        },
        {
          word: 'バス{停|てい}',
          partOfSpeech: 'noun',
          meaning: { vi: 'trạm xe buýt' }
        },
        {
          word: '{特|とっ}{急|きゅう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'tàu tốc hành đặc biệt' }
        },
        {
          word: '{急|きゅう}{行|こう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'tàu tốc hành' }
        },
        {
          word: '{快|かい}{速|そく}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'adjective' },
          meaning: { vi: 'tàu nhanh' }
        },
        {
          word: '{準|じゅん}{急|きゅう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'tàu bán tốc hành' }
        },
        {
          word: '{普|ふ}{通|つう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'tàu thường (dừng ở mọi ga)' }
        },
        {
          word: '{時|じ}{刻|こく}{表|ひょう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'bảng giờ chạy tàu' }
        },
        {
          word: '～{発|はつ}',
          partOfSpeech: 'suffix',
          meaning: { vi: 'xuất phát từ ~' }
        },
        {
          word: '～{着|ちゃく}',
          partOfSpeech: 'suffix',
          meaning: { vi: 'đến ~' }
        },
        {
          word: '～{行|い}き',
          partOfSpeech: 'suffix',
          meaning: { vi: 'đi ~' }
        },
        {
          word: '{定|てい}{期|き}{券|けん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'vé tháng' }
        },
        {
          word: '{回|かい}{数|すう}{券|けん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'tập vé đi nhiều lượt (rẻ hơn mua lẻ)' }
        },
        {
          word: '{片|かた}{道|みち}',
          partOfSpeech: 'noun',
          meaning: { vi: 'một chiều (vé, đường đi)' }
        },
        {
          word: '{往|おう}{復|ふく}',
          partOfSpeech: 'noun',
          meaning: { vi: 'hai chiều, đi và về' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'みどり{町|ちょう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Midoricho (khu phố giả định)' }
        }
      ]
    }
  ]
};
