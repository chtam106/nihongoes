import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 15 (ご家族はお元気ですか - permission, prohibition, 〜ています states). */
export const n5Lesson15: Lesson = {
  id: 'lesson-15',
  number: 15,
  title: {
    en: 'May I take a photo here?',
    vi: 'Tôi chụp ảnh ở đây được không?'
  },
  focus: {
    en: 'Ask permission with 〜ても いいですか, express prohibition with 〜ては いけません, and describe states and occupations with 〜ています.',
    vi: 'Xin phép với 〜ても いいですか, nói cấm với 〜ては いけません, và miêu tả trạng thái và nghề nghiệp với 〜ています.'
  },
  vocab: [
    {
      word: '{置|お}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to put, to place', vi: 'đặt, để' }
    },
    {
      word: '{作|つく}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to make, to produce', vi: 'làm, chế tạo, sản xuất' }
    },
    {
      word: '{売|う}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to sell', vi: 'bán' }
    },
    {
      word: '{知|し}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to get to know (state: 知っています / 知りません)',
        vi: 'biết (trạng thái: 知っています / 知りません)'
      }
    },
    {
      word: '{住|す}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to live, to reside', vi: 'sống, ở' }
    },
    {
      word: '{研|けん}{究|きゅう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to research', vi: 'nghiên cứu' }
    },
    {
      word: '{思|おも}い{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to remember, to recall', vi: 'nhớ ra' }
    },
    {
      word: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      meaning: {
        en: 'honorific for います / 行きます / 来ます (to be, to go, to come)',
        vi: 'kính ngữ của います / 行きます / 来ます (ở, đi, đến)'
      }
    },
    {
      word: '{資|し}{料|りょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'materials, documents', vi: 'tài liệu' }
    },
    {
      word: 'カタログ',
      partOfSpeech: 'noun',
      meaning: { en: 'catalog', vi: 'catalog - ca-ta-lô' }
    },
    {
      word: '{時|じ}{刻|こく}{表|ひょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'timetable', vi: 'bảng giờ chạy tàu' }
    },
    {
      word: '{服|ふく}',
      partOfSpeech: 'noun',
      meaning: { en: 'clothes', vi: 'quần áo' }
    },
    {
      word: '{製|せい}{品|ひん}',
      partOfSpeech: 'noun',
      meaning: { en: 'product, manufactured goods', vi: 'sản phẩm' }
    },
    {
      word: 'ソフト',
      partOfSpeech: 'noun',
      meaning: { en: 'software', vi: 'software - phần mềm' }
    },
    {
      word: '{電|でん}{子|し}{辞|じ}{書|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'electronic dictionary', vi: 'kim từ điển' }
    },
    {
      word: '{経|けい}{済|ざい}',
      partOfSpeech: 'noun',
      meaning: { en: 'economy', vi: 'kinh tế' }
    },
    {
      word: '{市|し}{役|やく}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'city hall', vi: 'tòa thị chính' }
    },
    {
      word: '{高|こう}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'high school', vi: 'trường trung học phổ thông' }
    },
    {
      word: '{歯|は}{医|い}{者|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'dentist', vi: 'nha sĩ' }
    },
    {
      word: '{床|とこ}{屋|や}',
      partOfSpeech: 'noun',
      meaning: { en: 'barbershop, barber', vi: 'tiệm cắt tóc nam, thợ cắt tóc' }
    },
    {
      word: 'プレイガイド',
      partOfSpeech: 'noun',
      meaning: {
        en: 'ticket agency (concerts, sports)',
        vi: 'play guide - đại lý bán vé (ca nhạc, thể thao)'
      }
    },
    {
      word: '{独|どく}{身|しん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      meaning: { en: 'single, unmarried', vi: 'độc thân' }
    },
    {
      word: '{専|せん}{門|もん}',
      partOfSpeech: 'noun',
      meaning: { en: 'specialty, field of expertise', vi: 'chuyên môn, chuyên ngành' }
    }
  ],
  phrases: [
    {
      word: 'ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'How is your family?', vi: 'Gia đình anh/chị thế nào?' }
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',
      meaning: { en: 'everyone, all of you', vi: 'mọi người, các anh/chị' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson15-family',
      title: { en: 'After the movie', vi: 'Sau buổi xem phim' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'yamada', name: '山田', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{山|やま}{田|だ}さん、ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。',
          meaning: {
            en: 'Mr. Yamada, how is your family?',
            vi: 'Anh Yamada, gia đình anh thế nào?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ、{元|げん}{気|き}です。ありがとう ございます。ミラーさんは？',
          meaning: {
            en: 'Yes, they are fine. Thank you. And you, Mr. Miller?',
            vi: 'Vâng, khỏe cả. Cảm ơn anh. Còn anh Miller?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{私|わたし}の {兄|あに}と {妹|いもうと}も {元|げん}{気|き}です。',
          meaning: {
            en: 'My older brother and younger sister are fine too.',
            vi: 'Anh trai và em gái tôi cũng khỏe.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。さっきの {映|えい}{画|が}は どうでしたか。',
          meaning: {
            en: 'I see. How was the movie just now?',
            vi: 'Vậy à. Phim vừa rồi thế nào?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'とても {面|おも}{白|しろ}かったです。{皆|みな}さんも {楽|たの}しそうでしたね。',
          meaning: {
            en: 'It was very interesting. Everyone looked like they enjoyed it too.',
            vi: 'Rất hay. Mọi người cũng trông vui lắm nhỉ.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'ええ。{来|らい}{週|しゅう} また {行|い}きましょう。',
          meaning: { en: 'Yes. Let\u0027s go again next week.', vi: 'Ừ. Tuần sau đi nữa nhé.' }
        }
      ]
    },
    {
      id: 'conv-lesson15-catalog',
      title: { en: 'At the product booth', vi: 'Ở quầy sản phẩm' },
      speakers: [
        { id: 'lee', name: 'イー', gender: 'female' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lee',
          ja: 'すみません。この カタログを {見|み}ても いいですか。',
          meaning: {
            en: 'Excuse me. May I look at this catalog?',
            vi: 'Xin lỗi. Tôi xem ca-ta-lô này được không?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'はい、どうぞ。',
          meaning: { en: 'Yes, go ahead.', vi: 'Vâng, mời anh.' }
        },
        {
          speakerId: 'lee',
          ja: 'この {製|せい}{品|ひん}の {資|し}{料|りょう}も {見|み}ても いいですか。',
          meaning: {
            en: 'May I look at the materials for this product too?',
            vi: 'Tôi xem tài liệu của sản phẩm này nữa được không?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'ええ、{見|み}ても いいですよ。こちらに {置|お}いて あります。',
          meaning: {
            en: 'Yes, you may. They are placed here.',
            vi: 'Ừ, xem cũng được. Tài liệu để ở đây.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとう ございます。ソフトの {専|せん}{門|もん}は {何|なん}ですか。',
          meaning: {
            en: 'Thank you. What is your software specialty?',
            vi: 'Cảm ơn. Chuyên môn phần mềm của công ty là gì?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{経|けい}{済|ざい}の {資|し}{料|りょう}を {作|つく}る ソフトです。',
          meaning: {
            en: 'It is software for making economic materials.',
            vi: 'Là phần mềm làm tài liệu kinh tế.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson15-smoking',
      title: { en: 'No smoking here', vi: 'Cấm hút thuốc' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。ここで タバコを {吸|す}っても いいですか。',
          meaning: {
            en: 'Excuse me. May I smoke here?',
            vi: 'Xin lỗi. Tôi hút thuốc ở đây được không?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'いいえ、ここで {吸|す}っては いけません。',
          meaning: {
            en: 'No, you must not smoke here.',
            vi: 'Không, ở đây không được hút thuốc.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{喫|きつ}{煙|えん}{所|しょ}は あちらです。',
          meaning: {
            en: 'The smoking area is over there.',
            vi: 'Khu hút thuốc ở phía kia.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'わかりました。すみません。',
          meaning: { en: 'Understood. Sorry.', vi: 'Tôi hiểu rồi. Xin lỗi.' }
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
          meaning: { en: 'You may take photos here.', vi: 'Ở đây bạn chụp ảnh cũng được.' }
        },
        {
          ja: 'ええ、いいですよ。',
          meaning: {
            en: 'Sure, go ahead. (answer to "May I smoke here?")',
            vi: 'Vâng, được chứ. (trả lời câu "Tôi hút thuốc ở đây được không?")'
          }
        },
        {
          ja: 'ここで タバコを {吸|す}っても いいですか。',
          meaning: { en: 'May I smoke here?', vi: 'Tôi hút thuốc ở đây được không?' }
        },
        {
          ja: 'いいえ、{吸|す}っては いけません。',
          meaning: {
            en: 'No, you may not smoke. (answer to "May I smoke here?", a rule stated by staff or a teacher)',
            vi: 'Không, không được hút. (trả lời câu "Tôi hút thuốc ở đây được không?", nêu quy định, nhân viên hay giáo viên nói)'
          }
        },
        {
          ja: 'すみません、{外|そと}で {吸|す}って ください。',
          meaning: {
            en: 'Sorry, please smoke outside. (answer to "May I smoke here?", refusing gently)',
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
          meaning: { en: 'May I look at this catalog?', vi: 'Tôi xem cái ca-ta-lô này được không?' }
        },
        {
          before: 'ここで {写|しゃ}{真|しん}を ',
          answer: '{撮|と}っても',
          after: ' いいですか。',
          distractors: ['{撮|と}りても', '{撮|と}っては', '{撮|と}んでも'],
          meaning: { en: 'May I take photos here?', vi: 'Tôi chụp ảnh ở đây được không?' }
        },
        {
          before: '「この {部|へ}{屋|や}に {入|はい}っても いいですか。」「ええ、',
          answer: 'いいですよ',
          after: '。」',
          distractors: ['いけません', 'いいですか', '{結|けっ}{構|こう}です'],
          meaning: {
            en: 'May I go into this room? - Yes, sure.',
            vi: 'Tôi vào phòng này được không? - Vâng, được chứ.'
          }
        }
      ],
      highlights: ['ても', 'いい', 'です', 'か'],
      title: { en: 'Asking permission (〜ても いいですか)', vi: 'Xin phép (〜ても いいですか)' },
      explanation: {
        en: 'V-ても いいですか asks whether you may do something. V-ても いいです (without か) gives permission.',
        vi: 'V-ても いいですか hỏi có được làm gì không. V-ても いいです (không có か) cho phép.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Yes: はい、いいです or ええ、いいですよ. No: すみません、ちょっと…… is the soft, usual refusal; you can also say sorry and give a reason or another way. いいえ、V-ては いけません is strong and states a rule, said by a teacher or staff; to a guest or someone above you it sounds like an order. Do not answer いいえ、よくないです.',
          vi: 'Đồng ý: はい、いいです hoặc ええ、いいですよ. Không cho phép: すみません、ちょっと…… là cách từ chối mềm, hay dùng nhất. Cũng có thể xin lỗi rồi nêu lý do hoặc cách khác. いいえ、V-ては いけません thì mạnh, nêu quy định, do giáo viên hay nhân viên nói. Nói với khách hay người trên thì nghe như ra lệnh. Không trả lời いいえ、よくないです.'
        },
        examples: [
          {
            ja: 'この カタログを {見|み}ても いいですか。',
            meaning: { en: 'May I look at this catalog?', vi: 'Tôi xem ca-ta-lô này được không?' },

            dialogueGroup: 'qa-15-1-1'
          },
          {
            ja: 'ええ、いいですよ。どうぞ。',
            meaning: { en: 'Sure, go ahead.', vi: 'Vâng, được chứ. Xin mời.' },
            dialogueGroup: 'qa-15-1-1'
          },
          {
            ja: 'ここで {写|しゃ}{真|しん}を {撮|と}っても いいですか。',
            meaning: { en: 'May I take photos here?', vi: 'Tôi chụp ảnh ở đây được không?' },

            dialogueGroup: 'qa-15-1-2'
          },
          {
            ja: 'すみません、ちょっと……。',
            meaning: { en: 'Sorry, that is a bit...', vi: 'Xin lỗi, chắc là hơi khó...' },
            dialogueGroup: 'qa-15-1-2'
          }
        ]
      }
    },
    {
      pattern: 'V-ては いけません',
      flashcardSentences: [
        {
          ja: '{教|きょう}{室|しつ}で {食|た}べては いけません。',
          meaning: { en: 'You must not eat in the classroom.', vi: 'Không được ăn trong lớp học.' }
        }
      ],
      clozes: [
        {
          before: 'ここで タバコを {吸|す}っ',
          answer: 'ては',
          after: ' いけません。',
          distractors: ['ても', 'て', 'では'],
          meaning: { en: 'You must not smoke here.', vi: 'Không được hút thuốc ở đây.' }
        },
        {
          before: '{図|と}{書|しょ}{館|かん}で ',
          answer: '{食|た}べては',
          after: ' いけません。',
          distractors: ['{食|た}べても', '{食|た}べりては', '{食|た}べっては'],
          meaning: { en: 'You must not eat in the library.', vi: 'Không được ăn trong thư viện.' }
        },
        {
          before: 'この {部|へ}{屋|や}に {入|はい}っては ',
          answer: 'いけません',
          after: '。',
          distractors: ['いいです', 'いいですか', 'いけませんか'],
          meaning: { en: 'You must not enter this room.', vi: 'Không được vào phòng này.' }
        }
      ],
      highlights: ['ては', 'いけません'],
      title: { en: 'Prohibition (〜ては いけません)', vi: 'Cấm (〜ては いけません)' },
      explanation: {
        en: 'V-ては いけません states that something is not allowed. Often seen on signs (e.g. {吸|す}っては いけません). Spoken short form: だめです.',
        vi: 'V-ては いけません nói không được phép làm gì. Thường thấy trên biển báo (ví dụ {吸|す}っては いけません). Nói ngắn: だめです.'
      },

      examples: [
        {
          ja: 'ここで タバコを {吸|す}っては いけません。',
          meaning: { en: 'You must not smoke here.', vi: 'Ở đây không được hút thuốc.' }
        },
        {
          ja: '{図|と}{書|しょ}{館|かん}で {食|た}べては いけません。',
          meaning: { en: 'You must not eat in the library.', vi: 'Trong thư viện không được ăn.' }
        },
        {
          ja: 'この {部|へ}{屋|や}に {入|はい}っては いけません。',
          meaning: { en: 'You must not enter this room.', vi: 'Không được vào phòng này.' }
        }
      ]
    },
    {
      pattern: 'V-ています (state)',
      flashcardSentences: [
        {
          ja: '{姉|あね}は {結|けっ}{婚|こん}して います。',
          meaning: { en: 'My older sister is married.', vi: 'Chị gái tôi đã lập gia đình.' }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は その {人|ひと}を ',
          answer: '{知|し}っています',
          after: '。',
          distractors: ['{知|し}ります', '{知|し}りています', '{知|し}っていません'],
          meaning: { en: 'I know that person.', vi: 'Tôi biết người đó.' }
        },
        {
          before: '「その {人|ひと}を {知|し}っていますか。」「すみません、',
          answer: '{知|し}りません',
          after: '。」',
          distractors: ['{知|し}っていません', '{知|し}りませんでした', '{知|し}っています'],
          meaning: {
            en: "Do you know that person? - Sorry, I don't.",
            vi: 'Bạn có biết người đó không? - Xin lỗi, tôi không biết.'
          }
        },
        {
          before: '{今|いま} {大|おお}{阪|さか}に ',
          answer: '{住|す}んでいます',
          after: '。',
          distractors: ['{住|す}みます', '{住|す}みています', '{住|す}んでいません'],
          meaning: { en: 'I live in Osaka now.', vi: 'Bây giờ tôi đang sống ở Osaka.' }
        }
      ],
      highlights: ['て', 'います', 'いません'],
      title: { en: 'Resultant state (〜ています)', vi: 'Trạng thái kết quả (〜ています)' },
      explanation: {
        en: 'V-ています can describe a continuing state that resulted from a past action. For example: {知|し}っています (I know), {住|す}んでいます (I live), {持|も}っています (I have). Negative of {知|し}る is {知|し}りません, not {知|し}っていません.',
        vi: 'V-ています có thể miêu tả trạng thái kéo dài do hành động trước đó. Ví dụ: {知|し}っています (tôi biết), {住|す}んでいます (tôi sống), {持|も}っています (tôi có). Phủ định của {知|し}る là {知|し}りません, không phải {知|し}っていません.'
      },

      examples: [
        {
          ja: '{私|わたし}は その {人|ひと}を {知|し}っています。',
          meaning: { en: 'I know that person.', vi: 'Tôi biết người đó.' }
        },
        {
          ja: 'すみません、{知|し}りません。',
          meaning: { en: 'Sorry, I do not know.', vi: 'Xin lỗi, tôi không biết.' }
        },
        {
          ja: '{今|いま} {大|おお}{阪|さか}に {住|す}んでいます。',
          meaning: { en: 'I live in Osaka now.', vi: 'Bây giờ tôi sống ở Osaka.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{電|でん}{子|し}{辞|じ}{書|しょ}を {持|も}っていますか。',
            meaning: {
              en: 'Do you have an electronic dictionary?',
              vi: 'Anh/chị có từ điển điện tử không?'
            },

            dialogueGroup: 'qa-15-3-1'
          },
          {
            ja: 'はい、{持|も}っています。',
            meaning: { en: 'Yes, I have one.', vi: 'Có, tôi có.' },

            dialogueGroup: 'qa-15-3-1'
          }
        ]
      }
    },
    {
      pattern: 'V-ています (occupation)',
      flashcardSentences: [
        {
          ja: '{兄|あに}は {銀|ぎん}{行|こう}で {働|はたら}いて います。',
          meaning: {
            en: 'My older brother works at a bank.',
            vi: 'Anh trai tôi làm việc ở ngân hàng.'
          }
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
          meaning: {
            en: 'My older brother works at a bank.',
            vi: 'Anh trai tôi làm việc ở ngân hàng.'
          }
        },
        {
          before: '{父|ちち}は {工|こう}{場|じょう}で {服|ふく}を ',
          answer: '{作|つく}っています',
          after: '。',
          distractors: ['{作|つく}りています', '{作|つく}ってください', '{作|つく}っていません'],
          meaning: {
            en: 'My father makes clothes at a factory.',
            vi: 'Bố tôi làm quần áo ở nhà máy.'
          }
        },
        {
          before:
            '{佐|さ}{藤|とう}さんは {大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}し',
          answer: 'ています',
          after: '。',
          distractors: ['てください', 'ていません', 'ましょう'],
          meaning: {
            en: 'Mr. Sato researches economics at a university.',
            vi: 'Anh Sato nghiên cứu kinh tế ở trường đại học.'
          }
        }
      ],
      highlights: ['て', 'います'],
      title: { en: 'Occupation (〜ています)', vi: 'Nghề nghiệp (〜ています)' },
      explanation: {
        en: 'V-ています also describes what someone does for work. Often used with a workplace.',
        vi: 'V-ています cũng dùng để nói nghề nghiệp, thường kèm nơi làm việc.'
      },
      examples: [
        {
          ja: '{父|ちち}は {工|こう}{場|じょう}で {服|ふく}を {作|つく}っています。',
          meaning: {
            en: 'My father makes clothes at a factory.',
            vi: 'Bố tôi làm quần áo ở nhà máy.'
          }
        },
        {
          ja: '{兄|あに}は {銀|ぎん}{行|こう}で {働|はたら}いています。',
          meaning: { en: 'My older brother works at a bank.', vi: 'Anh trai tôi làm ở ngân hàng.' }
        },
        {
          ja: '{佐|さ}{藤|とう}さんは {大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}しています。',
          meaning: {
            en: 'Ms. Sato researches economics at the university.',
            vi: 'Chị Sato nghiên cứu kinh tế ở trường đại học.'
          }
        }
      ]
    },
    {
      pattern: 'N に V',
      flashcardSentences: [
        {
          ja: '{駅|えき}で {電|でん}{車|しゃ}に {乗|の}ります。',
          meaning: { en: 'I get on the train at the station.', vi: 'Tôi lên tàu điện ở nhà ga.' }
        }
      ],
      clozes: [
        {
          before: '{喫|きっ}{茶|さ}{店|てん}',
          answer: 'に',
          after: ' {入|はい}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: { en: 'I go into the café.', vi: 'Tôi vào quán cà phê.' }
        },
        {
          before: 'ここ',
          answer: 'に',
          after: ' {座|すわ}ります。',
          distractors: ['を', 'で', 'が'],
          meaning: { en: 'I sit here.', vi: 'Tôi ngồi ở đây.' }
        },
        {
          before: '{会|かい}{議|ぎ}{室|しつ}',
          answer: 'に',
          after: ' {入|はい}って ください。',
          distractors: ['を', 'で', 'が'],
          meaning: { en: 'Please go into the meeting room.', vi: 'Mời vào phòng họp.' }
        }
      ],
      highlights: ['に'],
      title: { en: 'Enter or sit (N に V)', vi: 'Vào hoặc ngồi (N に V)' },
      explanation: {
        en: 'Use に with verbs of entering or sitting to mark the destination.',
        vi: 'Với động từ đi vào hoặc ngồi xuống, に chỉ nơi đến.'
      },
      examples: [
        {
          ja: '{喫|きっ}{茶|さ}{店|てん}に {入|はい}ります。',
          meaning: { en: 'I enter the cafe.', vi: 'Tôi vào quán giải khát.' }
        },
        {
          ja: 'ここに {座|すわ}ります。',
          meaning: { en: 'I sit here.', vi: 'Tôi ngồi ở đây.' }
        },
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}に {入|はい}って ください。',
          meaning: { en: 'Please enter the meeting room.', vi: 'Anh/chị hãy vào phòng họp.' }
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V',
      flashcardSentences: [
        {
          ja: '{箱|はこ}に {本|ほん}を {入|い}れます。',
          meaning: { en: 'I put the books in the box.', vi: 'Tôi bỏ sách vào hộp.' }
        }
      ],
      clozes: [
        {
          before: 'ここに {車|くるま}',
          answer: 'を',
          after: ' {止|と}めて ください。',
          distractors: ['が', 'に', 'で'],
          meaning: { en: 'Please park the car here.', vi: 'Hãy đỗ xe ở đây.' }
        },
        {
          before: 'この {紙|かみ}',
          answer: 'に',
          after: ' {名|な}{前|まえ}と {住|じゅう}{所|しょ}を {書|か}いて ください。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            en: 'Please write your name and address on this paper.',
            vi: 'Hãy viết tên và địa chỉ vào tờ giấy này.'
          }
        },
        {
          before: '{机|つくえ}の {上|うえ}',
          answer: 'に',
          after: ' {資|し}{料|りょう}を {置|お}いて ください。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            en: 'Please put the documents on the desk.',
            vi: 'Hãy để tài liệu lên trên bàn.'
          }
        }
      ],
      highlights: ['に', 'を'],
      title: { en: 'Place on/in (N1 に N2 を V)', vi: 'Đặt vào/lên (N1 に N2 を V)' },
      explanation: {
        en: 'N1 に N2 を V marks where something is placed or written.',
        vi: 'N1 に N2 を V: đặt hoặc viết N2 vào N1. に chỉ chỗ đặt, chỗ viết.'
      },
      examples: [
        {
          ja: 'ここに {車|くるま}を {止|と}めて ください。',
          meaning: { en: 'Please park the car here.', vi: 'Anh/chị hãy đỗ xe ở đây.' }
        },
        {
          ja: 'この {紙|かみ}に {名|な}{前|まえ}と {住|じゅう}{所|しょ}を {書|か}いて ください。',
          meaning: {
            en: 'Please write your name and address on this paper.',
            vi: 'Anh/chị hãy viết tên và địa chỉ lên giấy này.'
          }
        },
        {
          ja: '{机|つくえ}の {上|うえ}に {資|し}{料|りょう}を {置|お}いて ください。',
          meaning: {
            en: 'Please place the materials on the desk.',
            vi: 'Anh/chị hãy đặt tài liệu lên bàn.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson15-researcher',
      title: { en: 'Where Ms. Lee lives and works', vi: 'Nơi ở và công việc của chị Lee' },
      titleJa: 'イーさんの {仕|し}{事|ごと}と {家|いえ}',

      lines: [
        {
          ja: 'イーさんは {今|いま} {横|よこ}{浜|はま}に {住|す}んでいます。',
          meaning: {
            en: 'Ms. Lee lives in Yokohama now.',
            vi: 'Chị Lee bây giờ sống ở Yokohama.'
          }
        },
        {
          ja: '{大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}しています。',
          meaning: {
            en: 'She researches economics at the university.',
            vi: 'Cô ấy nghiên cứu kinh tế ở trường đại học.'
          }
        },
        {
          ja: '{独|どく}{身|しん}で、{家|か}{族|ぞく}は {中|ちゅう}{国|ごく}に います。',
          meaning: {
            en: 'She is single; her family is in China.',
            vi: 'Cô ấy độc thân, gia đình ở Trung Quốc.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where does Ms. Lee live now?', vi: 'Chị Lee bây giờ sống ở đâu?' },
          ja: 'イーさんは {今|いま} どこに {住|す}んでいますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Yokohama', vi: 'Yokohama' },
              ja: '{横|よこ}{浜|はま}'
            },
            {
              id: 'b',
              label: { en: 'Osaka', vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'c',
              label: { en: 'China', vi: 'Trung Quốc' },
              ja: '{中|ちゅう}{国|ごく}'
            },
            {
              id: 'd',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What does she research?', vi: 'Cô ấy nghiên cứu gì?' },
          ja: '{何|なに}を {研|けん}{究|きゅう}していますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Economics', vi: 'Kinh tế' },
              ja: '{経|けい}{済|ざい}'
            },
            { id: 'b', label: { en: 'Software', vi: 'Phần mềm' }, ja: 'ソフト' },
            {
              id: 'c',
              label: { en: 'Medicine', vi: 'Y khoa' },
              ja: '{医|い}{学|がく}'
            },
            {
              id: 'd',
              label: { en: 'Art', vi: 'Mỹ thuật' },
              ja: '{美|び}{術|じゅつ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where is her family?', vi: 'Gia đình cô ấy ở đâu?' },
          ja: '{家|か}{族|ぞく}は どこに いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'China', vi: 'Trung Quốc' },
              ja: '{中|ちゅう}{国|ごく}'
            },
            {
              id: 'b',
              label: { en: 'Yokohama', vi: 'Yokohama' },
              ja: '{横|よこ}{浜|はま}'
            },
            {
              id: 'c',
              label: { en: 'At the university', vi: 'Ở trường đại học' },
              ja: '{大|だい}{学|がく}'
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
      id: 'reading-lesson15-office-rules',
      title: { en: 'Office rules', vi: 'Quy định văn phòng' },
      titleJa: '{会|かい}{社|しゃ}の {規|き}{則|そく}',

      lines: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}で {食|た}べては いけません。',
          meaning: {
            en: 'You must not eat in the meeting room.',
            vi: 'Không được ăn trong phòng họp.'
          }
        },
        {
          ja: '{資|し}{料|りょう}を コピーしても いいですか。',
          meaning: { en: 'May I photocopy the materials?', vi: 'Tôi phô-tô tài liệu được không?' }
        },
        {
          ja: 'はい、コピーしても いいです。{机|つくえ}の {上|うえ}に {置|お}いて ください。',
          meaning: {
            en: 'Yes, you may copy them. Please place them on the desk.',
            vi: 'Vâng, phô-tô cũng được. Hãy đặt tài liệu lên bàn.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What is not allowed in the meeting room?',
            vi: 'Trong phòng họp không được làm gì?'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}で {何|なに}を しては いけませんか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Eating', vi: 'Ăn' },
              ja: '{食|た}べること'
            },
            { id: 'b', label: { en: 'Copying', vi: 'Phô-tô' }, ja: 'コピーすること' },
            {
              id: 'c',
              label: { en: 'Talking', vi: 'Nói chuyện' },
              ja: '{話|はな}すこと'
            },
            {
              id: 'd',
              label: { en: 'Sitting', vi: 'Ngồi' },
              ja: '{座|すわ}ること'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'May the person copy the materials?',
            vi: 'Người đó có được phô-tô tài liệu không?'
          },
          ja: '{資|し}{料|りょう}を コピーしても いいですか。',

          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Có' }, ja: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, ja: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Only outside', vi: 'Chỉ ở ngoài' },
              ja: '{外|そと}だけ'
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'Where should the materials be placed?',
            vi: 'Tài liệu nên đặt ở đâu?'
          },
          ja: '{資|し}{料|りょう}は どこに {置|お}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'On the desk', vi: 'Lên bàn' },
              ja: '{机|つくえ}の {上|うえ}'
            },
            {
              id: 'b',
              label: { en: 'On the floor', vi: 'Xuống sàn' },
              ja: '{床|ゆか}'
            },
            {
              id: 'c',
              label: { en: 'In the meeting room', vi: 'Trong phòng họp' },
              ja: '{会|かい}{議|ぎ}{室|しつ}'
            },
            {
              id: 'd',
              label: { en: 'Outside', vi: 'Bên ngoài' },
              ja: '{外|そと}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson15-factory',
      title: { en: 'At the factory', vi: 'Ở nhà máy' },
      titleJa: '{工|こう}{場|じょう}で',

      lines: [
        {
          ja: 'この {工|こう}{場|じょう}では {服|ふく}と {製|せい}{品|ひん}を {作|つく}っています。',
          meaning: {
            en: 'At this factory they make clothes and products.',
            vi: 'Ở nhà máy này họ làm quần áo và sản phẩm.'
          }
        },
        {
          ja: 'カタログは ここに あります。',
          meaning: { en: 'The catalogs are here.', vi: 'Catalogue ở đây.' }
        },
        {
          ja: '{見|み}ても いいですが、あちらの {部|へ}{屋|や}に {入|はい}っては いけません。',
          meaning: {
            en: 'You may look at them, but you must not go into that room over there.',
            vi: 'Xem thì được, nhưng không được vào căn phòng đằng kia.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does the factory make?', vi: 'Nhà máy làm gì?' },
          ja: '{工|こう}{場|じょう}では {何|なに}を {作|つく}っていますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Clothes and products', vi: 'Quần áo và sản phẩm' },
              ja: '{服|ふく}と {製|せい}{品|ひん}'
            },
            { id: 'b', label: { en: 'Software only', vi: 'Chỉ phần mềm' }, ja: 'ソフトだけ' },
            {
              id: 'c',
              label: { en: 'Food', vi: 'Thức ăn' },
              ja: '{食|た}べ{物|もの}'
            },
            {
              id: 'd',
              label: { en: 'Cars', vi: 'Xe ô tô' },
              ja: '{車|くるま}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where are the catalogs?', vi: 'Ca-ta-lô ở đâu?' },
          ja: 'カタログは どこに ありますか。',
          choices: [
            { id: 'a', label: { en: 'Here (where indicated)', vi: 'Ở đây' }, ja: 'ここです' },
            {
              id: 'b',
              label: { en: 'In the meeting room', vi: 'Trong phòng họp' },
              ja: '{会|かい}{議|ぎ}{室|しつ}'
            },
            {
              id: 'c',
              label: { en: 'At city hall', vi: 'Ở ủy ban thành phố' },
              ja: '{市|し}{役|やく}{所|しょ}'
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What must visitors not do?',
            vi: 'Khách không được làm gì?'
          },
          ja: '{見|けん}{学|がく}{者|しゃ}は {何|なに}を しては いけませんか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Enter the room over there', vi: 'Vào căn phòng đằng kia' },
              ja: 'あちらの {部|へ}{屋|や}に {入|はい}る'
            },
            {
              id: 'b',
              label: { en: 'Look at catalogs', vi: 'Xem ca-ta-lô' },
              ja: 'カタログを {見|み}る'
            },
            {
              id: 'c',
              label: { en: 'Work at the factory', vi: 'Làm việc ở nhà máy' },
              ja: '{工|こう}{場|じょう}で {働|はたら}く'
            },
            {
              id: 'd',
              label: { en: 'Buy products', vi: 'Mua sản phẩm' },
              ja: '{製|せい}{品|ひん}を {買|か}う'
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
      title: { en: 'Occupations', vi: 'Nghề nghiệp' },
      includeInQuiz: false,
      intro: {
        en: 'Common job titles grouped for reference.',
        vi: 'Tên nghề thường gặp, nhóm tham khảo.'
      },
      items: [
        {
          word: '{会|かい}{社|しゃ}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { en: 'company employee', vi: 'nhân viên công ty' }
        },
        {
          word: '{公|こう}{務|む}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { en: 'public servant, government worker', vi: 'công chức' }
        },
        {
          word: '{駅|えき}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { en: 'station staff', vi: 'nhân viên nhà ga' }
        },
        {
          word: '{銀|ぎん}{行|こう}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { en: 'bank clerk', vi: 'nhân viên ngân hàng' }
        },
        {
          word: '{郵|ゆう}{便|びん}{局|きょく}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { en: 'post office worker', vi: 'nhân viên bưu điện' }
        },
        {
          word: '{店|てん}{員|いん}',
          partOfSpeech: 'noun',
          meaning: { en: 'shop clerk', vi: 'nhân viên cửa hàng' }
        },
        {
          word: '{調|ちょう}{理|り}{師|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'chef, cook (licensed)', vi: 'đầu bếp (có chứng chỉ)' }
        },
        {
          word: '{理|り}{容|よう}{師|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'barber (licensed)', vi: 'thợ cắt tóc nam (có chứng chỉ)' }
        },
        {
          word: '{美|び}{容|よう}{師|し}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'hairdresser, beautician (licensed)',
            vi: 'thợ làm tóc/nail (có chứng chỉ)'
          }
        },
        {
          word: '{教|きょう}{師|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'teacher (school)', vi: 'giáo viên (trường học)' }
        },
        {
          word: '{弁|べん}{護|ご}{士|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'lawyer', vi: 'luật sư' }
        },
        {
          word: '{研|けん}{究|きゅう}{者|しゃ}',
          partOfSpeech: 'noun',
          meaning: { en: 'researcher', vi: 'nhà nghiên cứu' }
        },
        {
          word: '{医|い}{者|しゃ}',
          partOfSpeech: 'noun',
          meaning: { en: 'doctor, physician', vi: 'bác sĩ' }
        },
        {
          word: '{看|かん}{護|ご}{師|し}',
          partOfSpeech: 'noun',
          meaning: { en: 'nurse (licensed)', vi: 'y tá (có chứng chỉ)' }
        },
        {
          word: '{運|うん}{転|てん}{手|しゅ}',
          partOfSpeech: 'noun',
          meaning: { en: 'driver', vi: 'tài xế' }
        },
        {
          word: '{警|けい}{察|さつ}{官|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'police officer', vi: 'cảnh sát' }
        },
        {
          word: '{外|がい}{交|こう}{官|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'diplomat', vi: 'nhà ngoại giao' }
        },
        {
          word: '{政|せい}{治|じ}{家|か}',
          partOfSpeech: 'noun',
          meaning: { en: 'politician', vi: 'chính trị gia' }
        },
        {
          word: '{画|が}{家|か}',
          partOfSpeech: 'noun',
          meaning: { en: 'painter, artist', vi: 'họa sĩ' }
        },
        {
          word: '{作|さっ}{家|か}',
          partOfSpeech: 'noun',
          meaning: { en: 'writer, author', vi: 'nhà văn' }
        },
        {
          word: '{音|おん}{楽|がく}{家|か}',
          partOfSpeech: 'noun',
          meaning: { en: 'musician', vi: 'nhạc sĩ' }
        },
        {
          word: '{建|けん}{築|ちく}{家|か}',
          partOfSpeech: 'noun',
          meaning: { en: 'architect', vi: 'kiến trúc sư' }
        },
        {
          word: 'エンジニア',
          partOfSpeech: 'noun',
          meaning: { en: 'engineer', vi: 'engineer - kỹ sư' }
        },
        {
          word: 'デザイナー',
          partOfSpeech: 'noun',
          meaning: { en: 'designer', vi: 'designer - nhà thiết kế' }
        },
        {
          word: 'ジャーナリスト',
          partOfSpeech: 'noun',
          meaning: { en: 'journalist', vi: 'journalist - nhà báo' }
        },
        {
          word: '{歌|か}{手|しゅ}',
          partOfSpeech: 'noun',
          meaning: { en: 'singer', vi: 'ca sĩ' }
        },
        {
          word: '{俳|はい}{優|ゆう}',
          partOfSpeech: 'noun',
          meaning: { en: 'actor', vi: 'diễn viên' }
        },
        {
          word: 'スポーツ{選|せん}{手|しゅ}',
          partOfSpeech: 'noun',
          meaning: { en: 'athlete', vi: 'vận động viên' }
        }
      ]
    }
  ]
};
