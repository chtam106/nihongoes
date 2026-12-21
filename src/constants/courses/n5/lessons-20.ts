import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 20 (plain/casual forms, けど). */
export const n5Lesson20: Lesson = {
  id: 'lesson-20',
  number: 20,
  title: {
    en: 'Want to grab coffee tomorrow?',
    vi: 'Mai đi uống cà phê không?'
  },
  focus: {
    en: 'Use plain (casual) verb and adjective forms with close friends and family, drop particles when clear, and link with けど.',
    vi: 'Dùng thể thân mật với bạn thân và gia đình, lược trợ từ khi rõ nghĩa, và nối câu với けど.'
  },
  vocab: [
    {
      kana: 'いります',
      partOfSpeech: 'verb',
      kanji: '要ります',
      romaji: 'irimasu',
      meaning: {
        en: 'to need, to require (ビザが～: need a visa)',
        vi: 'cần (ビザが～: cần visa)'
      },
      ruby: [{ base: '要', reading: 'い' }]
    },
    {
      kana: 'しらべます',
      partOfSpeech: 'verb',
      kanji: '調べます',
      romaji: 'shirabemasu',
      meaning: { en: 'to look into, to check, to investigate', vi: 'tìm hiểu, kiểm tra, điều tra' },
      ruby: [{ base: '調', reading: 'しら' }]
    },
    {
      kana: 'なおします',
      partOfSpeech: 'verb',
      kanji: '直します',
      romaji: 'naoshimasu',
      meaning: { en: 'to repair, to fix', vi: 'sửa chữa, tu sửa' },
      ruby: [{ base: '直', reading: 'なお' }]
    },
    {
      kana: 'しゅうりします',
      partOfSpeech: 'verb',
      kanji: '修理します',
      romaji: 'shūri shimasu',
      meaning: { en: 'to repair', vi: 'sửa chữa' },
      ruby: [
        { base: '修', reading: 'しゅう' },
        { base: '理', reading: 'り' }
      ]
    },
    {
      kana: 'でんわします',
      partOfSpeech: 'verb',
      kanji: '電話します',
      romaji: 'denwa shimasu',
      meaning: { en: 'to telephone, to call', vi: 'gọi điện' },
      ruby: [
        { base: '電', reading: 'でん' },
        { base: '話', reading: 'わ' }
      ]
    },
    {
      kana: 'ぼく',
      partOfSpeech: 'pronoun',
      kanji: '僕',
      romaji: 'boku',
      meaning: { en: 'I (informal, used by men)', vi: 'tôi (thân mật, nam giới)' },
      ruby: [{ base: '僕', reading: 'ぼく' }]
    },
    {
      kana: 'きみ',
      partOfSpeech: 'pronoun',
      kanji: '君',
      romaji: 'kimi',
      meaning: { en: 'you (informal, often used by men)', vi: 'cậu/bạn (thân mật)' },
      ruby: [{ base: '君', reading: 'きみ' }]
    },
    {
      kana: '～くん',
      partOfSpeech: 'suffix',
      kanji: '～君',
      romaji: '~kun',
      meaning: { en: 'Mr. (informal suffix for boys/men)', vi: 'anh (hậu tố thân mật cho nam)' },
      ruby: [{ base: '君', reading: 'くん' }]
    },
    {
      kana: 'うん',
      partOfSpeech: 'interjection',
      romaji: 'un',
      meaning: { en: 'yes (informal)', vi: 'ừ, vâng (thân mật)' }
    },
    {
      kana: 'ううん',
      partOfSpeech: 'interjection',
      romaji: 'ūn',
      meaning: { en: 'no (informal)', vi: 'không (thân mật)' }
    },
    {
      kana: 'サラリーマン',
      partOfSpeech: 'noun',
      romaji: 'sararīman',
      meaning: {
        en: 'salaried worker, company employee',
        vi: 'salaryman - người làm công ăn lương (thường ở công ty)'
      }
    },
    {
      kana: 'ことば',
      partOfSpeech: 'noun',
      kanji: '言葉',
      romaji: 'kotoba',
      meaning: { en: 'word, language', vi: 'từ ngữ, ngôn ngữ' },
      ruby: [
        { base: '言', reading: 'こと' },
        { base: '葉', reading: 'ば' }
      ]
    },
    {
      kana: 'ぶっか',
      partOfSpeech: 'noun',
      kanji: '物価',
      romaji: 'bukka',
      meaning: { en: 'prices, cost of living', vi: 'giá cả, mức giá' },
      ruby: [
        { base: '物', reading: 'ぶっ' },
        { base: '価', reading: 'か' }
      ]
    },
    {
      kana: 'きもの',
      partOfSpeech: 'noun',
      kanji: '着物',
      romaji: 'kimono',
      meaning: { en: 'kimono', vi: 'kimono' },
      ruby: [
        { base: '着', reading: 'き' },
        { base: '物', reading: 'もの' }
      ]
    },
    {
      kana: 'ビザ',
      partOfSpeech: 'noun',
      romaji: 'biza',
      meaning: { en: 'visa', vi: 'visa' }
    },
    {
      kana: 'はじめ',
      partOfSpeech: 'noun',
      kanji: '初め',
      romaji: 'hajime',
      meaning: { en: 'the beginning', vi: 'phần đầu, lúc đầu' },
      ruby: [{ base: '初', reading: 'はじ' }]
    },
    {
      kana: 'おわり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '終わり',
      romaji: 'owari',
      meaning: { en: 'the end', vi: 'kết thúc, phần cuối' },
      ruby: [{ base: '終', reading: 'お' }]
    },
    {
      kana: 'こっち',
      partOfSpeech: 'pronoun',
      romaji: 'kocchi',
      meaning: { en: 'this way, here (informal)', vi: 'phía này, đằng này (thân mật)' }
    },
    {
      kana: 'そっち',
      partOfSpeech: 'pronoun',
      romaji: 'socchi',
      meaning: { en: 'that way, there (informal)', vi: 'phía đó, đằng đó (thân mật)' }
    },
    {
      kana: 'あっち',
      partOfSpeech: 'pronoun',
      romaji: 'acchi',
      meaning: { en: 'that way over there (informal)', vi: 'phía kia, đằng kia (thân mật)' }
    },
    {
      kana: 'どっち',
      partOfSpeech: 'pronoun',
      romaji: 'docchi',
      meaning: { en: 'which way, which one (informal)', vi: 'phía nào, cái nào (thân mật)' }
    },
    {
      kana: 'このあいだ',
      partOfSpeech: 'noun',
      kanji: 'この間',
      romaji: 'kono aida',
      meaning: { en: 'the other day', vi: 'hôm nọ, hôm trước' },
      ruby: [{ base: '間', reading: 'あいだ' }]
    },
    {
      kana: 'みんなで',
      partOfSpeech: 'adverb',
      romaji: 'minna de',
      meaning: { en: 'all together', vi: 'cùng nhau, tất cả cùng' }
    },
    {
      kana: '～けど',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      romaji: '~kedo',
      meaning: {
        en: 'but, though (informal, joins contrasting clauses)',
        vi: 'nhưng mà (cách nói thân mật, nối hai ý trái ngược)'
      }
    }
  ],
  phrases: [
    {
      kana: 'くにへ かえるの？',
      partOfSpeech: 'expression',
      kanji: '国へ 帰るの？',
      romaji: 'Kuni e kaeru no?',
      meaning: { en: 'Are you going back to your country?', vi: 'Về nước à?' },
      ruby: [
        { base: '国', reading: 'くに' },
        { base: '帰', reading: 'かえ' }
      ]
    },
    {
      kana: 'どうするの？',
      partOfSpeech: 'expression',
      romaji: 'Dō suru no?',
      meaning: { en: 'What will you do?', vi: 'Làm sao đây? / Sao?' }
    },
    {
      kana: 'どうしようかな。',
      partOfSpeech: 'expression',
      romaji: 'Dō shiyō kana.',
      meaning: { en: 'What shall I do?', vi: 'Làm gì bây giờ nhỉ?' }
    },
    {
      kana: 'よかったら',
      partOfSpeech: 'expression',
      romaji: 'yokattara',
      meaning: { en: 'if you like', vi: 'nếu anh/chị thích thì' }
    },
    {
      kana: 'いろいろ',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      romaji: 'iroiro',
      meaning: { en: 'various, various things', vi: 'nhiều thứ, đủ thứ' }
    },
    {
      kana: 'おなかが いっぱい です。',
      partOfSpeech: 'expression',
      kanji: 'お腹が いっぱい です。',
      romaji: 'Onaka ga ippai desu.',
      meaning: { en: 'I am full.', vi: 'No bụng rồi.' },
      ruby: [{ base: '腹', reading: 'なか' }]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson20-visa',
      title: { en: 'Do you need a visa?', vi: 'Có cần visa không?' },
      speakers: [
        { id: 'tanaka', name: '田中', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tanaka',
          jp: 'ミラーくん、国 帰るの？',
          romaji: 'Mirā-kun, kuni kaeru no?',
          meaning: { en: 'Miller, are you going back home?', vi: 'Miller, về nước à?' },
          ruby: [
            { base: '国', reading: 'くに' },
            { base: '帰', reading: 'かえ' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'うん。来月 帰る。',
          romaji: 'Un. Raigetsu kaeru.',
          meaning: { en: 'Yeah. I am going back next month.', vi: 'Ừ. Tháng sau về.' },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '月', reading: 'げつ' },
            { base: '帰', reading: 'かえ' }
          ]
        },
        {
          speakerId: 'tanaka',
          jp: 'ビザ 要る？',
          romaji: 'Biza iru?',
          meaning: { en: 'Do you need a visa?', vi: 'Cần visa không?' },
          ruby: [{ base: '要', reading: 'い' }]
        },
        {
          speakerId: 'miller',
          jp: 'ううん、要らない。パスポート あれば いい。',
          romaji: 'Ūn, iranai. Pasupōto areba ii.',
          meaning: {
            en: 'No, I do not need one. A passport is enough.',
            vi: 'Không, không cần. Có hộ chiếu là được.'
          },
          ruby: [{ base: '要', reading: 'い' }]
        }
      ]
    },
    {
      id: 'conv-lesson20-lunch',
      title: { en: 'A bit spicy but good', vi: 'Hơi cay nhưng ngon' },
      speakers: [
        { id: 'kim', name: 'キム', gender: 'female' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'kim',
          jp: 'この ラーメン、ちょっと 辛いけど、おいしいね。',
          romaji: 'Kono rāmen, chotto karai kedo, oishii ne.',
          meaning: {
            en: 'This ramen is a bit spicy, but it is delicious.',
            vi: 'Mì ramen này hơi cay nhưng ngon nhỉ.'
          },
          ruby: [{ base: '辛', reading: 'から' }]
        },
        {
          speakerId: 'sato',
          jp: 'うん。物価 高いけど、食べ物は おいしいよ。',
          romaji: 'Un. Bukka takai kedo, tabemono wa oishii yo.',
          meaning: {
            en: 'Yeah. Prices are high, but the food is good.',
            vi: 'Ừ. Giá cả cao nhưng đồ ăn ngon.'
          },
          ruby: [
            { base: '物', reading: 'ぶっ' },
            { base: '価', reading: 'か' },
            { base: '高', reading: 'たか' },
            { base: '食', reading: 'た' },
            { base: '物', reading: 'もの' }
          ]
        },
        {
          speakerId: 'kim',
          jp: 'もう お腹 いっぱい。どうしようかな。',
          romaji: 'Mō onaka ippai. Dō shiyō kana.',
          meaning: {
            en: 'I am already full. What shall I do?',
            vi: 'No bụng rồi. Làm sao bây giờ nhỉ.'
          },
          ruby: [{ base: '腹', reading: 'なか' }]
        },
        {
          speakerId: 'sato',
          jp: 'よかったら、デザート 食べない？',
          romaji: 'Yokattara, dezāto tabenai?',
          meaning: { en: 'If you like, want some dessert?', vi: 'Nếu muốn, ăn tráng miệng không?' },
          ruby: [{ base: '食', reading: 'た' }]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      flashcardSentences: [
        {
          jp: 'あした 暇？',
          romaji: 'Ashita hima?',
          meaning: {
            en: 'Are you free tomorrow? (casual)',
            vi: 'Mai rảnh không? (nói thân mật)'
          },
          ruby: [{ base: '暇', reading: 'ひま' }]
        },
        {
          jp: 'あした 来る？',
          romaji: 'Ashita kuru?',
          meaning: {
            en: 'Are you coming tomorrow? (casual)',
            vi: 'Mai cậu có đến không? (nói thân mật)'
          },
          ruby: [{ base: '来', reading: 'く' }]
        },
        {
          jp: 'その 本、おもしろい？',
          romaji: 'Sono hon, omoshiroi?',
          meaning: {
            en: 'Is that book interesting? (casual)',
            vi: 'Cuốn sách đó hay không? (nói thân mật)'
          },
          ruby: [{ base: '本', reading: 'ほん' }]
        },
        {
          jp: 'うん、暇だよ。',
          romaji: 'Un, hima da yo.',
          meaning: {
            en: 'Yeah, I\'m free. (answer to "Are you free tomorrow?", casual)',
            vi: 'Ừ, rảnh. (trả lời câu "Mai rảnh không?", nói thân mật)'
          },
          ruby: [{ base: '暇', reading: 'ひま' }]
        },
        {
          jp: 'うん、行く。',
          romaji: 'Un, iku.',
          meaning: {
            en: 'Yeah, I\'ll go. (answer to "Are you coming tomorrow?", casual)',
            vi: 'Ừ, tớ sẽ đi. (trả lời câu "Mai cậu có đến không?", nói thân mật)'
          },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          jp: 'ううん、あまり おもしろくない。',
          romaji: 'Uun, amari omoshirokunai.',
          meaning: {
            en: 'No, not very. (answer to "Is that book interesting?", casual)',
            vi: 'Không, không hay lắm. (trả lời câu "Cuốn sách đó hay không?", nói thân mật)'
          }
        },
        {
          jp: 'きのう どこか 行った？',
          romaji: 'Kinō dokoka itta?',
          meaning: {
            en: 'Did you go anywhere yesterday? (casual)',
            vi: 'Hôm qua cậu có đi đâu không? (nói thân mật)'
          },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          jp: 'ううん、どこも 行かなかった。',
          romaji: 'Uun, doko mo ikanakatta.',
          meaning: {
            en: 'No, I didn\'t go anywhere. (answer to "Did you go anywhere yesterday?", casual)',
            vi: 'Không, tớ không đi đâu cả. (trả lời câu "Hôm qua cậu có đi đâu không?", nói thân mật)'
          },
          ruby: [{ base: '行', reading: 'い' }]
        }
      ],
      highlights: ['plain'],
      title: { en: 'Plain (casual) forms', vi: 'Thể thân mật' },

      formTables: [
        {
          title: { en: 'Verbs', vi: 'Động từ' },
          summary: {
            en: 'Affirmative: the dictionary form. Negative: the ない form. Past: the た form. Past negative: change ない to なかった.',
            vi: 'Khẳng định dùng thể nguyên dạng, phủ định dùng thể ない, quá khứ dùng thể た. Quá khứ phủ định thì đổi ない thành なかった.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: { jp: '書きます', ruby: [{ base: '書', reading: 'か' }] },
              plain: { jp: '書く', ruby: [{ base: '書', reading: 'か' }] }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: { jp: '書きません', ruby: [{ base: '書', reading: 'か' }] },
              plain: { jp: '書かない', ruby: [{ base: '書', reading: 'か' }] }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: { jp: '書きました', ruby: [{ base: '書', reading: 'か' }] },
              plain: { jp: '書いた', ruby: [{ base: '書', reading: 'か' }] }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: { jp: '書きませんでした', ruby: [{ base: '書', reading: 'か' }] },
              plain: { jp: '書かなかった', ruby: [{ base: '書', reading: 'か' }] }
            }
          ]
        },
        {
          title: { en: 'い-adjectives', vi: 'Tính từ い' },
          summary: {
            en: 'Drop です. For the negative change the final い to くない, for the past to かった, for the past negative to くなかった.',
            vi: 'Bỏ です. Phủ định thì đổi い cuối thành くない, quá khứ thành かった, quá khứ phủ định thành くなかった.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: { jp: '高いです', ruby: [{ base: '高', reading: 'たか' }] },
              plain: { jp: '高い', ruby: [{ base: '高', reading: 'たか' }] }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: { jp: '高くないです', ruby: [{ base: '高', reading: 'たか' }] },
              plain: { jp: '高くない', ruby: [{ base: '高', reading: 'たか' }] }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: { jp: '高かったです', ruby: [{ base: '高', reading: 'たか' }] },
              plain: { jp: '高かった', ruby: [{ base: '高', reading: 'たか' }] }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: { jp: '高くなかったです', ruby: [{ base: '高', reading: 'たか' }] },
              plain: { jp: '高くなかった', ruby: [{ base: '高', reading: 'たか' }] }
            }
          ]
        },
        {
          title: { en: 'な-adjectives', vi: 'Tính từ な' },
          summary: {
            en: 'Change です to だ, じゃありません to じゃない, でした to だった, じゃありませんでした to じゃなかった.',
            vi: 'Đổi です thành だ, じゃありません thành じゃない, でした thành だった, じゃありませんでした thành じゃなかった.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: { jp: '暇です', ruby: [{ base: '暇', reading: 'ひま' }] },
              plain: { jp: '暇だ', ruby: [{ base: '暇', reading: 'ひま' }] }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: { jp: '暇じゃありません', ruby: [{ base: '暇', reading: 'ひま' }] },
              plain: { jp: '暇じゃない', ruby: [{ base: '暇', reading: 'ひま' }] }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: { jp: '暇でした', ruby: [{ base: '暇', reading: 'ひま' }] },
              plain: { jp: '暇だった', ruby: [{ base: '暇', reading: 'ひま' }] }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: { jp: '暇じゃありませんでした', ruby: [{ base: '暇', reading: 'ひま' }] },
              plain: { jp: '暇じゃなかった', ruby: [{ base: '暇', reading: 'ひま' }] }
            }
          ]
        },
        {
          title: { en: 'Nouns', vi: 'Danh từ' },
          summary: {
            en: 'The same as な-adjectives.',
            vi: 'Đổi giống tính từ な.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: {
                jp: '学生です',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              },
              plain: {
                jp: '学生だ',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: {
                jp: '学生じゃありません',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              },
              plain: {
                jp: '学生じゃない',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: {
                jp: '学生でした',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              },
              plain: {
                jp: '学生だった',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: {
                jp: '学生じゃありませんでした',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              },
              plain: {
                jp: '学生じゃなかった',
                ruby: [
                  { base: '学', reading: 'がく' },
                  { base: '生', reading: 'せい' }
                ]
              }
            }
          ]
        }
      ],
      explanation: {
        en: 'Use plain forms with family, close friends and close coworkers. With people you have just met, older people or people you are not close to, use polite forms: plain forms with them sound rude. In writing, letters usually use polite forms, while essays, reports and diaries use plain forms.',
        vi: 'Thể thân mật dùng với gia đình, bạn thân, đồng nghiệp thân. Với người mới gặp, người lớn tuổi hơn hay người chưa thân thì dùng thể lịch sự, vì dùng thể thân mật với họ là thất lễ. Khi viết, thư từ thường dùng thể lịch sự, còn bài luận, báo cáo, nhật ký dùng thể thường.'
      },
      examples: [
        {
          jp: 'この りんご おいしいね。',
          romaji: 'Kono ringo oishii ne.',
          meaning: { en: 'This apple is delicious.', vi: 'Táo này ngon nhỉ.' }
        },
        {
          jp: '僕は サラリーマンだ。',
          romaji: 'Boku wa sararīman da.',
          meaning: { en: "I'm a salaried worker.", vi: 'Tôi là người làm công ăn lương.' },
          ruby: [{ base: '僕', reading: 'ぼく' }]
        }
      ],
      answers: {
        explanation: {
          en: 'A casual question has no か: just raise your voice at the end. With nouns and な-adjectives, drop だ as well (暇？). Casual answers use うん (yes) and ううん (no) with the plain form. With nouns and な-adjectives a bare だ sounds blunt, so drop it or add よ (うん、暇だよ).',
          vi: 'Câu hỏi thân mật không thêm か, chỉ lên giọng ở cuối câu. Với danh từ và tính từ な thì bỏ luôn だ (暇？). Trả lời thân mật dùng うん (ừ) và ううん (không) kèm thể thường. Với danh từ và tính từ な, nói だ trơn nghe nặng, nên thường bỏ だ hoặc thêm よ (うん、暇だよ).'
        },
        explanationRuby: [
          { base: '暇', reading: 'ひま' },
          { base: '暇', reading: 'ひま' }
        ],
        examples: [
          {
            jp: '今晩 暇？',
            romaji: 'Konban hima?',
            meaning: { en: 'Are you free tonight?', vi: 'Tối nay rảnh không?' },
            ruby: [
              { base: '今', reading: 'こん' },
              { base: '晩', reading: 'ばん' },
              { base: '暇', reading: 'ひま' }
            ],
            dialogueGroup: 'qa-20-1-1'
          },
          {
            jp: 'うん、暇だよ。',
            romaji: 'Un, hima da yo.',
            meaning: { en: "Yeah, I'm free.", vi: 'Ừ, rảnh.' },
            ruby: [{ base: '暇', reading: 'ひま' }],
            dialogueGroup: 'qa-20-1-1'
          },
          {
            jp: 'その 本、おもしろい？',
            romaji: 'Sono hon, omoshiroi?',
            meaning: { en: 'Is that book interesting?', vi: 'Cuốn sách đó hay không?' },
            ruby: [{ base: '本', reading: 'ほん' }],
            dialogueGroup: 'qa-20-1-2'
          },
          {
            jp: 'ううん、あまり おもしろくない。',
            romaji: 'Uun, amari omoshirokunai.',
            meaning: { en: 'No, not very.', vi: 'Không, không hay lắm.' },
            dialogueGroup: 'qa-20-1-2'
          }
        ]
      }
    },
    {
      pattern: 'Particle omission',
      flashcardSentences: [
        {
          jp: 'お茶 飲む？',
          romaji: 'Ocha nomu?',
          meaning: { en: 'Want some tea? (casual)', vi: 'Uống trà không? (nói thân mật)' },
          ruby: [
            { base: '茶', reading: 'ちゃ' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: 'そこに はさみ ある？',
          romaji: 'Soko ni hasami aru?',
          meaning: {
            en: 'Are there any scissors there? (casual)',
            vi: 'Ở đó có cái kéo không? (nói thân mật)'
          }
        }
      ],
      highlights: ['omit'],
      title: { en: 'Dropping particles', vi: 'Lược trợ từ' },
      explanation: {
        en: 'In casual speech, は、が、を and へ are often dropped when the meaning is clear. Keep で、に、から、まで and と: without them the sentence is unclear.',
        vi: 'Khi nói thân mật, các trợ từ は、が、を、へ thường được bỏ nếu nghĩa vẫn rõ. Các trợ từ で、に、から、まで、と thì giữ lại, vì bỏ đi câu sẽ không rõ nghĩa.'
      },
      examples: [
        {
          jp: 'お茶 飲む？',
          display: 'お茶〔を〕 飲む？',
          romaji: 'Ocha nomu?',
          meaning: { en: 'Want some tea?', vi: 'Uống trà không?' },
          ruby: [
            { base: '茶', reading: 'ちゃ' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: 'どっち 行く？',
          display: 'どっち〔へ〕 行く？',
          romaji: 'Docchi iku?',
          meaning: { en: 'Which way are we going?', vi: 'Đi phía nào?' },
          ruby: [{ base: '行', reading: 'い' }]
        },
        {
          jp: 'あした 京都 行かない？',
          display: 'あした 京都〔へ〕 行かない？',
          romaji: 'Ashita Kyōto ikanai?',
          meaning: {
            en: 'Do you want to go to Kyoto tomorrow?',
            vi: 'Mai đi đến Kyoto với tớ không?'
          },
          ruby: [
            { base: '京', reading: 'きょう' },
            { base: '都', reading: 'と' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: 'そこに はさみ ある？',
          display: 'そこ《に》 はさみ〔が〕 ある？',
          romaji: 'Soko ni hasami aru?',
          meaning: {
            en: 'Are there any scissors there?',
            vi: 'Ở đó có cái kéo không?'
          }
        },
        {
          jp: 'この 間、田中さんに 電話した？',
          display: 'この 間、田中さん《に》 電話した？',
          romaji: 'Kono aida, Tanaka-san ni denwa shita?',
          meaning: {
            en: 'Did you call Mr. Tanaka the other day?',
            vi: 'Hôm trước cậu gọi cho anh Tanaka chưa?'
          },
          ruby: [
            { base: '間', reading: 'あいだ' },
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '電', reading: 'でん' },
            { base: '話', reading: 'わ' }
          ]
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      flashcardSentences: [
        {
          jp: 'この 部屋は 狭いけど、明るい。',
          romaji: 'Kono heya wa semai kedo, akarui.',
          meaning: {
            en: 'This room is small, but bright. (casual)',
            vi: 'Phòng này chật nhưng sáng sủa. (nói thân mật)'
          },
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' },
            { base: '狭', reading: 'せま' },
            { base: '明', reading: 'あか' }
          ]
        }
      ],
      highlights: ['けど'],
      title: { en: 'But in casual speech (けど)', vi: 'Nhưng thân mật (けど)' },
      explanation: {
        en: 'けど links two clauses with contrast, like が in polite speech. Attach it to the plain form.',
        vi: 'けど nối hai vế với nghĩa tương phản, giống が khi nói lịch sự. Gắn với thể thân mật.'
      },
      explanationRuby: [{ base: '辛', reading: 'から' }],
      examples: [
        {
          jp: 'ちょっと 辛いけど、おいしい。',
          romaji: 'Chotto karai kedo, oishii.',
          meaning: {
            en: 'It is a bit spicy, but it is good.',
            vi: 'Hơi cay nhưng ngon.'
          },
          ruby: [{ base: '辛', reading: 'から' }]
        },
        {
          jp: '忙しいけど、楽しい。',
          romaji: 'Isogashii kedo, tanoshii.',
          meaning: { en: 'I am busy, but it is fun.', vi: 'Bận nhưng vui.' },
          ruby: [
            { base: '忙', reading: 'いそが' },
            { base: '楽', reading: 'たの' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て(い)る',
      flashcardSentences: [
        {
          jp: '辞書、持ってる？',
          romaji: 'Jisho, motteru?',
          meaning: {
            en: 'Do you have a dictionary? (casual)',
            vi: 'Cậu có từ điển không? (nói thân mật)'
          },
          ruby: [
            { base: '辞', reading: 'じ' },
            { base: '書', reading: 'しょ' },
            { base: '持', reading: 'も' }
          ]
        },
        {
          jp: 'うん、持ってる。',
          romaji: 'Un, motteru.',
          meaning: {
            en: 'Yeah, I do. (answer to "Do you have a dictionary?", casual)',
            vi: 'Ừ, có. (trả lời câu "Cậu có từ điển không?", nói thân mật)'
          },
          ruby: [{ base: '持', reading: 'も' }]
        },
        {
          jp: 'ううん、持ってない。',
          romaji: 'Uun, mottenai.',
          meaning: {
            en: 'No, I don\'t. (answer to "Do you have a dictionary?", casual)',
            vi: 'Không, tớ không có. (trả lời câu "Cậu có từ điển không?", nói thân mật)'
          },
          ruby: [{ base: '持', reading: 'も' }]
        },
        {
          jp: '今 何 してる？',
          romaji: 'Ima nani shiteru?',
          meaning: {
            en: 'What are you doing now? (casual)',
            vi: 'Giờ cậu đang làm gì đấy? (nói thân mật)'
          },
          ruby: [
            { base: '今', reading: 'いま' },
            { base: '何', reading: 'なに' }
          ]
        }
      ],
      answers: {
        examples: [
          {
            jp: '辞書、持ってる？',
            romaji: 'Jisho, motteru?',
            meaning: { en: 'Do you have a dictionary?', vi: 'Cậu có từ điển không?' },
            ruby: [
              { base: '辞', reading: 'じ' },
              { base: '書', reading: 'しょ' },
              { base: '持', reading: 'も' }
            ],
            dialogueGroup: 'jisho'
          },
          {
            jp: 'ううん、持ってない。',
            romaji: 'Uun, mottenai.',
            meaning: { en: "No, I don't.", vi: 'Không, tớ không có.' },
            ruby: [{ base: '持', reading: 'も' }],
            dialogueGroup: 'jisho'
          },
          {
            jp: '今 何 してる？',
            romaji: 'Ima nani shiteru?',
            meaning: { en: 'What are you doing now?', vi: 'Giờ cậu đang làm gì đấy?' },
            ruby: [
              { base: '今', reading: 'いま' },
              { base: '何', reading: 'なに' }
            ],
            dialogueGroup: 'now'
          },
          {
            jp: 'テレビ 見てる。',
            romaji: 'Terebi miteru.',
            meaning: { en: "I'm watching TV.", vi: 'Tớ đang xem tivi.' },
            ruby: [{ base: '見', reading: 'み' }],
            dialogueGroup: 'now'
          }
        ],
        highlights: ['てる', 'てない']
      },
      highlights: ['てる', 'てない'],
      title: { en: 'Dropping い in V-ている', vi: 'Lược い trong V-ている' },
      explanation: {
        en: 'In casual speech the い in V-ている is often dropped: 持っている → 持ってる, 持っていない → 持ってない.',
        vi: 'Khi nói thân mật, い trong V-ている thường được lược: 持っている → 持ってる, 持っていない → 持ってない.'
      },
      explanationRuby: [
        { base: '持', reading: 'も' },
        { base: '持', reading: 'も' },
        { base: '持', reading: 'も' },
        { base: '持', reading: 'も' }
      ],
      examples: [
        {
          jp: '雨、降ってる。',
          romaji: 'Ame, futteru.',
          meaning: { en: "It's raining.", vi: 'Trời đang mưa.' },
          ruby: [
            { base: '雨', reading: 'あめ' },
            { base: '降', reading: 'ふ' }
          ]
        },
        {
          jp: 'ミラーさんは 東京に 住んでる。',
          romaji: 'Mirā-san wa Tōkyō ni sunderu.',
          meaning: { en: 'Mr. Miller lives in Tokyo.', vi: 'Anh Miller sống ở Tokyo.' },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' },
            { base: '住', reading: 'す' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson20-casual',
      title: { en: 'Talking with a friend', vi: 'Nói chuyện với bạn' },
      titleJp: '友達と 話す',
      titleRuby: [
        { base: '友', reading: 'とも' },
        { base: '達', reading: 'だち' },
        { base: '話', reading: 'はな' }
      ],
      lines: [
        {
          jp: '田中くんは ミラーくんに 「国 帰るの？」 と 聞きました。',
          romaji: 'Tanaka-kun wa Mirā-kun ni "Kuni kaeru no?" to kikimashita.',
          meaning: {
            en: 'Tanaka asked Miller, "Are you going home?"',
            vi: 'Tanaka hỏi Miller: "Về nước à?"'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '国', reading: 'くに' },
            { base: '帰', reading: 'かえ' },
            { base: '聞', reading: 'き' }
          ]
        },
        {
          jp: 'ミラーさんは 「うん、来月 帰る。ビザ 要らないよ」 と 答えました。',
          romaji: 'Mirā-san wa "Un, raigetsu kaeru. Biza iranai yo" to kotaemashita.',
          meaning: {
            en: 'Miller answered, "Yeah, I go back next month. I do not need a visa."',
            vi: 'Miller trả lời: "Ừ, tháng sau về. Không cần visa đâu."'
          },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '月', reading: 'げつ' },
            { base: '帰', reading: 'かえ' },
            { base: '要', reading: 'い' },
            { base: '答', reading: 'こた' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When will Miller go home?', vi: 'Miller về khi nào?' },
          jp: 'ミラーさんは いつ 国へ 帰りますか。',
          ruby: [
            { base: '国', reading: 'くに' },
            { base: '帰', reading: 'かえ' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Next month', vi: 'Tháng sau' },
              jp: '来月',
              ruby: [
                { base: '来', reading: 'らい' },
                { base: '月', reading: 'げつ' }
              ]
            },
            {
              id: 'b',
              label: { en: 'This week', vi: 'Tuần này' },
              jp: '今週',
              ruby: [
                { base: '今', reading: 'こん' },
                { base: '週', reading: 'しゅう' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Next year', vi: 'Năm sau' },
              jp: '来年',
              ruby: [
                { base: '来', reading: 'らい' },
                { base: '年', reading: 'ねん' }
              ]
            },
            {
              id: 'd',
              label: { en: 'He is not going', vi: 'Không về' },
              jp: '帰りません',
              ruby: [{ base: '帰', reading: 'かえ' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Does he need a visa?', vi: 'Anh ấy cần visa không?' },
          jp: 'ビザは 要りますか。',
          ruby: [{ base: '要', reading: 'い' }],
          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            { id: 'b', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            },
            { id: 'd', label: { en: 'Maybe', vi: 'Có thể' }, jp: 'たぶん' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Forms of address', vi: 'Cách xưng hô' },
      intro: {
        en: 'In a family, everyone calls each other the way the youngest member would, so parents also call their eldest children "big brother" and "big sister". In front of the children, a couple call each other "mom" and "dad", though first names are more and more common. At work and in shops, people call each other by title or role.',
        vi: 'Trong gia đình, mọi người gọi nhau theo cách xưng hô của người nhỏ tuổi nhất, nên bố mẹ cũng gọi con lớn là "anh", "chị". Trước mặt con, vợ chồng gọi nhau là "mẹ", "bố", nhưng ngày nay gọi bằng tên ngày càng phổ biến. Ở công ty và cửa hàng, người ta gọi nhau theo chức danh hoặc vai trò.'
      },
      includeInQuiz: false,
      items: [
        {
          kana: 'おにいちゃん',
          partOfSpeech: 'noun',
          kanji: 'お兄ちゃん',
          romaji: 'oniichan',
          meaning: {
            en: 'big brother (what the whole family, parents too, calls the eldest son)',
            vi: 'anh (cả nhà, kể cả bố mẹ, gọi con trai lớn như vậy)'
          },
          ruby: [{ base: '兄', reading: 'にい' }]
        },
        {
          kana: 'おねえちゃん',
          partOfSpeech: 'noun',
          kanji: 'お姉ちゃん',
          romaji: 'oneechan',
          meaning: {
            en: 'big sister (what the whole family, parents too, calls the eldest daughter)',
            vi: 'chị (cả nhà, kể cả bố mẹ, gọi con gái lớn như vậy)'
          },
          ruby: [{ base: '姉', reading: 'ねえ' }]
        },
        {
          kana: 'おかあさん',
          partOfSpeech: 'noun',
          kanji: 'お母さん',
          romaji: 'okaasan',
          meaning: {
            en: 'mom (how a husband calls his wife in front of the children)',
            vi: 'mẹ (chồng gọi vợ như vậy trước mặt con)'
          },
          ruby: [{ base: '母', reading: 'かあ' }]
        },
        {
          kana: 'ママ',
          partOfSpeech: 'noun',
          romaji: 'mama',
          meaning: {
            en: 'mama (how a husband calls his wife in front of the children)',
            vi: 'mẹ, mama (chồng gọi vợ như vậy trước mặt con)'
          }
        },
        {
          kana: 'おとうさん',
          partOfSpeech: 'noun',
          kanji: 'お父さん',
          romaji: 'otousan',
          meaning: {
            en: 'dad (how a wife calls her husband in front of the children)',
            vi: 'bố (vợ gọi chồng như vậy trước mặt con)'
          },
          ruby: [{ base: '父', reading: 'とう' }]
        },
        {
          kana: 'パパ',
          partOfSpeech: 'noun',
          romaji: 'papa',
          meaning: {
            en: 'papa (how a wife calls her husband in front of the children)',
            vi: 'bố, papa (vợ gọi chồng như vậy trước mặt con)'
          }
        },
        {
          kana: 'ぶちょう',
          partOfSpeech: 'noun',
          kanji: '部長',
          romaji: 'buchou',
          meaning: {
            en: 'department head (staff call their boss by title)',
            vi: 'trưởng phòng (cấp dưới gọi cấp trên bằng chức danh)'
          },
          ruby: [
            { base: '部', reading: 'ぶ' },
            { base: '長', reading: 'ちょう' }
          ]
        },
        {
          kana: 'おきゃくさま',
          partOfSpeech: 'noun',
          kanji: 'お客様',
          romaji: 'okyakusama',
          meaning: {
            en: 'dear customer (how shop staff address a customer)',
            vi: 'quý khách (nhân viên bán hàng gọi khách)'
          },
          ruby: [
            { base: '客', reading: 'きゃく' },
            { base: '様', reading: 'さま' }
          ]
        },
        {
          kana: 'せんせい',
          partOfSpeech: 'noun',
          kanji: '先生',
          romaji: 'sensei',
          meaning: {
            en: 'doctor (how a patient addresses a doctor)',
            vi: 'bác sĩ (bệnh nhân gọi bác sĩ như vậy)'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' }
          ]
        }
      ]
    }
  ]
};
