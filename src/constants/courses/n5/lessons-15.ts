import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 15 (ご家族はお元気ですか - permission, prohibition, 〜ています states). */
export const n5Lesson15: Lesson = {
  id: 'lesson-15',
  number: 15,
  title: { vi: 'Tôi chụp ảnh ở đây được không?' },
  focus: {
    vi: 'Xin phép với 〜ても いいですか, nói cấm với 〜ては いけません, và miêu tả trạng thái và nghề nghiệp với 〜ています.'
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
      meaning: { vi: 'sống, ở' }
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
      meaning: { vi: 'catalog - ca-ta-lô' }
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
      meaning: { vi: 'mọi người, các anh/chị' }
    }
  ],
  phrases: [
    {
      word: 'ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Gia đình anh/chị có khỏe không?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson15-family',
      title: { vi: 'Sau buổi xem phim' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'yamada', name: '山田', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{山|やま}{田|だ}さん、ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。',
          meaning: { vi: 'Anh Yamada, gia đình anh có khỏe không?' }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ、{元|げん}{気|き}です。ありがとう ございます。ミラーさんは？',
          meaning: { vi: 'Vâng, khỏe cả. Cảm ơn anh. Còn anh Miller?' }
        },
        {
          speakerId: 'miller',
          ja: '{私|わたし}の {兄|あに}と {妹|いもうと}も {元|げん}{気|き}です。',
          meaning: { vi: 'Anh trai và em gái tôi cũng khỏe.' }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{今日|きょう}の {映|えい}{画|が}は どうでしたか。',
          meaning: { vi: 'Vậy à. Phim hôm nay thế nào?' }
        },
        {
          speakerId: 'miller',
          ja: 'とても {面|おも}{白|しろ}かったです。{皆|みな}さんと {行|い}きましたから、{楽|たの}しかったです。',
          meaning: { vi: 'Rất hay. Đi cùng mọi người nên vui lắm.' }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ。{来|らい}{週|しゅう} また {行|い}きましょう。',
          meaning: { vi: 'Ừ. Tuần sau đi nữa nhé.' }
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
          ja: 'すみません。この カタログを {見|み}ても いいですか。',
          meaning: { vi: 'Xin lỗi. Tôi xem ca-ta-lô này được không?' }
        },
        {
          speakerId: 'sato',
          ja: 'はい、どうぞ。',
          meaning: { vi: 'Vâng, mời chị.' }
        },
        {
          speakerId: 'lee',
          ja: 'この {製|せい}{品|ひん}の {資|し}{料|りょう}も {見|み}ても いいですか。',
          meaning: { vi: 'Tôi xem tài liệu của sản phẩm này nữa được không?' }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、いいですよ。{資|し}{料|りょう}は {机|つくえ}の {上|うえ}に あります。',
          meaning: { vi: 'Vâng, được chứ. Tài liệu ở trên bàn.' }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとう ございます。これは {何|なん}の ソフトですか。',
          meaning: { vi: 'Cảm ơn chị. Đây là phần mềm gì?' }
        },
        {
          speakerId: 'sato',
          ja: '{日|に}{本|ほん}{語|ご}の {勉|べん}{強|きょう}の ソフトです。',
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
          ja: 'すみません。ここで たばこを {吸|す}っても いいですか。',
          meaning: { vi: 'Xin lỗi. Tôi hút thuốc ở đây được không?' }
        },
        {
          speakerId: 'staff',
          ja: 'すみません、ここは ちょっと……。',
          meaning: { vi: 'Xin lỗi, ở đây thì không tiện ạ.' }
        },
        {
          speakerId: 'staff',
          ja: 'あちらで {吸|す}って ください。',
          meaning: { vi: 'Mời chị ra đằng kia hút.' }
        },
        {
          speakerId: 'lin',
          ja: 'わかりました。すみません。',
          meaning: { vi: 'Tôi hiểu rồi. Xin lỗi.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ても いいですか / V-ても いいです',
      flashcardSentences: [
        {
          ja: 'ここで {写|しゃ}{真|しん}を {撮|と}っても いいです。',
          meaning: { vi: 'Ở đây bạn chụp ảnh cũng được.' }
        },
        {
          ja: 'ええ、いいですよ。',
          meaning: { vi: 'Vâng, được chứ. (trả lời câu "Tôi hút thuốc ở đây được không?")' }
        },
        {
          ja: 'ここで たばこを {吸|す}っても いいですか。',
          meaning: { vi: 'Tôi hút thuốc ở đây được không?' }
        },
        {
          ja: 'いいえ、{吸|す}っては いけません。',
          meaning: {
            vi: 'Không, không được hút. (trả lời câu "Tôi hút thuốc ở đây được không?", nêu quy định, nhân viên hay giáo viên nói)'
          }
        },
        {
          ja: 'すみません、{外|そと}で {吸|す}って ください。',
          meaning: {
            vi: 'Xin lỗi, bạn ra ngoài hút nhé. (trả lời câu "Tôi hút thuốc ở đây được không?", từ chối nhẹ nhàng)'
          }
        }
      ],
      clozes: [
        {
          before: 'この カタログを {見|み}',
          answer: 'ても',
          after: ' いいですか。',
          distractors: ['ては', 'て', 'に'],
          meaning: { vi: 'Tôi xem cái ca-ta-lô này được không?' }
        },
        {
          before: 'ここで {写|しゃ}{真|しん}を ',
          answer: '{撮|と}っても',
          after: ' いいですか。',
          distractors: ['{撮|と}りても', '{撮|と}っては', '{撮|と}んでも'],
          meaning: { vi: 'Tôi chụp ảnh ở đây được không?' }
        },
        {
          before: '「この {部|へ}{屋|や}に {入|はい}っても いいですか。」「ええ、',
          answer: 'いいですよ',
          after: '。」',
          distractors: ['いけません', 'いいですか', '{結|けっ}{構|こう}です'],
          meaning: { vi: 'Tôi vào phòng này được không? - Vâng, được chứ.' }
        }
      ],
      highlights: ['ても', 'いい', 'です', 'か'],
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
            ja: 'この カタログを {見|み}ても いいですか。',
            meaning: { vi: 'Tôi xem ca-ta-lô này được không?' },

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
            ja: 'ここで {写|しゃ}{真|しん}を {撮|と}っても いいですか。',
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
          ja: '{教|きょう}{室|しつ}で {食|た}べては いけません。',
          meaning: { vi: 'Không được ăn trong lớp học.' }
        }
      ],
      clozes: [
        {
          before: 'ここで たばこを {吸|す}っ',
          answer: 'ては',
          after: ' いけません。',
          distractors: ['ても', 'て', 'では'],
          meaning: { vi: 'Không được hút thuốc ở đây.' }
        },
        {
          before: '{図|と}{書|しょ}{館|かん}で ',
          answer: '{食|た}べては',
          after: ' いけません。',
          distractors: ['{食|た}べても', '{食|た}べりては', '{食|た}べっては'],
          meaning: { vi: 'Không được ăn trong thư viện.' }
        },
        {
          before: 'この {部|へ}{屋|や}に {入|はい}っては ',
          answer: 'いけません',
          after: '。',
          distractors: ['いいです', 'いいですか', 'いけませんか'],
          meaning: { vi: 'Không được vào phòng này.' }
        }
      ],
      highlights: ['ては', 'いけません'],
      title: { vi: 'Cấm (〜ては いけません)' },
      explanation: {
        vi: 'Thể て + は いけません ({吸|す}って → {吸|す}っては いけません) nói không được phép làm gì. Thường dùng khi nêu quy định, nội quy, hoặc khi thầy cô, bố mẹ nhắc. Nói ngắn: だめです.'
      },

      examples: [
        {
          ja: 'ここで たばこを {吸|す}っては いけません。',
          meaning: { vi: 'Ở đây không được hút thuốc.' }
        },
        {
          ja: '{図|と}{書|しょ}{館|かん}で {食|た}べては いけません。',
          meaning: { vi: 'Trong thư viện không được ăn.' }
        },
        {
          ja: 'この {部|へ}{屋|や}に {入|はい}っては いけません。',
          meaning: { vi: 'Không được vào phòng này.' }
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      flashcardSentences: [
        {
          ja: '{姉|あね}は {結|けっ}{婚|こん}して います。',
          meaning: { vi: 'Chị gái tôi đã lập gia đình.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は その {人|ひと}を ',
          answer: '{知|し}っています',
          after: '。',
          distractors: ['{知|し}ります', '{知|し}りています', '{知|し}っていません'],
          meaning: { vi: 'Tôi biết người đó.' }
        },
        {
          before: '「その {人|ひと}を {知|し}っていますか。」「すみません、',
          answer: '{知|し}りません',
          after: '。」',
          distractors: ['{知|し}っていません', '{知|し}りませんでした', '{知|し}っています'],
          meaning: { vi: 'Bạn có biết người đó không? - Xin lỗi, tôi không biết.' }
        },
        {
          before: '{今|いま} {大|おお}{阪|さか}に ',
          answer: '{住|す}んでいます',
          after: '。',
          distractors: ['{住|す}みます', '{住|す}みています', '{住|す}んでいません'],
          meaning: { vi: 'Bây giờ tôi đang sống ở Osaka.' }
        }
      ],
      highlights: ['て', 'います', 'いません'],
      title: { vi: 'Trạng thái kết quả (〜ています)' },
      explanation: {
        vi: 'V-ています có thể miêu tả trạng thái kéo dài do hành động trước đó. Ví dụ: {知|し}っています (tôi biết), {住|す}んでいます (tôi sống), {持|も}っています (tôi có), {結|けっ}{婚|こん}しています (tôi đã có gia đình).\n- Hỏi "có biết không" là {知|し}っていますか. Phủ định là {知|し}りません, không phải {知|し}っていません. Các từ khác vẫn theo quy tắc: {住|す}んでいません, {持|も}っていません.\n- {持|も}っています là thể て います của {持|も}ちます (cầm, mang). Dùng khi có đồ vật thuộc về mình: {車|くるま}を {持|も}っています. Nói {車|くるま}が あります (bài 9) cũng được. Nhưng thứ không phải đồ vật như {時|じ}{間|かん}, {約|やく}{束|そく} thì chỉ dùng あります.\n- Nơi sống đi với に, không dùng で: {大|おお}{阪|さか}に {住|す}んでいます. Nơi làm việc thì dùng で: {銀|ぎん}{行|こう}で {働|はたら}いています.'
      },

      examples: [
        {
          ja: '{私|わたし}は その {人|ひと}を {知|し}っています。',
          meaning: { vi: 'Tôi biết người đó.' }
        },
        { ja: 'すみません、{知|し}りません。', meaning: { vi: 'Xin lỗi, tôi không biết.' } },
        {
          ja: '{今|いま} {大|おお}{阪|さか}に {住|す}んでいます。',
          meaning: { vi: 'Bây giờ tôi sống ở Osaka.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{電|でん}{子|し}{辞|じ}{書|しょ}を {持|も}っていますか。',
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
            ja: '{結|けっ}{婚|こん}していますか。',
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
          ja: '{兄|あに}は {銀|ぎん}{行|こう}で {働|はたら}いて います。',
          meaning: { vi: 'Anh trai tôi làm việc ở ngân hàng.' }
        }
      ],
      clozes: [
        {
          before: '{兄|あに}は {銀|ぎん}{行|こう}で ',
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
          before: '{父|ちち}は {工|こう}{場|じょう}で {服|ふく}を ',
          answer: '{作|つく}っています',
          after: '。',
          distractors: ['{作|つく}りています', '{作|つく}ってください', '{作|つく}っていません'],
          meaning: { vi: 'Bố tôi làm quần áo ở nhà máy.' }
        },
        {
          before:
            '{佐|さ}{藤|とう}さんは {大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}し',
          answer: 'ています',
          after: '。',
          distractors: ['てください', 'ていません', 'ましょう'],
          meaning: { vi: 'Anh Sato nghiên cứu kinh tế ở trường đại học.' }
        }
      ],
      highlights: ['て', 'います'],
      title: { vi: 'Nghề nghiệp (〜ています)' },
      explanation: { vi: 'V-ています cũng dùng để nói nghề nghiệp, thường kèm nơi làm việc.' },
      examples: [
        {
          ja: '{父|ちち}は {工|こう}{場|じょう}で {服|ふく}を {作|つく}っています。',
          meaning: { vi: 'Bố tôi làm quần áo ở nhà máy.' }
        },
        {
          ja: '{兄|あに}は {銀|ぎん}{行|こう}で {働|はたら}いています。',
          meaning: { vi: 'Anh trai tôi làm ở ngân hàng.' }
        },
        {
          ja: '{佐|さ}{藤|とう}さんは {大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}しています。',
          meaning: { vi: 'Chị Sato nghiên cứu kinh tế ở trường đại học.' }
        }
      ]
    },
    {
      pattern: 'N に V',
      flashcardSentences: [
        {
          ja: '{駅|えき}で {電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: { vi: 'Tôi lên tàu điện ở nhà ga.' }
        }
      ],
      clozes: [
        {
          before: '{喫|きっ}{茶|さ}{店|てん}',
          answer: 'に',
          after: ' {入|はい}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: { vi: 'Tôi vào quán cà phê.' }
        },
        {
          before: 'ここ',
          answer: 'に',
          after: ' {座|すわ}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: { vi: 'Tôi ngồi ở đây.' }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}',
          answer: 'に',
          after: ' {入|はい}って ください。',
          distractors: ['を', 'で', 'が'],
          meaning: { vi: 'Mời vào phòng họp.' }
        }
      ],
      highlights: ['に'],
      title: { vi: 'Vào hoặc ngồi (N に V)' },
      explanation: { vi: 'Với động từ đi vào hoặc ngồi xuống, に chỉ nơi đến.' },
      examples: [
        {
          ja: '{喫|きっ}{茶|さ}{店|てん}に {入|はい}ります。',
          meaning: { vi: 'Tôi vào quán giải khát.' }
        },
        { ja: 'ここに {座|すわ}ります。', meaning: { vi: 'Tôi ngồi ở đây.' } },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}に {入|はい}って ください。',
          meaning: { vi: 'Anh/chị hãy vào phòng họp.' }
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      flashcardSentences: [
        { ja: '{箱|はこ}に {本|ほん}を {入|い}れます。', meaning: { vi: 'Tôi bỏ sách vào hộp.' } }
      ],
      clozes: [
        {
          before: 'ここに {車|くるま}',
          answer: 'を',
          after: ' {止|と}めて ください。',
          distractors: ['が', 'に', 'で'],
          meaning: { vi: 'Hãy đỗ xe ở đây.' }
        },
        {
          before: 'この {紙|かみ}',
          answer: 'に',
          after: ' {名|な}{前|まえ}と {住|じゅう}{所|しょ}を {書|か}いて ください。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Hãy viết tên và địa chỉ vào tờ giấy này.' }
        },
        {
          before: '{机|つくえ}の {上|うえ}',
          answer: 'に',
          after: ' {資|し}{料|りょう}を {置|お}いて ください。',
          distractors: ['で', 'を', 'が'],
          meaning: { vi: 'Hãy để tài liệu lên trên bàn.' }
        }
      ],
      highlights: ['に', 'を'],
      title: { vi: 'Đặt vào/lên (N1 に N2 を V)' },
      explanation: {
        vi: 'N1 に N2 を V: đặt, đỗ hoặc viết N2 vào N1. に chỉ chỗ đặt, chỗ đỗ, chỗ viết. Đỗ xe để lại ở đâu thì dùng に: ここに {車|くるま}を {止|と}めます. Còn chỉ dừng lại ở đâu đó, như khi đi taxi, thì dùng で: {銀|ぎん}{行|こう}の {前|まえ}で {止|と}めて ください.\nNơi làm một việc cũng dùng で như bài 6: ここで {写|しゃ}{真|しん}を {撮|と}ります, ここで たばこを {吸|す}います. So sánh: {紙|かみ}に {名|な}{前|まえ}を {書|か}きます (viết tên lên giấy, tên nằm trên giấy) và {会|かい}{議|ぎ}{室|しつ}で {名|な}{前|まえ}を {書|か}きます (viết tên khi đang ở trong phòng họp). Vào, ngồi, sống ở đâu vẫn dùng に như các mục trên.'
      },
      examples: [
        {
          ja: 'ここに {車|くるま}を {止|と}めて ください。',
          meaning: { vi: 'Anh/chị hãy đỗ xe ở đây.' }
        },
        {
          ja: 'この {紙|かみ}に {名|な}{前|まえ}と {住|じゅう}{所|しょ}を {書|か}いて ください。',
          meaning: { vi: 'Anh/chị hãy viết tên và địa chỉ lên giấy này.' }
        },
        {
          ja: '{机|つくえ}の {上|うえ}に {資|し}{料|りょう}を {置|お}いて ください。',
          meaning: { vi: 'Anh/chị hãy đặt tài liệu lên bàn.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson15-researcher',
      title: { vi: 'Chị Lee' },
      titleJa: 'イーさん',
      lines: [
        {
          ja: 'イーさんは {今|いま} {横|よこ}{浜|はま}に {住|す}んで います。',
          meaning: { vi: 'Bây giờ chị Lee sống ở Yokohama.' }
        },
        {
          ja: '{大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}して います。',
          meaning: { vi: 'Chị ấy nghiên cứu kinh tế ở trường đại học.' }
        },
        {
          ja: 'イーさんは {独|どく}{身|しん}です。{家|か}{族|ぞく}は {韓|かん}{国|こく}に います。',
          meaning: { vi: 'Chị Lee còn độc thân. Gia đình chị ấy ở Hàn Quốc.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Bây giờ chị Lee sống ở đâu?' },
          ja: 'イーさんは {今|いま} どこに {住|す}んで いますか。',
          choices: [
            { id: 'a', label: { vi: 'Yokohama' }, ja: '{横|よこ}{浜|はま}' },
            { id: 'b', label: { vi: 'Osaka' }, ja: '{大|おお}{阪|さか}' },
            { id: 'c', label: { vi: 'Hàn Quốc' }, ja: '{韓|かん}{国|こく}' },
            { id: 'd', label: { vi: 'Tokyo' }, ja: '{東|とう}{京|きょう}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Chị ấy nghiên cứu gì?' },
          ja: '{何|なに}を {研|けん}{究|きゅう}して いますか。',
          choices: [
            { id: 'a', label: { vi: 'Kinh tế' }, ja: '{経|けい}{済|ざい}' },
            { id: 'b', label: { vi: 'Phần mềm' }, ja: 'ソフト' },
            { id: 'c', label: { vi: 'Tiếng Nhật' }, ja: '{日|に}{本|ほん}{語|ご}' },
            { id: 'd', label: { vi: 'Mỹ thuật' }, ja: '{美|び}{術|じゅつ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Gia đình chị ấy ở đâu?' },
          ja: '{家|か}{族|ぞく}は どこに いますか。',
          choices: [
            { id: 'a', label: { vi: 'Hàn Quốc' }, ja: '{韓|かん}{国|こく}' },
            { id: 'b', label: { vi: 'Yokohama' }, ja: '{横|よこ}{浜|はま}' },
            { id: 'c', label: { vi: 'Trung Quốc' }, ja: '{中|ちゅう}{国|ごく}' },
            { id: 'd', label: { vi: 'Mỹ' }, ja: 'アメリカ' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson15-office-rules',
      title: { vi: 'Phòng họp' },
      titleJa: '{会|かい}{議|ぎ}{室|しつ}',
      lines: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}で {食|た}べては いけません。',
          meaning: { vi: 'Không được ăn trong phòng họp.' }
        },
        {
          ja: 'お{茶|ちゃ}や コーヒーを {飲|の}んでも いいです。',
          meaning: { vi: 'Được uống trà, cà phê.' }
        },
        {
          ja: '{資|し}{料|りょう}は {机|つくえ}の {上|うえ}に {置|お}いて ください。',
          meaning: { vi: 'Tài liệu thì hãy đặt lên bàn.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Có được ăn trong phòng họp không?' },
          ja: '{会|かい}{議|ぎ}{室|しつ}で {食|た}べても いいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Không, không được' },
              ja: 'いいえ、いけません'
            },
            { id: 'b', label: { vi: 'Có, được' }, ja: 'はい、いいです' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Trong phòng họp được uống gì?' },
          ja: '{会|かい}{議|ぎ}{室|しつ}で {何|なに}を {飲|の}んでも いいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Trà, cà phê' },
              ja: 'お{茶|ちゃ}や コーヒー'
            },
            { id: 'b', label: { vi: 'Bia' }, ja: 'ビール' },
            { id: 'c', label: { vi: 'Rượu vang' }, ja: 'ワイン' },
            { id: 'd', label: { vi: 'Rượu' }, ja: 'お{酒|さけ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Đặt tài liệu ở đâu?' },
          ja: '{資|し}{料|りょう}を どこに {置|お}きますか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Trên bàn' },
              ja: '{机|つくえ}の {上|うえ}'
            },
            {
              id: 'b',
              label: { vi: 'Dưới bàn' },
              ja: '{机|つくえ}の {下|した}'
            },
            { id: 'c', label: { vi: 'Trên ghế' }, ja: 'いすの {上|うえ}' },
            {
              id: 'd',
              label: { vi: 'Bên ngoài phòng họp' },
              ja: '{会|かい}{議|ぎ}{室|しつ}の {外|そと}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson15-factory',
      title: { vi: 'Nhà máy' },
      titleJa: '{工|こう}{場|じょう}',
      lines: [
        {
          ja: 'この {工|こう}{場|じょう}は {服|ふく}と かばんを {作|つく}って います。',
          meaning: { vi: 'Nhà máy này làm quần áo và cặp, túi.' }
        },
        { ja: 'カタログは ここに あります。', meaning: { vi: 'Ca-ta-lô ở đây.' } },
        {
          ja: 'カタログを {見|み}ても いいですが、あの {部|へ}{屋|や}に {入|はい}っては いけません。',
          meaning: { vi: 'Xem ca-ta-lô thì được, nhưng không được vào căn phòng kia.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Nhà máy này làm gì?' },
          ja: 'この {工|こう}{場|じょう}は {何|なに}を {作|つく}って いますか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Quần áo và cặp, túi' },
              ja: '{服|ふく}と かばん'
            },
            { id: 'b', label: { vi: 'Phần mềm' }, ja: 'ソフト' },
            { id: 'c', label: { vi: 'Đồ ăn' }, ja: '{食|た}べ{物|もの}' },
            { id: 'd', label: { vi: 'Xe ô tô' }, ja: '{車|くるま}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Ca-ta-lô ở đâu?' },
          ja: 'カタログは どこに ありますか。',
          choices: [
            { id: 'a', label: { vi: 'Ở đây' }, ja: 'ここ' },
            {
              id: 'b',
              label: { vi: 'Trong căn phòng kia' },
              ja: 'あの {部|へ}{屋|や}'
            },
            {
              id: 'c',
              label: { vi: 'Trong phòng họp' },
              ja: '{会|かい}{議|ぎ}{室|しつ}'
            },
            {
              id: 'd',
              label: { vi: 'Ở tòa thị chính' },
              ja: '{市|し}{役|やく}{所|しょ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { vi: 'Có được vào căn phòng kia không?' },
          ja: 'あの {部|へ}{屋|や}に {入|はい}っても いいですか。',
          choices: [
            {
              id: 'a',
              label: { vi: 'Không, không được' },
              ja: 'いいえ、いけません'
            },
            { id: 'b', label: { vi: 'Có, được' }, ja: 'はい、いいです' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { vi: 'Nghề nghiệp' },
      includeInQuiz: false,
      intro: { vi: 'Tên nghề thường gặp, nhóm tham khảo.' },
      items: [
        {
          word: '{会|かい}{社|しゃ}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhân viên công ty' }
        },
        {
          word: '{公|こう}{務|む}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'công chức' }
        },
        {
          word: '{駅|えき}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhân viên nhà ga' }
        },
        {
          word: '{銀|ぎん}{行|こう}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhân viên ngân hàng' }
        },
        {
          word: '{郵|ゆう}{便|びん}{局|きょく}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhân viên bưu điện' }
        },
        {
          word: '{店|てん}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhân viên cửa hàng' }
        },
        {
          word: '{調|ちょう}{理|り}{師|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'đầu bếp (có chứng chỉ)' }
        },
        {
          word: '{理|り}{容|よう}{師|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thợ cắt tóc nam (có chứng chỉ)' }
        },
        {
          word: '{美|び}{容|よう}{師|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'thợ làm tóc/nail (có chứng chỉ)' }
        },
        {
          word: '{教|きょう}{師|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'giáo viên (trường học)' }
        },
        {
          word: '{弁|べん}{護|ご}{士|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'luật sư' }
        },
        {
          word: '{研|けん}{究|きゅう}{者|しゃ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhà nghiên cứu' }
        },
        {
          word: '{医|い}{者|しゃ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'bác sĩ' }
        },
        {
          word: '{看|かん}{護|ご}{師|し}',
          partOfSpeech: 'noun',
          meaning: { vi: 'y tá (có chứng chỉ)' }
        },
        {
          word: '{運|うん}{転|てん}{手|しゅ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'tài xế' }
        },
        {
          word: '{警|けい}{察|さつ}{官|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'cảnh sát' }
        },
        {
          word: '{外|がい}{交|こう}{官|かん}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhà ngoại giao' }
        },
        {
          word: '{政|せい}{治|じ}{家|か}',
          partOfSpeech: 'noun',
          meaning: { vi: 'chính trị gia' }
        },
        {
          word: '{画|が}{家|か}',
          partOfSpeech: 'noun',
          meaning: { vi: 'họa sĩ' }
        },
        {
          word: '{作|さっ}{家|か}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhà văn' }
        },
        {
          word: '{音|おん}{楽|がく}{家|か}',
          partOfSpeech: 'noun',
          meaning: { vi: 'nhạc sĩ' }
        },
        {
          word: '{建|けん}{築|ちく}{家|か}',
          partOfSpeech: 'noun',
          meaning: { vi: 'kiến trúc sư' }
        },
        {
          word: 'エンジニア',
          partOfSpeech: 'noun',
          meaning: { vi: 'engineer - kỹ sư' }
        },
        {
          word: 'デザイナー',
          partOfSpeech: 'noun',
          meaning: { vi: 'designer - nhà thiết kế' }
        },
        {
          word: 'ジャーナリスト',
          partOfSpeech: 'noun',
          meaning: { vi: 'journalist - nhà báo' }
        },
        {
          word: '{歌|か}{手|しゅ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'ca sĩ' }
        },
        {
          word: '{俳|はい}{優|ゆう}',
          partOfSpeech: 'noun',
          meaning: { vi: 'diễn viên' }
        },
        {
          word: 'スポーツ{選|せん}{手|しゅ}',
          partOfSpeech: 'noun',
          meaning: { vi: 'vận động viên' }
        }
      ]
    }
  ]
};
