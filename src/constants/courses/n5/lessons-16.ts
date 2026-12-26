import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 16 (て形 chaining, どうやって, どの/どれ, body parts). */
export const n5Lesson16: Lesson = {
  id: 'lesson-16',
  number: 16,
  title: { vi: 'Sáng dậy, ăn sáng rồi đi làm' },
  focus: {
    vi: 'Nối hành động bằng thể て, hỏi cách làm với どうやって, hỏi "cái nào" với どの/どれ, và tả ngoại hình.'
  },
  vocab: [
    {
      word: '{乗|の}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'lên, đi (tàu, xe) (電車に～: lên tàu điện)' }
    },
    {
      word: '{降|お}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'xuống (tàu, xe) (電車を～: xuống tàu điện)' }
    },
    {
      word: '{乗|の}り{換|か}えます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổi tàu, đổi xe (バスに～: đổi sang xe buýt)' }
    },
    {
      word: '{浴|あ}びます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tắm (シャワーを～: tắm vòi sen)' }
    },
    {
      word: '{入|い}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'cho vào, bỏ vào (カードを～: cho thẻ vào)' }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'lấy ra, đưa ra (カードを～: lấy thẻ ra); gửi (thư)' }
    },
    {
      word: '{下|お}ろします',
      partOfSpeech: 'verb',
      meaning: { vi: 'rút (お金を～: rút tiền)' }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'vào học (大学に～: vào đại học)' }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ra khỏi; tốt nghiệp (大学を～: tốt nghiệp đại học)' }
    },
    {
      word: '{押|お}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'ấn, bấm (ボタンを～: bấm nút)' }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: { vi: 'uống (rượu bia) (お酒を～: uống rượu)' }
    },
    {
      word: '{始|はじ}めます',
      partOfSpeech: 'verb',
      meaning: { vi: 'bắt đầu (仕事を～: bắt đầu làm việc)' }
    },
    {
      word: '{見|けん}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tham quan, đi xem để tìm hiểu (工場を～: tham quan nhà máy)' }
    },
    {
      word: '{電|でん}{話|わ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'gọi điện thoại (友達に～: gọi cho bạn bè)' }
    },
    {
      word: '{若|わか}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'trẻ' }
    },
    {
      word: '{長|なが}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'dài' }
    },
    {
      word: '{短|みじか}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'ngắn' }
    },
    {
      word: '{明|あか}るい',
      partOfSpeech: 'adjective',
      meaning: { vi: 'sáng; vui vẻ (tính cách)' }
    },
    {
      word: '{暗|くら}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'tối, thiếu ánh sáng; u ám (tính cách)' }
    },
    {
      word: '{体|からだ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cơ thể' }
    },
    {
      word: '{頭|あたま}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đầu (bộ phận cơ thể)' }
    },
    {
      word: '{髪|かみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tóc' }
    },
    {
      word: '{顔|かお}',
      partOfSpeech: 'noun',
      meaning: { vi: 'khuôn mặt' }
    },
    {
      word: '{目|め}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mắt' }
    },
    {
      word: '{耳|みみ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tai' }
    },
    {
      word: '{鼻|はな}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mũi' }
    },
    {
      word: '{口|くち}',
      partOfSpeech: 'noun',
      meaning: { vi: 'miệng' }
    },
    {
      word: '{歯|は}',
      partOfSpeech: 'noun',
      meaning: { vi: 'răng' }
    },
    {
      word: 'おなか',
      partOfSpeech: 'noun',
      meaning: { vi: 'bụng' }
    },
    {
      word: '{足|あし}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chân' }
    },
    {
      word: '{背|せ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chiều cao (背が 高い: cao); lưng' }
    },
    {
      word: 'サービス',
      partOfSpeech: 'noun',
      meaning: { vi: 'service - dịch vụ' }
    },
    {
      word: 'ジョギング',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'jogging - chạy bộ (～を します: đi chạy bộ)' }
    },
    {
      word: 'シャワー',
      partOfSpeech: 'noun',
      meaning: { vi: 'shower - vòi sen (シャワーを 浴びます: tắm vòi sen)' }
    },
    {
      word: '{緑|みどり}',
      partOfSpeech: 'noun',
      meaning: { vi: 'màu xanh lá; cây xanh (緑が 多い: nhiều cây xanh)' }
    },
    {
      word: 'お{寺|てら}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chùa' }
    },
    {
      word: '{神|じん}{社|じゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đền thờ Thần đạo' }
    },
    {
      word: '～{番|ばん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'số ~ (xe buýt, v.v.)' }
    },
    {
      word: 'どうやって',
      partOfSpeech: 'adverb',
      meaning: { vi: 'bằng cách nào, làm sao' }
    },
    {
      word: 'まず',
      partOfSpeech: 'adverb',
      meaning: { vi: 'trước hết, đầu tiên' }
    },
    {
      word: '{次|つぎ}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'tiếp đến, bước tiếp theo (khi kể các bước)' }
    },
    {
      word: '{最|さい}{後|ご}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'cuối cùng (bước cuối khi kể các bước)' }
    },
    {
      word: 'キャッシュカード',
      partOfSpeech: 'noun',
      meaning: { vi: 'cash card - thẻ ATM (để rút tiền)' }
    },
    {
      word: '{暗|あん}{証|しょう}{番|ばん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'mã PIN' }
    },
    {
      word: '{金|きん}{額|がく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'số tiền' }
    },
    {
      word: '{確|かく}{認|にん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'sự xác nhận' }
    },
    {
      word: '{確|かく}{認|にん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'xác nhận, kiểm tra lại' }
    },
    {
      word: 'ボタン',
      partOfSpeech: 'noun',
      meaning: { vi: 'nút bấm' }
    }
  ],
  phrases: [
    {
      word: 'すごいですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Giỏi quá! / Đáng nể thật! (thán phục)' }
    },
    {
      word: 'いいえ、まだまだです。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Không, tôi còn kém lắm. (khiêm tốn khi được khen, học thuộc cả câu)' }
    },
    {
      word: 'お{引|ひ}き{出|だ}しですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị rút tiền phải không? (引き出し: việc rút tiền, thêm お cho lịch sự)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson16-atm',
      title: { vi: 'Ở máy ATM' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'staff', name: '銀行員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。この{ATM|エーティーエム}はどうやって{使|つか}いますか？',
          meaning: { vi: 'Xin lỗi. Máy ATM này dùng thế nào ạ?' }
        },
        {
          speakerId: 'staff',
          ja: 'お{引|ひ}き{出|だ}しですか？',
          meaning: { vi: 'Anh rút tiền phải không?' }
        },
        {
          speakerId: 'alex',
          ja: 'はい、{10,000|いちまん}{円|えん}{下|お}ろしたいです。',
          meaning: { vi: 'Vâng, tôi muốn rút 10.000 yên.' }
        },
        {
          speakerId: 'staff',
          ja: 'まず、キャッシュカードを{入|い}れてください。',
          meaning: { vi: 'Trước hết, anh cho thẻ ATM vào nhé.' }
        },
        {
          speakerId: 'staff',
          ja: '{次|つぎ}に、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を{入|い}れてから、{金|きん}{額|がく}を{押|お}してください。',
          meaning: { vi: 'Tiếp theo, anh nhập mã PIN xong rồi bấm số tiền.' }
        },
        {
          speakerId: 'alex',
          ja: '「{確|かく}{認|にん}」ボタンはどれですか？',
          meaning: { vi: 'Nút Xác nhận là nút nào ạ?' }
        },
        {
          speakerId: 'staff',
          ja: 'この{緑|みどり}のボタンです。{最|さい}{後|ご}に{押|お}してください。',
          meaning: { vi: 'Là nút màu xanh lá này. Cuối cùng anh bấm nút này nhé.' }
        },
        {
          speakerId: 'alex',
          ja: 'わかりました。ありがとうございます。',
          meaning: { vi: 'Tôi hiểu rồi. Cảm ơn chị.' }
        }
      ]
    },
    {
      id: 'conv-lesson16-bus',
      title: { vi: 'Đi xe buýt nào' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'passerby', name: '男の人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{大|だい}{学|がく}{前|まえ}までどうやって{行|い}きますか？',
          meaning: { vi: 'Xin lỗi. Đi đến Daigakumae thế nào ạ?' }
        },
        {
          speakerId: 'passerby',
          ja: '{JR|ジェーアール}の{駅|えき}まで{歩|ある}いて、{電|でん}{車|しゃ}に{乗|の}ってください。',
          meaning: { vi: 'Chị đi bộ đến ga JR, rồi lên tàu điện.' }
        },
        {
          speakerId: 'passerby',
          ja: '{梅|うめ}{田|だ}で{乗|の}り{換|か}えて、{8|はち}{番|ばん}のバスに{乗|の}ってください。',
          meaning: { vi: 'Chị đổi xe ở Umeda, rồi lên xe buýt số 8.' }
        },
        {
          speakerId: 'lin',
          ja: '{8|はち}{番|ばん}ですね。{大|だい}{学|がく}{前|まえ}でバスを{降|お}りますか？',
          meaning: { vi: 'Xe số 8, đúng không ạ? Tôi xuống xe buýt ở Daigakumae phải không?' }
        },
        {
          speakerId: 'passerby',
          ja: 'はい、そうです。{梅|うめ}{田|だ}から{20分|にじゅっぷん}ぐらいです。',
          meaning: { vi: 'Vâng, đúng rồi. Từ Umeda đi mất khoảng 20 phút.' }
        },
        {
          speakerId: 'lin',
          ja: 'どうもありがとうございました。',
          meaning: { vi: 'Cảm ơn anh nhiều.' }
        }
      ]
    },
    {
      id: 'conv-lesson16-praise',
      title: { vi: 'Sau lễ hội' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさんは{日|に}{本|ほん}{語|ご}が{上|じょう}{手|ず}ですね。すごいですね。',
          meaning: { vi: 'Tom giỏi tiếng Nhật nhỉ. Đáng nể thật!' }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、まだまだです。',
          meaning: { vi: 'Không, tôi còn kém lắm.' }
        },
        {
          speakerId: 'yuki',
          ja: '{雪|ゆき}{祭|まつ}りはどうでしたか？',
          meaning: { vi: 'Lễ hội tuyết thế nào?' }
        },
        {
          speakerId: 'tom',
          ja: 'とてもきれいでした。これは{友|とも}{達|だち}の{写|しゃ}{真|しん}です。マリアさんもいますよ。',
          meaning: { vi: 'Đẹp lắm. Đây là ảnh bạn bè tôi. Có cả Maria nữa.' }
        },
        {
          speakerId: 'yuki',
          ja: 'どの{人|ひと}がマリアさんですか？',
          meaning: { vi: 'Người nào là Maria?' }
        },
        {
          speakerId: 'tom',
          ja: 'この{人|ひと}です。{髪|かみ}が{長|なが}くて、{目|め}が{大|おお}きいです。',
          meaning: { vi: 'Người này. Chị ấy tóc dài, mắt to.' }
        },
        {
          speakerId: 'yuki',
          ja: 'きれいな{人|ひと}ですね。{学|がく}{生|せい}ですか？',
          meaning: { vi: 'Chị ấy đẹp nhỉ. Chị ấy là sinh viên à?' }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、{会|かい}{社|しゃ}{員|いん}で、とても{親|しん}{切|せつ}な{人|ひと}です。',
          meaning: { vi: 'Không, chị ấy là nhân viên công ty, tốt bụng lắm.' }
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
          meaning: { vi: 'Buổi sáng tôi thức dậy, tắm vòi sen rồi uống cà phê.' }
        }
      ],
      clozes: [
        {
          before: 'シャワーを',
          answer: '{浴|あ}びて',
          after: '、{朝|あさ}ごはんを{食|た}べて、{会|かい}{社|しゃ}へ{行|い}きます。',
          distractors: ['{浴|あ}びって', '{浴|あ}びます', '{浴|あ}びで'],
          meaning: { vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.' }
        },
        {
          before: '{電|でん}{車|しゃ}に',
          answer: '{乗|の}って',
          after:
            '、{梅|うめ}{田|だ}で{乗|の}り{換|か}えて、{8|はち}{番|ばん}のバスに{乗|の}ります。',
          distractors: ['{乗|の}りて', '{乗|の}んで', '{乗|の}ります'],
          meaning: { vi: 'Tôi lên tàu điện, đổi xe ở Umeda, rồi lên xe buýt số 8.' }
        },
        {
          before:
            'カードを{入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を{入|い}れて、{金|きん}{額|がく}を',
          answer: '{押|お}します',
          after: '。',
          distractors: ['{押|お}して', '{押|お}しって', '{押|お}しで'],
          meaning: { vi: 'Tôi cho thẻ vào, nhập mã PIN rồi bấm số tiền.' }
        }
      ],
      title: { vi: 'Chuỗi hành động (V-て、V-て、V)' },
      explanation: {
        vi: 'Nối các việc theo thứ tự xảy ra: đổi động từ sang thể て (bài 14), thêm dấu phẩy rồi nói việc tiếp theo. Chỉ động từ cuối cho biết thì (ます, ました). と chỉ nối danh từ, không dùng để nối các việc. {歩|ある}いて (đi bộ, bài 5) cũng là thể て, của động từ {歩|ある}きます.'
      },
      examples: [
        {
          ja: 'シャワーを{浴|あ}びて、{朝|あさ}ごはんを{食|た}べて、{会|かい}{社|しゃ}へ{行|い}きます。',
          meaning: { vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.' }
        },
        {
          ja: '{電|でん}{車|しゃ}に{乗|の}って、{梅|うめ}{田|だ}で{乗|の}り{換|か}えて、{8|はち}{番|ばん}のバスに{乗|の}ります。',
          meaning: { vi: 'Tôi lên tàu điện, đổi xe ở Umeda, rồi lên xe buýt số 8.' }
        },
        {
          ja: 'カードを{入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を{入|い}れて、{金|きん}{額|がく}を{押|お}します。',
          meaning: { vi: 'Tôi cho thẻ vào, nhập mã PIN rồi bấm số tiền.' }
        }
      ]
    },
    {
      pattern: 'い-adj-くて、い-adj',
      flashcardSentences: [
        {
          ja: 'このカメラは{小|ちい}さくて、{軽|かる}いです。',
          meaning: { vi: 'Chiếc máy ảnh này nhỏ và nhẹ.' }
        }
      ],
      clozes: [
        {
          before: 'この{部|へ}{屋|や}は',
          answer: '{明|あか}るくて',
          after: '、{広|ひろ}いです。',
          distractors: ['{明|あか}るいで', '{明|あか}るいて', '{明|あか}るで'],
          meaning: { vi: 'Căn phòng này sáng và rộng.' }
        },
        {
          before: '{髪|かみ}が',
          answer: '{長|なが}くて',
          after: '、{目|め}が{大|おお}きいです。',
          distractors: ['{長|なが}いで', '{長|なが}いくて', '{長|なが}いて'],
          meaning: { vi: 'Cô ấy tóc dài, mắt to.' }
        },
        {
          before: 'この{喫|きっ}{茶|さ}{店|てん}は',
          answer: '{暗|くら}くて',
          after: '、{狭|せま}いです。',
          distractors: ['{暗|くら}いで', '{暗|くら}いて', '{暗|くら}で'],
          meaning: { vi: 'Quán cà phê này tối và chật.' }
        }
      ],
      title: { vi: 'Nối tính từ い (〜くて、〜)' },
      explanation: {
        vi: 'Bỏ い cuối của tính từ い rồi thêm くて ({広|ひろ}い → {広|ひろ}くて). Riêng いい đổi thành よくて. Chỉ tính từ cuối mang đuôi câu (です, でした). Mẫu này nối hai ý cùng chiều (cùng khen hoặc cùng chê). Hai ý trái nhau thì dùng が. Ví dụ: {広|ひろ}いですが、{古|ふる}いです (rộng nhưng cũ).'
      },
      examples: [
        {
          ja: 'この{部|へ}{屋|や}は{明|あか}るくて、{広|ひろ}いです。',
          meaning: { vi: 'Căn phòng này sáng và rộng.' }
        },
        {
          ja: '{髪|かみ}が{長|なが}くて、{目|め}が{大|おお}きいです。',
          meaning: { vi: 'Cô ấy tóc dài, mắt to.' }
        },
        {
          ja: 'この{喫|きっ}{茶|さ}{店|てん}は{暗|くら}くて、{狭|せま}いです。',
          meaning: { vi: 'Quán cà phê này tối và chật.' }
        }
      ]
    },
    {
      pattern: 'な-adj / N で、～',
      flashcardSentences: [
        {
          ja: '{奈|な}{良|ら}は{静|しず}かで、きれいな{町|まち}です。',
          meaning: { vi: 'Nara là một thành phố yên tĩnh và đẹp.' }
        },
        {
          ja: 'ミラーさんはアメリカ{人|じん}で、{会|かい}{社|しゃ}{員|いん}です。',
          meaning: { vi: 'Anh Miller là người Mỹ, làm nhân viên công ty.' }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは{会|かい}{社|しゃ}{員|いん}',
          answer: 'で',
          after: '、{28歳|にじゅうはっさい}です。',
          distractors: ['て', 'くて', 'が'],
          meaning: { vi: 'Anh Miller là nhân viên công ty, 28 tuổi.' }
        },
        {
          before: 'この{町|まち}は',
          answer: '{静|しず}かで',
          after: '、きれいです。',
          distractors: ['{静|しず}かくて', '{静|しず}かな', '{静|しず}かて'],
          meaning: { vi: 'Thị trấn này yên tĩnh và đẹp.' }
        },
        {
          before: '{兄|あに}はエンジニア',
          answer: 'で',
          after: '、{東|とう}{京|きょう}に{住|す}んでいます。',
          distractors: ['て', 'くて', 'の'],
          meaning: { vi: 'Anh trai tôi là kỹ sư và sống ở Tokyo.' }
        }
      ],
      title: { vi: 'Nối danh từ/tính từ な (N/な-adj で、～)' },
      explanation: {
        vi: 'Danh từ và tính từ な nối bằng で (tính từ な bỏ な: {静|しず}か [な] → {静|しず}かで). きれい cũng là tính từ な nên nối thành きれいで, không phải きれくて. Chỉ vế cuối cho biết thì. Giống くて, mẫu này nối hai ý cùng chiều.'
      },
      examples: [
        {
          ja: 'ミラーさんは{会|かい}{社|しゃ}{員|いん}で、{28歳|にじゅうはっさい}です。',
          meaning: { vi: 'Anh Miller là nhân viên công ty, 28 tuổi.' }
        },
        {
          ja: 'この{町|まち}は{静|しず}かで、きれいです。',
          meaning: { vi: 'Thị trấn này yên tĩnh và đẹp.' }
        },
        {
          ja: '{兄|あに}はエンジニアで、{東|とう}{京|きょう}に{住|す}んでいます。',
          meaning: { vi: 'Anh trai tôi là kỹ sư và sống ở Tokyo.' }
        }
      ]
    },
    {
      pattern: 'V1-てから、V2',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}をしてから、テレビを{見|み}ます。',
          meaning: {
            vi: 'Làm bài tập xong tôi mới xem tivi. (nhấn vào thứ tự: xong việc này mới làm việc kia)'
          }
        }
      ],
      clozes: [
        {
          before: 'ジョギングをし',
          answer: 'てから',
          after: '、シャワーを{浴|あ}びます。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: { vi: 'Chạy bộ xong, tôi tắm vòi sen.' }
        },
        {
          before: '{大|だい}{学|がく}を{出|で}',
          answer: 'てから',
          after: '、この{会|かい}{社|しゃ}で{働|はたら}いています。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: { vi: 'Sau khi tốt nghiệp đại học, tôi làm việc ở công ty này.' }
        },
        {
          before: 'お{寺|てら}を{見|けん}{学|がく}し',
          answer: 'てから',
          after: '、{神|じん}{社|じゃ}へ{行|い}きます。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: { vi: 'Tham quan chùa xong, tôi đi đền.' }
        }
      ],
      title: { vi: 'Sau khi ~ (V-てから、V)' },
      explanation: {
        vi: 'V1-てから、V2: làm xong V1 rồi mới làm V2. Mẫu này nhấn mạnh thứ tự hơn て đơn thuần. Chỉ động từ cuối cho biết thì. から này đi sau thể て, nghĩa là "sau khi". Còn から đứng sau です, ます (bài 9) nghĩa là "vì". Khi vế てから có chủ ngữ riêng thì chủ ngữ đó đi với が.'
      },
      examples: [
        {
          ja: 'ジョギングをしてから、シャワーを{浴|あ}びます。',
          meaning: { vi: 'Chạy bộ xong, tôi tắm vòi sen.' }
        },
        {
          ja: '{大|だい}{学|がく}を{出|で}てから、この{会|かい}{社|しゃ}で{働|はたら}いています。',
          meaning: { vi: 'Sau khi tốt nghiệp đại học, tôi làm việc ở công ty này.' }
        },
        {
          ja: 'お{寺|てら}を{見|けん}{学|がく}してから、{神|じん}{社|じゃ}へ{行|い}きます。',
          meaning: { vi: 'Tham quan chùa xong, tôi đi đền.' }
        },
        {
          ja: '{仕|し}{事|ごと}が{終|お}わってから、ジョギングをします。',
          meaning: { vi: 'Sau khi tan làm, tôi đi chạy bộ.' }
        }
      ]
    },
    {
      pattern: 'N1 は N2 が Adj',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は{人|ひと}が{多|おお}いです。',
          meaning: { vi: 'Tokyo đông người.' }
        }
      ],
      clozes: [
        {
          before: 'マリアさんは{髪|かみ}',
          answer: 'が',
          after: '{長|なが}いです。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Chị Maria tóc dài.' }
        },
        {
          before: '{私|わたし}は{背|せ}',
          answer: 'が',
          after: '{高|たか}くないです。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Tôi không cao.' }
        },
        {
          before: 'この{女|おんな}の{子|こ}は{目|め}が{大|おお}きくて、{口|くち}',
          answer: 'が',
          after: '{小|ちい}さいです。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Cô bé này mắt to, miệng nhỏ.' }
        }
      ],
      title: { vi: 'N1 có N2 thế nào (N1 は N2 が Adj)' },
      explanation: {
        vi: 'は đánh dấu người hoặc vật đang nói tới, が đánh dấu một bộ phận hay đặc điểm của người, vật đó, còn tính từ tả bộ phận hay đặc điểm ấy. Cụm hay gặp: {背|せ}が {高|たか}い (cao), {頭|あたま}が いい (thông minh). Cả cụm đứng được trước danh từ: {背|せ}が {高|たか}い {人|ひと} (người cao).'
      },

      examples: [
        {
          ja: 'マリアさんは{髪|かみ}が{長|なが}いです。',
          meaning: { vi: 'Chị Maria tóc dài.' }
        },
        { ja: '{私|わたし}は{背|せ}が{高|たか}くないです。', meaning: { vi: 'Tôi không cao.' } },
        {
          ja: 'この{女|おんな}の{子|こ}は{目|め}が{大|おお}きくて、{口|くち}が{小|ちい}さいです。',
          meaning: { vi: 'Cô bé này mắt to, miệng nhỏ.' }
        },
        {
          ja: '{大|おお}{阪|さか}は{食|た}べ{物|もの}がおいしいです。',
          meaning: { vi: 'Osaka thì đồ ăn ngon.' }
        }
      ]
    },
    {
      pattern: 'N を {出|で}ます / {降|お}ります',
      flashcardSentences: [
        {
          ja: '{8|はち}{時|じ}に{家|うち}を{出|で}ます。',
          meaning: { vi: 'Tôi ra khỏi nhà lúc 8 giờ.' }
        }
      ],
      clozes: [
        {
          before: '{7|しち}{時|じ}に{家|うち}',
          answer: 'を',
          after: '{出|で}ます。',
          distractors: ['に', 'で', 'へ'],
          meaning: { vi: 'Tôi ra khỏi nhà lúc 7 giờ.' }
        },
        {
          before: '{梅|うめ}{田|だ}で{電|でん}{車|しゃ}',
          answer: 'を',
          after: '{降|お}ります。',
          distractors: ['に', 'で', 'へ'],
          meaning: { vi: 'Tôi xuống tàu điện ở Umeda.' }
        },
        {
          before: '{兄|あに}は{去|きょ}{年|ねん}、{大|だい}{学|がく}',
          answer: 'を',
          after: '{出|で}ました。',
          distractors: ['に', 'で', 'へ'],
          meaning: { vi: 'Anh trai tôi tốt nghiệp đại học năm ngoái.' }
        }
      ],
      title: { vi: 'Rời khỏi (N を 出ます)' },
      explanation: {
        vi: 'Với {出|で}ます (ra khỏi) và {降|お}ります (xuống xe), を chỉ nơi hoặc xe mà mình rời đi. Nơi xuống xe thì dùng で. Chiều ngược lại dùng に ({電|でん}{車|しゃ}に {乗|の}ります, {部|へ}{屋|や}に {入|はい}ります).'
      },
      examples: [
        {
          ja: '{7|しち}{時|じ}に{家|うち}を{出|で}ます。',
          meaning: { vi: 'Tôi ra khỏi nhà lúc 7 giờ.' }
        },
        {
          ja: '{梅|うめ}{田|だ}で{電|でん}{車|しゃ}を{降|お}ります。',
          meaning: { vi: 'Tôi xuống tàu điện ở Umeda.' }
        },
        {
          ja: '{兄|あに}は{去|きょ}{年|ねん}、{大|だい}{学|がく}を{出|で}ました。',
          meaning: { vi: 'Anh trai tôi tốt nghiệp đại học năm ngoái.' }
        }
      ]
    },
    {
      pattern: 'どうやって V',
      flashcardSentences: [
        {
          ja: '{空|くう}{港|こう}までどうやって{行|い}きますか？',
          meaning: { vi: 'Đi đến sân bay bằng cách nào?' }
        },
        {
          ja: '{東|とう}{京|きょう}{駅|えき}で{電|でん}{車|しゃ}に{乗|の}って、{空|くう}{港|こう}で{降|お}ります。',
          meaning: {
            vi: 'Lên tàu điện ở ga Tokyo rồi xuống ở sân bay. (trả lời câu "Đi đến sân bay bằng cách nào?")'
          }
        }
      ],
      clozes: [
        {
          before: '{大|だい}{学|がく}{前|まえ}まで',
          answer: 'どうやって',
          after: '{行|い}きますか？',
          distractors: ['どんな', 'どうして', 'どこで'],
          meaning: { vi: 'Đi đến Daigakumae thế nào ạ?' }
        },
        {
          before: 'お{金|かね}を',
          answer: 'どうやって',
          after: '{下|お}ろしますか？',
          distractors: ['どんな', 'どうして', 'いつ'],
          meaning: { vi: 'Rút tiền bằng cách nào?' }
        },
        {
          before: '「どうやって{下|お}ろしますか？」「{ATM|エーティーエム}',
          answer: 'で',
          after: '{下|お}ろします。」',
          distractors: ['に', 'を', 'と'],
          meaning: { vi: 'Rút tiền bằng cách nào? - Rút ở máy ATM.' }
        }
      ],
      title: { vi: 'Làm sao để ~ (どうやって V)' },
      explanation: {
        vi: 'どうやって hỏi cách làm một việc hoặc cách đi đến một nơi. Chỉ hỏi đi bằng phương tiện gì thì dùng {何|なん}で (bài 5). Nơi đến dùng まで hay へ đều được, まで thì nhấn vào cả quãng đường tới đó.'
      },
      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng で (ở đâu, bằng gì), hoặc kể các bước nối bằng thể て.' },
        examples: [
          {
            ja: '{大|だい}{学|がく}{前|まえ}までどうやって{行|い}きますか？',
            meaning: { vi: 'Đi đến Daigakumae thế nào ạ?' },

            dialogueGroup: 'qa-16-6-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{電|でん}{車|しゃ}に{乗|の}って、バスに{乗|の}り{換|か}えます。',
            meaning: { vi: 'Đi tàu điện rồi đổi sang xe buýt.' },

            dialogueGroup: 'qa-16-6-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'お{金|かね}をどうやって{下|お}ろしますか？',
            meaning: { vi: 'Rút tiền bằng cách nào?' },

            dialogueGroup: 'qa-16-6-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{ATM|エーティーエム}で{下|お}ろします。',
            meaning: { vi: 'Tôi rút ở máy ATM.' },

            dialogueGroup: 'qa-16-6-2',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'どの N / どれ',
      flashcardSentences: [
        {
          ja: 'どの{人|ひと}が{田|た}{中|なか}さんですか？',
          meaning: { vi: 'Người nào là anh Tanaka?' }
        },
        {
          ja: 'ミラーさんの{傘|かさ}はどれですか？',
          meaning: { vi: 'Cái ô của anh Miller là cái nào?' }
        },
        {
          ja: 'あの{背|せ}が{高|たか}い{人|ひと}です。',
          meaning: { vi: 'Là người cao đằng kia. (trả lời câu "Người nào là anh Tanaka?")' }
        },
        {
          ja: 'その{青|あお}い{傘|かさ}です。',
          meaning: {
            vi: 'Là cái ô màu xanh da trời đó. (trả lời câu "Cái ô của anh Miller là cái nào?")'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どの',
          after: 'バスに{乗|の}りますか？',
          distractors: ['どれ', 'どちら', 'どんな'],
          meaning: { vi: 'Anh/Chị lên xe buýt nào?' }
        },
        {
          before: '',
          answer: 'どれ',
          after: 'があなたのかばんですか？',
          distractors: ['どの', 'どんな', 'どう'],
          meaning: { vi: 'Cái nào là túi của anh/chị?' }
        },
        {
          before: '',
          answer: 'どの',
          after: '{人|ひと}が{田|た}{中|なか}さんですか？',
          distractors: ['どれ', 'どんな', 'どう'],
          meaning: { vi: 'Người nào là anh Tanaka?' }
        }
      ],
      title: { vi: 'Cái nào (どの N / どれ)' },
      explanation: {
        vi: 'Cả hai đều hỏi "cái nào" khi chọn trong ba thứ trở lên. どの luôn đứng ngay trước danh từ (どの バスですか), giống この/その/あの. どれ đứng một mình, giống これ/それ/あれ (どれですか). Khi làm chủ ngữ trong câu hỏi thì dùng が, không dùng は. Chọn giữa hai thứ thì dùng どちら.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng この / その / あの + danh từ, hoặc これ / それ / あれ. Cũng có thể nói rõ đó là cái nào (8{番|ばん}の バス: xe buýt số 8).'
        },
        examples: [
          {
            ja: 'どのバスに{乗|の}りますか？',
            meaning: { vi: 'Anh lên xe buýt nào?' },

            dialogueGroup: 'qa-16-7-1',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: '{8|はち}{番|ばん}のバスに{乗|の}ります。',
            meaning: { vi: 'Tôi lên xe buýt số 8.' },

            dialogueGroup: 'qa-16-7-1',
            speaker: { name: 'アレックス', gender: 'male' }
          },
          {
            ja: 'どれがマリアさんのかばんですか？',
            meaning: { vi: 'Chị Maria, cái nào là túi của chị?' },
            dialogueGroup: 'qa-16-7-2',
            speaker: { name: 'アレックス', gender: 'male' }
          },
          {
            ja: 'これです。',
            meaning: { vi: 'Cái này.' },
            dialogueGroup: 'qa-16-7-2',
            speaker: { name: 'マリア', gender: 'female' }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{JR|ジェーアール}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Tập đoàn đường sắt Nhật Bản (JR)' }
        },
        {
          word: '{雪|ゆき}{祭|まつ}り',
          partOfSpeech: 'noun',
          meaning: { vi: 'Lễ hội tuyết (Sapporo)' }
        },
        {
          word: '{梅|うめ}{田|だ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Umeda (khu vực ga Osaka)' }
        }
      ]
    }
  ]
};
