import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 50 (kenjougo I/II, お/ご します, special humble verbs). */
export const n4Lesson50: Lesson = {
  id: 'lesson-50',
  number: 50,
  title: {
    en: 'Allow me to carry your bag',
    vi: 'Để tôi xách giúp túi cho ạ'
  },
  focus: {
    en: 'Lower your own actions with お/ご 〜 します, special humble verbs, and kenjougo II forms such as 参る and 申す.',
    vi: 'Hạ thấp hành động của mình bằng お/ご 〜 します, động từ khiêm nhường đặc biệt, và 謙譲語 II như 参る, 申す.'
  },
  vocab: [
    {
      word: '{参|まい}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to go, to come (humble of いきます/きます)',
        vi: 'đi, đến (khiêm nhường ngữ của いきます, きます)'
      }
    },
    {
      word: 'おります',
      partOfSpeech: 'verb',
      meaning: { en: 'to be, to stay (humble of います)', vi: 'ở (khiêm nhường ngữ của います)' }
    },
    {
      word: 'いただきます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to eat, to drink, to receive (humble of たべます/のみます/もらいます)',
        vi: 'ăn, uống, nhận (khiêm nhường ngữ của たべます, のみます, もらいます)'
      }
    },
    {
      word: '{申|もう}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to say, to be called ~ (humble of いいます)',
        vi: 'nói, tên là ~ (khiêm nhường ngữ của いいます)'
      }
    },
    {
      word: 'いたします',
      partOfSpeech: 'verb',
      meaning: { en: 'to do (humble of します)', vi: 'làm (khiêm nhường ngữ của します)' }
    },
    {
      word: '{拝|はい}{見|けん}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to see, to look (humble of みます)',
        vi: 'xem (khiêm nhường ngữ của みます)'
      }
    },
    {
      word: '{存|ぞん}じます',
      partOfSpeech: 'verb',
      meaning: { en: 'to know (humble of しります)', vi: 'biết (khiêm nhường ngữ của しります)' }
    },
    {
      word: '{伺|うかが}います',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to ask, to visit (humble of ききます/いきます)',
        vi: 'hỏi, đến thăm (khiêm nhường ngữ của ききます, いきます)'
      }
    },
    {
      word: 'お{目|め}に かかります',
      partOfSpeech: 'verb',
      meaning: { en: 'to meet (humble of あいます)', vi: 'gặp (khiêm nhường ngữ của あいます)' }
    },
    {
      word: 'いれます',
      partOfSpeech: 'verb',
      meaning: { en: 'to pour [coffee]', vi: 'pha [cà phê]' }
    },
    {
      word: '{用|よう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to prepare', vi: 'chuẩn bị sẵn' }
    },
    {
      word: '{私|わたくし}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'I, me (humble of わたし)', vi: 'tôi (khiêm nhường ngữ của わたし)' }
    },
    {
      word: 'ガイド',
      partOfSpeech: 'noun',
      meaning: { en: 'guide, tour guide', vi: 'guide - hướng dẫn viên du lịch' }
    },
    {
      word: 'メールアドレス',
      partOfSpeech: 'noun',
      meaning: { en: 'email address', vi: 'mail address - địa chỉ email' }
    },
    {
      word: 'スケジュール',
      partOfSpeech: 'noun',
      meaning: { en: 'schedule', vi: 'schedule - lịch làm việc' }
    },
    {
      word: 'さ{来|らい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'the week after next', vi: 'tuần sau nữa' }
    },
    {
      word: 'さ{来|らい}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'the month after next', vi: 'tháng sau nữa' }
    },
    {
      word: 'さ{来|らい}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { en: 'the year after next', vi: 'năm sau nữa' }
    },
    {
      word: '{初|はじ}めに',
      partOfSpeech: 'adverb',
      meaning: { en: 'first, to begin with', vi: 'trước hết, đầu tiên' }
    },
    {
      word: '{緊|きん}{張|ちょう}します',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to be nervous', vi: 'hồi hộp' }
    },
    {
      word: '{賞|しょう}{金|きん}',
      partOfSpeech: 'noun',
      meaning: { en: 'prize money', vi: 'tiền thưởng' }
    },
    {
      word: 'きりん',
      partOfSpeech: 'noun',
      meaning: { en: 'giraffe', vi: 'hươu cao cổ' }
    },
    {
      word: 'ころ',
      partOfSpeech: 'noun',
      meaning: { en: 'time, when (childhood ~)', vi: 'lúc, thời (nhỏ ~)' }
    },
    {
      word: '{叶|かな}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to come true [dream ~]', vi: 'thành hiện thực [mơ ước ~]' }
    },
    {
      word: '{応|おう}{援|えん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to support, to cheer on', vi: 'động viên' }
    },
    {
      word: '{心|こころ}から',
      partOfSpeech: 'adverb',
      meaning: { en: 'from the heart, sincerely', vi: 'từ đáy lòng' }
    },
    {
      word: '{感|かん}{謝|しゃ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to thank, to express gratitude', vi: 'cảm ơn' }
    },
    {
      word: 'お{礼|れい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'thanks, gratitude', vi: 'cảm ơn, lời cảm ơn' }
    },
    {
      word: '{迷|めい}{惑|わく}を かけます',
      partOfSpeech: 'verb',
      meaning: { en: 'to cause trouble', vi: 'làm phiền' }
    },
    {
      word: '{生|い}かします',
      partOfSpeech: 'verb',
      meaning: { en: 'to make good use of', vi: 'phát huy' }
    }
  ],
  phrases: [
    {
      word: 'お{元|げん}{気|き}で いらっしゃいますか。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'How are you? (honorific)',
        vi: 'Anh/Chị có khỏe không ạ? (kính ngữ của お元気ですか)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson50-speech',
      title: { en: 'Thanking supporters', vi: 'Cảm ơn từ đáy lòng' },
      speakers: [
        { id: 'host', name: '司会', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'host',
          ja: '{優|ゆう}{勝|しょう} おめでとう ございます。スピーチ、とても よかったです。',
          meaning: {
            en: 'Congratulations on winning. Your speech was excellent.',
            vi: 'Xin chúc mừng anh đã giành giải nhất. Bài nói chuyện của anh rất tuyệt vời.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとう ございます。',
          meaning: { en: 'Thank you.', vi: 'Cảm ơn anh.' }
        },
        {
          speakerId: 'host',
          ja: 'その とき、{緊|きん}{張|ちょう}しましたか。',
          meaning: { en: 'Were you nervous then?', vi: 'Lúc đó anh có hồi hộp lắm không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、とても {緊|きん}{張|ちょう}しました。',
          meaning: { en: 'Yes, I was very nervous.', vi: 'Có, tôi đã rất hồi hộp.' }
        },
        {
          speakerId: 'host',
          ja: '{練|れん}{習|しゅう}は {大|たい}{変|へん} でしたか。',
          meaning: { en: 'Was practice difficult?', vi: 'Anh luyện tập có vất vả không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{仕|し}{事|ごと}が {忙|いそが}しいので、あまり {時|じ}{間|かん}が ありませんでした。',
          meaning: {
            en: 'Yes. Work was busy, so I did not have much time.',
            vi: 'Vâng. Vì công việc bận nên không có mấy thời gian để luyện tập.'
          }
        },
        {
          speakerId: 'host',
          ja: '{賞|しょう}{金|きん}は {何|なに}に {使|つか}いますか。',
          meaning: {
            en: 'What will you use the prize money for?',
            vi: 'Anh sẽ dùng tiền thưởng vào việc gì?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ええと…… {動|どう}{物|ぶつ}が {好|す}きで、{小|ちい}さい ころから アフリカへ {行|い}きたいと {思|おも}っていました。',
          meaning: {
            en: 'Well... I like animals, and since I was small I wanted to go to Africa.',
            vi: 'À... Tôi thích động vật, và từ nhỏ tôi đã mơ ước được đi châu Phi.'
          }
        },
        {
          speakerId: 'host',
          ja: 'アフリカへ {行|い}かれるんですね。',
          meaning: { en: 'So you will go to Africa.', vi: 'Thế là anh sẽ đi châu Phi à?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{自|し}{然|ぜん}の {中|なか}で きりんや ゾウを {見|み}たいです。',
          meaning: {
            en: 'Yes. I want to see giraffes and elephants in nature.',
            vi: 'Vâng. Tôi muốn được ngắm hươu cao cổ và voi trong khung cảnh thiên nhiên ở châu Phi.'
          }
        },
        {
          speakerId: 'host',
          ja: '{子|こ}どもの ころの {夢|ゆめ}が {叶|かな}いますね。',
          meaning: {
            en: 'Your childhood dream will come true.',
            vi: 'Ước mơ thời nhỏ của anh sẽ trở thành hiện thực nhỉ.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。とても うれしいです。{心|こころ}から {応|おう}{援|えん}して くださった {皆|みな}さんに {感|かん}{謝|しゃ} いたします。ありがとう ございました。',
          meaning: {
            en: 'Yes. I am very happy. I thank everyone who supported me from the heart. Thank you all.',
            vi: 'Vâng. Tôi rất vui. Từ đáy lòng mình tôi xin cảm ơn tất cả mọi người đã động viên tôi. Xin cảm ơn mọi người.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'お/ご 〜 します (kenjougo I)',
      flashcardSentences: [
        {
          ja: '{荷|に}{物|もつ}を お{持|も}ち します。',
          meaning: {
            en: 'Let me carry your bags. (humble)',
            vi: 'Để tôi mang hành lý giúp ạ. (khiêm nhường)'
          }
        }
      ],
      clozes: [
        {
          before: '{江|え}{戸|ど}{東|とう}{京|きょう}{博|はく}{物|ぶつ}{館|かん}へ ',
          answer: 'ご',
          after: '{案|あん}{内|ない}します。',
          distractors: ['お', 'おご', 'おん'],
          meaning: {
            en: 'I will show you to the Edo-Tokyo Museum. (humble)',
            vi: 'Tôi xin dẫn quý khách đến bảo tàng Edo-Tokyo. (khiêm nhường)'
          }
        },
        {
          before: '{重|おも}そうですね。お',
          answer: '{持|も}ち',
          after: ' しましょうか。',
          distractors: ['{持|も}って', '{持|も}つ', '{持|も}た'],
          meaning: {
            en: 'That looks heavy. Shall I carry it for you? (humble)',
            vi: 'Trông nặng nhỉ. Để tôi xách giúp nhé? (khiêm nhường)'
          }
        },
        {
          before: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'ください', 'されます'],
          meaning: {
            en: "First, I'll explain today's schedule. (humble)",
            vi: 'Trước tiên, tôi xin giải thích lịch trình hôm nay. (khiêm nhường)'
          }
        }
      ],
      highlights: ['お', 'ご', 'し'],
      title: { en: 'Humble verbs (お/ご 〜 します)', vi: 'Khiêm nhường ngữ I (お/ご 〜 します)' },
      explanation: {
        en: 'Kenjougo I ({謙|けん}{譲|じょう}{語|ご} I) lowers your own actions toward the listener: Group I/II お + masu-stem + します; Group III ご + noun + します. Not used with one-syllable stems (みます) or verbs with special humble forms. Some Group III verbs take お ({電|でん}{話|わ}します, {約|やく}{束|そく}します).',
        vi: '{謙|けん}{譲|じょう}{語|ご} I hạ thấp hành động của mình với người nghe: nhóm I/II dùng お + thân ます + します, nhóm III dùng ご + danh từ + します. Không dùng với thân một âm tiết (みます) hoặc động từ có dạng khiêm nhường riêng. Một số nhóm III dùng お ({電|でん}{話|わ}します, {約|やく}{束|そく}します).'
      },

      examples: [
        {
          ja: '{江|え}{戸|ど}{東|とう}{京|きょう} {博|はく}{物|ぶつ}{館|かん}へ ご{案|あん}{内|ない}します。',
          meaning: {
            en: 'We will guide you to the Edo-Tokyo Museum.',
            vi: 'Chúng tôi sẽ dẫn các vị đến Bảo tàng Edo-Tokyo.'
          }
        },
        {
          ja: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}します。',
          meaning: {
            en: 'First, I will explain the schedule for today.',
            vi: 'Trước hết, tôi sẽ giải thích lịch làm việc hôm nay.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{重|おも}そうですね。お{持|も}ち しましょうか。',
            meaning: {
              en: 'That looks heavy. Shall I carry it for you?',
              vi: 'Trông có vẻ nặng quá nhỉ. Để tôi mang giúp anh/chị nhé?'
            },

            dialogueGroup: 'qa-50-1-1'
          },
          {
            ja: 'ありがとうございます。お{願|ねが}いします。',
            meaning: { en: 'Thank you. Yes, please.', vi: 'Cảm ơn anh. Nhờ anh vậy.' },

            dialogueGroup: 'qa-50-1-1'
          }
        ]
      }
    },
    {
      pattern: 'Special humble verbs',
      flashcardSentences: [
        {
          ja: '{先|せん}{生|せい}の {写|しゃ}{真|しん}を {拝|はい}{見|けん}しました。',
          meaning: {
            en: "I had the honor of seeing the teacher's photos. (humble)",
            vi: 'Tôi đã được xem ảnh của thầy. (khiêm nhường)'
          }
        },
        {
          ja: 'あした {先|せん}{生|せい}の お{宅|たく}に {伺|うかが}います。',
          meaning: {
            en: "Tomorrow I will visit my teacher's home. (humble)",
            vi: 'Ngày mai tôi sẽ đến thăm nhà thầy. (khiêm nhường)'
          }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}の {奥|おく}{様|さま}に お{目|め}に ',
          answer: 'かかりました',
          after: '。',
          distractors: ['なりました', 'いたしました', 'いらっしゃいました'],
          meaning: {
            en: "I met the president's wife. (humble)",
            vi: 'Tôi đã được gặp phu nhân giám đốc. (khiêm nhường)'
          }
        },
        {
          before: 'あした {手|て}{伝|つだ}いに ',
          answer: '{伺|うかが}います',
          after: '。',
          distractors: ['いらっしゃいます', 'おいでに なります', '{召|め}し{上|あ}がります'],
          meaning: {
            en: "I'll come to help tomorrow. (humble)",
            vi: 'Ngày mai tôi sẽ đến giúp ạ. (khiêm nhường)'
          }
        },
        {
          before: '{先|せん}{生|せい}の {本|ほん}を ',
          answer: '{拝|はい}{見|けん}しました',
          after: '。',
          distractors: [
            'ご{覧|らん}に なりました',
            '{見|み}られました',
            'お{見|み}えに なりました'
          ],
          meaning: {
            en: "I had a look at the professor's book. (humble)",
            vi: 'Tôi đã được xem sách của thầy. (khiêm nhường)'
          }
        }
      ],
      highlights: ['目', 'かか', '伺', '拝', '存'],
      title: { en: 'Special humble verbs', vi: 'Động từ khiêm nhường đặc biệt' },
      explanation: {
        en: 'Some verbs have dedicated humble forms instead of お/ご 〜 します: あいます→お{目|め}にかかります, いきます/きます/ききます→{伺|うかが}います, みます→{拝|はい}{見|けん}します, しります→{存|ぞん}じます, たべます/のみます/もらいます→いただきます.',
        vi: 'Một số động từ có dạng khiêm nhường riêng: あいます→お{目|め}にかかります, いきます/きます/ききます→{伺|うかが}います, みます→{拝|はい}{見|けん}します, しります→{存|ぞん}じます, たべます/のみます/もらいます→いただきます.'
      },

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}の {奥|おく}{様|さま}に お{目|め}に かかりました。',
          meaning: {
            en: 'I had the honor of meeting the wife of the president.',
            vi: 'Tôi đã gặp vợ giám đốc.'
          }
        },
        {
          ja: 'あした {手|て}{伝|つだ}いに {伺|うかが}います。',
          meaning: { en: 'I will come to help tomorrow.', vi: 'Ngày mai tôi sẽ đến giúp ạ.' }
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}る, {申|もう}す, いたす, おります)',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {東|とう}{京|きょう}に {住|す}んで おります。',
          meaning: { en: 'I live in Tokyo. (humble)', vi: 'Tôi sống ở Tokyo ạ. (khiêm nhường)' }
        },
        {
          ja: '{私|わたし}は ミラーと {申|もう}します。',
          meaning: { en: 'My name is Miller. (humble)', vi: 'Tôi tên là Miller. (khiêm nhường)' }
        },
        {
          ja: '{来|らい}{週|しゅう} {東|とう}{京|きょう}へ {参|まい}ります。',
          meaning: {
            en: 'I will go to Tokyo next week. (humble)',
            vi: 'Tuần sau tôi sẽ đi đến Tokyo. (khiêm nhường)'
          }
        }
      ],

      clozes: [
        {
          before: 'わたくしは ミラーと ',
          answer: '{申|もう}します',
          after: '。',
          distractors: ['おっしゃいます', '{言|い}われます', 'いたします'],
          meaning: { en: 'My name is Miller. (humble)', vi: 'Tôi tên là Miller. (khiêm nhường)' }
        },
        {
          before: 'アメリカから ',
          answer: '{参|まい}りました',
          after: '。',
          distractors: ['いらっしゃいました', '{来|こ}られました', 'おいでに なりました'],
          meaning: { en: 'I came from America. (humble)', vi: 'Tôi đến từ Mỹ. (khiêm nhường)' }
        },
        {
          before: '{父|ちち}は いま {大|おお}{阪|さか}に ',
          answer: 'おります',
          after: '。',
          distractors: ['いらっしゃいます', 'ございます', 'まいります'],
          meaning: {
            en: 'My father is in Osaka now. (humble)',
            vi: 'Bố tôi hiện đang ở Osaka. (khiêm nhường)'
          }
        }
      ],
      highlights: ['参', '申', 'いた', 'おり'],
      title: { en: 'Humble verbs II (参る, 申す)', vi: 'Khiêm nhường ngữ II (参る, 申す)' },
      explanation: {
        en: 'Kenjougo II ({謙|けん}{譲|じょう}{語|ご} II) politely describes your own actions to the listener: いきます/きます→{参|まい}ります, いいます→{申|もう}します, します→いたします, います→おります. Use these when speaking about yourself to someone you respect.',
        vi: '{謙|けん}{譲|じょう}{語|ご} II mô tả lịch sự hành vi của bản thân với người nghe: いきます/きます→{参|まい}ります, いいます→{申|もう}します, します→いたします, います→おります. Dùng khi nói về mình với người cần kính trọng.'
      },

      examples: [
        {
          ja: 'わたくしは ミラーと {申|もう}します。',
          meaning: { en: 'My name is Miller.', vi: 'Tôi tên là Miller.' }
        },
        {
          ja: 'アメリカから {参|まい}りました。',
          meaning: { en: 'I came from America.', vi: 'Tôi đến từ Mỹ.' }
        },
        {
          ja: '{失|しつ}{礼|れい} いたします。',
          meaning: { en: 'Excuse me. (humble farewell)', vi: 'Xin phép ạ.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson50-thanks',
      title: { en: 'A thank-you letter', vi: 'Thư cảm ơn' },
      titleJa: 'お{礼|れい}の {手|て}{紙|がみ}',

      lines: [
        {
          ja: '{皆|みな}{様|さま}、お{元|げん}{気|き}で いらっしゃいますか。',
          meaning: {
            en: 'Dear all, I hope you are well.',
            vi: 'Kính gửi mọi người, mọi người vẫn khỏe chứ ạ?'
          }
        },
        {
          ja: '{先|せん}{月|げつ} {日|に}{本|ほん}で {研|けん}{修|しゅう}を した とき、{大|たい}{変|へん} お{世|せ}{話|わ}に なりました。',
          meaning: {
            en: 'Thank you so much for looking after me during my training in Japan last month.',
            vi: 'Tháng trước khi thực tập ở Nhật, tôi đã được mọi người giúp đỡ rất nhiều.'
          }
        },
        {
          ja: '{工|こう}{場|じょう}を ご{案|あん}{内|ない} いただいて、たくさんの ことを {学|まな}びました。',
          meaning: {
            en: 'You kindly showed me around the factory, and I learned a great deal.',
            vi: 'Được mọi người dẫn đi tham quan nhà máy, tôi đã học được rất nhiều điều.'
          }
        },
        {
          ja: 'さ{来|らい}{週|しゅう}、{出|しゅっ}{張|ちょう}で また {東|とう}{京|きょう}へ {参|まい}ります。',
          meaning: {
            en: 'The week after next I will come to Tokyo again on business.',
            vi: 'Tuần sau nữa tôi sẽ lại đến Tokyo công tác.'
          }
        },
        {
          ja: 'その {時|とき}、ぜひ ごあいさつに {伺|うかが}いたいと {思|おも}っております。',
          meaning: {
            en: 'I would very much like to visit you then to say hello.',
            vi: 'Khi đó tôi rất mong được đến chào hỏi mọi người.'
          }
        },
        {
          ja: '{心|こころ}から お{礼|れい}を {申|もう}し{上|あ}げます。',
          meaning: { en: 'Thank you from the bottom of my heart.', vi: 'Xin chân thành cảm ơn.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What did the writer do in Japan last month?',
            vi: 'Tháng trước người viết đã làm gì ở Nhật?'
          },
          ja: 'この {人|ひと}は {先|せん}{月|げつ} {日|に}{本|ほん}で {何|なに}を しましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Training', vi: 'Thực tập' },
              ja: '{研|けん}{修|しゅう}'
            },
            {
              id: 'b',
              label: { en: 'Sightseeing', vi: 'Du lịch' },
              ja: '{旅|りょ}{行|こう}'
            },
            {
              id: 'c',
              label: { en: 'A wedding', vi: 'Đám cưới' },
              ja: '{結|けっ}{婚|こん}{式|しき}'
            },
            {
              id: 'd',
              label: { en: 'Moving house', vi: 'Chuyển nhà' },
              ja: '{引|ひ}っ{越|こ}し'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What will the writer do the week after next?',
            vi: 'Tuần sau nữa người viết sẽ làm gì?'
          },
          ja: 'さ{来|らい}{週|しゅう} {何|なに}を する {予|よ}{定|てい}ですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Come to Tokyo on business', vi: 'Đến Tokyo công tác' },
              ja: '{出|しゅっ}{張|ちょう}で {東|とう}{京|きょう}へ {行|い}く'
            },
            {
              id: 'b',
              label: { en: 'Go back to their country', vi: 'Về nước' },
              ja: '{国|くに}へ {帰|かえ}る'
            },
            {
              id: 'c',
              label: { en: 'Build a factory', vi: 'Xây nhà máy' },
              ja: '{工|こう}{場|じょう}を {作|つく}る'
            },
            {
              id: 'd',
              label: { en: 'Get married', vi: 'Kết hôn' },
              ja: '{結|けっ}{婚|こん}する'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'steps',
      title: { en: 'Envelope and postcard addresses', vi: 'Cách viết trên phong bì và bưu thiếp' },
      intro: {
        en: '封筒・はがきのあて名 - how to write the addressee on envelopes and postcards.',
        vi: '封筒・はがきのあて名 - cách viết tên và địa chỉ người nhận trên phong bì và bưu thiếp.'
      },
      steps: [
        {
          text: {
            en: 'On the front, write the postcode (in red boxes), address, and recipient name with 様.',
            vi: 'Mặt trước viết mã bưu điện (trong ô đỏ), địa chỉ, và họ tên người nhận kèm 様.'
          }
        },
        {
          text: {
            en: 'On the back, write your own address and name as the sender.',
            vi: 'Mặt sau viết địa chỉ và tên người gửi.'
          }
        },
        {
          text: {
            en: 'On a postcard to your own teacher, write 先生 instead of 様 after the name.',
            vi: 'Trên bưu thiếp gửi thầy cô của mình, dùng 先生 thay cho 様 sau tên.'
          }
        }
      ]
    },
    {
      kind: 'address',
      title: { en: 'Sample recipient address', vi: 'Mẫu địa chỉ người nhận' },
      intro: {
        en: 'Japanese mail is written top to bottom on the front; the postcode goes in the red boxes.',
        vi: 'Thư viết từ trên xuống ở mặt trước, mã bưu điện ghi trong ô đỏ.'
      },
      sample: {
        ja: '〒530-0001\n{大|おお}{阪|さか}{府|ふ}{大|おお}{阪|さか}{市|し}{北|きた}{区|く}{梅|うめ}{田|だ}5-7-15\n{松|まつ}{本|もと} {正|ただし} {様|さま}'
      },
      parts: [
        { label: { en: 'Postcode', vi: 'Mã bưu điện' }, ja: '〒530-0001' },
        {
          label: { en: 'Prefecture', vi: 'Tỉnh' },
          ja: '{大|おお}{阪|さか}{府|ふ}'
        },
        {
          label: { en: 'City', vi: 'Thành phố' },
          ja: '{大|おお}{阪|さか}{市|し}'
        },
        {
          label: { en: 'Ward', vi: 'Quận' },
          ja: '{北|きた}{区|く}'
        },
        {
          label: { en: 'District / block', vi: 'Khu phố' },
          ja: '{梅|うめ}{田|だ}5-7-15'
        },
        {
          label: { en: 'Name + 様', vi: 'Họ tên + 様' },
          ja: '{松|まつ}{本|もと} {正|ただし} {様|さま}'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: '{江|え}{戸|ど}{東|とう}{京|きょう} {博|はく}{物|ぶつ}{館|かん}',
          partOfSpeech: 'noun',
          meaning: { en: 'Edo-Tokyo Museum', vi: 'Bảo tàng Edo Tokyo' }
        },
        {
          word: 'ミュンヘン',
          partOfSpeech: 'noun',
          meaning: { en: 'Munich, Germany', vi: 'München (Đức)' }
        }
      ]
    }
  ]
};
