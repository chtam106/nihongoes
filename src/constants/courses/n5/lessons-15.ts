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
      meaning: {
        en: 'to put, to place (Group 1: 置いて; not 起きます "to get up", Group 2: 起きて)',
        vi: 'đặt, để (nhóm 1: 置いて, khác 起きます "thức dậy" nhóm 2: 起きて)'
      }
    },
    {
      word: '{作|つく}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to make, to produce', vi: 'làm, chế tạo, sản xuất' }
    },
    {
      word: '{売|う}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to sell (車を～: sell cars)', vi: 'bán (車を～: bán ô tô)' }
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
      meaning: {
        en: 'to remember, to recall (名前を～: recall a name)',
        vi: 'nhớ ra (名前を～: nhớ ra tên)'
      }
    },
    {
      word: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'noun', vi: 'noun' },
      meaning: {
        en: 'honorific for います / 行きます / 来ます (to be, to go, to come), used for customers and people above you, never for yourself (先生は いらっしゃいますか: Is the teacher in?)',
        vi: 'kính ngữ của います / 行きます / 来ます (ở, đi, đến), dùng cho khách, người trên, không dùng cho mình (先生は いらっしゃいますか: Thầy/Cô có ở đây không ạ?)'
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
      meaning: { en: 'electronic dictionary', vi: 'từ điển điện tử' }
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
      word: '{工|こう}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'factory', vi: 'nhà máy, xưởng' }
    },
    {
      word: '{高|こう}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'high school', vi: 'trường trung học phổ thông' }
    },
    {
      word: '{歯|は}{医|い}{者|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'dentist', vi: 'nha sĩ, phòng khám nha khoa' }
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
    },
    {
      word: '{皆|みな}さん',
      partOfSpeech: 'pronoun',
      meaning: { en: 'everyone, all of you', vi: 'mọi người, các anh/chị' }
    }
  ],
  phrases: [
    {
      word: 'ご{家|か}{族|ぞく}は お{元|げん}{気|き}ですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'How is your family?', vi: 'Gia đình anh/chị có khỏe không?' }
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
            vi: 'Anh Yamada, gia đình anh có khỏe không?'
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
          ja: 'そうですか。{今日|きょう}の {映|えい}{画|が}は どうでしたか。',
          meaning: {
            en: 'I see. How was the movie today?',
            vi: 'Vậy à. Phim hôm nay thế nào?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'とても {面|おも}{白|しろ}かったです。{皆|みな}さんと {行|い}きましたから、{楽|たの}しかったです。',
          meaning: {
            en: 'It was very interesting. I went with everyone, so it was fun.',
            vi: 'Rất hay. Đi cùng mọi người nên vui lắm.'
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
          meaning: { en: 'Yes, go ahead.', vi: 'Vâng, mời chị.' }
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
          ja: 'ええ、いいですよ。{資|し}{料|りょう}は {机|つくえ}の {上|うえ}に あります。',
          meaning: {
            en: 'Yes, you may. The materials are on the desk.',
            vi: 'Vâng, được chứ. Tài liệu ở trên bàn.'
          }
        },
        {
          speakerId: 'lee',
          ja: 'ありがとう ございます。これは {何|なん}の ソフトですか。',
          meaning: {
            en: 'Thank you. What kind of software is this?',
            vi: 'Cảm ơn chị. Đây là phần mềm gì?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{日|に}{本|ほん}{語|ご}の {勉|べん}{強|きょう}の ソフトです。',
          meaning: {
            en: 'It is software for studying Japanese.',
            vi: 'Là phần mềm học tiếng Nhật.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson15-smoking',
      title: { en: 'May I smoke here?', vi: 'Hút thuốc ở đây được không?' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。ここで たばこを {吸|す}っても いいですか。',
          meaning: {
            en: 'Excuse me. May I smoke here?',
            vi: 'Xin lỗi. Tôi hút thuốc ở đây được không?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'すみません、ここは ちょっと……。',
          meaning: {
            en: 'Sorry, not here...',
            vi: 'Xin lỗi, ở đây thì không tiện ạ.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'あちらで {吸|す}って ください。',
          meaning: {
            en: 'Please smoke over there.',
            vi: 'Mời chị ra đằng kia hút.'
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
          ja: 'ここで たばこを {吸|す}っても いいですか。',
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
        en: 'て form + も いいですか ({吸|す}って → {吸|す}っても いいですか) asks whether you may do something. V-ても いいです (without か) gives permission.',
        vi: 'Thể て + も いいですか ({吸|す}って → {吸|す}っても いいですか) hỏi có được làm gì không. V-ても いいです (không có か) cho phép.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Yes: はい、いいです or ええ、いいですよ. No: すみません、ちょっと…… is the soft, usual refusal; you can also say sorry and give a reason or another way. いいえ、V-ては いけません is strong and states a rule, said by a teacher or a manager; to a guest or someone above you it sounds like an order. Do not answer いいえ、よくないです.',
          vi: 'Đồng ý: はい、いいです hoặc ええ、いいですよ. Không cho phép: すみません、ちょっと…… là cách từ chối mềm, hay dùng nhất. Cũng có thể xin lỗi rồi nêu lý do hoặc cách khác. いいえ、V-ては いけません thì mạnh, nêu quy định, do giáo viên hay người quản lý nói. Nói với khách hay người trên thì nghe như ra lệnh. Không trả lời いいえ、よくないです.'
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
            meaning: { en: 'Sorry, that is a bit...', vi: 'Xin lỗi, chỗ này thì không tiện...' },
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
          before: 'ここで たばこを {吸|す}っ',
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
        en: 'て form + は いけません ({吸|す}って → {吸|す}っては いけません) states that something is not allowed. Used to state rules, or by teachers and parents. Spoken short form: だめです.',
        vi: 'Thể て + は いけません ({吸|す}って → {吸|す}っては いけません) nói không được phép làm gì. Thường dùng khi nêu quy định, nội quy, hoặc khi thầy cô, bố mẹ nhắc. Nói ngắn: だめです.'
      },

      examples: [
        {
          ja: 'ここで たばこを {吸|す}っては いけません。',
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
        en: 'V-ています can describe a continuing state that resulted from a past action. For example: {知|し}っています (I know), {住|す}んでいます (I live), {持|も}っています (I have), {結|けっ}{婚|こん}しています (I am married).\n- To ask whether someone knows, say {知|し}っていますか. The negative is {知|し}りません, not {知|し}っていません. Other verbs follow the rule: {住|す}んでいません, {持|も}っていません.\n- {持|も}っています is the て います form of {持|も}ちます (to hold, to carry). Use it for things you own: {車|くるま}を {持|も}っています. {車|くるま}が あります (lesson 9) also works. For what is not an object, like {時|じ}{間|かん} or {約|やく}{束|そく}, use only あります.\n- The place you live takes に, not で: {大|おお}{阪|さか}に {住|す}んでいます. The place you work takes で: {銀|ぎん}{行|こう}で {働|はたら}いています.',
        vi: 'V-ています có thể miêu tả trạng thái kéo dài do hành động trước đó. Ví dụ: {知|し}っています (tôi biết), {住|す}んでいます (tôi sống), {持|も}っています (tôi có), {結|けっ}{婚|こん}しています (tôi đã có gia đình).\n- Hỏi "có biết không" là {知|し}っていますか. Phủ định là {知|し}りません, không phải {知|し}っていません. Các từ khác vẫn theo quy tắc: {住|す}んでいません, {持|も}っていません.\n- {持|も}っています là thể て います của {持|も}ちます (cầm, mang). Dùng khi có đồ vật thuộc về mình: {車|くるま}を {持|も}っています. Nói {車|くるま}が あります (bài 9) cũng được. Nhưng thứ không phải đồ vật như {時|じ}{間|かん}, {約|やく}{束|そく} thì chỉ dùng あります.\n- Nơi sống đi với に, không dùng で: {大|おお}{阪|さか}に {住|す}んでいます. Nơi làm việc thì dùng で: {銀|ぎん}{行|こう}で {働|はたら}いています.'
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
          },
          {
            ja: '{結|けっ}{婚|こん}していますか。',
            meaning: { en: 'Are you married?', vi: 'Anh/chị đã có gia đình chưa?' },
            dialogueGroup: 'qa-15-3-2'
          },
          {
            ja: 'いいえ、{独|どく}{身|しん}です。',
            meaning: { en: 'No, I am single.', vi: 'Chưa, tôi còn độc thân.' },
            dialogueGroup: 'qa-15-3-2'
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
        en: 'N1 に N2 を V marks where something is placed, parked or written. Parking a car and leaving it there takes に: ここに {車|くるま}を {止|と}めます. Just stopping somewhere, as in a taxi, takes で: {銀|ぎん}{行|こう}の {前|まえ}で {止|と}めて ください.\nThe place where you do something also takes で, as in lesson 6: ここで {写|しゃ}{真|しん}を {撮|と}ります, ここで たばこを {吸|す}います. Compare: {紙|かみ}に {名|な}{前|まえ}を {書|か}きます (write a name on paper; the name ends up on the paper) and {会|かい}{議|ぎ}{室|しつ}で {名|な}{前|まえ}を {書|か}きます (write a name while in the meeting room). Entering, sitting and living somewhere still take に, as in the points above.',
        vi: 'N1 に N2 を V: đặt, đỗ hoặc viết N2 vào N1. に chỉ chỗ đặt, chỗ đỗ, chỗ viết. Đỗ xe để lại ở đâu thì dùng に: ここに {車|くるま}を {止|と}めます. Còn chỉ dừng lại ở đâu đó, như khi đi taxi, thì dùng で: {銀|ぎん}{行|こう}の {前|まえ}で {止|と}めて ください.\nNơi làm một việc cũng dùng で như bài 6: ここで {写|しゃ}{真|しん}を {撮|と}ります, ここで たばこを {吸|す}います. So sánh: {紙|かみ}に {名|な}{前|まえ}を {書|か}きます (viết tên lên giấy, tên nằm trên giấy) và {会|かい}{議|ぎ}{室|しつ}で {名|な}{前|まえ}を {書|か}きます (viết tên khi đang ở trong phòng họp). Vào, ngồi, sống ở đâu vẫn dùng に như các mục trên.'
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
      title: { en: 'Ms. Lee', vi: 'Chị Lee' },
      titleJa: 'イーさん',
      lines: [
        {
          ja: 'イーさんは {今|いま} {横|よこ}{浜|はま}に {住|す}んで います。',
          meaning: { en: 'Ms. Lee lives in Yokohama now.', vi: 'Bây giờ chị Lee sống ở Yokohama.' }
        },
        {
          ja: '{大|だい}{学|がく}で {経|けい}{済|ざい}を {研|けん}{究|きゅう}して います。',
          meaning: {
            en: 'She researches economics at a university.',
            vi: 'Chị ấy nghiên cứu kinh tế ở trường đại học.'
          }
        },
        {
          ja: 'イーさんは {独|どく}{身|しん}です。{家|か}{族|ぞく}は {韓|かん}{国|こく}に います。',
          meaning: {
            en: 'She is single. Her family is in South Korea.',
            vi: 'Chị Lee còn độc thân. Gia đình chị ấy ở Hàn Quốc.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Where does Ms. Lee live now?', vi: 'Bây giờ chị Lee sống ở đâu?' },
          ja: 'イーさんは {今|いま} どこに {住|す}んで いますか。',
          choices: [
            { id: 'a', label: { en: 'Yokohama', vi: 'Yokohama' }, ja: '{横|よこ}{浜|はま}' },
            { id: 'b', label: { en: 'Osaka', vi: 'Osaka' }, ja: '{大|おお}{阪|さか}' },
            { id: 'c', label: { en: 'South Korea', vi: 'Hàn Quốc' }, ja: '{韓|かん}{国|こく}' },
            { id: 'd', label: { en: 'Tokyo', vi: 'Tokyo' }, ja: '{東|とう}{京|きょう}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What does she research?', vi: 'Chị ấy nghiên cứu gì?' },
          ja: '{何|なに}を {研|けん}{究|きゅう}して いますか。',
          choices: [
            { id: 'a', label: { en: 'Economics', vi: 'Kinh tế' }, ja: '{経|けい}{済|ざい}' },
            { id: 'b', label: { en: 'Software', vi: 'Phần mềm' }, ja: 'ソフト' },
            { id: 'c', label: { en: 'Japanese', vi: 'Tiếng Nhật' }, ja: '{日|に}{本|ほん}{語|ご}' },
            { id: 'd', label: { en: 'Art', vi: 'Mỹ thuật' }, ja: '{美|び}{術|じゅつ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where is her family?', vi: 'Gia đình chị ấy ở đâu?' },
          ja: '{家|か}{族|ぞく}は どこに いますか。',
          choices: [
            { id: 'a', label: { en: 'South Korea', vi: 'Hàn Quốc' }, ja: '{韓|かん}{国|こく}' },
            { id: 'b', label: { en: 'Yokohama', vi: 'Yokohama' }, ja: '{横|よこ}{浜|はま}' },
            { id: 'c', label: { en: 'China', vi: 'Trung Quốc' }, ja: '{中|ちゅう}{国|ごく}' },
            { id: 'd', label: { en: 'America', vi: 'Mỹ' }, ja: 'アメリカ' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson15-office-rules',
      title: { en: 'The meeting room', vi: 'Phòng họp' },
      titleJa: '{会|かい}{議|ぎ}{室|しつ}',
      lines: [
        {
          ja: '{会|かい}{議|ぎ}{室|しつ}で {食|た}べては いけません。',
          meaning: {
            en: 'You must not eat in the meeting room.',
            vi: 'Không được ăn trong phòng họp.'
          }
        },
        {
          ja: 'お{茶|ちゃ}や コーヒーを {飲|の}んでも いいです。',
          meaning: { en: 'You may drink tea, coffee and so on.', vi: 'Được uống trà, cà phê.' }
        },
        {
          ja: '{資|し}{料|りょう}は {机|つくえ}の {上|うえ}に {置|お}いて ください。',
          meaning: {
            en: 'Please put the materials on the desk.',
            vi: 'Tài liệu thì hãy đặt lên bàn.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'May you eat in the meeting room?',
            vi: 'Có được ăn trong phòng họp không?'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}で {食|た}べても いいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'No, you must not', vi: 'Không, không được' },
              ja: 'いいえ、いけません'
            },
            { id: 'b', label: { en: 'Yes, you may', vi: 'Có, được' }, ja: 'はい、いいです' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What may you drink in the meeting room?',
            vi: 'Trong phòng họp được uống gì?'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}で {何|なに}を {飲|の}んでも いいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Tea, coffee and so on', vi: 'Trà, cà phê' },
              ja: 'お{茶|ちゃ}や コーヒー'
            },
            { id: 'b', label: { en: 'Beer', vi: 'Bia' }, ja: 'ビール' },
            { id: 'c', label: { en: 'Wine', vi: 'Rượu vang' }, ja: 'ワイン' },
            { id: 'd', label: { en: 'Alcohol', vi: 'Rượu' }, ja: 'お{酒|さけ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where do you put the materials?', vi: 'Đặt tài liệu ở đâu?' },
          ja: '{資|し}{料|りょう}を どこに {置|お}きますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'On the desk', vi: 'Trên bàn' },
              ja: '{机|つくえ}の {上|うえ}'
            },
            {
              id: 'b',
              label: { en: 'Under the desk', vi: 'Dưới bàn' },
              ja: '{机|つくえ}の {下|した}'
            },
            { id: 'c', label: { en: 'On the chair', vi: 'Trên ghế' }, ja: 'いすの {上|うえ}' },
            {
              id: 'd',
              label: { en: 'Outside the meeting room', vi: 'Bên ngoài phòng họp' },
              ja: '{会|かい}{議|ぎ}{室|しつ}の {外|そと}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson15-factory',
      title: { en: 'The factory', vi: 'Nhà máy' },
      titleJa: '{工|こう}{場|じょう}',
      lines: [
        {
          ja: 'この {工|こう}{場|じょう}は {服|ふく}と かばんを {作|つく}って います。',
          meaning: {
            en: 'This factory makes clothes and bags.',
            vi: 'Nhà máy này làm quần áo và cặp, túi.'
          }
        },
        {
          ja: 'カタログは ここに あります。',
          meaning: {
            en: 'The catalog is here.',
            vi: 'Ca-ta-lô ở đây.'
          }
        },
        {
          ja: 'カタログを {見|み}ても いいですが、あの {部|へ}{屋|や}に {入|はい}っては いけません。',
          meaning: {
            en: 'You may look at the catalog, but you must not enter that room.',
            vi: 'Xem ca-ta-lô thì được, nhưng không được vào căn phòng kia.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does this factory make?', vi: 'Nhà máy này làm gì?' },
          ja: 'この {工|こう}{場|じょう}は {何|なに}を {作|つく}って いますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Clothes and bags', vi: 'Quần áo và cặp, túi' },
              ja: '{服|ふく}と かばん'
            },
            { id: 'b', label: { en: 'Software', vi: 'Phần mềm' }, ja: 'ソフト' },
            { id: 'c', label: { en: 'Food', vi: 'Đồ ăn' }, ja: '{食|た}べ{物|もの}' },
            { id: 'd', label: { en: 'Cars', vi: 'Xe ô tô' }, ja: '{車|くるま}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where is the catalog?', vi: 'Ca-ta-lô ở đâu?' },
          ja: 'カタログは どこに ありますか。',
          choices: [
            { id: 'a', label: { en: 'Here', vi: 'Ở đây' }, ja: 'ここ' },
            {
              id: 'b',
              label: { en: 'In that room', vi: 'Trong căn phòng kia' },
              ja: 'あの {部|へ}{屋|や}'
            },
            {
              id: 'c',
              label: { en: 'In the meeting room', vi: 'Trong phòng họp' },
              ja: '{会|かい}{議|ぎ}{室|しつ}'
            },
            {
              id: 'd',
              label: { en: 'At the city hall', vi: 'Ở tòa thị chính' },
              ja: '{市|し}{役|やく}{所|しょ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'May you enter that room?', vi: 'Có được vào căn phòng kia không?' },
          ja: 'あの {部|へ}{屋|や}に {入|はい}っても いいですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'No, you must not', vi: 'Không, không được' },
              ja: 'いいえ、いけません'
            },
            { id: 'b', label: { en: 'Yes, you may', vi: 'Có, được' }, ja: 'はい、いいです' }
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
