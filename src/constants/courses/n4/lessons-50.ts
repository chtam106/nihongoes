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
    vi: 'Hạ thấp hành động của mình bằng お／ご 〜 します, động từ khiêm nhường đặc biệt, và khiêm nhường ngữ II như 参ります, 申します.',
    en: 'Speak humbly about your own actions with お／ご 〜 します, special humble verbs, and humble language II such as 参ります and 申します.'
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
        vi: 'hỏi, nghe, đến thăm (khiêm nhường ngữ của ききます, いきます)',
        en: 'to ask, to hear, to visit (humble form of ききます, いきます)'
      }
    },
    {
      word: 'お{目|め}にかかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gặp (khiêm nhường ngữ của あいます)',
        en: 'to meet (humble form of あいます)'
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
        vi: 'tôi (trang trọng hơn わたし)',
        en: 'I, me (more formal than わたし)'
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
        vi: 'schedule - lịch trình, lịch làm việc',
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
        vi: 'trước hết, đầu tiên (mở đầu buổi nói chuyện, buổi họp, ...)',
        en: 'first, to begin with (opening a talk, a meeting, ...)'
      }
    },
    {
      word: '{緊|きん}{張|ちょう}します',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'hồi hộp, căng thẳng',
        en: 'to be nervous'
      }
    },
    {
      word: '{賞|しょう}{金|きん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền thưởng (khi đoạt giải cuộc thi, ...)',
        en: 'prize money (for winning a contest, ...)'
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
        vi: 'lúc, thời (子どものころ: hồi nhỏ)',
        en: 'the time when ~ (子どものころ: when I was little)'
      }
    },
    {
      word: '{叶|かな}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thành hiện thực [夢が〜: mơ ước thành hiện thực]',
        en: 'to come true [夢が〜: a dream comes true]'
      }
    },
    {
      word: '{応|おう}{援|えん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cổ vũ, ủng hộ',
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
        vi: 'cảm ơn, biết ơn (trang trọng)',
        en: 'to thank, to be grateful (formal)'
      }
    },
    {
      word: 'お{礼|れい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lời cảm ơn, quà cảm ơn',
        en: 'thanks, a thank-you gift'
      }
    },
    {
      word: '{迷|めい}{惑|わく}をかけます',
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
        vi: 'tận dụng, phát huy (kinh nghiệm, kiến thức, ...)',
        en: 'to make good use of (experience, knowledge, ...)'
      }
    }
  ],
  phrases: [
    {
      word: 'お{元|げん}{気|き}でいらっしゃいますか？',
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
      summary: {
        vi: 'Anh Miller trả lời phỏng vấn sau khi giành giải nhất cuộc thi hùng biện.',
        en: 'Mr. Miller is interviewed after winning a speech contest.'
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
          ja: 'スピーチコンテストの{優|ゆう}{勝|しょう}、おめでとうございます。とてもいいスピーチでした。',
          meaning: {
            vi: 'Xin chúc mừng anh đã giành giải nhất cuộc thi hùng biện. Bài phát biểu của anh rất hay.',
            en: 'Congratulations on winning the speech contest. It was a wonderful speech.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。',
          meaning: {
            vi: 'Cảm ơn chị.',
            en: 'Thank you.'
          }
        },
        {
          speakerId: 'host',
          ja: 'スピーチのとき、{緊|きん}{張|ちょう}しましたか？',
          meaning: {
            vi: 'Lúc phát biểu anh có hồi hộp không?',
            en: 'Were you nervous during your speech?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、とても{緊|きん}{張|ちょう}しました。',
          meaning: {
            vi: 'Có, tôi đã rất hồi hộp.',
            en: 'Yes, I was very nervous.'
          }
        },
        {
          speakerId: 'host',
          ja: '{練|れん}{習|しゅう}は{大|たい}{変|へん}でしたか？',
          meaning: {
            vi: 'Anh luyện tập có vất vả không?',
            en: 'Was it hard to practice?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{仕|し}{事|ごと}が{忙|いそが}しいので、あまり{時|じ}{間|かん}がありませんでした。',
          meaning: {
            vi: 'Vâng. Vì công việc bận nên không có mấy thời gian để luyện tập.',
            en: "Yes. I was busy with work, so I didn't have much time."
          }
        },
        {
          speakerId: 'host',
          ja: '{賞|しょう}{金|きん}は{何|なに}に{使|つか}いますか？',
          meaning: {
            vi: 'Anh sẽ dùng tiền thưởng vào việc gì?',
            en: 'What will you use the prize money for?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ええと……{動|どう}{物|ぶつ}が{好|す}きで、{小|ちい}さいころからアフリカへ{行|い}きたいと{思|おも}っていました。',
          meaning: {
            vi: 'À... Tôi thích động vật, và từ nhỏ tôi đã mơ ước được đi châu Phi.',
            en: "Well... I like animals, and I've wanted to go to Africa since I was little."
          }
        },
        {
          speakerId: 'host',
          ja: 'アフリカへ{行|い}かれるんですね。',
          meaning: {
            vi: 'Thế là anh sẽ đi châu Phi à?',
            en: "So you're going to Africa?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{自|し}{然|ぜん}の{中|なか}できりんやゾウを{見|み}たいです。',
          meaning: {
            vi: 'Vâng. Tôi muốn được ngắm hươu cao cổ và voi trong khung cảnh thiên nhiên ở châu Phi.',
            en: 'Yes. I want to see giraffes and elephants in the wild.'
          }
        },
        {
          speakerId: 'host',
          ja: '{子|こ}どものころの{夢|ゆめ}が{叶|かな}いますね。',
          meaning: {
            vi: 'Ước mơ thời nhỏ của anh sẽ trở thành hiện thực nhỉ.',
            en: 'Your childhood dream is going to come true.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。とてもうれしいです。{応|おう}{援|えん}してくださった{皆|みな}さんに、{心|こころ}から{感|かん}{謝|しゃ}いたします。ありがとうございました。',
          meaning: {
            vi: 'Vâng. Tôi rất vui. Từ đáy lòng mình tôi xin cảm ơn tất cả mọi người đã ủng hộ tôi. Xin cảm ơn mọi người.',
            en: "Yes. I'm very happy. From the bottom of my heart, I'd like to thank everyone who supported me. Thank you very much."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'お／ご 〜 します (kenjougo I)',
      flashcardSentences: [
        {
          ja: '{荷|に}{物|もつ}をお{持|も}ちします。',
          meaning: {
            vi: 'Để tôi mang hành lý giúp ạ. (khiêm nhường)',
            en: 'Let me carry your luggage. (humble)'
          }
        },
        {
          ja: '{私|わたくし}が{駅|えき}までご{案|あん}{内|ない}します。',
          meaning: {
            vi: 'Tôi sẽ dẫn anh/chị đến tận ga ạ. (khiêm nhường)',
            en: 'I will show you the way to the station. (humble)'
          }
        }
      ],
      clozes: [
        {
          before: '{江|え}{戸|ど}{東|とう}{京|きょう}{博|はく}{物|ぶつ}{館|かん}へ',
          answer: 'ご{案|あん}{内|ない}',
          after: 'します。',
          distractors: ['お{案|あん}{内|ない}', 'ご{案|あん}{内|ない}に', 'お{案|あん}{内|ない}に'],
          meaning: {
            vi: 'Tôi xin dẫn quý khách đến bảo tàng Edo-Tokyo. (khiêm nhường)',
            en: 'I will take you to the Edo-Tokyo Museum. (humble)'
          }
        },
        {
          before: '{重|おも}そうですね。お',
          answer: '{持|も}ち',
          after: 'しましょうか？',
          distractors: ['{持|も}って', '{持|も}つ', '{持|も}た'],
          meaning: {
            vi: 'Trông nặng nhỉ. Để tôi xách giúp nhé? (khiêm nhường)',
            en: 'That looks heavy. Shall I carry it for you? (humble)'
          }
        },
        {
          before: '{初|はじ}めに、きょうのスケジュールをご{説|せつ}{明|めい}',
          answer: 'します',
          after: '。',
          distractors: ['なります', 'ください', 'されます'],
          meaning: {
            vi: 'Trước tiên, tôi xin giải thích lịch trình hôm nay. (khiêm nhường)',
            en: "First, I will explain today's schedule. (humble)"
          }
        }
      ],
      explanation: {
        vi: 'Dùng khi mình làm một việc cho người mình kính trọng (cấp trên, khách, thầy cô), hoặc việc đó có liên quan tới người ấy, giống "để tôi ... ạ" trong tiếng Việt. Nói vậy là hạ mình xuống để tỏ ý kính trọng. Khi người phía mình (gia đình, đồng nghiệp, ...) làm việc đó cho người mình kính trọng, cũng nói như vậy. Cách nói này gọi là khiêm nhường ngữ I ({謙|けん}{譲|じょう}{語|ご} I).\n- Động từ nhóm I, II: お + V-ます (bỏ ます) + します ({持|も}ちます → お{持|も}ちします).\n- Động từ nhóm III (N + します): ご + N + します ({案|あん}{内|ない}します → ご{案|あん}{内|ない}します). Riêng {電|でん}{話|わ}します, {約|やく}{束|そく}します, ... dùng お (お{電|でん}{話|わ}します).\nLưu ý:\n- Việc chỉ của riêng mình thì không dùng: nói うちへ {帰|かえ}ります, không nói お{帰|かえ}りします.\n- Không dùng mẫu này khi trước ます chỉ có một chữ kana, như みます, います.\n- Đừng nhầm với [お V-ます (bỏ ます) に なります](n4-49: お V-ます-stem になります): mẫu đó nói về hành động của người mình kính trọng, còn mẫu này nói về hành động của mình.',
        en: 'Use it when you do something for someone you respect (a boss, a customer, a teacher), or when the action involves that person, like "let me ... for you" in English. Speaking this way lowers yourself to show respect. When someone on your side (family, coworkers, ...) does it for the person you respect, you say it the same way. This is called humble language I ({謙|けん}{譲|じょう}{語|ご} I).\n- Group 1 and 2 verbs: お + V-ます (without ます) + します ({持|も}ちます → お{持|も}ちします).\n- Group 3 verbs (N + します): ご + N + します ({案|あん}{内|ない}します → ご{案|あん}{内|ない}します). A few, such as {電|でん}{話|わ}します and {約|やく}{束|そく}します, take お (お{電|でん}{話|わ}します).\nNote:\n- Do not use it for something that concerns only you: say うちへ {帰|かえ}ります, not お{帰|かえ}りします.\n- Do not use this pattern when there is only one kana before ます, as in みます and います.\n- Do not mix it up with [お V-ます (without ます) に なります](n4-49: お V-ます-stem になります): that pattern is about the action of someone you respect, while this one is about your own action.'
      },

      examples: [
        {
          ja: '{江|え}{戸|ど}{東|とう}{京|きょう}{博|はく}{物|ぶつ}{館|かん}へご{案|あん}{内|ない}します。',
          meaning: {
            vi: 'Chúng tôi sẽ dẫn các vị đến Bảo tàng Edo-Tokyo.',
            en: 'We will take you to the Edo-Tokyo Museum.'
          }
        },
        {
          ja: '{初|はじ}めに、きょうのスケジュールをご{説|せつ}{明|めい}します。',
          meaning: {
            vi: 'Trước hết, tôi sẽ giải thích lịch làm việc hôm nay.',
            en: "First, I will explain today's schedule."
          }
        },
        {
          ja: '{兄|あに}が{車|くるま}でお{送|おく}りします。',
          meaning: {
            vi: 'Anh trai tôi sẽ đưa anh/chị đi bằng ô tô ạ.',
            en: 'My older brother will take you by car.'
          }
        },
        {
          ja: '{私|わたくし}が{社|しゃ}{長|ちょう}にスケジュールをお{知|し}らせします。',
          meaning: {
            vi: 'Tôi sẽ báo lịch làm việc cho giám đốc ạ.',
            en: 'I will let the company president know the schedule.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{重|おも}そうですね。お{持|も}ちしましょうか？',
            meaning: {
              vi: 'Trông có vẻ nặng quá nhỉ. Để tôi mang giúp chị nhé?',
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
          ja: '{先|せん}{生|せい}の{写|しゃ}{真|しん}を{拝|はい}{見|けん}しました。',
          meaning: {
            vi: 'Tôi đã được xem ảnh của thầy. (khiêm nhường)',
            en: "I saw the teacher's photos. (humble)"
          }
        },
        {
          ja: 'あした{先|せん}{生|せい}のお{宅|たく}に{伺|うかが}います。',
          meaning: {
            vi: 'Ngày mai tôi sẽ đến thăm nhà thầy. (khiêm nhường)',
            en: "I will visit the teacher's home tomorrow. (humble)"
          }
        }
      ],
      clozes: [
        {
          before: '{社|しゃ}{長|ちょう}の{奥|おく}{様|さま}にお{目|め}に',
          answer: 'かかりました',
          after: '。',
          distractors: ['なりました', 'いたしました', 'いらっしゃいました'],
          meaning: {
            vi: 'Tôi đã được gặp phu nhân giám đốc. (khiêm nhường)',
            en: "I met the company president's wife. (humble)"
          }
        },
        {
          before: 'あした{手|て}{伝|つだ}いに',
          answer: '{伺|うかが}います',
          after: '。',
          distractors: ['いらっしゃいます', 'おいでになります', '{召|め}し{上|あ}がります'],
          meaning: {
            vi: 'Ngày mai tôi sẽ đến giúp ạ. (khiêm nhường)',
            en: 'I will come to help tomorrow. (humble)'
          }
        },
        {
          before: '{先|せん}{生|せい}の{本|ほん}を',
          answer: '{拝|はい}{見|けん}しました',
          after: '。',
          distractors: ['ご{覧|らん}になりました', '{見|み}られました', 'お{見|み}えになりました'],
          meaning: {
            vi: 'Tôi đã được xem sách của thầy. (khiêm nhường)',
            en: "I looked at the teacher's book. (humble)"
          }
        }
      ],
      explanation: {
        vi: 'Một số động từ hay dùng có hẳn một từ riêng để nói khiêm nhường về việc mình làm, thay cho お／ご 〜 します (không nói お{行|い}きします, お{食|た}べします). Nghĩa không đổi, câu chỉ lễ phép hơn.\n- あいます → お{目|め}に かかります\n- みます (đồ của người mình kính trọng) → {拝|はい}{見|けん}します\n- ききます (hỏi hoặc nghe người mình kính trọng) → {伺|うかが}います\n- いきます, きます (đến chỗ người mình kính trọng) → {伺|うかが}います\n- たべます, のみます, もらいます → いただきます\n- しって います → {存|ぞん}じて おります\n- しりません → {存|ぞん}じません\nLưu ý:\n- Riêng あいます, ききます dùng được cả hai cách: お{会|あ}いします, お{聞|き}きします.\n- Xem tivi, nghe nhạc thì vẫn dùng みます, ききます.\n- Khi nơi đến không liên quan tới người mình kính trọng thì không dùng {伺|うかが}います mà dùng [{参|まい}ります](n4-50: Kenjougo II ({参|まい}ります / {申|もう}します / いたします / おります)).',
        en: 'Some common verbs have a word of their own for talking humbly about what you do, used instead of お／ご 〜 します (do not say お{行|い}きします or お{食|た}べします). The meaning does not change. The sentence just sounds more polite.\n- あいます → お{目|め}に かかります\n- みます (something that belongs to someone you respect) → {拝|はい}{見|けん}します\n- ききます (asking someone you respect, or listening to them) → {伺|うかが}います\n- いきます, きます (to the place of someone you respect) → {伺|うかが}います\n- たべます, のみます, もらいます → いただきます\n- しって います → {存|ぞん}じて おります\n- しりません → {存|ぞん}じません\nNote:\n- あいます and ききます can take either form: お{会|あ}いします, お{聞|き}きします.\n- For watching TV or listening to music, keep using みます and ききます.\n- When the place has nothing to do with someone you respect, use [{参|まい}ります](n4-50: Kenjougo II ({参|まい}ります / {申|もう}します / いたします / おります)), not {伺|うかが}います.'
      },

      examples: [
        {
          ja: '{社|しゃ}{長|ちょう}の{奥|おく}{様|さま}にお{目|め}にかかりました。',
          meaning: {
            vi: 'Tôi đã gặp vợ giám đốc.',
            en: "I met the company president's wife."
          }
        },
        {
          ja: 'あした{手|て}{伝|つだ}いに{伺|うかが}います。',
          meaning: {
            vi: 'Ngày mai tôi sẽ đến giúp ạ.',
            en: 'I will come to help tomorrow.'
          }
        },
        {
          ja: '{来|らい}{月|げつ}の{会|かい}{議|ぎ}のことは{存|ぞん}じております。',
          meaning: {
            vi: 'Tôi biết về cuộc họp tháng sau rồi ạ.',
            en: "I know about next month's meeting."
          }
        },
        {
          ja: '{先|せん}{生|せい}の{新|あたら}しいメールアドレスは{存|ぞん}じません。',
          meaning: {
            vi: 'Tôi không biết địa chỉ email mới của thầy ạ.',
            en: "I don't know the teacher's new email address."
          }
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}ります / {申|もう}します / いたします / おります)',
      flashcardSentences: [
        {
          ja: '{私|わたくし}は{東|とう}{京|きょう}に{住|す}んでおります。',
          meaning: {
            vi: 'Tôi sống ở Tokyo ạ. (khiêm nhường)',
            en: 'I live in Tokyo. (humble)'
          }
        },
        {
          ja: '{私|わたくし}はミラーと{申|もう}します。',
          meaning: {
            vi: 'Tôi tên là Miller. (khiêm nhường)',
            en: 'My name is Miller. (humble)'
          }
        },
        {
          ja: '{来|らい}{週|しゅう}、{東|とう}{京|きょう}へ{参|まい}ります。',
          meaning: {
            vi: 'Tuần sau tôi sẽ đi đến Tokyo. (khiêm nhường)',
            en: 'I will go to Tokyo next week. (humble)'
          }
        }
      ],

      clozes: [
        {
          before: '{私|わたくし}はミラーと',
          answer: '{申|もう}します',
          after: '。',
          distractors: ['おっしゃいます', '{言|い}われます', 'いたします'],
          meaning: {
            vi: 'Tôi tên là Miller. (khiêm nhường)',
            en: 'My name is Miller. (humble)'
          }
        },
        {
          before: 'アメリカから',
          answer: '{参|まい}りました',
          after: '。',
          distractors: ['いらっしゃいました', '{来|こ}られました', 'おいでになりました'],
          meaning: {
            vi: 'Tôi đến từ Mỹ. (khiêm nhường)',
            en: "I'm from the US. (humble)"
          }
        },
        {
          before: '{父|ちち}はいま{大|おお}{阪|さか}に',
          answer: 'おります',
          after: '。',
          distractors: ['いらっしゃいます', 'ございます', 'まいります'],
          meaning: {
            vi: 'Bố tôi hiện đang ở Osaka. (khiêm nhường)',
            en: 'My father is in Osaka now. (humble)'
          }
        }
      ],
      explanation: {
        vi: 'Dùng khi nói về việc của chính mình (hoặc của người phía mình) một cách trang trọng, lễ phép với người đang nghe, nhất là khi tự giới thiệu. Cách nói này gọi là khiêm nhường ngữ II ({謙|けん}{譲|じょう}{語|ご} II).\n- いきます, きます → {参|まい}ります\n- いいます → {申|もう}します\n- します → いたします, N + します → N + いたします ({感|かん}{謝|しゃ}いたします)\n- います → おります, V-て います → V-て おります\nLưu ý:\n- Khác với khiêm nhường ngữ I: loại I dùng cho việc mình làm cho người mình kính trọng hoặc có liên quan tới người ấy (お{持|も}ちします). Loại II dùng được cả cho việc của riêng mình, không làm cho ai (アメリカから {参|まい}りました).\n- Không dùng những từ này cho hành động của người nghe. Khi đó dùng [tôn kính ngữ](n4-49: V-られます (sonkeigo)).',
        en: "Use it to talk about your own action (or that of someone on your side) in a formal way that is polite to the listener, especially when you introduce yourself. This is called humble language II ({謙|けん}{譲|じょう}{語|ご} II).\n- いきます, きます → {参|まい}ります\n- いいます → {申|もう}します\n- します → いたします, N + します → N + いたします ({感|かん}{謝|しゃ}いたします)\n- います → おります, V-て います → V-て おります\nNote:\n- How it differs from humble language I: type I is for something you do for, or that involves, someone you respect (お{持|も}ちします). Type II also works for your own actions that are not for anyone (アメリカから {参|まい}りました).\n- Do not use these words for the listener's actions. For those, use [respectful language](n4-49: V-られます (sonkeigo))."
      },

      examples: [
        {
          ja: '{私|わたくし}はミラーと{申|もう}します。',
          meaning: {
            vi: 'Tôi tên là Miller.',
            en: 'My name is Miller.'
          }
        },
        {
          ja: 'アメリカから{参|まい}りました。',
          meaning: {
            vi: 'Tôi đến từ Mỹ.',
            en: "I'm from the US."
          }
        },
        {
          ja: '{私|わたくし}は{IMC|アイエムシー}に{勤|つと}めております。',
          meaning: {
            vi: 'Tôi đang làm việc ở công ty IMC ạ.',
            en: 'I work for IMC.'
          }
        },
        {
          ja: '{失|しつ}{礼|れい}いたします。',
          meaning: {
            vi: 'Xin phép ạ.',
            en: 'Excuse me. (humble)'
          }
        }
      ]
    }
  ]
};
