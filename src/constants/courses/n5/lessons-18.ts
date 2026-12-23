import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 18 (dictionary form, できる, hobbies, まえに). */
export const n5Lesson18: Lesson = {
  id: 'lesson-18',
  number: 18,
  title: {
    en: 'Can you swim?',
    vi: 'Bạn có biết bơi không?'
  },
  focus: {
    en: 'Use the dictionary form, express ability with 〜ことができます, talk about hobbies, and say "before" with 〜まえに.',
    vi: 'Dùng thể nguyên dạng, nói khả năng với 〜ことができます, nói về sở thích, và dùng 〜まえに cho "trước khi".'
  },
  vocab: [
    {
      word: 'できます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'can, to be able to (日本語が～: can speak Japanese)',
        vi: 'có thể, biết (làm gì) (日本語が～: biết tiếng Nhật)'
      }
    },
    {
      word: '{洗|あら}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to wash (手を～: wash hands)', vi: 'rửa, giặt (手を～: rửa tay)' }
    },
    {
      word: '{弾|ひ}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to play (piano, guitar) (ピアノを～: play the piano)',
        vi: 'chơi, đánh (đàn) (ピアノを～: chơi đàn piano)'
      }
    },
    {
      word: '{歌|うた}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to sing (歌を～: sing a song)', vi: 'hát (歌を～: hát một bài hát)' }
    },
    {
      word: '{集|あつ}めます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to collect, to gather (切手を～: collect stamps)',
        vi: 'sưu tầm, thu thập (切手を～: sưu tầm tem)'
      }
    },
    {
      word: '{捨|す}てます',
      partOfSpeech: 'verb',
      meaning: { en: 'to throw away, to discard', vi: 'vứt, bỏ đi' }
    },
    {
      word: '{換|か}えます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to exchange (money), to change (円に～: change into yen)',
        vi: 'đổi (tiền) (円に～: đổi sang yên)'
      }
    },
    {
      word: '{運|うん}{転|てん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to drive', vi: 'lái (xe)' }
    },
    {
      word: '{予|よ}{約|やく}します',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to reserve, to book (ホテルを～: book a hotel)',
        vi: 'đặt trước (ホテルを～: đặt khách sạn)'
      }
    },
    {
      word: 'ピアノ',
      partOfSpeech: 'noun',
      meaning: { en: 'piano', vi: 'đàn piano' }
    },
    {
      word: '～メートル',
      partOfSpeech: 'suffix',
      meaning: { en: '~ meters (100メートル: 100 meters)', vi: '~ mét (100メートル: 100 mét)' }
    },
    {
      word: '{現|げん}{金|きん}',
      partOfSpeech: 'noun',
      meaning: { en: 'cash', vi: 'tiền mặt' }
    },
    {
      word: '{趣|しゅ}{味|み}',
      partOfSpeech: 'noun',
      meaning: { en: 'hobby', vi: 'sở thích, thú vui' }
    },
    {
      word: '{日|にっ}{記|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'diary', vi: 'nhật ký' }
    },
    {
      word: 'お{祈|いの}り',
      partOfSpeech: 'noun',
      meaning: {
        en: 'prayer (～を します: to pray)',
        vi: 'việc cầu nguyện (～を します: cầu nguyện)'
      }
    },
    {
      word: '{課|か}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'section chief', vi: 'tổ trưởng' }
    },
    {
      word: '{部|ぶ}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'department manager', vi: 'trưởng phòng' }
    },
    {
      word: '{社|しゃ}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'company president', vi: 'giám đốc công ty' }
    },
    {
      word: '{動|どう}{物|ぶつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'animal', vi: 'động vật' }
    },
    {
      word: '{馬|うま}',
      partOfSpeech: 'noun',
      meaning: { en: 'horse', vi: 'ngựa' }
    },
    {
      word: 'インターネット',
      partOfSpeech: 'noun',
      meaning: { en: 'Internet', vi: 'In-tơ-nét, Internet' }
    },
    {
      word: '{特|とく}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'especially', vi: 'đặc biệt là' }
    },
    {
      word: 'なかなか',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'not easily (with a negative verb)',
        vi: 'khó mà, mãi mà không (đi với động từ phủ định)'
      }
    },
    {
      word: 'ぜひ',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'by all means, definitely (with a wish, a request or an invitation)',
        vi: 'nhất định (dùng khi muốn, nhờ hoặc mời)'
      }
    }
  ],
  phrases: [
    {
      word: 'へえ',
      partOfSpeech: 'interjection',
      meaning: {
        en: 'Oh, really? (shows surprise)',
        vi: 'Thế á! (biểu thị sự ngạc nhiên)'
      }
    },
    {
      word: 'それは {面|おも}{白|しろ}いですね。',
      partOfSpeech: 'expression',
      meaning: { en: 'That is interesting, is it not?', vi: 'Hay thật nhỉ.' }
    },
    {
      word: '{本|ほん}{当|とう}ですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Really?', vi: 'Thật không ạ?' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson18-hobby',
      title: { en: 'What is your hobby?', vi: 'Sở thích của anh là gì?' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'santos', name: 'サントス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'サントスさんの {趣|しゅ}{味|み}は {何|なん}ですか。',
          meaning: {
            en: 'Mr. Santos, what is your hobby?',
            vi: 'Anh Santos, sở thích của anh là gì?'
          }
        },
        {
          speakerId: 'santos',
          ja: '{写|しゃ}{真|しん}を {撮|と}る ことです。',
          meaning: { en: 'Taking photos.', vi: 'Là chụp ảnh.' }
        },
        {
          speakerId: 'yamada',
          ja: 'どんな {写|しゃ}{真|しん}を {撮|と}りますか。',
          meaning: { en: 'What kind of photos do you take?', vi: 'Anh chụp ảnh gì?' }
        },
        {
          speakerId: 'santos',
          ja: '{動|どう}{物|ぶつ}の {写|しゃ}{真|しん}です。{特|とく}に {馬|うま}が {好|す}きです。',
          meaning: {
            en: 'Photos of animals. I especially like horses.',
            vi: 'Ảnh động vật. Tôi đặc biệt thích ngựa.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'へえ、それは {面|おも}{白|しろ}いですね。{日|に}{本|ほん}で もう {馬|うま}の {写|しゃ}{真|しん}を {撮|と}りましたか。',
          meaning: {
            en: 'Oh, that is interesting. Have you taken photos of horses in Japan yet?',
            vi: 'Thế á! Hay thật nhỉ. Ở Nhật anh đã chụp ảnh ngựa chưa?'
          }
        },
        {
          speakerId: 'santos',
          ja: 'いいえ、まだです。{日|に}{本|ほん}では なかなか {馬|うま}を {見|み}る ことが できません。',
          meaning: {
            en: 'No, not yet. In Japan it is hard to find chances to see horses.',
            vi: 'Chưa ạ. Ở Nhật khó mà thấy được ngựa.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{北|ほっ}{海|かい}{道|どう}には {馬|うま}が たくさん いますよ。',
          meaning: {
            en: 'There are many horses in Hokkaido.',
            vi: 'Ở Hokkaido có rất nhiều ngựa đấy.'
          }
        },
        {
          speakerId: 'santos',
          ja: '{本|ほん}{当|とう}ですか。じゃ、{夏|なつ}{休|やす}みに ぜひ {行|い}きたいです。',
          meaning: {
            en: 'Really? Then I definitely want to go during summer vacation.',
            vi: 'Thật không ạ? Vậy nghỉ hè này tôi rất muốn đi.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson18-ability',
      title: { en: 'Can you drive?', vi: 'Anh biết lái xe không?' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ミラーさんは {運|うん}{転|てん}が できますか。',
          meaning: { en: 'Can you drive, Mr. Miller?', vi: 'Anh Miller biết lái xe không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、できます。アメリカで よく {運|うん}{転|てん}しました。でも、{日|に}{本|ほん}では {運|うん}{転|てん}しません。{車|くるま}が ありませんから。',
          meaning: {
            en: 'Yes, I can. I often drove in America. But I do not drive in Japan, because I do not have a car.',
            vi: 'Có, tôi biết lái. Ở Mỹ tôi hay lái. Nhưng ở Nhật tôi không lái, vì tôi không có xe.'
          }
        },
        {
          speakerId: 'lin',
          ja: '{車|くるま}を {借|か}りる ことが できますよ。',
          meaning: { en: 'You can rent a car, you know.', vi: 'Có thể thuê xe đấy.' }
        },
        {
          speakerId: 'miller',
          ja: '{本|ほん}{当|とう}ですか。じゃ、{週|しゅう}{末|まつ}に {車|くるま}を {借|か}りて、{海|うみ}へ {行|い}きたいです。',
          meaning: {
            en: 'Really? Then I want to rent a car this weekend and go to the sea.',
            vi: 'Thật không? Vậy cuối tuần tôi muốn thuê xe đi biển.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson18-diary',
      title: { en: 'Before bed', vi: 'Trước khi đi ngủ' },
      speakers: [
        { id: 'kim', name: 'キム', gender: 'female' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'kim',
          ja: '{佐|さ}{藤|とう}さんの {趣|しゅ}{味|み}は {何|なん}ですか。',
          meaning: { en: 'Ms. Sato, what is your hobby?', vi: 'Chị Sato, sở thích chị là gì?' }
        },
        {
          speakerId: 'sato',
          ja: '{音|おん}{楽|がく}を {聞|き}く ことです。ピアノも {少|すこ}し {弾|ひ}く ことが できます。',
          meaning: {
            en: 'Listening to music. I can also play the piano a little.',
            vi: 'Là nghe nhạc. Tôi cũng chơi được piano một chút.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'すごいですね。{寝|ね}る {前|まえ}に {何|なに}を しますか。',
          meaning: {
            en: 'That is amazing. What do you do before going to bed?',
            vi: 'Giỏi thật. Trước khi ngủ chị làm gì?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'いつも {日|にっ}{記|き}を {書|か}きます。{日|にっ}{記|き}を {書|か}いてから、{寝|ね}ます。',
          meaning: {
            en: 'I always write in my diary. I go to bed after writing it.',
            vi: 'Tôi luôn viết nhật ký. Viết nhật ký xong tôi mới ngủ.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V (dictionary form)',
      flashcardSentences: [
        {
          ja: '{毎|まい}{晩|ばん} {日|にっ}{記|き}を {書|か}く。',
          meaning: {
            en: 'I write in my diary every night. (casual)',
            vi: 'Tối nào tôi cũng viết nhật ký. (nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を ',
          answer: '{読|よ}む',
          after: '。',
          distractors: ['{読|よ}みる', '{読|よ}る', '{読|よ}ぬ'],
          meaning: {
            en: 'I read the newspaper every morning. (casual)',
            vi: 'Sáng nào tôi cũng đọc báo. (nói thân mật)'
          }
        },
        {
          before: 'あした {京|きょう}{都|と}へ ',
          answer: '{行|い}く',
          after: '。',
          distractors: ['{行|い}きる', '{行|い}る', '{行|い}つ'],
          meaning: {
            en: "I'm going to Kyoto tomorrow. (casual)",
            vi: 'Ngày mai tôi đi Kyoto. (nói thân mật)'
          }
        },
        {
          before: '{毎|まい}{晩|ばん} 11{時|じ}に ',
          answer: '{寝|ね}る',
          after: '。',
          distractors: ['{寝|ね}む', '{寝|ね}く', '{寝|ね}ます'],
          meaning: {
            en: 'I go to bed at 11 every night. (casual)',
            vi: 'Tối nào tôi cũng đi ngủ lúc 11 giờ. (nói thân mật)'
          }
        }
      ],
      highlights: ['dictionary form'],
      title: { en: 'Dictionary form (plain form)', vi: 'Thể nguyên dạng' },
      explanation: {
        en: 'The dictionary form is the form you look up in a dictionary. In casual talk with friends and family it replaces ます. In this lesson it joins the patterns ことが できます, {趣|しゅ}{味|み}は 〜ことです and まえに.',
        vi: 'Thể nguyên dạng là dạng dùng để tra từ điển. Khi nói thân mật với bạn bè, người nhà thì dùng thể này thay cho ます. Bài này ghép nó vào các mẫu ことが できます, {趣|しゅ}{味|み}は 〜ことです và まえに.'
      },

      link: {
        href: `${routes.practice.verbs.dictionary}#guide`,
        label: {
          en: 'How to change the ます form to the dictionary form',
          vi: 'Xem cách đổi từ thể ます sang thể nguyên dạng'
        }
      },
      examples: [
        {
          ja: '{私|わたし}は {毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を {読|よ}みます。',
          meaning: { en: 'I read the newspaper every morning.', vi: 'Mỗi sáng tôi đọc báo.' }
        },
        {
          ja: '{毎|まい}{朝|あさ} {新|しん}{聞|ぶん}を {読|よ}む。',
          meaning: {
            en: 'I read the newspaper every morning. (casual)',
            vi: 'Mỗi sáng tôi đọc báo. (nói thân mật)'
          }
        }
      ]
    },
    {
      pattern: 'N が できます / V-ことが できます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は ピアノを {弾|ひ}く ことが できます。',
          meaning: {
            en: 'I can play the piano. (full, slightly formal phrasing)',
            vi: 'Tôi có thể chơi piano. (nói đầy đủ, hơi trang trọng)'
          }
        },
        {
          ja: 'ミラーさんは {日|に}{本|ほん}{語|ご}が できます。',
          meaning: { en: 'Mr. Miller can speak Japanese.', vi: 'Anh Miller biết tiếng Nhật.' }
        }
      ],

      clozes: [
        {
          before: 'ミラーさんは {漢|かん}{字|じ}を {読|よ}む ',
          answer: 'こと',
          after: 'が できます。',
          distractors: ['の', 'もの', 'が'],
          meaning: { en: 'Mr. Miller can read kanji.', vi: 'Anh Miller đọc được chữ Hán.' }
        },
        {
          before: 'カードで ',
          answer: '{払|はら}う',
          after: ' ことが できますか。',
          distractors: ['{払|はら}い', '{払|はら}って', '{払|はら}わ'],
          meaning: { en: 'Can I pay by card?', vi: 'Tôi trả bằng thẻ được không?' }
        },
        {
          before: '{運|うん}{転|てん}',
          answer: 'が',
          after: ' できますか。',
          distractors: ['を', 'に', 'で'],
          meaning: { en: 'Can you drive?', vi: 'Bạn có biết lái xe không?' }
        }
      ],
      highlights: ['が', 'できます', 'か'],
      title: {
        en: 'Expressing ability (〜ことができます)',
        vi: 'Nói khả năng (〜ことができます)'
      },
      explanation: {
        en: 'できます means knowing how to do something, or being able to because the situation allows it.\n- Noun (a language, sport, skill): N が できます. For noun + します verbs, drop します to get the noun: {運|うん}{転|てん}します → {運|うん}{転|てん}が できます.\n- Verb: dictionary form + ことが できます. こと turns the verb into a noun ({読|よ}む こと: reading), because が must follow a noun. The object keeps を ({漢|かん}{字|じ}を {読|よ}む ことが できます).',
        vi: 'できます nghĩa là biết làm, hoặc làm được vì hoàn cảnh cho phép.\n- Danh từ (ngôn ngữ, môn thể thao, kỹ năng): N が できます. Động từ dạng danh từ + します thì bỏ します là ra danh từ: {運|うん}{転|てん}します → {運|うん}{転|てん}が できます.\n- Động từ: thể nguyên dạng + ことが できます. こと nghĩa là "việc", đặt sau động từ để biến nó thành danh từ ({読|よ}む こと: việc đọc), vì が phải đứng sau danh từ. Tân ngữ của động từ vẫn giữ を ({漢|かん}{字|じ}を {読|よ}む ことが できます).'
      },

      examples: [
        {
          ja: 'ミラーさんは {漢|かん}{字|じ}を {読|よ}む ことが できます。',
          meaning: { en: 'Mr. Miller can read kanji.', vi: 'Anh Miller đọc được chữ Hán.' }
        },
        {
          ja: '{雪|ゆき}が たくさん {降|ふ}りましたから、ことしは スキーが できます。',
          meaning: {
            en: 'It snowed a lot, so we can ski this year.',
            vi: 'Tuyết rơi nhiều nên năm nay trượt tuyết được.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{泳|およ}ぐ ことが できますか。',
            meaning: { en: 'Can you swim?', vi: 'Anh/Chị có biết bơi không?' },

            dialogueGroup: 'qa-18-2-1'
          },
          {
            ja: 'はい、100メートルぐらい {泳|およ}ぐ ことが できます。',
            meaning: {
              en: 'Yes, I can swim about 100 meters.',
              vi: 'Có, tôi bơi được khoảng 100 mét.'
            },
            dialogueGroup: 'qa-18-2-1'
          },
          {
            ja: 'カードで {払|はら}う ことが できますか。',
            meaning: { en: 'Can I pay by card?', vi: 'Tôi trả bằng thẻ được không?' },

            dialogueGroup: 'qa-18-2-2'
          },
          {
            ja: 'すみません。{現|げん}{金|きん}で {払|はら}って ください。',
            meaning: {
              en: 'Sorry. Please pay in cash.',
              vi: 'Xin lỗi, anh/chị vui lòng trả bằng tiền mặt.'
            },

            dialogueGroup: 'qa-18-2-2'
          }
        ]
      }
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',
      flashcardSentences: [
        {
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {写|しゃ}{真|しん}を {撮|と}る ことです。',
          meaning: { en: 'My hobby is taking photos.', vi: 'Sở thích của tôi là chụp ảnh.' }
        },
        {
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {音|おん}{楽|がく}です。',
          meaning: { en: 'My hobby is music.', vi: 'Sở thích của tôi là âm nhạc.' }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}の {趣|しゅ}{味|み}は {音|おん}{楽|がく}を {聞|き}く ',
          answer: 'こと',
          after: 'です。',
          distractors: ['もの', 'が', 'を'],
          meaning: { en: 'My hobby is listening to music.', vi: 'Sở thích của tôi là nghe nhạc.' }
        },
        {
          before: '{趣|しゅ}{味|み}は {古|ふる}い {時|と}{計|けい}を ',
          answer: '{集|あつ}める',
          after: ' ことです。',
          distractors: ['{集|あつ}めます', '{集|あつ}めて', '{集|あつ}めり'],
          meaning: {
            en: 'My hobby is collecting old clocks.',
            vi: 'Sở thích của tôi là sưu tầm đồng hồ cổ.'
          }
        },
        {
          before: '{私|わたし}の {趣|しゅ}{味|み}は ピアノを ',
          answer: '{弾|ひ}く',
          after: ' ことです。',
          distractors: ['{弾|ひ}きます', '{弾|ひ}いて', '{弾|ひ}かない'],
          meaning: { en: 'My hobby is playing the piano.', vi: 'Sở thích của tôi là chơi piano.' }
        }
      ],
      highlights: ['私', '趣味', 'は', 'です', 'か'],
      title: { en: 'Talking about hobbies', vi: 'Nói về sở thích' },
      explanation: {
        en: '{私|わたし}の {趣|しゅ}{味|み}は N です states a hobby with a noun ({音|おん}{楽|がく}). For a specific activity use dictionary form + こと ({音|おん}{楽|がく}を {聞|き}く こと: listening to music), because a verb cannot come right before です. こと turns it into a noun.',
        vi: '{私|わたし}の {趣|しゅ}{味|み}は N です nói sở thích bằng danh từ ({音|おん}{楽|がく}). Nói cụ thể hơn thì dùng thể nguyên dạng + こと ({音|おん}{楽|がく}を {聞|き}く こと: việc nghe nhạc), vì động từ không đứng ngay trước です được, phải thêm こと để thành danh từ.'
      },

      examples: [
        {
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {音|おん}{楽|がく}です。',
          meaning: { en: 'My hobby is music.', vi: 'Sở thích của tôi là âm nhạc.' }
        },
        {
          ja: '{私|わたし}の {趣|しゅ}{味|み}は {音|おん}{楽|がく}を {聞|き}く ことです。',
          meaning: { en: 'My hobby is listening to music.', vi: 'Sở thích của tôi là nghe nhạc.' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{趣|しゅ}{味|み}は {何|なん}ですか。',
            meaning: { en: 'What is your hobby?', vi: 'Sở thích của anh/chị là gì?' },

            dialogueGroup: 'qa-18-3-1'
          },
          {
            ja: '{古|ふる}い {時|と}{計|けい}を {集|あつ}める ことです。',
            meaning: { en: 'Collecting old watches.', vi: 'Là sưu tầm đồng hồ cũ.' },

            dialogueGroup: 'qa-18-3-1'
          }
        ]
      }
    },
    {
      pattern: 'V / N の / time まえに',
      flashcardSentences: [
        {
          ja: 'テレビを {見|み}る {前|まえ}に、{宿|しゅく}{題|だい}を します。',
          meaning: {
            en: 'I do my homework before watching TV.',
            vi: 'Tôi làm bài tập trước khi xem tivi.'
          }
        },
        {
          ja: '{旅|りょ}{行|こう}の {前|まえ}に、カメラを {買|か}いました。',
          meaning: {
            en: 'Before the trip, I bought a camera.',
            vi: 'Trước chuyến du lịch, tôi đã mua máy ảnh.'
          }
        },
        {
          ja: '3{年|ねん}{前|まえ}に {日|に}{本|ほん}へ {来|き}ました。',
          meaning: {
            en: 'I came to Japan three years ago.',
            vi: 'Tôi đã đến Nhật cách đây 3 năm.'
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}へ ',
          answer: '{来|く}る',
          after: ' {前|まえ}に、{日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しました。',
          distractors: ['{来|き}ます', '{来|き}て', '{来|こ}ない'],
          meaning: {
            en: 'Before coming to Japan, I studied Japanese.',
            vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.'
          }
        },
        {
          before: '',
          answer: '{寝|ね}る',
          after: ' {前|まえ}に、{本|ほん}を {読|よ}みます。',
          distractors: ['{寝|ね}ます', '{寝|ね}て', '{寝|ね}ない'],
          meaning: { en: 'I read a book before going to bed.', vi: 'Trước khi ngủ, tôi đọc sách.' }
        },
        {
          before: '{食|しょく}{事|じ}',
          answer: 'の',
          after: ' {前|まえ}に、{手|て}を {洗|あら}います。',
          distractors: ['が', 'を', 'に'],
          meaning: { en: 'I wash my hands before meals.', vi: 'Trước bữa ăn, tôi rửa tay.' }
        }
      ],
      highlights: ['まえに'],
      title: { en: 'Before doing something (〜まえに)', vi: 'Trước khi (〜まえに)' },
      explanation: {
        en: 'A まえに、B: B happens first, A happens after. The tense is on the verb at the end of the sentence.\n- Verb: dictionary form, even for the past ({日|に}{本|ほん}へ {来|く}る まえに、{勉|べん}{強|きょう}しました).\n- Noun: add の ({食|しょく}{事|じ}の まえに: before a meal).\n- Length of time: no の, and it means "ago" (1{時|じ}{間|かん} まえに: an hour ago).',
        vi: 'A まえに、B: việc B làm trước, việc A làm sau. Thì nằm ở động từ cuối câu.\n- Động từ: thể nguyên dạng, kể cả khi nói chuyện đã qua ({日|に}{本|ほん}へ {来|く}る まえに、{勉|べん}{強|きょう}しました).\n- Danh từ: thêm の ({食|しょく}{事|じ}の まえに: trước bữa ăn).\n- Khoảng thời gian: không thêm の, nghĩa là "cách đây" (1{時|じ}{間|かん} まえに: cách đây 1 tiếng).'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}へ {来|く}る {前|まえ}に、{日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しました。',
          meaning: {
            en: 'Before coming to Japan, I studied Japanese.',
            vi: 'Trước khi đến Nhật tôi đã học tiếng Nhật.'
          }
        },
        {
          ja: '{寝|ね}る {前|まえ}に、{本|ほん}を {読|よ}みます。',
          meaning: {
            en: 'Before going to bed, I read a book.',
            vi: 'Trước khi đi ngủ, tôi đọc sách.'
          }
        },
        {
          ja: '{食|しょく}{事|じ}の {前|まえ}に、{手|て}を {洗|あら}います。',
          meaning: { en: 'Before a meal, I wash my hands.', vi: 'Trước bữa ăn, tôi rửa tay.' }
        },
        {
          ja: '{田|た}{中|なか}さんは 1{時|じ}{間|かん} {前|まえ}に {出|で}かけました。',
          meaning: {
            en: 'Mr. Tanaka went out one hour ago.',
            vi: 'Anh Tanaka đã ra ngoài cách đây 1 tiếng.'
          }
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      flashcardSentences: [
        {
          ja: 'バスが なかなか {来|き}ません。',
          meaning: { en: "The bus just won't come.", vi: 'Mãi mà xe buýt không đến.' }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}では ',
          answer: 'なかなか',
          after: ' {馬|うま}を {見|み}る ことが できません。',
          distractors: ['ぜひ', 'よく', 'たくさん'],
          meaning: {
            en: 'In Japan you rarely get to see horses.',
            vi: 'Ở Nhật khó mà thấy được ngựa.'
          }
        },
        {
          before: '{忙|いそが}しいですから、なかなか {日|にっ}{記|き}を {書|か}く ことが でき',
          answer: 'ません',
          after: '。',
          distractors: ['ます', 'ました', 'ましょう'],
          meaning: {
            en: "I'm busy, so I can hardly ever write in my diary.",
            vi: 'Vì bận nên tôi khó mà viết nhật ký được.'
          }
        },
        {
          before: 'バスが なかなか ',
          answer: '{来|き}ません',
          after: '。',
          distractors: ['{来|き}ます', '{来|き}ました', '{来|き}て ください'],
          meaning: { en: "The bus just isn't coming.", vi: 'Xe buýt mãi mà không đến.' }
        }
      ],
      highlights: ['なかなか'],
      title: { en: 'Not easily (なかなか)', vi: 'Khó mà (なかなか)' },
      explanation: {
        en: 'なかなか goes with a negative verb: something is hard to do, or does not happen although you are waiting for it.',
        vi: 'なかなか đi với động từ phủ định: việc khó làm được, hoặc chờ mãi mà không xảy ra.'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}では なかなか {馬|うま}を {見|み}る ことが できません。',
          meaning: {
            en: 'In Japan it is hard to find chances to see horses.',
            vi: 'Ở Nhật khó mà thấy được ngựa.'
          }
        },
        {
          ja: 'バスが なかなか {来|き}ません。',
          meaning: { en: "The bus just won't come.", vi: 'Xe buýt mãi mà không đến.' }
        }
      ]
    },
    {
      pattern: 'ぜひ',
      flashcardSentences: [
        {
          ja: 'ぜひ {一|いち}{度|ど} {日|に}{本|ほん}へ {来|き}て ください。',
          meaning: {
            en: 'Please be sure to come to Japan sometime.',
            vi: 'Nhất định hãy đến Nhật Bản một lần nhé.'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ぜひ',
          after: ' {北|ほっ}{海|かい}{道|どう}へ {行|い}きたいです。',
          distractors: ['なかなか', 'あまり', '{全|ぜん}{然|ぜん}'],
          meaning: { en: 'I really want to go to Hokkaido.', vi: 'Tôi rất muốn đi Hokkaido.' }
        },
        {
          before: '',
          answer: 'ぜひ',
          after: ' {遊|あそ}びに {来|き}て ください。',
          distractors: ['なかなか', 'あまり', 'もう'],
          meaning: { en: 'Please do come and visit.', vi: 'Nhất định hãy đến chơi nhé.' }
        },
        {
          before: 'ぜひ {私|わたし}の うちへ {遊|あそ}びに ',
          answer: '{来|き}て ください',
          after: '。',
          distractors: [
            '{来|こ}ないで ください',
            '{来|こ}なければ なりません',
            '{来|こ}なくても いいです'
          ],
          meaning: {
            en: 'Please do come and visit my home.',
            vi: 'Nhất định hãy đến nhà tôi chơi nhé.'
          }
        }
      ],
      highlights: ['ぜひ'],
      title: { en: 'By all means (ぜひ)', vi: 'Nhất định (ぜひ)' },
      explanation: {
        en: 'ぜひ makes a wish (〜たいです), a request or an invitation (〜て ください) stronger. It is not used in negative sentences.',
        vi: 'ぜひ làm mạnh thêm điều mình muốn (〜たいです), lời nhờ hoặc lời mời (〜て ください). Không dùng ぜひ trong câu phủ định.'
      },
      examples: [
        {
          ja: 'ぜひ {北|ほっ}{海|かい}{道|どう}へ {行|い}きたいです。',
          meaning: { en: 'I definitely want to go to Hokkaido.', vi: 'Tôi rất muốn đi Hokkaido.' }
        },
        {
          ja: 'ぜひ {遊|あそ}びに {来|き}て ください。',
          meaning: {
            en: 'Please do come and visit.',
            vi: 'Nhất định anh/chị phải đến chơi nhé.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson18-hobby',
      title: { en: "Mr. Santos's hobby", vi: 'Sở thích của anh Santos' },
      titleJa: 'サントスさんの {趣|しゅ}{味|み}',
      lines: [
        {
          ja: 'サントスさんの {趣|しゅ}{味|み}は {写|しゃ}{真|しん}を {撮|と}る ことです。',
          meaning: {
            en: "Mr. Santos's hobby is taking photos.",
            vi: 'Sở thích của anh Santos là chụp ảnh.'
          }
        },
        {
          ja: '{動|どう}{物|ぶつ}の {写|しゃ}{真|しん}を よく {撮|と}ります。{特|とく}に {馬|うま}が {好|す}きです。',
          meaning: {
            en: 'He often takes photos of animals. He especially likes horses.',
            vi: 'Anh ấy hay chụp ảnh động vật. Anh ấy đặc biệt thích ngựa.'
          }
        },
        {
          ja: 'でも、{日|に}{本|ほん}では なかなか {馬|うま}を {見|み}る ことが できません。',
          meaning: {
            en: 'But it is hard to see horses in Japan.',
            vi: 'Nhưng ở Nhật khó mà thấy được ngựa.'
          }
        },
        {
          ja: '{夏|なつ}{休|やす}みに {北|ほっ}{海|かい}{道|どう}へ {行|い}って、{馬|うま}の {写|しゃ}{真|しん}を {撮|と}ります。',
          meaning: {
            en: 'In the summer break he will go to Hokkaido and take photos of horses.',
            vi: 'Nghỉ hè anh ấy sẽ đi Hokkaido chụp ảnh ngựa.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: "What is Mr. Santos's hobby?", vi: 'Sở thích của anh Santos là gì?' },
          ja: 'サントスさんの {趣|しゅ}{味|み}は {何|なん}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Taking photos', vi: 'Chụp ảnh' },
              ja: '{写|しゃ}{真|しん}を {撮|と}る こと'
            },
            {
              id: 'b',
              label: { en: 'Driving', vi: 'Lái xe' },
              ja: '{車|くるま}を {運|うん}{転|てん}する こと'
            },
            { id: 'c', label: { en: 'Singing', vi: 'Hát' }, ja: '{歌|うた}を {歌|うた}う こと' },
            {
              id: 'd',
              label: { en: 'Collecting stamps', vi: 'Sưu tầm tem' },
              ja: '{切|きっ}{手|て}を {集|あつ}める こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Which animal does he especially like?',
            vi: 'Anh ấy đặc biệt thích con vật nào?'
          },
          ja: '{特|とく}に どの {動|どう}{物|ぶつ}が {好|す}きですか。',
          choices: [
            { id: 'a', label: { en: 'Horses', vi: 'Ngựa' }, ja: '{馬|うま}' },
            { id: 'b', label: { en: 'Cats', vi: 'Mèo' }, ja: '{猫|ねこ}' },
            { id: 'c', label: { en: 'Dogs', vi: 'Chó' }, ja: '{犬|いぬ}' },
            { id: 'd', label: { en: 'Elephants', vi: 'Voi' }, ja: '{象|ぞう}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where will he go in the summer break?', vi: 'Nghỉ hè anh ấy đi đâu?' },
          ja: '{夏|なつ}{休|やす}みに どこへ {行|い}きますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Hokkaido', vi: 'Hokkaido' },
              ja: '{北|ほっ}{海|かい}{道|どう}'
            },
            { id: 'b', label: { en: 'Osaka', vi: 'Osaka' }, ja: '{大|おお}{阪|さか}' },
            { id: 'c', label: { en: 'Kyoto', vi: 'Kyoto' }, ja: '{京|きょう}{都|と}' },
            { id: 'd', label: { en: 'Tokyo', vi: 'Tokyo' }, ja: '{東|とう}{京|きょう}' }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson18-diary',
      title: { en: 'Before bed', vi: 'Trước khi ngủ' },
      titleJa: '{寝|ね}る {前|まえ}に',
      lines: [
        {
          ja: '{佐|さ}{藤|とう}さんの {趣|しゅ}{味|み}は ピアノを {弾|ひ}く ことです。',
          meaning: {
            en: "Ms. Sato's hobby is playing the piano.",
            vi: 'Sở thích của chị Sato là chơi đàn piano.'
          }
        },
        {
          ja: '{毎|まい}{日|にち} {晩|ばん}ごはんの {前|まえ}に、ピアノを {弾|ひ}きます。',
          meaning: {
            en: 'She plays the piano every day before dinner.',
            vi: 'Ngày nào chị ấy cũng chơi piano trước bữa tối.'
          }
        },
        {
          ja: '{寝|ね}る {前|まえ}に、いつも {日|にっ}{記|き}を {書|か}きます。',
          meaning: {
            en: 'She always writes in her diary before going to bed.',
            vi: 'Trước khi ngủ chị ấy luôn viết nhật ký.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: "What is Ms. Sato's hobby?", vi: 'Sở thích của chị Sato là gì?' },
          ja: '{佐|さ}{藤|とう}さんの {趣|しゅ}{味|み}は {何|なん}ですか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Playing the piano', vi: 'Chơi đàn piano' },
              ja: 'ピアノを {弾|ひ}く こと'
            },
            {
              id: 'b',
              label: { en: 'Reading diaries', vi: 'Đọc nhật ký' },
              ja: '{日|にっ}{記|き}を {読|よ}む こと'
            },
            {
              id: 'c',
              label: { en: 'Cooking', vi: 'Nấu ăn' },
              ja: '{料|りょう}{理|り}を {作|つく}る こと'
            },
            {
              id: 'd',
              label: { en: 'Collecting books', vi: 'Sưu tầm sách' },
              ja: '{本|ほん}を {集|あつ}める こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'When does she play the piano?', vi: 'Chị ấy chơi piano khi nào?' },
          ja: 'いつ ピアノを {弾|ひ}きますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Before dinner', vi: 'Trước bữa tối' },
              ja: '{晩|ばん}ごはんの {前|まえ}'
            },
            {
              id: 'b',
              label: { en: 'Before breakfast', vi: 'Trước bữa sáng' },
              ja: '{朝|あさ}ごはんの {前|まえ}'
            },
            {
              id: 'c',
              label: { en: 'Before lunch', vi: 'Trước bữa trưa' },
              ja: '{昼|ひる}ごはんの {前|まえ}'
            },
            {
              id: 'd',
              label: { en: 'Before going to bed', vi: 'Trước khi ngủ' },
              ja: '{寝|ね}る {前|まえ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What does she do before going to bed?',
            vi: 'Trước khi ngủ chị ấy làm gì?'
          },
          ja: '{寝|ね}る {前|まえ}に、{何|なに}を しますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Writes in her diary', vi: 'Viết nhật ký' },
              ja: '{日|にっ}{記|き}を {書|か}きます'
            },
            {
              id: 'b',
              label: { en: 'Listens to music', vi: 'Nghe nhạc' },
              ja: '{音|おん}{楽|がく}を {聞|き}きます'
            },
            { id: 'c', label: { en: 'Watches TV', vi: 'Xem tivi' }, ja: 'テレビを {見|み}ます' },
            {
              id: 'd',
              label: { en: 'Calls a friend', vi: 'Gọi điện cho bạn bè' },
              ja: '{友|とも}{達|だち}に {電|でん}{話|わ}します'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson18-internet',
      title: { en: 'A hotel in Kyoto', vi: 'Khách sạn ở Kyoto' },
      titleJa: '{京|きょう}{都|と}の ホテル',
      lines: [
        {
          ja: 'ミラーさんは {来|らい}{週|しゅう} {京|きょう}{都|と}へ {行|い}きます。',
          meaning: {
            en: 'Mr. Miller is going to Kyoto next week.',
            vi: 'Tuần sau anh Miller đi Kyoto.'
          }
        },
        {
          ja: 'きのう インターネットで ホテルを {予|よ}{約|やく}しました。',
          meaning: {
            en: 'He booked a hotel on the internet yesterday.',
            vi: 'Hôm qua anh ấy đã đặt khách sạn trên Internet.'
          }
        },
        {
          ja: 'ホテルでは カードで {払|はら}う ことが できません。',
          meaning: {
            en: 'He cannot pay by card at the hotel.',
            vi: 'Ở khách sạn không trả bằng thẻ được.'
          }
        },
        {
          ja: '{京|きょう}{都|と}へ {行|い}く {前|まえ}に、{銀|ぎん}{行|こう}で お{金|かね}を {下|お}ろさなければ なりません。',
          meaning: {
            en: 'He has to withdraw money at the bank before he goes to Kyoto.',
            vi: 'Trước khi đi Kyoto, anh ấy phải rút tiền ở ngân hàng.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What did he book on the internet?',
            vi: 'Anh ấy đã đặt gì trên Internet?'
          },
          ja: 'インターネットで {何|なに}を {予|よ}{約|やく}しましたか。',
          choices: [
            { id: 'a', label: { en: 'A hotel', vi: 'Khách sạn' }, ja: 'ホテル' },
            { id: 'b', label: { en: 'A restaurant', vi: 'Nhà hàng' }, ja: 'レストラン' },
            { id: 'c', label: { en: 'A flight', vi: 'Máy bay' }, ja: '{飛|ひ}{行|こう}{機|き}' },
            {
              id: 'd',
              label: { en: 'The Shinkansen', vi: 'Tàu Shinkansen' },
              ja: '{新|しん}{幹|かん}{線|せん}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Can he pay by card at the hotel?',
            vi: 'Ở khách sạn có trả bằng thẻ được không?'
          },
          ja: 'ホテルで カードで {払|はら}う ことが できますか。',
          choices: [
            {
              id: 'a',
              label: { en: 'No, he cannot', vi: 'Không, không được' },
              ja: 'いいえ、できません'
            },
            { id: 'b', label: { en: 'Yes, he can', vi: 'Có, được' }, ja: 'はい、できます' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'What must he do before going to Kyoto?',
            vi: 'Trước khi đi Kyoto, anh ấy phải làm gì?'
          },
          ja: '{京|きょう}{都|と}へ {行|い}く {前|まえ}に、{何|なに}を しなければ なりませんか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Withdraw money', vi: 'Rút tiền' },
              ja: 'お{金|かね}を {下|お}ろさなければ なりません'
            },
            {
              id: 'b',
              label: { en: 'Get a card', vi: 'Làm thẻ' },
              ja: 'カードを {作|つく}らなければ なりません'
            },
            {
              id: 'c',
              label: { en: 'Drive a car', vi: 'Lái xe' },
              ja: '{車|くるま}を {運|うん}{転|てん}しなければ なりません'
            },
            {
              id: 'd',
              label: { en: 'Write in a diary', vi: 'Viết nhật ký' },
              ja: '{日|にっ}{記|き}を {書|か}かなければ なりません'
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
      title: { en: 'Movement verbs', vi: 'Động tác chuyển động' },
      includeInQuiz: false,
      intro: {
        en: 'Common action verbs for describing physical movement.',
        vi: 'Động từ hành động thường gặp khi miêu tả chuyển động cơ thể.'
      },
      items: [
        {
          word: '{飛|と}ぶ',
          partOfSpeech: 'verb',
          meaning: { en: 'to fly', vi: 'bay' }
        },
        {
          word: '{跳|と}ぶ',
          partOfSpeech: 'verb',
          meaning: { en: 'to jump', vi: 'nhảy' }
        },
        {
          word: '{登|のぼ}る',
          partOfSpeech: 'verb',
          meaning: { en: 'to climb', vi: 'leo, trèo' }
        },
        {
          word: '{走|はし}る',
          partOfSpeech: 'verb',
          meaning: { en: 'to run', vi: 'chạy' }
        },
        {
          word: '{泳|およ}ぐ',
          partOfSpeech: 'verb',
          meaning: { en: 'to swim', vi: 'bơi' }
        },
        {
          word: 'もぐる',
          partOfSpeech: 'verb',
          meaning: { en: 'to dive, to go underwater', vi: 'lặn' }
        },
        {
          word: '{飛|と}び{込|こ}む',
          partOfSpeech: 'verb',
          meaning: { en: 'to jump into', vi: 'nhảy xuống' }
        },
        {
          word: '{逆|さか}{立|だ}ちする',
          partOfSpeech: 'verb',
          meaning: { en: 'to do a handstand', vi: 'lộn ngược, trồng cây chuối' }
        },
        {
          word: 'はう',
          partOfSpeech: 'verb',
          meaning: { en: 'to crawl', vi: 'bò, trườn' }
        },
        {
          word: 'ける',
          partOfSpeech: 'verb',
          meaning: { en: 'to kick', vi: 'đá (bằng chân)' }
        },
        {
          word: '{振|ふ}る',
          partOfSpeech: 'verb',
          meaning: { en: 'to wave, to shake', vi: 'vẫy (tay), lắc' }
        },
        {
          word: '{持|も}ち{上|あ}げる',
          partOfSpeech: 'verb',
          meaning: { en: 'to lift up', vi: 'nâng, nhấc' }
        },
        {
          word: '{投|な}げる',
          partOfSpeech: 'verb',
          meaning: { en: 'to throw', vi: 'ném' }
        },
        {
          word: 'たたく',
          partOfSpeech: 'verb',
          meaning: { en: 'to hit, to strike', vi: 'đấm, đập, vỗ' }
        },
        {
          word: '{引|ひ}く',
          partOfSpeech: 'verb',
          meaning: {
            en: 'to pull',
            vi: 'kéo (hành động kéo)'
          }
        },
        {
          word: '{押|お}す',
          partOfSpeech: 'verb',
          meaning: { en: 'to push', vi: 'đẩy' }
        },
        {
          word: '{曲|ま}げる',
          partOfSpeech: 'verb',
          meaning: { en: 'to bend', vi: 'uốn, gập' }
        },
        {
          word: '{伸|の}ばす',
          partOfSpeech: 'verb',
          meaning: { en: 'to stretch, to straighten', vi: 'duỗi thẳng, kéo dài' }
        },
        {
          word: '{転|ころ}ぶ',
          partOfSpeech: 'verb',
          meaning: { en: 'to fall down, to trip', vi: 'ngã' }
        },
        {
          word: '{振|ふ}り{向|む}く',
          partOfSpeech: 'verb',
          meaning: { en: 'to look back, to turn around', vi: 'ngoảnh lại' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          word: '{故|ふる}{郷|さと}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Furusato (song title meaning "hometown")',
            vi: 'Furusato (tên bài hát nghĩa là "quê nhà")'
          }
        },
        {
          word: 'ビートルズ',
          partOfSpeech: 'noun',
          meaning: { en: 'the Beatles (British band)', vi: 'Beatles (ban nhạc Anh)' }
        },
        {
          word: '{秋|あき}{葉|は}{原|ばら}',
          partOfSpeech: 'noun',
          meaning: { en: 'Akihabara (district in Tokyo)', vi: 'Akihabara (quận ở Tokyo)' }
        }
      ]
    }
  ]
};
