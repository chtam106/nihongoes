import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 15 (ご家族はお元気ですか - permission, prohibition, 〜ています states). */
export const n5Lesson15: Lesson = {
  id: 'lesson-15',
  number: 15,
  title: { vi: 'Tôi chụp ảnh ở đây được không?' },
  focus: {
    vi: 'Xin phép với 〜ても いいですか, cấm làm gì với 〜ては いけません, nói trạng thái, nghề nghiệp với 〜ています, và nói vào đâu, để ở đâu với に.'
  },
  vocab: [
    {
      word: '{置|お}きます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đặt, để (nhóm 1: 置いて, khác 起きます "thức dậy" nhóm 2: 起きて)' }
    },
    {
      word: '{作|つく}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm, chế tạo, sản xuất' }
    },
    {
      word: '{売|う}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'bán (車を～: bán ô tô)' }
    },
    {
      word: '{知|し}ります',
      partOfSpeech: 'verb',
      meaning: { vi: 'biết (trạng thái: 知っています / 知りません)' }
    },
    {
      word: '{住|す}みます',
      partOfSpeech: 'verb',
      meaning: { vi: 'sinh sống, ở lâu dài (tại một nơi)' }
    },
    {
      word: '{研|けん}{究|きゅう}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'nghiên cứu' }
    },
    {
      word: '{思|おも}い{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhớ ra (名前を～: nhớ ra tên)' }
    },
    {
      word: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: {
        vi: 'kính ngữ của います / 行きます / 来ます (ở, đi, đến), dùng cho khách, người trên, không dùng cho mình (先生は いらっしゃいますか: Thầy/Cô có ở đây không ạ?)'
      }
    },
    {
      word: '{資|し}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tài liệu' }
    },
    {
      word: 'カタログ',
      partOfSpeech: 'noun',
      meaning: { vi: 'catalog (cuốn giới thiệu sản phẩm)' }
    },
    {
      word: '{時|じ}{刻|こく}{表|ひょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bảng giờ chạy tàu' }
    },
    {
      word: '{服|ふく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'quần áo' }
    },
    {
      word: '{製|せい}{品|ひん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'sản phẩm' }
    },
    {
      word: 'ソフト',
      partOfSpeech: 'noun',
      meaning: { vi: 'software - phần mềm' }
    },
    {
      word: '{電|でん}{子|し}{辞|じ}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'từ điển điện tử' }
    },
    {
      word: '{経|けい}{済|ざい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'kinh tế' }
    },
    {
      word: '{市|し}{役|やく}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tòa thị chính' }
    },
    {
      word: '{工|こう}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà máy, xưởng' }
    },
    {
      word: '{高|こう}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'trường trung học phổ thông' }
    },
    {
      word: '{歯|は}{医|い}{者|しゃ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nha sĩ, phòng khám nha khoa' }
    },
    {
      word: '{床|とこ}{屋|や}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tiệm cắt tóc nam, thợ cắt tóc' }
    },
    {
      word: 'プレイガイド',
      partOfSpeech: 'noun',
      meaning: { vi: 'play guide - đại lý bán vé (ca nhạc, thể thao)' }
    },
    {
      word: '{独|どく}{身|しん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'độc thân' }
    },
    {
      word: '{専|せん}{門|もん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chuyên môn, chuyên ngành' }
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'mọi người, các anh/chị (lịch sự, không tính mình)' }
    }
  ],
  phrases: [
    {
      word: 'ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Gia đình anh/chị có khỏe không?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson15-family',
      title: { vi: 'Ảnh gia đình' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'yamada', name: '山田', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{山|やま}{田|だ}さん、ご{家|か}{族|ぞく}はお{元|げん}{気|き}ですか？',
          meaning: { vi: 'Anh Yamada, gia đình anh có khỏe không?' }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ、{元|げん}{気|き}です。ありがとうございます。これは{家|か}{族|ぞく}の{写|しゃ}{真|しん}です。',
          meaning: { vi: 'Vâng, khỏe cả. Cảm ơn anh. Đây là ảnh gia đình tôi.' }
        },
        {
          speakerId: 'miller',
          ja: 'すてきな{写|しゃ}{真|しん}ですね。この{方|かた}は{妹|いもうと}さんですか？',
          meaning: { vi: 'Ảnh đẹp quá. Người này là em gái anh à?' }
        },
        {
          speakerId: 'yamada',
          ja: 'はい。{妹|いもうと}は{独|どく}{身|しん}です。{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}しています。',
          meaning: {
            vi: 'Vâng. Em gái tôi còn độc thân. Em ấy nghiên cứu kinh tế ở trường đại học.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'お{兄|にい}さんもいらっしゃいますか？',
          meaning: { vi: 'Anh có anh trai nữa không?' }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ。{兄|あに}は{結|けっ}{婚|こん}しています。{今|いま}、{北|ほっ}{海|かい}{道|どう}に{住|す}んでいます。',
          meaning: { vi: 'Có. Anh trai tôi đã có gia đình. Bây giờ anh ấy sống ở Hokkaido.' }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。{私|わたし}の{兄|あに}はアメリカの{会|かい}{社|しゃ}でソフトを{作|つく}っています。',
          meaning: { vi: 'Vậy à. Anh trai tôi làm phần mềm ở một công ty bên Mỹ.' }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。アメリカは{遠|とお}いですね。',
          meaning: { vi: 'Vậy à. Mỹ thì xa nhỉ.' }
        }
      ]
    },
    {
      id: 'conv-lesson15-catalog',
      title: { vi: 'Ở quầy sản phẩm' },
      speakers: [
        { id: 'lee', name: 'イー', gender: 'female' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lee',
          ja: 'すみません。このカタログを{見|み}てもいいですか？',
          meaning: { vi: 'Xin lỗi. Tôi xem catalog này được không?' }
        },
        {
          speakerId: 'sato',
          ja: 'はい、どうぞ。こちらに{座|すわ}ってください。',
          meaning: { vi: 'Vâng, mời chị. Chị ngồi đây ạ.' }
        },
        {
          speakerId: 'lee',
          ja: 'この{製|せい}{品|ひん}の{資|し}{料|りょう}も{見|み}てもいいですか？',
          meaning: { vi: 'Tôi xem tài liệu của sản phẩm này nữa được không?' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、いいですよ。すみませんが、この{紙|かみ}に{名|な}{前|まえ}と{電|でん}{話|わ}{番|ばん}{号|ごう}を{書|か}いてください。',
          meaning: {
            vi: 'Vâng, được chứ. Xin lỗi, chị viết tên và số điện thoại vào tờ giấy này giúp tôi.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとうございます。これは{何|なん}のソフトですか？',
          meaning: { vi: 'Cảm ơn chị. Đây là phần mềm gì?' }
        },
        {
          speakerId: 'sato',
          ja: '{日|に}{本|ほん}{語|ご}の{勉|べん}{強|きょう}のソフトです。',
          meaning: { vi: 'Là phần mềm học tiếng Nhật.' }
        }
      ]
    },
    {
      id: 'conv-lesson15-smoking',
      title: { vi: 'Hút thuốc ở đây được không?' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。ここでたばこを{吸|す}ってもいいですか？',
          meaning: { vi: 'Xin lỗi. Tôi hút thuốc ở đây được không?' }
        },
        {
          speakerId: 'staff',
          ja: 'すみません、ここはちょっと……。',
          meaning: { vi: 'Xin lỗi, ở đây thì không tiện ạ.' }
        },
        {
          speakerId: 'staff',
          ja: 'あちらで{吸|す}ってください。',
          meaning: { vi: 'Mời chị ra đằng kia hút.' }
        },
        {
          speakerId: 'lin',
          ja: 'わかりました。すみません。',
          meaning: { vi: 'Tôi hiểu rồi. Xin lỗi.' }
        }
      ]
    },
    {
      id: 'conv-lesson15-test',
      title: { vi: 'Trước giờ kiểm tra' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: '{皆|みな}さん、これから{試|し}{験|けん}です。この{紙|かみ}に{名|な}{前|まえ}を{書|か}いてください。',
          meaning: { vi: 'Các em, bây giờ là giờ kiểm tra. Các em viết tên vào tờ giấy này.' }
        },
        {
          speakerId: 'tom',
          ja: '{先|せん}{生|せい}、{電|でん}{子|し}{辞|じ}{書|しょ}を{使|つか}ってもいいですか？',
          meaning: { vi: 'Thưa thầy, em dùng từ điển điện tử được không ạ?' }
        },
        {
          speakerId: 'yamada',
          ja: 'いいえ、{辞|じ}{書|しょ}を{使|つか}ってはいけません。',
          meaning: { vi: 'Không, không được dùng từ điển.' }
        },
        {
          speakerId: 'tom',
          ja: 'はい、わかりました。ボールペンで{書|か}いてもいいですか？',
          meaning: { vi: 'Vâng, em hiểu rồi. Em viết bằng bút bi được không ạ?' }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ、いいですよ。',
          meaning: { vi: 'Ừ, được.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ても いいですか / V-ても いいです',
      flashcardSentences: [
        {
          ja: 'ここで{写|しゃ}{真|しん}を{撮|と}ってもいいです。',
          meaning: { vi: 'Bạn chụp ảnh ở đây được.' }
        },
        {
          ja: 'ええ、いいですよ。',
          meaning: { vi: 'Vâng, được chứ. (trả lời câu "Tôi hút thuốc ở đây được không?")' }
        },
        {
          ja: 'ここでたばこを{吸|す}ってもいいですか？',
          meaning: { vi: 'Tôi hút thuốc ở đây được không?' }
        },
        {
          ja: 'いいえ、{吸|す}ってはいけません。',
          meaning: {
            vi: 'Không, không được hút. (trả lời câu "Tôi hút thuốc ở đây được không?", nêu quy định, giáo viên hay người quản lý nói)'
          }
        },
        {
          ja: 'すみません、{外|そと}で{吸|す}ってください。',
          meaning: {
            vi: 'Xin lỗi, bạn ra ngoài hút nhé. (trả lời câu "Tôi hút thuốc ở đây được không?", từ chối nhẹ nhàng)'
          }
        }
      ],
      clozes: [
        {
          before: 'このカタログを{見|み}',
          answer: 'ても',
          after: 'いいですか？',
          distractors: ['ては', 'でも', 'に'],
          meaning: { vi: 'Tôi xem catalog này được không?' }
        },
        {
          before: 'ここで{写|しゃ}{真|しん}を',
          answer: '{撮|と}っても',
          after: 'いいですか？',
          distractors: ['{撮|と}りても', '{撮|と}っては', '{撮|と}んでも'],
          meaning: { vi: 'Tôi chụp ảnh ở đây được không?' }
        },
        {
          before: '「この{部|へ}{屋|や}に{入|はい}ってもいいですか？」「ええ、',
          answer: 'いいですよ',
          after: '。」',
          distractors: ['いけません', 'いいですか', 'だめです'],
          meaning: { vi: 'Tôi vào phòng này được không? - Vâng, được chứ.' }
        }
      ],
      title: { vi: 'Xin phép (〜ても いいですか)' },
      explanation: {
        vi: 'Thể て + も いいですか ({吸|す}って → {吸|す}っても いいですか) hỏi có được làm gì không. V-ても いいです (không có か) cho phép.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Đồng ý: はい、いいです hoặc ええ、いいですよ. Không cho phép: すみません、ちょっと…… là cách từ chối mềm, hay dùng nhất. Cũng có thể xin lỗi rồi nêu lý do hoặc cách khác. いいえ、V-ては いけません thì mạnh, nêu quy định, do giáo viên hay người quản lý nói. Nói với khách hay người trên thì nghe như ra lệnh. Không trả lời いいえ、よくないです.'
        },
        examples: [
          {
            ja: 'このカタログを{見|み}てもいいですか？',
            meaning: { vi: 'Tôi xem catalog này được không?' },

            dialogueGroup: 'qa-15-1-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、いいですよ。どうぞ。',
            meaning: { vi: 'Vâng, được chứ. Xin mời.' },
            dialogueGroup: 'qa-15-1-1',
            speaker: { name: '店員', gender: 'female' }
          },
          {
            ja: 'ここで{写|しゃ}{真|しん}を{撮|と}ってもいいですか？',
            meaning: { vi: 'Tôi chụp ảnh ở đây được không?' },

            dialogueGroup: 'qa-15-1-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: 'すみません、ちょっと……。',
            meaning: { vi: 'Xin lỗi, chỗ này thì không tiện...' },
            dialogueGroup: 'qa-15-1-2',
            speaker: { name: '係員', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V-ては いけません',
      flashcardSentences: [
        {
          ja: '{教|きょう}{室|しつ}で{食|た}べてはいけません。',
          meaning: { vi: 'Không được ăn trong lớp học.' }
        }
      ],
      clozes: [
        {
          before: 'ここでたばこを{吸|す}っ',
          answer: 'ては',
          after: 'いけません。',
          distractors: ['ても', 'て', 'では'],
          meaning: { vi: 'Không được hút thuốc ở đây.' }
        },
        {
          before: '{図|と}{書|しょ}{館|かん}で',
          answer: '{食|た}べては',
          after: 'いけません。',
          distractors: ['{食|た}べても', '{食|た}べりては', '{食|た}べっては'],
          meaning: { vi: 'Không được ăn trong thư viện.' }
        },
        {
          before: 'この{部|へ}{屋|や}に{入|はい}っては',
          answer: 'いけません',
          after: '。',
          distractors: ['いいです', 'いいですか', 'いけませんか'],
          meaning: { vi: 'Không được vào phòng này.' }
        }
      ],
      title: { vi: 'Cấm (〜ては いけません)' },
      explanation: {
        vi: 'Thể て + は いけません ({吸|す}って → {吸|す}っては いけません) nói không được phép làm gì. Thường dùng khi nêu quy định, nội quy, hoặc khi thầy cô, bố mẹ nhắc. Nói ngắn: だめです.'
      },

      examples: [
        {
          ja: 'ここでたばこを{吸|す}ってはいけません。',
          meaning: { vi: 'Không được hút thuốc ở đây.' }
        },
        {
          ja: '{図|と}{書|しょ}{館|かん}で{食|た}べてはいけません。',
          meaning: { vi: 'Không được ăn trong thư viện.' }
        },
        {
          ja: 'この{部|へ}{屋|や}に{入|はい}ってはいけません。',
          meaning: { vi: 'Không được vào phòng này.' }
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      flashcardSentences: [
        {
          ja: '{姉|あね}は{結|けっ}{婚|こん}しています。',
          meaning: { vi: 'Chị gái tôi đã lập gia đình.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}はその{人|ひと}を',
          answer: '{知|し}っています',
          after: '。',
          distractors: ['{知|し}ります', '{知|し}りています', '{知|し}っていません'],
          meaning: { vi: 'Tôi biết người đó.' }
        },
        {
          before: '「その{人|ひと}を{知|し}っていますか？」「すみません、',
          answer: '{知|し}りません',
          after: '。」',
          distractors: ['{知|し}っていません', '{知|し}りませんでした', '{知|し}っています'],
          meaning: { vi: 'Bạn có biết người đó không? - Xin lỗi, tôi không biết.' }
        },
        {
          before: '{今|いま}、{大|おお}{阪|さか}に',
          answer: '{住|す}んでいます',
          after: '。',
          distractors: ['{住|す}みます', '{住|す}みています', '{住|す}んでいません'],
          meaning: { vi: 'Bây giờ tôi sống ở Osaka.' }
        }
      ],
      title: { vi: 'Trạng thái kết quả (〜ています)' },
      explanation: {
        vi: 'V-ています có thể miêu tả trạng thái kéo dài do hành động trước đó. Ví dụ: {知|し}っています (tôi biết), {住|す}んでいます (tôi sống), {持|も}っています (tôi có), {結|けっ}{婚|こん}しています (tôi đã có gia đình).\n- Hỏi "có biết không" là {知|し}っていますか. Phủ định là {知|し}りません, không phải {知|し}っていません. Các từ khác vẫn theo quy tắc: {住|す}んでいません, {持|も}っていません.\n- {持|も}っています là thể て います của {持|も}ちます, có hai nghĩa: đang cầm trên tay (bài 14), và có một đồ vật thuộc về mình. Ví dụ: {車|くるま}を {持|も}っています. Nói {車|くるま}が あります (bài 9) cũng được. Nhưng thứ không phải đồ vật như {時|じ}{間|かん}, {約|やく}{束|そく} thì chỉ dùng あります.\n- Nơi sống đi với に, không dùng で: {大|おお}{阪|さか}に {住|す}んでいます. Nơi làm việc thì dùng で: {銀|ぎん}{行|こう}で {働|はたら}いています.'
      },

      examples: [
        {
          ja: '{私|わたし}はその{人|ひと}を{知|し}っています。',
          meaning: { vi: 'Tôi biết người đó.' }
        },
        { ja: 'すみません、{知|し}りません。', meaning: { vi: 'Xin lỗi, tôi không biết.' } },
        {
          ja: '{今|いま}、{大|おお}{阪|さか}に{住|す}んでいます。',
          meaning: { vi: 'Bây giờ tôi sống ở Osaka.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{電|でん}{子|し}{辞|じ}{書|しょ}を{持|も}っていますか？',
            meaning: { vi: 'Anh/chị có từ điển điện tử không?' },

            dialogueGroup: 'qa-15-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'はい、{持|も}っています。',
            meaning: { vi: 'Có, tôi có.' },

            dialogueGroup: 'qa-15-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{結|けっ}{婚|こん}していますか？',
            meaning: { vi: 'Anh/chị đã có gia đình chưa?' },
            dialogueGroup: 'qa-15-3-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{独|どく}{身|しん}です。',
            meaning: { vi: 'Chưa, tôi còn độc thân.' },
            dialogueGroup: 'qa-15-3-2',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V-ています (occupation)',
      flashcardSentences: [
        {
          ja: '{兄|あに}は{銀|ぎん}{行|こう}で{働|はたら}いています。',
          meaning: { vi: 'Anh trai tôi làm việc ở ngân hàng.' }
        }
      ],
      clozes: [
        {
          before: '{兄|あに}は{銀|ぎん}{行|こう}で',
          answer: '{働|はたら}いています',
          after: '。',
          distractors: [
            '{働|はたら}きています',
            '{働|はたら}いてください',
            '{働|はたら}いていません'
          ],
          meaning: { vi: 'Anh trai tôi làm việc ở ngân hàng.' }
        },
        {
          before: '{父|ちち}は{工|こう}{場|じょう}で{服|ふく}を',
          answer: '{作|つく}っています',
          after: '。',
          distractors: ['{作|つく}りています', '{作|つく}ってください', '{作|つく}っていません'],
          meaning: { vi: 'Bố tôi làm quần áo ở nhà máy.' }
        },
        {
          before: 'リンさんは{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}し',
          answer: 'ています',
          after: '。',
          distractors: ['てください', 'ていません', 'ましょう'],
          meaning: { vi: 'Chị Lin nghiên cứu kinh tế ở trường đại học.' }
        }
      ],
      title: { vi: 'Nghề nghiệp (〜ています)' },
      explanation: {
        vi: 'V-ています cũng dùng để nói nghề nghiệp, thường kèm nơi làm việc. Cũng dùng cho việc lặp lại đều đặn trong thời gian dài: cửa hàng bán gì, công ty làm ra gì, ai đang học ở đâu.'
      },
      examples: [
        {
          ja: '{父|ちち}は{工|こう}{場|じょう}で{服|ふく}を{作|つく}っています。',
          meaning: { vi: 'Bố tôi làm quần áo ở nhà máy.' }
        },
        {
          ja: '{兄|あに}は{銀|ぎん}{行|こう}で{働|はたら}いています。',
          meaning: { vi: 'Anh trai tôi làm việc ở ngân hàng.' }
        },
        {
          ja: 'リンさんは{大|だい}{学|がく}で{経|けい}{済|ざい}を{研|けん}{究|きゅう}しています。',
          meaning: { vi: 'Chị Lin nghiên cứu kinh tế ở trường đại học.' }
        },
        {
          ja: 'あのスーパーでナンプラーを{売|う}っています。',
          meaning: { vi: 'Siêu thị kia có bán nước mắm.' }
        }
      ]
    },
    {
      pattern: 'N に V',
      flashcardSentences: [
        {
          ja: 'この{椅|い}{子|す}に{座|すわ}ってください。',
          meaning: { vi: 'Mời anh/chị ngồi ghế này.' }
        }
      ],
      clozes: [
        {
          before: '{喫|きっ}{茶|さ}{店|てん}',
          answer: 'に',
          after: '{入|はい}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: { vi: 'Tôi vào quán cà phê.' }
        },
        {
          before: 'ここ',
          answer: 'に',
          after: '{座|すわ}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: { vi: 'Tôi ngồi ở đây.' }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}',
          answer: 'に',
          after: '{入|はい}ってください。',
          distractors: ['を', 'で', 'が'],
          meaning: { vi: 'Mời anh/chị vào phòng họp.' }
        }
      ],
      title: { vi: 'Vào hoặc ngồi (N に V)' },
      explanation: {
        vi: 'Với {入|はい}ります (vào) và {座|すわ}ります (ngồi), に chỉ nơi mình có mặt sau khi vào hoặc ngồi xuống.'
      },
      examples: [
        {
          ja: '{喫|きっ}{茶|さ}{店|てん}に{入|はい}ります。',
          meaning: { vi: 'Tôi vào quán cà phê.' }
        },
        { ja: 'ここに{座|すわ}ります。', meaning: { vi: 'Tôi ngồi ở đây.' } },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}に{入|はい}ってください。',
          meaning: { vi: 'Mời anh/chị vào phòng họp.' }
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      flashcardSentences: [
        {
          ja: 'ここに{名|な}{前|まえ}を{書|か}いてください。',
          meaning: { vi: 'Anh/chị hãy viết tên vào đây.' }
        }
      ],
      clozes: [
        {
          before: 'ここに{車|くるま}',
          answer: 'を',
          after: '{止|と}めてください。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Anh/chị hãy đỗ xe ở đây.' }
        },
        {
          before: 'この{紙|かみ}',
          answer: 'に',
          after: '{名|な}{前|まえ}と{住|じゅう}{所|しょ}を{書|か}いてください。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Anh/chị hãy viết tên và địa chỉ vào tờ giấy này.' }
        },
        {
          before: '{机|つくえ}の{上|うえ}',
          answer: 'に',
          after: '{資|し}{料|りょう}を{置|お}いてください。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Anh/chị hãy để tài liệu lên bàn.' }
        }
      ],
      title: { vi: 'Đặt vào/lên (N1 に N2 を V)' },
      explanation: {
        vi: 'N1 に N2 を V: đặt, đỗ hoặc viết N2 vào N1. に chỉ chỗ đặt, chỗ đỗ, chỗ viết. Đỗ xe để lại ở đâu thì dùng に: ここに {車|くるま}を {止|と}めます. Còn chỉ dừng lại ở đâu đó, như khi đi taxi, thì dùng で: {銀|ぎん}{行|こう}の {前|まえ}で {止|と}めて ください.\nNơi làm một việc cũng dùng で như bài 6: ここで {写|しゃ}{真|しん}を {撮|と}ります, ここで たばこを {吸|す}います. So sánh: {紙|かみ}に {名|な}{前|まえ}を {書|か}きます (viết tên lên giấy, tên nằm trên giấy) và {会|かい}{議|ぎ}{室|しつ}で {名|な}{前|まえ}を {書|か}きます (viết tên khi đang ở trong phòng họp). Vào, ngồi, sống ở đâu vẫn dùng に như các mục trên.'
      },
      examples: [
        {
          ja: 'ここに{車|くるま}を{止|と}めてください。',
          meaning: { vi: 'Anh/chị hãy đỗ xe ở đây.' }
        },
        {
          ja: 'この{紙|かみ}に{名|な}{前|まえ}と{住|じゅう}{所|しょ}を{書|か}いてください。',
          meaning: { vi: 'Anh/chị hãy viết tên và địa chỉ vào tờ giấy này.' }
        },
        {
          ja: '{机|つくえ}の{上|うえ}に{資|し}{料|りょう}を{置|お}いてください。',
          meaning: { vi: 'Anh/chị hãy để tài liệu lên bàn.' }
        }
      ]
    }
  ]
};
