import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 48 (causative, を/に causee, V-させて いただけませんか). */
export const n4Lesson48: Lesson = {
  id: 'lesson-48',
  number: 48,
  title: { vi: 'Cho phép tôi nghỉ một hôm nhé?' },
  focus: {
    vi: 'Sai khiến hoặc cho phép với V-させる, đánh dấu đối tượng bị sai khiến bằng を hoặc に, và xin phép với V-させて いただけませんか.'
  },
  vocab: [
    {
      word: '{降|お}ろします、{下|お}ろします',
      reading: 'おろします',
      partOfSpeech: 'verb',
      meaning: { vi: 'hạ xuống, dỡ xuống' }
    },
    {
      word: '{届|とど}けます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đưa đến, chuyển đến' }
    },
    {
      word: '{世|せ}{話|わ}を します',
      partOfSpeech: 'verb',
      meaning: { vi: 'chăm sóc' }
    },
    {
      word: '{録|ろく}{音|おん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'ghi âm' }
    },
    {
      word: '{録|ろく}{音|おん}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'ghi âm' }
    },
    {
      word: '{嫌|いや} [な]',
      partOfSpeech: 'adjective',
      meaning: { vi: 'chán, không thích' }
    },
    {
      word: '{塾|じゅく}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lò luyện thi, nơi học thêm' }
    },
    {
      word: '{生|せい}{徒|と}',
      partOfSpeech: 'noun',
      meaning: { vi: 'học sinh' }
    },
    {
      word: 'ファイル',
      partOfSpeech: 'noun',
      meaning: { vi: 'file - fai tài liệu, kẹp tài liệu' }
    },
    {
      word: '{自|じ}{由|ゆう}に',
      partOfSpeech: 'adverb',
      meaning: { vi: 'một cách tự do, thoải mái' }
    },
    {
      word: '〜{間|かん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'trong khoảng ~' }
    },
    {
      word: '{営|えい}{業|ぎょう}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'kinh doanh' }
    },
    {
      word: 'それまでに',
      partOfSpeech: 'adverb',
      meaning: { vi: 'cho đến lúc đấy, trước thời điểm đó' }
    },
    {
      word: '{楽|たの}しみます',
      partOfSpeech: 'verb',
      meaning: { vi: 'tận hưởng, vui vẻ' }
    },
    {
      word: '{親|おや}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bố mẹ' }
    },
    {
      word: '{小|しょう}{学|がく}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'học sinh tiểu học' }
    },
    {
      word: 'パーセント',
      partOfSpeech: 'suffix',
      meaning: { vi: 'percent - phần trăm' }
    },
    {
      word: 'その{次|つぎ}',
      partOfSpeech: 'adverb',
      meaning: { vi: 'cái kế tiếp sau đó (trong một thứ tự)' }
    },
    {
      word: '{習|しゅう}{字|じ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'học viết chữ bằng bút lông' }
    },
    {
      word: '{普|ふ}{通|つう}の',
      partOfSpeech: 'adjective',
      meaning: { vi: 'thông thường, bình thường' }
    }
  ],
  phrases: [
    {
      word: 'お{忙|いそが}しい ですか。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị có bận không ạ? (hỏi người trên)' }
    },
    {
      word: 'かまいません。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Không sao.' }
    },
    {
      word: 'いい ことですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Điều đó hay quá nhỉ!' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson48-vacation',
      title: { vi: 'Xin phép nghỉ phép' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'nakamura', name: '中村', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{部|ぶ}{長|ちょう}、{今|いま} お{忙|いそが}しいですか。',
          meaning: { vi: 'Trưởng phòng, bây giờ anh có bận không ạ?' }
        },
        {
          speakerId: 'nakamura',
          ja: 'いいえ。どうぞ。',
          meaning: { vi: 'Không. Mời cậu.' }
        },
        {
          speakerId: 'miller',
          ja: '{実|じつ}は お{願|ねが}いが あって……',
          meaning: { vi: 'Thực ra tôi có chuyện muốn xin phép...' }
        },
        {
          speakerId: 'nakamura',
          ja: '{何|なん}ですか。',
          meaning: { vi: 'Chuyện gì thế?' }
        },
        {
          speakerId: 'miller',
          ja: '{来|らい}{月|げつ}の {7日|なのか}から {10日|とおか}{間|かん} {休|やす}ませて いただけませんか。',
          meaning: {
            vi: 'Từ ngày mồng 7 tháng sau, cho tôi xin phép nghỉ 10 ngày có được không ạ?'
          }
        },
        {
          speakerId: 'nakamura',
          ja: '{10日|とおか}{間|かん}ですか。',
          meaning: { vi: '10 ngày cơ à.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。アメリカの {友|とも}{達|だち}が {結|けっ}{婚|こん}{式|しき}を しますので。',
          meaning: { vi: 'Vâng. Bạn tôi ở Mỹ sắp lập gia đình.' }
        },
        {
          speakerId: 'nakamura',
          ja: 'そうですか。{来|らい}{月|げつ} {20日|はつか}に {営|えい}{業|ぎょう}の {会|かい}{議|ぎ}が あります。それまでに {帰|かえ}って {来|こ}られますか。',
          meaning: {
            vi: 'Thế à. Tháng sau ngày 20 có cuộc họp về kinh doanh, cậu có thể trở lại trước thời điểm đó được chứ?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、{大|だい}{丈|じょう}{夫|ぶ}です。',
          meaning: { vi: 'Vâng ạ.' }
        },
        {
          speakerId: 'nakamura',
          ja: 'それなら かまいません。{楽|たの}しい {旅|りょ}{行|こう}を。',
          meaning: { vi: 'Thế thì không có vấn đề gì. Chúc cậu có một chuyến đi vui vẻ.' }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとう ございます。',
          meaning: { vi: 'Cảm ơn trưởng phòng.' }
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
          meaning: { vi: 'Mẹ bắt em trai tôi ăn rau.' }
        }
      ],
      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}は ミラーさんを アメリカへ {出|しゅっ}{張|ちょう}',
          answer: 'させます',
          after: '。',
          distractors: ['されます', 'しせます', 'させられます'],
          meaning: { vi: 'Trưởng phòng cho anh Miller đi công tác ở Mỹ.' }
        },
        {
          before: 'わたしは {娘|むすめ}を {自|じ}{由|ゆう}に ',
          answer: '{遊|あそ}ばせました',
          after: '。',
          distractors: ['{遊|あそ}びせました', '{遊|あそ}ばれました', '{遊|あそ}ばさせました'],
          meaning: { vi: 'Tôi để con gái chơi thoải mái.' }
        },
        {
          before: '{母|はは}は {弟|おとうと}に {野|や}{菜|さい}を ',
          answer: '{食|た}べさせました',
          after: '。',
          distractors: ['{食|た}べせました', '{食|た}べられました', '{食|た}べさせられました'],
          meaning: { vi: 'Mẹ bắt em trai tôi ăn rau.' }
        }
      ],
      highlights: ['させ'],
      title: { vi: 'Thể sai khiến (V-させる)' },
      explanation: {
        vi: 'Thể sai khiến: bắt hoặc cho ai làm gì. Sau khi đổi, động từ chia tiếp như nhóm II. Người cấp dưới không dùng sai khiến với cấp trên - dùng 〜て いただきます hoặc 〜て もらいます.\n- Nhóm I: đổi âm trước ます từ hàng い sang hàng あ rồi thêm せます (かきます → かかせます). Riêng い thì đổi thành わ (かいます → かわせます).\n- Nhóm II: bỏ ます, thêm させます (たべます → たべさせます).\n- Nhóm III: します → させます, {来|き}ます → {来|こ}させます (đọc là こさせます).'
      },

      examples: [
        {
          ja: '{部|ぶ}{長|ちょう}は ミラーさんを アメリカへ {出|しゅっ}{張|ちょう}させます。',
          meaning: { vi: 'Trưởng phòng phân công anh Miller đi công tác ở Mỹ.' }
        },
        {
          ja: 'わたしは {娘|むすめ}を {自|じ}{由|ゆう}に {遊|あそ}ばせました。',
          meaning: { vi: 'Tôi đã để con gái chơi tự do.' }
        }
      ]
    },
    {
      pattern: 'N を / N に (causee)',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}は {学|がく}{生|せい}を {立|た}たせました。',
          meaning: { vi: 'Thầy giáo bắt học sinh đứng dậy.' }
        }
      ],
      clozes: [
        {
          before: '{娘|むすめ}',
          answer: 'に',
          after: ' {朝|あさ}ごはんの {準|じゅん}{備|び}を {手|て}{伝|つだ}わせます。',
          distractors: ['を', 'が', 'で'],
          meaning: { vi: 'Tôi cho con gái phụ chuẩn bị bữa sáng.' }
        },
        {
          before: '{部|ぶ}{長|ちょう}は ミラーさん',
          answer: 'を',
          after: ' {大|おお}{阪|さか}へ {出|しゅっ}{張|ちょう}させました。',
          distractors: ['が', 'で', 'へ'],
          meaning: { vi: 'Trưởng phòng cho anh Miller đi công tác ở Osaka.' }
        },
        {
          before: '{先|せん}{生|せい}は {生|せい}{徒|と}に {自|じ}{由|ゆう}に {意|い}{見|けん}',
          answer: 'を',
          after: ' {言|い}わせました。',
          distractors: ['に', 'が', 'で'],
          meaning: { vi: 'Thầy giáo cho học sinh tự do nêu ý kiến.' }
        }
      ],
      highlights: ['を', 'に'],
      title: { vi: 'Trợ từ đối tượng bị sai khiến (を / に)' },
      explanation: {
        vi: 'Với nội động từ, người bị sai khiến dùng を. Với ngoại động từ, người dùng に, tân ngữ dùng を. Nếu câu đã có を chỉ nơi đi qua, người bị sai khiến dùng に.'
      },
      examples: [
        {
          ja: '{朝|あさ}は {忙|いそが}しいので、{娘|むすめ}に {朝|あさ}ごはんの {準|じゅん}{備|び}を {手|て}{伝|つだ}わせます。',
          meaning: { vi: 'Buổi sáng bận nên tôi sai con gái giúp chuẩn bị bữa sáng.' }
        },
        {
          ja: '{先|せん}{生|せい}は {生|せい}{徒|と}に {自|じ}{由|ゆう}に {意|い}{見|けん}を {言|い}わせました。',
          meaning: { vi: 'Thầy giáo cho học sinh tự do phát biểu ý kiến.' }
        }
      ]
    },
    {
      pattern: 'V-させて いただけませんか',
      flashcardSentences: [
        {
          ja: '{少|すこ}し {休|やす}ませて いただけませんか。',
          meaning: { vi: 'Cho phép tôi nghỉ một chút được không ạ?' }
        }
      ],
      clozes: [
        {
          before: 'すみません。ここに {車|くるま}を {止|と}め',
          answer: 'させて',
          after: ' いただけませんか。',
          distractors: ['て', 'られて', 'せて'],
          meaning: { vi: 'Xin lỗi, cho phép tôi đỗ xe ở đây được không ạ?' }
        },
        {
          before: '{友|とも}{達|だち}の {結|けっ}{婚|こん}{式|しき}が あるので、{早|はや}く ',
          answer: '{帰|かえ}らせて',
          after: ' いただけませんか。',
          distractors: ['{帰|かえ}って', '{帰|かえ}らせられて', '{帰|かえ}させて'],
          meaning: { vi: 'Tôi có đám cưới của bạn nên cho tôi về sớm được không ạ?' }
        },
        {
          before: '{熱|ねつ}が あるので、きょうは {休|やす}ませて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'くださいましたか', 'さしあげませんか'],
          meaning: { vi: 'Tôi bị sốt nên hôm nay cho tôi nghỉ được không ạ?' }
        }
      ],
      highlights: ['させ', 'いただけ', 'ません', 'か'],
      title: { vi: 'Cho phép tôi ~? (V-させて いただけませんか)' },
      explanation: {
        vi: 'V-させて いただけませんか xin phép cấp trên cho mình được làm. So với bài 26 〜て いただけませんか (nhờ người khác làm), đây là xin phép cho bản thân được làm.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'すみません。ここに {車|くるま}を {止|と}めさせて いただけませんか。',
            meaning: { vi: 'Xin lỗi, làm ơn cho tôi để xe ở đây một lát có được không ạ?' },

            dialogueGroup: 'qa-48-3-1',
            speaker: { name: 'ワット', gender: 'male' }
          },
          {
            ja: 'すみませんが、ここは ちょっと……。',
            meaning: { vi: 'Xin lỗi, chỗ này thì hơi khó...' },
            dialogueGroup: 'qa-48-3-1',
            speaker: { name: '店員', gender: 'female' }
          },
          {
            ja: '{友|とも}{達|だち}の {結|けっ}{婚|こん}{式|しき}が あるので、{早|はや}く {帰|かえ}らせて いただけませんか。',
            meaning: {
              vi: 'Tôi phải đi dự đám cưới của một người bạn nên cho phép tôi về sớm có được không?'
            },

            dialogueGroup: 'qa-48-3-2',
            speaker: { name: 'リン', gender: 'female' }
          },
          {
            ja: 'ええ、どうぞ。',
            meaning: { vi: 'Vâng, xin mời.' },
            dialogueGroup: 'qa-48-3-2',
            speaker: { name: '課長', gender: 'male' }
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson48-parents',
      title: { vi: 'Cha mẹ cho con làm gì' },
      titleJa: '{親|おや}が {子|こ}どもに させる こと',

      lines: [
        {
          ja: 'ある {調|ちょう}{査|さ}で、{小|しょう}{学|がく}{生|せい}の {親|おや}に「{子|こ}どもに {何|なに}を {習|なら}わせていますか」と {聞|き}きました。',
          meaning: {
            vi: 'Trong một cuộc khảo sát, người ta hỏi phụ huynh học sinh tiểu học: "Anh chị cho con đi học gì?"'
          }
        },
        {
          ja: 'いちばん {多|おお}かったのは {水|すい}{泳|えい}で、{次|つぎ}は {英|えい}{語|ご}でした。',
          meaning: { vi: 'Nhiều nhất là bơi lội, tiếp theo là tiếng Anh.' }
        },
        {
          ja: '{習|しゅう}{字|じ}や ピアノを {習|なら}わせている {家|か}{庭|てい}も ありました。',
          meaning: { vi: 'Cũng có gia đình cho con học thư pháp hay piano.' }
        },
        {
          ja: '{一|いっ}{方|ぽう}、「{子|こ}どもは {自|じ}{由|ゆう}に {遊|あそ}ばせたい」と {答|こた}えた {親|おや}も {多|おお}かったです。',
          meaning: {
            vi: 'Mặt khác, cũng có nhiều phụ huynh trả lời: "Tôi muốn để con tự do vui chơi."'
          }
        },
        {
          ja: '「{子|こ}どもが {嫌|いや}がる ことは させない」という {意|い}{見|けん}も ありました。',
          meaning: { vi: 'Cũng có ý kiến: "Không bắt con làm những việc con không thích."' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Môn học được chọn nhiều nhất là gì?' },
          ja: 'いちばん {多|おお}かったのは {何|なん}ですか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Bơi lội' },
              ja: '{水|すい}{泳|えい}'
            },
            {
              id: 'b',
              label: { vi: 'Tiếng Anh' },
              ja: '{英|えい}{語|ご}'
            },
            {
              id: 'c',
              label: { vi: 'Thư pháp' },
              ja: '{習|しゅう}{字|じ}'
            },
            {
              id: 'd',
              label: { vi: 'Piano' },
              ja: 'ピアノ'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Số phụ huynh muốn cho con tự do vui chơi thế nào?' },
          ja: '「{自|じ}{由|ゆう}に {遊|あそ}ばせたい」と {答|こた}えた {親|おや}は どうでしたか。',

          choices: [
            {
              id: 'a',
              label: { vi: 'Nhiều' },
              ja: '{多|おお}かった'
            },
            {
              id: 'b',
              label: { vi: 'Không có ai' },
              ja: '{一|ひと}{人|り}も いなかった'
            },
            {
              id: 'c',
              label: { vi: 'Rất ít' },
              ja: 'とても {少|すく}なかった'
            },
            {
              id: 'd',
              label: { vi: 'Không rõ' },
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
      title: { vi: 'Nuôi dạy con' },
      introTerm: {
        ja: 'しつける・{鍛|きた}える'
      },
      intro: { vi: 'Những việc cha mẹ có thể cho con làm hoặc rèn luyện.' },
      layout: 'stacked',
      rows: [
        {
          ja: '{自|し}{然|ぜん}の{中|なか}で {遊|あそ}ぶ',

          meaning: { vi: 'chơi ở môi trường thiên nhiên' }
        },
        { ja: 'スポーツを する', meaning: { vi: 'chơi thể thao' } },
        { ja: '{一|ひと}{人|り}で {旅|りょ}{行|こう}する', meaning: { vi: 'đi du lịch một mình' } },
        { ja: 'いろいろな {経|けい}{験|けん}を する', meaning: { vi: 'trải nghiệm nhiều thứ' } },
        { ja: 'いい {本|ほん}を たくさん {読|よ}む', meaning: { vi: 'đọc nhiều sách hay' } },
        {
          ja: 'お{年|とし}{寄|よ}りの {話|はなし}を {聞|き}く',
          meaning: { vi: 'nghe chuyện của người già' }
        },
        {
          ja: 'ボランティアに {参|さん}{加|か}する',
          meaning: { vi: 'tham gia hoạt động tình nguyện' }
        },
        { ja: 'うちの {仕|し}{事|ごと}を {手|て}{伝|つだ}う', meaning: { vi: 'giúp việc nhà' } },
        {
          ja: '{弟|おとうと}や {妹|いもうと}、おじいちゃん、おばあちゃんの {世|せ}{話|わ}を する',

          meaning: { vi: 'chăm sóc em, ông, bà' }
        },
        {
          ja: '{自|じ}{分|ぶん}が やりたい ことを やる',
          meaning: { vi: 'làm những gì mình thích' }
        },
        {
          ja: '{自|じ}{分|ぶん}の ことは {自|じ}{分|ぶん}で {決|き}める',

          meaning: { vi: 'tự lo liệu việc của mình' }
        },
        { ja: '{自|じ}{信|しん}を {持|も}つ', meaning: { vi: 'tự tin vào mình' } },
        { ja: '{責|せき}{任|にん}を {持|も}つ', meaning: { vi: 'chịu trách nhiệm' } },
        { ja: '{我|が}{慢|まん}する', meaning: { vi: 'chịu đựng' } },
        { ja: '{塾|じゅく}へ {行|い}く', meaning: { vi: 'đi học thêm' } },
        {
          ja: 'ピアノや {英|えい}{語|ご}を {習|なら}う',
          meaning: { vi: 'học đàn piano, tiếng Anh v.v.' }
        }
      ]
    }
  ]
};
