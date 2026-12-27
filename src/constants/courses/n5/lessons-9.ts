import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 9 (好き/嫌い/上手/下手, が object, から, どうして). */
export const n5Lesson9: Lesson = {
  id: 'lesson-9',
  number: 9,
  title: 'Tôi thích món ăn Nhật Bản',
  focus: 'Nói thích, ghét hoặc giỏi việc gì với が, và nêu lý do bằng から và どうして.',
  vocab: [
    {
      word: 'わかります',
      partOfSpeech: 'verb',
      meaning: 'hiểu, nắm được'
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: 'có (sở hữu)'
    },
    {
      word: '{好|す}き [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: 'thích'
    },
    {
      word: '{嫌|きら}い [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: 'ghét, không thích (tính từ な, dù có い ở cuối)'
    },
    {
      word: '{上|じょう}{手|ず} [な]',
      partOfSpeech: 'adjective',
      meaning: 'giỏi, khéo'
    },
    {
      word: '{下|へ}{手|た} [な]',
      partOfSpeech: 'adjective',
      meaning: 'kém, dở'
    },
    {
      word: '{飲|の}み{物|もの}',
      partOfSpeech: 'noun',
      meaning: 'đồ uống'
    },
    {
      word: '{料|りょう}{理|り}',
      partOfSpeech: 'noun',
      meaning: 'món ăn, việc nấu ăn (~を します: nấu ăn)'
    },
    {
      word: 'スポーツ',
      partOfSpeech: 'noun',
      meaning: 'sports - thể thao (~を します: chơi thể thao)'
    },
    {
      word: '{野|や}{球|きゅう}',
      partOfSpeech: 'noun',
      meaning: 'bóng chày (~を します: chơi bóng chày)'
    },
    {
      word: 'ダンス',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: 'dance - nhảy, khiêu vũ (~を します: nhảy, khiêu vũ)'
    },
    {
      word: '{旅|りょ}{行|こう}',
      partOfSpeech: 'noun',
      meaning: 'du lịch, chuyến du lịch (~[を] します: đi du lịch)'
    },
    {
      word: '{音|おん}{楽|がく}',
      partOfSpeech: 'noun',
      meaning: 'âm nhạc'
    },
    {
      word: '{歌|うた}',
      partOfSpeech: 'noun',
      meaning: 'bài hát'
    },
    {
      word: 'クラシック',
      partOfSpeech: 'noun',
      meaning: 'classic - nhạc cổ điển'
    },
    {
      word: 'ジャズ',
      partOfSpeech: 'noun',
      meaning: 'nhạc jazz'
    },
    {
      word: 'コンサート',
      partOfSpeech: 'noun',
      meaning: 'concert - buổi hòa nhạc'
    },
    {
      word: 'カラオケ',
      partOfSpeech: 'noun',
      meaning: 'karaoke'
    },
    {
      word: '{歌|か}{舞|ぶ}{伎|き}',
      partOfSpeech: 'noun',
      meaning: 'kabuki (kịch truyền thống Nhật)'
    },
    {
      word: '{絵|え}',
      partOfSpeech: 'noun',
      meaning: 'tranh, hội họa'
    },
    {
      word: '{字|じ}',
      partOfSpeech: 'noun',
      meaning: 'chữ viết'
    },
    {
      word: '{漢|かん}{字|じ}',
      partOfSpeech: 'noun',
      meaning: 'chữ Hán'
    },
    {
      word: 'ひらがな',
      partOfSpeech: 'noun',
      meaning: 'chữ Hiragana'
    },
    {
      word: 'カタカナ',
      partOfSpeech: 'noun',
      meaning: 'chữ Katakana'
    },
    {
      word: 'ローマ{字|じ}',
      partOfSpeech: 'noun',
      meaning: 'chữ La Mã'
    },
    {
      word: '{細|こま}かいお{金|かね}',
      partOfSpeech: 'noun',
      meaning: 'tiền lẻ'
    },
    {
      word: 'チケット',
      partOfSpeech: 'noun',
      meaning: 'ticket - vé (hòa nhạc, xem phim, ...)'
    },
    {
      word: '{時|じ}{間|かん}',
      partOfSpeech: 'noun',
      meaning: 'thời gian'
    },
    {
      word: '{用|よう}{事|じ}',
      partOfSpeech: 'noun',
      meaning: 'việc bận, công chuyện'
    },
    {
      word: '{約|やく}{束|そく}',
      partOfSpeech: 'noun',
      meaning: 'cuộc hẹn, lời hứa (~[を] します: hứa, hẹn)'
    },
    {
      word: 'アルバイト',
      partOfSpeech: 'noun',
      meaning: 'việc làm thêm (~を します: làm thêm)'
    },
    {
      word: 'ご{主|しゅ}{人|じん}',
      partOfSpeech: 'noun',
      meaning: 'chồng (nói về chồng người khác)'
    },
    {
      word: '{夫|おっと}',
      partOfSpeech: 'noun',
      meaning: 'chồng tôi (cũng nói しゅじん)'
    },
    {
      word: '{奥|おく}さん',
      partOfSpeech: 'noun',
      meaning: 'vợ (nói về vợ người khác)'
    },
    {
      word: '{妻|つま}',
      partOfSpeech: 'noun',
      meaning: 'vợ tôi (cũng nói かない)'
    },
    {
      word: '{子|こ}ども',
      partOfSpeech: 'noun',
      meaning: 'con cái; trẻ em'
    },
    {
      word: 'よく',
      partOfSpeech: 'adverb',
      meaning: 'rõ, tốt (hiểu); hay, thường xuyên (làm)'
    },
    {
      word: 'だいたい',
      partOfSpeech: 'adverb',
      meaning: 'đại khái, phần lớn'
    },
    {
      word: 'たくさん',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'determiner',
      meaning: 'nhiều (nói kèm hành động: ăn nhiều, có nhiều)'
    },
    {
      word: '{少|すこ}し',
      partOfSpeech: 'adverb',
      meaning: 'một chút, một ít (lượng nhỏ, dùng cả khi viết)'
    },
    {
      word: '{全|ぜん}{然|ぜん}',
      partOfSpeech: 'adverb',
      meaning: 'hoàn toàn không (với phủ định)'
    },
    {
      word: '{早|はや}く／{速|はや}く',
      reading: 'はやく',
      partOfSpeech: 'adverb',
      meaning: 'sớm; nhanh (nói kèm hành động: dậy sớm, chạy nhanh)'
    },
    {
      word: '～から',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: 'vì ~'
    },
    {
      word: 'どうして',
      partOfSpeech: 'adverb',
      meaning: 'tại sao'
    }
  ],
  phrases: [
    {
      word: '{貸|か}してください。',
      partOfSpeech: 'expression',
      meaning: 'Cho tôi mượn với.'
    },
    {
      word: 'いいですよ。',
      partOfSpeech: 'expression',
      meaning: 'Được chứ. / Được ạ.'
    },
    {
      word: '{残|ざん}{念|ねん}ですが。',
      partOfSpeech: 'expression',
      meaning: 'Tiếc quá, nhưng... / Rất tiếc là...'
    },
    {
      word: 'ああ。',
      partOfSpeech: 'interjection',
      meaning: 'À. / Ôi.'
    },
    {
      word: 'いっしょにいかがですか？',
      partOfSpeech: 'expression',
      meaning: 'Anh/Chị đi cùng tôi nhé?'
    },
    {
      word: 'ちょっと……',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'interjection',
      meaning: 'À thì... (từ chối khéo một lời mời)'
    },
    {
      word: 'だめですか？',
      partOfSpeech: 'expression',
      meaning: 'Không được à?'
    },
    {
      word: 'また{今|こん}{度|ど}お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: 'Hẹn anh/chị lần sau vậy. (cách từ chối khéo)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson9-kabuki',
      title: 'Mời đi xem kabuki',
      speakers: [
        { id: 'tom', name: 'トム', gender: 'male' },
        { id: 'yuki', name: 'ユキ', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'ユキさん、{歌|か}{舞|ぶ}{伎|き}が{好|す}きですか？',
          meaning: 'Yuki, bạn có thích kabuki không?'
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、{好|す}きです。',
          meaning: 'Vâng, tôi thích.'
        },
        {
          speakerId: 'tom',
          ja: '{土|ど}{曜|よう}{日|び}のチケットがあります。いっしょにいかがですか？',
          meaning: 'Tôi có vé xem hôm thứ bảy. Bạn đi cùng tôi nhé?'
        },
        {
          speakerId: 'yuki',
          ja: 'ああ、{土|ど}{曜|よう}{日|び}はちょっと……。',
          meaning: 'À, thứ bảy thì hơi khó...'
        },
        {
          speakerId: 'tom',
          ja: 'だめですか？',
          meaning: 'Không được à?'
        },
        {
          speakerId: 'yuki',
          ja: '{残|ざん}{念|ねん}ですが、アルバイトがありますから。また{今|こん}{度|ど}お{願|ねが}いします。',
          meaning: 'Tiếc quá, tôi có ca làm thêm. Hẹn bạn lần sau vậy.'
        }
      ]
    },
    {
      id: 'conv-lesson9-hobbies',
      title: 'Phim và karaoke',
      speakers: [
        { id: 'ken', name: 'ケン', gender: 'male' },
        { id: 'lin', name: 'リン', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'リンさんはどんな{映|えい}{画|が}が{好|す}きですか？',
          meaning: 'Lin thích loại phim nào?'
        },
        {
          speakerId: 'lin',
          ja: '{日|に}{本|ほん}の{映|えい}{画|が}が{好|す}きです。ケンさんは？',
          meaning: 'Tôi thích phim Nhật. Còn Ken?'
        },
        {
          speakerId: 'ken',
          ja: 'アメリカの{映|えい}{画|が}が{好|す}きです。カラオケはどうですか？',
          meaning: 'Tôi thích phim Mỹ. Còn karaoke thì sao?'
        },
        {
          speakerId: 'lin',
          ja: 'カラオケはあまり{好|す}きじゃありません。',
          meaning: 'Karaoke thì tôi không thích lắm.'
        },
        {
          speakerId: 'ken',
          ja: 'どうしてですか？',
          meaning: 'Tại sao vậy?'
        },
        {
          speakerId: 'lin',
          ja: '{歌|うた}が{下|へ}{手|た}ですから、{全|ぜん}{然|ぜん}{行|い}きません。',
          meaning: 'Tôi hát kém nên chẳng đi bao giờ.'
        }
      ]
    },
    {
      id: 'conv-lesson9-skills',
      title: 'Vẽ và chữ Hán',
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'アレックスさんは{絵|え}が{上|じょう}{手|ず}ですね。',
          meaning: 'Alex vẽ giỏi nhỉ.'
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、あまり{上|じょう}{手|ず}じゃありません。マイさんは{絵|え}が{好|す}きですか？',
          meaning: 'Không, tôi vẽ không giỏi lắm đâu. Mai có thích vẽ không?'
        },
        {
          speakerId: 'mai',
          ja: 'はい、{好|す}きですが、{下|へ}{手|た}です。{漢|かん}{字|じ}も{下|へ}{手|た}です。',
          meaning: 'Có, tôi thích nhưng vẽ kém. Chữ Hán tôi viết cũng xấu.'
        },
        {
          speakerId: 'alex',
          ja: '{私|わたし}もです。ひらがなはよくわかりますが、{漢|かん}{字|じ}は{全|ぜん}{然|ぜん}わかりません。',
          meaning: 'Tôi cũng vậy. Hiragana thì tôi nắm rõ, nhưng chữ Hán thì chẳng biết gì cả.'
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
          ja: 'マリアさんは{料|りょう}{理|り}が{上|じょう}{手|ず}です。',
          meaning: 'Chị Maria nấu ăn giỏi.'
        },
        {
          ja: '{私|わたし}は{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}があります。',
          meaning: 'Tôi có từ điển tiếng Nhật.'
        }
      ],

      clozes: [
        {
          before: '{私|わたし}はイタリア{料|りょう}{理|り}',
          answer: 'が',
          after: '{好|す}きです。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Tôi thích món Ý.'
        },
        {
          before: '{私|わたし}は{日|に}{本|ほん}{語|ご}',
          answer: 'が',
          after: 'わかります。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Tôi hiểu tiếng Nhật.'
        },
        {
          before: 'カリナさんは{絵|え}',
          answer: 'が',
          after: '{上|じょう}{手|ず}です。',
          distractors: ['を', 'に', 'で'],
          meaning: 'Chị Karina vẽ giỏi.'
        }
      ],
      title: 'Trợ từ が với một số động từ và tính từ',
      explanation:
        'Các động từ như あります (sở hữu), わかります, và tính từ な như {好|す}き, {嫌|きら}い, {上|じょう}{手|ず}, {下|へ}{手|た} đánh dấu tân ngữ bằng が, không dùng を. が này đứng ngay sau danh từ, khác với が nghĩa là "nhưng" ở bài 8, đứng sau cả một câu. Trong câu phủ định, hoặc khi so hai thứ với nhau, hay dùng は thay cho が: カラオケは {好|す}きじゃ ありません. Không tự nói mình {上|じょう}{手|ず}です, vì nghe như khoe (phủ định thì được).',

      examples: [
        {
          ja: '{私|わたし}はイタリア{料|りょう}{理|り}が{好|す}きです。',
          meaning: 'Tôi thích món Ý.'
        },
        {
          ja: '{私|わたし}は{日|に}{本|ほん}{語|ご}がわかります。',
          meaning: 'Tôi hiểu tiếng Nhật.'
        },
        { ja: '{私|わたし}は{車|くるま}があります。', meaning: 'Tôi có ô tô.' },
        {
          ja: 'カリナさんは{絵|え}が{上|じょう}{手|ず}です。',
          meaning: 'Chị Karina vẽ giỏi.'
        }
      ],
      answers: {
        examples: [
          {
            ja: 'お{酒|さけ}が{好|す}きですか？',
            meaning: 'Chị có thích rượu không?',

            dialogueGroup: 'qa-9-1-1',
            speaker: { name: '鈴木', gender: 'male' }
          },
          {
            ja: 'いいえ、{好|す}きじゃありません。',
            meaning: 'Không, tôi không thích.',

            dialogueGroup: 'qa-9-1-1',
            speaker: { name: 'キム', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'どんな N が {好|す}きですか',
      flashcardSentences: [
        {
          ja: 'どんな{音|おん}{楽|がく}が{好|す}きですか？',
          meaning: 'Bạn thích loại nhạc nào?'
        },
        { ja: 'ジャズが{好|す}きです。', meaning: 'Tôi thích nhạc jazz.' }
      ],

      clozes: [
        {
          before: '',
          answer: 'どんな',
          after: 'スポーツが{好|す}きですか？',
          distractors: ['どう', 'どれ', 'どこ'],
          meaning: 'Bạn thích môn thể thao nào?'
        },
        {
          before: 'どんな{音|おん}{楽|がく}',
          answer: 'が',
          after: '{好|す}きですか？',
          distractors: ['を', 'に', 'で'],
          meaning: 'Bạn thích loại nhạc nào?'
        },
        {
          before:
            '「どんな{料|りょう}{理|り}が{好|す}きですか？」「{日|に}{本|ほん}{料|りょう}{理|り}が',
          answer: '{好|す}きです',
          after: '。」',
          distractors: ['{嫌|きら}いです', '{好|す}きじゃありません', '{上|じょう}{手|ず}です'],
          meaning: 'Bạn thích món gì? - Tôi thích món Nhật.'
        }
      ],
      title: 'Thích loại ~ nào?',
      explanation: 'Hỏi bằng どんな + danh từ + が {好|す}きですか.',

      examples: [],
      answers: {
        explanation:
          'Ngoài cách trả lời bằng tính từ như bài 8, có thể nêu một mục hoặc loại cụ thể.',
        examples: [
          {
            ja: 'どんなスポーツが{好|す}きですか？',
            meaning: 'Bạn thích môn thể thao nào?',

            dialogueGroup: 'qa-9-2-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'サッカーが{好|す}きです。',
            meaning: 'Tôi thích bóng đá.',

            dialogueGroup: 'qa-9-2-1',
            speaker: { name: 'トム', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'よく / だいたい / たくさん / {少|すこ}し / あまり / {全|ぜん}{然|ぜん}',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が{少|すこ}しわかります。',
          meaning: 'Tôi hiểu tiếng Nhật một chút.'
        },
        {
          ja: '{時|じ}{間|かん}があまりありません。',
          meaning: 'Tôi không có nhiều thời gian lắm.'
        },
        {
          ja: '{漢|かん}{字|じ}が{全|ぜん}{然|ぜん}わかりません。',
          meaning: 'Tôi hoàn toàn không biết chữ Hán.'
        }
      ],

      clozes: [
        {
          before: '{英|えい}{語|ご}が',
          answer: 'よく',
          after: 'わかります。',
          distractors: ['あまり', '{全|ぜん}{然|ぜん}', 'たくさん'],
          meaning: 'Tôi hiểu rõ tiếng Anh.'
        },
        {
          before: '{英|えい}{語|ご}が',
          answer: '{全|ぜん}{然|ぜん}',
          after: 'わかりません。',
          distractors: ['よく', '{少|すこ}し', 'たくさん'],
          meaning: 'Tôi hoàn toàn không hiểu tiếng Anh.'
        },
        {
          before: 'お{金|かね}が',
          answer: 'たくさん',
          after: 'あります。',
          distractors: ['あまり', '{全|ぜん}{然|ぜん}', 'よく'],
          meaning: 'Tôi có nhiều tiền.'
        }
      ],
      title: 'Phó từ mức độ và số lượng',
      explanation:
        'Đặt các phó từ này trước động từ. Riêng {少|すこ}し, あまり, {全|ぜん}{然|ぜん} còn đứng trước được tính từ. Ba từ này chỉ cả mức độ ({少|すこ}し わかります: hiểu một chút) lẫn số lượng ({少|すこ}し あります: có một ít). だいたい, {少|すこ}し dùng trong câu khẳng định, còn あまり, {全|ぜん}{然|ぜん} đi với thể phủ định của động từ và tính từ. よく dùng được cả hai: よく わかりません là "không hiểu rõ". よく わかります là "hiểu rõ", còn よく します, よく {行|い}きます là "hay làm", "hay đi". たくさん chỉ số lượng nhiều, đi với あります và nhiều động từ khác (たくさん {食|た}べます).',

      examples: [
        { ja: '{英|えい}{語|ご}がよくわかります。', meaning: 'Tôi hiểu rõ tiếng Anh.' },
        {
          ja: '{友|とも}{達|だち}とよくテニスをします。',
          meaning: 'Tôi hay chơi quần vợt với bạn bè.'
        },
        {
          ja: '{英|えい}{語|ご}がだいたいわかります。',
          meaning: 'Tiếng Anh thì tôi hiểu đại khái.'
        },
        {
          ja: '{英|えい}{語|ご}が{少|すこ}しわかります。',
          meaning: 'Tôi hiểu tiếng Anh một chút.'
        },
        {
          ja: '{英|えい}{語|ご}があまりわかりません。',
          meaning: 'Tôi không hiểu tiếng Anh lắm.'
        },
        { ja: 'お{金|かね}がたくさんあります。', meaning: 'Tôi có nhiều tiền.' },
        {
          ja: '{今日|きょう}は{少|すこ}し{寒|さむ}いです。',
          meaning: 'Hôm nay hơi lạnh.'
        },
        {
          ja: 'この{本|ほん}は{全|ぜん}{然|ぜん}おもしろくないです。',
          meaning: 'Quyển sách này không hay chút nào.'
        },
        {
          ja: 'お{金|かね}が{全|ぜん}{然|ぜん}ありません。',
          meaning: 'Tôi không có đồng nào cả.'
        }
      ]
    },
    {
      pattern: '～から、～',
      flashcardSentences: [
        {
          ja: '{用|よう}{事|じ}がありますから、{早|はや}く{帰|かえ}ります。',
          meaning: 'Vì có việc bận nên tôi về sớm. (nêu lý do trực tiếp, chủ quan)'
        }
      ],
      clozes: [
        {
          before: '{時|じ}{間|かん}がありません',
          answer: 'から',
          after: '、{新|しん}{聞|ぶん}を{読|よ}みません。',
          distractors: ['が', 'と', 'も'],
          meaning: 'Vì không có thời gian nên tôi không đọc báo.'
        },
        {
          before: '{用|よう}{事|じ}があります',
          answer: 'から',
          after: '、{早|はや}く{帰|かえ}ります。',
          distractors: ['が', 'と', 'も'],
          meaning: 'Vì có việc bận nên tôi về sớm.'
        },
        {
          before:
            '「{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みますか？」「いいえ、{読|よ}みません。{時|じ}{間|かん}がありません',
          answer: 'から',
          after: '。」',
          distractors: ['が', 'ね', 'よ'],
          meaning: 'Bạn có đọc báo mỗi sáng không? - Không, tôi không đọc. Tôi không có thời gian.'
        }
      ],
      title: 'Lý do với から (giữa câu)',
      explanation:
        'Mệnh đề trước から là lý do cho phần sau. Danh từ và tính từ な phải có です trước から: {誕|たん}{生|じょう}{日|び}ですから. Cũng có thể đặt から ở cuối câu để chỉ nêu lý do, khi dịch thường không cần chữ "vì". から sau cả câu nghĩa là "vì", còn sau nơi chốn, giờ giấc nghĩa là "từ".',
      examples: [
        {
          ja: '{時|じ}{間|かん}がありませんから、{新|しん}{聞|ぶん}を{読|よ}みません。',
          meaning: 'Vì không có thời gian nên tôi không đọc báo.'
        }
      ],
      answers: {
        examples: [
          {
            ja: '{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みますか？',
            meaning: 'Anh có đọc báo mỗi sáng không?',

            dialogueGroup: 'qa-9-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{読|よ}みません。{時|じ}{間|かん}がありませんから。',
            meaning: 'Không, tôi không đọc. Tôi không có thời gian.',

            dialogueGroup: 'qa-9-4-1',
            speaker: { name: 'ミラー', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'どうして',
      flashcardSentences: [
        {
          ja: 'どうして、きのう{来|き}ませんでしたか？',
          meaning: 'Sao hôm qua bạn không đến? (cách hỏi lý do thông dụng nhất)'
        },
        {
          ja: '{用|よう}{事|じ}がありましたから。',
          meaning: 'Vì hôm qua tôi có việc bận. (trả lời câu "Sao hôm qua bạn không đến?")'
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どうして',
          after: '{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みませんか？',
          distractors: ['どう', 'どんな', 'どこ'],
          meaning: 'Tại sao buổi sáng bạn không đọc báo?'
        },
        {
          before: '「{今日|きょう}は{早|はや}く{帰|かえ}ります。」「',
          answer: 'どうして',
          after: 'ですか？」',
          distractors: ['どう', 'どこ', 'いつ'],
          meaning: 'Hôm nay tôi về sớm. - Tại sao vậy?'
        },
        {
          before:
            '「どうして{早|はや}く{帰|かえ}りますか？」「{子|こ}どもの{誕|たん}{生|じょう}{日|び}です',
          answer: 'から',
          after: '。」',
          distractors: ['が', 'ね', 'と'],
          meaning: 'Tại sao bạn về sớm? - Vì hôm nay là sinh nhật con tôi.'
        }
      ],
      title: 'Hỏi tại sao (どうして)',
      explanation:
        'どうして hỏi lý do. Muốn hỏi lý do của điều vừa nói thì chỉ cần どうしてですか, không nhắc lại cả câu. Sau どうして thì ～ませんか chỉ là câu hỏi "không ...?", không phải lời mời.',
      examples: [],
      answers: {
        explanation: 'Trả lời bằng mệnh đề lý do kết thúc bằng から.',
        examples: [
          {
            ja: 'どうして{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みませんか？',
            meaning: 'Tại sao buổi sáng anh không đọc báo?',

            dialogueGroup: 'qa-9-5-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{時|じ}{間|かん}がありませんから。',
            meaning: 'Vì tôi không có thời gian.',

            dialogueGroup: 'qa-9-5-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: '{今日|きょう}は{早|はや}く{帰|かえ}ります。',
            meaning: 'Hôm nay tôi về sớm.',

            dialogueGroup: 'qa-9-5-2',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: 'どうしてですか？',
            meaning: 'Tại sao vậy?',
            dialogueGroup: 'qa-9-5-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: '{子|こ}どもの{誕|たん}{生|じょう}{日|び}ですから。',
            meaning: 'Vì hôm nay là sinh nhật con tôi.',

            dialogueGroup: 'qa-9-5-2',
            speaker: { name: '山田', gender: 'male' }
          }
        ]
      }
    }
  ]
};
