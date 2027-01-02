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
    vi: 'Tỏ kính trọng việc người khác làm bằng V-られます, お〜になります, động từ kính ngữ riêng và お／ご〜ください, và nói lịch sự hơn với 〜まして, 〜ますので.',
    en: 'Show respect for what other people do with V-られます, お〜になります, verbs with their own respectful form and お／ご〜ください, and speak more politely with 〜まして and 〜ますので.'
  },
  vocab: [
    {
      word: '{勤|つと}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm việc [会社に〜: làm việc ở công ty] (khác 働きます: 会社で働きます)',
        en: 'to work [会社に〜: to work at a company] (unlike 働きます: 会社で働きます)'
      }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngồi xuống [いすに〜: ngồi xuống ghế] (chỉ ngồi lên ghế, lịch sự hơn すわります)',
        en: 'to sit down [いすに〜: to sit down on a chair] (only on a seat, more polite than すわります)'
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
        vi: 'trạm xe buýt, điểm dừng xe buýt',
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
      word: 'たまに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thi thoảng (thưa hơn ときどき)',
        en: 'once in a while (less often than ときどき)'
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
        vi: 'lý lịch, quá trình học tập và làm việc',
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
      word: '{iPS|アイピーエス}{細|さい}{胞|ぼう}',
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
        vi: 'phát triển, nghiên cứu làm ra (sản phẩm, kỹ thuật mới, ...)',
        en: 'to develop (a new product, new technology, ...)'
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
        vi: 'buổi nói chuyện, diễn thuyết (trước nhiều người)',
        en: 'lecture, talk'
      }
    },
    {
      word: '〜{年|ねん}〜{組|くみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lớp ~ khối ~ (５年２組: lớp 2 khối 5)',
        en: 'Class ~ in grade ~ (５年２組: Class 2 in fifth grade)'
      }
    },
    {
      word: '{熱|ねつ}を{出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị sốt',
        en: 'to come down with a fever'
      }
    }
  ],
  phrases: [
    {
      word: 'よろしくお{伝|つた}えください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cho tôi gửi lời hỏi thăm.',
        en: 'Please give my regards.'
      }
    },
    {
      word: '{失|しつ}{礼|れい}いたします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi xin phép ạ. (nói trước khi cúp máy, lịch sự hơn しつれいします)',
        en: 'Goodbye. (said before hanging up the phone, more polite than しつれいします)'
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
      summary: {
        vi: 'Chị Klara gọi điện đến trường, nhờ nhắn lại cho cô giáo của con trai.',
        en: "Klara calls her son's school and asks to leave a message for his teacher."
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
          ja: 'はい、ひまわり{小|しょう}{学|がっ}{校|こう}です。',
          meaning: {
            vi: 'Vâng, trường Tiểu học Himawari nghe đây ạ.',
            en: 'Hello, Himawari Elementary School.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'もしもし。{５|ご}{年|ねん}{２|に}{組|くみ}のハンス・シュミットの{母|はは}です。{伊|い}{藤|とう}{先|せん}{生|せい}いらっしゃいますか？',
          meaning: {
            vi: 'Xin chào. Tôi là mẹ của Hans Schmidt ở lớp 2 khối 5, xin hỏi cô Ito có ở đó không ạ?',
            en: "Hello. I'm the mother of Hans Schmidt in fifth grade, Class 2. Is Ms. Ito there?"
          }
        },
        {
          speakerId: 'teacher',
          ja: 'すみません、まだ{来|き}ていないんです。',
          meaning: {
            vi: 'Xin lỗi chị, cô ấy vẫn chưa đến ạ.',
            en: "I'm sorry, she isn't here yet."
          }
        },
        {
          speakerId: 'klara',
          ja: 'では、{伊|い}{藤|とう}{先|せん}{生|せい}に{伝|つた}えていただけませんか？',
          meaning: {
            vi: 'Vậy nhờ cô nhắn lại với cô Ito giúp tôi được không ạ?',
            en: 'Then could you please give Ms. Ito a message?'
          }
        },
        {
          speakerId: 'teacher',
          ja: 'はい。どうなさいましたか？',
          meaning: {
            vi: 'Vâng. Có gì thế ạ?',
            en: "Yes. What's the matter?"
          }
        },
        {
          speakerId: 'klara',
          ja: 'ゆうべハンスが{熱|ねつ}を{出|だ}しまして、けさもまだ{下|さ}がりません。',
          meaning: {
            vi: 'Tối qua Hans bị sốt, đến sáng nay nhiệt độ vẫn chưa hạ.',
            en: "Hans had a fever last night, and it still hasn't gone down this morning."
          }
        },
        {
          speakerId: 'teacher',
          ja: 'それは{大|たい}{変|へん}ですね。',
          meaning: {
            vi: 'Thế thì gay nhỉ.',
            en: "Oh, that's too bad."
          }
        },
        {
          speakerId: 'klara',
          ja: 'きょうは{学|がっ}{校|こう}を{休|やす}ませますので、よろしくお{伝|つた}えください。',
          meaning: {
            vi: 'Vì thế hôm nay tôi cho cháu nghỉ ở nhà, nhờ cô nhắn lại với cô Ito giúp.',
            en: "I'm keeping him home from school today, so please let Ms. Ito know."
          }
        },
        {
          speakerId: 'teacher',
          ja: 'わかりました。お{大|だい}{事|じ}に。',
          meaning: {
            vi: 'Vâng, được rồi ạ. Mong cháu mau khỏi bệnh.',
            en: 'All right. I hope he gets well soon.'
          }
        },
        {
          speakerId: 'klara',
          ja: 'ありがとうございます。{失|しつ}{礼|れい}いたします。',
          meaning: {
            vi: 'Cảm ơn cô. Chào cô.',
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
          ja: '{部|ぶ}{長|ちょう}はもう{帰|かえ}られました。',
          meaning: {
            vi: 'Trưởng phòng đã về rồi. (kính ngữ)',
            en: 'The department manager has already gone home. (respectful)'
          }
        }
      ],
      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}の{奥|おく}{様|さま}もごいっしょにゴルフに',
          answer: '{行|い}かれます',
          after: '。',
          distractors: ['{行|い}けます', '{行|い}かせます', '{行|い}かられます'],
          meaning: {
            vi: 'Phu nhân của trưởng phòng cũng sẽ đi chơi gôn cùng. (kính ngữ)',
            en: "The department manager's wife will go golfing with us too. (respectful)"
          }
        },
        {
          before: '{社|しゃ}{長|ちょう}は{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を',
          answer: '{読|よ}まれます',
          after: '。',
          distractors: ['{読|よ}めます', '{読|よ}ませます', '{読|よ}みられます'],
          meaning: {
            vi: 'Sáng nào giám đốc cũng đọc báo. (kính ngữ)',
            en: 'The company president reads the newspaper every morning. (respectful)'
          }
        },
        {
          before:
            '{部|ぶ}{長|ちょう}は{来|らい}{週|しゅう}、{大|おお}{阪|さか}へ{出|しゅっ}{張|ちょう}',
          answer: 'されます',
          after: '。',
          distractors: ['しられます', 'すられます', 'せられます'],
          meaning: {
            vi: 'Tuần sau trưởng phòng đi công tác ở Osaka. (kính ngữ)',
            en: 'The department manager is going to Osaka on business next week. (respectful)'
          }
        }
      ],
      title: {
        vi: 'Thể bị động làm kính ngữ',
        en: 'Passive form as respectful language'
      },
      explanation: {
        vi: 'Kính ngữ ({敬|けい}{語|ご}) là cách nói tỏ lòng kính trọng. Dùng khi nói với người trên, người không quen hoặc chưa thân, khi nói về người trên, và ở nơi trang trọng.\nBài này học tôn kính ngữ ({尊|そん}{敬|けい}{語|ご}), để kính trọng người làm hành động, nên không dùng cho việc của mình hay của người nhà mình. [Khiêm nhường ngữ](n4-50: お／ご 〜 します (kenjougo I)) ({謙|けん}{譲|じょう}{語|ご}) sẽ học ở bài sau.\nDùng dạng động từ giống hệt thể bị động, rồi chia tiếp như nhóm II: {書|か}かれます, {書|か}かれる, {書|か}かれない, {書|か}かれて.\n[Xem cách chia thể bị động ở đây](/guides/verb-forms#passive).\nKhác với câu bị động, chủ ngữ ở đây chính là người làm: {先|せん}{生|せい}は {書|か}かれます là "thầy viết".',
        en: 'Honorific language ({敬|けい}{語|ご}) shows respect. Use it when you talk to people above you, people you do not know or are not close to, when you talk about people above you, and in formal situations.\nThis lesson covers respectful language ({尊|そん}{敬|けい}{語|ご}), which shows respect for the person who does the action, so never use it for what you or your own family do. [Humble language](n4-50: お／ご 〜 します (kenjougo I)) ({謙|けん}{譲|じょう}{語|ご}) comes later.\nUse a verb form that looks exactly like the passive form and conjugates like a Group 2 verb: {書|か}かれます, {書|か}かれる, {書|か}かれない, {書|か}かれて.\n[See how to make the passive form here](/guides/verb-forms#passive).\nUnlike in a passive sentence, the subject is the person who does the action: {先|せん}{生|せい}は {書|か}かれます is "the teacher writes".'
      },

      examples: [
        {
          ja: '{中|なか}{村|むら}さんは{７時|しちじ}に{来|こ}られます。',
          meaning: {
            vi: 'Chị Nakamura sẽ đến lúc 7 giờ.',
            en: 'Ms. Nakamura will come at 7:00.'
          }
        },
        {
          ja: '{伊|い}{藤|とう}{先|せん}{生|せい}はあした{休|やす}まれます。',
          meaning: {
            vi: 'Ngày mai cô Ito nghỉ ạ.',
            en: 'Ms. Ito will be off tomorrow.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi việc của người khác thì dùng kính ngữ, còn trả lời về mình thì dùng động từ thường.',
          en: 'Use the respectful form to ask what someone else does, and the ordinary verb to answer about yourself.'
        },
        examples: [
          {
            ja: 'この{本|ほん}はもう{読|よ}まれましたか？',
            meaning: {
              vi: 'Chị đã đọc cuốn sách này chưa ạ?',
              en: 'Have you read this book yet?'
            },
            dialogueGroup: 'qa-49-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、もう{読|よ}みました。',
            meaning: {
              vi: 'Rồi, tôi đọc rồi.',
              en: 'Yes, I have.'
            },
            dialogueGroup: 'qa-49-1-1',
            speaker: {
              name: '中村',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'お V-ます-stem になります',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}は{何|なん}{時|じ}にお{戻|もど}りになりますか？',
          meaning: {
            vi: 'Mấy giờ thầy sẽ quay lại ạ? (kính ngữ, trang trọng hơn)',
            en: 'What time will you be back, Professor? (respectful, more formal)'
          }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}はもうお{帰|かえ}り',
          answer: 'に',
          after: 'なりました。',
          distractors: ['が', 'を', 'で'],
          meaning: {
            vi: 'Giám đốc đã về rồi ạ. (kính ngữ)',
            en: 'The company president has already gone home. (respectful)'
          }
        },
        {
          before: '{先|せん}{生|せい}はこの{本|ほん}をお',
          answer: '{読|よ}み',
          after: 'になりましたか？',
          distractors: ['{読|よ}む', '{読|よ}んで', '{読|よ}め'],
          meaning: {
            vi: 'Thầy đã đọc cuốn sách này chưa ạ? (kính ngữ)',
            en: 'Have you read this book, Professor? (respectful)'
          }
        },
        {
          before: '{部|ぶ}{長|ちょう}はもうお{出|で}かけに',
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
        vi: 'Kính trọng hơn V-られます',
        en: 'More respectful than V-られます'
      },
      explanation: {
        vi: 'Dùng khi nói về việc làm của người mình kính trọng (cấp trên, thầy cô, khách). Nghĩa của động từ không đổi. Cách nói này kính trọng hơn V-られます.\nCách ghép: bỏ ます, thêm お ở trước và になります ở sau ({帰|かえ}ります → お{帰|かえ}りになります).\nLưu ý: không dùng mẫu này với động từ chỉ có một chữ kana trước ます (みます, ねます, ...). Động từ nhóm III và động từ có [dạng kính ngữ riêng](n4-49: Special honorific verbs) thì dùng từ riêng: します → なさいます, {来|き}ます, {行|い}きます → いらっしゃいます.',
        en: 'Use it when you talk about what someone you respect (a boss, a teacher, a customer) does. The meaning of the verb does not change. This is more respectful than V-られます.\nHow to make it: drop ます, then add お before and になります after ({帰|かえ}ります → お{帰|かえ}りになります).\nNote: do not use this pattern with verbs that have only one kana before ます (みます, ねます, ...). Group 3 verbs and verbs that have [their own respectful form](n4-49: Special honorific verbs) use that word instead: します → なさいます, {来|き}ます and {行|い}きます → いらっしゃいます.'
      },

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}はもうお{帰|かえ}りになりました。',
          meaning: {
            vi: 'Giám đốc đã về nhà rồi.',
            en: 'The company president has already gone home.'
          }
        },
        {
          ja: 'この{本|ほん}は{先|せん}{生|せい}がお{書|か}きになりました。',
          meaning: {
            vi: 'Cuốn sách này do thầy viết.',
            en: 'My teacher wrote this book.'
          }
        }
      ]
    },
    {
      pattern: 'Special honorific verbs',
      flashcardSentences: [
        {
          ja: '{社|しゃ}{長|ちょう}はいま{会|かい}{議|ぎ}{室|しつ}にいらっしゃいます。',
          meaning: {
            vi: 'Giám đốc hiện đang ở phòng họp. (kính ngữ)',
            en: 'The company president is in the meeting room now. (respectful)'
          }
        },
        {
          ja: '{先|せん}{生|せい}は{何|なん}とおっしゃいましたか？',
          meaning: {
            vi: 'Thầy đã nói gì ạ? (kính ngữ)',
            en: 'What did you say, Professor? (respectful)'
          }
        },
        {
          ja: 'どうぞ{召|め}し{上|あ}がってください。',
          meaning: {
            vi: 'Xin mời dùng bữa. (kính ngữ)',
            en: 'Please go ahead and eat. (respectful)'
          }
        },
        {
          ja: '{社|しゃ}{長|ちょう}は{日|にち}{曜|よう}{日|び}にゴルフをなさいます。',
          meaning: {
            vi: 'Chủ nhật giám đốc chơi gôn. (kính ngữ)',
            en: 'The company president plays golf on Sundays. (respectful)'
          }
        },
        {
          ja: '{先|せん}{生|せい}はもうこの{映|えい}{画|が}をご{覧|らん}になりましたか？',
          meaning: {
            vi: 'Thầy đã xem phim này chưa ạ? (kính ngữ)',
            en: 'Have you seen this movie yet, Professor? (respectful)'
          }
        },
        {
          ja: 'クララさんの{住|じゅう}{所|しょ}をご{存|ぞん}じですか？',
          meaning: {
            vi: 'Anh/Chị có biết địa chỉ của chị Klara không ạ? (kính ngữ)',
            en: "Do you know Klara's address? (respectful)"
          }
        }
      ],
      clozes: [
        {
          before: 'ワット{先|せん}{生|せい}は{研|けん}{究|きゅう}{室|しつ}に',
          answer: 'いらっしゃいます',
          after: '。',
          distractors: ['おります', 'いらっしゃります', 'ございます'],
          meaning: {
            vi: 'Thầy Watt đang ở phòng nghiên cứu. (kính ngữ)',
            en: 'Professor Watt is in his research office. (respectful)'
          }
        },
        {
          before: 'どうぞ',
          answer: '{召|め}し{上|あ}がって',
          after: 'ください。',
          distractors: ['いただいて', 'いらっしゃって', '{差|さ}し{上|あ}げて'],
          meaning: {
            vi: 'Xin mời dùng ạ. (kính ngữ)',
            en: 'Please help yourself. (respectful)'
          }
        },
        {
          before: 'お{名|な}{前|まえ}は{何|なん}と',
          answer: 'おっしゃいますか',
          after: '？',
          distractors: ['お{言|い}いになりますか', 'おっしゃりますか', 'なさいますか'],
          meaning: {
            vi: 'Quý danh của anh/chị là gì ạ? (kính ngữ)',
            en: 'May I ask your name? (respectful)'
          }
        }
      ],
      explanation: {
        vi: 'Một số động từ hay dùng có hẳn một từ riêng để nói về việc làm của người mình kính trọng, thay cho お〜になります. Nghĩa không đổi, mức kính trọng ngang お〜になります.\n- {行|い}きます, {来|き}ます, います: いらっしゃいます\n- V-て います: V-て いらっしゃいます\n- たべます, のみます: {召|め}し{上|あ}がります\n- いいます: おっしゃいます\n- します: なさいます ({出|しゅっ}{張|ちょう}します → {出|しゅっ}{張|ちょう}なさいます)\n- みます: ご{覧|らん}になります\n- しっています: ご{存|ぞん}じです\n- くれます: [くださいます](n4-41: N を いただきます / N を くださいます / N を やります)\nLưu ý:\n- いらっしゃいます, なさいます, くださいます, おっしゃいます là động từ nhóm I (いらっしゃる, なさる, くださる, おっしゃる). Chỉ thể ます là đặc biệt: trước ます là い, không phải り (không nói いらっしゃります). Các thể khác chia như thường: いらっしゃらない, いらっしゃった.\n- Khi nói với khách hay người công ty khác, cấp trên của mình cũng là người phía mình, nên không dùng các từ kính trọng này: {部|ぶ}{長|ちょう}は {会|かい}{議|ぎ}{室|しつ}に おります, không nói いらっしゃいます. おります là [cách nói khiêm nhường](n4-50: Kenjougo II ({参|まい}ります / {申|もう}します / いたします / おります)) của います, sẽ học ở bài sau.',
        en: 'Some common verbs have a word of their own for what someone you respect does, used instead of お〜になります. The meaning does not change, and they are about as respectful as お〜になります.\n- {行|い}きます, {来|き}ます, います: いらっしゃいます\n- V-て います: V-て いらっしゃいます\n- たべます, のみます: {召|め}し{上|あ}がります\n- いいます: おっしゃいます\n- します: なさいます ({出|しゅっ}{張|ちょう}します → {出|しゅっ}{張|ちょう}なさいます)\n- みます: ご{覧|らん}になります\n- しっています: ご{存|ぞん}じです\n- くれます: [くださいます](n4-41: N を いただきます / N を くださいます / N を やります)\nNote:\n- いらっしゃいます, なさいます, くださいます and おっしゃいます are Group 1 verbs (いらっしゃる, なさる, くださる, おっしゃる). Only the ます form is special: it has い before ます, not り (do not say いらっしゃります). The other forms are regular: いらっしゃらない, いらっしゃった.\n- When you talk to a customer or someone from another company, your own boss is on your side too, so do not use these respectful words for them: {部|ぶ}{長|ちょう}は {会|かい}{議|ぎ}{室|しつ}に おります, not いらっしゃいます. おります is the [humble form](n4-50: Kenjougo II ({参|まい}ります / {申|もう}します / いたします / おります)) of います, which comes later.'
      },

      examples: [
        {
          ja: 'ワット{先|せん}{生|せい}は{研|けん}{究|きゅう}{室|しつ}にいらっしゃいます。',
          meaning: {
            vi: 'Thầy Watt ở phòng nghiên cứu.',
            en: 'Professor Watt is in his research office.'
          }
        },
        {
          ja: 'どうぞ{召|め}し{上|あ}がってください。',
          meaning: {
            vi: 'Xin mời anh/chị dùng.',
            en: 'Please help yourself.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}はアメリカへ{出|しゅっ}{張|ちょう}なさいます。',
          meaning: {
            vi: 'Trưởng phòng sẽ đi công tác ở Mỹ.',
            en: 'The department manager will go to the U.S. on business.'
          }
        },
        {
          ja: '{社|しゃ}{長|ちょう}はもうそのニュースをご{存|ぞん}じです。',
          meaning: {
            vi: 'Giám đốc đã biết tin đó rồi ạ.',
            en: 'The company president already knows that news.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Khi trả lời về mình thì dùng động từ thường (いいます, みます, ...), không dùng tôn kính ngữ.',
          en: 'When you answer about yourself, use the ordinary verb (いいます, みます, ...), not the respectful one.'
        },
        examples: [
          {
            ja: 'お{名|な}{前|まえ}は{何|なん}とおっしゃいますか？',
            meaning: {
              vi: 'Anh tên là gì ạ?',
              en: 'May I ask your name?'
            },
            dialogueGroup: 'qa-49-3-1',
            speaker: {
              name: '受付',
              gender: 'female'
            }
          },
          {
            ja: 'ワットといいます。',
            meaning: {
              vi: 'Tôi tên là Watt.',
              en: 'My name is Watt.'
            },
            dialogueGroup: 'qa-49-3-1',
            speaker: {
              name: 'ワット',
              gender: 'male'
            }
          },
          {
            ja: 'よく{映|えい}{画|が}をご{覧|らん}になりますか？',
            meaning: {
              vi: 'Anh có hay xem phim không ạ?',
              en: 'Do you often watch movies?'
            },
            dialogueGroup: 'qa-49-3-2',
            speaker: {
              name: '渡辺',
              gender: 'female'
            }
          },
          {
            ja: 'そうですね。たまに{妻|つま}と{見|み}に{行|い}きます。',
            meaning: {
              vi: 'À, thi thoảng tôi đi xem với vợ.',
              en: 'Well, once in a while I go to see one with my wife.'
            },
            dialogueGroup: 'qa-49-3-2',
            speaker: {
              name: 'シュミット',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'お／ご 〜 ください',
      flashcardSentences: [
        {
          ja: 'どうぞお{掛|か}けください。',
          meaning: {
            vi: 'Xin mời ngồi. (kính ngữ)',
            en: 'Please have a seat. (respectful)'
          }
        }
      ],
      clozes: [
        {
          before: 'こちらで{少|しょう}{々|しょう}お',
          answer: '{待|ま}ち',
          after: 'ください。',
          distractors: ['{待|ま}って', '{待|ま}つ', '{待|ま}た'],
          meaning: {
            vi: 'Xin quý khách vui lòng đợi ở đây một chút.',
            en: 'Please wait here for a moment.'
          }
        },
        {
          before: '{忘|わす}れ{物|もの}に',
          answer: 'ご{注|ちゅう}{意|い}',
          after: 'ください。',
          distractors: ['お{注|ちゅう}{意|い}', 'ご{注|ちゅう}{意|い}し', '{注|ちゅう}{意|い}し'],
          meaning: {
            vi: 'Xin quý khách chú ý đừng để quên đồ.',
            en: 'Please be careful not to leave anything behind.'
          }
        },
        {
          before: 'またいつでも',
          answer: 'いらっしゃって',
          after: 'ください。',
          distractors: ['いらっしゃり', 'おいらっしゃり', 'いらっしゃる'],
          meaning: {
            vi: 'Mời anh/chị lại đến bất cứ lúc nào ạ. (kính ngữ)',
            en: 'Please come again anytime. (respectful)'
          }
        }
      ],
      title: {
        vi: 'Mời, hướng dẫn lịch sự',
        en: 'Polite invitations and instructions'
      },
      explanation: {
        vi: 'Dùng để mời, hướng dẫn hoặc nhờ, kính trọng hơn [〜てください](n5-14: V-て ください):\n- Nhóm I, II: お + động từ bỏ ます + ください ({待|ま}ちます → お{待|ま}ちください).\n- Nhóm III (N + します): ご + N + ください ({注|ちゅう}{意|い}します → ご{注|ちゅう}{意|い}ください). Riêng {電|でん}{話|わ}します dùng お: お{電|でん}{話|わ}ください.\nĐộng từ chỉ có một chữ kana trước ます (みます, ねます, ...) không dùng mẫu này.\nĐộng từ có dạng kính ngữ riêng thì lấy thể て của dạng đó + ください: {召|め}し{上|あ}がってください, いらっしゃってください. Riêng ご{覧|らん}になってください hay nói gọn là ご{覧|らん}ください.',
        en: 'Use it to invite someone to do something, to give instructions or to make a request. It is more respectful than [〜てください](n5-14: V-て ください):\n- Groups 1 and 2: お + the verb without ます + ください ({待|ま}ちます → お{待|ま}ちください).\n- Group 3 (N + します): ご + N + ください ({注|ちゅう}{意|い}します → ご{注|ちゅう}{意|い}ください). {電|でん}{話|わ}します takes お: お{電|でん}{話|わ}ください.\nVerbs with only one kana before ます (みます, ねます, ...) do not take this pattern.\nVerbs with their own respectful form use the て form of that respectful verb + ください: {召|め}し{上|あ}がってください, いらっしゃってください. ご{覧|らん}になってください is often shortened to ご{覧|らん}ください.'
      },

      examples: [
        {
          ja: 'こちらで{少|しょう}{々|しょう}お{待|ま}ちください。',
          meaning: {
            vi: 'Xin vui lòng đợi ở đây một chút.',
            en: 'Please wait here for a moment.'
          }
        },
        {
          ja: '{忘|わす}れ{物|もの}にご{注|ちゅう}{意|い}ください。',
          meaning: {
            vi: 'Xin chú ý không để quên đồ.',
            en: 'Please be careful not to leave anything behind.'
          }
        },
        {
          ja: 'どうぞお{入|はい}りください。',
          meaning: {
            vi: 'Xin mời vào.',
            en: 'Please come in.'
          }
        },
        {
          ja: 'またいらっしゃってください。',
          meaning: {
            vi: 'Lần sau mời anh/chị lại đến ạ.',
            en: 'Please come again.'
          }
        }
      ]
    },
    {
      pattern: 'お／ご ＋ N / Adj',
      flashcardSentences: [
        {
          ja: 'お{子|こ}さんはお{元|げん}{気|き}ですか？',
          meaning: {
            vi: 'Các cháu nhà anh/chị có khỏe không ạ?',
            en: 'Are your children well?'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご{両|りょう}{親|しん}',
          after: 'はお{元|げん}{気|き}ですか？',
          distractors: [
            'お{両|りょう}{親|しん}',
            'ご{両|りょう}{親|しん}さん',
            '{両|りょう}{親|しん}さん'
          ],
          meaning: {
            vi: 'Bố mẹ anh/chị có khỏe không ạ?',
            en: 'Are your parents well?'
          }
        },
        {
          before: '{私|わたし}の',
          answer: '{家|か}{族|ぞく}',
          after: 'は{４人|よにん}です。',
          distractors: ['ご{家|か}{族|ぞく}', 'お{家|か}{族|ぞく}', 'ご{家|か}{族|ぞく}さん'],
          meaning: {
            vi: 'Gia đình tôi có 4 người.',
            en: 'There are four people in my family.'
          }
        },
        {
          before: '{先|せん}{生|せい}、いま',
          answer: 'お{忙|いそが}しい',
          after: 'ですか？',
          distractors: ['ご{忙|いそが}しい', 'お{忙|いそが}しいな', 'お{忙|いそが}しく'],
          meaning: {
            vi: 'Thầy ơi, bây giờ thầy có bận không ạ? (kính ngữ)',
            en: 'Are you busy now, Professor? (respectful)'
          }
        }
      ],
      title: {
        vi: 'Tiền tố kính ngữ お／ご',
        en: 'Respectful prefixes お／ご'
      },
      explanation: {
        vi: 'Thêm お hoặc ご trước từ chỉ tên, người thân, công việc, đồ vật hay tình trạng của người mình kính trọng. Nghĩa của từ không đổi.\nお thường đi với từ thuần Nhật, ご thường đi với từ gốc Hán. Nhưng có ngoại lệ (お{元|げん}{気|き}, お{電|でん}{話|わ}, ...), nên hãy học theo từng từ:\n- Danh từ: お{国|くに}, お{名|な}{前|まえ}, お{仕|し}{事|ごと}, お{約|やく}{束|そく}, ご{家|か}{族|ぞく}, ご{意|い}{見|けん}, ご{旅|りょ}{行|こう}.\n- Tính từ な: お{上手|じょうず}, お{暇|ひま}, ご{熱|ねっ}{心|しん}, ご{親|しん}{切|せつ}.\n- Tính từ い: お{忙|いそが}しい, お{若|わか}い.\n- Phó từ: ご{自|じ}{由|ゆう}に.\nLưu ý: khi dùng kính ngữ, các từ khác trong câu cũng thường đổi theo, chứ không riêng động từ, như {奥|おく}さん → {奥|おく}{様|さま}, いっしょに → ごいっしょに.',
        en: 'Add お or ご before words for the name, family, work, things or state of someone you respect. The meaning of the word does not change.\nお usually goes with native Japanese words and ご with words of Chinese origin. There are exceptions (お{元|げん}{気|き}, お{電|でん}{話|わ}, ...), so learn them word by word:\n- Nouns: お{国|くに}, お{名|な}{前|まえ}, お{仕|し}{事|ごと}, お{約|やく}{束|そく}, ご{家|か}{族|ぞく}, ご{意|い}{見|けん}, ご{旅|りょ}{行|こう}.\n- な-adjectives: お{上手|じょうず}, お{暇|ひま}, ご{熱|ねっ}{心|しん}, ご{親|しん}{切|せつ}.\n- い-adjectives: お{忙|いそが}しい, お{若|わか}い.\n- Adverbs: ご{自|じ}{由|ゆう}に.\nNote: in respectful speech, other words in the sentence usually change too, not only the verb, such as {奥|おく}さん → {奥|おく}{様|さま}, いっしょに → ごいっしょに.'
      },

      examples: [
        {
          ja: 'お{名|な}{前|まえ}とご{住|じゅう}{所|しょ}を{書|か}いてください。',
          meaning: {
            vi: 'Xin vui lòng ghi họ tên và địa chỉ.',
            en: 'Please write your name and address.'
          }
        },
        {
          ja: '{部|ぶ}{長|ちょう}の{奥|おく}{様|さま}もごいっしょにゴルフに{行|い}かれます。',
          meaning: {
            vi: 'Vợ trưởng phòng cũng đi chơi gôn cùng.',
            en: "The department manager's wife will go golfing with us too."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Khi trả lời về mình hoặc người nhà mình thì bỏ お, ご.',
          en: 'Drop お and ご when you answer about yourself or your own family.'
        },
        examples: [
          {
            ja: 'ご{両|りょう}{親|しん}はお{元|げん}{気|き}ですか？',
            meaning: {
              vi: 'Bố mẹ anh có khỏe không?',
              en: 'Are your parents well?'
            },
            dialogueGroup: 'qa-49-5-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はい、{元|げん}{気|き}です。ありがとうございます。',
            meaning: {
              vi: 'Vâng, bố mẹ tôi khỏe. Cảm ơn chị.',
              en: 'Yes, they are. Thank you.'
            },
            dialogueGroup: 'qa-49-5-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'いらっしゃる (plain form)',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}は{何|なん}とおっしゃった？',
          meaning: {
            vi: 'Thầy đã nói gì thế? (kính ngữ, nói thân mật)',
            en: 'What did the teacher say? (respectful, casual)'
          }
        }
      ],
      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}はあした{何|なん}{時|じ}に',
          answer: 'いらっしゃる',
          after: '？',
          distractors: ['いらっしゃった', 'いらっしゃって', 'いらっしゃり'],
          meaning: {
            vi: 'Ngày mai mấy giờ trưởng phòng đến? (kính ngữ, nói thân mật)',
            en: 'What time is the department manager coming tomorrow? (respectful, casual)'
          }
        },
        {
          before: '{社|しゃ}{長|ちょう}はさっきお{出|で}かけに',
          answer: 'なった',
          after: 'よ。',
          distractors: ['なる', 'なって', 'なり'],
          meaning: {
            vi: 'Lúc nãy giám đốc ra ngoài rồi đấy. (kính ngữ, nói thân mật)',
            en: 'The company president went out a little while ago. (respectful, casual)'
          }
        },
        {
          before: '{先|せん}{生|せい}はいま、{研|けん}{究|きゅう}{室|しつ}に',
          answer: 'いらっしゃらない',
          after: 'よ。',
          distractors: ['いらっしゃりない', 'いらっしゃいない', 'いらっしゃない'],
          meaning: {
            vi: 'Bây giờ thầy không có ở phòng nghiên cứu đâu. (kính ngữ, nói thân mật)',
            en: "The professor isn't in his research office right now. (respectful, casual)"
          }
        }
      ],
      title: {
        vi: 'Kính ngữ ở thể thường',
        en: 'Respectful verbs in the plain form'
      },
      explanation: {
        vi: 'Khi nói với bạn bè hay đồng nghiệp thân về người trên, mình vẫn kính trọng người đó nhưng không cần lịch sự với người nghe. Khi đó dùng kính ngữ ở thể thường:\n- いらっしゃいます → いらっしゃる\n- {帰|かえ}られました → {帰|かえ}られた\n- お{帰|かえ}りになりました → お{帰|かえ}りになった',
        en: 'When you talk to a friend or a close coworker about someone above you, you still show respect for that person but do not need to be polite to the listener. Then use the respectful verb in the plain form:\n- いらっしゃいます → いらっしゃる\n- {帰|かえ}られました → {帰|かえ}られた\n- お{帰|かえ}りになりました → お{帰|かえ}りになった'
      },
      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}はもうお{帰|かえ}りになったよ。',
          meaning: {
            vi: 'Giám đốc về rồi đấy.',
            en: 'The company president has already gone home.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{部|ぶ}{長|ちょう}は{何|なん}{時|じ}にいらっしゃる？',
            meaning: {
              vi: 'Mấy giờ trưởng phòng đến?',
              en: 'What time is the department manager coming?'
            },
            dialogueGroup: 'qa-49-6-1',
            speaker: {
              name: '渡辺',
              gender: 'female'
            }
          },
          {
            ja: '{３|さん}{時|じ}ごろいらっしゃるよ。',
            meaning: {
              vi: 'Khoảng 3 giờ đấy.',
              en: 'Around three.'
            },
            dialogueGroup: 'qa-49-6-1',
            speaker: {
              name: '林',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-まして、〜',
      flashcardSentences: [
        {
          ja: '{電|でん}{車|しゃ}が{遅|おく}れまして、{会|かい}{議|ぎ}に{間|ま}に{合|あ}いませんでした。',
          meaning: {
            vi: 'Tàu bị trễ nên tôi không kịp cuộc họp ạ. (rất lịch sự)',
            en: "The train was late, so I couldn't make it to the meeting on time. (very polite)"
          }
        }
      ],
      clozes: [
        {
          before: '{用|よう}{事|じ}があり',
          answer: 'まして',
          after: '、あしたの{会|かい}{議|ぎ}に{出|しゅっ}{席|せき}できません。',
          distractors: ['ます', 'ました', 'ません'],
          meaning: {
            vi: 'Tôi có việc bận nên không dự được cuộc họp ngày mai ạ. (rất lịch sự)',
            en: "I have something to do, so I can't attend tomorrow's meeting. (very polite)"
          }
        },
        {
          before: 'もう{少|すこ}し',
          answer: '{待|ま}って',
          after: 'ください。',
          distractors: ['{待|ま}ちまして', '{待|ま}ちます', '{待|ま}ちました'],
          meaning: {
            vi: 'Xin đợi thêm một chút ạ.',
            en: 'Please wait a little longer.'
          }
        },
        {
          before: '{道|みち}が{込|こ}んで',
          answer: 'いまして',
          after: '、{遅|おく}れました。',
          distractors: ['います', 'いました', 'いません'],
          meaning: {
            vi: 'Đường đông nên tôi đến muộn ạ. (rất lịch sự)',
            en: 'The roads were crowded, so I was late. (very polite)'
          }
        }
      ],
      title: {
        vi: 'V-て lịch sự hơn',
        en: 'A more polite V-て'
      },
      explanation: {
        vi: 'Muốn nói lịch sự hơn thì đổi V-て ở giữa câu thành V-まして: bỏ ます rồi thêm まして ({出|だ}します → {出|だ}しまして, {込|こ}んでいます → {込|こ}んでいまして).\nNghĩa vẫn như V-て, hay gặp nhất khi [nêu nguyên nhân](n4-39: V-て / V-なくて / い-adj くて / な-adj で / N で) để giải thích hoặc xin lỗi.\nChỉ đổi て dùng để nối câu. て nằm trong mẫu khác (như 〜て ください) thì giữ nguyên, không đổi thành まして:\nSai: {待|ま}ちましてください\nĐúng: {待|ま}ってください',
        en: 'To be more polite, change V-て in the middle of a sentence to V-まして: drop ます and add まして ({出|だ}します → {出|だ}しまして, {込|こ}んでいます → {込|こ}んでいまして).\nThe meaning is the same as V-て. It is most common when you [give a cause](n4-39: V-て / V-なくて / い-adj くて / な-adj で / N で) to explain something or apologize.\nOnly a て that joins two clauses changes. A て that is part of another pattern (such as 〜て ください) stays as it is and does not become まして:\nWrong: {待|ま}ちましてください\nRight: {待|ま}ってください'
      },
      examples: [
        {
          ja: 'ハンスがゆうべ{熱|ねつ}を{出|だ}しまして、けさもまだ{下|さ}がらないんです。',
          meaning: {
            vi: 'Tối qua Hans bị sốt, đến sáng nay vẫn chưa hạ sốt ạ.',
            en: "Hans came down with a fever last night, and it still hasn't gone down this morning."
          }
        },
        {
          ja: '{道|みち}が{込|こ}んでいまして、{遅|おく}れました。',
          meaning: {
            vi: 'Đường đông nên tôi đến muộn ạ.',
            en: 'The roads were crowded, so I was late.'
          }
        }
      ]
    },
    {
      pattern: 'V-ますので、〜',
      flashcardSentences: [
        {
          ja: 'きょうは{母|はは}が{来|き}ますので、{早|はや}く{帰|かえ}ってもいいですか？',
          meaning: {
            vi: 'Hôm nay mẹ tôi đến nên tôi về sớm có được không ạ? (rất lịch sự)',
            en: 'My mother is coming today, so may I go home early? (very polite)'
          }
        }
      ],
      clozes: [
        {
          before: '{会|かい}{議|ぎ}は{３|さん}{時|じ}に{始|はじ}まります',
          answer: 'ので',
          after: '、{会|かい}{議|ぎ}{室|しつ}にお{入|はい}りください。',
          distractors: ['のに', 'なので', 'ように'],
          meaning: {
            vi: 'Cuộc họp bắt đầu lúc 3 giờ nên xin mời anh/chị vào phòng họp ạ.',
            en: 'The meeting starts at three, so please go into the meeting room.'
          }
        },
        {
          before: 'すぐ',
          answer: '{戻|もど}ります',
          after: 'ので、こちらで{少|しょう}{々|しょう}お{待|ま}ちください。',
          distractors: ['{戻|もど}りましょう', '{戻|もど}り', '{戻|もど}って'],
          meaning: {
            vi: 'Tôi sẽ quay lại ngay nên xin anh/chị đợi ở đây một chút ạ.',
            en: "I'll be right back, so please wait here for a moment."
          }
        },
        {
          before: 'きょうは{日|にち}{曜|よう}{日|び}',
          answer: 'です',
          after: 'ので、{銀|ぎん}{行|こう}は{休|やす}みです。',
          distractors: ['だ', 'の', 'に'],
          meaning: {
            vi: 'Hôm nay là chủ nhật nên ngân hàng nghỉ ạ.',
            en: 'Today is Sunday, so the banks are closed.'
          }
        }
      ],
      title: {
        vi: 'ので lịch sự hơn',
        en: 'A more polite ので'
      },
      explanation: {
        vi: 'Trước [ので](n4-39: Plain form ＋ ので), ta hay dùng thể thường. Muốn nói lịch sự hơn thì giữ ます, です:\n- {休|やす}ませるので → {休|やす}ませますので\n- {休|やす}みなので → {休|やす}みですので\nHay gặp khi nhờ việc, xin phép hoặc thông báo cho khách.',
        en: 'Before [ので](n4-39: Plain form ＋ ので), you usually use the plain form. To be more polite, keep ます or です:\n- {休|やす}ませるので → {休|やす}ませますので\n- {休|やす}みなので → {休|やす}みですので\nIt is common when you ask a favor, ask permission or make announcements to customers.'
      },
      examples: [
        {
          ja: 'きょうは{学|がっ}{校|こう}を{休|やす}ませますので、{先|せん}{生|せい}によろしくお{伝|つた}えください。',
          meaning: {
            vi: 'Hôm nay tôi cho cháu nghỉ học, nhờ anh/chị nhắn lại với cô giáo giúp ạ.',
            en: "I'm keeping my child home from school today, so please let the teacher know."
          }
        },
        {
          ja: '{会|かい}{場|じょう}は{９時|くじ}に{開|あ}きますので、こちらでお{待|ま}ちください。',
          meaning: {
            vi: 'Hội trường mở cửa lúc 9 giờ, xin quý khách đợi ở đây ạ.',
            en: 'The hall opens at nine, so please wait here.'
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
            vi: 'Mọi người đi chùa hay đền thờ. Bưu thiếp chúc mừng năm mới đến vào mùng 1.',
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

          ja: 'こどもの{日|ひ}',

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

          ja: '{七夕|たなばた}',

          meaning: {
            vi: 'Lễ Thất tịch (Tanabata)',
            en: 'Tanabata (Star Festival)'
          },
          note: {
            vi: 'Theo truyền thuyết Ngưu Lang - Chức Nữ gặp nhau một năm một lần.',
            en: 'Based on the legend of two stars in love who can meet only once a year.'
          }
        },
        {
          number: '８{月|がつ}１３{日|にち}〜１５{日|にち}',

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

          ja: 'お{月|つき}{見|み}',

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
          word: '{山|やま}{中|なか}{伸|しん}{弥|や}',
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
