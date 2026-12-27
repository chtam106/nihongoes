import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 39 (から/ので, 途中で, feelings). */
export const n4Lesson39: Lesson<Bilingual> = {
  id: 'lesson-39',
  number: 39,
  title: {
    vi: 'Vì trời mưa nên tôi đến muộn',
    en: 'I was late because of the rain'
  },
  focus: {
    vi: 'Nêu lý do với から và ので, giải thích trễ với 途中で, và mô tả cảm xúc bằng tính từ dạng ～て.',
    en: 'Give reasons with から and ので, explain why you are late with 途中で, and describe feelings with the ～て form.'
  },
  vocab: [
    {
      word: '{答|こた}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trả lời [câu hỏi]',
        en: 'to answer [a question]'
      }
    },
    {
      word: '{倒|たお}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổ [tòa nhà ~]',
        en: 'to fall down, to collapse [a building ~]'
      }
    },
    {
      word: '{通|とお}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi (xuyên) qua [đường]',
        en: 'to go through, to pass along [a road]'
      }
    },
    {
      word: '{死|し}にます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chết',
        en: 'to die'
      }
    },
    {
      word: 'びっくりします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'giật mình',
        en: 'to be surprised, to be startled'
      }
    },
    {
      word: 'がっかりします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thất vọng',
        en: 'to be disappointed'
      }
    },
    {
      word: '{安|あん}{心|しん}します',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'yên tâm',
        en: 'to feel relieved'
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
      word: '{離|り}{婚|こん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ly hôn',
        en: 'to get divorced'
      }
    },
    {
      word: '{太|ふと}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'béo ra',
        en: 'to gain weight'
      }
    },
    {
      word: 'やせます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'gầy đi',
        en: 'to lose weight'
      }
    },
    {
      word: '{複|ふく}{雑|ざつ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'phức tạp',
        en: 'complicated'
      }
    },
    {
      word: '{邪|じゃ}{魔|ま} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'vướng, vướng víu',
        en: 'in the way'
      }
    },
    {
      word: '{硬|かた}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'cứng',
        en: 'hard'
      }
    },
    {
      word: '{軟|やわ}らかい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mềm',
        en: 'soft'
      }
    },
    {
      word: '{汚|きたな}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'bẩn',
        en: 'dirty'
      }
    },
    {
      word: 'うれしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'vui, mừng',
        en: 'happy, glad'
      }
    },
    {
      word: '{悲|かな}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'buồn',
        en: 'sad'
      }
    },
    {
      word: '{恥|は}ずかしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'xấu hổ, ngượng',
        en: 'embarrassed, ashamed'
      }
    },
    {
      word: '{首|しゅ}{相|しょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thủ tướng',
        en: 'prime minister'
      }
    },
    {
      word: '{地|じ}{震|しん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'động đất',
        en: 'earthquake'
      }
    },
    {
      word: '{津|つ}{波|なみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sóng thần',
        en: 'tsunami'
      }
    },
    {
      word: '{台|たい}{風|ふう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bão',
        en: 'typhoon'
      }
    },
    {
      word: '{雷|かみなり}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sấm, sấm sét',
        en: 'thunder, lightning'
      }
    },
    {
      word: '{火|か}{事|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hỏa hoạn',
        en: 'fire (the disaster)'
      }
    },
    {
      word: '{事|じ}{故|こ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tai nạn, sự cố',
        en: 'accident'
      }
    },
    {
      word: 'ハイキング',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hiking - dã ngoại',
        en: 'hiking'
      }
    },
    {
      word: 'お{見|み}{合|あ}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'xem mặt (để kết hôn)',
        en: 'arranged meeting with a possible marriage partner'
      }
    },
    {
      word: '{操|そう}{作|さ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thao tác',
        en: 'operation (of a machine)'
      }
    },
    {
      word: '{会|かい}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hội trường',
        en: 'hall, venue'
      }
    },
    {
      word: '～{代|だい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'phí ~, tiền ~',
        en: '~ fee, ~ charge'
      }
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'người bán ~, cửa hàng ~',
        en: '~ seller, ~ shop'
      }
    },
    {
      word: 'フロント',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'front - lễ tân',
        en: 'front desk, reception'
      }
    },
    {
      word: '{途|と}{中|ちゅう}で',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trên đường, giữa chừng',
        en: 'on the way, in the middle of'
      }
    },
    {
      word: 'ぶつかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đâm nhau, va chạm',
        en: 'to crash into, to collide'
      }
    },
    {
      word: 'お{疲|つか}れさまでした',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/chị đã vất vả quá',
        en: 'Thank you for your hard work'
      }
    },
    {
      word: '{伺|うかが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi sẽ đến chỗ anh/chị ạ',
        en: "I'll come to see you (humble)"
      }
    }
  ],
  phrases: [
    {
      word: '{遅|ち}{刻|こく} して すみません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin lỗi tôi đến muộn.',
        en: "I'm sorry I'm late."
      }
    },
    {
      word: 'お{疲|つか}れさまでした。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/chị đã vất vả quá.',
        en: 'Thank you for your hard work.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson39-late',
      title: {
        vi: 'Xin lỗi vì đến muộn',
        en: 'Apologizing for being late'
      },
      speakers: [
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        },
        {
          id: 'nakamura',
          name: '中村部長',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{部|ぶ}{長|ちょう}、{遅|ち}{刻|こく}して すみません。',
          meaning: {
            vi: 'Trưởng phòng, xin lỗi tôi đến muộn.',
            en: "Ms. Nakamura, I'm sorry I'm late."
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'ミラーさん、どう しましたか。',
          meaning: {
            vi: 'Anh Miller, có chuyện gì thế?',
            en: 'Mr. Miller, what happened?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{途|と}{中|ちゅう}で {事|じ}{故|こ}が あって、バスが {遅|おく}れたんです。',
          meaning: {
            vi: 'Trên đường có tai nạn nên xe buýt bị trễ.',
            en: 'There was an accident on the way, so the bus was late.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'バスの {事|じ}{故|こ}ですか。',
          meaning: {
            vi: 'Tai nạn xe buýt à?',
            en: 'A bus accident?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。トラックと {車|くるま}が ぶつかって、{道|みち}が {通|とお}れなく なったんです。',
          meaning: {
            vi: 'Không. Xe tải và xe ô tô đâm nhau nên đường không đi được.',
            en: 'No. A truck and a car collided, and the road was blocked.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'それは {大|たい}{変|へん} でしたね。{連|れん}{絡|らく}が {取|と}れなく て、{心|しん}{配|ぱい}しましたよ。',
          meaning: {
            vi: 'Vậy thì vất vả nhỉ. Không liên lạc được nên mọi người lo lắng.',
            en: "That must have been tough. We couldn't reach you, so we were worried."
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。{携|けい}{帯|たい}{電|でん}{話|わ}を {家|うち}に {忘|わす}れて しまって……。',
          meaning: {
            vi: 'Xin lỗi. Tôi để quên điện thoại ở nhà...',
            en: "I'm sorry. I left my cell phone at home..."
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'わかりました。では {会|かい}{議|ぎ}を {始|はじ}めましょう。',
          meaning: {
            vi: 'Được rồi. Thôi, chúng ta bắt đầu cuộc họp thôi.',
            en: "I see. Well then, let's start the meeting."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Sentence から、Sentence',
      flashcardSentences: [
        {
          ja: '{雨|あめ}が {降|ふ}って いる から、タクシーで {行|い}きます。',
          meaning: {
            vi: 'Trời đang mưa nên tôi sẽ đi taxi. (nêu lý do trực tiếp, chủ quan)',
            en: "It's raining, so I'll take a taxi. (a direct, personal reason)"
          }
        }
      ],
      clozes: [
        {
          before: '{体|たい}{調|ちょう}が ',
          answer: 'よくない',
          after: ' から、{病|びょう}{院|いん}へ {行|い}きます。',
          distractors: ['いくない', 'よくなく', 'よいない'],
          meaning: {
            vi: 'Vì sức khỏe không tốt nên tôi đi đến bệnh viện.',
            en: "I'm not feeling well, so I'm going to the hospital."
          }
        },
        {
          before: 'もう {遅|おそ}い',
          answer: 'から',
          after: '、{帰|かえ}りましょう。',
          distractors: ['ので', 'のに', 'でも'],
          meaning: {
            vi: 'Muộn rồi, chúng ta về thôi. (rủ, nêu lý do trực tiếp)',
            en: "It's late, so let's go home. (a suggestion with a direct reason)"
          }
        },
        {
          before: 'きょうは {雨|あめ}',
          answer: 'だ',
          after: 'から、タクシーで {行|い}こう。',
          distractors: ['な', 'の', 'に'],
          meaning: {
            vi: 'Hôm nay trời mưa nên đi taxi thôi. (nói thân mật)',
            en: "It's raining today, so let's take a taxi. (casual)"
          }
        }
      ],
      title: {
        vi: 'Lý do với から (thể thường)',
        en: 'Reasons with から (plain form)'
      },
      explanation: {
        vi: 'Gắn から vào mệnh đề lý do, kết quả đứng sau. Trước から, tính từ い giữ nguyên ({高|たか}いから), tính từ な và danh từ thêm だ ({静|しず}かだから, {雨|あめ}だから).',
        en: 'Attach から to the clause that gives the reason; the result comes after it. Before から, い-adjectives stay as they are ({高|たか}いから), while な-adjectives and nouns take だ ({静|しず}かだから, {雨|あめ}だから).'
      },

      examples: [
        {
          ja: '{体|たい}{調|ちょう}が よくない から、{病|びょう}{院|いん}へ {行|い}きます。',
          meaning: {
            vi: 'Vì trong người không khỏe nên tôi đi đến bệnh viện.',
            en: "I'm not feeling well, so I'm going to the hospital."
          }
        },
        {
          ja: 'この {店|みせ}は {安|やす}い から、よく {来|き}ます。',
          meaning: {
            vi: 'Cửa hàng này rẻ nên tôi hay đến.',
            en: 'This store is cheap, so I come here often.'
          }
        },
        {
          ja: 'あしたは {休|やす}みだ から、{映|えい}{画|が}を {見|み}に {行|い}きます。',
          meaning: {
            vi: 'Mai là ngày nghỉ nên tôi sẽ đi xem phim.',
            en: "Tomorrow is my day off, so I'm going to see a movie."
          }
        }
      ]
    },
    {
      pattern: 'Sentence ので、Sentence',
      flashcardSentences: [
        {
          ja: '{熱|ねつ}が ある ので、{学|がっ}{校|こう}を {休|やす}みます。',
          meaning: {
            vi: 'Tôi bị sốt nên sẽ nghỉ học. (nêu lý do nhẹ nhàng, lịch sự)',
            en: "I have a fever, so I'll stay home from school. (a soft, polite reason)"
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}{語|ご}が わからない ',
          answer: 'ので',
          after: '、{英|えい}{語|ご}で {話|はな}して もらえますか。',
          distractors: ['のに', 'のは', 'ても'],
          meaning: {
            vi: 'Tôi không hiểu tiếng Nhật nên anh/chị nói bằng tiếng Anh được không ạ? (nêu lý do nhẹ nhàng, lịch sự)',
            en: "I don't understand Japanese, so could you speak in English? (a soft, polite reason)"
          }
        },
        {
          before: '{用|よう}{事|じ}が ある ',
          answer: 'ので',
          after: '、{先|さき}に {失|しつ}{礼|れい}します。',
          distractors: ['のに', 'のは', 'ても'],
          meaning: {
            vi: 'Tôi có việc bận nên xin phép về trước. (nêu lý do nhẹ nhàng, lịch sự)',
            en: 'I have something to do, so please excuse me for leaving first. (a soft, polite reason)'
          }
        },
        {
          before: '{熱|ねつ}が ある ので、きょうは {休|やす}ませて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'あげませんか', 'くれましたか'],
          meaning: {
            vi: 'Tôi bị sốt nên hôm nay cho tôi nghỉ được không ạ?',
            en: 'I have a fever, so could I please take today off?'
          }
        }
      ],
      title: {
        vi: 'Lý do với ので (nhẹ nhàng hơn)',
        en: 'Reasons with ので (softer)'
      },
      explanation: {
        vi: 'ので nêu lý do nhẹ nhàng hơn から, hợp khi xin phép hay giải thích lịch sự. Tính từ な và danh từ thêm な trước ので ({雨|あめ}なので).',
        en: 'ので gives a reason more softly than から, so it suits asking for permission and explaining politely. な-adjectives and nouns take な before ので ({雨|あめ}なので).'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が わからない ので、{英|えい}{語|ご}で {話|はな}して もらえますか。',
          meaning: {
            vi: 'Vì tôi không hiểu tiếng Nhật, anh/chị nói tiếng Anh được không?',
            en: "I don't understand Japanese, so could you speak in English?"
          }
        },
        {
          ja: '{用|よう}{事|じ}が ある ので、{先|さき}に {失|しつ}{礼|れい}します。',
          meaning: {
            vi: 'Vì có việc bận nên tôi xin phép về trước.',
            en: 'I have something to do, so please excuse me for leaving first.'
          }
        }
      ]
    },
    {
      pattern: 'V-て / i-adj くて / na-adj で / N で',
      flashcardSentences: [
        {
          ja: 'ニュースを {聞|き}いて、びっくりしました。',
          meaning: {
            vi: 'Nghe tin đó tôi đã rất ngạc nhiên.',
            en: 'I was surprised to hear the news.'
          }
        },
        {
          ja: '{暑|あつ}くて、{眠|ねむ}れませんでした。',
          meaning: {
            vi: 'Nóng quá nên tôi không ngủ được.',
            en: "It was so hot that I couldn't sleep."
          }
        },
        {
          ja: '{地|じ}{震|しん}で ビルが {倒|たお}れました。',
          meaning: {
            vi: 'Tòa nhà bị đổ vì động đất.',
            en: 'The building collapsed because of the earthquake.'
          }
        }
      ],
      clozes: [
        {
          before: 'お{知|し}らせを ',
          answer: '{聞|き}いて',
          after: '、びっくり しました。',
          distractors: ['{聞|き}って', '{聞|き}きて', '{聞|き}くて'],
          meaning: {
            vi: 'Nghe thông báo xong tôi giật mình.',
            en: 'I was startled to hear the announcement.'
          }
        },
        {
          before: '{話|はなし}が ',
          answer: '{難|むずか}しくて',
          after: '、よく わかりませんでした。',
          distractors: ['{難|むずか}しいで', '{難|むずか}しで', '{難|むずか}しいて'],
          meaning: {
            vi: 'Câu chuyện khó quá nên tôi không hiểu lắm.',
            en: "The talk was difficult, so I didn't understand it very well."
          }
        },
        {
          before: '{地|じ}{震|しん}',
          answer: 'で',
          after: ' ビルが {倒|たお}れました。',
          distractors: ['に', 'を', 'から'],
          meaning: {
            vi: 'Tòa nhà bị đổ vì động đất.',
            en: 'The building collapsed because of the earthquake.'
          }
        }
      ],
      title: {
        vi: 'Mệnh đề cảm xúc và trạng thái',
        en: 'Causes of feelings and states'
      },
      explanation: {
        vi: 'Thể て/で của động từ, tính từ chỉ cảm xúc hay trạng thái nêu nguyên nhân cho vế sau. Vế sau không phải hành động có chủ ý (không dùng lời nhờ, lời mời).',
        en: 'The て/で form of a verb or adjective, or a noun + で, gives the cause of what comes next. The second part is a feeling, a state or something that happens by itself, not an action you choose to do, so requests and invitations cannot go there.'
      },
      examples: [
        {
          ja: 'お{知|し}らせを {聞|き}いて、びっくり しました。',
          meaning: {
            vi: 'Tôi ngạc nhiên khi nghe tin.',
            en: 'I was surprised when I heard the announcement.'
          }
        },
        {
          ja: '{地|じ}{震|しん}で ビルが {倒|たお}れました。',
          meaning: {
            vi: 'Tòa nhà đổ do động đất.',
            en: 'The building collapsed in the earthquake.'
          }
        },
        {
          ja: '{説|せつ}{明|めい}が {複|ふく}{雑|ざつ}で、よく わかりませんでした。',
          meaning: {
            vi: 'Lời giải thích phức tạp quá nên tôi không hiểu lắm.',
            en: "The explanation was complicated, so I didn't understand it very well."
          }
        }
      ]
    },
    {
      pattern: '{途|と}{中|ちゅう}で',
      flashcardSentences: [
        {
          ja: '{会|かい}{社|しゃ}へ {行|い}く {途|と}{中|ちゅう}で、{事|じ}{故|こ}を {見|み}ました。',
          meaning: {
            vi: 'Trên đường đi làm, tôi đã thấy một vụ tai nạn.',
            en: 'On my way to work, I saw an accident.'
          }
        }
      ],

      clozes: [
        {
          before: 'マラソンの {途|と}{中|ちゅう}',
          answer: 'で',
          after: ' {足|あし}が {痛|いた}く なりました。',
          distractors: ['に', 'を', 'から'],
          meaning: {
            vi: 'Đang chạy marathon thì chân tôi bị đau.',
            en: 'My legs started to hurt in the middle of the marathon.'
          }
        },
        {
          before: '{会|かい}{社|しゃ}へ ',
          answer: '{行|い}く',
          after: ' {途|と}{中|ちゅう}で {財|さい}{布|ふ}を {落|お}としました。',
          distractors: ['{行|い}った', '{行|い}って', '{行|い}き'],
          meaning: {
            vi: 'Trên đường đi làm tôi đã đánh rơi ví.',
            en: 'I dropped my wallet on my way to work.'
          }
        },
        {
          before: '{映|えい}{画|が}',
          answer: 'の',
          after: ' {途|と}{中|ちゅう}で {寝|ね}て しまいました。',
          distractors: ['な', 'に', 'で'],
          meaning: {
            vi: 'Đang xem phim thì tôi ngủ mất.',
            en: 'I fell asleep in the middle of the movie.'
          }
        }
      ],
      title: {
        vi: 'Trên đường (途中で)',
        en: 'On the way (途中で)'
      },
      explanation: {
        vi: '{途|と}{中|ちゅう}で: trên đường đi, giữa chừng. Nói rõ việc xảy ra lúc đang đi, chưa tới nơi.',
        en: '{途|と}{中|ちゅう}で means on the way or in the middle of something. It makes clear that something happens before you get there or before the activity ends.'
      },

      examples: [
        {
          ja: 'マラソンの {途|と}{中|ちゅう}で {足|あし}が {痛|いた}く なりました。',
          meaning: {
            vi: 'Tôi thấy khó chịu khi đang chạy marathon giữa chừng.',
            en: 'Partway through the marathon, my legs started to hurt.'
          }
        }
      ]
    }
  ]
};
