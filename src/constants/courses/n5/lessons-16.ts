import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 16 (て形 chaining, どうやって, どの/どれ, body parts). */
export const n5Lesson16: Lesson = {
  id: 'lesson-16',
  number: 16,
  title: { vi: 'Sáng dậy, ăn rồi đi làm' },
  focus: {
    vi: 'Nối hành động bằng thể て, hỏi cách làm với どうやって, chọn với どの/どれ, và miêu tả bộ phận cơ thể.'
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
      meaning: { vi: 'lấy ra, đưa ra (カードを～: lấy thẻ ra)' }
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
      meaning: { vi: 'màu xanh lá (緑の～: ~ màu xanh lá)' }
    },
    {
      word: 'お{寺|てら}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chùa' }
    },
    {
      word: '{神|じん}{社|じゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'đền thờ đạo Thần' }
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
      word: 'どの～',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ nào (đứng ngay trước danh từ, どの バス: xe buýt nào)' }
    },
    {
      word: 'どれ',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái nào (đứng một mình, chọn trong ba thứ trở lên)' }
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
      meaning: { vi: 'cash card - thẻ ATM' }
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
      word: 'すごい ですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Giỏi quá!/Hay quá!' }
    },
    {
      word: 'いいえ、まだまだ です。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Không, còn kém lắm. (khiêm tốn khi được khen, học thuộc cả câu)' }
    },
    {
      word: 'お{引|ひ}き{出|だ}し ですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị rút tiền phải không? (引き出し: việc rút tiền, thêm お cho lịch sự)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson16-atm',
      title: { vi: 'Ở máy ATM' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'staff', name: '銀行員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません。{使|つか}い{方|かた}を {教|おし}えて ください。',
          meaning: { vi: 'Xin lỗi. Làm ơn chỉ cho tôi cách dùng.' }
        },
        {
          speakerId: 'staff',
          ja: 'お{引|ひ}き{出|だ}しですか。',
          meaning: { vi: 'Anh rút tiền phải không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、10,000{円|えん} {下|お}ろしたいです。',
          meaning: { vi: 'Vâng, tôi muốn rút 10.000 yen.' }
        },
        {
          speakerId: 'staff',
          ja: 'まず、キャッシュカードを {入|い}れて ください。',
          meaning: { vi: 'Trước hết, anh hãy cho thẻ ATM vào.' }
        },
        {
          speakerId: 'staff',
          ja: '{次|つぎ}に、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を {入|い}れて、{金|きん}{額|がく}を {押|お}してください。',
          meaning: { vi: 'Tiếp theo, nhập mã PIN rồi bấm số tiền.' }
        },
        {
          speakerId: 'staff',
          ja: '{最|さい}{後|ご}に「{確|かく}{認|にん}」ボタンを {押|お}してください。',
          meaning: { vi: 'Cuối cùng, anh hãy bấm nút "Xác nhận".' }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。ありがとう ございます。',
          meaning: { vi: 'Tôi hiểu rồi. Cảm ơn chị.' }
        }
      ]
    },
    {
      id: 'conv-lesson16-bus',
      title: { vi: 'Đi xe buýt nào' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'passerby', name: '通行人', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{大|だい}{学|がく}{前|まえ}まで どうやって {行|い}きますか。',
          meaning: { vi: 'Xin lỗi. Làm sao để đến Daigakumae?' }
        },
        {
          speakerId: 'passerby',
          ja: 'JRの {駅|えき}まで {歩|ある}いて、{電|でん}{車|しゃ}に {乗|の}って ください。',
          meaning: { vi: 'Chị đi bộ đến ga JR, rồi lên tàu điện.' }
        },
        {
          speakerId: 'passerby',
          ja: '{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}って ください。',
          meaning: { vi: 'Chị đổi ở Umeda, rồi lên xe buýt số 8.' }
        },
        {
          speakerId: 'lin',
          ja: '8{番|ばん}ですね。{大|だい}{学|がく}{前|まえ}で {降|お}りますか。',
          meaning: { vi: 'Xe số 8 nhỉ. Tôi xuống ở Daigakumae phải không?' }
        },
        {
          speakerId: 'passerby',
          ja: 'はい、そうです。{駅|えき}から 20{分|ぷん}ぐらいです。',
          meaning: { vi: 'Vâng, đúng rồi. Từ ga đi mất khoảng 20 phút.' }
        },
        {
          speakerId: 'lin',
          ja: 'どうも ありがとう ございました。',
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
          ja: 'トムさんは {日|に}{本|ほん}{語|ご}が {上|じょう}{手|ず}ですね。すごいですね。',
          meaning: { vi: 'Tom giỏi tiếng Nhật nhỉ. Hay quá!' }
        },
        {
          speakerId: 'tom',
          ja: 'いいえ、まだまだです。',
          meaning: { vi: 'Không, còn kém lắm.' }
        },
        {
          speakerId: 'yuki',
          ja: '{雪|ゆき}{祭|まつ}りは どうでしたか。',
          meaning: { vi: 'Lễ hội tuyết thế nào?' }
        },
        {
          speakerId: 'tom',
          ja: 'とても きれいでした。これは {友|とも}{達|だち}の {写|しゃ}{真|しん}です。マリアさんも いますよ。',
          meaning: { vi: 'Đẹp lắm. Đây là ảnh bạn bè tôi. Có cả Maria nữa.' }
        },
        {
          speakerId: 'yuki',
          ja: 'どの {人|ひと}が マリアさんですか。',
          meaning: { vi: 'Người nào là Maria?' }
        },
        {
          speakerId: 'tom',
          ja: 'この {人|ひと}です。{髪|かみ}が {長|なが}くて、{目|め}が {大|おお}きいです。',
          meaning: { vi: 'Người này. Cô ấy tóc dài, mắt to.' }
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
          meaning: { vi: 'Buổi sáng tôi thức dậy, rửa mặt rồi uống cà phê.' }
        }
      ],
      clozes: [
        {
          before: 'シャワーを ',
          answer: '{浴|あ}びて',
          after: '、{朝|あさ}ごはんを {食|た}べて、{会|かい}{社|しゃ}へ {行|い}きます。',
          distractors: ['{浴|あ}びって', '{浴|あ}びます', '{浴|あ}びで'],
          meaning: { vi: 'Tôi tắm, ăn sáng rồi đi làm.' }
        },
        {
          before: '{電|でん}{車|しゃ}に ',
          answer: '{乗|の}って',
          after: '、{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}ります。',
          distractors: ['{乗|の}りて', '{乗|の}んで', '{乗|の}ります'],
          meaning: { vi: 'Tôi lên tàu điện, đổi tàu ở Umeda rồi đi xe buýt số 8.' }
        },
        {
          before:
            'カードを {入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を {入|い}れて、{金|きん}{額|がく}を ',
          answer: '{押|お}します',
          after: '。',
          distractors: ['{押|お}して', '{押|お}しって', '{押|お}しました'],
          meaning: { vi: 'Đưa thẻ vào, nhập mã PIN rồi bấm số tiền.' }
        }
      ],
      highlights: ['て'],
      title: { vi: 'Chuỗi hành động (V-て、V-て、V)' },
      explanation: {
        vi: 'Nối các việc theo thứ tự xảy ra: đổi động từ sang thể て (bài 14), thêm dấu phẩy rồi nói việc tiếp theo. Chỉ động từ cuối cho biết thì (ます, ました). と chỉ nối danh từ, không dùng để nối các việc. {歩|ある}いて (đi bộ, bài 5) cũng là thể て, của động từ {歩|ある}きます.'
      },
      examples: [
        {
          ja: 'シャワーを {浴|あ}びて、{朝|あさ}ごはんを {食|た}べて、{会|かい}{社|しゃ}へ {行|い}きます。',
          meaning: { vi: 'Tôi tắm vòi sen, ăn sáng, rồi đi làm.' }
        },
        {
          ja: '{電|でん}{車|しゃ}に {乗|の}って、{梅|うめ}{田|だ}で {乗|の}り{換|か}えて、8{番|ばん}の バスに {乗|の}ります。',
          meaning: { vi: 'Tôi lên tàu điện, chuyển tàu ở Umeda, rồi lên xe buýt số 8.' }
        },
        {
          ja: 'カードを {入|い}れて、{暗|あん}{証|しょう}{番|ばん}{号|ごう}を {入|い}れて、{金|きん}{額|がく}を {押|お}します。',
          meaning: { vi: 'Tôi cho thẻ vào, nhập mã PIN rồi bấm số tiền.' }
        }
      ]
    },
    {
      pattern: 'い-adj-くて、い-adj',
      flashcardSentences: [
        {
          ja: 'この カメラは {小|ちい}さくて、{軽|かる}いです。',
          meaning: { vi: 'Chiếc máy ảnh này nhỏ và nhẹ.' }
        }
      ],
      clozes: [
        {
          before: 'この {部|へ}{屋|や}は ',
          answer: '{明|あか}るくて',
          after: '、{広|ひろ}いです。',
          distractors: ['{明|あか}るいで', '{明|あか}るいて', '{明|あか}るで'],
          meaning: { vi: 'Căn phòng này sáng và rộng.' }
        },
        {
          before: '{髪|かみ}が ',
          answer: '{長|なが}くて',
          after: '、{目|め}が {大|おお}きいです。',
          distractors: ['{長|なが}いで', '{長|なが}いくて', '{長|なが}いて'],
          meaning: { vi: 'Tóc dài và mắt to.' }
        },
        {
          before: 'この {喫|きっ}{茶|さ}{店|てん}は ',
          answer: '{暗|くら}くて',
          after: '、{狭|せま}いです。',
          distractors: ['{暗|くら}いで', '{暗|くら}いて', '{暗|くら}で'],
          meaning: { vi: 'Quán cà phê này tối và chật.' }
        }
      ],
      highlights: ['くて'],
      title: { vi: 'Nối tính từ い (〜くて、〜)' },
      explanation: {
        vi: 'Bỏ い cuối của tính từ い rồi thêm くて ({広|ひろ}い → {広|ひろ}くて). Riêng いい đổi thành よくて. Chỉ tính từ cuối mang đuôi câu (です, でした). Mẫu này nối hai ý cùng chiều (cùng khen hoặc cùng chê). Hai ý trái nhau thì dùng が. Ví dụ: {広|ひろ}いですが、{古|ふる}いです (rộng nhưng cũ).'
      },
      examples: [
        {
          ja: 'この {部|へ}{屋|や}は {明|あか}るくて、{広|ひろ}いです。',
          meaning: { vi: 'Căn phòng này sáng và rộng.' }
        },
        {
          ja: '{髪|かみ}が {長|なが}くて、{目|め}が {大|おお}きいです。',
          meaning: { vi: 'Cô ấy tóc dài, mắt to.' }
        },
        {
          ja: 'この {喫|きっ}{茶|さ}{店|てん}は {暗|くら}くて、{狭|せま}いです。',
          meaning: { vi: 'Quán cà phê này tối và chật.' }
        }
      ]
    },
    {
      pattern: 'な-adj/N で、～',
      flashcardSentences: [
        {
          ja: '{奈|な}{良|ら}は {静|しず}かで、きれいな {町|まち}です。',
          meaning: { vi: 'Nara là một thành phố yên tĩnh và đẹp.' }
        },
        {
          ja: 'ミラーさんは アメリカ{人|じん}で、エンジニアです。',
          meaning: { vi: 'Anh Miller là người Mỹ, làm kỹ sư.' }
        }
      ],
      clozes: [
        {
          before: 'ミラーさんは {会|かい}{社|しゃ}{員|いん}',
          answer: 'で',
          after: '、28{歳|さい}です。',
          distractors: ['て', 'くて', 'が'],
          meaning: { vi: 'Anh Miller là nhân viên công ty, 28 tuổi.' }
        },
        {
          before: 'この {町|まち}は ',
          answer: '{静|しず}かで',
          after: '、きれいです。',
          distractors: ['{静|しず}かくて', '{静|しず}かな', '{静|しず}かて'],
          meaning: { vi: 'Thị trấn này yên tĩnh và đẹp.' }
        },
        {
          before: '{兄|あに}は エンジニア',
          answer: 'で',
          after: '、{東|とう}{京|きょう}に {住|す}んで います。',
          distractors: ['て', 'くて', 'の'],
          meaning: { vi: 'Anh trai tôi là kỹ sư và sống ở Tokyo.' }
        }
      ],
      highlights: ['で'],
      title: { vi: 'Nối danh từ/tính từ な (N/な-adj で、～)' },
      explanation: {
        vi: 'Danh từ và tính từ な nối bằng で (tính từ な bỏ な: {静|しず}か [な] → {静|しず}かで). きれい cũng là tính từ な nên nối thành きれいで, không phải きれくて. Chỉ vế cuối cho biết thì. Giống くて, mẫu này nối hai ý cùng chiều.'
      },
      examples: [
        {
          ja: 'ミラーさんは {会|かい}{社|しゃ}{員|いん}で、28{歳|さい}です。',
          meaning: { vi: 'Anh Miller là nhân viên công ty, 28 tuổi.' }
        },
        {
          ja: 'この {町|まち}は {静|しず}かで、きれいです。',
          meaning: { vi: 'Thị trấn này yên tĩnh và đẹp.' }
        },
        {
          ja: '{兄|あに}は エンジニアで、{東|とう}{京|きょう}に {住|す}んで います。',
          meaning: { vi: 'Anh trai tôi là kỹ sư và sống ở Tokyo.' }
        }
      ]
    },
    {
      pattern: 'V1-てから、V2',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}を してから、テレビを {見|み}ます。',
          meaning: {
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
          meaning: { vi: 'Chạy bộ xong tôi mới tắm.' }
        },
        {
          before: '{大|だい}{学|がく}を {出|で}',
          answer: 'てから',
          after: '、この {会|かい}{社|しゃ}で {働|はたら}いています。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: { vi: 'Sau khi tốt nghiệp đại học, tôi làm việc ở công ty này.' }
        },
        {
          before: 'お{寺|てら}を {見|けん}{学|がく}し',
          answer: 'てから',
          after: '、{神|じん}{社|じゃ}へ {行|い}きます。',
          distractors: ['から', 'ますから', 'てまで'],
          meaning: { vi: 'Tham quan chùa xong, tôi đi đền thờ.' }
        }
      ],
      highlights: ['て', 'から'],
      title: { vi: 'Sau khi ~ (V-てから、V)' },
      explanation: {
        vi: 'V1-てから、V2: làm xong V1 rồi mới làm V2. Mẫu này nhấn mạnh thứ tự hơn て đơn thuần. Chỉ động từ cuối cho biết thì. から này đi sau thể て, nghĩa là "sau khi". Còn から đứng sau です, ます (bài 9) nghĩa là "vì".'
      },
      examples: [
        {
          ja: 'ジョギングを してから、シャワーを {浴|あ}びます。',
          meaning: { vi: 'Chạy bộ xong, tôi tắm vòi sen.' }
        },
        {
          ja: '{大|だい}{学|がく}を {出|で}てから、この {会|かい}{社|しゃ}で {働|はたら}いています。',
          meaning: { vi: 'Sau khi tốt nghiệp đại học, tôi làm ở công ty này.' }
        },
        {
          ja: 'お{寺|てら}を {見|けん}{学|がく}してから、{神|じん}{社|じゃ}へ {行|い}きます。',
          meaning: { vi: 'Tham quan chùa xong, tôi đi đền thờ.' }
        }
      ]
    },
    {
      pattern: 'N1 は N2 が Adj',
      flashcardSentences: [
        {
          ja: '{東|とう}{京|きょう}は {人|ひと}が {多|おお}いです。',
          meaning: { vi: 'Tokyo đông người.' }
        }
      ],
      clozes: [
        {
          before: '{田|た}{中|なか}さんは {髪|かみ}',
          answer: 'が',
          after: ' {長|なが}いです。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Chị Tanaka tóc dài.' }
        },
        {
          before: '{私|わたし}は {背|せ}',
          answer: 'が',
          after: ' {高|たか}くないです。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Tôi không cao.' }
        },
        {
          before: 'この {女|おんな}の {子|こ}は {目|め}が {大|おお}きくて、{口|くち}',
          answer: 'が',
          after: ' {小|ちい}さいです。',
          distractors: ['を', 'で', 'に'],
          meaning: { vi: 'Cô bé này mắt to, miệng nhỏ.' }
        }
      ],
      highlights: ['は', 'が'],
      title: { vi: 'N1 có N2 thế nào (N1 は N2 が Adj)' },
      explanation: {
        vi: 'は đánh dấu người hoặc vật đang nói tới, が đánh dấu một bộ phận hay đặc điểm của người, vật đó, còn tính từ tả bộ phận ấy. Ví dụ: {田|た}{中|なか}さんは {髪|かみ}が {長|なが}いです (chị Tanaka thì tóc dài). Cụm hay gặp: {背|せ}が {高|たか}い (cao), {頭|あたま}が いい (thông minh). Cả cụm đứng được trước danh từ: {背|せ}が {高|たか}い {人|ひと} (người cao).'
      },

      examples: [
        {
          ja: '{田|た}{中|なか}さんは {髪|かみ}が {長|なが}いです。',
          meaning: { vi: 'Chị Tanaka tóc dài.' }
        },
        { ja: '{私|わたし}は {背|せ}が {高|たか}くないです。', meaning: { vi: 'Tôi không cao.' } },
        {
          ja: 'この {女|おんな}の {子|こ}は {目|め}が {大|おお}きくて、{口|くち}が {小|ちい}さいです。',
          meaning: { vi: 'Cô bé này mắt to, miệng nhỏ.' }
        }
      ]
    },
    {
      pattern: 'どうやって V',
      flashcardSentences: [
        {
          ja: '{空|くう}{港|こう}まで どうやって {行|い}きますか。',
          meaning: { vi: 'Đi đến sân bay bằng cách nào?' }
        },
        {
          ja: '{東|とう}{京|きょう}{駅|えき}で {電|でん}{車|しゃ}に {乗|の}って、{空|くう}{港|こう}で {降|お}ります。',
          meaning: {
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
          meaning: { vi: 'Đi đến Daigakumae bằng cách nào?' }
        },
        {
          before: 'お{金|かね}を ',
          answer: 'どうやって',
          after: ' {下|お}ろしますか。',
          distractors: ['どう', 'どうして', 'いつ'],
          meaning: { vi: 'Rút tiền bằng cách nào?' }
        },
        {
          before: '「どうやって {下|お}ろしますか。」「ATM',
          answer: 'で',
          after: ' {下|お}ろします。」',
          distractors: ['に', 'を', 'から'],
          meaning: { vi: 'Rút tiền bằng cách nào? - Rút ở máy ATM.' }
        }
      ],
      highlights: ['どうやって'],
      title: { vi: 'Làm sao để ~ (どうやって V)' },
      explanation: {
        vi: 'どうやって hỏi cách làm một việc hoặc cách đi đến một nơi. Chỉ hỏi đi bằng phương tiện gì thì dùng {何|なん}で (bài 5). Nơi đến dùng まで hay へ đều được, まで thì nhấn vào cả quãng đường tới đó.'
      },
      examples: [],
      answers: {
        explanation: { vi: 'Trả lời bằng で (ở đâu, bằng gì), hoặc kể các bước nối bằng thể て.' },
        examples: [
          {
            ja: '{大|だい}{学|がく}{前|まえ}まで どうやって {行|い}きますか。',
            meaning: { vi: 'Đi đến Daigakumae bằng cách nào?' },

            dialogueGroup: 'qa-16-6-1',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: '{電|でん}{車|しゃ}に {乗|の}って、バスに {乗|の}り{換|か}えます。',
            meaning: { vi: 'Đi tàu điện rồi đổi sang xe buýt.' },

            dialogueGroup: 'qa-16-6-1',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'お{金|かね}を どうやって {下|お}ろしますか。',
            meaning: { vi: 'Rút tiền bằng cách nào?' },

            dialogueGroup: 'qa-16-6-2',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: 'ATMで {下|お}ろします。',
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
          ja: 'どの {人|ひと}が {田|た}{中|なか}さんですか。',
          meaning: { vi: 'Người nào là anh Tanaka?' }
        },
        {
          ja: 'ミラーさんの {傘|かさ}は どれですか。',
          meaning: { vi: 'Cái ô của anh Miller là cái nào?' }
        },
        {
          ja: 'あの {背|せ}が {高|たか}い {人|ひと}です。',
          meaning: { vi: 'Là người cao cao kia. (trả lời câu "Người nào là anh Tanaka?")' }
        },
        {
          ja: 'その {青|あお}い {傘|かさ}です。',
          meaning: { vi: 'Là cái ô màu xanh đó. (trả lời câu "Cái ô của anh Miller là cái nào?")' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どの',
          after: ' バスに {乗|の}りますか。',
          distractors: ['どれ', 'どちら', 'どんな'],
          meaning: { vi: 'Bạn đi xe buýt nào?' }
        },
        {
          before: '',
          answer: 'どれ',
          after: 'が あなたの かばんですか。',
          distractors: ['どの', 'どんな', 'どう'],
          meaning: { vi: 'Cái nào là cặp của bạn?' }
        },
        {
          before: '',
          answer: 'どの',
          after: ' {人|ひと}が {田|た}{中|なか}さんですか。',
          distractors: ['どれ', 'どんな', 'どう'],
          meaning: { vi: 'Người nào là anh Tanaka?' }
        }
      ],
      highlights: ['どの', 'どれ'],
      title: { vi: 'Cái nào (どの N / どれ)' },
      explanation: {
        vi: 'Cả hai đều hỏi "cái nào" khi chọn trong ba thứ trở lên. どの luôn đứng ngay trước danh từ (どの バスですか), giống この/その/あの. どれ đứng một mình, giống これ/それ/あれ (どれですか). Khi làm chủ ngữ trong câu hỏi thì dùng が, không dùng は. Chọn giữa hai thứ thì dùng どちら.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'どの バスに {乗|の}りますか。',
            meaning: { vi: 'Anh/Chị lên xe buýt nào?' },

            dialogueGroup: 'qa-16-7-1',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: '8{番|ばん}の バスに {乗|の}ります。',
            meaning: { vi: 'Tôi lên xe buýt số 8.' },

            dialogueGroup: 'qa-16-7-1',
            speaker: { name: 'アレックス', gender: 'male' }
          },
          {
            ja: 'どれが あなたの かばんですか。',
            meaning: { vi: 'Cái nào là túi của anh/chị?' },
            dialogueGroup: 'qa-16-7-2',
            speaker: { name: '駅員', gender: 'male' }
          },
          {
            ja: 'これです。',
            meaning: { vi: 'Cái này.' },
            dialogueGroup: 'qa-16-7-2',
            speaker: { name: 'クララ', gender: 'female' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson16-morning',
      title: { vi: 'Mỗi sáng' },
      titleJa: '{毎|まい}{朝|あさ}',
      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{朝|あさ} 6{時|じ}に {起|お}きます。',
          meaning: { vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' }
        },
        {
          ja: 'ジョギングを してから、シャワーを {浴|あ}びます。',
          meaning: { vi: 'Chạy bộ xong, tôi tắm vòi sen.' }
        },
        {
          ja: '{朝|あさ}ごはんを {食|た}べて、8{時|じ}ごろ うちを {出|で}ます。',
          meaning: { vi: 'Tôi ăn sáng rồi ra khỏi nhà lúc khoảng 8 giờ.' }
        },
        {
          ja: '{駅|えき}まで {歩|ある}いて、{電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: { vi: 'Tôi đi bộ đến ga rồi lên tàu điện.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người này dậy lúc mấy giờ?' },
          ja: '{何|なん}{時|じ}に {起|お}きますか。',
          choices: [
            { id: 'a', label: { vi: '6 giờ' }, ja: '6{時|じ}' },
            { id: 'b', label: { vi: '7 giờ' }, ja: '7{時|じ}' },
            { id: 'c', label: { vi: '8 giờ' }, ja: '8{時|じ}' },
            { id: 'd', label: { vi: '9 giờ' }, ja: '9{時|じ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Chạy bộ xong, người này làm gì?' },
          ja: 'ジョギングを してから、{何|なに}を しますか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Tắm vòi sen' },
              ja: 'シャワーを {浴|あ}びます'
            },
            { id: 'b', label: { vi: 'Đi ngủ' }, ja: '{寝|ね}ます' },
            {
              id: 'c',
              label: { vi: 'Gọi điện cho bạn bè' },
              ja: '{友|とも}{達|だち}に {電|でん}{話|わ}します'
            },
            {
              id: 'd',
              label: { vi: 'Rút tiền' },
              ja: 'お{金|かね}を {下|お}ろします'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Người này đi đến ga bằng cách nào?' },
          ja: '{駅|えき}まで どうやって {行|い}きますか。',
          choices: [
            { id: 'a', label: { vi: 'Đi bộ' }, ja: '{歩|ある}いて {行|い}きます' },
            { id: 'b', label: { vi: 'Đi bằng xe buýt' }, ja: 'バスで {行|い}きます' },
            {
              id: 'c',
              label: { vi: 'Đi bằng taxi' },
              ja: 'タクシーで {行|い}きます'
            },
            {
              id: 'd',
              label: { vi: 'Đi bằng xe đạp' },
              ja: '{自|じ}{転|てん}{車|しゃ}で {行|い}きます'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson16-trip',
      title: { vi: 'Đường đến Daigakumae' },
      titleJa: '{大|だい}{学|がく}{前|まえ}まで',
      lines: [
        {
          ja: 'リンさんは {大|だい}{学|がく}{前|まえ}へ {行|い}きたいです。',
          meaning: { vi: 'Chị Lin muốn đi Daigakumae.' }
        },
        {
          ja: 'JRの {駅|えき}まで {歩|ある}いて、{電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: { vi: 'Chị ấy đi bộ đến ga JR rồi lên tàu điện.' }
        },
        {
          ja: '{梅|うめ}{田|だ}で 8{番|ばん}の バスに {乗|の}り{換|か}えて、{大|だい}{学|がく}{前|まえ}で {降|お}ります。',
          meaning: { vi: 'Đến Umeda chị ấy đổi sang xe buýt số 8 rồi xuống ở Daigakumae.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Chị Lin muốn đi đâu?' },
          ja: 'リンさんは どこへ {行|い}きたいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Daigakumae' },
              ja: '{大|だい}{学|がく}{前|まえ}'
            },
            { id: 'b', label: { vi: 'Umeda' }, ja: '{梅|うめ}{田|だ}' },
            { id: 'c', label: { vi: 'Chùa' }, ja: 'お{寺|てら}' },
            { id: 'd', label: { vi: 'Ngân hàng' }, ja: '{銀|ぎん}{行|こう}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Chị ấy đổi xe ở đâu?' },
          ja: 'どこで {乗|の}り{換|か}えますか。',
          choices: [
            { id: 'a', label: { vi: 'Umeda' }, ja: '{梅|うめ}{田|だ}' },
            {
              id: 'b',
              label: { vi: 'Daigakumae' },
              ja: '{大|だい}{学|がく}{前|まえ}'
            },
            { id: 'c', label: { vi: 'Đền thờ' }, ja: '{神|じん}{社|じゃ}' },
            { id: 'd', label: { vi: 'Sân bay' }, ja: '{空|くう}{港|こう}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Chị ấy lên xe buýt số mấy?' },
          ja: '{何|なん}{番|ばん}の バスに {乗|の}りますか。',
          choices: [
            { id: 'a', label: { vi: 'Số 8' }, ja: '8{番|ばん}' },
            { id: 'b', label: { vi: 'Số 3' }, ja: '3{番|ばん}' },
            { id: 'c', label: { vi: 'Số 10' }, ja: '10{番|ばん}' },
            { id: 'd', label: { vi: 'Số 18' }, ja: '18{番|ばん}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson16-friend',
      title: { vi: 'Bạn tôi' },
      titleJa: '{私|わたし}の {友|とも}{達|だち}',
      lines: [
        {
          ja: 'マリアさんは {私|わたし}の {友|とも}{達|だち}です。',
          meaning: { vi: 'Maria là bạn tôi.' }
        },
        {
          ja: '28{歳|さい}で、{銀|ぎん}{行|こう}{員|いん}です。',
          meaning: { vi: 'Cô ấy 28 tuổi, là nhân viên ngân hàng.' }
        },
        {
          ja: '{髪|かみ}が {長|なが}くて、{目|め}が {大|おお}きいです。',
          meaning: { vi: 'Cô ấy tóc dài, mắt to.' }
        },
        {
          ja: '{明|あか}るくて、{親|しん}{切|せつ}な {人|ひと}です。',
          meaning: { vi: 'Cô ấy là người vui vẻ và tốt bụng.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Maria làm nghề gì?' },
          ja: 'マリアさんの お{仕|し}{事|ごと}は {何|なん}ですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Nhân viên ngân hàng' },
              ja: '{銀|ぎん}{行|こう}{員|いん}'
            },
            { id: 'b', label: { vi: 'Bác sĩ' }, ja: '{医|い}{者|しゃ}' },
            { id: 'c', label: { vi: 'Sinh viên' }, ja: '{学|がく}{生|せい}' },
            { id: 'd', label: { vi: 'Kỹ sư' }, ja: 'エンジニア' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Maria là người nào?' },
          ja: 'マリアさんは どの {人|ひと}ですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Người tóc dài' },
              ja: '{髪|かみ}が {長|なが}い {人|ひと}'
            },
            {
              id: 'b',
              label: { vi: 'Người tóc ngắn' },
              ja: '{髪|かみ}が {短|みじか}い {人|ひと}'
            },
            {
              id: 'c',
              label: { vi: 'Người mắt nhỏ' },
              ja: '{目|め}が {小|ちい}さい {人|ひと}'
            },
            {
              id: 'd',
              label: { vi: 'Người chân ngắn' },
              ja: '{足|あし}が {短|みじか}い {人|ひと}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Maria là người thế nào?' },
          ja: 'マリアさんは どんな {人|ひと}ですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Người vui vẻ và tốt bụng' },
              ja: '{明|あか}るくて、{親|しん}{切|せつ}な {人|ひと}'
            },
            {
              id: 'b',
              label: { vi: 'Người u ám' },
              ja: '{暗|くら}い {人|ひと}'
            },
            {
              id: 'c',
              label: { vi: 'Người trầm lặng' },
              ja: '{静|しず}かな {人|ひと}'
            },
            {
              id: 'd',
              label: { vi: 'Người bận rộn' },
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
      title: { vi: 'Dịch vụ ATM' },
      includeInQuiz: false,
      intro: { vi: 'Các nút và dịch vụ thường gặp trên màn hình ATM Nhật.' },
      items: [
        {
          word: 'お{預|あず}け{入|い}れ',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'gửi tiền' }
        },
        {
          word: 'お{振|ふ}り{込|こ}み',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'chuyển khoản' }
        },
        {
          word: 'お{振|ふ}り{替|か}え',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'chuyển giữa các tài khoản của mình' }
        },
        {
          word: 'お{引|ひ}き{出|だ}し',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'rút tiền' }
        },
        {
          word: '{通|つう}{帳|ちょう}{記|き}{入|にゅう}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'in sổ tiết kiệm' }
        },
        {
          word: '{残|ざん}{高|だか}{照|しょう}{会|かい}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { vi: 'tra cứu số dư' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: 'JR',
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
        },
        {
          word: '{大|だい}{学|がく}{前|まえ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'Daigakumae (trước trường đại học)' }
        }
      ]
    }
  ]
};
