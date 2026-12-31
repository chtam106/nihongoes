import type { Bilingual } from '@/i18n/bilingual.ts';
import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 17 (ない形, obligations, health). */
export const n5Lesson17: Lesson<Bilingual> = {
  id: 'lesson-17',
  number: 17,
  title: {
    vi: 'Bạn phải uống thuốc',
    en: 'You have to take your medicine'
  },
  focus: {
    vi: 'Nói về triệu chứng khi ốm, nói đừng làm, phải làm hay không cần làm gì bằng thể ない, và nêu hạn chót với 〜までに.',
    en: "Talk about symptoms when you are ill, use the ない form to say what not to do, what you have to do and what you don't have to do, and give deadlines with 〜までに."
  },
  vocab: [
    {
      word: '{覚|おぼ}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ghi nhớ, học thuộc (漢字を〜: học thuộc chữ Hán)',
        en: 'to memorize, to learn by heart (漢字を〜: memorize kanji)'
      }
    },
    {
      word: '{忘|わす}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'quên (名前を〜: quên tên)',
        en: 'to forget (名前を〜: forget a name)'
      }
    },
    {
      word: '{無|な}くします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm mất (鍵を〜: làm mất chìa khóa)',
        en: 'to lose (something) (鍵を〜: lose a key)'
      }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nộp (レポートを〜: nộp báo cáo); cùng một từ với "lấy ra, đưa ra"',
        en: 'to hand in, to submit (レポートを〜: submit a report); the same word as "to take out"'
      }
    },
    {
      word: '{払|はら}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trả (tiền), thanh toán (お金を〜: trả tiền)',
        en: 'to pay (お金を〜: pay money)'
      }
    },
    {
      word: '{返|かえ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trả lại (本を〜: trả sách)',
        en: 'to return, to give back (本を〜: return a book)'
      }
    },
    {
      word: '{出|で}かけます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ra ngoài, đi khỏi nhà',
        en: 'to go out, to leave home'
      }
    },
    {
      word: '{脱|ぬ}ぎます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cởi (quần áo, giày, ...) (靴を〜: cởi giày)',
        en: 'to take off (clothes, shoes, ...) (靴を〜: take off shoes)'
      }
    },
    {
      word: '{持|も}って{行|い}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mang đi, mang theo (đến nơi khác)',
        en: 'to take (something along to another place)'
      }
    },
    {
      word: '{持|も}って{来|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mang đến (chỗ người nói)',
        en: 'to bring (something to where the speaker is)'
      }
    },
    {
      word: '{心|しん}{配|ぱい}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lo lắng (động từ, 家族を〜: lo cho gia đình)',
        en: "to worry (verb, 家族を〜: worry about one's family)"
      }
    },
    {
      word: '{残|ざん}{業|ぎょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm thêm giờ',
        en: 'to work overtime'
      }
    },
    {
      word: '{出|しゅっ}{張|ちょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi công tác',
        en: 'to go on a business trip'
      }
    },
    {
      word: '{飲|の}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'uống (thuốc) (薬を〜: uống thuốc)',
        en: 'to take (medicine) (薬を〜: take medicine; the same verb as "to drink")'
      }
    },
    {
      word: '{入|はい}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vào (bồn tắm) (お風呂に〜: tắm bồn)',
        en: 'to get in (the bath) (お風呂に〜: take a bath)'
      }
    },
    {
      word: '{大|たい}{切|せつ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'quan trọng, quý giá',
        en: 'important, precious'
      }
    },
    {
      word: '{大|だい}{丈|じょう}{夫|ぶ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ổn, không sao',
        en: 'all right, fine'
      }
    },
    {
      word: '{危|あぶ}ない',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'nguy hiểm',
        en: 'dangerous'
      }
    },
    {
      word: '{問|もん}{題|だい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'câu hỏi (trong bài thi, bài tập, ...); vấn đề',
        en: 'question (on a test, in an exercise, ...); problem'
      }
    },
    {
      word: '{答|こた}え',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'câu trả lời',
        en: 'answer'
      }
    },
    {
      word: '{禁|きん}{煙|えん}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'cấm hút thuốc',
        en: 'no smoking'
      }
    },
    {
      word: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thẻ bảo hiểm y tế',
        en: 'health insurance card'
      }
    },
    {
      word: '{風邪|かぜ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bệnh cảm',
        en: 'a cold'
      }
    },
    {
      word: '{熱|ねつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cơn sốt (熱が あります: bị sốt)',
        en: 'fever (熱が あります: have a fever)'
      }
    },
    {
      word: '{病|びょう}{気|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bệnh, việc bị ốm',
        en: 'illness, being sick'
      }
    },
    {
      word: '{薬|くすり}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thuốc (chữa bệnh)',
        en: 'medicine'
      }
    },
    {
      word: 'お{風|ふ}{呂|ろ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bồn tắm, việc tắm bồn',
        en: 'bathtub, bath'
      }
    },
    {
      word: '{上|うわ}{着|ぎ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'áo khoác, áo ngoài',
        en: 'jacket, outerwear'
      }
    },
    {
      word: '{下|した}{着|ぎ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ lót',
        en: 'underwear'
      }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bác sĩ (cách gọi khi đi khám)',
        en: 'doctor (what you call the doctor at a clinic)'
      }
    },
    {
      word: '{２|に}、{３|さん}{日|にち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hai, ba ngày',
        en: 'two or three days'
      }
    },
    {
      word: '{２|に}、{３|さん}〜',
      partOfSpeech: 'determiner',
      meaning: {
        vi: 'hai, ba ~',
        en: 'two or three ~'
      }
    },
    {
      word: '〜までに',
      partOfSpeech: 'particle',
      meaning: {
        vi: 'chậm nhất là ~ (hạn chót)',
        en: 'by ~ (deadline)'
      }
    },
    {
      word: 'ですから',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'vì vậy, cho nên (đứng đầu câu)',
        en: 'so, therefore (at the start of a sentence)'
      }
    },
    {
      word: 'それから',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'rồi còn, thêm nữa là (đứng đầu câu, nói thêm một ý)',
        en: 'also, and in addition (at the start of a sentence, to add another point)'
      }
    },
    {
      word: 'でも',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'nhưng (đứng đầu câu)',
        en: 'but, however (at the start of a sentence)'
      }
    },
    {
      word: 'のど',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'họng, cổ họng',
        en: 'throat'
      }
    }
  ],
  phrases: [
    {
      word: 'どうしましたか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị bị sao ạ? (hỏi khi thấy người kia không ổn)',
        en: "What's the matter? (asked when someone does not seem well)"
      }
    },
    {
      word: '〜が{痛|いた}いです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Đau ~. (のどが 痛いです: đau họng, 痛い là tính từ い)',
        en: 'My ~ hurts. (のどが 痛いです: my throat hurts; 痛い is an い-adjective)'
      }
    },
    {
      word: 'お{大|だい}{事|じ}に。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Giữ gìn sức khỏe nhé. (nói với người đang ốm)',
        en: 'Take care of yourself. (said to someone who is sick)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson17-doctor',
      title: {
        vi: 'Ở phòng khám',
        en: 'At the clinic'
      },
      summary: {
        vi: 'Chị Maria bị ốm, đi khám và nghe bác sĩ dặn dò.',
        en: 'Maria is sick, so she sees a doctor and gets some advice.'
      },
      speakers: [
        {
          id: 'nurse',
          name: '看護師',
          gender: 'female'
        },
        {
          id: 'maria',
          name: 'マリア',
          gender: 'female'
        },
        {
          id: 'doctor',
          name: '先生',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'nurse',
          ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を{見|み}せてください。',
          meaning: {
            vi: 'Chị cho tôi xem thẻ bảo hiểm y tế ạ.',
            en: 'Please show me your health insurance card.'
          }
        },
        {
          speakerId: 'maria',
          ja: 'すみません、{忘|わす}れました。',
          meaning: {
            vi: 'Xin lỗi, tôi quên mang rồi.',
            en: "I'm sorry, I forgot it."
          }
        },
        {
          speakerId: 'nurse',
          ja: 'じゃ、{金|きん}{曜|よう}{日|び}までに{持|も}って{来|き}てください。',
          meaning: {
            vi: 'Vậy chị mang đến chậm nhất là thứ sáu nhé.',
            en: 'Then please bring it by Friday.'
          }
        },
        {
          speakerId: 'doctor',
          ja: 'どうしましたか？',
          meaning: {
            vi: 'Chị bị sao ạ?',
            en: "What's the matter?"
          }
        },
        {
          speakerId: 'maria',
          ja: '{熱|ねつ}があります。のども{痛|いた}いです。',
          meaning: {
            vi: 'Tôi bị sốt. Họng cũng đau.',
            en: 'I have a fever. My throat hurts too.'
          }
        },
        {
          speakerId: 'doctor',
          ja: '{風邪|かぜ}ですね。この{薬|くすり}を{飲|の}んでください。お{酒|さけ}は{飲|の}まないでください。',
          meaning: {
            vi: 'Chị bị cảm rồi. Chị uống thuốc này nhé. Rượu thì chị đừng uống.',
            en: "You have a cold. Please take this medicine. Please don't drink alcohol."
          }
        },
        {
          speakerId: 'maria',
          ja: '{会|かい}{社|しゃ}を{休|やす}まなければなりませんか？',
          meaning: {
            vi: 'Tôi có phải nghỉ làm không ạ?',
            en: 'Do I have to take time off work?'
          }
        },
        {
          speakerId: 'doctor',
          ja: 'いいえ、{休|やす}まなくてもいいです。でも、{残|ざん}{業|ぎょう}しないでください。',
          meaning: {
            vi: 'Không, chị không cần nghỉ. Nhưng chị đừng làm thêm giờ.',
            en: "No, you don't have to take time off. But please don't work overtime."
          }
        },
        {
          speakerId: 'maria',
          ja: 'わかりました。ありがとうございました。',
          meaning: {
            vi: 'Tôi hiểu rồi. Cảm ơn bác sĩ.',
            en: 'I understand. Thank you, doctor.'
          }
        },
        {
          speakerId: 'doctor',
          ja: 'お{大|だい}{事|じ}に。',
          meaning: {
            vi: 'Chị giữ gìn sức khỏe nhé.',
            en: 'Take care of yourself.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson17-office',
      title: {
        vi: 'Nộp báo cáo',
        en: 'Handing in a report'
      },
      summary: {
        vi: 'Anh Miller hỏi tổ trưởng về hạn nộp báo cáo và việc làm thêm giờ.',
        en: 'Mr. Miller asks his section chief about a report deadline and working overtime.'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'boss',
          name: '課長',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: 'すみません、このレポートは{今日|きょう}、{出|だ}さなければなりませんか？',
          meaning: {
            vi: 'Xin lỗi, báo cáo này có phải nộp hôm nay không ạ?',
            en: 'Excuse me, does this report have to be handed in today?'
          }
        },
        {
          speakerId: 'boss',
          ja: 'いいえ、{今日|きょう}、{出|だ}さなくてもいいです。{金|きん}{曜|よう}{日|び}までに{出|だ}してください。',
          meaning: {
            vi: 'Không, hôm nay chưa cần nộp. Anh nộp chậm nhất là thứ sáu nhé.',
            en: "No, you don't have to hand it in today. Please hand it in by Friday."
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、わかりました。',
          meaning: {
            vi: 'Vâng, tôi hiểu rồi.',
            en: 'Yes, I understand.'
          }
        },
        {
          speakerId: 'boss',
          ja: '{大|たい}{切|せつ}なレポートです。ですから、{忘|わす}れないでください。',
          meaning: {
            vi: 'Đây là báo cáo quan trọng. Vì vậy anh đừng quên nhé.',
            en: "It's an important report. So please don't forget it."
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{今日|きょう}は{残|ざん}{業|ぎょう}しなければなりませんか？',
          meaning: {
            vi: 'Vâng. Hôm nay tôi có phải làm thêm giờ không ạ?',
            en: 'All right. Do I have to work overtime today?'
          }
        },
        {
          speakerId: 'boss',
          ja: 'いいえ、{残|ざん}{業|ぎょう}しなくてもいいですよ。{早|はや}く{帰|かえ}ってください。',
          meaning: {
            vi: 'Không, anh không cần làm thêm giờ đâu. Anh về sớm đi.',
            en: "No, you don't have to work overtime. Please go home early."
          }
        },
        {
          speakerId: 'miller',
          ja: 'ありがとうございます。',
          meaning: {
            vi: 'Cảm ơn anh.',
            en: 'Thank you.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson17-worry',
      title: {
        vi: 'Đừng lo',
        en: "Don't worry"
      },
      summary: {
        vi: 'Lin nói chuyện với anh Yamada về việc anh Miller bị ốm.',
        en: 'Lin talks with Mr. Yamada about Mr. Miller being sick.'
      },
      speakers: [
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        },
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ミラーさんは{病|びょう}{気|き}です。{私|わたし}はとても{心|しん}{配|ぱい}しています。',
          meaning: {
            vi: 'Anh Miller bị ốm. Tôi lo lắm.',
            en: "Mr. Miller is sick. I'm very worried."
          }
        },
        {
          speakerId: 'yamada',
          ja: '{心|しん}{配|ぱい}しないでください。{２|に}、{３|さん}{日|にち}{休|やす}みますから、{大|だい}{丈|じょう}{夫|ぶ}ですよ。',
          meaning: {
            vi: 'Đừng lo. Anh ấy nghỉ hai, ba ngày nên sẽ ổn thôi.',
            en: "Please don't worry. He's taking two or three days off, so he'll be fine."
          }
        },
        {
          speakerId: 'lin',
          ja: 'そうですか。じゃ、{私|わたし}は{果物|くだもの}を{持|も}って{行|い}きます。',
          meaning: {
            vi: 'Vậy à. Thế tôi mang hoa quả sang cho anh ấy.',
            en: "I see. Then I'll take him some fruit."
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
          ja: '{今日|きょう}はお{酒|さけ}を{飲|の}まない。',
          meaning: {
            vi: 'Hôm nay tôi không uống rượu. (nói thân mật)',
            en: "I'm not drinking alcohol today. (casual)"
          }
        }
      ],
      clozes: [
        {
          before: '{今日|きょう}は{会|かい}{社|しゃ}へ',
          answer: '{行|い}かない',
          after: '。',
          distractors: ['{行|い}きない', '{行|い}わない', '{行|い}くない'],
          meaning: {
            vi: 'Hôm nay tôi không đi làm. (nói thân mật)',
            en: "I'm not going to the office today. (casual)"
          }
        },
        {
          before: '{朝|あさ}ごはんを',
          answer: '{食|た}べない',
          after: '。',
          distractors: ['{食|た}べらない', '{食|た}べかない', '{食|た}べるない'],
          meaning: {
            vi: 'Tôi không ăn sáng. (nói thân mật)',
            en: "I don't eat breakfast. (casual)"
          }
        },
        {
          before: '{今|こん}{晩|ばん}、{宿|しゅく}{題|だい}を',
          answer: 'しない',
          after: '。',
          distractors: ['さない', 'すない', 'しらない'],
          meaning: {
            vi: 'Tối nay tôi không làm bài tập. (nói thân mật)',
            en: "I'm not doing my homework tonight. (casual)"
          }
        }
      ],
      title: {
        vi: 'Phủ định thân mật',
        en: 'Casual negative'
      },
      explanation: {
        vi: 'Thể ない là cách nói phủ định thân mật, dùng với bạn bè, người nhà. Khi nói lịch sự vẫn dùng 〜ません. Thể ない còn là nền để ghép các mẫu [〜ないで ください](n5-17: V-ないで ください), [〜なければ なりません](n5-17: V-なければ なりません), [〜なくても いいです](n5-17: V-なくても いいです) trong bài này.',
        en: 'The ない form is the casual negative, used with friends and family. In polite speech you still use 〜ません. The ない form is also the base for the patterns [〜ないで ください](n5-17: V-ないで ください), [〜なければ なりません](n5-17: V-なければ なりません) and [〜なくても いいです](n5-17: V-なくても いいです) in this lesson.'
      },
      link: {
        href: `${routes.guides.verbForms}#nai`,
        label: {
          vi: 'Xem cách đổi từ thể ます sang thể ない',
          en: 'See how to change the ます form to the ない form'
        }
      },
      examples: [
        {
          ja: '{今日|きょう}は{会|かい}{社|しゃ}へ{行|い}かない。',
          meaning: {
            vi: 'Hôm nay tôi không đi làm. (nói thân mật)',
            en: "I'm not going to the office today. (casual)"
          }
        },
        {
          ja: '{朝|あさ}ごはんを{食|た}べない。',
          meaning: {
            vi: 'Tôi không ăn sáng. (nói thân mật)',
            en: "I don't eat breakfast. (casual)"
          }
        },
        {
          ja: '{田|た}{中|なか}さんはパーティーに{来|こ}ない。',
          meaning: {
            vi: 'Anh Tanaka không đến bữa tiệc. (nói thân mật)',
            en: "Mr. Tanaka isn't coming to the party. (casual)"
          }
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      flashcardSentences: [
        {
          ja: '{心|しん}{配|ぱい}しないでください。',
          meaning: {
            vi: 'Đừng lo.',
            en: "Please don't worry."
          }
        }
      ],
      clozes: [
        {
          before: 'ここでたばこを',
          answer: '{吸|す}わないで',
          after: 'ください。',
          distractors: ['{吸|す}いないで', '{吸|す}あないで', '{吸|す}わなくて'],
          meaning: {
            vi: 'Xin đừng hút thuốc ở đây.',
            en: "Please don't smoke here."
          }
        },
        {
          before: '{心|しん}{配|ぱい}',
          answer: 'しないで',
          after: 'ください。',
          distractors: ['しなくて', 'さないで', 'しないて'],
          meaning: {
            vi: 'Đừng lo.',
            en: "Please don't worry."
          }
        },
        {
          before: '{今日|きょう}はお{風|ふ}{呂|ろ}に',
          answer: '{入|はい}らないで',
          after: 'ください。',
          distractors: ['{入|はい}りないで', '{入|はい}らなくて', '{入|はい}れないで'],
          meaning: {
            vi: 'Hôm nay anh/chị đừng tắm bồn.',
            en: "Please don't take a bath today."
          }
        }
      ],
      title: {
        vi: 'Xin đừng ~',
        en: "Please don't ~"
      },
      explanation: {
        vi: 'Lấy thể ない rồi thêm で ください để lịch sự nhờ ai đó đừng làm gì. Đây là dạng phủ định của [V-て ください](n5-14: V-て ください). Mẫu này còn dùng để trấn an người nghe, chẳng hạn khi bảo ai đó đừng lo. Còn muốn nói một việc không bắt buộc phải làm thì dùng [V-なくても いいです](n5-17: V-なくても いいです).',
        en: 'Take the ない form and add で ください to politely ask someone not to do something. It is the negative of [V-て ください](n5-14: V-て ください). You can also use it to reassure the listener, for example when you tell someone not to worry. To say that something does not have to be done, use [V-なくても いいです](n5-17: V-なくても いいです).'
      },
      examples: [
        {
          ja: 'ここでたばこを{吸|す}わないでください。',
          meaning: {
            vi: 'Xin đừng hút thuốc ở đây.',
            en: "Please don't smoke here."
          }
        },
        {
          ja: '{心|しん}{配|ぱい}しないでください。',
          meaning: {
            vi: 'Đừng lo.',
            en: "Please don't worry."
          }
        },
        {
          ja: '{今日|きょう}はお{風|ふ}{呂|ろ}に{入|はい}らないでください。',
          meaning: {
            vi: 'Hôm nay anh/chị đừng tắm bồn.',
            en: "Please don't take a bath today."
          }
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      flashcardSentences: [
        {
          ja: '{毎|まい}{日|にち}、{薬|くすり}を{飲|の}まなければなりません。',
          meaning: {
            vi: 'Tôi phải uống thuốc mỗi ngày. (nghĩa vụ, nói trang trọng)',
            en: 'I have to take medicine every day. (obligation, formal)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートは{金|きん}{曜|よう}{日|び}までに',
          answer: '{出|だ}さなければ',
          after: 'なりません。',
          distractors: ['{出|だ}しなければ', '{出|だ}さないで', '{出|だ}さなくても'],
          meaning: {
            vi: 'Báo cáo phải nộp chậm nhất là thứ sáu.',
            en: 'The report has to be handed in by Friday.'
          }
        },
        {
          before: '{病|びょう}{気|き}ですから、{薬|くすり}を{飲|の}ま',
          answer: 'なければなりません',
          after: '。',
          distractors: ['なくてもいいです', 'ないでください', 'なければなりませんか'],
          meaning: {
            vi: 'Vì bị ốm nên tôi phải uống thuốc.',
            en: "I'm sick, so I have to take medicine."
          }
        },
        {
          before: 'あした、{朝|あさ}{６|ろく}{時|じ}に',
          answer: '{起|お}きなければ',
          after: 'なりません。',
          distractors: ['{起|お}かなければ', '{起|お}きないで', '{起|お}きなくても'],
          meaning: {
            vi: 'Sáng mai tôi phải dậy lúc 6 giờ.',
            en: 'I have to get up at 6 tomorrow morning.'
          }
        }
      ],
      title: {
        vi: 'Phải ~',
        en: 'Have to ~'
      },
      explanation: {
        vi: 'V-なければ なりません nghĩa là phải làm gì. Lấy thể ない, bỏ い cuối rồi thêm ければ なりません. Ví dụ: {書|か}かない → {書|か}かなければ なりません (phải viết). Nghĩa đen là "nếu không làm thì không được". Mẫu này làm từ thể ない và kết thúc bằng ません, nhưng câu không có nghĩa phủ định. Cách nói khác cùng nghĩa: V-ないと いけません.',
        en: 'V-なければ なりません means that you have to do something. Take the ない form, drop the final い and add ければ なりません. For example: {書|か}かない → {書|か}かなければ なりません (have to write). Literally it means "if you don\'t do it, it won\'t do". The pattern is built on the ない form and ends in ません, but the sentence is not negative. Another way to say the same thing is V-ないと いけません.'
      },

      examples: [
        {
          ja: 'レポートは{金|きん}{曜|よう}{日|び}までに{出|だ}さなければなりません。',
          meaning: {
            vi: 'Báo cáo phải nộp chậm nhất là thứ sáu.',
            en: 'The report has to be handed in by Friday.'
          }
        },
        {
          ja: '{病|びょう}{気|き}ですから、{薬|くすり}を{飲|の}まなければなりません。',
          meaning: {
            vi: 'Vì bị ốm nên tôi phải uống thuốc.',
            en: "I'm sick, so I have to take medicine."
          }
        },
        {
          ja: 'パスポートを{見|み}せないといけません。',
          meaning: {
            vi: 'Tôi phải xuất trình hộ chiếu.',
            en: 'I have to show my passport.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Phải làm thì trả lời はい、〜なければ なりません, hoặc nhờ thẳng bằng はい、V-て ください. Không cần làm thì trả lời いいえ、[〜なくても いいです](n5-17: V-なくても いいです).',
          en: "If it has to be done, answer はい、〜なければ なりません, or simply ask the person to do it with はい、V-て ください. If it doesn't have to be done, answer いいえ、[〜なくても いいです](n5-17: V-なくても いいです)."
        },
        examples: [
          {
            ja: '{健|けん}{康|こう}{保|ほ}{険|けん}{証|しょう}を{持|も}って{来|こ}なければなりませんか？',
            meaning: {
              vi: 'Tôi có phải mang thẻ bảo hiểm y tế đến không?',
              en: 'Do I have to bring my health insurance card?'
            },

            dialogueGroup: 'qa-17-3-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'はい、{持|も}って{来|き}てください。',
            meaning: {
              vi: 'Vâng, anh mang đến nhé.',
              en: 'Yes, please bring it.'
            },

            dialogueGroup: 'qa-17-3-1',
            speaker: {
              name: '受付',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-なくても いいです',
      flashcardSentences: [
        {
          ja: 'あしたは{来|こ}なくてもいいです。',
          meaning: {
            vi: 'Ngày mai anh/chị không cần đến.',
            en: "You don't have to come tomorrow."
          }
        },
        {
          ja: 'あした{来|こ}なければなりませんか？',
          meaning: {
            vi: 'Ngày mai tôi có phải đến không?',
            en: 'Do I have to come tomorrow?'
          }
        }
      ],
      clozes: [
        {
          before: '{今日|きょう}は{残|ざん}{業|ぎょう}し',
          answer: 'なくても',
          after: 'いいです。',
          distractors: ['なければ', 'ないで', 'ても'],
          meaning: {
            vi: 'Hôm nay anh/chị không cần làm thêm giờ.',
            en: "You don't have to work overtime today."
          }
        },
        {
          before: '{問|もん}{題|だい}の{答|こた}えは',
          answer: '{覚|おぼ}えなくても',
          after: 'いいです。',
          distractors: ['{覚|おぼ}えても', '{覚|おぼ}えらなくても', '{覚|おぼ}えなければ'],
          meaning: {
            vi: 'Không cần học thuộc câu trả lời.',
            en: "You don't have to memorize the answers to the questions."
          }
        },
        {
          before:
            '「あした{出|しゅっ}{張|ちょう}しなくてもいいですか？」「はい、{出|しゅっ}{張|ちょう}しなくても',
          answer: 'いいです',
          after: '。」',
          distractors: ['いけません', 'なりません', 'いいですか'],
          meaning: {
            vi: 'Ngày mai tôi không đi công tác có được không? - Được, anh/chị không cần đi.',
            en: "Is it OK if I don't go on the business trip tomorrow? - Yes, you don't have to go."
          }
        }
      ],
      title: {
        vi: 'Không cần ~',
        en: "Don't have to ~"
      },
      explanation: {
        vi: 'V-なくても いいです nghĩa là không cần làm. Lấy thể ない, bỏ い cuối rồi thêm くても いいです. Ví dụ: {書|か}かない → {書|か}かなくても いいです (không cần viết). Đừng nhầm với [V-ないで ください](n5-17: V-ないで ください) (đừng làm).',
        en: "V-なくても いいです means that you don't have to do something. Take the ない form, drop the final い and add くても いいです. For example: {書|か}かない → {書|か}かなくても いいです (don't have to write). Do not confuse it with [V-ないで ください](n5-17: V-ないで ください) (please don't do it)."
      },

      examples: [
        {
          ja: '{今日|きょう}は{残|ざん}{業|ぎょう}しなくてもいいです。',
          meaning: {
            vi: 'Hôm nay anh/chị không cần làm thêm giờ.',
            en: "You don't have to work overtime today."
          }
        },
        {
          ja: '{問|もん}{題|だい}の{答|こた}えは{覚|おぼ}えなくてもいいです。',
          meaning: {
            vi: 'Không cần học thuộc câu trả lời.',
            en: "You don't have to memorize the answers to the questions."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Được hỏi 〜なければ なりませんか (có phải làm không?): phải làm thì はい、〜なければ なりません, không cần thì いいえ、〜なくても いいです.\nĐược hỏi 〜なくても いいですか (không làm có được không?): được thì はい、〜なくても いいです, không được thì いいえ、〜なければ なりません.',
          en: "When you are asked 〜なければ なりませんか (do I have to?): say はい、〜なければ なりません if it has to be done, or いいえ、〜なくても いいです if it doesn't.\nWhen you are asked 〜なくても いいですか (is it OK if I don't?): say はい、〜なくても いいです if that is OK, or いいえ、〜なければ なりません if it isn't."
        },
        examples: [
          {
            ja: 'あした{出|しゅっ}{張|ちょう}しなくてもいいですか？',
            meaning: {
              vi: 'Ngày mai tôi không đi công tác có được không?',
              en: "Is it OK if I don't go on the business trip tomorrow?"
            },

            dialogueGroup: 'qa-17-4-1',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: 'はい、{出|しゅっ}{張|ちょう}しなくてもいいです。',
            meaning: {
              vi: 'Được, anh không cần đi.',
              en: "Yes, you don't have to go."
            },

            dialogueGroup: 'qa-17-4-1',
            speaker: {
              name: '課長',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Topic は (を→は)',
      flashcardSentences: [
        {
          ja: '{肉|にく}は{食|た}べますが、{魚|さかな}は{食|た}べません。',
          meaning: {
            vi: 'Thịt thì tôi ăn, nhưng cá thì không.',
            en: "I eat meat, but I don't eat fish."
          }
        }
      ],
      clozes: [
        {
          before: '{私|わたし}は{毎|まい}{日|にち}コーヒーを{飲|の}みます。お{茶|ちゃ}',
          answer: 'は',
          after: '{飲|の}みません。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            vi: 'Ngày nào tôi cũng uống cà phê. Còn trà thì tôi không uống. (đối lập với cà phê)',
            en: "I drink coffee every day. Tea, I don't drink. (in contrast with coffee)"
          }
        },
        {
          before: '{肉|にく}は{食|た}べます。{魚|さかな}',
          answer: 'は',
          after: '{食|た}べません。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            vi: 'Thịt thì tôi ăn. Còn cá thì tôi không ăn. (đối lập với thịt)',
            en: "Meat, I eat. Fish, I don't eat. (in contrast with meat)"
          }
        },
        {
          before: '{上|うわ}{着|ぎ}',
          answer: 'は',
          after: '{脱|ぬ}いでください。{下|した}{着|ぎ}は{脱|ぬ}がなくてもいいです。',
          distractors: ['を', 'が', 'も'],
          meaning: {
            vi: 'Áo khoác thì anh/chị cởi ra nhé. Còn đồ lót thì không cần cởi. (đối lập hai thứ)',
            en: "Please take off your jacket. Your underwear, you don't have to take off. (contrasting two things)"
          }
        }
      ],
      explanation: {
        vi: 'Dùng khi muốn nói riêng về một thứ, nhất là khi đem nó so với thứ khác, giống "... thì" trong tiếng Việt.\nCách đổi: bỏ を, đặt は vào chỗ đó. Thứ đi với は như vậy gọi là chủ đề, tức điều mà câu nói về.\nVí dụ: {肉|にく}を {食|た}べます → {肉|にく}は {食|た}べます.\n{肉|にく}を {食|た}べます chỉ kể việc ăn thịt. {肉|にく}は {食|た}べます ngầm ý "thịt thì ăn, còn thứ khác thì chưa chắc", như khi được hỏi ăn thịt, ăn cá được không.\nCâu đã có {私|わたし}は thì {肉|にく}は đứng ngay sau nó, đúng chỗ của {肉|にく}を: {私|わたし}は {肉|にく}は {食|た}べます. Một câu có hai は vẫn được, nhưng khi đã rõ là ai thì thường bỏ {私|わたし}は.\nKhông có gì để so thì は dùng cho thứ cả hai người đã biết, đang nói tới. Ví dụ: người kia mang tài liệu đến, mình chỉ chỗ để: {資|し}{料|りょう}を ここに {置|お}いて ください → {資|し}{料|りょう}は ここに {置|お}いて ください.',
        en: 'Use this to talk about one thing in particular, especially to set it against other things, a bit like "as for ..." in English.\nHow to change it: drop を and put は in its place. The thing marked with は like this is called the topic, meaning what the sentence is about.\nExample: {肉|にく}を {食|た}べます → {肉|にく}は {食|た}べます.\n{肉|にく}を {食|た}べます just says that you eat meat. {肉|にく}は {食|た}べます implies "meat, yes, I eat; other things, I\'m not so sure", as when someone asks whether you can eat meat and fish.\nIf the sentence already has {私|わたし}は, {肉|にく}は comes right after it, where {肉|にく}を was: {私|わたし}は {肉|にく}は {食|た}べます. A sentence with two は is fine, but when it is clear who you mean, {私|わたし}は is usually left out.\nWhen there is nothing to compare, は marks something both speakers already know and are talking about. For example, someone brings over some documents and you show them where to put them: {資|し}{料|りょう}を ここに {置|お}いて ください → {資|し}{料|りょう}は ここに {置|お}いて ください.'
      },
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{日|にち}コーヒーを{飲|の}みます。お{茶|ちゃ}は{飲|の}みません。',
          meaning: {
            vi: 'Ngày nào tôi cũng uống cà phê. Còn trà thì tôi không uống.',
            en: "I drink coffee every day. Tea, I don't drink."
          }
        },
        {
          ja: '{肉|にく}は{食|た}べます。{魚|さかな}は{食|た}べません。',
          meaning: {
            vi: 'Thịt thì tôi ăn. Còn cá thì tôi không ăn.',
            en: "Meat, I eat. Fish, I don't eat."
          }
        },
        {
          ja: '{上|うわ}{着|ぎ}は{脱|ぬ}いでください。{下|した}{着|ぎ}は{脱|ぬ}がなくてもいいです。',
          meaning: {
            vi: 'Áo khoác thì anh/chị cởi ra nhé. Còn đồ lót thì không cần cởi.',
            en: "Please take off your jacket. Your underwear, you don't have to take off."
          }
        },
        {
          ja: '{資|し}{料|りょう}はここに{置|お}いてください。',
          meaning: {
            vi: 'Tài liệu thì anh/chị để ở đây nhé.',
            en: 'Please put the documents here.'
          }
        }
      ]
    },
    {
      pattern: 'N までに V',
      flashcardSentences: [
        {
          ja: '{６|ろく}{時|じ}までに{帰|かえ}らなければなりません。',
          meaning: {
            vi: 'Chậm nhất là 6 giờ tôi phải về nhà. (nghĩa vụ, nói trang trọng)',
            en: 'I have to go home by 6. (obligation, formal)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートは{来|らい}{週|しゅう}の{月|げつ}{曜|よう}{日|び}',
          answer: 'までに',
          after: '{出|だ}してください。',
          distractors: ['まで', 'に', 'から'],
          meaning: {
            vi: 'Anh/Chị nộp báo cáo chậm nhất là thứ hai tuần sau nhé. (hạn chót)',
            en: 'Please hand in the report by Monday of next week. (a deadline)'
          }
        },
        {
          before: '{５|ご}{時|じ}',
          answer: 'まで',
          after: 'ここで{待|ま}ってください。',
          distractors: ['までに', 'に', 'から'],
          meaning: {
            vi: 'Anh/Chị đợi ở đây đến 5 giờ nhé. (đợi suốt cho đến lúc đó)',
            en: 'Please wait here until 5. (waiting the whole time until then)'
          }
        },
        {
          before: '{本|ほん}は{金|きん}{曜|よう}{日|び}',
          answer: 'までに',
          after: '{返|かえ}してください。',
          distractors: ['まで', 'から', 'で'],
          meaning: {
            vi: 'Anh/Chị trả sách chậm nhất là thứ sáu nhé. (hạn chót)',
            en: 'Please return the book by Friday. (a deadline)'
          }
        }
      ],
      title: {
        vi: 'Chậm nhất là ~',
        en: 'By ~'
      },
      explanation: {
        vi: 'N までに V: việc phải xong chậm nhất vào lúc N, đúng lúc N vẫn được. {金|きん}{曜|よう}{日|び}までに {出|だ}します là nộp chậm nhất vào thứ sáu. Còn [まで](n5-4: N1 から N2 まで) một mình là việc kéo dài suốt đến lúc đó. {金|きん}{曜|よう}{日|び}まで {休|やす}みます là nghỉ đến hết thứ sáu.',
        en: 'N までに V: the action must be done no later than N, and N itself is still in time. {金|きん}{曜|よう}{日|び}までに {出|だ}します means handing something in by Friday. [まで](n5-4: N1 から N2 まで) on its own is for something that continues the whole time up to that point. {金|きん}{曜|よう}{日|び}まで {休|やす}みます means being off through Friday.'
      },

      examples: [
        {
          ja: 'レポートは{来|らい}{週|しゅう}の{月|げつ}{曜|よう}{日|び}までに{出|だ}してください。',
          meaning: {
            vi: 'Anh/Chị nộp báo cáo chậm nhất là thứ hai tuần sau nhé.',
            en: 'Please hand in the report by Monday of next week.'
          }
        },
        {
          ja: 'あしたは{６|ろく}{時|じ}までに{起|お}きなければなりません。',
          meaning: {
            vi: 'Ngày mai chậm nhất là 6 giờ tôi phải dậy.',
            en: 'I have to get up by 6 tomorrow.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{本|ほん}はいつまでに{返|かえ}さなければなりませんか？',
            meaning: {
              vi: 'Chậm nhất là khi nào tôi phải trả sách ạ?',
              en: 'By when do I have to return the book?'
            },

            dialogueGroup: 'qa-17-6-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{来|らい}{週|しゅう}の{水|すい}{曜|よう}{日|び}までに{返|かえ}してください。',
            meaning: {
              vi: 'Anh trả chậm nhất là thứ tư tuần sau nhé.',
              en: 'Please return it by Wednesday of next week.'
            },

            dialogueGroup: 'qa-17-6-1',
            speaker: {
              name: '係員',
              gender: 'female'
            }
          }
        ]
      }
    }
  ]
};
