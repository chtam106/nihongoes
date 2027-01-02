import type { Bilingual } from '@/i18n/bilingual.ts';
import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 19 (た形, たことがある, たりたり, なる). */
export const n5Lesson19: Lesson<Bilingual> = {
  id: 'lesson-19',
  number: 19,
  title: {
    vi: 'Bạn đã từng leo núi Phú Sĩ chưa?',
    en: 'Have you ever climbed Mount Fuji?'
  },
  focus: {
    vi: 'Nói về việc đã từng làm với 〜たことがあります, liệt kê hoạt động với 〜たり〜たり, và miêu tả sự thay đổi với 〜く/〜に なります.',
    en: 'Talk about things you have done before with 〜たことがあります, list activities with 〜たり〜たり, and describe changes with 〜く/〜に なります.'
  },
  vocab: [
    {
      word: '{登|のぼ}ります／{上|のぼ}ります',
      reading: 'のぼります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'leo, lên (山に〜: leo núi)',
        en: 'to climb, to go up (山に〜: to climb a mountain)'
      }
    },
    {
      word: '{泊|と}まります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ở lại, nghỉ lại qua đêm (ホテルに〜: ở khách sạn)',
        en: 'to stay (overnight) (ホテルに〜: to stay at a hotel)'
      }
    },
    {
      word: '{掃|そう}{除|じ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dọn dẹp, dọn vệ sinh (phòng, nhà, ...)',
        en: 'to clean (a room, a house, ...)'
      }
    },
    {
      word: '{洗|せん}{濯|たく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giặt (quần áo)',
        en: 'to do the laundry, to wash (clothes)'
      }
    },
    {
      word: 'なります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trở thành, trở nên',
        en: 'to become'
      }
    },
    {
      word: '{眠|ねむ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'buồn ngủ',
        en: 'sleepy'
      }
    },
    {
      word: '{強|つよ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mạnh, khỏe (có sức lực)',
        en: 'strong'
      }
    },
    {
      word: '{弱|よわ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'yếu',
        en: 'weak'
      }
    },
    {
      word: '{練|れん}{習|しゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc luyện tập (〜を します: luyện tập)',
        en: 'practice (〜を します: to practice)'
      }
    },
    {
      word: 'ゴルフ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'golf - gôn (〜を します: chơi gôn)',
        en: 'golf (〜を します: to play golf)'
      }
    },
    {
      word: '{相撲|すもう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vật Sumo (〜を します: đấu vật Sumo)',
        en: 'sumo wrestling (〜を します: to do sumo)'
      }
    },
    {
      word: 'お{茶|ちゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trà đạo (〜を します: làm trà đạo, cũng là từ chỉ trà để uống)',
        en: 'tea ceremony (〜を します: to do the tea ceremony; also the word for the tea you drink)'
      }
    },
    {
      word: '{日|ひ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày (休みの 日: ngày nghỉ)',
        en: 'day (休みの 日: a day off)'
      }
    },
    {
      word: '{調|ちょう}{子|し}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tình trạng (sức khỏe, máy móc, ...)',
        en: "condition (of one's health, a machine, ...)"
      }
    },
    {
      word: '{一|いち}{度|ど}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'một lần',
        en: 'once'
      }
    },
    {
      word: '{一|いち}{度|ど}も',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'chưa lần nào, chưa bao giờ (dùng với phủ định)',
        en: 'not once, never (used with a negative)'
      }
    },
    {
      word: 'だんだん',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'dần dần',
        en: 'gradually'
      }
    },
    {
      word: 'もうすぐ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'sắp, sắp sửa',
        en: 'soon'
      }
    },
    {
      word: 'おかげさまで',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'nhờ trời, nhờ mọi người (nói khi báo tin tốt về mình, để cảm ơn người đã hỏi thăm)',
        en: 'thank you for asking, thankfully (said when you share good news about yourself, to thank someone for their concern)'
      }
    },
    {
      word: 'ダイエット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'diet - việc ăn kiêng, việc giảm cân (〜を します: ăn kiêng, giảm cân)',
        en: 'diet, effort to lose weight (〜を します: to go on a diet, to try to lose weight)'
      }
    },
    {
      word: '{無|む}{理|り} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'quá sức, không làm nổi',
        en: 'too much (for someone), impossible'
      }
    },
    {
      word: '{体|からだ}にいい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'tốt cho sức khỏe',
        en: 'good for your health'
      }
    }
  ],
  phrases: [
    {
      word: '{乾|かん}{杯|ぱい}',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Cạn ly! / Nâng ly!',
        en: 'Cheers!'
      }
    },
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Đúng vậy nhỉ. / Tôi cũng thấy thế.',
        en: "That's true. / I agree."
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson19-genki',
      title: {
        vi: 'Chị khỏe lại rồi nhỉ',
        en: "You're well again"
      },
      summary: {
        vi: 'Anh Miller và chị Sato vừa uống vừa nói chuyện sức khỏe, giảm cân.',
        en: 'Mr. Miller and Ms. Sato talk about health and dieting over drinks.'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{乾|かん}{杯|ぱい}！{佐|さ}{藤|とう}さん、{元|げん}{気|き}になりましたね。',
          meaning: {
            vi: 'Cạn ly! Chị Sato khỏe lại rồi nhỉ.',
            en: "Cheers! You're well again, aren't you, Ms. Sato?"
          }
        },
        {
          speakerId: 'sato',
          ja: '{乾|かん}{杯|ぱい}！おかげさまで、{調|ちょう}{子|し}がよくなりました。',
          meaning: {
            vi: 'Cạn ly! Nhờ trời, tôi khỏe hơn rồi.',
            en: "Cheers! Thank you for asking. I'm feeling better now."
          }
        },
        {
          speakerId: 'miller',
          ja: '{病|びょう}{気|き}でしたか？',
          meaning: {
            vi: 'Chị bị ốm ạ?',
            en: 'Were you sick?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ。{先|せん}{月|げつ}、{無|む}{理|り}なダイエットをしました。{毎|まい}{晩|ばん}ジョギングをしたり、プールで{泳|およ}いだりしました。とても{疲|つか}れました。',
          meaning: {
            vi: 'Không. Tháng trước tôi giảm cân quá sức. Tối nào tôi cũng chạy bộ, bơi ở bể bơi các thứ. Mệt lắm.',
            en: 'No. Last month I pushed myself too hard trying to lose weight. Every night I did things like jogging and swimming in the pool. I got very tired.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{大|たい}{変|へん}でしたね。{今|いま}もダイエットをしていますか？',
          meaning: {
            vi: 'Vất vả quá nhỉ. Bây giờ chị vẫn đang giảm cân à?',
            en: 'That must have been hard. Are you still trying to lose weight now?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ。でも、{毎|まい}{朝|あさ}、{３０分|さんじゅっぷん}ぐらい{散|さん}{歩|ぽ}しています。',
          meaning: {
            vi: 'Không. Nhưng mỗi sáng tôi đi dạo khoảng 30 phút.',
            en: 'No. But I take a walk for about 30 minutes every morning.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいですね。{散|さん}{歩|ぽ}は{体|からだ}にいいですよ。',
          meaning: {
            vi: 'Hay quá. Đi dạo tốt cho sức khỏe đấy.',
            en: "That's nice. Walking is good for your health."
          }
        },
        {
          speakerId: 'sato',
          ja: 'そうですね。',
          meaning: {
            vi: 'Đúng vậy nhỉ.',
            en: "That's true."
          }
        }
      ]
    },
    {
      id: 'conv-lesson19-ocha',
      title: {
        vi: 'Chị đã từng thử trà đạo chưa?',
        en: 'Have you ever tried the tea ceremony?'
      },
      summary: {
        vi: 'Chị Kimura kể cho Lin về việc tập trà đạo của mình.',
        en: 'Ms. Kimura tells Lin about practicing the tea ceremony.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'kimura',
          name: '木村',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: '{木|き}{村|むら}さん、{休|やす}みの{日|ひ}は{何|なに}をしますか？',
          meaning: {
            vi: 'Chị Kimura, ngày nghỉ chị làm gì?',
            en: 'Ms. Kimura, what do you do on your days off?'
          }
        },
        {
          speakerId: 'kimura',
          ja: '{掃|そう}{除|じ}したり、お{茶|ちゃ}の{練|れん}{習|しゅう}をしたりします。リンさんはお{茶|ちゃ}をしたことがありますか？',
          meaning: {
            vi: 'Tôi dọn dẹp, tập trà đạo các thứ. Chị Lin đã từng thử trà đạo chưa?',
            en: 'I do things like cleaning and practicing the tea ceremony. Have you ever tried the tea ceremony, Ms. Lin?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'いいえ、{一|いち}{度|ど}もありません。{難|むずか}しいですか？',
          meaning: {
            vi: 'Chưa, chưa lần nào. Có khó không ạ?',
            en: 'No, never. Is it difficult?'
          }
        },
        {
          speakerId: 'kimura',
          ja: 'ええ、{少|すこ}し{難|むずか}しいです。でも、だんだん{上手|じょうず}になりますよ。',
          meaning: {
            vi: 'Ừ, hơi khó. Nhưng rồi sẽ giỏi dần lên thôi.',
            en: "Yes, it's a little difficult. But you'll gradually get better at it."
          }
        },
        {
          speakerId: 'lin',
          ja: 'そうですか。{木|き}{村|むら}さんはお{茶|ちゃ}の{先|せん}{生|せい}になりたいですか？',
          meaning: {
            vi: 'Vậy à. Chị Kimura có muốn trở thành cô giáo dạy trà đạo không?',
            en: 'I see. Do you want to become a tea ceremony teacher, Ms. Kimura?'
          }
        },
        {
          speakerId: 'kimura',
          ja: 'はい。ですから、{毎|まい}{日|にち}{練|れん}{習|しゅう}しています。{土|ど}{曜|よう}{日|び}に{家|うち}でお{茶|ちゃ}をします。いっしょにいかがですか？',
          meaning: {
            vi: 'Có. Vì vậy ngày nào tôi cũng tập. Thứ bảy tôi có buổi trà đạo ở nhà. Chị đến cùng nhé?',
            en: "Yes. That's why I practice every day. I'm doing the tea ceremony at home on Saturday. Would you like to join us?"
          }
        },
        {
          speakerId: 'lin',
          ja: 'ありがとうございます。ぜひ{行|い}きたいです。',
          meaning: {
            vi: 'Cảm ơn chị. Tôi rất muốn đến.',
            en: "Thank you. I'd love to come."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た',
      flashcardSentences: [
        {
          ja: 'きのう{友|とも}{達|だち}に{会|あ}った。',
          meaning: {
            vi: 'Hôm qua tôi gặp một người bạn. (nói thân mật)',
            en: 'I met a friend yesterday. (casual)'
          }
        }
      ],
      clozes: [
        {
          before: '{相撲|すもう}を',
          answer: '{見|み}た',
          after: '。',
          distractors: ['{見|み}った', '{見|み}て', '{見|み}る'],
          meaning: {
            vi: 'Tôi đã xem vật Sumo. (nói thân mật)',
            en: 'I watched sumo. (casual)'
          }
        },
        {
          before: 'きのう{友|とも}{達|だち}に',
          answer: '{会|あ}った',
          after: '。',
          distractors: ['{会|あ}いた', '{会|あ}んだ', '{会|あ}う'],
          meaning: {
            vi: 'Hôm qua tôi gặp một người bạn. (nói thân mật)',
            en: 'I met a friend yesterday. (casual)'
          }
        },
        {
          before: 'きのうこの{本|ほん}を',
          answer: '{読|よ}んだ',
          after: '。',
          distractors: ['{読|よ}みた', '{読|よ}った', '{読|よ}むた'],
          meaning: {
            vi: 'Hôm qua tôi đọc quyển sách này. (nói thân mật)',
            en: 'I read this book yesterday. (casual)'
          }
        }
      ],
      explanation: {
        vi: 'Thể た là cách nói về việc đã qua khi nói thân mật với bạn bè, người nhà. Khi nói lịch sự vẫn dùng 〜ました. Thể た còn dùng để tạo các mẫu [たことが あります](n5-19: V-た ことが あります) và [たり](n5-19: V-たり、V-たり します) trong bài này.\nCách đổi giống hệt [thể て](/guides/verb-forms#te), chỉ đổi て thành た, で thành だ ({書|か}いて → {書|か}いた, {飲|の}んで → {飲|の}んだ, {食|た}べて → {食|た}べた, {来|き}て → {来|き}た, して → した).',
        en: 'The た form is the casual way to talk about the past, used with friends and family. In polite speech you still use 〜ました. The た form is also used to make the patterns [たことが あります](n5-19: V-た ことが あります) and [たり](n5-19: V-たり、V-たり します) in this lesson.\nMake it exactly like [the て form](/guides/verb-forms#te), but change て to た and で to だ ({書|か}いて → {書|か}いた, {飲|の}んで → {飲|の}んだ, {食|た}べて → {食|た}べた, {来|き}て → {来|き}た, して → した).'
      },

      link: {
        href: `${routes.guides.verbForms}#ta`,
        label: {
          vi: 'Xem cách đổi từ thể ます sang thể た',
          en: 'See how to change the ます form to the た form'
        }
      },
      examples: [
        {
          ja: '{相撲|すもう}を{見|み}ました。',
          meaning: {
            vi: 'Tôi đã xem vật Sumo. (nói lịch sự)',
            en: 'I watched sumo. (polite)'
          }
        },
        {
          ja: '{相撲|すもう}を{見|み}た。',
          meaning: {
            vi: 'Tôi đã xem vật Sumo. (nói thân mật)',
            en: 'I watched sumo. (casual)'
          }
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',
      flashcardSentences: [
        {
          ja: '{富|ふ}{士|じ}{山|さん}に{登|のぼ}ったことがあります。',
          meaning: {
            vi: 'Tôi đã từng leo núi Phú Sĩ.',
            en: 'I have climbed Mount Fuji.'
          }
        },
        {
          ja: 'はい、{２|に}{回|かい}あります。',
          meaning: {
            vi: 'Rồi, 2 lần. (trả lời câu "Anh/Chị đã từng leo núi Phú Sĩ chưa?")',
            en: 'Yes, twice. (answer to "Have you ever climbed Mount Fuji?")'
          }
        },
        {
          ja: 'いいえ、{一|いち}{度|ど}もありません。',
          meaning: {
            vi: 'Chưa, chưa lần nào. (trả lời câu "Anh/Chị đã từng leo núi Phú Sĩ chưa?")',
            en: 'No, never. (answer to "Have you ever climbed Mount Fuji?")'
          }
        },
        {
          ja: '{富|ふ}{士|じ}{山|さん}に{登|のぼ}ったことがありますか？',
          meaning: {
            vi: 'Anh/Chị đã từng leo núi Phú Sĩ chưa?',
            en: 'Have you ever climbed Mount Fuji?'
          }
        }
      ],

      clozes: [
        {
          before: '{北|ほっ}{海|かい}{道|どう}へ',
          answer: '{行|い}った',
          after: 'ことがありますか？',
          distractors: ['{行|い}いた', '{行|い}きた', '{行|い}く'],
          meaning: {
            vi: 'Anh/Chị đã từng đi Hokkaido chưa?',
            en: 'Have you ever been to Hokkaido?'
          }
        },
        {
          before: '{馬|うま}に{乗|の}った',
          answer: 'こと',
          after: 'がありますか？',
          distractors: ['の', 'もの', 'が'],
          meaning: {
            vi: 'Anh/Chị đã từng cưỡi ngựa chưa?',
            en: 'Have you ever ridden a horse?'
          }
        },
        {
          before: '「{馬|うま}に{乗|の}ったことがありますか？」「いいえ、',
          answer: '{一|いち}{度|ど}も',
          after: 'ありません。」',
          distractors: ['{一|いち}{度|ど}', 'もう', 'いつも'],
          meaning: {
            vi: 'Anh/Chị đã từng cưỡi ngựa chưa? - Chưa, chưa lần nào.',
            en: 'Have you ever ridden a horse? - No, never.'
          }
        }
      ],
      title: {
        vi: 'Đã từng làm',
        en: 'Have done before'
      },
      explanation: {
        vi: 'Thể た + ことが あります nói mình từng có kinh nghiệm làm việc gì, giống "đã từng". Chưa từng thì dùng ことが ありません. Nếu chỉ kể một việc đã làm vào lúc nào đó (hôm qua, năm ngoái) thì dùng 〜ました, không dùng mẫu này. Tiếng Việt có chữ "đã" nhưng cuối câu vẫn là あります, không đổi thành ありました.',
        en: 'た form + ことが あります says that you have the experience of doing something, like "have (ever) done" in English. If you have never done it, use ことが ありません. When you simply tell what you did at a certain time (yesterday, last year), use 〜ました, not this pattern. The experience is in the past, but the sentence still ends in あります, not ありました.'
      },

      examples: [
        {
          ja: '{馬|うま}に{乗|の}ったことがあります。',
          meaning: {
            vi: 'Tôi đã từng cưỡi ngựa. (乗ります dùng cho cả xe và ngựa)',
            en: 'I have ridden a horse. (乗ります is used for both vehicles and horses)'
          }
        },
        {
          ja: '{去|きょ}{年|ねん}、{北|ほっ}{海|かい}{道|どう}で{馬|うま}に{乗|の}りました。',
          meaning: {
            vi: 'Năm ngoái tôi cưỡi ngựa ở Hokkaido.',
            en: 'I rode a horse in Hokkaido last year.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi bằng 〜た ことが ありますか. Trả lời ngắn: はい、あります (rồi) hoặc いいえ、ありません (chưa). Muốn nói rõ số lần thì nói はい、{一|いち}{度|ど} あります (rồi, một lần). Hai, ba lần trở lên thì đếm bằng 〜{回|かい} ({３|さん}{回|かい} あります). Chưa lần nào thì nói いいえ、{一|いち}{度|ど}も ありません. {一|いち}{度|ど}も chỉ đi với phủ định.',
          en: "Ask with 〜た ことが ありますか. Short answers: はい、あります (yes, I have) or いいえ、ありません (no, I haven't). To say how many times, say はい、{一|いち}{度|ど} あります (yes, once). For two, three or more times, count with 〜{回|かい} ({３|さん}{回|かい} あります). If you have never done it, say いいえ、{一|いち}{度|ど}も ありません. {一|いち}{度|ど}も is only used with a negative."
        },
        examples: [
          {
            ja: '{北|ほっ}{海|かい}{道|どう}へ{行|い}ったことがありますか？',
            meaning: {
              vi: 'Chị đã từng đi Hokkaido chưa?',
              en: 'Have you ever been to Hokkaido?'
            },

            dialogueGroup: 'qa-19-2-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'はい、{一|いち}{度|ど}あります。',
            meaning: {
              vi: 'Rồi, một lần.',
              en: 'Yes, once.'
            },

            dialogueGroup: 'qa-19-2-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{馬|うま}に{乗|の}ったことがありますか？',
            meaning: {
              vi: 'Bạn đã từng cưỡi ngựa chưa?',
              en: 'Have you ever ridden a horse?'
            },

            dialogueGroup: 'qa-19-2-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{一|いち}{度|ど}もありません。',
            meaning: {
              vi: 'Chưa, chưa lần nào.',
              en: 'No, never.'
            },

            dialogueGroup: 'qa-19-2-2',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-たり、V-たり します',
      flashcardSentences: [
        {
          ja: '{週|しゅう}{末|まつ}は{掃|そう}{除|じ}したり、{洗|せん}{濯|たく}したりします。',
          meaning: {
            vi: 'Cuối tuần tôi dọn dẹp, giặt giũ, v.v. (liệt kê vài việc làm tiêu biểu)',
            en: 'On weekends I do things like cleaning and laundry. (listing a few typical activities)'
          }
        }
      ],
      clozes: [
        {
          before: '{休|やす}みの{日|ひ}はテニスを',
          answer: 'したり',
          after: '、{散|さん}{歩|ぽ}したりします。',
          distractors: ['するたり', 'した', 'しり'],
          meaning: {
            vi: 'Ngày nghỉ tôi chơi quần vợt, đi dạo, v.v.',
            en: 'On my days off I do things like playing tennis and taking walks.'
          }
        },
        {
          before:
            '{冬|ふゆ}{休|やす}みはお{寺|てら}を{見|み}たり、{友|とも}{達|だち}とパーティーをしたり',
          answer: 'しました',
          after: '。',
          distractors: ['します', 'しませんでした', 'して'],
          meaning: {
            vi: 'Kỳ nghỉ đông tôi đã đi thăm chùa, tổ chức tiệc với bạn bè, v.v.',
            en: 'During the winter vacation I did things like visiting temples and having parties with friends.'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}は{掃|そう}{除|じ}したり、',
          answer: '{洗|せん}{濯|たく}したり',
          after: 'します。',
          distractors: [
            '{洗|せん}{濯|たく}して',
            '{洗|せん}{濯|たく}した',
            '{洗|せん}{濯|たく}しったり'
          ],
          meaning: {
            vi: 'Chủ nhật tôi dọn dẹp, giặt giũ, v.v.',
            en: 'On Sundays I do things like cleaning and laundry.'
          }
        }
      ],
      title: {
        vi: 'Kể vài việc làm ví dụ',
        en: 'Giving a few activities as examples'
      },
      explanation: {
        vi: 'V-たり、V-たり します kể ra hai, ba việc làm ví dụ, ngoài ra còn việc khác, không theo thứ tự nào. Kể vài danh từ làm ví dụ thì dùng [や](n5-10: N1 や N2 [など]), còn kể vài việc làm thì dùng mẫu này. Lấy thể た thêm り cho mọi động từ, kể cả động từ cuối, rồi kết thúc bằng します. Chỉ します ở cuối đổi theo thời gian: chuyện đã qua thì nói たり しました.\nCòn [nối bằng thể て](n5-16: V1-て、V2-て、V3) là kể các việc theo thứ tự xảy ra. Không dùng たり cho việc ai cũng làm mỗi ngày như thức dậy, đi ngủ.',
        en: 'V-たり、V-たり します gives two or three actions as examples, in no special order. There are other things you do too. To give a few nouns as examples, use [や](n5-10: N1 や N2 [など]). To give a few actions, use this pattern. Add り to the た form of every verb, including the last one, and end with します. Only the final します changes with the tense: for the past, say たり しました.\n[Joining verbs with the て form](n5-16: V1-て、V2-て、V3) is different: it lists actions in the order they happen. Do not use たり for things everyone does every day, such as getting up or going to bed.'
      },
      examples: [
        {
          ja: '{休|やす}みの{日|ひ}はテニスをしたり、{散|さん}{歩|ぽ}したりします。',
          meaning: {
            vi: 'Ngày nghỉ tôi chơi quần vợt, đi dạo, v.v.',
            en: 'On my days off I do things like playing tennis and taking walks.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}はテニスをして、{映|えい}{画|が}を{見|み}ました。',
          meaning: {
            vi: 'Chủ nhật tôi đã chơi quần vợt rồi xem phim.',
            en: 'On Sunday I played tennis and then watched a movie.'
          }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みはお{寺|てら}を{見|み}たり、{友|とも}{達|だち}とパーティーをしたりしました。',
          meaning: {
            vi: 'Kỳ nghỉ đông tôi đã đi thăm chùa, tổ chức tiệc với bạn bè, v.v.',
            en: 'During the winter vacation I did things like visiting temples and having parties with friends.'
          }
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に / N に なります',
      flashcardSentences: [
        {
          ja: '{弟|おとうと}は{来|らい}{年|ねん}、{医|い}{者|しゃ}になります。',
          meaning: {
            vi: 'Năm sau em trai tôi sẽ trở thành bác sĩ.',
            en: 'My younger brother will become a doctor next year.'
          }
        },
        {
          ja: '{寒|さむ}くなりましたね。',
          meaning: {
            vi: 'Trời trở lạnh rồi nhỉ.',
            en: "It's gotten cold, hasn't it?"
          }
        },
        {
          ja: '{部屋|へや}がきれいになりました。',
          meaning: {
            vi: 'Căn phòng đã sạch sẽ rồi.',
            en: 'The room is clean now.'
          }
        }
      ],
      clozes: [
        {
          before: 'だんだん',
          answer: '{暖|あたた}かく',
          after: 'なります。',
          distractors: ['{暖|あたた}かい', '{暖|あたた}かいに', '{暖|あたた}かくて'],
          meaning: {
            vi: 'Trời sẽ ấm dần lên.',
            en: 'It will gradually get warmer.'
          }
        },
        {
          before: 'おかげさまで、もう',
          answer: '{元|げん}{気|き}に',
          after: 'なりました。',
          distractors: ['{元|げん}{気|き}く', '{元|げん}{気|き}な', '{元|げん}{気|き}で'],
          meaning: {
            vi: 'Nhờ trời, tôi đã khỏe lại rồi.',
            en: "Thank you for asking. I'm well again now."
          }
        },
        {
          before: '{医|い}{者|しゃ}',
          answer: 'に',
          after: 'なりたいです。',
          distractors: ['を', 'が', 'く'],
          meaning: {
            vi: 'Tôi muốn trở thành bác sĩ.',
            en: 'I want to become a doctor.'
          }
        }
      ],
      title: {
        vi: 'Trở nên, trở thành',
        en: 'Become'
      },
      explanation: {
        vi: 'なります nói sự việc đổi sang trạng thái mới, giống "trở nên, trở thành".\n- Tính từ い: đổi い cuối thành く ({寒|さむ}い → {寒|さむ}く). Riêng いい đổi thành よく.\n- Tính từ な: thêm に ({元|げん}{気|き}に).\n- Danh từ: thêm に ({医|い}{者|しゃ}に).\nThay đổi từ từ thì thêm だんだん.',
        en: 'なります says that something changes to a new state, like "become" or "get".\n- い-adjective: change the final い to く ({寒|さむ}い → {寒|さむ}く). The exception is いい, which becomes よく.\n- な-adjective: add に ({元|げん}{気|き}に).\n- Noun: add に ({医|い}{者|しゃ}に).\nIf the change is gradual, add だんだん.'
      },

      examples: [
        {
          ja: 'だんだん{暖|あたた}かくなります。',
          meaning: {
            vi: 'Trời sẽ ấm dần lên.',
            en: 'It will gradually get warmer.'
          }
        },
        {
          ja: 'おかげさまで、{調|ちょう}{子|し}がよくなりました。',
          meaning: {
            vi: 'Nhờ trời, tôi đã khỏe hơn rồi.',
            en: "Thank you for asking. I'm feeling better now."
          }
        },
        {
          ja: '{医|い}{者|しゃ}になりたいです。',
          meaning: {
            vi: 'Tôi muốn trở thành bác sĩ.',
            en: 'I want to become a doctor.'
          }
        },
        {
          ja: '{２５|にじゅうご}{歳|さい}になります。',
          meaning: {
            vi: 'Tôi sẽ sang tuổi 25.',
            en: "I'm turning 25."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi thay đổi ra sao thì nói どう なりますか. Hỏi muốn trở thành gì thì nói {何|なに}に なりたいですか.',
          en: 'To ask how something will change, say どう なりますか. To ask what someone wants to become, say {何|なに}に なりたいですか.'
        },
        examples: [
          {
            ja: 'リンさんは{何|なに}になりたいですか？',
            meaning: {
              vi: 'Lin, bạn muốn trở thành gì?',
              en: 'What do you want to become, Ms. Lin?'
            },

            dialogueGroup: 'qa-19-4-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}になりたいです。',
            meaning: {
              vi: 'Tôi muốn trở thành giáo viên tiếng Nhật.',
              en: 'I want to become a Japanese language teacher.'
            },

            dialogueGroup: 'qa-19-4-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          }
        ]
      }
    }
  ]
};
