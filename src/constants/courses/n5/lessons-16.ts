import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 16 (て形 chaining, どうやって, どの/どれ, body parts). */
export const n5Lesson16: Lesson = {
  id: 'lesson-16',
  number: 16,
  title: {
    en: 'I wake up, eat, and go to work',
    vi: 'Sáng dậy, ăn rồi đi làm'
  },
  focus: {
    en: 'Chain actions with the て-form, ask how with どうやって, choose with どの/どれ, and describe parts of the body.',
    vi: 'Nối hành động bằng thể て, hỏi cách làm với どうやって, chọn với どの/どれ, và miêu tả bộ phận cơ thể.'
  },
  vocab: [
    {
      word: '{乗|の}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to ride, to get on (電車に～: get on a train)',
        vi: 'lên (電車に～: lên tàu điện)'
      }
    },
    {
      word: '{降|お}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to get off (電車を～: get off a train)',
        vi: 'xuống (電車を～: xuống tàu điện)'
      }
    },
    {
      word: '{乗|の}り{換|か}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to transfer (trains, buses)', vi: 'chuyển tàu, chuyển xe' }
    },
    {
      word: '{浴|あ}びます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to take (a shower) (シャワーを～: take a shower)',
        vi: 'tắm (シャワーを～: tắm vòi sen)'
      }
    },
    {
      word: '{入|い}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to put in', vi: 'bỏ vào, cho vào' }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to take out, to hand over', vi: 'lấy ra, đưa ra' }
    },
    {
      word: '{下|お}ろします',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to withdraw (money) (お金を～: withdraw money)',
        vi: 'rút (お金を～: rút tiền)'
      }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to enter (大学に～: enter a university)',
        vi: 'vào (大学に～: vào trường đại học)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to leave, to graduate from (大学を～: leave/graduate from a university)',
        vi: 'ra, tốt nghiệp (大学を～: ra khỏi/tốt nghiệp đại học)'
      }
    },
    {
      word: '{押|お}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to push, to press (a button)', vi: 'ấn, bấm (nút)' }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to drink', vi: 'uống' }
    },
    {
      word: '{始|はじ}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to begin, to start', vi: 'bắt đầu' }
    },
    {
      word: '{見|けん}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to visit (a place) for observation', vi: 'tham quan, đi xem' }
    },
    {
      word: '{電|でん}{話|わ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to call (on the phone)', vi: 'gọi điện thoại' }
    },
    {
      word: '{若|わか}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'young', vi: 'trẻ' }
    },
    {
      word: '{長|なが}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'long', vi: 'dài' }
    },
    {
      word: '{短|みじか}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'short', vi: 'ngắn' }
    },
    {
      word: '{明|あか}るい',
      partOfSpeech: 'adjective',
      meaning: { en: 'bright (light, personality)', vi: 'sáng, vui vẻ' }
    },
    {
      word: '{暗|くら}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'dark', vi: 'tối, thiếu ánh sáng' }
    },
    {
      word: '{体|からだ}',
      partOfSpeech: 'noun',
      meaning: { en: 'body', vi: 'cơ thể' }
    },
    {
      word: '{頭|あたま}',
      partOfSpeech: 'noun',
      meaning: { en: 'head', vi: 'đầu (bộ phận cơ thể)' }
    },
    {
      word: '{髪|かみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'hair (on the head)', vi: 'tóc' }
    },
    {
      word: '{顔|かお}',
      partOfSpeech: 'noun',
      meaning: { en: 'face', vi: 'khuôn mặt' }
    },
    {
      word: '{目|め}',
      partOfSpeech: 'noun',
      meaning: { en: 'eye', vi: 'mắt' }
    },
    {
      word: '{耳|みみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'ear', vi: 'tai (cơ thể)' }
    },
    {
      word: '{口|くち}',
      partOfSpeech: 'noun',
      meaning: { en: 'mouth', vi: 'miệng' }
    },
    {
      word: '{歯|は}',
      partOfSpeech: 'noun',
      meaning: { en: 'tooth', vi: 'răng' }
    },
    {
      word: 'おなか',
      partOfSpeech: 'noun',
      meaning: { en: 'stomach, belly', vi: 'bụng' }
    },
    {
      word: '{足|あし}',
      partOfSpeech: 'noun',
      meaning: { en: 'leg, foot', vi: 'chân' }
    },
    {
      word: '{背|せ}',
      partOfSpeech: 'noun',
      meaning: { en: 'height, stature; back', vi: 'dáng, chiều cao; lưng' }
    },
    {
      word: 'サービス',
      partOfSpeech: 'noun',
      meaning: { en: 'service', vi: 'service - dịch vụ' }
    },
    {
      word: 'ジョギング',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'jogging (～を します: go jogging)',
        vi: 'jogging - chạy bộ (～を します: đi chạy bộ)'
      }
    },
    {
      word: 'シャワー',
      partOfSpeech: 'noun',
      meaning: { en: 'shower', vi: 'shower - vòi sen, tắm vòi sen' }
    },
    {
      word: '{緑|みどり}',
      partOfSpeech: 'noun',
      meaning: { en: 'green (color)', vi: 'màu xanh lá' }
    },
    {
      word: 'お{寺|てら}',
      partOfSpeech: 'noun',
      meaning: { en: 'Buddhist temple', vi: 'chùa' }
    },
    {
      word: '{神|じん}{社|じゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'Shinto shrine', vi: 'đền thờ đạo Thần' }
    },
    {
      word: '～{番|ばん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'number ~ (bus, etc.)', vi: 'số ~ (xe buýt, v.v.)' }
    },
    {
      word: 'どうやって',
      partOfSpeech: 'adverb',
      meaning: { en: 'how (method)', vi: 'bằng cách nào, làm sao' }
    },
    {
      word: 'どの～',
      partOfSpeech: 'determiner',
      meaning: { en: 'which ~ (before a noun)', vi: 'cái ~ nào (trước danh từ)' }
    },
    {
      word: 'どれ',
      partOfSpeech: 'pronoun',
      meaning: { en: 'which one (standalone)', vi: 'cái nào (đứng một mình)' }
    }
  ],
  phrases: [
    {
      word: 'すごい ですね。',
      partOfSpeech: 'expression',
      meaning: { en: 'That is amazing!', vi: 'Giỏi quá!/Hay quá!' }
    },
    {
      word: 'いいえ、まだまだ です。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'No, I still have a long way to go. (humble reply to praise)',
        vi: 'Không, còn kém lắm. (khiêm tốn khi được khen)'
      }
    },
    {
      word: 'お{引|ひ}き{出|だ}し ですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Are you withdrawing money?', vi: 'Anh/Chị rút tiền phải không?' }
    },
    {
      word: 'まず',
      partOfSpeech: 'adverb',
      meaning: { en: 'first (of all)', vi: 'trước hết, đầu tiên' }
    },
    {
      word: '{次|つぎ}に',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'next (the next step, when listing steps)',
        vi: 'tiếp đến, bước tiếp theo (khi kể các bước)'
      }
    },
    {
      word: 'キャッシュカード',
      partOfSpeech: 'noun',
      meaning: { en: 'cash card, ATM card', vi: 'cash card - thẻ ATM' }
    },
    {
      word: '{暗|あん}{証|しょう}{番|ばん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: { en: 'PIN (personal identification number)', vi: 'mã PIN' }
    },
    {
      word: '{金|きん}{額|がく}',
      partOfSpeech: 'noun',
      meaning: { en: 'amount of money', vi: 'số tiền' }
    },
    {
      word: '{確|かく}{認|にん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'confirmation', vi: 'xác nhận' }
    },
    {
      word: '{確|かく}{認|にん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to confirm', vi: 'xác nhận' }
    },
    {
      word: 'ボタン',
      partOfSpeech: 'noun',
      meaning: { en: 'button', vi: 'nút bấm' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson16-atm',
      title: { en: 'At the ATM', vi: 'Ở máy ATM' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません。{使|つか}い{方|かた}を {教|おし}えて ください。',
          meaning: {
            en: 'Excuse me. Please show me how to use it.',
            vi: 'Xin lỗi. Làm ơn chỉ cho tôi cách dùng.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'お{引|ひ}き{出|だ}しですか。',
          meaning: { en: 'Are you withdrawing money?', vi: 'Anh rút tiền phải không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、10,000{円|えん} {下|お}ろしたいです。',
          meaning: {
            en: 'Yes, I want to withdraw 10,000 yen.',
            vi: 'Vâng, tôi muốn rút 10.000 yen.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'まず、キャッシュカードを {入|い}れて ください。',
          meaning: {
            en: 'First, please insert your cash card.',
            vi: 'Trước hết, anh hãy cho thẻ ATM vào.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{次|つぎ}に、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を {入|い}れて、{金|きん}{額|がく}を {押|お}してください。',
          meaning: {
            en: 'Next, enter your PIN and press the amount.',
            vi: 'Tiếp theo, nhập mã PIN rồi bấm số tiền.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{最|さい}{後|ご}に「{確|かく}{認|にん}」ボタンを {押|お}してください。',
          meaning: {
            en: 'Finally, please press the "Confirm" button.',
            vi: 'Cuối cùng, anh hãy bấm nút "Xác nhận".'
          }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。ありがとう ございます。',
          meaning: {
            en: 'I understand. Thank you very much.',
            vi: 'Tôi hiểu rồi. Cảm ơn anh/chị.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson16-bus',
      title: { en: 'Which bus to take', vi: 'Đi xe buýt nào' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'passerby', name: '通行人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{大|だい}{学|がく}{前|まえ}まで どうやって {行|い}きますか。',
          meaning: {
            en: 'Excuse me. How do I get to Daigakumae?',
            vi: 'Xin lỗi. Làm sao để đến Daigakumae?'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'JRの {駅|えき}まで {歩|ある}いて、{電|でん}{車|しゃ}に {乗|の}って ください。',
          meaning: {
            en: 'Walk to the JR station and get on a train.',
            vi: 'Anh đi bộ đến ga JR, rồi lên tàu điện.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}って ください。',
          meaning: {
            en: 'Transfer at Umeda, then get on bus number 8.',
            vi: 'Chuyển tàu ở Umeda, rồi lên xe buýt số 8.'
          }
        },
        {
          speakerId: 'lin',
          ja: '8{番|ばん}ですね。{大|だい}{学|がく}{前|まえ}で {降|お}りますか。',
          meaning: {
            en: 'Bus number 8, right? Do I get off at Daigakumae?',
            vi: 'Xe số 8 nhỉ. Tôi xuống ở Daigakumae à?'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'はい。あの {緑|みどり}の {看|かん}{板|ばん}の {前|まえ}です。',
          meaning: {
            en: 'Yes. It is in front of that green sign.',
            vi: 'Vâng. Ngay trước biển báo màu xanh lá kia.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'どうも ありがとう ございました。',
          meaning: { en: 'Thank you very much.', vi: 'Cảm ơn anh/chị nhiều.' }
        }
      ]
    },
    {
      id: 'conv-lesson16-praise',
      title: { en: 'After the festival', vi: 'Sau lễ hội' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: '{雪|ゆき}{祭|まつ}り、すごいですね。{日|に}{本|ほん}{語|ご}も {上|じょう}{手|ず}ですね。',
          meaning: {
            en: 'The Snow Festival is amazing. Your Japanese is great too.',
            vi: 'Lễ hội tuyết hay quá. Tiếng Nhật của bạn cũng giỏi nhỉ.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'いいえ、まだまだです。',
          meaning: {
            en: 'No, I still have a long way to go.',
            vi: 'Không, còn kém lắm.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'ユキさんは {髪|かみ}が {長|なが}くて、{目|め}が {明|あか}るいですね。',
          meaning: {
            en: 'Yuki, your hair is long and your eyes are bright.',
            vi: 'Yuki, tóc bạn dài và mắt sáng nhỉ.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ありがとう。{私|わたし}も トムさんの {背|せ}が {高|たか}いと {思|おも}います。',
          meaning: {
            en: 'Thank you. I think you are tall too, Tom.',
            vi: 'Cảm ơn. Tôi cũng thấy Tom cao.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V1-て、V2-て、V3',
      flashcardSentences: [
        {
          ja: '{朝|あさ} {起|お}きて、{顔|かお}を {洗|あら}って、コーヒーを {飲|の}みます。',
          meaning: {
            en: 'In the morning I get up, wash my face and drink coffee.',
            vi: 'Buổi sáng tôi thức dậy, rửa mặt rồi uống cà phê.'
          }
        }
      ],
      clozes: [
        {
          before: 'シャワーを ',
          answer: '{浴|あ}びて',
          after: '、{朝|あさ}ごはんを {食|た}べて、{会|かい}{社|しゃ}へ {行|い}きます。',
          distractors: ['{浴|あ}びって', '{浴|あ}びます', '{浴|あ}びで'],
          meaning: {
            en: 'I take a shower, eat breakfast and go to work.',
            vi: 'Tôi tắm, ăn sáng rồi đi làm.'
          }
        },
        {
          before: '{電|でん}{車|しゃ}に ',
          answer: '{乗|の}って',
          after: '、{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}ります。',
          distractors: ['{乗|の}りて', '{乗|の}んで', '{乗|の}ります'],
          meaning: {
            en: 'I take the train, change at Umeda and take the number 8 bus.',
            vi: 'Tôi lên tàu điện, đổi tàu ở Umeda rồi đi xe buýt số 8.'
          }
        },
        {
          before:
            'カードを {入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を {入|い}れて、{金|きん}{額|がく}を ',
          answer: '{押|お}します',
          after: '。',
          distractors: ['{押|お}して', '{押|お}しって', '{押|お}しました'],
          meaning: {
            en: 'Insert the card, enter the PIN and press the amount.',
            vi: 'Đưa thẻ vào, nhập mã PIN rồi bấm số tiền.'
          }
        }
      ],
      highlights: ['て'],
      title: { en: 'Action sequence (V-て、V-て、V)', vi: 'Chuỗi hành động (V-て、V-て、V)' },
      explanation: {
        en: 'Link verbs in the order things happen: drop ます, add て, and connect with commas. Only the last verb takes the tense ending (ます, ました, etc.).',
        vi: 'Nối các động từ theo thứ tự xảy ra: bỏ ます, thêm て, nối bằng dấu phẩy. Chỉ động từ cuối mang thì (ます, ました, v.v.).'
      },
      examples: [
        {
          ja: 'シャワーを {浴|あ}びて、{朝|あさ}ごはんを {食|た}べて、{会|かい}{社|しゃ}へ {行|い}きます。',
          meaning: {
            en: 'I take a shower, eat breakfast, and go to the office.',
            vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.'
          }
        },
        {
          ja: '{電|でん}{車|しゃ}に {乗|の}って、{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}ります。',
          meaning: {
            en: 'I get on a train, transfer at Umeda, and take bus number 8.',
            vi: 'Tôi lên tàu điện, chuyển tàu ở Umeda, rồi lên xe buýt số 8.'
          }
        },
        {
          ja: 'カードを {入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を {入|い}れて、{金|きん}{額|がく}を {押|お}します。',
          meaning: {
            en: 'I insert the card, enter the PIN, and press the amount.',
            vi: 'Tôi cho thẻ vào, nhập mã PIN, rồi bấm số tiền.'
          }
        }
      ]
    },
    {
      pattern: 'い-adj-くて、い-adj',
      flashcardSentences: [
        {
          ja: 'この カメラは {小|ちい}さくて、{軽|かる}いです。',
          meaning: { en: 'This camera is small and light.', vi: 'Chiếc máy ảnh này nhỏ và nhẹ.' }
        }
      ],
      clozes: [
        {
          before: 'この {部|へ}{屋|や}は ',
          answer: '{明|あか}るくて',
          after: '、{広|ひろ}いです。',
          distractors: ['{明|あか}るいで', '{明|あか}るいて', '{明|あか}るで'],
          meaning: { en: 'This room is bright and spacious.', vi: 'Căn phòng này sáng và rộng.' }
        },
        {
          before: '{髪|かみ}が ',
          answer: '{長|なが}くて',
          after: '、{目|め}が {大|おお}きいです。',
          distractors: ['{長|なが}いで', '{長|なが}いくて', '{長|なが}いて'],
          meaning: { en: 'She has long hair and big eyes.', vi: 'Tóc dài và mắt to.' }
        },
        {
          before: '{道|みち}が ',
          answer: '{暗|くら}くて',
          after: '、{少|すこ}し こわいです。',
          distractors: ['{暗|くら}いで', '{暗|くら}いて', '{暗|くら}で'],
          meaning: { en: 'The road is dark and a little scary.', vi: 'Đường tối nên hơi sợ.' }
        }
      ],
      highlights: ['くて'],
      title: { en: 'i-adjective chain (〜くて、〜)', vi: 'Nối tính từ い (〜くて、〜)' },
      explanation: {
        en: 'Drop い from an i-adjective and add くて to link adjectives. Only the last adjective carries the ending (です, でした, etc.).',
        vi: 'Bỏ い của tính từ い, thêm くて để nối. Chỉ tính từ cuối mang kết thúc câu (です, でした, v.v.).'
      },
      examples: [
        {
          ja: 'この {部|へ}{屋|や}は {明|あか}るくて、{広|ひろ}いです。',
          meaning: {
            en: 'This room is bright and spacious.',
            vi: 'Căn phòng này sáng và rộng.'
          }
        },
        {
          ja: '{髪|かみ}が {長|なが}くて、{目|め}が {大|おお}きいです。',
          meaning: {
            en: 'Her hair is long and her eyes are big.',
            vi: 'Tóc cô ấy dài và mắt to.'
          }
        },
        {
          ja: '{道|みち}が {暗|くら}くて、{少|すこ}し こわいです。',
          meaning: {
            en: 'The road is dark and a little scary.',
            vi: 'Đường tối và hơi đáng sợ.'
          }
        }
      ]
    },
    {
      pattern: 'な-adj/N で、～',
      flashcardSentences: [
        {
          ja: '{奈|な}{良|ら}は {静|しず}かで、きれいな {町|まち}です。',
          meaning: {
            en: 'Nara is a quiet, pretty town.',
            vi: 'Nara là một thành phố yên tĩnh và đẹp.'
          }
        },
        {
          ja: 'ミラーさんは アメリカ{人|じん}で、エンジニアです。',
          meaning: {
            en: 'Mr. Miller is American and an engineer.',
            vi: 'Anh Miller là người Mỹ, làm kỹ sư.'
          }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは {会|かい}{社|しゃ}{員|いん}',
          answer: 'で',
          after: '、28{歳|さい}です。',
          distractors: ['て', 'くて', 'が'],
          meaning: {
            en: 'Mr. Miller is a company employee and is 28.',
            vi: 'Anh Miller là nhân viên công ty, 28 tuổi.'
          }
        },
        {
          before: 'この {町|まち}は ',
          answer: '{静|しず}かで',
          after: '、きれいです。',
          distractors: ['{静|しず}かくて', '{静|しず}かな', '{静|しず}かて'],
          meaning: { en: 'This town is quiet and pretty.', vi: 'Thị trấn này yên tĩnh và đẹp.' }
        },
        {
          before: '{私|わたし}の {友|とも}{達|だち}は {学|がく}{生|せい}',
          answer: 'で',
          after: '、{若|わか}いです。',
          distractors: ['て', 'くて', 'の'],
          meaning: { en: 'My friend is a student and young.', vi: 'Bạn tôi là sinh viên, còn trẻ.' }
        }
      ],
      highlights: ['で'],
      title: {
        en: 'Na-adjective/noun chain (N/な-adj で、～)',
        vi: 'Nối danh từ/tính từ な (N/な-adj で、～)'
      },
      explanation: {
        en: 'Use で after a na-adjective or noun to link qualities or roles. Only the final predicate carries the tense ending.',
        vi: 'Dùng で sau tính từ な hoặc danh từ để nối đặc điểm hoặc vai trò. Chỉ vế cuối mang thì.'
      },
      examples: [
        {
          ja: 'ミラーさんは {会|かい}{社|しゃ}{員|いん}で、28{歳|さい}です。',
          meaning: {
            en: 'Mr. Miller is a company employee and 28 years old.',
            vi: 'Anh Miller là nhân viên công ty và 28 tuổi.'
          }
        },
        {
          ja: 'この {町|まち}は {静|しず}かで、きれいです。',
          meaning: {
            en: 'This town is quiet and beautiful.',
            vi: 'Thị trấn này yên tĩnh và đẹp.'
          }
        },
        {
          ja: '{私|わたし}の {友|とも}{達|だち}は {学|がく}{生|せい}で、{若|わか}いです。',
          meaning: {
            en: 'My friend is a student and young.',
            vi: 'Bạn tôi là sinh viên và còn trẻ.'
          }
        }
      ]
    },
    {
      pattern: 'V1-てから、V2',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}を してから、テレビを {見|み}ます。',
          meaning: {
            en: 'I watch TV after doing my homework. (stress the order: finish one, then the other)',
            vi: 'Làm bài tập xong tôi mới xem tivi. (nhấn vào thứ tự: xong việc này mới làm việc kia)'
          }
        }
      ],
      clozes: [
        {
          before: 'シャワーを {浴|あ}び',
          answer: 'てから',
          after: '、ジョギングを します。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: { en: 'I go jogging after taking a shower.', vi: 'Tắm xong tôi mới đi chạy bộ.' }
        },
        {
          before: '{大|だい}{学|がく}を {出|で}',
          answer: 'てから',
          after: '、この {会|かい}{社|しゃ}で {働|はたら}いています。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: {
            en: 'Since graduating from university, I have worked at this company.',
            vi: 'Sau khi tốt nghiệp đại học, tôi làm việc ở công ty này.'
          }
        },
        {
          before: 'お{寺|てら}を {見|けん}{学|がく}し',
          answer: 'てから',
          after: '、{神|じん}{社|じゃ}へ {行|い}きます。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: {
            en: 'After visiting the temple, we go to the shrine.',
            vi: 'Tham quan chùa xong rồi đi đến đền thờ.'
          }
        }
      ],
      highlights: ['て', 'から'],
      title: { en: 'After doing (V-てから、V)', vi: 'Sau khi ~ (V-てから、V)' },
      explanation: {
        en: 'V-てから shows the second action happens after the first is finished. Emphasizes sequence more than a simple て chain.',
        vi: 'V-てから cho biết hành động thứ hai xảy ra sau khi hành động thứ nhất hoàn tất. Nhấn mạnh trình tự hơn chuỗi て đơn thuần.'
      },
      examples: [
        {
          ja: 'シャワーを {浴|あ}びてから、ジョギングを します。',
          meaning: {
            en: 'After taking a shower, I go jogging.',
            vi: 'Sau khi tắm vòi sen, tôi đi chạy bộ.'
          }
        },
        {
          ja: '{大|だい}{学|がく}を {出|で}てから、この {会|かい}{社|しゃ}で {働|はたら}いています。',
          meaning: {
            en: 'After graduating from university, I have worked at this company.',
            vi: 'Sau khi tốt nghiệp đại học, tôi làm ở công ty này.'
          }
        },
        {
          ja: 'お{寺|てら}を {見|けん}{学|がく}してから、{神|じん}{社|じゃ}へ {行|い}きます。',
          meaning: {
            en: 'After visiting the temple, I will go to the shrine.',
            vi: 'Sau khi tham quan chùa, tôi sẽ đi đền thờ.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は N2 が Adj',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は {人|ひと}が {多|おお}いです。',
          meaning: { en: 'Tokyo has a lot of people.', vi: 'Tokyo đông người.' }
        }
      ],
      clozes: [
        {
          before: '{田|た}{中|なか}さんは {髪|かみ}',
          answer: 'が',
          after: ' {長|なが}いです。',
          distractors: ['を', 'で', 'に'],
          meaning: { en: 'Ms. Tanaka has long hair.', vi: 'Chị Tanaka tóc dài.' }
        },
        {
          before: '{私|わたし}は {背|せ}',
          answer: 'が',
          after: ' {高|たか}くないです。',
          distractors: ['を', 'で', 'に'],
          meaning: { en: 'I am not tall.', vi: 'Tôi không cao.' }
        },
        {
          before: 'この {子|こ}は {目|め}が {大|おお}きくて、{口|くち}',
          answer: 'が',
          after: ' {小|ちい}さいです。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            en: 'This child has big eyes and a small mouth.',
            vi: 'Đứa bé này mắt to, miệng nhỏ.'
          }
        }
      ],
      highlights: ['は', 'が'],
      title: { en: 'Part of a whole (N1 は N2 が Adj)', vi: 'Bộ phận của thể (N1 は N2 が Adj)' },
      explanation: {
        en: 'N1 は N2 が Adj: N1 has an Adj N2. は marks the whole person or thing you are talking about, が marks the part or feature, and the adjective describes that part. For example: {田|た}{中|なか}さんは {髪|かみ}が {長|なが}いです (Tanaka has long hair; literally "as for Tanaka, the hair is long"). It is common with body parts and qualities. For example: {目|め}が {大|おお}きい (big eyes), {頭|あたま}が いい (smart).',
        vi: 'N1 は N2 が (tính từ): N1 có N2 (tính từ). は đánh dấu người hoặc vật đang được nói tới, が đánh dấu bộ phận hay đặc điểm, và tính từ nói về bộ phận đó. Ví dụ: {田|た}{中|なか}さんは {髪|かみ}が {長|なが}いです (anh Tanaka có tóc dài, nghĩa đen là "anh Tanaka thì tóc dài"). Hay dùng với bộ phận cơ thể và tính chất. Ví dụ: {目|め}が {大|おお}きい (mắt to), {頭|あたま}が いい (thông minh).'
      },

      examples: [
        {
          ja: '{田|た}{中|なか}さんは {髪|かみ}が {長|なが}いです。',
          meaning: {
            en: 'Ms. Tanaka has long hair.',
            vi: 'Chị Tanaka tóc dài.'
          }
        },
        {
          ja: '{私|わたし}は {背|せ}が {高|たか}くないです。',
          meaning: { en: 'I am not tall.', vi: 'Tôi không cao.' }
        },
        {
          ja: 'この {子|こ}は {目|め}が {大|おお}きくて、{口|くち}が {小|ちい}さいです。',
          meaning: {
            en: 'This child has big eyes and a small mouth.',
            vi: 'Đứa trẻ này mắt to và miệng nhỏ.'
          }
        }
      ]
    },
    {
      pattern: 'どうやって V',
      flashcardSentences: [
        {
          ja: '{空|くう}{港|こう}まで どうやって {行|い}きますか。',
          meaning: { en: 'How do you get to the airport?', vi: 'Đi đến sân bay bằng cách nào?' }
        },
        {
          ja: '{東|とう}{京|きょう}{駅|えき}で {電|でん}{車|しゃ}に {乗|の}って、{空|くう}{港|こう}で {降|お}ります。',
          meaning: {
            en: 'Take a train at Tokyo Station and get off at the airport. (answer to "How do I get to the airport?")',
            vi: 'Lên tàu điện ở ga Tokyo rồi xuống ở sân bay. (trả lời câu "Đi đến sân bay bằng cách nào?")'
          }
        }
      ],
      clozes: [
        {
          before: '{大|だい}{学|がく}{前|まえ}まで ',
          answer: 'どうやって',
          after: ' {行|い}きますか。',
          distractors: ['どう', 'どうして', 'どこで'],
          meaning: { en: 'How do I get to Daigakumae?', vi: 'Đi đến Daigakumae bằng cách nào?' }
        },
        {
          before: 'お{金|かね}を ',
          answer: 'どうやって',
          after: ' {下|お}ろしますか。',
          distractors: ['どう', 'どうして', 'いつ'],
          meaning: { en: 'How do I withdraw money?', vi: 'Rút tiền bằng cách nào?' }
        },
        {
          before: '「どうやって {下|お}ろしますか。」「ATM',
          answer: 'で',
          after: ' {下|お}ろします。」',
          distractors: ['に', 'を', 'から'],
          meaning: {
            en: 'How do you withdraw money? - At the ATM.',
            vi: 'Rút tiền bằng cách nào? - Rút ở máy ATM.'
          }
        }
      ],
      highlights: ['どうやって'],
      title: { en: 'How to do (どうやって V)', vi: 'Làm sao để ~ (どうやって V)' },
      explanation: {
        en: 'どうやって asks about the method or means.',
        vi: 'どうやって hỏi cách thức hoặc phương tiện.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with transport or steps.',
          vi: 'Trả lời bằng phương tiện hoặc các bước.'
        },
        examples: [
          {
            ja: '{大|だい}{学|がく}{前|まえ}まで どうやって {行|い}きますか。',
            meaning: { en: 'How do you get to Daigakumae?', vi: 'Làm sao để đến Daigakumae?' },

            dialogueGroup: 'qa-16-6-1'
          },
          {
            ja: '{電|でん}{車|しゃ}に {乗|の}って、バスに {乗|の}り{換|か}えます。',
            meaning: {
              en: 'I take a train and transfer to a bus.',
              vi: 'Tôi lên tàu điện rồi chuyển sang xe buýt.'
            },

            dialogueGroup: 'qa-16-6-1'
          },
          {
            ja: 'お{金|かね}を どうやって {下|お}ろしますか。',
            meaning: { en: 'How do you withdraw money?', vi: 'Rút tiền bằng cách nào?' },

            dialogueGroup: 'qa-16-6-2'
          },
          {
            ja: 'ATMで {下|お}ろします。',
            meaning: { en: 'I withdraw it at an ATM.', vi: 'Tôi rút ở máy ATM.' },

            dialogueGroup: 'qa-16-6-2'
          }
        ]
      }
    },
    {
      pattern: 'どの N / どれ',
      flashcardSentences: [
        {
          ja: 'どの {人|ひと}が {田|た}{中|なか}さんですか。',
          meaning: { en: 'Which person is Mr. Tanaka?', vi: 'Người nào là anh Tanaka?' }
        },
        {
          ja: 'ミラーさんの {傘|かさ}は どれですか。',
          meaning: {
            en: "Which umbrella is Mr. Miller's?",
            vi: 'Cái ô của anh Miller là cái nào?'
          }
        },
        {
          ja: 'あの {背|せ}が {高|たか}い {人|ひと}です。',
          meaning: {
            en: 'It\'s that tall person. (answer to "Which person is Mr. Tanaka?")',
            vi: 'Là người cao cao kia. (trả lời câu "Người nào là anh Tanaka?")'
          }
        },
        {
          ja: 'その {青|あお}い {傘|かさ}です。',
          meaning: {
            en: 'It\'s that blue umbrella. (answer to "Which umbrella is Mr. Miller\'s?")',
            vi: 'Là cái ô màu xanh đó. (trả lời câu "Cái ô của anh Miller là cái nào?")'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どの',
          after: ' バスに {乗|の}りますか。',
          distractors: ['どれ', 'どちら', 'どんな'],
          meaning: { en: 'Which bus do you take?', vi: 'Bạn đi xe buýt nào?' }
        },
        {
          before: '',
          answer: 'どれ',
          after: 'が あなたの カバンですか。',
          distractors: ['どの', 'どんな', 'どう'],
          meaning: { en: 'Which one is your bag?', vi: 'Cái nào là cặp của bạn?' }
        },
        {
          before: '',
          answer: 'どの',
          after: ' {人|ひと}が {田|た}{中|なか}さんですか。',
          distractors: ['どれ', 'どんな', 'どう'],
          meaning: { en: 'Which person is Mr. Tanaka?', vi: 'Người nào là anh Tanaka?' }
        }
      ],
      highlights: ['どの', 'どれ'],
      title: { en: 'Which one (どの N / どれ)', vi: 'Cái nào (どの N / どれ)' },
      explanation: {
        en: 'Both ask "which one" when choosing among three or more. どの must come right before a noun (どの バスですか), like この/その/あの. どれ stands alone, like これ/それ/あれ (どれですか). As the subject of a question they take が, not は. To choose between two things, use どちら.',
        vi: 'Cả hai đều hỏi "cái nào" khi chọn trong ba thứ trở lên. どの luôn đứng ngay trước danh từ (どの バスですか), giống この/その/あの. どれ đứng một mình, giống これ/それ/あれ (どれですか). Khi làm chủ ngữ trong câu hỏi thì dùng が, không dùng は. Chọn giữa hai thứ thì dùng どちら.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'どの バスに {乗|の}りますか。',
            meaning: { en: 'Which bus do you take?', vi: 'Anh/Chị lên xe buýt nào?' },

            dialogueGroup: 'qa-16-7-1'
          },
          {
            ja: '8{番|ばん}の バスに {乗|の}ります。',
            meaning: { en: 'I take bus number 8.', vi: 'Tôi lên xe buýt số 8.' },

            dialogueGroup: 'qa-16-7-1'
          },
          {
            ja: 'どれが あなたの カバンですか。',
            meaning: { en: 'Which one is your bag?', vi: 'Cái nào là túi của anh/chị?' },
            dialogueGroup: 'qa-16-7-2'
          },
          {
            ja: 'これです。',
            meaning: { en: 'This one.', vi: 'Cái này.' },
            dialogueGroup: 'qa-16-7-2'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson16-morning',
      title: { en: 'Morning routine', vi: 'Buổi sáng' },
      titleJa: '{朝|あさ}の {習|しゅう}{慣|かん}',

      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{朝|あさ} 6{時|じ}に {起|お}きます。',
          meaning: { en: 'I wake up at 6 every morning.', vi: 'Tôi dậy lúc 6 giờ mỗi sáng.' }
        },
        {
          ja: 'シャワーを {浴|あ}びてから、コーヒーを {飲|の}んで、ジョギングを {始|はじ}めます。',
          meaning: {
            en: 'After a shower I drink coffee, then start jogging.',
            vi: 'Sau khi tắm vòi sen, tôi uống cà phê rồi bắt đầu chạy bộ.'
          }
        },
        {
          ja: '8{時|じ}ごろ {家|いえ}を {出|で}て、{電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: {
            en: 'Around 8 I leave home and get on a train.',
            vi: 'Khoảng 8 giờ tôi ra khỏi nhà và lên tàu điện.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What time does the person wake up?', vi: 'Người đó dậy lúc mấy giờ?' },
          ja: '{何|なん}{時|じ}に {起|お}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: '6 o\u0027clock', vi: '6 giờ' },
              ja: '6{時|じ}'
            },
            {
              id: 'b',
              label: { en: '8 o\u0027clock', vi: '8 giờ' },
              ja: '8{時|じ}'
            },
            {
              id: 'c',
              label: { en: '7 o\u0027clock', vi: '7 giờ' },
              ja: '7{時|じ}'
            },
            {
              id: 'd',
              label: { en: '9 o\u0027clock', vi: '9 giờ' },
              ja: '9{時|じ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What does the person do after showering?',
            vi: 'Sau khi tắm, người đó làm gì trước?'
          },
          ja: 'シャワーの あと、まず {何|なに}を しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Drink coffee', vi: 'Uống cà phê' },
              ja: 'コーヒーを {飲|の}みます'
            },
            {
              id: 'b',
              label: { en: 'Go to bed', vi: 'Đi ngủ' },
              ja: '{寝|ね}ます'
            },
            {
              id: 'c',
              label: { en: 'Take a bus', vi: 'Lên xe buýt' },
              ja: 'バスに {乗|の}ります'
            },
            {
              id: 'd',
              label: { en: 'Visit a shrine', vi: 'Đi đền thờ' },
              ja: '{神|じん}{社|じゃ}へ {行|い}きます'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'How does the person commute?', vi: 'Người đó đi làm bằng gì?' },
          ja: '{何|なん}で {通|つう}{勤|きん}しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Train', vi: 'Tàu điện' },
              ja: '{電|でん}{車|しゃ}'
            },
            { id: 'b', label: { en: 'Taxi only', vi: 'Chỉ taxi' }, ja: 'タクシーだけ' },
            {
              id: 'c',
              label: { en: 'On foot all the way', vi: 'Đi bộ suốt' },
              ja: 'ずっと {歩|ある}く'
            },
            {
              id: 'd',
              label: { en: 'Airplane', vi: 'Máy bay' },
              ja: '{飛|ひ}{行|こう}{機|き}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson16-trip',
      title: { en: 'Trip to the campus', vi: 'Đi đến khuôn viên' },
      titleJa: '{大|だい}{学|がく}{前|まえ}まで',

      lines: [
        {
          ja: 'リンさんは {大|だい}{学|がく}{前|まえ}へ {行|い}きたいです。',
          meaning: {
            en: 'Lin wants to go to Daigakumae.',
            vi: 'Lin muốn đến Daigakumae.'
          }
        },
        {
          ja: 'JRの {駅|えき}まで {歩|ある}いて、{電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: {
            en: 'She walks to the JR station and gets on a train.',
            vi: 'Cô ấy đi bộ đến ga JR rồi lên tàu điện.'
          }
        },
        {
          ja: '{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスで {大|だい}{学|がく}{前|まえ}に {行|い}きます。',
          meaning: {
            en: 'She transfers at Umeda and goes to Daigakumae on bus number 8.',
            vi: 'Cô chuyển tàu ở Umeda và đi đến Daigakumae bằng xe buýt số 8.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where does Lin want to go?', vi: 'Lin muốn đi đâu?' },
          ja: 'リンさんは どこへ {行|い}きたいですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Daigakumae', vi: 'Daigakumae' },
              ja: '{大|だい}{学|がく}{前|まえ}'
            },
            {
              id: 'b',
              label: { en: 'Umeda only', vi: 'Chỉ Umeda' },
              ja: '{梅|うめ}{田|だ}だけ'
            },
            {
              id: 'c',
              label: { en: 'A temple', vi: 'Chùa' },
              ja: '{寺|てら}'
            },
            { id: 'd', label: { en: 'An ATM', vi: 'Máy ATM' }, ja: 'ATM' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where does she transfer?', vi: 'Cô ấy chuyển tàu ở đâu?' },
          ja: 'どこで {乗|の}り{換|か}えますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Umeda', vi: 'Umeda' },
              ja: '{梅|うめ}{田|だ}'
            },
            {
              id: 'b',
              label: { en: 'Daigakumae', vi: 'Daigakumae' },
              ja: '{大|だい}{学|がく}{前|まえ}'
            },
            { id: 'c', label: { en: 'At home', vi: 'Ở nhà' }, ja: 'うち' },
            {
              id: 'd',
              label: { en: 'At the bus stop only', vi: 'Chỉ ở bến xe' },
              ja: 'バス{停|てい}だけ'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Which bus does she take?', vi: 'Cô ấy lên xe buýt số mấy?' },
          ja: '{何|なん}{番|ばん}の バスに {乗|の}りますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Number 8', vi: 'Số 8' },
              ja: '8{番|ばん}'
            },
            {
              id: 'b',
              label: { en: 'Number 3', vi: 'Số 3' },
              ja: '3{番|ばん}'
            },
            {
              id: 'c',
              label: { en: 'Number 10', vi: 'Số 10' },
              ja: '10{番|ばん}'
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson16-health',
      title: { en: 'After jogging', vi: 'Sau khi chạy bộ' },
      titleJa: 'ジョギングの あと',
      lines: [
        {
          ja: 'ケンさんは {体|からだ}が {丈|じょう}{夫|ぶ}ですが、{今|きょ}{日|う}は {足|あし}が {痛|いた}いです。',
          meaning: {
            en: 'Ken is generally fit, but today his legs hurt.',
            vi: 'Ken thể trạng tốt, nhưng hôm nay chân đau.'
          }
        },
        {
          ja: 'おなかも すきました。{水|みず}を {飲|の}んで、{少|すこ}し {休|やす}みます。',
          meaning: {
            en: 'He is hungry too. He drinks water and rests a little.',
            vi: 'Anh ấy cũng đói. Anh ấy uống nước và nghỉ một chút.'
          }
        },
        {
          ja: 'それから {友|とも}{達|だち}に {電|でん}{話|わ}して、{病|びょう}{院|いん}の {場|ば}{所|しょ}を {聞|き}きます。',
          meaning: {
            en: 'Then he calls a friend and asks where the hospital is.',
            vi: 'Sau đó anh gọi điện cho một người bạn và hỏi bệnh viện ở đâu.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What hurts today?', vi: 'Hôm nay đau ở đâu?' },
          ja: '{今日|きょう}は どこが {痛|いた}いですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Legs', vi: 'Chân' },
              ja: '{足|あし}'
            },
            {
              id: 'b',
              label: { en: 'Teeth', vi: 'Răng' },
              ja: '{歯|は}'
            },
            {
              id: 'c',
              label: { en: 'Ears', vi: 'Tai' },
              ja: '{耳|みみ}'
            },
            {
              id: 'd',
              label: { en: 'Hair', vi: 'Tóc' },
              ja: '{髪|かみ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What else does Ken feel?', vi: 'Ken còn cảm thấy gì nữa?' },
          ja: 'ほかに どう {感|かん}じますか。',

          choices: [
            { id: 'a', label: { en: 'Hungry', vi: 'Đói' }, ja: 'おなかが すいて います' },
            {
              id: 'b',
              label: { en: 'Sleepy only', vi: 'Chỉ buồn ngủ' },
              ja: '{眠|ねむ}いだけです'
            },
            {
              id: 'c',
              label: { en: 'Cold', vi: 'Lạnh' },
              ja: '{寒|さむ}いです'
            },
            {
              id: 'd',
              label: { en: 'Angry', vi: 'Tức giận' },
              ja: '{怒|おこ}っています'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Who does he call?', vi: 'Anh gọi cho ai?' },
          ja: 'だれに {電|でん}{話|わ}しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A friend', vi: 'Bạn' },
              ja: '{友|とも}{達|だち}'
            },
            {
              id: 'b',
              label: { en: 'A taxi driver', vi: 'Tài xế taxi' },
              ja: 'タクシーの {運|うん}{転|てん}{手|しゅ}'
            },
            {
              id: 'c',
              label: { en: 'A teacher', vi: 'Giáo viên' },
              ja: '{先|せん}{生|せい}'
            },
            { id: 'd', label: { en: 'Nobody', vi: 'Không ai' }, ja: 'だれにも しません' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'ATM services', vi: 'Dịch vụ ATM' },
      includeInQuiz: false,
      intro: {
        en: 'Common buttons and services on a Japanese ATM screen.',
        vi: 'Các nút và dịch vụ thường gặp trên màn hình ATM Nhật.'
      },
      items: [
        {
          word: 'お{預|あず}け{入|い}れ',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'deposit', vi: 'gửi tiền' }
        },
        {
          word: 'お{振|ふ}り{込|こ}み',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'bank transfer (to another account)', vi: 'chuyển khoản' }
        },
        {
          word: 'お{振|ふ}り{替|か}え',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: {
            en: 'transfer between your own accounts',
            vi: 'chuyển giữa các tài khoản của mình'
          }
        },
        {
          word: 'お{引|ひ}き{出|だ}し',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'withdrawal', vi: 'rút tiền' }
        },
        {
          word: '{通|つう}{帳|ちょう}{記|き}{入|にゅう}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'passbook update (print transactions)', vi: 'in sổ tiết kiệm' }
        },
        {
          word: '{残|ざん}{高|だか}{照|しょう}{会|かい}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'balance inquiry', vi: 'tra cứu số dư' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'JR',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Japan Railways (major rail group)',
            vi: 'Tập đoàn đường sắt Nhật Bản (JR)'
          }
        },
        {
          word: '{雪|ゆき}{祭|まつ}り',
          partOfSpeech: 'noun',
          meaning: { en: 'Snow Festival (Sapporo)', vi: 'Lễ hội tuyết (Sapporo)' }
        },
        {
          word: '{梅|うめ}{田|だ}',
          partOfSpeech: 'noun',
          meaning: { en: 'Umeda (Osaka district/station area)', vi: 'Umeda (khu vực ga Osaka)' }
        },
        {
          word: '{大|だい}{学|がく}{前|まえ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Daigakumae (stop/area in front of a university)',
            vi: 'Daigakumae (trước trường đại học)'
          }
        }
      ]
    }
  ]
};
