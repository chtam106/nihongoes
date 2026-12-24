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
      meaning: {
        en: 'to dislike (a na-adjective, though it ends in い)',
        vi: 'ghét, không thích (tính từ な, dù có い ở cuối)'
      }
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
        vi: 'món ăn, việc nấu ăn (~を します: nấu ăn)'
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
      meaning: { en: 'event ticket', vi: 'ticket - vé (hòa nhạc, xem phim...)' }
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
      meaning: { en: 'my husband (also しゅじん)', vi: 'chồng của tôi (cũng nói しゅじん)' }
    },
    {
      word: '{奥|おく}さん',
      partOfSpeech: 'noun',
      meaning: { en: "someone else's wife", vi: 'vợ (nói về vợ người khác)' }
    },
    {
      word: '{妻|つま}',
      partOfSpeech: 'noun',
      meaning: { en: 'my wife (also かない)', vi: 'vợ tôi (cũng nói かない)' }
    },
    {
      word: '{子|こ}ども',
      partOfSpeech: 'noun',
      meaning: { en: 'child', vi: 'con cái; trẻ em' }
    },
    {
      word: 'よく',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'well (understand); often (do)',
        vi: 'rõ, tốt (hiểu); hay, thường xuyên (làm)'
      }
    },
    {
      word: 'だいたい',
      partOfSpeech: 'adverb',
      meaning: { en: 'mostly, roughly', vi: 'đại khái, phần lớn' }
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
        vi: 'Tiếc quá, nhưng... / Rất tiếc là...'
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
      meaning: { en: 'Would you like to join me?', vi: 'Anh/Chị đi cùng tôi nhé?' }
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
      id: 'conv-lesson9-kabuki',
      title: { en: 'An invitation to kabuki', vi: 'Mời đi xem kabuki' },
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'yuki', name: 'ユキ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'ユキさん、{歌|か}{舞|ぶ}{伎|き}が {好|す}きですか。',
          meaning: { en: 'Yuki, do you like kabuki?', vi: 'Yuki, chị có thích kabuki không?' }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、{好|す}きです。',
          meaning: { en: 'Yes, I do.', vi: 'Vâng, tôi thích.' }
        },
        {
          speakerId: 'tom',
          ja: '{土|ど}{曜|よう}{日|び}の チケットが あります。いっしょに いかがですか。',
          meaning: {
            en: 'I have tickets for Saturday. Would you like to join me?',
            vi: 'Tôi có vé thứ Bảy. Chị đi cùng tôi nhé?'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ああ、{土|ど}{曜|よう}{日|び}は ちょっと……。',
          meaning: { en: 'Oh, Saturday is a bit...', vi: 'À, thứ Bảy thì hơi...' }
        },
        {
          speakerId: 'tom',
          ja: 'だめですか。',
          meaning: { en: 'You cannot make it?', vi: 'Không được à?' }
        },
        {
          speakerId: 'yuki',
          ja: '{残|ざん}{念|ねん}ですが、アルバイトが ありますから。また {今|こん}{度|ど} お{願|ねが}いします。',
          meaning: {
            en: 'I am sorry, but I have my part-time job. Another time, please.',
            vi: 'Tiếc quá, tôi có việc làm thêm. Hẹn anh lần sau vậy.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson9-hobbies',
      title: { en: 'Films and karaoke', vi: 'Phim và karaoke' },
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'リンさんは どんな {映|えい}{画|が}が {好|す}きですか。',
          meaning: { en: 'Lin, what kind of films do you like?', vi: 'Lin thích loại phim nào?' }
        },
        {
          speakerId: 'lin',
          ja: '{日|に}{本|ほん}の {映|えい}{画|が}が {好|す}きです。ケンさんは？',
          meaning: {
            en: 'I like Japanese films. How about you, Ken?',
            vi: 'Tôi thích phim Nhật. Còn Ken?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'アメリカの {映|えい}{画|が}が {好|す}きです。カラオケは どうですか。',
          meaning: {
            en: 'I like American films. How about karaoke?',
            vi: 'Tôi thích phim Mỹ. Còn karaoke thì sao?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'カラオケは あまり {好|す}きじゃ ありません。{歌|うた}が {下|へ}{手|た}ですから。',
          meaning: {
            en: 'I do not like karaoke very much. I am bad at singing.',
            vi: 'Karaoke thì tôi không thích lắm. Vì tôi hát kém.'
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
          ja: 'いいえ、あまり {上|じょう}{手|ず}じゃ ありません。マイさんは {絵|え}が {好|す}きですか。',
          meaning: {
            en: 'No, I am not very good. Do you like drawing, Mai?',
            vi: 'Không, tôi vẽ không giỏi lắm đâu. Mai có thích vẽ không?'
          }
        },
        {
          speakerId: 'mai',
          ja: 'はい、{好|す}きですが、{下|へ}{手|た}です。{漢|かん}{字|じ}も {下|へ}{手|た}です。',
          meaning: {
            en: 'Yes, I like it, but I am bad at it. I am bad at kanji too.',
            vi: 'Có, tôi thích nhưng vẽ kém. Chữ Hán tôi viết cũng kém.'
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
          ja: '{私|わたし}は {日|に}{本|ほん}{語|ご}の {辞|じ}{書|しょ}が あります。',
          meaning: { en: 'I have a Japanese dictionary.', vi: 'Tôi có từ điển tiếng Nhật.' }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}は イタリア{料|りょう}{理|り}',
          answer: 'が',
          after: ' {好|す}きです。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'I like Italian food.', vi: 'Tôi thích món Ý.' }
        },
        {
          before: '{私|わたし}は {日|に}{本|ほん}{語|ご}',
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
        en: 'Verbs such as あります (possession) and わかります, and na-adjectives such as {好|す}き, {嫌|きら}い, {上|じょう}{手|ず} and {下|へ}{手|た}, mark their object with が, not を. This が comes right after a noun, unlike the が meaning "but" in lesson 8, which comes after a whole sentence. In the negative, or when setting two things side by side, は often replaces が: カラオケは {好|す}きじゃ ありません. Do not say {上|じょう}{手|ず}です about yourself, since it sounds like boasting (the negative is fine).',
        vi: 'Các động từ như あります (sở hữu), わかります, và tính từ な như {好|す}き, {嫌|きら}い, {上|じょう}{手|ず}, {下|へ}{手|た} đánh dấu tân ngữ bằng が, không dùng を. が này đứng ngay sau danh từ, khác với が nghĩa là "nhưng" ở bài 8, đứng sau cả một câu. Trong câu phủ định, hoặc khi so hai thứ với nhau, hay dùng は thay cho が: カラオケは {好|す}きじゃ ありません. Không tự nói mình {上|じょう}{手|ず}です, vì nghe như khoe (phủ định thì được).'
      },

      examples: [
        {
          ja: '{私|わたし}は イタリア{料|りょう}{理|り}が {好|す}きです。',
          meaning: { en: 'I like Italian food.', vi: 'Tôi thích món Ý.' }
        },
        {
          ja: '{私|わたし}は {日|に}{本|ほん}{語|ご}が わかります。',
          meaning: { en: 'I understand Japanese.', vi: 'Tôi hiểu tiếng Nhật.' }
        },
        {
          ja: '{私|わたし}は {車|くるま}が あります。',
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
          en: 'Besides answering with an adjective as in lesson 8, you can name a specific item or category.',
          vi: 'Ngoài cách trả lời bằng tính từ như bài 8, có thể nêu một mục hoặc loại cụ thể.'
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
            vi: 'Tôi hoàn toàn không hiểu chữ Hán.'
          }
        }
      ],

      clozes: [
        {
          before: '{英|えい}{語|ご}が ',
          answer: 'よく',
          after: ' わかります。',
          distractors: ['あまり', '{全|ぜん}{然|ぜん}', 'たくさん'],
          meaning: { en: 'I understand English well.', vi: 'Tôi hiểu rõ tiếng Anh.' }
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
        en: 'Place these adverbs before the verb. {少|すこ}し, あまり and {全|ぜん}{然|ぜん} can also go before an adjective. These three show both degree ({少|すこ}し わかります: understand a little) and quantity ({少|すこ}し あります: have a little). だいたい and {少|すこ}し work in affirmative sentences; あまり and {全|ぜん}{然|ぜん} need a negative verb or adjective. よく takes both: よく わかりません is "do not understand well". よく わかります is "understand well", while よく します and よく {行|い}きます are "often do" and "often go". たくさん means a large amount and goes with あります and many other verbs (たくさん {食|た}べます).',
        vi: 'Đặt các phó từ này trước động từ. Riêng {少|すこ}し, あまり, {全|ぜん}{然|ぜん} còn đứng trước được tính từ. Ba từ này chỉ cả mức độ ({少|すこ}し わかります: hiểu một chút) lẫn số lượng ({少|すこ}し あります: có một ít). だいたい, {少|すこ}し dùng trong câu khẳng định, còn あまり, {全|ぜん}{然|ぜん} đi với thể phủ định của động từ và tính từ. よく dùng được cả hai: よく わかりません là "không hiểu rõ". よく わかります là "hiểu rõ", còn よく します, よく {行|い}きます là "hay làm", "hay đi". たくさん chỉ số lượng nhiều, đi với あります và nhiều động từ khác (たくさん {食|た}べます).'
      },

      examples: [
        {
          ja: '{英|えい}{語|ご}が よく わかります。',
          meaning: { en: 'I understand English well.', vi: 'Tôi hiểu rõ tiếng Anh.' }
        },
        {
          ja: '{友|とも}{達|だち}と よく テニスを します。',
          meaning: {
            en: 'I often play tennis with a friend.',
            vi: 'Tôi hay chơi quần vợt với bạn bè.'
          }
        },
        {
          ja: '{英|えい}{語|ご}が だいたい わかります。',
          meaning: {
            en: 'I understand most of the English.',
            vi: 'Tiếng Anh thì tôi hiểu đại khái.'
          }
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
          ja: '{今日|きょう}は {少|すこ}し {寒|さむ}いです。',
          meaning: { en: 'It is a little cold today.', vi: 'Hôm nay hơi lạnh.' }
        },
        {
          ja: 'この {本|ほん}は {全|ぜん}{然|ぜん} おもしろくないです。',
          meaning: {
            en: 'This book is not interesting at all.',
            vi: 'Quyển sách này không hay chút nào.'
          }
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
        en: 'The clause before から states the reason for what follows. Nouns and na-adjectives keep です before から: {誕|たん}{生|じょう}{日|び}ですから. You can also put から at the end of a sentence to give a reason alone; the translation often leaves out "because". After a whole sentence から means "because"; after a place or a time it means "from".',
        vi: 'Mệnh đề trước から là lý do cho phần sau. Danh từ và tính từ な phải có です trước から: {誕|たん}{生|じょう}{日|び}ですから. Cũng có thể đặt から ở cuối câu để chỉ nêu lý do, khi dịch thường không cần chữ "vì". から sau cả câu nghĩa là "vì", còn sau nơi chốn, giờ giấc nghĩa là "từ".'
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
            vi: 'Vì hôm qua tôi có việc bận. (trả lời câu "Sao hôm qua bạn không đến?")'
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
          before: '「{今日|きょう}は {早|はや}く {帰|かえ}ります。」「',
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
        en: 'どうして asks for a reason. To ask about something just mentioned, use どうしてですか without repeating the statement. After どうして, ～ませんか just means "do not ...?". It is not an invitation.',
        vi: 'どうして hỏi lý do. Muốn hỏi lý do của điều vừa nói thì chỉ cần どうしてですか, không nhắc lại cả câu. Sau どうして thì ～ませんか chỉ là câu hỏi "không ...?", không phải lời mời.'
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
            ja: '{今日|きょう}は {早|はや}く {帰|かえ}ります。',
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
              vi: 'Vì hôm nay là sinh nhật con tôi.'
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
      title: { en: 'Travel and music', vi: 'Du lịch và âm nhạc' },
      titleJa: '{旅|りょ}{行|こう}と {音|おん}{楽|がく}',

      lines: [
        {
          ja: '{私|わたし}は {旅|りょ}{行|こう}が {好|す}きです。',
          meaning: { en: 'I like traveling.', vi: 'Tôi thích du lịch.' }
        },
        {
          ja: '{友|とも}{達|だち}は スポーツが {好|す}きです。{野|や}{球|きゅう}を よく します。',
          meaning: {
            en: 'My friend likes sports. He often plays baseball.',
            vi: 'Bạn tôi thích thể thao. Bạn ấy hay chơi bóng chày.'
          }
        },
        {
          ja: '{私|わたし}は {野|や}{球|きゅう}が あまり {好|す}きじゃ ありません。',
          meaning: {
            en: 'I do not like baseball very much.',
            vi: 'Tôi không thích bóng chày lắm.'
          }
        },
        {
          ja: '{音|おん}{楽|がく}が {好|す}きですから、よく コンサートへ {行|い}きます。',
          meaning: {
            en: 'I like music, so I often go to concerts.',
            vi: 'Tôi thích âm nhạc nên hay đi nghe hòa nhạc.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What does the speaker like?',
            vi: 'Người nói thích gì?'
          },
          ja: '{何|なに}が {好|す}きですか。',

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
            vi: 'Bạn của người nói hay chơi môn thể thao nào?'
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
            en: 'Where does the speaker often go?',
            vi: 'Người nói hay đi đâu?'
          },
          ja: 'よく どこへ {行|い}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'To concerts', vi: 'Đi nghe hòa nhạc' },
              ja: 'コンサート'
            },
            {
              id: 'b',
              label: { en: 'To karaoke', vi: 'Đi karaoke' },
              ja: 'カラオケ'
            },
            {
              id: 'c',
              label: { en: 'To kabuki', vi: 'Đi xem kabuki' },
              ja: '{歌|か}{舞|ぶ}{伎|き}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson9-language',
      title: { en: 'Learning Japanese', vi: 'Học tiếng Nhật' },
      titleJa: '{日|に}{本|ほん}{語|ご}と {漢|かん}{字|じ}',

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
          ja: 'ひらがなと カタカナは よく わかります。',
          meaning: {
            en: 'He understands hiragana and katakana well.',
            vi: 'Hiragana và katakana thì anh ấy hiểu rõ.'
          }
        },
        {
          ja: '{漢|かん}{字|じ}は {難|むずか}しいですから、{毎|まい}{晩|ばん} {勉|べん}{強|きょう}します。',
          meaning: {
            en: 'Kanji is difficult, so he studies it every evening.',
            vi: 'Chữ Hán khó nên tối nào anh ấy cũng học.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Does Tom understand Japanese well?',
            vi: 'Tom có hiểu rõ tiếng Nhật không?'
          },
          ja: 'トムさんは {日|に}{本|ほん}{語|ご}が よく わかりますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'No, a little', vi: 'Không, chỉ hiểu một chút' },
              ja: 'いいえ、{少|すこ}し わかります'
            },
            {
              id: 'b',
              label: { en: 'Yes, very well', vi: 'Có, hiểu rất rõ' },
              ja: 'はい、とても よく わかります'
            },
            {
              id: 'c',
              label: { en: 'No, not at all', vi: 'Không, hoàn toàn không hiểu' },
              ja: 'いいえ、{全|ぜん}{然|ぜん} わかりません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What does Tom study every evening?',
            vi: 'Tối nào Tom cũng học gì?'
          },
          ja: '{毎|まい}{晩|ばん} {何|なに}を {勉|べん}{強|きょう}しますか。',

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
              label: { en: 'English', vi: 'Tiếng Anh' },
              ja: '{英|えい}{語|ご}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson9-early',
      title: { en: 'A birthday', vi: 'Sinh nhật' },
      titleJa: '{子|こ}どもの {誕|たん}{生|じょう}{日|び}',

      lines: [
        {
          ja: '{私|わたし}は いつも 6{時|じ}に {帰|かえ}ります。',
          meaning: { en: 'I always go home at 6.', vi: 'Ngày nào tôi cũng về lúc 6 giờ.' }
        },
        {
          ja: '{今日|きょう}は {子|こ}どもの {誕|たん}{生|じょう}{日|び}ですから、4{時|じ}に {帰|かえ}ります。',
          meaning: {
            en: 'Today is my child\u0027s birthday, so I am going home at 4.',
            vi: 'Hôm nay là sinh nhật con nên tôi về lúc 4 giờ.'
          }
        },
        {
          ja: 'これから プレゼントを {買|か}います。',
          meaning: {
            en: 'I am going to buy a present now.',
            vi: 'Bây giờ tôi đi mua quà.'
          }
        },
        {
          ja: '{子|こ}どもは {絵|え}が {好|す}きですから、{本|ほん}と {鉛|えん}{筆|ぴつ}を あげます。',
          meaning: {
            en: 'My child likes drawing, so I will give a book and pencils.',
            vi: 'Con tôi thích vẽ nên tôi sẽ tặng cháu sách và bút chì.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Why is the speaker going home early today?',
            vi: 'Hôm nay người nói về sớm vì sao?'
          },
          ja: '{今日|きょう}は どうして {早|はや}く {帰|かえ}りますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A child\u0027s birthday', vi: 'Sinh nhật con' },
              ja: '{子|こ}どもの {誕|たん}{生|じょう}{日|び}ですから'
            },
            {
              id: 'b',
              label: { en: 'No time', vi: 'Không có thời gian' },
              ja: '{時|じ}{間|かん}が ありませんから'
            },
            {
              id: 'c',
              label: { en: 'Dislikes the work', vi: 'Không thích công việc' },
              ja: '{仕|し}{事|ごと}が {好|す}きじゃ ありませんから'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What is the speaker going to buy now?',
            vi: 'Bây giờ người nói đi mua gì?'
          },
          ja: 'これから {何|なに}を {買|か}いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'A ticket', vi: 'Vé' },
              ja: '{切|きっ}{符|ぷ}'
            },
            { id: 'b', label: { en: 'A present', vi: 'Quà' }, ja: 'プレゼント' },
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
            en: 'What time does the speaker go home today?',
            vi: 'Hôm nay người nói về lúc mấy giờ?'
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
          word: '{恋|れん}{愛|あい}{映|えい}{画|が}',
          partOfSpeech: 'noun',
          meaning: { en: 'romance (film)', vi: 'phim tình cảm' }
        },
        {
          word: 'ミステリー',
          partOfSpeech: 'noun',
          meaning: { en: 'mystery (film)', vi: 'mystery - phim trinh thám' }
        },
        {
          word: '{文|ぶん}{芸|げい}{映|えい}{画|が}',
          partOfSpeech: 'noun',
          meaning: { en: 'film based on a literary work', vi: 'phim dựa trên tác phẩm văn học' }
        },
        {
          word: '{戦|せん}{争|そう}{映|えい}{画|が}',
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
          meaning: { en: 'softball', vi: 'softball - bóng mềm' }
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
          meaning: { en: 'ping-pong', vi: 'ping-pong - bóng bàn (cách gọi thân mật)' }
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
