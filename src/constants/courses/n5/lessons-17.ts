import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 17 (ない形, obligations, health). */
export const n5Lesson17: Lesson = {
  id: 'lesson-17',
  number: 17,
  title: {
    en: 'You must take your medicine',
    vi: 'Bạn phải uống thuốc'
  },
  focus: {
    en: 'Describe symptoms, use the nai-form for negatives and obligations, and set deadlines with 〜までに.',
    vi: 'Mô tả triệu chứng, dùng thể ない cho phủ định và bắt buộc, và nêu hạn với 〜までに.'
  },
  vocab: [
    {
      word: '{覚|おぼ}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to memorize, to remember', vi: 'ghi nhớ, học thuộc' }
    },
    {
      word: '{忘|わす}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to forget', vi: 'quên' }
    },
    {
      word: '{無|な}くします',
      partOfSpeech: 'verb',
      meaning: { en: 'to lose (something)', vi: 'làm mất' }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to hand in, to submit (レポートを～: submit a report)',
        vi: 'nộp (レポートを～: nộp báo cáo)'
      }
    },
    {
      word: '{払|はら}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to pay', vi: 'trả tiền, thanh toán' }
    },
    {
      word: '{返|かえ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to return (something)', vi: 'trả lại' }
    },
    {
      word: '{出|で}かけます',
      partOfSpeech: 'verb',
      meaning: { en: 'to go out', vi: 'ra ngoài, đi ra' }
    },
    {
      word: '{脱|ぬ}ぎます',
      partOfSpeech: 'verb',
      meaning: { en: 'to take off (clothes)', vi: 'cởi (quần áo)' }
    },
    {
      word: '{持|も}っていきます',
      partOfSpeech: 'verb',
      meaning: { en: 'to take (something along)', vi: 'mang theo, mang đi' }
    },
    {
      word: '{持|も}って{来|き}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to bring (something)', vi: 'mang đến, mang theo đến' }
    },
    {
      word: '{心|しん}{配|ぱい}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to worry', vi: 'lo lắng' }
    },
    {
      word: '{残|ざん}{業|ぎょう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to work overtime', vi: 'làm thêm giờ' }
    },
    {
      word: '{出|しゅっ}{張|ちょう}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to go on a business trip', vi: 'đi công tác' }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to take (medicine) (薬を～: take medicine)',
        vi: 'uống (thuốc) (薬を～: uống thuốc)'
      }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to enter, to go into (お風呂に～: take a bath)',
        vi: 'vào (お風呂に～: tắm bồn)'
      }
    },
    {
      word: '{大|たい}{切|せつ} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'important, precious', vi: 'quan trọng' }
    },
    {
      word: '{大|だい}{丈|じょう}{夫|ぶ} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'all right, fine', vi: 'ổn, không sao' }
    },
    {
      word: '{危|あぶ}ない',
      partOfSpeech: 'adjective',
      meaning: { en: 'dangerous', vi: 'nguy hiểm' }
    },
    {
      word: '{問|もん}{題|だい}',
      partOfSpeech: 'noun',
      meaning: { en: 'problem, question', vi: 'vấn đề, câu hỏi' }
    },
    {
      word: '{答|こた}え',
      partOfSpeech: 'noun',
      meaning: { en: 'answer', vi: 'câu trả lời' }
    },
    {
      word: '{禁|きん}{煙|えん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'no smoking', vi: 'cấm hút thuốc' }
    },
    {
      word: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'health insurance card', vi: 'thẻ bảo hiểm y tế' }
    },
    {
      word: '{風|か}{邪|ぜ}',
      partOfSpeech: 'noun',
      meaning: { en: 'cold (illness)', vi: 'cảm, cảm cúm' }
    },
    {
      word: '{熱|ねつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'fever, heat', vi: 'cơn sốt, nhiệt độ' }
    },
    {
      word: '{病|びょう}{気|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'illness, sickness', vi: 'bệnh, ốm' }
    },
    {
      word: '{薬|くすり}',
      partOfSpeech: 'noun',
      meaning: { en: 'medicine', vi: 'thuốc (chữa bệnh)' }
    },
    {
      word: 'お{風|ふ}{呂|ろ}',
      partOfSpeech: 'noun',
      meaning: { en: 'bath', vi: 'bồn tắm, tắm' }
    },
    {
      word: '{上|うわ}{着|ぎ}',
      partOfSpeech: 'noun',
      meaning: { en: 'jacket, outerwear', vi: 'áo khoác, áo ngoài' }
    },
    {
      word: '{下|した}{着|ぎ}',
      partOfSpeech: 'noun',
      meaning: { en: 'underwear', vi: 'đồ lót' }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',
      meaning: { en: 'doctor (at a clinic)', vi: 'bác sĩ (cách gọi khi đi khám)' }
    },
    {
      word: '2、3{日|にち}',
      partOfSpeech: 'noun',
      meaning: { en: 'two or three days', vi: 'hai, ba ngày' }
    },
    {
      word: '2、3～',
      partOfSpeech: 'determiner',
      meaning: { en: 'two or three ~', vi: 'hai, ba ~' }
    },
    {
      word: '～までに',
      partOfSpeech: 'particle',
      meaning: { en: 'by (deadline)', vi: 'trước, trước khi (hạn)' }
    },
    {
      word: 'ですから',
      partOfSpeech: 'conjunction',
      meaning: { en: 'so, therefore', vi: 'vì vậy, cho nên' }
    }
  ],
  phrases: [
    {
      word: 'どうしましたか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What is the matter?', vi: 'Anh/Chị bị sao ạ?' }
    },
    {
      word: 'のど',
      partOfSpeech: 'noun',
      meaning: { en: 'throat', vi: 'họng' }
    },
    {
      word: '～が {痛|いた}いです。',
      partOfSpeech: 'expression',
      meaning: { en: '~ hurts.', vi: 'Đau ~.' }
    },
    {
      word: 'お{大|だい}{事|じ}に。',
      partOfSpeech: 'expression',
      meaning: { en: 'Take care of yourself.', vi: 'Giữ gìn sức khỏe nhé.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson17-doctor',
      title: { en: 'At the clinic', vi: 'Ở phòng khám' },
      speakers: [
        { id: 'nurse', name: '看護師', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'doctor', name: '先生', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'nurse',
          ja: 'どうしましたか。',
          meaning: { en: 'What is the matter?', vi: 'Anh bị sao ạ?' }
        },
        {
          speakerId: 'miller',
          ja: 'のどが {痛|いた}いです。{熱|ねつ}も あります。',
          meaning: {
            en: 'My throat hurts. I also have a fever.',
            vi: 'Tôi đau họng. Tôi cũng bị sốt.'
          }
        },
        {
          speakerId: 'nurse',
          ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を {見|み}せて ください。',
          meaning: {
            en: 'Please show me your health insurance card.',
            vi: 'Anh cho xem thẻ bảo hiểm y tế.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、どうぞ。',
          meaning: { en: 'Yes, here you are.', vi: 'Vâng, mời xem.' }
        },
        {
          speakerId: 'doctor',
          ja: '{風|か}{邪|ぜ}ですね。{薬|くす}を {飲|の}んで、2、3{日|にち} {休|やす}んで ください。',
          meaning: {
            en: 'It is a cold. Please take medicine and rest for two or three days.',
            vi: 'Anh bị cảm. Anh uống thuốc và nghỉ hai, ba ngày nhé.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'お{風|ふ}{呂|ろ}に {入|はい}っても いいですか。',
          meaning: { en: 'May I take a bath?', vi: 'Tôi tắm bồn được không?' }
        },
        {
          speakerId: 'doctor',
          ja: 'いいえ、{今|きょ}{日|う}は {入|はい}らないで ください。お{大|だい}{事|じ}に。',
          meaning: {
            en: 'No, please do not take a bath today. Take care.',
            vi: 'Không, hôm nay đừng tắm bồn. Giữ gìn sức khỏe nhé.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson17-office',
      title: { en: 'Rules at work', vi: 'Quy định ở công ty' },
      speakers: [
        { id: 'boss', name: '課長', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'boss',
          ja: 'レポートは {金|きん}{曜|よう}{日|び}までに {出|だ}さなければ なりません。',
          meaning: {
            en: 'You must submit the report by Friday.',
            vi: 'Báo cáo phải nộp trước thứ Sáu.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、わかりました。',
          meaning: { en: 'Yes, understood.', vi: 'Vâng, tôi hiểu rồi.' }
        },
        {
          speakerId: 'boss',
          ja: 'ここは {禁|きん}{煙|えん}です。タバコを {吸|す}わないで ください。',
          meaning: {
            en: 'Smoking is not allowed here. Please do not smoke.',
            vi: 'Ở đây cấm hút thuốc. Anh đừng hút thuốc.'
          }
        },
        {
          speakerId: 'boss',
          ja: 'きょうは {残|ざん}{業|ぎょう}しなくても いいです。{早|はや}く {帰|かえ}って ください。',
          meaning: {
            en: 'You do not have to work overtime today. Please go home early.',
            vi: 'Hôm nay anh không cần làm thêm giờ. Anh về sớm đi.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson17-worry',
      title: { en: 'Do not worry', vi: 'Đừng lo' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ミラーさんは {病|びょう}{気|き}です。{心|しん}{配|ぱい}です。',
          meaning: {
            en: 'Mr. Miller is sick. I am worried.',
            vi: 'Anh Miller bị ốm. Tôi lo lắm.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{心|しん}{配|ぱい}しないで ください。2、3{日|にち} {休|やす}めば {大|だい}{丈|じょう}{夫|ぶ}です。',
          meaning: {
            en: 'Please do not worry. If he rests two or three days, he will be fine.',
            vi: 'Đừng lo. Anh ấy nghỉ hai, ba ngày là ổn thôi.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'そうですか。じゃ、{私|わたし}は {薬|くすり}を {持|も}って {行|い}きます。',
          meaning: {
            en: 'I see. Then I will take medicine to him.',
            vi: 'Vậy à. Thế tôi mang thuốc đến cho anh ấy.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ない',
      flashcardSentences: [
        {
          ja: 'きょうは お{酒|さけ}を {飲|の}まない。',
          meaning: {
            en: "I'm not drinking today. (casual)",
            vi: 'Hôm nay tôi không uống rượu. (nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: '{今|きょ}{日|う}は {会|かい}{社|しゃ}へ ',
          answer: '{行|い}かない',
          after: '。',
          distractors: ['{行|い}きない', '{行|い}わない', '{行|い}くない'],
          meaning: {
            en: "I'm not going to the office today. (casual)",
            vi: 'Hôm nay tôi không đi làm. (nói thân mật)'
          }
        },
        {
          before: '{朝|あさ}ごはんを ',
          answer: '{食|た}べない',
          after: '。',
          distractors: ['{食|た}べらない', '{食|た}べかない', '{食|た}べるない'],
          meaning: {
            en: "I don't eat breakfast. (casual)",
            vi: 'Tôi không ăn sáng. (nói thân mật)'
          }
        },
        {
          before: '{今|こん}{晩|ばん} {宿|しゅく}{題|だい}を ',
          answer: 'しない',
          after: '。',
          distractors: ['さない', 'すない', 'しらない'],
          meaning: {
            en: "I'm not doing my homework tonight. (casual)",
            vi: 'Tối nay tôi không làm bài tập. (nói thân mật)'
          }
        }
      ],
      highlights: ['ない'],
      title: { en: 'Negative form (V-ない形)', vi: 'Thể phủ định (V-ない形)' },
      explanation: {
        en: 'The ない form is the plain (casual) negative, used with friends and family. Polite speech still uses ～ません; this lesson builds ないでください, なければなりません and なくてもいいです on the ない form.',
        vi: 'Thể ない là cách nói phủ định thân mật, dùng với bạn bè, người nhà. Khi nói lịch sự vẫn dùng ～ません. Thể ない còn là nền để ghép các mẫu ないでください, なければなりません, なくてもいいです trong bài này.'
      },
      link: {
        href: `${routes.practice.verbs.nai}#guide`,
        label: {
          en: 'How to change the ます form to the ない form',
          vi: 'Xem cách đổi từ thể ます sang thể ない'
        }
      },
      examples: [
        {
          ja: '{今|きょ}{日|う}は {会|かい}{社|しゃ}へ {行|い}かない。',
          meaning: {
            en: 'I am not going to the office today.',
            vi: 'Hôm nay tôi không đi làm.'
          }
        },
        {
          ja: '{朝|あさ}ごはんを {食|た}べない。',
          meaning: { en: 'I do not eat breakfast.', vi: 'Tôi không ăn sáng.' }
        },
        {
          ja: '{田|た}{中|なか}さんは パーティーに {来|こ}ない。',
          meaning: {
            en: 'Mr. Tanaka is not coming to the party.',
            vi: 'Anh Tanaka không đến bữa tiệc.'
          }
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      flashcardSentences: [
        {
          ja: '{心|しん}{配|ぱい}しないで ください。',
          meaning: { en: "Please don't worry.", vi: 'Bạn đừng lo.' }
        }
      ],
      clozes: [
        {
          before: 'ここで タバコを ',
          answer: '{吸|す}わないで',
          after: ' ください。',
          distractors: ['{吸|す}いないで', '{吸|す}あないで', '{吸|す}わなくて'],
          meaning: { en: 'Please do not smoke here.', vi: 'Xin đừng hút thuốc ở đây.' }
        },
        {
          before: '{心|しん}{配|ぱい}',
          answer: 'しないで',
          after: ' ください。',
          distractors: ['しなくて', 'さないで', 'しないて'],
          meaning: { en: "Please don't worry.", vi: 'Xin đừng lo lắng.' }
        },
        {
          before: '{今|きょ}{日|う}は お{風|ふ}{呂|ろ}に ',
          answer: '{入|はい}らないで',
          after: ' ください。',
          distractors: ['{入|はい}りないで', '{入|はい}らなくて', '{入|はい}れないで'],
          meaning: { en: 'Please do not take a bath today.', vi: 'Hôm nay xin đừng tắm bồn.' }
        }
      ],
      highlights: ['ない', 'で', 'ください'],
      title: { en: 'Please do not (V-ないでください)', vi: 'Xin đừng ~ (V-ないでください)' },
      explanation: {
        en: 'Take the ない form and add で ください to ask someone politely not to do something. It is the negative of V-て ください.',
        vi: 'Lấy thể ない rồi thêm で ください để lịch sự nhờ ai đó đừng làm gì. Đây là dạng phủ định của V-て ください.'
      },
      examples: [
        {
          ja: 'ここで タバコを {吸|す}わないで ください。',
          meaning: { en: 'Please do not smoke here.', vi: 'Xin đừng hút thuốc ở đây.' }
        },
        {
          ja: '{心|しん}{配|ぱい}しないで ください。',
          meaning: { en: 'Please do not worry.', vi: 'Xin đừng lo.' }
        },
        {
          ja: '{今|きょ}{日|う}は お{風|ふ}{呂|ろ}に {入|はい}らないで ください。',
          meaning: { en: 'Please do not take a bath today.', vi: 'Hôm nay xin đừng tắm bồn.' }
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち} {薬|くすり}を {飲|の}まなければ なりません。',
          meaning: {
            en: 'I have to take medicine every day. (obligation, formal)',
            vi: 'Tôi phải uống thuốc mỗi ngày. (nghĩa vụ, nói trang trọng)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートは {金|きん}{曜|よう}{日|び}までに ',
          answer: '{出|だ}さなければ',
          after: ' なりません。',
          distractors: ['{出|だ}しなければ', '{出|だ}さないで', '{出|だ}さなくても'],
          meaning: {
            en: 'I have to hand in the report by Friday.',
            vi: 'Phải nộp báo cáo trước thứ sáu.'
          }
        },
        {
          before: '{病|びょう}{気|き}ですから、{薬|くすり}を {飲|の}ま',
          answer: 'なければ なりません',
          after: '。',
          distractors: ['なくても いいです', 'ないで ください', 'なければ いけませんか'],
          meaning: {
            en: 'I am sick, so I have to take medicine.',
            vi: 'Vì bị ốm nên tôi phải uống thuốc.'
          }
        },
        {
          before: 'あした {朝|あさ} 6{時|じ}に ',
          answer: '{起|お}きなければ',
          after: ' なりません。',
          distractors: ['{起|お}かなければ', '{起|お}きないで', '{起|お}きなくても'],
          meaning: {
            en: 'I have to get up at 6 tomorrow morning.',
            vi: 'Sáng mai tôi phải dậy lúc 6 giờ.'
          }
        }
      ],
      highlights: ['なければ', 'なりません'],
      title: { en: 'Must (V-なければなりません)', vi: 'Phải ~ (V-なければなりません)' },
      explanation: {
        en: 'V-なければ なりません means you must do something. Take the ない form, drop the last い and add ければ なりません. For example: {書|か}かない -> {書|か}かなければ なりません (I must write). Literally "if I do not do it, it will not do". Casual short form: V-なきゃ.',
        vi: 'V-なければ なりません nghĩa là phải làm gì. Lấy thể ない, bỏ い cuối rồi thêm ければ なりません. Ví dụ: {書|か}かない -> {書|か}かなければ なりません (phải viết). Nghĩa đen là "nếu không làm thì không được". Dạng rút gọn thân mật: V-なきゃ.'
      },

      examples: [
        {
          ja: 'レポートは {金|きん}{曜|よう}{日|び}までに {出|だ}さなければ なりません。',
          meaning: {
            en: 'You must submit the report by Friday.',
            vi: 'Báo cáo phải nộp trước thứ Sáu.'
          }
        },
        {
          ja: '{病|びょう}{気|き}ですから、{薬|くすり}を {飲|の}まなければ なりません。',
          meaning: {
            en: 'You are sick, so you must take medicine.',
            vi: 'Bị bệnh nên phải uống thuốc.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を {持|も}って {来|こ}なければ なりませんか。',
            meaning: {
              en: 'Must I bring my health insurance card?',
              vi: 'Tôi có phải mang thẻ bảo hiểm y tế không?'
            },

            dialogueGroup: 'qa-17-3-1'
          },
          {
            ja: 'はい、{持|も}って {来|き}て ください。',
            meaning: { en: 'Yes, please bring it.', vi: 'Vâng, anh/chị mang theo nhé.' },

            dialogueGroup: 'qa-17-3-1'
          }
        ]
      }
    },
    {
      pattern: 'V-なくても いいです',
      flashcardSentences: [
        {
          ja: 'あしたは {来|こ}なくても いいです。',
          meaning: { en: "You don't have to come tomorrow.", vi: 'Ngày mai bạn không cần đến.' }
        },
        {
          ja: 'あした {来|こ}なければ なりませんか。',
          meaning: { en: 'Do I have to come tomorrow?', vi: 'Ngày mai tôi có phải đến không?' }
        }
      ],
      clozes: [
        {
          before: 'きょうは {残|ざん}{業|ぎょう}し',
          answer: 'なくても',
          after: ' いいです。',
          distractors: ['なければ', 'ないで', 'ても'],
          meaning: {
            en: "You don't have to work overtime today.",
            vi: 'Hôm nay không cần làm thêm giờ.'
          }
        },
        {
          before: '{問|もん}{題|だい}の {答|こた}えは ',
          answer: '{覚|おぼ}えなくても',
          after: ' いいです。',
          distractors: ['{覚|おぼ}えても', '{覚|おぼ}えらなくても', '{覚|おぼ}えなければ'],
          meaning: {
            en: "You don't have to memorize the answers.",
            vi: 'Không cần học thuộc câu trả lời.'
          }
        },
        {
          before:
            '「あした {出|しゅっ}{張|ちょう}しなくても いいですか。」「はい、{出|しゅっ}{張|ちょう}しなくても ',
          answer: 'いいです',
          after: '。」',
          distractors: ['いけません', 'なりません', 'いいですか'],
          meaning: {
            en: "Is it OK if I don't go on the business trip tomorrow? - Yes, you don't have to.",
            vi: 'Ngày mai tôi không cần đi công tác có được không? - Vâng, không cần.'
          }
        }
      ],
      highlights: ['なくても', 'いいです'],
      title: { en: 'Do not have to (V-なくてもいいです)', vi: 'Không cần ~ (V-なくてもいいです)' },
      explanation: {
        en: 'V-なくても いいです means you do not have to do something. Take the ない form, drop the last い and add くても いいです. For example: {書|か}かない -> {書|か}かなくても いいです (you do not have to write). Literally "even if you do not do it, it is fine".',
        vi: 'V-なくても いいです nghĩa là không cần làm gì. Lấy thể ない, bỏ い cuối rồi thêm くても いいです. Ví dụ: {書|か}かない -> {書|か}かなくても いいです (không cần viết). Nghĩa đen là "dù không làm cũng được".'
      },

      examples: [
        {
          ja: 'きょうは {残|ざん}{業|ぎょう}しなくても いいです。',
          meaning: {
            en: 'You do not have to work overtime today.',
            vi: 'Hôm nay anh/chị không cần làm thêm giờ.'
          }
        },
        {
          ja: '{問|もん}{題|だい}の {答|こた}えは {覚|おぼ}えなくても いいです。',
          meaning: {
            en: 'You do not have to memorize the answers to the questions.',
            vi: 'Không cần nhớ câu trả lời của các câu hỏi.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'It is the answer to "must I?" (〜なければ なりませんか) when the answer is no. If you do have to, answer いいえ、〜なければ なりません.',
          vi: 'Khi được hỏi 〜なければ なりませんか (có phải làm không?) mà không cần làm, thì trả lời bằng mẫu này. Nếu phải làm thì trả lời いいえ、〜なければ なりません.'
        },
        examples: [
          {
            ja: '{明|あ}{日|した} {出|しゅっ}{張|ちょう}しなくても いいですか。',
            meaning: {
              en: 'Do I not have to go on a business trip tomorrow?',
              vi: 'Ngày mai tôi không cần đi công tác phải không?'
            },

            dialogueGroup: 'qa-17-4-1'
          },
          {
            ja: 'はい、{出|しゅっ}{張|ちょう}しなくても いいです。',
            meaning: { en: "Yes, you don't have to go.", vi: 'Ừ, không đi công tác cũng được.' },

            dialogueGroup: 'qa-17-4-1'
          }
        ]
      }
    },
    {
      pattern: 'Topic は (を→は)',
      flashcardSentences: [
        {
          ja: '{肉|にく}は {食|た}べますが、{魚|さかな}は {食|た}べません。',
          meaning: {
            en: "I eat meat, but I don't eat fish.",
            vi: 'Thịt thì tôi ăn, nhưng cá thì không.'
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は {毎|まい}{日|にち} コーヒーを {飲|の}みます。お{茶|ちゃ}',
          answer: 'は',
          after: ' {飲|の}みません。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            en: "I drink coffee every day. Tea, I don't drink. (in contrast with coffee)",
            vi: 'Ngày nào tôi cũng uống cà phê. Còn trà thì tôi không uống. (đối lập với cà phê)'
          }
        },
        {
          before: '{薬|くすり}は もう {飲|の}みました。{水|みず}',
          answer: 'は',
          after: ' まだ {飲|の}んで いません。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            en: "I've already taken the medicine. Water, I haven't drunk yet. (in contrast)",
            vi: 'Thuốc thì tôi đã uống rồi. Còn nước thì chưa uống. (đối lập với thuốc)'
          }
        },
        {
          before: '{上|うわ}{着|ぎ}',
          answer: 'は',
          after: ' {脱|ぬ}いで ください。{下|した}{着|ぎ}は そのままで いいです。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            en: 'Take off your jacket. Your underwear can stay on. (in contrast)',
            vi: 'Áo khoác thì hãy cởi ra. Đồ lót thì để nguyên cũng được. (đối lập hai thứ)'
          }
        }
      ],
      highlights: ['は'],
      title: { en: 'Topic fronting (を→は)', vi: 'Đưa chủ đề lên (を→は)' },
      explanation: {
        en: 'Replace を with は to front the object as the topic - often for contrast or emphasis.',
        vi: 'Thay を bằng は để đưa tân ngữ lên làm chủ đề - thường để tương phản hoặc nhấn mạnh.'
      },
      examples: [
        {
          ja: '{私|わたし}は {毎|まい}{日|にち} コーヒーを {飲|の}みます。お{茶|ちゃ}は {飲|の}みません。',
          meaning: {
            en: 'I drink coffee every day. As for tea, I do not drink it.',
            vi: 'Tôi uống cà phê mỗi ngày. Còn trà thì không uống.'
          }
        },
        {
          ja: '{薬|くすり}は もう {飲|の}みました。{水|みず}は まだ {飲|の}んで いません。',
          meaning: {
            en: 'I already took the medicine. As for water, I have not drunk any yet.',
            vi: 'Thuốc thì tôi uống rồi. Còn nước thì chưa uống.'
          }
        },
        {
          ja: '{上|うわ}{着|ぎ}は {脱|ぬ}いで ください。{下|した}{着|ぎ}は そのままで いいです。',
          meaning: {
            en: 'Please take off your jacket. Your underwear can stay as is.',
            vi: 'Anh/chị cởi áo khoác. Đồ lót cứ để nguyên.'
          }
        }
      ]
    },
    {
      pattern: 'N までに V',
      flashcardSentences: [
        {
          ja: '6{時|じ}までに {帰|かえ}らなければ なりません。',
          meaning: {
            en: 'I have to be home by six. (obligation, formal)',
            vi: 'Tôi phải về nhà trước 6 giờ. (nghĩa vụ, nói trang trọng)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートは {来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}',
          answer: 'までに',
          after: ' {出|だ}して ください。',
          distractors: ['まで', 'に', 'から'],
          meaning: {
            en: 'Please hand in the report by next Monday. (a deadline)',
            vi: 'Hãy nộp báo cáo trước thứ hai tuần sau. (hạn chót)'
          }
        },
        {
          before: '5{時|じ}',
          answer: 'まで',
          after: ' ここで {待|ま}って ください。',
          distractors: ['までに', 'に', 'から'],
          meaning: {
            en: 'Please wait here until 5. (all the time up to then)',
            vi: 'Hãy đợi ở đây đến 5 giờ. (đợi suốt cho đến lúc đó)'
          }
        },
        {
          before: '{本|ほん}は {金|きん}{曜|よう}{日|び}',
          answer: 'までに',
          after: ' {返|かえ}して ください。',
          distractors: ['まで', 'から', 'で'],
          meaning: {
            en: 'Please return the book by Friday. (a deadline)',
            vi: 'Hãy trả sách trước thứ sáu. (hạn chót)'
          }
        }
      ],
      highlights: ['までに'],
      title: { en: 'By a deadline (N までに V)', vi: 'Trước hạn (N までに V)' },
      explanation: {
        en: 'N {まで|まで}に V states that something must be done by a time or date. までに marks the deadline; まで alone marks an endpoint in time.',
        vi: 'N {まで|まで}に V nói việc phải hoàn thành trước một thời điểm hoặc ngày. までに đánh dấu hạn chót, còn まで một mình chỉ điểm kết thúc.'
      },

      examples: [
        {
          ja: 'レポートは {来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}までに {出|だ}してください。',
          meaning: {
            en: 'Please submit the report by next Monday.',
            vi: 'Xin nộp báo cáo trước thứ Hai tuần sau.'
          }
        },
        {
          ja: '{薬|くすり}は {食|しょく}{事|じ}の {前|まえ}に {飲|の}んで ください。',
          meaning: {
            en: 'Please take the medicine before meals.',
            vi: 'Hãy uống thuốc trước bữa ăn.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{病|びょう}{院|いん}の {代|だい}{金|きん}は いつ {払|はら}わなければ なりませんか。',
            meaning: {
              en: 'By when must I pay the hospital bill?',
              vi: 'Tôi phải trả tiền viện phí trước khi nào?'
            },

            dialogueGroup: 'qa-17-6-1'
          },
          {
            ja: '{今日|きょう}{中|じゅう}に {払|はら}って ください。',
            meaning: { en: 'Please pay by the end of today.', vi: 'Xin trả trong hôm nay.' },

            dialogueGroup: 'qa-17-6-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson17-sick',
      title: { en: 'Calling in sick', vi: 'Báo nghỉ vì ốm' },
      titleJa: '{病|びょう}{気|き}で {休|やす}む',

      lines: [
        {
          ja: 'ミラーさんは きのう {熱|ねつ}が ありました。',
          meaning: {
            en: 'Mr. Miller had a fever yesterday.',
            vi: 'Hôm qua anh Miller bị sốt.'
          }
        },
        {
          ja: 'のども {痛|いた}かったですから、{会|かい}{社|しゃ}へ {行|い}きませんでした。',
          meaning: {
            en: 'His throat hurt too, so he did not go to the office.',
            vi: 'Họng cũng đau nên anh ấy không đi làm.'
          }
        },
        {
          ja: '{課|か}{長|ちょう}に {電|でん}{話|わ}を しました。「きょうは {休|やす}みます。レポートは {金|きん}{曜|よう}{日|び}までに {出|だ}します」',
          meaning: {
            en: 'He called his section chief: "I am taking today off. I will submit the report by Friday."',
            vi: 'Anh ấy gọi trưởng phòng: "Hôm nay tôi nghỉ. Báo cáo tôi nộp trước thứ Sáu."'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What was wrong with Mr. Miller?', vi: 'Anh Miller bị sao?' },
          ja: 'ミラーさんは どう しましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Fever and sore throat', vi: 'Sốt và đau họng' },
              ja: '{熱|ねつ}が あって、のどが {痛|いた}かったです'
            },
            {
              id: 'b',
              label: { en: 'Broken leg', vi: 'Gãy chân' },
              ja: '{足|あし}を {折|お}りました'
            },
            {
              id: 'c',
              label: { en: 'Lost wallet', vi: 'Mất ví' },
              ja: '{財|さい}{布|ふ}を なくしました'
            },
            {
              id: 'd',
              label: { en: 'Business trip', vi: 'Đi công tác' },
              ja: '{出|しゅっ}{張|ちょう}しました'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Did he go to the office?', vi: 'Anh ấy có đi làm không?' },
          ja: '{会|かい}{社|しゃ}へ {行|い}きましたか。',

          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, ja: 'いいえ' },
            { id: 'b', label: { en: 'Yes', vi: 'Có' }, ja: 'はい' },
            {
              id: 'c',
              label: { en: 'Only in the afternoon', vi: 'Chỉ buổi chiều' },
              ja: '{午|ご}{後|ご}だけ'
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'When will he submit the report?',
            vi: 'Anh ấy nộp báo cáo khi nào?'
          },
          ja: 'レポートは いつ {出|だ}しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'By Friday', vi: 'Trước thứ Sáu' },
              ja: '{金|きん}{曜|よう}{日|び}までに'
            },
            {
              id: 'b',
              label: { en: 'Today', vi: 'Hôm nay' },
              ja: '{今日|きょう}'
            },
            {
              id: 'c',
              label: { en: 'Next month', vi: 'Tháng sau' },
              ja: '{来|らい}{月|げつ}'
            },
            {
              id: 'd',
              label: { en: 'He will not submit it', vi: 'Không nộp' },
              ja: '{出|だ}しません'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson17-clinic',
      title: { en: 'After the checkup', vi: 'Sau khi khám' },
      titleJa: '{診|しん}{察|さつ}の あと',

      lines: [
        {
          ja: '{先|せん}{生|せい}は 「{風|か}{邪|ぜ}です。{大|だい}{事|じ}に してください」 と {言|い}いました。',
          meaning: {
            en: 'The doctor said, "It is a cold. Please take care of yourself."',
            vi: 'Bác sĩ nói: "Anh bị cảm. Anh giữ gìn sức khỏe nhé."'
          }
        },
        {
          ja: '{薬|くす}は 1{日|にち} 3{回|かい}、{食|しょく}{後|ご}に {飲|の}みます。お{風|ふ}{呂|ろ}は 2、3{日|にち} {入|はい}りません。',
          meaning: {
            en: 'Take medicine three times a day after meals. Do not bathe for two or three days.',
            vi: 'Uống thuốc ngày ba lần sau bữa ăn. Hai, ba ngày không tắm bồn.'
          }
        },
        {
          ja: '{代|だい}{金|きん}は 3,200{円|えん}です。{今|きょ}{日|う}{中|じゅ}に {払|はら}わなければ なりません。',
          meaning: {
            en: 'The bill is 3,200 yen. It must be paid by the end of today.',
            vi: 'Tiền viện phí 3.200 yen. Phải trả trong hôm nay.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What illness did the doctor say it was?', vi: 'Bác sĩ nói bệnh gì?' },
          ja: '{先|せん}{生|せい}は {何|なん}の {病|びょう}{気|き}だ と{言|い}いましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A cold', vi: 'Cảm' },
              ja: '{風|か}{邪|ぜ}'
            },
            { id: 'b', label: { en: 'The flu', vi: 'Cúm' }, ja: 'インフルエンザ' },
            {
              id: 'c',
              label: { en: 'Food poisoning', vi: 'Ngộ độc thức ăn' },
              ja: '{食|しょく}{中|ちゅう}{毒|どく}'
            },
            {
              id: 'd',
              label: { en: 'A broken bone', vi: 'Gãy xương' },
              ja: '{骨|ほね}を {折|お}った'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'When should he take the medicine?', vi: 'Uống thuốc khi nào?' },
          ja: '{薬|くすり}は いつ {飲|の}みますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'After meals, three times a day', vi: 'Sau bữa ăn, ngày ba lần' },
              ja: '{食|しょく}{後|ご}に、1{日|にち} 3{回|かい}'
            },
            {
              id: 'b',
              label: { en: 'Before breakfast only', vi: 'Chỉ trước sáng' },
              ja: '{朝|あさ}ごはんの {前|まえ}だけ'
            },
            {
              id: 'c',
              label: { en: 'At bedtime only', vi: 'Chỉ trước khi ngủ' },
              ja: '{寝|ね}る {前|まえ}だけ'
            },
            {
              id: 'd',
              label: { en: 'He should not take it', vi: 'Không uống' },
              ja: '{飲|の}みません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'When must he pay?', vi: 'Phải trả tiền khi nào?' },
          ja: '{代|だい}{金|きん}は いつ {払|はら}いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'By the end of today', vi: 'Trong hôm nay' },
              ja: '{今日|きょう}{中|じゅう}'
            },
            {
              id: 'b',
              label: { en: 'Next week', vi: 'Tuần sau' },
              ja: '{来|らい}{週|しゅう}'
            },
            {
              id: 'c',
              label: { en: 'In three days', vi: 'Sau ba ngày' },
              ja: '3{日|か} あと'
            },
            {
              id: 'd',
              label: { en: 'No payment needed', vi: 'Không cần trả' },
              ja: '{払|はら}わなくて いいです'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson17-rules',
      title: { en: 'Hospital rules', vi: 'Quy định bệnh viện' },
      titleJa: '{病|びょう}{院|いん}の {規|き}{則|そく}',

      lines: [
        {
          ja: 'この {病|びょう}{院|いん}は {禁|きん}{煙|えん}です。{廊|ろう}{下|か}で タバコを {吸|す}わないで ください。',
          meaning: {
            en: 'This hospital is non-smoking. Please do not smoke in the hallway.',
            vi: 'Bệnh viện này cấm hút thuốc. Xin đừng hút thuốc ở hành lang.'
          }
        },
        {
          ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を {忘|わす}れた {人|ひと}は {全|ぜん}{額|がく} {払|はら}わなければ なりません。',
          meaning: {
            en: 'People who forgot their health insurance card must pay the full amount.',
            vi: 'Người quên thẻ bảo hiểm y tế phải trả toàn bộ.'
          }
        },
        {
          ja: '{危|あぶ}ないですから、{走|はし}らないで ください。',
          meaning: {
            en: 'It is dangerous, so please do not run.',
            vi: 'Nguy hiểm nên xin đừng chạy.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Is smoking allowed in the hospital?',
            vi: 'Bệnh viện có cho hút thuốc không?'
          },
          ja: '{病|びょう}{院|いん}で タバコを {吸|す}っても いいですか。',

          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, ja: 'いいえ' },
            { id: 'b', label: { en: 'Yes, anywhere', vi: 'Có, mọi nơi' }, ja: 'はい、どこでも' },
            {
              id: 'c',
              label: { en: 'Only outside', vi: 'Chỉ ngoài trời' },
              ja: '{外|そと}だけ'
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What happens if you forget your insurance card?',
            vi: 'Quên thẻ bảo hiểm thì sao?'
          },
          ja: '{保|ほ}{険|けん}{証|しょう}を {忘|わす}れたら どう なりますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Pay the full amount', vi: 'Trả toàn bộ' },
              ja: '{全|ぜん}{額|がく} {払|はら}います'
            },
            { id: 'b', label: { en: 'Free treatment', vi: 'Miễn phí' }, ja: 'ただです' },
            {
              id: 'c',
              label: { en: 'Cannot enter', vi: 'Không vào được' },
              ja: '{入|はい}れません'
            },
            {
              id: 'd',
              label: { en: 'No problem', vi: 'Không sao' },
              ja: '{問|もん}{題|だい} ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Why should you not run?', vi: 'Vì sao không nên chạy?' },
          ja: 'どうして {走|はし}っては いけませんか。',

          choices: [
            {
              id: 'a',
              label: { en: 'It is dangerous', vi: 'Nguy hiểm' },
              ja: '{危|あぶ}ないですから'
            },
            {
              id: 'b',
              label: { en: 'It is too cold', vi: 'Quá lạnh' },
              ja: '{寒|さむ}いですから'
            },
            {
              id: 'c',
              label: { en: 'Doctors forbid exercise', vi: 'Bác sĩ cấm vận động' },
              ja: '{運|うん}{動|どう}は だめですから'
            },
            {
              id: 'd',
              label: { en: 'The floor is wet only', vi: 'Chỉ vì sàn ướt' },
              ja: '{床|ゆか}が ぬれているからです'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Body and illness', vi: 'Cơ thể và bệnh tật' },
      includeInQuiz: false,
      intro: {
        en: 'Common symptoms and illnesses for describing how you feel.',
        vi: 'Triệu chứng và bệnh thường gặp khi mô tả tình trạng sức khỏe.'
      },
      items: [
        {
          word: '{頭|あたま}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          meaning: { en: 'headache', vi: 'đau đầu' }
        },
        {
          word: 'おなかが {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          meaning: { en: 'stomachache', vi: 'đau bụng' }
        },
        {
          word: '{歯|は}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          meaning: { en: 'toothache', vi: 'đau răng' }
        },
        {
          word: 'のどが {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          meaning: { en: 'sore throat', vi: 'đau họng' }
        },
        {
          word: '{熱|ねつ}が ある',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
          meaning: { en: 'to have a fever', vi: 'bị sốt' }
        },
        {
          word: '{咳|せき}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'cough', vi: 'cơn ho' }
        },
        {
          word: '{鼻|はな}{水|みず}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'runny nose', vi: 'sổ mũi' }
        },
        {
          word: '{風|か}{邪|ぜ}',
          partOfSpeech: 'noun',
          meaning: { en: 'cold (illness)', vi: 'bệnh cảm' }
        },
        {
          word: 'インフルエンザ',
          partOfSpeech: 'noun',
          meaning: { en: 'influenza, flu', vi: 'influenza - cúm' }
        },
        {
          word: '{花|か}{粉|ふん}{症|しょう}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'hay fever, pollen allergy', vi: 'dị ứng phấn hoa' }
        },
        {
          word: '{背|せ}{中|なか}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          meaning: { en: 'backache', vi: 'đau lưng' }
        },
        {
          word: '{目|め}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          meaning: { en: 'eye pain', vi: 'đau mắt' }
        },
        {
          word: '{耳|みみ}が {痛|いた}い',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          meaning: { en: 'earache', vi: 'đau tai' }
        },
        {
          word: '{薬|くすり}',
          partOfSpeech: 'noun',
          meaning: { en: 'medicine', vi: 'thuốc (chữa bệnh)' }
        }
      ]
    }
  ]
};
