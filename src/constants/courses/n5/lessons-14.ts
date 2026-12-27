import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 14 (て形, 〜てください, 〜ています, 〜ましょうか). */
export const n5Lesson14: Lesson = {
  id: 'lesson-14',
  number: 14,
  title: 'Hãy rẽ phải ở đây',
  focus:
    'Yêu cầu lịch sự với 〜てください, nói hành động đang diễn ra với 〜ています, và đề nghị giúp với 〜ましょうか.',
  vocab: [
    {
      word: 'つけます',
      partOfSpeech: 'verb',
      meaning: 'bật (đèn, điều hòa, ...)'
    },
    {
      word: '{消|け}します',
      partOfSpeech: 'verb',
      meaning: 'tắt (đèn, điều hòa, ...)'
    },
    {
      word: '{開|あ}けます',
      partOfSpeech: 'verb',
      meaning: 'mở (cửa, cửa sổ)'
    },
    {
      word: '{閉|し}めます',
      partOfSpeech: 'verb',
      meaning: 'đóng (cửa, cửa sổ)'
    },
    {
      word: '{急|いそ}ぎます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'vội, gấp'
    },
    {
      word: '{待|ま}ちます',
      partOfSpeech: 'verb',
      meaning: 'đợi, chờ'
    },
    {
      word: '{持|も}ちます',
      partOfSpeech: 'verb',
      meaning: 'mang, cầm'
    },
    {
      word: '{取|と}ります',
      partOfSpeech: 'verb',
      meaning: 'lấy, chuyển (muối, đồ vật). Khác 撮ります (chụp ảnh), chỉ giống cách đọc'
    },
    {
      word: '{手|て}{伝|つだ}います',
      partOfSpeech: 'verb',
      meaning: 'giúp, phụ giúp (仕事を～: phụ giúp công việc)'
    },
    {
      word: '{呼|よ}びます',
      partOfSpeech: 'verb',
      meaning: 'gọi (taxi, ai đó)'
    },
    {
      word: '{話|はな}します',
      partOfSpeech: 'verb',
      meaning: 'nói chuyện, nói (một thứ tiếng) (友達と～: nói chuyện với bạn bè)'
    },
    {
      word: '{使|つか}います',
      partOfSpeech: 'verb',
      meaning: 'dùng, sử dụng'
    },
    {
      word: '{止|と}めます',
      partOfSpeech: 'verb',
      meaning: 'dừng, đỗ (車を～: đỗ xe)'
    },
    {
      word: '{見|み}せます',
      partOfSpeech: 'verb',
      meaning: 'cho xem, đưa ra cho xem (友達に 写真を～: cho bạn bè xem ảnh)'
    },
    {
      word: '{教|おし}えます',
      partOfSpeech: 'verb',
      meaning: 'cho biết, chỉ cho (住所を～: cho biết địa chỉ)'
    },
    {
      word: '{座|すわ}ります',
      partOfSpeech: 'verb',
      meaning: 'ngồi (椅子に～: ngồi ghế)'
    },
    {
      word: '{立|た}ちます',
      partOfSpeech: 'verb',
      meaning: 'đứng, đứng dậy'
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: 'vào (喫茶店に～: vào quán cà phê)'
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: 'ra, ra khỏi (喫茶店を～: ra khỏi quán cà phê)'
    },
    {
      word: '{降|ふ}ります',
      partOfSpeech: 'verb',
      meaning: 'rơi (mưa, tuyết) (雨が～: mưa)'
    },
    {
      word: 'コピーします',
      partOfSpeech: 'verb',
      meaning: 'photocopy, sao chép'
    },
    {
      word: '{電|でん}{気|き}',
      partOfSpeech: 'noun',
      meaning: 'điện, đèn điện'
    },
    {
      word: 'エアコン',
      partOfSpeech: 'noun',
      meaning: 'air conditioner - máy điều hòa (nhiệt độ)'
    },
    {
      word: 'パスポート',
      partOfSpeech: 'noun',
      meaning: 'passport - hộ chiếu'
    },
    {
      word: '{名|な}{前|まえ}',
      partOfSpeech: 'noun',
      meaning: 'tên'
    },
    {
      word: '{住|じゅう}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: 'địa chỉ'
    },
    {
      word: '{地|ち}{図|ず}',
      partOfSpeech: 'noun',
      meaning: 'bản đồ'
    },
    {
      word: '{塩|しお}',
      partOfSpeech: 'noun',
      meaning: 'muối'
    },
    {
      word: '{砂|さ}{糖|とう}',
      partOfSpeech: 'noun',
      meaning: 'đường (gia vị)'
    },
    {
      word: '{問|もん}{題|だい}',
      partOfSpeech: 'noun',
      meaning: 'câu hỏi, vấn đề'
    },
    {
      word: '{答|こた}え',
      partOfSpeech: 'noun',
      meaning: 'câu trả lời'
    },
    {
      word: '{読|よ}み{方|かた}',
      partOfSpeech: 'noun',
      meaning: 'cách đọc'
    },
    {
      word: '～{方|かた}',
      partOfSpeech: 'suffix',
      meaning: 'cách ~ (bỏ ます, thêm 方: 使います → 使い方)'
    },
    {
      word: 'まっすぐ',
      partOfSpeech: 'adverb',
      meaning: 'thẳng (đi theo một hướng, không rẽ)'
    },
    {
      word: 'ゆっくり',
      partOfSpeech: 'adverb',
      meaning: 'chậm, thong thả, thoải mái'
    },
    {
      word: 'すぐ',
      partOfSpeech: 'adverb',
      meaning: 'ngay, lập tức (すぐ 行きます: tôi đi ngay)'
    },
    {
      word: 'また',
      partOfSpeech: 'adverb',
      meaning: 'lại, lần nữa'
    },
    {
      word: 'あとで',
      partOfSpeech: 'adverb',
      meaning: 'sau, lát nữa'
    },
    {
      word: 'もう{少|すこ}し',
      partOfSpeech: 'adverb',
      meaning: 'thêm một chút nữa'
    },
    {
      word: 'もう～',
      partOfSpeech: 'adverb',
      meaning: 'thêm ~ nữa (もう一つ: thêm một cái nữa. Khác もう nghĩa là "đã, rồi")'
    },
    {
      word: 'お{釣|つ}り',
      partOfSpeech: 'noun',
      meaning: 'tiền thừa, tiền thối lại'
    }
  ],
  phrases: [
    {
      word: 'さあ',
      partOfSpeech: 'interjection',
      meaning: 'Nào (thúc giục, khuyến khích)'
    },
    {
      word: 'あれ？',
      partOfSpeech: 'interjection',
      meaning: 'Ơ? (ngạc nhiên khi thấy điều lạ, khác あれ nghĩa là "cái kia")'
    },
    {
      word: '{信|しん}{号|ごう}を{右|みぎ}へ{曲|ま}がってください。',
      partOfSpeech: 'expression',
      meaning:
        'Anh/Chị rẽ phải ở đèn giao thông nhé. (信号: đèn giao thông, 曲がります: rẽ, を chỉ chỗ mình rẽ)'
    },
    {
      word: 'これでお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: 'Tôi gửi tiền ạ. (khi đưa tiền thanh toán)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson14-taxi',
      title: 'Đi taxi đến bảo tàng mỹ thuật',
      speakers: [
        { id: 'karina', name: 'カリナ', gender: 'female' },
        { id: 'driver', name: '運転手', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'karina',
          ja: '{美|び}{術|じゅつ}{館|かん}までお{願|ねが}いします。',
          meaning: 'Cho tôi đến bảo tàng mỹ thuật.'
        },
        {
          speakerId: 'driver',
          ja: 'どの{美|び}{術|じゅつ}{館|かん}ですか？',
          meaning: 'Bảo tàng nào ạ?'
        },
        {
          speakerId: 'karina',
          ja: '{地|ち}{図|ず}を{見|み}せましょうか？',
          meaning: 'Tôi cho anh xem bản đồ nhé?'
        },
        {
          speakerId: 'driver',
          ja: 'ええ、お{願|ねが}いします。……ああ、{駅|えき}の{近|ちか}くですね。',
          meaning: 'Vâng, chị cho tôi xem với. À, chỗ này gần ga đây mà.'
        },
        {
          speakerId: 'karina',
          ja: 'はい。すみませんが、{急|いそ}いでください。{4時|よじ}に{友|とも}{達|だち}に{会|あ}います。',
          meaning: 'Vâng. Xin lỗi, anh đi nhanh giúp tôi với. 4 giờ tôi phải gặp một người bạn.'
        },
        {
          speakerId: 'driver',
          ja: 'はい、わかりました。',
          meaning: 'Vâng, được ạ.'
        },
        {
          speakerId: 'karina',
          ja: 'すみません、あの{信|しん}{号|ごう}を{右|みぎ}へ{曲|ま}がってください。',
          meaning: 'Xin lỗi, anh rẽ phải ở đèn giao thông kia nhé.'
        },
        {
          speakerId: 'driver',
          ja: 'はい。……ここで{止|と}めましょうか？',
          meaning: 'Vâng. Tôi dừng ở đây nhé?'
        },
        {
          speakerId: 'karina',
          ja: 'いいえ、もう{少|すこ}しまっすぐ{行|い}ってください。……あの{白|しろ}いビルの{前|まえ}で{止|と}めてください。',
          meaning:
            'Không, anh đi thẳng thêm một chút nữa. Anh dừng trước tòa nhà màu trắng kia nhé.'
        },
        {
          speakerId: 'driver',
          ja: 'はい。{2,300|にせんさんびゃく}{円|えん}です。',
          meaning: 'Vâng. Hết 2.300 yên ạ.'
        },
        {
          speakerId: 'karina',
          ja: 'これでお{願|ねが}いします。',
          meaning: 'Tôi gửi tiền ạ.'
        },
        {
          speakerId: 'driver',
          ja: 'お{釣|つ}りは{700|ななひゃく}{円|えん}です。ありがとうございました。',
          meaning: 'Tiền thừa của chị là 700 yên. Cảm ơn chị.'
        }
      ]
    },
    {
      id: 'conv-lesson14-office',
      title: 'Chị Sato đang ở đâu?',
      speakers: [
        { id: 'kimura', name: '木村', gender: 'female' },
        { id: 'colleague', name: '同僚', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'colleague',
          ja: 'すみません、{佐|さ}{藤|とう}さんはいますか？',
          meaning: 'Xin lỗi, chị Sato có ở đây không ạ?'
        },
        {
          speakerId: 'kimura',
          ja: '{今|いま}、{2|に}{階|かい}でレポートをコピーしています。すぐ{来|き}ますよ。',
          meaning: 'Chị ấy đang photocopy báo cáo ở tầng 2. Chị ấy quay lại ngay thôi.'
        },
        {
          speakerId: 'colleague',
          ja: 'そうですか。じゃ、ここで{待|ま}ちます。',
          meaning: 'Vậy à. Thế tôi đợi ở đây.'
        },
        {
          speakerId: 'kimura',
          ja: '{電|でん}{話|わ}をかけましょうか？',
          meaning: 'Để tôi gọi điện cho chị ấy nhé?'
        },
        {
          speakerId: 'colleague',
          ja: 'いいえ、けっこうです。{急|いそ}ぎませんから。',
          meaning: 'Không cần đâu ạ. Tôi không vội.'
        }
      ]
    },
    {
      id: 'conv-lesson14-help',
      title: 'Ở nhà ga',
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{荷|に}{物|もつ}が{重|おも}いですね。{持|も}ちましょうか？',
          meaning: 'Hành lý nặng nhỉ. Tôi mang giúp bạn nhé?'
        },
        {
          speakerId: 'ken',
          ja: 'すみません。お{願|ねが}いします。',
          meaning: 'Cảm ơn bạn. Nhờ bạn nhé.'
        },
        {
          speakerId: 'lin',
          ja: 'タクシーを{呼|よ}びましょうか？',
          meaning: 'Tôi gọi taxi nhé?'
        },
        {
          speakerId: 'ken',
          ja: 'いいえ、けっこうです。バスで{帰|かえ}ります。',
          meaning: 'Không cần đâu. Tôi về bằng xe buýt.'
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-て ください',
      flashcardSentences: [
        {
          ja: 'ここに{名|な}{前|まえ}を{書|か}いてください。',
          meaning: 'Anh/Chị viết tên vào đây nhé.'
        }
      ],
      clozes: [
        {
          before: 'ちょっと',
          answer: '{待|ま}って',
          after: 'ください。',
          distractors: ['{待|ま}ちて', '{待|ま}いて', '{待|ま}んで'],
          meaning: 'Anh/Chị đợi một chút nhé.'
        },
        {
          before: 'ボールペンで{名|な}{前|まえ}を',
          answer: '{書|か}いて',
          after: 'ください。',
          distractors: ['{書|か}きて', '{書|か}って', '{書|か}んで'],
          meaning: 'Anh/Chị viết tên bằng bút bi nhé.'
        },
        {
          before: 'すみませんが、この{漢|かん}{字|じ}の{読|よ}み{方|かた}を',
          answer: '{教|おし}えて',
          after: 'ください。',
          distractors: ['{教|おし}えって', '{教|おし}えいて', '{教|おし}えんで'],
          meaning: 'Xin lỗi, anh/chị chỉ giúp tôi cách đọc chữ Hán này với.'
        }
      ],
      title: 'Hãy ~ (〜てください)',
      explanation:
        'Chia động từ sang thể て rồi thêm ください để nhờ hoặc chỉ dẫn lịch sự. Dù có ください, câu này vẫn có thể nghe như ra lệnh, nên khi nhờ ai hãy mở đầu bằng すみませんが. Mẫu này còn dùng để mời: どうぞ、{座|すわ}って ください (Mời anh/chị ngồi).',
      link: {
        href: `${routes.practice.verbs.te}#guide`,
        label: 'Xem cách đổi từ thể ます sang thể て'
      },
      examples: [
        {
          ja: 'ちょっと{待|ま}ってください。',
          meaning: 'Anh/Chị đợi một chút nhé.'
        },
        {
          ja: 'ボールペンで{名|な}{前|まえ}を{書|か}いてください。',
          meaning: 'Anh/Chị viết tên bằng bút bi nhé.'
        },
        {
          ja: 'もう{少|すこ}しゆっくり{話|はな}してください。',
          meaning: 'Anh/Chị nói chậm hơn một chút nhé.'
        },
        {
          ja: 'すみませんが、この{漢|かん}{字|じ}の{読|よ}み{方|かた}を{教|おし}えてください。',
          meaning: 'Xin lỗi, anh/chị chỉ giúp tôi cách đọc chữ Hán này với.'
        }
      ],
      answers: {
        explanation:
          'Nhận lời: ええ、いいですよ, hoặc はい、どうぞ khi đưa đồ cho người nhờ. Muốn từ chối nhẹ nhàng thì nói すみません、ちょっと…… rồi bỏ lửng.',
        examples: [
          {
            ja: 'すみませんが、ちょっと{手|て}{伝|つだ}ってください。',
            meaning: 'Xin lỗi, bạn giúp tôi một chút với.',
            dialogueGroup: 'qa-14-1-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: 'Vâng, được chứ.',
            dialogueGroup: 'qa-14-1-1',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V-て います',
      flashcardSentences: [
        {
          ja: '{子|こ}どもたちは{公|こう}{園|えん}で{遊|あそ}んでいます。',
          meaning: 'Bọn trẻ đang chơi ở công viên.'
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは{今|いま}、{電|でん}{話|わ}をかけて',
          answer: 'います',
          after: '。',
          distractors: ['ください', 'あります', 'いません'],
          meaning: 'Bây giờ anh Miller đang gọi điện thoại.'
        },
        {
          before: '{今|いま}、{雨|あめ}が',
          answer: '{降|ふ}って',
          after: 'いますか？',
          distractors: ['{降|ふ}りて', '{降|ふ}いて', '{降|ふ}んで'],
          meaning: 'Bây giờ trời có đang mưa không?'
        },
        {
          before: '「{今|いま}、{何|なに}をしていますか？」「{本|ほん}を',
          answer: '{読|よ}んで',
          after: 'います。」',
          distractors: ['{読|よ}みて', '{読|よ}って', '{読|よ}いて'],
          meaning: 'Bây giờ bạn đang làm gì? - Tôi đang đọc sách.'
        }
      ],
      title: 'Đang ~ (〜ています)',
      explanation:
        'V-て います diễn tả hành động đang xảy ra. {食|た}べます là "thường ăn" hoặc "sẽ ăn", còn ngay lúc này thì phải nói {食|た}べて います (đang ăn).\n- Phủ định: 〜て いません (hiện không ~).\n- Quá khứ: 〜て いました (lúc đó đang ~).\nCũng dùng cho mưa, tuyết đang rơi: {雨|あめ}が {降|ふ}って います.',

      examples: [
        {
          ja: 'ミラーさんは{今|いま}、{電|でん}{話|わ}をかけています。',
          meaning: 'Bây giờ anh Miller đang gọi điện thoại.'
        }
      ],
      answers: {
        explanation:
          'Hỏi đang làm gì: {何|なに}を して いますか. Trả lời bằng việc đang làm: {本|ほん}を {読|よ}んで います. Câu hỏi có hay không thì nhắc lại động từ: はい、{降|ふ}って います (có) hoặc いいえ、{降|ふ}って いません (không).',
        examples: [
          {
            ja: '{今|いま}、{雨|あめ}が{降|ふ}っていますか？',
            meaning: 'Bây giờ trời có đang mưa không?',

            dialogueGroup: 'qa-14-2-1',
            speaker: { name: 'ケン', gender: 'male' }
          },
          {
            ja: 'はい、{降|ふ}っています。',
            meaning: 'Có, trời đang mưa.',

            dialogueGroup: 'qa-14-2-1',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: 'ミラーさんは{今|いま}、{電|でん}{話|わ}をかけていますか？',
            meaning: 'Bây giờ anh Miller có đang gọi điện thoại không?',

            dialogueGroup: 'qa-14-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、かけていません。',
            meaning: 'Không, bây giờ anh ấy không gọi.',

            dialogueGroup: 'qa-14-2-2',
            speaker: { name: '鈴木', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V-ましょうか',
      flashcardSentences: [
        { ja: '{窓|まど}を{開|あ}けましょうか？', meaning: 'Tôi mở cửa sổ nhé?' },
        {
          ja: 'ええ、お{願|ねが}いします。',
          meaning: 'Vâng, nhờ anh/chị ạ. (trả lời câu "Tôi mở cửa sổ nhé?")'
        },
        {
          ja: 'いいえ、けっこうです。',
          meaning: 'Không cần đâu ạ. (trả lời câu "Tôi mở cửa sổ nhé?")'
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで{迎|むか}えに{行|い}き',
          answer: 'ましょうか',
          after: '？',
          distractors: ['ましょう', 'ませんか', 'ました'],
          meaning: 'Để tôi ra ga đón anh/chị nhé? (đề nghị giúp)'
        },
        {
          before: '{荷|に}{物|もつ}を{持|も}ち',
          answer: 'ましょうか',
          after: '？',
          distractors: ['ましょう', 'ませんか', 'ました'],
          meaning: 'Để tôi mang hành lý giúp anh/chị nhé? (đề nghị giúp)'
        },
        {
          before: 'エアコンをつけ',
          answer: 'ましょうか',
          after: '？',
          distractors: ['ましょう', 'ませんか', 'ました'],
          meaning: 'Để tôi bật điều hòa nhé? (đề nghị giúp)'
        }
      ],
      title: 'Tôi ~ nhé? (〜ましょうか)',
      explanation:
        'Bỏ ます rồi thêm ましょうか ({持|も}ちます → {持|も}ちましょうか) để đề nghị làm gì đó giúp người nghe.\n- V-ましょうか ở đây: tôi làm giúp bạn.\n- V-ましょう: chúng ta cùng làm.\n- V-ませんか: mời bạn cùng làm với tôi.',
      examples: [],
      answers: {
        explanation:
          'Nhận lời thì nói お{願|ねが}いします, từ chối lịch sự thì nói いいえ、けっこうです. Muốn nói rõ hơn thì dùng V-て ください: ええ、{少|すこ}し {開|あ}けて ください (Vâng, anh/chị mở một chút thôi).',

        examples: [
          {
            ja: '{駅|えき}まで{迎|むか}えに{行|い}きましょうか？',
            meaning: 'Để tôi ra ga đón chị nhé?',

            dialogueGroup: 'qa-14-3-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'ありがとうございます。お{願|ねが}いします。',
            meaning: 'Cảm ơn anh. Nhờ anh ạ.',

            dialogueGroup: 'qa-14-3-1',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: '{荷|に}{物|もつ}を{持|も}ちましょうか？',
            meaning: 'Để tôi mang hành lý giúp chị nhé?',

            dialogueGroup: 'qa-14-3-2',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'いいえ、けっこうです。タクシーで{帰|かえ}ります。',
            meaning: 'Không cần đâu ạ. Tôi về bằng taxi.',

            dialogueGroup: 'qa-14-3-2',
            speaker: { name: 'キム', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N が V',
      flashcardSentences: [{ ja: 'あ、バスが{来|き}ました。', meaning: 'À, xe buýt đến rồi.' }],
      clozes: [
        {
          before: '{雨|あめ}',
          answer: 'が',
          after: '{降|ふ}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Trời đang mưa.'
        },
        {
          before: '{雪|ゆき}',
          answer: 'が',
          after: '{降|ふ}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Tuyết đang rơi.'
        },
        {
          before: 'あれ？ミラーさん',
          answer: 'が',
          after: 'いませんね。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Ơ? Không thấy anh Miller đâu nhỉ.'
        }
      ],
      title: 'Điều đang thấy hoặc vừa nhận ra (N が V)',
      explanation:
        'Dùng が để nói điều mình đang thấy hoặc vừa nhận ra, hay gặp nhất là thời tiết: {雨|あめ}が {降|ふ}って います. Thấy hành lý nặng ({荷|に}{物|もつ}が {重|おも}いですね) hay thấy ai đó vắng mặt (ミラーさんが いませんね) cũng vậy. Còn khi nói tiếp về người hay vật đang được nhắc đến thì vẫn dùng は. Ví dụ: ミラーさんは {今|いま} {電|でん}{話|わ}を かけて います. Trả lời câu hỏi về người đó cũng dùng は. Ví dụ: いいえ、ミラーさんは いません.',
      examples: [
        { ja: '{雨|あめ}が{降|ふ}っています。', meaning: 'Trời đang mưa.' },
        { ja: 'ミラーさんがいませんね。', meaning: 'Không thấy anh Miller đâu nhỉ.' }
      ]
    },
    {
      pattern: 'すみませんが',
      flashcardSentences: [
        {
          ja: 'すみませんが、ボールペンを{貸|か}してください。',
          meaning: 'Xin lỗi, anh/chị cho tôi mượn cây bút bi với.'
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'すみませんが',
          after: '、{塩|しお}を{取|と}ってください。',
          distractors: ['すみませんでした', '{失|しつ}{礼|れい}します', 'ありがとうございます'],
          meaning: 'Xin lỗi, anh/chị lấy giúp tôi lọ muối với.'
        },
        {
          before: '',
          answer: '{失|しつ}{礼|れい}ですが',
          after: '、お{名|な}{前|まえ}は？',
          distractors: [
            '{失|しつ}{礼|れい}ですから',
            '{失|しつ}{礼|れい}ですね',
            '{失|しつ}{礼|れい}じゃありません'
          ],
          meaning: 'Xin lỗi, anh/chị tên là gì ạ? (hỏi thông tin riêng một cách lịch sự)'
        },
        {
          before: 'すみません',
          answer: 'が',
          after: '、もう{少|すこ}しゆっくり{話|はな}してください。',
          distractors: ['から', 'と', 'も'],
          meaning: 'Xin lỗi, anh/chị nói chậm hơn một chút nhé.'
        }
      ],
      title: 'Mở đầu lịch sự (すみませんが)',
      explanation:
        'すみませんが và {失|しつ}{礼|れい}ですが đều dùng để mở lời lịch sự, が ở đây không mang nghĩa "nhưng".\n- すみませんが: trước khi nhờ ai làm gì.\n- {失|しつ}{礼|れい}ですが: trước khi hỏi chuyện riêng như tên, tuổi.',

      examples: [
        {
          ja: 'すみませんが、{塩|しお}を{取|と}ってください。',
          meaning: 'Xin lỗi, anh/chị lấy giúp tôi lọ muối với.'
        },
        {
          ja: '{失|しつ}{礼|れい}ですが、お{名|な}{前|まえ}は？',
          meaning: 'Xin lỗi, anh/chị tên là gì ạ?'
        }
      ]
    }
  ]
};
