import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 48 (causative, を/に causee, V-させて いただけませんか). */
export const n4Lesson48: Lesson<Bilingual> = {
  id: 'lesson-48',
  number: 48,
  title: {
    vi: 'Cho phép tôi nghỉ một hôm nhé?',
    en: 'Could you let me take a day off?'
  },
  focus: {
    vi: 'Sai khiến hoặc cho phép với V-させる, đánh dấu đối tượng bị sai khiến bằng を hoặc に, và xin phép với V-させて いただけませんか.',
    en: 'Make or let someone do something with V-させる, mark that person with を or に, and ask for permission with V-させて いただけませんか.'
  },
  vocab: [
    {
      word: '{降|お}ろします／{下|お}ろします',
      reading: 'おろします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hạ xuống, dỡ xuống',
        en: 'to take down, to unload'
      }
    },
    {
      word: '{届|とど}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đưa đến, chuyển đến',
        en: 'to deliver, to take (something to a place)'
      }
    },
    {
      word: '{録|ろく}{音|おん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ghi âm',
        en: 'to record (audio)'
      }
    },
    {
      word: '{塾|じゅく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lò luyện thi, nơi học thêm',
        en: 'cram school, place for extra lessons'
      }
    },
    {
      word: '{生|せい}{徒|と}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'học sinh (cấp 2, cấp 3, lớp học thêm, ...)',
        en: 'student, pupil (junior high, high school, private lessons, ...)'
      }
    },
    {
      word: 'ファイル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'file - bìa đựng tài liệu, kẹp tài liệu',
        en: 'file, folder (for documents)'
      }
    },
    {
      word: '～{間|かん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'trong ~ (khoảng thời gian, ３日間: trong 3 ngày)',
        en: 'for ~ (a length of time, ３日間: for 3 days)'
      }
    },
    {
      word: '{営|えい}{業|ぎょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'kinh doanh',
        en: 'business, sales'
      }
    },
    {
      word: 'それまでに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trước lúc đó',
        en: 'by then'
      }
    },
    {
      word: '{楽|たの}しみます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tận hưởng',
        en: 'to enjoy'
      }
    },
    {
      word: '{親|おや}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bố mẹ, bố hoặc mẹ (nói chung)',
        en: 'parent, parents (in general)'
      }
    },
    {
      word: '{小|しょう}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'học sinh tiểu học',
        en: 'elementary school student'
      }
    },
    {
      word: '～パーセント',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ phần trăm',
        en: '~ percent'
      }
    },
    {
      word: 'その{次|つぎ}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'cái kế tiếp sau đó (trong một thứ tự)',
        en: 'the one after that (in an order)'
      }
    },
    {
      word: '{習|しゅう}{字|じ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'học viết chữ bằng bút lông',
        en: 'calligraphy (learning to write with a brush)'
      }
    },
    {
      word: '{普|ふ}{通|つう}の',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'thông thường, bình thường',
        en: 'ordinary, usual'
      }
    }
  ],
  phrases: [
    {
      word: 'お{忙|いそが}しいですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị có bận không ạ? (hỏi người trên)',
        en: 'Are you busy? (polite, to someone above you)'
      }
    },
    {
      word: 'かまいません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Không sao.',
        en: "That's fine. I don't mind."
      }
    },
    {
      word: 'いいことですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Điều đó hay quá nhỉ!',
        en: "That's a good thing, isn't it!"
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson48-vacation',
      title: {
        vi: 'Xin phép nghỉ phép',
        en: 'Asking for time off'
      },
      summary: {
        vi: 'Anh Miller gặp trưởng phòng Nakamura để xin nghỉ dài ngày vào tháng sau.',
        en: 'Mr. Miller asks Ms. Nakamura, his department manager, for a long vacation next month.'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'nakamura',
          name: '中村',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{部|ぶ}{長|ちょう}、{今|いま}お{忙|いそが}しいですか？',
          meaning: {
            vi: 'Trưởng phòng, bây giờ chị có bận không ạ?',
            en: 'Ms. Nakamura, are you busy right now?'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'いいえ、どうぞ。',
          meaning: {
            vi: 'Không. Mời cậu.',
            en: 'No. Go ahead.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{実|じつ}はお{願|ねが}いがあって……',
          meaning: {
            vi: 'Thực ra tôi có chuyện muốn xin phép...',
            en: 'Actually, I have a favor to ask...'
          }
        },
        {
          speakerId: 'nakamura',
          ja: '{何|なん}ですか？',
          meaning: {
            vi: 'Chuyện gì thế?',
            en: 'What is it?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{来|らい}{月|げつ}の{７日|なのか}から、{１０日|とおか}{間|かん}{休|やす}ませていただけませんか？',
          meaning: {
            vi: 'Từ ngày mồng 7 tháng sau, cho tôi xin phép nghỉ 10 ngày có được không ạ?',
            en: 'Could you let me take 10 days off, starting on the 7th of next month?'
          }
        },
        {
          speakerId: 'nakamura',
          ja: '{１０日|とおか}{間|かん}ですか。',
          meaning: {
            vi: '10 ngày cơ à.',
            en: '10 days?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。アメリカで{友|とも}{達|だち}の{結|けっ}{婚|こん}{式|しき}があるんです。',
          meaning: {
            vi: 'Vâng. Bạn tôi tổ chức đám cưới ở Mỹ ạ.',
            en: "Yes. I have a friend's wedding in the US."
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'そうですか。{来|らい}{月|げつ}の{２０日|はつか}に{営|えい}{業|ぎょう}の{会|かい}{議|ぎ}があります。それまでに{帰|かえ}って{来|こ}られますか？',
          meaning: {
            vi: 'Vậy à. Tháng sau ngày 20 có cuộc họp về kinh doanh, cậu có thể trở lại trước thời điểm đó được chứ?',
            en: "I see. There's a sales meeting on the 20th of next month. Can you be back by then?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{大|だい}{丈|じょう}{夫|ぶ}です。',
          meaning: {
            vi: 'Vâng ạ.',
            en: "Yes, that's no problem."
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'それならかまいません。{楽|たの}しい{旅|りょ}{行|こう}を。',
          meaning: {
            vi: 'Thế thì không có vấn đề gì. Chúc cậu có một chuyến đi vui vẻ.',
            en: "In that case, it's fine. Have a nice trip."
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。',
          meaning: {
            vi: 'Cảm ơn trưởng phòng.',
            en: 'Thank you very much.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-させる',
      flashcardSentences: [
        {
          ja: '{母|はは}は{弟|おとうと}に{野|や}{菜|さい}を{食|た}べさせました。',
          meaning: {
            vi: 'Mẹ bắt em trai tôi ăn rau.',
            en: 'My mother made my younger brother eat vegetables.'
          }
        }
      ],
      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}はミラーさんをアメリカへ{出|しゅっ}{張|ちょう}',
          answer: 'させます',
          after: '。',
          distractors: ['されます', 'しせます', 'します'],
          meaning: {
            vi: 'Trưởng phòng cho anh Miller đi công tác ở Mỹ.',
            en: 'The department manager is sending Mr. Miller on a business trip to the US.'
          }
        },
        {
          before: '{私|わたし}は{娘|むすめ}を{自|じ}{由|ゆう}に',
          answer: '{遊|あそ}ばせました',
          after: '。',
          distractors: ['{遊|あそ}びせました', '{遊|あそ}ばれました', '{遊|あそ}ばさせました'],
          meaning: {
            vi: 'Tôi để con gái chơi thoải mái.',
            en: 'I let my daughter play freely.'
          }
        },
        {
          before: '{母|はは}は{弟|おとうと}に{野|や}{菜|さい}を',
          answer: '{食|た}べさせました',
          after: '。',
          distractors: ['{食|た}べせました', '{食|た}べらせました', '{食|た}べされました'],
          meaning: {
            vi: 'Mẹ bắt em trai tôi ăn rau.',
            en: 'My mother made my younger brother eat vegetables.'
          }
        }
      ],
      title: {
        vi: 'Thể sai khiến (V-させる)',
        en: 'Causative form (V-させる)'
      },
      explanation: {
        vi: 'Dùng khi người trên bắt hoặc cho phép người dưới làm gì: bố mẹ với con, anh chị với em, cấp trên với cấp dưới, ... Phải dựa vào ngữ cảnh để biết là bắt hay cho phép.\n- Nhóm I: đổi âm trước ます từ hàng い sang hàng あ rồi thêm せます (かきます → かかせます). Riêng い thì đổi thành わ (かいます → かわせます).\n- Nhóm II: bỏ ます, thêm させます (たべます → たべさせます).\n- Nhóm III: します → させます, {来|き}ます → {来|こ}させます (đọc là こさせます).\nSau khi đổi, động từ chia tiếp như nhóm II: かかせます → かかせる, かかせない, かかせて.\nKhông dùng thể này để kể việc người khác giúp mình. Người trên giúp thì dùng V-て いただきます (bài 41): {部|ぶ}{長|ちょう}に {説|せつ}{明|めい}して いただきました (Tôi được trưởng phòng giải thích cho). Bạn bè hoặc người dưới giúp thì dùng V-て もらいます (bài 24).\nĐừng nhầm với thể bị động (bài 37): {食|た}べられます là bị ăn, còn {食|た}べさせます là bắt ăn hoặc cho ăn.',
        en: 'Used when someone makes or lets a person below them do something: parents with children, older with younger brothers and sisters, a boss with staff. The context tells you whether it means make or let.\n- Group 1: change the sound before ます from the い row to the あ row, then add せます (かきます → かかせます). The sound い itself becomes わ (かいます → かわせます).\n- Group 2: drop ます and add させます (たべます → たべさせます).\n- Group 3: します → させます, {来|き}ます → {来|こ}させます (read こさせます).\nThe new verb then conjugates like a Group 2 verb: かかせます → かかせる, かかせない, かかせて.\nDo not use this form to say that someone helped you. When someone above you helps, use V-て いただきます (Lesson 41): {部|ぶ}{長|ちょう}に {説|せつ}{明|めい}して いただきました (The department manager explained it to me). When a friend or someone below you helps, use V-て もらいます (Lesson 24).\nDo not mix it up with the passive form (Lesson 37): {食|た}べられます means to be eaten, while {食|た}べさせます means to make or let someone eat.'
      },

      examples: [
        {
          ja: '{部|ぶ}{長|ちょう}はミラーさんをアメリカへ{出|しゅっ}{張|ちょう}させます。',
          meaning: {
            vi: 'Trưởng phòng phân công anh Miller đi công tác ở Mỹ.',
            en: 'The department manager is having Mr. Miller go on a business trip to the US.'
          }
        },
        {
          ja: '{私|わたし}は{娘|むすめ}を{自|じ}{由|ゆう}に{遊|あそ}ばせました。',
          meaning: {
            vi: 'Tôi đã để con gái chơi tự do.',
            en: 'I let my daughter play freely.'
          }
        }
      ]
    },
    {
      pattern: 'N を / N に (causee)',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}は{学|がく}{生|せい}を{立|た}たせました。',
          meaning: {
            vi: 'Thầy giáo bắt học sinh đứng dậy.',
            en: 'The teacher made the students stand up.'
          }
        }
      ],
      clozes: [
        {
          before: '{娘|むすめ}',
          answer: 'に',
          after: '{朝|あさ}ごはんの{準|じゅん}{備|び}を{手|て}{伝|つだ}わせます。',
          distractors: ['を', 'へ', 'で'],
          meaning: {
            vi: 'Tôi cho con gái phụ chuẩn bị bữa sáng.',
            en: 'I have my daughter help make breakfast.'
          }
        },
        {
          before: '{部|ぶ}{長|ちょう}はミラーさん',
          answer: 'を',
          after: '{大|おお}{阪|さか}へ{出|しゅっ}{張|ちょう}させました。',
          distractors: ['が', 'で', 'へ'],
          meaning: {
            vi: 'Trưởng phòng cho anh Miller đi công tác ở Osaka.',
            en: 'The department manager sent Mr. Miller on a business trip to Osaka.'
          }
        },
        {
          before: '{私|わたし}は',
          answer: '{子|こ}どもに',
          after: '{道|みち}の{右|みぎ}{側|がわ}を{歩|ある}かせます。',
          distractors: ['{子|こ}どもを', '{子|こ}どもが', '{子|こ}どもで'],
          meaning: {
            vi: 'Tôi bắt con đi bộ ở bên phải đường.',
            en: 'I make my child walk on the right side of the road.'
          }
        }
      ],
      title: {
        vi: 'Trợ từ đối tượng bị sai khiến (を / に)',
        en: 'Particles for the person who is made or allowed to act (を / に)'
      },
      explanation: {
        vi: 'Người bị bắt hoặc được cho phép làm đi với を hay に, tùy động từ:\n- Nội động từ: người + を.\n- Ngoại động từ: người + に, tân ngữ + を.\n- Nội động từ có nơi đi qua + を ({道|みち}を {歩|ある}きます): người + に, để câu không có hai を.',
        en: 'The person who is made or allowed to act takes を or に, depending on the verb:\n- Intransitive verb: person + を.\n- Transitive verb: person + に, object + を.\n- Intransitive verb with a place passed through + を ({道|みち}を {歩|ある}きます): person + に, so that the sentence does not have two を.'
      },
      examples: [
        {
          ja: '{朝|あさ}は{忙|いそが}しいので、{娘|むすめ}に{朝|あさ}ごはんの{準|じゅん}{備|び}を{手|て}{伝|つだ}わせます。',
          meaning: {
            vi: 'Buổi sáng bận nên tôi sai con gái giúp chuẩn bị bữa sáng.',
            en: "I'm busy in the morning, so I have my daughter help make breakfast."
          }
        },
        {
          ja: '{先|せん}{生|せい}は{生|せい}{徒|と}に{自|じ}{由|ゆう}に{意|い}{見|けん}を{言|い}わせました。',
          meaning: {
            vi: 'Thầy giáo cho học sinh tự do phát biểu ý kiến.',
            en: 'The teacher let the students express their opinions freely.'
          }
        },
        {
          ja: '{私|わたし}は{子|こ}どもに{道|みち}の{右|みぎ}{側|がわ}を{歩|ある}かせます。',
          meaning: {
            vi: 'Tôi bắt con đi bộ ở bên phải đường.',
            en: 'I make my child walk on the right side of the road.'
          }
        }
      ]
    },
    {
      pattern: 'V-させて いただけませんか',
      flashcardSentences: [
        {
          ja: '{少|すこ}し{休|やす}ませていただけませんか？',
          meaning: {
            vi: 'Cho phép tôi nghỉ một chút được không ạ?',
            en: 'Could you let me rest a little?'
          }
        }
      ],
      clozes: [
        {
          before: 'すみません。ここに{車|くるま}を{止|と}め',
          answer: 'させて',
          after: 'いただけませんか？',
          distractors: ['らせて', 'られて', 'せて'],
          meaning: {
            vi: 'Xin lỗi, cho phép tôi đỗ xe ở đây được không ạ?',
            en: 'Excuse me, could you let me park my car here?'
          }
        },
        {
          before: '{友|とも}{達|だち}の{結|けっ}{婚|こん}{式|しき}があるので、{早|はや}く',
          answer: '{帰|かえ}らせて',
          after: 'いただけませんか？',
          distractors: ['{帰|かえ}られて', '{帰|かえ}らせられて', '{帰|かえ}させて'],
          meaning: {
            vi: 'Tôi có đám cưới của bạn nên cho tôi về sớm được không ạ?',
            en: "I have a friend's wedding, so could you let me leave early?"
          }
        },
        {
          before: '{熱|ねつ}があるので、きょうは{休|やす}ませて',
          answer: 'いただけませんか',
          after: '？',
          distractors: ['いただきませんか', 'くださいましたか', 'さしあげませんか'],
          meaning: {
            vi: 'Tôi bị sốt nên hôm nay cho tôi nghỉ được không ạ?',
            en: 'I have a fever, so could you let me take today off?'
          }
        }
      ],
      title: {
        vi: 'Cho phép tôi ~? (V-させて いただけませんか)',
        en: 'Could you let me ~? (V-させて いただけませんか)'
      },
      explanation: {
        vi: 'Dùng để xin phép người nghe cho mình làm gì, một cách rất lịch sự.\n- V-て いただけませんか (bài 26): nhờ người nghe làm.\n- V-させて いただけませんか: người nói xin được làm.\nV-ても いいですか (bài 15) cũng là xin phép nhưng không lịch sự bằng.',
        en: 'A very polite way to ask the listener for permission to do something yourself.\n- V-て いただけませんか (Lesson 26): you ask the listener to do it.\n- V-させて いただけませんか: you ask to be allowed to do it.\nV-ても いいですか (Lesson 15) also asks for permission, but it is less polite.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'すみません。しばらくここに{車|くるま}を{止|と}めさせていただけませんか？',
            meaning: {
              vi: 'Xin lỗi, làm ơn cho tôi để xe ở đây một lát có được không ạ?',
              en: 'Excuse me, could you let me park my car here for a while?'
            },

            dialogueGroup: 'qa-48-3-1',
            speaker: {
              name: 'ワット',
              gender: 'male'
            }
          },
          {
            ja: 'すみませんが、ここはちょっと……。',
            meaning: {
              vi: 'Xin lỗi, chỗ này thì hơi khó...',
              en: "I'm sorry, but this spot is a little..."
            },
            dialogueGroup: 'qa-48-3-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          },
          {
            ja: '{友|とも}{達|だち}の{結|けっ}{婚|こん}{式|しき}があるので、{早|はや}く{帰|かえ}らせていただけませんか？',
            meaning: {
              vi: 'Tôi phải đi dự đám cưới của một người bạn nên cho phép tôi về sớm có được không?',
              en: "I have a friend's wedding, so could you let me leave early?"
            },

            dialogueGroup: 'qa-48-3-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、どうぞ。',
            meaning: {
              vi: 'Ừ, chị cứ về đi.',
              en: 'Yes, go ahead.'
            },
            dialogueGroup: 'qa-48-3-2',
            speaker: {
              name: '課長',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
