import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 49 (sonkeigo: passive honorific, おV-になる, special verbs, お/ご). */
export const n4Lesson49: Lesson = {
  id: 'lesson-49',
  number: 49,
  title: {
    en: 'The president is arriving soon',
    vi: 'Giám đốc sắp tới nơi ạ'
  },
  focus: {
    en: 'Honor actions of others with passive-form sonkeigo, おV-ます-stem になる, special honorific verbs, and お/ご 〜 ください plus お/ご prefixes.',
    vi: 'Tôn trọng hành động của người khác bằng thể bị động kính ngữ, おV-ます-stem になる, động từ kính ngữ đặc biệt, và お/ご 〜 ください cùng tiền tố お/ご.'
  },
  vocab: [
    {
      word: '{利|り}{用|よう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to use, to utilize', vi: 'sử dụng' }
    },
    {
      word: '{勤|つと}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to work [at a company]', vi: 'làm việc [ở công ty]' }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to sit [on a chair]', vi: 'ngồi xuống [ghế]' }
    },
    {
      word: '{過|す}ごします',
      partOfSpeech: 'verb',
      meaning: { en: 'to spend (time)', vi: 'trải qua, sống qua' }
    },
    {
      word: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be, to go, to come (honorific of います/いきます/きます)',
        vi: 'ở, đi, đến (kính ngữ của います, いきます, きます)'
      }
    },
    {
      word: '{召|め}し{上|あ}がります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to eat, to drink (honorific of たべます/のみます)',
        vi: 'ăn, uống (kính ngữ của たべます, のみます)'
      }
    },
    {
      word: 'おっしゃいます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to say, to be called ~ (honorific of いいます)',
        vi: 'nói, tên là ~ (kính ngữ của いいます)'
      }
    },
    {
      word: 'なさいます',
      partOfSpeech: 'verb',
      meaning: { en: 'to do (honorific of します)', vi: 'làm (kính ngữ của します)' }
    },
    {
      word: 'ご{覧|らん}になります',
      partOfSpeech: 'verb',
      meaning: { en: 'to see, to look (honorific of みます)', vi: 'xem (kính ngữ của みます)' }
    },
    {
      word: 'ご{存|ぞん}じです',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: {
        en: 'to know (honorific of しっています)',
        vi: 'biết (kính ngữ của しっています)'
      }
    },
    {
      word: 'あいさつ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'greeting (~ を します: to greet)', vi: 'chào hỏi, lời chào mừng' }
    },
    {
      word: '{旅|りょ}{館|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'Japanese-style inn', vi: 'nhà khách kiểu Nhật truyền thống' }
    },
    {
      word: 'バス{停|てい}',
      partOfSpeech: 'noun',
      meaning: { en: 'bus stop', vi: 'bến xe buýt' }
    },
    {
      word: '{奥|おく}{様|さま}',
      partOfSpeech: 'noun',
      meaning: {
        en: "someone else's wife (honorific of おくさん)",
        vi: 'vợ của người khác (kính ngữ của おくさん)'
      }
    },
    {
      word: '〜{様|さま}',
      partOfSpeech: 'suffix',
      meaning: { en: 'Mr./Ms. ~ (honorific of 〜さん)', vi: 'kính ngữ của 〜さん' }
    },
    {
      word: 'たまに',
      partOfSpeech: 'adverb',
      meaning: { en: 'occasionally', vi: 'thi thoảng' }
    },
    {
      word: 'どなたでも',
      partOfSpeech: 'pronoun',
      meaning: { en: 'anyone (honorific of だれでも)', vi: 'vị nào cũng (kính ngữ của だれでも)' }
    },
    {
      word: '〜といいます',
      partOfSpeech: 'verb',
      meaning: { en: 'is called ~, is named ~', vi: 'tên là ~' }
    },
    {
      word: '{経|けい}{歴|れき}',
      partOfSpeech: 'noun',
      meaning: { en: 'career history, background', vi: 'lí lịch' }
    },
    {
      word: '{医|い}{学|がく}{部|ぶ}',
      partOfSpeech: 'noun',
      meaning: { en: 'medical school, faculty of medicine', vi: 'khoa y' }
    },
    {
      word: '{目|め}{指|ざ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to aim for, to aspire to', vi: 'hướng đến, muốn trở thành' }
    },
    {
      word: '{進|すす}みます',
      partOfSpeech: 'verb',
      meaning: { en: 'to advance, to proceed [to the next grade]', vi: 'học lên, tiến lên' }
    },
    {
      word: 'iPS {細|さい}{胞|ぼう}',
      partOfSpeech: 'noun',
      meaning: { en: 'iPS cell', vi: 'tế bào iPS' }
    },
    {
      word: '{開|かい}{発|はつ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to develop', vi: 'phát triển' }
    },
    {
      word: 'マウス',
      partOfSpeech: 'noun',
      meaning: { en: 'mouse (animal)', vi: 'mouse - con chuột (thí nghiệm)' }
    },
    {
      word: 'ヒト',
      partOfSpeech: 'noun',
      meaning: { en: 'human (scientific term)', vi: 'con người, loài người (khoa học)' }
    },
    {
      word: '{受|じゅ}{賞|しょう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to receive a prize or award', vi: 'nhận giải thưởng' }
    },
    {
      word: '{講|こう}{演|えん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'lecture, public talk', vi: 'buổi nói chuyện' }
    },
    {
      word: '{一|いち}{年|ねん}{一|いっ}{組|くみ}',
      reading: 'いちねん いっくみ',
      partOfSpeech: 'noun',
      meaning: { en: 'Class 1, Year 1', vi: 'tổ 1 năm thứ 1' }
    },
    {
      word: '{熱|ねつ}を {出|だ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to have a fever', vi: 'bị sốt' }
    }
  ],
  phrases: [
    {
      word: 'よろしく お{伝|つた}え ください。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please give my regards.', vi: 'Cho tôi gửi lời hỏi thăm.' }
    },
    {
      word: '{失|しつ}{礼|れい} いたします。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Excuse me for ending the call. (humble of 失礼します)',
        vi: 'Xin phép thầy tôi cúp máy ạ.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson49-school-call',
      title: { en: 'Calling about Hans', vi: 'Gọi trường về Hans' },
      speakers: [
        { id: 'teacher', name: '先生', gender: 'female' },
        { id: 'klara', name: 'クララ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'teacher',
          ja: 'はい、ひまわり {小|しょう}{学|がっ}{校|こう}です。',
          meaning: {
            en: 'Hello, Himawari Elementary School.',
            vi: 'Vâng, trường Tiểu học Himawari nghe đây ạ.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'もしもし。5{年|ねん} 2{組|く}の ハンス・シュミットの {母|はは}です。{伊|い}{藤|とう} {先|せん}{生|せい} いらっしゃいますか。',
          meaning: {
            en: 'Hello. I am the mother of Hans Schmidt in Class 2, Year 5. Is Ms. Ito there?',
            vi: 'Xin chào. Tôi là mẹ của Hans Schmidt ở tổ 2 năm thứ 5, xin hỏi cô Ito có ở đó không ạ?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'まだ {来|き}て いらっしゃいません……',
          meaning: { en: 'She has not arrived yet...', vi: 'Cô ấy chưa đến ạ...' }
        },
        {
          speakerId: 'klara',
          ja: 'それでは {伊|い}{藤|とう} {先|せん}{生|せい}に お{伝|つた}え いただけませんか。',
          meaning: {
            en: 'Then could you please pass a message to Ms. Ito?',
            vi: 'Thế thì nhờ thầy nhắn lại với cô Ito có được không ạ?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。どう なさいましたか。',
          meaning: { en: 'Yes. What happened?', vi: 'Vâng. Có gì thế ạ?' }
        },
        {
          speakerId: 'klara',
          ja: 'ゆうべ ハンスが {熱|ねつ}を {出|だ}しまして、けさも まだ {下|さ}がりません。',
          meaning: {
            en: 'Hans had a fever last night, and it still has not gone down this morning.',
            vi: 'Tối qua Hans bị sốt, đến sáng nay nhiệt độ vẫn chưa hạ.'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'それは {大|たい}{変|へん}ですね。',
          meaning: { en: 'That is tough.', vi: 'Thế thì gay nhỉ.' }
        },
        {
          speakerId: 'klara',
          ja: 'きょうは {学|がっ}{校|こう}を {休|やす}ませますので、よろしく お{伝|つた}え ください。',
          meaning: {
            en: 'I am keeping him home today, so please give my regards to the teacher.',
            vi: 'Vì thế hôm nay tôi cho cháu nghỉ ở nhà, nhờ thầy nhắn lại với cô Ito giúp.'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'わかりました。お{大|だい}{事|じ}に。',
          meaning: {
            en: 'Understood. Take care.',
            vi: 'Vâng, được rồi ạ. Mong cháu mau khỏe bệnh.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'ありがとう ございます。{失|しつ}{礼|れい} いたします。',
          meaning: { en: 'Thank you. Goodbye.', vi: 'Cảm ơn thầy. Chào thầy.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-られます (sonkeigo)',
      flashcardSentences: [
        {
          ja: '{部|ぶ}{長|ちょう}は もう {帰|かえ}られました。',
          meaning: {
            en: 'The manager has already gone home. (honorific)',
            vi: 'Trưởng phòng đã về rồi. (kính ngữ)'
          }
        }
      ],
      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}の {奥|おく}{様|さま}も ごいっしょに ゴルフに ',
          answer: '{行|い}かれます',
          after: '。',
          distractors: ['{行|い}けます', '{行|い}かせます', '{行|い}かられます'],
          meaning: {
            en: "The manager's wife will also go golfing with us. (honorific)",
            vi: 'Phu nhân của trưởng phòng cũng sẽ đi chơi golf cùng. (kính ngữ)'
          }
        },
        {
          before: '{社|しゃ}{長|ちょう}は {毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を ',
          answer: '{読|よ}まれます',
          after: '。',
          distractors: ['{読|よ}めます', '{読|よ}ませます', '{読|よ}みられます'],
          meaning: {
            en: 'The president reads the newspaper every morning. (honorific)',
            vi: 'Sáng nào giám đốc cũng đọc báo. (kính ngữ)'
          }
        },
        {
          before: '{先|せん}{生|せい}は いつ {日|に}{本|ほん}へ ',
          answer: '{戻|もど}られますか',
          after: '。',
          distractors: ['{戻|もど}れますか', '{戻|もど}らせますか', '{戻|もど}りられますか'],
          meaning: {
            en: 'When will you be returning to Japan, Professor? (honorific)',
            vi: 'Khi nào thầy quay lại Nhật ạ? (kính ngữ)'
          }
        }
      ],
      highlights: ['られ'],
      title: { en: 'Passive as honorific (sonkeigo)', vi: 'Thể bị động làm kính ngữ' },
      explanation: {
        en: 'The passive form can honor the person who performs the action. It conjugates like a Group II verb. This lesson covers sonkeigo; Lesson 50 covers kenjougo.',
        vi: 'Thể bị động còn dùng làm kính ngữ, để tỏ lòng tôn trọng người làm hành động. Chia như động từ nhóm II. Bài này học {尊|そん}{敬|けい}{語|ご}, bài 50 học {謙|けん}{譲|じょう}{語|ご}.'
      },

      examples: [
        {
          ja: '{中|なか}{村|むら}さんは 7{時|じ}に {来|こ}られます。',
          meaning: { en: 'Mr. Nakamura will come at seven.', vi: 'Anh Nakamura sẽ đến lúc 7 giờ.' }
        },
        {
          ja: '{部|ぶ}{長|ちょう}の {奥|おく}{様|さま}も ごいっしょに ゴルフに {行|い}かれます。',
          meaning: {
            en: 'The department manager and his wife are also going golfing.',
            vi: 'Vợ trưởng phòng cũng đi chơi gôn cùng.'
          }
        }
      ]
    },
    {
      pattern: 'お V-ます-stem になります',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}は {何|なん}{時|じ}に お{戻|もど}りに なりますか。',
          meaning: {
            en: 'What time will the teacher be back? (honorific, more formal)',
            vi: 'Mấy giờ thầy sẽ quay lại ạ? (kính ngữ, trang trọng hơn)'
          }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}は もう お{帰|かえ}り',
          answer: 'に',
          after: ' なりました。',
          distractors: ['が', 'を', 'で'],
          meaning: {
            en: 'The president has already gone home. (honorific)',
            vi: 'Giám đốc đã về rồi ạ. (kính ngữ)'
          }
        },
        {
          before: '{先|せん}{生|せい}は この {本|ほん}を お',
          answer: '{読|よ}み',
          after: 'に なりましたか。',
          distractors: ['{読|よ}む', '{読|よ}んで', '{読|よ}め'],
          meaning: {
            en: 'Have you read this book, Professor? (honorific)',
            vi: 'Thầy đã đọc cuốn sách này chưa ạ? (kính ngữ)'
          }
        },
        {
          before: '{部|ぶ}{長|ちょう}は もう お{出|で}かけに ',
          answer: 'なりました',
          after: '。',
          distractors: ['しました', 'いたしました', 'ありました'],
          meaning: {
            en: 'The manager has already gone out. (honorific)',
            vi: 'Trưởng phòng đã ra ngoài rồi ạ. (kính ngữ)'
          }
        }
      ],
      highlights: ['お', 'に', 'なり'],
      title: { en: 'おV-ます-stem になります', vi: 'お V-ます-stem になります' },
      explanation: {
        en: 'お + verb masu-stem + になります is a highly respectful form. Do not use it with one-syllable stems (みます, ねます), Group III verbs, or verbs that already have a special honorific form.',
        vi: 'お + thân ます + になります là cách kính ngữ cao. Không dùng với thân một âm tiết (みます, ねます), động từ nhóm III, hoặc động từ đã có dạng kính ngữ riêng.'
      },

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}は もう お{帰|かえ}りに なりました。',
          meaning: { en: 'The president has already gone home.', vi: 'Giám đốc đã về nhà rồi.' }
        },
        {
          ja: 'どうぞ お{入|はい}り ください。',
          meaning: { en: 'Please come in.', vi: 'Xin mời vào.' }
        }
      ]
    },
    {
      pattern: 'Special honorific verbs',
      flashcardSentences: [
        {
          ja: '{社|しゃ}{長|ちょう}は いま {会|かい}{議|ぎ}{室|しつ}に いらっしゃいます。',
          meaning: {
            en: 'The president is in the meeting room now. (honorific)',
            vi: 'Giám đốc hiện đang ở phòng họp. (kính ngữ)'
          }
        },
        {
          ja: '{先|せん}{生|せい}は {何|なん}と おっしゃいましたか。',
          meaning: {
            en: 'What did the teacher say? (honorific)',
            vi: 'Thầy đã nói gì ạ? (kính ngữ)'
          }
        },
        {
          ja: 'どうぞ {召|め}し{上|あ}がって ください。',
          meaning: { en: 'Please help yourself. (honorific)', vi: 'Xin mời dùng bữa. (kính ngữ)' }
        }
      ],
      clozes: [
        {
          before: 'ワット{先|せん}{生|せい}は {研|けん}{究|きゅう}{室|しつ}に ',
          answer: 'いらっしゃいます',
          after: '。',
          distractors: ['おります', 'まいります', 'ございます'],
          meaning: {
            en: 'Professor Watt is in the research room. (honorific)',
            vi: 'Thầy Watt đang ở phòng nghiên cứu. (kính ngữ)'
          }
        },
        {
          before: 'どうぞ ',
          answer: '{召|め}し{上|あ}がって',
          after: ' ください。',
          distractors: ['いただいて', '{申|もう}し{上|あ}げて', '{差|さ}し{上|あ}げて'],
          meaning: { en: 'Please help yourself. (honorific)', vi: 'Xin mời dùng ạ. (kính ngữ)' }
        },
        {
          before: 'お{名|な}{前|まえ}は {何|なん}と ',
          answer: 'おっしゃいますか',
          after: '。',
          distractors: ['{申|もう}しますか', '{申|もう}し{上|あ}げますか', 'いたしますか'],
          meaning: {
            en: 'May I ask your name? (honorific)',
            vi: 'Quý danh của anh/chị là gì ạ? (kính ngữ)'
          }
        }
      ],
      highlights: ['いらっしゃ', '召し上が', 'おっしゃ', 'なさ', 'ご覧', 'ご存じ'],
      title: { en: 'Special honorific verbs', vi: 'Động từ kính ngữ đặc biệt' },
      explanation: {
        en: 'Some verbs have dedicated honorific forms: います/{行|い}きます/{来|き}ます→いらっしゃいます, たべます/のみます→{召|め}し{上|あ}がります, いいます→おっしゃいます, します→なさいます, みます→ご{覧|らん}になります, しっています→ご{存|ぞん}じです. いらっしゃる conjugates irregularly (いらっしゃいます, not いらっしゃります).',
        vi: 'Một số động từ có dạng kính ngữ riêng: います/{行|い}きます/{来|き}ます→いらっしゃいます, たべます/のみます→{召|め}し{上|あ}がります, いいます→おっしゃいます, します→なさいます, みます→ご{覧|らん}になります, しっています→ご{存|ぞん}じです. いらっしゃる chia bất quy tắc (いらっしゃいます, không いらっしゃります).'
      },

      examples: [
        {
          ja: 'ワット{先|せん}{生|せい}は {研|けん}{究|きゅう}{室|しつ}に いらっしゃいます。',
          meaning: { en: 'Mr. Watt is in the research room.', vi: 'Thầy Watt ở phòng nghiên cứu.' }
        },
        {
          ja: 'どうぞ {召|め}し{上|あ}がって ください。',
          meaning: { en: 'Please help yourself.', vi: 'Xin mời anh/chị dùng.' }
        },
        {
          ja: 'お{名|な}{前|まえ}は {何|なん}と おっしゃいますか。',
          meaning: { en: 'What is your name?', vi: 'Anh/Chị tên là gì ạ?' }
        }
      ]
    },
    {
      pattern: 'お/ご 〜 ください',
      flashcardSentences: [
        {
          ja: 'どうぞ お{座|すわ}り ください。',
          meaning: {
            en: 'Please have a seat. (honorific)',
            vi: 'Xin mời ngồi. (kính ngữ)'
          }
        }
      ],
      clozes: [
        {
          before: 'こちらで {少|しょう}{々|しょう} お',
          answer: '{待|ま}ち',
          after: ' ください。',
          distractors: ['{待|ま}って', '{待|ま}つ', '{待|ま}た'],
          meaning: {
            en: 'Please wait here a moment.',
            vi: 'Xin quý khách vui lòng đợi ở đây một chút.'
          }
        },
        {
          before: '{忘|わす}れ{物|もの}に ',
          answer: 'ご',
          after: '{注|ちゅう}{意|い} ください。',
          distractors: ['お', 'ごく', 'おご'],
          meaning: {
            en: 'Please be careful not to leave anything behind.',
            vi: 'Xin quý khách chú ý đừng để quên đồ.'
          }
        },
        {
          before: 'どうぞ お',
          answer: '{入|はい}り',
          after: ' ください。',
          distractors: ['{入|はい}って', '{入|はい}る', '{入|はい}れ'],
          meaning: { en: 'Please come in.', vi: 'Xin mời vào.' }
        }
      ],
      highlights: ['ください'],
      title: { en: 'Polite requests (お/ご 〜 ください)', vi: 'Nhờ lịch sự (お/ご 〜 ください)' },
      explanation: {
        en: 'More polite than 〜てください: Group I/II verbs use お + masu-stem + ください; Group III noun+します uses ご + noun + ください. Verbs with special honorific forms use those instead.',
        vi: 'Lịch sự hơn 〜てください. Nhóm I/II dùng お + thân ます + ください, nhóm III (N+します) dùng ご + N + ください. Động từ kính ngữ đặc biệt dùng dạng riêng.'
      },

      examples: [
        {
          ja: 'こちらで {少|しょう}{々|しょう} お{待|ま}ち ください。',
          meaning: { en: 'Please wait here a moment.', vi: 'Xin vui lòng đợi ở đây một chút.' }
        },
        {
          ja: '{忘|わす}れ{物|もの}に ご{注|ちゅう}{意|い} ください。',
          meaning: { en: 'Please watch your belongings.', vi: 'Xin chú ý không để quên đồ.' }
        }
      ]
    },
    {
      pattern: 'お/ご prefixes',
      flashcardSentences: [
        {
          ja: 'お{子|こ}さんは お{元|げん}{気|き}ですか。',
          meaning: { en: 'How are your children?', vi: 'Các cháu nhà anh có khỏe không?' }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご',
          after: '{両|りょう}{親|しん}は お{元|げん}{気|き}ですか。',
          distractors: ['お', 'おご', 'おん'],
          meaning: { en: 'Are your parents well?', vi: 'Bố mẹ anh/chị có khỏe không ạ?' }
        },
        {
          before: 'お{名|な}{前|まえ}と ',
          answer: 'ご',
          after: '{住|じゅう}{所|しょ}を {書|か}いて ください。',
          distractors: ['お', 'おご', 'おん'],
          meaning: {
            en: 'Please write your name and address.',
            vi: 'Xin hãy viết họ tên và địa chỉ.'
          }
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}は どちらですか。',
          distractors: ['ご', 'おご', 'おん'],
          meaning: { en: 'Where are you from?', vi: 'Anh/chị đến từ nước nào ạ?' }
        }
      ],
      highlights: ['お', 'ご'],
      title: { en: 'Honorific お/ご prefixes', vi: 'Tiền tố kính ngữ お/ご' },
      explanation: {
        en: 'Attach お (native words) or ご (Sino-Japanese) to nouns, na-adjectives, and some i-adjectives to show respect. For example: お{国|くに}, お{名|な}{前|まえ}, お{元|げん}{気|き}, お{忙|いそが}しい; ご{家|か}{族|ぞく}, ご{意|い}{見|けん}, ご{自|じ}{由|ゆう}に.',
        vi: 'Gắn お (từ thuần Nhật) hoặc ご (Hán-Nhật) vào danh từ, tính từ な, một số tính từ い để thể hiện kính trọng. Ví dụ với お: お{国|くに}, お{名|な}{前|まえ}, お{元|げん}{気|き}, お{忙|いそが}しい. Với ご: ご{家|か}{族|ぞく}, ご{意|い}{見|けん}, ご{自|じ}{由|ゆう}に.'
      },

      examples: [
        {
          ja: 'ご{両|りょう}{親|しん}は お{元|げん}{気|き}ですか。',
          meaning: { en: 'Are your parents well?', vi: 'Bố mẹ anh có khỏe không ạ?' }
        },
        {
          ja: 'お{名|な}{前|まえ}と ご{住|じゅう}{所|しょ}を {書|か}いて ください。',
          meaning: {
            en: 'Please write your name and address.',
            vi: 'Xin vui lòng ghi họ tên và địa chỉ.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson49-yamanaka',
      title: { en: 'Professor Shinya Yamanaka', vi: 'Giáo sư Yamanaka Shinya' },
      titleJa: '{山|やま}{中|なか}{伸|しん}{弥|や}{先|せん}{生|せい}',

      lines: [
        {
          ja: '{山|やま}{中|なか}{伸|しん}{弥|や}{先|せん}{生|せい}は 1962{年|ねん}に {大|おお}{阪|さか}で お{生|う}まれに なりました。',
          meaning: {
            en: 'Professor Shinya Yamanaka was born in Osaka in 1962.',
            vi: 'Giáo sư Yamanaka Shinya sinh năm 1962 tại Osaka.'
          }
        },
        {
          ja: '{神|こう}{戸|べ}{大|だい}{学|がく}の {医|い}{学|がく}{部|ぶ}を {卒|そつ}{業|ぎょう}されて、{最|さい}{初|しょ}は {病|びょう}{院|いん}で {働|はたら}かれました。',
          meaning: {
            en: 'He graduated from the Kobe University School of Medicine and first worked at a hospital.',
            vi: 'Ông tốt nghiệp khoa Y Đại học Kobe và lúc đầu làm việc ở bệnh viện.'
          }
        },
        {
          ja: 'その {後|あと}、{研|けん}{究|きゅう}{者|しゃ}に なられて、iPS{細|さい}{胞|ぼう}を {作|つく}られました。',
          meaning: {
            en: 'Later he became a researcher and created iPS cells.',
            vi: 'Sau đó ông trở thành nhà nghiên cứu và đã tạo ra tế bào iPS.'
          }
        },
        {
          ja: '2012{年|ねん}に ノーベル{賞|しょう}を {受|じゅ}{賞|しょう}されました。',
          meaning: {
            en: 'In 2012 he received the Nobel Prize.',
            vi: 'Năm 2012 ông được trao giải Nobel.'
          }
        },
        {
          ja: '{先|せん}{生|せい}は マラソンも なさって、{研|けん}{究|きゅう}の ための お{金|かね}を {集|あつ}めて いらっしゃいます。',
          meaning: {
            en: 'He also runs marathons to raise money for research.',
            vi: 'Ông còn chạy marathon để quyên góp tiền cho nghiên cứu.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What did Professor Yamanaka create?',
            vi: 'Giáo sư Yamanaka đã tạo ra gì?'
          },
          ja: '{山|やま}{中|なか}{先|せん}{生|せい}は {何|なに}を {作|つく}られましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'iPS cells', vi: 'Tế bào iPS' },
              ja: 'iPS{細|さい}{胞|ぼう}'
            },
            {
              id: 'b',
              label: { en: 'A new medicine', vi: 'Một loại thuốc mới' },
              ja: '{新|あたら}しい {薬|くすり}'
            },
            {
              id: 'c',
              label: { en: 'A robot', vi: 'Một con robot' },
              ja: 'ロボット'
            },
            {
              id: 'd',
              label: { en: 'A university', vi: 'Một trường đại học' },
              ja: '{大|だい}{学|がく}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'When did he receive the Nobel Prize?',
            vi: 'Ông nhận giải Nobel khi nào?'
          },
          ja: '{山|やま}{中|なか}{先|せん}{生|せい}は いつ ノーベル{賞|しょう}を {受|じゅ}{賞|しょう}されましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'In 2012', vi: 'Năm 2012' },
              ja: '2012{年|ねん}'
            },
            {
              id: 'b',
              label: { en: 'In 1962', vi: 'Năm 1962' },
              ja: '1962{年|ねん}'
            },
            {
              id: 'c',
              label: { en: 'In 1987', vi: 'Năm 1987' },
              ja: '1987{年|ねん}'
            },
            {
              id: 'd',
              label: { en: 'In 2020', vi: 'Năm 2020' },
              ja: '2020{年|ねん}'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'Seasonal events in Japan', vi: 'Sự kiện theo mùa ở Nhật' },
      introTerm: {
        ja: '{季|き}{節|せつ}の{行|ぎょう}{事|じ}'
      },
      layout: 'stacked',
      rows: [
        {
          number: '1{月|がつ}{1日|ついたち}〜{3日|みっか}',

          ja: 'お{正|しょう}{月|がつ}',

          meaning: { en: 'New Year', vi: 'Tết' },
          note: {
            en: 'People visit shrines and temples; New Year cards arrive on January 1.',
            vi: 'Mọi người đi chùa hay đền thờ. Bưu thiếp chúc mừng năm mới đến vào mồng 1.'
          }
        },
        {
          number: '2{月|がつ}{3日|みっか}ごろ',

          ja: '{豆|まめ}まき',

          meaning: { en: 'Bean-throwing festival', vi: 'Tục lệ vãi đậu trừ tà' },
          note: {
            en: 'On the eve of spring, people shout "Demons out, fortune in" and throw beans.',
            vi: 'Tối trước lập xuân, vừa hô "Quỷ ra ngoài, Phúc vào trong" vừa vãi đậu.'
          }
        },
        {
          number: '3{月|がつ}{3日|みっか}',

          ja: 'ひな{祭|まつ}り',

          meaning: { en: 'Doll Festival', vi: 'Lễ hội búp-bê' },
          note: {
            en: 'Families with daughters display hina dolls.',
            vi: 'Gia đình có con gái trang trí búp-bê hina.'
          }
        },
        {
          number: '5{月|がつ}{5日|いつか}',

          ja: 'こどもの{日|にち}',

          meaning: { en: "Children's Day", vi: 'Ngày Trẻ em' },
          note: {
            en: 'Celebrates child growth and health; carp streamers are flown.',
            vi: 'Mừng sự trưởng thành và sức khỏe của trẻ em, nhà nhà treo cờ cá chép.'
          }
        },
        {
          number: '7{月|がつ}{7日|なのか}',

          ja: '{七|しち}{夕|たな}',

          meaning: { en: 'Star Festival (Tanabata)', vi: 'Tanabata' },
          note: {
            en: 'Based on the legend of two stars meeting once a year across the Milky Way.',
            vi: 'Theo truyền thuyết Ngưu Lang - Chức Nữ gặp nhau một năm một lần.'
          }
        },
        {
          number: '8{月|がつ}13{日|にち}〜15日',

          ja: 'お{盆|ぼん}',

          meaning: { en: 'Obon', vi: 'Lễ hội Bon (Lễ Vu lan)' },
          note: {
            en: 'Buddhist custom to welcome ancestral spirits and visit graves.',
            vi: 'Phong tục Phật giáo đón linh hồn tổ tiên và viếng mộ.'
          }
        },
        {
          number: '9{月|がつ}15{日|にち}ごろ',

          ja: 'お{月|がつ}{見|けん}',

          meaning: { en: 'Moon viewing', vi: 'Hội ngắm trăng' },
          note: {
            en: 'People enjoy viewing the full autumn moon.',
            vi: 'Mọi người vui ngắm trăng tròn mùa thu.'
          }
        },
        {
          number: '12{月|がつ}31{日|にち}',

          ja: '{大|おお}みそか',

          meaning: { en: "New Year's Eve", vi: 'Đêm Giao thừa' },
          note: {
            en: 'Last day of the year; temple bells ring at midnight.',
            vi: 'Ngày cuối năm. Chuông chùa nổi lên đúng nửa đêm.'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: 'ひまわり {小|しょう}{学|がっ}{校|こう}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Himawari Elementary (fictional school)',
            vi: 'Trường tiểu học Himawari (giả định)'
          }
        },
        {
          word: '{山|やま}{中|なか} {伸|しん}{弥|や}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Shinya Yamanaka (Japanese researcher, b. 1962)',
            vi: 'Yamanaka Shinya (1962 - )'
          }
        },
        {
          word: 'ノーベル{賞|しょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Nobel Prize', vi: 'Giải Nobel' }
        }
      ]
    }
  ]
};
