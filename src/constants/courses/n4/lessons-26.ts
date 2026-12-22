import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 26 (〜んです, 〜ていただけませんか, 〜たら いいですか). */
export const n4Lesson26: Lesson = {
  id: 'lesson-26',
  number: 26,
  title: {
    en: 'Why are you late?',
    vi: 'Sao bạn đến muộn thế?'
  },
  focus: {
    en: 'Explain reasons with 〜んです, make polite requests with 〜ていただけませんか, and ask for advice with 〜たら いいですか.',
    vi: 'Giải thích lý do với 〜んです, nhờ vả lịch sự với 〜ていただけませんか, và hỏi lời khuyên với 〜たら いいですか.'
  },
  vocab: [
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to examine, to see (a doctor)', vi: 'khám, khám bệnh' }
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to look for, to search', vi: 'tìm, tìm kiếm' }
    },
    {
      word: '{遅|おく}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to be late [時間に～: for time]', vi: 'chậm, muộn [時間に～: về giờ]' }
    },
    {
      word: '{間|ま}に{合|あ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to be in time [時間に～: for time]', vi: 'kịp [時間に～: về giờ]' }
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: { en: 'to do', vi: 'làm' }
    },
    {
      word: '{拾|ひろ}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to pick up', vi: 'nhặt, lượm' }
    },
    {
      word: '{連|れん}{絡|らく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to contact, to get in touch', vi: 'liên lạc' }
    },
    {
      word: '{気|き}{分|ぶん}がいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'to feel fine, to feel well', vi: 'cảm thấy khỏe, thoải mái' }
    },
    {
      word: '{気|き}{分|ぶん}が{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'to feel unwell', vi: 'cảm thấy mệt, không khỏe' }
    },
    {
      word: '{運|うん}{動|どう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { en: 'sports day, athletic meet', vi: 'hội thi thể thao' }
    },
    {
      word: '{盆|ぼん}{踊|おど}り',
      partOfSpeech: 'noun',
      meaning: { en: 'Bon dance (festival dance)', vi: 'múa Bon' }
    },
    {
      word: 'フリーマーケット',
      partOfSpeech: 'noun',
      meaning: { en: 'flea market', vi: 'flea market - chợ đồ cũ, chợ trời' }
    },
    {
      word: '{場|ば}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { en: 'place, location', vi: 'địa điểm, nơi' }
    },
    {
      word: 'ボランティア',
      partOfSpeech: 'noun',
      meaning: { en: 'volunteer', vi: 'volunteer - tình nguyện viên' }
    },
    {
      word: '{財|さい}{布|ふ}',
      partOfSpeech: 'noun',
      meaning: { en: 'wallet, purse', vi: 'ví' }
    },
    {
      word: 'ごみ',
      partOfSpeech: 'noun',
      meaning: { en: 'trash, garbage', vi: 'rác' }
    },
    {
      word: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}',
      partOfSpeech: 'noun',
      meaning: { en: 'National Diet Building', vi: 'tòa nhà quốc hội' }
    },
    {
      word: '{平|へい}{日|じつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'weekday', vi: 'ngày thường' }
    },
    {
      word: '～{弁|べん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'dialect of ~, ~ language', vi: 'phương ngữ ~, tiếng ~' }
    },
    {
      word: '{今|こん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: { en: 'next time, this time', vi: 'lần tới, lần này' }
    },
    {
      word: 'ずいぶん',
      partOfSpeech: 'adverb',
      meaning: { en: 'quite, considerably', vi: 'khá, tương đối' }
    },
    {
      word: '{直|ちょく}{接|せつ}',
      partOfSpeech: 'adverb',
      meaning: { en: 'directly', vi: 'trực tiếp' }
    },
    {
      word: 'いつでも',
      partOfSpeech: 'adverb',
      meaning: { en: 'anytime, always', vi: 'lúc nào cũng' }
    },
    {
      word: 'どこでも',
      partOfSpeech: 'adverb',
      meaning: { en: 'anywhere', vi: 'ở đâu cũng' }
    },
    {
      word: 'だれでも',
      partOfSpeech: 'pronoun',
      meaning: { en: 'anyone', vi: 'ai cũng' }
    },
    {
      word: '{何|なん}でも',
      partOfSpeech: 'pronoun',
      meaning: { en: 'anything', vi: 'cái gì cũng' }
    },
    {
      word: 'こんな～',
      partOfSpeech: 'determiner',
      meaning: { en: 'like this ~', vi: '~ như thế này' }
    },
    {
      word: 'そんな～',
      partOfSpeech: 'determiner',
      meaning: { en: 'like that ~ (near the listener)', vi: '~ như thế đó (gần người nghe)' }
    },
    {
      word: 'あんな～',
      partOfSpeech: 'determiner',
      meaning: {
        en: 'like that ~ (far from both speaker and listener)',
        vi: '~ như thế kia (xa cả người nói và người nghe)'
      }
    },
    {
      word: '{片|かた}づけます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to be put in order, to tidy up [荷物が～: belongings]',
        vi: 'dọn dẹp gọn gàng [荷物が～: đồ đạc]'
      }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to put out, to take out [ごみを～: trash]', vi: 'đổ, để [ごみを～: rác]' }
    },
    {
      word: '{燃|も}えるごみ',
      partOfSpeech: 'noun',
      meaning: { en: 'burnable trash', vi: 'rác cháy được' }
    },
    {
      word: '{置|お}き{場|ば}',
      partOfSpeech: 'noun',
      meaning: { en: 'place to put things', vi: 'nơi để đồ' }
    },
    {
      word: '{横|よこ}',
      partOfSpeech: 'noun',
      meaning: { en: 'side, beside', vi: 'bên cạnh' }
    },
    {
      word: '{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: { en: 'bottle', vi: 'cái chai, chai lọ' }
    },
    {
      word: '{缶|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'can', vi: 'lon (nước, đồ hộp)' }
    },
    {
      word: 'ガス',
      partOfSpeech: 'noun',
      meaning: { en: 'gas', vi: 'khí ga' }
    },
    {
      word: '～{会|がい}{社|しゃ}',
      partOfSpeech: 'suffix',
      meaning: { en: '~ company', vi: 'công ty ~' }
    },
    {
      word: '{宇|う}{宙|ちゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'universe, space', vi: 'vũ trụ' }
    },
    {
      word: '～{様|さま}',
      partOfSpeech: 'suffix',
      meaning: { en: 'Mr./Mrs./Ms. ~ (honorific)', vi: 'ông/bà/ngài ~ (kính ngữ)' }
    },
    {
      word: '{宇|う}{宙|ちゅう}{船|せん}',
      partOfSpeech: 'noun',
      meaning: { en: 'spaceship', vi: 'tàu vũ trụ' }
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaning: { en: 'scary, frightening', vi: 'sợ, đáng sợ' }
    },
    {
      word: '{宇|う}{宙|ちゅう}ステーション',
      partOfSpeech: 'noun',
      meaning: { en: 'space station', vi: 'trạm vũ trụ' }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { en: 'to differ, to be different', vi: 'khác, không đúng' }
    },
    {
      word: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}',
      partOfSpeech: 'noun',
      meaning: { en: 'astronaut', vi: 'nhà du hành vũ trụ' }
    }
  ],
  phrases: [
    {
      word: 'どう したんですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What is the matter?', vi: 'Có chuyện gì vậy?' }
    },
    {
      word: 'どう したら いいですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'What should I do?', vi: 'Tôi nên làm gì?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson26-trash',
      title: { en: 'Where to put out the trash', vi: 'Đổ rác ở đâu' },
      speakers: [
        { id: 'manager', name: '管理人', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'manager',
          ja: 'ミラーさん、{引|ひ}っ{越|こ}しの {荷|に}{物|もつ}は もう {片|かた}づきましたか。',
          meaning: {
            en: 'Mr. Miller, have you finished tidying your moving belongings?',
            vi: 'Anh Miller, đồ chuyển nhà dọn xong chưa?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、だいたい {終|お}わりました。あのう、ごみを {出|だ}したいんですが、どこに {出|だ}せば いいですか。',
          meaning: {
            en: 'Yes, mostly done. Um, I want to put out the trash - where should I put it?',
            vi: 'Vâng, phần lớn xong rồi. À, tôi muốn đổ rác. Tôi phải để rác ở đâu ạ?'
          }
        },
        {
          speakerId: 'manager',
          ja: '{燃|も}えるごみは {月|げつ}{曜|よう}{日|び}と {木|もく}{曜|よう}{日|び}の {朝|あさ}です。{置|お}き{場|ば}は {駐|ちゅう}{車|しゃ}{場|じょう}の {横|よこ}です。',
          meaning: {
            en: 'Burnable trash goes out Monday and Thursday mornings. The spot is beside the parking lot.',
            vi: 'Rác cháy được thì sáng thứ hai và thứ năm. Chỗ để ở bên cạnh bãi đỗ xe.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{瓶|びん}と {缶|かん}は {何|なん}{曜|よう}{日|び}ですか。',
          meaning: { en: 'What day are bottles and cans?', vi: 'Vỏ chai và lon thì thứ mấy ạ?' }
        },
        {
          speakerId: 'manager',
          ja: '{土|ど}{曜|よう}{日|び}です。',
          meaning: { en: 'Saturday.', vi: 'Thứ bảy.' }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。それから お{湯|ゆ}が {出|で}ないんですが……。',
          meaning: {
            en: 'I understand. Also, hot water is not coming out...',
            vi: 'Tôi hiểu rồi. Thêm nữa là nước nóng không chảy ra...'
          }
        },
        {
          speakerId: 'manager',
          ja: 'ガス{会|がい}{社|しゃ}に {連|れん}{絡|らく}すれば、すぐ {来|き}ますよ。',
          meaning: {
            en: 'If you contact the gas company, they will come right away.',
            vi: 'Liên lạc công ty ga thì họ đến ngay.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません、{電|でん}{話|わ}{番|ばん}{号|ごう}を {教|おし}えて いただけませんか。',
          meaning: {
            en: 'Excuse me, could you tell me the phone number?',
            vi: 'Xin lỗi, cho tôi xin số điện thoại được không?'
          }
        },
        {
          speakerId: 'manager',
          ja: 'ええ、いいですよ。',
          meaning: { en: 'Sure, no problem.', vi: 'Ừ, được rồi.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      flashcardSentences: [
        {
          ja: 'どうしたんですか。',
          meaning: {
            en: "What's wrong? (asking about the situation, with concern)",
            vi: 'Bạn sao vậy? (hỏi tình huống, giọng quan tâm)'
          }
        },
        {
          ja: 'かぜを {引|ひ}いたんです。',
          meaning: {
            en: 'I\'ve caught a cold. (explaining, answer to "What\'s wrong?")',
            vi: 'Tôi bị cảm. (giải thích lý do, trả lời câu "Bạn sao vậy?")'
          }
        },
        {
          ja: 'すてきな {時|と}{計|けい}ですね。どこで {買|か}ったんですか。',
          meaning: {
            en: 'Nice watch. Where did you buy it? (you saw it and want to know more)',
            vi: 'Đồng hồ đẹp quá. Bạn mua ở đâu thế? (thấy món đồ, muốn biết thêm)'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は {暇|ひま}なんです。',
          meaning: {
            en: "I'm free on Sunday, you see. (explaining)",
            vi: 'Chủ nhật tôi rảnh mà. (giải thích)'
          }
        }
      ],
      clozes: [
        {
          before: '{明日|あした}から {旅|りょ}{行|こう}に {行|い}く',
          answer: 'んです',
          after: '。',
          distractors: ['なんです', 'んですか', 'ます'],
          meaning: {
            en: "I'm going on a trip from tomorrow, you see. (explaining)",
            vi: 'Từ mai tôi đi du lịch đấy. (giải thích)'
          }
        },
        {
          before: '{今日|きょう}は {休|やす}み',
          answer: 'なん',
          after: 'です。',
          distractors: ['ん', 'だん', 'の'],
          meaning: {
            en: 'Today is a day off, you see. (explaining)',
            vi: 'Hôm nay là ngày nghỉ mà. (giải thích)'
          }
        },
        {
          before: '「どうして {遅|おく}れたんですか。」「バスが ',
          answer: '{来|こ}なかった',
          after: 'んです。」',
          distractors: ['{来|こ}ない', '{来|こ}なかったです', '{来|き}ませんでした'],
          meaning: {
            en: "Why were you late? - The bus didn't come.",
            vi: 'Sao bạn đến muộn vậy? - Vì xe buýt không đến.'
          }
        }
      ],
      highlights: ['ん', 'です'],
      title: { en: 'Explanatory form (〜んです)', vi: 'Thể giải thích (〜んです)' },
      explanation: {
        en: 'Plain form + んです explains a reason or background. In speech use んです; in writing use のです. Do not use it for simple facts without context (× {私|わたし}は ミラーなんです).\n- Verbs: plain form ({行|い}くんです, {行|い}ったんです).\n- い-adjectives: unchanged ({痛|いた}いんです).\n- な-adjectives: keep な ({暇|ひま}なんです).\n- Nouns: add な ({休|やす}みなんです).',
        vi: 'Thể thường + んです giải thích lý do hoặc bối cảnh. Khi nói dùng んです, khi viết dùng のです. Không dùng cho sự thật đơn thuần (× {私|わたし}は ミラーなんです).\n- Động từ: thể thường ({行|い}くんです, {行|い}ったんです).\n- Tính từ い: giữ nguyên ({痛|いた}いんです).\n- Tính từ な: giữ な ({暇|ひま}なんです).\n- Danh từ: thêm な ({休|やす}みなんです).'
      },

      examples: [
        {
          ja: '{明日|あした}から {旅|りょ}{行|こう}に {行|い}くんです。',
          meaning: {
            en: 'From tomorrow I am going on a trip. (explaining my plans)',
            vi: 'Từ ngày mai tôi đi du lịch. (giải thích kế hoạch)'
          }
        },
        {
          ja: 'ちょっと {気|き}{分|ぶん}が {悪|わる}いんです。',
          meaning: { en: 'I feel a bit unwell.', vi: 'Tôi hơi mệt.' }
        },
        {
          ja: 'カラオケは {好|す}きじゃ ないんです。',
          meaning: {
            en: 'It is because I do not like karaoke.',
            vi: 'Vì tôi không thích karaoke.'
          }
        },
        {
          ja: '{今日|きょう}は {休|やす}みなんです。',
          meaning: { en: 'I have the day off today, you see.', vi: 'Hôm nay tôi được nghỉ mà.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask with 〜んですか when you want the listener to explain something you have just seen or heard: to check it ({雨|あめ}が {降|ふ}って いるんですか), to ask for more (どこで {買|か}ったんですか), to ask why (どうして {遅|おく}れたんですか), or to ask what is wrong (どう したんですか). Using it when there is no need can sound pushy. Answer with 〜んです to give the reason.',
          vi: 'Hỏi bằng 〜んですか khi muốn người nghe giải thích điều mình vừa thấy hay nghe: hỏi cho chắc ({雨|あめ}が {降|ふ}って いるんですか), hỏi thêm (どこで {買|か}ったんですか), hỏi lý do (どうして {遅|おく}れたんですか), hay hỏi chuyện gì xảy ra (どう したんですか). Dùng khi không cần thiết dễ làm người nghe khó chịu. Trả lời bằng 〜んです để nêu lý do.'
        },

        examples: [
          {
            ja: 'どうして {遅|おく}れたんですか。',
            meaning: { en: 'Why are you late?', vi: 'Sao anh/chị đến muộn?' },

            dialogueGroup: 'qa-26-1-1'
          },
          {
            ja: 'バスが {来|こ}なかったんです。',
            meaning: { en: 'Because the bus did not come.', vi: 'Vì xe buýt không đến.' },

            dialogueGroup: 'qa-26-1-1'
          },
          {
            ja: 'すてきな {靴|くつ}ですね。どこで {買|か}ったんですか。',
            meaning: {
              en: 'Nice shoes. Where did you buy them?',
              vi: 'Đôi giày đẹp quá. Anh/chị mua ở đâu thế?'
            },

            dialogueGroup: 'qa-26-1-2'
          },
          {
            ja: '……{駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました。',
            meaning: {
              en: '...At the shop in front of the station.',
              vi: '...Tôi mua ở cửa hàng trước nhà ga.'
            },

            dialogueGroup: 'qa-26-1-2'
          }
        ]
      }
    },
    {
      pattern: 'Plain form ＋ んですが',
      flashcardSentences: [
        {
          ja: '{道|みち}に {迷|まよ}ったんですが、{駅|えき}は どこですか。',
          meaning: {
            en: "I'm lost. Where is the station? (explain your situation before asking)",
            vi: 'Tôi bị lạc đường, nhà ga ở đâu vậy? (trình bày hoàn cảnh trước khi hỏi)'
          }
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}が {出|で}ない',
          answer: 'んですが',
          after: '……。',
          distractors: ['んですから', 'ですが', 'んですか'],
          meaning: {
            en: "The hot water isn't coming out... (leading into a request)",
            vi: 'Nước nóng không chảy ra ạ... (mở đầu để nhờ giúp)'
          }
        },
        {
          before: '{頭|あたま}が ',
          answer: '{痛|いた}い',
          after: 'んですが、{帰|かえ}っても いいですか。',
          distractors: ['{痛|いた}いな', '{痛|いた}かった', '{痛|いた}くて'],
          meaning: {
            en: 'I have a headache. May I go home?',
            vi: 'Tôi bị đau đầu, tôi về được không ạ?'
          }
        },
        {
          before: '{来|らい}{週|しゅう} {友|とも}{達|だち}と スキーに {行|い}く',
          answer: 'んですが',
          after: '、ミラーさんも いっしょに {行|い}きませんか。',
          distractors: ['んですから', 'んですか', 'ですが'],
          meaning: {
            en: "I'm going skiing with friends next week. Would you like to come too, Mr. Miller?",
            vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller có muốn đi cùng không?'
          }
        }
      ],
      highlights: ['ん', 'です', 'が'],
      title: { en: 'Softening before a request (〜んですが)', vi: 'Mở đầu nhẹ nhàng (〜んですが)' },
      explanation: {
        en: '〜んですが introduces what you want to say before a request, invitation, or permission question. When the rest is obvious, it may be left unfinished.',
        vi: '〜んですが mở đầu trước lời nhờ, mời, hoặc xin phép. Khi phía sau đã rõ, có thể bỏ lửng.'
      },
      examples: [
        {
          ja: 'お{湯|ゆ}が {出|で}ないんですが……。',
          meaning: { en: 'The hot water is not coming out...', vi: 'Nước nóng không chảy ra...' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{頭|あたま}が {痛|いた}いんですが、{帰|かえ}っても いいですか。',
            meaning: {
              en: 'I have a headache - may I go home?',
              vi: 'Tôi đau đầu quá, tôi về trước có được không?'
            },

            dialogueGroup: 'qa-26-2-1'
          },
          {
            ja: 'ええ、いいですよ。お{大|だい}{事|じ}に。',
            meaning: { en: 'Sure. Take care.', vi: 'Vâng, được chứ. Giữ gìn sức khỏe nhé.' },

            dialogueGroup: 'qa-26-2-1'
          },
          {
            ja: '{来|らい}{週|しゅう} {友|とも}{達|だち}と スキーに {行|い}くんですが、ミラーさんも いっしょに {行|い}きませんか。',
            meaning: {
              en: 'I am going skiing with friends next week - would you like to join, Mr. Miller?',
              vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller đi cùng không?'
            },

            dialogueGroup: 'qa-26-2-2'
          },
          {
            ja: 'ええ、ぜひ。',
            meaning: { en: "Yes, I'd love to.", vi: 'Vâng, nhất định rồi.' },
            dialogueGroup: 'qa-26-2-2'
          }
        ]
      }
    },
    {
      pattern: 'V-て いただけませんか',
      flashcardSentences: [
        {
          ja: 'この {漢|かん}{字|じ}の {読|よ}み{方|かた}を {教|おし}えて いただけませんか。',
          meaning: {
            en: 'Could you tell me how to read this kanji? (very polite request)',
            vi: 'Anh có thể chỉ cho tôi cách đọc chữ kanji này được không? (nhờ rất lịch sự)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートを {見|み}て ',
          answer: 'いただけませんか',
          after: '。',
          distractors: ['いただきませんか', 'もらいませんか', 'あげませんか'],
          meaning: {
            en: 'Could you please look at my report?',
            vi: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?'
          }
        },
        {
          before: 'いい {先|せん}{生|せい}を ',
          answer: '{紹|しょう}{介|かい}して',
          after: ' いただけませんか。',
          distractors: [
            '{紹|しょう}{介|かい}し',
            '{紹|しょう}{介|かい}する',
            '{紹|しょう}{介|かい}した'
          ],
          meaning: {
            en: 'Could you introduce me to a good teacher?',
            vi: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?'
          }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}の {手|て}{紙|がみ}を ',
          answer: '{直|なお}して',
          after: ' いただけませんか。',
          distractors: ['{直|なお}しって', '{直|なお}すて', '{直|なお}した'],
          meaning: {
            en: 'Could you correct my letter in Japanese?',
            vi: 'Anh/chị sửa giúp tôi lá thư tiếng Nhật được không ạ?'
          }
        }
      ],
      highlights: ['て', 'いただけません', 'か'],
      title: {
        en: 'Polite request (〜ていただけませんか)',
        vi: 'Nhờ vả lịch sự (〜ていただけませんか)'
      },
      explanation: {
        en: 'V-て いただけませんか is a polite request, literally "could I receive you doing V?". It asks rather than tells, so it is softer than 〜てください; use it with superiors, strangers, or for a big favor. It often follows 〜んですが.',
        vi: 'V-て いただけませんか là lời nhờ lịch sự, nghĩa đen là "tôi có thể được anh/chị làm V cho không?". Đây là hỏi chứ không phải bảo, nên nhẹ hơn 〜てください. Dùng với người trên, người lạ, hoặc khi nhờ việc lớn. Thường đi sau 〜んですが.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'レポートを {見|み}て いただけませんか。',
            meaning: {
              en: 'Could you please look at my report?',
              vi: 'Nhờ anh/chị xem giúp báo cáo được không?'
            },

            dialogueGroup: 'qa-26-3-1'
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: { en: 'Sure.', vi: 'Vâng, được chứ.' },
            dialogueGroup: 'qa-26-3-1'
          },
          {
            ja: 'いい {先|せん}{生|せい}を {紹|しょう}{介|かい}して いただけませんか。',
            meaning: {
              en: 'Could you introduce me to a good teacher?',
              vi: 'Giới thiệu giáo viên tốt được không?'
            },

            dialogueGroup: 'qa-26-3-2'
          },
          {
            ja: 'すみません、{今|いま} ちょっと {忙|いそが}しいんです。',
            meaning: {
              en: "Sorry, I'm a bit busy right now.",
              vi: 'Xin lỗi, bây giờ tôi hơi bận.'
            },

            dialogueGroup: 'qa-26-3-2'
          }
        ]
      }
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} ＋ V-たら いいですか',
      flashcardSentences: [
        {
          ja: 'どこで {切|きっ}{符|ぷ}を {買|か}ったら いいですか。',
          meaning: {
            en: 'Where should I buy a ticket? (asking for advice, the usual conversational way)',
            vi: 'Tôi nên mua vé ở đâu? (xin lời khuyên, cách nói thường dùng khi trò chuyện)'
          }
        },
        {
          ja: '{駅|えき}で {買|か}ったら いいですよ。',
          meaning: {
            en: 'You can buy it at the station. (answer to "Where should I buy a ticket?")',
            vi: 'Bạn mua ở nhà ga là được. (trả lời câu "Tôi nên mua vé ở đâu?")'
          }
        }
      ],

      clozes: [
        {
          before: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を {見|けん}{学|がく}したいんですが、',
          answer: 'どう',
          after: ' したら いいですか。',
          distractors: ['どこ', 'どうして', 'どの'],
          meaning: {
            en: 'I want to visit the Diet Building. What should I do?',
            vi: 'Tôi muốn tham quan tòa nhà quốc hội, tôi nên làm thế nào?'
          }
        },
        {
          before: 'どう ',
          answer: 'したら',
          after: ' いいですか。',
          distractors: ['しても', 'しては', 'して'],
          meaning: { en: 'What should I do?', vi: 'Tôi nên làm thế nào?' }
        },
        {
          before:
            '「どこで {切|きっ}{符|ぷ}を {買|か}ったら いいですか。」「あの {機|き}{械|かい}で ',
          answer: '{買|か}ったら',
          after: ' いいですよ。」',
          distractors: ['{買|か}いたら', '{買|か}っても', '{買|か}ったり'],
          meaning: {
            en: 'Where should I buy a ticket? - You can buy one at that machine.',
            vi: 'Tôi nên mua vé ở đâu? - Bạn mua ở cái máy kia là được.'
          }
        }
      ],
      highlights: ['たら', 'いい', 'です', 'か'],
      title: {
        en: 'Asking for advice (疑問詞 + V-たら いいですか)',
        vi: 'Hỏi lời khuyên (疑問詞 + V-たら いいですか)'
      },
      explanation: {
        en: 'Use a question word + V-たら いいですか when you want advice on what to do.',
        vi: 'Dùng từ nghi vấn + V-たら いいですか khi muốn được khuyên nên làm gì.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'The answer often uses V-たら いいですよ.',
          vi: 'Câu trả lời thường dùng V-たら いいですよ.'
        },
        examples: [
          {
            ja: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を {見|けん}{学|がく}したいんですが、どう したら いいですか。',
            meaning: {
              en: 'I want to tour the Diet Building - what should I do?',
              vi: 'Tôi muốn tham quan tòa nhà quốc hội, tôi phải làm thế nào?'
            },

            dialogueGroup: 'qa-26-4-1'
          },
          {
            ja: '……{直|ちょく}{接|せつ} {行|い}ったら いいですよ。{平|へい}{日|じつ}なら いつでも {見|けん}{学|がく}できます。',
            meaning: {
              en: '...Just go directly. On weekdays you can tour anytime.',
              vi: '...Cứ đến thẳng đấy. Ngày thường lúc nào cũng tham quan được.'
            },

            dialogueGroup: 'qa-26-4-1'
          }
        ]
      }
    },
    {
      pattern: 'N は',
      flashcardSentences: [
        {
          ja: '{魚|さかな}は あまり {食|た}べないんです。',
          meaning: { en: "I don't really eat fish.", vi: 'Cá thì tôi không ăn mấy.' }
        }
      ],
      clozes: [
        {
          before: '「よく カラオケに {行|い}きますか。」「いいえ。カラオケ',
          answer: 'は',
          after: ' {好|す}きじゃ ないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            en: "Do you often go to karaoke? - No. Karaoke, I don't like. (about what was just asked)",
            vi: 'Bạn có hay đi karaoke không? - Không. Karaoke thì tôi không thích. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '「お{酒|さけ}は {飲|の}みますか。」「いいえ、お{酒|さけ}',
          answer: 'は',
          after: ' {好|す}きじゃ ないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            en: "Do you drink? - No, alcohol, I don't like. (about what was just asked)",
            vi: 'Bạn có uống rượu không? - Không, rượu thì tôi không thích. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '「テニスは {上|じょう}{手|ず}ですか。」「いいえ、テニス',
          answer: 'は',
          after: ' {下|へ}{手|た}なんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            en: "Are you good at tennis? - No, tennis, I'm bad at. (about what was just asked)",
            vi: 'Bạn chơi tennis giỏi không? - Không, tennis thì tôi chơi dở. (nói về điều vừa được hỏi)'
          }
        }
      ],
      highlights: ['は'],
      title: {
        en: 'Topic marking with が-objects (N は 好き/嫌い/上手/下手)',
        vi: 'Chủ đề hóa tân ngữ が (N は 好き/嫌い/上手/下手)'
      },
      explanation: {
        en: 'A noun that would take が with {好|す}きです, {嫌|きら}いです, {上|じょう}{手|ず}です, {下|へ}{手|た}です can become the topic with は.',
        vi: 'Danh từ đi với が trong {好|す}きです, {嫌|きら}いです, {上|じょう}{手|ず}です, {下|へ}{手|た}です có thể thành chủ đề với は.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'よく カラオケに {行|い}きますか。',
            meaning: { en: 'Do you often go to karaoke?', vi: 'Anh/chị hay đi karaoke không?' },

            dialogueGroup: 'qa-26-5-1'
          },
          {
            ja: '……いいえ、あまり {行|い}きません。カラオケは {好|す}きじゃ ないんです。',
            meaning: {
              en: '...No, not often. I do not like karaoke.',
              vi: '...Không, ít đi. Tôi không thích karaoke.'
            },

            dialogueGroup: 'qa-26-5-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson26-space',
      title: { en: 'A message from space', vi: 'Thư từ vũ trụ' },
      titleJa: '{宇|う}{宙|ちゅう}からの {話|はなし}',

      lines: [
        {
          ja: '{私|わたし}は {宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}の {星|ほし}{出|で}{様|さま}の {話|はな}を {聞|き}きました。',
          meaning: {
            en: 'I listened to a talk by astronaut Mr. Hoshide.',
            vi: 'Tôi nghe buổi nói chuyện của nhà du hành vũ trụ Hoshide-sama.'
          }
        },
        {
          ja: '{宇|う}{宙|ちゅう}ステーションと {地|ち}{球|きゅう}は ずいぶん {違|ちが}います。',
          meaning: {
            en: 'A space station is quite different from Earth.',
            vi: 'Trạm vũ trụ khác Trái Đất khá nhiều.'
          }
        },
        {
          ja: '{最|さい}{初|しょ}は {宇|う}{宙|ちゅう}{船|せん}に {乗|の}るのが {怖|こわ}かったんですが、{今|いま}は {宇|う}{宙|ちゅう}が {好|す}きです。',
          meaning: {
            en: 'At first I was scared to ride a spaceship, but now I like space.',
            vi: 'Ban đầu tôi sợ lên tàu vũ trụ, nhưng bây giờ thích vũ trụ.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Who did the speaker listen to?',
            vi: 'Người nói nghe ai?'
          },
          ja: 'だれの {話|はなし}を {聞|き}きましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'An astronaut', vi: 'Nhà du hành vũ trụ' },
              ja: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}'
            },
            {
              id: 'b',
              label: { en: 'A gas company worker', vi: 'Nhân viên công ty ga' },
              ja: 'ガス{会|かい}{社|しゃ}の {人|ひと}'
            },
            {
              id: 'c',
              label: { en: 'A building manager', vi: 'Người quản lý tòa nhà' },
              ja: '{建|たて}{物|もの}の {管|かん}{理|り}{人|にん}'
            },
            { id: 'd', label: { en: 'A volunteer', vi: 'Tình nguyện viên' }, ja: 'ボランティア' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'How did the speaker feel about riding a spaceship at first?',
            vi: 'Ban đầu người nói cảm thấy thế nào khi lên tàu vũ trụ?'
          },
          ja: '{初|はじ}めに {宇|う}{宙|ちゅう}{船|せん}に {乗|の}るのは どうでしたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Scared', vi: 'Sợ' },
              ja: '{怖|こわ}かったです'
            },
            {
              id: 'b',
              label: { en: 'Late', vi: 'Muộn' },
              ja: '{遅|おく}れました'
            },
            {
              id: 'c',
              label: { en: 'In time', vi: 'Kịp giờ' },
              ja: '{間|ま}に {合|あ}いました'
            },
            {
              id: 'd',
              label: { en: 'Unwell', vi: 'Mệt' },
              ja: '{具|ぐ}{合|あい}が {悪|わる}かったです'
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
      title: { en: 'How to put out trash', vi: 'Cách đổ rác' },
      intro: {
        en: 'In Japan household trash is sorted and collected on set days. Rules vary by area.',
        vi: 'Ở Nhật rác sinh hoạt được phân loại và thu gom theo ngày. Quy định khác nhau theo khu vực.'
      },
      introTerm: {
        ja: 'ごみの{出|だ}し{方|かた}'
      },
      layout: 'stacked-2col',
      rows: [
        {
          number: '{月|げつ}・{木|もく}',

          ja: '{燃|も}えるごみ',

          meaning: {
            en: 'Burnable trash (food scraps, paper, etc.)',
            vi: 'Rác cháy được (rác tươi, giấy vụn, v.v.)'
          }
        },
        {
          number: '{水|すい}',

          ja: '{燃|も}えないごみ',

          meaning: {
            en: 'Non-burnable trash (glass, ceramics, metal kitchenware)',
            vi: 'Rác không cháy (thủy tinh, đồ sứ, dụng cụ kim loại)'
          }
        },
        {
          number: '{第|だい}2・{第|だい}4{火|か}',

          ja: '{資|し}{源|げん}ごみ',

          meaning: {
            en: 'Recyclables (cans, bottles, PET bottles)',
            vi: 'Rác tái chế (lon, chai, chai nhựa PET)'
          }
        },
        {
          number: '{要|よう}{申|もう}{込|こ}',

          ja: '{粗|そ}{大|だい}ごみ',

          meaning: {
            en: 'Oversized trash (furniture, bicycles; register in advance)',
            vi: 'Rác cồng kềnh (đồ nội thất, xe đạp, phải đăng ký trước)'
          }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Proper nouns', vi: 'Tên riêng' },
      includeInQuiz: false,
      items: [
        {
          word: 'エドヤストア',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Edo-ya Store (fictional shop name)',
            vi: 'Cửa hàng Edo-ya (tên giả định)'
          }
        },
        {
          word: '{星|ほし}{出|で} {彰|あき}{彦|ひこ}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Akihiko Hoshide (Japanese astronaut, b. 1968)',
            vi: 'Hoshide Akihiko (nhà du hành vũ trụ Nhật, sinh 1968)'
          }
        }
      ]
    }
  ]
};
