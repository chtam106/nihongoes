import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 50 (kenjougo I/II, お/ご します, special humble verbs). */
export const n4Lesson50: Lesson<Bilingual> = {
  id: 'lesson-50',
  number: 50,
  title: {
    vi: 'Để tôi xách giúp túi cho ạ',
    en: 'Let me carry your bag'
  },
  focus: {
    vi: 'Hạ thấp hành động của mình bằng お/ご 〜 します, động từ khiêm nhường đặc biệt, và 謙譲語 II như 参る, 申す.',
    en: 'Speak humbly about your own actions with お/ご 〜 します, special humble verbs, and 謙譲語 II (humble language II) such as 参る and 申す.'
  },
  vocab: [
    {
      word: '{参|まい}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi, đến (khiêm nhường ngữ của いきます, きます)',
        en: 'to go, to come (humble form of いきます, きます)'
      }
    },
    {
      word: 'おります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ở (khiêm nhường ngữ của います)',
        en: 'to be (somewhere) (humble form of います)'
      }
    },
    {
      word: 'いただきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ăn, uống, nhận (khiêm nhường ngữ của たべます, のみます, もらいます)',
        en: 'to eat, to drink, to receive (humble form of たべます, のみます, もらいます)'
      }
    },
    {
      word: '{申|もう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nói, tên là ~ (khiêm nhường ngữ của いいます)',
        en: 'to say, to be called ~ (humble form of いいます)'
      }
    },
    {
      word: 'いたします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm (khiêm nhường ngữ của します)',
        en: 'to do (humble form of します)'
      }
    },
    {
      word: '{拝|はい}{見|けん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xem (khiêm nhường ngữ của みます)',
        en: 'to see, to look at (humble form of みます)'
      }
    },
    {
      word: '{存|ぞん}じます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'biết (khiêm nhường ngữ của しります)',
        en: 'to know (humble form of しります)'
      }
    },
    {
      word: '{伺|うかが}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hỏi, đến thăm (khiêm nhường ngữ của ききます, いきます)',
        en: 'to ask, to visit (humble form of ききます, いきます)'
      }
    },
    {
      word: 'お{目|め}に かかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gặp (khiêm nhường ngữ của あいます)',
        en: 'to meet (humble form of あいます)'
      }
    },
    {
      word: 'いれます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'pha [cà phê]',
        en: 'to make [coffee]'
      }
    },
    {
      word: '{用|よう}{意|い}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chuẩn bị sẵn',
        en: 'to prepare in advance, to have (something) ready'
      }
    },
    {
      word: '{私|わたくし}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'tôi (khiêm nhường ngữ của わたし)',
        en: 'I, me (humble form of わたし)'
      }
    },
    {
      word: 'ガイド',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'guide - hướng dẫn viên du lịch',
        en: 'tour guide'
      }
    },
    {
      word: 'メールアドレス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mail address - địa chỉ email',
        en: 'email address'
      }
    },
    {
      word: 'スケジュール',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'schedule - lịch làm việc',
        en: 'schedule'
      }
    },
    {
      word: 'さ{来|らい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tuần sau nữa',
        en: 'the week after next'
      }
    },
    {
      word: 'さ{来|らい}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tháng sau nữa',
        en: 'the month after next'
      }
    },
    {
      word: 'さ{来|らい}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'năm sau nữa',
        en: 'the year after next'
      }
    },
    {
      word: '{初|はじ}めに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trước hết, đầu tiên',
        en: 'first, to begin with'
      }
    },
    {
      word: '{緊|きん}{張|ちょう}します',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'hồi hộp',
        en: 'to be nervous'
      }
    },
    {
      word: '{賞|しょう}{金|きん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền thưởng',
        en: 'prize money'
      }
    },
    {
      word: 'きりん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hươu cao cổ',
        en: 'giraffe'
      }
    },
    {
      word: 'ころ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lúc, thời (nhỏ ~)',
        en: 'the time when ~ (as in "when I was little")'
      }
    },
    {
      word: '{叶|かな}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thành hiện thực [mơ ước ~]',
        en: 'to come true [a dream ~]'
      }
    },
    {
      word: '{応|おう}{援|えん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'động viên',
        en: 'to support, to cheer on'
      }
    },
    {
      word: '{心|こころ}から',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'từ đáy lòng',
        en: "from the bottom of one's heart"
      }
    },
    {
      word: '{感|かん}{謝|しゃ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cảm ơn',
        en: 'to thank, to be grateful'
      }
    },
    {
      word: 'お{礼|れい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cảm ơn, lời cảm ơn',
        en: 'thanks, words of thanks'
      }
    },
    {
      word: '{迷|めい}{惑|わく}を かけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm phiền',
        en: 'to cause trouble, to bother (someone)'
      }
    },
    {
      word: '{生|い}かします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'phát huy',
        en: 'to make good use of'
      }
    }
  ],
  phrases: [
    {
      word: 'お{元|げん}{気|き}で いらっしゃいますか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị có khỏe không ạ? (kính ngữ của お元気ですか)',
        en: 'How are you? (respectful form of お元気ですか)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson50-speech',
      title: {
        vi: 'Cảm ơn từ đáy lòng',
        en: 'Thank you from the bottom of my heart'
      },
      speakers: [
        {
          id: 'host',
          name: '司会',
          gender: 'female'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'host',
          ja: '{優|ゆう}{勝|しょう} おめでとう ございます。スピーチ、とても よかったです。',
          meaning: {
            vi: 'Xin chúc mừng anh đã giành giải nhất. Bài nói chuyện của anh rất tuyệt vời.',
            en: 'Congratulations on winning first prize. Your speech was wonderful.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとう ございます。',
          meaning: {
            vi: 'Cảm ơn anh.',
            en: 'Thank you.'
          }
        },
        {
          speakerId: 'host',
          ja: 'その とき、{緊|きん}{張|ちょう}しましたか。',
          meaning: {
            vi: 'Lúc đó anh có hồi hộp lắm không?',
            en: 'Were you nervous then?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、とても {緊|きん}{張|ちょう}しました。',
          meaning: {
            vi: 'Có, tôi đã rất hồi hộp.',
            en: 'Yes, I was very nervous.'
          }
        },
        {
          speakerId: 'host',
          ja: '{練|れん}{習|しゅう}は {大|たい}{変|へん} でしたか。',
          meaning: {
            vi: 'Anh luyện tập có vất vả không?',
            en: 'Was it hard to practice?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{仕|し}{事|ごと}が {忙|いそが}しいので、あまり {時|じ}{間|かん}が ありませんでした。',
          meaning: {
            vi: 'Vâng. Vì công việc bận nên không có mấy thời gian để luyện tập.',
            en: "Yes. I was busy with work, so I didn't have much time."
          }
        },
        {
          speakerId: 'host',
          ja: '{賞|しょう}{金|きん}は {何|なに}に {使|つか}いますか。',
          meaning: {
            vi: 'Anh sẽ dùng tiền thưởng vào việc gì?',
            en: 'What will you use the prize money for?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ええと…… {動|どう}{物|ぶつ}が {好|す}きで、{小|ちい}さい ころから アフリカへ {行|い}きたいと {思|おも}っていました。',
          meaning: {
            vi: 'À... Tôi thích động vật, và từ nhỏ tôi đã mơ ước được đi châu Phi.',
            en: "Well... I like animals, and I've wanted to go to Africa since I was little."
          }
        },
        {
          speakerId: 'host',
          ja: 'アフリカへ {行|い}かれるんですね。',
          meaning: {
            vi: 'Thế là anh sẽ đi châu Phi à?',
            en: "So you're going to Africa?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{自|し}{然|ぜん}の {中|なか}で きりんや ゾウを {見|み}たいです。',
          meaning: {
            vi: 'Vâng. Tôi muốn được ngắm hươu cao cổ và voi trong khung cảnh thiên nhiên ở châu Phi.',
            en: 'Yes. I want to see giraffes and elephants in the wild.'
          }
        },
        {
          speakerId: 'host',
          ja: '{子|こ}どもの ころの {夢|ゆめ}が {叶|かな}いますね。',
          meaning: {
            vi: 'Ước mơ thời nhỏ của anh sẽ trở thành hiện thực nhỉ.',
            en: 'Your childhood dream is going to come true.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。とても うれしいです。{心|こころ}から {応|おう}{援|えん}して くださった {皆|みな}さんに {感|かん}{謝|しゃ} いたします。ありがとう ございました。',
          meaning: {
            vi: 'Vâng. Tôi rất vui. Từ đáy lòng mình tôi xin cảm ơn tất cả mọi người đã động viên tôi. Xin cảm ơn mọi người.',
            en: "Yes. I'm very happy. From the bottom of my heart, I'd like to thank everyone who supported me. Thank you very much."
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
            vi: 'Để tôi mang hành lý giúp ạ. (khiêm nhường)',
            en: 'Let me carry your luggage. (humble)'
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
            vi: 'Tôi xin dẫn quý khách đến bảo tàng Edo-Tokyo. (khiêm nhường)',
            en: 'I will take you to the Edo-Tokyo Museum. (humble)'
          }
        },
        {
          before: '{重|おも}そうですね。お',
          answer: '{持|も}ち',
          after: ' しましょうか。',
          distractors: ['{持|も}って', '{持|も}つ', '{持|も}た'],
          meaning: {
            vi: 'Trông nặng nhỉ. Để tôi xách giúp nhé? (khiêm nhường)',
            en: 'That looks heavy. Shall I carry it for you? (humble)'
          }
        },
        {
          before: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'ください', 'されます'],
          meaning: {
            vi: 'Trước tiên, tôi xin giải thích lịch trình hôm nay. (khiêm nhường)',
            en: "First, I will explain today's schedule. (humble)"
          }
        }
      ],
      title: {
        vi: 'Khiêm nhường ngữ I (お/ご 〜 します)',
        en: 'Humble language I (お/ご 〜 します)'
      },
      explanation: {
        vi: '{謙|けん}{譲|じょう}{語|ご} I hạ thấp hành động của mình với người nghe: nhóm I/II dùng お + thân ます + します, nhóm III dùng ご + danh từ + します. Không dùng với thân một âm tiết (みます) hoặc động từ có dạng khiêm nhường riêng. Một số nhóm III dùng お ({電|でん}{話|わ}します, {約|やく}{束|そく}します).',
        en: '{謙|けん}{譲|じょう}{語|ご} I (humble language I) lowers your own action to show respect to the person it is for. Group 1 and 2 verbs use お + ます stem + します, and Group 3 verbs use ご + noun + します. Do not use it with stems of one syllable (みます) or with verbs that have their own humble form. Some Group 3 verbs take お ({電|でん}{話|わ}します, {約|やく}{束|そく}します).'
      },

      examples: [
        {
          ja: '{江|え}{戸|ど}{東|とう}{京|きょう} {博|はく}{物|ぶつ}{館|かん}へ ご{案|あん}{内|ない}します。',
          meaning: {
            vi: 'Chúng tôi sẽ dẫn các vị đến Bảo tàng Edo-Tokyo.',
            en: 'We will take you to the Edo-Tokyo Museum.'
          }
        },
        {
          ja: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}します。',
          meaning: {
            vi: 'Trước hết, tôi sẽ giải thích lịch làm việc hôm nay.',
            en: "First, I will explain today's schedule."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{重|おも}そうですね。お{持|も}ち しましょうか。',
            meaning: {
              vi: 'Trông có vẻ nặng quá nhỉ. Để tôi mang giúp anh/chị nhé?',
              en: 'That looks heavy. Shall I carry it for you?'
            },

            dialogueGroup: 'qa-50-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ありがとうございます。お{願|ねが}いします。',
            meaning: {
              vi: 'Cảm ơn anh. Nhờ anh vậy.',
              en: 'Thank you. Yes, please.'
            },

            dialogueGroup: 'qa-50-1-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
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
            vi: 'Tôi đã được xem ảnh của thầy. (khiêm nhường)',
            en: "I saw the teacher's photos. (humble)"
          }
        },
        {
          ja: 'あした {先|せん}{生|せい}の お{宅|たく}に {伺|うかが}います。',
          meaning: {
            vi: 'Ngày mai tôi sẽ đến thăm nhà thầy. (khiêm nhường)',
            en: "I will visit the teacher's home tomorrow. (humble)"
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
            vi: 'Tôi đã được gặp phu nhân giám đốc. (khiêm nhường)',
            en: "I met the company president's wife. (humble)"
          }
        },
        {
          before: 'あした {手|て}{伝|つだ}いに ',
          answer: '{伺|うかが}います',
          after: '。',
          distractors: ['いらっしゃいます', 'おいでに なります', '{召|め}し{上|あ}がります'],
          meaning: {
            vi: 'Ngày mai tôi sẽ đến giúp ạ. (khiêm nhường)',
            en: 'I will come to help tomorrow. (humble)'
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
            vi: 'Tôi đã được xem sách của thầy. (khiêm nhường)',
            en: "I looked at the teacher's book. (humble)"
          }
        }
      ],
      title: {
        vi: 'Động từ khiêm nhường đặc biệt',
        en: 'Special humble verbs'
      },
      explanation: {
        vi: 'Một số động từ có dạng khiêm nhường riêng: あいます→お{目|め}にかかります, いきます/きます/ききます→{伺|うかが}います, みます→{拝|はい}{見|けん}します, しります→{存|ぞん}じます, たべます/のみます/もらいます→いただきます.',
        en: 'Some verbs have their own humble form: あいます→お{目|め}にかかります, いきます/きます/ききます→{伺|うかが}います, みます→{拝|はい}{見|けん}します, しります→{存|ぞん}じます, たべます/のみます/もらいます→いただきます.'
      },

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}の {奥|おく}{様|さま}に お{目|め}に かかりました。',
          meaning: {
            vi: 'Tôi đã gặp vợ giám đốc.',
            en: "I met the company president's wife."
          }
        },
        {
          ja: 'あした {手|て}{伝|つだ}いに {伺|うかが}います。',
          meaning: {
            vi: 'Ngày mai tôi sẽ đến giúp ạ.',
            en: 'I will come to help tomorrow.'
          }
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}る, {申|もう}す, いたす, おります)',
      flashcardSentences: [
        {
          ja: '{私|わたし}は {東|とう}{京|きょう}に {住|す}んで おります。',
          meaning: {
            vi: 'Tôi sống ở Tokyo ạ. (khiêm nhường)',
            en: 'I live in Tokyo. (humble)'
          }
        },
        {
          ja: '{私|わたし}は ミラーと {申|もう}します。',
          meaning: {
            vi: 'Tôi tên là Miller. (khiêm nhường)',
            en: 'My name is Miller. (humble)'
          }
        },
        {
          ja: '{来|らい}{週|しゅう} {東|とう}{京|きょう}へ {参|まい}ります。',
          meaning: {
            vi: 'Tuần sau tôi sẽ đi đến Tokyo. (khiêm nhường)',
            en: 'I will go to Tokyo next week. (humble)'
          }
        }
      ],

      clozes: [
        {
          before: 'わたくしは ミラーと ',
          answer: '{申|もう}します',
          after: '。',
          distractors: ['おっしゃいます', '{言|い}われます', 'いたします'],
          meaning: {
            vi: 'Tôi tên là Miller. (khiêm nhường)',
            en: 'My name is Miller. (humble)'
          }
        },
        {
          before: 'アメリカから ',
          answer: '{参|まい}りました',
          after: '。',
          distractors: ['いらっしゃいました', '{来|こ}られました', 'おいでに なりました'],
          meaning: {
            vi: 'Tôi đến từ Mỹ. (khiêm nhường)',
            en: "I'm from the US. (humble)"
          }
        },
        {
          before: '{父|ちち}は いま {大|おお}{阪|さか}に ',
          answer: 'おります',
          after: '。',
          distractors: ['いらっしゃいます', 'ございます', 'まいります'],
          meaning: {
            vi: 'Bố tôi hiện đang ở Osaka. (khiêm nhường)',
            en: 'My father is in Osaka now. (humble)'
          }
        }
      ],
      title: {
        vi: 'Khiêm nhường ngữ II (参る, 申す)',
        en: 'Humble language II (参る, 申す)'
      },
      explanation: {
        vi: '{謙|けん}{譲|じょう}{語|ご} II mô tả lịch sự hành vi của bản thân với người nghe: いきます/きます→{参|まい}ります, いいます→{申|もう}します, します→いたします, います→おります. Dùng khi nói về mình với người cần kính trọng.',
        en: '{謙|けん}{譲|じょう}{語|ご} II (humble language II) describes your own actions politely to the listener: いきます/きます→{参|まい}ります, いいます→{申|もう}します, します→いたします, います→おります. Use it when you talk about yourself to someone you should show respect to.'
      },

      examples: [
        {
          ja: 'わたくしは ミラーと {申|もう}します。',
          meaning: {
            vi: 'Tôi tên là Miller.',
            en: 'My name is Miller.'
          }
        },
        {
          ja: 'アメリカから {参|まい}りました。',
          meaning: {
            vi: 'Tôi đến từ Mỹ.',
            en: "I'm from the US."
          }
        },
        {
          ja: '{失|しつ}{礼|れい} いたします。',
          meaning: {
            vi: 'Xin phép ạ.',
            en: 'Excuse me. (humble)'
          }
        }
      ]
    }
  ]
};
