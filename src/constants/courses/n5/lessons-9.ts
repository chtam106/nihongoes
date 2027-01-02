import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 9 (好き/嫌い/上手/下手, が object, から, どうして). */
export const n5Lesson9: Lesson<Bilingual> = {
  id: 'lesson-9',
  number: 9,
  title: {
    vi: 'Tôi thích món ăn Nhật Bản',
    en: 'I like Japanese food'
  },
  focus: {
    vi: 'Nói thích, ghét hoặc giỏi việc gì với が, hỏi lý do bằng どうして và trả lời bằng から.',
    en: 'Use が to say what you like, dislike or are good at, どうして to ask why, and から to answer.'
  },
  vocab: [
    {
      word: 'わかります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hiểu, nắm được',
        en: 'to understand'
      }
    },
    {
      word: 'あります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có (sở hữu)',
        en: 'to have (possession)'
      }
    },
    {
      word: '{好|す}き [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'thích',
        en: 'to like'
      }
    },
    {
      word: '{嫌|きら}い [な]',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'ghét, không thích (tính từ な, dù có い ở cuối)',
        en: 'to dislike, to hate (a な-adjective, even though it ends in い)'
      }
    },
    {
      word: '{上手|じょうず} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'giỏi, khéo (hát, vẽ, nấu ăn, ...)',
        en: 'good at, skillful (singing, drawing, cooking, ...)'
      }
    },
    {
      word: '{下手|へた} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'kém, dở (hát, vẽ, nấu ăn, ...)',
        en: 'bad at, poor at (singing, drawing, cooking, ...)'
      }
    },
    {
      word: '{飲|の}み{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đồ uống',
        en: 'drink, beverage'
      }
    },
    {
      word: '{料|りょう}{理|り}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'món ăn, việc nấu ăn (〜を します: nấu ăn)',
        en: 'dish, cuisine, cooking (〜を します: to cook)'
      }
    },
    {
      word: 'スポーツ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sports - thể thao (〜を します: chơi thể thao)',
        en: 'sports (〜を します: to play sports)'
      }
    },
    {
      word: '{野|や}{球|きゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bóng chày (〜を します: chơi bóng chày)',
        en: 'baseball (〜を します: to play baseball)'
      }
    },
    {
      word: 'ダンス',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'dance - nhảy, khiêu vũ (〜を します: nhảy, khiêu vũ)',
        en: 'dance, dancing (〜を します: to dance)'
      }
    },
    {
      word: '{旅|りょ}{行|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'du lịch, chuyến du lịch (〜[を] します: đi du lịch)',
        en: 'travel, trip (〜[を] します: to travel, to take a trip)'
      }
    },
    {
      word: '{音|おん}{楽|がく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'âm nhạc',
        en: 'music'
      }
    },
    {
      word: '{歌|うた}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bài hát',
        en: 'song'
      }
    },
    {
      word: 'クラシック',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'classic - nhạc cổ điển',
        en: 'classical music'
      }
    },
    {
      word: 'ジャズ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhạc jazz',
        en: 'jazz'
      }
    },
    {
      word: 'コンサート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'concert - buổi hòa nhạc',
        en: 'concert'
      }
    },
    {
      word: 'カラオケ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'karaoke',
        en: 'karaoke'
      }
    },
    {
      word: '{歌|か}{舞|ぶ}{伎|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kabuki (kịch truyền thống Nhật)',
        en: 'kabuki (traditional Japanese theater)'
      }
    },
    {
      word: '{絵|え}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tranh, hội họa',
        en: 'picture, drawing, painting'
      }
    },
    {
      word: '{字|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chữ viết',
        en: 'letter, character (in writing)'
      }
    },
    {
      word: '{漢|かん}{字|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chữ Hán',
        en: 'kanji'
      }
    },
    {
      word: 'ひらがな',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chữ hiragana',
        en: 'hiragana'
      }
    },
    {
      word: 'カタカナ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chữ katakana',
        en: 'katakana'
      }
    },
    {
      word: 'ローマ{字|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chữ romaji (chữ cái Latinh)',
        en: 'romaji (the Latin alphabet)'
      }
    },
    {
      word: '{細|こま}かいお{金|かね}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền lẻ',
        en: 'small change'
      }
    },
    {
      word: 'チケット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ticket - vé (hòa nhạc, xem phim, ...)',
        en: 'ticket (for a concert, a movie, ...)'
      }
    },
    {
      word: '{時|じ}{間|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thời gian',
        en: 'time'
      }
    },
    {
      word: '{用|よう}{事|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc bận, công chuyện',
        en: 'something to do, errand'
      }
    },
    {
      word: '{約|やく}{束|そく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cuộc hẹn, lời hứa (〜[を] します: hứa, hẹn)',
        en: 'appointment, plans with someone, promise (〜[を] します: to promise, to make plans)'
      }
    },
    {
      word: 'アルバイト',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc làm thêm (〜を します: làm thêm)',
        en: 'part-time job (〜を します: to work part-time)'
      }
    },
    {
      word: 'ご{主|しゅ}{人|じん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chồng (của người khác)',
        en: "husband (someone else's)"
      }
    },
    {
      word: '{夫|おっと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chồng (thường nói về chồng mình; nói lịch sự về chồng của người khác thì dùng ごしゅじん; cũng nói しゅじん)',
        en: "husband (usually your own; ごしゅじん for someone else's, politely; also しゅじん)"
      }
    },
    {
      word: '{奥|おく}さん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vợ (của người khác)',
        en: "wife (someone else's)"
      }
    },
    {
      word: '{妻|つま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vợ (thường nói về vợ mình; nói lịch sự về vợ của người khác thì dùng おくさん; cũng nói かない)',
        en: "wife (usually your own; おくさん for someone else's, politely; also かない)"
      }
    },
    {
      word: '{子|こ}ども',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'con cái; trẻ em',
        en: 'child, children'
      }
    },
    {
      word: 'よく',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'rõ (hiểu rõ, biết rõ, ...); hay, thường xuyên (hay đi, hay làm, ...)',
        en: 'well (understand well, know well, ...); often (go often, do often, ...)'
      }
    },
    {
      word: 'だいたい',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'đại khái, phần lớn',
        en: 'mostly, roughly'
      }
    },
    {
      word: 'たくさん',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'determiner',
      meaning: {
        vi: 'nhiều (nói kèm hành động: ăn nhiều, có nhiều, ...)',
        en: 'a lot (goes with an action: eat a lot, have a lot, ...)'
      }
    },
    {
      word: '{少|すこ}し',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'một chút, một ít (lượng nhỏ, lịch sự hơn ちょっと)',
        en: 'a little, a few (a small amount; more polite than ちょっと)'
      }
    },
    {
      word: '{全|ぜん}{然|ぜん}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hoàn toàn không (với phủ định)',
        en: 'not at all (with a negative)'
      }
    },
    {
      word: '{早|はや}く／{速|はや}く',
      reading: 'はやく',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'sớm; nhanh (nói kèm hành động: dậy sớm, chạy nhanh, ...)',
        en: 'early; quickly, fast (goes with an action: get up early, run fast, ...)'
      }
    },
    {
      word: '〜から',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: 'vì ~',
        en: 'because ~'
      }
    },
    {
      word: 'どうして',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tại sao',
        en: 'why'
      }
    }
  ],
  phrases: [
    {
      word: '{貸|か}してください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cho tôi mượn với.',
        en: 'Please lend it to me.'
      }
    },
    {
      word: 'いいですよ。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Được chứ. / Được ạ. (đồng ý khi được nhờ, được hỏi mượn, ...)',
        en: "Sure. / That's fine. (agreeing to a favor, a request to borrow something, ...)"
      }
    },
    {
      word: '{残|ざん}{念|ねん}です[が]。',
      speech: 'ざんねんですが。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tiếc quá, nhưng... / Rất tiếc là... (mở đầu lời từ chối, báo tin không vui, ...)',
        en: "Unfortunately... / I'm sorry, but... (before turning something down, giving bad news, ...)"
      }
    },
    {
      word: 'ああ。',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'À... / Ôi... (nói kéo dài, khi thấy tiếc, khó trả lời, ...)',
        en: 'Oh... / Ah... (drawn out, when you are disappointed, find it hard to answer, ...)'
      }
    },
    {
      word: 'いっしょにいかがですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị đi cùng tôi nhé? (lời rủ lịch sự)',
        en: 'Would you like to join me? (a polite invitation)'
      }
    },
    {
      word: 'ちょっと……',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'interjection',
      meaning: {
        vi: 'Hơi khó... (từ chối khéo một lời mời, nói bỏ lửng)',
        en: "It's a little difficult... (a soft way to turn down an invitation, left unfinished)"
      }
    },
    {
      word: 'だめですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Không được à? (hỏi lại khi bị từ chối)',
        en: "You can't? (asking again after being turned down)"
      }
    },
    {
      word: 'また{今|こん}{度|ど}お{願|ねが}いします。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Hẹn anh/chị lần sau vậy. (cách từ chối khéo)',
        en: 'Maybe next time. (a polite way to decline)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson9-kabuki',
      title: {
        vi: 'Mời đi xem kabuki',
        en: 'An invitation to kabuki'
      },
      summary: {
        vi: 'Tom có vé xem kabuki và rủ Yuki đi cùng.',
        en: 'Tom has kabuki tickets and invites Yuki to come along.'
      },
      speakers: [
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        },
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'tom',
          ja: 'ユキさん、{歌|か}{舞|ぶ}{伎|き}が{好|す}きですか？',
          meaning: {
            vi: 'Yuki, bạn có thích kabuki không?',
            en: 'Yuki, do you like kabuki?'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、{好|す}きです。',
          meaning: {
            vi: 'Ừ, tôi thích.',
            en: 'Yes, I do.'
          }
        },
        {
          speakerId: 'tom',
          ja: '{土|ど}{曜|よう}{日|び}のチケットがあります。いっしょにいかがですか？',
          meaning: {
            vi: 'Tôi có vé xem hôm thứ bảy. Bạn đi cùng tôi nhé?',
            en: 'I have tickets for Saturday. Would you like to join me?'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ああ、{土|ど}{曜|よう}{日|び}はちょっと……。',
          meaning: {
            vi: 'À, thứ bảy thì hơi khó...',
            en: 'Oh, Saturday is a little difficult...'
          }
        },
        {
          speakerId: 'tom',
          ja: 'だめですか？',
          meaning: {
            vi: 'Không được à?',
            en: "You can't?"
          }
        },
        {
          speakerId: 'yuki',
          ja: '{残|ざん}{念|ねん}ですが、アルバイトがありますから。また{今|こん}{度|ど}お{願|ねが}いします。',
          meaning: {
            vi: 'Tiếc quá, tôi có ca làm thêm. Hẹn bạn lần sau vậy.',
            en: "I'm sorry, but I have my part-time job. Maybe next time."
          }
        }
      ]
    },
    {
      id: 'conv-lesson9-hobbies',
      title: {
        vi: 'Phim và karaoke',
        en: 'Movies and karaoke'
      },
      summary: {
        vi: 'Ken và Lin hỏi nhau về sở thích.',
        en: 'Ken and Lin talk about what they like.'
      },
      speakers: [
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        },
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'リンさんはどんな{映|えい}{画|が}が{好|す}きですか？',
          meaning: {
            vi: 'Lin, bạn thích loại phim nào?',
            en: 'Lin, what kind of movies do you like?'
          }
        },
        {
          speakerId: 'lin',
          ja: '{日|に}{本|ほん}の{映|えい}{画|が}が{好|す}きです。ケンさんは？',
          meaning: {
            vi: 'Tôi thích phim Nhật. Còn Ken?',
            en: 'I like Japanese movies. How about you, Ken?'
          }
        },
        {
          speakerId: 'ken',
          ja: 'アメリカの{映|えい}{画|が}が{好|す}きです。カラオケはどうですか？',
          meaning: {
            vi: 'Tôi thích phim Mỹ. Còn karaoke thì sao?',
            en: 'I like American movies. What about karaoke?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'カラオケはあまり{好|す}きじゃありません。',
          meaning: {
            vi: 'Karaoke thì tôi không thích lắm.',
            en: "I don't like karaoke very much."
          }
        },
        {
          speakerId: 'ken',
          ja: 'どうしてですか？',
          meaning: {
            vi: 'Tại sao vậy?',
            en: 'Why is that?'
          }
        },
        {
          speakerId: 'lin',
          ja: '{歌|うた}が{下手|へた}ですから、{全|ぜん}{然|ぜん}{行|い}きません。',
          meaning: {
            vi: 'Tôi hát kém nên chẳng đi bao giờ.',
            en: "I'm bad at singing, so I never go."
          }
        },
        {
          speakerId: 'ken',
          ja: 'そうですか。じゃ、いっしょに{日|に}{本|ほん}の{映|えい}{画|が}を{見|み}ませんか？',
          meaning: {
            vi: 'Vậy à. Thế thì bạn có muốn cùng xem phim Nhật không?',
            en: 'I see. Then would you like to watch a Japanese movie together?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'いいですね。{見|み}ましょう。',
          meaning: {
            vi: 'Hay đấy. Mình xem nhé.',
            en: "Sounds good. Let's watch one."
          }
        }
      ]
    },
    {
      id: 'conv-lesson9-skills',
      title: {
        vi: 'Vẽ và chữ Hán',
        en: 'Drawing and kanji'
      },
      summary: {
        vi: 'Mai khen anh Alex vẽ giỏi, rồi hai người nói về chữ Hán.',
        en: 'Mai compliments Alex on his drawing, and they talk about kanji.'
      },
      speakers: [
        {
          id: 'mai',
          name: 'マイ',
          gender: 'female'
        },
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'アレックスさんは{絵|え}が{上手|じょうず}ですね。',
          meaning: {
            vi: 'Anh Alex vẽ giỏi nhỉ.',
            en: "You're good at drawing, Alex."
          }
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、あまり{上手|じょうず}じゃありません。マイさんは{絵|え}が{好|す}きですか？',
          meaning: {
            vi: 'Không, tôi vẽ không giỏi lắm đâu. Chị Mai có thích vẽ không?',
            en: "No, I'm not very good. Do you like drawing, Mai?"
          }
        },
        {
          speakerId: 'mai',
          ja: 'はい、{好|す}きですが、{下手|へた}です。{漢|かん}{字|じ}も{下手|へた}です。',
          meaning: {
            vi: 'Có, tôi thích nhưng vẽ kém. Chữ Hán tôi cũng kém.',
            en: "Yes, I like it, but I'm bad at it. I'm bad at kanji too."
          }
        },
        {
          speakerId: 'alex',
          ja: '{私|わたし}もです。ひらがなはよくわかりますが、{漢|かん}{字|じ}は{全|ぜん}{然|ぜん}わかりません。',
          meaning: {
            vi: 'Tôi cũng vậy. Hiragana thì tôi nắm rõ, nhưng chữ Hán thì chẳng biết gì cả.',
            en: "Me too. I know hiragana well, but I don't know kanji at all."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern:
        'N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です',
      flashcardSentences: [
        {
          ja: 'マリアさんは{料|りょう}{理|り}が{上手|じょうず}です。',
          meaning: {
            vi: 'Chị Maria nấu ăn giỏi.',
            en: 'Maria is good at cooking.'
          }
        },
        {
          ja: '{私|わたし}は{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}があります。',
          meaning: {
            vi: 'Tôi có từ điển tiếng Nhật.',
            en: 'I have a Japanese dictionary.'
          }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}はイタリア{料|りょう}{理|り}',
          answer: 'が',
          after: '{好|す}きです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Tôi thích món Ý.',
            en: 'I like Italian food.'
          }
        },
        {
          before: '{私|わたし}は{日|に}{本|ほん}{語|ご}が',
          answer: 'わかります',
          after: '。',
          distractors: ['あります', '{好|す}きです', '{上手|じょうず}です'],
          meaning: {
            vi: 'Tôi hiểu tiếng Nhật.',
            en: 'I understand Japanese.'
          }
        },
        {
          before: 'カリナさんは{絵|え}が',
          answer: '{上手|じょうず}です',
          after: '。',
          distractors: ['{下手|へた}です', '{好|す}きです', '{嫌|きら}いです'],
          meaning: {
            vi: 'Chị Karina vẽ giỏi.',
            en: 'Karina is good at drawing.'
          }
        }
      ],
      title: {
        vi: 'Tân ngữ đi với が',
        en: 'Objects that take が'
      },
      explanation: {
        vi: 'Dùng để nói mình có gì, hiểu gì, thích hay ghét gì, giỏi hay kém việc gì. Thứ đó đứng trước và có が ngay sau, không dùng [を](n5-6: N を V).\nCác từ đi với が: động từ あります (có, nói về thứ mình sở hữu), わかります (hiểu), và tính từ な {好|す}き (thích), {嫌|きら}い (ghét), {上手|じょうず} (giỏi), {下手|へた} (kém).\nLưu ý:\n- Trong câu phủ định, hoặc khi so hai thứ với nhau, hay dùng は thay cho が: カラオケは {好|す}きじゃ ありません (karaoke thì tôi không thích).\n- Không tự nói mình {上手|じょうず}です vì nghe như khoe. Nói phủ định thì được.\n- が này đứng ngay sau danh từ. Còn [が](n5-8: A が、 B) nghĩa là "nhưng" thì đứng sau cả một câu.',
        en: 'Use this to say what you have, understand, like or dislike, or are good or bad at. That thing comes first, with が right after it, not [を](n5-6: N を V).\nWords that take が: the verbs あります (have, for things you own) and わかります (understand), and the な-adjectives {好|す}き (like), {嫌|きら}い (dislike), {上手|じょうず} (good at), {下手|へた} (bad at).\nNote:\n- In negative sentences, or when you compare two things, は often replaces が: カラオケは {好|す}きじゃ ありません (as for karaoke, I don\'t like it).\n- Do not say {上手|じょうず}です about yourself, because it sounds like boasting. The negative is fine.\n- This が comes right after a noun. The [が](n5-8: A が、 B) meaning "but" comes after a whole sentence.'
      },

      examples: [
        {
          ja: '{私|わたし}はイタリア{料|りょう}{理|り}が{好|す}きです。',
          meaning: {
            vi: 'Tôi thích món Ý.',
            en: 'I like Italian food.'
          }
        },
        {
          ja: '{私|わたし}は{日|に}{本|ほん}{語|ご}がわかります。',
          meaning: {
            vi: 'Tôi hiểu tiếng Nhật.',
            en: 'I understand Japanese.'
          }
        },
        {
          ja: '{私|わたし}は{車|くるま}があります。',
          meaning: {
            vi: 'Tôi có xe hơi.',
            en: 'I have a car.'
          }
        },
        {
          ja: 'カリナさんは{絵|え}が{上手|じょうず}です。',
          meaning: {
            vi: 'Chị Karina vẽ giỏi.',
            en: 'Karina is good at drawing.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'お{酒|さけ}が{好|す}きですか？',
            meaning: {
              vi: 'Chị có thích rượu không?',
              en: 'Do you like alcohol?'
            },

            dialogueGroup: 'qa-9-1-1',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、{好|す}きじゃありません。',
            meaning: {
              vi: 'Không, tôi không thích.',
              en: "No, I don't like it."
            },

            dialogueGroup: 'qa-9-1-1',
            speaker: {
              name: 'キム',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'どんな N が {好|す}きですか',
      flashcardSentences: [
        {
          ja: 'どんな{音|おん}{楽|がく}が{好|す}きですか？',
          meaning: {
            vi: 'Anh/Chị thích loại nhạc nào?',
            en: 'What kind of music do you like?'
          }
        },
        {
          ja: 'ジャズが{好|す}きです。',
          meaning: {
            vi: 'Tôi thích nhạc jazz.',
            en: 'I like jazz.'
          }
        }
      ],

      clozes: [
        {
          before: '',
          answer: 'どんな',
          after: 'スポーツが{好|す}きですか？',
          distractors: ['どう', 'どれ', 'どこ'],
          meaning: {
            vi: 'Anh/Chị thích môn thể thao nào?',
            en: 'What kind of sports do you like?'
          }
        },
        {
          before: 'どんな{音|おん}{楽|がく}',
          answer: 'が',
          after: '{好|す}きですか？',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Anh/Chị thích loại nhạc nào?',
            en: 'What kind of music do you like?'
          }
        },
        {
          before:
            '「どんな{料|りょう}{理|り}が{好|す}きですか？」「{日|に}{本|ほん}{料|りょう}{理|り}が',
          answer: '{好|す}きです',
          after: '。」',
          distractors: ['{嫌|きら}いです', '{好|す}きじゃありません', '{上手|じょうず}です'],
          meaning: {
            vi: 'Anh/Chị thích món gì? - Tôi thích món Nhật.',
            en: 'What kind of food do you like? - I like Japanese food.'
          }
        }
      ],
      explanation: {
        vi: 'Dùng để hỏi người khác thích loại nào, kiểu nào. どんな + danh từ là "... nào".\nCách ghép: どんな + danh từ + が {好|す}きですか.',
        en: 'Use this to ask what kind of thing someone likes. どんな + noun means "what kind of ...".\nPattern: どんな + noun + が {好|す}きですか.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng tên một thứ cụ thể: サッカーが {好|す}きです. Hoặc tả loại mình thích bằng [tính từ + danh từ](n5-8: い-adj N / な-adj[な] N): {静|しず}かな {音|おん}{楽|がく}が {好|す}きです (tôi thích nhạc êm dịu).',
          en: 'Answer with the name of a specific thing: サッカーが {好|す}きです. Or describe the kind you like with [an adjective + a noun](n5-8: い-adj N / な-adj[な] N): {静|しず}かな {音|おん}{楽|がく}が {好|す}きです (I like quiet music).'
        },
        examples: [
          {
            ja: 'どんなスポーツが{好|す}きですか？',
            meaning: {
              vi: 'Bạn thích môn thể thao nào?',
              en: 'What kind of sports do you like?'
            },

            dialogueGroup: 'qa-9-2-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'サッカーが{好|す}きです。',
            meaning: {
              vi: 'Tôi thích bóng đá.',
              en: 'I like soccer.'
            },

            dialogueGroup: 'qa-9-2-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'よく / だいたい / たくさん / {少|すこ}し / あまり / {全|ぜん}{然|ぜん}',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が{少|すこ}しわかります。',
          meaning: {
            vi: 'Tôi hiểu tiếng Nhật một chút.',
            en: 'I understand a little Japanese.'
          }
        },
        {
          ja: '{時|じ}{間|かん}があまりありません。',
          meaning: {
            vi: 'Tôi không có nhiều thời gian lắm.',
            en: "I don't have much time."
          }
        },
        {
          ja: '{漢|かん}{字|じ}が{全|ぜん}{然|ぜん}わかりません。',
          meaning: {
            vi: 'Tôi hoàn toàn không biết chữ Hán.',
            en: "I don't know kanji at all."
          }
        }
      ],

      clozes: [
        {
          before: '{英|えい}{語|ご}が',
          answer: 'よく',
          after: 'わかります。',
          distractors: ['あまり', '{全|ぜん}{然|ぜん}', 'たくさん'],
          meaning: {
            vi: 'Tôi hiểu rõ tiếng Anh.',
            en: 'I understand English well.'
          }
        },
        {
          before: '{英|えい}{語|ご}が',
          answer: '{全|ぜん}{然|ぜん}',
          after: 'わかりません。',
          distractors: ['よく', '{少|すこ}し', 'たくさん'],
          meaning: {
            vi: 'Tôi hoàn toàn không hiểu tiếng Anh.',
            en: "I don't understand English at all."
          }
        },
        {
          before: 'お{金|かね}が',
          answer: 'たくさん',
          after: 'あります。',
          distractors: ['あまり', '{全|ぜん}{然|ぜん}', 'よく'],
          meaning: {
            vi: 'Tôi có nhiều tiền.',
            en: 'I have a lot of money.'
          }
        }
      ],
      title: {
        vi: 'Phó từ mức độ và số lượng',
        en: 'Adverbs of degree and quantity'
      },
      explanation: {
        vi: 'Sáu từ này cho biết mức độ hoặc số lượng. Chúng đứng trước động từ. Riêng {少|すこ}し, あまり, {全|ぜん}{然|ぜん} còn đứng trước được tính từ.\n- よく: "rõ" (よく わかります) hoặc "hay, thường" (よく {行|い}きます). Trong câu phủ định chỉ còn nghĩa "rõ" (よく わかりません: không hiểu rõ). Muốn nói không hay làm gì thì dùng あまり (あまり {行|い}きません).\n- だいたい: "đại khái". Dùng trong câu khẳng định.\n- たくさん: "nhiều", chỉ số lượng.\n- {少|すこ}し: "một chút, một ít, hơi". Dùng trong câu khẳng định.\n- あまり: "không ... lắm". Chỉ đi với dạng phủ định của động từ và tính từ.\n- {全|ぜん}{然|ぜん}: "không ... chút nào". Chỉ đi với dạng phủ định của động từ và tính từ.\nLưu ý: {少|すこ}し, あまり, {全|ぜん}{然|ぜん} nói được cả mức độ ({少|すこ}し わかります) và số lượng ({少|すこ}し あります).',
        en: 'These six words show degree or amount. They come before the verb. {少|すこ}し, あまり and {全|ぜん}{然|ぜん} can also come before an adjective.\n- よく: "well" (よく わかります) or "often" (よく {行|い}きます). In a negative sentence it can only mean "well" (よく わかりません: do not understand well). To say you do not do something often, use あまり (あまり {行|い}きません).\n- だいたい: "mostly, roughly". Used in affirmative sentences.\n- たくさん: "a lot", for amounts.\n- {少|すこ}し: "a little, a bit". Used in affirmative sentences.\n- あまり: "not very, not much". Only with the negative form of verbs and adjectives.\n- {全|ぜん}{然|ぜん}: "not at all". Only with the negative form of verbs and adjectives.\nNote: {少|すこ}し, あまり and {全|ぜん}{然|ぜん} can show both degree ({少|すこ}し わかります) and amount ({少|すこ}し あります).'
      },

      examples: [
        {
          ja: '{英|えい}{語|ご}がよくわかります。',
          meaning: {
            vi: 'Tôi hiểu rõ tiếng Anh.',
            en: 'I understand English well.'
          }
        },
        {
          ja: '{友|とも}{達|だち}とよくテニスをします。',
          meaning: {
            vi: 'Tôi hay chơi quần vợt với bạn bè.',
            en: 'I often play tennis with my friends.'
          }
        },
        {
          ja: '{英|えい}{語|ご}がだいたいわかります。',
          meaning: {
            vi: 'Tiếng Anh thì tôi hiểu đại khái.',
            en: 'I mostly understand English.'
          }
        },
        {
          ja: '{英|えい}{語|ご}が{少|すこ}しわかります。',
          meaning: {
            vi: 'Tôi hiểu tiếng Anh một chút.',
            en: 'I understand a little English.'
          }
        },
        {
          ja: '{英|えい}{語|ご}があまりわかりません。',
          meaning: {
            vi: 'Tôi không hiểu tiếng Anh lắm.',
            en: "I don't understand English very well."
          }
        },
        {
          ja: 'お{金|かね}がたくさんあります。',
          meaning: {
            vi: 'Tôi có nhiều tiền.',
            en: 'I have a lot of money.'
          }
        },
        {
          ja: '{今日|きょう}は{少|すこ}し{寒|さむ}いです。',
          meaning: {
            vi: 'Hôm nay hơi lạnh.',
            en: 'It is a little cold today.'
          }
        },
        {
          ja: 'この{本|ほん}は{全|ぜん}{然|ぜん}おもしろくないです。',
          meaning: {
            vi: 'Quyển sách này không hay chút nào.',
            en: 'This book is not interesting at all.'
          }
        },
        {
          ja: 'お{金|かね}が{全|ぜん}{然|ぜん}ありません。',
          meaning: {
            vi: 'Tôi không có đồng nào cả.',
            en: "I don't have any money at all."
          }
        }
      ]
    },
    {
      pattern: '〜から、〜',
      flashcardSentences: [
        {
          ja: '{用|よう}{事|じ}がありますから、{早|はや}く{帰|かえ}ります。',
          meaning: {
            vi: 'Vì có việc bận nên tôi về sớm.',
            en: "I have something to do, so I'm going home early."
          }
        }
      ],
      clozes: [
        {
          before: '{時|じ}{間|かん}がありません',
          answer: 'から',
          after: '、{新|しん}{聞|ぶん}を{読|よ}みません。',
          distractors: ['が', 'と', 'も'],
          meaning: {
            vi: 'Vì không có thời gian nên tôi không đọc báo.',
            en: "I don't have time, so I don't read the newspaper."
          }
        },
        {
          before: 'あしたは{試|し}{験|けん}',
          answer: 'ですから',
          after: '、{今|こん}{晩|ばん}、{勉|べん}{強|きょう}します。',
          distractors: ['から', 'ですが', 'じゃありませんから'],
          meaning: {
            vi: 'Vì ngày mai có bài kiểm tra nên tối nay tôi học bài.',
            en: "I have an exam tomorrow, so I'm going to study tonight."
          }
        },
        {
          before:
            '「{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みますか？」「いいえ、{読|よ}みません。{時|じ}{間|かん}がありません',
          answer: 'から',
          after: '。」',
          distractors: ['が', 'ね', 'よ'],
          meaning: {
            vi: 'Anh/Chị có đọc báo mỗi sáng không? - Không, tôi không đọc. Tôi không có thời gian. (nêu lý do)',
            en: "Do you read the newspaper every morning? - No, I don't. I don't have time. (giving the reason)"
          }
        }
      ],
      title: {
        vi: 'Nêu lý do với から',
        en: 'Giving a reason with から'
      },
      explanation: {
        vi: 'Dùng để nói lý do, giống "vì ... nên ...". Lý do đứng trước, から đứng ngay sau lý do, rồi mới đến kết quả.\nCũng có thể nói kết quả trước, rồi nêu lý do thành một câu riêng kết thúc bằng から. Cách này hay dùng khi trả lời câu hỏi.\nCách ghép: danh từ và tính từ な phải có です trước から: {誕|たん}{生|じょう}{日|び}ですから.\nLưu ý: から đứng sau cả một câu thì nghĩa là "vì". [から](n5-4: N1 から N2 まで) đứng ngay sau nơi chốn, giờ giấc thì nghĩa là "từ".',
        en: 'Use this to give a reason, like "..., so ..." or "because ...". The reason comes first, から comes right after it, and then the result.\nYou can also give the result first, then the reason as a separate sentence ending in から. This is common when answering a question.\nPattern: nouns and な-adjectives need です before から: {誕|たん}{生|じょう}{日|び}ですから.\nNote: after a whole sentence, から means "because". The [から](n5-4: N1 から N2 まで) right after a place or a time means "from".'
      },
      examples: [
        {
          ja: '{時|じ}{間|かん}がありませんから、{新|しん}{聞|ぶん}を{読|よ}みません。',
          meaning: {
            vi: 'Vì không có thời gian nên tôi không đọc báo.',
            en: "I don't have time, so I don't read the newspaper."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みますか？',
            meaning: {
              vi: 'Anh có đọc báo mỗi sáng không?',
              en: 'Do you read the newspaper every morning?'
            },

            dialogueGroup: 'qa-9-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{読|よ}みません。{時|じ}{間|かん}がありませんから。',
            meaning: {
              vi: 'Không, tôi không đọc. Tôi không có thời gian.',
              en: "No, I don't. I don't have time."
            },

            dialogueGroup: 'qa-9-4-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'どうして',
      flashcardSentences: [
        {
          ja: 'どうして、きのう{来|き}ませんでしたか？',
          meaning: {
            vi: 'Sao hôm qua anh/chị không đến? (cách hỏi lý do thông dụng nhất)',
            en: "Why didn't you come yesterday? (the most common way to ask why)"
          }
        },
        {
          ja: '{用|よう}{事|じ}がありましたから。',
          meaning: {
            vi: 'Vì hôm qua tôi có việc bận. (trả lời câu "Sao hôm qua anh/chị không đến?")',
            en: 'Because I had something to do. (answer to "Why didn\'t you come yesterday?")'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'どうして',
          after: '{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みませんか？',
          distractors: ['どう', 'どんな', 'どこ'],
          meaning: {
            vi: 'Tại sao buổi sáng anh/chị không đọc báo?',
            en: "Why don't you read the newspaper in the morning? (asking the reason)"
          }
        },
        {
          before: '「{今日|きょう}は{早|はや}く{帰|かえ}ります。」「',
          answer: 'どうして',
          after: 'ですか？」',
          distractors: ['どう', 'どこ', 'いつ'],
          meaning: {
            vi: 'Hôm nay tôi về sớm. - Tại sao vậy?',
            en: "I'm going home early today. - Why is that?"
          }
        },
        {
          before:
            '「どうして{早|はや}く{帰|かえ}りますか？」「{子|こ}どもの{誕|たん}{生|じょう}{日|び}です',
          answer: 'から',
          after: '。」',
          distractors: ['が', 'ね', 'と'],
          meaning: {
            vi: 'Tại sao anh/chị về sớm? - Vì hôm nay là sinh nhật con tôi.',
            en: "Why are you going home early? - Because it's my child's birthday."
          }
        }
      ],
      title: {
        vi: 'Hỏi tại sao',
        en: 'Asking why'
      },
      explanation: {
        vi: 'どうして hỏi lý do. Muốn hỏi lý do của điều vừa nói thì chỉ cần どうしてですか, không nhắc lại cả câu. どうして + 〜ませんか nghĩa là "sao (bạn) không ...?", không phải [lời mời](n5-6: V ませんか).',
        en: 'どうして asks for a reason. To ask about something that was just said, どうしてですか is enough. You do not need to repeat the whole sentence. どうして + 〜ませんか asks why someone does not do something. It is not an [invitation](n5-6: V ませんか).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng mệnh đề lý do kết thúc bằng から.',
          en: 'Answer with a reason that ends in から.'
        },
        examples: [
          {
            ja: 'どうして{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みませんか？',
            meaning: {
              vi: 'Tại sao buổi sáng anh không đọc báo?',
              en: "Why don't you read the newspaper in the morning? (asking the reason)"
            },

            dialogueGroup: 'qa-9-5-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{時|じ}{間|かん}がありませんから。',
            meaning: {
              vi: 'Vì tôi không có thời gian.',
              en: "Because I don't have time."
            },

            dialogueGroup: 'qa-9-5-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{今日|きょう}は{早|はや}く{帰|かえ}ります。',
            meaning: {
              vi: 'Hôm nay tôi về sớm.',
              en: "I'm going home early today."
            },

            dialogueGroup: 'qa-9-5-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'どうしてですか？',
            meaning: {
              vi: 'Tại sao vậy?',
              en: 'Why is that?'
            },
            dialogueGroup: 'qa-9-5-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{子|こ}どもの{誕|たん}{生|じょう}{日|び}ですから。',
            meaning: {
              vi: 'Vì hôm nay là sinh nhật con tôi.',
              en: "Because it's my child's birthday."
            },

            dialogueGroup: 'qa-9-5-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
