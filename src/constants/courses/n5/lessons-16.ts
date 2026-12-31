import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 16 (て形 chaining, どうやって, どの/どれ, body parts). */
export const n5Lesson16: Lesson<Bilingual> = {
  id: 'lesson-16',
  number: 16,
  title: {
    vi: 'Sáng dậy, ăn sáng rồi đi làm',
    en: 'Getting up, eating breakfast and going to work'
  },
  focus: {
    vi: 'Nối hành động bằng thể て, hỏi cách làm với どうやって, hỏi "cái nào" với どの/どれ, và tả ngoại hình.',
    en: 'Link actions with the て form, ask how to do something with どうやって, ask "which one" with どの/どれ, and describe what people look like.'
  },
  vocab: [
    {
      word: '{乗|の}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lên, đi (tàu, xe) (電車に〜: lên tàu điện)',
        en: 'to get on, to ride (電車に〜: get on a train)'
      }
    },
    {
      word: '{降|お}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xuống (tàu, xe) (電車を〜: xuống tàu điện)',
        en: 'to get off (電車を〜: get off a train)'
      }
    },
    {
      word: '{乗|の}り{換|か}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổi tàu, đổi xe (バスに〜: đổi sang xe buýt)',
        en: 'to change, to transfer (trains, buses) (バスに〜: change to a bus)'
      }
    },
    {
      word: '{浴|あ}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tắm (シャワーを〜: tắm vòi sen)',
        en: 'to take (a shower) (シャワーを〜: take a shower)'
      }
    },
    {
      word: '{入|い}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cho vào, bỏ vào (カードを〜: cho thẻ vào)',
        en: 'to put in, to insert (カードを〜: insert a card)'
      }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lấy ra, đưa ra (カードを〜: lấy thẻ ra); gửi (手紙を〜: gửi thư)',
        en: 'to take out (カードを〜: take out a card); to send (手紙を〜: send a letter)'
      }
    },
    {
      word: '{下|お}ろします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'rút (お金を〜: rút tiền)',
        en: 'to withdraw (money) (お金を〜: withdraw money)'
      }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vào học (大学に〜: vào đại học)',
        en: 'to enter (a school) (大学に〜: enter a university)'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tốt nghiệp, ra trường (大学を〜: tốt nghiệp đại học)',
        en: 'to graduate (大学を〜: graduate from a university)'
      }
    },
    {
      word: '{押|お}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ấn, bấm (ボタンを〜: bấm nút)',
        en: 'to push, to press (ボタンを〜: press a button)'
      }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'uống (rượu bia) (お酒を〜: uống rượu)',
        en: 'to drink (alcohol) (お酒を〜: drink alcohol)'
      }
    },
    {
      word: '{始|はじ}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bắt đầu (仕事を〜: bắt đầu làm việc)',
        en: 'to begin, to start (仕事を〜: start work)'
      }
    },
    {
      word: '{見|けん}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tham quan, đi xem để tìm hiểu (工場を〜: tham quan nhà máy)',
        en: 'to tour, to visit in order to learn about it (工場を〜: tour a factory)'
      }
    },
    {
      word: '{電|でん}{話|わ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gọi điện thoại (友達に〜: gọi cho bạn bè)',
        en: 'to call (on the phone) (友達に〜: call a friend)'
      }
    },
    {
      word: '{若|わか}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'trẻ',
        en: 'young'
      }
    },
    {
      word: '{長|なが}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'dài',
        en: 'long'
      }
    },
    {
      word: '{短|みじか}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ngắn',
        en: 'short'
      }
    },
    {
      word: '{明|あか}るい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'sáng, nhiều ánh sáng; vui vẻ (tính cách)',
        en: 'bright (light); cheerful (personality)'
      }
    },
    {
      word: '{暗|くら}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tối, thiếu ánh sáng; u ám (tính cách)',
        en: 'dark; gloomy (personality)'
      }
    },
    {
      word: '{体|からだ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cơ thể',
        en: 'body'
      }
    },
    {
      word: '{頭|あたま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đầu (bộ phận cơ thể)',
        en: 'head'
      }
    },
    {
      word: '{髪|かみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tóc',
        en: 'hair (on the head)'
      }
    },
    {
      word: '{顔|かお}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'khuôn mặt',
        en: 'face'
      }
    },
    {
      word: '{目|め}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mắt',
        en: 'eye'
      }
    },
    {
      word: '{耳|みみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tai',
        en: 'ear'
      }
    },
    {
      word: '{鼻|はな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mũi',
        en: 'nose'
      }
    },
    {
      word: '{口|くち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'miệng',
        en: 'mouth'
      }
    },
    {
      word: '{歯|は}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'răng',
        en: 'tooth'
      }
    },
    {
      word: 'おなか',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bụng',
        en: 'belly, stomach'
      }
    },
    {
      word: '{足|あし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chân',
        en: 'leg, foot'
      }
    },
    {
      word: '{背|せ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiều cao (背が 高い: cao); lưng',
        en: 'height, stature (背が 高い: tall); back'
      }
    },
    {
      word: 'サービス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'service - dịch vụ',
        en: 'service'
      }
    },
    {
      word: 'ジョギング',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'jogging - chạy bộ (〜を します: đi chạy bộ)',
        en: 'jogging (〜を します: go jogging)'
      }
    },
    {
      word: 'シャワー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'shower - vòi sen (シャワーを 浴びます: tắm vòi sen)',
        en: 'shower (シャワーを 浴びます: take a shower)'
      }
    },
    {
      word: '{緑|みどり}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'màu xanh lá; cây xanh (緑が 多い: nhiều cây xanh)',
        en: 'green (the color); greenery (緑が 多い: there is a lot of greenery)'
      }
    },
    {
      word: 'お{寺|てら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chùa',
        en: 'Buddhist temple'
      }
    },
    {
      word: '{神|じん}{社|じゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đền thờ Thần đạo',
        en: 'Shinto shrine'
      }
    },
    {
      word: '〜{番|ばん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'số ~ (xe buýt, ...)',
        en: 'number ~ (bus, etc.)'
      }
    },
    {
      word: 'どうやって',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'bằng cách nào, làm sao',
        en: 'how, in what way'
      }
    },
    {
      word: 'まず',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trước hết, đầu tiên',
        en: 'first, first of all'
      }
    },
    {
      word: '{次|つぎ}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tiếp đến, bước tiếp theo (khi kể các bước)',
        en: 'next (the next step, when listing steps)'
      }
    },
    {
      word: '{最|さい}{後|ご}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'cuối cùng (bước cuối khi kể các bước)',
        en: 'finally (the last step, when listing steps)'
      }
    },
    {
      word: 'キャッシュカード',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cash card - thẻ ATM (để rút tiền)',
        en: 'cash card, ATM card (for withdrawing money)'
      }
    },
    {
      word: '{暗|あん}{証|しょう}{番|ばん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mã PIN',
        en: 'PIN (personal identification number)'
      }
    },
    {
      word: '{金|きん}{額|がく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'số tiền',
        en: 'amount of money'
      }
    },
    {
      word: '{確|かく}{認|にん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự xác nhận',
        en: 'confirmation'
      }
    },
    {
      word: '{確|かく}{認|にん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xác nhận, kiểm tra lại',
        en: 'to confirm, to double-check'
      }
    },
    {
      word: 'ボタン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nút bấm',
        en: 'button'
      }
    }
  ],
  phrases: [
    {
      word: 'すごいですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Giỏi quá! / Đáng nể thật! (thán phục)',
        en: "That's great! / That's amazing! (admiration)"
      }
    },
    {
      word: 'いいえ、まだまだです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Không, tôi còn kém lắm. (khiêm tốn khi được khen, học thuộc cả câu)',
        en: 'No, I still have a long way to go. (a modest reply to praise; learn it as a whole phrase)'
      }
    },
    {
      word: 'お{引|ひ}き{出|だ}しですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị rút tiền phải không? (引き出し: việc rút tiền, thêm お cho lịch sự)',
        en: 'Are you withdrawing money? (引き出し: a withdrawal; お makes it polite)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson16-atm',
      title: {
        vi: 'Ở máy ATM',
        en: 'At the ATM'
      },
      summary: {
        vi: 'Anh Alex nhờ nhân viên ngân hàng chỉ cách rút tiền.',
        en: 'Alex asks a bank employee how to withdraw money.'
      },
      speakers: [
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        },
        {
          id: 'staff',
          name: '銀行員',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。この{ATM|エーティーエム}はどうやって{使|つか}いますか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi máy ATM này dùng thế nào ạ?',
            en: 'Excuse me, how do I use this ATM?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'お{引|ひ}き{出|だ}しですか？',
          meaning: {
            vi: 'Anh rút tiền phải không?',
            en: 'Are you withdrawing money?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'はい、{１０,０００|いちまん}{円|えん}{下|お}ろしたいです。',
          meaning: {
            vi: 'Vâng, tôi muốn rút 10.000 yên.',
            en: 'Yes, I want to withdraw 10,000 yen.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'まず、キャッシュカードを{入|い}れてください。',
          meaning: {
            vi: 'Trước hết, anh cho thẻ ATM vào nhé.',
            en: 'First, please insert your cash card.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{次|つぎ}に、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を{入|い}れてから、{金|きん}{額|がく}を{押|お}してください。',
          meaning: {
            vi: 'Tiếp theo, anh nhập mã PIN xong rồi bấm số tiền.',
            en: 'Next, enter your PIN, and then press the button for the amount.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{最|さい}{後|ご}に、「{確|かく}{認|にん}」ボタンを{押|お}してください。',
          meaning: {
            vi: 'Cuối cùng, anh bấm nút Xác nhận nhé.',
            en: 'Finally, please press the "Confirm" button.'
          }
        },
        {
          speakerId: 'alex',
          ja: '「{確|かく}{認|にん}」ボタンはどれですか？',
          meaning: {
            vi: 'Nút Xác nhận là nút nào ạ?',
            en: 'Which one is the "Confirm" button?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'この{緑|みどり}のボタンです。',
          meaning: {
            vi: 'Là nút màu xanh lá này ạ.',
            en: "It's this green button."
          }
        },
        {
          speakerId: 'alex',
          ja: 'わかりました。ありがとうございます。',
          meaning: {
            vi: 'Tôi hiểu rồi. Cảm ơn chị.',
            en: 'I understand. Thank you.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson16-bus',
      title: {
        vi: 'Đi xe buýt nào',
        en: 'Which bus to take'
      },
      summary: {
        vi: 'Lin hỏi một người đàn ông cách đi đến Daigakumae.',
        en: 'Lin asks a man how to get to Daigakumae.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'passerby',
          name: '男の人',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{大|だい}{学|がく}{前|まえ}までどうやって{行|い}きますか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi đi đến Daigakumae thế nào ạ?',
            en: 'Excuse me. How do I get to Daigakumae?'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{JR|ジェーアール}の{駅|えき}まで{歩|ある}いて、{電|でん}{車|しゃ}に{乗|の}ってください。',
          meaning: {
            vi: 'Chị đi bộ đến ga JR, rồi lên tàu điện.',
            en: 'Walk to the JR station and take a train.'
          }
        },
        {
          speakerId: 'passerby',
          ja: '{梅|うめ}{田|だ}で{乗|の}り{換|か}えて、{８|はち}{番|ばん}のバスに{乗|の}ってください。',
          meaning: {
            vi: 'Chị đổi xe ở Umeda, rồi lên xe buýt số 8.',
            en: 'Change at Umeda and take the number 8 bus.'
          }
        },
        {
          speakerId: 'lin',
          ja: '{８|はち}{番|ばん}ですね。{大|だい}{学|がく}{前|まえ}でバスを{降|お}りますか？',
          meaning: {
            vi: 'Xe số 8, đúng không ạ? Tôi xuống xe buýt ở Daigakumae phải không?',
            en: 'Number 8, right? Do I get off the bus at Daigakumae?'
          }
        },
        {
          speakerId: 'passerby',
          ja: 'はい、そうです。{梅|うめ}{田|だ}から{２０分|にじゅっぷん}ぐらいです。',
          meaning: {
            vi: 'Vâng, đúng vậy. Từ Umeda đi mất khoảng 20 phút.',
            en: "Yes, that's right. It's about 20 minutes from Umeda."
          }
        },
        {
          speakerId: 'lin',
          ja: 'どうもありがとうございました。',
          meaning: {
            vi: 'Cảm ơn anh rất nhiều.',
            en: 'Thank you very much.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson16-praise',
      title: {
        vi: 'Sau lễ hội',
        en: 'After the festival'
      },
      summary: {
        vi: 'Tom kể cho Yuki về lễ hội tuyết và cho xem ảnh chụp ở đó.',
        en: 'Tom tells Yuki about the snow festival and shows her a photo from it.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: '{雪|ゆき}{祭|まつ}りはどうでしたか？',
          meaning: {
            vi: 'Lễ hội tuyết thế nào?',
            en: 'How was the Snow Festival?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'とてもきれいでした。いろいろな{人|ひと}と{日|に}{本|ほん}{語|ご}で{話|はな}しました。',
          meaning: {
            vi: 'Đẹp lắm. Tôi đã nói chuyện bằng tiếng Nhật với nhiều người.',
            en: 'It was very beautiful. I talked with all kinds of people in Japanese.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'トムさんは{日|に}{本|ほん}{語|ご}が{上手|じょうず}ですね。すごいですね。',
          meaning: {
            vi: 'Tom giỏi tiếng Nhật nhỉ. Đáng nể thật!',
            en: "Your Japanese is good, Tom. That's amazing!"
          }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、まだまだです。あ、{雪|ゆき}{祭|まつ}りで{友|とも}{達|だち}と{写|しゃ}{真|しん}を{撮|と}りました。これです。マリアさんもいますよ。',
          meaning: {
            vi: 'Không, tôi còn kém lắm. À, ở lễ hội tuyết tôi có chụp ảnh với bạn bè. Ảnh đây. Có cả chị Maria nữa.',
            en: 'No, I still have a long way to go. Oh, I took a photo with my friends at the Snow Festival. Here it is. Maria is in it too.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'どの{人|ひと}がマリアさんですか？',
          meaning: {
            vi: 'Người nào là chị Maria?',
            en: 'Which person is Maria?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'この{人|ひと}です。{髪|かみ}が{長|なが}くて、{目|め}が{大|おお}きいです。',
          meaning: {
            vi: 'Người này. Chị ấy tóc dài, mắt to.',
            en: 'This one. She has long hair and big eyes.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'きれいな{人|ひと}ですね。{学|がく}{生|せい}ですか？',
          meaning: {
            vi: 'Chị ấy đẹp nhỉ. Chị ấy là sinh viên à?',
            en: "She's pretty. Is she a student?"
          }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、{会|かい}{社|しゃ}{員|いん}で、とても{親|しん}{切|せつ}な{人|ひと}です。',
          meaning: {
            vi: 'Không, chị ấy là nhân viên công ty, tốt bụng lắm.',
            en: "No, she's a company employee, and she's a very kind person."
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
          ja: '{朝|あさ}、{起|お}きて、シャワーを{浴|あ}びて、コーヒーを{飲|の}みます。',
          meaning: {
            vi: 'Buổi sáng tôi thức dậy, tắm vòi sen rồi uống cà phê.',
            en: 'In the morning I get up, take a shower and drink coffee.'
          }
        }
      ],
      clozes: [
        {
          before: 'シャワーを',
          answer: '{浴|あ}びて',
          after: '、{朝|あさ}ごはんを{食|た}べて、{会|かい}{社|しゃ}へ{行|い}きます。',
          distractors: ['{浴|あ}びって', '{浴|あ}びます', '{浴|あ}びで'],
          meaning: {
            vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.',
            en: 'I take a shower, eat breakfast, and go to work.'
          }
        },
        {
          before: '{電|でん}{車|しゃ}に',
          answer: '{乗|の}って',
          after:
            '、{梅|うめ}{田|だ}で{乗|の}り{換|か}えて、{８|はち}{番|ばん}のバスに{乗|の}ります。',
          distractors: ['{乗|の}りて', '{乗|の}んで', '{乗|の}ります'],
          meaning: {
            vi: 'Tôi lên tàu điện, đổi xe ở Umeda, rồi lên xe buýt số 8.',
            en: 'I take a train, change at Umeda, and take the number 8 bus.'
          }
        },
        {
          before:
            'カードを{入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を{入|い}れて、{金|きん}{額|がく}を',
          answer: '{押|お}します',
          after: '。',
          distractors: ['{押|お}して', '{押|お}しって', '{押|お}しで'],
          meaning: {
            vi: 'Tôi cho thẻ vào, nhập mã PIN rồi bấm số tiền.',
            en: 'I insert the card, enter the PIN, and press the button for the amount.'
          }
        }
      ],
      title: {
        vi: 'Chuỗi hành động',
        en: 'A series of actions'
      },
      explanation: {
        vi: 'Nối các việc theo thứ tự xảy ra: đổi động từ sang [thể て](/guides/verb-forms#te), thêm dấu phẩy rồi nói việc tiếp theo. Chỉ động từ cuối cho biết thì (ます, ました). [と](n5-4: N1 と N2) chỉ nối danh từ, không dùng để nối các việc. {歩|ある}いて (đi bộ) cũng là thể て, của động từ {歩|ある}きます.',
        en: 'Link actions in the order they happen: change the verb to [the て form](/guides/verb-forms#te), add a comma, then say the next action. Only the last verb shows the tense (ます, ました). [と](n5-4: N1 と N2) only links nouns, so do not use it to link actions. {歩|ある}いて (on foot) is a て form too, from the verb {歩|ある}きます.'
      },
      examples: [
        {
          ja: 'シャワーを{浴|あ}びて、{朝|あさ}ごはんを{食|た}べて、{会|かい}{社|しゃ}へ{行|い}きます。',
          meaning: {
            vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.',
            en: 'I take a shower, eat breakfast, and go to work.'
          }
        },
        {
          ja: '{電|でん}{車|しゃ}に{乗|の}って、{梅|うめ}{田|だ}で{乗|の}り{換|か}えて、{８|はち}{番|ばん}のバスに{乗|の}ります。',
          meaning: {
            vi: 'Tôi lên tàu điện, đổi xe ở Umeda, rồi lên xe buýt số 8.',
            en: 'I take a train, change at Umeda, and take the number 8 bus.'
          }
        },
        {
          ja: 'カードを{入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を{入|い}れて、{金|きん}{額|がく}を{押|お}します。',
          meaning: {
            vi: 'Tôi cho thẻ vào, nhập mã PIN rồi bấm số tiền.',
            en: 'I insert the card, enter the PIN, and press the button for the amount.'
          }
        }
      ]
    },
    {
      pattern: 'い-adj-くて、い-adj',
      flashcardSentences: [
        {
          ja: 'このカメラは{小|ちい}さくて、{軽|かる}いです。',
          meaning: {
            vi: 'Chiếc máy ảnh này nhỏ và nhẹ.',
            en: 'This camera is small and light.'
          }
        }
      ],
      clozes: [
        {
          before: 'この{部屋|へや}は',
          answer: '{明|あか}るくて',
          after: '、{広|ひろ}いです。',
          distractors: ['{明|あか}るいで', '{明|あか}るいて', '{明|あか}るで'],
          meaning: {
            vi: 'Căn phòng này sáng và rộng.',
            en: 'This room is bright and spacious.'
          }
        },
        {
          before: '{髪|かみ}が',
          answer: '{長|なが}くて',
          after: '、{目|め}が{大|おお}きいです。',
          distractors: ['{長|なが}いで', '{長|なが}いくて', '{長|なが}いて'],
          meaning: {
            vi: 'Cô ấy tóc dài, mắt to.',
            en: 'She has long hair and big eyes.'
          }
        },
        {
          before: '{今日|きょう}は{天|てん}{気|き}が',
          answer: 'よくて',
          after: '、{暖|あたた}かいです。',
          distractors: ['いくて', 'いいくて', 'いいで'],
          meaning: {
            vi: 'Hôm nay trời đẹp và ấm.',
            en: 'The weather is nice and warm today.'
          }
        }
      ],
      title: {
        vi: 'Nối tính từ い',
        en: 'Linking い-adjectives'
      },
      explanation: {
        vi: 'Dùng để nối hai lời nhận xét cùng chiều (cùng khen hoặc cùng chê) bằng tính từ い. Bỏ い cuối của tính từ rồi thêm くて ({広|ひろ}い → {広|ひろ}くて). Riêng いい đổi thành よくて. Chỉ tính từ cuối mang đuôi câu (です, でした). Hai ý trái nhau thì dùng [が](n5-8: A が、 B). Ví dụ: {広|ひろ}いですが、{古|ふる}いです (rộng nhưng cũ).',
        en: "Use this to link two comments made with い-adjectives that go the same way (both good or both bad). Drop the final い of the adjective and add くて ({広|ひろ}い → {広|ひろ}くて). いい is the exception: it becomes よくて. Only the last adjective carries the ending (です, でした). For two opposite points, use [が](n5-8: A が、 B). For example: {広|ひろ}いですが、{古|ふる}いです (it's spacious, but old)."
      },
      examples: [
        {
          ja: 'この{部屋|へや}は{明|あか}るくて、{広|ひろ}いです。',
          meaning: {
            vi: 'Căn phòng này sáng và rộng.',
            en: 'This room is bright and spacious.'
          }
        },
        {
          ja: '{髪|かみ}が{長|なが}くて、{目|め}が{大|おお}きいです。',
          meaning: {
            vi: 'Cô ấy tóc dài, mắt to.',
            en: 'She has long hair and big eyes.'
          }
        },
        {
          ja: 'この{喫|きっ}{茶|さ}{店|てん}は{暗|くら}くて、{狭|せま}いです。',
          meaning: {
            vi: 'Quán cà phê này tối và chật.',
            en: 'This cafe is dark and cramped.'
          }
        }
      ]
    },
    {
      pattern: 'な-adj / N で、〜',
      flashcardSentences: [
        {
          ja: '{奈|な}{良|ら}は{静|しず}かで、きれいな{町|まち}です。',
          meaning: {
            vi: 'Nara là một thành phố yên tĩnh và đẹp.',
            en: 'Nara is a quiet and beautiful city.'
          }
        },
        {
          ja: 'ミラーさんはアメリカ{人|じん}で、{会|かい}{社|しゃ}{員|いん}です。',
          meaning: {
            vi: 'Anh Miller là người Mỹ, làm nhân viên công ty.',
            en: 'Mr. Miller is American and works as a company employee.'
          }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは{会|かい}{社|しゃ}{員|いん}',
          answer: 'で',
          after: '、{２８歳|にじゅうはっさい}です。',
          distractors: ['て', 'くて', 'が'],
          meaning: {
            vi: 'Anh Miller là nhân viên công ty, 28 tuổi.',
            en: 'Mr. Miller is a company employee and 28 years old.'
          }
        },
        {
          before: 'この{町|まち}は',
          answer: '{静|しず}かで',
          after: '、きれいです。',
          distractors: ['{静|しず}かくて', '{静|しず}かな', '{静|しず}かて'],
          meaning: {
            vi: 'Thị trấn này yên tĩnh và đẹp.',
            en: 'This town is quiet and beautiful.'
          }
        },
        {
          before: 'この{部屋|へや}は',
          answer: 'きれいで',
          after: '、{広|ひろ}いです。',
          distractors: ['きれくて', 'きれいくて', 'きれいな'],
          meaning: {
            vi: 'Căn phòng này sạch và rộng.',
            en: 'This room is clean and spacious.'
          }
        }
      ],
      title: {
        vi: 'Nối danh từ, tính từ な',
        en: 'Linking nouns and な-adjectives'
      },
      explanation: {
        vi: 'Dùng khi nói liền hai điều về cùng một người hay vật trong một câu, mà điều thứ nhất là tính từ な hoặc danh từ. Đổi です của câu thứ nhất thành で rồi nói tiếp câu thứ hai. Chỉ vế cuối cho biết thì (です, でした).\n- Tính từ な: bỏ な rồi thêm で ({静|しず}か [な] → {静|しず}かで).\n- Danh từ: thêm で ngay sau danh từ, nói người hay vật đó là gì rồi kể thêm một điều nữa về nó.\nVí dụ: この {町|まち}は {静|しず}かです + きれいです → この {町|まち}は {静|しず}かで、きれいです.\nLưu ý:\n- きれい cũng là tính từ な nên nối thành きれいで, không phải きれくて.\n- Khi nối hai lời nhận xét bằng tính từ, hai ý phải cùng chiều (cùng khen hoặc cùng chê), giống [くて](n5-16: い-adj-くて、い-adj). Nối sau danh từ thì chỉ là kể thêm, không cần xét khen hay chê.\n- で này khác [と](n5-4: N1 と N2): と ghép hai danh từ thành một cụm ({土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}), còn で nối hai câu nói về cùng một người, vật.',
        en: 'Use this to say two things in a row about the same person or thing in one sentence, when the first is a な-adjective or a noun. Change the です of the first sentence to で, then say the second. Only the last part shows the tense (です, でした).\n- な-adjective: drop な and add で ({静|しず}か [な] → {静|しず}かで).\n- Noun: add で right after the noun, to say what the person or thing is and then add one more thing about it.\nExample: この {町|まち}は {静|しず}かです + きれいです → この {町|まち}は {静|しず}かで、きれいです.\nNotes:\n- きれい is a な-adjective too, so it becomes きれいで, not きれくて.\n- When you link two comments made with adjectives, they must go the same way (both praise or both criticism), like [くて](n5-16: い-adj-くて、い-adj). After a noun you are just adding information, so praise or criticism does not matter.\n- This で is different from [と](n5-4: N1 と N2): と joins two nouns into one phrase ({土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}), while で links two sentences about the same person or thing.'
      },
      examples: [
        {
          ja: 'ミラーさんは{会|かい}{社|しゃ}{員|いん}で、{２８歳|にじゅうはっさい}です。',
          meaning: {
            vi: 'Anh Miller là nhân viên công ty, 28 tuổi.',
            en: 'Mr. Miller is a company employee and 28 years old.'
          }
        },
        {
          ja: 'この{町|まち}は{静|しず}かで、きれいです。',
          meaning: {
            vi: 'Thị trấn này yên tĩnh và đẹp.',
            en: 'This town is quiet and beautiful.'
          }
        },
        {
          ja: '{兄|あに}はエンジニアで、{東|とう}{京|きょう}に{住|す}んでいます。',
          meaning: {
            vi: 'Anh trai tôi là kỹ sư và sống ở Tokyo.',
            en: 'My older brother is an engineer and lives in Tokyo.'
          }
        }
      ]
    },
    {
      pattern: 'V1-てから、V2',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}をしてから、テレビを{見|み}ます。',
          meaning: {
            vi: 'Làm bài tập xong tôi mới xem tivi. (nhấn vào thứ tự: xong việc này mới làm việc kia)',
            en: 'I watch TV after I finish my homework. (stresses the order: only after one thing is done does the other start)'
          }
        }
      ],
      clozes: [
        {
          before: 'ジョギングをし',
          answer: 'てから',
          after: '、シャワーを{浴|あ}びます。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: {
            vi: 'Chạy bộ xong, tôi tắm vòi sen.',
            en: 'After jogging, I take a shower.'
          }
        },
        {
          before: '{仕|し}{事|ごと}',
          answer: 'が',
          after: '{終|お}わってから、ジョギングをします。',
          distractors: ['の', 'で', 'に'],
          meaning: {
            vi: 'Sau khi tan làm, tôi đi chạy bộ.',
            en: 'After work is over, I go jogging.'
          }
        },
        {
          before: 'お{寺|てら}を',
          answer: '{見|けん}{学|がく}して',
          after: 'から、{神|じん}{社|じゃ}へ{行|い}きます。',
          distractors: [
            '{見|けん}{学|がく}し',
            '{見|けん}{学|がく}します',
            '{見|けん}{学|がく}しって'
          ],
          meaning: {
            vi: 'Tham quan chùa xong, tôi đi đền.',
            en: "After touring the temple, I'll go to the shrine."
          }
        }
      ],
      title: {
        vi: 'Sau khi ~',
        en: 'After doing ~'
      },
      explanation: {
        vi: 'V1-てから、V2: làm xong V1 rồi mới làm V2. Mẫu này nhấn mạnh thứ tự hơn [て đơn thuần](n5-16: V1-て、V2-て、V3). Kể chuyện đã qua thì chỉ động từ cuối câu đổi sang 〜ました. V1 luôn ở thể て. から này đi sau thể て, nghĩa là "sau khi". Còn [から](n5-9: 〜から、〜) đứng sau です, ます nghĩa là "vì".\nKhi V1 do một người hay vật khác với người làm V2, người hay vật đó đi với が. Ví dụ: {仕|し}{事|ごと}が {終|お}わってから、ジョギングを します (xong việc rồi tôi mới chạy bộ).',
        en: 'V1-てから、V2: finish V1, then do V2. This pattern stresses the order more than [て alone](n5-16: V1-て、V2-て、V3). When you talk about the past, only the last verb changes to 〜ました. V1 is always in the て form. This から comes after the て form and means "after". The [から](n5-9: 〜から、〜) that comes after です or ます means "because".\nWhen V1 is done by a different person or thing from the one doing V2, that person or thing takes が. For example: {仕|し}{事|ごと}が {終|お}わってから、ジョギングを します (I go jogging once work is over).'
      },
      examples: [
        {
          ja: 'ジョギングをしてから、シャワーを{浴|あ}びます。',
          meaning: {
            vi: 'Chạy bộ xong, tôi tắm vòi sen.',
            en: 'After jogging, I take a shower.'
          }
        },
        {
          ja: '{大|だい}{学|がく}を{出|で}てから、この{会|かい}{社|しゃ}で{働|はたら}いています。',
          meaning: {
            vi: 'Sau khi tốt nghiệp đại học, tôi làm việc ở công ty này.',
            en: 'Since graduating from university, I have worked at this company.'
          }
        },
        {
          ja: 'お{寺|てら}を{見|けん}{学|がく}してから、{神|じん}{社|じゃ}へ{行|い}きます。',
          meaning: {
            vi: 'Tham quan chùa xong, tôi đi đền.',
            en: "After touring the temple, I'll go to the shrine."
          }
        },
        {
          ja: '{仕|し}{事|ごと}が{終|お}わってから、ジョギングをします。',
          meaning: {
            vi: 'Sau khi tan làm, tôi đi chạy bộ.',
            en: 'After work is over, I go jogging.'
          }
        }
      ]
    },
    {
      pattern: 'N1 は N2 が Adj',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は{人|ひと}が{多|おお}いです。',
          meaning: {
            vi: 'Tokyo đông người.',
            en: 'Tokyo has a lot of people.'
          }
        }
      ],
      clozes: [
        {
          before: 'マリアさんは{髪|かみ}',
          answer: 'が',
          after: '{長|なが}いです。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Chị Maria tóc dài.',
            en: 'Maria has long hair.'
          }
        },
        {
          before: '{私|わたし}は{背|せ}',
          answer: 'が',
          after: '{高|たか}くないです。',
          distractors: ['を', 'で', 'に'],
          meaning: {
            vi: 'Tôi không cao.',
            en: "I'm not tall."
          }
        },
        {
          before: '{大|おお}{阪|さか}',
          answer: 'は',
          after: '{食|た}べ{物|もの}がおいしいです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Osaka thì đồ ăn ngon.',
            en: 'Osaka has delicious food.'
          }
        }
      ],
      title: {
        vi: 'Tả bộ phận, đặc điểm',
        en: 'Describing a part or a trait'
      },
      explanation: {
        vi: 'Dùng để tả một người hay vật qua một bộ phận hoặc một đặc điểm của nó. Người hoặc vật đang nói tới đi với は, bộ phận hay đặc điểm đi với が, tính từ đứng cuối.\nHai cụm hay gặp, tiếng Việt chỉ dịch bằng một từ: {背|せ}が {高|たか}い (cao), {頭|あたま}が いい (thông minh).\nLưu ý: cả cụm "N2 が + tính từ" đứng được trước danh từ: {背|せ}が {高|たか}い {人|ひと} (người cao).',
        en: 'Use this to describe a person or thing through one of its parts or features. The person or thing you are talking about takes は, the part or feature takes が, and the adjective comes last.\nTwo common phrases that English says in one word: {背|せ}が {高|たか}い (tall), {頭|あたま}が いい (smart).\nNote: the whole phrase "N2 が + adjective" can go before a noun: {背|せ}が {高|たか}い {人|ひと} (a tall person).'
      },

      examples: [
        {
          ja: 'マリアさんは{髪|かみ}が{長|なが}いです。',
          meaning: {
            vi: 'Chị Maria tóc dài.',
            en: 'Maria has long hair.'
          }
        },
        {
          ja: '{私|わたし}は{背|せ}が{高|たか}くないです。',
          meaning: {
            vi: 'Tôi không cao.',
            en: "I'm not tall."
          }
        },
        {
          ja: 'この{女|おんな}の{子|こ}は{目|め}が{大|おお}きくて、{口|くち}が{小|ちい}さいです。',
          meaning: {
            vi: 'Cô bé này mắt to, miệng nhỏ.',
            en: 'This girl has big eyes and a small mouth.'
          }
        },
        {
          ja: '{大|おお}{阪|さか}は{食|た}べ{物|もの}がおいしいです。',
          meaning: {
            vi: 'Osaka thì đồ ăn ngon.',
            en: 'Osaka has delicious food.'
          }
        }
      ]
    },
    {
      pattern: 'N を {出|で}ます / {降|お}ります',
      flashcardSentences: [
        {
          ja: '{８|はち}{時|じ}に{家|うち}を{出|で}ます。',
          meaning: {
            vi: 'Tôi ra khỏi nhà lúc 8 giờ.',
            en: "I leave home at 8 o'clock."
          }
        }
      ],
      clozes: [
        {
          before: '{７時|しちじ}に{家|うち}',
          answer: 'を',
          after: '{出|で}ます。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            vi: 'Tôi ra khỏi nhà lúc 7 giờ.',
            en: "I leave home at 7 o'clock."
          }
        },
        {
          before: '{梅|うめ}{田|だ}',
          answer: 'で',
          after: '{電|でん}{車|しゃ}を{降|お}ります。',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Tôi xuống tàu điện ở Umeda.',
            en: 'I get off the train at Umeda.'
          }
        },
        {
          before: '{兄|あに}は{去|きょ}{年|ねん}、{大|だい}{学|がく}',
          answer: 'を',
          after: '{出|で}ました。',
          distractors: ['に', 'で', 'へ'],
          meaning: {
            vi: 'Anh trai tôi tốt nghiệp đại học năm ngoái.',
            en: 'My older brother graduated from university last year.'
          }
        }
      ],
      title: {
        vi: 'Rời khỏi, xuống xe',
        en: 'Leaving a place, getting off'
      },
      explanation: {
        vi: 'Dùng cho việc ra khỏi một nơi hoặc xuống khỏi xe. Với {出|で}ます (ra khỏi) và {降|お}ります (xuống xe), thứ mình rời khỏi (nhà, phòng, tàu, xe buýt) đi với を.\nLưu ý:\n- Ga hay bến mà mình xuống thì đi với で, vì đó là chỗ diễn ra việc xuống xe. Thứ mình rời khỏi là chiếc tàu: {梅|うめ}{田|だ}で {電|でん}{車|しゃ}を {降|お}ります.\n- Chiều ngược lại, lên xe hay vào một nơi, thì dùng に: {電|でん}{車|しゃ}に {乗|の}ります, {部屋|へや}に {入|はい}ります.',
        en: 'Use this for leaving a place or getting off a vehicle. With {出|で}ます (to leave) and {降|お}ります (to get off), the thing you leave (a house, a room, a train, a bus) takes を.\nNotes:\n- The station or stop where you get off takes で, because that is where the getting off happens. What you leave is the train: {梅|うめ}{田|だ}で {電|でん}{車|しゃ}を {降|お}ります.\n- For the opposite direction, getting on or going into a place, use に: {電|でん}{車|しゃ}に {乗|の}ります, {部屋|へや}に {入|はい}ります.'
      },
      examples: [
        {
          ja: '{７時|しちじ}に{家|うち}を{出|で}ます。',
          meaning: {
            vi: 'Tôi ra khỏi nhà lúc 7 giờ.',
            en: "I leave home at 7 o'clock."
          }
        },
        {
          ja: '{梅|うめ}{田|だ}で{電|でん}{車|しゃ}を{降|お}ります。',
          meaning: {
            vi: 'Tôi xuống tàu điện ở Umeda.',
            en: 'I get off the train at Umeda.'
          }
        },
        {
          ja: '{兄|あに}は{去|きょ}{年|ねん}、{大|だい}{学|がく}を{出|で}ました。',
          meaning: {
            vi: 'Anh trai tôi tốt nghiệp đại học năm ngoái.',
            en: 'My older brother graduated from university last year.'
          }
        }
      ]
    },
    {
      pattern: 'どうやって V',
      flashcardSentences: [
        {
          ja: '{空|くう}{港|こう}までどうやって{行|い}きますか？',
          meaning: {
            vi: 'Đi đến sân bay bằng cách nào?',
            en: 'How do you get to the airport?'
          }
        },
        {
          ja: '{東|とう}{京|きょう}{駅|えき}で{電|でん}{車|しゃ}に{乗|の}って、{空|くう}{港|こう}で{降|お}ります。',
          meaning: {
            vi: 'Lên tàu điện ở ga Tokyo rồi xuống ở sân bay. (trả lời câu "Đi đến sân bay bằng cách nào?")',
            en: 'Take a train at Tokyo Station and get off at the airport. (answer to "How do you get to the airport?")'
          }
        }
      ],
      clozes: [
        {
          before: '{大|だい}{学|がく}{前|まえ}まで',
          answer: 'どうやって',
          after: '{行|い}きますか？',
          distractors: ['どんな', 'どうして', 'どこで'],
          meaning: {
            vi: 'Đi đến Daigakumae thế nào ạ?',
            en: 'How do you get to Daigakumae?'
          }
        },
        {
          before: 'お{金|かね}を',
          answer: 'どうやって',
          after: '{下|お}ろしますか？',
          distractors: ['どんな', 'どうして', 'いつ'],
          meaning: {
            vi: 'Rút tiền bằng cách nào?',
            en: 'How do you withdraw money?'
          }
        },
        {
          before: '「どうやって{下|お}ろしますか？」「{ATM|エーティーエム}',
          answer: 'で',
          after: '{下|お}ろします。」',
          distractors: ['に', 'を', 'と'],
          meaning: {
            vi: 'Rút tiền bằng cách nào? - Rút ở máy ATM.',
            en: 'How do you withdraw money? - At an ATM.'
          }
        }
      ],
      title: {
        vi: 'Hỏi cách làm',
        en: 'Asking how'
      },
      explanation: {
        vi: 'Dùng khi hỏi cách làm một việc hoặc cách đi đến một nơi, giống "bằng cách nào". どうやって đứng ngay trước động từ.\nLưu ý:\n- Chỉ hỏi đi bằng phương tiện gì thì dùng [{何|なん}で](n5-5: N で {行|い}きます / {来|き}ます / {帰|かえ}ります).\n- Nơi đến dùng まで hay へ đều được. まで thì nhấn vào cả quãng đường tới đó.',
        en: 'Use this to ask how to do something or how to get somewhere, like "how" or "by what means". どうやって goes right before the verb.\nNotes:\n- To ask only what kind of transport someone uses, say [{何|なん}で](n5-5: N で {行|い}きます / {来|き}ます / {帰|かえ}ります).\n- The destination can take either まで or へ. まで puts the focus on the whole way there.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Có hai cách trả lời.\n- Việc chỉ cần một thứ hay một chỗ để làm: nói thứ đó hoặc chỗ đó, thêm で (["bằng"](n5-7: N で V) hoặc ["ở"](n5-6: N で V)), rồi nhắc lại động từ. Biết làm bằng gì, ở đâu là đã biết cách làm. Ví dụ: hỏi お{金|かね}を どうやって {下|お}ろしますか (rút tiền bằng cách nào?), đáp {ATM|エーティーエム}で {下|お}ろします (rút ở máy ATM).\n- Việc gồm nhiều bước: kể lần lượt từng bước, nối bằng thể て ([V1-て、V2-て、V3](n5-16: V1-て、V2-て、V3)).',
          en: 'There are two ways to answer.\n- For a task that only needs one thing or one place: say that thing or place, add で (["with"](n5-7: N で V) or ["at"](n5-6: N で V)), then repeat the verb. Knowing what you do it with, or where, already tells you how it is done. For example, to お{金|かね}を どうやって {下|お}ろしますか (how do I take out money?), answer {ATM|エーティーエム}で {下|お}ろします (at an ATM).\n- For a task with several steps: give the steps one by one, linked with the て form ([V1-て、V2-て、V3](n5-16: V1-て、V2-て、V3)).'
        },
        examples: [
          {
            ja: '{大|だい}{学|がく}{前|まえ}までどうやって{行|い}きますか？',
            meaning: {
              vi: 'Đi đến Daigakumae thế nào ạ?',
              en: 'How do you get to Daigakumae?'
            },

            dialogueGroup: 'qa-16-6-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: '{電|でん}{車|しゃ}に{乗|の}って、バスに{乗|の}り{換|か}えます。',
            meaning: {
              vi: 'Đi tàu điện rồi đổi sang xe buýt.',
              en: 'You take a train, then change to a bus.'
            },

            dialogueGroup: 'qa-16-6-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'お{金|かね}をどうやって{下|お}ろしますか？',
            meaning: {
              vi: 'Rút tiền bằng cách nào?',
              en: 'How do you withdraw money?'
            },

            dialogueGroup: 'qa-16-6-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{ATM|エーティーエム}で{下|お}ろします。',
            meaning: {
              vi: 'Tôi rút ở máy ATM.',
              en: 'I withdraw it at an ATM.'
            },

            dialogueGroup: 'qa-16-6-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'どの N / どれ',
      flashcardSentences: [
        {
          ja: 'どの{人|ひと}が{田|た}{中|なか}さんですか？',
          meaning: {
            vi: 'Người nào là anh Tanaka?',
            en: 'Which person is Mr. Tanaka?'
          }
        },
        {
          ja: 'ミラーさんの{傘|かさ}はどれですか？',
          meaning: {
            vi: 'Cái ô của anh Miller là cái nào?',
            en: "Which one is Mr. Miller's umbrella?"
          }
        },
        {
          ja: 'あの{背|せ}が{高|たか}い{人|ひと}です。',
          meaning: {
            vi: 'Là người cao đằng kia. (trả lời câu "Người nào là anh Tanaka?")',
            en: 'It\'s that tall person over there. (answer to "Which person is Mr. Tanaka?")'
          }
        },
        {
          ja: 'その{青|あお}い{傘|かさ}です。',
          meaning: {
            vi: 'Là cái ô màu xanh da trời đó. (trả lời câu "Cái ô của anh Miller là cái nào?")',
            en: 'It\'s that blue umbrella. (answer to "Which one is Mr. Miller\'s umbrella?")'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どの',
          after: 'バスに{乗|の}りますか？',
          distractors: ['どれ', 'どちら', 'どんな'],
          meaning: {
            vi: 'Anh/Chị lên xe buýt nào?',
            en: 'Which bus do you take?'
          }
        },
        {
          before: '',
          answer: 'どれ',
          after: 'があなたのかばんですか？',
          distractors: ['どの', 'どんな', 'どう'],
          meaning: {
            vi: 'Cái nào là túi của anh/chị?',
            en: 'Which one is your bag?'
          }
        },
        {
          before: 'どの{人|ひと}',
          answer: 'が',
          after: '{田|た}{中|なか}さんですか？',
          distractors: ['は', 'を', 'の'],
          meaning: {
            vi: 'Người nào là anh Tanaka?',
            en: 'Which person is Mr. Tanaka?'
          }
        }
      ],
      title: {
        vi: 'Hỏi cái nào',
        en: 'Asking which one'
      },
      explanation: {
        vi: 'Cả hai đều hỏi "cái nào" khi chọn trong ba thứ trở lên. どの phải có danh từ theo sau (どの バスですか), giống この/その/あの. どれ đứng một mình, giống これ/それ/あれ (どれですか). Khi làm chủ ngữ trong câu hỏi thì dùng が, không dùng は. Chọn giữa hai thứ thì dùng [どちら](n5-12: N1 と N2 と どちらが / N の ほうが).',
        en: 'Both ask "which one" when you choose from three or more. どの needs a noun after it (どの バスですか), like この/その/あの. どれ stands alone, like これ/それ/あれ (どれですか). As the subject of a question they take が, not は. To choose between two things, use [どちら](n5-12: N1 と N2 と どちらが / N の ほうが).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng この / その / あの + danh từ, hoặc これ / それ / あれ. Cũng có thể nói rõ đó là cái nào (８{番|ばん}の バス: xe buýt số 8).',
          en: 'Answer with この / その / あの + noun, or with これ / それ / あれ. You can also say exactly which one it is (８{番|ばん}の バス: the number 8 bus).'
        },
        examples: [
          {
            ja: 'どのバスに{乗|の}りますか？',
            meaning: {
              vi: 'Anh lên xe buýt nào?',
              en: 'Which bus do you take?'
            },

            dialogueGroup: 'qa-16-7-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          },
          {
            ja: '{８|はち}{番|ばん}のバスに{乗|の}ります。',
            meaning: {
              vi: 'Tôi lên xe buýt số 8.',
              en: 'I take the number 8 bus.'
            },

            dialogueGroup: 'qa-16-7-1',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          },
          {
            ja: 'どれがマリアさんのかばんですか？',
            meaning: {
              vi: 'Chị Maria, cái nào là túi của chị?',
              en: 'Which bag is yours, Maria?'
            },
            dialogueGroup: 'qa-16-7-2',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          },
          {
            ja: 'これです。',
            meaning: {
              vi: 'Cái này.',
              en: 'This one.'
            },
            dialogueGroup: 'qa-16-7-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: {
        vi: 'Tên riêng trong bài',
        en: 'Names in this lesson'
      },
      includeInQuiz: false,
      items: [
        {
          word: '{JR|ジェーアール}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Tập đoàn đường sắt Nhật Bản (JR)',
            en: 'Japan Railways (JR), the Japanese railway group'
          }
        },
        {
          word: '{雪|ゆき}{祭|まつ}り',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Lễ hội tuyết (Sapporo)',
            en: 'Snow Festival (Sapporo)'
          }
        },
        {
          word: '{梅|うめ}{田|だ}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Umeda (khu vực ga Osaka)',
            en: 'Umeda (the area around Osaka Station)'
          }
        }
      ]
    }
  ]
};
