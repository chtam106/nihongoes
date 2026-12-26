import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 39 (から/ので, 途中で, feelings). */
export const n4Lesson39: Lesson = {
  id: 'lesson-39',
  number: 39,
  title: 'Vì trời mưa nên tôi đến muộn',
  focus:
    'Nêu lý do với から và ので, giải thích trễ với 途中で, và mô tả cảm xúc bằng tính từ dạng ～て.',
  vocab: [
    {
      word: '{答|こた}えます',
      partOfSpeech: 'verb',
      meaning: 'trả lời [câu hỏi]'
    },
    {
      word: '{倒|たお}れます',
      partOfSpeech: 'verb',
      meaning: 'đổ [tòa nhà ~]'
    },
    {
      word: '{通|とお}ります',
      partOfSpeech: 'verb',
      meaning: 'đi (xuyên) qua [đường]'
    },
    {
      word: '{死|し}にます',
      partOfSpeech: 'verb',
      meaning: 'chết'
    },
    {
      word: 'びっくりします',
      partOfSpeech: 'verb',
      meaning: 'giật mình'
    },
    {
      word: 'がっかりします',
      partOfSpeech: 'verb',
      meaning: 'thất vọng'
    },
    {
      word: '{安|あん}{心|しん}します',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'yên tâm'
    },
    {
      word: 'けんかします',
      partOfSpeech: 'verb',
      meaning: 'cãi nhau'
    },
    {
      word: '{離|り}{婚|こん}します',
      partOfSpeech: 'verb',
      meaning: 'ly hôn'
    },
    {
      word: '{太|ふと}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'béo ra'
    },
    {
      word: 'やせます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: 'gầy đi'
    },
    {
      word: '{複|ふく}{雑|ざつ} [な]',
      partOfSpeech: 'adjective',
      meaning: 'phức tạp'
    },
    {
      word: '{邪|じゃ}{魔|ま} [な]',
      partOfSpeech: 'adjective',
      meaning: 'vướng, vướng víu'
    },
    {
      word: '{硬|かた}い',
      partOfSpeech: 'adjective',
      meaning: 'cứng'
    },
    {
      word: '{軟|やわ}らかい',
      partOfSpeech: 'adjective',
      meaning: 'mềm'
    },
    {
      word: '{汚|きたな}い',
      partOfSpeech: 'adjective',
      meaning: 'bẩn'
    },
    {
      word: 'うれしい',
      partOfSpeech: 'adjective',
      meaning: 'vui, mừng'
    },
    {
      word: '{悲|かな}しい',
      partOfSpeech: 'adjective',
      meaning: 'buồn'
    },
    {
      word: '{恥|は}ずかしい',
      partOfSpeech: 'adjective',
      meaning: 'xấu hổ, ngượng'
    },
    {
      word: '{首|しゅ}{相|しょう}',
      partOfSpeech: 'noun',
      meaning: 'thủ tướng'
    },
    {
      word: '{地|じ}{震|しん}',
      partOfSpeech: 'noun',
      meaning: 'động đất'
    },
    {
      word: '{津|つ}{波|なみ}',
      partOfSpeech: 'noun',
      meaning: 'sóng thần'
    },
    {
      word: '{台|たい}{風|ふう}',
      partOfSpeech: 'noun',
      meaning: 'bão'
    },
    {
      word: '{雷|かみなり}',
      partOfSpeech: 'noun',
      meaning: 'sấm, sấm sét'
    },
    {
      word: '{火|か}{事|じ}',
      partOfSpeech: 'noun',
      meaning: 'hỏa hoạn'
    },
    {
      word: '{事|じ}{故|こ}',
      partOfSpeech: 'noun',
      meaning: 'tai nạn, sự cố'
    },
    {
      word: 'ハイキング',
      partOfSpeech: 'noun',
      meaning: 'hiking - dã ngoại'
    },
    {
      word: 'お{見|み}{合|あ}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'xem mặt (để kết hôn)'
    },
    {
      word: '{操|そう}{作|さ}',
      partOfSpeech: 'noun',
      meaning: 'thao tác'
    },
    {
      word: '{会|かい}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: 'hội trường'
    },
    {
      word: '～{代|だい}',
      partOfSpeech: 'suffix',
      meaning: 'phí ~, tiền ~'
    },
    {
      word: '～{屋|や}',
      partOfSpeech: 'suffix',
      meaning: 'người bán ~, cửa hàng ~'
    },
    {
      word: 'フロント',
      partOfSpeech: 'noun',
      meaning: 'front - lễ tân'
    },
    {
      word: '{途|と}{中|ちゅう}で',
      partOfSpeech: 'adverb',
      meaning: 'trên đường, giữa chừng'
    },
    {
      word: 'ぶつかります',
      partOfSpeech: 'verb',
      meaning: 'đâm nhau, va chạm'
    },
    {
      word: 'お{疲|つか}れさまでした',
      partOfSpeech: 'expression',
      meaning: 'Anh/chị đã vất vả quá'
    },
    {
      word: '{伺|うかが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'expression',
      meaning: 'Tôi sẽ đến chỗ anh/chị ạ'
    }
  ],
  phrases: [
    {
      word: '{遅|ち}{刻|こく} して すみません。',
      partOfSpeech: 'expression',
      meaning: 'Xin lỗi tôi đến muộn.'
    },
    {
      word: 'お{疲|つか}れさまでした。',
      partOfSpeech: 'expression',
      meaning: 'Anh/chị đã vất vả quá.'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson39-late',
      title: 'Xin lỗi vì đến muộn',
      speakers: [
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'nakamura', name: '中村部長', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'miller',
          ja: '{部|ぶ}{長|ちょう}、{遅|ち}{刻|こく}して すみません。',
          meaning: 'Trưởng phòng, xin lỗi tôi đến muộn.'
        },
        {
          speakerId: 'nakamura',
          ja: 'ミラーさん、どう しましたか。',
          meaning: 'Anh Miller, có chuyện gì thế?'
        },
        {
          speakerId: 'miller',
          ja: '{途|と}{中|ちゅう}で {事|じ}{故|こ}が あって、バスが {遅|おく}れたんです。',
          meaning: 'Trên đường có tai nạn nên xe buýt bị trễ.'
        },
        {
          speakerId: 'nakamura',
          ja: 'バスの {事|じ}{故|こ}ですか。',
          meaning: 'Tai nạn xe buýt à?'
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。トラックと {車|くるま}が ぶつかって、{道|みち}が {通|とお}れなく なったんです。',
          meaning: 'Không. Xe tải và xe ô tô đâm nhau nên đường không đi được.'
        },
        {
          speakerId: 'nakamura',
          ja: 'それは {大|たい}{変|へん} でしたね。{連|れん}{絡|らく}が {取|と}れなく て、{心|しん}{配|ぱい}しましたよ。',
          meaning: 'Vậy thì vất vả nhỉ. Không liên lạc được nên mọi người lo lắng.'
        },
        {
          speakerId: 'miller',
          ja: 'すみません。{携|けい}{帯|たい}{電|でん}{話|わ}を {家|うち}に {忘|わす}れて しまって……。',
          meaning: 'Xin lỗi. Tôi để quên điện thoại ở nhà...'
        },
        {
          speakerId: 'nakamura',
          ja: 'わかりました。では {会|かい}{議|ぎ}を {始|はじ}めましょう。',
          meaning: 'Được rồi. Thôi, chúng ta bắt đầu cuộc họp thôi.'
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
          meaning: 'Trời đang mưa nên tôi sẽ đi taxi. (nêu lý do trực tiếp, chủ quan)'
        }
      ],
      clozes: [
        {
          before: '{体|たい}{調|ちょう}が ',
          answer: 'よくない',
          after: ' から、{病|びょう}{院|いん}へ {行|い}きます。',
          distractors: ['いくない', 'よくなく', 'よいない'],
          meaning: 'Vì sức khỏe không tốt nên tôi đi đến bệnh viện.'
        },
        {
          before: 'もう {遅|おそ}い',
          answer: 'から',
          after: '、{帰|かえ}りましょう。',
          distractors: ['ので', 'のに', 'でも'],
          meaning: 'Muộn rồi, chúng ta về thôi. (rủ, nêu lý do trực tiếp)'
        },
        {
          before: 'きょうは {雨|あめ}',
          answer: 'だ',
          after: 'から、タクシーで {行|い}こう。',
          distractors: ['な', 'の', 'に'],
          meaning: 'Hôm nay trời mưa nên đi taxi thôi. (nói thân mật)'
        }
      ],
      title: 'Lý do với から (thể thường)',
      explanation:
        'Gắn から vào mệnh đề lý do, kết quả đứng sau. Trước から, tính từ い giữ nguyên ({高|たか}いから), tính từ な và danh từ thêm だ ({静|しず}かだから, {雨|あめ}だから).',

      examples: [
        {
          ja: '{体|たい}{調|ちょう}が よくない から、{病|びょう}{院|いん}へ {行|い}きます。',
          meaning: 'Vì trong người không khỏe nên tôi đi đến bệnh viện.'
        },
        {
          ja: 'この {店|みせ}は {安|やす}い から、よく {来|き}ます。',
          meaning: 'Cửa hàng này rẻ nên tôi hay đến.'
        },
        {
          ja: 'あしたは {休|やす}みだ から、{映|えい}{画|が}を {見|み}に {行|い}きます。',
          meaning: 'Mai là ngày nghỉ nên tôi sẽ đi xem phim.'
        }
      ]
    },
    {
      pattern: 'Sentence ので、Sentence',
      flashcardSentences: [
        {
          ja: '{熱|ねつ}が ある ので、{学|がっ}{校|こう}を {休|やす}みます。',
          meaning: 'Tôi bị sốt nên sẽ nghỉ học. (nêu lý do nhẹ nhàng, lịch sự)'
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}{語|ご}が わからない ',
          answer: 'ので',
          after: '、{英|えい}{語|ご}で {話|はな}して もらえますか。',
          distractors: ['のに', 'のは', 'ても'],
          meaning:
            'Tôi không hiểu tiếng Nhật nên anh/chị nói bằng tiếng Anh được không ạ? (nêu lý do nhẹ nhàng, lịch sự)'
        },
        {
          before: '{用|よう}{事|じ}が ある ',
          answer: 'ので',
          after: '、{先|さき}に {失|しつ}{礼|れい}します。',
          distractors: ['のに', 'のは', 'ても'],
          meaning: 'Tôi có việc bận nên xin phép về trước. (nêu lý do nhẹ nhàng, lịch sự)'
        },
        {
          before: '{熱|ねつ}が ある ので、きょうは {休|やす}ませて ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'あげませんか', 'くれましたか'],
          meaning: 'Tôi bị sốt nên hôm nay cho tôi nghỉ được không ạ?'
        }
      ],
      title: 'Lý do với ので (nhẹ nhàng hơn)',
      explanation:
        'ので nêu lý do nhẹ nhàng hơn から, hợp khi xin phép hay giải thích lịch sự. Tính từ な và danh từ thêm な trước ので ({雨|あめ}なので).',

      examples: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が わからない ので、{英|えい}{語|ご}で {話|はな}して もらえますか。',
          meaning: 'Vì tôi không hiểu tiếng Nhật, anh/chị nói tiếng Anh được không?'
        },
        {
          ja: '{用|よう}{事|じ}が ある ので、{先|さき}に {失|しつ}{礼|れい}します。',
          meaning: 'Vì có việc bận nên tôi xin phép về trước.'
        }
      ]
    },
    {
      pattern: 'V-て / i-adj くて / na-adj で / N で',
      flashcardSentences: [
        {
          ja: 'ニュースを {聞|き}いて、びっくりしました。',
          meaning: 'Nghe tin đó tôi đã rất ngạc nhiên.'
        },
        {
          ja: '{暑|あつ}くて、{眠|ねむ}れませんでした。',
          meaning: 'Nóng quá nên tôi không ngủ được.'
        },
        {
          ja: '{地|じ}{震|しん}で ビルが {倒|たお}れました。',
          meaning: 'Tòa nhà bị đổ vì động đất.'
        }
      ],
      clozes: [
        {
          before: 'お{知|し}らせを ',
          answer: '{聞|き}いて',
          after: '、びっくり しました。',
          distractors: ['{聞|き}って', '{聞|き}きて', '{聞|き}くて'],
          meaning: 'Nghe thông báo xong tôi giật mình.'
        },
        {
          before: '{話|はなし}が ',
          answer: '{難|むずか}しくて',
          after: '、よく わかりませんでした。',
          distractors: ['{難|むずか}しいで', '{難|むずか}しで', '{難|むずか}しいて'],
          meaning: 'Câu chuyện khó quá nên tôi không hiểu lắm.'
        },
        {
          before: '{地|じ}{震|しん}',
          answer: 'で',
          after: ' ビルが {倒|たお}れました。',
          distractors: ['に', 'を', 'から'],
          meaning: 'Tòa nhà bị đổ vì động đất.'
        }
      ],
      title: 'Mệnh đề cảm xúc và trạng thái',
      explanation:
        'Thể て/で của động từ, tính từ chỉ cảm xúc hay trạng thái nêu nguyên nhân cho vế sau. Vế sau không phải hành động có chủ ý (không dùng lời nhờ, lời mời).',
      examples: [
        {
          ja: 'お{知|し}らせを {聞|き}いて、びっくり しました。',
          meaning: 'Tôi ngạc nhiên khi nghe tin.'
        },
        {
          ja: '{地|じ}{震|しん}で ビルが {倒|たお}れました。',
          meaning: 'Tòa nhà đổ do động đất.'
        },
        {
          ja: '{説|せつ}{明|めい}が {複|ふく}{雑|ざつ}で、よく わかりませんでした。',
          meaning: 'Lời giải thích phức tạp quá nên tôi không hiểu lắm.'
        }
      ]
    },
    {
      pattern: '{途|と}{中|ちゅう}で',
      flashcardSentences: [
        {
          ja: '{会|かい}{社|しゃ}へ {行|い}く {途|と}{中|ちゅう}で、{事|じ}{故|こ}を {見|み}ました。',
          meaning: 'Trên đường đi làm, tôi đã thấy một vụ tai nạn.'
        }
      ],

      clozes: [
        {
          before: 'マラソンの {途|と}{中|ちゅう}',
          answer: 'で',
          after: ' {足|あし}が {痛|いた}く なりました。',
          distractors: ['に', 'を', 'から'],
          meaning: 'Đang chạy marathon thì chân tôi bị đau.'
        },
        {
          before: '{会|かい}{社|しゃ}へ ',
          answer: '{行|い}く',
          after: ' {途|と}{中|ちゅう}で {財|さい}{布|ふ}を {落|お}としました。',
          distractors: ['{行|い}った', '{行|い}って', '{行|い}き'],
          meaning: 'Trên đường đi làm tôi đã đánh rơi ví.'
        },
        {
          before: '{映|えい}{画|が}',
          answer: 'の',
          after: ' {途|と}{中|ちゅう}で {寝|ね}て しまいました。',
          distractors: ['な', 'に', 'で'],
          meaning: 'Đang xem phim thì tôi ngủ mất.'
        }
      ],
      title: 'Trên đường (途中で)',
      explanation:
        '{途|と}{中|ちゅう}で: trên đường đi, giữa chừng. Nói rõ việc xảy ra lúc đang đi, chưa tới nơi.',

      examples: [
        {
          ja: 'マラソンの {途|と}{中|ちゅう}で {足|あし}が {痛|いた}く なりました。',
          meaning: 'Tôi thấy khó chịu khi đang chạy marathon giữa chừng.'
        }
      ]
    }
  ]
};
