import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 49 (sonkeigo: passive honorific, おV-になる, special verbs, お/ご). */
export const n4Lesson49: Lesson<Bilingual> = {
  id: 'lesson-49',
  number: 49,
  title: {
    vi: 'Giám đốc sắp tới nơi ạ',
    en: 'The company president will be here soon'
  },
  focus: {
    vi: 'Tôn trọng hành động của người khác bằng thể bị động kính ngữ, おV-ます-stem になる, động từ kính ngữ đặc biệt, và お/ご 〜 ください cùng tiền tố お/ご.',
    en: 'Show respect for what other people do with the passive form used as respectful language, おV-ます-stem になる, special respectful verbs, お/ご 〜 ください, and the prefixes お/ご.'
  },
  vocab: [
    {
      word: '{利|り}{用|よう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sử dụng',
        en: 'to use, to make use of'
      }
    },
    {
      word: '{勤|つと}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm việc [ở công ty]',
        en: 'to work [at a company]'
      }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngồi xuống [ghế]',
        en: 'to sit down [on a chair]'
      }
    },
    {
      word: '{過|す}ごします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trải qua, sống qua',
        en: 'to spend (time)'
      }
    },
    {
      word: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ở, đi, đến (kính ngữ của います, いきます, きます)',
        en: 'to be, to go, to come (respectful form of います, いきます, きます)'
      }
    },
    {
      word: '{召|め}し{上|あ}がります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ăn, uống (kính ngữ của たべます, のみます)',
        en: 'to eat, to drink (respectful form of たべます, のみます)'
      }
    },
    {
      word: 'おっしゃいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nói, tên là ~ (kính ngữ của いいます)',
        en: 'to say, to be called ~ (respectful form of いいます)'
      }
    },
    {
      word: 'なさいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm (kính ngữ của します)',
        en: 'to do (respectful form of します)'
      }
    },
    {
      word: 'ご{覧|らん}になります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xem (kính ngữ của みます)',
        en: 'to see, to look at (respectful form of みます)'
      }
    },
    {
      word: 'ご{存|ぞん}じです',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'biết (kính ngữ của しっています)',
        en: 'to know (respectful form of しっています)'
      }
    },
    {
      word: 'あいさつ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'chào hỏi, lời chào mừng',
        en: 'greeting, words of welcome'
      }
    },
    {
      word: '{旅|りょ}{館|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà khách kiểu Nhật truyền thống',
        en: 'traditional Japanese-style inn'
      }
    },
    {
      word: 'バス{停|てい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bến xe buýt',
        en: 'bus stop'
      }
    },
    {
      word: '{奥|おく}{様|さま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vợ của người khác (kính ngữ của おくさん)',
        en: "someone else's wife (respectful form of おくさん)"
      }
    },
    {
      word: '〜{様|さま}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'kính ngữ của 〜さん',
        en: 'Mr. ~, Ms. ~ (respectful form of 〜さん)'
      }
    },
    {
      word: 'たまに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thi thoảng',
        en: 'once in a while, occasionally'
      }
    },
    {
      word: 'どなたでも',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'vị nào cũng (kính ngữ của だれでも)',
        en: 'anyone (respectful form of だれでも)'
      }
    },
    {
      word: '〜といいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tên là ~',
        en: 'to be named ~'
      }
    },
    {
      word: '{経|けい}{歴|れき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lí lịch',
        en: 'personal history, career background'
      }
    },
    {
      word: '{医|い}{学|がく}{部|ぶ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'khoa y',
        en: 'medical school (of a university)'
      }
    },
    {
      word: '{目|め}{指|ざ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hướng đến, muốn trở thành',
        en: 'to aim for, to aim to become'
      }
    },
    {
      word: '{進|すす}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'học lên, tiến lên',
        en: 'to go on (to a higher level of school), to move forward'
      }
    },
    {
      word: '{iPS|アイピーエス} {細|さい}{胞|ぼう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tế bào iPS',
        en: 'iPS cell'
      }
    },
    {
      word: '{開|かい}{発|はつ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'phát triển',
        en: 'to develop (something new)'
      }
    },
    {
      word: 'マウス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mouse - con chuột (thí nghiệm)',
        en: 'mouse (used in experiments)'
      }
    },
    {
      word: 'ヒト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con người, loài người (khoa học)',
        en: 'human, human beings (scientific term)'
      }
    },
    {
      word: '{受|じゅ}{賞|しょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhận giải thưởng',
        en: 'to receive a prize'
      }
    },
    {
      word: '{講|こう}{演|えん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'buổi nói chuyện',
        en: 'lecture, talk'
      }
    },
    {
      word: '{一|いち}{年|ねん}{一|いっ}{組|くみ}',
      reading: 'いちねん いっくみ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tổ 1 năm thứ 1',
        en: 'first grade, Class 1'
      }
    },
    {
      word: '{熱|ねつ}を {出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị sốt',
        en: 'to come down with a fever'
      }
    }
  ],
  phrases: [
    {
      word: 'よろしく お{伝|つた}え ください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cho tôi gửi lời hỏi thăm.',
        en: 'Please give my regards.'
      }
    },
    {
      word: '{失|しつ}{礼|れい} いたします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin phép thầy tôi cúp máy ạ.',
        en: 'Goodbye. (humble, said before hanging up the phone)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson49-school-call',
      title: {
        vi: 'Gọi trường về Hans',
        en: 'Calling the school about Hans'
      },
      speakers: [
        {
          id: 'teacher',
          name: '先生',
          gender: 'female'
        },
        {
          id: 'klara',
          name: 'クララ',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'teacher',
          ja: 'はい、ひまわり {小|しょう}{学|がっ}{校|こう}です。',
          meaning: {
            vi: 'Vâng, trường Tiểu học Himawari nghe đây ạ.',
            en: 'Hello, Himawari Elementary School.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'もしもし。５{年|ねん} ２{組|く}の ハンス・シュミットの {母|はは}です。{伊|い}{藤|とう} {先|せん}{生|せい} いらっしゃいますか。',
          meaning: {
            vi: 'Xin chào. Tôi là mẹ của Hans Schmidt ở tổ 2 năm thứ 5, xin hỏi cô Ito có ở đó không ạ?',
            en: "Hello. I'm the mother of Hans Schmidt in fifth grade, Class 2. Is Ms. Ito there?"
          }
        },
        {
          speakerId: 'teacher',
          ja: 'まだ {来|き}て いらっしゃいません……',
          meaning: {
            vi: 'Cô ấy chưa đến ạ...',
            en: "She isn't here yet..."
          }
        },
        {
          speakerId: 'klara',
          ja: 'それでは {伊|い}{藤|とう} {先|せん}{生|せい}に お{伝|つた}え いただけませんか。',
          meaning: {
            vi: 'Thế thì nhờ thầy nhắn lại với cô Ito có được không ạ?',
            en: 'Then could you please give Ms. Ito a message?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。どう なさいましたか。',
          meaning: {
            vi: 'Vâng. Có gì thế ạ?',
            en: "Yes. What's the matter?"
          }
        },
        {
          speakerId: 'klara',
          ja: 'ゆうべ ハンスが {熱|ねつ}を {出|だ}しまして、けさも まだ {下|さ}がりません。',
          meaning: {
            vi: 'Tối qua Hans bị sốt, đến sáng nay nhiệt độ vẫn chưa hạ.',
            en: "Hans had a fever last night, and it still hasn't gone down this morning."
          }
        },
        {
          speakerId: 'teacher',
          ja: 'それは {大|たい}{変|へん}ですね。',
          meaning: {
            vi: 'Thế thì gay nhỉ.',
            en: "Oh, that's too bad."
          }
        },
        {
          speakerId: 'klara',
          ja: 'きょうは {学|がっ}{校|こう}を {休|やす}ませますので、よろしく お{伝|つた}え ください。',
          meaning: {
            vi: 'Vì thế hôm nay tôi cho cháu nghỉ ở nhà, nhờ thầy nhắn lại với cô Ito giúp.',
            en: "I'm keeping him home from school today, so please let Ms. Ito know."
          }
        },
        {
          speakerId: 'teacher',
          ja: 'わかりました。お{大|だい}{事|じ}に。',
          meaning: {
            vi: 'Vâng, được rồi ạ. Mong cháu mau khỏe bệnh.',
            en: 'All right. I hope he gets well soon.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'ありがとう ございます。{失|しつ}{礼|れい} いたします。',
          meaning: {
            vi: 'Cảm ơn thầy. Chào thầy.',
            en: 'Thank you very much. Goodbye.'
          }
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
            vi: 'Trưởng phòng đã về rồi. (kính ngữ)',
            en: 'The department manager has already gone home. (respectful)'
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
            vi: 'Phu nhân của trưởng phòng cũng sẽ đi chơi gôn cùng. (kính ngữ)',
            en: "The department manager's wife will go golfing with us too. (respectful)"
          }
        },
        {
          before: '{社|しゃ}{長|ちょう}は {毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を ',
          answer: '{読|よ}まれます',
          after: '。',
          distractors: ['{読|よ}めます', '{読|よ}ませます', '{読|よ}みられます'],
          meaning: {
            vi: 'Sáng nào giám đốc cũng đọc báo. (kính ngữ)',
            en: 'The company president reads the newspaper every morning. (respectful)'
          }
        },
        {
          before: '{先|せん}{生|せい}は いつ {日|に}{本|ほん}へ ',
          answer: '{戻|もど}られますか',
          after: '。',
          distractors: ['{戻|もど}れますか', '{戻|もど}らせますか', '{戻|もど}りられますか'],
          meaning: {
            vi: 'Khi nào thầy quay lại Nhật ạ? (kính ngữ)',
            en: 'When will you return to Japan, Professor? (respectful)'
          }
        }
      ],
      title: {
        vi: 'Thể bị động làm kính ngữ',
        en: 'Passive form as respectful language'
      },
      explanation: {
        vi: 'Thể bị động còn dùng làm kính ngữ, để tỏ lòng tôn trọng người làm hành động. Chia như động từ nhóm II. Bài này học {尊|そん}{敬|けい}{語|ご}, bài 50 học {謙|けん}{譲|じょう}{語|ご}.',
        en: 'The passive form is also used as respectful language, to show respect for the person who does the action. It conjugates like a Group 2 verb. This lesson covers {尊|そん}{敬|けい}{語|ご} (respectful language), and Lesson 50 covers {謙|けん}{譲|じょう}{語|ご} (humble language).'
      },

      examples: [
        {
          ja: '{中|なか}{村|むら}さんは {７時|しちじ}に {来|こ}られます。',
          meaning: {
            vi: 'Chị Nakamura sẽ đến lúc 7 giờ.',
            en: 'Ms. Nakamura will come at 7:00.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}の {奥|おく}{様|さま}も ごいっしょに ゴルフに {行|い}かれます。',
          meaning: {
            vi: 'Vợ trưởng phòng cũng đi chơi gôn cùng.',
            en: "The department manager's wife will go golfing with us too."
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
            vi: 'Mấy giờ thầy sẽ quay lại ạ? (kính ngữ, trang trọng hơn)',
            en: 'What time will you be back, Professor? (respectful, more formal)'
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
            vi: 'Giám đốc đã về rồi ạ. (kính ngữ)',
            en: 'The company president has already gone home. (respectful)'
          }
        },
        {
          before: '{先|せん}{生|せい}は この {本|ほん}を お',
          answer: '{読|よ}み',
          after: 'に なりましたか。',
          distractors: ['{読|よ}む', '{読|よ}んで', '{読|よ}め'],
          meaning: {
            vi: 'Thầy đã đọc cuốn sách này chưa ạ? (kính ngữ)',
            en: 'Have you read this book, Professor? (respectful)'
          }
        },
        {
          before: '{部|ぶ}{長|ちょう}は もう お{出|で}かけに ',
          answer: 'なりました',
          after: '。',
          distractors: ['しました', 'いたしました', 'ありました'],
          meaning: {
            vi: 'Trưởng phòng đã ra ngoài rồi ạ. (kính ngữ)',
            en: 'The department manager has already gone out. (respectful)'
          }
        }
      ],
      title: {
        vi: 'お V-ます-stem になります',
        en: 'お V-ます-stem になります'
      },
      explanation: {
        vi: 'お + thân ます + になります là cách kính ngữ cao. Không dùng với thân một âm tiết (みます, ねます), động từ nhóm III, hoặc động từ đã có dạng kính ngữ riêng.',
        en: 'お + ます stem + になります is a very respectful form. Do not use it with stems of one syllable (みます, ねます), with Group 3 verbs, or with verbs that have their own respectful form.'
      },

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}は もう お{帰|かえ}りに なりました。',
          meaning: {
            vi: 'Giám đốc đã về nhà rồi.',
            en: 'The company president has already gone home.'
          }
        },
        {
          ja: 'どうぞ お{入|はい}り ください。',
          meaning: {
            vi: 'Xin mời vào.',
            en: 'Please come in.'
          }
        }
      ]
    },
    {
      pattern: 'Special honorific verbs',
      flashcardSentences: [
        {
          ja: '{社|しゃ}{長|ちょう}は いま {会|かい}{議|ぎ}{室|しつ}に いらっしゃいます。',
          meaning: {
            vi: 'Giám đốc hiện đang ở phòng họp. (kính ngữ)',
            en: 'The company president is in the meeting room now. (respectful)'
          }
        },
        {
          ja: '{先|せん}{生|せい}は {何|なん}と おっしゃいましたか。',
          meaning: {
            vi: 'Thầy đã nói gì ạ? (kính ngữ)',
            en: 'What did you say, Professor? (respectful)'
          }
        },
        {
          ja: 'どうぞ {召|め}し{上|あ}がって ください。',
          meaning: {
            vi: 'Xin mời dùng bữa. (kính ngữ)',
            en: 'Please go ahead and eat. (respectful)'
          }
        }
      ],
      clozes: [
        {
          before: 'ワット{先|せん}{生|せい}は {研|けん}{究|きゅう}{室|しつ}に ',
          answer: 'いらっしゃいます',
          after: '。',
          distractors: ['おります', 'まいります', 'ございます'],
          meaning: {
            vi: 'Thầy Watt đang ở phòng nghiên cứu. (kính ngữ)',
            en: 'Professor Watt is in his research office. (respectful)'
          }
        },
        {
          before: 'どうぞ ',
          answer: '{召|め}し{上|あ}がって',
          after: ' ください。',
          distractors: ['いただいて', '{申|もう}し{上|あ}げて', '{差|さ}し{上|あ}げて'],
          meaning: {
            vi: 'Xin mời dùng ạ. (kính ngữ)',
            en: 'Please help yourself. (respectful)'
          }
        },
        {
          before: 'お{名|な}{前|まえ}は {何|なん}と ',
          answer: 'おっしゃいますか',
          after: '。',
          distractors: ['{申|もう}しますか', '{申|もう}し{上|あ}げますか', 'いたしますか'],
          meaning: {
            vi: 'Quý danh của anh/chị là gì ạ? (kính ngữ)',
            en: 'May I ask your name? (respectful)'
          }
        }
      ],
      title: {
        vi: 'Động từ kính ngữ đặc biệt',
        en: 'Special respectful verbs'
      },
      explanation: {
        vi: 'Một số động từ có dạng kính ngữ riêng: います/{行|い}きます/{来|き}ます→いらっしゃいます, たべます/のみます→{召|め}し{上|あ}がります, いいます→おっしゃいます, します→なさいます, みます→ご{覧|らん}になります, しっています→ご{存|ぞん}じです. いらっしゃる chia bất quy tắc (いらっしゃいます, không いらっしゃります).',
        en: 'Some verbs have their own respectful form: います/{行|い}きます/{来|き}ます→いらっしゃいます, たべます/のみます→{召|め}し{上|あ}がります, いいます→おっしゃいます, します→なさいます, みます→ご{覧|らん}になります, しっています→ご{存|ぞん}じです. いらっしゃる is irregular (いらっしゃいます, not いらっしゃります).'
      },

      examples: [
        {
          ja: 'ワット{先|せん}{生|せい}は {研|けん}{究|きゅう}{室|しつ}に いらっしゃいます。',
          meaning: {
            vi: 'Thầy Watt ở phòng nghiên cứu.',
            en: 'Professor Watt is in his research office.'
          }
        },
        {
          ja: 'どうぞ {召|め}し{上|あ}がって ください。',
          meaning: {
            vi: 'Xin mời anh/chị dùng.',
            en: 'Please help yourself.'
          }
        },
        {
          ja: 'お{名|な}{前|まえ}は {何|なん}と おっしゃいますか。',
          meaning: {
            vi: 'Anh/Chị tên là gì ạ?',
            en: 'May I ask your name?'
          }
        }
      ]
    },
    {
      pattern: 'お/ご 〜 ください',
      flashcardSentences: [
        {
          ja: 'どうぞ お{座|すわ}り ください。',
          meaning: {
            vi: 'Xin mời ngồi. (kính ngữ)',
            en: 'Please have a seat. (respectful)'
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
            vi: 'Xin quý khách vui lòng đợi ở đây một chút.',
            en: 'Please wait here for a moment.'
          }
        },
        {
          before: '{忘|わす}れ{物|もの}に ',
          answer: 'ご',
          after: '{注|ちゅう}{意|い} ください。',
          distractors: ['お', 'ごく', 'おご'],
          meaning: {
            vi: 'Xin quý khách chú ý đừng để quên đồ.',
            en: 'Please be careful not to leave anything behind.'
          }
        },
        {
          before: 'どうぞ お',
          answer: '{入|はい}り',
          after: ' ください。',
          distractors: ['{入|はい}って', '{入|はい}る', '{入|はい}れ'],
          meaning: {
            vi: 'Xin mời vào.',
            en: 'Please come in.'
          }
        }
      ],
      title: {
        vi: 'Nhờ lịch sự (お/ご 〜 ください)',
        en: 'Polite requests (お/ご 〜 ください)'
      },
      explanation: {
        vi: 'Lịch sự hơn 〜てください. Nhóm I/II dùng お + thân ます + ください, nhóm III (N+します) dùng ご + N + ください. Động từ kính ngữ đặc biệt dùng dạng riêng.',
        en: 'This is more polite than 〜てください. Group 1 and 2 verbs use お + ます stem + ください, and Group 3 verbs (N+します) use ご + N + ください. Verbs with a special respectful form use that form instead.'
      },

      examples: [
        {
          ja: 'こちらで {少|しょう}{々|しょう} お{待|ま}ち ください。',
          meaning: {
            vi: 'Xin vui lòng đợi ở đây một chút.',
            en: 'Please wait here for a moment.'
          }
        },
        {
          ja: '{忘|わす}れ{物|もの}に ご{注|ちゅう}{意|い} ください。',
          meaning: {
            vi: 'Xin chú ý không để quên đồ.',
            en: 'Please be careful not to leave anything behind.'
          }
        }
      ]
    },
    {
      pattern: 'お/ご prefixes',
      flashcardSentences: [
        {
          ja: 'お{子|こ}さんは お{元|げん}{気|き}ですか。',
          meaning: {
            vi: 'Các cháu nhà anh có khỏe không?',
            en: 'Are your children well?'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご',
          after: '{両|りょう}{親|しん}は お{元|げん}{気|き}ですか。',
          distractors: ['お', 'おご', 'おん'],
          meaning: {
            vi: 'Bố mẹ anh/chị có khỏe không ạ?',
            en: 'Are your parents well?'
          }
        },
        {
          before: 'お{名|な}{前|まえ}と ',
          answer: 'ご',
          after: '{住|じゅう}{所|しょ}を {書|か}いて ください。',
          distractors: ['お', 'おご', 'おん'],
          meaning: {
            vi: 'Xin hãy viết họ tên và địa chỉ.',
            en: 'Please write your name and address.'
          }
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}は どちらですか。',
          distractors: ['ご', 'おご', 'おん'],
          meaning: {
            vi: 'Anh/chị đến từ nước nào ạ?',
            en: 'What country are you from?'
          }
        }
      ],
      title: {
        vi: 'Tiền tố kính ngữ お/ご',
        en: 'Respectful prefixes お/ご'
      },
      explanation: {
        vi: 'Gắn お (từ thuần Nhật) hoặc ご (Hán-Nhật) vào danh từ, tính từ な, một số tính từ い để thể hiện kính trọng. Ví dụ với お: お{国|くに}, お{名|な}{前|まえ}, お{元|げん}{気|き}, お{忙|いそが}しい. Với ご: ご{家|か}{族|ぞく}, ご{意|い}{見|けん}, ご{自|じ}{由|ゆう}に.',
        en: 'Add お (mostly for native Japanese words) or ご (mostly for words of Chinese origin) to nouns, な-adjectives and some い-adjectives to show respect. Examples with お: お{国|くに}, お{名|な}{前|まえ}, お{元|げん}{気|き}, お{忙|いそが}しい. With ご: ご{家|か}{族|ぞく}, ご{意|い}{見|けん}, ご{自|じ}{由|ゆう}に.'
      },

      examples: [
        {
          ja: 'ご{両|りょう}{親|しん}は お{元|げん}{気|き}ですか。',
          meaning: {
            vi: 'Bố mẹ anh có khỏe không ạ?',
            en: 'Are your parents well?'
          }
        },
        {
          ja: 'お{名|な}{前|まえ}と ご{住|じゅう}{所|しょ}を {書|か}いて ください。',
          meaning: {
            vi: 'Xin vui lòng ghi họ tên và địa chỉ.',
            en: 'Please write your name and address.'
          }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: {
        vi: 'Sự kiện theo mùa ở Nhật',
        en: 'Seasonal events in Japan'
      },
      introTerm: {
        ja: '{季|き}{節|せつ}の{行|ぎょう}{事|じ}'
      },
      layout: 'stacked',
      rows: [
        {
          number: '１{月|がつ}{１日|ついたち}〜{３日|みっか}',

          ja: 'お{正|しょう}{月|がつ}',

          meaning: {
            vi: 'Tết',
            en: 'New Year'
          },
          note: {
            vi: 'Mọi người đi chùa hay đền thờ. Bưu thiếp chúc mừng năm mới đến vào mồng 1.',
            en: "People visit temples or shrines. New Year's cards arrive on January 1."
          }
        },
        {
          number: '２{月|がつ}{３日|みっか}ごろ',

          ja: '{豆|まめ}まき',

          meaning: {
            vi: 'Tục lệ vãi đậu trừ tà',
            en: 'Bean throwing to drive out evil spirits'
          },
          note: {
            vi: 'Tối trước lập xuân, vừa hô "Quỷ ra ngoài, Phúc vào trong" vừa vãi đậu.',
            en: 'On the evening before the first day of spring in the old calendar, people throw beans and shout "Demons out, good luck in".'
          }
        },
        {
          number: '３{月|がつ}{３日|みっか}',

          ja: 'ひな{祭|まつ}り',

          meaning: {
            vi: 'Lễ hội búp bê',
            en: 'Doll Festival'
          },
          note: {
            vi: 'Gia đình có con gái trang trí búp bê hina.',
            en: 'Families with daughters display hina dolls.'
          }
        },
        {
          number: '５{月|がつ}{５日|いつか}',

          ja: 'こどもの{日|にち}',

          meaning: {
            vi: 'Ngày Trẻ em',
            en: "Children's Day"
          },
          note: {
            vi: 'Mừng sự trưởng thành và sức khỏe của trẻ em, nhà nhà treo cờ cá chép.',
            en: "A day to celebrate children's growth and health. Families put up carp streamers."
          }
        },
        {
          number: '{７月|しちがつ}{７日|なのか}',

          ja: '{七|しち}{夕|たな}',

          meaning: {
            vi: 'Tanabata',
            en: 'Tanabata (Star Festival)'
          },
          note: {
            vi: 'Theo truyền thuyết Ngưu Lang - Chức Nữ gặp nhau một năm một lần.',
            en: 'Based on the legend of two stars in love who can meet only once a year.'
          }
        },
        {
          number: '８{月|がつ}１３{日|にち}〜１５日',

          ja: 'お{盆|ぼん}',

          meaning: {
            vi: 'Lễ hội Bon (Lễ Vu lan)',
            en: 'Bon Festival (Obon)'
          },
          note: {
            vi: 'Phong tục Phật giáo đón linh hồn tổ tiên và viếng mộ.',
            en: 'A Buddhist custom of welcoming the spirits of ancestors and visiting family graves.'
          }
        },
        {
          number: '{９月|くがつ}１５{日|にち}ごろ',

          ja: 'お{月|がつ}{見|けん}',

          meaning: {
            vi: 'Hội ngắm trăng',
            en: 'Moon viewing'
          },
          note: {
            vi: 'Mọi người vui ngắm trăng tròn mùa thu.',
            en: 'People enjoy looking at the full moon in autumn.'
          }
        },
        {
          number: '１２{月|がつ}３１{日|にち}',

          ja: '{大|おお}みそか',

          meaning: {
            vi: 'Đêm Giao thừa',
            en: "New Year's Eve"
          },
          note: {
            vi: 'Ngày cuối năm. Chuông chùa nổi lên đúng nửa đêm.',
            en: 'The last day of the year. Temple bells ring at midnight.'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Tên riêng',
        en: 'Proper nouns'
      },
      includeInQuiz: false,
      items: [
        {
          word: '{山|やま}{中|なか} {伸|しん}{弥|や}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Yamanaka Shinya (1962 - )',
            en: 'Shinya Yamanaka (1962 - )'
          }
        },
        {
          word: 'ノーベル{賞|しょう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Giải Nobel',
            en: 'Nobel Prize'
          }
        }
      ]
    }
  ]
};
