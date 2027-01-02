import type { Bilingual } from '@/i18n/bilingual.ts';
import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 14 (て形, 〜てください, 〜ています, 〜ましょうか). */
export const n5Lesson14: Lesson<Bilingual> = {
  id: 'lesson-14',
  number: 14,
  title: {
    vi: 'Hãy rẽ phải ở đây',
    en: 'Turn right here, please'
  },
  focus: {
    vi: 'Yêu cầu lịch sự với 〜てください, nói hành động đang diễn ra với 〜ています, và đề nghị giúp với 〜ましょうか.',
    en: 'Make polite requests with 〜てください, describe ongoing actions with 〜ています, and offer help with 〜ましょうか.'
  },
  vocab: [
    {
      word: 'つけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bật (đèn, điều hòa, ...)',
        en: 'to turn on (a light, an air conditioner, ...)'
      }
    },
    {
      word: '{消|け}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tắt (đèn, điều hòa, ...)',
        en: 'to turn off (a light, an air conditioner, ...)'
      }
    },
    {
      word: '{開|あ}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mở (cửa, cửa sổ, ...)',
        en: 'to open (a door, a window, ...)'
      }
    },
    {
      word: '{閉|し}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đóng (cửa, cửa sổ, ...)',
        en: 'to close (a door, a window, ...)'
      }
    },
    {
      word: '{急|いそ}ぎます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vội, làm nhanh lên (vì không có nhiều thời gian)',
        en: 'to hurry (because there is not much time)'
      }
    },
    {
      word: '{待|ま}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đợi, chờ',
        en: 'to wait'
      }
    },
    {
      word: '{持|も}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cầm, mang, xách (hành lý, túi, ...)',
        en: 'to hold, to carry (luggage, a bag, ...)'
      }
    },
    {
      word: '{取|と}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lấy, lấy giúp (muối, sách, ...). Khác 撮ります (chụp ảnh), chỉ giống cách đọc',
        en: 'to take, to pass (salt, a book, ...). Not 撮ります (to take a photo), which only sounds the same'
      }
    },
    {
      word: '{手|て}{伝|つだ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giúp, phụ giúp (仕事を〜: phụ giúp công việc)',
        en: 'to help, to give a hand (仕事を〜: to help with work)'
      }
    },
    {
      word: '{呼|よ}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gọi (taxi, bác sĩ, bạn bè, ...)',
        en: 'to call (a taxi, a doctor, a friend, ...)'
      }
    },
    {
      word: '{話|はな}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nói, nói chuyện (日本語を〜: nói tiếng Nhật, 友達と〜: nói chuyện với bạn bè)',
        en: 'to speak, to talk (日本語を〜: to speak Japanese, 友達と〜: to talk with a friend)'
      }
    },
    {
      word: '{使|つか}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dùng, sử dụng',
        en: 'to use'
      }
    },
    {
      word: '{止|と}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dừng, đỗ (車を〜: đỗ xe)',
        en: 'to stop, to park (車を〜: to park a car)'
      }
    },
    {
      word: '{見|み}せます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho xem, đưa ra cho xem (友達に 写真を〜: cho bạn bè xem ảnh)',
        en: 'to show (友達に 写真を〜: to show a friend a photo)'
      }
    },
    {
      word: '{教|おし}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho biết, chỉ cho (住所を〜: cho biết địa chỉ)',
        en: 'to tell, to show how (住所を〜: to tell someone an address)'
      }
    },
    {
      word: '{座|すわ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngồi (椅子に〜: ngồi ghế)',
        en: 'to sit down (椅子に〜: to sit on a chair)'
      }
    },
    {
      word: '{立|た}ちます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đứng, đứng dậy',
        en: 'to stand, to stand up'
      }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vào (喫茶店に〜: vào quán cà phê)',
        en: 'to enter, to go into (喫茶店に〜: to go into a cafe)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ra, ra khỏi (喫茶店を〜: ra khỏi quán cà phê)',
        en: 'to leave, to go out of (喫茶店を〜: to leave a cafe)'
      }
    },
    {
      word: '{降|ふ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'rơi (mưa, tuyết) (雨が〜: trời mưa)',
        en: 'to fall (rain, snow) (雨が〜: it rains)'
      }
    },
    {
      word: 'コピーします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'photocopy, sao chép',
        en: 'to photocopy, to copy'
      }
    },
    {
      word: '{電|でん}{気|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điện, đèn điện',
        en: 'electricity, electric light'
      }
    },
    {
      word: 'エアコン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'air conditioner - máy điều hòa (nhiệt độ)',
        en: 'air conditioner'
      }
    },
    {
      word: 'パスポート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'passport - hộ chiếu',
        en: 'passport'
      }
    },
    {
      word: '{名|な}{前|まえ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tên',
        en: 'name'
      }
    },
    {
      word: '{住|じゅう}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'địa chỉ',
        en: 'address'
      }
    },
    {
      word: '{地|ち}{図|ず}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bản đồ',
        en: 'map'
      }
    },
    {
      word: '{塩|しお}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'muối',
        en: 'salt'
      }
    },
    {
      word: '{砂|さ}{糖|とう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đường (gia vị)',
        en: 'sugar'
      }
    },
    {
      word: '{問|もん}{題|だい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'câu hỏi (trong bài thi, bài tập, ...); vấn đề',
        en: 'question (on a test, in an exercise, ...); problem'
      }
    },
    {
      word: '{答|こた}え',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'câu trả lời',
        en: 'answer'
      }
    },
    {
      word: '{読|よ}み{方|かた}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cách đọc',
        en: 'way of reading, how to read'
      }
    },
    {
      word: '〜{方|かた}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'cách ~ (bỏ ます, thêm 方: 使います → 使い方)',
        en: 'way of ~, how to ~ (drop ます, add 方: 使います → 使い方)'
      }
    },
    {
      word: 'まっすぐ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thẳng (đi theo một hướng, không rẽ)',
        en: 'straight (going in one direction without turning)'
      }
    },
    {
      word: 'ゆっくり',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'chậm, thong thả (nói kèm hành động: nói chậm, ăn chậm, ...); thoải mái (nghỉ ngơi, ...)',
        en: 'slowly, without rushing (with an action: speak slowly, eat slowly, ...); in a relaxed way (resting, ...)'
      }
    },
    {
      word: 'すぐ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'ngay, lập tức (すぐ 行きます: tôi đi ngay)',
        en: 'immediately, right away (すぐ 行きます: I will go right away)'
      }
    },
    {
      word: 'また',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'lại, lần nữa',
        en: 'again'
      }
    },
    {
      word: 'あとで',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'lát nữa, để sau',
        en: 'later, in a little while'
      }
    },
    {
      word: 'もう{少|すこ}し',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thêm một chút nữa',
        en: 'a little more'
      }
    },
    {
      word: 'もう〜',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thêm ~ nữa (もう一つ: thêm một cái nữa. Khác もう nghĩa là "đã, rồi")',
        en: '~ more, another ~ (もう一つ: one more. Not the もう that means "already")'
      }
    },
    {
      word: 'お{釣|つ}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền thừa, tiền thối lại',
        en: 'change (the money you get back)'
      }
    }
  ],
  phrases: [
    {
      word: 'さあ',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Nào! (khi thúc giục, khuyến khích ai đó)',
        en: 'Come on! (urging or encouraging someone)'
      }
    },
    {
      word: 'あれ？',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Ơ? (ngạc nhiên khi thấy điều lạ, khác あれ nghĩa là "cái kia")',
        en: 'Huh? (surprise at something odd; not the あれ that means "that one over there")'
      }
    },
    {
      word: '{信|しん}{号|ごう}を{右|みぎ}へ{曲|ま}がってください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị rẽ phải ở đèn giao thông nhé. (信号: đèn giao thông, 曲がります: rẽ, を chỉ chỗ mình rẽ)',
        en: 'Please turn right at the traffic light. (信号: traffic light, 曲がります: to turn; を marks the place where you turn)'
      }
    },
    {
      word: 'これでお{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi trả bằng tiền này ạ. (khi đưa tiền thanh toán)',
        en: 'Here you are. (said when you hand over money to pay)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson14-taxi',
      title: {
        vi: 'Đi taxi đến bảo tàng mỹ thuật',
        en: 'Taking a taxi to the art museum'
      },
      summary: {
        vi: 'Chị Karina đi taxi và chỉ đường cho tài xế.',
        en: 'Karina takes a taxi and gives the driver directions.'
      },
      speakers: [
        {
          id: 'karina',
          name: 'カリナ',
          gender: 'female'
        },
        {
          id: 'driver',
          name: '運転手',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'karina',
          ja: '{美|び}{術|じゅつ}{館|かん}までお{願|ねが}いします。',
          meaning: {
            vi: 'Cho tôi đến bảo tàng mỹ thuật.',
            en: 'To the art museum, please.'
          }
        },
        {
          speakerId: 'driver',
          ja: 'どの{美|び}{術|じゅつ}{館|かん}ですか？',
          meaning: {
            vi: 'Bảo tàng nào ạ?',
            en: 'Which art museum?'
          }
        },
        {
          speakerId: 'karina',
          ja: '{地|ち}{図|ず}を{見|み}せましょうか？',
          meaning: {
            vi: 'Tôi cho anh xem bản đồ nhé?',
            en: 'Shall I show you the map?'
          }
        },
        {
          speakerId: 'driver',
          ja: 'ええ、お{願|ねが}いします。……ああ、{駅|えき}の{近|ちか}くですね。',
          meaning: {
            vi: 'Vâng, chị cho tôi xem với. ... À, ở gần ga đúng không ạ?',
            en: "Yes, please. ...Oh, it's near the station, isn't it?"
          }
        },
        {
          speakerId: 'karina',
          ja: 'はい。すみませんが、{急|いそ}いでください。{４時|よじ}に{友|とも}{達|だち}に{会|あ}います。',
          meaning: {
            vi: 'Vâng. Xin lỗi, anh đi nhanh giúp tôi với. 4 giờ tôi phải gặp một người bạn.',
            en: "Yes. I'm sorry, but please hurry. I'm meeting a friend at 4 o'clock."
          }
        },
        {
          speakerId: 'driver',
          ja: 'はい、わかりました。',
          meaning: {
            vi: 'Vâng, được ạ.',
            en: 'All right.'
          }
        },
        {
          speakerId: 'karina',
          ja: 'すみません、あの{信|しん}{号|ごう}を{右|みぎ}へ{曲|ま}がってください。',
          meaning: {
            vi: 'Anh ơi, anh rẽ phải ở đèn giao thông kia nhé.',
            en: 'Excuse me, please turn right at that traffic light.'
          }
        },
        {
          speakerId: 'driver',
          ja: 'はい。……ここで{止|と}めましょうか？',
          meaning: {
            vi: 'Vâng ạ. ... Tôi dừng ở đây nhé?',
            en: 'All right. ...Shall I stop here?'
          }
        },
        {
          speakerId: 'karina',
          ja: 'いいえ、もう{少|すこ}しまっすぐ{行|い}ってください。……あの{白|しろ}いビルの{前|まえ}で{止|と}めてください。',
          meaning: {
            vi: 'Không, anh đi thẳng thêm một chút nữa. ... Anh dừng trước tòa nhà màu trắng kia nhé.',
            en: 'No, please go straight a little farther. ...Please stop in front of that white building.'
          }
        },
        {
          speakerId: 'driver',
          ja: 'はい。……{２,３００|にせんさんびゃく}{円|えん}です。',
          meaning: {
            vi: 'Vâng. ... Hết 2.300 yên ạ.',
            en: "All right. ...That's 2,300 yen."
          }
        },
        {
          speakerId: 'karina',
          ja: 'これでお{願|ねが}いします。',
          meaning: {
            vi: 'Tôi gửi tiền ạ.',
            en: 'Here you are.'
          }
        },
        {
          speakerId: 'driver',
          ja: 'お{釣|つ}りは{７００|ななひゃく}{円|えん}です。ありがとうございました。',
          meaning: {
            vi: 'Tiền thừa của chị là 700 yên ạ. Cảm ơn chị ạ.',
            en: 'Your change is 700 yen. Thank you very much.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson14-office',
      title: {
        vi: 'Chị Sato đang ở đâu?',
        en: 'Where is Ms. Sato?'
      },
      summary: {
        vi: 'Một đồng nghiệp đến tìm chị Sato và hỏi chị Kimura.',
        en: 'A coworker comes looking for Ms. Sato and asks Ms. Kimura.'
      },
      speakers: [
        {
          id: 'kimura',
          name: '木村',
          gender: 'female'
        },
        {
          id: 'colleague',
          name: '同僚',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'colleague',
          ja: 'すみません、{佐|さ}{藤|とう}さんはいますか？',
          meaning: {
            vi: 'Xin lỗi, chị Sato có ở đây không?',
            en: 'Excuse me, is Ms. Sato here?'
          }
        },
        {
          speakerId: 'kimura',
          ja: '{今|いま}、{２|に}{階|かい}でレポートをコピーしています。すぐ{来|き}ますよ。',
          meaning: {
            vi: 'Chị ấy đang photocopy báo cáo ở tầng 2. Chị ấy quay lại ngay thôi.',
            en: "She's photocopying a report on the second floor right now. She'll be back soon."
          }
        },
        {
          speakerId: 'colleague',
          ja: 'そうですか。じゃ、ここで{待|ま}ちます。',
          meaning: {
            vi: 'Vậy à. Thế tôi đợi ở đây.',
            en: "I see. Then I'll wait here."
          }
        },
        {
          speakerId: 'kimura',
          ja: '{電|でん}{話|わ}をかけましょうか？',
          meaning: {
            vi: 'Để tôi gọi điện cho chị ấy nhé?',
            en: 'Shall I give her a call?'
          }
        },
        {
          speakerId: 'colleague',
          ja: 'いいえ、けっこうです。{急|いそ}ぎませんから。',
          meaning: {
            vi: 'Không cần đâu. Tôi không vội.',
            en: "No, that's all right. I'm not in a hurry."
          }
        }
      ]
    },
    {
      id: 'conv-lesson14-help',
      title: {
        vi: 'Ở nhà ga',
        en: 'At the station'
      },
      summary: {
        vi: 'Lin gặp Ken đang mang hành lý nặng và ngỏ ý giúp.',
        en: 'Lin sees Ken with heavy luggage and offers to help.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{荷|に}{物|もつ}が{重|おも}いですね。{持|も}ちましょうか？',
          meaning: {
            vi: 'Hành lý nặng nhỉ. Tôi mang giúp bạn nhé?',
            en: "Your luggage is heavy, isn't it? Shall I carry it for you?"
          }
        },
        {
          speakerId: 'ken',
          ja: 'すみません。お{願|ねが}いします。',
          meaning: {
            vi: 'Cảm ơn bạn. Nhờ bạn nhé.',
            en: 'Thank you. Yes, please.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'あ、{雨|あめ}が{降|ふ}っていますね。タクシーを{呼|よ}びましょうか？',
          meaning: {
            vi: 'A, trời đang mưa kìa. Tôi gọi taxi nhé?',
            en: "Oh, it's raining. Shall I call a taxi?"
          }
        },
        {
          speakerId: 'ken',
          ja: 'いいえ、けっこうです。バスで{帰|かえ}ります。',
          meaning: {
            vi: 'Không cần đâu. Tôi về bằng xe buýt.',
            en: "No, thank you. I'll go home by bus."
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
          ja: 'ここに{名|な}{前|まえ}を{書|か}いてください。',
          meaning: {
            vi: 'Anh/Chị viết tên vào đây nhé.',
            en: 'Please write your name here.'
          }
        }
      ],
      clozes: [
        {
          before: 'ちょっと{待|ま}って',
          answer: 'ください',
          after: '。',
          distractors: ['います', 'あります', 'ましょう'],
          meaning: {
            vi: 'Anh/Chị đợi một chút nhé.',
            en: 'Please wait a moment.'
          }
        },
        {
          before: 'ボールペンで{名|な}{前|まえ}を',
          answer: '{書|か}いて',
          after: 'ください。',
          distractors: ['{書|か}きて', '{書|か}って', '{書|か}んで'],
          meaning: {
            vi: 'Anh/Chị viết tên bằng bút bi nhé.',
            en: 'Please write your name with a ballpoint pen.'
          }
        },
        {
          before: 'すみませんが、この{漢|かん}{字|じ}の{読|よ}み{方|かた}を',
          answer: '{教|おし}えて',
          after: 'ください。',
          distractors: ['{教|おし}えって', '{教|おし}えいて', '{教|おし}えんで'],
          meaning: {
            vi: 'Xin lỗi, anh/chị chỉ giúp tôi cách đọc chữ Hán này với.',
            en: 'Excuse me, please tell me how to read this kanji.'
          }
        }
      ],
      title: {
        vi: 'Nhờ, bảo ai làm gì',
        en: 'Asking or telling someone to do something'
      },
      explanation: {
        vi: 'Chia động từ sang thể て rồi thêm ください để nhờ hoặc chỉ dẫn lịch sự. Dù có ください, câu này vẫn có thể nghe như ra lệnh, nên khi nhờ ai hãy mở đầu bằng [すみませんが](n5-14: すみませんが). Mẫu này còn dùng để mời: どうぞ、{座|すわ}って ください (Mời anh/chị ngồi).',
        en: 'Change the verb to the て form and add ください to ask for something or give an instruction politely. Even with ください it can still sound like an order, so when you ask someone for a favor, start with [すみませんが](n5-14: すみませんが). This pattern is also used to invite someone to do something: どうぞ、{座|すわ}って ください (Please have a seat).'
      },
      link: {
        href: `${routes.guides.verbForms}#te`,
        label: {
          vi: 'Xem cách đổi từ thể ます sang thể て',
          en: 'See how to change the ます form to the て form'
        }
      },
      examples: [
        {
          ja: 'ちょっと{待|ま}ってください。',
          meaning: {
            vi: 'Anh/Chị đợi một chút nhé.',
            en: 'Please wait a moment.'
          }
        },
        {
          ja: 'ボールペンで{名|な}{前|まえ}を{書|か}いてください。',
          meaning: {
            vi: 'Anh/Chị viết tên bằng bút bi nhé.',
            en: 'Please write your name with a ballpoint pen.'
          }
        },
        {
          ja: 'もう{少|すこ}しゆっくり{話|はな}してください。',
          meaning: {
            vi: 'Anh/Chị nói chậm hơn một chút nhé.',
            en: 'Please speak a little more slowly.'
          }
        },
        {
          ja: 'すみませんが、この{漢|かん}{字|じ}の{読|よ}み{方|かた}を{教|おし}えてください。',
          meaning: {
            vi: 'Xin lỗi, anh/chị chỉ giúp tôi cách đọc chữ Hán này với.',
            en: 'Excuse me, please tell me how to read this kanji.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Nhận lời: ええ、いいですよ, hoặc はい、どうぞ khi đưa đồ cho người nhờ. Muốn từ chối nhẹ nhàng thì nói すみません、ちょっと…… rồi bỏ lửng.',
          en: 'To say yes: ええ、いいですよ, or はい、どうぞ when you hand something over. To refuse gently, say すみません、ちょっと…… and leave the sentence unfinished.'
        },
        examples: [
          {
            ja: 'すみませんが、ちょっと{手|て}{伝|つだ}ってください。',
            meaning: {
              vi: 'Xin lỗi, bạn giúp tôi một chút với.',
              en: 'Excuse me, please help me for a moment.'
            },
            dialogueGroup: 'qa-14-1-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: {
              vi: 'Ừ, được chứ.',
              en: 'Sure.'
            },
            dialogueGroup: 'qa-14-1-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-て います',
      flashcardSentences: [
        {
          ja: '{子|こ}どもたちは{公|こう}{園|えん}で{遊|あそ}んでいます。',
          meaning: {
            vi: 'Bọn trẻ đang chơi ở công viên.',
            en: 'The children are playing in the park.'
          }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは{今|いま}、{電|でん}{話|わ}をかけて',
          answer: 'います',
          after: '。',
          distractors: ['ください', 'あります', 'いません'],
          meaning: {
            vi: 'Bây giờ anh Miller đang gọi điện thoại.',
            en: 'Mr. Miller is making a phone call now.'
          }
        },
        {
          before: '{今|いま}、{雨|あめ}が',
          answer: '{降|ふ}って',
          after: 'いますか？',
          distractors: ['{降|ふ}りて', '{降|ふ}いて', '{降|ふ}んで'],
          meaning: {
            vi: 'Bây giờ trời có đang mưa không?',
            en: 'Is it raining now?'
          }
        },
        {
          before: '「{今|いま}、{何|なに}を',
          answer: 'していますか',
          after: '？」「{本|ほん}を{読|よ}んでいます。」',
          distractors: ['しますか', 'しましたか', 'しませんか'],
          meaning: {
            vi: 'Bây giờ anh/chị đang làm gì? - Tôi đang đọc sách.',
            en: "What are you doing now? - I'm reading a book."
          }
        }
      ],
      title: {
        vi: 'Đang làm gì',
        en: 'Doing something right now'
      },
      explanation: {
        vi: 'V-て います diễn tả hành động đang xảy ra. {食|た}べます là "thường ăn" hoặc "sẽ ăn", còn ngay lúc này thì phải nói {食|た}べて います (đang ăn).\n- Phủ định: 〜て いません (hiện không ~).\n- Quá khứ: 〜て いました (lúc đó đang ~).\nCũng dùng cho mưa, tuyết đang rơi: {雨|あめ}が {降|ふ}って います.',
        en: 'V-て います describes an action that is happening now. {食|た}べます means "I eat (usually)" or "I will eat". For right now you must say {食|た}べて います (I am eating).\n- Negative: 〜て いません (is not ~ing).\n- Past: 〜て いました (was ~ing).\nIt is also used for rain or snow that is falling: {雨|あめ}が {降|ふ}って います.'
      },

      examples: [
        {
          ja: 'ミラーさんは{今|いま}、{電|でん}{話|わ}をかけています。',
          meaning: {
            vi: 'Bây giờ anh Miller đang gọi điện thoại.',
            en: 'Mr. Miller is making a phone call now.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi đang làm gì: {何|なに}を して いますか. Trả lời bằng việc đang làm: {本|ほん}を {読|よ}んで います. Câu hỏi có hay không thì nhắc lại động từ: はい、{降|ふ}って います (có) hoặc いいえ、{降|ふ}って いません (không).',
          en: 'To ask what someone is doing: {何|なに}を して いますか. Answer with the action: {本|ほん}を {読|よ}んで います. For a yes/no question, repeat the verb: はい、{降|ふ}って います (yes) or いいえ、{降|ふ}って いません (no).'
        },
        examples: [
          {
            ja: '{今|いま}、{雨|あめ}が{降|ふ}っていますか？',
            meaning: {
              vi: 'Bây giờ trời có đang mưa không?',
              en: 'Is it raining now?'
            },

            dialogueGroup: 'qa-14-2-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'はい、{降|ふ}っています。',
            meaning: {
              vi: 'Có, trời đang mưa.',
              en: "Yes, it's raining."
            },

            dialogueGroup: 'qa-14-2-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          },
          {
            ja: 'ミラーさんは{今|いま}、{電|でん}{話|わ}をかけていますか？',
            meaning: {
              vi: 'Bây giờ anh Miller có đang gọi điện thoại không?',
              en: 'Is Mr. Miller making a phone call now?'
            },

            dialogueGroup: 'qa-14-2-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、かけていません。',
            meaning: {
              vi: 'Không, bây giờ anh ấy không gọi.',
              en: "No, he isn't."
            },

            dialogueGroup: 'qa-14-2-2',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-ましょうか',
      flashcardSentences: [
        {
          ja: '{窓|まど}を{開|あ}けましょうか？',
          meaning: {
            vi: 'Để tôi mở cửa sổ nhé?',
            en: 'Shall I open the window?'
          }
        },
        {
          ja: 'ええ、お{願|ねが}いします。',
          meaning: {
            vi: 'Vâng, nhờ anh/chị ạ. (trả lời câu "Để tôi mở cửa sổ nhé?")',
            en: 'Yes, please. (answer to "Shall I open the window?")'
          }
        },
        {
          ja: 'いいえ、けっこうです。',
          meaning: {
            vi: 'Không cần đâu ạ. (trả lời câu "Để tôi mở cửa sổ nhé?")',
            en: 'No, thank you. (answer to "Shall I open the window?")'
          }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで{迎|むか}えに{行|い}き',
          answer: 'ましょうか',
          after: '？',
          distractors: ['ましょう', 'ませんか', 'ました'],
          meaning: {
            vi: 'Để tôi ra ga đón anh/chị nhé? (đề nghị giúp)',
            en: 'Shall I go to the station to pick you up? (an offer)'
          }
        },
        {
          before: '{荷|に}{物|もつ}を',
          answer: '{持|も}ち',
          after: 'ましょうか？',
          distractors: ['{持|も}ちます', '{持|も}って', '{持|も}ちて'],
          meaning: {
            vi: 'Để tôi mang hành lý giúp anh/chị nhé?',
            en: 'Shall I carry your luggage?'
          }
        },
        {
          before: '「エアコンをつけましょうか？」「ええ、',
          answer: 'お{願|ねが}いします',
          after: '。」',
          distractors: ['けっこうです', 'いただきます', 'どういたしまして'],
          meaning: {
            vi: 'Để tôi bật điều hòa nhé? - Vâng, nhờ anh/chị ạ.',
            en: 'Shall I turn on the air conditioner? - Yes, please.'
          }
        }
      ],
      title: {
        vi: 'Đề nghị làm giúp',
        en: 'Offering to help'
      },
      explanation: {
        vi: 'Bỏ ます rồi thêm ましょうか ({持|も}ちます → {持|も}ちましょうか) để đề nghị làm gì đó giúp người nghe.\n- V-ましょうか ở đây: tôi làm giúp bạn.\n- [V-ましょう](n5-6: V ましょう): chúng ta cùng làm.\n- [V-ませんか](n5-6: V ませんか): mời bạn cùng làm với tôi.',
        en: "Drop ます and add ましょうか ({持|も}ちます → {持|も}ちましょうか) to offer to do something for the listener.\n- V-ましょうか here: I will do it for you.\n- [V-ましょう](n5-6: V ましょう): let's do it together.\n- [V-ませんか](n5-6: V ませんか): I am inviting you to do it with me."
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Nhận lời thì nói お{願|ねが}いします, từ chối lịch sự thì nói いいえ、けっこうです. Muốn nói rõ cần giúp thế nào thì dùng [V-て ください](n5-14: V-て ください). Ví dụ: ええ、{少|すこ}し {開|あ}けて ください (Vâng, anh/chị mở một chút thôi).',
          en: 'To accept, say お{願|ねが}いします. To refuse politely, say いいえ、けっこうです. To say how you want the help, use [V-て ください](n5-14: V-て ください). For example: ええ、{少|すこ}し {開|あ}けて ください (Yes, please open it a little).'
        },

        examples: [
          {
            ja: '{駅|えき}まで{迎|むか}えに{行|い}きましょうか？',
            meaning: {
              vi: 'Để tôi ra ga đón chị nhé?',
              en: 'Shall I go to the station to pick you up?'
            },

            dialogueGroup: 'qa-14-3-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'ありがとうございます。お{願|ねが}いします。',
            meaning: {
              vi: 'Cảm ơn anh. Nhờ anh nhé.',
              en: 'Thank you. Yes, please.'
            },

            dialogueGroup: 'qa-14-3-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{荷|に}{物|もつ}を{持|も}ちましょうか？',
            meaning: {
              vi: 'Để tôi mang hành lý giúp chị nhé?',
              en: 'Shall I carry your luggage?'
            },

            dialogueGroup: 'qa-14-3-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、けっこうです。タクシーで{帰|かえ}ります。',
            meaning: {
              vi: 'Không cần đâu. Tôi về bằng taxi.',
              en: "No, thank you. I'll go home by taxi."
            },

            dialogueGroup: 'qa-14-3-2',
            speaker: {
              name: 'キム',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N が V',
      flashcardSentences: [
        {
          ja: 'あ、バスが{来|き}ました。',
          meaning: {
            vi: 'A, xe buýt đến rồi.',
            en: 'Oh, the bus is here.'
          }
        }
      ],
      clozes: [
        {
          before: '{雨|あめ}',
          answer: 'が',
          after: '{降|ふ}っています。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Trời đang mưa.',
            en: "It's raining."
          }
        },
        {
          before: '{荷|に}{物|もつ}',
          answer: 'が',
          after: '{重|おも}いですね。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Hành lý nặng nhỉ.',
            en: "Your luggage is heavy, isn't it?"
          }
        },
        {
          before: 'あれ？ミラーさん',
          answer: 'が',
          after: 'いませんね。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Ơ? Không thấy anh Miller đâu nhỉ.',
            en: "Huh? Mr. Miller isn't here."
          }
        }
      ],
      title: {
        vi: 'Điều đang thấy, vừa nhận ra',
        en: 'What you see or have just noticed'
      },
      explanation: {
        vi: 'Dùng khi nói ra điều mình đang thấy hoặc vừa nhận ra, hay gặp nhất là khi nói về thời tiết. Người hay vật mình thấy đi với が, vì cả câu là tin mới: trước đó chưa ai nhắc đến nó.\nSau が thường là động từ. Điều mình nhận ra là một tính chất thì sau が là tính từ: {荷|に}{物|もつ}が {重|おも}いですね (hành lý nặng nhỉ).\nLưu ý: người hay vật đã được nhắc đến thì vẫn dùng は như các bài trước, như khi hai người đang nói về họ, hay khi trả lời câu hỏi về họ.\nVí dụ: ミラーさんは いますか → いいえ、ミラーさんは いません.',
        en: "Use this to say what you see or have just noticed, most often about the weather. The person or thing you see takes が, because the whole sentence is new information: nobody has mentioned it before.\nAfter が there is usually a verb. When what you notice is a quality, an adjective comes after が: {荷|に}{物|もつ}が {重|おも}いですね (this luggage is heavy, isn't it?).\nNote: a person or thing that has already come up still takes は, as in earlier lessons, for example when two people are talking about them, or when you answer a question about them.\nExample: ミラーさんは いますか → いいえ、ミラーさんは いません."
      },
      examples: [
        {
          ja: '{雨|あめ}が{降|ふ}っています。',
          meaning: {
            vi: 'Trời đang mưa.',
            en: "It's raining."
          }
        },
        {
          ja: 'ミラーさんがいませんね。',
          meaning: {
            vi: 'Không thấy anh Miller đâu nhỉ.',
            en: "Mr. Miller isn't here, is he?"
          }
        }
      ]
    },
    {
      pattern: 'すみませんが',
      flashcardSentences: [
        {
          ja: 'すみませんが、ボールペンを{貸|か}してください。',
          meaning: {
            vi: 'Xin lỗi, anh/chị cho tôi mượn cây bút bi với.',
            en: 'Excuse me, please lend me a ballpoint pen.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'すみませんが',
          after: '、{塩|しお}を{取|と}ってください。',
          distractors: ['すみませんでした', '{失|しつ}{礼|れい}します', 'ありがとうございます'],
          meaning: {
            vi: 'Xin lỗi, anh/chị lấy giúp tôi lọ muối với.',
            en: 'Excuse me, please pass the salt.'
          }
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
          meaning: {
            vi: 'Xin lỗi, anh/chị tên là gì ạ? (hỏi thông tin riêng một cách lịch sự)',
            en: 'Excuse me, may I ask your name? (asking politely about something personal)'
          }
        },
        {
          before: 'すみません',
          answer: 'が',
          after: '、もう{少|すこ}しゆっくり{話|はな}してください。',
          distractors: ['から', 'と', 'も'],
          meaning: {
            vi: 'Xin lỗi, anh/chị nói chậm hơn một chút nhé.',
            en: 'Excuse me, please speak a little more slowly.'
          }
        }
      ],
      title: {
        vi: 'Mở lời lịch sự',
        en: 'Opening politely'
      },
      explanation: {
        vi: 'すみませんが và {失|しつ}{礼|れい}ですが đều dùng để mở lời lịch sự, が ở đây không mang nghĩa "nhưng".\n- すみませんが: trước khi nhờ ai làm gì.\n- {失|しつ}{礼|れい}ですが: trước khi hỏi chuyện riêng như tên, tuổi.',
        en: 'すみませんが and {失|しつ}{礼|れい}ですが both open a sentence politely. The が here does not mean "but".\n- すみませんが: before you ask someone to do something.\n- {失|しつ}{礼|れい}ですが: before you ask about something personal, such as a name or an age.'
      },

      examples: [
        {
          ja: 'すみませんが、{塩|しお}を{取|と}ってください。',
          meaning: {
            vi: 'Xin lỗi, anh/chị lấy giúp tôi lọ muối với.',
            en: 'Excuse me, please pass the salt.'
          }
        },
        {
          ja: '{失|しつ}{礼|れい}ですが、お{名|な}{前|まえ}は？',
          meaning: {
            vi: 'Xin lỗi, anh/chị tên là gì ạ?',
            en: 'Excuse me, may I ask your name?'
          }
        }
      ]
    }
  ]
};
