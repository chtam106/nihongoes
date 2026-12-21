import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 13 (欲しい, 〜たい, purpose に, どこか/何か). */
export const n5Lesson13: Lesson = {
  id: 'lesson-13',
  number: 13,
  title: {
    en: 'I want to go to Japan',
    vi: 'Tôi muốn đi Nhật Bản'
  },
  focus: {
    en: 'Say what you want with 欲しい and 〜たい, and explain where you go with 〜に 行きます for a purpose.',
    vi: 'Nói muốn có gì với 欲しい và muốn làm gì với 〜たい, và nói đi đâu để làm gì bằng 〜に 行きます.'
  },
  vocab: [
    {
      kana: 'あそびます',
      partOfSpeech: 'verb',
      kanji: '遊びます',
      romaji: 'asobimasu',
      meaning: {
        en: 'to play games or sports, have fun',
        vi: 'chơi trò chơi, chơi thể thao, đi chơi'
      },
      ruby: [{ base: '遊', reading: 'あそ' }]
    },
    {
      kana: 'およぎます',
      partOfSpeech: 'verb',
      kanji: '泳ぎます',
      romaji: 'oyogimasu',
      meaning: { en: 'to swim', vi: 'bơi' },
      ruby: [{ base: '泳', reading: 'およ' }]
    },
    {
      kana: 'むかえます',
      partOfSpeech: 'verb',
      kanji: '迎えます',
      romaji: 'mukaemasu',
      meaning: { en: 'to pick up, to meet (someone arriving)', vi: 'đón (người)' },
      ruby: [{ base: '迎', reading: 'むか' }]
    },
    {
      kana: 'つかれます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: '疲れます',
      romaji: 'tsukaremasu',
      meaning: {
        en: 'to get tired (state: つかれました)',
        vi: 'mệt (trạng thái: つかれました)'
      },
      ruby: [{ base: '疲', reading: 'つか' }]
    },
    {
      kana: 'けっこんします',
      partOfSpeech: 'verb',
      kanji: '結婚します',
      romaji: 'kekkon shimasu',
      meaning: { en: 'to get married', vi: 'kết hôn, lập gia đình, cưới' },
      ruby: [
        { base: '結', reading: 'けっ' },
        { base: '婚', reading: 'こん' }
      ]
    },
    {
      kana: 'かいものします',
      partOfSpeech: 'verb',
      kanji: '買い物します',
      romaji: 'kaimono shimasu',
      meaning: { en: 'to shop', vi: 'mua sắm, mua hàng' },
      ruby: [
        { base: '買', reading: 'か' },
        { base: '物', reading: 'もの' }
      ]
    },
    {
      kana: 'しょくじします',
      partOfSpeech: 'verb',
      kanji: '食事します',
      romaji: 'shokuji shimasu',
      meaning: { en: 'to have a meal', vi: 'ăn cơm, dùng bữa' },
      ruby: [
        { base: '食', reading: 'しょく' },
        { base: '事', reading: 'じ' }
      ]
    },
    {
      kana: 'さんぽします',
      partOfSpeech: 'verb',
      kanji: '散歩します',
      romaji: 'sanpo shimasu',
      meaning: {
        en: 'to take a walk (公園を～: walk in the park)',
        vi: 'đi dạo (公園を～: dạo ở công viên)'
      },
      ruby: [
        { base: '散', reading: 'さん' },
        { base: '歩', reading: 'ぽ' }
      ]
    },
    {
      kana: 'たいへん [な]',
      partOfSpeech: 'adjective',
      kanji: '大変 [な]',
      romaji: 'taihen [na]',
      meaning: { en: 'tough, hard', vi: 'vất vả, khó khăn, khổ' },
      ruby: [
        { base: '大', reading: 'たい' },
        { base: '変', reading: 'へん' }
      ]
    },
    {
      kana: 'ほしい',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      kanji: '欲しい',
      romaji: 'hoshii',
      meaning: { en: 'to want (a thing)', vi: 'muốn có' },
      ruby: [{ base: '欲', reading: 'ほ' }]
    },
    {
      kana: 'ひろい',
      partOfSpeech: 'adjective',
      kanji: '広い',
      romaji: 'hiroi',
      meaning: { en: 'spacious, wide', vi: 'rộng' },
      ruby: [{ base: '広', reading: 'ひろ' }]
    },
    {
      kana: 'せまい',
      partOfSpeech: 'adjective',
      kanji: '狭い',
      romaji: 'semai',
      meaning: { en: 'narrow, cramped', vi: 'chật, hẹp' },
      ruby: [{ base: '狭', reading: 'せま' }]
    },
    {
      kana: 'プール',
      partOfSpeech: 'noun',
      romaji: 'pūru',
      meaning: { en: 'swimming pool', vi: 'pool - bể bơi' }
    },
    {
      kana: 'かわ',
      partOfSpeech: 'noun',
      kanji: '川',
      romaji: 'kawa',
      meaning: { en: 'river', vi: 'sông' },
      ruby: [{ base: '川', reading: 'かわ' }]
    },
    {
      kana: 'びじゅつ',
      partOfSpeech: 'noun',
      kanji: '美術',
      romaji: 'bijutsu',
      meaning: { en: 'fine arts', vi: 'mỹ thuật' },
      ruby: [
        { base: '美', reading: 'び' },
        { base: '術', reading: 'じゅつ' }
      ]
    },
    {
      kana: 'つり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '釣り',
      romaji: 'tsuri',
      meaning: { en: 'fishing (～を します: go fishing)', vi: 'câu cá (～を します: đi câu)' },
      ruby: [{ base: '釣', reading: 'つ' }]
    },
    {
      kana: 'スキー',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      romaji: 'sukī',
      meaning: {
        en: 'skiing (～を します: go skiing)',
        vi: 'ski - trượt tuyết (～を します: đi trượt)'
      }
    },
    {
      kana: 'しゅうまつ',
      partOfSpeech: 'noun',
      kanji: '週末',
      romaji: 'shūmatsu',
      meaning: { en: 'weekend', vi: 'cuối tuần' },
      ruby: [
        { base: '週', reading: 'しゅう' },
        { base: '末', reading: 'まつ' }
      ]
    },
    {
      kana: 'おしょうがつ',
      partOfSpeech: 'noun',
      kanji: 'お正月',
      romaji: 'oshōgatsu',
      meaning: { en: 'New Year', vi: 'Tết Dương lịch, năm mới' },
      ruby: [
        { base: '正', reading: 'しょう' },
        { base: '月', reading: 'がつ' }
      ]
    },
    {
      kana: '～ごろ',
      partOfSpeech: 'suffix',
      romaji: '~goro',
      meaning: {
        en: 'around (a specific time point)',
        vi: 'khoảng (một mốc thời gian cụ thể)'
      }
    },
    {
      kana: 'なにか',
      partOfSpeech: 'pronoun',
      kanji: '何か',
      romaji: 'nanika',
      meaning: { en: 'something', vi: 'một thứ gì đó (không nói rõ là gì)' },
      ruby: [{ base: '何', reading: 'なに' }]
    },
    {
      kana: 'どこか',
      partOfSpeech: 'pronoun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      romaji: 'dokoka',
      meaning: { en: 'somewhere', vi: 'một nơi nào đó (không nói rõ là đâu)' }
    }
  ],
  phrases: [
    {
      kana: 'のどが かわきます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      kanji: 'のどが 渇きます。',
      romaji: 'Nodo ga kawakimasu.',
      meaning: {
        en: 'I get thirsty. (state: のどが かわきました)',
        vi: 'Khát. (trạng thái: のどが かわきました)'
      },
      ruby: [{ base: '渇', reading: 'かわ' }]
    },
    {
      kana: 'おなかが すきます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'adjective' },
      romaji: 'Onaka ga sukimasu.',
      meaning: {
        en: 'I get hungry. (state: おなかが すきました)',
        vi: 'Đói. (trạng thái: おなかが すきました)'
      }
    },
    {
      kana: 'そう しましょう。',
      partOfSpeech: 'expression',
      romaji: 'Sō shimashō.',
      meaning: { en: 'Let\u0027s do that.', vi: 'Nhất trí. / Hãy làm vậy đi.' }
    },
    {
      kana: 'ごちゅうもんは？',
      partOfSpeech: 'expression',
      kanji: 'ご注文は？',
      romaji: 'Go-chūmon wa?',
      meaning: { en: 'Your order?', vi: 'Anh/Chị dùng món gì ạ?' },
      ruby: [
        { base: '注', reading: 'ちゅう' },
        { base: '文', reading: 'もん' }
      ]
    },
    {
      kana: 'ていしょく',
      partOfSpeech: 'noun',
      kanji: '定食',
      romaji: 'teishoku',
      meaning: { en: 'set meal', vi: 'cơm suất' },
      ruby: [
        { base: '定', reading: 'てい' },
        { base: '食', reading: 'しょく' }
      ]
    },
    {
      kana: 'ぎゅうどん',
      partOfSpeech: 'noun',
      kanji: '牛どん',
      romaji: 'gyūdon',
      meaning: { en: 'beef bowl', vi: 'cơm thịt bò (gyudon)' },
      ruby: [{ base: '牛', reading: 'ぎゅう' }]
    },
    {
      kana: 'しょうしょう おまちください。',
      partOfSpeech: 'expression',
      kanji: '少々 お待ちください。',
      romaji: 'Shōshō omachi kudasai.',
      meaning: { en: 'Please wait a moment.', vi: 'Xin vui lòng đợi một chút.' },
      ruby: [
        { base: '少', reading: 'しょう' },
        { base: '々', reading: 'しょう' },
        { base: '待', reading: 'ま' }
      ]
    },
    {
      kana: '～で ございます。',
      partOfSpeech: 'expression',
      romaji: '~ de gozaimasu.',
      meaning: { en: 'Polite form of です.', vi: 'Cách nói lịch sự của です.' }
    },
    {
      kana: 'べつべつに',
      partOfSpeech: 'adverb',
      kanji: '別々に',
      romaji: 'betsubetsu ni',
      meaning: { en: 'separately', vi: 'riêng, riêng ra' },
      ruby: [
        { base: '別', reading: 'べつ' },
        { base: '々', reading: 'べつ' }
      ]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson13-lunch',
      title: { en: 'Lunch at Tsuru-ya', vi: 'Ăn trưa ở Tsuru-ya' },
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' },
        { id: 'staff', name: '店員', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          jp: 'もう 12時ですね。ランチに 行きませんか。',
          romaji: 'Mō jū-niji desu ne. Ranchi ni ikimasen ka.',
          meaning: {
            en: 'It is already 12. Shall we go for lunch?',
            vi: 'Đã 12 giờ rồi đấy. Anh có đi ăn trưa không?'
          },
          ruby: [
            { base: '時', reading: 'じ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'miller',
          jp: '行きましょう。',
          romaji: 'Ikimashō.',
          meaning: { en: 'Let\u0027s go.', vi: 'Đi thôi.' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          speakerId: 'yamada',
          jp: 'どこへ 行きますか。',
          romaji: 'Doko e ikimasu ka.',
          meaning: { en: 'Where shall we go?', vi: 'Chúng ta đi đâu?' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          speakerId: 'miller',
          jp: 'ええと……。きょうは 日本料理が 食べたいです。',
          romaji: 'Eeto... Kyō wa nihon ryōri ga tabetai desu.',
          meaning: {
            en: 'Um... Today I want to eat Japanese food.',
            vi: 'À... Hôm nay tôi muốn ăn món Nhật.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '料', reading: 'りょう' },
            { base: '理', reading: 'り' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: 'じゃ、つるや へ 行きましょう。',
          romaji: 'Ja, Tsuruya e ikimashō.',
          meaning: {
            en: 'Then let\u0027s go to Tsuru-ya.',
            vi: 'Thế thì chúng ta đến nhà hàng Tsuru-ya đi.'
          },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          speakerId: 'staff',
          jp: 'ご注文は？',
          romaji: 'Go-chūmon wa?',
          meaning: { en: 'Your order?', vi: 'Các anh dùng gì ạ?' },
          ruby: [
            { base: '注', reading: 'ちゅう' },
            { base: '文', reading: 'もん' }
          ]
        },
        {
          speakerId: 'miller',
          jp: '天ぷら定食。',
          romaji: 'Tenpura teishoku.',
          meaning: { en: 'Tempura set meal.', vi: 'Tôi ăn cơm suất tempura.' },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '定', reading: 'てい' },
            { base: '食', reading: 'しょく' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: '牛どん。',
          romaji: 'Gyūdon.',
          meaning: { en: 'Beef bowl.', vi: 'Tôi ăn cơm thịt bò.' },
          ruby: [{ base: '牛', reading: 'ぎゅう' }]
        },
        {
          speakerId: 'staff',
          jp: '天ぷら定食と 牛どんですね。少々 お待ちください。',
          romaji: 'Tenpura teishoku to gyūdon desu ne. Shōshō omachi kudasai.',
          meaning: {
            en: 'One tempura set and one beef bowl. Please wait a moment.',
            vi: 'Hai anh dùng cơm suất tempura và cơm thịt bò nhỉ? Xin vui lòng đợi một chút.'
          },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '定', reading: 'てい' },
            { base: '食', reading: 'しょく' },
            { base: '牛', reading: 'ぎゅう' },
            { base: '少', reading: 'しょう' },
            { base: '々', reading: 'しょう' },
            { base: '待', reading: 'ま' }
          ]
        },
        {
          speakerId: 'staff',
          jp: '1,680円です。',
          romaji: 'Sen roppyaku hachi-jū en desu.',
          meaning: { en: 'That is 1,680 yen.', vi: 'Hết 1.680 yen ạ.' },
          ruby: [{ base: '円', reading: 'えん' }]
        },
        {
          speakerId: 'miller',
          jp: 'すみません、別々に お願いします。',
          romaji: 'Sumimasen, betsubetsu ni onegaishimasu.',
          meaning: {
            en: 'Excuse me, please bill us separately.',
            vi: 'Xin lỗi, nhờ chị tính riêng ra cho ạ.'
          },
          ruby: [
            { base: '別', reading: 'べつ' },
            { base: '々', reading: 'べつ' },
            { base: '願', reading: 'ねが' }
          ]
        },
        {
          speakerId: 'staff',
          jp: 'はい。天ぷら定食は 980円、牛どんは 700円です。',
          romaji: 'Hai. Tenpura teishoku wa kyū-hyaku hachi-jū en, gyūdon wa nana-hyaku en desu.',
          meaning: {
            en: 'Certainly. The tempura set is 980 yen; the beef bowl is 700 yen.',
            vi: 'Vâng. Cơm suất tempura 980 yen, cơm thịt bò 700 yen.'
          },
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '定', reading: 'てい' },
            { base: '食', reading: 'しょく' },
            { base: '円', reading: 'えん' },
            { base: '牛', reading: 'ぎゅう' },
            { base: '円', reading: 'えん' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson13-weekend',
      title: { en: 'Weekend plans', vi: 'Kế hoạch cuối tuần' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'tom', name: 'トム', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          jp: '週末 何を しますか。',
          romaji: 'Shūmatsu nani o shimasu ka.',
          meaning: { en: 'What will you do this weekend?', vi: 'Cuối tuần anh sẽ làm gì?' },
          ruby: [
            { base: '週', reading: 'しゅう' },
            { base: '末', reading: 'まつ' },
            { base: '何', reading: 'なに' }
          ]
        },
        {
          speakerId: 'tom',
          jp: '子どもと 神戸へ 船を 見に 行きます。',
          romaji: 'Kodomo to Kōbe e fune o mi ni ikimasu.',
          meaning: {
            en: 'I am going to Kobe with my child to look at boats.',
            vi: 'Tôi đi đến Kobe với con để ngắm thuyền.'
          },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '神', reading: 'こう' },
            { base: '戸', reading: 'べ' },
            { base: '船', reading: 'ふね' },
            { base: '見', reading: 'み' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'yuki',
          jp: 'いいですね。私も どこか 行きたいです。',
          romaji: 'Ii desu ne. Watashi mo dokoka ikitai desu.',
          meaning: {
            en: 'That sounds nice. I want to go somewhere too.',
            vi: 'Hay quá. Tôi cũng muốn đi đâu đó.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'tom',
          jp: '一緒に 行きませんか。',
          romaji: 'Issho ni ikimasen ka.',
          meaning: { en: 'Shall we go together?', vi: 'Đi cùng không?' },
          ruby: [
            { base: '一', reading: 'いっ' },
            { base: '緒', reading: 'しょ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'yuki',
          jp: 'ええ、そう しましょう。',
          romaji: 'Ee, sō shimashō.',
          meaning: { en: 'Yes, let\u0027s do that.', vi: 'Ừ, nhất trí.' }
        }
      ]
    },
    {
      id: 'conv-lesson13-thirsty',
      title: { en: 'After a long meeting', vi: 'Sau cuộc họp dài' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: 'きょうは 何も したくないです。つかれました。',
          romaji: 'Kyō wa nani mo shitakunai desu. Tsukaremashita.',
          meaning: {
            en: 'I do not want to do anything today. I am tired.',
            vi: 'Hôm nay chẳng muốn làm gì cả. Mệt rồi.'
          },
          ruby: [{ base: '何', reading: 'なに' }]
        },
        {
          speakerId: 'ken',
          jp: 'そうですね。会議は 大変でしたね。',
          romaji: 'Sō desu ne. Kaigi wa taihen deshita ne.',
          meaning: {
            en: 'I agree. The meeting was tough, was it not?',
            vi: 'Ừ nhỉ. Cuộc họp vất vả quá nhỉ.'
          },
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '議', reading: 'ぎ' },
            { base: '大', reading: 'たい' },
            { base: '変', reading: 'へん' }
          ]
        },
        {
          speakerId: 'lin',
          jp: 'のどが かわきました。何か 飲みたいです。',
          romaji: 'Nodo ga kawakimashita. Nanika nomitai desu.',
          meaning: {
            en: 'I am thirsty. I want to drink something.',
            vi: 'Khát rồi. Muốn uống thứ gì đó.'
          },
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          speakerId: 'ken',
          jp: 'じゃ、喫茶店へ 行きましょう。',
          romaji: 'Ja, kissaten e ikimashō.',
          meaning: { en: 'Then let\u0027s go to a cafe.', vi: 'Vậy ra quán cà phê đi.' },
          ruby: [
            { base: '喫', reading: 'きっ' },
            { base: '茶', reading: 'さ' },
            { base: '店', reading: 'てん' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N が 欲しい',
      flashcardSentences: [
        {
          jp: '私は 新しい パソコンが 欲しいです。',
          romaji: 'Watashi wa atarashii pasokon ga hoshii desu.',
          meaning: { en: 'I want a new computer.', vi: 'Tôi muốn có một chiếc máy tính mới.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '新', reading: 'あたら' },
            { base: '欲', reading: 'ほ' }
          ]
        }
      ],
      patternRuby: [{ base: '欲', reading: 'ほ' }],
      highlights: ['が', '欲しい'],
      title: { en: 'Want a thing (欲しい)', vi: 'Muốn có (欲しい)' },
      explanation: {
        en: "Use が with 欲しい to say you want something. It conjugates like an i-adjective. Usually for your own wants or asking the listener - not a third person's desire.",
        vi: 'Dùng が với 欲しい để nói muốn có gì. Chia như tính từ い. Thường dùng cho bản thân hoặc để hỏi người đối diện, không dùng để nói mong muốn của người thứ ba.'
      },
      explanationRuby: [{ base: '欲', reading: 'ほ' }],
      examples: [
        {
          jp: '私は 友達が 欲しいです。',
          romaji: 'Watashi wa tomodachi ga hoshii desu.',
          meaning: { en: 'I want friends.', vi: 'Tôi muốn có bạn bè.' },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '欲', reading: 'ほ' }
          ]
        }
      ],
      answers: {
        examples: [
          {
            jp: '今 何が いちばん 欲しいですか。',
            romaji: 'Ima nani ga ichiban hoshii desu ka.',
            meaning: {
              en: 'What do you want most right now?',
              vi: 'Bây giờ anh/chị muốn cái gì nhất?'
            },
            ruby: [
              { base: '今', reading: 'いま' },
              { base: '何', reading: 'なに' },
              { base: '欲', reading: 'ほ' }
            ],
            dialogueGroup: 'qa-13-1-1'
          },
          {
            jp: '新しい パソコンが 欲しいです。',
            romaji: 'Atarashii pasokon ga hoshii desu.',
            meaning: { en: 'I want a new computer.', vi: 'Tôi muốn có máy tính mới.' },
            ruby: [
              { base: '新', reading: 'あたら' },
              { base: '欲', reading: 'ほ' }
            ],
            dialogueGroup: 'qa-13-1-1'
          },
          {
            jp: '子どもが 欲しいですか。',
            romaji: 'Kodomo ga hoshii desu ka.',
            meaning: { en: 'Do you want children?', vi: 'Anh/chị muốn có con không?' },
            ruby: [
              { base: '子', reading: 'こ' },
              { base: '欲', reading: 'ほ' }
            ],
            dialogueGroup: 'qa-13-1-2'
          },
          {
            jp: 'いいえ、欲しくないです。',
            romaji: 'Iie, hoshikunai desu.',
            meaning: { en: 'No, I do not want to.', vi: 'Không, tôi không muốn.' },
            ruby: [{ base: '欲', reading: 'ほ' }],
            dialogueGroup: 'qa-13-1-2'
          }
        ]
      }
    },
    {
      pattern: 'V-stem + たい',
      flashcardSentences: [
        {
          jp: '冷たい ビールを 飲みたいです。',
          romaji: 'Tsumetai bīru o nomitai desu.',
          meaning: { en: 'I want to drink a cold beer.', vi: 'Tôi muốn uống bia lạnh.' },
          ruby: [
            { base: '冷', reading: 'つめ' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: 'きょうは どこへも 行きたくないです。',
          romaji: 'Kyō wa doko e mo ikitakunai desu.',
          meaning: {
            en: "I don't want to go anywhere today.",
            vi: 'Hôm nay tôi không muốn đi đâu cả.'
          },
          ruby: [{ base: '行', reading: 'い' }]
        }
      ],
      highlights: ['たい'],
      title: { en: 'Want to do (〜たい)', vi: 'Muốn làm (〜たい)' },
      explanation: {
        en: 'Drop ます and add たい to say you want to do something. The object can take を or が. Conjugates like an i-adjective (食べたくない). For your own wants or asking the listener.',
        vi: 'Bỏ ます, thêm たい để nói muốn làm gì. Tân ngữ có thể dùng を hoặc が. Chia như tính từ い (食べたくない). Dùng cho bản thân hoặc hỏi người đối thoại.'
      },
      explanationRuby: [{ base: '食', reading: 'た' }],
      examples: [
        {
          jp: '沖縄へ 行きたいです。',
          romaji: 'Okinawa e ikitai desu.',
          meaning: { en: 'I want to go to Okinawa.', vi: 'Tôi muốn đi đến Okinawa.' },
          ruby: [
            { base: '沖', reading: 'おき' },
            { base: '縄', reading: 'なわ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'てんぷらを 食べたいです。',
          romaji: 'Tenpura o tabetai desu.',
          meaning: { en: 'I want to eat tempura.', vi: 'Tôi muốn ăn tempura.' },
          ruby: [{ base: '食', reading: 'た' }]
        },
        {
          jp: 'おなかが 痛いですから、何も 食べたくないです。',
          romaji: 'Onaka ga itai desu kara, nani mo tabetakunai desu.',
          meaning: {
            en: 'My stomach hurts, so I do not want to eat anything.',
            vi: 'Đau bụng nên tôi không muốn ăn gì.'
          },
          ruby: [
            { base: '痛', reading: 'いた' },
            { base: '何', reading: 'なに' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      answers: {
        examples: [
          {
            jp: '神戸で 何を 買いたいですか。',
            romaji: 'Kōbe de nani o kaitai desu ka.',
            meaning: { en: 'What do you want to buy in Kobe?', vi: 'Anh/chị muốn mua gì ở Kobe?' },
            ruby: [
              { base: '神', reading: 'こう' },
              { base: '戸', reading: 'べ' },
              { base: '何', reading: 'なに' },
              { base: '買', reading: 'か' }
            ],
            dialogueGroup: 'qa-13-2-1'
          },
          {
            jp: '靴を 買いたいです。',
            romaji: 'Kutsu o kaitai desu.',
            meaning: { en: 'I want to buy shoes.', vi: 'Tôi muốn mua giày.' },
            ruby: [
              { base: '靴', reading: 'くつ' },
              { base: '買', reading: 'か' }
            ],
            dialogueGroup: 'qa-13-2-1'
          }
        ]
      }
    },
    {
      pattern: 'Place へ V / N に 行きます',
      flashcardSentences: [
        {
          jp: 'デパートへ 靴を 買いに 行きます。',
          romaji: 'Depāto e kutsu o kai ni ikimasu.',
          meaning: {
            en: "I'm going to the department store to buy shoes. (everyday way to give the purpose of going)",
            vi: 'Tôi đi đến cửa hàng bách hóa để mua giày. (nói mục đích của việc đi, cách nói hằng ngày)'
          },
          ruby: [
            { base: '靴', reading: 'くつ' },
            { base: '買', reading: 'か' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '公園へ 散歩に 行きます。',
          romaji: 'Kōen e sanpo ni ikimasu.',
          meaning: { en: 'I go to the park for a walk.', vi: 'Tôi đi đến công viên để đi dạo.' },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '散', reading: 'さん' },
            { base: '歩', reading: 'ぽ' },
            { base: '行', reading: 'い' }
          ]
        }
      ],
      patternRuby: [{ base: '行', reading: 'い' }],
      highlights: ['へ', 'に', '行きます', '来ます', '帰ります'],
      title: { en: 'Go for a purpose (〜に)', vi: 'Đi để làm gì (〜に)' },
      explanation: {
        en: 'Use verb stem + に or a noun + に before 行きます/来ます/帰ります to state your purpose. With 〜します nouns (買い物, 食事, 散歩), drop します.',
        vi: 'Dùng gốc động từ + に hoặc danh từ + に trước 行きます/来ます/帰ります để nói mục đích. Với danh từ 〜します (買い物, 食事, 散歩), bỏ します.'
      },
      explanationRuby: [
        { base: '行', reading: 'い' },
        { base: '来', reading: 'き' },
        { base: '帰', reading: 'かえ' },
        { base: '買', reading: 'か' },
        { base: '物', reading: 'もの' },
        { base: '食', reading: 'しょく' },
        { base: '事', reading: 'じ' },
        { base: '散', reading: 'さん' },
        { base: '歩', reading: 'ぽ' }
      ],
      examples: [
        {
          jp: '神戸へ 買い物に 行きます。',
          romaji: 'Kōbe e kaimono ni ikimasu.',
          meaning: { en: 'I go to Kobe to shop.', vi: 'Tôi đi đến Kobe để mua sắm.' },
          ruby: [
            { base: '神', reading: 'こう' },
            { base: '戸', reading: 'べ' },
            { base: '買', reading: 'か' },
            { base: '物', reading: 'もの' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '日本へ 美術の 勉強に 来ました。',
          romaji: 'Nihon e bijutsu no benkyō ni kimashita.',
          meaning: {
            en: 'I came to Japan to study art.',
            vi: 'Tôi đến Nhật để học mỹ thuật.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '美', reading: 'び' },
            { base: '術', reading: 'じゅつ' },
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' },
            { base: '来', reading: 'き' }
          ]
        },
        {
          jp: 'あした 京都の お祭りに 行きます。',
          romaji: 'Ashita Kyōto no omatsuri ni ikimasu.',
          meaning: {
            en: 'Tomorrow I am going to Kyoto for the festival.',
            vi: 'Ngày mai tôi đi đến Kyoto xem lễ hội.'
          },
          ruby: [
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '祭', reading: 'まつ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '冬休みに 北海道へ スキーに 行きました。',
          romaji: 'Fuyuyasumi ni Hokkaidō e sukī ni ikimashita.',
          meaning: {
            en: 'During winter break I went to Hokkaido to ski.',
            vi: 'Nghỉ đông tôi đi đến Hokkaido trượt tuyết.'
          },
          ruby: [
            { base: '冬', reading: 'ふゆ' },
            { base: '休', reading: 'やす' },
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    },
    {
      pattern: 'どこか / 何か',
      flashcardSentences: [
        {
          jp: '何か 食べたいです。',
          romaji: 'Nanika tabetai desu.',
          meaning: { en: 'I want to eat something.', vi: 'Tôi muốn ăn gì đó.' },
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          jp: '日曜日 どこか 行きましたか。',
          romaji: 'Nichiyōbi dokoka ikimashita ka.',
          meaning: { en: 'Did you go anywhere on Sunday?', vi: 'Chủ nhật bạn có đi đâu không?' },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'はい、デパートへ 行きました。',
          romaji: 'Hai, depāto e ikimashita.',
          meaning: {
            en: 'Yes, I went to a department store. (answer to "Did you go anywhere on Sunday?")',
            vi: 'Có, tôi đã đi đến cửa hàng bách hóa. (trả lời câu "Chủ nhật bạn có đi đâu không?")'
          },
          ruby: [{ base: '行', reading: 'い' }]
        }
      ],
      patternRuby: [{ base: '何', reading: 'なに' }],
      highlights: ['どこか', '何か'],
      title: { en: 'Somewhere / something (どこか / 何か)', vi: 'Nơi nào đó / thứ gì đó' },
      explanation: {
        en: 'どこか means somewhere; 何か means something. Particles へ and を are often dropped after them.',
        vi: 'どこか nghĩa là một nơi nào đó, 何か nghĩa là một thứ gì đó, khi không nói rõ là đâu, là gì. Trợ từ へ và を thường được lược bỏ sau chúng.'
      },
      explanationRuby: [{ base: '何', reading: 'なに' }],
      examples: [
        {
          jp: 'のどが かわきましたから、何か 飲みたいです。',
          romaji: 'Nodo ga kawakimashita kara, nanika nomitai desu.',
          meaning: {
            en: 'I am thirsty, so I want to drink something.',
            vi: 'Khát nên tôi muốn uống thứ gì đó.'
          },
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '飲', reading: 'の' }
          ]
        }
      ],
      answers: {
        examples: [
          {
            jp: '冬休みは どこか 行きましたか。',
            romaji: 'Fuyuyasumi wa dokoka ikimashita ka.',
            meaning: {
              en: 'Did you go anywhere during winter break?',
              vi: 'Nghỉ đông anh/chị có đi đâu không?'
            },
            ruby: [
              { base: '冬', reading: 'ふゆ' },
              { base: '休', reading: 'やす' },
              { base: '行', reading: 'い' }
            ],
            dialogueGroup: 'qa-13-4-1'
          },
          {
            jp: 'はい。北海道へ スキーに 行きました。',
            romaji: 'Hai. Hokkaidō e sukī ni ikimashita.',
            meaning: {
              en: 'Yes. I went skiing in Hokkaido.',
              vi: 'Có. Tôi đi đến Hokkaido trượt tuyết.'
            },
            ruby: [
              { base: '北', reading: 'ほっ' },
              { base: '海', reading: 'かい' },
              { base: '道', reading: 'どう' },
              { base: '行', reading: 'い' }
            ],
            dialogueGroup: 'qa-13-4-1'
          }
        ]
      }
    },
    {
      pattern: 'ご～',
      flashcardSentences: [
        {
          jp: 'ご住所は どちらですか。',
          romaji: 'Gojūsho wa dochira desu ka.',
          meaning: {
            en: 'What is your address? (polite question)',
            vi: 'Địa chỉ của bạn ở đâu? (hỏi lịch sự)'
          },
          ruby: [
            { base: '住', reading: 'じゅう' },
            { base: '所', reading: 'しょ' }
          ]
        }
      ],
      highlights: ['ご'],
      title: { en: 'Polite prefix (ご～)', vi: 'Tiền tố lịch sự (ご～)' },
      explanation: {
        en: 'Attach ご before certain words in polite service settings (ご注文, ご連絡). It shows respect toward the listener or their belongings.',
        vi: 'Gắn ご trước một số từ trong tình huống phục vụ lịch sự (ご注文, ご連絡). Thể hiện kính trọng đối với người nghe hoặc đồ của họ.'
      },
      explanationRuby: [
        { base: '注', reading: 'ちゅう' },
        { base: '文', reading: 'もん' },
        { base: '連', reading: 'れん' },
        { base: '絡', reading: 'らく' }
      ],
      examples: [],
      answers: {
        examples: [
          {
            jp: 'ご注文は？',
            romaji: 'Go-chūmon wa?',
            meaning: { en: 'Your order?', vi: 'Anh/Chị dùng món gì ạ?' },
            ruby: [
              { base: '注', reading: 'ちゅう' },
              { base: '文', reading: 'もん' }
            ],
            dialogueGroup: 'qa-13-5-1'
          },
          {
            jp: '少々 お待ちください。',
            romaji: 'Shōshō omachi kudasai.',
            meaning: { en: 'Please wait a moment.', vi: 'Xin vui lòng đợi một chút.' },
            ruby: [
              { base: '少', reading: 'しょう' },
              { base: '々', reading: 'しょう' },
              { base: '待', reading: 'ま' }
            ],
            dialogueGroup: 'qa-13-5-1'
          }
        ]
      }
    }
  ],
  reading: [
    {
      id: 'reading-lesson13-japan',
      title: { en: 'Why I came to Japan', vi: 'Vì sao đến Nhật' },
      titleJp: '日本へ 来た 理由',
      titleRuby: [
        { base: '日', reading: 'に' },
        { base: '本', reading: 'ほん' },
        { base: '来', reading: 'き' },
        { base: '理', reading: 'り' },
        { base: '由', reading: 'ゆう' }
      ],
      lines: [
        {
          jp: 'トムさんは 日本へ 美術の 勉強に 来ました。',
          romaji: 'Tomu-san wa Nihon e bijutsu no benkyō ni kimashita.',
          meaning: {
            en: 'Tom came to Japan to study art.',
            vi: 'Tom đến Nhật để học mỹ thuật.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '美', reading: 'び' },
            { base: '術', reading: 'じゅつ' },
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' },
            { base: '来', reading: 'き' }
          ]
        },
        {
          jp: '週末は 美術館へ 行きたいです。',
          romaji: 'Shūmatsu wa bijutsukan e ikitai desu.',
          meaning: {
            en: 'On weekends he wants to go to art museums.',
            vi: 'Cuối tuần anh ấy muốn đi bảo tàng mỹ thuật.'
          },
          ruby: [
            { base: '週', reading: 'しゅう' },
            { base: '末', reading: 'まつ' },
            { base: '美', reading: 'び' },
            { base: '術', reading: 'じゅつ' },
            { base: '館', reading: 'かん' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '新しい 絵の 本も 欲しいです。',
          romaji: 'Atarashii e no hon mo hoshii desu.',
          meaning: {
            en: 'He also wants a new book about painting.',
            vi: 'Anh ấy cũng muốn có sách vẽ mới.'
          },
          ruby: [
            { base: '新', reading: 'あたら' },
            { base: '絵', reading: 'え' },
            { base: '本', reading: 'ほん' },
            { base: '欲', reading: 'ほ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'Why did Tom come to Japan?', vi: 'Tom đến Nhật để làm gì?' },
          jp: 'トムさんは 何の 勉強に 来ましたか。',
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '勉', reading: 'べん' },
            { base: '強', reading: 'きょう' },
            { base: '来', reading: 'き' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'To study art', vi: 'Học mỹ thuật' },
              jp: '美術',
              ruby: [
                { base: '美', reading: 'び' },
                { base: '術', reading: 'じゅつ' }
              ]
            },
            { id: 'b', label: { en: 'To ski', vi: 'Trượt tuyết' }, jp: 'スキー' },
            {
              id: 'c',
              label: { en: 'To shop', vi: 'Mua sắm' },
              jp: '買い物',
              ruby: [
                { base: '買', reading: 'か' },
                { base: '物', reading: 'もの' }
              ]
            },
            {
              id: 'd',
              label: { en: 'To swim', vi: 'Bơi' },
              jp: '泳ぎ',
              ruby: [{ base: '泳', reading: 'およ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'Where does he want to go on weekends?',
            vi: 'Cuối tuần anh ấy muốn đi đâu?'
          },
          jp: '週末は どこへ 行きたいですか。',
          ruby: [
            { base: '週', reading: 'しゅう' },
            { base: '末', reading: 'まつ' },
            { base: '行', reading: 'い' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Art museums', vi: 'Bảo tàng mỹ thuật' },
              jp: '美術館',
              ruby: [
                { base: '美', reading: 'び' },
                { base: '術', reading: 'じゅつ' },
                { base: '館', reading: 'かん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'The airport', vi: 'Sân bay' },
              jp: '空港',
              ruby: [
                { base: '空', reading: 'くう' },
                { base: '港', reading: 'こう' }
              ]
            },
            { id: 'c', label: { en: 'A pool', vi: 'Bể bơi' }, jp: 'プール' },
            {
              id: 'd',
              label: { en: 'A river', vi: 'Sông' },
              jp: '川',
              ruby: [{ base: '川', reading: 'かわ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What else does he want?', vi: 'Anh ấy còn muốn gì?' },
          jp: 'ほかに 何が 欲しいですか。',
          ruby: [
            { base: '何', reading: 'なに' },
            { base: '欲', reading: 'ほ' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A new art book', vi: 'Sách vẽ mới' },
              jp: '新しい 絵の 本',
              ruby: [
                { base: '新', reading: 'あたら' },
                { base: '絵', reading: 'え' },
                { base: '本', reading: 'ほん' }
              ]
            },
            {
              id: 'b',
              label: { en: 'A car', vi: 'Xe ô tô' },
              jp: '車',
              ruby: [{ base: '車', reading: 'くるま' }]
            },
            {
              id: 'c',
              label: { en: 'Beef bowl', vi: 'Cơm thịt bò' },
              jp: '牛丼',
              ruby: [
                { base: '牛', reading: 'ぎゅう' },
                { base: '丼', reading: 'どん' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Ski equipment', vi: 'Đồ trượt tuyết' },
              jp: 'スキーの 道具',
              ruby: [
                { base: '道', reading: 'どう' },
                { base: '具', reading: 'ぐ' }
              ]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-winter',
      title: { en: 'Winter break trip', vi: 'Chuyến đi nghỉ đông' },
      titleJp: '冬休みの 旅行',
      titleRuby: [
        { base: '冬', reading: 'ふゆ' },
        { base: '休', reading: 'やす' },
        { base: '旅', reading: 'りょ' },
        { base: '行', reading: 'こう' }
      ],
      lines: [
        {
          jp: 'マイさんは 冬休みに どこか 行きましたか。',
          romaji: 'Mai-san wa fuyuyasumi ni dokoka ikimashita ka.',
          meaning: {
            en: 'Did Mai go anywhere during winter break?',
            vi: 'Mai có đi đâu trong nghỉ đông không?'
          },
          ruby: [
            { base: '冬', reading: 'ふゆ' },
            { base: '休', reading: 'やす' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'はい。北海道へ スキーに 行きました。',
          romaji: 'Hai. Hokkaidō e sukī ni ikimashita.',
          meaning: {
            en: 'Yes. She went to Hokkaido to ski.',
            vi: 'Có. Cô ấy đi đến Hokkaido trượt tuyết.'
          },
          ruby: [
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'とても 楽しかったです。来年も 行きたいです。',
          romaji: 'Totemo tanoshikatta desu. Rainen mo ikitai desu.',
          meaning: {
            en: 'It was very fun. She wants to go again next year too.',
            vi: 'Rất vui. Năm sau cô ấy cũng muốn đi.'
          },
          ruby: [
            { base: '楽', reading: 'たの' },
            { base: '来', reading: 'らい' },
            { base: '年', reading: 'ねん' },
            { base: '行', reading: 'い' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Did Mai travel during winter break?',
            vi: 'Mai có đi chơi nghỉ đông không?'
          },
          jp: '冬休みに どこか 行きましたか。',
          ruby: [
            { base: '冬', reading: 'ふゆ' },
            { base: '休', reading: 'やす' },
            { base: '行', reading: 'い' }
          ],
          choices: [
            { id: 'a', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            { id: 'b', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            },
            { id: 'd', label: { en: 'She stayed home', vi: 'Ở nhà' }, jp: 'うちに いました' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Where did she go?', vi: 'Cô ấy đi đâu?' },
          jp: 'どこへ 行きましたか。',
          ruby: [{ base: '行', reading: 'い' }],
          choices: [
            {
              id: 'a',
              label: { en: 'Hokkaido', vi: 'Hokkaido' },
              jp: '北海道',
              ruby: [
                { base: '北', reading: 'ほっ' },
                { base: '海', reading: 'かい' },
                { base: '道', reading: 'どう' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Okinawa', vi: 'Okinawa' },
              jp: '沖縄',
              ruby: [
                { base: '沖', reading: 'おき' },
                { base: '縄', reading: 'なわ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Kobe', vi: 'Kobe' },
              jp: '神戸',
              ruby: [
                { base: '神', reading: 'こう' },
                { base: '戸', reading: 'べ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Kyoto', vi: 'Kyoto' },
              jp: '京都',
              ruby: [
                { base: '京', reading: 'きょう' },
                { base: '都', reading: 'と' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What did she do there?', vi: 'Cô ấy làm gì ở đó?' },
          jp: 'そこで 何を しましたか。',
          ruby: [{ base: '何', reading: 'なに' }],
          choices: [
            { id: 'a', label: { en: 'Skiing', vi: 'Trượt tuyết' }, jp: 'スキー' },
            {
              id: 'b',
              label: { en: 'Swimming', vi: 'Bơi' },
              jp: '泳ぎ',
              ruby: [{ base: '泳', reading: 'およ' }]
            },
            {
              id: 'c',
              label: { en: 'Fishing', vi: 'Câu cá' },
              jp: '釣り',
              ruby: [{ base: '釣', reading: 'つ' }]
            },
            {
              id: 'd',
              label: { en: 'Shopping only', vi: 'Chỉ mua sắm' },
              jp: '買い物だけ',
              ruby: [
                { base: '買', reading: 'か' },
                { base: '物', reading: 'もの' }
              ]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson13-park',
      title: { en: 'A walk in the park', vi: 'Dạo công viên' },
      titleJp: '公園を 歩く',
      titleRuby: [
        { base: '公', reading: 'こう' },
        { base: '園', reading: 'えん' },
        { base: '歩', reading: 'ある' }
      ],
      lines: [
        {
          jp: '日曜日、家族と 公園へ 散歩に 行きました。',
          romaji: 'Nichiyōbi, kazoku to kōen e sanpo ni ikimashita.',
          meaning: {
            en: 'On Sunday I went to the park with my family for a walk.',
            vi: 'Chủ nhật tôi đi đến công viên với gia đình để dạo.'
          },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '家', reading: 'か' },
            { base: '族', reading: 'ぞく' },
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '散', reading: 'さん' },
            { base: '歩', reading: 'ぽ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '公園は 広くて、きれいでした。',
          romaji: 'Kōen wa hirokute, kirei deshita.',
          meaning: {
            en: 'The park was spacious and beautiful.',
            vi: 'Công viên rộng và đẹp.'
          },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '広', reading: 'ひろ' }
          ]
        },
        {
          jp: '子どもは プールの 近くで 遊びました。',
          romaji: 'Kodomo wa pūru no chikaku de asobimashita.',
          meaning: { en: 'The children played near the pool.', vi: 'Bọn trẻ chơi gần hồ bơi.' },
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '近', reading: 'ちか' },
            { base: '遊', reading: 'あそ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When did they go to the park?', vi: 'Họ đi đến công viên khi nào?' },
          jp: 'いつ 公園へ 行きましたか。',
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' },
            { base: '行', reading: 'い' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Sunday', vi: 'Chủ nhật' },
              jp: '日曜日',
              ruby: [
                { base: '日', reading: 'にち' },
                { base: '曜', reading: 'よう' },
                { base: '日', reading: 'び' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Monday', vi: 'Thứ hai' },
              jp: '月曜日',
              ruby: [
                { base: '月', reading: 'げつ' },
                { base: '曜', reading: 'よう' },
                { base: '日', reading: 'び' }
              ]
            },
            {
              id: 'c',
              label: { en: 'New Year', vi: 'Tết' },
              jp: 'お正月',
              ruby: [
                { base: '正', reading: 'しょう' },
                { base: '月', reading: 'がつ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Weekend evening only', vi: 'Chỉ tối cuối tuần' },
              jp: '週末の 夜だけ',
              ruby: [
                { base: '週', reading: 'しゅう' },
                { base: '末', reading: 'まつ' },
                { base: '夜', reading: 'よる' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How was the park?', vi: 'Công viên thế nào?' },
          jp: '公園は どうでしたか。',
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Spacious and beautiful', vi: 'Rộng và đẹp' },
              jp: '広くて、きれいでした',
              ruby: [{ base: '広', reading: 'ひろ' }]
            },
            {
              id: 'b',
              label: { en: 'Narrow and dirty', vi: 'Chật và bẩn' },
              jp: '狭くて、きたなかったです',
              ruby: [{ base: '狭', reading: 'せま' }]
            },
            {
              id: 'c',
              label: { en: 'Empty', vi: 'Vắng' },
              jp: '人が いませんでした',
              ruby: [{ base: '人', reading: 'ひと' }]
            },
            {
              id: 'd',
              label: { en: 'Closed', vi: 'Đóng cửa' },
              jp: '閉まって いました',
              ruby: [{ base: '閉', reading: 'し' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'What did the children do?', vi: 'Bọn trẻ đã làm gì?' },
          jp: '子どもは 何を しましたか。',
          ruby: [
            { base: '子', reading: 'こ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Play near the pool', vi: 'Chơi gần bể bơi' },
              jp: 'プールの 近くで 遊ぶ',
              ruby: [
                { base: '近', reading: 'ちか' },
                { base: '遊', reading: 'あそ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Go skiing', vi: 'Trượt tuyết' },
              jp: 'スキーに 行く',
              ruby: [{ base: '行', reading: 'い' }]
            },
            {
              id: 'c',
              label: { en: 'Eat beef bowl', vi: 'Ăn cơm thịt bò' },
              jp: '牛丼を 食べる',
              ruby: [
                { base: '牛', reading: 'ぎゅう' },
                { base: '丼', reading: 'どん' },
                { base: '食', reading: 'た' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Study art', vi: 'Học mỹ thuật' },
              jp: '美術を 勉強する',
              ruby: [
                { base: '美', reading: 'び' },
                { base: '術', reading: 'じゅつ' },
                { base: '勉', reading: 'べん' },
                { base: '強', reading: 'きょう' }
              ]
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
      title: { en: 'In town', vi: 'Trong khu phố' },
      includeInQuiz: false,
      intro: {
        en: 'Public buildings and shops you might visit or ask about.',
        vi: 'Cơ quan công cộng và cửa hàng thường gặp trong khu phố.'
      },
      items: [
        {
          kana: 'はくぶつかん',
          partOfSpeech: 'noun',
          kanji: '博物館',
          romaji: 'hakubutsukan',
          meaning: { en: 'museum', vi: 'bảo tàng' },
          ruby: [
            { base: '博', reading: 'はく' },
            { base: '物', reading: 'ぶつ' },
            { base: '館', reading: 'かん' }
          ]
        },
        {
          kana: 'びじゅつかん',
          partOfSpeech: 'noun',
          kanji: '美術館',
          romaji: 'bijutsukan',
          meaning: { en: 'art museum', vi: 'bảo tàng mỹ thuật' },
          ruby: [
            { base: '美', reading: 'び' },
            { base: '術', reading: 'じゅつ' },
            { base: '館', reading: 'かん' }
          ]
        },
        {
          kana: 'としょかん',
          partOfSpeech: 'noun',
          kanji: '図書館',
          romaji: 'toshokan',
          meaning: { en: 'library', vi: 'thư viện' },
          ruby: [
            { base: '図', reading: 'と' },
            { base: '書', reading: 'しょ' },
            { base: '館', reading: 'かん' }
          ]
        },
        {
          kana: 'えいがかん',
          partOfSpeech: 'noun',
          kanji: '映画館',
          romaji: 'eigakan',
          meaning: { en: 'movie theater', vi: 'rạp chiếu phim' },
          ruby: [
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' },
            { base: '館', reading: 'かん' }
          ]
        },
        {
          kana: 'こうえん',
          partOfSpeech: 'noun',
          kanji: '公園',
          romaji: 'kōen',
          meaning: { en: 'park', vi: 'công viên' },
          ruby: [
            { base: '公', reading: 'こう' },
            { base: '園', reading: 'えん' }
          ]
        },
        {
          kana: 'ゆうえんち',
          partOfSpeech: 'noun',
          kanji: '遊園地',
          romaji: 'yūenchi',
          meaning: { en: 'amusement park', vi: 'công viên giải trí' },
          ruby: [
            { base: '遊', reading: 'ゆう' },
            { base: '園', reading: 'えん' },
            { base: '地', reading: 'ち' }
          ]
        },
        {
          kana: 'おてら',
          partOfSpeech: 'noun',
          kanji: 'お寺',
          romaji: 'otera',
          meaning: { en: 'Buddhist temple', vi: 'chùa' },
          ruby: [{ base: '寺', reading: 'てら' }]
        },
        {
          kana: 'じんじゃ',
          partOfSpeech: 'noun',
          kanji: '神社',
          romaji: 'jinja',
          meaning: { en: 'Shinto shrine', vi: 'đền thờ đạo Thần' },
          ruby: [
            { base: '神', reading: 'じん' },
            { base: '社', reading: 'じゃ' }
          ]
        },
        {
          kana: 'だいがく',
          partOfSpeech: 'noun',
          kanji: '大学',
          romaji: 'daigaku',
          meaning: { en: 'university', vi: 'trường đại học' },
          ruby: [
            { base: '大', reading: 'だい' },
            { base: '学', reading: 'がく' }
          ]
        },
        {
          kana: 'けいさつしょ',
          partOfSpeech: 'noun',
          kanji: '警察署',
          romaji: 'keisatsusho',
          meaning: { en: 'police station', vi: 'đồn cảnh sát' },
          ruby: [
            { base: '警', reading: 'けい' },
            { base: '察', reading: 'さつ' },
            { base: '署', reading: 'しょ' }
          ]
        },
        {
          kana: 'こうばん',
          partOfSpeech: 'noun',
          kanji: '交番',
          romaji: 'kōban',
          meaning: { en: 'police box', vi: 'bốt cảnh sát' },
          ruby: [
            { base: '交', reading: 'こう' },
            { base: '番', reading: 'ばん' }
          ]
        },
        {
          kana: 'コンビニ',
          partOfSpeech: 'noun',
          romaji: 'konbini',
          meaning: { en: 'convenience store', vi: 'convenience store - cửa hàng tiện lợi' }
        },
        {
          kana: 'スーパー',
          partOfSpeech: 'noun',
          romaji: 'sūpā',
          meaning: { en: 'supermarket', vi: 'supermarket - siêu thị' }
        },
        {
          kana: 'デパート',
          partOfSpeech: 'noun',
          romaji: 'depāto',
          meaning: { en: 'department store', vi: 'department store - cửa hàng bách hóa' }
        },
        {
          kana: 'きっさてん',
          partOfSpeech: 'noun',
          kanji: '喫茶店',
          romaji: 'kissaten',
          meaning: { en: 'coffee shop, cafe', vi: 'quán giải khát' },
          ruby: [
            { base: '喫', reading: 'きっ' },
            { base: '茶', reading: 'さ' },
            { base: '店', reading: 'てん' }
          ]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'つるや',
          partOfSpeech: 'noun',
          romaji: 'Tsuruya',
          meaning: { en: 'Tsuru-ya (fictional restaurant)', vi: 'Nhà hàng Tsuru-ya (giả định)' }
        },
        {
          kana: 'アキックス',
          partOfSpeech: 'noun',
          romaji: 'Akikkusu',
          meaning: { en: 'Akix (fictional company)', vi: 'Công ty Akix (giả định)' }
        },
        {
          kana: 'おはようテレビ',
          partOfSpeech: 'noun',
          romaji: 'Ohayō Terebi',
          meaning: {
            en: 'Ohayou TV (fictional TV program)',
            vi: 'Chương trình Ohayou TV (giả định)'
          }
        }
      ]
    }
  ]
};
