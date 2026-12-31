import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 32 (〜ほうがいい, 〜でしょう, 〜かもしれません, 〜ましょう, 量詞+で). */
export const n4Lesson32: Lesson<Bilingual> = {
  id: 'lesson-32',
  number: 32,
  title: {
    vi: 'Bạn nên đi ngủ sớm',
    en: 'You should go to bed early'
  },
  focus: {
    vi: 'Khuyên người khác với 〜ほうがいいです, đoán với 〜でしょう và 〜かもしれません, nhận làm giúp với 〜ましょう, nói giới hạn với lượng từ + で, và nói "chuyện gì đó" với 何か + tính từ + こと.',
    en: 'Give advice with 〜ほうがいいです, make guesses with 〜でしょう and 〜かもしれません, offer to do something with 〜ましょう, state a limit with a quantity + で, and say "something (fun, interesting, ...)" with 何か + adjective + こと.'
  },
  vocab: [
    {
      word: '{運|うん}{動|どう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vận động, tập thể dục',
        en: 'to exercise'
      }
    },
    {
      word: '{成|せい}{功|こう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thành công',
        en: 'to succeed'
      }
    },
    {
      word: '{失|しっ}{敗|ぱい}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thất bại, trượt [試験に〜: kỳ thi]',
        en: 'to fail [試験に〜: an exam]'
      }
    },
    {
      word: '{合|ごう}{格|かく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đỗ [試験に〜: kỳ thi]',
        en: 'to pass [試験に〜: an exam]'
      }
    },
    {
      word: 'やみます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tạnh [雨が〜: mưa]',
        en: 'to stop [雨が〜: rain]'
      }
    },
    {
      word: '{晴|は}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'trời quang, trời nắng',
        en: 'to be sunny, to clear up (weather)'
      }
    },
    {
      word: '{曇|くも}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trời kéo mây, trở nên âm u',
        en: 'to cloud over, to become cloudy'
      }
    },
    {
      word: '{続|つづ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'kéo dài [熱が〜: sốt]',
        en: 'to continue, to last [熱が〜: a fever]'
      }
    },
    {
      word: 'ひきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mắc (cảm) [風邪を〜: bị cảm]',
        en: 'to catch (a cold) [風邪を〜: to catch a cold]'
      }
    },
    {
      word: '{冷|ひ}やします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm mát, làm lạnh',
        en: 'to cool, to chill'
      }
    },
    {
      word: '{込|こ}みます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'đông [道が〜: đường]',
        en: 'to get crowded [道が〜: a road]'
      }
    },
    {
      word: 'すきます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'vắng [道が〜: đường]',
        en: 'to become empty, to be uncrowded [道が〜: a road]'
      }
    },
    {
      word: '{出|で}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ra thi đấu, dự (tiệc) [試合に〜: trận đấu, パーティーに〜: tiệc]',
        en: 'to take part in, to attend [試合に〜: a match, パーティーに〜: a party]'
      }
    },
    {
      word: '{無|む}{理|り}をします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gắng sức quá, cố quá sức',
        en: 'to overdo it, to push yourself too hard'
      }
    },
    {
      word: '{十|じゅう}{分|ぶん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đủ, đầy đủ [〜な時間: đủ thời gian]',
        en: 'enough, sufficient [〜な時間: enough time]'
      }
    },
    {
      word: 'おかしい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'lạ, bất thường; buồn cười',
        en: 'strange, unusual; funny'
      }
    },
    {
      word: 'うるさい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'ồn ào (gây khó chịu)',
        en: 'noisy (in an annoying way)'
      }
    },
    {
      word: '{先|せん}{生|せい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bác sĩ (cách gọi khi đi khám)',
        en: 'doctor (what patients call their doctor)'
      }
    },
    {
      word: 'やけど',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'bỏng [〜をします: bị bỏng]',
        en: 'burn [〜をします: to get burned]'
      }
    },
    {
      word: 'けが',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thương tích [〜をします: bị thương]',
        en: 'injury [〜をします: to get injured]'
      }
    },
    {
      word: 'せき',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'ho [〜をします, 〜が出ます: ho]',
        en: 'cough [〜をします, 〜が出ます: to cough]'
      }
    },
    {
      word: 'インフルエンザ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'influenza - cúm',
        en: 'influenza, flu'
      }
    },
    {
      word: '{空|そら}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bầu trời',
        en: 'sky'
      }
    },
    {
      word: '{太|たい}{陽|よう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mặt trời',
        en: 'sun'
      }
    },
    {
      word: '{星|ほし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngôi sao',
        en: 'star'
      }
    },
    {
      word: '{風|かぜ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gió',
        en: 'wind'
      }
    },
    {
      word: '{東|ひがし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phía đông, hướng đông',
        en: 'east'
      }
    },
    {
      word: '{西|にし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phía tây, hướng tây',
        en: 'west'
      }
    },
    {
      word: '{南|みなみ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phía nam, hướng nam',
        en: 'south'
      }
    },
    {
      word: '{北|きた}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phía bắc, hướng bắc',
        en: 'north'
      }
    },
    {
      word: '{国|こく}{際|さい}〜',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: '~ quốc tế',
        en: 'international ~'
      }
    },
    {
      word: '{水|すい}{道|どう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nước máy',
        en: 'tap water, water supply'
      }
    },
    {
      word: 'エンジン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'engine - động cơ',
        en: 'engine'
      }
    },
    {
      word: 'チーム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'team - đội',
        en: 'team'
      }
    },
    {
      word: '{今|こん}{夜|や}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đêm nay, tối nay (hay gặp trong tin tức, dự báo thời tiết)',
        en: 'tonight (common in news and weather forecasts)'
      }
    },
    {
      word: '{夕|ゆう}{方|がた}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiều tối (lúc mặt trời sắp lặn)',
        en: 'early evening (around sunset)'
      }
    },
    {
      word: 'まえ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'trước (thời gian), cách đây',
        en: 'before, ago (time)'
      }
    },
    {
      word: '{遅|おそ}く',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'muộn (nói kèm hành động: về muộn, ngủ muộn)',
        en: 'late (used with an action: to come home late, to go to bed late)'
      }
    },
    {
      word: 'こんなに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nhiều như thế này, đến mức này (điều ở ngay trước mắt người nói)',
        en: 'this much, to this extent (something right in front of the speaker)'
      }
    },
    {
      word: 'そんなに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nhiều như thế, đến mức đó (điều liên quan đến người nghe hoặc vừa nói tới)',
        en: 'that much, to that extent (something related to the listener or just mentioned)'
      }
    },
    {
      word: 'あんなに',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nhiều như thế kia, đến mức kia (điều xa cả người nói và người nghe)',
        en: 'that much, to that extent (something far from both the speaker and the listener)'
      }
    },
    {
      word: 'ヨーロッパ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Europe - châu Âu',
        en: 'Europe'
      }
    },
    {
      word: '{元|げん}{気|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sức sống, vẻ khỏe khoắn [〜がない: trông mệt mỏi]',
        en: 'energy, liveliness [〜がない: to look tired, to be in low spirits]'
      }
    },
    {
      word: '{胃|い}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dạ dày',
        en: 'stomach'
      }
    },
    {
      word: 'ストレス',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'stress - căng thẳng',
        en: 'stress'
      }
    },
    {
      word: '{星|ほし}{占|うらな}い',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'bói theo cung hoàng đạo',
        en: 'horoscope'
      }
    },
    {
      word: '{牡|お}{牛|うし}{座|ざ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cung Kim Ngưu',
        en: 'Taurus (zodiac sign)'
      }
    },
    {
      word: '{働|はたら}きすぎ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'làm việc quá nhiều',
        en: 'overwork, working too much'
      }
    },
    {
      word: '{困|こま}ります',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'gặp khó khăn, khó xử',
        en: 'to be in trouble, to be at a loss'
      }
    },
    {
      word: '{宝|たから}くじ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vé số, xổ số',
        en: 'lottery, lottery ticket'
      }
    },
    {
      word: '{当|あ}たります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'trúng [宝くじが〜: xổ số]',
        en: 'to win [宝くじが〜: the lottery]'
      }
    },
    {
      word: '{健|けん}{康|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sức khỏe',
        en: 'health'
      }
    },
    {
      word: '{恋|れん}{愛|あい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tình yêu',
        en: 'love, romance'
      }
    },
    {
      word: '{恋|こい}{人|びと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người yêu',
        en: 'boyfriend, girlfriend'
      }
    },
    {
      word: 'ラッキーアイテム',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lucky item - vật may mắn (theo bói toán)',
        en: 'lucky item (in fortune-telling)'
      }
    },
    {
      word: '{石|いし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hòn đá, viên đá',
        en: 'stone'
      }
    }
  ],
  phrases: [
    {
      word: 'それはいけませんね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Vậy thì không ổn rồi. (thông cảm khi nghe người khác bị ốm)',
        en: "That's too bad. (showing sympathy when you hear someone is sick)"
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson32-cough',
      title: {
        vi: 'Có thể là cúm đấy',
        en: 'It might be the flu'
      },
      summary: {
        vi: 'Anh Takahashi thấy chị Hayashi không khỏe nên hỏi thăm và khuyên chị.',
        en: 'Mr. Takahashi sees that Ms. Hayashi is not well, asks how she is and gives her advice.'
      },
      speakers: [
        {
          id: 'takahashi',
          name: '高橋',
          gender: 'male'
        },
        {
          id: 'hayashi',
          name: '林',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'takahashi',
          ja: '{林|はやし}さん、{元|げん}{気|き}がないですね。{何|なに}か{心|しん}{配|ぱい}なことがあるんですか？',
          meaning: {
            vi: 'Chị Hayashi, trông chị có vẻ mệt mỏi nhỉ. Chị có chuyện gì lo lắng à?',
            en: "Ms. Hayashi, you don't look well. Is something worrying you?"
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'いいえ、ちょっと{気|き}{分|ぶん}が{悪|わる}いんです。{先|せん}{週|しゅう}からせきが{続|つづ}いています。',
          meaning: {
            vi: 'Không, tôi thấy hơi khó chịu trong người. Tôi bị ho từ tuần trước đến giờ.',
            en: "No, I just feel a little sick. I've had a cough since last week."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'それはいけませんね。{熱|ねつ}もあるんですか？',
          meaning: {
            vi: 'Vậy thì không ổn rồi. Chị bị cả sốt nữa à?',
            en: "That's too bad. Do you have a fever too?"
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'ええ、{少|すこ}しあります。',
          meaning: {
            vi: 'Vâng, tôi hơi sốt.',
            en: 'Yes, a slight one.'
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'じゃ、インフルエンザかもしれませんよ。{病|びょう}{院|いん}へ{行|い}ったほうがいいですよ。',
          meaning: {
            vi: 'Vậy có thể là cúm đấy. Chị nên đi bệnh viện.',
            en: 'Then it might be the flu. You should go to the hospital.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'でも、あしたの{会|かい}{議|ぎ}の{資|し}{料|りょう}をまだ{作|つく}っていないんです。',
          meaning: {
            vi: 'Nhưng tôi vẫn chưa làm tài liệu cho cuộc họp ngày mai.',
            en: "But I still haven't made the materials for tomorrow's meeting."
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{資|し}{料|りょう}は{私|わたし}が{作|つく}りましょう。{１|いち}{時|じ}{間|かん}でできますから。{無|む}{理|り}をしないほうがいいですよ。',
          meaning: {
            vi: 'Tài liệu để tôi làm cho. Một tiếng là xong thôi. Chị đừng gắng sức quá.',
            en: "I'll make the materials for you. It will only take me an hour. You shouldn't push yourself too hard."
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'ありがとうございます。じゃ、お{願|ねが}いします。',
          meaning: {
            vi: 'Cảm ơn anh. Vậy nhờ anh nhé.',
            en: "Thank you. I'll leave it to you, then."
          }
        },
        {
          speakerId: 'takahashi',
          ja: '{夕|ゆう}{方|がた}は{道|みち}が{込|こ}むでしょう。{早|はや}く{帰|かえ}ったほうがいいですよ。',
          meaning: {
            vi: 'Chiều tối chắc đường sẽ đông. Chị nên về sớm đi.',
            en: 'The roads will probably be crowded in the early evening. You should go home early.'
          }
        },
        {
          speakerId: 'hayashi',
          ja: 'そうですね。{帰|かえ}りに{病|びょう}{院|いん}へ{行|い}きます。',
          meaning: {
            vi: 'Vâng. Trên đường về tôi sẽ ghé bệnh viện.',
            en: "You're right. I'll go to the hospital on my way home."
          }
        },
        {
          speakerId: 'takahashi',
          ja: 'お{大|だい}{事|じ}に。',
          meaning: {
            vi: 'Chị giữ gìn sức khỏe nhé.',
            en: 'Take care of yourself.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た / V-ない ＋ ほうが いいです',
      flashcardSentences: [
        {
          ja: '{早|はや}く{寝|ね}たほうがいいですよ。',
          meaning: {
            vi: 'Anh/Chị nên đi ngủ sớm.',
            en: 'You should go to bed early.'
          }
        },
        {
          ja: 'たばこを{吸|す}わないほうがいいですよ。',
          meaning: {
            vi: 'Anh/Chị không nên hút thuốc.',
            en: "You shouldn't smoke."
          }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{日|にち}{運|うん}{動|どう}',
          answer: 'した',
          after: 'ほうがいいです。',
          distractors: ['します', 'して', 'しない'],
          meaning: {
            vi: 'Anh/Chị nên vận động mỗi ngày.',
            en: 'You should exercise every day.'
          }
        },
        {
          before: '{熱|ねつ}があるときは、お{風|ふ}{呂|ろ}に',
          answer: '{入|はい}らない',
          after: 'ほうがいいですよ。',
          distractors: ['{入|はい}った', '{入|はい}らなかった', '{入|はい}りない'],
          meaning: {
            vi: 'Khi bị sốt thì anh/chị không nên tắm bồn.',
            en: "When you have a fever, you shouldn't take a bath."
          }
        },
        {
          before: '「{風邪|かぜ}をひいたんです。」「じゃ、{早|はや}く{帰|かえ}った',
          answer: 'ほうがいいです',
          after: 'よ。」',
          distractors: ['ほうです', 'ことがいいです', 'ほうがほしいです'],
          meaning: {
            vi: 'Tôi bị cảm rồi. - Vậy anh/chị nên về sớm đi.',
            en: "I've caught a cold. - Then you should go home early."
          }
        }
      ],
      title: {
        vi: 'Nên, không nên',
        en: "Should, shouldn't"
      },
      explanation: {
        vi: 'Dùng để khuyên hoặc nhắc người nghe:\n- Nên làm: thể た + ほうが いいです. Động từ ở thể た nhưng không nói chuyện quá khứ.\n- Không nên làm: thể ない + ほうが いいです.\nMẫu này nghe khá mạnh, có ý "không làm vậy thì sẽ không tốt". Muốn gợi ý nhẹ nhàng hơn thì dùng [〜たら いいです](n4-26: Question word ＋ V-たら いいですか).',
        en: 'Used to advise or warn the listener:\n- Should do: た form + ほうが いいです. The verb is in the た form, but it does not talk about the past.\n- Should not do: ない form + ほうが いいです.\nThis pattern sounds fairly strong, like "you had better": it hints that things will not be good otherwise. For a softer suggestion, use [〜たら いいです](n4-26: Question word ＋ V-たら いいですか).'
      },
      examples: [
        {
          ja: '{毎|まい}{日|にち}{運|うん}{動|どう}したほうがいいです。',
          meaning: {
            vi: 'Anh/Chị nên vận động mỗi ngày.',
            en: 'You should exercise every day.'
          }
        },
        {
          ja: '{熱|ねつ}があるんです。',
          meaning: {
            vi: 'Tôi bị sốt.',
            en: 'I have a fever.'
          },
          dialogueGroup: 'qa-9-32',
          speaker: {
            name: 'トム',
            gender: 'male'
          }
        },
        {
          ja: 'じゃ、お{風|ふ}{呂|ろ}に{入|はい}らないほうがいいですよ。',
          meaning: {
            vi: 'Vậy thì anh không nên tắm bồn.',
            en: "Then you shouldn't take a bath."
          },
          dialogueGroup: 'qa-9-32',
          speaker: {
            name: '看護師',
            gender: 'female'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ でしょう',
      flashcardSentences: [
        {
          ja: 'あしたは{晴|は}れるでしょう。',
          meaning: {
            vi: 'Ngày mai chắc trời sẽ nắng. (khá chắc chắn, như dự báo thời tiết)',
            en: 'It will probably be sunny tomorrow. (fairly sure, like a weather forecast)'
          }
        }
      ],
      clozes: [
        {
          before: 'あしたは{雪|ゆき}が',
          answer: '{降|ふ}る',
          after: 'でしょう。',
          distractors: ['{降|ふ}ります', '{降|ふ}って', '{降|ふ}り'],
          meaning: {
            vi: 'Ngày mai chắc trời sẽ có tuyết.',
            en: 'It will probably snow tomorrow.'
          }
        },
        {
          before: 'タワポンさんは{合|ごう}{格|かく}する',
          answer: 'でしょうか',
          after: '？',
          distractors: ['ましょうか', 'ですか', 'でしょうですか'],
          meaning: {
            vi: 'Liệu anh Thawaphon có đỗ không nhỉ?',
            en: 'Do you think Thawaphon will pass?'
          }
        },
        {
          before: 'あしたはいい{天|てん}{気|き}',
          answer: 'でしょう',
          after: '。',
          distractors: ['だでしょう', 'なでしょう', 'ましょう'],
          meaning: {
            vi: 'Ngày mai chắc trời sẽ đẹp.',
            en: 'The weather will probably be nice tomorrow.'
          }
        }
      ],
      title: {
        vi: 'Phỏng đoán: chắc là ~',
        en: 'Guessing: probably ~'
      },
      explanation: {
        vi: 'Bạn đã học [でしょう](n5-21: Plain form ＋ でしょう): lên giọng để hỏi xác nhận, xuống giọng để đoán. Bài này nói kỹ hơn cách thứ hai: người nói đoán rằng việc gì đó chắc là đúng hoặc chắc sẽ xảy ra, nhưng không khẳng định hẳn. Dự báo thời tiết hay dùng mẫu này. Không dùng でしょう cho việc do chính mình quyết định. Đoán về việc của chính mình thì dùng [と {思|おも}います](n5-21: Plain form ＋ と{思|おも}います). Ví dụ: {今|こん}{晩|ばん}は {家|うち}に いると {思|おも}います (chắc tối nay tôi ở nhà).\n- Động từ, tính từ い: thể thường ({降|ふ}るでしょう, {寒|さむ}いでしょう).\n- Tính từ な, danh từ: thể thường, bỏ だ ({暇|ひま}でしょう, {雨|あめ}でしょう).\nThường đi với たぶん (có lẽ) hoặc きっと (chắc chắn là).',
        en: "You have learned [でしょう](n5-21: Plain form ＋ でしょう): with a rising tone it asks for confirmation, and with a falling tone it makes a guess. Here we look at the second use more closely: the speaker thinks something is probably true or will probably happen, but does not state it as a fact. Weather forecasts often use this pattern. Do not use でしょう for something you decide yourself. For a guess about your own actions, use [と {思|おも}います](n5-21: Plain form ＋ と{思|おも}います). For example: {今|こん}{晩|ばん}は {家|うち}に いると {思|おも}います (I think I'll be at home tonight).\n- Verbs, い-adjectives: plain form ({降|ふ}るでしょう, {寒|さむ}いでしょう).\n- な-adjectives, nouns: plain form without だ ({暇|ひま}でしょう, {雨|あめ}でしょう).\nIt often goes with たぶん (probably) or きっと (surely)."
      },
      examples: [
        {
          ja: 'あしたは{雪|ゆき}が{降|ふ}るでしょう。',
          meaning: {
            vi: 'Ngày mai chắc trời sẽ có tuyết.',
            en: 'It will probably snow tomorrow.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'でしょうか hỏi ý người nghe về điều mà có thể họ cũng không biết chắc, nên nghe nhẹ hơn ですか. Trả lời: ええ、〜でしょう hoặc いいえ、〜ないでしょう.',
          en: 'でしょうか asks what the listener thinks about something they may not know for sure either, so it sounds softer than ですか. To answer: ええ、〜でしょう or いいえ、〜ないでしょう.'
        },
        examples: [
          {
            ja: 'タワポンさんは{合|ごう}{格|かく}するでしょうか？',
            meaning: {
              vi: 'Liệu anh Thawaphon có đỗ không nhỉ?',
              en: 'Do you think Thawaphon will pass?'
            },
            dialogueGroup: 'qa-32-2-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、きっと{合|ごう}{格|かく}するでしょう。',
            meaning: {
              vi: 'Có chứ, chắc chắn anh ấy sẽ đỗ.',
              en: "Yes, I'm sure he'll pass."
            },
            dialogueGroup: 'qa-32-2-1',
            speaker: {
              name: '小川',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Plain form ＋ かもしれません',
      flashcardSentences: [
        {
          ja: '{午|ご}{後|ご}は{雨|あめ}が{降|ふ}るかもしれません。',
          meaning: {
            vi: 'Buổi chiều có thể trời sẽ mưa. (chỉ là có khả năng, không chắc)',
            en: 'It might rain in the afternoon. (just a possibility, not certain)'
          }
        }
      ],
      clozes: [
        {
          before: '{約|やく}{束|そく}の{時|じ}{間|かん}に',
          answer: '{間|ま}に{合|あ}わない',
          after: 'かもしれません。',
          distractors: [
            '{間|ま}に{合|あ}いません',
            '{間|ま}に{合|あ}わなくて',
            '{間|ま}に{合|あ}いない'
          ],
          meaning: {
            vi: 'Có thể tôi sẽ không kịp giờ hẹn.',
            en: 'I might not make it in time for my appointment.'
          }
        },
        {
          before: 'エンジンの{音|おと}がおかしいですね。{故|こ}{障|しょう}',
          answer: 'かもしれません',
          after: '。',
          distractors: ['だかもしれません', 'なかもしれません', 'のかもしれません'],
          meaning: {
            vi: 'Tiếng động cơ lạ nhỉ. Có thể bị hỏng rồi.',
            en: "The engine sounds strange, doesn't it? It might be broken."
          }
        },
        {
          before: 'あしたは',
          answer: '{寒|さむ}い',
          after: 'かもしれません。',
          distractors: ['{寒|さむ}いだ', '{寒|さむ}く', '{寒|さむ}いです'],
          meaning: {
            vi: 'Ngày mai trời có thể sẽ lạnh.',
            en: 'It might be cold tomorrow.'
          }
        }
      ],
      title: {
        vi: 'Có thể, biết đâu',
        en: 'Maybe, might'
      },
      explanation: {
        vi: 'Nghĩa là "có thể", "biết đâu": người nói thấy có khả năng, dù chỉ một chút, nên kém chắc chắn hơn [でしょう](n4-32: Plain form ＋ でしょう). Cách ghép giống でしょう:\n- Động từ, tính từ い: thể thường ({降|ふ}るかもしれません, {寒|さむ}いかもしれません).\n- Tính từ な, danh từ: thể thường, bỏ だ ({暇|ひま}かもしれません, {雨|あめ}かもしれません).',
        en: 'Means "might" or "maybe": the speaker sees a chance, even a small one, so it is less certain than [でしょう](n4-32: Plain form ＋ でしょう). It is attached the same way as でしょう:\n- Verbs, い-adjectives: plain form ({降|ふ}るかもしれません, {寒|さむ}いかもしれません).\n- な-adjectives, nouns: plain form without だ ({暇|ひま}かもしれません, {雨|あめ}かもしれません).'
      },
      examples: [
        {
          ja: '{約|やく}{束|そく}の{時|じ}{間|かん}に{間|ま}に{合|あ}わないかもしれません。',
          meaning: {
            vi: 'Có thể tôi sẽ không kịp giờ hẹn.',
            en: 'I might not make it in time for my appointment.'
          }
        },
        {
          ja: 'エンジンの{音|おと}がおかしいんですが……。',
          meaning: {
            vi: 'Tiếng động cơ cứ lạ lạ thế nào ấy...',
            en: 'The engine sounds a little strange...'
          },
          dialogueGroup: 'qa-7-32',
          speaker: {
            name: '客',
            gender: 'female'
          }
        },
        {
          ja: 'そうですね。{故|こ}{障|しょう}かもしれません。',
          meaning: {
            vi: 'Vâng, lạ thật. Có thể bị hỏng rồi.',
            en: 'Yes, it does. It might be broken.'
          },
          dialogueGroup: 'qa-7-32',
          speaker: {
            name: '店員',
            gender: 'male'
          }
        }
      ]
    },
    {
      pattern: 'V-ましょう',
      flashcardSentences: [
        {
          ja: 'じゃ、{私|わたし}が{調|しら}べましょう。',
          meaning: {
            vi: 'Vậy để tôi tra cho. (nhận làm giúp, không hỏi ý)',
            en: "Then I'll look it up for you. (offering to do it, without asking first)"
          }
        }
      ],
      clozes: [
        {
          before: '「エンジンの{音|おと}がおかしいんですが……。」「ちょっと{調|しら}べ',
          answer: 'ましょう',
          after: '。」',
          distractors: ['ませんか', 'ますか', 'ました'],
          meaning: {
            vi: 'Tiếng động cơ cứ lạ lạ thế nào ấy... - Để tôi kiểm tra một chút. (nhận làm giúp)',
            en: 'The engine sounds a little strange... - Let me take a quick look. (offering to do it)'
          }
        },
        {
          before: '{重|おも}いですね。{私|わたし}が',
          answer: '{持|も}ちましょう',
          after: '。',
          distractors: ['{持|も}つましょう', '{持|も}ってましょう', '{持|も}ちませんか'],
          meaning: {
            vi: 'Nặng nhỉ. Để tôi xách cho. (nhận làm giúp)',
            en: "That's heavy, isn't it? I'll carry it for you. (offering to do it)"
          }
        },
        {
          before: 'じゃ、{私|わたし}',
          answer: 'が',
          after: '{先|せん}{生|せい}に{連|れん}{絡|らく}しましょう。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Vậy để tôi liên lạc với thầy giáo. (nhận làm giúp)',
            en: "Then I'll contact the teacher. (offering to do it)"
          }
        }
      ],
      title: {
        vi: 'Để tôi làm cho',
        en: "I'll do it for you"
      },
      explanation: {
        vi: 'Dùng khi tự nhận làm một việc giúp người nghe, giống "để tôi ... cho". Bạn đã học [V-ましょう](n5-6: V ましょう) để rủ hoặc nhận lời cùng làm, còn ở đây chỉ một mình người nói làm. Muốn nói rõ người làm là mình thì thêm {私|わたし}が.\nLưu ý: khác với [V-ましょうか](n5-14: V-ましょうか), mẫu này không hỏi ý người nghe nên nghe dứt khoát hơn.',
        en: 'Use this to offer to do something for the listener: "I\'ll ... for you". You have learned [V-ましょう](n5-6: V ましょう) for suggesting doing something together or accepting such a suggestion, but here only the speaker does it. To make it clear that you are the one doing it, add {私|わたし}が.\nNote: unlike [V-ましょうか](n5-14: V-ましょうか), this pattern does not ask what the listener wants, so it sounds more decided.'
      },
      examples: [
        {
          ja: '{切|きっ}{符|ぷ}の{予|よ}{約|やく}がまだなんです。',
          meaning: {
            vi: 'Tôi vẫn chưa đặt vé.',
            en: "I haven't reserved the tickets yet."
          },
          dialogueGroup: 'qa-32-4-1',
          speaker: {
            name: '佐藤',
            gender: 'female'
          }
        },
        {
          ja: 'じゃ、{私|わたし}が{予|よ}{約|やく}しましょう。',
          meaning: {
            vi: 'Vậy để tôi đặt cho.',
            en: "Then I'll reserve them for you."
          },
          dialogueGroup: 'qa-32-4-1',
          speaker: {
            name: '鈴木',
            gender: 'male'
          }
        }
      ]
    },
    {
      pattern: 'Quantifier ＋ で',
      flashcardSentences: [
        {
          ja: 'この{仕|し}{事|ごと}は{１|いち}{時|じ}{間|かん}で{終|お}わります。',
          meaning: {
            vi: 'Công việc này một tiếng là xong.',
            en: 'This work will be done in an hour.'
          }
        }
      ],
      clozes: [
        {
          before: '{駅|えき}まで',
          answer: '{何|なん}{分|ぷん}で',
          after: '{行|い}けますか？',
          distractors: ['{何|なん}{分|ぷん}に', '{何|なん}{分|ぷん}を', '{何|なん}{分|ぷん}が'],
          meaning: {
            vi: 'Mất mấy phút thì đến được ga?',
            en: 'How many minutes will it take us to get to the station?'
          }
        },
        {
          before: 'この{仕|し}{事|ごと}は',
          answer: '{１|いち}{時|じ}{間|かん}で',
          after: '{終|お}わります。',
          distractors: [
            '{１|いち}{時|じ}{間|かん}に',
            '{１|いち}{時|じ}で',
            '{１|いち}{時|じ}{間|かん}を'
          ],
          meaning: {
            vi: 'Công việc này một tiếng là xong.',
            en: 'This work will be done in an hour.'
          }
        },
        {
          before: 'この{店|みせ}では{５００|ごひゃく}{円|えん}',
          answer: 'で',
          after: '{昼|ひる}ごはんが{食|た}べられます。',
          distractors: ['に', 'を', 'と'],
          meaning: {
            vi: 'Ở quán này, 500 yên là ăn được bữa trưa.',
            en: 'At this restaurant, you can have lunch for 500 yen.'
          }
        }
      ],
      title: {
        vi: 'Bấy nhiêu là đủ',
        en: 'That much is enough'
      },
      explanation: {
        vi: 'Lượng từ + で cho biết chỉ cần bấy nhiêu thời gian, tiền hay người là đủ để làm việc phía sau: "một tiếng là xong", "500 yên là mua được". Khác với giờ + に: {１|いち}{時|じ}{間|かん}で là trong vòng một tiếng, còn {１|いち}{時|じ}に là lúc 1 giờ.',
        en: 'Quantity + で says that this much time, money or this many people is enough to do what follows: "done in an hour", "you can buy it for 500 yen". It is different from time + に: {１|いち}{時|じ}{間|かん}で means within an hour, while {１|いち}{時|じ}に means at one o\'clock.'
      },
      examples: [
        {
          ja: 'この{仕|し}{事|ごと}は{１|いち}{時|じ}{間|かん}で{終|お}わります。',
          meaning: {
            vi: 'Công việc này một tiếng là xong.',
            en: 'This work will be done in an hour.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{駅|えき}まで{３０分|さんじゅっぷん}で{行|い}けますか？',
            meaning: {
              vi: '30 phút có đến được ga không?',
              en: 'Can we get to the station in 30 minutes?'
            },
            dialogueGroup: 'qa-32-5-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、{２０分|にじゅっぷん}で{行|い}けますよ。',
            meaning: {
              vi: 'Được chứ, 20 phút là đến được.',
              en: 'Yes, you can get there in 20 minutes.'
            },
            dialogueGroup: 'qa-32-5-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: '{何|なに}か ＋ Adj ＋ こと',
      flashcardSentences: [
        {
          ja: '{何|なに}か{楽|たの}しいことがありましたか？',
          meaning: {
            vi: 'Có chuyện gì vui không?',
            en: 'Did anything fun happen?'
          }
        }
      ],
      clozes: [
        {
          before: '{何|なに}か{心|しん}{配|ぱい}',
          answer: 'な',
          after: 'ことがあるんですか？',
          distractors: ['の', 'だ', 'に'],
          meaning: {
            vi: 'Anh/Chị có chuyện gì lo lắng à?',
            en: 'Is something worrying you?'
          }
        },
        {
          before: '{何|なに}か',
          answer: 'おもしろい',
          after: 'ことがありましたか？',
          distractors: ['おもしろいな', 'おもしろくて', 'おもしろいの'],
          meaning: {
            vi: 'Có chuyện gì thú vị không?',
            en: 'Did anything interesting happen?'
          }
        },
        {
          before: '',
          answer: '{何|なに}か',
          after: '{冷|つめ}たいものが{飲|の}みたいです。',
          distractors: ['{何|なに}が', '{何|なに}も', '{何|なん}で'],
          meaning: {
            vi: 'Tôi muốn uống thứ gì đó lạnh.',
            en: 'I want to drink something cold.'
          }
        }
      ],
      title: {
        vi: 'Chuyện gì đó ~',
        en: 'Something ~'
      },
      explanation: {
        vi: 'Dùng khi chưa biết rõ đó là gì, ở đâu, là ai, nhưng muốn nói nó như thế nào. Tính từ đứng sau [{何|なに}か](n5-13: どこか / {何|なに}か) và phải có danh từ đi kèm:\n- {何|なに}か 〜こと: chuyện gì đó ...\n- {何|なに}か 〜もの: thứ gì đó ...\n- どこか 〜ところ: chỗ nào đó ...\n- だれか 〜{人|ひと}: ai đó ...\n- いつか 〜とき: lúc nào đó ...\nLưu ý: tính từ な giữ な ({何|なに}か {心|しん}{配|ぱい}な こと), không nói {心|しん}{配|ぱい}な {何|なに}か.',
        en: "Use this when you don't know exactly what, where or who something is, but want to say what it is like. The adjective goes after [{何|なに}か](n5-13: どこか / {何|なに}か), and a noun must follow it:\n- {何|なに}か 〜こと: something ... (a matter, an event)\n- {何|なに}か 〜もの: something ... (an object)\n- どこか 〜ところ: somewhere ...\n- だれか 〜{人|ひと}: someone ...\n- いつか 〜とき: sometime ...\nNote: な-adjectives keep な ({何|なに}か {心|しん}{配|ぱい}な こと). Do not say {心|しん}{配|ぱい}な {何|なに}か."
      },
      examples: [
        {
          ja: '{何|なに}か{冷|つめ}たいものが{飲|の}みたいです。',
          meaning: {
            vi: 'Tôi muốn uống thứ gì đó lạnh.',
            en: 'I want to drink something cold.'
          }
        },
        {
          ja: '{週|しゅう}{末|まつ}、どこか{静|しず}かなところへ{行|い}きたいです。',
          meaning: {
            vi: 'Cuối tuần tôi muốn đi chỗ nào đó yên tĩnh.',
            en: 'I want to go somewhere quiet on the weekend.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{何|なに}か{心|しん}{配|ぱい}なことがあるんですか？',
            meaning: {
              vi: 'Chị có chuyện gì lo lắng à?',
              en: 'Is something worrying you?'
            },
            dialogueGroup: 'qa-32-6-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、{母|はは}が{病|びょう}{気|き}なんです。',
            meaning: {
              vi: 'Vâng, mẹ tôi đang bị ốm.',
              en: 'Yes, my mother is sick.'
            },
            dialogueGroup: 'qa-32-6-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          }
        ]
      }
    }
  ]
};
