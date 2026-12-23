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
        en: 'to get on, to ride (電車に～: get on a train)',
        vi: 'lên, đi (tàu, xe) (電車に～: lên tàu điện)'
      }
    },
    {
      word: '{降|お}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to get off (電車を～: get off a train)',
        vi: 'xuống (tàu, xe) (電車を～: xuống tàu điện)'
      }
    },
    {
      word: '{乗|の}り{換|か}えます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to transfer (trains, buses) (バスに～: change to a bus)',
        vi: 'đổi tàu, đổi xe (バスに～: đổi sang xe buýt)'
      }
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
      meaning: {
        en: 'to put in, to insert (カードを～: insert a card)',
        vi: 'cho vào, bỏ vào (カードを～: cho thẻ vào)'
      }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to take out (カードを～: take out a card)',
        vi: 'lấy ra, đưa ra (カードを～: lấy thẻ ra)'
      }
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
        vi: 'vào học (大学に～: vào đại học)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to leave, to graduate from (大学を～: graduate from a university)',
        vi: 'ra khỏi; tốt nghiệp (大学を～: tốt nghiệp đại học)'
      }
    },
    {
      word: '{押|お}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to push, to press (ボタンを～: press a button)',
        vi: 'ấn, bấm (ボタンを～: bấm nút)'
      }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to drink (alcohol) (お酒を～: drink alcohol)',
        vi: 'uống (rượu bia) (お酒を～: uống rượu)'
      }
    },
    {
      word: '{始|はじ}めます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to begin, to start (仕事を～: start work)',
        vi: 'bắt đầu (仕事を～: bắt đầu làm việc)'
      }
    },
    {
      word: '{見|けん}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to visit (a place) to learn about it (工場を～: tour a factory)',
        vi: 'tham quan, đi xem để tìm hiểu (工場を～: tham quan nhà máy)'
      }
    },
    {
      word: '{電|でん}{話|わ}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to call (on the phone) (友達に～: call a friend)',
        vi: 'gọi điện thoại (友達に～: gọi cho bạn bè)'
      }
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
      meaning: { en: 'bright (light); cheerful (personality)', vi: 'sáng; vui vẻ (tính cách)' }
    },
    {
      word: '{暗|くら}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'dark; gloomy (personality)', vi: 'tối, thiếu ánh sáng; u ám (tính cách)' }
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
      meaning: { en: 'ear', vi: 'tai' }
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
      meaning: {
        en: 'height, stature (背が 高い: tall); back',
        vi: 'chiều cao (背が 高い: cao); lưng'
      }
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
      meaning: {
        en: 'shower (シャワーを 浴びます: take a shower)',
        vi: 'shower - vòi sen (シャワーを 浴びます: tắm vòi sen)'
      }
    },
    {
      word: '{緑|みどり}',
      partOfSpeech: 'noun',
      meaning: { en: 'green (color) (緑の～: green ~)', vi: 'màu xanh lá (緑の～: ~ màu xanh lá)' }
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
      meaning: {
        en: 'which ~ (right before a noun, どの バス: which bus)',
        vi: '~ nào (đứng ngay trước danh từ, どの バス: xe buýt nào)'
      }
    },
    {
      word: 'どれ',
      partOfSpeech: 'pronoun',
      meaning: {
        en: 'which one (stands alone, three or more things)',
        vi: 'cái nào (đứng một mình, chọn trong ba thứ trở lên)'
      }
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
      word: '{最|さい}{後|ご}に',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'lastly (the last step, when listing steps)',
        vi: 'cuối cùng (bước cuối khi kể các bước)'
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
      meaning: { en: 'confirmation', vi: 'sự xác nhận' }
    },
    {
      word: '{確|かく}{認|にん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to confirm, to check', vi: 'xác nhận, kiểm tra lại' }
    },
    {
      word: 'ボタン',
      partOfSpeech: 'noun',
      meaning: { en: 'button', vi: 'nút bấm' }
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
        en: 'No, I still have a long way to go. (humble reply to praise, learn it as a set phrase)',
        vi: 'Không, còn kém lắm. (khiêm tốn khi được khen, học thuộc cả câu)'
      }
    },
    {
      word: 'お{引|ひ}き{出|だ}し ですか。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Are you withdrawing money? (引き出し: withdrawal, お makes it polite)',
        vi: 'Anh/Chị rút tiền phải không? (引き出し: việc rút tiền, thêm お cho lịch sự)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson16-atm',
      title: { en: 'At the ATM', vi: 'Ở máy ATM' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'staff', name: '銀行員', gender: 'female' }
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
          meaning: { en: 'I understand. Thank you very much.', vi: 'Tôi hiểu rồi. Cảm ơn chị.' }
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
            vi: 'Chị đi bộ đến ga JR, rồi lên tàu điện.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}って ください。',
          meaning: {
            en: 'Transfer at Umeda, then get on bus number 8.',
            vi: 'Chị đổi ở Umeda, rồi lên xe buýt số 8.'
          }
        },
        {
          speakerId: 'lin',
          ja: '8{番|ばん}ですね。{大|だい}{学|がく}{前|まえ}で {降|お}りますか。',
          meaning: {
            en: 'Bus number 8, right? Do I get off at Daigakumae?',
            vi: 'Xe số 8 nhỉ. Tôi xuống ở Daigakumae phải không?'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'はい、そうです。{駅|えき}から 20{分|ぷん}ぐらいです。',
          meaning: {
            en: "Yes, that's right. It is about 20 minutes from the station.",
            vi: 'Vâng, đúng rồi. Từ ga đi mất khoảng 20 phút.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'どうも ありがとう ございました。',
          meaning: { en: 'Thank you very much.', vi: 'Cảm ơn anh nhiều.' }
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
          speakerId: 'yuki',
          ja: 'トムさんは {日|に}{本|ほん}{語|ご}が {上|じょう}{手|ず}ですね。すごいですね。',
          meaning: {
            en: 'Your Japanese is good, Tom. That is amazing.',
            vi: 'Tom giỏi tiếng Nhật nhỉ. Hay quá!'
          }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、まだまだです。',
          meaning: { en: 'No, I still have a long way to go.', vi: 'Không, còn kém lắm.' }
        },
        {
          speakerId: 'yuki',
          ja: '{雪|ゆき}{祭|まつ}りは どうでしたか。',
          meaning: { en: 'How was the Snow Festival?', vi: 'Lễ hội tuyết thế nào?' }
        },
        {
          speakerId: 'tom',
          ja: 'とても きれいでした。これは {友|とも}{達|だち}の {写|しゃ}{真|しん}です。マリアさんも いますよ。',
          meaning: {
            en: 'It was very pretty. This is a photo of my friends. Maria is in it too.',
            vi: 'Đẹp lắm. Đây là ảnh bạn bè tôi. Có cả Maria nữa.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'どの {人|ひと}が マリアさんですか。',
          meaning: { en: 'Which person is Maria?', vi: 'Người nào là Maria?' }
        },
        {
          speakerId: 'tom',
          ja: 'この {人|ひと}です。{髪|かみ}が {長|なが}くて、{目|め}が {大|おお}きいです。',
          meaning: {
            en: 'This one. She has long hair and big eyes.',
            vi: 'Người này. Cô ấy tóc dài, mắt to.'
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
        en: 'Link actions in the order they happen: put each verb in the て-form (lesson 14), add a comma, then say the next action. Only the last verb shows the tense (ます, ました). と only links nouns, so do not use it to link actions. {歩|ある}いて (on foot, lesson 5) is a て-form too, from the verb {歩|ある}きます.',
        vi: 'Nối các việc theo thứ tự xảy ra: đổi động từ sang thể て (bài 14), thêm dấu phẩy rồi nói việc tiếp theo. Chỉ động từ cuối cho biết thì (ます, ました). と chỉ nối danh từ, không dùng để nối các việc. {歩|ある}いて (đi bộ, bài 5) cũng là thể て, của động từ {歩|ある}きます.'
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
            vi: 'Tôi cho thẻ vào, nhập mã PIN rồi bấm số tiền.'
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
          before: 'この {喫|きっ}{茶|さ}{店|てん}は ',
          answer: '{暗|くら}くて',
          after: '、{狭|せま}いです。',
          distractors: ['{暗|くら}いで', '{暗|くら}いて', '{暗|くら}で'],
          meaning: { en: 'This cafe is dark and cramped.', vi: 'Quán cà phê này tối và chật.' }
        }
      ],
      highlights: ['くて'],
      title: { en: 'i-adjective chain (〜くて、〜)', vi: 'Nối tính từ い (〜くて、〜)' },
      explanation: {
        en: 'Drop the final い of an i-adjective and add くて ({広|ひろ}い → {広|ひろ}くて). いい is irregular: いい → よくて. Only the last adjective carries the ending (です, でした). Use this to link two similar points (both good or both bad). For opposite points use が. For example: {広|ひろ}いですが、{古|ふる}いです (it is spacious, but old).',
        vi: 'Bỏ い cuối của tính từ い rồi thêm くて ({広|ひろ}い → {広|ひろ}くて). Riêng いい đổi thành よくて. Chỉ tính từ cuối mang đuôi câu (です, でした). Mẫu này nối hai ý cùng chiều (cùng khen hoặc cùng chê). Hai ý trái nhau thì dùng が. Ví dụ: {広|ひろ}いですが、{古|ふる}いです (rộng nhưng cũ).'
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
          meaning: { en: 'She has long hair and big eyes.', vi: 'Cô ấy tóc dài, mắt to.' }
        },
        {
          ja: 'この {喫|きっ}{茶|さ}{店|てん}は {暗|くら}くて、{狭|せま}いです。',
          meaning: { en: 'This cafe is dark and cramped.', vi: 'Quán cà phê này tối và chật.' }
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
          before: '{兄|あに}は エンジニア',
          answer: 'で',
          after: '、{東|とう}{京|きょう}に {住|す}んで います。',
          distractors: ['て', 'くて', 'の'],
          meaning: {
            en: 'My older brother is an engineer and lives in Tokyo.',
            vi: 'Anh trai tôi là kỹ sư và sống ở Tokyo.'
          }
        }
      ],
      highlights: ['で'],
      title: {
        en: 'Na-adjective/noun chain (N/な-adj で、～)',
        vi: 'Nối danh từ/tính từ な (N/な-adj で、～)'
      },
      explanation: {
        en: 'Nouns and na-adjectives are linked with で (drop な: {静|しず}か [な] → {静|しず}かで). きれい is a na-adjective too: きれいで, not きれくて. Only the last part shows the tense. As with くて, link points in the same direction.',
        vi: 'Danh từ và tính từ な nối bằng で (tính từ な bỏ な: {静|しず}か [な] → {静|しず}かで). きれい cũng là tính từ な nên nối thành きれいで, không phải きれくて. Chỉ vế cuối cho biết thì. Giống くて, mẫu này nối hai ý cùng chiều.'
      },
      examples: [
        {
          ja: 'ミラーさんは {会|かい}{社|しゃ}{員|いん}で、28{歳|さい}です。',
          meaning: {
            en: 'Mr. Miller is a company employee and 28 years old.',
            vi: 'Anh Miller là nhân viên công ty, 28 tuổi.'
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
          ja: '{兄|あに}は エンジニアで、{東|とう}{京|きょう}に {住|す}んで います。',
          meaning: {
            en: 'My older brother is an engineer and lives in Tokyo.',
            vi: 'Anh trai tôi là kỹ sư và sống ở Tokyo.'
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
          before: 'ジョギングを し',
          answer: 'てから',
          after: '、シャワーを {浴|あ}びます。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: { en: 'I take a shower after jogging.', vi: 'Chạy bộ xong tôi mới tắm.' }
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
            vi: 'Tham quan chùa xong, tôi đi đền thờ.'
          }
        }
      ],
      highlights: ['て', 'から'],
      title: { en: 'After doing (V-てから、V)', vi: 'Sau khi ~ (V-てから、V)' },
      explanation: {
        en: 'V1-てから、V2: finish V1, then do V2. It stresses the order more than a plain て. Only the last verb shows the tense. This から follows the て-form and means "after". The から after です or ます (lesson 9) means "because".',
        vi: 'V1-てから、V2: làm xong V1 rồi mới làm V2. Mẫu này nhấn mạnh thứ tự hơn て đơn thuần. Chỉ động từ cuối cho biết thì. から này đi sau thể て, nghĩa là "sau khi". Còn から đứng sau です, ます (bài 9) nghĩa là "vì".'
      },
      examples: [
        {
          ja: 'ジョギングを してから、シャワーを {浴|あ}びます。',
          meaning: { en: 'After jogging, I take a shower.', vi: 'Chạy bộ xong, tôi tắm vòi sen.' }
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
            vi: 'Tham quan chùa xong, tôi đi đền thờ.'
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
          before: 'この {女|おんな}の {子|こ}は {目|め}が {大|おお}きくて、{口|くち}',
          answer: 'が',
          after: ' {小|ちい}さいです。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            en: 'This girl has big eyes and a small mouth.',
            vi: 'Cô bé này mắt to, miệng nhỏ.'
          }
        }
      ],
      highlights: ['は', 'が'],
      title: { en: 'What N1 is like (N1 は N2 が Adj)', vi: 'N1 có N2 thế nào (N1 は N2 が Adj)' },
      explanation: {
        en: 'は marks the person or thing you are talking about, が marks one part or feature of it, and the adjective describes that part. For example: {田|た}{中|なか}さんは {髪|かみ}が {長|なが}いです (as for Ms. Tanaka, her hair is long: Ms. Tanaka has long hair). Set phrases: {背|せ}が {高|たか}い (tall), {頭|あたま}が いい (smart). The phrase can also come before a noun: {背|せ}が {高|たか}い {人|ひと} (a tall person).',
        vi: 'は đánh dấu người hoặc vật đang nói tới, が đánh dấu một bộ phận hay đặc điểm của người, vật đó, còn tính từ tả bộ phận ấy. Ví dụ: {田|た}{中|なか}さんは {髪|かみ}が {長|なが}いです (chị Tanaka thì tóc dài). Cụm hay gặp: {背|せ}が {高|たか}い (cao), {頭|あたま}が いい (thông minh). Cả cụm đứng được trước danh từ: {背|せ}が {高|たか}い {人|ひと} (người cao).'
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
          ja: 'この {女|おんな}の {子|こ}は {目|め}が {大|おお}きくて、{口|くち}が {小|ちい}さいです。',
          meaning: {
            en: 'This girl has big eyes and a small mouth.',
            vi: 'Cô bé này mắt to, miệng nhỏ.'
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
        en: 'どうやって asks how to do something or how to get somewhere. To ask only about the vehicle, use {何|なん}で (lesson 5). For the destination both まで and へ work: まで looks at the whole way there.',
        vi: 'どうやって hỏi cách làm một việc hoặc cách đi đến một nơi. Chỉ hỏi đi bằng phương tiện gì thì dùng {何|なん}で (bài 5). Nơi đến dùng まで hay へ đều được, まで thì nhấn vào cả quãng đường tới đó.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with で (at a place, with a tool or vehicle), or give the steps linked with the て-form.',
          vi: 'Trả lời bằng で (ở đâu, bằng gì), hoặc kể các bước nối bằng thể て.'
        },
        examples: [
          {
            ja: '{大|だい}{学|がく}{前|まえ}まで どうやって {行|い}きますか。',
            meaning: {
              en: 'How do you get to Daigakumae?',
              vi: 'Đi đến Daigakumae bằng cách nào?'
            },

            dialogueGroup: 'qa-16-6-1'
          },
          {
            ja: '{電|でん}{車|しゃ}に {乗|の}って、バスに {乗|の}り{換|か}えます。',
            meaning: {
              en: 'You take a train, then change to a bus.',
              vi: 'Đi tàu điện rồi đổi sang xe buýt.'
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
          after: 'が あなたの かばんですか。',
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
            ja: 'どれが あなたの かばんですか。',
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
      title: { en: 'Every morning', vi: 'Mỗi sáng' },
      titleJa: '{毎|まい}{朝|あさ}',
      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{朝|あさ} 6{時|じ}に {起|お}きます。',
          meaning: { en: 'I get up at 6 every morning.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' }
        },
        {
          ja: 'ジョギングを してから、シャワーを {浴|あ}びます。',
          meaning: { en: 'After jogging, I take a shower.', vi: 'Chạy bộ xong, tôi tắm vòi sen.' }
        },
        {
          ja: '{朝|あさ}ごはんを {食|た}べて、8{時|じ}ごろ うちを {出|で}ます。',
          meaning: {
            en: 'I eat breakfast and leave home at about 8.',
            vi: 'Tôi ăn sáng rồi ra khỏi nhà lúc khoảng 8 giờ.'
          }
        },
        {
          ja: '{駅|えき}まで {歩|ある}いて、{電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: {
            en: 'I walk to the station and get on a train.',
            vi: 'Tôi đi bộ đến ga rồi lên tàu điện.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What time does the person get up?', vi: 'Người này dậy lúc mấy giờ?' },
          ja: '{何|なん}{時|じ}に {起|お}きますか。',
          choices: [
            { id: 'a', label: { en: "6 o'clock", vi: '6 giờ' }, ja: '6{時|じ}' },
            { id: 'b', label: { en: "7 o'clock", vi: '7 giờ' }, ja: '7{時|じ}' },
            { id: 'c', label: { en: "8 o'clock", vi: '8 giờ' }, ja: '8{時|じ}' },
            { id: 'd', label: { en: "9 o'clock", vi: '9 giờ' }, ja: '9{時|じ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What does the person do after jogging?',
            vi: 'Chạy bộ xong, người này làm gì?'
          },
          ja: 'ジョギングを してから、{何|なに}を しますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Take a shower', vi: 'Tắm vòi sen' },
              ja: 'シャワーを {浴|あ}びます'
            },
            { id: 'b', label: { en: 'Go to bed', vi: 'Đi ngủ' }, ja: '{寝|ね}ます' },
            {
              id: 'c',
              label: { en: 'Call a friend', vi: 'Gọi điện cho bạn bè' },
              ja: '{友|とも}{達|だち}に {電|でん}{話|わ}します'
            },
            {
              id: 'd',
              label: { en: 'Withdraw money', vi: 'Rút tiền' },
              ja: 'お{金|かね}を {下|お}ろします'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'How does the person get to the station?',
            vi: 'Người này đi đến ga bằng cách nào?'
          },
          ja: '{駅|えき}まで どうやって {行|い}きますか。',
          choices: [
            { id: 'a', label: { en: 'On foot', vi: 'Đi bộ' }, ja: '{歩|ある}いて {行|い}きます' },
            { id: 'b', label: { en: 'By bus', vi: 'Đi bằng xe buýt' }, ja: 'バスで {行|い}きます' },
            {
              id: 'c',
              label: { en: 'By taxi', vi: 'Đi bằng taxi' },
              ja: 'タクシーで {行|い}きます'
            },
            {
              id: 'd',
              label: { en: 'By bicycle', vi: 'Đi bằng xe đạp' },
              ja: '{自|じ}{転|てん}{車|しゃ}で {行|い}きます'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson16-trip',
      title: { en: 'To Daigakumae', vi: 'Đường đến Daigakumae' },
      titleJa: '{大|だい}{学|がく}{前|まえ}まで',
      lines: [
        {
          ja: 'リンさんは {大|だい}{学|がく}{前|まえ}へ {行|い}きたいです。',
          meaning: { en: 'Lin wants to go to Daigakumae.', vi: 'Chị Lin muốn đi Daigakumae.' }
        },
        {
          ja: 'JRの {駅|えき}まで {歩|ある}いて、{電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: {
            en: 'She walks to the JR station and gets on a train.',
            vi: 'Chị ấy đi bộ đến ga JR rồi lên tàu điện.'
          }
        },
        {
          ja: '{梅|うめ}{田|だ}で 8{番|ばん}の バスに {乗|の}り{換|か}えて、{大|だい}{学|がく}{前|まえ}で {降|お}ります。',
          meaning: {
            en: 'At Umeda she changes to bus number 8 and gets off at Daigakumae.',
            vi: 'Đến Umeda chị ấy đổi sang xe buýt số 8 rồi xuống ở Daigakumae.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where does Lin want to go?', vi: 'Chị Lin muốn đi đâu?' },
          ja: 'リンさんは どこへ {行|い}きたいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Daigakumae', vi: 'Daigakumae' },
              ja: '{大|だい}{学|がく}{前|まえ}'
            },
            { id: 'b', label: { en: 'Umeda', vi: 'Umeda' }, ja: '{梅|うめ}{田|だ}' },
            { id: 'c', label: { en: 'A temple', vi: 'Chùa' }, ja: 'お{寺|てら}' },
            { id: 'd', label: { en: 'A bank', vi: 'Ngân hàng' }, ja: '{銀|ぎん}{行|こう}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where does she transfer?', vi: 'Chị ấy đổi xe ở đâu?' },
          ja: 'どこで {乗|の}り{換|か}えますか。',
          choices: [
            { id: 'a', label: { en: 'Umeda', vi: 'Umeda' }, ja: '{梅|うめ}{田|だ}' },
            {
              id: 'b',
              label: { en: 'Daigakumae', vi: 'Daigakumae' },
              ja: '{大|だい}{学|がく}{前|まえ}'
            },
            { id: 'c', label: { en: 'A shrine', vi: 'Đền thờ' }, ja: '{神|じん}{社|じゃ}' },
            { id: 'd', label: { en: 'The airport', vi: 'Sân bay' }, ja: '{空|くう}{港|こう}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Which bus does she take?', vi: 'Chị ấy lên xe buýt số mấy?' },
          ja: '{何|なん}{番|ばん}の バスに {乗|の}りますか。',
          choices: [
            { id: 'a', label: { en: 'Number 8', vi: 'Số 8' }, ja: '8{番|ばん}' },
            { id: 'b', label: { en: 'Number 3', vi: 'Số 3' }, ja: '3{番|ばん}' },
            { id: 'c', label: { en: 'Number 10', vi: 'Số 10' }, ja: '10{番|ばん}' },
            { id: 'd', label: { en: 'Number 18', vi: 'Số 18' }, ja: '18{番|ばん}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson16-friend',
      title: { en: 'My friend', vi: 'Bạn tôi' },
      titleJa: '{私|わたし}の {友|とも}{達|だち}',
      lines: [
        {
          ja: 'マリアさんは {私|わたし}の {友|とも}{達|だち}です。',
          meaning: { en: 'Maria is my friend.', vi: 'Maria là bạn tôi.' }
        },
        {
          ja: '28{歳|さい}で、{銀|ぎん}{行|こう}{員|いん}です。',
          meaning: {
            en: 'She is 28 and works at a bank.',
            vi: 'Cô ấy 28 tuổi, là nhân viên ngân hàng.'
          }
        },
        {
          ja: '{髪|かみ}が {長|なが}くて、{目|め}が {大|おお}きいです。',
          meaning: { en: 'She has long hair and big eyes.', vi: 'Cô ấy tóc dài, mắt to.' }
        },
        {
          ja: '{明|あか}るくて、{親|しん}{切|せつ}な {人|ひと}です。',
          meaning: {
            en: 'She is a cheerful, kind person.',
            vi: 'Cô ấy là người vui vẻ và tốt bụng.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: "What is Maria's job?", vi: 'Maria làm nghề gì?' },
          ja: 'マリアさんの お{仕|し}{事|ごと}は {何|なん}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Bank employee', vi: 'Nhân viên ngân hàng' },
              ja: '{銀|ぎん}{行|こう}{員|いん}'
            },
            { id: 'b', label: { en: 'Doctor', vi: 'Bác sĩ' }, ja: '{医|い}{者|しゃ}' },
            { id: 'c', label: { en: 'Student', vi: 'Sinh viên' }, ja: '{学|がく}{生|せい}' },
            { id: 'd', label: { en: 'Engineer', vi: 'Kỹ sư' }, ja: 'エンジニア' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Which person is Maria?', vi: 'Maria là người nào?' },
          ja: 'マリアさんは どの {人|ひと}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'The person with long hair', vi: 'Người tóc dài' },
              ja: '{髪|かみ}が {長|なが}い {人|ひと}'
            },
            {
              id: 'b',
              label: { en: 'The person with short hair', vi: 'Người tóc ngắn' },
              ja: '{髪|かみ}が {短|みじか}い {人|ひと}'
            },
            {
              id: 'c',
              label: { en: 'The person with small eyes', vi: 'Người mắt nhỏ' },
              ja: '{目|め}が {小|ちい}さい {人|ひと}'
            },
            {
              id: 'd',
              label: { en: 'The person with short legs', vi: 'Người chân ngắn' },
              ja: '{足|あし}が {短|みじか}い {人|ひと}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What kind of person is Maria?', vi: 'Maria là người thế nào?' },
          ja: 'マリアさんは どんな {人|ひと}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'A cheerful, kind person', vi: 'Người vui vẻ và tốt bụng' },
              ja: '{明|あか}るくて、{親|しん}{切|せつ}な {人|ひと}'
            },
            {
              id: 'b',
              label: { en: 'A gloomy person', vi: 'Người u ám' },
              ja: '{暗|くら}い {人|ひと}'
            },
            {
              id: 'c',
              label: { en: 'A quiet person', vi: 'Người trầm lặng' },
              ja: '{静|しず}かな {人|ひと}'
            },
            {
              id: 'd',
              label: { en: 'A busy person', vi: 'Người bận rộn' },
              ja: '{忙|いそが}しい {人|ひと}'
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
