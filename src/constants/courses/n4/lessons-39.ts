import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 39 (〜て and 〜で for causes, ので, 途中で). */
export const n4Lesson39: Lesson<Bilingual> = {
  id: 'lesson-39',
  number: 39,
  title: {
    vi: 'Vì trời mưa nên tôi đến muộn',
    en: 'I was late because of the rain'
  },
  focus: {
    vi: 'Nêu nguyên nhân với 〜て và 〜で, nêu lý do nhẹ nhàng với ので, và nói chuyện xảy ra trên đường hoặc giữa chừng với 途中で.',
    en: 'Give causes with 〜て and 〜で, give reasons softly with ので, and say what happened on the way or in the middle of something with 途中で.'
  },
  vocab: [
    {
      word: '{答|こた}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trả lời [質問に〜: trả lời câu hỏi]',
        en: 'to answer [質問に〜: to answer a question]'
      }
    },
    {
      word: '{通|とお}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi qua [道を〜: đi qua con đường]',
        en: 'to go through, to pass along [道を〜: to go along a road]'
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
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'ngạc nhiên, giật mình',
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
        vi: 'béo lên, tăng cân',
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
        en: 'hard (not soft)'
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
      word: '{恥|は}ずかしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'xấu hổ, ngượng',
        en: 'embarrassed, ashamed'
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
        vi: 'vụ cháy, hỏa hoạn',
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
        vi: 'hiking - đi bộ đường dài (ở núi, đồi, ...)',
        en: 'hiking (in the mountains, the hills, ...)'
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
        vi: 'thao tác, việc điều khiển máy (〜します: thao tác)',
        en: 'operation of a machine (〜します: to operate)'
      }
    },
    {
      word: '{会|かい}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hội trường, nơi tổ chức (tiệc, cuộc thi, ...)',
        en: 'hall, venue (for a party, a contest, ...)'
      }
    },
    {
      word: '〜{代|だい}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'phí ~, tiền ~',
        en: '~ fee, ~ charge'
      }
    },
    {
      word: 'フロント',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'front - quầy lễ tân (khách sạn)',
        en: 'front desk (of a hotel)'
      }
    },
    {
      word: '〜{号|ごう}{室|しつ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'phòng số ~',
        en: 'room number ~'
      }
    },
    {
      word: 'タオル',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'towel - khăn tắm, khăn mặt',
        en: 'towel'
      }
    },
    {
      word: 'せっけん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xà phòng',
        en: 'soap'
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
      word: 'トラック',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'truck - xe tải',
        en: 'truck'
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
      word: '{大人|おとな}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người lớn',
        en: 'adult'
      }
    },
    {
      word: 'また',
      partOfSpeech: 'conjunction',
      meaning: {
        vi: 'hơn nữa, ngoài ra (nối thêm một ý, thường dùng khi viết)',
        en: 'moreover, also (adds another point, common in writing)'
      }
    },
    {
      word: '{洋|よう}{服|ふく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quần áo kiểu Âu (khác với kimono)',
        en: 'Western-style clothes (as opposed to a kimono)'
      }
    },
    {
      word: '{西|せい}{洋|よう}{化|か}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'Âu hóa, trở nên giống phương Tây',
        en: 'to become Westernized'
      }
    },
    {
      word: '{合|あ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hợp, phù hợp [生活に〜: hợp với cuộc sống]',
        en: 'to suit, to go well with [生活に〜: to suit a way of life]'
      }
    },
    {
      word: '{今|いま}では',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'ngày nay, bây giờ (khác với trước kia)',
        en: 'nowadays, now (unlike before)'
      }
    },
    {
      word: '{成|せい}{人|じん}{式|しき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lễ trưởng thành',
        en: 'coming-of-age ceremony'
      }
    },
    {
      word: '{伝|でん}{統|とう}{的|てき} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'mang tính truyền thống',
        en: 'traditional'
      }
    }
  ],
  phrases: [
    {
      word: '{遅|おく}れて、すみません。',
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
        vi: 'Anh/Chị vất vả rồi. (nói với đồng nghiệp khi xong việc, lúc ra về, ...; thợ cắt tóc nói với khách khi làm xong)',
        en: 'Thank you for your hard work. (to a coworker when the work is done, when leaving, ...; also a hairdresser to a customer when finished)'
      }
    },
    {
      word: '{伺|うかが}います。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi sẽ đến chỗ anh/chị ạ. (khiêm nhường ngữ của 行きます)',
        en: "I'll come to see you. (the humble way to say 行きます)"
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
      summary: {
        vi: 'Anh Miller đến công ty muộn và giải thích lý do với trưởng phòng Nakamura.',
        en: 'Mr. Miller gets to work late and explains why to Ms. Nakamura, his department manager.'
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
          ja: '{部|ぶ}{長|ちょう}、{遅|おく}れて、すみません。',
          meaning: {
            vi: 'Trưởng phòng, xin lỗi tôi đến muộn.',
            en: "Ms. Nakamura, I'm sorry I'm late."
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'ミラーさん、どうしましたか？',
          meaning: {
            vi: 'Anh Miller, có chuyện gì thế?',
            en: 'Mr. Miller, what happened?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{途|と}{中|ちゅう}で{事|じ}{故|こ}があって、バスが{遅|おく}れたんです。',
          meaning: {
            vi: 'Trên đường có tai nạn nên xe buýt bị trễ.',
            en: 'There was an accident on the way, so the bus was late.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'バスの{事|じ}{故|こ}ですか？',
          meaning: {
            vi: 'Tai nạn xe buýt à?',
            en: 'A bus accident?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ。トラックと{車|くるま}がぶつかって、{道|みち}が{通|とお}れなくなったんです。',
          meaning: {
            vi: 'Không. Xe tải và xe ô tô đâm nhau nên đường không đi được.',
            en: 'No. A truck and a car collided, and the road was blocked.'
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'それは{大|たい}{変|へん}でしたね。{連|れん}{絡|らく}が{取|と}れなくて、{心|しん}{配|ぱい}しましたよ。',
          meaning: {
            vi: 'Vậy thì vất vả nhỉ. Không liên lạc được nên mọi người lo lắng.',
            en: "That must have been tough. We couldn't reach you, so we were worried."
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。ケータイを{家|うち}に{忘|わす}れてしまって……。',
          meaning: {
            vi: 'Xin lỗi. Tôi để quên điện thoại ở nhà...',
            en: "I'm sorry. I left my cell phone at home..."
          }
        },
        {
          speakerId: 'nakamura',
          ja: 'わかりました。では、{会|かい}{議|ぎ}を{始|はじ}めましょう。',
          meaning: {
            vi: 'Tôi hiểu rồi. Vậy chúng ta bắt đầu cuộc họp nhé.',
            en: "I see. Well then, let's start the meeting."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-て / V-なくて / い-adj くて / な-adj で / N で',
      flashcardSentences: [
        {
          ja: 'ニュースを{聞|き}いて、びっくりしました。',
          meaning: {
            vi: 'Nghe tin, tôi rất ngạc nhiên.',
            en: 'I was surprised to hear the news.'
          }
        },
        {
          ja: '{友|とも}{達|だち}がいなくて、{寂|さび}しいです。',
          meaning: {
            vi: 'Tôi không có bạn bè nên thấy buồn. (chỉ nói cảm xúc, không nhấn mạnh lý do)',
            en: "I'm lonely, having no friends. (just telling a feeling, not stressing the reason)"
          }
        },
        {
          ja: '{暑|あつ}くて、{寝|ね}られませんでした。',
          meaning: {
            vi: 'Nóng quá nên tôi không ngủ được.',
            en: "It was so hot that I couldn't sleep."
          }
        },
        {
          ja: '{地|じ}{震|しん}でビルが{倒|たお}れました。',
          meaning: {
            vi: 'Tòa nhà bị đổ vì động đất.',
            en: 'The building collapsed because of the earthquake.'
          }
        }
      ],
      clozes: [
        {
          before: 'ニュースを',
          answer: '{聞|き}いて',
          after: '、びっくりしました。',
          distractors: ['{聞|き}って', '{聞|き}きて', '{聞|き}くて'],
          meaning: {
            vi: 'Nghe tin, tôi rất ngạc nhiên.',
            en: 'I was surprised to hear the news.'
          }
        },
        {
          before: '{家|か}{族|ぞく}に',
          answer: '{会|あ}えなくて',
          after: '、{寂|さび}しいです。',
          distractors: ['{会|あ}えないて', '{会|あ}えなかって', '{会|あ}えないで'],
          meaning: {
            vi: 'Không được gặp gia đình nên tôi buồn.',
            en: "I can't see my family, so I'm lonely."
          }
        },
        {
          before: '{地|じ}{震|しん}',
          answer: 'で',
          after: 'ビルが{倒|たお}れました。',
          distractors: ['に', 'を', 'から'],
          meaning: {
            vi: 'Tòa nhà bị đổ vì động đất.',
            en: 'The building collapsed because of the earthquake.'
          }
        }
      ],
      title: {
        vi: 'Vì ~ nên ~',
        en: 'Because ~, ~'
      },
      explanation: {
        vi: 'Vế trước nêu nguyên nhân, vế sau nêu kết quả do nguyên nhân đó. Bạn đã gặp 〜て dùng để [nối các việc theo thứ tự](n5-16: V1-て、V2-て、V3) và [nói cách làm](n4-34: V-て ＋ V), còn ở đây 〜て nêu nguyên nhân.\n- Động từ: thể て ({聞|き}いて), phủ định đổi ない thành なくて ({会|あ}えない → {会|あ}えなくて)\n- Tính từ い: bỏ い thêm くて ({悪|わる}い → {悪|わる}くて)\n- Tính từ な: bỏ な thêm で ({複|ふく}{雑|ざつ}で)\n- Danh từ: thêm で, thường là thiên tai, sự cố, bệnh tật ({地|じ}{震|しん}で, {事|じ}{故|こ}で, {病|びょう}{気|き}で)\nVế sau là cảm xúc (びっくりします, {安|あん}{心|しん}します, {寂|さび}しい, うれしい, ...), việc không làm được, việc tự xảy ra, hoặc việc mình đã làm vì lý do đó ({病|びょう}{気|き}で {会|かい}{社|しゃ}を {休|やす}みました: tôi nghỉ làm vì bị ốm).\nKhi vế sau là ý định, lời nhờ, lời mời hay mệnh lệnh thì không dùng 〜て mà dùng から:\nSai: {危|あぶ}なくて、{機|き}{械|かい}に {触|さわ}らないで ください。\nĐúng: {危|あぶ}ないですから、{機|き}{械|かい}に {触|さわ}らないで ください。\nĐừng nhầm なくて với [V-ないで](n4-34: V-ないで ＋ V): なくて nêu nguyên nhân ({会|あ}えなくて、{寂|さび}しいです), còn ないで nói làm việc này mà không làm việc kia (つけないで {食|た}べます).',
        en: 'The first part gives the cause and the second part the result of that cause. You have seen 〜て used to [link actions in order](n5-16: V1-て、V2-て、V3) and to [tell how something is done](n4-34: V-て ＋ V), but here 〜て gives the cause.\n- Verb: て form ({聞|き}いて), and in the negative change ない to なくて ({会|あ}えない → {会|あ}えなくて)\n- い-adjective: drop い and add くて ({悪|わる}い → {悪|わる}くて)\n- な-adjective: drop な and add で ({複|ふく}{雑|ざつ}で)\n- Noun: add で, usually a disaster, an accident or an illness ({地|じ}{震|しん}で, {事|じ}{故|こ}で, {病|びょう}{気|き}で)\nThe second part is a feeling (びっくりします, {安|あん}{心|しん}します, {寂|さび}しい, うれしい, ...), something you cannot do, something that happens by itself, or something you did for that reason ({病|びょう}{気|き}で {会|かい}{社|しゃ}を {休|やす}みました: I took the day off work because I was sick).\nWhen the second part is an intention, a request, an invitation or an order, use から instead of 〜て:\nWrong: {危|あぶ}なくて、{機|き}{械|かい}に {触|さわ}らないで ください。\nRight: {危|あぶ}ないですから、{機|き}{械|かい}に {触|さわ}らないで ください。\nDo not mix up なくて with [V-ないで](n4-34: V-ないで ＋ V): なくて gives a cause ({会|あ}えなくて、{寂|さび}しいです), while ないで says that you do one thing without doing another (つけないで {食|た}べます).'
      },
      examples: [
        {
          ja: 'ニュースを{聞|き}いて、びっくりしました。',
          meaning: {
            vi: 'Nghe tin, tôi rất ngạc nhiên.',
            en: 'I was surprised to hear the news.'
          }
        },
        {
          ja: '{家|か}{族|ぞく}に{会|あ}えなくて、{寂|さび}しいです。',
          meaning: {
            vi: 'Không được gặp gia đình nên tôi buồn.',
            en: "I can't see my family, so I'm lonely."
          }
        },
        {
          ja: '{土|ど}{曜|よう}{日|び}は{都|つ}{合|ごう}が{悪|わる}くて、{行|い}けません。',
          meaning: {
            vi: 'Thứ bảy tôi bận nên không đi được.',
            en: "Saturday doesn't suit me, so I can't go."
          }
        },
        {
          ja: '{説|せつ}{明|めい}が{複|ふく}{雑|ざつ}で、よくわかりませんでした。',
          meaning: {
            vi: 'Lời giải thích phức tạp quá nên tôi không hiểu lắm.',
            en: "The explanation was complicated, so I didn't understand it very well."
          }
        },
        {
          ja: '{地|じ}{震|しん}でビルが{倒|たお}れました。',
          meaning: {
            vi: 'Tòa nhà bị đổ vì động đất.',
            en: 'The building collapsed because of the earthquake.'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ ので',
      flashcardSentences: [
        {
          ja: '{熱|ねつ}があるので、{学|がっ}{校|こう}を{休|やす}みます。',
          meaning: {
            vi: 'Tôi bị sốt nên sẽ nghỉ học. (nêu lý do nhẹ nhàng, lịch sự)',
            en: "I have a fever, so I'll stay home from school. (a soft, polite reason)"
          }
        },
        {
          ja: 'あしたは{休|やす}みなので、{友|とも}{達|だち}と{海|うみ}へ{行|い}きます。',
          meaning: {
            vi: 'Mai là ngày nghỉ nên tôi sẽ đi biển với bạn bè. (nêu lý do nhẹ nhàng, lịch sự)',
            en: "Tomorrow is my day off, so I'm going to the beach with friends. (a soft, polite reason)"
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}{語|ご}がわからない',
          answer: 'ので',
          after: '、{英|えい}{語|ご}で{話|はな}していただけませんか？',
          distractors: ['のに', 'のは', 'ても'],
          meaning: {
            vi: 'Tôi không hiểu tiếng Nhật nên anh/chị nói bằng tiếng Anh giúp tôi được không ạ? (nêu lý do nhẹ nhàng, lịch sự)',
            en: "I don't understand Japanese, so could you please speak in English? (a soft, polite reason)"
          }
        },
        {
          before: '{体|からだ}の{調|ちょう}{子|し}が',
          answer: '{悪|わる}い',
          after: 'ので、{病|びょう}{院|いん}へ{行|い}きます。',
          distractors: ['{悪|わる}く', '{悪|わる}くて', '{悪|わる}いな'],
          meaning: {
            vi: 'Tôi không được khỏe nên sẽ đi bệnh viện.',
            en: "I'm not feeling well, so I'm going to the hospital."
          }
        },
        {
          before: 'きょうは{妻|つま}の{誕|たん}{生|じょう}{日|び}',
          answer: 'な',
          after: 'ので、{花|はな}を{買|か}って{帰|かえ}ります。',
          distractors: ['だ', 'の', 'で'],
          meaning: {
            vi: 'Hôm nay là sinh nhật vợ tôi nên tôi sẽ mua hoa về.',
            en: "Today is my wife's birthday, so I'll buy flowers on my way home."
          }
        }
      ],
      title: {
        vi: 'Nêu lý do nhẹ nhàng',
        en: 'Giving a reason softly'
      },
      explanation: {
        vi: 'ので nêu lý do, giống [から](n5-9: 〜から、〜) nhưng nghe nhẹ nhàng hơn, nên hợp khi xin phép, nhờ vả hoặc xin lỗi. Khác với [〜て nêu nguyên nhân](n4-39: V-て / V-なくて / い-adj くて / な-adj で / N で), sau ので được nói lời nhờ và ý định của mình. Đừng nhầm với のです (dạng đầy đủ của [〜んです](n4-26: Plain form ＋ んです)) ở cuối câu.\n- Động từ: thể thường (わからないので, {遅|おく}れたので)\n- Tính từ い: giữ nguyên ({悪|わる}いので)\n- Tính từ な: giữ な ({暇|ひま}なので)\n- Danh từ: thêm な ({休|やす}みなので)\nQuá khứ của tính từ な và danh từ là だったので.\nTrước から cũng dùng được thể thường. Khi đó tính từ な và danh từ thêm だ ({暇|ひま}だから, {休|やす}みだから), khác ので thêm な.',
        en: 'ので gives a reason, like [から](n5-9: 〜から、〜), but it sounds softer, so it suits asking for permission, asking a favor or apologizing. Unlike [〜て for a cause](n4-39: V-て / V-なくて / い-adj くて / な-adj で / N で), ので can be followed by a request or by what you intend to do. Do not confuse it with のです (the full form of [〜んです](n4-26: Plain form ＋ んです)) at the end of a sentence.\n- Verb: plain form (わからないので, {遅|おく}れたので)\n- い-adjective: no change ({悪|わる}いので)\n- な-adjective: keep な ({暇|ひま}なので)\n- Noun: add な ({休|やす}みなので)\nIn the past, な-adjectives and nouns become だったので.\nThe plain form can also come before から, and then な-adjectives and nouns take だ ({暇|ひま}だから, {休|やす}みだから), not the な they take before ので.'
      },
      examples: [
        {
          ja: '{体|からだ}の{調|ちょう}{子|し}が{悪|わる}いので、{病|びょう}{院|いん}へ{行|い}きます。',
          meaning: {
            vi: 'Tôi không được khỏe nên sẽ đi bệnh viện.',
            en: "I'm not feeling well, so I'm going to the hospital."
          }
        },
        {
          ja: '{日|に}{本|ほん}{語|ご}がわからないので、{英|えい}{語|ご}で{話|はな}していただけませんか？',
          meaning: {
            vi: 'Tôi không hiểu tiếng Nhật nên anh/chị nói bằng tiếng Anh giúp tôi được không ạ?',
            en: "I don't understand Japanese, so could you please speak in English?"
          }
        },
        {
          ja: '{用|よう}{事|じ}があるので、お{先|さき}に{失|しつ}{礼|れい}します。',
          meaning: {
            vi: 'Tôi có việc bận nên xin phép về trước.',
            en: 'I have something to do, so please excuse me for leaving first.'
          }
        }
      ]
    },
    {
      pattern: 'V-dictionary / N の ＋ {途|と}{中|ちゅう}で',
      flashcardSentences: [
        {
          ja: '{会|かい}{社|しゃ}へ{行|い}く{途|と}{中|ちゅう}で、{事|じ}{故|こ}を{見|み}ました。',
          meaning: {
            vi: 'Trên đường đi làm, tôi đã thấy một vụ tai nạn.',
            en: 'On my way to work, I saw an accident.'
          }
        }
      ],
      clozes: [
        {
          before: 'マラソンの{途|と}{中|ちゅう}',
          answer: 'で',
          after: '{足|あし}が{痛|いた}くなりました。',
          distractors: ['を', 'が', 'へ'],
          meaning: {
            vi: 'Đang chạy marathon thì chân tôi bị đau.',
            en: 'My legs started to hurt in the middle of the marathon.'
          }
        },
        {
          before: '{会|かい}{社|しゃ}へ',
          answer: '{行|い}く',
          after: '{途|と}{中|ちゅう}で、{財|さい}{布|ふ}を{落|お}としました。',
          distractors: ['{行|い}った', '{行|い}って', '{行|い}き'],
          meaning: {
            vi: 'Trên đường đi làm tôi đã đánh rơi ví.',
            en: 'I dropped my wallet on my way to work.'
          }
        },
        {
          before: '{映|えい}{画|が}',
          answer: 'の',
          after: '{途|と}{中|ちゅう}で{寝|ね}てしまいました。',
          distractors: ['な', 'に', 'で'],
          meaning: {
            vi: 'Đang xem phim thì tôi ngủ mất.',
            en: 'I fell asleep in the middle of the movie.'
          }
        }
      ],
      title: {
        vi: 'Trên đường, giữa chừng',
        en: 'On the way, in the middle of'
      },
      explanation: {
        vi: '{途|と}{中|ちゅう}で nói có chuyện xảy ra khi đang trên đường tới một nơi, hoặc khi đang làm dở một việc.\n- Động từ: thể nguyên dạng ({来|く}る {途|と}{中|ちゅう}で), kể cả khi chuyện đã qua\n- Danh từ: thêm の ({散|さん}{歩|ぽ}の {途|と}{中|ちゅう}で)',
        en: '{途|と}{中|ちゅう}で says that something happens on the way to a place, or in the middle of doing something.\n- Verb: dictionary form ({来|く}る {途|と}{中|ちゅう}で), even when it is about the past\n- Noun: add の ({散|さん}{歩|ぽ}の {途|と}{中|ちゅう}で)'
      },
      examples: [
        {
          ja: '{会|かい}{社|しゃ}へ{来|く}る{途|と}{中|ちゅう}で{事|じ}{故|こ}があって、バスが{遅|おく}れました。',
          meaning: {
            vi: 'Trên đường tới công ty có tai nạn nên xe buýt bị trễ.',
            en: 'There was an accident on the way here to the office, so the bus was late.'
          }
        },
        {
          ja: 'マラソンの{途|と}{中|ちゅう}で{足|あし}が{痛|いた}くなりました。',
          meaning: {
            vi: 'Đang chạy marathon thì chân tôi bị đau.',
            en: 'Partway through the marathon, my legs started to hurt.'
          }
        }
      ]
    }
  ]
};
