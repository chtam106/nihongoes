import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 9 (好き/嫌い/上手/下手, が object, から, どうして). */
export const n5Lesson9: Lesson = {
  id: 'lesson-9',
  number: 9,
  title: {
    en: 'I like Japanese food',
    vi: 'Tôi thích món ăn Nhật Bản'
  },
  focus: {
    en: 'Say what you like, dislike, or are good at with が, and give reasons with から and どうして.',
    vi: 'Nói thích, ghét hoặc giỏi việc gì với が, và nêu lý do bằng から và どうして.'
  },
  vocab: [
    {
      word: 'わかります',
      partOfSpeech: 'verb',
      meaning: { en: 'to understand', vi: 'hiểu, nắm được' }
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: { en: 'to have (possession)', vi: 'có (sở hữu)' }
    },
    {
      word: '{好|す}き [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'to like, fond of', vi: 'thích' }
    },
    {
      word: '{嫌|きら}い [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'to dislike', vi: 'ghét, không thích' }
    },
    {
      word: '{上|じょう}{手|ず} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'skillful, good at', vi: 'giỏi, khéo' }
    },
    {
      word: '{下|へ}{手|た} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'unskillful, poor at', vi: 'kém, dở' }
    },
    {
      word: '{飲|の}み{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'drink, beverage', vi: 'đồ uống' }
    },
    {
      word: '{料|りょう}{理|り}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'dish, cooking (~を します: to cook)',
        vi: 'món ăn, nấu ăn (~を します: nấu ăn)'
      }
    },
    {
      word: 'スポーツ',
      partOfSpeech: 'noun',
      meaning: {
        en: 'sport (~を します: to play sports)',
        vi: 'sports - thể thao (~を します: chơi thể thao)'
      }
    },
    {
      word: '{野|や}{球|きゅう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'baseball (~を します: to play baseball)',
        vi: 'bóng chày (~を します: chơi bóng chày)'
      }
    },
    {
      word: 'ダンス',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: {
        en: 'dance (~を します: to dance)',
        vi: 'dance - nhảy, khiêu vũ (~を します: nhảy, khiêu vũ)'
      }
    },
    {
      word: '{旅|りょ}{行|こう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'travel, trip (~[を] します: to travel)',
        vi: 'du lịch, chuyến du lịch (~[を] します: đi du lịch)'
      }
    },
    {
      word: '{音|おん}{楽|がく}',
      partOfSpeech: 'noun',
      meaning: { en: 'music', vi: 'âm nhạc' }
    },
    {
      word: '{歌|うた}',
      partOfSpeech: 'noun',
      meaning: { en: 'song', vi: 'bài hát' }
    },
    {
      word: 'クラシック',
      partOfSpeech: 'noun',
      meaning: { en: 'classical music', vi: 'classic - nhạc cổ điển' }
    },
    {
      word: 'ジャズ',
      partOfSpeech: 'noun',
      meaning: { en: 'jazz', vi: 'nhạc jazz' }
    },
    {
      word: 'コンサート',
      partOfSpeech: 'noun',
      meaning: { en: 'concert', vi: 'concert - buổi hòa nhạc' }
    },
    {
      word: 'カラオケ',
      partOfSpeech: 'noun',
      meaning: { en: 'karaoke', vi: 'karaoke' }
    },
    {
      word: '{歌|か}{舞|ぶ}{伎|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'kabuki (traditional theater)', vi: 'kabuki (kịch truyền thống Nhật)' }
    },
    {
      word: '{絵|え}',
      partOfSpeech: 'noun',
      meaning: { en: 'picture, painting', vi: 'tranh, hội họa' }
    },
    {
      word: '{字|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'character (writing)', vi: 'chữ viết' }
    },
    {
      word: '{漢|かん}{字|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'kanji', vi: 'chữ Hán' }
    },
    {
      word: 'ひらがな',
      partOfSpeech: 'noun',
      meaning: { en: 'hiragana', vi: 'chữ Hiragana' }
    },
    {
      word: 'カタカナ',
      partOfSpeech: 'noun',
      meaning: { en: 'katakana', vi: 'chữ Katakana' }
    },
    {
      word: 'ローマ{字|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'romaji', vi: 'chữ La Mã' }
    },
    {
      word: '{細|こま}かい お{金|かね}',
      partOfSpeech: 'noun',
      meaning: { en: 'small change, coins', vi: 'tiền lẻ' }
    },
    {
      word: 'チケット',
      partOfSpeech: 'noun',
      meaning: { en: 'event ticket', vi: 'ticket - vé tham dự sự kiện' }
    },
    {
      word: '{時|じ}{間|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'time', vi: 'thời gian' }
    },
    {
      word: '{用|よう}{事|じ}',
      partOfSpeech: 'noun',
      meaning: { en: 'errand, business to attend to', vi: 'việc bận, công chuyện' }
    },
    {
      word: '{約|やく}{束|そく}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'promise, appointment (~[を] します: to promise)',
        vi: 'cuộc hẹn, lời hứa (~[を] します: hứa, hẹn)'
      }
    },
    {
      word: 'アルバイト',
      partOfSpeech: 'noun',
      meaning: {
        en: 'part-time job (~を します: to work part-time)',
        vi: 'việc làm thêm (~を します: làm thêm)'
      }
    },
    {
      word: 'ご{主|しゅ}{人|じん}',
      partOfSpeech: 'noun',
      meaning: { en: "someone else's husband", vi: 'chồng (nói về chồng người khác)' }
    },
    {
      word: '{夫|おっと}',
      partOfSpeech: 'noun',
      meaning: { en: 'my husband (also 主人)', vi: 'chồng của tôi (cũng 主人)' }
    },
    {
      word: '{奥|おく}さん',
      partOfSpeech: 'noun',
      meaning: { en: "someone else's wife", vi: 'vợ (nói về vợ người khác)' }
    },
    {
      word: '{妻|つま}',
      partOfSpeech: 'noun',
      meaning: { en: 'my wife', vi: 'vợ tôi' }
    },
    {
      word: '{子|こ}ども',
      partOfSpeech: 'noun',
      meaning: { en: 'child', vi: 'con cái' }
    },
    {
      word: 'よく',
      partOfSpeech: 'adverb',
      meaning: { en: 'well; often (degree)', vi: 'tốt, rõ; thường (mức độ)' }
    },
    {
      word: 'だいたい',
      partOfSpeech: 'adverb',
      meaning: { en: 'mostly, roughly', vi: 'đại khái, đại thể' }
    },
    {
      word: 'たくさん',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { en: 'determiner', vi: 'determiner' },
      meaning: { en: 'many, much', vi: 'nhiều' }
    },
    {
      word: '{少|すこ}し',
      partOfSpeech: 'adverb',
      meaning: { en: 'a little', vi: 'một chút, ít' }
    },
    {
      word: '{全|ぜん}{然|ぜん}',
      partOfSpeech: 'adverb',
      meaning: { en: 'not at all (with negative)', vi: 'hoàn toàn không (với phủ định)' }
    },
    {
      word: '{早|はや}く',
      partOfSpeech: 'adverb',
      meaning: { en: 'early; quickly', vi: 'sớm; nhanh' }
    },
    {
      word: '～から',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      meaning: { en: 'because ~', vi: 'vì ~' }
    },
    {
      word: 'どうして',
      partOfSpeech: 'adverb',
      meaning: { en: 'why', vi: 'tại sao' }
    }
  ],
  phrases: [
    {
      word: '{貸|か}してください。',
      partOfSpeech: 'expression',
      meaning: { en: 'Please lend it to me.', vi: 'Hãy cho tôi mượn.' }
    },
    {
      word: 'いいですよ。',
      partOfSpeech: 'expression',
      meaning: { en: 'Sure. / That is fine.', vi: 'Được chứ. / Được ạ.' }
    },
    {
      word: '{残|ざん}{念|ねん}ですが。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I am sorry, but... / What a pity.',
        vi: 'Tôi xin lỗi, nhưng... / Đáng tiếc là...'
      }
    },
    {
      word: 'ああ。',
      partOfSpeech: 'interjection',
      meaning: { en: 'Oh. / Ah.', vi: 'À. / Ôi.' }
    },
    {
      word: 'いっしょに いかがですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Would you like to join me?', vi: 'Anh/Chị cùng với tôi không?' }
    },
    {
      word: 'ちょっと……',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { en: 'interjection', vi: 'interjection' },
      meaning: {
        en: 'Well... (soft way to decline an invitation)',
        vi: 'À thì... (từ chối khéo một lời mời)'
      }
    },
    {
      word: 'だめですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Is it no good? / You cannot?', vi: 'Không được à?' }
    },
    {
      word: 'また {今|こん}{度|ど} お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Another time, please. (polite way to decline)',
        vi: 'Hẹn anh/chị lần sau vậy. (cách từ chối khéo)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson9-concert',
      title: { en: 'Concert invitation', vi: 'Mời đi hòa nhạc' },
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'yuki', name: 'ユキ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'もしもし、ユキさん？ トムです。',
          meaning: { en: 'Hello, Yuki? This is Tom.', vi: 'Alo, Yuki? Tom đây.' }
        },
        {
          speakerId: 'yuki',
          ja: 'あ、トムさん。こんにちは。',
          meaning: { en: 'Oh, Tom. Hello.', vi: 'À, Tom. Chào anh.' }
        },
        {
          speakerId: 'tom',
          ja: 'クラシックの コンサートに いっしょに いかがですか。',
          meaning: {
            en: 'Would you like to go to a classical concert with me?',
            vi: 'Chị cùng anh đi buổi hòa nhạc cổ điển không?'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'いいですね。いつですか。',
          meaning: { en: 'That sounds nice. When is it?', vi: 'Hay đấy. Khi nào ạ?' }
        },
        {
          speakerId: 'tom',
          ja: '{来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}の {夜|よる}です。',
          meaning: { en: 'Friday night next week.', vi: 'Tối thứ Sáu tuần sau.' }
        },
        {
          speakerId: 'yuki',
          ja: '{金|きん}{曜|よう}{日|び}は ちょっと……。',
          meaning: { en: 'Friday is a bit...', vi: 'Thứ Sáu thì hơi...' }
        },
        {
          speakerId: 'tom',
          ja: 'だめですか。',
          meaning: { en: 'You cannot make it?', vi: 'Không được à?' }
        },
        {
          speakerId: 'yuki',
          ja: '{残|ざん}{念|ねん}ですが、{約|やく}{束|そく}が ありますから。',
          meaning: {
            en: 'I am sorry, but I already have an appointment.',
            vi: 'Tôi xin lỗi, nhưng tôi có hẹn rồi.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'そうですか。',
          meaning: { en: 'I see.', vi: 'Thế à.' }
        },
        {
          speakerId: 'yuki',
          ja: 'また {今|こん}{度|ど} お{願|ねが}いします。',
          meaning: { en: 'Another time, please.', vi: 'Hẹn lần sau vậy.' }
        }
      ]
    },
    {
      id: 'conv-lesson9-hobbies',
      title: { en: 'Sports and music', vi: 'Thể thao và âm nhạc' },
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'リンさんは どんな スポーツが {好|す}きですか。',
          meaning: { en: 'Lin, what sports do you like?', vi: 'Lin thích môn thể thao nào?' }
        },
        {
          speakerId: 'lin',
          ja: 'テニスが {好|す}きです。ケンさんは？',
          meaning: { en: 'I like tennis. How about you, Ken?', vi: 'Tôi thích quần vợt. Còn Ken?' }
        },
        {
          speakerId: 'ken',
          ja: 'サッカーが {好|す}きです。{音|おん}{楽|がく}は どうですか。',
          meaning: {
            en: 'I like soccer. How about music?',
            vi: 'Tôi thích bóng đá. Còn âm nhạc thì sao?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'ジャズが {好|す}きです。カラオケは あまり {好|す}きじゃ ありません。',
          meaning: {
            en: 'I like jazz. I do not like karaoke very much.',
            vi: 'Tôi thích jazz. Karaoke thì không thích lắm.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson9-skills',
      title: { en: 'Drawing and kanji', vi: 'Vẽ và chữ Hán' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'アレックスさんは {絵|え}が {上|じょう}{手|ず}ですね。',
          meaning: { en: 'Alex, you are good at drawing.', vi: 'Alex vẽ giỏi nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、だいたい {下|へ}{手|た}です。{漢|かん}{字|じ}は {少|すこ}し わかります。',
          meaning: {
            en: 'No, I am mostly poor at it. I understand kanji a little.',
            vi: 'Không, nhìn chung tôi dở lắm. Chữ Hán thì hiểu một chút.'
          }
        },
        {
          speakerId: 'mai',
          ja: '{日|に}{本|ほん}{語|ご}の {字|じ}は {難|むずか}しいですから、がんばって ください。',
          meaning: {
            en: 'Japanese characters are difficult, so keep at it.',
            vi: 'Chữ tiếng Nhật khó nên cố lên nhé.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern:
        'N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上|じょう}{手|ず}です / {下|へ}{手|た}です',
      flashcardSentences: [
        {
          ja: 'マリアさんは {料|りょう}{理|り}が {上|じょう}{手|ず}です。',
          meaning: { en: 'Maria is good at cooking.', vi: 'Chị Maria nấu ăn giỏi.' }
        },
        {
          ja: '{私|わたし}は {車|くるま}が あります。',
          meaning: { en: 'I have a car.', vi: 'Tôi có ô tô.' }
        }
      ],

      clozes: [
        {
          before: 'わたしは イタリア{料|りょう}{理|り}',
          answer: 'が',
          after: ' {好|す}きです。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'I like Italian food.', vi: 'Tôi thích món Ý.' }
        },
        {
          before: 'わたしは {日|に}{本|ほん}{語|ご}',
          answer: 'が',
          after: ' わかります。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'I understand Japanese.', vi: 'Tôi hiểu tiếng Nhật.' }
        },
        {
          before: 'カリナさんは {絵|え}',
          answer: 'が',
          after: ' {上|じょう}{手|ず}です。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'Karina is good at painting.', vi: 'Chị Karina vẽ giỏi.' }
        }
      ],
      highlights: ['が', 'あります', 'わかります', '好き', '嫌い', '上手', '下手', 'です'],
      title: {
        en: 'Object marker が with certain verbs and adjectives',
        vi: 'Trợ từ が với một số động từ và tính từ'
      },
      explanation: {
        en: 'Verbs such as あります (possession) and わかります, and na-adjectives such as {好|す}き, {嫌|きら}い, {上|じょう}{手|ず} and {下|へ}{手|た}, mark their object with が, not を.',
        vi: 'Các động từ như あります (sở hữu), わかります, và tính từ な như {好|す}き, {嫌|きら}い, {上|じょう}{手|ず}, {下|へ}{手|た} đánh dấu tân ngữ bằng が, không dùng を.'
      },

      examples: [
        {
          ja: 'わたしは イタリア{料|りょう}{理|り}が {好|す}きです。',
          meaning: { en: 'I like Italian food.', vi: 'Tôi thích món Ý.' }
        },
        {
          ja: 'わたしは {日|に}{本|ほん}{語|ご}が わかります。',
          meaning: { en: 'I understand Japanese.', vi: 'Tôi hiểu tiếng Nhật.' }
        },
        {
          ja: 'わたしは {車|くるま}が あります。',
          meaning: { en: 'I have a car.', vi: 'Tôi có xe.' }
        },
        {
          ja: 'カリナさんは {絵|え}が {上|じょう}{手|ず}です。',
          meaning: { en: 'Karina is good at drawing.', vi: 'Karina vẽ giỏi.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'お{酒|さけ}が {好|す}きですか。',
            meaning: { en: 'Do you like alcohol?', vi: 'Anh/Chị có thích rượu không?' },

            dialogueGroup: 'qa-9-1-1'
          },
          {
            ja: 'いいえ、{好|す}きじゃ ありません。',
            meaning: { en: 'No, I do not like it.', vi: 'Không, tôi không thích.' },

            dialogueGroup: 'qa-9-1-1'
          }
        ]
      }
    },
    {
      pattern: 'どんな N が {好|す}きですか',
      flashcardSentences: [
        {
          ja: 'どんな {音|おん}{楽|がく}が {好|す}きですか。',
          meaning: { en: 'What kind of music do you like?', vi: 'Bạn thích loại nhạc nào?' }
        },
        {
          ja: 'ジャズが {好|す}きです。',
          meaning: {
            en: 'I like jazz.',
            vi: 'Tôi thích nhạc jazz.'
          }
        }
      ],

      clozes: [
        {
          before: '',
          answer: 'どんな',
          after: ' スポーツが {好|す}きですか。',
          distractors: ['どう', 'どれ', 'どこ'],
          meaning: {
            en: 'What kind of sports do you like?',
            vi: 'Bạn thích những môn thể thao nào?'
          }
        },
        {
          before: 'どんな {音|おん}{楽|がく}',
          answer: 'が',
          after: ' {好|す}きですか。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'What kind of music do you like?', vi: 'Bạn thích loại nhạc nào?' }
        },
        {
          before:
            '「どんな {料|りょう}{理|り}が {好|す}きですか。」「{日|に}{本|ほん}{料|りょう}{理|り}が ',
          answer: '{好|す}きです',
          after: '。」',
          distractors: ['{嫌|きら}いです', '{好|す}きじゃ ありません', '{上|じょう}{手|ず}です'],
          meaning: {
            en: 'What kind of food do you like? - I like Japanese food.',
            vi: 'Bạn thích món ăn nào? - Tôi thích món Nhật.'
          }
        }
      ],
      highlights: ['どんな', 'が', '好き', 'です', 'か'],
      title: { en: 'What kind of ~ do you like?', vi: 'Thích loại ~ nào?' },
      explanation: {
        en: 'Ask with どんな + noun + が {好|す}きですか.',
        vi: 'Hỏi bằng どんな + danh từ + が {好|す}きですか.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Answer by naming a specific item or category.',
          vi: 'Trả lời bằng cách nêu một mục hoặc loại cụ thể.'
        },
        examples: [
          {
            ja: 'どんな スポーツが {好|す}きですか。',
            meaning: { en: 'What sports do you like?', vi: 'Anh/Chị thích môn thể thao nào?' },

            dialogueGroup: 'qa-9-2-1'
          },
          {
            ja: 'サッカーが {好|す}きです。',
            meaning: { en: 'I like soccer.', vi: 'Tôi thích bóng đá.' },

            dialogueGroup: 'qa-9-2-1'
          }
        ]
      }
    },
    {
      pattern: 'よく / だいたい / たくさん / {少|すこ}し / あまり / {全|ぜん}{然|ぜん}',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が {少|すこ}し わかります。',
          meaning: { en: 'I understand a little Japanese.', vi: 'Tôi hiểu một chút tiếng Nhật.' }
        },
        {
          ja: '{時|じ}{間|かん}が あまり ありません。',
          meaning: { en: "I don't have much time.", vi: 'Tôi không có nhiều thời gian lắm.' }
        },
        {
          ja: '{漢|かん}{字|じ}が {全|ぜん}{然|ぜん} わかりません。',
          meaning: {
            en: "I don't understand kanji at all.",
            vi: 'Tôi hoàn toàn không hiểu chữ kanji.'
          }
        }
      ],

      clozes: [
        {
          before: '{英|えい}{語|ご}が ',
          answer: 'よく',
          after: ' わかります。',
          distractors: ['あまり', '{全|ぜん}{然|ぜん}', 'たくさん'],
          meaning: { en: 'I understand English well.', vi: 'Tôi hiểu tiếng Anh rõ.' }
        },
        {
          before: '{英|えい}{語|ご}が ',
          answer: '{全|ぜん}{然|ぜん}',
          after: ' わかりません。',
          distractors: ['よく', '{少|すこ}し', 'たくさん'],
          meaning: {
            en: "I don't understand English at all.",
            vi: 'Tôi hoàn toàn không hiểu tiếng Anh.'
          }
        },
        {
          before: 'お{金|かね}が ',
          answer: 'たくさん',
          after: ' あります。',
          distractors: ['あまり', '{全|ぜん}{然|ぜん}', 'よく'],
          meaning: { en: 'I have a lot of money.', vi: 'Tôi có nhiều tiền.' }
        }
      ],
      highlights: ['よく', 'だいたい', 'たくさん', '少し', 'あまり', '全然'],
      title: { en: 'Degree and quantity adverbs', vi: 'Phó từ mức độ và số lượng' },
      explanation: {
        en: 'Place these adverbs before the verb. よく, だいたい and {少|すこ}し work in affirmative sentences; あまり and {全|ぜん}{然|ぜん} require a negative verb. たくさん pairs with あります; {少|すこ}し can modify verbs or adjectives.',
        vi: 'Đặt các phó từ này trước động từ. よく, だいたい, {少|すこ}し dùng trong câu khẳng định, còn あまり, {全|ぜん}{然|ぜん} đi với động từ phủ định. たくさん đi với あります. {少|すこ}し có thể bổ nghĩa cho động từ hoặc tính từ.'
      },

      examples: [
        {
          ja: '{英|えい}{語|ご}が よく わかります。',
          meaning: { en: 'I understand English well.', vi: 'Tôi hiểu tiếng Anh tốt.' }
        },
        {
          ja: '{英|えい}{語|ご}が {少|すこ}し わかります。',
          meaning: { en: 'I understand English a little.', vi: 'Tôi hiểu tiếng Anh một chút.' }
        },
        {
          ja: '{英|えい}{語|ご}が あまり わかりません。',
          meaning: {
            en: 'I do not understand English very much.',
            vi: 'Tôi không hiểu tiếng Anh lắm.'
          }
        },
        {
          ja: 'お{金|かね}が たくさん あります。',
          meaning: { en: 'I have a lot of money.', vi: 'Tôi có nhiều tiền.' }
        },
        {
          ja: 'お{金|かね}が {全|ぜん}{然|ぜん} ありません。',
          meaning: { en: 'I do not have any money at all.', vi: 'Tôi hoàn toàn không có tiền.' }
        }
      ]
    },
    {
      pattern: '～から、～',
      flashcardSentences: [
        {
          ja: '{用|よう}{事|じ}が ありますから、{早|はや}く {帰|かえ}ります。',
          meaning: {
            en: "I have something to do, so I'll go home early. (direct, personal reason)",
            vi: 'Tôi có việc nên sẽ về sớm. (nêu lý do trực tiếp, chủ quan)'
          }
        }
      ],
      clozes: [
        {
          before: '{時|じ}{間|かん}が ありません',
          answer: 'から',
          after: '、{新|しん}{聞|ぶん}を {読|よ}みません。',
          distractors: ['が', 'と', 'も'],
          meaning: {
            en: "I don't read the newspaper because I have no time.",
            vi: 'Vì không có thời gian nên tôi không đọc báo.'
          }
        },
        {
          before: '{用|よう}{事|じ}が あります',
          answer: 'から',
          after: '、{早|はや}く {帰|かえ}ります。',
          distractors: ['が', 'と', 'も'],
          meaning: {
            en: 'I am going home early because I have something to do.',
            vi: 'Vì có việc bận nên tôi về sớm.'
          }
        },
        {
          before:
            '「{毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を {読|よ}みますか。」「いいえ、{読|よ}みません。{時|じ}{間|かん}が ありません',
          answer: 'から',
          after: '。」',
          distractors: ['が', 'ね', 'よ'],
          meaning: {
            en: "Do you read the newspaper every morning? - No, I don't. Because I have no time.",
            vi: 'Sáng nào bạn cũng đọc báo à? - Không, tôi không đọc. Vì không có thời gian.'
          }
        }
      ],
      highlights: ['から'],
      title: { en: 'Reason with から (mid-sentence)', vi: 'Lý do với から (giữa câu)' },
      explanation: {
        en: 'The clause before から states the reason for what follows. You can also put から at the end of a sentence to give a reason alone.',
        vi: 'Mệnh đề trước から là lý do cho phần sau. Cũng có thể đặt から ở cuối câu để chỉ nêu lý do.'
      },
      examples: [
        {
          ja: '{時|じ}{間|かん}が ありませんから、{新|しん}{聞|ぶん}を {読|よ}みません。',
          meaning: {
            en: 'Because I do not have time, I do not read the newspaper.',
            vi: 'Vì không có thời gian nên tôi không đọc báo.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を {読|よ}みますか。',
            meaning: {
              en: 'Do you read the newspaper every morning?',
              vi: 'Anh/Chị có đọc báo hàng sáng không?'
            },

            dialogueGroup: 'qa-9-4-1'
          },
          {
            ja: 'いいえ、{読|よ}みません。{時|じ}{間|かん}が ありませんから。',
            meaning: {
              en: 'No, I do not. Because I do not have time.',
              vi: 'Không, tôi không đọc. Vì tôi không có thời gian.'
            },

            dialogueGroup: 'qa-9-4-1'
          }
        ]
      }
    },
    {
      pattern: 'どうして',
      flashcardSentences: [
        {
          ja: 'どうして きのう {来|き}ませんでしたか。',
          meaning: {
            en: "Why didn't you come yesterday? (the most common way to ask why)",
            vi: 'Sao hôm qua bạn không đến? (cách hỏi lý do thông dụng nhất)'
          }
        },
        {
          ja: '{用|よう}{事|じ}が ありましたから。',
          meaning: {
            en: 'Because I had something to do. (answer to "Why didn\'t you come yesterday?")',
            vi: 'Vì tôi có việc bận. (trả lời câu "Sao hôm qua bạn không đến?")'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どうして',
          after: ' {朝|あさ} {新|しん}{聞|ぶん}を {読|よ}みませんか。',
          distractors: ['どう', 'どんな', 'どこ'],
          meaning: {
            en: "Why don't you read the newspaper in the morning?",
            vi: 'Tại sao buổi sáng bạn không đọc báo?'
          }
        },
        {
          before: '「きょうは {早|はや}く {帰|かえ}ります。」「',
          answer: 'どうして',
          after: 'ですか。」',
          distractors: ['どう', 'どこ', 'いつ'],
          meaning: {
            en: "I'm going home early today. - Why?",
            vi: 'Hôm nay tôi về sớm. - Tại sao vậy?'
          }
        },
        {
          before:
            '「どうして {早|はや}く {帰|かえ}りますか。」「{子|こ}どもの {誕|たん}{生|じょう}{日|び}です',
          answer: 'から',
          after: '。」',
          distractors: ['が', 'ね', 'と'],
          meaning: {
            en: "Why are you going home early? - Because it's my child's birthday.",
            vi: 'Tại sao bạn về sớm? - Vì hôm nay là sinh nhật con tôi.'
          }
        }
      ],
      highlights: ['どうして', 'から'],
      title: { en: 'Asking why (どうして)', vi: 'Hỏi tại sao (どうして)' },
      explanation: {
        en: 'どうして asks for a reason. To ask about something just mentioned, use どうしてですか without repeating the statement.',
        vi: 'どうして hỏi lý do. Muốn hỏi lý do của điều vừa nói thì chỉ cần どうしてですか, không nhắc lại cả câu.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Answer with a reason clause ending in から.',
          vi: 'Trả lời bằng mệnh đề lý do kết thúc bằng から.'
        },
        examples: [
          {
            ja: 'どうして {朝|あさ} {新|しん}{聞|ぶん}を {読|よ}みませんか。',
            meaning: {
              en: 'Why do you not read the newspaper in the morning?',
              vi: 'Tại sao anh/chị không đọc báo buổi sáng?'
            },

            dialogueGroup: 'qa-9-5-1'
          },
          {
            ja: '{時|じ}{間|かん}が ありませんから。',
            meaning: { en: 'Because I do not have time.', vi: 'Vì tôi không có thời gian.' },

            dialogueGroup: 'qa-9-5-1'
          },
          {
            ja: 'きょうは {早|はや}く {帰|かえ}ります。',
            meaning: { en: 'I will go home early today.', vi: 'Hôm nay tôi về sớm.' },

            dialogueGroup: 'qa-9-5-2'
          },
          {
            ja: 'どうしてですか。',
            meaning: { en: 'Why is that?', vi: 'Tại sao vậy?' },
            dialogueGroup: 'qa-9-5-2'
          },
          {
            ja: '{子|こ}どもの {誕|たん}{生|じょう}{日|び}ですから。',
            meaning: {
              en: "Because it is my child's birthday.",
              vi: 'Vì hôm nay sinh nhật con tôi.'
            },

            dialogueGroup: 'qa-9-5-2'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson9-likes',
      title: { en: 'Weekend hobbies', vi: 'Sở thích cuối tuần' },
      titleJa: '{週|しゅう}{末|まつ}の {好|す}きな こと',

      lines: [
        {
          ja: 'わたしは {週|しゅう}{末|まつ} {旅|りょ}{行|こう}が {好|す}きです。',
          meaning: { en: 'I like traveling on weekends.', vi: 'Tôi thích đi du lịch cuối tuần.' }
        },
        {
          ja: '{友|とも}だちは スポーツが {好|す}きです。{野|や}{球|きゅう}を よく します。',
          meaning: {
            en: 'My friend likes sports. He often plays baseball.',
            vi: 'Bạn tôi thích thể thao. Bạn ấy hay chơi bóng chày.'
          }
        },
        {
          ja: 'わたしは {野|や}{球|きゅう}が あまり {好|す}きじゃ ありません。',
          meaning: {
            en: 'I do not like baseball very much.',
            vi: 'Tôi không thích bóng chày lắm.'
          }
        },
        {
          ja: 'でも {音|おん}{楽|がく}が {好|す}きです。コンサートに {行|い}きます。',
          meaning: {
            en: 'But I like music. I go to concerts.',
            vi: 'Nhưng tôi thích âm nhạc. Tôi đi nghe hòa nhạc.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the speaker like on weekends?',
            vi: 'Người nói thích gì vào cuối tuần?'
          },
          ja: '{週|しゅう}{末|まつ} {何|なに}が {好|す}きですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Travel', vi: 'Du lịch' },
              ja: '{旅|りょ}{行|こう}'
            },
            {
              id: 'b',
              label: { en: 'Baseball', vi: 'Bóng chày' },
              ja: '{野|や}{球|きゅう}'
            },
            {
              id: 'c',
              label: { en: 'Cooking', vi: 'Nấu ăn' },
              ja: '{料|りょう}{理|り}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What sport does the friend often play?',
            vi: 'Bạn thường chơi môn thể thao nào?'
          },
          ja: '{友|とも}{達|だち}は よく {何|なに}を しますか。',

          choices: [
            { id: 'a', label: { en: 'Tennis', vi: 'Quần vợt' }, ja: 'テニス' },
            {
              id: 'b',
              label: { en: 'Baseball', vi: 'Bóng chày' },
              ja: '{野|や}{球|きゅう}'
            },
            { id: 'c', label: { en: 'Soccer', vi: 'Bóng đá' }, ja: 'サッカー' }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: {
            en: 'What does the speaker do because they like music?',
            vi: 'Người nói làm gì vì thích âm nhạc?'
          },
          ja: '{音|おん}{楽|がく}が {好|す}きで、{何|なに}を しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Goes to concerts', vi: 'Đi nghe hòa nhạc' },
              ja: 'コンサートに {行|い}きます'
            },
            {
              id: 'b',
              label: { en: 'Sings karaoke', vi: 'Hát karaoke' },
              ja: 'カラオケを {歌|うた}います'
            },
            { id: 'c', label: { en: 'Dances', vi: 'Nhảy' }, ja: 'ダンスを します' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson9-language',
      title: { en: 'Learning Japanese', vi: 'Học tiếng Nhật' },
      titleJa: '{日|に}{本|ほん}{語|ご}の {勉|べん}{強|きょう}',

      lines: [
        {
          ja: 'トムさんは {日|に}{本|ほん}{語|ご}が {少|すこ}し わかります。',
          meaning: {
            en: 'Tom understands Japanese a little.',
            vi: 'Tom hiểu tiếng Nhật một chút.'
          }
        },
        {
          ja: '{漢|かん}{字|じ}は あまり わかりません。',
          meaning: {
            en: 'He does not understand kanji very well.',
            vi: 'Chữ Hán thì anh ấy không hiểu lắm.'
          }
        },
        {
          ja: 'でも ひらがなと カタカナは よく わかります。',
          meaning: {
            en: 'But he understands hiragana and katakana well.',
            vi: 'Nhưng hiragana và katakana thì hiểu tốt.'
          }
        },
        {
          ja: '{毎|まい}{日|にち} アルバイトの あと、30{分|ぷん} {漢|かん}{字|じ}を {勉|べん}{強|きょう}します。',
          meaning: {
            en: 'Every day after his part-time job, he studies kanji for 30 minutes.',
            vi: 'Mỗi ngày sau ca làm thêm, anh ấy học chữ Hán 30 phút.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'How well does Tom understand Japanese overall?',
            vi: 'Tom hiểu tiếng Nhật mức nào?'
          },
          ja: 'トムさんは {日|に}{本|ほん}{語|ご}が どのくらい わかりますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A little', vi: 'Một chút' },
              ja: '{少|すこ}し'
            },
            { id: 'b', label: { en: 'Very well', vi: 'Rất tốt' }, ja: 'とても よく' },
            {
              id: 'c',
              label: { en: 'Not at all', vi: 'Hoàn toàn không' },
              ja: '{全|ぜん}{然|ぜん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Which script does Tom understand well?',
            vi: 'Tom hiểu loại chữ nào tốt?'
          },
          ja: 'どの {文|も}{字|じ}が よく わかりますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Kanji', vi: 'Chữ Hán' },
              ja: '{漢|かん}{字|じ}'
            },
            {
              id: 'b',
              label: { en: 'Hiragana and katakana', vi: 'Hiragana và katakana' },
              ja: 'ひらがなと カタカナ'
            },
            {
              id: 'c',
              label: { en: 'Romaji only', vi: 'Chỉ romaji' },
              ja: 'ローマ{字|じ}だけ'
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-lesson9-early',
      title: { en: 'Leaving early', vi: 'Về sớm' },
      titleJa: '{早|はや}く {帰|かえ}る',

      lines: [
        {
          ja: 'きょう マイさんは 4{時|じ}に {帰|かえ}ります。',
          meaning: { en: 'Mai is going home at 4 today.', vi: 'Hôm nay Mai về lúc 4 giờ.' }
        },
        {
          ja: 'どうしてですか。',
          meaning: { en: 'Why?', vi: 'Sao vậy?' }
        },
        {
          ja: '{子|こ}どもの {誕|たん}{生|じょう}{日|び}ですから、ケーキを {買|か}います。',
          meaning: {
            en: 'Because it is my child\u0027s birthday, I am buying a cake.',
            vi: 'Vì sinh nhật con nên tôi mua bánh.'
          }
        },
        {
          ja: 'あ、そうですか。おめでとう ございます。',
          meaning: { en: 'Oh, I see. Congratulations.', vi: 'À, thế à. Chúc mừng nhé.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Why does Mai leave early?',
            vi: 'Mai về sớm vì sao?'
          },
          ja: 'マイさんは どうして {早|はや}く {帰|かえ}りますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Her child\u0027s birthday', vi: 'Sinh nhật con' },
              ja: '{子|こ}どもの {誕|たん}{生|じょう}{日|び}ですから'
            },
            {
              id: 'b',
              label: { en: 'She has no time', vi: 'Không có thời gian' },
              ja: '{時|じ}{間|かん}が ありませんから'
            },
            {
              id: 'c',
              label: { en: 'She dislikes work', vi: 'Ghét công việc' },
              ja: '{仕|し}{事|ごと}が {好|す}きじゃ ありませんから'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What does Mai buy on the way home?',
            vi: 'Mai mua gì trên đường về?'
          },
          ja: '{帰|かえ}る とき {何|なに}を {買|か}いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A ticket', vi: 'Vé' },
              ja: '{切|きっ}{符|ぷ}'
            },
            { id: 'b', label: { en: 'A cake', vi: 'Bánh' }, ja: 'ケーキ' },
            {
              id: 'c',
              label: { en: 'A newspaper', vi: 'Báo' },
              ja: '{新|しん}{聞|ぶん}'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: {
            en: 'What time does Mai go home today?',
            vi: 'Mai về lúc mấy giờ hôm nay?'
          },
          ja: '{今日|きょう}は {何|なん}{時|じ}に {帰|かえ}りますか。',

          choices: [
            {
              id: 'a',
              label: { en: '4 o\u0027clock', vi: '4 giờ' },
              ja: '4{時|じ}'
            },
            {
              id: 'b',
              label: { en: '6 o\u0027clock', vi: '6 giờ' },
              ja: '6{時|じ}'
            },
            {
              id: 'c',
              label: { en: '8 o\u0027clock', vi: '8 giờ' },
              ja: '8{時|じ}'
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
      title: { en: 'Music genres', vi: 'Thể loại âm nhạc' },
      includeInQuiz: false,
      items: [
        {
          word: 'ポップス',
          partOfSpeech: 'noun',
          meaning: { en: 'pop music', vi: 'nhạc pop' }
        },
        {
          word: 'ロック',
          partOfSpeech: 'noun',
          meaning: { en: 'rock', vi: 'nhạc rock' }
        },
        {
          word: 'ジャズ',
          partOfSpeech: 'noun',
          meaning: { en: 'jazz', vi: 'nhạc jazz' }
        },
        {
          word: 'ラテン',
          partOfSpeech: 'noun',
          meaning: { en: 'Latin music', vi: 'nhạc Latin' }
        },
        {
          word: 'クラシック',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { en: 'adjective' },
          meaning: { en: 'classical', vi: 'classic - nhạc cổ điển' }
        },
        {
          word: '{民|みん}{謡|よう}',
          partOfSpeech: 'noun',
          meaning: { en: 'folk song', vi: 'dân ca' }
        },
        {
          word: '{演|えん}{歌|か}',
          partOfSpeech: 'noun',
          meaning: { en: 'enka (ballad)', vi: 'enka (dòng nhạc Nhật)' }
        },
        {
          word: 'ミュージカル',
          partOfSpeech: 'noun',
          meaning: { en: 'musical', vi: 'musical - nhạc kịch' }
        },
        {
          word: 'オペラ',
          partOfSpeech: 'noun',
          meaning: { en: 'opera', vi: 'opera' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Film genres', vi: 'Thể loại phim' },
      includeInQuiz: false,
      items: [
        {
          word: 'SF',
          partOfSpeech: 'noun',
          meaning: { en: 'science fiction (film)', vi: 'phim khoa học viễn tưởng' }
        },
        {
          word: 'ホラー',
          partOfSpeech: 'noun',
          meaning: { en: 'horror (film)', vi: 'horror - phim kinh dị' }
        },
        {
          word: 'アニメ',
          partOfSpeech: 'noun',
          meaning: { en: 'animation (film)', vi: 'animation - phim hoạt hình' }
        },
        {
          word: 'ドキュメンタリー',
          partOfSpeech: 'noun',
          meaning: { en: 'documentary (film)', vi: 'documentary - phim tài liệu' }
        },
        {
          word: '{恋|れん}{愛|あい}',
          partOfSpeech: 'noun',
          meaning: { en: 'romance (film)', vi: 'phim tình cảm' }
        },
        {
          word: 'ミステリー',
          partOfSpeech: 'noun',
          meaning: { en: 'mystery (film)', vi: 'mystery - phim trinh thám' }
        },
        {
          word: '{文|ぶん}{芸|げい}',
          partOfSpeech: 'noun',
          meaning: { en: 'literary drama (film)', vi: 'phim văn nghệ' }
        },
        {
          word: '{戦|せん}{争|そう}',
          partOfSpeech: 'noun',
          meaning: { en: 'war film', vi: 'phim chiến tranh' }
        },
        {
          word: 'アクション',
          partOfSpeech: 'noun',
          meaning: { en: 'action (film)', vi: 'action - phim hành động' }
        },
        {
          word: '{喜|き}{劇|げき}',
          partOfSpeech: 'noun',
          meaning: { en: 'comedy (film)', vi: 'phim hài, hài kịch' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Sports', vi: 'Thể thao' },
      includeInQuiz: false,
      items: [
        {
          word: 'ソフトボール',
          partOfSpeech: 'noun',
          meaning: { en: 'softball', vi: 'softball' }
        },
        {
          word: 'サッカー',
          partOfSpeech: 'noun',
          meaning: { en: 'soccer', vi: 'soccer - bóng đá' }
        },
        {
          word: 'ラグビー',
          partOfSpeech: 'noun',
          meaning: { en: 'rugby', vi: 'rugby - bóng bầu dục' }
        },
        {
          word: 'バレーボール',
          partOfSpeech: 'noun',
          meaning: { en: 'volleyball', vi: 'volleyball - bóng chuyền' }
        },
        {
          word: 'バスケットボール',
          partOfSpeech: 'noun',
          meaning: { en: 'basketball', vi: 'basketball - bóng rổ' }
        },
        {
          word: 'テニス',
          partOfSpeech: 'noun',
          meaning: { en: 'tennis', vi: 'tennis - quần vợt' }
        },
        {
          word: 'ボウリング',
          partOfSpeech: 'noun',
          meaning: { en: 'bowling', vi: 'bowling' }
        },
        {
          word: 'スキー',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'skiing', vi: 'ski - trượt tuyết' }
        },
        {
          word: 'スケート',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'skating', vi: 'skate - trượt băng' }
        },
        {
          word: '{野|や}{球|きゅう}',
          partOfSpeech: 'noun',
          meaning: { en: 'baseball', vi: 'bóng chày' }
        },
        {
          word: '{卓|たっ}{球|きゅう}',
          partOfSpeech: 'noun',
          meaning: { en: 'table tennis', vi: 'bóng bàn' }
        },
        {
          word: 'ピンポン',
          partOfSpeech: 'noun',
          meaning: { en: 'ping-pong', vi: 'ping-pong - bóng bàn' }
        },
        {
          word: '{相|す}{撲|もう}',
          partOfSpeech: 'noun',
          meaning: { en: 'sumo', vi: 'sumo' }
        },
        {
          word: '{柔|じゅう}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'judo', vi: 'judo' }
        },
        {
          word: '{剣|けん}{道|どう}',
          partOfSpeech: 'noun',
          meaning: { en: 'kendo', vi: 'kendo' }
        },
        {
          word: '{水|すい}{泳|えい}',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          meaning: { en: 'swimming', vi: 'bơi lội' }
        }
      ]
    }
  ]
};
