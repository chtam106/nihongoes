import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 38 (の nominalization, 知っていますか, 時, ～のに). */
export const n4Lesson38: Lesson<Bilingual> = {
  id: 'lesson-38',
  number: 38,
  title: {
    vi: 'Tôi quên tắt đèn mất rồi',
    en: 'I forgot to turn off the light'
  },
  focus: {
    vi: 'Biến hành động thành chủ đề với の, hỏi biết hay không với 知っていますか, nói thời điểm với 時, và đối lập với ～のに.',
    en: 'Turn actions into topics with の, ask whether someone knows something with 知っていますか, say when with 時, and express contrast with ～のに.'
  },
  vocab: [
    {
      word: '{参|さん}{加|か}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tham gia [~ đi du lịch]',
        en: 'to take part in, to join [a trip]'
      }
    },
    {
      word: '{育|そだ}てます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chăm sóc, nuôi dưỡng',
        en: 'to raise, to take care of'
      }
    },
    {
      word: '{運|はこ}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vận chuyển',
        en: 'to carry, to transport'
      }
    },
    {
      word: '{入|にゅう}{院|いん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhập viện',
        en: 'to go into the hospital'
      }
    },
    {
      word: '{退|たい}{院|いん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ra viện',
        en: 'to leave the hospital'
      }
    },
    {
      word: '{入|い}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bật [điện nguồn]',
        en: 'to turn on [the power]'
      }
    },
    {
      word: '{切|き}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tắt [điện nguồn]',
        en: 'to turn off [the power]'
      }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khóa [ổ khóa]',
        en: 'to lock [a lock]'
      }
    },
    {
      word: 'つきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nói [うそを～: dối]',
        en: 'to tell [うそを～: a lie]'
      }
    },
    {
      word: '{気|き}{持|も}ちがいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'tâm trạng sảng khoái, tốt',
        en: 'to feel good, to feel refreshed'
      }
    },
    {
      word: '{気|き}{持|も}ちが{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'tâm trạng không tốt',
        en: 'to feel bad, to feel unpleasant'
      }
    },
    {
      word: '{大|おお}きな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: '~ lớn, ~ to',
        en: 'big ~, large ~'
      }
    },
    {
      word: '{小|ちい}さな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: '~ bé, ~ nhỏ',
        en: 'small ~, little ~'
      }
    },
    {
      word: '{赤|あか}ちゃん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'em bé',
        en: 'baby'
      }
    },
    {
      word: '{小|しょう}{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường tiểu học',
        en: 'elementary school'
      }
    },
    {
      word: '{中|ちゅう}{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường trung học cơ sở',
        en: 'junior high school'
      }
    },
    {
      word: '{駅|えき}{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'trước ga',
        en: 'in front of the station'
      }
    },
    {
      word: '{海|かい}{岸|がん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bờ biển',
        en: 'coast, seashore'
      }
    },
    {
      word: '{工|こう}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà máy',
        en: 'factory'
      }
    },
    {
      word: '{村|むら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'làng',
        en: 'village'
      }
    },
    {
      word: 'かな',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chữ kana',
        en: 'kana'
      }
    },
    {
      word: '{指|ゆび}{輪|わ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiếc nhẫn',
        en: 'ring (jewelry)'
      }
    },
    {
      word: '{電|でん}{源|げん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điện nguồn',
        en: 'power, power supply'
      }
    },
    {
      word: '{習|しゅう}{慣|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thói quen, tập quán',
        en: 'habit, custom'
      }
    },
    {
      word: '{健|けん}{康|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sức khỏe',
        en: 'health'
      }
    },
    {
      word: '～{製|せい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'hàng ~',
        en: 'made in ~'
      }
    },
    {
      word: 'おととし',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'năm kia',
        en: 'the year before last'
      }
    },
    {
      word: 'いけない',
      partOfSpeech: 'interjection',
      meaning: {
        vi: '[A,] không được rồi (khi làm nhầm)',
        en: '[Oh] no! (when you make a mistake)'
      }
    },
    {
      word: 'お{先|さき}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi (xin phép) về trước',
        en: "(Excuse me,) I'm leaving before you"
      }
    },
    {
      word: '{回|かい}{覧|らん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tài liệu thông báo',
        en: 'circular (a notice passed around)'
      }
    },
    {
      word: '{研|けん}{究|きゅう}{室|しつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phòng nghiên cứu',
        en: "professor's office, research room"
      }
    },
    {
      word: 'きちんと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'ngay ngắn',
        en: 'neatly'
      }
    },
    {
      word: '{整|せい}{理|り}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sắp xếp',
        en: 'to organize, to put in order'
      }
    },
    {
      word: '{方|ほう}{法|ほう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phương pháp',
        en: 'method'
      }
    },
    {
      word: '～という',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'có tên gọi là ~',
        en: 'called ~, named ~'
      }
    },
    {
      word: '{判|はん}{子|こ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con dấu',
        en: 'personal seal, stamp'
      }
    },
    {
      word: '{押|お}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đóng [dấu]',
        en: 'to stamp [a seal]'
      }
    },
    {
      word: '{双|ふた}{子|ご}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'sinh đôi',
        en: 'twins'
      }
    },
    {
      word: '{姉|しま}{妹|い}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chị em',
        en: 'sisters'
      }
    },
    {
      word: '{似|に}ています',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giống nhau, trông giống',
        en: 'to look alike, to look like'
      }
    },
    {
      word: '{性|せい}{格|かく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tính cách',
        en: 'personality'
      }
    },
    {
      word: 'おとなしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ngoan ngoãn',
        en: 'quiet, well-behaved'
      }
    },
    {
      word: '{優|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'hiền lành',
        en: 'kind, gentle'
      }
    },
    {
      word: '{時|じ}{間|かん}がたちます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'thời gian trôi',
        en: 'time passes'
      }
    },
    {
      word: '{気|き}が{強|つよ}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'tính cách mạnh mẽ',
        en: 'strong-willed'
      }
    },
    {
      word: 'けんかします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cãi nhau',
        en: 'to quarrel, to argue'
      }
    },
    {
      word: '{不|ふ}{思|し}{議|ぎ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'kỳ lạ',
        en: 'strange, mysterious'
      }
    },
    {
      word: '{年|ねん}{齢|れい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tuổi tác',
        en: 'age'
      }
    },
    {
      word: '{仕|し}{方|かた}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cách làm',
        en: 'way of doing'
      }
    }
  ],
  phrases: [
    {
      word: '{整|せい}{理|り} する のが {好|す}き なんです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi thích dọn dẹp.',
        en: 'I like organizing things.'
      }
    },
    {
      word: 'お{先|さき}に {失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi xin phép về trước.',
        en: 'Excuse me for leaving before you.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson38-watt',
      title: {
        vi: 'Giáo sư gọn gàng',
        en: 'A tidy professor'
      },
      speakers: [
        {
          id: 'staff',
          name: '大学職員',
          gender: 'female'
        },
        {
          id: 'watt',
          name: 'ワット',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'ワット{先|せん}{生|せい}、こちら {回|かい}{覧|らん}です。',
          meaning: {
            vi: 'Thầy Watt, đây là tập thông báo.',
            en: 'Professor Watt, here is the circular.'
          }
        },
        {
          speakerId: 'watt',
          ja: 'あ、どうも。{判|はん}{子|こ}を {押|お}す のを {手|て}{伝|つだ}って ください。',
          meaning: {
            vi: 'Ờ, cảm ơn chị. Chi giúp tôi đóng dấu nhé.',
            en: 'Oh, thanks. Please help me stamp it with my seal.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{研|けん}{究|きゅう}{室|しつ}は いつも きれいですね。{整|せい}{理|り}する のが お{上|じょう}{手|ず}ですね。',
          meaning: {
            vi: 'Phòng nghiên cứu lúc nào cũng ngăn nắp. Thầy khéo sắp xếp nhỉ.',
            en: "Your office is always neat. You're good at organizing, aren't you?"
          }
        },
        {
          speakerId: 'watt',
          ja: '{整|せい}{理|り}する のが {好|す}き なんです。{本|ほん}も きちんと {並|なら}べて います。',
          meaning: {
            vi: 'Tôi thích dọn dẹp. Sách cũng được xếp ngay ngắn.',
            en: 'I like organizing things. I keep my books lined up neatly too.'
          }
        },
        {
          speakerId: 'staff',
          ja: '「{上|じょう}{手|ず}な {整|せい}{理|り}の {方|ほう}{法|ほう}」という {本|ほん}を {書|か}いた そうですね。',
          meaning: {
            vi: 'Nghe nói thầy đã viết cuốn "Phương pháp sắp xếp khéo léo".',
            en: 'I hear you wrote a book called "How to Organize Things Well."'
          }
        },
        {
          speakerId: 'watt',
          ja: 'ええ。よかったら {一|いっ}{冊|さつ} {差|さ}し{上|あ}げますよ。',
          meaning: {
            vi: 'Vâng. Nếu chị thích tôi tặng chị một quyển nhé.',
            en: "Yes. I'll give you a copy if you like."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-plain の は / が ～',
      flashcardSentences: [
        {
          ja: '{朝|あさ} {早|はや}く {起|お}きる のは {大|たい}{変|へん}です。',
          meaning: {
            vi: 'Dậy sớm thật là vất vả. (cách nói thông dụng khi trò chuyện)',
            en: 'Getting up early in the morning is hard. (a common way to say it in conversation)'
          }
        },
        {
          ja: '{隣|となり}の {部|へ}{屋|や}で だれかが {歌|うた}って いる のが {聞|き}こえます。',
          meaning: {
            vi: 'Tôi nghe thấy có ai đó đang hát ở phòng bên cạnh.',
            en: 'I can hear someone singing in the next room.'
          }
        }
      ],
      clozes: [
        {
          before: '{星|ほし}を {見|み}る',
          answer: 'の',
          after: 'が {好|す}きです。',
          distractors: ['もの', 'ところ', 'ため'],
          meaning: {
            vi: 'Tôi thích ngắm sao.',
            en: 'I like looking at the stars.'
          }
        },
        {
          before: '{財|さい}{布|ふ}を {持|も}つ の',
          answer: 'を',
          after: ' {忘|わす}れました。',
          distractors: ['が', 'は', 'に'],
          meaning: {
            vi: 'Tôi quên mang ví.',
            en: 'I forgot to bring my wallet.'
          }
        },
        {
          before: '{一|ひと}{人|り}で {山|やま}に {登|のぼ}る の',
          answer: 'は',
          after: ' {危|あぶ}ないです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Leo núi một mình thì nguy hiểm.',
            en: 'Climbing a mountain alone is dangerous.'
          }
        }
      ],
      title: {
        vi: 'Danh từ hóa động từ với の',
        en: 'Turning verbs into nouns with の'
      },
      explanation: {
        vi: 'Thể nguyên dạng + の biến hành động thành danh từ, để nó đứng được ở chỗ của danh từ trong câu.',
        en: 'Dictionary form + の turns an action into a noun, so it can go where a noun goes in the sentence, like "looking" in "I like looking at the stars."'
      },
      examples: [
        {
          ja: '{星|ほし}を {見|み}る のが {好|す}きです。',
          meaning: {
            vi: 'Tôi thích ngắm sao.',
            en: 'I like looking at the stars.'
          }
        },
        {
          ja: '{財|さい}{布|ふ}を {持|も}つ のを {忘|わす}れました。',
          meaning: {
            vi: 'Tôi quên mang ví.',
            en: 'I forgot to bring my wallet.'
          }
        }
      ]
    },
    {
      pattern: 'V-plain の が {好|す}き / {上|じょう}{手|ず} / {下|へ}{手|た}',
      flashcardSentences: [
        {
          ja: '{妹|いもうと}は {絵|え}を {描|か}く のが {上|じょう}{手|ず}です。',
          meaning: {
            vi: 'Em gái tôi vẽ giỏi.',
            en: 'My younger sister is good at drawing.'
          }
        },
        {
          ja: '{私|わたし}は {本|ほん}を {読|よ}む のが {好|す}きです。',
          meaning: {
            vi: 'Tôi thích đọc sách.',
            en: 'I like reading books.'
          }
        }
      ],

      clozes: [
        {
          before: '{東|とう}{京|きょう}の {人|ひと}は {歩|ある}く の',
          answer: 'が',
          after: ' {速|はや}いです。',
          distractors: ['を', 'は', 'に'],
          meaning: {
            vi: 'Người Tokyo đi bộ nhanh.',
            en: 'People in Tokyo walk fast.'
          }
        },
        {
          before: '{私|わたし}たちは {花|はな}を {育|そだ}てる ',
          answer: 'の',
          after: 'が {得|とく}{意|い}です。',
          distractors: ['な', 'もの', 'を'],
          meaning: {
            vi: 'Chúng tôi giỏi trồng hoa.',
            en: 'We are good at growing flowers.'
          }
        },
        {
          before: '{妹|いもうと}は {絵|え}を ',
          answer: '{描|か}く',
          after: ' のが {上|じょう}{手|ず}です。',
          distractors: ['{描|か}きます', '{描|か}いて', '{描|か}き'],
          meaning: {
            vi: 'Em gái tôi vẽ tranh giỏi.',
            en: 'My younger sister is good at drawing pictures.'
          }
        }
      ],
      title: {
        vi: 'の với tính từ thích/giỏi/dở',
        en: 'の with adjectives for liking and being good or bad at something'
      },
      explanation: {
        vi: 'Thêm の sau động từ khi tính từ nói về một hoạt động: {好|す}き, {嫌|きら}い, {上|じょう}{手|ず}, {下|へ}{手|た}, {得|とく}{意|い}, {苦|にが}{手|て}.',
        en: 'Add の after the verb when the adjective describes an activity: {好|す}き, {嫌|きら}い, {上|じょう}{手|ず}, {下|へ}{手|た}, {得|とく}{意|い}, {苦|にが}{手|て}.'
      },

      examples: [
        {
          ja: '{東|とう}{京|きょう}の {人|ひと}は {歩|ある}く のが {速|はや}いです。',
          meaning: {
            vi: 'Người Tokyo đi bộ nhanh.',
            en: 'People in Tokyo walk fast.'
          }
        },
        {
          ja: '{私|わたし}たちは {花|はな}を {育|そだ}てる のが {得|とく}{意|い}です。',
          meaning: {
            vi: 'Chúng tôi rất giỏi trồng hoa.',
            en: 'We are good at growing flowers.'
          }
        }
      ]
    },
    {
      pattern: 'V-plain の に なれます / {忘|わす}れます',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}を {持|も}って {来|く}る のを {忘|わす}れました。',
          meaning: {
            vi: 'Tôi quên mang bài tập đến.',
            en: 'I forgot to bring my homework.'
          }
        },
        {
          ja: 'はしで {食|た}べる のに {慣|な}れました。',
          meaning: {
            vi: 'Tôi đã quen với việc ăn bằng đũa.',
            en: "I've gotten used to eating with chopsticks."
          }
        }
      ],

      clozes: [
        {
          before: '{車|くるま}の {窓|まど}を {閉|し}める のを ',
          answer: '{忘|わす}れました',
          after: '。',
          distractors: ['{忘|わす}れられました', '{覚|おぼ}えました', '{忘|わす}れません'],
          meaning: {
            vi: 'Tôi quên đóng cửa sổ xe ô tô.',
            en: 'I forgot to close the car window.'
          }
        },
        {
          before: '{電|でん}{気|き}を ',
          answer: '{消|け}す',
          after: ' のを {忘|わす}れました。',
          distractors: ['{消|け}します', '{消|き}えて', '{消|き}えた'],
          meaning: {
            vi: 'Tôi quên tắt đèn.',
            en: 'I forgot to turn off the light.'
          }
        },
        {
          before: '{宿|しゅく}{題|だい}を {出|だ}す',
          answer: 'の',
          after: 'を {忘|わす}れて しまいました。',
          distractors: ['もの', 'ところ', 'ため'],
          meaning: {
            vi: 'Tôi lỡ quên nộp bài tập mất rồi.',
            en: 'Oh no, I forgot to hand in my homework.'
          }
        }
      ],
      title: {
        vi: 'Thói quen với の (なれます, 忘れます)',
        en: 'Getting used to and forgetting with の (なれます, 忘れます)'
      },
      explanation: {
        vi: 'の biến động từ thành danh từ trước {慣|な}れます (quen với, dùng に) và {忘|わす}れます (quên, dùng を).',
        en: 'の turns a verb into a noun before {慣|な}れます (to get used to, with に) and {忘|わす}れます (to forget, with を).'
      },

      examples: [
        {
          ja: '{車|くるま}の {窓|まど}を {閉|し}める のを {忘|わす}れました。',
          meaning: {
            vi: 'Tôi quên đóng cửa sổ ô tô.',
            en: 'I forgot to close the car window.'
          }
        }
      ]
    },
    {
      pattern: '～{知|し}っていますか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんが {会|かい}{社|しゃ}を やめた のを {知|し}って いますか。',
          meaning: {
            vi: 'Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?',
            en: 'Do you know that Mr. Tanaka quit his job at the company?'
          }
        },
        {
          ja: 'はい、{知|し}って います。',
          meaning: {
            vi: 'Có, tôi biết. (trả lời câu "Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?")',
            en: 'Yes, I do. (the answer to "Do you know that Mr. Tanaka quit his job at the company?")'
          }
        },
        {
          ja: 'いいえ、{知|し}りません。',
          meaning: {
            vi: 'Không, tôi không biết. (trả lời câu "Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?")',
            en: 'No, I don\'t. (the answer to "Do you know that Mr. Tanaka quit his job at the company?")'
          }
        }
      ],

      clozes: [
        {
          before: '{宮|みや}{崎|ざき}さんが {赤|あか}ちゃんを {生|う}んだ ',
          answer: 'の',
          after: 'を {知|し}っていますか。',
          distractors: ['もの', 'ところ', 'な'],
          meaning: {
            vi: 'Bạn có biết chị Miyazaki đã sinh em bé không?',
            en: 'Do you know that Ms. Miyazaki had a baby?'
          }
        },
        {
          before: '{駅|えき}の {前|まえ}に {新|あたら}しい {店|みせ}が できた のを ',
          answer: '{知|し}っていますか',
          after: '。',
          distractors: ['{知|し}りますか', '{知|し}らせますか', '{分|わ}かりますか'],
          meaning: {
            vi: 'Bạn có biết trước ga mới mở một cửa hàng không?',
            en: 'Do you know that a new store opened in front of the station?'
          }
        },
        {
          before:
            '「{田|た}{中|なか}さんが {結|けっ}{婚|こん}した のを {知|し}っていますか。」「いいえ、',
          answer: '{知|し}りません',
          after: '。」',
          distractors: ['{知|し}っていません', '{知|し}っています', '{知|し}りませんか'],
          meaning: {
            vi: 'Bạn có biết anh Tanaka đã kết hôn không? - Không, tôi không biết.',
            en: "Do you know that Mr. Tanaka got married? - No, I don't."
          }
        }
      ],
      title: {
        vi: 'Anh/chị có biết...? (知っていますか)',
        en: 'Do you know that...? (知っていますか)'
      },
      explanation: {
        vi: 'Thể thường + の を {知|し}っていますか hỏi người nghe có biết một sự việc không.',
        en: 'Plain form + の を {知|し}っていますか asks whether the listener knows a certain fact.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời: はい、{知|し}っています hoặc いいえ、{知|し}りませんでした.',
          en: "Answer with はい、{知|し}っています (Yes, I do) or いいえ、{知|し}りませんでした (No, I didn't know)."
        },

        examples: [
          {
            ja: '{宮|みや}{崎|ざき}さんが {赤|あか}ちゃんを {生|う}んだ ことを {知|し}っていますか。',
            meaning: {
              vi: 'Anh/chị có biết chị Miyazaki đã sinh em bé không?',
              en: 'Do you know that Ms. Miyazaki had a baby?'
            },

            dialogueGroup: 'qa-38-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '……いいえ、{知|し}りません。いつですか。',
            meaning: {
              vi: '...Không, tôi không biết. Bao giờ cơ?',
              en: "...No, I don't. When was it?"
            },

            dialogueGroup: 'qa-38-4-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'N / V-plain {時|じ}',
      flashcardSentences: [
        {
          ja: '{子|こ}{供|ども}の {時|とき}、よく {川|かわ}で {泳|およ}ぎました。',
          meaning: {
            vi: 'Hồi nhỏ tôi hay bơi ở sông.',
            en: 'When I was a child, I often swam in the river.'
          }
        },
        {
          ja: '{日|に}{本|ほん}へ {来|き}た {時|とき}、{日|に}{本|ほん}{語|ご}が {全|ぜん}{然|ぜん} わかりませんでした。',
          meaning: {
            vi: 'Khi mới đến Nhật, tôi hoàn toàn không hiểu tiếng Nhật.',
            en: "When I came to Japan, I didn't understand Japanese at all."
          }
        }
      ],

      clozes: [
        {
          before: '{初|はじ}めて {日|に}{本|ほん}に ',
          answer: '{来|き}た',
          after: ' {時|とき}は、{何|なに}も わかりませんでした。',
          distractors: ['{来|く}る', '{来|き}て', '{来|き}ます'],
          meaning: {
            vi: 'Lần đầu sang Nhật, tôi chẳng hiểu gì cả.',
            en: "When I first came to Japan, I didn't understand anything."
          }
        },
        {
          before: '{暇|ひま}',
          answer: 'な',
          after: ' {時|とき}、よく {本|ほん}を {読|よ}みます。',
          distractors: ['の', 'だ', 'に'],
          meaning: {
            vi: 'Lúc rảnh tôi hay đọc sách.',
            en: 'When I have free time, I often read books.'
          }
        },
        {
          before: '{子|こ}ども',
          answer: 'の',
          after: ' {時|とき}、よく {海|うみ}で {泳|およ}ぎました。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            vi: 'Hồi nhỏ tôi hay bơi ở biển.',
            en: 'When I was a child, I often swam in the sea.'
          }
        }
      ],
      title: {
        vi: 'Khi (時)',
        en: 'When (時)'
      },
      explanation: {
        vi: '{時|とき} ("khi") đứng sau thể thường hoặc N の. Thì của động từ trước {時|とき} cho biết việc đó đã xong chưa. Ví dụ: {日|に}{本|ほん}に {来|く}る {時|とき} (lúc đang trên đường sang, chưa đến), {日|に}{本|ほん}に {来|き}た {時|とき} (lúc đã đến Nhật). Danh từ thì thêm の. Ví dụ: {小|しょう}{学|がっ}{校|こう}の {時|とき} (hồi học tiểu học).',
        en: '{時|とき} ("when") follows the plain form or N の. The tense of the verb before {時|とき} tells whether that action is already finished. For example: {日|に}{本|ほん}に {来|く}る {時|とき} (on the way to Japan, not there yet), {日|に}{本|ほん}に {来|き}た {時|とき} (after arriving in Japan). A noun takes の. For example: {小|しょう}{学|がっ}{校|こう}の {時|とき} (when I was in elementary school).'
      },

      examples: [
        {
          ja: '{初|はじ}めて {日|に}{本|ほん}に {来|き}た {時|とき}は、{何|なに}も わかりませんでした。',
          meaning: {
            vi: 'Lần đầu sang Nhật tôi chẳng hiểu gì cả.',
            en: "When I first came to Japan, I didn't understand anything."
          }
        }
      ]
    },
    {
      pattern: '～のに',
      flashcardSentences: [
        {
          ja: 'たくさん {勉|べん}{強|きょう}した のに、{試|し}{験|けん}に {落|お}ちました。',
          meaning: {
            vi: 'Tôi đã học rất nhiều vậy mà vẫn trượt kỳ thi.',
            en: 'Even though I studied a lot, I failed the exam.'
          }
        }
      ],
      clozes: [
        {
          before: '{日|にっ}{記|き}を {書|か}き{始|はじ}めた ',
          answer: 'のに',
          after: '、{３日|みっか}で やめました。',
          distractors: ['ので', 'から', 'ために'],
          meaning: {
            vi: 'Đã bắt đầu viết nhật ký vậy mà được 3 ngày tôi đã bỏ.',
            en: 'Even though I started keeping a diary, I gave up after three days.'
          }
        },
        {
          before: '{約|やく}{束|そく}した のに、{彼|かれ}は ',
          answer: '{来|こ}なかった',
          after: '。',
          distractors: ['{来|き}た', '{来|こ}ない', '{来|く}る'],
          meaning: {
            vi: 'Đã hẹn rồi vậy mà anh ấy không đến. (nói thân mật)',
            en: "Even though he promised, he didn't come. (casual)"
          }
        },
        {
          before: 'きょうは {日|にち}{曜|よう}{日|び}',
          answer: 'な',
          after: 'のに、{会|かい}{社|しゃ}へ {行|い}かなければ なりません。',
          distractors: ['だ', 'の', 'で'],
          meaning: {
            vi: 'Hôm nay là chủ nhật vậy mà tôi vẫn phải đi làm.',
            en: 'Even though today is Sunday, I have to go to work.'
          }
        }
      ],
      title: {
        vi: 'Đối lập với のに',
        en: 'Contrast with のに'
      },
      explanation: {
        vi: 'のに nối hai vế khi kết quả trái với mong đợi, thường kèm cảm giác tiếc nuối hay bất mãn.',
        en: 'のに ("even though") joins two clauses when the result is not what you would expect, often with a feeling of regret or frustration.'
      },
      examples: [
        {
          ja: '{日|にっ}{記|き}を {書|か}き{始|はじ}めた のに、{３日|みっか}で やめました。',
          meaning: {
            vi: 'Tôi bắt đầu viết nhật ký, nhưng chỉ ba ngày là bỏ.',
            en: 'I started keeping a diary, but I gave up after just three days.'
          }
        }
      ]
    }
  ]
};
