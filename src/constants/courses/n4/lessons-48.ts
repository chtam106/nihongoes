import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 48 (causative, を/に causee, V-させて いただけませんか). */
export const n4Lesson48: Lesson = {
  id: 'lesson-48',
  number: 48,
  title: {
    en: 'Could you let me take a day off?',
    vi: 'Cho phép tôi nghỉ một hôm nhé?'
  },
  focus: {
    en: 'Make or let someone act with V-させる, mark the causee with を or に, and ask permission with V-させて いただけませんか.',
    vi: 'Sai khiến hoặc cho phép với V-させる, đánh dấu đối tượng bị sai khiến bằng を hoặc に, và xin phép với V-させて いただけませんか.'
  },
  vocab: [
    {
      word: '{降|お}ろします、{下|お}ろします',
      reading: 'おろします',
      partOfSpeech: 'verb',
      meaning: { en: 'to take down, to unload', vi: 'hạ xuống, dỡ xuống' }
    },
    {
      word: '{届|とど}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to deliver', vi: 'đưa đến, chuyển đến' }
    },
    {
      word: '{世|せ}{話|わ}を します',
      partOfSpeech: 'verb',
      meaning: { en: 'to take care (of someone)', vi: 'chăm sóc' }
    },
    {
      word: '{録|ろく}{音|おん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'recording', vi: 'ghi âm' }
    },
    {
      word: '{録|ろく}{音|おん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to record (audio)', vi: 'ghi âm' }
    },
    {
      word: '{嫌|いや} [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'verb' },
      meaning: { en: 'dislike, unpleasant', vi: 'chán, không thích' }
    },
    {
      word: '{塾|じゅく}',
      partOfSpeech: 'noun',
      meaning: { en: 'cram school, tutoring school', vi: 'lò luyện thi, nơi học thêm' }
    },
    {
      word: '{生|せい}{徒|と}',
      partOfSpeech: 'noun',
      meaning: { en: 'student (school pupil)', vi: 'học sinh' }
    },
    {
      word: 'ファイル',
      partOfSpeech: 'noun',
      meaning: { en: 'file (folder)', vi: 'file - fai tài liệu, kẹp tài liệu' }
    },
    {
      word: '{自|じ}{由|ゆう}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'freely', vi: 'một cách tự do, thoải mái' }
    },
    {
      word: '〜{間|かん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'during ~, for ~ (time span)', vi: 'trong khoảng ~' }
    },
    {
      word: '{営|えい}{業|ぎょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'sales, business operations', vi: 'kinh doanh' }
    },
    {
      word: 'それまでに',
      partOfSpeech: 'adverb',
      meaning: { en: 'by then, before that time', vi: 'cho đến lúc đấy, trước thời điểm đó' }
    },
    {
      word: '{楽|たの}しみます',
      partOfSpeech: 'verb',
      meaning: { en: 'to enjoy', vi: 'tận hưởng, vui vẻ' }
    },
    {
      word: '{親|おや}',
      partOfSpeech: 'noun',
      meaning: { en: 'parent', vi: 'bố mẹ' }
    },
    {
      word: '{小|しょう}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { en: 'elementary school student', vi: 'học sinh tiểu học' }
    },
    {
      word: 'パーセント',
      partOfSpeech: 'suffix',
      meaning: { en: 'percent', vi: 'percent - phần trăm' }
    },
    {
      word: 'その{次|つぎ}',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'the one after that (in an order)',
        vi: 'cái kế tiếp sau đó (trong một thứ tự)'
      }
    },
    {
      word: '{習|しゅう}{字|じ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'calligraphy practice', vi: 'học viết chữ bằng bút lông' }
    },
    {
      word: '{普|ふ}{通|つう}の',
      partOfSpeech: 'adjective',
      meaning: { en: 'ordinary, usual', vi: 'thông thường, bình thường' }
    }
  ],
  phrases: [
    {
      word: 'お{忙|いそが}しい ですか。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Are you busy? (polite, to a superior)',
        vi: 'Anh/Chị có bận không ạ? (hỏi người trên)'
      }
    },
    {
      word: 'かまいません。',
      partOfSpeech: 'expression',
      meaning: { en: 'That is fine. / I do not mind.', vi: 'Không sao.' }
    },
    {
      word: 'いい ことですね。',
      partOfSpeech: 'expression',
      meaning: { en: 'That is nice, is it not?', vi: 'Điều đó hay quá nhỉ!' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson48-vacation',
      title: { en: 'Asking for time off', vi: 'Xin phép nghỉ phép' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'nakamura', name: '中村', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{部|ぶ}{長|ちょう}、{今|いま} お{忙|いそが}しいですか。',
          meaning: {
            en: 'Manager, are you busy now?',
            vi: 'Trưởng phòng, bây giờ anh có bận không ạ?'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'いいえ。どうぞ。',
          meaning: { en: 'No. Please go ahead.', vi: 'Không. Mời cậu.' }
        },
        {
          speakerId: 'miller',
          ja: '{実|じつ}は お{願|ねが}いが あって……',
          meaning: {
            en: 'Actually, I have a favor to ask...',
            vi: 'Thực ra tôi có chuyện muốn xin phép...'
          }
        },
        {
          speakerId: 'nakamura',
          ja: '{何|なん}ですか。',
          meaning: { en: 'What is it?', vi: 'Chuyện gì thế?' }
        },
        {
          speakerId: 'miller',
          ja: '{来|らい}{月|げつ}の {7日|なのか}から {10日|とおか}{間|かん} {休|やす}ませて いただけませんか。',
          meaning: {
            en: 'May I have ten days off starting on the 7th of next month?',
            vi: 'Từ ngày mồng 7 tháng sau, cho tôi xin phép nghỉ 10 ngày có được không ạ?'
          }
        },
        {
          speakerId: 'nakamura',
          ja: '{10日|とおか}{間|かん}ですか。',
          meaning: { en: 'Ten days?', vi: '10 ngày cơ à.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。アメリカの {友|とも}{達|だち}が {結|けっ}{婚|こん}{式|しき}を しますので。',
          meaning: {
            en: 'Yes. A friend in America is getting married.',
            vi: 'Vâng. Bạn tôi ở Mỹ sắp lập gia đình.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'そうですか。{来|らい}{月|げつ} {20日|はつか}に {営|えい}{業|ぎょう}の {会|かい}{議|ぎ}が あります。それまでに {帰|かえ}って {来|こ}られますか。',
          meaning: {
            en: 'I see. There is a sales meeting on the 20th next month. Can you be back by then?',
            vi: 'Thế à. Tháng sau ngày 20 có cuộc họp về kinh doanh, cậu có thể trở lại trước thời điểm đó được chứ?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{大|だい}{丈|じょう}{夫|ぶ}です。',
          meaning: { en: 'Yes, that will be fine.', vi: 'Vâng ạ.' }
        },
        {
          speakerId: 'nakamura',
          ja: 'それなら かまいません。{楽|たの}しい {旅|りょ}{行|こう}を。',
          meaning: {
            en: 'Then there is no problem. Have a good trip.',
            vi: 'Thế thì không có vấn đề gì. Chúc cậu có một chuyến đi vui vẻ.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとう ございます。',
          meaning: { en: 'Thank you very much.', vi: 'Cảm ơn trưởng phòng.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-させる',
      flashcardSentences: [
        {
          ja: '{母|はは}は {弟|おとうと}に {野|や}{菜|さい}を {食|た}べさせました。',
          meaning: {
            en: 'My mother made my younger brother eat vegetables.',
            vi: 'Mẹ bắt em trai tôi ăn rau.'
          }
        }
      ],
      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}は ミラーさんを アメリカへ {出|しゅっ}{張|ちょう}',
          answer: 'させます',
          after: '。',
          distractors: ['されます', 'しせます', 'させられます'],
          meaning: {
            en: 'The manager has Mr. Miller go on a business trip to America.',
            vi: 'Trưởng phòng cho anh Miller đi công tác ở Mỹ.'
          }
        },
        {
          before: 'わたしは {娘|むすめ}を {自|じ}{由|ゆう}に ',
          answer: '{遊|あそ}ばせました',
          after: '。',
          distractors: ['{遊|あそ}びせました', '{遊|あそ}ばれました', '{遊|あそ}ばさせました'],
          meaning: { en: 'I let my daughter play freely.', vi: 'Tôi để con gái chơi thoải mái.' }
        },
        {
          before: '{母|はは}は {弟|おとうと}に {野|や}{菜|さい}を ',
          answer: '{食|た}べさせました',
          after: '。',
          distractors: ['{食|た}べせました', '{食|た}べられました', '{食|た}べさせられました'],
          meaning: {
            en: 'My mother made my younger brother eat vegetables.',
            vi: 'Mẹ bắt em trai tôi ăn rau.'
          }
        }
      ],
      highlights: ['させ'],
      title: { en: 'Causative form (V-させる)', vi: 'Thể sai khiến (V-させる)' },
      explanation: {
        en: 'The causative means make or let someone do something. Causative verbs then conjugate like Group II. A person of lower status does not use the causative toward a superior - use 〜て いただきます or 〜て もらいます instead.\n- Group I: change the sound before ます from the い row to the あ row and add せます (かきます → かかせます); い becomes わ (かいます → かわせます).\n- Group II: drop ます and add させます (たべます → たべさせます).\n- Group III: します → させます, {来|き}ます → {来|こ}させます (read こさせます).',
        vi: 'Thể sai khiến: bắt hoặc cho ai làm gì. Sau khi đổi, động từ chia tiếp như nhóm II. Người cấp dưới không dùng sai khiến với cấp trên - dùng 〜て いただきます hoặc 〜て もらいます.\n- Nhóm I: đổi âm trước ます từ hàng い sang hàng あ rồi thêm せます (かきます → かかせます). Riêng い thì đổi thành わ (かいます → かわせます).\n- Nhóm II: bỏ ます, thêm させます (たべます → たべさせます).\n- Nhóm III: します → させます, {来|き}ます → {来|こ}させます (đọc là こさせます).'
      },

      examples: [
        {
          ja: '{部|ぶ}{長|ちょう}は ミラーさんを アメリカへ {出|しゅっ}{張|ちょう}させます。',
          meaning: {
            en: 'The manager is sending Mr. Miller on a business trip to America.',
            vi: 'Trưởng phòng phân công anh Miller đi công tác ở Mỹ.'
          }
        },
        {
          ja: 'わたしは {娘|むすめ}を {自|じ}{由|ゆう}に {遊|あそ}ばせました。',
          meaning: {
            en: 'I let my daughter play freely.',
            vi: 'Tôi đã để con gái chơi tự do.'
          }
        }
      ]
    },
    {
      pattern: 'N を / N に (causee)',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}は {学|がく}{生|せい}を {立|た}たせました。',
          meaning: {
            en: 'The teacher made the students stand up.',
            vi: 'Thầy giáo bắt học sinh đứng dậy.'
          }
        }
      ],
      clozes: [
        {
          before: '{娘|むすめ}',
          answer: 'に',
          after: ' {朝|あさ}ごはんの {準|じゅん}{備|び}を {手|て}{伝|つだ}わせます。',
          distractors: ['を', 'が', 'で'],
          meaning: {
            en: 'I have my daughter help prepare breakfast.',
            vi: 'Tôi cho con gái phụ chuẩn bị bữa sáng.'
          }
        },
        {
          before: '{部|ぶ}{長|ちょう}は ミラーさん',
          answer: 'を',
          after: ' {大|おお}{阪|さか}へ {出|しゅっ}{張|ちょう}させました。',
          distractors: ['が', 'で', 'へ'],
          meaning: {
            en: 'The manager had Mr. Miller go to Osaka on business.',
            vi: 'Trưởng phòng cho anh Miller đi công tác ở Osaka.'
          }
        },
        {
          before: '{先|せん}{生|せい}は {生|せい}{徒|と}に {自|じ}{由|ゆう}に {意|い}{見|けん}',
          answer: 'を',
          after: ' {言|い}わせました。',
          distractors: ['に', 'が', 'で'],
          meaning: {
            en: 'The teacher let the students give their opinions freely.',
            vi: 'Thầy giáo cho học sinh tự do nêu ý kiến.'
          }
        }
      ],
      highlights: ['を', 'に'],
      title: {
        en: 'Causee particles (を / に)',
        vi: 'Trợ từ đối tượng bị sai khiến (を / に)'
      },
      explanation: {
        en: 'With an intransitive base verb, mark the person with を. With a transitive base verb, mark the person with に and the object with を. When movement passes through a place marked by を, the causee takes に.',
        vi: 'Với nội động từ, người bị sai khiến dùng を. Với ngoại động từ, người dùng に, tân ngữ dùng を. Nếu câu đã có を chỉ nơi đi qua, người bị sai khiến dùng に.'
      },
      examples: [
        {
          ja: '{朝|あさ}は {忙|いそが}しいので、{娘|むすめ}に {朝|あさ}ごはんの {準|じゅん}{備|び}を {手|て}{伝|つだ}わせます。',
          meaning: {
            en: 'Mornings are busy, so I have my daughter help prepare breakfast.',
            vi: 'Buổi sáng bận nên tôi sai con gái giúp chuẩn bị bữa sáng.'
          }
        },
        {
          ja: '{先|せん}{生|せい}は {生|せい}{徒|と}に {自|じ}{由|ゆう}に {意|い}{見|けん}を {言|い}わせました。',
          meaning: {
            en: 'The teacher let the students speak their opinions freely.',
            vi: 'Thầy giáo cho học sinh tự do phát biểu ý kiến.'
          }
        }
      ]
    },
    {
      pattern: 'V-させて いただけませんか',
      flashcardSentences: [
        {
          ja: '{少|すこ}し {休|やす}ませて いただけませんか。',
          meaning: {
            en: 'Could you let me rest a little?',
            vi: 'Cho phép tôi nghỉ một chút được không ạ?'
          }
        }
      ],
      clozes: [
        {
          before: 'すみません。ここに {車|くるま}を {止|と}め',
          answer: 'させて',
          after: ' いただけませんか。',
          distractors: ['て', 'られて', 'せて'],
          meaning: {
            en: 'Excuse me, may I park my car here?',
            vi: 'Xin lỗi, cho phép tôi đỗ xe ở đây được không ạ?'
          }
        },
        {
          before: '{友|とも}{達|だち}の {結|けっ}{婚|こん}{式|しき}が あるので、{早|はや}く ',
          answer: '{帰|かえ}らせて',
          after: ' いただけませんか。',
          distractors: ['{帰|かえ}って', '{帰|かえ}らせられて', '{帰|かえ}させて'],
          meaning: {
            en: "I have a friend's wedding, so may I leave early?",
            vi: 'Tôi có đám cưới của bạn nên cho tôi về sớm được không ạ?'
          }
        },
        {
          before: '{熱|ねつ}が あるので、きょうは {休|やす}ませて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'くださいましたか', 'さしあげませんか'],
          meaning: {
            en: 'I have a fever, so may I take today off?',
            vi: 'Tôi bị sốt nên hôm nay cho tôi nghỉ được không ạ?'
          }
        }
      ],
      highlights: ['させ', 'いただけ', 'ません', 'か'],
      title: {
        en: 'May I ~? (V-させて いただけませんか)',
        vi: 'Cho phép tôi ~? (V-させて いただけませんか)'
      },
      explanation: {
        en: 'V-させて いただけませんか asks a superior for permission to do something yourself. Compare Lesson 26 〜て いただけませんか (please do for me) with this pattern (please let me do).',
        vi: 'V-させて いただけませんか xin phép cấp trên cho mình được làm. So với bài 26 〜て いただけませんか (nhờ người khác làm), đây là xin phép cho bản thân được làm.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'すみません。ここに {車|くるま}を {止|と}めさせて いただけませんか。',
            meaning: {
              en: 'Excuse me. May I park here for a while?',
              vi: 'Xin lỗi, làm ơn cho tôi để xe ở đây một lát có được không ạ?'
            },

            dialogueGroup: 'qa-48-3-1'
          },
          {
            ja: 'すみませんが、ここは ちょっと……。',
            meaning: {
              en: 'Sorry, but here is not really...',
              vi: 'Xin lỗi, chỗ này thì hơi khó...'
            },
            dialogueGroup: 'qa-48-3-1'
          },
          {
            ja: '{友|とも}{達|だち}の {結|けっ}{婚|こん}{式|しき}が あるので、{早|はや}く {帰|かえ}らせて いただけませんか。',
            meaning: {
              en: 'A friend is getting married, so may I leave early?',
              vi: 'Tôi phải đi dự đám cưới của một người bạn nên cho phép tôi về sớm có được không?'
            },

            dialogueGroup: 'qa-48-3-2'
          },
          {
            ja: 'ええ、どうぞ。',
            meaning: { en: 'Yes, go ahead.', vi: 'Vâng, xin mời.' },
            dialogueGroup: 'qa-48-3-2'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson48-parents',
      title: { en: 'What parents have children do', vi: 'Cha mẹ cho con làm gì' },
      titleJa: '{親|おや}が {子|こ}どもに させる こと',

      lines: [
        {
          ja: 'ある {調|ちょう}{査|さ}で、{小|しょう}{学|がく}{生|せい}の {親|おや}に「{子|こ}どもに {何|なに}を {習|なら}わせていますか」と {聞|き}きました。',
          meaning: {
            en: 'In one survey, parents of elementary school children were asked, "What lessons do you have your child take?"',
            vi: 'Trong một cuộc khảo sát, người ta hỏi phụ huynh học sinh tiểu học: "Anh chị cho con đi học gì?"'
          }
        },
        {
          ja: 'いちばん {多|おお}かったのは {水|すい}{泳|えい}で、{次|つぎ}は {英|えい}{語|ご}でした。',
          meaning: {
            en: 'The most common answer was swimming, followed by English.',
            vi: 'Nhiều nhất là bơi lội, tiếp theo là tiếng Anh.'
          }
        },
        {
          ja: '{習|しゅう}{字|じ}や ピアノを {習|なら}わせている {家|か}{庭|てい}も ありました。',
          meaning: {
            en: 'Some families also had their children learn calligraphy or piano.',
            vi: 'Cũng có gia đình cho con học thư pháp hay piano.'
          }
        },
        {
          ja: '{一|いっ}{方|ぽう}、「{子|こ}どもは {自|じ}{由|ゆう}に {遊|あそ}ばせたい」と {答|こた}えた {親|おや}も {多|おお}かったです。',
          meaning: {
            en: 'On the other hand, many parents answered, "I want to let my child play freely."',
            vi: 'Mặt khác, cũng có nhiều phụ huynh trả lời: "Tôi muốn để con tự do vui chơi."'
          }
        },
        {
          ja: '「{子|こ}どもが {嫌|いや}がる ことは させない」という {意|い}{見|けん}も ありました。',
          meaning: {
            en: 'There was also the opinion, "I do not make my child do things they dislike."',
            vi: 'Cũng có ý kiến: "Không bắt con làm những việc con không thích."'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What was the most common lesson?',
            vi: 'Môn học được chọn nhiều nhất là gì?'
          },
          ja: 'いちばん {多|おお}かったのは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Swimming', vi: 'Bơi lội' },
              ja: '{水|すい}{泳|えい}'
            },
            {
              id: 'b',
              label: { en: 'English', vi: 'Tiếng Anh' },
              ja: '{英|えい}{語|ご}'
            },
            {
              id: 'c',
              label: { en: 'Calligraphy', vi: 'Thư pháp' },
              ja: '{習|しゅう}{字|じ}'
            },
            {
              id: 'd',
              label: { en: 'Piano', vi: 'Piano' },
              ja: 'ピアノ'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'How many parents wanted to let their children play freely?',
            vi: 'Số phụ huynh muốn cho con tự do vui chơi thế nào?'
          },
          ja: '「{自|じ}{由|ゆう}に {遊|あそ}ばせたい」と {答|こた}えた {親|おや}は どうでしたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'There were many', vi: 'Nhiều' },
              ja: '{多|おお}かった'
            },
            {
              id: 'b',
              label: { en: 'There were none', vi: 'Không có ai' },
              ja: '{一|ひと}{人|り}も いなかった'
            },
            {
              id: 'c',
              label: { en: 'There were very few', vi: 'Rất ít' },
              ja: 'とても {少|すく}なかった'
            },
            {
              id: 'd',
              label: { en: 'Unknown', vi: 'Không rõ' },
              ja: 'わからない'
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
      title: { en: 'Raising children', vi: 'Nuôi dạy con' },
      introTerm: {
        ja: 'しつける・{鍛|きた}える'
      },
      intro: {
        en: 'Things parents may have children do or learn.',
        vi: 'Những việc cha mẹ có thể cho con làm hoặc rèn luyện.'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{自|し}{然|ぜん}の{中|なか}で {遊|あそ}ぶ',

          meaning: { en: 'play in nature', vi: 'chơi ở môi trường thiên nhiên' }
        },
        {
          ja: 'スポーツを する',
          meaning: { en: 'play sports', vi: 'chơi thể thao' }
        },
        {
          ja: '{一|ひと}{人|り}で {旅|りょ}{行|こう}する',

          meaning: { en: 'travel alone', vi: 'đi du lịch một mình' }
        },
        {
          ja: 'いろいろな {経|けい}{験|けん}を する',

          meaning: { en: 'gain various experiences', vi: 'trải nghiệm nhiều thứ' }
        },
        {
          ja: 'いい {本|ほん}を たくさん {読|よ}む',

          meaning: { en: 'read many good books', vi: 'đọc nhiều sách hay' }
        },
        {
          ja: 'お{年|とし}{寄|よ}りの {話|はなし}を {聞|き}く',

          meaning: { en: 'listen to older people', vi: 'nghe chuyện của người già' }
        },
        {
          ja: 'ボランティアに {参|さん}{加|か}する',

          meaning: { en: 'take part in volunteer work', vi: 'tham gia hoạt động tình nguyện' }
        },
        {
          ja: 'うちの {仕|し}{事|ごと}を {手|て}{伝|つだ}う',

          meaning: { en: 'help with household work', vi: 'giúp việc nhà' }
        },
        {
          ja: '{弟|おとうと}や {妹|いもうと}、おじいちゃん、おばあちゃんの {世|せ}{話|わ}を する',

          meaning: {
            en: 'take care of younger siblings and grandparents',
            vi: 'chăm sóc em, ông, bà'
          }
        },
        {
          ja: '{自|じ}{分|ぶん}が やりたい ことを やる',

          meaning: { en: 'do what one wants', vi: 'làm những gì mình thích' }
        },
        {
          ja: '{自|じ}{分|ぶん}の ことは {自|じ}{分|ぶん}で {決|き}める',

          meaning: { en: 'decide things for oneself', vi: 'tự lo liệu việc của mình' }
        },
        {
          ja: '{自|じ}{信|しん}を {持|も}つ',

          meaning: { en: 'have confidence', vi: 'tự tin vào mình' }
        },
        {
          ja: '{責|せき}{任|にん}を {持|も}つ',

          meaning: { en: 'take responsibility', vi: 'chịu trách nhiệm' }
        },
        {
          ja: '{我|が}{慢|まん}する',

          meaning: { en: 'be patient, endure', vi: 'chịu đựng' }
        },
        {
          ja: '{塾|じゅく}へ {行|い}く',

          meaning: { en: 'go to cram school', vi: 'đi học thêm' }
        },
        {
          ja: 'ピアノや {英|えい}{語|ご}を {習|なら}う',

          meaning: { en: 'learn piano, English, etc.', vi: 'học đàn piano, tiếng Anh v.v.' }
        }
      ]
    }
  ]
};
