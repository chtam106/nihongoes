import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 39 (から/ので, 途中で, feelings). */
export const n4Lesson39: Lesson = {
  id: 'lesson-39',
  number: 39,
  title: {
    en: 'I was late because of the rain',
    vi: 'Vì trời mưa nên tôi đến muộn'
  },
  focus: {
    en: 'Give reasons with から and ので, explain delays with 途中で, and describe emotions with ～て form adjectives.',
    vi: 'Nêu lý do với から và ので, giải thích trễ với 途中で, và mô tả cảm xúc bằng tính từ dạng ～て.'
  },
  vocab: [
    {
      word: '{答|こた}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to answer [質問に～: a question]', vi: 'trả lời [câu hỏi]' }
    },
    {
      word: '{倒|たお}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to fall down [ビルが～: a building]', vi: 'đổ [tòa nhà ~]' }
    },
    {
      word: '{通|とお}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to pass through [道を～: a road]', vi: 'đi (xuyên) qua [đường]' }
    },
    {
      word: '{死|し}にます',
      partOfSpeech: 'verb',
      meaning: { en: 'to die', vi: 'chết' }
    },
    {
      word: 'びっくりします',
      partOfSpeech: 'verb',
      meaning: { en: 'to be surprised, startled', vi: 'giật mình' }
    },
    {
      word: 'がっかりします',
      partOfSpeech: 'verb',
      meaning: { en: 'to be disappointed', vi: 'thất vọng' }
    },
    {
      word: '{安|あん}{心|しん}します',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to feel relieved', vi: 'yên tâm' }
    },
    {
      word: 'けんかします',
      partOfSpeech: 'verb',
      meaning: { en: 'to quarrel', vi: 'cãi nhau' }
    },
    {
      word: '{離|り}{婚|こん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to divorce', vi: 'ly hôn' }
    },
    {
      word: '{太|ふと}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to gain weight', vi: 'béo ra' }
    },
    {
      word: 'やせます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to lose weight', vi: 'gầy đi' }
    },
    {
      word: '{複|ふく}{雑|ざつ} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'complicated', vi: 'phức tạp' }
    },
    {
      word: '{邪|じゃ}{魔|ま} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'in the way', vi: 'vướng, vướng víu' }
    },
    {
      word: '{硬|かた}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'hard, stiff', vi: 'cứng' }
    },
    {
      word: '{軟|やわ}らかい',
      partOfSpeech: 'adjective',
      meaning: { en: 'soft', vi: 'mềm' }
    },
    {
      word: '{汚|きたな}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'dirty', vi: 'bẩn' }
    },
    {
      word: 'うれしい',
      partOfSpeech: 'adjective',
      meaning: { en: 'happy, glad', vi: 'vui, mừng' }
    },
    {
      word: '{悲|かな}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'sad', vi: 'buồn' }
    },
    {
      word: '{恥|は}ずかしい',
      partOfSpeech: 'adjective',
      meaning: { en: 'embarrassed, shy', vi: 'xấu hổ, ngượng' }
    },
    {
      word: '{首|しゅ}{相|しょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'prime minister', vi: 'thủ tướng' }
    },
    {
      word: '{地|じ}{震|しん}',
      partOfSpeech: 'noun',
      meaning: { en: 'earthquake', vi: 'động đất' }
    },
    {
      word: '{津|つ}{波|なみ}',
      partOfSpeech: 'noun',
      meaning: { en: 'tsunami', vi: 'sóng thần' }
    },
    {
      word: '{台|たい}{風|ふう}',
      partOfSpeech: 'noun',
      meaning: { en: 'typhoon', vi: 'bão' }
    },
    {
      word: '{雷|かみなり}',
      partOfSpeech: 'noun',
      meaning: { en: 'thunder, lightning', vi: 'sấm, sấm sét' }
    },
    {
      word: '{火|か}{事|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'fire (disaster)', vi: 'hỏa hoạn' }
    },
    {
      word: '{事|じ}{故|こ}',
      partOfSpeech: 'noun',
      meaning: { en: 'accident', vi: 'tai nạn, sự cố' }
    },
    {
      word: 'ハイキング',
      partOfSpeech: 'noun',
      meaning: { en: 'hiking', vi: 'hiking - dã ngoại' }
    },
    {
      word: 'お{見|み}{合|あ}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'formal marriage meeting', vi: 'xem mặt (để kết hôn)' }
    },
    {
      word: '{操|そう}{作|さ}',
      partOfSpeech: 'noun',
      meaning: { en: 'operation, handling', vi: 'thao tác' }
    },
    {
      word: '{会|かい}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'venue, hall', vi: 'hội trường' }
    },
    {
      word: '～{代|だい}',
      partOfSpeech: 'suffix',
      meaning: { en: 'fee, charge', vi: 'phí ~, tiền ~' }
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ shop, ~ seller', vi: 'người bán ~, cửa hàng ~' }
    },
    {
      word: 'フロント',
      partOfSpeech: 'noun',
      meaning: { en: 'front desk, reception', vi: 'front - lễ tân' }
    },
    {
      word: '{途|と}{中|ちゅう}で',
      partOfSpeech: 'adverb',
      meaning: { en: 'on the way, midway', vi: 'trên đường, giữa chừng' }
    },
    {
      word: 'ぶつかります',
      partOfSpeech: 'verb',
      meaning: { en: 'to collide, to crash into', vi: 'đâm nhau, va chạm' }
    },
    {
      word: 'お{疲|つか}れさまでした',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Thank you for your hard work (to colleagues)',
        vi: 'Anh/chị đã vất vả quá'
      }
    },
    {
      word: '{伺|うかが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: { en: 'to visit (humble)', vi: 'Tôi sẽ đến chỗ anh/chị ạ' }
    }
  ],
  phrases: [
    {
      word: '{遅|ち}{刻|こく} して すみません。',
      partOfSpeech: 'expression',
      meaning: { en: 'Sorry I am late.', vi: 'Xin lỗi tôi đến muộn.' }
    },
    {
      word: 'お{疲|つか}れさまでした。',
      partOfSpeech: 'expression',
      meaning: { en: 'Thank you for your hard work.', vi: 'Anh/chị đã vất vả quá.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson39-late',
      title: { en: 'Sorry for being late', vi: 'Xin lỗi vì đến muộn' },
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'nakamura', name: '中村部長', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{部|ぶ}{長|ちょう}、{遅|ち}{刻|こく}して すみません。',
          meaning: {
            en: 'Department head, I am sorry I am late.',
            vi: 'Trưởng phòng, xin lỗi tôi đến muộn.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'ミラーさん、どう しましたか。',
          meaning: { en: 'Mr. Miller, what happened?', vi: 'Anh Miller, có chuyện gì thế?' }
        },
        {
          speakerId: 'miller',
          ja: '{途|と}{中|ちゅう}で {事|じ}{故|こ}が あって、バスが {遅|おく}れたんです。',
          meaning: {
            en: 'There was an accident on the way, so the bus was delayed.',
            vi: 'Trên đường có tai nạn nên xe buýt bị trễ.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'バスの {事|じ}{故|こ}ですか。',
          meaning: { en: 'A bus accident?', vi: 'Tai nạn xe buýt à?' }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。トラックと {車|くるま}が ぶつかって、{道|みち}が {通|とお}れなく なったんです。',
          meaning: {
            en: 'No. A truck and a car collided, and the road became blocked.',
            vi: 'Không. Xe tải và xe ô tô đâm nhau nên đường không đi được.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'それは {大|たい}{変|へん} でしたね。{連|れん}{絡|らく}が {取|と}れなく て、{心|しん}{配|ぱい}しましたよ。',
          meaning: {
            en: 'That must have been tough. We could not reach you and were worried.',
            vi: 'Vậy thì vất vả nhỉ. Không liên lạc được nên mọi người lo lắng.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。{携|けい}{帯|たい}{電|でん}{話|わ}を {家|いえ}に {忘|わす}れて しまって……。',
          meaning: {
            en: 'Sorry. I left my phone at home...',
            vi: 'Xin lỗi. Tôi để quên điện thoại ở nhà...'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'わかりました。では {会|かい}{議|ぎ}を {始|はじ}めましょう。',
          meaning: {
            en: 'I understand. Well, let us start the meeting.',
            vi: 'Được rồi. Thôi, chúng ta bắt đầu cuộc họp thôi.'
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
            en: "It's raining, so I'll take a taxi. (direct, personal reason)",
            vi: 'Trời đang mưa nên tôi sẽ đi taxi. (nêu lý do trực tiếp, chủ quan)'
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
            en: "I'm not feeling well, so I'm going to the hospital.",
            vi: 'Vì sức khỏe không tốt nên tôi đi đến bệnh viện.'
          }
        },
        {
          before: 'もう {遅|おそ}い',
          answer: 'から',
          after: '、{帰|かえ}りましょう。',
          distractors: ['ので', 'のに', 'でも'],
          meaning: {
            en: "It's late, so let's go home. (a direct reason)",
            vi: 'Muộn rồi, chúng ta về thôi. (rủ, nêu lý do trực tiếp)'
          }
        },
        {
          before: 'きょうは {雨|あめ}',
          answer: 'だ',
          after: 'から、タクシーで {行|い}こう。',
          distractors: ['な', 'の', 'に'],
          meaning: {
            en: "It's raining today, so let's take a taxi. (casual)",
            vi: 'Hôm nay trời mưa nên đi taxi thôi. (nói thân mật)'
          }
        }
      ],
      highlights: ['から'],
      title: { en: 'Reason with から (plain form)', vi: 'Lý do với から (thể thường)' },
      explanation: {
        en: 'Attach から to the reason clause; the result follows. Before から, い-adjectives stay as they are ({高|たか}いから), and な-adjectives and nouns take だ ({静|しず}かだから, {雨|あめ}だから).',
        vi: 'Gắn から vào mệnh đề lý do, kết quả đứng sau. Trước から, tính từ い giữ nguyên ({高|たか}いから), tính từ な và danh từ thêm だ ({静|しず}かだから, {雨|あめ}だから).'
      },

      examples: [
        {
          ja: '{体|たい}{調|ちょう}が よくない から、{病|びょう}{院|いん}へ {行|い}きます。',
          meaning: {
            en: 'Because I do not feel well, I am going to the hospital.',
            vi: 'Vì trong người không khỏe nên tôi đi đến bệnh viện.'
          }
        },
        {
          ja: 'この {店|みせ}は {安|やす}い から、よく {来|き}ます。',
          meaning: {
            en: 'This shop is cheap, so I come here often.',
            vi: 'Cửa hàng này rẻ nên tôi hay đến.'
          }
        },
        {
          ja: 'あしたは {休|やす}みだ から、{映|えい}{画|が}を {見|み}に {行|い}きます。',
          meaning: {
            en: "Tomorrow is a day off, so I'm going to see a movie.",
            vi: 'Mai là ngày nghỉ nên tôi sẽ đi xem phim.'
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
            en: "I have a fever, so I'll stay home from school. (soft, polite reason)",
            vi: 'Tôi bị sốt nên sẽ nghỉ học. (nêu lý do nhẹ nhàng, lịch sự)'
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
            en: "I don't understand Japanese, so could you speak in English? (a polite, soft reason)",
            vi: 'Tôi không hiểu tiếng Nhật nên anh/chị nói bằng tiếng Anh được không ạ? (nêu lý do nhẹ nhàng, lịch sự)'
          }
        },
        {
          before: '{用|よう}{事|じ}が ある ',
          answer: 'ので',
          after: '、{先|さき}に {失|しつ}{礼|れい}します。',
          distractors: ['のに', 'のは', 'ても'],
          meaning: {
            en: 'I have something to do, so I will leave first. (a polite, soft reason)',
            vi: 'Tôi có việc bận nên xin phép về trước. (nêu lý do nhẹ nhàng, lịch sự)'
          }
        },
        {
          before: '{熱|ねつ}が ある ので、きょうは {休|やす}ませて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'あげませんか', 'くれましたか'],
          meaning: {
            en: 'I have a fever, so may I take today off?',
            vi: 'Tôi bị sốt nên hôm nay cho tôi nghỉ được không ạ?'
          }
        }
      ],
      highlights: ['ので'],
      title: { en: 'Reason with ので (softer)', vi: 'Lý do với ので (nhẹ nhàng hơn)' },
      explanation: {
        en: 'ので gives a reason more softly than から, so it suits requests and polite explanations. な-adjectives and nouns take な before ので ({雨|あめ}なので).',
        vi: 'ので nêu lý do nhẹ nhàng hơn から, hợp khi xin phép hay giải thích lịch sự. Tính từ な và danh từ thêm な trước ので ({雨|あめ}なので).'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が わからない ので、{英|えい}{語|ご}で {話|はな}して もらえますか。',
          meaning: {
            en: 'I do not understand Japanese, so could you speak English?',
            vi: 'Vì tôi không hiểu tiếng Nhật, anh/chị nói tiếng Anh được không?'
          }
        },
        {
          ja: '{用|よう}{事|じ}が ある ので、{先|さき}に {失|しつ}{礼|れい}します。',
          meaning: {
            en: 'I have something to do, so excuse me for leaving first.',
            vi: 'Vì có việc bận nên tôi xin phép về trước.'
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
            en: 'I was surprised to hear the news.',
            vi: 'Nghe tin đó tôi đã rất ngạc nhiên.'
          }
        },
        {
          ja: '{暑|あつ}くて、{眠|ねむ}れませんでした。',
          meaning: {
            en: "It was so hot I couldn't sleep.",
            vi: 'Nóng quá nên tôi không ngủ được.'
          }
        },
        {
          ja: '{地|じ}{震|しん}で ビルが {倒|たお}れました。',
          meaning: {
            en: 'The building collapsed in the earthquake.',
            vi: 'Tòa nhà bị đổ vì động đất.'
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
            en: 'I was surprised to hear the news.',
            vi: 'Nghe thông báo xong tôi giật mình.'
          }
        },
        {
          before: '{話|はなし}が ',
          answer: '{難|むずか}しくて',
          after: '、よく わかりませんでした。',
          distractors: ['{難|むずか}しいで', '{難|むずか}しで', '{難|むずか}しいて'],
          meaning: {
            en: "The talk was difficult, so I didn't understand it well.",
            vi: 'Câu chuyện khó quá nên tôi không hiểu lắm.'
          }
        },
        {
          before: '{地|じ}{震|しん}',
          answer: 'で',
          after: ' ビルが {倒|たお}れました。',
          distractors: ['に', 'を', 'から'],
          meaning: {
            en: 'The building collapsed in the earthquake.',
            vi: 'Tòa nhà bị đổ vì động đất.'
          }
        }
      ],
      highlights: ['て', 'で'],
      title: { en: 'Emotion and state clauses', vi: 'Mệnh đề cảm xúc và trạng thái' },
      explanation: {
        en: 'Emotion verbs and adjectives link with て/で to show resulting state. Not for volition in the second clause.',
        vi: 'Thể て/で của động từ, tính từ chỉ cảm xúc hay trạng thái nêu nguyên nhân cho vế sau. Vế sau không phải hành động có chủ ý (không dùng lời nhờ, lời mời).'
      },
      examples: [
        {
          ja: 'お{知|し}らせを {聞|き}いて、びっくり しました。',
          meaning: {
            en: 'I was surprised when I heard the news.',
            vi: 'Tôi ngạc nhiên khi nghe tin.'
          }
        },
        {
          ja: '{地|じ}{震|しん}で ビルが {倒|たお}れました。',
          meaning: { en: 'A building collapsed in the earthquake.', vi: 'Tòa nhà đổ do động đất.' }
        },
        {
          ja: '{紹|しょう}{介|かい}された {人|ひと}は {写|しゃ}{真|しん}では {魅|み}{力|りょく}{的|てき} だった のに、{会|あ}ったら がっかり しました。',
          meaning: {
            en: 'The person I was introduced to looked attractive in photos, but I was disappointed when we met.',
            vi: 'Người được giới thiệu trong ảnh hấp dẫn, nhưng gặp thì thất vọng.'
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
            en: 'On my way to work, I saw an accident.',
            vi: 'Trên đường đi làm, tôi đã thấy một vụ tai nạn.'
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
            en: 'My leg started to hurt in the middle of the marathon.',
            vi: 'Đang chạy marathon thì chân tôi bị đau.'
          }
        },
        {
          before: '{会|かい}{社|しゃ}へ ',
          answer: '{行|い}く',
          after: ' {途|と}{中|ちゅう}で {財|さい}{布|ふ}を {落|お}としました。',
          distractors: ['{行|い}った', '{行|い}って', '{行|い}き'],
          meaning: {
            en: 'I dropped my wallet on the way to work.',
            vi: 'Trên đường đi làm tôi đã đánh rơi ví.'
          }
        },
        {
          before: '{映|えい}{画|が}',
          answer: 'の',
          after: ' {途|と}{中|ちゅう}で {寝|ね}て しまいました。',
          distractors: ['な', 'に', 'で'],
          meaning: {
            en: 'I fell asleep in the middle of the movie.',
            vi: 'Đang xem phim thì tôi ngủ mất.'
          }
        }
      ],
      highlights: ['途中', 'で'],
      title: { en: 'On the way (途中で)', vi: 'Trên đường (途中で)' },
      explanation: {
        en: '{途|と}{中|ちゅう}で marks something happening while going somewhere. Similar to {道|みち}で but emphasizes mid-route.',
        vi: '{途|と}{中|ちゅう}で: trên đường đi, giữa chừng. Nói rõ việc xảy ra lúc đang đi, chưa tới nơi.'
      },

      examples: [
        {
          ja: 'マラソンの {途|と}{中|ちゅう}で {足|あし}が {痛|いた}く なりました。',
          meaning: {
            en: 'My legs started hurting midway through the marathon.',
            vi: 'Tôi thấy khó chịu khi đang chạy ma-ra-tông giữa chừng.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson39-feelings',
      title: { en: 'The day of the typhoon', vi: 'Ngày có bão' },
      titleJa: '{台|たい}{風|ふう}の {日|ひ}',

      lines: [
        {
          ja: 'きのうは {台|たい}{風|ふう}が {来|き}たので、{学|がっ}{校|こう}が {休|やす}みに なりました。',
          meaning: {
            en: 'Yesterday a typhoon came, so school was closed.',
            vi: 'Hôm qua có bão nên trường được nghỉ.'
          }
        },
        {
          ja: '{父|ちち}は {会|かい}{社|しゃ}へ {行|い}く {途|と}{中|ちゅう}で、{強|つよ}い {雨|あめ}に {降|ふ}られました。',
          meaning: {
            en: 'My father got caught in heavy rain on his way to work.',
            vi: 'Bố tôi bị mắc mưa to trên đường đi làm.'
          }
        },
        {
          ja: '{電|でん}{車|しゃ}が {止|と}まって、{会|かい}{社|しゃ}に {行|い}けませんでした。',
          meaning: {
            en: 'The trains stopped, and he could not get to work.',
            vi: 'Tàu điện ngừng chạy nên bố không đến công ty được.'
          }
        },
        {
          ja: 'ニュースを {見|み}て、{海|かい}{岸|がん}の {町|まち}が {心|しん}{配|ぱい}に なりました。',
          meaning: {
            en: 'Watching the news, I got worried about the towns on the coast.',
            vi: 'Xem tin tức, tôi lo cho các thị trấn ven biển.'
          }
        },
        {
          ja: 'でも、{大|おお}きな {被|ひ}{害|がい}は なかったので、{安|あん}{心|しん}しました。',
          meaning: {
            en: 'But there was no major damage, so I was relieved.',
            vi: 'Nhưng không có thiệt hại lớn nên tôi yên tâm.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Why could the father not get to work?',
            vi: 'Tại sao bố không đến công ty được?'
          },
          ja: 'どうして {父|ちち}は {会|かい}{社|しゃ}に {行|い}けませんでしたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Because the trains stopped', vi: 'Vì tàu điện ngừng chạy' },
              ja: '{電|でん}{車|しゃ}が {止|と}まったから'
            },
            {
              id: 'b',
              label: { en: 'Because he had a fever', vi: 'Vì bị sốt' },
              ja: '{熱|ねつ}が あったから'
            },
            {
              id: 'c',
              label: { en: 'Because he overslept', vi: 'Vì ngủ quên' },
              ja: '{寝|ね}{坊|ぼう}したから'
            },
            {
              id: 'd',
              label: { en: 'Because he got lost', vi: 'Vì bị lạc đường' },
              ja: '{道|みち}に {迷|まよ}ったから'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'How did the writer feel in the end?',
            vi: 'Cuối cùng người viết cảm thấy thế nào?'
          },
          ja: '{最|さい}{後|ご}に どんな {気|き}{持|も}ちに なりましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Relieved', vi: 'Yên tâm' },
              ja: '{安|あん}{心|しん}した'
            },
            {
              id: 'b',
              label: { en: 'Sad', vi: 'Buồn' },
              ja: '{悲|かな}しく なった'
            },
            {
              id: 'c',
              label: { en: 'Angry', vi: 'Tức giận' },
              ja: '{怒|おこ}った'
            },
            {
              id: 'd',
              label: { en: 'Disappointed', vi: 'Thất vọng' },
              ja: 'がっかりした'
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
      title: { en: 'Feelings (気持ち)', vi: 'Tâm trạng' },
      introTerm: {
        ja: '{気|き}{持|も}ち'
      },
      layout: 'stacked',
      rows: [
        {
          ja: 'うれしい',
          meaning: { en: 'happy, glad', vi: 'vui, mừng' }
        },
        {
          ja: '{楽|たの}しい',

          meaning: { en: 'fun, enjoyable', vi: 'vui vẻ' }
        },
        {
          ja: '{悲|かな}しい',

          meaning: { en: 'sad', vi: 'buồn, đau thương' }
        },
        {
          ja: 'びっくりする',
          meaning: { en: 'to be surprised', vi: 'ngạc nhiên, giật mình' }
        },
        {
          ja: 'がっかりする',
          meaning: { en: 'to be disappointed', vi: 'thất vọng' }
        },
        {
          ja: 'はらはらする',
          meaning: { en: 'to feel anxious watching', vi: 'sợ, run (khi theo dõi)' }
        }
      ]
    }
  ]
};
