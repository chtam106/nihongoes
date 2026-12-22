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
      meaning: { en: 'can do, to be able to', vi: 'có thể, làm được' }
    },
    {
      word: '{洗|あら}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to wash', vi: 'rửa' }
    },
    {
      word: '{弾|ひ}きます',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to play a musical instrument (e.g. piano)',
        vi: 'chơi nhạc cụ (như đàn piano)'
      }
    },
    {
      word: '{歌|うた}います',
      partOfSpeech: 'verb',
      meaning: { en: 'to sing', vi: 'hát' }
    },
    {
      word: '{集|あつ}めます',
      partOfSpeech: 'verb',
      meaning: { en: 'to collect, to gather', vi: 'sưu tầm, thu thập' }
    },
    {
      word: '{捨|す}てます',
      partOfSpeech: 'verb',
      meaning: { en: 'to throw away, to discard', vi: 'vứt, bỏ đi' }
    },
    {
      word: '{換|か}えます',
      partOfSpeech: 'verb',
      meaning: { en: 'to exchange (money), to change', vi: 'đổi (tiền), trao đổi' }
    },
    {
      word: '{運|うん}{転|てん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to drive', vi: 'lái (xe)' }
    },
    {
      word: '{予|よ}{約|やく}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to reserve, to book', vi: 'đặt chỗ, đặt trước' }
    },
    {
      word: 'ピアノ',
      partOfSpeech: 'noun',
      meaning: { en: 'piano', vi: 'đàn piano' }
    },
    {
      word: '～メートル',
      partOfSpeech: 'suffix',
      meaning: { en: 'meter (unit of length)', vi: 'mét (đơn vị đo)' }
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
    }
  ],
  phrases: [
    {
      word: '{特|とく}に',
      partOfSpeech: 'adverb',
      meaning: { en: 'especially', vi: 'đặc biệt là' }
    },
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
      word: 'なかなか',
      partOfSpeech: 'adverb',
      meaning: {
        en: 'not easily, not as expected (with negative)',
        vi: 'khó mà, mãi mà (dùng với thể phủ định)'
      }
    },
    {
      word: '{本|ほん}{当|とう}ですか。',
      partOfSpeech: 'expression',
      meaning: { en: 'Really?', vi: 'Thật không ạ?' }
    },
    {
      word: 'ぜひ',
      partOfSpeech: 'adverb',
      meaning: { en: 'by all means, definitely', vi: 'nhất định' }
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
            vi: 'Ảnh động vật. Đặc biệt tôi rất thích ngựa.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'へえ、それは {面|おも}{白|しろ}いですね。{日|に}{本|ほん}に {来|き}てから {馬|うま}の {写|しゃ}{真|しん}を {撮|と}りましたか。',
          meaning: {
            en: 'Oh, that is interesting. Since you came to Japan, have you taken photos of horses?',
            vi: 'Thế à. Thú vị nhỉ. Từ khi anh đến Nhật, anh đã chụp ảnh ngựa chưa?'
          }
        },
        {
          speakerId: 'santos',
          ja: 'いいえ、まだです。{日|に}{本|ほん}では なかなか {馬|うま}を {見|み}る ことが できません。',
          meaning: {
            en: 'No, not yet. In Japan it is hard to find chances to see horses.',
            vi: 'Chưa ạ. Ở Nhật khó mà có cơ hội để xem ngựa.'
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
            vi: 'Thật không ạ? Thế thì nghỉ hè nhất định tôi phải đi.'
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
          meaning: { en: 'Mr. Miller, can you drive?', vi: 'Anh Miller biết lái xe không?' }
        },
        {
          speakerId: 'miller',
          ja: 'はい、できます。でも {日|に}{本|ほん}では まだ {運|うん}{転|てん}した ことが ありません。',
          meaning: {
            en: 'Yes, I can. But I have never driven in Japan yet.',
            vi: 'Có, tôi biết lái. Nhưng ở Nhật tôi chưa từng lái xe.'
          }
        },
        {
          speakerId: 'lin',
          ja: '{日|に}{本|ほん}に {来|く}る {前|まえ}に {免|めん}{許|きょ}を {取|と}りましたか。',
          meaning: {
            en: 'Did you get a license before coming to Japan?',
            vi: 'Trước khi đến Nhật anh đã lấy bằng lái chưa?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'いいえ、{国|くに}で {取|と}りました。{日|に}{本|ほん}の {免|めん}{許|きょ}に {換|か}えたいです。',
          meaning: {
            en: 'No, I got it in my country. I want to exchange it for a Japanese license.',
            vi: 'Không, tôi lấy ở nước tôi. Tôi muốn đổi sang bằng Nhật.'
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
            vi: 'Nghe nhạc. Tôi cũng chơi piano được một chút.'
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
          ja: '{日|にっ}{記|き}を {書|か}きます。{今|きょ}{日|う}の ことを {書|か}いて から {寝|ね}ます。',
          meaning: {
            en: 'I write in my diary. I go to sleep after writing about today.',
            vi: 'Tôi viết nhật ký. Viết xong việc hôm nay rồi mới ngủ.'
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
            vi: 'Ngày mai tôi đi đến Kyoto. (nói thân mật)'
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
        en: 'The dictionary form is the plain non-past form of a verb, the form you look up in a dictionary. Friends and family use it in casual speech; this lesson builds ことが できます, {趣|しゅ}{味|み}は 〜ことです and まえに on it.',
        vi: 'Thể nguyên dạng là dạng thân mật không quá khứ của động từ, cũng là dạng tra trong từ điển. Bạn bè, người nhà dùng thể này khi nói chuyện thân mật. Bài này ghép nó vào các mẫu ことが できます, {趣|しゅ}{味|み}は 〜ことです và まえに.'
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
            en: 'Read the newspaper every morning. (plain)',
            vi: 'Mỗi sáng đọc báo. (thân mật)'
          }
        }
      ]
    },
    {
      pattern: 'N / V-{こと|こと} が できます',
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
          meaning: { en: 'Mr. Miller can read kanji.', vi: 'Anh Miller có thể đọc chữ Hán.' }
        },
        {
          before: 'カードで ',
          answer: '{払|はら}う',
          after: ' ことが できますか。',
          distractors: ['{払|はら}い', '{払|はら}って', '{払|はら}わ'],
          meaning: { en: 'Can I pay by card?', vi: 'Có thể trả bằng thẻ không?' }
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
        en: 'N が できます expresses ability with a noun of action or skill ({運|うん}{転|てん}, {日|に}{本|ほん}{語|ご}, ピアノ). For verbs, use dictionary form + こと. The particle が marks what you can do.',
        vi: 'N が できます diễn tả khả năng với danh từ hành động hoặc kỹ năng ({運|うん}{転|てん}, {日|に}{本|ほん}{語|ご}, ピアノ). Với động từ: thể nguyên dạng + こと. Trợ từ が đánh dấu việc có thể làm.'
      },

      examples: [
        {
          ja: 'ミラーさんは {漢|かん}{字|じ}を {読|よ}む ことが できます。',
          meaning: { en: 'Mr. Miller can read kanji.', vi: 'Anh Miller có thể đọc chữ Hán.' }
        },
        {
          ja: '{雪|ゆき}が たくさん {降|ふ}りましたから、ことしは スキーが できます。',
          meaning: {
            en: 'It snowed a lot, so we can ski this year.',
            vi: 'Vì tuyết rơi nhiều nên năm nay có thể trượt tuyết.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{運|うん}{転|てん}が できますか。',
            meaning: { en: 'Can you drive?', vi: 'Anh/Chị biết lái xe không?' },

            dialogueGroup: 'qa-18-2-1'
          },
          {
            ja: 'はい、できます。',
            meaning: { en: 'Yes, I can.', vi: 'Có, tôi biết lái.' },
            dialogueGroup: 'qa-18-2-1'
          },
          {
            ja: 'カードで {払|はら}う ことが できますか。',
            meaning: { en: 'Can I pay by card?', vi: 'Tôi có thể trả bằng thẻ được không?' },

            dialogueGroup: 'qa-18-2-2'
          },
          {
            ja: 'すみません。{現|げん}{金|きん}で {払|はら}って ください。',
            meaning: {
              en: 'Sorry. Please pay in cash.',
              vi: 'Xin lỗi, xin anh/chị hãy trả bằng tiền mặt.'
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
        en: '{私|わたし}の {趣|しゅ}{味|み}は N です states a hobby with a noun ({音|おん}{楽|がく}). Use dictionary form + こと for a specific activity.',
        vi: '{私|わたし}の {趣|しゅ}{味|み}は N です nói sở thích bằng danh từ ({音|おん}{楽|がく}). Dùng thể nguyên dạng + こと để nói cụ thể hơn.'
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
          before: '{日|に}{本|ほん}に ',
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
        en: 'A まえに、B: B happens first, then A. {寝|ね}る まえに、{本|ほん}を {読|よ}みます means I read first, then go to bed. The A verb is always in dictionary form, even for past events; the tense goes on the last verb of the sentence ({勉|べん}{強|きょう}しました). After an action noun add の ({食|しょく}{事|じ}の まえに: before a meal). After an amount of time drop の, and it means "ago" (1{時|じ}{間|かん} まえに: one hour ago).',
        vi: 'A まえに、B: việc B làm trước, việc A làm sau. {寝|ね}る まえに、{本|ほん}を {読|よ}みます nghĩa là đọc sách trước, rồi mới đi ngủ. Động từ ở vế A luôn ở thể nguyên dạng, kể cả khi chuyện đã xảy ra. Thì quá khứ hay hiện tại nằm ở động từ cuối câu ({勉|べん}{強|きょう}しました). Sau danh từ chỉ hoạt động thì thêm の ({食|しょく}{事|じ}の まえに: trước bữa ăn). Sau một khoảng thời gian thì không dùng の, và nghĩa là "cách đây" (1{時|じ}{間|かん} まえに: cách đây 1 tiếng).'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}に {来|く}る {前|まえ}に、{日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}しました。',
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
            vi: 'Anh Tanaka đã đi ra ngoài cách đây 1 tiếng.'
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
          before: '{忙|いそが}しくて、なかなか {映|えい}{画|が}を {見|み}に {行|い}け',
          answer: 'ません',
          after: '。',
          distractors: ['ます', 'ました', 'ましょう'],
          meaning: {
            en: "I'm so busy I can hardly ever go to the movies.",
            vi: 'Bận quá nên mãi mà không đi xem phim được.'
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
        en: 'なかなか with a negative verb means something does not happen easily or as expected. Often used with 〜では to set the place or situation.',
        vi: 'なかなか kèm động từ phủ định nghĩa việc khó xảy ra hoặc không như mong đợi. Thường dùng với 〜では để nói địa điểm hoặc hoàn cảnh.'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}では なかなか {馬|うま}を {見|み}る ことが できません。',
          meaning: {
            en: 'In Japan it is hard to find chances to see horses.',
            vi: 'Ở Nhật khó mà có cơ hội để thấy ngựa.'
          }
        },
        {
          ja: '{忙|いそが}しくて、なかなか {映|えい}{画|が}を {見|み}に {行|い}けません。',
          meaning: {
            en: 'I am busy, so I can hardly go to see movies.',
            vi: 'Bận nên khó mà đi xem phim.'
          }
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
          meaning: {
            en: 'I really want to go to Hokkaido.',
            vi: 'Tôi nhất định muốn đi đến Hokkaido.'
          }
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
        en: 'ぜひ adds strong emphasis to a wish (〜たい) or to a request or invitation (〜てください), like "by all means". Do not use it with a negative or to guess what will happen.',
        vi: 'ぜひ nhấn mạnh khi nói mong muốn (〜たい) hoặc khi nhờ, khi mời (〜てください), giống "nhất định", "rất mong". Không dùng ぜひ trong câu phủ định hay câu đoán chuyện sẽ xảy ra.'
      },
      examples: [
        {
          ja: 'ぜひ {北|ほっ}{海|かい}{道|どう}へ {行|い}きたいです。',
          meaning: {
            en: 'I definitely want to go to Hokkaido.',
            vi: 'Tôi rất muốn đi đến Hokkaido.'
          }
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
      title: { en: 'Weekend hobbies', vi: 'Sở thích cuối tuần' },
      titleJa: '{週|しゅう}{末|まつ}の {趣|しゅ}{味|み}',

      lines: [
        {
          ja: 'サントスさんの {趣|しゅ}{味|み}は {写|しゃ}{真|しん}です。{動|どう}{物|ぶつ}の {写|しゃ}{真|しん}を よく {撮|と}ります。',
          meaning: {
            en: "Mr. Santos's hobby is photography. He often takes photos of animals.",
            vi: 'Sở thích của anh Santos là chụp ảnh. Anh ấy hay chụp ảnh động vật.'
          }
        },
        {
          ja: '{特|とく}に {馬|うま}が {好|す}きです。でも {日|に}{本|ほん}では なかなか {馬|うま}を {見|み}る ことが できません。',
          meaning: {
            en: 'He especially likes horses. But in Japan he can hardly see horses.',
            vi: 'Anh ấy đặc biệt thích ngựa. Nhưng ở Nhật khó mà thấy ngựa.'
          }
        },
        {
          ja: '{夏|なつ}{休|やす}みに ぜひ {北|ほっ}{海|かい}{道|どう}へ {行|い}きたいと {思|おも}っています。',
          meaning: {
            en: 'He definitely wants to go to Hokkaido during summer vacation.',
            vi: 'Anh ấy nhất định muốn đi đến Hokkaido vào kỳ nghỉ hè.'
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
              label: { en: 'Photography', vi: 'Chụp ảnh' },
              ja: '{写|しゃ}{真|しん}'
            },
            {
              id: 'b',
              label: { en: 'Driving', vi: 'Lái xe' },
              ja: '{運|うん}{転|てん}'
            },
            {
              id: 'c',
              label: { en: 'Singing', vi: 'Hát' },
              ja: '{歌|うた}'
            },
            {
              id: 'd',
              label: { en: 'Collecting coins', vi: 'Sưu tầm tiền xu' },
              ja: 'コイン{集|あつ}め'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What animal does he especially like?',
            vi: 'Anh ấy đặc biệt thích con gì?'
          },
          ja: '{特|とく}に どの {動|どう}{物|ぶつ}が {好|す}きですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Horses', vi: 'Ngựa' },
              ja: '{馬|うま}'
            },
            {
              id: 'b',
              label: { en: 'Cats', vi: 'Mèo' },
              ja: '{猫|ねこ}'
            },
            {
              id: 'c',
              label: { en: 'Birds', vi: 'Chim' },
              ja: '{鳥|とり}'
            },
            {
              id: 'd',
              label: { en: 'Fish', vi: 'Cá' },
              ja: '{魚|さかな}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Where does he want to go?', vi: 'Anh ấy muốn đi đâu?' },
          ja: 'どこへ {行|い}きたいと {思|おも}っていますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Hokkaido', vi: 'Hokkaido' },
              ja: '{北|ほっ}{海|かい}{道|どう}'
            },
            {
              id: 'b',
              label: { en: 'Osaka', vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            {
              id: 'c',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              ja: '{京|きょう}{都|と}'
            },
            {
              id: 'd',
              label: { en: 'Akihabara', vi: 'Akihabara' },
              ja: '{秋|あき}{葉|は}{原|ばら}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson18-diary',
      title: { en: 'Before bed', vi: 'Trước khi ngủ' },
      titleJa: '{寝|ね}る {前|まえ}',

      lines: [
        {
          ja: '{佐|さ}{藤|とう}さんは {寝|ね}る {前|まえ}に {日|にっ}{記|き}を {書|か}きます。',
          meaning: {
            en: 'Ms. Sato writes in her diary before going to bed.',
            vi: 'Chị Sato viết nhật ký trước khi đi ngủ.'
          }
        },
        {
          ja: 'その {日|ひ}の ことと、{次|つぎ}の {日|ひ}の {予|よ}{定|てい}を {書|か}きます。',
          meaning: {
            en: 'She writes about that day and her plans for the next day.',
            vi: 'Cô ấy viết về chuyện trong ngày và kế hoạch ngày hôm sau.'
          }
        },
        {
          ja: '{食|しょく}{事|じ}の {前|まえ}には {必|かなら}ず {手|て}を {洗|あら}います。',
          meaning: {
            en: 'Before meals she always washes her hands.',
            vi: 'Trước bữa ăn chị ấy luôn rửa tay.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'When does Ms. Sato write her diary?',
            vi: 'Chị Sato viết nhật ký khi nào?'
          },
          ja: '{佐|さ}{藤|とう}さんは いつ {日|にっ}{記|き}を {書|か}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Before bed', vi: 'Trước khi ngủ' },
              ja: '{寝|ね}る {前|まえ}'
            },
            {
              id: 'b',
              label: { en: 'After breakfast', vi: 'Sau bữa sáng' },
              ja: '{朝|あさ}ごはんの あと'
            },
            {
              id: 'c',
              label: { en: 'At lunch', vi: 'Lúc trưa' },
              ja: '{昼|ひる}'
            },
            {
              id: 'd',
              label: { en: 'On the train', vi: 'Trên tàu' },
              ja: '{電|でん}{車|しゃ}の {中|なか}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What does she write about?', vi: 'Chị ấy viết về gì?' },
          ja: '{何|なに}について {書|か}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Today and tomorrow', vi: 'Hôm nay và ngày mai' },
              ja: '{今日|きょう}と {明日|あした}'
            },
            {
              id: 'b',
              label: { en: 'Only weather', vi: 'Chỉ thời tiết' },
              ja: '{天|てん}{気|き}だけ'
            },
            {
              id: 'c',
              label: { en: 'Only work', vi: 'Chỉ công việc' },
              ja: '{仕|し}{事|ごと}だけ'
            },
            { id: 'd', label: { en: 'Recipes', vi: 'Công thức nấu ăn' }, ja: 'レシピ' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What does she do before meals?', vi: 'Trước bữa ăn chị ấy làm gì?' },
          ja: '{食|しょく}{事|じ}の {前|まえ}に {何|なに}を しますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Washes her hands', vi: 'Rửa tay' },
              ja: '{手|て}を {洗|あら}います'
            },
            {
              id: 'b',
              label: { en: 'Takes a bath', vi: 'Tắm bồn' },
              ja: 'お{風|ふ}{呂|ろ}に {入|はい}ります'
            },
            {
              id: 'c',
              label: { en: 'Calls a friend', vi: 'Gọi bạn' },
              ja: '{友|とも}{達|だち}に {電|でん}{話|わ}します'
            },
            {
              id: 'd',
              label: { en: 'Drives a car', vi: 'Lái xe' },
              ja: '{車|くるま}を {運|うん}{転|てん}します'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson18-internet',
      title: { en: 'Booking online', vi: 'Đặt chỗ trên mạng' },
      titleJa: 'ネットで {予|よ}{約|やく}',

      lines: [
        {
          ja: 'ミラーさんは インターネットで ホテルを {予|よ}{約|やく}する ことが できます。',
          meaning: {
            en: 'Mr. Miller can book a hotel on the Internet.',
            vi: 'Anh Miller có thể đặt khách sạn trên mạng.'
          }
        },
        {
          ja: 'でも、カードで {払|はら}う ことが できません。{現|げん}{金|きん}で {払|はら}わなければ なりません。',
          meaning: {
            en: 'But he cannot pay by card. He has to pay in cash.',
            vi: 'Nhưng không trả bằng thẻ được. Phải trả bằng tiền mặt.'
          }
        },
        {
          ja: '{出|しゅっ}{発|ぱつ}の 1{週|しゅう}{間|かん} {前|まえ}に {予|よ}{約|やく}しました。',
          meaning: {
            en: 'He booked one week before departure.',
            vi: 'Anh ấy đặt trước một tuần so với ngày đi.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What can Mr. Miller do online?', vi: 'Anh Miller làm gì trên mạng?' },
          ja: 'ミラーさんは インターネットで {何|なに}が できますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Book a hotel', vi: 'Đặt khách sạn' },
              ja: 'ホテルを {予|よ}{約|やく}する'
            },
            {
              id: 'b',
              label: { en: 'Drive a car', vi: 'Lái xe' },
              ja: '{車|くるま}を {運|うん}{転|てん}する'
            },
            {
              id: 'c',
              label: { en: 'Sing songs', vi: 'Hát' },
              ja: '{歌|うた}を {歌|うた}う'
            },
            {
              id: 'd',
              label: { en: 'Wash clothes', vi: 'Giặt quần áo' },
              ja: '{洗|せん}{濯|たく}を する'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How can he pay?', vi: 'Anh ấy trả tiền thế nào?' },
          ja: 'どう {払|はら}いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Cash only', vi: 'Chỉ tiền mặt' },
              ja: '{現|げん}{金|きん}だけ'
            },
            { id: 'b', label: { en: 'Card only', vi: 'Chỉ thẻ' }, ja: 'カードだけ' },
            { id: 'c', label: { en: 'Either way', vi: 'Cả hai đều được' }, ja: 'どちらでも' },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'When did he book?', vi: 'Anh ấy đặt khi nào?' },
          ja: 'いつ {予|よ}{約|やく}しましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'One week before departure', vi: 'Một tuần trước khi đi' },
              ja: '{出|しゅっ}{発|ぱつ}の 1{週|しゅう}{間|かん} {前|まえ}'
            },
            {
              id: 'b',
              label: { en: 'On the day of departure', vi: 'Ngày đi' },
              ja: '{出|しゅっ}{発|ぱつ}の {日|ひ}'
            },
            {
              id: 'c',
              label: { en: 'One month after', vi: 'Một tháng sau' },
              ja: '1か{月|げつ} あと'
            },
            {
              id: 'd',
              label: { en: 'He did not book', vi: 'Không đặt' },
              ja: '{予|よ}{約|やく}して いません'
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
