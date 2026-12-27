import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 49 (sonkeigo: passive honorific, おV-になる, special verbs, お/ご). */
export const n4Lesson49: Lesson = {
  id: 'lesson-49',
  number: 49,
  title: 'Giám đốc sắp tới nơi ạ',
  focus:
    'Tôn trọng hành động của người khác bằng thể bị động kính ngữ, おV-ます-stem になる, động từ kính ngữ đặc biệt, và お/ご 〜 ください cùng tiền tố お/ご.',
  vocab: [
    {
      word: '{利|り}{用|よう}します',
      partOfSpeech: 'verb',
      meaning: 'sử dụng'
    },
    {
      word: '{勤|つと}めます',
      partOfSpeech: 'verb',
      meaning: 'làm việc [ở công ty]'
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: 'ngồi xuống [ghế]'
    },
    {
      word: '{過|す}ごします',
      partOfSpeech: 'verb',
      meaning: 'trải qua, sống qua'
    },
    {
      word: 'いらっしゃいます',
      partOfSpeech: 'verb',
      meaning: 'ở, đi, đến (kính ngữ của います, いきます, きます)'
    },
    {
      word: '{召|め}し{上|あ}がります',
      partOfSpeech: 'verb',
      meaning: 'ăn, uống (kính ngữ của たべます, のみます)'
    },
    {
      word: 'おっしゃいます',
      partOfSpeech: 'verb',
      meaning: 'nói, tên là ~ (kính ngữ của いいます)'
    },
    {
      word: 'なさいます',
      partOfSpeech: 'verb',
      meaning: 'làm (kính ngữ của します)'
    },
    {
      word: 'ご{覧|らん}になります',
      partOfSpeech: 'verb',
      meaning: 'xem (kính ngữ của みます)'
    },
    {
      word: 'ご{存|ぞん}じです',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: 'biết (kính ngữ của しっています)'
    },
    {
      word: 'あいさつ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'chào hỏi, lời chào mừng'
    },
    {
      word: '{旅|りょ}{館|かん}',
      partOfSpeech: 'noun',
      meaning: 'nhà khách kiểu Nhật truyền thống'
    },
    {
      word: 'バス{停|てい}',
      partOfSpeech: 'noun',
      meaning: 'bến xe buýt'
    },
    {
      word: '{奥|おく}{様|さま}',
      partOfSpeech: 'noun',
      meaning: 'vợ của người khác (kính ngữ của おくさん)'
    },
    {
      word: '〜{様|さま}',
      partOfSpeech: 'suffix',
      meaning: 'kính ngữ của 〜さん'
    },
    {
      word: 'たまに',
      partOfSpeech: 'adverb',
      meaning: 'thi thoảng'
    },
    {
      word: 'どなたでも',
      partOfSpeech: 'pronoun',
      meaning: 'vị nào cũng (kính ngữ của だれでも)'
    },
    {
      word: '〜といいます',
      partOfSpeech: 'verb',
      meaning: 'tên là ~'
    },
    {
      word: '{経|けい}{歴|れき}',
      partOfSpeech: 'noun',
      meaning: 'lí lịch'
    },
    {
      word: '{医|い}{学|がく}{部|ぶ}',
      partOfSpeech: 'noun',
      meaning: 'khoa y'
    },
    {
      word: '{目|め}{指|ざ}します',
      partOfSpeech: 'verb',
      meaning: 'hướng đến, muốn trở thành'
    },
    {
      word: '{進|すす}みます',
      partOfSpeech: 'verb',
      meaning: 'học lên, tiến lên'
    },
    {
      word: '{iPS|アイピーエス} {細|さい}{胞|ぼう}',
      partOfSpeech: 'noun',
      meaning: 'tế bào iPS'
    },
    {
      word: '{開|かい}{発|はつ}します',
      partOfSpeech: 'verb',
      meaning: 'phát triển'
    },
    {
      word: 'マウス',
      partOfSpeech: 'noun',
      meaning: 'mouse - con chuột (thí nghiệm)'
    },
    {
      word: 'ヒト',
      partOfSpeech: 'noun',
      meaning: 'con người, loài người (khoa học)'
    },
    {
      word: '{受|じゅ}{賞|しょう}します',
      partOfSpeech: 'verb',
      meaning: 'nhận giải thưởng'
    },
    {
      word: '{講|こう}{演|えん}{会|かい}',
      partOfSpeech: 'noun',
      meaning: 'buổi nói chuyện'
    },
    {
      word: '{一|いち}{年|ねん}{一|いっ}{組|くみ}',
      reading: 'いちねん いっくみ',
      partOfSpeech: 'noun',
      meaning: 'tổ 1 năm thứ 1'
    },
    {
      word: '{熱|ねつ}を {出|だ}します',
      partOfSpeech: 'verb',
      meaning: 'bị sốt'
    }
  ],
  phrases: [
    {
      word: 'よろしく お{伝|つた}え ください。',
      partOfSpeech: 'expression',
      meaning: 'Cho tôi gửi lời hỏi thăm.'
    },
    {
      word: '{失|しつ}{礼|れい} いたします。',
      partOfSpeech: 'expression',
      meaning: 'Xin phép thầy tôi cúp máy ạ.'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson49-school-call',
      title: 'Gọi trường về Hans',
      speakers: [
        { id: 'teacher', name: '先生', gender: 'female' },
        { id: 'klara', name: 'クララ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'teacher',
          ja: 'はい、ひまわり {小|しょう}{学|がっ}{校|こう}です。',
          meaning: 'Vâng, trường Tiểu học Himawari nghe đây ạ.'
        },
        {
          speakerId: 'klara',
          ja: 'もしもし。５{年|ねん} ２{組|く}の ハンス・シュミットの {母|はは}です。{伊|い}{藤|とう} {先|せん}{生|せい} いらっしゃいますか。',
          meaning:
            'Xin chào. Tôi là mẹ của Hans Schmidt ở tổ 2 năm thứ 5, xin hỏi cô Ito có ở đó không ạ?'
        },
        {
          speakerId: 'teacher',
          ja: 'まだ {来|き}て いらっしゃいません……',
          meaning: 'Cô ấy chưa đến ạ...'
        },
        {
          speakerId: 'klara',
          ja: 'それでは {伊|い}{藤|とう} {先|せん}{生|せい}に お{伝|つた}え いただけませんか。',
          meaning: 'Thế thì nhờ thầy nhắn lại với cô Ito có được không ạ?'
        },
        {
          speakerId: 'teacher',
          ja: 'はい。どう なさいましたか。',
          meaning: 'Vâng. Có gì thế ạ?'
        },
        {
          speakerId: 'klara',
          ja: 'ゆうべ ハンスが {熱|ねつ}を {出|だ}しまして、けさも まだ {下|さ}がりません。',
          meaning: 'Tối qua Hans bị sốt, đến sáng nay nhiệt độ vẫn chưa hạ.'
        },
        {
          speakerId: 'teacher',
          ja: 'それは {大|たい}{変|へん}ですね。',
          meaning: 'Thế thì gay nhỉ.'
        },
        {
          speakerId: 'klara',
          ja: 'きょうは {学|がっ}{校|こう}を {休|やす}ませますので、よろしく お{伝|つた}え ください。',
          meaning: 'Vì thế hôm nay tôi cho cháu nghỉ ở nhà, nhờ thầy nhắn lại với cô Ito giúp.'
        },
        {
          speakerId: 'teacher',
          ja: 'わかりました。お{大|だい}{事|じ}に。',
          meaning: 'Vâng, được rồi ạ. Mong cháu mau khỏe bệnh.'
        },
        {
          speakerId: 'klara',
          ja: 'ありがとう ございます。{失|しつ}{礼|れい} いたします。',
          meaning: 'Cảm ơn thầy. Chào thầy.'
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
          meaning: 'Trưởng phòng đã về rồi. (kính ngữ)'
        }
      ],
      clozes: [
        {
          before: '{部|ぶ}{長|ちょう}の {奥|おく}{様|さま}も ごいっしょに ゴルフに ',
          answer: '{行|い}かれます',
          after: '。',
          distractors: ['{行|い}けます', '{行|い}かせます', '{行|い}かられます'],
          meaning: 'Phu nhân của trưởng phòng cũng sẽ đi chơi gôn cùng. (kính ngữ)'
        },
        {
          before: '{社|しゃ}{長|ちょう}は {毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を ',
          answer: '{読|よ}まれます',
          after: '。',
          distractors: ['{読|よ}めます', '{読|よ}ませます', '{読|よ}みられます'],
          meaning: 'Sáng nào giám đốc cũng đọc báo. (kính ngữ)'
        },
        {
          before: '{先|せん}{生|せい}は いつ {日|に}{本|ほん}へ ',
          answer: '{戻|もど}られますか',
          after: '。',
          distractors: ['{戻|もど}れますか', '{戻|もど}らせますか', '{戻|もど}りられますか'],
          meaning: 'Khi nào thầy quay lại Nhật ạ? (kính ngữ)'
        }
      ],
      title: 'Thể bị động làm kính ngữ',
      explanation:
        'Thể bị động còn dùng làm kính ngữ, để tỏ lòng tôn trọng người làm hành động. Chia như động từ nhóm II. Bài này học {尊|そん}{敬|けい}{語|ご}, bài 50 học {謙|けん}{譲|じょう}{語|ご}.',

      examples: [
        {
          ja: '{中|なか}{村|むら}さんは {７時|しちじ}に {来|こ}られます。',
          meaning: 'Chị Nakamura sẽ đến lúc 7 giờ.'
        },
        {
          ja: '{部|ぶ}{長|ちょう}の {奥|おく}{様|さま}も ごいっしょに ゴルフに {行|い}かれます。',
          meaning: 'Vợ trưởng phòng cũng đi chơi gôn cùng.'
        }
      ]
    },
    {
      pattern: 'お V-ます-stem になります',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}は {何|なん}{時|じ}に お{戻|もど}りに なりますか。',
          meaning: 'Mấy giờ thầy sẽ quay lại ạ? (kính ngữ, trang trọng hơn)'
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}は もう お{帰|かえ}り',
          answer: 'に',
          after: ' なりました。',
          distractors: ['が', 'を', 'で'],
          meaning: 'Giám đốc đã về rồi ạ. (kính ngữ)'
        },
        {
          before: '{先|せん}{生|せい}は この {本|ほん}を お',
          answer: '{読|よ}み',
          after: 'に なりましたか。',
          distractors: ['{読|よ}む', '{読|よ}んで', '{読|よ}め'],
          meaning: 'Thầy đã đọc cuốn sách này chưa ạ? (kính ngữ)'
        },
        {
          before: '{部|ぶ}{長|ちょう}は もう お{出|で}かけに ',
          answer: 'なりました',
          after: '。',
          distractors: ['しました', 'いたしました', 'ありました'],
          meaning: 'Trưởng phòng đã ra ngoài rồi ạ. (kính ngữ)'
        }
      ],
      title: 'お V-ます-stem になります',
      explanation:
        'お + thân ます + になります là cách kính ngữ cao. Không dùng với thân một âm tiết (みます, ねます), động từ nhóm III, hoặc động từ đã có dạng kính ngữ riêng.',

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}は もう お{帰|かえ}りに なりました。',
          meaning: 'Giám đốc đã về nhà rồi.'
        },
        { ja: 'どうぞ お{入|はい}り ください。', meaning: 'Xin mời vào.' }
      ]
    },
    {
      pattern: 'Special honorific verbs',
      flashcardSentences: [
        {
          ja: '{社|しゃ}{長|ちょう}は いま {会|かい}{議|ぎ}{室|しつ}に いらっしゃいます。',
          meaning: 'Giám đốc hiện đang ở phòng họp. (kính ngữ)'
        },
        {
          ja: '{先|せん}{生|せい}は {何|なん}と おっしゃいましたか。',
          meaning: 'Thầy đã nói gì ạ? (kính ngữ)'
        },
        {
          ja: 'どうぞ {召|め}し{上|あ}がって ください。',
          meaning: 'Xin mời dùng bữa. (kính ngữ)'
        }
      ],
      clozes: [
        {
          before: 'ワット{先|せん}{生|せい}は {研|けん}{究|きゅう}{室|しつ}に ',
          answer: 'いらっしゃいます',
          after: '。',
          distractors: ['おります', 'まいります', 'ございます'],
          meaning: 'Thầy Watt đang ở phòng nghiên cứu. (kính ngữ)'
        },
        {
          before: 'どうぞ ',
          answer: '{召|め}し{上|あ}がって',
          after: ' ください。',
          distractors: ['いただいて', '{申|もう}し{上|あ}げて', '{差|さ}し{上|あ}げて'],
          meaning: 'Xin mời dùng ạ. (kính ngữ)'
        },
        {
          before: 'お{名|な}{前|まえ}は {何|なん}と ',
          answer: 'おっしゃいますか',
          after: '。',
          distractors: ['{申|もう}しますか', '{申|もう}し{上|あ}げますか', 'いたしますか'],
          meaning: 'Quý danh của anh/chị là gì ạ? (kính ngữ)'
        }
      ],
      title: 'Động từ kính ngữ đặc biệt',
      explanation:
        'Một số động từ có dạng kính ngữ riêng: います/{行|い}きます/{来|き}ます→いらっしゃいます, たべます/のみます→{召|め}し{上|あ}がります, いいます→おっしゃいます, します→なさいます, みます→ご{覧|らん}になります, しっています→ご{存|ぞん}じです. いらっしゃる chia bất quy tắc (いらっしゃいます, không いらっしゃります).',

      examples: [
        {
          ja: 'ワット{先|せん}{生|せい}は {研|けん}{究|きゅう}{室|しつ}に いらっしゃいます。',
          meaning: 'Thầy Watt ở phòng nghiên cứu.'
        },
        {
          ja: 'どうぞ {召|め}し{上|あ}がって ください。',
          meaning: 'Xin mời anh/chị dùng.'
        },
        {
          ja: 'お{名|な}{前|まえ}は {何|なん}と おっしゃいますか。',
          meaning: 'Anh/Chị tên là gì ạ?'
        }
      ]
    },
    {
      pattern: 'お/ご 〜 ください',
      flashcardSentences: [
        { ja: 'どうぞ お{座|すわ}り ください。', meaning: 'Xin mời ngồi. (kính ngữ)' }
      ],
      clozes: [
        {
          before: 'こちらで {少|しょう}{々|しょう} お',
          answer: '{待|ま}ち',
          after: ' ください。',
          distractors: ['{待|ま}って', '{待|ま}つ', '{待|ま}た'],
          meaning: 'Xin quý khách vui lòng đợi ở đây một chút.'
        },
        {
          before: '{忘|わす}れ{物|もの}に ',
          answer: 'ご',
          after: '{注|ちゅう}{意|い} ください。',
          distractors: ['お', 'ごく', 'おご'],
          meaning: 'Xin quý khách chú ý đừng để quên đồ.'
        },
        {
          before: 'どうぞ お',
          answer: '{入|はい}り',
          after: ' ください。',
          distractors: ['{入|はい}って', '{入|はい}る', '{入|はい}れ'],
          meaning: 'Xin mời vào.'
        }
      ],
      title: 'Nhờ lịch sự (お/ご 〜 ください)',
      explanation:
        'Lịch sự hơn 〜てください. Nhóm I/II dùng お + thân ます + ください, nhóm III (N+します) dùng ご + N + ください. Động từ kính ngữ đặc biệt dùng dạng riêng.',

      examples: [
        {
          ja: 'こちらで {少|しょう}{々|しょう} お{待|ま}ち ください。',
          meaning: 'Xin vui lòng đợi ở đây một chút.'
        },
        {
          ja: '{忘|わす}れ{物|もの}に ご{注|ちゅう}{意|い} ください。',
          meaning: 'Xin chú ý không để quên đồ.'
        }
      ]
    },
    {
      pattern: 'お/ご prefixes',
      flashcardSentences: [
        {
          ja: 'お{子|こ}さんは お{元|げん}{気|き}ですか。',
          meaning: 'Các cháu nhà anh có khỏe không?'
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご',
          after: '{両|りょう}{親|しん}は お{元|げん}{気|き}ですか。',
          distractors: ['お', 'おご', 'おん'],
          meaning: 'Bố mẹ anh/chị có khỏe không ạ?'
        },
        {
          before: 'お{名|な}{前|まえ}と ',
          answer: 'ご',
          after: '{住|じゅう}{所|しょ}を {書|か}いて ください。',
          distractors: ['お', 'おご', 'おん'],
          meaning: 'Xin hãy viết họ tên và địa chỉ.'
        },
        {
          before: '',
          answer: 'お',
          after: '{国|くに}は どちらですか。',
          distractors: ['ご', 'おご', 'おん'],
          meaning: 'Anh/chị đến từ nước nào ạ?'
        }
      ],
      title: 'Tiền tố kính ngữ お/ご',
      explanation:
        'Gắn お (từ thuần Nhật) hoặc ご (Hán-Nhật) vào danh từ, tính từ な, một số tính từ い để thể hiện kính trọng. Ví dụ với お: お{国|くに}, お{名|な}{前|まえ}, お{元|げん}{気|き}, お{忙|いそが}しい. Với ご: ご{家|か}{族|ぞく}, ご{意|い}{見|けん}, ご{自|じ}{由|ゆう}に.',

      examples: [
        {
          ja: 'ご{両|りょう}{親|しん}は お{元|げん}{気|き}ですか。',
          meaning: 'Bố mẹ anh có khỏe không ạ?'
        },
        {
          ja: 'お{名|な}{前|まえ}と ご{住|じゅう}{所|しょ}を {書|か}いて ください。',
          meaning: 'Xin vui lòng ghi họ tên và địa chỉ.'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: 'Sự kiện theo mùa ở Nhật',
      introTerm: {
        ja: '{季|き}{節|せつ}の{行|ぎょう}{事|じ}'
      },
      layout: 'stacked',
      rows: [
        {
          number: '１{月|がつ}{１日|ついたち}〜{３日|みっか}',

          ja: 'お{正|しょう}{月|がつ}',

          meaning: 'Tết',
          note: 'Mọi người đi chùa hay đền thờ. Bưu thiếp chúc mừng năm mới đến vào mồng 1.'
        },
        {
          number: '２{月|がつ}{３日|みっか}ごろ',

          ja: '{豆|まめ}まき',

          meaning: 'Tục lệ vãi đậu trừ tà',
          note: 'Tối trước lập xuân, vừa hô "Quỷ ra ngoài, Phúc vào trong" vừa vãi đậu.'
        },
        {
          number: '３{月|がつ}{３日|みっか}',

          ja: 'ひな{祭|まつ}り',

          meaning: 'Lễ hội búp bê',
          note: 'Gia đình có con gái trang trí búp bê hina.'
        },
        {
          number: '５{月|がつ}{５日|いつか}',

          ja: 'こどもの{日|にち}',

          meaning: 'Ngày Trẻ em',
          note: 'Mừng sự trưởng thành và sức khỏe của trẻ em, nhà nhà treo cờ cá chép.'
        },
        {
          number: '{７月|しちがつ}{７日|なのか}',

          ja: '{七|しち}{夕|たな}',

          meaning: 'Tanabata',
          note: 'Theo truyền thuyết Ngưu Lang - Chức Nữ gặp nhau một năm một lần.'
        },
        {
          number: '８{月|がつ}１３{日|にち}〜１５日',

          ja: 'お{盆|ぼん}',

          meaning: 'Lễ hội Bon (Lễ Vu lan)',
          note: 'Phong tục Phật giáo đón linh hồn tổ tiên và viếng mộ.'
        },
        {
          number: '{９月|くがつ}１５{日|にち}ごろ',

          ja: 'お{月|がつ}{見|けん}',

          meaning: 'Hội ngắm trăng',
          note: 'Mọi người vui ngắm trăng tròn mùa thu.'
        },
        {
          number: '１２{月|がつ}３１{日|にち}',

          ja: '{大|おお}みそか',

          meaning: 'Đêm Giao thừa',
          note: 'Ngày cuối năm. Chuông chùa nổi lên đúng nửa đêm.'
        }
      ]
    },
    {
      kind: 'vocab',
      title: 'Tên riêng',
      includeInQuiz: false,
      items: [
        {
          word: '{山|やま}{中|なか} {伸|しん}{弥|や}',
          partOfSpeech: 'noun',
          meaning: 'Yamanaka Shinya (1962 - )'
        },
        {
          word: 'ノーベル{賞|しょう}',
          partOfSpeech: 'noun',
          meaning: 'Giải Nobel'
        }
      ]
    }
  ]
};
