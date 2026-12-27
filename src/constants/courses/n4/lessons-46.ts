import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 46 (V ところです, V-た ばかり, はずです). */
export const n4Lesson46: Lesson<Bilingual> = {
  id: 'lesson-46',
  number: 46,
  title: {
    vi: 'Tôi vừa mới về đến nhà',
    en: 'I just got home'
  },
  focus: {
    vi: 'Nói sắp xảy ra, đang diễn ra hoặc vừa xong với V ところです, vừa mới với V-た ばかり, và chắc là với はずです.',
    en: 'Say that something is about to happen, is happening or has just finished with V ところです, that it happened only recently with V-た ばかり, and that it should be so with はずです.'
  },
  vocab: [
    {
      word: '{渡|わた}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đưa, trao',
        en: 'to hand over, to give'
      }
    },
    {
      word: '{帰|かえ}って {来|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trở về',
        en: 'to come back'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'xuất phát, rời bến [xe buýt ~]',
        en: 'to leave, to depart [a bus ~]'
      }
    },
    {
      word: '{届|とど}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đến, được giao [hành lý ~]',
        en: 'to arrive, to be delivered [a package ~]'
      }
    },
    {
      word: '{入|にゅう}{学|がく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhập học [đại học ~]',
        en: 'to enter [~ a university]'
      }
    },
    {
      word: '{卒|そつ}{業|ぎょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tốt nghiệp [đại học ~]',
        en: 'to graduate [~ from a university]'
      }
    },
    {
      word: '{焼|や}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nướng, quay, đốt',
        en: 'to bake, to grill, to burn (something)'
      }
    },
    {
      word: '{焼|や}けます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nướng chín, cháy [bánh mì ~ / thịt ~]',
        en: 'to be baked, to be grilled, to get burned [bread ~ / meat ~]'
      }
    },
    {
      word: '{留|る}{守|す}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'vắng nhà, đi vắng',
        en: 'being away from home'
      }
    },
    {
      word: '{宅|たく}{配|はい}{便|びん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dịch vụ chuyển phát tận nhà',
        en: 'home delivery service'
      }
    },
    {
      word: '{原|げん}{因|いん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nguyên nhân',
        en: 'cause'
      }
    },
    {
      word: 'こちら',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'phía tôi, đây, tôi (kính ngữ)',
        en: 'this side, here, I (polite)'
      }
    },
    {
      word: '～の {所|ところ}',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'chỗ ~, gần ~',
        en: 'the place by ~, near ~'
      }
    },
    {
      word: '{半|はん}{年|とし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nửa năm',
        en: 'half a year'
      }
    },
    {
      word: 'ちょうど',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'vừa đúng, đúng',
        en: 'exactly, just'
      }
    },
    {
      word: 'たった{今|いま}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'vừa mới (dùng với thể quá khứ, biểu thị vừa hoàn thành)',
        en: 'just now (used with the past tense, for something just completed)'
      }
    },
    {
      word: 'ガスサービスセンター',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gas service center - trung tâm dịch vụ ga',
        en: 'gas service center'
      }
    },
    {
      word: 'ガスレンジ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gas range - bếp ga',
        en: 'gas stove'
      }
    },
    {
      word: '{具|ぐ}{合|あい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tình trạng, trạng thái',
        en: 'condition, state'
      }
    },
    {
      word: '{向|む}かいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hướng tới, đi về phía',
        en: 'to head for, to go toward'
      }
    },
    {
      word: 'ついて います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được gắn, đang bật (đèn)',
        en: 'to be attached, to be on (a light)'
      }
    },
    {
      word: '{床|ゆか}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sàn nhà',
        en: 'floor'
      }
    },
    {
      word: '{転|ころ}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngã',
        en: 'to fall down'
      }
    },
    {
      word: 'ベル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bell - chuông cửa',
        en: 'doorbell'
      }
    },
    {
      word: '{鳴|な}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'reo, kêu (chuông, điện thoại)',
        en: 'to ring (a bell, a phone)'
      }
    },
    {
      word: '{慌|あわ}てて',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'vội vàng, hoảng hốt',
        en: 'in a hurry, in a panic'
      }
    },
    {
      word: '{順|じゅん}{番|ばん}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'theo thứ tự',
        en: 'in order'
      }
    },
    {
      word: '{出|で}{来|き}{事|ごと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sự việc',
        en: 'event, incident'
      }
    },
    {
      word: 'スカート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'skirt - váy (chân váy)',
        en: 'skirt'
      }
    }
  ],
  phrases: [
    {
      word: '{申|もう}し{訳|わけ}ありません。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin lỗi.',
        en: "I'm very sorry."
      }
    },
    {
      word: 'どちら{様|さま}でしょうか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Ai đấy ạ?',
        en: 'May I ask who this is?'
      }
    },
    {
      word: 'お{待|ま}たせしました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin lỗi đã bắt anh/chị chờ lâu.',
        en: 'Sorry to have kept you waiting.'
      }
    },
    {
      word: '{今|いま} いいですか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Bây giờ có nói chuyện được không?',
        en: 'Is now a good time to talk?'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson46-gas',
      title: {
        vi: 'Tuần trước mới sửa, vậy mà...',
        en: 'It was only just fixed last week, but...'
      },
      speakers: [
        {
          id: 'staff',
          name: '係員',
          gender: 'male'
        },
        {
          id: 'thawaphon',
          name: 'タワポン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'ガスサービスセンターです。',
          meaning: {
            vi: 'Trung tâm dịch vụ ga nghe đây ạ.',
            en: 'Hello, gas service center.'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'すみません。うちの ガスレンジの {具|ぐ}{合|あい}が {悪|わる}いんですが……',
          meaning: {
            vi: 'Xin lỗi, cái bếp ga nhà tôi bị trục trặc...',
            en: "Excuse me. There's something wrong with our gas stove..."
          }
        },
        {
          speakerId: 'staff',
          ja: 'どんな {具|ぐ}{合|あい}ですか。',
          meaning: {
            vi: 'Cụ thể như thế nào ạ?',
            en: 'What exactly is the problem?'
          }
        },
        {
          speakerId: 'thawaphon',
          ja: '{先|せん}{週|しゅう} {修|しゅう}{理|り}して もらった ばかり なのに、{火|ひ}が つきません。{危|あぶ}ない ので、すぐ {来|き}て ください。',
          meaning: {
            vi: 'Tuần trước mới nhờ sửa thế mà lửa không lên. Nguy hiểm nên nhờ các anh đến ngay.',
            en: "I only just had it repaired last week, but it won't light. It's dangerous, so please come right away."
          }
        },
        {
          speakerId: 'staff',
          ja: 'かしこまりました。５{時|じ}ごろ {向|む}かいます。お{名|な}{前|まえ}と {住|じゅう}{所|しょ}を {教|おし}えて ください。',
          meaning: {
            vi: 'Vâng ạ. Khoảng 5 giờ chúng tôi sẽ đến. Xin cho biết tên và địa chỉ.',
            en: "Certainly. We'll head over at around 5 o'clock. Please tell me your name and address."
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'もしもし。５{時|じ}に {来|く}る はず だったんですが、まだ {来|き}ません。',
          meaning: {
            vi: 'A lô, đáng lẽ 5 giờ người ta đến, thế mà vẫn chưa thấy đến.',
            en: "Hello. Someone was supposed to come at 5 o'clock, but they aren't here yet."
          }
        },
        {
          speakerId: 'staff',
          ja: '{申|もう}し{訳|わけ}ありません。お{名|な}{前|まえ}を {教|おし}えて ください。',
          meaning: {
            vi: 'Xin lỗi. Anh cho tôi xin tên.',
            en: "I'm very sorry. Please tell me your name."
          }
        },
        {
          speakerId: 'thawaphon',
          ja: 'タワポンです。',
          meaning: {
            vi: 'Tôi là Thawaphon.',
            en: 'This is Thawaphon.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'お{待|ま}たせしました。{今|いま} {向|む}かっている ところです。あと {１０分|じゅっぷん} お{待|ま}ち ください。',
          meaning: {
            vi: 'Xin lỗi vì để anh chờ. Bây giờ nhân viên đang trên đường đến. Xin đợi thêm 10 phút nữa.',
            en: 'Sorry to have kept you waiting. Our staff member is on the way now. Please wait another 10 minutes.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-る/ている/た ところです',
      flashcardSentences: [
        {
          ja: '{今|いま} ご{飯|はん}を {食|た}べて いる ところです。',
          meaning: {
            vi: 'Bây giờ tôi đang ăn cơm. (nhấn mạnh đang ngay giữa lúc làm)',
            en: "I'm in the middle of eating right now. (stresses that you are right in the middle of it)"
          }
        },
        {
          ja: 'これから {出|で}かける ところです。',
          meaning: {
            vi: 'Tôi chuẩn bị ra ngoài đây. (sắp làm ngay)',
            en: "I'm just about to go out. (you will do it right away)"
          }
        },
        {
          ja: '{今|いま} {家|うち}に {帰|かえ}った ところです。',
          meaning: {
            vi: 'Tôi vừa về đến nhà. (ngay lúc vừa xong)',
            en: "I've just gotten home. (it finished at this very moment)"
          }
        }
      ],
      clozes: [
        {
          before: '{会|かい}{議|ぎ}は これから ',
          answer: '{始|はじ}める',
          after: ' ところです。',
          distractors: ['{始|はじ}めた', '{始|はじ}めている', '{始|はじ}めて'],
          meaning: {
            vi: 'Cuộc họp sắp bắt đầu đây.',
            en: "We're just about to start the meeting."
          }
        },
        {
          before: '{今|いま} {原|げん}{因|いん}を ',
          answer: '{調|しら}べている',
          after: ' ところです。',
          distractors: ['{調|しら}べる', '{調|しら}べた', '{調|しら}べて'],
          meaning: {
            vi: 'Bây giờ tôi đang tìm hiểu nguyên nhân.',
            en: "I'm looking into the cause right now."
          }
        },
        {
          before: 'たった{今|いま} ',
          answer: '{帰|かえ}った',
          after: ' ところです。',
          distractors: ['{帰|かえ}る', '{帰|かえ}っている', '{帰|かえ}って'],
          meaning: {
            vi: 'Tôi vừa mới về đến nhà.',
            en: 'I got home just now.'
          }
        }
      ],
      title: {
        vi: 'Sắp / đang / vừa xong (V ところです)',
        en: 'About to / in the middle of / just finished (V ところです)'
      },
      explanation: {
        vi: 'V-る ところです là sắp làm, V-ている ところです là đang làm dở, V-た ところです là vừa làm xong. ところ nghĩa là "giai đoạn/lúc".',
        en: 'V-る ところです means about to do something, V-ている ところです means in the middle of doing it, and V-た ところです means having just finished it. ところ here means a "stage" or "moment".'
      },

      examples: [
        {
          ja: '{会|かい}{議|ぎ}は これから {始|はじ}める ところです。',
          meaning: {
            vi: 'Cuộc họp sắp bắt đầu bây giờ.',
            en: "We're about to start the meeting now."
          }
        },
        {
          ja: '{今|いま} {電|でん}{車|しゃ}に {乗|の}っている ところです。',
          meaning: {
            vi: 'Bây giờ tôi đang chuẩn bị lên tàu.',
            en: "I'm on the train right now."
          }
        },
        {
          ja: '{原|げん}{因|いん}を {調|しら}べている ところです。',
          meaning: {
            vi: 'Bây giờ tôi đang xem nguyên nhân.',
            en: "I'm checking the cause now."
          }
        },
        {
          ja: 'たった{今|いま} {帰|かえ}った ところです。',
          meaning: {
            vi: 'Tôi vừa mới về xong.',
            en: 'I just got back.'
          }
        }
      ]
    },
    {
      pattern: 'V-た ばかり',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}に {来|き}た ばかりです。',
          meaning: {
            vi: 'Tôi vừa mới đến Nhật.',
            en: "I've only just come to Japan."
          }
        }
      ],
      clozes: [
        {
          before: '３{月|がつ}に {大|だい}{学|がく}を ',
          answer: '{卒|そつ}{業|ぎょう}した',
          after: ' ばかりです。',
          distractors: [
            '{卒|そつ}{業|ぎょう}する',
            '{卒|そつ}{業|ぎょう}して',
            '{卒|そつ}{業|ぎょう}し'
          ],
          meaning: {
            vi: 'Tôi vừa mới tốt nghiệp đại học hồi tháng 3.',
            en: 'I just graduated from university in March.'
          }
        },
        {
          before: '{先|せん}{月|げつ} {会|かい}{社|しゃ}に {入|はい}った ばかり',
          answer: 'なので',
          after: '、まだ よく わかりません。',
          distractors: ['ので', 'だので', 'なのに'],
          meaning: {
            vi: 'Tôi mới vào công ty tháng trước nên vẫn chưa rõ lắm.',
            en: "I only joined the company last month, so I don't know much yet."
          }
        },
        {
          before: '{先|せん}{週|しゅう} {買|か}った ',
          answer: 'ばかり',
          after: ' なのに、もう {壊|こわ}れました。',
          distractors: ['ところ', 'はず', 'つもり'],
          meaning: {
            vi: 'Mới mua tuần trước vậy mà đã hỏng rồi.',
            en: "I only bought it last week, but it's already broken."
          }
        }
      ],
      title: {
        vi: 'Vừa mới làm (V-た ばかり)',
        en: 'Just did (V-た ばかり)'
      },
      explanation: {
        vi: 'V-た ばかり cho thấy việc vừa mới xảy ra và trạng thái còn mới.',
        en: 'V-た ばかり shows that something happened only a short time ago and still feels recent.'
      },
      examples: [
        {
          ja: '３{月|げつ}に {大|だい}{学|がく}を {卒|そつ}{業|ぎょう}した ばかりです。',
          meaning: {
            vi: 'Tôi vừa mới tốt nghiệp đại học vào tháng 3.',
            en: 'I just graduated from university in March.'
          }
        },
        {
          ja: '{先|せん}{月|げつ} {会|かい}{社|しゃ}に {入|はい}った ばかり なので、まだ よく わかりません。',
          meaning: {
            vi: 'Tôi mới vào công ty tháng trước nên vẫn chưa nắm được hết.',
            en: "I just joined the company last month, so I still don't understand everything."
          }
        },
        {
          ja: '{先|せん}{週|しゅう} {買|か}った ばかり なのに、もう {壊|こわ}れました。',
          meaning: {
            vi: 'Tôi mới mua tuần trước, thế mà đã hỏng rồi.',
            en: "I just bought it last week, and it's already broken."
          }
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} はずです',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんは もう {家|うち}に {着|つ}いた はずです。',
          meaning: {
            vi: 'Chắc chắn anh Tanaka đã về đến nhà rồi. (chắc chắn dựa trên căn cứ)',
            en: 'Mr. Tanaka should be home by now. (you are sure because you have a reason)'
          }
        },
        {
          ja: '{田|た}{中|なか}さんが {遅|おく}れる はずが ありません。',
          meaning: {
            vi: 'Anh Tanaka không thể nào đến muộn được. (chắc chắn dựa trên căn cứ)',
            en: "There's no way Mr. Tanaka will be late. (you are sure because you have a reason)"
          }
        }
      ],

      clozes: [
        {
          before: 'ミラーさんは {会|かい}{議|ぎ}{室|しつ}に いる ',
          answer: 'はず',
          after: 'です。',
          distractors: ['ばかり', 'ところ', 'つもり'],
          meaning: {
            vi: 'Anh Miller chắc chắn đang ở phòng họp. (suy luận có căn cứ)',
            en: 'Mr. Miller should be in the meeting room. (a conclusion based on a reason)'
          }
        },
        {
          before: 'さっき {駅|えき}から {電|でん}{話|わ}が あった から、もうすぐ ',
          answer: '{着|つ}く',
          after: ' はずです。',
          distractors: ['{着|つ}きます', '{着|つ}いて', '{着|つ}き'],
          meaning: {
            vi: 'Lúc nãy có điện thoại từ ga gọi đến nên chắc là sắp tới rồi.',
            en: 'I got a call from the station a little while ago, so he should be here soon.'
          }
        },
        {
          before: 'きょうは {日|にち}{曜|よう}{日|び}だから、{銀|ぎん}{行|こう}は {休|やす}み',
          answer: 'の',
          after: ' はずです。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            vi: 'Hôm nay là chủ nhật nên chắc ngân hàng nghỉ.',
            en: 'Today is Sunday, so the bank should be closed.'
          }
        }
      ],
      title: {
        vi: 'Chắc là, lẽ ra (はずです)',
        en: 'Should be, supposed to be (はずです)'
      },
      explanation: {
        vi: 'Thể thường + はずです: chắc chắn là, lẽ ra là. Người nói suy ra từ căn cứ có sẵn. Phủ định: はずがありません / はずが ない.',
        en: 'Plain form + はずです means "should be" or "is supposed to be". The speaker works it out from something they know. Negative ("there is no way that ~"): はずがありません / はずが ない.'
      },
      examples: [
        {
          ja: 'ミラーさんは {会|かい}{議|ぎ}{室|しつ}に いる はずです。',
          meaning: {
            vi: 'Anh Miller chắc chắn là có ở phòng họp.',
            en: 'Mr. Miller should be in the meeting room.'
          }
        },
        {
          ja: 'さっき {駅|えき}から {電|でん}{話|わ}が あった から、もうすぐ {着|つ}く はずです。',
          meaning: {
            vi: 'Lúc nãy anh ấy gọi từ ga, nên chắc chắn sẽ đến ngay bây giờ.',
            en: 'He called from the station a little while ago, so he should arrive soon.'
          }
        }
      ]
    }
  ]
};
